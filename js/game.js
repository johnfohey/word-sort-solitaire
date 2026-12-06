/* Word Sort Solitaire
 * A calm word-sorting solitaire. No ads, no lives, no purchases, no accounts.
 * All progress stays on this device (localStorage).
 */
(() => {
  'use strict';

  const SAVE_KEY = 'wordSortSolitaire.save.v1';
  const HINTS_PER_LEVEL = 3;
  const JOKERS_PER_LEVEL = 1;
  const BANDS = ['Seedling', 'Sprout', 'Leaf', 'Branch', 'Grove'];

  const $ = (id) => document.getElementById(id);
  const els = {
    mapScreen: $('map-screen'), gameScreen: $('game-screen'), grid: $('level-grid'), mapProgress: $('map-progress'),
    board: $('board'), piles: $('piles'), deck: $('deck'), deckCount: $('deck-count'), waste: $('waste'),
    moves: $('moves-count'), levelLabel: $('level-label'), hint: $('btn-hint'), hintCount: $('hint-count'),
    joker: $('btn-joker'), jokerCount: $('joker-count'), toast: $('toast'),
    modal: $('modal'), modalTitle: $('modal-title'), modalBody: $('modal-body'), modalActions: $('modal-actions'),
  };

  let LEVELS = [];
  let G = null;          // the level being played
  let sel = null;        // selected card: { from: 'col', col: n } or { from: 'waste' }
  let toastTimer = 0;

  // ---------------- saving ----------------
  function readSave() {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (s && typeof s === 'object' && s.done) return s;
    } catch (e) { /* storage blocked or bad data: start fresh */ }
    return { done: {}, play: null };
  }
  let save = readSave();
  function writeSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode: play still works */ }
  }
  const isDone = (id) => Object.prototype.hasOwnProperty.call(save.done, id);
  const isOpen = (id) => id === 1 || isDone(id) || isDone(id - 1);

  // ---------------- levels ----------------
  async function loadLevels() {
    try {
      const res = await fetch('levels.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return (await res.json()).levels;
    } catch (e) {
      // Opened as a file, or fetch is blocked: use the script copy of the same data.
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'levels.js'; s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      return window.WSS_LEVELS.levels;
    }
  }

  function checkLevel(lv) {
    const owner = new Map();
    lv.categories.forEach((c, i) => c.words.forEach((w) => owner.set(w, i)));
    const dealt = [...lv.columns.flat(), ...lv.deck];
    return lv.categories.length === 4 && dealt.length === owner.size && dealt.every((w) => owner.has(w));
  }

  // ---------------- screens ----------------
  function show(screen) {
    els.mapScreen.classList.toggle('hidden', screen !== 'map');
    els.gameScreen.classList.toggle('hidden', screen !== 'game');
  }

  function renderMap() {
    const doneCount = Object.keys(save.done).length;
    els.mapProgress.textContent = `${doneCount} of ${LEVELS.length} levels clear`;
    els.grid.textContent = '';
    let scrollTo = null;
    LEVELS.forEach((lv, i) => {
      if (i % 20 === 0) {
        const h = document.createElement('div');
        h.className = 'band-title';
        h.textContent = `${BANDS[i / 20] || 'More'} · ${i + 1}–${Math.min(i + 20, LEVELS.length)}`;
        els.grid.appendChild(h);
      }
      const b = document.createElement('button');
      b.className = 'level-node';
      b.setAttribute('role', 'listitem');
      b.textContent = lv.id;
      if (isDone(lv.id)) { b.classList.add('done'); b.setAttribute('aria-label', `Level ${lv.id}, clear. Play again.`); }
      else if (isOpen(lv.id)) { b.classList.add('next'); b.setAttribute('aria-label', `Level ${lv.id}, play`); scrollTo = scrollTo || b; }
      else { b.classList.add('locked'); b.disabled = true; b.setAttribute('aria-label', `Level ${lv.id}, clear the level before it first`); }
      b.addEventListener('click', () => startLevel(lv.id));
      els.grid.appendChild(b);
    });
    show('map');
    if (scrollTo) requestAnimationFrame(() => scrollTo.scrollIntoView({ block: 'center' }));
  }

  // ---------------- game state ----------------
  function startLevel(id, fresh) {
    const lv = LEVELS[id - 1];
    if (!lv) return;
    const wordCat = {};
    lv.categories.forEach((c, i) => c.words.forEach((w) => { wordCat[w] = i; }));
    G = {
      id, level: lv, wordCat,
      longest: Math.max(...Object.keys(wordCat).map((w) => w.length)),
      startDepth: Math.max(...lv.columns.map((c) => c.length)),
      columns: lv.columns.map((c) => c.slice()),
      stock: lv.deck.slice(),
      waste: [],
      piles: [0, 1, 2, 3].map(() => ({ cat: null, cards: [] })),
      moves: lv.moves,
      hints: HINTS_PER_LEVEL,
      jokers: JOKERS_PER_LEVEL,
      over: false,
    };
    const saved = save.play;
    if (!fresh && saved && saved.id === id && saved.state) {
      try { Object.assign(G, JSON.parse(JSON.stringify(saved.state))); } catch (e) { /* ignore bad save */ }
    }
    sel = null;
    els.levelLabel.textContent = `Level ${id}`;
    show('game');
    render();
    persist();
    if (id === 1 && !fresh && !isDone(1) && !save.seenHelp) { save.seenHelp = true; writeSave(); showHelp(); }
  }

  function persist() {
    if (!G || G.over) return;
    const { columns, stock, waste, piles, moves, hints, jokers } = G;
    save.play = { id: G.id, state: { columns, stock, waste, piles, moves, hints, jokers } };
    writeSave();
  }

  const catOf = (word) => G.wordCat[word];
  const catName = (i) => G.level.categories[i].name;
  const catSize = (i) => G.level.categories[i].words.length;
  const pileOfCat = (cat) => G.piles.findIndex((p) => p.cat === cat);
  const cardsLeft = () => G.columns.reduce((n, c) => n + c.length, 0) + G.stock.length + G.waste.length;

  function topOf(s) {
    if (!s) return null;
    if (s.from === 'waste') return G.waste[G.waste.length - 1] || null;
    const c = G.columns[s.col];
    return c && c.length ? c[c.length - 1] : null;
  }
  function takeTop(s) {
    return s.from === 'waste' ? G.waste.pop() : G.columns[s.col].pop();
  }
  function playable() {
    const out = [];
    G.columns.forEach((c, i) => { if (c.length) out.push({ from: 'col', col: i }); });
    if (G.waste.length) out.push({ from: 'waste' });
    return out;
  }
  const sameSrc = (a, b) => a && b && a.from === b.from && (a.from === 'waste' || a.col === b.col);

  // ---------------- actions ----------------
  function select(s) {
    if (G.over) return;
    sel = sameSrc(sel, s) ? null : s;
    render();
  }

  function placeOnPile(p) {
    if (G.over) return;
    if (!sel) { toast('Tap a card first, then tap a group.'); return; }
    const word = topOf(sel);
    const cat = catOf(word);
    const pile = G.piles[p];
    const ok = pile.cat === cat || (pile.cat === null && pileOfCat(cat) === -1);
    if (ok) {
      putCard(sel, p);
    } else {
      // wrong pick: the card goes back and costs one move
      const was = sel;
      sel = null;
      if (G.moves <= 0) { render(); lose('That was not its group, and no moves are left.'); return; }
      G.moves--;
      buzz();
      toast(pile.cat === null ? `"${title(word)}" fits a group you already have.` : `"${title(word)}" is not in ${catName(pile.cat)}.`);
      render();
      flash(els.piles.children[p], 'flash-bad');
      const back = was.from === 'waste' ? els.waste.querySelector('.card') : els.board.querySelector(`.stack[data-col="${was.col}"] .card.top`);
      flash(back, 'bad');
      afterSpend();
    }
  }

  function putCard(s, p) {
    const word = takeTop(s);
    const cat = catOf(word);
    const pile = G.piles[p];
    const isNew = pile.cat === null;
    pile.cat = cat;
    pile.cards.push(word);
    sel = null;
    if (isNew) toast(`New group: ${catName(cat)}`);
    else if (pile.cards.length === catSize(cat)) toast(`${catName(cat)} is complete!`);
    render();
    flash(els.piles.children[p], 'flash-ok');
    if (cardsLeft() === 0) win(); else persist();
  }

  function spend(what) {
    if (G.moves <= 0) { toast(`No moves left for ${what}.`); return false; }
    G.moves--;
    return true;
  }
  function afterSpend() {
    if (G.over) return;
    if (G.moves < G.stock.length) {
      lose(G.moves === 0 ? 'No moves are left, and cards are still in the deck.'
        : `Only ${G.moves} move${G.moves === 1 ? '' : 's'} left, but ${G.stock.length} cards are still in the deck.`);
      return;
    }
    persist();
  }

  function draw() {
    if (G.over) return;
    if (!G.stock.length) { toast('The deck is empty.'); return; }
    if (!spend('a draw')) return;
    G.waste.push(G.stock.shift());
    sel = null;
    render();
    afterSpend();
  }

  function moveTo(col) {
    if (G.over || !sel) return;
    if (sel.from === 'col' && sel.col === col) return;
    if (!spend('a move')) return;
    G.columns[col].push(takeTop(sel));
    sel = null;
    render();
    afterSpend();
  }

  // pick a card for a hint or the Joker when none is selected
  function autoTarget(preferNewGroup) {
    const list = playable();
    if (!list.length) return null;
    if (preferNewGroup) {
      const fresh = list.find((s) => pileOfCat(catOf(topOf(s))) === -1);
      if (fresh) return fresh;
    }
    return list[0];
  }

  function useHint() {
    if (G.over) return;
    if (G.hints <= 0) { toast('No hints left on this level.'); return; }
    const target = sel || autoTarget(true);
    if (!target) { toast('Draw a card first.'); return; }
    const word = topOf(target);
    const cat = catOf(word);
    let p = pileOfCat(cat);
    G.hints--;
    sel = target;
    if (p === -1) {
      p = G.piles.findIndex((x) => x.cat === null);
      G.piles[p].cat = cat;  // label an empty pile with the new group
      toast(`"${title(word)}" goes in a new group: ${catName(cat)}`);
    } else {
      toast(`"${title(word)}" goes in ${catName(cat)}`);
    }
    render();
    flash(els.piles.children[p], 'hinted');
    persist();
  }

  function useJoker() {
    if (G.over) return;
    if (G.jokers <= 0) { toast('The Joker is used on this level.'); return; }
    const target = sel || autoTarget(false);
    if (!target) { toast('Draw a card first.'); return; }
    const cat = catOf(topOf(target));
    let p = pileOfCat(cat);
    if (p === -1) p = G.piles.findIndex((x) => x.cat === null);
    G.jokers--;
    putCard(target, p);
  }

  function win() {
    G.over = true;
    const left = G.moves;
    const best = save.done[G.id];
    save.done[G.id] = best === undefined ? left : Math.max(best, left);
    save.play = null;
    writeSave();
    const next = G.id < LEVELS.length ? G.id + 1 : null;
    const groups = G.level.categories.map((c) => `<div><b>${esc(c.name)}</b>${c.words.map((w) => esc(title(w))).join(', ')}</div>`).join('');
    openModal(`Level ${G.id} clear!`,
      `<div class="result-big"><b>${left}</b>move${left === 1 ? '' : 's'} left</div><div class="group-list">${groups}</div>`,
      [
        next ? { label: `Play level ${next}`, cls: 'btn', fn: () => startLevel(next, true) }
             : { label: 'You cleared all 100 levels!', cls: 'btn', fn: renderMap },
        { label: 'Level map', cls: 'btn secondary', fn: renderMap },
      ]);
  }

  function lose(reason) {
    G.over = true;
    save.play = null;
    writeSave();
    render();
    openModal('Out of moves', `<p>${esc(reason)}</p><p class="muted">Try again. Hints and the Joker refill every time.</p>`, [
      { label: 'Try again', cls: 'btn', fn: () => startLevel(G.id, true) },
      { label: 'Level map', cls: 'btn secondary', fn: renderMap },
    ]);
  }

  // ---------------- rendering ----------------
  function render() {
    els.moves.textContent = G.moves;
    els.moves.parentElement.classList.toggle('low', G.moves <= 3);
    els.hintCount.textContent = G.hints;
    els.jokerCount.textContent = G.jokers;
    els.hint.disabled = G.hints <= 0;
    els.joker.disabled = G.jokers <= 0;
    els.deckCount.textContent = G.stock.length;
    els.deck.classList.toggle('empty', !G.stock.length);
    els.deck.setAttribute('aria-label', G.stock.length ? `Draw a card, ${G.stock.length} left, costs 1 move` : 'Deck is empty');
    renderPiles();
    renderWaste();
    renderBoard();
  }

  function renderPiles() {
    els.piles.textContent = '';
    G.piles.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'pile';
      b.dataset.pile = i;
      if (p.cat === null) {
        b.innerHTML = '<span class="pile-q">?</span><span class="pile-count">New group</span>';
        b.setAttribute('aria-label', 'Empty group pile');
      } else {
        const n = p.cards.length, total = catSize(p.cat);
        b.classList.add('claimed');
        if (n === total) b.classList.add('full');
        const name = document.createElement('span'); name.className = 'pile-name'; name.textContent = catName(p.cat);
        const longWord = Math.max(...catName(p.cat).split(/\s+/).map((w) => w.length));
        if (longWord >= 9) name.classList.add('small');
        const count = document.createElement('span'); count.className = 'pile-count'; count.textContent = n === total ? 'Done ✓' : `${n} / ${total}`;
        b.append(name, count);
        if (n && n < total) { const last = document.createElement('span'); last.className = 'pile-last'; last.textContent = title(p.cards[n - 1]); b.append(last); }
        b.setAttribute('aria-label', `${catName(p.cat)}, ${n} of ${total}`);
      }
      if (sel) b.classList.add('armed');
      b.addEventListener('click', () => placeOnPile(i));
      els.piles.appendChild(b);
    });
  }

  function renderWaste() {
    els.waste.textContent = '';
    els.waste.classList.toggle('empty', !G.waste.length);
    if (!G.waste.length) return;
    if (G.waste.length > 1) { const u = document.createElement('div'); u.className = 'waste-under'; els.waste.appendChild(u); }
    const word = G.waste[G.waste.length - 1];
    const c = document.createElement('button');
    c.className = 'card face';
    if (sel && sel.from === 'waste') c.classList.add('selected');
    c.textContent = title(word);
    c.style.fontSize = fit(word, Math.min(170, els.waste.clientWidth || 150), 23) + 'px';
    c.setAttribute('aria-label', `Drawn card ${title(word)}`);
    c.addEventListener('click', () => select({ from: 'waste' }));
    els.waste.appendChild(c);
  }

  function renderBoard() {
    const board = els.board;
    const n = G.columns.length;
    const W = board.clientWidth, H = board.clientHeight;
    const gap = n >= 6 ? 6 : 8;
    const depth = Math.max(G.startDepth + 1, ...G.columns.map((c) => c.length + (sel ? 1 : 0)));
    const colW = (W - gap * (n - 1)) / n;
    const needW = G.longest * 0.62 * 18 + 18;
    const mode = colW >= Math.max(needW, 86) ? 'cols' : 'rows';
    let cardW, cardH, dx = 0, dy = 0, base, rowGap = gap;
    if (mode === 'rows') {
      const rowH = Math.min(74, (H - gap * (n - 1)) / n);
      cardH = Math.max(40, rowH);
      rowGap = Math.max(gap, Math.min(18, (H - cardH * n) / Math.max(1, n - 1)));
      cardW = Math.min(176, Math.max(112, W * 0.44));
      dx = depth > 1 ? Math.max(6, Math.min(16, (W - cardW - 96) / (depth - 1))) : 0;
      base = Math.min(24, cardH * 0.4);
    } else {
      cardW = Math.min(150, colW);
      cardH = Math.min(76, Math.max(54, cardW * 0.55));
      dy = depth > 1 ? Math.max(8, Math.min(24, (H - cardH * 2 - 8) / (depth - 1))) : 0;
      base = 21;
    }
    board.className = `board ${mode}`;
    board.style.setProperty('--card-w', cardW + 'px');
    board.style.setProperty('--card-h', cardH + 'px');
    board.style.setProperty('--gap', (mode === 'rows' ? rowGap : gap) + 'px');
    board.textContent = '';

    G.columns.forEach((col, ci) => {
      const st = document.createElement('div');
      st.className = 'stack';
      st.dataset.col = ci;
      if (!col.length) st.classList.add('empty');
      col.forEach((word, k) => {
        const isTop = k === col.length - 1;
        const c = document.createElement(isTop ? 'button' : 'div');
        c.style.left = k * dx + 'px';
        c.style.top = k * dy + 'px';
        if (isTop) {
          c.className = 'card face top';
          c.textContent = title(word);
          c.style.fontSize = fit(word, cardW, base) + 'px';
          c.setAttribute('aria-label', `${title(word)}, column ${ci + 1}`);
          if (sel && sel.from === 'col' && sel.col === ci) c.classList.add('selected');
        } else {
          c.className = 'card back';
          c.setAttribute('aria-hidden', 'true');
        }
        st.appendChild(c);
      });
      // when a card is selected, every other column offers a "move here" slot
      if (sel && !(sel.from === 'col' && sel.col === ci)) {
        const k = col.length;
        const slot = document.createElement('button');
        slot.className = 'move-slot';
        if (mode === 'rows') {
          const x = col.length ? Math.min((k - 1) * dx + cardW + 6, W - 84) : 0;
          slot.style.left = x + 'px'; slot.style.top = '0px';
          slot.style.width = (col.length ? 84 : cardW) + 'px';
        } else {
          slot.style.left = '0px';
          slot.style.top = (col.length ? Math.min((k - 1) * dy + cardH + 6, H - cardH) : 0) + 'px';
        }
        slot.innerHTML = 'Move here<small>1 move</small>';
        slot.setAttribute('aria-label', `Move card to column ${ci + 1}, costs 1 move`);
        st.appendChild(slot);
      }
      board.appendChild(st);
    });
  }

  function onBoardTap(e) {
    if (!G || G.over) return;
    const st = e.target.closest('.stack');
    if (!st) { if (sel) select(sel); return; }
    const col = Number(st.dataset.col);
    if (e.target.closest('.move-slot')) { moveTo(col); return; }
    if (e.target.closest('.card.top')) { select({ from: 'col', col }); return; }
    if (e.target.closest('.card.back')) {
      if (sel && !(sel.from === 'col' && sel.col === col)) { moveTo(col); return; }
      toast('Only the top card of a column can be played.');
      return;
    }
    if (sel && !(sel.from === 'col' && sel.col === col)) moveTo(col);
  }

  // ---------------- helpers ----------------
  function title(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function esc(s) { return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
  function fit(word, width, base) {
    return Math.max(12, Math.min(base, Math.floor((width - 20) / (word.length * 0.68))));
  }
  function flash(el, cls) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 1400);
  }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) { /* no vibration */ } }
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function openModal(titleText, bodyHtml, actions) {
    els.toast.classList.remove('show');
    els.modalTitle.textContent = titleText;
    els.modalBody.innerHTML = bodyHtml;
    els.modalActions.textContent = '';
    actions.forEach((a) => {
      const b = document.createElement('button');
      b.className = a.cls || 'btn';
      b.textContent = a.label;
      b.addEventListener('click', () => { closeModal(); if (a.fn) a.fn(); });
      els.modalActions.appendChild(b);
    });
    els.modal.classList.remove('hidden');
    const first = els.modalActions.querySelector('button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeModal() { els.modal.classList.add('hidden'); }

  function showHelp() {
    openModal('How to play', `
      <p>Every level has <b>4 hidden groups</b>. Sort every word card into its group.</p>
      <ul>
        <li>Tap a top card, then tap a group pile.</li>
        <li>An empty pile <b>?</b> starts a new group. The group name shows when the first card goes in.</li>
        <li>A right pick is <b>free</b>. A wrong pick costs <b>1 move</b>, and the card goes back.</li>
        <li>Moving a card to another column costs 1 move. It shows the card below.</li>
        <li>Tapping the deck draws a card. That costs 1 move.</li>
        <li>Clear the board before your moves run out. There is no timer.</li>
        <li><b>Hint</b> (3 per level) shows the group of a word. <b>Joker</b> (1 per level) puts a card in its group for you. Both are free and refill every level.</li>
      </ul>`, [{ label: 'Got it', cls: 'btn' }]);
  }

  function confirmReset() {
    openModal('Reset progress?', '<p>This clears every finished level on this device. You cannot undo it.</p>', [
      { label: 'Keep my progress', cls: 'btn' },
      { label: 'Reset', cls: 'btn danger', fn: () => { save = { done: {}, play: null, seenHelp: true }; writeSave(); renderMap(); } },
    ]);
  }

  // ---------------- wiring ----------------
  els.board.addEventListener('click', onBoardTap);
  els.deck.addEventListener('click', () => G && draw());
  els.hint.addEventListener('click', () => G && useHint());
  els.joker.addEventListener('click', () => G && useJoker());
  $('btn-map').addEventListener('click', () => { if (G && !G.over) persist(); renderMap(); });
  $('btn-restart').addEventListener('click', () => G && openModal('Restart level?', '<p>The level starts again with all moves, hints and the Joker.</p>', [
    { label: 'Restart', cls: 'btn', fn: () => startLevel(G.id, true) },
    { label: 'Keep playing', cls: 'btn secondary' },
  ]));
  $('btn-help').addEventListener('click', showHelp);
  $('btn-help-map').addEventListener('click', showHelp);
  $('btn-reset').addEventListener('click', confirmReset);
  els.modal.addEventListener('click', (e) => { if (e.target === els.modal && !(G && G.over)) closeModal(); });
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (G && !els.gameScreen.classList.contains('hidden')) render(); }, 80); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !els.modal.classList.contains('hidden') && !(G && G.over)) closeModal(); });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache not available here */ }));
  }

  // test hook (used by the automated checks; harmless for players)
  window.__wss = { get state() { return G; }, get save() { return save; }, startLevel, renderMap };

  loadLevels().then((levels) => {
    LEVELS = levels.filter(checkLevel);
    if (LEVELS.length !== levels.length) console.warn('Some levels failed the check and were skipped.');
    renderMap();
    if (save.play && isOpen(save.play.id)) startLevel(save.play.id);
  }).catch(() => {
    document.body.innerHTML = '<p class="noscript">The level file did not load. Open the game from a web server (see README).</p>';
  });
})();
