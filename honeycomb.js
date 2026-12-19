const svgNamespace = "http://www.w3.org/2000/svg";
const honeycomb = document.querySelector("#honeycomb");
const beeLayer = document.querySelector("#bees");
const toggle = document.querySelector("#flight-toggle");
const toggleLabel = toggle.querySelector(".toggle-label");
const toggleIcon = toggle.querySelector(".toggle-icon");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const center = { x: 320, y: 260 };
const cellRadius = 41;
const hexHeight = Math.sqrt(3) * cellRadius;
const cells = [];
const bees = [];
let paused = motionPreference.matches;
let lastFrame = 0;
let elapsed = 0;

function createSvgElement(tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function createHoneycomb() {
  const rows = 5;
  const columns = 5;
  const horizontalSpacing = cellRadius * 1.5;
  const verticalSpacing = hexHeight;

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = center.x + (column - (columns - 1) / 2) * horizontalSpacing;
      const y = center.y + (row - (rows - 1) / 2) * verticalSpacing
        + (column % 2 === 0 ? verticalSpacing / 2 : 0);
      if (x < 158 || x > 482 || y < 74 || y > 446) continue;

      const points = Array.from({ length: 6 }, (_, index) => {
        const angle = (Math.PI / 3) * index - Math.PI / 6;
        return `${x + cellRadius * Math.cos(angle)},${y + cellRadius * Math.sin(angle)}`;
      }).join(" ");
      const cell = createSvgElement("polygon", {
        points,
        class: (row + column) % 2 === 0 ? "honey-cell is-gold" : "honey-cell is-light",
      });

      if (Math.hypot(x - center.x, y - center.y) < cellRadius * 1.2) {
        cell.classList.add("is-core");
      }

      honeycomb.append(cell);
      cells.push({ element: cell, x, y, phase: Math.random() * Math.PI * 2 });
    }
  }
}

function makeBee(index) {
  const group = createSvgElement("g", { class: "bee", "aria-hidden": "true" });
  const wings = createSvgElement("g", {});
  wings.append(
    createSvgElement("ellipse", { class: "bee-wing bee-wing-rear", cx: "-3", cy: "-8", rx: "5", ry: "8" }),
    createSvgElement("ellipse", { class: "bee-wing", cx: "4", cy: "-8", rx: "5", ry: "8" }),
  );
  group.append(wings);
  group.append(createSvgElement("ellipse", { class: "bee-body", cx: "0", cy: "0", rx: "11", ry: "7" }));
  group.append(createSvgElement("path", { class: "bee-stripe", d: "M-3 -6 C-1 -2 -1 2 -3 6 M3 -6 C5 -2 5 2 3 6" }));
  group.append(createSvgElement("circle", { class: "bee-eye", cx: "7", cy: "-1.5", r: "1.1" }));
  group.append(createSvgElement("path", { class: "bee-smile", d: "M7 2 Q9 4 10 2" }));
  group.append(createSvgElement("path", { class: "bee-antenna", d: "M7 -6 Q8 -11 11 -10 M3 -6 Q2 -10 4 -12" }));
  beeLayer.append(group);

  return {
    element: group,
    phase: (Math.PI * 2 * index) / 8,
    speed: 0.00032 + (index % 4) * 0.000035,
    radiusX: 188 + (index % 3) * 17,
    radiusY: 134 + (index % 4) * 12,
    bob: 8 + (index % 3) * 3,
    turn: index % 2 === 0 ? 1 : -1,
  };
}

function setBeePositions(time) {
  bees.forEach((bee) => {
    const angle = time * bee.speed + bee.phase;
    const x = center.x + Math.cos(angle) * bee.radiusX;
    const y = center.y + Math.sin(angle) * bee.radiusY + Math.sin(angle * 2.7 + bee.phase) * bee.bob;
    const heading = -Math.sin(angle) * bee.turn >= 0 ? 0 : 180;
    bee.element.setAttribute("transform", `translate(${x} ${y}) rotate(${heading})`);
  });
}

function animate(timestamp) {
  if (!paused) {
    if (lastFrame) elapsed += Math.min(timestamp - lastFrame, 50);
    setBeePositions(elapsed);

    cells.forEach((cell) => {
      const shimmer = Math.sin(elapsed * 0.0012 + cell.phase);
      cell.element.style.filter = shimmer > 0.86 ? "brightness(1.07)" : "";
    });
  }

  lastFrame = timestamp;
  window.requestAnimationFrame(animate);
}

toggle.addEventListener("click", () => {
  paused = !paused;
  toggle.setAttribute("aria-pressed", String(paused));
  toggleLabel.textContent = paused ? "Let the bees fly" : "Pause the bees";
  toggleIcon.textContent = paused ? "▶" : "Ⅱ";
});

motionPreference.addEventListener("change", (event) => {
  paused = event.matches;
  toggle.setAttribute("aria-pressed", String(paused));
  toggleLabel.textContent = paused ? "Let the bees fly" : "Pause the bees";
  toggleIcon.textContent = paused ? "▶" : "Ⅱ";
});

createHoneycomb();
for (let index = 0; index < 8; index += 1) bees.push(makeBee(index));
setBeePositions(0);
window.requestAnimationFrame(animate);
