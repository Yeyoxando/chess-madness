# Chess 4D — Tutorial steps

`steps.js` calls `Chess4DTutorial.steps([...])`; `_registry.js` loads first.
The game reads `Chess4DTutorial.all()`. Loaded via `<script>` tags in
`../chess-4d.html` (no server needed).

## Step fields
```js
{ t: "<strong>HTML shown in the tutorial box</strong>…",
  a: "click_any",          // action — see below
  hl: [{pl:'a',r:7,c:4}],  // squares to highlight
  type: "N", pl: "a",      // for click_type
  hint: "Click a White knight (♘) on Plane α." }  // shown on a wrong click / HINT button
```

## Actions (`a`)
- `next` / `finish` — info step with a NEXT / PLAY button
- `click_any` — wait for a White pawn click on α
- `click_type` — wait for a click on a `type` piece on plane `pl`
- `move_any` — wait for the selected piece to move
- `djbtn` — wait for the ⟨D⟩ button
- `djpick` — wait for a Dim-Jump piece pick
- `blkmove` — wait for any Black move

Interactive steps show **HINT** and **SKIP** buttons and nudge (shake + hint
text) on a wrong click, so players can't get stuck. Give each interactive step a
`hint` to control that message; otherwise a sensible default is used.

## Add / reorder steps
Edit the array in `steps.js`. Order = play order.
