// Локализация интерфейса: русский, украинский, английский.
// Статичные тексты помечаются data-i18n="ключ", динамические берутся через t('ключ').

const I18N = {
    ru: {
        'page.catalog': 'Каталог — Animei',
        'page.beginner': 'Для новичков — Animei',
        'page.player': 'Плеер — Animei',
        'watch.prep': 'Подготовка…',
        'watch.step.download': 'Скачивание видео',
        'watch.step.audio': 'Извлечение аудио из потока',
        'watch.step.transcribe': 'Транскрипция (Whisper)',
        'watch.step.tokenize': 'Токенизация (MeCab)',
        'watch.step.translate': 'Перевод',
        'watch.loadingFile': 'Загрузка файла…',
        'watch.doneSegs': 'Готово — %n сегментов',
        'watch.errorPrefix': 'Ошибка: ',
        'watch.back': 'Назад',
        'player.origJp': 'Оригинал (яп.)',
        'player.origJpDirect': 'Оригинал (яп., прямой)',
        'player.origJpClean': 'Оригинал (яп., без сабов)',
        'subs.langEn': 'Английские',
        'subs.langRu': 'Русские',
        'subs.langUk': 'Украинские',
        'subs.langUkMachine': 'Украинские (машинный перевод)',
        'subs.langRuBurned': 'Русские (вшиты в видео)',
        'subs.langOriginal': 'Оригинал',
        'subs.originalClean': 'Оригинал (без субтитров)',
        'subs.dubbed': 'Озвучка',
        'subs.originalBurnedRu': 'Оригинал (рус. сабы вшиты)',
        'subs.originalBurnedEn': 'Оригинал (англ. сабы вшиты)',
        'subs.overBurned': ' — поверх вшитых',
        'player.subLangRu': 'рус. сабы',
        'player.subLangEn': 'англ. сабы',
        'nav.admin': 'Админка',
        'decks.untitled': 'Колода',
        'clip.sec': 'с',
        'session.title': 'Слова из последнего просмотра',
        'session.pick': 'Выбери, что учить сегодня — остальные останутся в «Моих словах»',
        'session.study': 'Учить выбранные',
        'session.later': 'Позже',
        'session.next': 'Следующая серия',
        // Чип на главной. Число ставим ПОСЛЕ существительного — иначе понадобилось
        // бы склонение («1 слово» / «2 слова» / «7 слов»), которого в i18n нет.
        'session.chip': 'Слова из серии: {n}',
        'session.repeat': 'Повторить',
        'beginner.choose': 'С чего начнём?',
        'beginner.core': 'Сцены из аниме',
        'beginner.core.sub': 'Карточки с видео — реплики культовых сцен',
        'beginner.full': 'Базовые слова',
        'beginner.full.sub': 'Вся стартовая колода: 50 слов с видео-сценами из аниме',
        'beginner.anime': 'Из любимого аниме',
        'beginner.anime.sub': 'Собери колоду простых слов из любого тайтла',
        'beginner.anime.pick': 'Из какого аниме собрать колоду?',
        'beginner.anime.ph': 'Название аниме…',
        'beginner.anime.empty': 'Ничего не нашлось — попробуй другое название',
        'beginner.anime.back': '← Назад к выбору',
        'beginner.anime.level': 'Уровень слов',
        'hub.continue': 'Продолжить просмотр',
        'hub.continue.ep': 'Серия',
        'hub.study': 'Учёба',
        'hub.study.sub': 'Ежедневное интервальное повторение',
        'hub.custom': 'Повторить всё',
        'hub.custom.sub': 'Все слова без расписания',
        'hub.beginner': 'Для новичков',
        'hub.beginner.sub': 'Готовая колода: 50 простых слов из известных аниме',
        'hub.catalog': 'Каталог аниме',
        'hub.catalog.sub': 'Смотри аниме и кликай по словам — учи их в карточках',
        'hub.catalog.badge': 'словарь',
        'hub.watch': 'Своё видео',
        'hub.watch.sub': 'Загрузи файл или ссылку',
        'nav.home': 'Главная',
        'nav.catalog': 'Поиск аниме',
        'nav.watch': 'Своё видео',
        'nav.dictionary': 'Мои слова',
        'nav.news': 'JP News',
        'nav.apps': 'Приложения',
        'page.apps': 'Приложения — Animei',
        'apps.title': 'Приложения',
        'apps.subtitle': 'Отдельные инструменты Animei. Слова, колоды и аккаунт у них общие.',
        'apps.open': 'Открыть',
        'apps.news.tag': 'Чтение · три уровня сложности',
        'apps.kanji.tag': 'Письмо · иероглифы из ваших колод',
        'apps.news.desc': 'Японские новости на три уровня сложности: читайте простой вариант и переходите к оригиналу. Слова кликаются, как в плеере.',
        'apps.kanji.desc': 'Пишите иероглифы из своих колод пальцем: порядок штрихов, обводка, письмо по памяти и повторения.',
        'apps.street.name': 'Улица слов',
        'apps.street.tag': '3D · переулок, который знает ваши слова',
        'apps.street.cta': 'Войти на улицу',
        'apps.more': 'Инструменты',
        'apps.street.desc': 'Ночью ваши слова зажигаются над переулком. Одни горят ровно, другие мигают, будто вот-вот погаснут. За дверями кто-то готовит, спорит, смеётся — и говорит по-японски. Зайдёте?',
        'apps.installHint': 'Каждое можно добавить на экран «Домой» как отдельное приложение.',
        'nav.kanji': 'Sumi',
        'news.title': 'Сегодня',
        'news.subtitle': 'Выпуск дня: японские новости под твой уровень',
        'news.stale': 'Свежий выпуск ещё готовится — пока последний',
        'news.level.easy': 'N5–N4',
        'news.level.mid': 'N3',
        'news.level.orig': 'оригинал',
        'news.progress': 'Прочитано {done} из {total}',
        'news.allDone': 'Выпуск прочитан ✓',
        'news.readTime': '≈ {n} мин',
        'news.noEdition': 'Выпуск ещё не готов — загляни чуть позже',
        'news.loadError': 'Не удалось загрузить выпуск',
        'news.back': 'К выпуску',
        'news.furi.all': 'везде',
        'news.furi.new': 'новые',
        'news.furi.none': 'нет',
        'news.translate': 'Перевод',
        'news.listen': 'Слушать',
        'news.stop': 'Стоп',
        'news.check': 'Проверить понимание',
        'news.source': 'Источник',
        'news.adapted': 'Адаптация ИИ по материалу {source}. Факты сверяй с оригиналом.',
        'news.sentence.speak': 'Озвучить',
        'news.sentence.explain': 'Разбор',
        'news.q.title': 'Проверь понимание',
        'news.q.of': 'Вопрос {i} из {n}',
        'news.q.correct': 'Верно!',
        'news.q.wrong': 'Не совсем. Правильно: ',
        'news.q.result': 'Верно {score} из {n}',
        'news.vocab.title': 'Слова из истории',
        'news.finish': 'Готово',
        'news.finished': 'История прочитана — день засчитан',
        'news.cat.society': 'Общество',
        'news.cat.world': 'Мир',
        'news.cat.business': 'Экономика',
        'news.cat.science': 'Наука и техника',
        'news.cat.culture': 'Культура',
        'news.cat.sports': 'Спорт',
        'news.cat.life': 'Жизнь',
        'news.cat.weather': 'Погода',
        'nav.feedback': 'Обратная связь',
        'nav.site': '← На сайт Animei',
        'nav.logout': 'Выйти',
        'offline.bar': 'Нет сети. Повторение и сохранённые карточки работают',
        'offline.chip': 'Нет сети',
        'offline.back': 'Сеть вернулась',
        'dl.title': 'Загрузки для офлайна',
        'dl.sub': 'Видео и ИИ-разборы карточек скачиваются на устройство, чтобы повторение работало без сети.',
        'dl.onDevice': 'На устройстве — видео: {clips}, ИИ-разборы: {explains}',
        'dl.now': 'Сейчас',
        'dl.recent': 'Недавно',
        'dl.empty': 'Сейчас ничего не загружается.',
        'dl.offline': 'Нет сети — загрузки продолжатся, когда она появится.',
        'dl.kind.clip': 'видео',
        'dl.kind.audio': 'звук',
        'dl.kind.explain': 'ИИ-разбор',
        'dl.kind.explains': 'ИИ-разборы',
        'dl.state.queued': 'в очереди',
        'dl.state.waiting': 'режется на сервере…',
        'dl.state.active': 'скачивается',
        'dl.state.done': 'на устройстве',
        'dl.state.error': 'не вышло',
        'dl.state.later': 'ещё не готово — скачаю позже',
        'dl.state.paused': 'ждёт сеть',
        'dl.explainsGot': 'получено {n}',
        'dl.explainsN': '{n} слов',
        'dl.mb': 'МБ',
        'dl.syncNow': 'Докачать всё',
        'dl.syncing': 'Проверяю…',
        'dl.syncDone': 'Всё нужное уже на устройстве',
        'dl.close': 'Закрыть',
        'settings.offline': 'Офлайн-доступ',
        'settings.offline.hint': 'Скачать на это устройство видео, звук и ИИ-разборы всех ваших карточек, чтобы повторять без сети. Разборы, которых ещё нет, досчитает ИИ. Не закрывайте страницу, пока идёт загрузка.',
        'settings.offline.status': 'На устройстве — видео: {ch} из {cn}, ИИ-разборы: {eh} из {en}',
        'settings.offline.all': '✓ Всё уже на устройстве — повторение работает без сети',
        'settings.offline.btn': 'Загрузить всё',
        'settings.offline.stop': 'Остановить',
        'settings.offline.list': 'Список загрузок',
        'settings.offline.progress': 'Загружено {done} из {total}',
        'settings.offline.phase.clips': 'видео',
        'settings.offline.phase.audio': 'звук',
        'settings.offline.phase.explains': 'готовые разборы',
        'settings.offline.phase.compute': 'ИИ досчитывает разборы',
        'settings.offline.phase.wait': 'лимит ИИ — пауза на минуту',
        'settings.offline.phase.heal': 'ждём, пока сервер нарежет видео',
        'settings.offline.done': 'Готово: всё доступно офлайн',
        'settings.offline.doneFailed': 'Готово, но {n} не скачалось — попробуйте ещё раз позже',
        'settings.offline.stopped': 'Загрузка остановлена',
        'settings.offline.noNet': 'Нет сети — загрузить сейчас не получится',
        'settings.offline.checking': 'Проверяю, что уже на устройстве…',
        'settings.offline.empty': 'Слов пока нет — загружать нечего',
        'settings.install': 'Установка',
        'settings.install.ready': 'Animei можно поставить как приложение: своя иконка на экране, открывается без панели браузера.',
        'settings.install.manual': 'Браузер сейчас не предлагает установку. Если Animei уже стоит на этом устройстве — откройте его с иконки. Если нет — в меню браузера (⋮) найдите «Установить приложение» или «Добавить на главный экран»; в Chrome на компьютере это пункт «Трансляция, сохранение и отправка» → «Установить страницу как приложение».',
        'settings.install.done': '✓ Animei установлен на этом устройстве',
        'nav.login': 'Войти',

        'ui.quality.title': 'Качество видео',
        'ui.quality.auto': 'Авто',

        'auth.loginTitle': 'С возвращением',
        'auth.loginSubtitle': 'Войди, чтобы слова синхронизировались между устройствами',
        'auth.registerTitle': 'Создать аккаунт',
        'auth.registerSubtitle': 'Аккаунт нужен, чтобы твои слова хранились и не терялись',
        'auth.email': 'Почта',
        'auth.password': 'Пароль',
        'auth.signIn': 'Войти',
        'auth.signUp': 'Создать аккаунт',
        'auth.toRegister': 'Нет аккаунта? Создать',
        'auth.toLogin': 'Уже есть аккаунт? Войти',
        'auth.loggedOut': 'Вы вышли из аккаунта',
        'auth.sessionExpired': 'Сессия истекла — войдите снова',
        'auth.optional': 'Вход не обязателен — учиться можно и без аккаунта',
        'auth.back': '← В приложение',
        'auth.needFields': 'Введи почту и пароль',
        'auth.success': 'Готово, ты вошёл',
        'auth.error': 'Не получилось — проверь почту и пароль',
        'auth.forgot': 'Забыли пароль?',
        'auth.or': 'или',
        'auth.google': 'Войти через Google',
        'auth.googleError': 'Не получилось войти через Google — попробуй ещё раз',
        'auth.loginTitleShort': 'Вход в Animei',
        'auth.toRegisterShort': 'Создать аккаунт',
        'auth.toLoginShort': 'У меня есть аккаунт',
        'auth.skip': 'Продолжить без входа',
        'reset.title': 'Восстановление пароля',
        'reset.subtitle': 'Пришлём ссылку для нового пароля на вашу почту',
        'reset.send': 'Отправить ссылку',
        'reset.needEmail': 'Введите почту',
        'reset.sentTitle': 'Письмо отправлено',
        'reset.sent': 'Если такой аккаунт есть, ссылка уже летит на {email}. Проверьте папку «Спам».',
        'reset.deadTitle': 'Ссылка не работает',
        'reset.dead': 'Она устарела или уже использована. Запросите новую.',
        'reset.again': 'Запросить новую ссылку',
        'reset.newTitle': 'Новый пароль',
        'reset.newSubtitle': 'Придумайте пароль — им и будете входить',
        'reset.newPassword': 'Новый пароль',
        'reset.save': 'Сохранить пароль',
        'reset.short': 'Пароль должен быть не короче 6 символов',
        'reset.doneTitle': 'Пароль обновлён',
        'reset.done': 'Теперь войдите с новым паролем.',
        'reset.failed': 'Не получилось. Попробуйте ещё раз чуть позже.',
        'reset.offline': 'Не удалось проверить ссылку — нет связи с сервером.',
        'reset.toLogin': '← Ко входу',

        'catalog.title': 'Каталог',
        'catalog.placeholder': 'Название аниме — например, Фрирен или Naruto',
        'header.search': 'Поиск аниме',
        'catalog.searching': 'Ищем…',
        'catalog.empty': 'Ничего не нашли — попробуй другое написание',
        'catalog.filter.all': 'Все',
        'catalog.filter.easy': '🎓 Полегче',
        'catalog.easyEmpty': 'В этом списке простых тайтлов нет — попробуй подборку выше.',
        'catalog.diff.easy': '🎓 полегче',
        'catalog.diff.medium': 'средне',
        'catalog.diff.hard': 'сложный язык',
        'catalog.error': 'Ошибка поиска — проверь, запущен ли сервер',
        'catalog.popular': 'Популярное',
        'catalog.hint': 'Открой любое аниме и кликай по словам в субтитрах — они попадут в твой словарь и в карточки для изучения.',
        'kind.tv': 'Сериал', 'kind.movie': 'Фильм', 'kind.ova': 'OVA', 'kind.ona': 'ONA', 'kind.special': 'Спешл',
        'catalog.ep': 'эп.',

        'player.loading': 'Загрузка…',
        'player.videoLoading': 'Загружаем видео…',
        'player.stageTracks': 'Ищем дорожки…',
        'player.stageEpisodes': 'Загружаем серии…',
        'player.noTitle': 'Тайтл не выбран — вернись в каталог',
        'player.noPlayers': 'Для этого тайтла не нашлось ни одного плеера',
        'player.notFound': 'Этого тайтла нет в видеобазе',
        'player.episodesError': 'Ошибка загрузки серий',
        'player.streamError': 'Не получилось загрузить эту серию',
        'player.videoError': 'Ошибка видео: ',
        'player.reconnecting': 'Обрыв связи — переподключаемся…',
        'player.unsupported': 'Этот браузер не умеет воспроизводить видео. Открой Animei на телефоне или компьютере — animei.space',
        'player.movie': 'Фильм',
        'player.jpAudio': 'япон. озвучка',
        'player.episode': 'серия',
        'controls.translation': 'Субтитры',
        'controls.episode': 'Серия',
        'controls.groupWatch': 'Что смотрим',
        'controls.groupHow': 'Как смотрим',
        'controls.done': 'Готово',
        'controls.autopause.row': 'Пауза после каждой реплики',
        'controls.ru.row': 'Показывать перевод',
        'controls.reading.row': 'Чтение над словами',
        'controls.mode': 'Режим',
        'controls.autopause': '⏸ Авто-пауза',
        'controls.autopause.title': 'Пауза после каждой реплики (S)',
        'controls.ru': 'Перевод',
        'controls.ru.title': 'Показывать перевод под видео и в списке субтитров',
        'controls.hideVideo': 'Скрыть видео',
        'controls.showVideo': 'Показать видео',
        'controls.hideVideo.title': 'Спрятать картинку, оставить звук и субтитры — тренировка на слух',
        'player.videoHidden': 'Видео скрыто — звук играет',
        'hotkeys.title': 'Горячие клавиши',
        'hotkeys.space': 'пауза',
        'hotkeys.a': 'повторить реплику',
        'player.coverageShort': 'знакомо {p}%',
        'player.coverage': 'Ты знаешь {p}% слов этой серии ({k} из {n})',
        'hotkeys.s': 'авто-пауза',
        'hotkeys.d': 'следующая',
        'hotkeys.f': 'весь экран',
        'hotkeys.c': 'субтитры на видео',
        'ui.subs.title': 'Субтитры на видео (C)',
        'hotkeys.click': 'клик по слову',
        'hotkeys.dict': 'словарь',
        'ui.play.title': 'Играть/пауза (Space)',
        'ui.mute.title': 'Звук (M)',
        'ui.speed.title': 'Скорость воспроизведения',
        'ui.fs.title': 'Во весь экран (F)',
        'ui.nextEp.title': 'Следующая серия',
        'ui.skipOp': 'Пропустить опенинг',
        'ui.skipEd': 'Пропустить концовку',
        'eps.title': 'Серии',
        'eps.count': '{cur} из {total}',
        'eps.number': '№ серии',
        'ui.theater.title': 'Кино-режим: видео + субтитры сбоку',
        'dump.title': 'Скачать серию с субтитрами',
        'dump.group': 'Для админа',
        'dump.open': 'Скачать серию',
        'dump.range.s30': '30 с отсюда',
        'dump.range.m2': '2 мин отсюда',
        'dump.range.full': 'Серия целиком',
        'dump.started': 'Выгрузка фрагмента началась',
        'dump.startedFull': 'Выгрузка серии началась',
        'dump.noStream': 'Поток ещё не загружен',
        'dump.denied': 'Нет доступа к выгрузке',
        'dump.error': 'Не удалось начать выгрузку',
        'dump.busy': 'Уже идёт выгрузка — дождитесь её конца',
        'transcript.title': 'Субтитры',
        'subs.searching': 'Ищем японские субтитры…',
        'subs.searchingAny': 'Ищем субтитры…',
        'subs.syncing': 'Синхронизируем субтитры со звуком…',
        'subs.notFound': 'Для этого тайтла нет японских сабов в архиве 😔 Видео можно смотреть без них',
        'subs.error': 'Не удалось загрузить субтитры',
        'subs.searchingEn': 'Ищем английские субтитры…',
        'subs.foreignEn': 'Английский текст взят с другого источника — тайминг может разойтись с видео. Если так, подвинь субтитры: «Не совпадают субтитры?».',
        'player.enFallbackTrack': 'У этой серии нет озвучки на первом источнике — переключаю на второй.',
        'player.trackFallback': 'С этого источника серия не загрузилась — переключаю на другую дорожку.',
        'player.kaaFallback': 'Источник видео сбоит — переключаю на запасной, продолжим с того же места.',
        'player.mtFailed': 'Переводчик не ответил — показаны субтитры без перевода.',
        'player.subsLangMissing': 'К этой серии у источника нет субтитров на выбранном языке — показаны те, что есть.',
        'player.wordHint': 'Нажми на любое слово',
        'player.wordHintSub': 'перевод, чтение и сохранение в карточки',
        'subs.notFoundEn': 'Английских субтитров к этой серии нет 😔 Видео можно смотреть без них',
        'player.enFallback': 'Английской дорожки у этого тайтла нет — здесь японские субтитры. Английская озвучка есть, например, у «Фрирен», «Клинка, рассекающего демонов», «Дандадан», «Атаки титанов», «Тетради смерти».',
        'beginner.enOnly': 'Стартовые колоды пока только для японского. В английском режиме начни с серии: открой аниме с английской озвучкой и тапай слова в субтитрах.',
        'beginner.enOnly.cta': 'Смотреть аниме',
        'subs.synced': 'Сабы подогнаны под текущий момент',
        'subs.wrong': 'Не совпадают субтитры?',
        'subs.wrong.title': 'Субтитры не совпадают со звуком? Синхронизировать точно',
        'edeck.label': 'Карточки',
        'edeck.btn': 'Авто-колода',
        'edeck.hint': 'Собери колоду из этой серии',
        'edeck.hintSub': 'простые слова серии сразу в карточки',
        'edeck.btn.title': 'Собрать колоду из простых слов этой серии или всего аниме',
        'edeck.title': 'Авто-колода',
        'edeck.sub': 'Простые слова (N5–N4) из этой серии. Сними галочки с ненужных.',
        'edeck.selectAll': 'Выбрать все',
        'edeck.selected': 'выбрано {n} из {m}',
        'edeck.createIdle': 'Создать колоду',
        'edeck.create': 'Создать колоду ({n})',
        'edeck.creating': 'Сохраняем {i}/{n}…',
        'edeck.done': 'Колода «{name}» создана: слов — {n}',
        'edeck.partial': 'Колода создана, но сохранилось лишь {k} из {n} слов',
        'edeck.fewWords': 'В этой серии не нашлось достаточно простых (N5–N4) слов',
        'edeck.error': 'Не удалось создать колоду',
        'edeck.freq.title': 'Сколько раз слово встречается в серии',
        'edeck.more.title': 'Другие действия со словами серии',
        'edeck.scope.episode': 'Эта серия',
        'edeck.scope.anime': 'Всё аниме',
        'edeck.sub.anime': 'Частые слова из первых серий тайтла. Сними галочки с ненужных.',
        'edeck.scan': 'Сканируем серии: {i}/{n}…',
        'edeck.sync': 'Синхронизируем серию {n}…',
        'edeck.ep': 'эп {n}',
        'edeck.empty': 'Подходящих слов не нашлось — попробуй другой уровень',
        'kwords.menu': 'Выбрать уже известные слова',
        'kwords.title': 'Уже известные слова',
        'kwords.sub': 'Отметь знакомые слова этой серии: они не попадут в авто-колоду и зачтутся в покрытие.',
        'kwords.filter.all': 'Все',
        'kwords.filter.new': 'Новые',
        'kwords.filter.known': 'Знаю',
        'kwords.markVisible': 'Отметить все',
        'kwords.unmarkVisible': 'Снять все',
        'kwords.saveIdle': 'Сохранить',
        'kwords.save': 'Сохранить ({n})',
        'kwords.saved': 'Отмечено как известные: +{a}',
        'kwords.savedMixed': 'Известные слова обновлены: +{a}, −{r}',
        'kwords.savedRemoved': 'Снято отметок: {r}',
        'kwords.none': 'Слова этой серии ещё не разобраны',
        'kwords.empty': 'Ничего не нашлось',
        'kwords.allCards': 'Все слова этой серии уже в твоей коллекции',
        'subs.sync.title': 'Синхронизация субтитров',
        'subs.precise.btn': '🎯 Точно синхронизировать по звуку',
        'subs.precise.hint': 'Найдём точный сдвиг по звуку и сохраним его навсегда для этой серии.',
        'subs.precise.working': '🎧 Распознаём речь… это может занять пару минут. Найденный сдвиг сохранится навсегда для этой серии.',
        'subs.precise.done': '✓ Субтитры точно синхронизированы.',
        'subs.precise.consensus': '✓ Сдвиг взят с соседних серий — субтитры синхронны.',
        'subs.precise.retry': 'Подбор прервался. Нажмите ещё раз.',
        'subs.precise.fail': 'Не удалось точно подобрать. Сдвиньте субтитры вручную ниже.',
        'subs.wrongFile': 'Похоже, субтитры не от этой серии — содержание не совпадает с речью.',
        'subs.tryOther': 'Попробовать другой файл субтитров',
        'subs.otherLoaded': 'Загружен другой файл субтитров',
        'subs.noOther': 'Другого файла в архиве нет',
        'subs.manual.title': 'Сдвинуть вручную',
        'subs.manual.hint': '«+» — позже, «−» — раньше. Сохранится для этой серии.',
        'subs.manual.reset': 'Сбросить',
        'subs.manual.sec': 'с',
        'subs.backToCurrent': 'К текущей',
        'subs.backToCurrent.title': 'Вернуться к текущей реплике',
        'subs.pickManually': 'Выбрать субтитры вручную',
        'subs.picker.title': 'Выбрать субтитры вручную',
        'subs.picker.search': 'Название аниме на латинице',
        'subs.picker.filterFiles': 'Фильтр файлов (напр. S01E01 или - 01)',
        'subs.picker.hint': 'Введите название аниме на латинице',
        'subs.picker.searching': 'Ищем в архиве…',
        'subs.picker.nothing': 'Ничего не нашли — попробуйте другое название',
        'subs.picker.error': 'Архив субтитров не отвечает',
        'subs.picker.loadingFiles': 'Загружаем список серий…',
        'subs.picker.noFiles': 'В этом тайтле нет файлов субтитров',
        'subs.picker.chosen': 'Субтитры выбраны',
        'popup.searching': 'Ищем в словаре…',
        'popup.notFound': 'В словаре такого нет — но можно сохранить как есть',
        'popup.noResponse': 'Словарь не отвечает',
        'popup.known': 'Уже знаю это слово',
        'popup.known.title': 'Не предлагать это слово как новое',
        'popup.knownAdded': 'Отмечено как известное — карточка не нужна',
        'popup.seen': 'встретилось ×{n}',
        'player.noEnglishDub': 'Английской озвучки у этого тайтла нет: звук японский, субтитры английские',
        'player.noEnglish': 'У этого тайтла нет английской дорожки — смотрим по-японски. Английская озвучка есть, например, у «Фрирен», «Клинка», «Дандадан», «Атаки титанов»',
        'player.enTextNote': 'Английский текст — субтитры, а не сценарий дубляжа: формулировки могут отличаться от озвучки',
        'subs.englishDub': 'Английская озвучка',
        'popup.form': 'форма: {s}',
        'catalog.hintEn': 'Открой аниме с английской озвучкой (например, «Фрирен», «Клинок, рассекающий демонов», «Дандадан», «Атака титанов», «Тетрадь смерти») и тапай слова в субтитрах — они станут карточками.',
        'popup.save': 'Сохранить слово',
        'popup.saving': 'Сохраняем…',
        'popup.saved': '✓ Сохранено',
        'popup.savedSnack': 'Слово сохранено — появится в карточках',
        'popup.saveError': 'Не удалось сохранить — войди в аккаунт',
        'popup.loginNeeded': 'Войди в аккаунт, чтобы сохранять слова',
        'popup.common': 'частое слово',
        'popup.retry': 'Повторить',
        'popup.explain': 'Разобрать предложение',
        'popup.explaining': 'Готовим разбор…',
        'popup.explainLimited': 'Сервис перегружен — попробуй через минуту',
        'popup.explainError': 'Не удалось получить разбор — проверь соединение',
        'explain.translation': 'Перевод',
        'explain.parts': 'По частям',
        'explain.grammar': 'Грамматика',
        'explain.mnemonics': 'Как запомнить',
        'controls.reading.title': 'Чтение над словами: кана ⇄ ромадзи',
        'controls.reading.kana': 'Кана над словами',
        'controls.reading.romaji': 'Ромадзи над словами',
        'controls.season': 'Сезон',
        'controls.special': 'Спешл',
        'controls.settings': 'Настройки видео',
        'controls.collapse': 'Скрыть',
        'controls.expand': 'Показать',
        'mtab.subs': 'Субтитры',
        'mtab.settings': 'Настройки',
        'words.explain': 'ИИ-разбор предложения',
        'words.explainShort': 'Разбор',
        'words.explaining': 'Готовим разбор…',
        'words.explainError': 'Не удалось получить разбор — попробуй позже',
        'player.syncHint': 'Субтитры сами синхронизируются со звуком — обычно ничего настраивать не нужно.',
        'subs.notFoundLink': 'Загрузить своё видео с сабами',

        'study.title': 'Учёба',
        'study.back': '← Назад',
        'study.showAnswer': 'Показать ответ',
        'study.again': 'Забыл',
        'study.good': 'Помню',
        'study.hint.min': '< 1 мин',
        'study.hint.soon': '< 10 мин',
        'study.hint.tomorrow': 'завтра',
        'study.hint.days': 'через {n} дн',
        'study.hint.again': 'повторить ещё раз',
        'study.hint.next': 'перейти дальше',
        'study.new': 'Новые',
        'study.learning': 'Учу',
        'study.review': 'Повторить',
        'study.remaining': 'Осталось',
        'study.doneCount': 'Пройдено',
        'study.restart': 'Начать заново',
        'study.allDone': 'На сегодня всё',
        'study.nothingDue': 'Сейчас повторять нечего — загляни позже',
        'study.noWords': 'В коллекции пока нет слов. Добавляй их при просмотре аниме — кликом по слову в субтитрах.',
        'study.reviewed': 'Карточек пройдено:',
        'study.tomorrow': 'Завтра ждёт:',
        'study.alreadyKnow': 'Уже знаю это слово',
        'study.queuedNew': 'Новых слов ждёт в очереди:',
        'study.close': 'Закрыть',
        'study.listen': 'Озвучить',

        'starter.offer.title': 'Начни с готовой колоды',
        'starter.offer.text': 'Карточек пока нет. Добавь 15 простых слов из известных аниме и начни учиться прямо сейчас — свои слова соберёшь позже при просмотре.',
        'starter.add': 'Добавить 15 слов',
        'starter.open': 'Колода для новичков',
        'starter.added': 'Добавлено слов:',
        'starter.addOne': '+ В коллекцию',
        'starter.addedOne': '✓ В коллекции',
        'starter.addAll': 'Сохранить все {words}',
        'starter.fromAnime': 'Из аниме:',

        'home.due': 'к повторению',
        'home.new': 'новых',
        'home.today': 'Сегодня:',
        'home.allClear': 'На сегодня всё повторено ✓',
        'home.streak': '🔥 ',

        'plan.title': 'План на сегодня',
        'plan.reviews': 'повторений',
        'plan.min': 'мин',
        'plan.start': 'Начать',
        'plan.resume': 'Продолжить',
        'plan.of': 'из',
        'plan.done.title': 'На сегодня всё',
        'plan.done.sub': 'Новые слова придут из серий.',
        'plan.done.cta': 'Смотреть аниме',
        'plan.empty.title': 'Начни с готовой колоды',
        'plan.empty.sub': '15 карточек со сценами из культовых аниме. Понравятся — добавишь в свои слова.',
        'plan.empty.cta': 'Попробовать',
        'plan.emptyEn.title': 'Начни с серии на английском',
        'plan.emptyEn.sub': 'Открой аниме с английской озвучкой и тапай слова в субтитрах — они станут карточками.',
        'plan.emptyEn.cta': 'Смотреть аниме',
        // Переключатель изучаемого языка (меню профиля → шторка)
        'nav.learn': 'Учу',
        'learn.title': 'Что учим',
        'learn.sub': 'Слова, колоды и план дня у каждого языка свои. Стрик общий.',
        'learn.ja': 'Японский',
        'learn.ja.desc': 'аниме с оригинальной озвучкой',
        'learn.en': 'Английский',
        'learn.en.desc': 'те же аниме с английской озвучкой',
        'learn.en.short': 'English',
        'learn.soon': 'скоро',
        'week.title': 'Эта неделя',
        'week.days': 'Вс,Пн,Вт,Ср,Чт,Пт,Сб',
        'week.milestone': 'так держать!',
        'hub.more': 'Ещё',
        'hub.watchAnime': 'Смотреть аниме',
        'install.cta': 'Установить приложение',
        'install.ios': 'Нажми «Поделиться» в панели браузера и выбери «На экран „Домой“».',
        'install.hide': 'Скрыть',

        'words.syncPartial': 'Часть слов не перенеслась в аккаунт — они сохранены локально и перенесутся позже',
        'words.title': 'Мои слова',
        'words.loading': 'Загрузка…',
        'words.empty': 'В коллекции пока нет слов. Кликай по словам в субтитрах во время просмотра — они появятся здесь.',
        'words.openCatalog': 'Открыть каталог',
        'words.empty.title': 'С чего начнём?',
        'words.empty.watch': 'Смотреть аниме',
        'words.empty.watchText': 'Нажимай на слова в субтитрах — каждое сохранится вместе со своей сценой.',
        'words.empty.deck': 'Готовая колода',
        'words.empty.deckText': '50 простых слов из популярных аниме, у каждого — видеоклип.',
        'words.empty.deckBtn': 'Начать с 50 слов',
        'words.empty.import': 'Уже знаешь японский? Импорт из Anki или WaniKani',
        'words.empty.cards': 'друг|мечта|магия',
        'words.filter': 'Поиск по слову или переводу…',
        'words.filterShort': 'Поиск слова…',
        'words.nothingFound': 'Ничего не нашлось',
        'words.edit': 'Изменить',
        'words.cancel': 'Отмена',
        'words.save': 'Сохранить',
        'words.savedSnack': 'Сохранено',
        'words.delete.title': 'Удалить слово',
        'words.word': 'Слово',
        'words.reading': 'Чтение',
        'words.meaning': 'Значение',
        'words.sentence': 'Предложение',
        'words.sentenceTranslation': 'Перевод предложения',
        'words.hint': 'Подсказка',
        'words.export': 'Экспорт (текст)',
        'words.export.title': 'Простой текстовый файл — резервная копия',
        'words.exportAnki': 'Экспорт в Anki',
        'words.exportAnki.title': 'Готовая колода с аудио или видео из ваших клипов',
        'words.exportAnki.busy': 'Готовим колоду…',
        'words.exportAnki.deck': 'Что выгружаем',
        'words.exportAnki.deckAll': 'Все слова',
        'words.exportAnki.busyVideo': 'Режем видео… это займёт пару минут',
        'words.exportAnki.audio': 'Со звуком',
        'words.exportAnki.audioHint': 'Слово, перевод, пример и звук из клипа. Лёгкий файл',
        'words.exportAnki.video': 'С видео',
        'words.exportAnki.videoHint': 'Фрагмент аниме прямо в карточке. Файл в несколько раз тяжелее, сборка дольше',
        'words.exportAnki.done': 'Колода скачана — импортируйте файл в Anki',
        'words.exportAnki.fail': 'Не удалось собрать колоду. Попробуйте ещё раз',
        'words.videoPreparing': 'Видео готовится — появится через минуту',
        'words.clipFailed': 'Слово сохранено, но видео не удалось нарезать',
        'words.audioRemove': 'Убрать звук',
        'words.tts': 'Озвучка',
        'words.ttsGen': '🔊 Сгенерировать озвучку',
        'words.ttsRegen': 'Перегенерировать',
        'words.ttsBusy': 'Генерируем…',
        'words.ttsDone': 'Озвучка готова',
        'words.ttsFail': 'Не удалось сгенерировать озвучку',

        'decks.all': 'Все',
        'decks.pickAll': 'Все колоды',
        'decks.pickTitle': 'Показать колоду',
        'decks.allWords': 'Все слова',
        'decks.createFirst': 'Создать колоду',
        'decks.create': 'Создать колоду',
        'decks.study': 'Учить',
        'decks.manage': 'Управление колодой',
        'decks.add': 'Добавить в колоду',
        'decks.avatar': 'Аватарка тайтла',
        'decks.freeze': 'Заморозить колоду',
        'decks.unfreeze': 'Вернуть в учёбу',
        'decks.frozenNote': 'Заморожена — слова этой колоды не идут в ежедневную учёбу. Прогнать её вручную можно и так.',
        'decks.frozenOn': 'Колода заморожена — её слова не пойдут в учёбу',
        'decks.frozenOff': 'Колода вернулась в учёбу',
        'decks.lockedActive': 'Активная колода — снять отметку нельзя',
        'words.export.download': 'Скачать',
        'decks.sheetTitle': 'Добавить в колоды',
        'decks.noneYet': 'Колод пока нет — создайте первую',
        'decks.newTitle': 'Новая колода',
        'decks.namePlaceholder': 'Название колоды',
        'decks.created': 'Колода создана',
        'decks.added': 'Добавлено в колоду',
        'decks.removed': 'Убрано из колоды',
        'decks.hint': 'Собирайте слова в свои колоды и учите их отдельно. Колоды хранятся на этом устройстве.',
        'decks.hintSynced': 'Собирайте слова в свои колоды и учите их отдельно. Колоды синхронизируются с аккаунтом.',
        'decks.save': 'Сохранить',
        'decks.delete': 'Удалить колоду',
        'decks.deleteConfirm': 'Удалить колоду? Слова останутся в словаре.',
        'decks.deleted': 'Колода удалена',
        'decks.empty': 'В этой колоде пока нет слов. Добавьте их из словаря — кнопка «⋯» на карточке.',
        'decks.addedN': 'Добавлено в колоду: {n}',
        'decks.noDeck': 'Без колоды',
        'decks.noneEmpty': 'Все слова разложены по колодам',
        'words.deleteConfirmOne': 'Удалить слово «{w}»?',
        'words.deletedOne': 'Слово «{w}» удалено',
        'common.undo': 'Отменить',
        'common.cancel': 'Отмена',
        'common.retry': 'Повторить',
        'popup.saveErrorNet': 'Не удалось сохранить слово — проверь связь и попробуй ещё раз',
        'popup.knownDone': 'Известно',
        'words.actions': 'Действия',
        'words.copy': 'Скопировать',
        'words.copied': 'Скопировано',
        'words.select': 'Выбрать',
        'words.selectedN': 'Выбрано: {n}',
        'words.selectAll': 'Все',
        'words.toDeck': 'В колоду',
        'words.toDeckShort': '+ колода',
        'words.fromDeckShort': '− колода',
        'words.fromDeck': 'Из колоды',
        'words.bulkDelete': 'Удалить',
        'words.bulkDeleteConfirm': 'Удалить выбранные слова ({n})? Их нельзя будет восстановить.',
        'words.bulkDeleting': 'Удаляем {i}/{n}…',
        'words.bulkDeleteFailed': 'Не удалось удалить: {n}',
        'words.bulkDeleted': 'Удалено слов: {n}',
        'words.removedFromDeckN': 'Убрано из колоды: {n}',
        'words.close': 'Закрыть',
        'words.view.list': 'Список',
        'words.view.cards': 'Карточки',
        'words.filters': 'Фильтры',
        'words.filters.sort': 'Сортировка',
        'words.filters.freeze': 'Заморозка',
        'words.freeze.all': 'Все',
        'words.freeze.active': 'Только активные',
        'words.freeze.frozen': 'Только замороженные',
        'words.freeze': 'Заморозить',
        'words.unfreeze': 'Вернуть в учёбу',
        'words.frozenBadge': 'Заморожено — в учёбе не появится',
        'words.frozenOne': 'Слово заморожено — в учёбе не появится',
        'words.unfrozenOne': 'Слово вернулось в учёбу',
        'words.frozenN': 'Заморожено слов: {n}',
        'words.unfrozenN': 'Вернулось в учёбу: {n}',
        'words.freezeFailed': 'Не удалось изменить заморозку',
        'words.filters.reset': 'Сбросить',
        'words.filters.done': 'Показать ({n})',
        'words.sort.new': 'Сначала новые',
        'words.sort.old': 'Сначала старые',
        'words.sort.az': 'По алфавиту',
        'known.title': 'Известные слова',
        'known.import': 'Импорт известных слов',
        'known.hint': 'Подходит колода Anki (.apkg) — возьмём из неё уже изученные слова, — а также текстовые экспорты из jpdb, Takoboto, Akebi, LingQ, Migaku и других приложений (CSV/TSV/простой список: из каждой строки берём японское слово). WaniKani подключается по API-токену ниже. Эти слова считаются знакомыми: подсвечиваются в субтитрах, входят в процент покрытия и не предлагаются в колодах из серий. Список хранится на этом устройстве.',
        'known.apkgReading': 'Читаем колоду…',
        'known.apkgLearnedOnly': 'Только изученные ({k} из {n})',
        'known.apkgModern': 'Формат .apkg слишком новый. В Anki при экспорте включите «Support older Anki versions» или экспортируйте «Notes in Plain Text».',
        'known.apkgFail': 'Не удалось прочитать колоду Anki',
        'known.paste': 'Слова из Anki или простого списка…',
        'known.file': 'Выбрать файл',
        'known.recognized': 'Распознано слов: {n}',
        'known.importDo': 'Импортировать',
        'known.imported': 'Добавлено известных слов: {n}',
        'known.nothingNew': 'Новых слов нет — всё уже в списке',
        'known.none': 'Известных слов пока нет. Импортируйте список из Anki или другого приложения — эти слова перестанут предлагаться как новые.',
        'known.clear': 'Очистить список',
        'known.clearConfirm': 'Удалить все известные слова ({n})?',
        'known.cleared': 'Список очищен',
        'known.more': '…и ещё {n}',
        'known.toDeck': 'В колоду на повторение',
        'known.deckName': 'Известные слова',
        'known.toDeckConfirm': 'Создать карточки из {n} слов и собрать их в новую колоду? Чтение и перевод подтянем из словаря — это займёт немного времени.',
        'known.toDeckLimit': 'За раз берём не больше {n} слов — отфильтруйте список, если нужен другой набор.',
        'known.toDeckDone': 'Готово: {n} карточек в колоде «{d}»',
        'known.toDeckFail': 'Не получилось собрать колоду — попробуйте ещё раз',
        'known.wkToken': 'API-токен WaniKani',
        'known.wkLoad': 'Из WaniKani',
        'known.wkBusy': 'WaniKani: {n}…',
        'known.wkFail': 'WaniKani не ответил — проверьте API-токен',

        'feedback.title': 'Обратная связь',
        'feedback.text': 'Помоги сделать Animei ещё лучше — поделись мыслями, идеями или проблемами.',
        'feedback.telegram': 'Напиши нам в Telegram:',
        'feedback.write': 'Написать в Telegram',
        'feedback.thanks': 'Спасибо, что помогаешь!',

        'nav.settings': 'Настройки',
        'nav.progress': 'Мой прогресс',
        'progress.title': 'Мой прогресс',
        'progress.subtitle': 'Всё, что вы собрали и выучили',
        'progress.record': 'Рекорд серии: {n}',
        'progress.tile.words': 'Слов',
        'progress.tile.learned': 'Выучено',
        'progress.tile.learning': 'Изучается',
        'progress.tile.streak': 'Дней подряд',
        'progress.split.title': 'Состав словаря',
        'progress.split.note': 'карточек',
        'progress.split.fresh': 'Ещё не начато',
        'progress.split.frozen': 'Заморожено',
        'progress.cal.title': 'Занятия',
        'progress.cal.note': 'занимались {n} дней из {of}',
        'progress.growth.title': 'Пополнение словаря',
        'progress.growth.note': '+{n} за 8 недель',
        'progress.jlpt.title': 'Покрытие JLPT',
        'progress.jlpt.note': 'знаю + в работе',
        'progress.ahead.title': 'Что впереди',
        'progress.ahead.text': 'Сегодня к повторению: {due}. За ближайшую неделю подойдёт ещё {week}.',
        'progress.empty': 'Пока нечего показывать — соберите первые слова из аниме, и здесь появится прогресс.',
        'progress.emptyCta': 'Выбрать аниме',

        'settings.title': 'Настройки',
        'settings.general': 'Общие',
        'settings.account': 'Аккаунт',
        'settings.tab.app': 'Приложение',
        'settings.tab.account': 'Аккаунт',
        'settings.tab.progress': 'Прогресс',
        'settings.appearance': 'Оформление',
        'settings.theme': 'Тема',
        'settings.theme.dark': 'Тёмная',
        'settings.theme.light': 'Светлая',
        'settings.theme.system': 'Как в системе',
        'settings.language': 'Язык',
        'settings.subs': 'Субтитры',
        'settings.subSize': 'Размер субтитров',
        'settings.size.sm': 'Мелкий',
        'settings.size.md': 'Средний',
        'settings.size.lg': 'Крупный',
        'settings.transcription': 'Транскрипция',
        'settings.transcription.hint': 'Одна на всё приложение: чтение над субтитрами, в «Моих словах» и на карточках.',
        'settings.playerTranslation': 'Показывать перевод субтитров',
        'settings.playback': 'Воспроизведение и звук',
        'settings.study': 'Обучение',
        'settings.newPerDay': 'Новых карточек в день',
        'settings.newPerDay.hint': 'Слова сверх лимита не пропадают — ждут в очереди и вводятся в следующие дни.',
        'settings.volume': 'Громкость по умолчанию',
        'settings.autopause': 'Авто-пауза после реплики',
        'settings.loopClips': 'Зацикливать клипы слов',
        'settings.signedInAs': 'Вы вошли как',
        'settings.guest': 'Ты не вошёл — настройки хранятся только в этом браузере.',
        'settings.login': 'Войти',
        'settings.guestSync': 'Войди, чтобы слова и прогресс были на всех устройствах.',
        'settings.logout': 'Выйти',
        'settings.changePassword': 'Смена пароля',
        'settings.currentPassword': 'Текущий пароль',
        'settings.newPassword': 'Новый пароль',
        'settings.savePassword': 'Обновить пароль',
        'settings.passwordChanged': 'Пароль обновлён',
        'settings.passwordWrong': 'Неверный текущий пароль',
        'settings.passwordShort': 'Новый пароль слишком короткий (минимум 6)',
        'settings.passwordFields': 'Заполни оба поля',
        'settings.passwordError': 'Не удалось сменить пароль',
        'settings.saved': 'Сохранено',
        'settings.savedHint': 'Настройки применяются сразу',

        'study.settings.title': 'Настройки обучения',
        'study.settings.open': 'Настройки обучения',
        'study.settings.card': 'Карточка',
        'study.editCard': 'Редактировать карточку',
        'study.deleteFailed': 'Не удалось удалить слово',
        'study.transcription': 'Транскрипция слова',
        'study.transcription.kana': 'Хирагана',
        'study.transcription.romaji': 'Ромадзи',
        'study.transcription.both': 'Обе',
        'study.transcription.none': 'Скрыть',
        'study.sentenceRomaji': 'Транскрипция предложения',
        'study.autoplayClip': 'Автозапуск клипа',

        'clip.length': 'Длина аудио',
        'clip.start': 'Начало',
        'clip.end': 'Конец',
        'clip.earlier.title': 'Раньше на 1 секунду',
        'clip.later.title': 'Позже на 1 секунду',
        'clip.reset': 'Сброс',
        'clip.reset.title': 'Вернуть исходную длину',
        'clip.saved': 'Длина сохранена',
        'clip.edit.title': 'Видео-фрагмент',
        'clip.loading': 'Видео загружается…',
        'clip.preparing': 'Видео готовится…',
        'clip.unavailable': 'Видео недоступно',
        'clip.soon': 'Видео пока нет',
        'clip.recut': '🔄 Нарезать заново',
        'clip.recutting': 'Нарезаем видео заново…',
        'clip.recutDone': 'Видео нарезано заново',
        'clip.recutStale': 'Источник видео устарел — открой серию в плеере и сохрани слово ещё раз',
        'clip.recutFail': 'Не получилось нарезать — попробуй позже',

        'settings.autoSync': 'Автосинхронизация субтитров',

        // Ошибки сервера. Бэкенд присылает стабильный code, текст берём отсюда:
        // раньше в снекбар падал русский message с сервера на любом языке.
        'err.rateLimited': 'Слишком часто. Попробуйте через несколько минут.',
        'err.subsNotFound': 'Субтитры к этой серии не нашлись',
        'err.subsFailed': 'Не удалось получить субтитры',
        'err.dictDown': 'Словарь не отвечает',
        'err.translateDown': 'Переводчик не отвечает',
        'err.catalogDown': 'Каталог не отвечает',
        'err.animeNotFound': 'Тайтл не найден',
        'err.videoUnavailable': 'Видео недоступно',
        'err.wordsFailed': 'Не удалось синхронизировать известные слова',
        'err.tooMuch': 'Слишком много за один раз',
        'err.badRequest': 'Что-то пошло не так — попробуйте ещё раз',
        'err.badCredentials': 'Неверная почта или пароль',
        'err.needCredentials': 'Введите почту и пароль',
        'err.emailTaken': 'Такая почта уже занята',
        'err.socialFailed': 'Не удалось подтвердить вход',
        'err.noVerifiedEmail': 'У этого аккаунта нет подтверждённой почты',
        'err.unknown': 'Что-то пошло не так',

        // Подписи для скринридера (data-i18n-aria).
        'aria.play': 'Играть',
        'aria.volume': 'Громкость',
        'aria.close': 'Закрыть',
        'aria.nextEpisode': 'Следующая серия',
        'aria.playerSettings': 'Настройки просмотра',
        'aria.hide': 'Скрыть',
        'aria.subsOffset': 'Сдвиг субтитров в секундах',
        'aria.showPassword': 'Показать пароль',
        'aria.hidePassword': 'Скрыть пароль',
        // Прописи (/app/kanji/)
        'kanji.title': 'Sumi',
        'kanji.settings': 'Настройки Sumi',
        'kanji.allWords': 'Все слова',
        'kanji.hiragana': 'Хирагана',
        'kanji.katakana': 'Катакана',
        'kanji.nChars': 'знаков: {n}',
        'kanji.nDue': 'на сегодня {n}',
        'kanji.nNew': 'новых {n}',
        'kanji.emptyText': 'Здесь будут иероглифы из ваших слов. Сохраните пару слов из аниме — и они появятся в Sumi. А пока можно потренировать кану.',
        'kanji.emptyGo': 'Найти аниме',
        'kanji.reviewN': 'Повторить ({n})',
        'kanji.learnNew': 'Учить новые',
        'kanji.learnNewN': 'Новые ({n})',
        'kanji.cram': 'Писать всё',
        'kanji.tileDue': 'на сегодня',
        'kanji.tileLearned': 'выучено',
        'kanji.tileToday': 'написано сегодня',
        'kanji.streak': '{n} дн. подряд',
        'kanji.decks': 'Колоды',
        'kanji.more': 'Ещё',
        'kanji.deviceNote': 'Прогресс Sumi хранится на этом устройстве. Штрихи — KanjiVG (CC BY-SA 3.0).',
        'kanji.deckMeta': 'знаков: {n} · выучено {l}',
        'kanji.legendNew': 'новый',
        'kanji.legendSeen': 'учу',
        'kanji.legendLearned': 'выучен',
        'kanji.legendDue': 'пора повторить',
        'kanji.levelLine': 'Уровень {l} из {max} · повтор {due}',
        'kanji.notStarted': 'Ещё не писали',
        'kanji.dueNow': 'сейчас',
        'kanji.inHours': 'через {n} ч',
        'kanji.inDays': 'через {n} дн.',
        'kanji.write': 'Писать',
        'kanji.replay': 'Показать',
        'kanji.resetChar': 'Сбросить прогресс',
        'kanji.noStrokes': 'Для этого знака нет данных о штрихах',
        'kanji.strokesN': 'Штрихов: {n}',
        'kanji.parts': 'Части:',
        'kanji.tolerance': 'Строгость проверки',
        'kanji.tolStrict': 'Строго',
        'kanji.tolNormal': 'Обычно',
        'kanji.tolLoose': 'Мягко',
        'kanji.newPerSession': 'Новых знаков за сессию',
        'kanji.maxPerSession': 'Всего знаков за сессию',
        'kanji.snap': 'Принятый штрих',
        'kanji.snapOn': 'Выравнивать',
        'kanji.snapOff': 'Оставлять мой',
        'kanji.optNumbers': 'Номера штрихов при показе',
        'kanji.optSpeak': 'Озвучивать слово',
        'kanji.optVibrate': 'Вибрация',
        'kanji.credits': 'Штрихи — KanjiVG (CC BY-SA 3.0). Прогресс хранится на этом устройстве.',
        'kanji.nothingToDo': 'Пока нечего писать',
        'kanji.loading': 'Загружаю штрихи…',
        'kanji.quit': 'Выйти',
        'kanji.stageWatch': 'Смотри',
        'kanji.stageTrace': 'Обведи',
        'kanji.stageRecall': 'По памяти',
        'kanji.stageDone': 'Готово',
        'kanji.goWrite': 'Писать',
        'kanji.undo': 'Отменить штрих',
        'kanji.hint': 'Подсказка',
        'kanji.clear': 'Заново',
        'kanji.skip': 'Пропустить',
        'kanji.hintStroke': 'Штрих {n} — вот так',
        'kanji.errOrder': 'Сначала штрих {n}, а это был {m}',
        'kanji.errDirection': 'Направление: штрих идёт от точки',
        'kanji.errShape': 'Не похоже на штрих {n}',
        'kanji.traceDone': 'Теперь по памяти',
        'kanji.grade_easy': 'Легко',
        'kanji.grade_good': 'Хорошо',
        'kanji.grade_hard': 'С трудом',
        'kanji.grade_again': 'Не вспомнилось',
        'kanji.perfect': 'Без единой ошибки',
        'kanji.missesN': 'ошибок: {n}',
        'kanji.hintsN': 'подсказок: {n}',
        'kanji.willRepeat': 'повторим в конце',
        'kanji.again': 'Ещё раз',
        'kanji.next': 'Дальше',
        'kanji.sessionDone': 'Сессия окончена',
        'kanji.sumWritten': 'написано',
        'kanji.sumPerfect': 'без ошибок',
        'kanji.sumHard': 'с трудом',
        'kanji.sumTime': 'Минут: {n}',
        'kanji.oneMore': 'Ещё сессия',
        'kanji.toHome': 'На главную',
        'decks.write': 'Sumi',
    },

    // uk/en живут в js/i18n/{uk,en}.js и грузятся лениво только для
    // выбранного языка (см. инлайн-загрузчик в <head> страниц).
    get uk() { return window.I18N_UK; },
    get en() { return window.I18N_EN; },
};

