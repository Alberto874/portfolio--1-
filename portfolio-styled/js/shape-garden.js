/* Shape Garden: add and reset geometric elements using an array. */
(function () {
  "use strict";
  const stage = document.getElementById("garden-stage");
  const addButton = document.getElementById("garden-add");
  const resetButton = document.getElementById("garden-reset");
  const countLabel = document.getElementById("garden-count");
  if (!stage || !addButton || !resetButton) return;

  const initialShapes = ["flower", "ring", "blob", "triangle", "flower", "ring", "square", "blob"];
  const shapeTypes = ["flower", "ring", "blob", "triangle", "square"];
  let shapes = initialShapes.slice();

  function updateCount(shapeArray) {
    if (countLabel) countLabel.textContent = shapeArray.length + (shapeArray.length === 1 ? " SHAPE IN BLOOM" : " SHAPES IN BLOOM");
  }

  function makeShape(type, index) {
    const element = document.createElement("div");
    element.className = "garden-shape " + type + " added-shape";
    element.style.setProperty("--shape-index", String(index));
    element.style.left = (10 + ((index * 13) % 76)) + "%";
    element.style.top = (10 + ((index * 17) % 76)) + "%";
    element.style.transform = "rotate(" + (index * 24) + "deg) scale(.7)";
    element.setAttribute("aria-hidden", "true");
    return element;
  }

  addButton.addEventListener("click", function () {
    if (shapes.length >= 18) {
      if (countLabel) countLabel.textContent = "GARDEN IS FULL — RESET TO GROW MORE";
      return;
    }
    const nextType = shapeTypes[shapes.length % shapeTypes.length];
    shapes.push(nextType);
    stage.appendChild(makeShape(nextType, shapes.length - 1));
    updateCount(shapes);
  });

  resetButton.addEventListener("click", function () {
    shapes = initialShapes.slice();
    stage.querySelectorAll(".added-shape").forEach(function (shape) { shape.remove(); });
    updateCount(shapes);
  });
  updateCount(shapes);
})();
