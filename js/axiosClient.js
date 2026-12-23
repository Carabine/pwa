// Локально ходим на локальный бэкенд, на проде — на тот же хост,
// с которого открыта страница (nginx проксирует /api на бэкенд).
// Канонический origin API — window.ANIMEI_ORIGIN: остальные скрипты берут его
// отсюда, а не повторяют детект localhost у себя.
const domain = ['localhost', '127.0.0.1', ''].includes(window.location.hostname)
    ? 'http://localhost:3005'
    : window.location.origin;
window.ANIMEI_ORIGIN = domain;
const refreshTokenKey = 'animei:refreshToken';
const accessTokenKey = 'animei:accessToken';

let failedQueue = [];
let isRefreshing = false;
let lastSnackbar = { msg: '', at: 0 };

function processQueue(error) {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve();
        }
    });
    failedQueue = [];
}

// Текст ошибки на языке интерфейса. Сервер присылает стабильный code — по нему
// берём фразу из словаря; message с сервера всегда русский и в интерфейс не
// идёт, он остаётся для логов и совместимости со старыми клиентами.
function errorText(error) {
    const code = error?.response?.data?.code;
    if (code && typeof t === 'function') {
        const text = t('err.' + code);
        // t() на неизвестном ключе возвращает сам ключ — значит, код новее
        // словаря: лучше общая фраза, чем «err.somethingNew» на экране.
        if (text !== 'err.' + code) return text;
    }
    return typeof t === 'function' ? t('err.unknown') : 'Something went wrong';
}
window.errorText = errorText;

