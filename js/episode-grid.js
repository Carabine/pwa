// Сетка серий вместо системного списка: у селекта «Серия» на ПК, в строке под
// видео на телефоне и во весь экран. Сами селекты остаются источником данных
// (их читает весь плеер) — поверх лежит прозрачная кнопка, открывающая сетку.
(function () {
    let grid = null;
    let opener = null;

    function close() {
        if (!grid) return;
        grid.remove();
        grid = null;
        opener.setAttribute('aria-expanded', 'false');
        document.removeEventListener('pointerdown', onOutside, true);
        document.removeEventListener('keydown', onKey, true);
        window.removeEventListener('resize', close);
        document.removeEventListener('fullscreenchange', close);
    }
    function onOutside(e) {
        if (!grid.contains(e.target) && e.target !== opener) close();
    }
    function onKey(e) {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        close();
        opener.focus();
    }

    function pick(index) {
        close();
        if (String(index) === String(episodeSelect.value)) return;
        selectEpisode(index);
        setSheet(false);
    }

    function cells(options) {
        const box = document.createElement('div');
        box.className = 'ep-grid__cells';
        for (const opt of options) {
            const b = document.createElement('button');
            const index = Number(opt.value);
            b.type = 'button';
            b.className = 'ep-grid__cell';
            b.textContent = state.episodes[index]?.number ?? index + 1;
            b.setAttribute('aria-label', opt.textContent);
            b.title = opt.textContent;
            if (opt.value === episodeSelect.value) {
                b.classList.add('is-on');
                b.setAttribute('aria-current', 'true');
            }
            b.addEventListener('click', () => pick(index));
            box.appendChild(b);
        }
        return box;
    }

    function open(btn) {
        const total = episodeSelect.options.length;
        if (episodeSelect.disabled || total < 2) return;
        opener = btn;
        grid = document.createElement('div');
        grid.className = 'ep-grid';
        grid.setAttribute('role', 'dialog');
        grid.setAttribute('aria-label', window.t('eps.title'));

        const head = document.createElement('div');
        head.className = 'ep-grid__head';
        head.append(window.t('eps.title'));
        const count = document.createElement('span');
        count.className = 'ep-grid__count';
        count.textContent = window.t('eps.count')
            .replace('{cur}', episodeSelect.selectedIndex + 1).replace('{total}', total);
        head.appendChild(count);
        // Длинный сериал: быстрее набрать номер, чем листать.
        if (total > 50) {
            const no = document.createElement('input');
            no.className = 'ep-grid__no';
            no.inputMode = 'numeric';
            no.placeholder = window.t('eps.number');
            no.setAttribute('aria-label', window.t('eps.number'));
            no.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return;
                const i = state.episodes.findIndex((ep) => Number(ep.number) === Number(no.value));
                if (no.value && i >= 0) pick(i);
            });
            head.appendChild(no);
        }

        const list = document.createElement('div');
        list.className = 'ep-grid__list';
        const groups = episodeSelect.querySelectorAll('optgroup');
        if (groups.length) {
            groups.forEach((g) => {
                const label = document.createElement('div');
                label.className = 'ep-grid__label';
                label.textContent = g.label;
                list.append(label, cells(g.children));
            });
        } else {
            list.appendChild(cells(episodeSelect.options));
        }
        grid.append(head, list);
        // Во весь экран видно только содержимое полноэкранного элемента.
        (document.fullscreenElement || document.body).appendChild(grid);

        // Под кнопкой, если помещается, иначе над ней; по правому краю кнопки.
        const r = btn.getBoundingClientRect();
        const w = grid.offsetWidth;
        const h = grid.offsetHeight;
        const below = r.bottom + 8;
        const top = below + h <= window.innerHeight - 12 ? below : r.top - 8 - h;
        grid.style.top = Math.max(12, top) + 'px';
        grid.style.left = Math.min(window.innerWidth - w - 12, Math.max(12, r.right - w)) + 'px';

        const cur = list.querySelector('.is-on');
        if (cur) {
            list.scrollTop = cur.offsetTop - list.offsetTop - list.clientHeight / 2;
            cur.focus({ preventScroll: true });
        }
        btn.setAttribute('aria-expanded', 'true');
        document.addEventListener('pointerdown', onOutside, true);
        document.addEventListener('keydown', onKey, true);
        window.addEventListener('resize', close);
        document.addEventListener('fullscreenchange', close);
    }

    function cover(sel) {
        if (!sel || sel.parentElement.classList.contains('ep-pick')) return;
        const wrap = document.createElement('span');
        wrap.className = 'ep-pick';
        sel.replaceWith(wrap);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ep-pick__btn';
        btn.setAttribute('aria-label', window.t('eps.title'));
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', () => (grid ? close() : open(btn)));
        sel.tabIndex = -1;
        wrap.append(sel, btn);
    }

    cover(episodeSelect);
    cover(document.getElementById('fs-ep-select'));
    // Селект в строке под видео плеер создаёт сам, когда пришёл список серий.
    const mob = document.getElementById('mob-bar-ep-wrap');
    if (mob) {
        cover(document.getElementById('mob-bar-ep'));
        new MutationObserver(() => cover(document.getElementById('mob-bar-ep'))).observe(mob, { childList: true });
    }
})();
