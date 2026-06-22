/* Chess 4D — tutorial registry (loaded before the steps file).
 * steps.js calls Chess4DTutorial.steps([...]). The game reads Chess4DTutorial.all(). */
window.Chess4DTutorial = (function () {
  var steps = [];
  return {
    steps: function (arr) { (arr || []).forEach(function (s) { steps.push(s); }); },
    step: function (s) { steps.push(s); },
    all: function () { return steps.slice(); }
  };
})();