const LANG_KEY = 'animei:lang';

// Формы слова «серия» для правильного согласования с числом.
// ru/uk: [1 серия, 2–4 серии, 5+ серий]; en: [1 episode, N episodes].
const EPISODE_FORMS = {
    ru: ['серия', 'серии', 'серий'],
    uk: ['серія', 'серії', 'серій'],
    en: ['episode', 'episodes', 'episodes'],
};

function pluralIndex(n, lang) {
    if (lang === 'en') return n === 1 ? 0 : 1;
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 0;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 1;
    return 2;
}

// «12 серий», «2 серии», «1 серия» — с правильным окончанием под число.
function tEpisodes(n) {
    const lang = getLang();
    const forms = EPISODE_FORMS[lang] || EPISODE_FORMS.ru;
    return n + ' ' + forms[pluralIndex(n, lang)];
}

// «5 дней подряд» — серия занятий без пропусков.
const STREAK_FORMS = {
    ru: ['день подряд', 'дня подряд', 'дней подряд'],
    uk: ['день поспіль', 'дні поспіль', 'днів поспіль'],
    en: ['day streak', 'day streak', 'day streak'],
};

// «40 слов», «2 слова», «1 слово» — счётчик в переключателе изучаемого языка.
const WORD_FORMS = {
    ru: ['слово', 'слова', 'слов'],
    uk: ['слово', 'слова', 'слів'],
    en: ['word', 'words', 'words'],
};

