import { MenuCore } from "./menu-core.js";
import { createFeatureCategories } from "./features.js";

const featureListElement = document.querySelector("#feature-list");
const categoryNameElement = document.querySelector("#category-name");
const categoryCountElement = document.querySelector("#category-count");
const previousCategoryButton = document.querySelector("#previous-category");
const nextCategoryButton = document.querySelector("#next-category");
const menuElement = document.querySelector("#menu");
const noticeElement = document.querySelector("#notice");

const icons = {
  "restore-health": "♥",
  "restore-stamina": "✚",
  "super-jump": "★",
  "fast-run": "➤",
  "clear-wanted": "☆",
  "add-cash": "$",
  "set-cash": "$",
  "add-bank": "▣",
  "set-bank": "▣",
  weather: "☁",
  time: "◷",
  teleport: "⌖",
  repair: "⚒",
  spawn: "▰"
};

const menu = new MenuCore(createFeatureCategories());
let noticeTimeout;
let previousGamepad = {};

function formatFeatureValue(feature) {
  if (feature.type === "toggle") return feature.enabled ? "ON" : "OFF";
  if (feature.type === "select") return feature.options[feature.optionIndex];
  if (feature.type === "number") {
    if (feature.id.includes("cash") || feature.id.includes("bank")) {
      return `$${feature.value.toLocaleString("en-US")}`;
    }
    return String(feature.value).padStart(2, "0") + ":00";
  }
  return "MOCK";
}

function render() {
  menuElement.style.display = menu.open ? "grid" : "none";
  if (!menu.open) return;

  const category = menu.category;
  categoryNameElement.textContent = category.name.toUpperCase();
  categoryCountElement.textContent = `${menu.categoryIndex + 1}/${menu.categories.length}`;
  featureListElement.innerHTML = category.features
    .map((feature, index) => {
      const valueClass =
        feature.type === "toggle" && feature.enabled
          ? "toggle-on"
          : feature.unverified
            ? "unverified"
            : "";
      return `
        <button class="feature ${index === menu.featureIndex ? "active" : ""}" data-feature="${index}" type="button" role="listitem" aria-current="${index === menu.featureIndex}">
          <span class="feature-icon" aria-hidden="true">${icons[feature.id] ?? "•"}</span>
          <span class="feature-name">${feature.name}</span>
          <span class="feature-value ${valueClass}">${formatFeatureValue(feature)}</span>
          <span class="feature-arrow" aria-hidden="true">›</span>
        </button>
      `;
    })
    .join("");

  featureListElement.querySelectorAll("[data-feature]").forEach((row) => {
    row.addEventListener("click", () => {
      menu.selectFeature(Number(row.dataset.feature));
      render();
    });
    row.addEventListener("dblclick", activate);
  });
}

function showActionResult(result) {
  if (!result) return;
  noticeElement.textContent = result.message;
  noticeElement.hidden = false;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => {
    noticeElement.hidden = true;
  }, 2400);
}

function activate() {
  showActionResult(menu.activateFeature());
  render();
}

function adjust(delta) {
  const feature = menu.feature;
  const direction = delta < 0 ? -1 : 1;
  const amount = feature?.type === "number" ? (feature.step ?? 1) : 1;
  showActionResult(menu.adjustFeature(direction * amount));
  render();
}

function changeCategory(direction) {
  if (direction < 0) menu.previousCategory();
  else menu.nextCategory();
  render();
}

function handleKey(event) {
  if (event.repeat && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;

  if (event.key === "F4" || event.key === "Home") {
    event.preventDefault();
    menu.toggleOpen();
    render();
    return;
  }
  if (!menu.open) return;

  switch (event.key) {
    case "q":
    case "Q":
      changeCategory(-1);
      break;
    case "e":
    case "E":
      changeCategory(1);
      break;
    case "ArrowUp":
      menu.previousFeature();
      render();
      break;
    case "ArrowDown":
      menu.nextFeature();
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
    case "o":
    case "O":
      menu.close();
      render();
      break;
  }
}

previousCategoryButton.addEventListener("click", () => changeCategory(-1));
nextCategoryButton.addEventListener("click", () => changeCategory(1));
window.addEventListener("keydown", handleKey);

function pollGamepad() {
  const pad = navigator.getGamepads?.()[0];
  if (pad) {
    const now = {
      l1: pad.buttons[4]?.pressed,
      r1: pad.buttons[5]?.pressed,
      up: pad.buttons[12]?.pressed,
      down: pad.buttons[13]?.pressed,
      left: pad.buttons[14]?.pressed,
      right: pad.buttons[15]?.pressed,
      cross: pad.buttons[0]?.pressed,
      circle: pad.buttons[1]?.pressed,
      menu: pad.buttons[9]?.pressed
    };
    let changed = false;

    if (now.menu && !previousGamepad.menu) {
      menu.toggleOpen();
      changed = true;
    } else if (menu.open) {
      if (now.l1 && !previousGamepad.l1) { changeCategory(-1); changed = true; }
      if (now.r1 && !previousGamepad.r1) { changeCategory(1); changed = true; }
      if (now.up && !previousGamepad.up) { menu.previousFeature(); changed = true; }
      if (now.down && !previousGamepad.down) { menu.nextFeature(); changed = true; }
      if (now.left && !previousGamepad.left) { adjust(-1); changed = true; }
      if (now.right && !previousGamepad.right) { adjust(1); changed = true; }
      if (now.cross && !previousGamepad.cross) { activate(); changed = true; }
      if (now.circle && !previousGamepad.circle) { menu.close(); changed = true; }
    }
    previousGamepad = now;
    if (changed) render();
  }
  requestAnimationFrame(pollGamepad);
}

render();
requestAnimationFrame(pollGamepad);
