// Plays a level under the game's rules with full knowledge of every card.
// Rules: a card can go to a group pile only if it is a crown card (the first word of its
// category in levels.json) or its group is already started. Placing is free. A draw costs 1.

export function crownWords(level) {
  return level.categories.map((c) => c.words[0]);
}

// True if the level can be cleared by drawing every card and placing cards as they become
// playable, with no column moves. Then the fewest moves to win = the number of deck cards.
export function winsWithDrawsOnly(level) {
  const cat = {};
  level.categories.forEach((c, i) => c.words.forEach((w) => { cat[w] = i; }));
  const crown = new Set(crownWords(level));
  const started = new Set();
  const cols = level.columns.map((c) => c.slice());
  const waste = [];
  const ok = (w) => crown.has(w) || started.has(cat[w]);
  const settle = () => {
    let prog = true;
    while (prog) {
      prog = false;
      for (const c of cols) while (c.length && ok(c[c.length - 1])) { started.add(cat[c.pop()]); prog = true; }
      while (waste.length && ok(waste[waste.length - 1])) { started.add(cat[waste.pop()]); prog = true; }
    }
  };
  settle();
  for (const card of level.deck) { waste.push(card); settle(); }
  return !waste.length && cols.every((c) => !c.length);
}
