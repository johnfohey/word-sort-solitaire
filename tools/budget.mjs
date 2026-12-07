// Move budget rule, shared by build-levels.mjs and check-levels.mjs.
// Move limit = cards in the deck + spare moves. Every level can be won with draws alone,
// so the spare moves are the room for wrong picks and column moves.
export function spareMoves(L) {
  return L <= 9 ? 3 : L <= 19 ? 2 : 1;
}
