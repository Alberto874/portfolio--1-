/* Array Arcade: demonstrate arrays, indexes, push(), .length, and functions. */
(function () {
  "use strict";
  const list = document.getElementById("arcade-list");
  const lengthLabel = document.getElementById("arcade-length");
  const status = document.getElementById("arcade-status");
  const addButton = document.getElementById("arcade-add");
  const updateButton = document.getElementById("arcade-update");
  if (!list || !lengthLabel || !addButton || !updateButton) return;

  const skills = ["HTML", "CSS", "JavaScript"];
  const bonusSkills = ["SVG", "Responsive design", "GitHub"];
  let bonusIndex = 0;

  function renderSkills(skillArray) {
    list.replaceChildren();
    skillArray.forEach(function (skill, index) {
      const row = document.createElement("div");
      row.className = "arcade-row";
      const indexText = document.createElement("span");
      indexText.textContent = "INDEX [" + index + "]";
      const skillText = document.createElement("strong");
      skillText.textContent = skill;
      row.append(indexText, skillText);
      list.appendChild(row);
    });
    lengthLabel.textContent = String(skillArray.length).padStart(2, "0") + " ITEMS";
  }

  addButton.addEventListener("click", function () {
    if (bonusIndex < bonusSkills.length) {
      skills.push(bonusSkills[bonusIndex]);
      bonusIndex += 1;
      status.textContent = "PUSH() ADDED A NEW ITEM";
    } else {
      status.textContent = "BONUS ITEMS COMPLETE";
    }
    renderSkills(skills);
  });

  updateButton.addEventListener("click", function () {
    skills[0] = skills[0] === "HTML" ? "HTML5" : "HTML";
    status.textContent = "UPDATED ARRAY ITEM AT INDEX 0";
    renderSkills(skills);
  });

  renderSkills(skills);
})();
