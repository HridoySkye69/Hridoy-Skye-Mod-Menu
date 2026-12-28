import { MenuCore } from "./menu-core.js";
import { createFeatureCategories } from "./features.js";

const categoriesElement = document.querySelector("#categories");
const featureListElement = document.querySelector("#feature-list");
const detailsElement = document.querySelector("#details");
const menuElement = document.querySelector("#menu");

const menu = new MenuCore(createFeatureCategories());
let lastAction = null;

function formatFeatureValue(feature) {
  if (feature.type === "toggle") return feature.enabled ? "চালু" : "বন্ধ";
  if (feature.type === "select") return feature.options[feature.optionIndex];
  if (feature.type === "number") return String(feature.value);
  return "অজানা";
}

function render() {
  menuElement.style.display = menu.open ? "grid" : "none";
  if (!menu.open) return;

  categoriesElement.innerHTML = menu.categories
    .map((category, index) => `
      <button class="category ${category.id === "money" ? "money" : ""} ${index === menu.categoryIndex ? "active" : ""}" data-category="${index}">
        ${category.name}
      </button>
    `)
    .join("");

  featureListElement.innerHTML = menu.category.features
    .map((feature, index) => {
      const valueClass =
        feature.type === "toggle" && feature.enabled
          ? "toggle-on"
          : feature.unverified
            ? "unverified"
            : "";
      return `
        <div class="feature ${index === menu.featureIndex ? "active" : ""}" data-feature="${index}" role="listitem">
          <span class="feature-name">${feature.name}</span>
          <span class="feature-value ${valueClass}">${formatFeatureValue(feature)}</span>
        </div>
      `;
    })
    .join("");

  const feature = menu.feature;
  const actionNotice = lastAction
    ? `<div class="notice">${lastAction.message}</div>`
    : "";
  detailsElement.innerHTML = `
    <h2>${feature.name}</h2>
    <p>${feature.description}</p>
    <span class="badge">MOCK / UNVERIFIED</span>
    ${feature.type === "number" ? `<p>মান: <b>${feature.value}</b><br>← → বা বাম/ডান পরিবর্তন করুন</p>` : ""}
    ${feature.type === "select" ? `<p>বর্তমান বিকল্প: <b>${feature.options[feature.optionIndex]}</b></p>` : ""}
    ${actionNotice}
  `;

  categoriesElement.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      menu.selectCategory(Number(button.dataset.category));
      lastAction = null;
      render();
    });
  });

  featureListElement.querySelectorAll("[data-feature]").forEach((row) => {
    row.addEventListener("click", () => {
      menu.selectFeature(Number(row.dataset.feature));
      lastAction = null;
      render();
    });
  });
}

function activate() {
  lastAction = menu.activateFeature();
  render();
}

function adjust(delta) {
  const direction = delta < 0 ? -1 : 1;
  const feature = menu.feature;
  const amount = feature?.type === "number" ? (feature.step ?? 1) : 1;
  lastAction = menu.adjustFeature(direction * amount);
  render();
}

function handleKey(event) {
  if (event.repeat && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
  switch (event.key) {
    case "q":
    case "Q":
      menu.previousCategory();
      lastAction = null;
      render();
      break;
    case "e":
    case "E":
      menu.nextCategory();
      lastAction = null;
      render();
      break;
    case "ArrowUp":
      menu.previousFeature();
      lastAction = null;
      render();
      break;
    case "ArrowDown":
      menu.nextFeature();
      lastAction = null;
      render();
      break;
    case "ArrowLeft":
      adjust(-1);
      break;
    case "ArrowRight":
      adjust(1);
      break;
    case "Enter":
    case "x":
    case "X":
      activate();
      break;
    case "Backspace":
    case "Escape":
    case "c":
    case "C":
      menu.close();
      render();
      break;
  }
}

window.addEventListener("keydown", handleKey);

const step = 1000;
window.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".feature")) return;
});

let previousGamepad = {};
function pollGamepad() {
  const pads = navigator.getGamepads?.() ?? [];
  const pad = pads[0];
  if (pad) {
    const now = {
      l1: pad.buttons[4]?.pressed,
      r1: pad.buttons[5]?.pressed,
      up: pad.buttons[12]?.pressed,
      down: pad.buttons[13]?.pressed,
      left: pad.buttons[14]?.pressed,
      right: pad.buttons[15]?.pressed,
      cross: pad.buttons[0]?.pressed,
      circle: pad.buttons[1]?.pressed
    };

    if (now.l1 && !previousGamepad.l1) menu.previousCategory();
    if (now.r1 && !previousGamepad.r1) menu.nextCategory();
    if (now.up && !previousGamepad.up) menu.previousFeature();
    if (now.down && !previousGamepad.down) menu.nextFeature();
    if (now.left && !previousGamepad.left) adjust(-1);
    if (now.right && !previousGamepad.right) adjust(1);
    if (now.cross && !previousGamepad.cross) activate();
    if (now.circle && !previousGamepad.circle) menu.close();
    previousGamepad = now;
    render();
  }
  requestAnimationFrame(pollGamepad);
}

render();
requestAnimationFrame(pollGamepad);
