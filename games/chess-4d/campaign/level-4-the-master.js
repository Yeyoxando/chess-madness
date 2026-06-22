/* Chess 4D — Campaign Level 4: THE MASTER
 *
 * Fields: name, desc, depth/noise (bot strength), col (theme colour),
 * briefing[] (ARIA intro lines), coaching{early,mid,losing} (flavour fallbacks),
 * objective{id,label,n?} — the themed challenge for this level.
 * To tweak this level, edit the object below. To add a level: copy this file,
 * bump the number, and add a <script> tag in ../chess-4d.html. */
Chess4DCampaign.level(
{
  "name": "THE MASTER",
  "desc": "Precise and calculated. Minimal randomness. Will exploit every mistake.",
  "depth": 2,
  "noise": 1,
  "col": "#dd7722",
  "briefing": [
    "◈ ARIA: Level 4 — THE MASTER. Near-deterministic play. They will find your weaknesses.",
    "◈ ARIA: At this level, sloppy Dim Jumps are punished immediately. Every teleport must have a purpose — attack, defense, or tempo.",
    "◈ ARIA: The Master will coordinate both planes as a single system. You must do the same.",
    "◈ ARIA: Recommendation: open with a knight development on α followed by an immediate Dim Jump of a pawn to β to begin contesting the Ether.",
    "◈ ARIA: Your Spectre is your secret weapon. The Master respects its rook-range on β. Use it to control open files in the Ether.",
    "◈ ARIA: Checkmate chances: a cross-dim knight check followed by a Spectre cutoff on β is a lethal combo. Look for it."
  ],
  "coaching": {
    "early": "ARIA: Opening phase critical. Have you established β presence yet?",
    "mid": "ARIA: The Master plays both planes in sync. Match their dimensional pressure or lose the tempo war.",
    "losing": "ARIA: You're down. Don't abandon β — fighting on one plane against a two-plane attacker is unwinnable."
  },
  "objective": {
    "id": "spectre",
    "label": "Win with your Spectre active — move it on Plane β during the game."
  }
}
);
