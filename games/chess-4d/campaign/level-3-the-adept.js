/* Chess 4D — Campaign Level 3: THE ADEPT
 *
 * Fields: name, desc, depth/noise (bot strength), col (theme colour),
 * briefing[] (ARIA intro lines), coaching{early,mid,losing} (flavour fallbacks),
 * objective{id,label,n?} — the themed challenge for this level.
 * To tweak this level, edit the object below. To add a level: copy this file,
 * bump the number, and add a <script> tag in ../chess-4d.html. */
Chess4DCampaign.level(
{
  "name": "THE ADEPT",
  "desc": "Two-move lookahead with standard tactical awareness. A real opponent.",
  "depth": 2,
  "noise": 6,
  "col": "#ddaa22",
  "briefing": [
    "◈ ARIA: Level 3 — THE ADEPT. This is where Chess 4D begins in earnest.",
    "◈ ARIA: They calculate two moves deep and will deliberately use Dim Jumps for tactical gains. Expect your Plane β to come under pressure.",
    "◈ ARIA: Critical rule: a cross-dimensional knight fork can threaten BOTH kings simultaneously. They know this. So do you.",
    "◈ ARIA: Develop a Plane β presence by move 5. If they dominate the Ether, you'll be fighting a two-front war with one hand tied.",
    "◈ ARIA: Portal squares are contested terrain now. Landing on one for a free jump could be the tempo swing that decides the game."
  ],
  "coaching": {
    "early": "ARIA: Solid opening. Push for portal control before they establish their β presence.",
    "mid": "ARIA: Both planes active. Evaluate: which king is more exposed right now?",
    "losing": "ARIA: Material or positional deficit detected. Look for a Dim Jump resource — unexpected teleports change evaluations instantly."
  },
  "objective": {
    "id": "crossdim",
    "label": "Win with a cross-dimensional Knight in play (a Knight attacks or captures across planes)."
  }
}
);
