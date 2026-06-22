# Chess 4D — Campaign levels

One file per level, loaded by `<script>` tags in `../chess-4d.html` (plain script
registration, so it works opening the file directly — no server needed).
`_registry.js` loads first; each `level-N-*.js` calls `Chess4DCampaign.level({...})`.
The game reads `Chess4DCampaign.all()`.

## Level fields
```js
Chess4DCampaign.level({
  name: "THE ADEPT",
  desc: "Two-move lookahead…",          // shown under the level title
  depth: 2, noise: 6,                    // bot strength (depth = search, noise = randomness)
  col:  "#ddaa22",                       // theme colour
  briefing: [ "◈ ARIA: …", … ],          // ARIA intro lines (staggered)
  coaching: { early:"…", mid:"…", losing:"…" },   // flavour fallbacks
  objective: { id:"crossdim",            // the themed challenge (see below)
               label:"Win with a cross-dimensional Knight in play." }
});
```

## Objective ids (checked by the game)
- `dimjump` — win after using at least one Dimensional Jump
- `portal` — win after claiming a portal bonus (land a normal move on e4/e5)
- `crossdim` — win with a cross-dimensional knight capture in the game
- `spectre` — win after moving your Spectre on β
- `fast` — win within `n` moves (add `n: 60`)

Completing the objective awards ★★★ and is shown on the victory screen.
Smart coaching (hanging-piece warnings, free-capture tips, β-presence nudges,
objective reminders) is automatic — no per-level config needed.

## Add a level
Copy a file, bump the number, edit the object, and add one `<script src="campaign/level-6-….js">`
line in `../chess-4d.html` after the other level scripts. (The 5-level
progression cap lives in the game; adding past level 5 also needs that bump.)