function tWords(n) {
    const lang = getLang();
    const forms = WORD_FORMS[lang] || WORD_FORMS.ru;
    return n + ' ' + forms[pluralIndex(n, lang)];
}

function tStreak(n) {
    const lang = getLang();
    const forms = STREAK_FORMS[lang] || STREAK_FORMS.ru;
    return n + ' ' + forms[pluralIndex(n, lang)];
}

// Язык браузера/системы, если пользователь ещё не выбирал вручную.
// Поддерживаем ru / uk / en; всё остальное — английский по умолчанию.
function detectLang() {
    // Сначала язык самого браузера (navigator.language), затем остальной список.
    const prefs = [navigator.language, ...(navigator.languages || [])].filter(Boolean);
    for (const raw of prefs) {
        const code = String(raw).toLowerCase().split('-')[0];
        if (I18N[code]) return code;
    }
    return 'en';
}

// t() зовётся на каждый переводимый узел и в циклах рендера — язык считаем один
// раз, а не читаем localStorage при каждом вызове. Смена языка перезагружает
// страницу (mountLangSwitcher), так что кэш устареть не может.
let cachedLang = null;
function getLang() {
    if (cachedLang) return cachedLang;
    const saved = localStorage.getItem(LANG_KEY);
    // Явный выбор пользователя важнее системного языка.
    cachedLang = I18N[saved] ? saved : detectLang();
    return cachedLang;
}

