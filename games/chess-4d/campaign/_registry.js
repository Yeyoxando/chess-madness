/* Chess 4D — campaign registry (loaded before the level files).
 * Each level file calls Chess4DCampaign.level({...}).
 * The game reads Chess4DCampaign.all(). Uses <script> registration (file:// safe). */
window.Chess4DCampaign = (function () {
  var levels = [];
  return {
    levels: levels,
    level: function (o) { levels.push(o); },
    all: function () { return levels.slice(); }
  };
})();
