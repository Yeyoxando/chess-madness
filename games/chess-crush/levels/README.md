# Chess Crush — Levels

The Academy puzzles live here, one file per chapter, instead of being hard-coded
in the game. Files are loaded by `<script>` tags in `../chess-crush.html`
(plain script registration, so it works when opening the file directly — no
local web server needed).

## Add a level to an existing chapter
Open the chapter file (e.g. `chapter-3-tacticas.js`) and append an object to its
array:

```js
{ id: 101, ch: 3, title: "My puzzle", theme: "⚡ FORK",
  le: "ES: pista en español\nEN: english hint",
  te: "Texto del objetivo (ES)", tn: "Goal text (EN)",
  fen: "8/8/8/8/3r4/8/3R4/4K1k1 w - - 0 1",
  sol: ["d2d4"] }            // moves in "from+to" form; multi-move = scripted reply
```

* `id` must be unique across all chapters and ordered (the map sorts by `id`).
* `sol` lists the solution moves. Odd-indexed moves are the opponent's scripted
  replies. Promotion squares auto-accept any promotion piece.
* The level count is derived automatically — added levels show up on the map with
  no other edits.

## Add a whole new chapter
1. Create `chapter-8-myname.js` that calls
   `ChessCrushLevels.chapter({id:8,name:"MY NAME",range:[101,115],color:"#00ff41"}, [ ...puzzles ]);`
2. Add one line to `../chess-crush.html`:
   `<script src="levels/chapter-8-myname.js"></script>` (after the other chapter scripts).

`_registry.js` must load first; it is already included before the chapters.