function createAxiosClient({ options, getCurrentAccessToken, getCurrentRefreshToken, refreshTokenUrl, endSession, setRefreshedTokens }) {
    const client = axios.create(options);

    client.interceptors.request.use(
        async (config) => {
            if (config.authorization !== false) {
                const token = await getCurrentAccessToken();
                if (token) {
                    config.headers.Authorization = 'Bearer ' + token;
                }
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    client.interceptors.response.use(
        (response) => {
            // Ответ из офлайн-кеша сервис-воркера помечен заголовком: формально
            // запрос «успешен», но сети нет — иначе каталог офлайн выглядел живым.
            signalNetwork(!response.headers?.['x-animei-cache']);
            return response;
        },
        async (error) => {
            // Ответ пришёл (пусть и с ошибкой) — сеть жива; ответа нет вовсе
            // (обрыв, таймаут) — считаем, что связи нет. См. signalNetwork.
            signalNetwork(!!error.response);
            // Снекбар — для HTTP-ошибок кроме 401 (тот уходит в refresh-логику ниже).
            // Сетевые ошибки без ответа не показываем: офлайн-режим и фоновые
            // опросы иначе спамили бы. Повторы одного сообщения глушим на 5 с.
            // silentErrors: true в конфиге запроса — вообще без снекбара: для
            // фоновых best-effort запросов (прогрев словаря в авто-колоде) и мест
            // со своим UI ошибки (словарный попап с кнопкой «Повторить»).
            const status = error.response?.status;
            if (status && status !== 401 && !error.config?.silentErrors) {
                const msg = errorText(error);
                const now = Date.now();
                if (msg !== lastSnackbar.msg || now - lastSnackbar.at > 5000) {
                    lastSnackbar = { msg, at: now };
                    showSnackbar(msg, { duration: 4000, type: 'error' });
                }
            }

            const originalRequest = error.config;
            if (!originalRequest) return Promise.reject(error);

            // Про сессию говорит только 401 с TokenExpiredError. Всё остальное
            // (503 от перезапуска бэкенда, 429 лимитера, обрыв сети) к токенам
            // отношения не имеет — молча отдаём ошибку вызывающему коду.
            const expired = error.response?.status === 401
                && error.response?.data?.message === 'TokenExpiredError';
            if (!expired || originalRequest.url === refreshTokenUrl) return Promise.reject(error);

            originalRequest.headers = JSON.parse(JSON.stringify(originalRequest.headers || {}));
            const refreshToken = await getCurrentRefreshToken();
            if (!refreshToken) {
                // Access есть, refresh нет — восстанавливать нечего.
                endSession();
                return Promise.reject(error);
            }

            // Счётчик попыток вместо флага: одна повторная попытка после обмена
            // токенов — норма, но зацикливаться нельзя.
            originalRequest._retry = (originalRequest._retry || 0) + 1;
            if (originalRequest._retry > 2) return Promise.reject(error);

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(() => client(originalRequest))
                  .catch((err) => Promise.reject(err));
            }

            isRefreshing = true;

            // Обмен не удался. Из аккаунта выкидываем ТОЛЬКО если сервер прямо
            // отказал в refresh-токене (401/403). Раньше сюда же попадали
            // сетевые сбои и 5xx на перезапуске бэкенда — и сессия умирала на
            // ровном месте.
            const onRefreshFailed = (err) => {
                // Пока мы ходили за парой, токен в хранилище сменился — значит
                // соседняя страница успела обновиться первой (при переходах в
                // приложении это обычное дело). Наш отказ не про сессию:
                // повторяем исходный запрос уже с новым токеном.
                if (getCurrentRefreshToken() !== refreshToken) {
                    processQueue(null);
                    return client(originalRequest);
                }
                processQueue(err);
                if ([401, 403].includes(err?.response?.status)) endSession();
                return Promise.reject(err);
            };

            return client
                .post(refreshTokenUrl, { refreshToken })
                .then((res) => {
                    // Пустой ответ не должен затирать рабочие токены строкой
                    // "undefined" — тогда следующий заход был бы уже мимо.
                    if (!res.data?.accessToken || !res.data?.refreshToken) {
                        return onRefreshFailed(new Error('Empty refresh response'));
                    }
                    setRefreshedTokens({
                        accessToken: res.data.accessToken,
                        refreshToken: res.data.refreshToken
                    });
                    processQueue(null);
                    return client(originalRequest);
                }, onRefreshFailed)
                .finally(() => { isRefreshing = false; });
        }
    );

    return client;
}

// ========== Storage ==========

function storageGet(key) { return localStorage.getItem(key); }
function storageSet(key, value) { localStorage.setItem(key, value); }
function storageRemove(key) { localStorage.removeItem(key); }

function getCurrentAccessToken() { return storageGet(accessTokenKey); }
function getCurrentRefreshToken() { return storageGet(refreshTokenKey); }

function setRefreshedTokens(tokens) {
    storageSet(refreshTokenKey, tokens.refreshToken);
    storageSet(accessTokenKey, tokens.accessToken);
}

// Данные, принадлежащие АККАУНТУ, а не устройству. Их нельзя оставлять
// следующему вошедшему: на одном ноутбуке спокойно живут два аккаунта, и раньше
// после смены пользователя оставались чужие карточки, расписание повторений,
// колоды и список «уже знаю» — а синк известных слов ещё и заливал их в новый
// аккаунт (объединение локального с серверным). Гостевые слова
// (animei:guestWords) сюда НЕ входят: они принадлежат этому браузеру и при входе
// штатно переносятся в аккаунт.
const ACCOUNT_SCOPED_KEYS = [
    'words',                   // слепок карточек для офлайна и главной
    'animei:wordsCache',
    'srs:schedule:v2',         // расписание повторений
    'srs:days',                // дни занятий (стрик)
    'animei:srsOutbox',        // недосланные повторения
    'animei:wordPatchOutbox',  // недосланные правки карточек
    'animei:sentTokens',       // транскрипция фраз карточек (study-core)
    'animei:knownWords',       // «уже знаю»
    'animei:knownOutbox',
    'animei:decks',            // колоды и их очереди синка
    'animei:decksDirty',
    'animei:decksDeleted',
    'animei:decksSynced',
    'animei:lastSession',      // «продолжить сессию» на главной
    'animei:mirrorSig',        // подпись гостевого снимка (см. guest-mirror.js)
];

function clearAccountScopedState() {
    for (const key of ACCOUNT_SCOPED_KEYS) storageRemove(key);
    // Офлайн-копии клипов, звука и ИИ-разборов прошлого аккаунта (IndexedDB,
    // video-store.js). Выход сразу перезагружает страницу, а на некоторых
    // страницах video-store не подключён — поэтому флаг: чистку доделает первая
    // же страница с video-store при старте. Гостевые local-* остаются.
    try { localStorage.setItem('animei:mediaPurge', '1'); } catch { /* недоступен */ }
    if (typeof purgeAccountMedia === 'function') {
        purgeAccountMedia().then((ok) => { if (ok) storageRemove('animei:mediaPurge'); });
    }
    // Личные ответы API мог сохранить и сервис-воркер (до v0.0.427 он кэшировал
    // всё подряд). Чистим из его кэша только запросы к API — оболочка
    // приложения (js/css/страницы) должна остаться, иначе следующий офлайн-старт
    // окажется пустым.
    if (typeof caches === 'undefined') return;
    caches.keys().then((names) => Promise.all(names.map(async (name) => {
        const cache = await caches.open(name);
        const reqs = await cache.keys();
        await Promise.all(reqs.map((r) => (r.url.includes('/api/') ? cache.delete(r) : null)));
    }))).catch(() => { /* нет доступа к кэшу — не критично */ });
}

function logout() {
    storageRemove(refreshTokenKey);
    storageRemove(accessTokenKey);
    storageRemove('animei:email');
    storageRemove('animei:isAdmin'); // чтобы у следующего юзера не мигала ссылка «Админка»
    storageRemove('animei:lastWatch'); // «Продолжить» синкается с аккаунтом — чужое не должно уехать следующему
    storageRemove('animei:statsKey'); // ключ админки — следующий за этим браузером не должен войти без пароля
    clearAccountScopedState();
}

// Погасить на сервере ИМЕННО текущую сессию (см. POST /auth/logout). Раньше
// «Выйти» чистил только localStorage, и refresh-токен оставался годен все свои
// 90 дней. Best-effort и с коротким таймаутом: нет сети — выходим локально, но
// не заставляем человека ждать.
async function revokeCurrentSession() {
    const refreshToken = getCurrentRefreshToken();
    if (!refreshToken) return;
    try {
        await client.post('auth/logout', { refreshToken },
            { timeout: 4000, silentErrors: true, authorization: false });
    } catch { /* офлайн или сервер молчит — локальный выход всё равно делаем */ }
}

// Сессия оборвалась не по нажатию «Выйти», а потому что сервер отказал в
// обновлении токенов. Молчаливый выход выглядит как баг («меня опять
// разлогинило») — говорим об этом прямо и подсвечиваем шапку сразу, не дожидаясь
// перезагрузки страницы.
function endSession() {
    if (!getCurrentAccessToken() && !getCurrentRefreshToken()) return;   // уже вышли
    logout();
    if (typeof renderAuthState === 'function') renderAuthState();
    if (typeof showSnackbar === 'function' && typeof t === 'function') {
        // С действием: что делать дальше — одной кнопкой, а не «ищи вход сам».
        const loginUrl = location.pathname.includes('/pages/') ? './login.html' : './pages/login.html';
        showSnackbar(t('auth.sessionExpired'), {
            duration: 10000, type: 'error',
            action: { label: t('nav.login'), onClick: () => { location.href = loginUrl; } },
        });
    }
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// ========== Client ==========

const REFRESH_TOKEN_URL = `${domain}/api/v1/auth/refreshToken`;
const BASE_URL = `${domain}/api/v1/`;

const client = createAxiosClient({
    options: {
        baseURL: BASE_URL,
        timeout: 300000,
        headers: { 'Content-Type': 'application/json' }
    },
    getCurrentAccessToken,
    getCurrentRefreshToken,
    refreshTokenUrl: REFRESH_TOKEN_URL,
    endSession,
    setRefreshedTokens
});

// ========== Auth Check ==========

// Вход в аккаунт опциональный: приложение работает и без него.
// Единственное, что делаем, — уводим уже вошедшего пользователя со страницы
// входа на главную. Никого никуда насильно не редиректим.
function checkAuth() {
    const accessToken = getCurrentAccessToken();
    const isInPages = window.location.pathname.includes('/pages/');
    const homeUrl = isInPages ? '../index.html' : './index.html';
    if (accessToken && window.location.href.includes('login.html')) {
        window.location.href = homeUrl;
    }
}

function isLoggedIn() {
    return !!getCurrentAccessToken();
}

// ========== Исходящий ящик повторений (SRS) ==========
// Повторения, сделанные БЕЗ СЕТИ, до этого пропадали для сервера: отправка была
// «выстрелил и забыл» (client.post(...).catch(() => {})), очереди не было —
// сеть возвращалась, а прогресс так и оставался только на этом устройстве
// (проверено: после возврата сети клиент не слал НИ ОДНОГО words/srs). На самом
// устройстве расписание не терялось, но на втором устройстве его не было.
// Теперь каждое повторение сперва ложится в ящик, а отправка — попытка его
// разгрузить: получилось — вычистили, нет — полежит до следующего раза.
//
// Ключ ящика — id слова, значение — ПОСЛЕДНЕЕ состояние карточки. Поэтому
// порядок отправки неважен (раньше ради него держали цепочку промисов):
// свежая запись просто затирает предыдущую, а сервер пишет «последним-выигравшим».
const SRS_OUTBOX_KEY = 'animei:srsOutbox';
const SRS_OUTBOX_MAX = 500;

// ЖИВА ЛИ СЕТЬ НА САМОМ ДЕЛЕ. По navigator.onLine судить нельзя: он говорит лишь
// «сетевой интерфейс есть» — на вайфае без интернета и в headless-браузере он
// остаётся true (проверено). Поэтому судим по нашим же запросам: пришёл ответ —
// связь есть (даже если это 4xx), не пришло ничего — связи нет. Событие
// animei:network слушает полоса «нет сети» (offlineBar в app.js).
let networkAlive = true;
function signalNetwork(alive) {
    if (alive === networkAlive) return;
    networkAlive = alive;
    window.dispatchEvent(new CustomEvent('animei:network', { detail: { online: alive } }));
    if (alive) { flushSrsOutbox(); flushWordPatches(); }   // связь вернулась — досылаем накопленное
}
window.ANIMEI_NET = { isOnline: () => networkAlive };

function srsOutboxRead() {
    try {
        const box = JSON.parse(localStorage.getItem(SRS_OUTBOX_KEY) ?? '{}');
        return (box && typeof box === 'object') ? box : {};
    } catch {
        return {};
    }
}

function srsOutboxWrite(box) {
    try { localStorage.setItem(SRS_OUTBOX_KEY, JSON.stringify(box)); } catch { /* места нет — не критично */ }
}

function queueSrsUpdate(id, entry) {
    if (!id || !entry || String(id).startsWith('local-')) return;   // гостевые слова серверу не нужны
    const box = srsOutboxRead();
    const keys = Object.keys(box);
    // Переполнение (месяцы офлайна): выкидываем самую старую запись, а не отказываемся писать.
    if (keys.length >= SRS_OUTBOX_MAX && !(id in box)) delete box[keys[0]];
    box[id] = { ...entry, at: Date.now() };
    srsOutboxWrite(box);
}

// Удаляем только то, что реально отправили: пока запрос летел, слово могли
// повторить ещё раз — у такой записи другой `at`, и её нужно оставить.
function srsOutboxDrop(sentAt) {
    const box = srsOutboxRead();
    let changed = false;
    for (const [id, at] of Object.entries(sentAt)) {
        if (box[id] && box[id].at === at) { delete box[id]; changed = true; }
    }
    if (changed) srsOutboxWrite(box);
}

let srsFlushing = null;

// Запись из ящика досылки выбрасываем, только если сервер отказал ПО СУЩЕСТВУ
// (400/404/409/422 — повтор ничего не изменит). 401/403 (сессия кончилась —
// после входа дошлём), 408 и 429 (перегрузка) — временные, запись держим.
function isPermanentReject(status) {
    return !!status && status < 500 && ![401, 403, 408, 429].includes(status);
}

function flushSrsOutbox() {
    if (srsFlushing) return srsFlushing;                       // уже разгружаем
    if (!isLoggedIn() || navigator.onLine === false) return Promise.resolve(false);
    const box = srsOutboxRead();
    const ids = Object.keys(box);
    if (!ids.length) return Promise.resolve(true);

    const sentAt = {};
    const updates = ids.map((id) => {
        const { at, ...entry } = box[id];
        sentAt[id] = at;
        return { id, ...entry };
    });

    srsFlushing = client.post('words/srs', { updates }, { silentErrors: true })
        .then(() => { srsOutboxDrop(sentAt); return true; })
        .catch((err) => {
            // Отказ по существу — выбрасываем; офлайн, 5xx, 429 и кончившаяся
            // сессия — оставляем в ящике до следующей попытки (isPermanentReject).
            const status = err?.response?.status;
            if (isPermanentReject(status)) srsOutboxDrop(sentAt);
            return false;
        })
        .finally(() => { srsFlushing = null; });
    return srsFlushing;
}

// ========== Исходящий ящик правок карточки ==========
// Правки слова (окно клипа из редактора обрезки, поля при ручном
// редактировании) уходили «выстрелил и забыл»: при обрыве связи интерфейс
// показывал новое значение, сервер оставался со старым, и при следующей загрузке
// правка молча откатывалась. Копим по id слова, поля сливаем — последнее
// значение поля побеждает.
const WORD_PATCH_KEY = 'animei:wordPatchOutbox';

function wordPatchRead() {
    try {
        const box = JSON.parse(localStorage.getItem(WORD_PATCH_KEY) ?? '{}');
        return (box && typeof box === 'object') ? box : {};
    } catch {
        return {};
    }
}

function wordPatchWrite(box) {
    try {
        if (!Object.keys(box).length) localStorage.removeItem(WORD_PATCH_KEY);
        else localStorage.setItem(WORD_PATCH_KEY, JSON.stringify(box));
    } catch { /* места нет — правка уйдёт при следующей попытке */ }
}

function queueWordPatch(id, patch) {
    if (!id || !patch || typeof patch !== 'object') return;
    if (String(id).startsWith('local-')) return;      // гостевые слова живут в браузере
    const box = wordPatchRead();
    box[id] = { ...(box[id] || {}), ...patch, at: Date.now() };
    wordPatchWrite(box);
}

let patchFlushing = null;
function flushWordPatches() {
    if (patchFlushing) return patchFlushing;
    if (!isLoggedIn() || navigator.onLine === false) return Promise.resolve(false);
    const box = wordPatchRead();
    const ids = Object.keys(box);
    if (!ids.length) return Promise.resolve(true);

    patchFlushing = (async () => {
        let allSent = true;
        for (const id of ids) {
            const { at, ...patch } = box[id];
            try {
                await client.patch('words/' + encodeURIComponent(id), patch, { silentErrors: true });
                const left = wordPatchRead();
                // За время запроса слово могли поправить ещё раз — тогда там
                // более свежая метка, и стирать её нельзя.
                if (left[id] && left[id].at === at) { delete left[id]; wordPatchWrite(left); }
            } catch (err) {
                const status = err?.response?.status;
                // Слово удалили (404) и т.п. — повторять нечего; обрыв связи, 5xx,
                // 429 и кончившуюся сессию оставляем на потом (isPermanentReject).
                if (isPermanentReject(status)) {
                    const left = wordPatchRead();
                    if (left[id] && left[id].at === at) { delete left[id]; wordPatchWrite(left); }
                } else allSent = false;
            }
        }
        return allSent;
    })().finally(() => { patchFlushing = null; });
    return patchFlushing;
}

// Сеть вернулась — разгружаем сразу; при обычной загрузке страницы ждём пару
// секунд, чтобы не соперничать с запросами самой страницы.
window.addEventListener('online', () => { flushSrsOutbox(); flushWordPatches(); });
setTimeout(() => { flushSrsOutbox(); flushWordPatches(); }, 2500);
