/* Chess 4D — Campaign Level 5: THE DIMENSIONAL LORD
 *
 * Fields: name, desc, depth/noise (bot strength), col (theme colour),
 * briefing[] (ARIA intro lines), coaching{early,mid,losing} (flavour fallbacks),
 * objective{id,label,n?} — the themed challenge for this level.
 * To tweak this level, edit the object below. To add a level: copy this file,
 * bump the number, and add a <script> tag in ../chess-4d.html. */
Chess4DCampaign.level(
{
  "name": "THE DIMENSIONAL LORD",
  "desc": "Maximum depth. Zero noise. The final test of everything you've learned.",
  "depth": 3,
  "noise": 0,
  "col": "#cc4444",
  "briefing": [
    "◈ ARIA: Level 5. THE DIMENSIONAL LORD.",
    "◈ ARIA: Depth-3 calculation. Zero randomness. This entity has played thousands of 4D games and optimised every line.",
    "◈ ARIA: I won't sugarcoat it: this is extremely difficult. But you've earned this fight.",
    "◈ ARIA: Everything matters here. Piece placement, portal timing, Spectre activation, knight forks across planes — all of it.",
    "◈ ARIA: The Dimensional Lord will create threats on both planes simultaneously. You must think four moves ahead on two boards at once.",
    "◈ ARIA: One edge: Dim Jump surprise. Deep engines can miss sudden teleportation resources that shift the entire evaluation. Use them.",
    "◈ ARIA: This is what Chess 4D is. Good luck, commander."
  ],
  "coaching": {
    "early": "ARIA: No margin for error. Every move is evaluated against the optimal line.",
    "mid": "ARIA: You're holding. Incredible. Look for a dimensional resource they haven't anticipated.",
    "losing": "ARIA: Expected. Study how they built the pressure — that's how you beat them next time."
  },
  "objective": {
    "id": "fast",
    "n": 60,
    "label": "Defeat the Dimensional Lord in 60 moves or fewer."
  }
}
);
