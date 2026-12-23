// Позиция просмотра в аккаунте: серия и таймкод переезжают между устройствами.
// Локальные ключи (animei:lastWatch, animei:watchPos:*) остаются главными — по
// ним всё работает офлайн и у гостя; сервер хранит последнюю позицию каждого
// тайтла (бэкенд: src/api/watch). Время ходит «возрастом», а не датой: часы у
// устройств расходятся. Наружу: window.WatchSync.
(function () {
    const PUSH_EVERY = 30000;   // мс между обычными отправками во время просмотра
    const SKEW = 2000;          // мс: разница меньше — та же самая запись
    let lastPush = 0;
    let lastSig = '';

    const signedIn = () => !!getCurrentAccessToken();

    const toLocal = (d) => d && {
        id: String(d.id), title: d.title, name: d.name, poster: d.poster,
        seasonIndex: d.seasonIndex, epNum: d.epNum, time: d.time, dur: d.dur,
        hidden: d.hidden, updatedAt: Date.now() - d.age,
    };

    async function fetchPos(path, timeout) {
        if (!signedIn()) return null;
        try {
            const { data: res } = await client.get(path, { timeout, silentErrors: true });
            return toLocal(res.data);
        } catch { return null; }   // нет связи — живём по локальной копии
    }

    // force — пауза, уход со страницы, конец серии: шлём сразу. leaving —
    // страница закрывается: обычный запрос браузер оборвал бы, нужен keepalive.
    function push(lw, { force = false, leaving = false } = {}) {
        if (!lw || !lw.id || !lw.title || !signedIn()) return;
        const now = Date.now();
        if (!force && now - lastPush < PUSH_EVERY) return;
        const sig = [lw.id, lw.epNum, lw.time, !!lw.hidden].join('|');
        if (sig === lastSig) return;
        lastPush = now;
        lastSig = sig;
        const { updatedAt, id, ...rest } = lw;
        const body = { ...rest, age: Math.max(0, now - (updatedAt || now)) };
        const path = 'watch/' + encodeURIComponent(id);
        const failed = () => { if (lastSig === sig) lastSig = ''; };
        if (leaving) {
            fetch(client.defaults.baseURL.replace(/\/?$/, '/') + path, {
                method: 'PUT', keepalive: true, body: JSON.stringify(body),
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getCurrentAccessToken() },
            }).then((r) => { if (!r.ok) failed(); }, failed);
        } else {
            client.put(path, body, { silentErrors: true }).catch(failed);
        }
    }

    window.WatchSync = {
        push,
        // Свежая позиция тайтла с другого устройства; localAt — время местной.
        async newerFor(animeId, localAt) {
            const r = await fetchPos('watch/' + encodeURIComponent(animeId), 2500);
            return r && r.updatedAt > (localAt || 0) + SKEW ? r : null;
        },
        // Главная: сверить карточку «Продолжить» с аккаунтом. true — карточка изменилась.
        async syncLast() {
            const local = lsJson('animei:lastWatch');
            const r = await fetchPos('watch', 8000);
            if (r && r.updatedAt > ((local && local.updatedAt) || 0) + SKEW) {
                try {
                    if (r.hidden) localStorage.removeItem('animei:lastWatch');
                    else localStorage.setItem('animei:lastWatch', JSON.stringify(r));
                } catch { return false; }
                return !r.hidden || !!local;
            }
            // Местная новее (смотрели гостем, без сети или до появления синка).
            if (local && (!r || local.updatedAt > r.updatedAt + SKEW)) push(local, { force: true });
            return false;
        },
    };
})();