function t(key) {
    return I18N[getLang()][key] ?? I18N.ru[key] ?? key;
}

// Название тайтла по локали: для RU — русское (Shikimori.russian), для остальных
// (uk/en) — ромадзи (Shikimori.name), т.к. украинских/английских названий у нас
// нет, а ромадзи — международный стандарт (лучше, чем показывать русское).
function animeTitle(a) {
    if (!a) return '';
    return getLang() === 'ru' ? (a.russian || a.name || '') : (a.name || a.russian || '');
}

// Язык перевода субтитров и фраз следует за языком интерфейса
function subsLang() {
    const lang = getLang();
    return ['uk', 'en'].includes(lang) ? lang : 'ru';
}

// Куда ведёт «наше сообщество»: у русского и украинского — Telegram,
// у остальных Discord (на западе языковые сообщества живут там, телеграм
// им ничего не говорит). kind выбирает значок у ссылки.
const CHATS = {
    ru: { url: 'https://t.me/animei_ru', label: 't.me/animei_ru', kind: 'tg' },
    uk: { url: 'https://t.me/animei_ua', label: 't.me/animei_ua', kind: 'tg' },
    en: { url: 'https://discord.gg/k9fMFHVqj', label: 'discord.gg/k9fMFHVqj', kind: 'dc' },
};

