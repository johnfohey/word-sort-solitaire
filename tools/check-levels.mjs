// Checks levels.json. Run from the project folder:  node tools/check-levels.mjs
// Fails (exit code 1) if any level is broken, cannot be won under the crown rule with
// draws alone (deck + spare moves), has the wrong number of spare moves, or has a word
// that could fit two of its groups.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CATEGORIES } from './categories.mjs';
import { winsWithDrawsOnly } from './solver.mjs';
import { spareMoves } from './budget.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { levels } = JSON.parse(readFileSync(join(ROOT, 'levels.json'), 'utf8'));
const byName = new Map(CATEGORIES.map((c) => [c.name, c]));
const errors = [];
const err = (L, msg) => errors.push(`Level ${L}: ${msg}`);

if (levels.length !== 100) errors.push(`Expected 100 levels, found ${levels.length}`);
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

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const first = levels[0], last = levels[levels.length - 1];
const cards = (lv) => lv.categories.reduce((n, c) => n + c.words.length, 0);
console.log(`OK: ${levels.length} levels. Level 1: ${cards(first)} cards, ${first.columns.length} columns, ${first.moves} moves.`
  + ` Level 100: ${cards(last)} cards, ${last.columns.length} columns, ${last.moves} moves.`);
