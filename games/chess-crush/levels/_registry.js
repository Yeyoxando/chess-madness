/* Chess Crush — level registry.
 * Each chapter file calls ChessCrushLevels.chapter(meta, puzzles).
 * The game reads ChessCrushLevels.sortedChapters() and .all().
 * (Uses <script src> registration instead of fetch() so it works over file://.) */
window.ChessCrushLevels = (function () {
  var chapters = [], puzzles = [];
  return {
    chapters: chapters,
    puzzles: puzzles,
    // Register a chapter and its puzzles in one call.
    chapter: function (meta, list) {
      chapters.push(meta);
      (list || []).forEach(function (p) { puzzles.push(p); });
    },
    // Register a single extra puzzle (handy for quick additions).
    add: function (p) { puzzles.push(p); },
    all: function () { return puzzles.slice().sort(function (a, b) { return a.id - b.id; }); },
    sortedChapters: function () { return chapters.slice().sort(function (a, b) { return a.id - b.id; }); }
  };
})();