function applyI18n() {
    document.documentElement.lang = getLang();

    // Ключа нет в словаре (например, офлайн достался устаревший i18n.js) —
    // оставляем текст из разметки, а не показываем сам ключ вроде «nav.apps».
    const tr = (key, fallback) => { const s = t(key); return s === key && fallback ? fallback : s; };
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = tr(el.dataset.i18n, el.textContent);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.placeholder = tr(el.dataset.i18nPlaceholder, el.placeholder);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.title = tr(el.dataset.i18nTitle, el.title);
    });
    // aria-label глазами не видно, но скринридер читает именно его — без этого
    // на английском интерфейсе кнопки плеера озвучивались по-русски.
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        el.setAttribute('aria-label', tr(el.dataset.i18nAria, el.getAttribute('aria-label')));
    });
    // Ссылки на сообщество ведут туда, где говорят на языке интерфейса
    // (data-chat-link — на ссылке, data-chat-ico — на значках рядом).
    const chat = CHATS[getLang()] || CHATS.en;
    document.querySelectorAll('[data-chat-link]').forEach((el) => {
        el.href = chat.url;
        el.title = chat.label;
        // data-chat-link="text" — ссылка, у которой адрес и есть подпись
        if (el.dataset.chatLink === 'text') el.textContent = chat.label;
    });
    document.querySelectorAll('[data-chat-ico]').forEach((el) => {
        // Значки — inline-SVG: у SVGElement нет свойства .hidden (оно только у
        // HTMLElement), присваивание молча создавало expando и атрибут не менял —
        // поэтому телеграм и дискорд показывались одновременно. Только атрибут.
        if (el.dataset.chatIco === chat.kind) el.removeAttribute('hidden');
        else el.setAttribute('hidden', '');
    });
}

