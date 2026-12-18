/* Prompt Orb: combine random choices from arrays into a creative prompt. */
(function () {
  "use strict";
  const output = document.getElementById("orb-result");
  const button = document.getElementById("orb-generate");
  if (!output || !button) return;

  const moods = ["playful", "dreamy", "bold", "curious", "surreal", "energetic"];
  const colors = ["electric aqua", "neon pink", "acid lime", "soft violet", "warm cream", "deep midnight"];
  const shapes = ["floating circles", "spiral lines", "oversized stars", "wavy grids", "geometric flowers", "ribbon-like forms"];

  function pickRandom(options) {
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
  }

  function createPrompt() {
    return "Create a " + pickRandom(moods) + " poster in " + pickRandom(colors) + ", with " + pickRandom(shapes) + ".";
  }

  button.addEventListener("click", function () {
    output.textContent = createPrompt();
  });
})();
