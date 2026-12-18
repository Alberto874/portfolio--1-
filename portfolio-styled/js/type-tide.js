/* Type Tide: cycle through three typographic compositions. */
(function () {
  "use strict";
  const poster = document.getElementById("type-poster");
  const button = document.getElementById("type-shift");
  const status = document.getElementById("type-status");
  if (!poster || !button) return;
  const moods = ["electric", "fluid", "signal"];
  let moodIndex = 0;
  button.addEventListener("click", function () {
    moodIndex = (moodIndex + 1) % moods.length;
    poster.dataset.mood = moods[moodIndex];
    if (status) status.textContent = "MOOD: " + moods[moodIndex].toUpperCase();
  });
})();