// Переключатель языка в шапке (вставляется на каждой странице)
function mountLangSwitcher() {
    const right = document.querySelector('.header__right');
    if (!right) return;

    // Свой выпадающий список вместо <select>: закрытая пилюля стилизовалась,
    // а раскрытый список был браузерным и выбивался из интерфейса. Рисуем меню
    // как у профиля (.profile-menu): пилюля-кнопка + список пунктов под ней.
    const LANGS = [['ru', 'RU', 'Русский'], ['uk', 'UA', 'Українська'], ['en', 'EN', 'English']];
    const cur = getLang();
    const wrap = document.createElement('div');
    wrap.className = 'lang-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-select';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = (LANGS.find((l) => l[0] === cur) || LANGS[0])[1];

    const menu = document.createElement('div');
    menu.className = 'lang-menu';
    menu.setAttribute('role', 'listbox');
    for (const [code, label, name] of LANGS) {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'lang-menu__opt' + (code === cur ? ' is-active' : '');
        opt.setAttribute('role', 'option');
        opt.setAttribute('aria-selected', code === cur ? 'true' : 'false');
        const code_ = document.createElement('span');
        code_.className = 'lang-menu__code';
        code_.textContent = label;
        const name_ = document.createElement('span');
        name_.className = 'lang-menu__name';
        name_.textContent = name;
        opt.appendChild(code_);
        opt.appendChild(name_);
        opt.addEventListener('click', () => {
            if (code === cur) { close(); return; }
            localStorage.setItem(LANG_KEY, code);
            // Проще перезагрузить: динамические тексты тоже подтянутся на новом языке
            window.location.reload();
        });
        menu.appendChild(opt);
    }

    const close = () => {
        wrap.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !wrap.classList.contains('open');
        wrap.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && wrap.classList.contains('open')) { close(); btn.focus(); }
    });

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    right.insertBefore(wrap, right.firstChild);
}

// Ссылка «На сайт» — со страниц приложения обратно на лендинг (в меню-сайдбар)
function mountSiteLink() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar || sidebar.querySelector('.sidebar__site')) return;
    const a = document.createElement('a');
    a.href = '/';
    a.className = 'sidebar__site';
    a.setAttribute('data-i18n', 'nav.site');
    a.textContent = t('nav.site');
    sidebar.appendChild(a);
}

document.addEventListener('DOMContentLoaded', () => {
    mountLangSwitcher();
    mountSiteLink();
    applyI18n();
});
