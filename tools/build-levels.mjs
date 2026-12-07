// Builds levels.json (and levels.js, a copy for file:// use) from the word bank.
// Run from the project folder:  node tools/build-levels.mjs
// The output is the same every run (seeded random numbers).

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CATEGORIES, CLUSTERS } from './categories.mjs';
import { spareMoves } from './budget.mjs';
import { winsWithDrawsOnly } from './solver.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEVEL_COUNT = 100;
const CLOSE_FROM = 20; // from this level on, all 4 groups come from one cluster of close groups
const STARTER = new Set(['fruits', 'colors', 'farm', 'veg', 'body', 'clothes', 'weather', 'vehicles',
  'instruments', 'furniture', 'zoo', 'drinks', 'sports', 'shapes', 'birds', 'desserts', 'jobs', 'toys']);
const byId = new Map(CATEGORIES.map((c) => [c.id, c]));

// ---- seeded random ----
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261206);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---- difficulty curve ----
export function params(L) {
  const wordsPerCat = L <= 9 ? 4 : L <= 19 ? 5 : L <= 29 ? 6 : 8;
  const columns = L <= 9 ? 4 : L <= 29 ? 5 : 6;
  const deck = L <= 9 ? 4 : L <= 19 ? 6 : L <= 29 ? 7 : L <= 59 ? 9 : 10;
  const tiers = L <= 9 ? [1, 1, 1, 1] : [1, 1, 1, 2];
  const clusterLevel = L < 45 ? 1 : L < 75 ? 2 : 3;
  return { wordsPerCat, columns, deck, spare: spareMoves(L), tiers, clusterLevel };
}

const lastUsed = new Map();   // category or cluster id -> level number
const wordUse = new Map();    // "cat:word" -> times used

const blocked = (cat) => new Set([...cat.words, ...cat.near]);
// Words of `cat` that cannot be confused with any other chosen category.
const safeWords = (cat, others) => cat.words.filter((w) => others.every((o) => o === cat || !blocked(o).has(w)));
const usable = (set, n) => set.every((c) => safeWords(c, set).length >= n);
const age = (id) => lastUsed.get(id) || 0;

// Levels 1-19: four unrelated everyday groups (one per theme).
function chooseMixed(L, p) {
  for (let attempt = 0; attempt < 4000; attempt++) {
    const chosen = [];
    const themes = new Set();
    let ok = true;
    for (const tier of shuffle(p.tiers)) {
      let pool = CATEGORIES.filter((c) => c.tier === tier && !chosen.includes(c) && !themes.has(c.theme)
        && (L > 5 || STARTER.has(c.id)) && (L >= CLOSE_FROM || c.theme !== 'words'));
      const fresh = pool.filter((c) => L - age(c.id) > 6);
      if (fresh.length && attempt < 3000) pool = fresh;
      if (!pool.length) { ok = false; break; }
      pool.sort((a, b) => age(a.id) - age(b.id));
      const c = pick(pool.slice(0, Math.max(4, Math.ceil(pool.length / 2))));
      chosen.push(c);
      themes.add(c.theme);
    }
    if (ok && usable(chosen, p.wordsPerCat)) return chosen;
  }
  throw new Error(`No category set for level ${L}`);
}

// Level 20 on: four close groups from one cluster.
function chooseClose(L, p) {
  const clusters = CLUSTERS.filter((k) => k.level <= p.clusterLevel)
    .sort((a, b) => (age(a.id) - age(b.id)) || (b.level - a.level));
  for (const k of clusters) {
    const cats = k.cats.map((id) => byId.get(id));
    const sets = [];
    for (let i = 0; i < 300; i++) {
      const s = shuffle(cats).slice(0, 4);
      if (usable(s, p.wordsPerCat)) sets.push(s);
    }
    if (!sets.length) continue;
    // prefer the set with the groups used least recently
    sets.sort((a, b) => a.reduce((n, c) => n + age(c.id), 0) - b.reduce((n, c) => n + age(c.id), 0));
    lastUsed.set(k.id, L);
    return sets[0];
  }
  throw new Error(`No close cluster fits level ${L}`);
}

function pickWords(cat, others, n) {
  const pool = shuffle(safeWords(cat, others));
  pool.sort((a, b) => (wordUse.get(cat.id + ':' + a) || 0) - (wordUse.get(cat.id + ':' + b) || 0));
  const out = pool.slice(0, n);
  out.forEach((w) => wordUse.set(cat.id + ':' + w, (wordUse.get(cat.id + ':' + w) || 0) + 1));
  return out;
}

function deal(words, p) {
  const cards = shuffle(words);
  const deck = cards.slice(0, p.deck);
  const rest = cards.slice(p.deck);
  const sizes = Array(p.columns).fill(Math.floor(rest.length / p.columns));
  for (let i = 0; i < rest.length % p.columns; i++) sizes[i]++;
  for (let k = 0; k < p.columns; k++) {
    const a = Math.floor(rand() * p.columns), b = Math.floor(rand() * p.columns);
    if (a !== b && sizes[a] > 2 && sizes[b] < sizes[a] + 1) { sizes[a]--; sizes[b]++; }
  }
  const columns = [];
  let i = 0;
  for (const s of shuffle(sizes)) { columns.push(rest.slice(i, i + s)); i += s; }
  return { columns, deck };
}

const levels = [];
for (let L = 1; L <= LEVEL_COUNT; L++) {
  const p = params(L);
  const cats = L < CLOSE_FROM ? chooseMixed(L, p) : chooseClose(L, p);
  cats.forEach((c) => lastUsed.set(c.id, L));
  // the first word of each list is that group's crown card
  const categories = cats.map((c) => ({ name: c.name, words: pickWords(c, cats, p.wordsPerCat) }));
  // Deal until the level can be won with draws alone: no column move is ever needed, so a
  // player never has to guess where a face-down crown card is.
  let level = null;
  for (let tries = 0; tries < 2000 && !level; tries++) {
    const { columns, deck } = deal(categories.flatMap((c) => c.words), p);
    const lv = { id: L, moves: deck.length + p.spare, categories, columns, deck };
    if (winsWithDrawsOnly(lv)) level = lv;
  }
  if (!level) throw new Error(`Level ${L}: no deal can be won with draws alone`);
  levels.push(level);
}

const data = {
  format: 'word-sort-solitaire/levels@1',
  notes: [
    'columns: each column lists cards from the bottom to the top. The last card is the top card.',
    'deck: cards are drawn in list order (the first card is drawn first).',
    'moves: the move limit = cards in the deck + spare moves (tools/budget.mjs). Correct picks are free.'
      + ' Wrong picks, column moves and draws cost 1 move.',
    'crown card: the first word of each category is its crown card. Only a crown card can start a group.',
    'Every level can be won by drawing every card and never moving a card between columns.',
  ],
  levels,
};
const json = JSON.stringify(data, null, 1);
writeFileSync(join(ROOT, 'levels.json'), json + '\n');
writeFileSync(join(ROOT, 'levels.js'),
  '// Copy of levels.json for when the game is opened as a file. Made by tools/build-levels.mjs.\nwindow.WSS_LEVELS = ' + json + ';\n');
console.log(`Wrote ${levels.length} levels.`);
