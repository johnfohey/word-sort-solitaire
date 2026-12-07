// Checks levels.json. Run from the project folder:  node tools/check-levels.mjs
// Fails (exit code 1) if any level is broken, cannot be won under the crown rule with
// draws alone (deck + spare moves), has the wrong number of spare moves, or has a word
// that could fit two of its groups.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ALL_CATEGORIES } from './categories.mjs';
import { winsWithDrawsOnly } from './solver.mjs';
import { spareMoves } from './budget.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { levels } = JSON.parse(readFileSync(join(ROOT, 'levels.json'), 'utf8'));
const byName = new Map(ALL_CATEGORIES.map((c) => [c.name, c]));
const FROZEN = JSON.parse(readFileSync(join(ROOT, 'tools', 'frozen-levels.json'), 'utf8')).levels;
const LEVEL_COUNT = 250;
const errors = [];
const err = (L, msg) => errors.push(`Level ${L}: ${msg}`);

if (levels.length !== LEVEL_COUNT) errors.push(`Expected ${LEVEL_COUNT} levels, found ${levels.length}`);
// levels 1-100 must stay exactly as frozen
FROZEN.forEach((f, i) => { if (JSON.stringify(levels[i]) !== JSON.stringify(f)) errors.push(`Level ${i + 1}: differs from tools/frozen-levels.json`); });
// from level 101 on, a level never repeats a group from the level before
for (let i = FROZEN.length; i < levels.length; i++) {
  const prev = new Set(levels[i - 1].categories.map((c) => c.name));
  const rep = levels[i].categories.filter((c) => prev.has(c.name)).map((c) => c.name);
  if (rep.length) errors.push(`Level ${i + 1}: repeats ${rep.join(', ')} from the level before`);
}
let prevCards = 0;
levels.forEach((lv, i) => {
  const L = i + 1;
  if (lv.id !== L) err(L, `id is ${lv.id}`);
  if (lv.categories.length !== 4) err(L, 'must have exactly 4 categories');
  const owner = new Map();
  for (const c of lv.categories) {
    if (!c.words.length) err(L, `${c.name} has no words`);
    for (const w of c.words) {
      if (owner.has(w)) err(L, `"${w}" is in ${owner.get(w)} and ${c.name}`);
      owner.set(w, c.name);
    }
  }
  if (lv.columns.length < 4 || lv.columns.length > 6) err(L, `${lv.columns.length} columns`);
  if (lv.columns.some((c) => !c.length)) err(L, 'empty column at start');
  const dealt = [...lv.columns.flat(), ...lv.deck];
  if (dealt.length !== owner.size || new Set(dealt).size !== dealt.length || dealt.some((w) => !owner.has(w)))
    err(L, 'cards on the board do not match the word lists');
  if (!winsWithDrawsOnly(lv)) err(L, 'cannot be won with draws alone under the crown rule');
  if (lv.moves - lv.deck.length !== spareMoves(L)) err(L, `${lv.moves - lv.deck.length} spare moves, expected ${spareMoves(L)}`);
  if (lv.moves < lv.deck.length + 1) err(L, 'move limit is below deck + 1');
  if (dealt.length < prevCards) err(L, 'fewer cards than the level before');
  prevCards = dealt.length;
  // one right group for every word
  for (const c of lv.categories) {
    const bank = byName.get(c.name);
    if (!bank) { err(L, `unknown category ${c.name}`); continue; }
    for (const other of lv.categories) {
      if (other === c) continue;
      const ob = byName.get(other.name);
      const near = new Set([...ob.words, ...ob.near]);
      for (const w of c.words) if (near.has(w)) err(L, `"${w}" (${c.name}) could fit ${other.name}`);
    }
  }
});

// The game uses one move budget for every level (MOVE_BUDGET in js/game.js).
const budgetMatch = readFileSync(join(ROOT, 'js', 'game.js'), 'utf8').match(/const MOVE_BUDGET = (\d+);/);
if (!budgetMatch) errors.push('MOVE_BUDGET not found in js/game.js');
else {
  const budget = Number(budgetMatch[1]);
  levels.forEach((lv, i) => {
    if (lv.deck.length + 1 > budget) errors.push(`Level ${i + 1}: ${lv.deck.length} deck cards do not fit the ${budget}-move budget`);
  });
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const first = levels[0], last = levels[levels.length - 1];
const cards = (lv) => lv.categories.reduce((n, c) => n + c.words.length, 0);
console.log(`Move budget in the game: ${budgetMatch[1]} moves on every level (the largest deck is ${Math.max(...levels.map((l) => l.deck.length))} cards).`);
console.log(`OK: ${levels.length} levels. Level 1: ${cards(first)} cards, ${first.columns.length} columns, deck ${first.deck.length}.`
  + ` Level ${last.id}: ${cards(last)} cards, ${last.columns.length} columns, deck ${last.deck.length}.`);
