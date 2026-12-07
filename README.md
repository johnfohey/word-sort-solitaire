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
- A dark pile is a hidden group. The first card placed there starts a new group and shows its name.
- A right pick is free. A wrong pick costs 1 move and the card goes back.
- Moving a card to another column costs 1 move. Drawing from the deck costs 1 move.
- Clear the board before the moves run out. There is no timer.
- 3 free Hints, 1 Undo and 1 free Joker per level. They refill every level. Undo takes back the last placement, column move or draw, with its move.
- If the moves left become fewer than the cards in the deck, the level ends at once (it cannot be won).

## Files

| File | What it does |
| --- | --- |
| `index.html`, `css/style.css`, `js/game.js` | The game |
| `levels.json` | The 100 levels (the data file) |
| `levels.js` | A copy of `levels.json`, used only when `fetch` fails |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline cache and home-screen icon |
| `tools/categories.mjs` | The word bank (101 groups) |
| `tools/build-levels.mjs` | Makes `levels.json` and `levels.js` from the word bank |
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

1. Edit groups in `tools/categories.mjs`. Add any word that could be confused with a group to its `near` list.
2. Run `node tools/build-levels.mjs`.
3. Run `node tools/check-levels.mjs`. It fails if a word could fit two groups in one level, if a level
   has fewer than 3 spare moves, or if a level is easier than the one before it.
4. Change `VERSION` in `sw.js` so phones get the new files.

You can also edit `levels.json` by hand. Run the check after, and copy it to `levels.js` (or rebuild).

## Difficulty curve

| Levels | Cards | Columns | Spare moves | Groups |
| --- | --- | --- | --- | --- |
| 1–12 | 16 | 4 | 10 → 9 | everyday |
| 13–30 | 20 | 4–5 | 9 → 8 | everyday, some medium |
| 31–55 | 24 | 5–6 | 8 → 7 | medium |
| 56–80 | 28 | 6 | 7 → 5 | medium and tricky |
| 81–100 | 32 | 6 | 5 → 4 | mostly tricky (wordplay like `___ball`, `Sun___`) |

"Spare moves" is the move limit minus the draws that perfect play needs. That is room for wrong picks and column moves.
