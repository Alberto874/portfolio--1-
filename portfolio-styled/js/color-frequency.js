/* Color Frequency: shuffle palette objects and render their color values. */
(function () {
  "use strict";
  const swatches = document.getElementById("palette-swatches");
  const button = document.getElementById("palette-shuffle");
  const number = document.getElementById("palette-number");
  const caption = document.getElementById("palette-caption");
  if (!swatches || !button) return;

  const colorBank = [
    { name: "Midnight", hex: "#090916" }, { name: "Cream", hex: "#FFF6E7" },
    { name: "Aqua", hex: "#6EF7E2" }, { name: "Pink", hex: "#FF5CC8" },
    { name: "Lime", hex: "#D9FF66" }
  ];
  let setNumber = 0;

  function pickPalette(colorArray) {
    const shuffled = colorArray.slice();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled.slice(0, 5);
  }

  function renderPalette(palette) {
    swatches.replaceChildren();
    palette.forEach(function (color) {
      const card = document.createElement("div");
      card.className = "palette-swatch";
      card.style.setProperty("--swatch-color", color.hex);
      const label = document.createElement("strong");
      label.textContent = color.name;
      const hex = document.createElement("span");
      hex.textContent = color.hex;
      card.append(label, hex);
      swatches.appendChild(card);
    });
  }

  function generatePalette() {
    setNumber += 1;
    const palette = pickPalette(colorBank);
    renderPalette(palette);
    if (number) number.textContent = "SET " + String(setNumber).padStart(2, "0");
    if (caption) caption.textContent = palette.map(function (color) { return color.name; }).join(" / ") + " — a new color frequency.";
  }

  button.addEventListener("click", generatePalette);
  generatePalette();
})();
