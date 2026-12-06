// Builds levels.json (and levels.js, a copy for file:// use) from the word bank.
// Run from the project folder:  node tools/build-levels.mjs
// The output is the same every run (seeded random numbers).

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CATEGORIES } from './categories.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEVEL_COUNT = 100;
const STARTER = new Set(['fruits', 'colors', 'farm', 'veg', 'body', 'clothes', 'weather', 'vehicles',
  'instruments', 'furniture', 'zoo', 'drinks', 'sports', 'shapes', 'birds', 'desserts', 'jobs', 'toys']);

// ---- seeded random ----
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rand = mulberry32(20261206);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---- difficulty curve ----
export function params(L) {
  const wordsPerCat = L <= 12 ? 4 : L <= 30 ? 5 : L <= 55 ? 6 : L <= 80 ? 7 : 8;
  const columns = L <= 10 ? 4 : L <= 35 ? 5 : 6;
  const total = wordsPerCat * 4;
  const deck = Math.max(3, Math.min(7, Math.round(total * 0.2)));
  const slack = Math.round(10 - (6 * (L - 1)) / (LEVEL_COUNT - 1)); // 10 -> 4 spare moves
  const tiers = L <= 15 ? [1, 1, 1, 1] : L <= 30 ? [1, 1, 1, 2] : L <= 45 ? [1, 1, 2, 2]
    : L <= 60 ? [1, 2, 2, 2] : L <= 75 ? [2, 2, 2, 3] : L <= 90 ? [2, 2, 3, 3] : [2, 3, 3, 3];
  const maxPerTheme = L <= 40 ? 1 : 2;
  return { wordsPerCat, columns, deck, slack, tiers, maxPerTheme };
}

const lastUsed = new Map();   // category id -> level number
const wordUse = new Map();    // "cat:word" -> times used

const blocked = (cat) => new Set([...cat.words, ...cat.near]);

// Words of `cat` that cannot be confused with any other chosen category.
function safeWords(cat, others) {
  return cat.words.filter((w) => others.every((o) => o === cat || !blocked(o).has(w)));
}

function chooseCategories(L, p) {
  for (let attempt = 0; attempt < 4000; attempt++) {
    const chosen = [];
    const themes = new Map();
    let ok = true;
    for (const tier of shuffle(p.tiers)) {
      let pool = CATEGORIES.filter((c) => c.tier === tier && !chosen.includes(c)
        && (themes.get(c.theme) || 0) < p.maxPerTheme
        && (L > 5 || STARTER.has(c.id)));
      // avoid groups used in the last 6 levels when we can
      const fresh = pool.filter((c) => !lastUsed.has(c.id) || L - lastUsed.get(c.id) > 6);
      if (fresh.length && attempt < 3000) pool = fresh;
      if (!pool.length) { ok = false; break; }
      // prefer groups used least recently
      pool.sort((a, b) => (lastUsed.get(a.id) || 0) - (lastUsed.get(b.id) || 0));
      const c = pick(pool.slice(0, Math.max(4, Math.ceil(pool.length / 2))));
      chosen.push(c);
      themes.set(c.theme, (themes.get(c.theme) || 0) + 1);
    }
    if (!ok) continue;
    if (chosen.every((c) => safeWords(c, chosen).length >= p.wordsPerCat)) return chosen;
  }
  throw new Error(`No category set for level ${L}`);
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
  // a little unevenness so the board does not look like a grid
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
  const cats = chooseCategories(L, p);
  cats.forEach((c) => lastUsed.set(c.id, L));
  const categories = cats.map((c) => ({ name: c.name, words: pickWords(c, cats, p.wordsPerCat) }));
  const { columns, deck } = deal(categories.flatMap((c) => c.words), p);
  levels.push({ id: L, moves: deck.length + p.slack, categories, columns, deck });
}

const data = {
  format: 'word-sort-solitaire/levels@1',
  notes: [
    'columns: each column lists cards from the bottom to the top. The last card is the top card.',
    'deck: cards are drawn in list order (the first card is drawn first).',
    'moves: the move limit. Correct picks are free. Wrong picks, column moves and draws cost 1 move.',
  ],
  levels,
};
const json = JSON.stringify(data, null, 1);
writeFileSync(join(ROOT, 'levels.json'), json + '\n');
writeFileSync(join(ROOT, 'levels.js'),
  '// Copy of levels.json for when the game is opened as a file. Made by tools/build-levels.mjs.\nwindow.WSS_LEVELS = ' + json + ';\n');
console.log(`Wrote ${levels.length} levels.`);
