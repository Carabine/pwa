// Кнопка «Пропустить опенинг», а на концовке — «Следующая серия».
// Время берём у источника (MegaPlay, AnimeJoy размечают сами) или из базы AniSkip.
// База размечена под чужой монтаж (у «Дандадана» расходится на полминуты), поэтому
// её время сверяем с субтитрами: опенинг — это пауза в репликах примерно такой же
// длины. Паузы рядом нет — кнопки нет: лучше не показать, чем перемотать реплику.
(function () {
    const btn = document.getElementById('skip-btn');
    const label = document.getElementById('skip-btn-text');
    const seek = document.getElementById('seek');
    if (!btn || !seek) return;

    const MAX_SHIFT = 45;     // насколько пауза может отстоять от времени в базе, с
    const SLACK = 12;         // насколько пауза может быть короче песни, с
    const FRESH_MS = 10000;

    let raw = { key: '', list: [] };
    let memo = { deps: [], segs: [] };
    let shown = null;
    let freshTimer = null;

    const epNow = () => state.episodes[Number(episodeSelect.value)];

    function loadTimes() {
        const ep = epNow();
        // В режиме «сезоны внутри тайтла» номера второй части с базой не совпадают.
        const usable = ep && !(state.seasonMode === 'groups' && state.seasonIndex > 0);
        const key = usable ? shikimoriId + ':' + ep.number : '';
        if (raw.key === key) return;
        raw = { key, list: [] };
        if (!key) return;
        client.get('catalog/skip-times', { params: { shikimoriId, ep: ep.number }, silentErrors: true })
            .then(({ data }) => { if (raw.key === key) raw = { key, list: data.data || [] }; })
            .catch(() => {});
    }

    // Паузы между репликами во времени видео. Строки песен (♪) — не реплики.
    function pauses(dur) {
        const lines = state.cues
            .filter((c) => !/[♪♫♬]/.test(c.text || ''))
            .map((c) => { const off = cueOff(c); return [c.start + off, c.end + off]; })
            .sort((a, b) => a[0] - b[0]);
        const out = [];
        let from = 0;
        for (const [a, b] of lines) {
            if (a > from) out.push([from, a]);
            from = Math.max(from, b);
        }
        if (dur > from) out.push([from, dur]);
        return { out, last: from };
    }

    function fit(seg, gaps) {
        const len = seg.end - seg.start;
        let best = null;
        for (const [a, b] of gaps) {
            if (b - a < len - SLACK) continue;
            const start = Math.max(a, Math.min(seg.start, b - len));
            const cost = Math.abs(start - seg.start);
            if (cost <= MAX_SHIFT && (!best || cost < best.cost)) {
                best = { type: seg.type, start, end: Math.min(start + len, b), cost };
            }
        }
        return best;
    }

    const sane = (s, dur) => s && s.end - s.start >= 20 && s.end - s.start <= 150
        && (s.type === 'op' ? s.start < dur / 2 : s.start > dur / 2);

    function segments() {
        const dur = video.duration;
        if (!(dur > 0)) {
            if (memo.segs.length) drawMarks([], 1);
            memo = { deps: [], segs: [] };
            return [];
        }
        const deps = [raw.list, state.cues, state.offset, state.segs, state.megaIntro, state.megaOutro, dur];
        if (deps.every((d, i) => d === memo.deps[i])) return memo.segs;
        const { out: gaps, last } = pauses(dur);
        const segs = [];
        for (const [type, own] of [['op', state.megaIntro], ['ed', state.megaOutro]]) {
            let seg = own && { type, start: Number(own.start), end: Number(own.end) };
            if (!sane(seg, dur)) {
                const r = raw.list.find((x) => x.type === type);
                // Концовка привязана к концу серии — поправка на разницу длин.
                const shift = r && type === 'ed' ? dur - r.len : 0;
                seg = r && { type, start: r.start + shift, end: r.end + shift };
                if (!sane(seg, dur)) continue;
                if (state.cues.length) seg = fit(seg, gaps);
                else if (Math.abs(dur - r.len) > 2) continue;   // сверить не с чем
            }
            if (!seg) continue;
            // После концовки ещё есть реплики (сцена после титров, анонс) — не
            // уводим на следующую серию, а перематываем к ним.
            segs.push({ ...seg, more: type === 'ed' && last > seg.end });
        }
        memo = { deps, segs };
        drawMarks(segs, dur);
        return segs;
    }

    function drawMarks(segs, dur) {
        seek.querySelectorAll('.player-ui__seek-skip').forEach((el) => el.remove());
        for (const s of segs) {
            const el = document.createElement('div');
            el.className = 'player-ui__seek-skip';
            el.style.left = (s.start / dur * 100) + '%';
            el.style.width = ((s.end - s.start) / dur * 100) + '%';
            // Под заливкой просмотренного, чтобы позиция читалась поверх.
            seek.insertBefore(el, document.getElementById('seek-fill'));
        }
    }

    const nextIndex = () => {
        const i = Number(episodeSelect.value) + 1;
        return state.episodes[i] ? i : -1;
    };

    function update() {
        loadTimes();
        const t = video.currentTime;
        const seg = segments().find((s) => t >= s.start && t < s.end - 3) || null;
        const isNext = !!seg && seg.type === 'ed' && !seg.more;
        const on = seg && !(isNext && nextIndex() < 0) ? seg : null;
        if (on === shown) return;
        shown = on;
        clearTimeout(freshTimer);
        btn.hidden = !on;
        btn.classList.toggle('is-fresh', !!on);
        if (!on) return;
        label.textContent = window.t(on.type === 'op' ? 'ui.skipOp' : isNext ? 'ui.nextEp.title' : 'ui.skipEd');
        freshTimer = setTimeout(() => btn.classList.remove('is-fresh'), FRESH_MS);
    }

    btn.addEventListener('click', () => {
        if (!shown) return;
        if (window.animeiTrack) animeiTrack('skip_' + shown.type, raw.key);
        if (shown.type === 'ed' && !shown.more) selectEpisode(nextIndex());
        else { video.currentTime = shown.end; update(); }
        btn.blur();   // иначе пробел «нажмёт» кнопку ещё раз вместо паузы
    });
    ['timeupdate', 'seeked', 'durationchange', 'emptied'].forEach((e) => video.addEventListener(e, update));
})();
