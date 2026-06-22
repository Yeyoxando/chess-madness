/* Chess 4D — Campaign Level 1: THE INITIATE
 *
 * Fields: name, desc, depth/noise (bot strength), col (theme colour),
 * briefing[] (ARIA intro lines), coaching{early,mid,losing} (flavour fallbacks),
 * objective{id,label,n?} — the themed challenge for this level.
 * To tweak this level, edit the object below. To add a level: copy this file,
 * bump the number, and add a <script> tag in ../chess-4d.html. */
Chess4DCampaign.level(
{
  "name": "THE INITIATE",
  "desc": "A cadet who just learned the rules. Barely threatens anything.",
  "depth": 0,
  "noise": 40,
  "col": "#77aa77",
  "briefing": [
    "◈ ARIA: Systems online. I'm ARIA — your dimensional navigator and tactical AI.",
    "◈ ARIA: Level 1 target: THE INITIATE. They've just discovered Chess 4D and are still disoriented by the two planes.",
    "◈ ARIA: Your mission: establish control of Plane α first. Develop your knights — they threaten both planes simultaneously.",
    "◈ ARIA: The Initiate will rarely use Dim Jumps. Exploit Plane β — they'll leave it completely unguarded.",
    "◈ ARIA: Remember: checkmate EITHER king wins. If their king wanders onto a portal square, dim jump a piece next to it."
  ],
  "coaching": {
    "early": "ARIA: Good start. Their Plane β is empty — consider sending a piece through a portal for a free jump.",
    "mid": "ARIA: You're in control. Coordinate your knight threats across both planes.",
    "losing": "ARIA: Recalibrate. Even THE INITIATE can get lucky. Protect both kings."
  },
  "objective": {
    "id": "dimjump",
    "label": "Win after using at least one Dimensional Jump."
  }
}
);
