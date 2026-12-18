/* Orbit Study: change the angle and palette of a CSS poster. */
(function () {
  "use strict";
  const stage = document.getElementById("orbit-stage");
  const button = document.getElementById("orbit-change");
  const status = document.getElementById("orbit-status");
  if (!stage || !button) return;
  const moods = ["STABLE", "TILTED", "IN MOTION", "NEW ORBIT"];
  let angle = 0;
  button.addEventListener("click", function () {
    angle = (angle + 37) % 360;
    stage.style.setProperty("--orbit-angle", angle + "deg");
    stage.classList.toggle("orbit-shifted");
    if (status) status.textContent = "SYSTEM: " + moods[Math.floor(angle / 37) % moods.length];
  });
})();
