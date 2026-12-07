/* Word Sort Solitaire
 * A calm word-sorting solitaire. No ads, no lives, no purchases, no accounts.
 * All progress stays on this device (localStorage).
 */
(() => {
  'use strict';

  const SAVE_KEY = 'wordSortSolitaire.save.v1';
  const HINTS_PER_LEVEL = 1;
  const UNDOS_PER_LEVEL = 1;
  // Every level has the same move budget. (The "moves" numbers in levels.json are not used.)
  const MOVE_BUDGET = 50;
  const JOKERS_PER_LEVEL = 1;
  // One band name per 20 levels on the level map (13 bands cover 250 levels).
  const BANDS = ['Seedling', 'Sprout', 'Leaf', 'Branch', 'Grove', 'Meadow', 'Orchard', 'Thicket',
    'Woodland', 'Forest', 'Valley', 'Highland', 'Summit'];

  const $ = (id) => document.getElementById(id);
  const els = {
    mapScreen: $('map-screen'), gameScreen: $('game-screen'), grid: $('level-grid'), mapProgress: $('map-progress'),
    board: $('board'), piles: $('piles'), deck: $('deck'), deckCount: $('deck-count'), waste: $('waste'),
    moves: $('moves-count'), ribbon: document.querySelector('.ribbon'), pips: $('pips'), levelLabel: $('level-label'),
    hint: $('btn-hint'), hintCount: $('hint-count'), undo: $('btn-undo'), undoCount: $('undo-count'),
    joker: $('btn-joker'), jokerCount: $('joker-count'), toast: $('toast'),
    modal: $('modal'), modalTitle: $('modal-title'), modalBody: $('modal-body'), modalActions: $('modal-actions'),
  };

  let LEVELS = [];
  let G = null;          // the level being played
  let sel = null;        // selected card: { from: 'col', col: n } or { from: 'waste' }
  let toastTimer = 0;
  let drag = null;       // the card being dragged, if any
  let suppressClickUntil = 0;
  const tapAllowed = () => performance.now() >= suppressClickUntil;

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
        h.textContent = `${BANDS[i / 20] || `Band ${i / 20 + 1}`} · ${i + 1}–${Math.min(i + 20, LEVELS.length)}`;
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
      startDepth: Math.max(...lv.columns.map((c) => c.length)),
      columns: lv.columns.map((c) => c.slice()),
      stock: lv.deck.slice(),
      waste: [],
      piles: [0, 1, 2, 3].map(() => ({ cat: null, cards: [] })),
      moves: MOVE_BUDGET,
      budget: MOVE_BUDGET,  // the budget this game started with
      hints: HINTS_PER_LEVEL,
      undos: UNDOS_PER_LEVEL,
      jokers: JOKERS_PER_LEVEL,
      last: null,     // the board before the last placement, column move or draw (for Undo)
      hinted: [],     // groups that a hint named before any card went in
      faceUp: lv.columns.map((c) => c[c.length - 1]),  // column cards a player has seen
      wrong: 0,       // wrong picks this level (Undo does not take them back)
      over: false,
    };
    const saved = save.play;
    if (!fresh && saved && saved.id === id && saved.state && !savedStateFits(saved.state, lv, wordCat)) {
      save.play = null;   // the level was rebuilt: start it fresh (finished levels stay)
      writeSave();
    } else if (!fresh && saved && saved.id === id && saved.state) {
      try { Object.assign(G, JSON.parse(JSON.stringify(saved.state))); } catch (e) { /* ignore bad save */ }
      if (typeof G.undos !== 'number') G.undos = UNDOS_PER_LEVEL;
      if (!Array.isArray(G.hinted)) G.hinted = [];
      if (!Array.isArray(G.faceUp)) G.faceUp = [];
      if (typeof G.wrong !== 'number') G.wrong = 0;
      // A game saved with a smaller budget gets the extra moves now.
      const extra = MOVE_BUDGET - (typeof saved.state.budget === 'number' ? saved.state.budget : lv.moves);
      if (extra > 0) { G.moves += extra; if (G.last) G.last.moves += extra; }
      G.budget = MOVE_BUDGET;
    }
    sel = null;
    els.levelLabel.textContent = `Level ${id}`;
    show('game');
    render();
    persist();
    if (id === 1 && !fresh && !isDone(1) && !save.seenHelp) { save.seenHelp = true; writeSave(); showHelp(); }
  }

  // A saved game fits only if every card in it belongs to this level's groups, and each
  // pile holds cards of its own group.
  function savedStateFits(st, lv, wordCat) {
    try {
      const all = [...st.columns.flat(), ...st.stock, ...st.waste, ...st.piles.flatMap((p) => p.cards)];
      const total = lv.categories.reduce((n, c) => n + c.words.length, 0);
      if (all.length !== total || new Set(all).size !== total) return false;
      if (!all.every((w) => Object.prototype.hasOwnProperty.call(wordCat, w))) return false;
      return st.piles.every((p) => p.cards.every((w) => wordCat[w] === p.cat));
    } catch (e) { return false; }
  }

  function persist() {
    if (!G || G.over) return;
    const { columns, stock, waste, piles, moves, budget, hints, undos, jokers, last, hinted, faceUp, wrong } = G;
    save.play = { id: G.id, state: { columns, stock, waste, piles, moves, budget, hints, undos, jokers, last, hinted, faceUp, wrong } };
    writeSave();
  }

  const catOf = (word) => G.wordCat[word];
  const catName = (i) => G.level.categories[i].name;
  const catSize = (i) => G.level.categories[i].words.length;
  const pileOfCat = (cat) => G.piles.findIndex((p) => p.cat === cat);
  // The crown card of a group is the first word of that category in levels.json.
  const crownOf = (cat) => G.level.categories[cat].words[0];
  const isCrown = (word) => crownOf(catOf(word)) === word;
  const isStarted = (cat) => G.piles.some((p) => p.cat === cat && p.cards.length > 0);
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
  // A started pile takes cards of its group. An empty pile (or one a hint named) takes only
  // the crown card of a group that is not started yet.
  const fitsPile = (word, p) => {
    const cat = catOf(word), pile = G.piles[p];
    if (pile.cards.length) return pile.cat === cat;
    if (!isCrown(word)) return false;
    return pile.cat === cat || (pile.cat === null && pileOfCat(cat) === -1);
  };
  function wrongPickMessage(word, p) {
    const pile = G.piles[p];
    if (!pile.cards.length && !isCrown(word)) return 'Only the crown card can start a new group.';
    if (pile.cat === null || !pile.cards.length) return `"${title(word)}" fits a group you already have.`;
    return `"${title(word)}" is not in ${catName(pile.cat)}.`;
  }

  // A card can move onto another column when that column is empty or its top card is the
  // same group. A move onto a different group is a wrong pick (the card goes back, 1 move).
  function canMoveTo(src, col) {
    if (!src || (src.from === 'col' && src.col === col)) return false;
    const target = G.columns[col];
    return !target.length || catOf(target[target.length - 1]) === catOf(topOf(src));
  }
  function noMatchMessage(src, col) {
    const target = G.columns[col];
    return `"${title(topOf(src))}" and "${title(target[target.length - 1])}" are not the same group.`;
  }
  // Every column's top card is face up. A card stays face up once it has been seen.
  function revealTops() {
    G.columns.forEach((c) => { if (c.length && !G.faceUp.includes(c[c.length - 1])) G.faceUp.push(c[c.length - 1]); });
  }

  // Undo keeps one copy of the board from before the last action.
  function snapshot() {
    const { columns, stock, waste, piles, moves, faceUp } = G;
    G.last = JSON.parse(JSON.stringify({ columns, stock, waste, piles, moves, faceUp }));
  }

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
    if (fitsPile(word, p)) {
      putCard(sel, p);
    } else {
      // wrong pick: the card goes back and costs one move
      const was = sel;
      sel = null;
      if (G.moves <= 0) { render(); lose('That was not its group, and no moves are left.'); return; }
      snapshot();
      G.moves--;
      G.wrong++;
      buzz();
      toast(wrongPickMessage(word, p));
      render();
      flash(els.piles.children[p], 'flash-bad');
      const back = was.from === 'waste' ? els.waste.querySelector('.card') : els.board.querySelector(`.stack[data-col="${was.col}"] .card.top`);
      flash(back, 'bad');
      afterSpend();
    }
  }

  function putCard(s, p) {
    snapshot();
    const word = takeTop(s);
    const cat = catOf(word);
    const pile = G.piles[p];
    const isNew = !pile.cards.length;
    pile.cat = cat;
    pile.cards.push(word);
    sel = null;
    if (isNew) toast(`New group: ${catName(cat)}`);
    else if (pile.cards.length === catSize(cat)) toast(`${catName(cat)} is complete!`);
    else hideToast();   // a right pick clears an earlier wrong-pick message
    render();
    flash(els.piles.children[p], 'flash-ok');
    if (cardsLeft() === 0) win(); else persist();
  }

  function spend(what) {
    if (G.moves <= 0) { toast(`No moves left for ${what}.`); return false; }
    snapshot();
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
    if (!G.stock.length) {
      // Deck empty: shuffle the drawn cards back into the deck and draw one (1 move).
      if (!G.waste.length) return;               // nothing to shuffle
      if (!spend('a draw')) return;
      const stuck = G.waste[G.waste.length - 1];
      const deck = G.waste.slice();
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      // with two or more cards, do not draw the card that was just stuck on top
      if (deck.length > 1 && deck[0] === stuck) { const k = 1 + Math.floor(Math.random() * (deck.length - 1)); [deck[0], deck[k]] = [deck[k], deck[0]]; }
      G.waste = [];
      G.stock = deck;
      G.waste.push(G.stock.shift());
      sel = null;
      toast('Deck shuffled');
      render();
      afterSpend();
      return;
    }
    if (!spend('a draw')) return;
    G.waste.push(G.stock.shift());
    sel = null;
    render();
    afterSpend();
  }

  function moveTo(col) {
    if (G.over || !sel) return;
    if (sel.from === 'col' && sel.col === col) return;
    if (!canMoveTo(sel, col)) {
      // wrong pick: the card goes back and costs one move
      const was = sel;
      const msg = noMatchMessage(sel, col);
      sel = null;
      if (G.moves <= 0) { render(); lose(`${msg} No moves are left.`); return; }
      snapshot();
      G.moves--;
      G.wrong++;
      buzz();
      toast(msg);
      render();
      const back = was.from === 'waste' ? els.waste.querySelector('.card') : els.board.querySelector(`.stack[data-col="${was.col}"] .card.top`);
      flash(back, 'bad');
      afterSpend();
      return;
    }
    // A move onto the same group, or into an empty column, costs 1 move. There is no limit
    // on how many, as long as moves are left. The lose rule applies after it, as after a draw.
    if (!spend('a move')) { sel = null; render(); return; }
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
    G.hints--;
    if (isStarted(cat)) {
      const p = pileOfCat(cat);
      sel = target;
      toast(`"${title(word)}" goes in ${catName(cat)}`);
      render();
      flash(els.piles.children[p], 'hinted');
      persist();
      return;
    }
    // The group has not started: start it with its crown card, as the Joker does.
    snapshot();
    const crown = crownOf(cat);
    const p = placeCrown(cat);
    if (word === crown) {
      sel = null;
      toast(`"${title(crown)}" is the crown card. New group: ${catName(cat)}`);
    } else {
      sel = target;
      toast(`Crown card "${title(crown)}" placed. "${title(word)}" goes in ${catName(cat)}`);
    }
    render();
    flash(els.piles.children[p], 'hinted');
    if (cardsLeft() === 0) win(); else afterSpend();
  }

  // Takes a group's crown card out of its column, the drawn pile or the deck and starts the
  // group with it, on the pile already named for the group or on an empty pile.
  function placeCrown(cat) {
    const crown = crownOf(cat);
    for (const list of [...G.columns, G.waste, G.stock]) {
      const i = list.indexOf(crown);
      if (i !== -1) { list.splice(i, 1); break; }
    }
    let p = pileOfCat(cat);
    if (p === -1) p = G.piles.findIndex((x) => x.cat === null);
    G.piles[p].cat = cat;
    G.piles[p].cards.push(crown);
    return p;
  }

  function useUndo() {
    if (G.over) return;
    if (G.undos <= 0) { toast('Undo is used on this level.'); return; }
    if (!G.last) { toast('Nothing to undo yet.'); return; }
    Object.assign(G, G.last);
    G.last = null;
    G.undos--;
    // a group that a hint named stays named
    G.hinted.forEach((cat) => {
      if (pileOfCat(cat) === -1) { const p = G.piles.findIndex((x) => x.cat === null); if (p !== -1) G.piles[p].cat = cat; }
    });
    sel = null;
    toast('Undone.');
    render();
    persist();
  }

  // Joker: if the card's group is not started, it places that group's crown card
  // (wherever it is). If the group is started, it places the card itself.
  function useJoker() {
    if (G.over) return;
    if (G.jokers <= 0) { toast('The Joker is used on this level.'); return; }
    const target = sel || autoTarget(false);
    if (!target) { toast('Draw a card first.'); return; }
    const cat = catOf(topOf(target));
    let p = pileOfCat(cat);
    if (p === -1) p = G.piles.findIndex((x) => x.cat === null);
    G.jokers--;
    if (isStarted(cat)) { putCard(target, p); return; }
    snapshot();
    const crown = crownOf(cat);
    p = placeCrown(cat);
    sel = null;
    toast(`Joker placed the crown card "${title(crown)}". New group: ${catName(cat)}`);
    render();
    flash(els.piles.children[p], 'flash-ok');
    if (cardsLeft() === 0) win(); else afterSpend();
  }

  // Stars: 3 for no wrong picks, 2 for one, 1 for more.
  const starsFor = (wrong) => (wrong === 0 ? 3 : wrong === 1 ? 2 : 1);

  // "16 levels to Branch": the next band after the furthest level cleared.
  function bandProgress() {
    const furthest = Math.max(0, ...Object.keys(save.done).map(Number));
    const doneCount = Object.keys(save.done).length;
    if (doneCount >= LEVELS.length) return 'You cleared every level!';
    const nextStart = Math.floor(furthest / 20) * 20 + 21;          // first level of the next band
    if (nextStart > LEVELS.length) return `${LEVELS.length - furthest} level${LEVELS.length - furthest === 1 ? '' : 's'} to the end of ${BANDS[Math.floor((LEVELS.length - 1) / 20)] || 'the map'}`;
    const name = BANDS[(nextStart - 1) / 20] || `Band ${(nextStart - 1) / 20 + 1}`;
    const left = nextStart - furthest - 1;
    return left === 0 ? `Next up: ${name}!` : `${left} level${left === 1 ? '' : 's'} to ${name}`;
  }

  function win() {
    G.over = true;
    const left = G.moves;
    const best = save.done[G.id];
    save.done[G.id] = best === undefined ? left : Math.max(best, left);
    save.play = null;
    writeSave();
    const next = G.id < LEVELS.length ? G.id + 1 : null;
    const stars = starsFor(G.wrong);
    const perfect = G.wrong === 0;
    const groups = G.level.categories.map((c) => `<div><b>${esc(c.name)}</b>${c.words.map((w) => esc(title(w))).join(', ')}</div>`).join('');
    const doneCount = Object.keys(save.done).length;
    openModal(`Level ${G.id} complete!`,
      `<div class="win-stars" role="img" aria-label="${stars} of 3 stars">${[0, 1, 2].map((i) => `<i class="star${i < stars ? ' earned' : ''}"></i>`).join('')}</div>
      <p class="win-result${perfect ? ' perfect' : ''}">${perfect ? 'Perfect!' : 'Level complete!'}</p>
      <div class="result-big"><b>${left}</b>move${left === 1 ? '' : 's'} left</div>
      <div class="win-progress"><p>You cleared ${doneCount} of ${LEVELS.length} levels</p><p class="muted">${esc(bandProgress())}</p></div>
      <div class="group-list">${groups}</div>`,
      [
        next ? { label: `Play level ${next}`, cls: 'btn', fn: () => startLevel(next, true) }
             : { label: `You cleared all ${LEVELS.length} levels!`, cls: 'btn', fn: renderMap },
        { label: 'Level map', cls: 'btn secondary', fn: renderMap },
      ], 'win');
    fillStars();
    celebrate();
  }

  // Earned stars light up one at a time, left to right.
  function fillStars() {
    const earned = [...els.modalBody.querySelectorAll('.star.earned')];
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    earned.forEach((st, i) => setTimeout(() => st.classList.add('lit'), reduce ? 0 : 450 + i * 420));
  }

  // Fireworks and confetti on a canvas over the screen. It takes no taps, runs about
  // 3 seconds, fades out, then removes itself. No library, no sound.
  function celebrate() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const old = document.getElementById('celebration');
    if (old) old.remove();
    const cv = document.createElement('canvas');
    cv.id = 'celebration';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) { cv.remove(); return; }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth, H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.scale(dpr, dpr);
    const COLORS = ['#F2B01E', '#0E8A46', '#3DBB6F', '#FFF8E7'];
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const sparks = [];     // firework sparks
    const rockets = [];    // rising rockets that burst
    const confetti = [];
    const DURATION = 3000, FADE = 700;
    // rockets launch from the bottom at staggered times
    const launches = 6;
    for (let i = 0; i < launches; i++) {
      rockets.push({ t: 120 + i * 330, x: W * (0.15 + 0.7 * Math.random()), y: H + 10,
        vy: -(H * 0.0011 + Math.random() * H * 0.0004), top: H * (0.12 + Math.random() * 0.3), color: pick(COLORS), live: false });
    }
    for (let i = 0; i < 70; i++) {
      confetti.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.6, w: 6 + Math.random() * 5, h: 3 + Math.random() * 4,
        vy: 0.08 + Math.random() * 0.1, vx: (Math.random() - 0.5) * 0.06, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.01,
        sway: Math.random() * 6.28, color: pick(COLORS) });
    }
    function burst(x, y, color) {
      const n = 46;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const sp = 0.12 + Math.random() * 0.16;
        sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 900 + Math.random() * 500, age: 0,
          color: Math.random() < 0.7 ? color : pick(COLORS) });
      }
    }
    const t0 = performance.now();
    let prev = t0;
    function frame(now) {
      const t = now - t0, dt = Math.min(40, now - prev);
      prev = now;
      if (!cv.isConnected) return;
      ctx.clearRect(0, 0, W, H);
      const fade = t > DURATION - FADE ? Math.max(0, (DURATION - t) / FADE) : 1;
      ctx.globalAlpha = fade;
      for (const r of rockets) {
        if (!r.live && t >= r.t && r.y > 0) r.live = true;
        if (!r.live) continue;
        r.y += r.vy * dt;
        ctx.fillStyle = r.color;
        ctx.fillRect(r.x - 1.5, r.y, 3, 9);
        if (r.y <= r.top) { burst(r.x, r.y, r.color); r.live = false; r.y = -1; }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.age += dt;
        if (p.age > p.life) { sparks.splice(i, 1); continue; }
        p.vy += 0.00018 * dt;            // gravity
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = fade * (1 - p.age / p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = fade;
      for (const c of confetti) {
        c.y += c.vy * dt; c.sway += 0.004 * dt; c.x += c.vx * dt + Math.sin(c.sway) * 0.4; c.rot += c.vr * dt;
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.fillStyle = c.color; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      if (t < DURATION) requestAnimationFrame(frame); else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  function lose(reason) {
    G.over = true;
    save.play = null;
    writeSave();
    render();
    openModal('Out of moves', `<p>${esc(reason)}</p><p class="muted">Try again. Hints, Undo and the Joker refill every time.</p>`, [
      { label: 'Try again', cls: 'btn', fn: () => startLevel(G.id, true) },
      { label: 'Level map', cls: 'btn secondary', fn: renderMap },
    ]);
  }

  // ---------------- rendering ----------------
  function render() {
    revealTops();
    els.moves.textContent = G.moves;
    els.ribbon.classList.toggle('low', G.moves <= 3);
    const full = G.piles.filter((p) => p.cat !== null && p.cards.length === catSize(p.cat)).length;
    [...els.pips.children].forEach((pip, i) => pip.classList.toggle('on', i < full));
    els.pips.setAttribute('aria-label', `Groups complete: ${full} of 4`);
    els.hintCount.textContent = G.hints;
    els.undoCount.textContent = G.undos;
    els.jokerCount.textContent = G.jokers;
    els.hint.disabled = G.hints <= 0;
    els.undo.disabled = G.undos <= 0;
    els.joker.disabled = G.jokers <= 0;
    els.deckCount.textContent = G.stock.length;
    els.deck.classList.toggle('empty', !G.stock.length);
    els.deck.classList.toggle('refill', !G.stock.length && G.waste.length > 0);
    els.deck.setAttribute('aria-label', G.stock.length ? `Draw a card, ${G.stock.length} left, costs 1 move`
      : G.waste.length ? 'Shuffle the drawn cards back into the deck and draw one, costs 1 move' : 'Deck is empty');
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
        b.classList.add('hidden-group');
        b.setAttribute('aria-label', 'Hidden group. Only a crown card can start a new group here.');
      } else {
        const n = p.cards.length, total = catSize(p.cat);
        b.classList.add('claimed');
        if (n === total) b.classList.add('full');
        const crown = document.createElement('span'); crown.className = 'pile-crown';
        const count = document.createElement('span'); count.className = 'pile-count'; count.textContent = `${n}/${total}`;
        const name = document.createElement('span'); name.className = 'pile-name'; name.textContent = catName(p.cat);
        const longWord = Math.max(...catName(p.cat).split(/\s+/).map((w) => w.length));
        if (longWord >= 8) name.classList.add('small');
        b.append(crown, count, name);
        if (n && n < total) { const last = document.createElement('span'); last.className = 'pile-last'; last.textContent = title(p.cards[n - 1]); b.append(last); }
        b.setAttribute('aria-label', `${catName(p.cat)}, ${n} of ${total}`);
      }
      b.addEventListener('click', () => { if (tapAllowed()) placeOnPile(i); });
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
    c.className = 'card face top';
    c.dataset.drag = 'waste';
    if (sel && sel.from === 'waste') c.classList.add('selected');
    const f = fitCard(word, els.waste.clientWidth || 78, 18);
    c.textContent = f.text;
    c.style.fontSize = f.size + 'px';
    markCrown(c, word);
    c.setAttribute('aria-label', `Drawn card ${title(word)}${isCrown(word) ? ', crown card' : ''}`);
    c.addEventListener('click', () => { if (tapAllowed()) select({ from: 'waste' }); });
    els.waste.appendChild(c);
  }

  // Columns always stand upright, side by side, with the cards overlapping downward.
  // Face-down cards show a thin strip. A face-up card under another card shows a wider strip
  // with its word, so a stack of matched cards stays readable.
  function renderBoard() {
    const board = els.board;
    const n = G.columns.length;
    const W = board.clientWidth, H = board.clientHeight;
    const gap = n >= 6 ? 5 : n === 5 ? 6 : 8;
    const up = new Set(G.faceUp);
    // units of overlap per column: 1 for a face-down card, 2 for a covered face-up card
    const units = Math.max(G.startDepth - 1, ...G.columns.map((c) => c.slice(0, -1).reduce((u, w) => u + (up.has(w) ? 2 : 1), 0)));
    const cardW = Math.min(96, Math.floor((W - gap * (n - 1)) / n));
    let cardH = Math.round(cardW * 1.3);
    const extra = sel ? 64 : 0;            // room for a "Move here" box under a top card
    const minStep = 10;
    if (units && units * minStep + cardH + extra > H) cardH = Math.max(52, H - units * minStep - extra);
    const step = units ? Math.max(minStep, Math.min(Math.round(cardH * 0.3), (H - cardH - extra) / units)) : 0;
    const base = Math.min(20, Math.max(13, cardW * 0.24));
    board.style.setProperty('--card-w', cardW + 'px');
    board.style.setProperty('--card-h', cardH + 'px');
    board.style.setProperty('--gap', gap + 'px');
    board.textContent = '';

    G.columns.forEach((col, ci) => {
      const st = document.createElement('div');
      st.className = 'stack';
      st.dataset.col = ci;
      if (!col.length) st.classList.add('empty');
      let y = 0;
      col.forEach((word, k) => {
        const isTop = k === col.length - 1;
        const c = document.createElement(isTop ? 'button' : 'div');
        c.style.top = y + 'px';
        if (isTop) {
          c.className = 'card face top';
          c.dataset.drag = 'col:' + ci;
          const f = fitCard(word, cardW, base);
          c.textContent = f.text;
          c.style.fontSize = f.size + 'px';
          markCrown(c, word);
          c.setAttribute('aria-label', `${title(word)}${isCrown(word) ? ', crown card' : ''}, column ${ci + 1}`);
          if (sel && sel.from === 'col' && sel.col === ci) c.classList.add('selected');
        } else if (up.has(word)) {
          c.className = 'card face covered';
          const room = cardW - (isCrown(word) ? 26 : 12);
          c.textContent = title(word);
          c.style.fontSize = Math.max(10, Math.min(13, Math.floor(room / emWidth(word)))) + 'px';
          c.title = title(word);
          markCrown(c, word);
          c.setAttribute('aria-label', `${title(word)}, under another card`);
          y += step * 2;
        } else {
          c.className = 'card back';
          c.setAttribute('aria-hidden', 'true');
          y += step;
        }
        st.appendChild(c);
      });
      // when a card is selected, every other column shows a "Move here" box (empty columns too)
      if (sel && !(sel.from === 'col' && sel.col === ci)) {
        const slot = document.createElement('button');
        slot.className = 'move-slot';
        const slotH = col.length ? Math.min(cardH, 58) : cardH;
        slot.style.height = slotH + 'px';
        slot.style.top = (col.length ? Math.min(y + cardH + 6, H - slotH) : 0) + 'px';
        slot.innerHTML = 'Move here<small>1 move</small>';
        slot.setAttribute('aria-label', col.length ? `Move card onto ${title(col[col.length - 1])}, costs 1 move` : `Move card to empty column ${ci + 1}, costs 1 move`);
        st.appendChild(slot);
      }
      board.appendChild(st);
    });
  }

  function onBoardTap(e) {
    if (!G || G.over || !tapAllowed()) return;
    const st = e.target.closest('.stack');
    if (!st) { if (sel) select(sel); return; }
    const col = Number(st.dataset.col);
    const own = sel && sel.from === 'col' && sel.col === col;
    if (e.target.closest('.move-slot')) { moveTo(col); return; }
    // tap a card, then tap a card in another column: moves it there if both are the same group
    if (sel && !own) { moveTo(col); return; }
    if (e.target.closest('.card.top')) { select({ from: 'col', col }); return; }
    if (e.target.closest('.card.back, .card.covered')) { toast('Only the top card of a column can be played.'); return; }
    if (own) select(sel);
  }

  // ---------------- drag and drop (Pointer Events: touch, pen and mouse) ----------------
  const hit = (r, x, y, pad) => x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;

  function dropTargetAt(x, y) {
    const piles = [...els.piles.children];
    for (let i = 0; i < piles.length; i++) {
      if (hit(piles[i].getBoundingClientRect(), x, y, 6)) return { type: 'pile', index: i, el: piles[i] };
    }
    for (const st of els.board.children) {
      const col = Number(st.dataset.col);
      if (drag.src.from === 'col' && drag.src.col === col) continue;
      if (hit(st.getBoundingClientRect(), x, y, 3)) return { type: 'col', index: col, el: st };
    }
    return null;
  }

  function onPointerDown(e) {
    if (!G || G.over || drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (els.gameScreen.classList.contains('hidden') || !els.modal.classList.contains('hidden')) return;
    const el = e.target.closest('[data-drag]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const d = el.dataset.drag;
    drag = {
      src: d === 'waste' ? { from: 'waste' } : { from: 'col', col: Number(d.split(':')[1]) },
      el, id: e.pointerId, x0: e.clientX, y0: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top,
      rect: r, active: false, ghost: null, target: null,
    };
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
  }

  function startDrag() {
    drag.active = true;
    const g = drag.el.cloneNode(true);
    g.removeAttribute('data-drag');
    g.removeAttribute('aria-label');
    g.className = 'card face ghost';
    g.style.width = drag.rect.width + 'px';
    g.style.height = drag.rect.height + 'px';
    g.style.fontSize = getComputedStyle(drag.el).fontSize;
    g.style.left = drag.rect.left + 'px';
    g.style.top = drag.rect.top + 'px';
    document.body.appendChild(g);
    drag.ghost = g;
    drag.el.classList.add('drag-src');
  }

  function setHover(t) {
    if (drag.target && (!t || drag.target.el !== t.el)) drag.target.el.classList.remove('drop-hover');
    drag.target = t;
    if (t) t.el.classList.add('drop-hover');
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.active) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 8) return;
      startDrag();
    }
    e.preventDefault();
    drag.ghost.style.left = e.clientX - drag.ox + 'px';
    drag.ghost.style.top = e.clientY - drag.oy + 'px';
    setHover(dropTargetAt(e.clientX, e.clientY));
  }

  function sendBack(d, then) {
    const g = d.ghost;
    g.classList.add('returning');
    g.style.left = d.rect.left + 'px';
    g.style.top = d.rect.top + 'px';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => { g.remove(); then(); }, reduce ? 0 : 190);
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.active) return;            // no movement: the click event plays it as a tap
    suppressClickUntil = performance.now() + 250;
    const t = d.target;
    if (t) t.el.classList.remove('drop-hover');
    if (!G || G.over) { d.ghost.remove(); return; }
    if (t && t.type === 'pile') {
      sel = d.src;
      if (fitsPile(topOf(d.src), t.index)) { d.ghost.remove(); placeOnPile(t.index); }
      else sendBack(d, () => placeOnPile(t.index));   // wrong group: the card goes back and costs 1 move
      return;
    }
    if (t && t.type === 'col') {
      sel = d.src;
      if (canMoveTo(d.src, t.index)) { d.ghost.remove(); moveTo(t.index); return; }   // costs 1 move
      sendBack(d, () => moveTo(t.index));   // different group: wrong pick, the card goes back, 1 move
      return;
    }
    sendBack(d, () => { sel = null; render(); });   // dropped anywhere else: back, no cost
  }

  function onPointerCancel(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.active) return;
    if (d.target) d.target.el.classList.remove('drop-hover');
    d.ghost.remove();
    sel = null;
    render();
  }

  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointermove', onPointerMove, { passive: false });
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('pointercancel', onPointerCancel);
  // iOS Safari: keep the page still while a card is held
  document.addEventListener('touchmove', (e) => { if (drag) e.preventDefault(); }, { passive: false });

  // ---------------- helpers ----------------
  function markCrown(el, word) {
    if (!isCrown(word)) return;
    el.classList.add('crown-card');
    const m = document.createElement('span');
    m.className = 'card-crown';
    m.setAttribute('aria-hidden', 'true');
    el.appendChild(m);
  }
  function title(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function esc(s) { return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
  // Font size for a word on a card. A long word on a narrow card breaks onto two lines.
  // Widths are rough em sizes for a bold rounded font; m and w are wide, i/l/t/f/j/r narrow.
  function emWidth(text) {
    let w = 0;
    for (const ch of text.toLowerCase()) w += 'mw'.includes(ch) ? 0.92 : 'iljtfr'.includes(ch) ? 0.42 : '-'.includes(ch) ? 0.4 : 0.65;
    return w + 0.08; // first letter is a capital
  }
  function fitCard(word, width, base) {
    const room = width - 12;
    const one = Math.floor(room / emWidth(word));
    if (one >= Math.min(base, 12) || word.length < 6) return { text: title(word), size: Math.max(10, Math.min(base, one)) };
    const cut = Math.ceil(word.length / 2);
    const a = title(word).slice(0, cut) + '-', b = word.slice(cut);
    const two = Math.floor(room / Math.max(emWidth(a), emWidth(b)));
    return { text: a + '\n' + b, size: Math.max(10, Math.min(base, two)) };
  }
  function flash(el, cls) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 1400);
  }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) { /* no vibration */ } }
  function hideToast() {
    clearTimeout(toastTimer);
    els.toast.classList.remove('show');
  }
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function openModal(titleText, bodyHtml, actions, kind) {
    els.toast.classList.remove('show');
    els.modal.querySelector('.modal-card').classList.toggle('win', kind === 'win');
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
        <li>Drag a top card onto a group pile. Or tap the card, then tap the pile.</li>
        <li>Each group has one <b>crown card</b>, marked with a small gold crown. A dark pile is a hidden group. <b>Only a crown card can start a group</b> there, and then the group's name shows. Any other card on a dark pile is a wrong pick.</li>
        <li>After a group has its crown card, the other cards of that group go on top of it.</li>
        <li>A right pick is <b>free</b>. A wrong pick costs <b>1 move</b>, and the card goes back.</li>
        <li>A face-up card can move onto the top card of another column of the <b>same group</b>, or to an empty column. Drag it there, tap one card then the other, or tap <b>Move here</b>. Each of these moves costs <b>1 move</b>. You can make as many as you like while you have moves left. A move shows the card below. A move onto a card of a <b>different group</b> is a wrong pick: the card goes back, and it costs 1 move.</li>
        <li>Tapping the deck draws a card. That costs 1 move. When the deck is empty, tapping it shuffles the drawn cards back into the deck and draws one, for 1 move.</li>
        <li>Every level has <b>50 moves</b>. Clear the board before your moves run out. There is no timer.</li>
        <li><b>Hint</b> (1 per level) shows the group of a word. If that group has not started, the Hint places its crown card to start it. <b>Undo</b> (1 per level) takes back your last placement, column move or draw. <b>Joker</b> (1 per level) puts a card in its group for you. If that group has no crown card yet, the Joker places the crown card. All are free and refill every level.</li>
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
  els.undo.addEventListener('click', () => G && useUndo());
  els.joker.addEventListener('click', () => G && useJoker());
  $('btn-map').addEventListener('click', () => { if (G && !G.over) persist(); renderMap(); });
  $('btn-restart').addEventListener('click', () => G && openModal('Restart level?', '<p>The level starts again with all moves, hints, Undo and the Joker.</p>', [
    { label: 'Restart', cls: 'btn', fn: () => startLevel(G.id, true) },
    { label: 'Keep playing', cls: 'btn secondary' },
  ]));
  $('btn-help').addEventListener('click', showHelp);
  $('btn-help-map').addEventListener('click', showHelp);
  $('btn-reset').addEventListener('click', confirmReset);
  els.modal.addEventListener('click', (e) => { if (e.target === els.modal && !(G && G.over)) closeModal(); });
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (G && !drag && !els.gameScreen.classList.contains('hidden')) render(); }, 80); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !els.modal.classList.contains('hidden') && !(G && G.over)) closeModal(); });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache not available here */ }));
    // When a new version of the game takes over, reload once so the player sees it at once.
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded || drag) return;
      reloaded = true;
      if (G && !G.over) persist();
      location.reload();
    });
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
