# Crazy Chess

Two browser chess games that now share **one** move engine.

Open **`index.html`** to launch either game.

```
crazy chess/
├── index.html              ← launcher (links to both games)
├── engine/
│   └── chess-core.js       ← the shared, unified engine (window.ChessCore)
├── games/
│   ├── chess-crush/
│   │   ├── chess-crush.html ← classic chess puzzle trainer (Academy + Arcade)
│   │   └── levels/          ← Academy puzzles, one file per chapter (add levels here)
│   └── chess-4d/
│       ├── chess-4d.html    ← 4D variant (two planes, dim-jumps, bot)
│       ├── campaign/        ← one file per campaign level (objectives + briefings)
│       └── tutorial/        ← tutorial steps (the 'Basics' track)
├── tests/
│   └── engine.test.js      ← Node tests (perft + differential vs originals)
├── chess-crush.html        ← original single-file game (kept as a backup)
└── chess4d-complete.html   ← original single-file game (kept as a backup)
```

## The shared engine

Both games are different chess *variants* with different boards, so the engine
uses one **flexible, config-driven** model rather than two copies of the rules.

* **Board model** — `board = { a: [8][8], b?: [8][8] }`. One plane (`a`) is
  standard chess; two planes (`a`,`b`) is 4D. Pieces are 2-char strings
  (`"wK"`, `"bP"`, `"wS"`), `null` = empty.
* **Variants** — `ChessCore.STANDARD` and `ChessCore.FOURD` are config objects
  that toggle castling, en passant, promotion, cross-dimension knights,
  dim-jumps and the Spectre. The *same* move-generation, check-detection and
  legal-move code runs for both; only the variant-specific hooks differ.
* **Each game keeps its own UI** and talks to the engine through a thin adapter,
  so the chess logic lives in exactly one place.

Public API (see the header of `engine/chess-core.js`): `parseFEN`, `newFourD`,
`pseudo`, `genDJ`, `legal`, `allMoves`, `inCheck`, `kingGone`, `applyToBoards`,
`applyState`, `evaluate`, `negamax`, `pickMove`.

## What changed vs. the originals

* **chess-4d campaign & tutorial** are now editable data files under
  `games/chess-4d/campaign/` and `games/chess-4d/tutorial/`. Campaign levels gained
  themed **objectives** (+ a board-aware ARIA coach that warns about hanging
  pieces, spots free captures, and nudges β play); the tutorial gained
  wrong-click hints, HINT/SKIP buttons, and an always-on **rules panel** (the ? button).
* **chess-crush levels** are no longer hard-coded: each Academy chapter is its
  own file under `games/chess-crush/levels/`, registered via `<script>` tags. Add
  a level by editing a chapter file (see that folder's README); the level count is
  derived automatically.
* The duplicated engines in both games were replaced by adapters over
  `chess-core.js` — both games now execute the **same** engine.
* **chess-crush**: progress and language now persist (localStorage); pawn
  promotion shows a real Q/R/B/N picker instead of always queening.
* **chess-4d**: campaign progress now persists (resume from the furthest
  unlocked level); fixed a latent crash where campaign coaching called an
  undefined `evalW`.

## Tests

```
node tests/engine.test.js
```

Verifies the unified engine reproduces both original engines exactly:

* standard **perft** from the start position — 20 / 400 / 8902 / 197281
* **differential** legal-move / apply parity vs. the original chess-crush
  engine across the 100 puzzle positions
* **differential** legal-move / check / eval / apply parity vs. the original
  chess-4d engine across many self-play positions
* a 4D bot self-play game that only ever makes legal moves

(The browser games were also smoke-tested under jsdom: solving puzzles,
promotion, bot replies and campaign all work through the shared engine.)
