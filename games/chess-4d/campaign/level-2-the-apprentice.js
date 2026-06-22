/* Chess 4D — Campaign Level 2: THE APPRENTICE
 *
 * Fields: name, desc, depth/noise (bot strength), col (theme colour),
 * briefing[] (ARIA intro lines), coaching{early,mid,losing} (flavour fallbacks),
 * objective{id,label,n?} — the themed challenge for this level.
 * To tweak this level, edit the object below. To add a level: copy this file,
 * bump the number, and add a <script> tag in ../chess-4d.html. */
Chess4DCampaign.level(
{
  "name": "THE APPRENTICE",
  "desc": "One move lookahead. Occasionally uses Dim Jumps by accident.",
  "depth": 1,
  "noise": 18,
  "col": "#aabb44",
  "briefing": [
    "◈ ARIA: Level 2 — THE APPRENTICE. They can see one move ahead and have started experimenting with Dim Jumps.",
    "◈ ARIA: They'll occasionally throw pieces at you dimensionally. Don't panic — a poorly-aimed Dim Jump leaves their home plane exposed.",
    "◈ ARIA: Key weapon this level: the Portal ambush. Move a knight toward e4 or e5. Landing there gives you a free jump — use it to fork both kings.",
    "◈ ARIA: Watch your Spectre on β. The Apprentice may stumble into it. Keep it active and mobile."
  ],
  "coaching": {
    "early": "ARIA: Early game looks clean. Start contesting the portals — e4/e5 will be decisive.",
    "mid": "ARIA: They're starting to coordinate. Time to activate your Spectre on β.",
    "losing": "ARIA: They've found a line. Reset your defensive posture — cover both kings before attacking."
  },
  "objective": {
    "id": "portal",
    "label": "Win after claiming a Portal bonus (land a normal move on e4/e5)."
  }
}
);
