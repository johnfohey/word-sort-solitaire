# Word Sort Solitaire

A calm word-sorting solitaire game for phones. No ads. No lives. No purchases. No accounts.
Progress stays on the device (browser localStorage).

## Play on your phone

The game is a static web page. It needs a web server (it does not work well as a double-clicked file).

**Same Wi-Fi (quick test):**

1. On the Mac, open Terminal in this folder.
2. Run `python3 -m http.server 8000`.
3. Find the Mac's IP address (System Settings > Wi-Fi > Details).
4. On the phone, open `http://<that-ip>:8000`.

**Offline, like an app:** put the folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages).
Open the page on the phone, then use Share > Add to Home Screen. The service worker (`sw.js`) caches
all files, so the game then works with no network. (Service workers need HTTPS or localhost.)

## How it plays

- Each level has 4 hidden groups. Every word belongs to exactly one group.
- Drag a top card (or the drawn card) onto a group pile or another column. Or tap the card, then tap where it goes.
- Each group has one crown card (gold crown mark): the first word of that category in `levels.json`.
  Only a crown card can start a group on an empty (dark) pile. Any other card there is a wrong pick.
- After a group has its crown card, the other cards of that group stack on it.
- A right pick is free. A wrong pick costs 1 move and the card goes back.
- A face-up card (a column's top card or the drawn card) can move onto the top card of another column of
  the same group, or to an empty column. Drag it, tap one card then the other, or tap "Move here". Each of these moves
  costs 1 move. There is no limit on how many, as long as moves are left.
  A move onto a card of a different group is a wrong pick: the card goes back, and it costs 1 move.
  A card stays face up once it has been seen.
- Drawing from the deck costs 1 move. When the deck is empty, tapping it shuffles the drawn cards (the waste
  pile) back into the deck and draws one, for 1 move. Cards on piles and in columns stay where they are.
- Every level has 50 moves. Clear the board before the moves run out. There is no timer.
- Winning a level shows fireworks and confetti (about 3 seconds), the stars (3 for no wrong picks, 2 for one,
  1 for more; Undo does not take back a wrong pick), "Perfect!" for no wrong picks, moves left, and progress.
- 1 Hint, 1 Undo and 1 Joker per level, all free. They refill every level.
  Hint names a word's group; if the group has not started, Hint places the group's crown card to start it (Undo can take it back). Undo takes back the last placement, column move or draw, with its move.
  If a group has no crown card yet, the Joker places that group's crown card (from anywhere on the board or in the deck).
- If the moves left become fewer than the cards in the deck, the level ends at once (it cannot be won).

## Files

| File | What it does |
| --- | --- |
| `index.html`, `css/style.css`, `js/game.js` | The game |
| `levels.json` | The 250 levels (the data file) |
| `levels.js` | A copy of `levels.json`, used only when `fetch` fails |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline cache and home-screen icon |
| `tools/categories.mjs` | The word bank (143 groups in 33 families) |
| `tools/frozen-levels.json` | Levels 1–100, frozen: the generator copies them as they are |
| `tools/build-levels.mjs` | Makes `levels.json` and `levels.js` from the word bank |
| `tools/solver.mjs` | Checks that a level can be won with draws alone under the crown rule |
| `tools/budget.mjs` | Spare moves per level number |
| `tools/check-levels.mjs` | Checks every level |

## Level format

```json
{
  "id": 1,
  "moves": 13,
  "categories": [{ "name": "Fruits", "words": ["apple", "pear", "plum", "kiwi"] }, "... 4 in total"],
  "columns": [["bottom card", "...", "top card"], "... 4 to 6 columns"],
  "deck": ["first card drawn", "..."]
}
```

## Change the levels

Levels 1–100 are frozen in `tools/frozen-levels.json`, so players keep the levels they know.
The generator copies them and makes levels 101–250 from the word bank. The check fails if levels 1–100 change.

1. Edit groups in `tools/categories.mjs`. Add any word that could be confused with a group to its `near` list.
2. Run `node tools/build-levels.mjs`.
3. Run `node tools/check-levels.mjs`. It fails if a word could fit two groups in one level, if a level
   cannot be won with draws alone under the crown rule, or if its spare moves do not match `tools/budget.mjs`.
4. Change `VERSION` in `sw.js` so phones get the new files.

If you rebuild the levels, a saved game that no longer matches its level is dropped when the level opens.
Finished levels stay finished.

You can also edit `levels.json` by hand. Run the check after, and copy it to `levels.js` (or rebuild).

## Difficulty curve

| Levels | Cards | Columns | Deck | Groups |
| --- | --- | --- | --- | --- |
| 1–9 | 16 | 4 | 4 | four unrelated everyday groups |
| 10–19 | 20 | 5 | 6 | four unrelated groups |
| 20–29 | 24 | 5 | 7 | four close groups from one cluster |
| 30–59 | 32 | 6 | 9 | close groups |
| 60–100 | 32 | 6 | 10 | close groups; wordplay clusters from level 75 |
| 101–250 | 32 | 6 | 10 | close groups from all 33 families; no group repeats from the level before |

- Move budget: 50 moves on every level (`MOVE_BUDGET` in `js/game.js`). The `moves` numbers in `levels.json`
  (deck + spare, from `tools/budget.mjs`) are kept so the level data does not change, but the game does not use them.
  `check-levels.mjs` checks that every level can be won within 50 moves.
- Close groups: from level 20 on, all 4 groups come from one cluster in `tools/categories.mjs`
  (for example Fruits, Vegetables, Nuts, Grains). Every word still fits exactly one group: a word is
  never used if it is in another chosen group's `words` or `near` list.
- Every level can be won by drawing every card, with no column moves (`tools/solver.mjs`),
  so a player never has to guess where a face-down crown card is. The generator re-deals until this is true.
- 1 Hint, 1 Undo and 1 Joker per level.
