import test from "node:test";
import assert from "node:assert/strict";
import { MenuCore } from "../src/menu-core.js";

const categories = [
  { name: "Player", features: [
    { name: "Health", type: "toggle", enabled: false, action: () => "health" },
    { name: "Weather", type: "select", options: ["Sunny", "Rain"], optionIndex: 0, action: () => "weather" }
  ] },
  { name: "Money", features: [
    { name: "Cash", type: "number", value: 1000, step: 1000, min: 0, max: 5000, action: () => "cash" }
  ] }
];

test("opens on first category and navigates menu items", () => {
  const menu = new MenuCore(categories.map((category) => ({
    ...category,
    features: category.features.map((feature) => ({ ...feature }))
  })));

  assert.equal(menu.open, true);
  assert.equal(menu.category.name, "Player");
  menu.nextFeature();
  assert.equal(menu.feature.name, "Weather");
  menu.previousFeature();
  assert.equal(menu.feature.name, "Health");
});

test("wraps category navigation and resets item index", () => {
  const menu = new MenuCore(categories.map((category) => ({
    ...category,
    features: category.features.map((feature) => ({ ...feature }))
  })));
  menu.nextFeature();
  menu.nextCategory();
  assert.equal(menu.category.name, "Money");
  assert.equal(menu.feature.name, "Cash");
  menu.previousCategory();
  assert.equal(menu.category.name, "Player");
  assert.equal(menu.featureIndex, 0);
});

test("toggles a feature", () => {
  const menu = new MenuCore(categories.map((category) => ({
    ...category,
    features: category.features.map((feature) => ({ ...feature }))
  })));
  menu.activateFeature();
  assert.equal(menu.feature.enabled, true);
});

test("cycles selectable options", () => {
  const menu = new MenuCore(categories.map((category) => ({
    ...category,
    features: category.features.map((feature) => ({ ...feature }))
  })));
  menu.nextFeature();
  menu.activateFeature();
  assert.equal(menu.feature.optionIndex, 1);
  assert.equal(menu.feature.options[menu.feature.optionIndex], "Rain");
});

test("numeric values stay within bounds", () => {
  const menu = new MenuCore(categories.map((category) => ({
    ...category,
    features: category.features.map((feature) => ({ ...feature }))
  })));
  menu.nextCategory();
  menu.adjustFeature(1000);
  assert.equal(menu.feature.value, 2000);
  menu.setFeatureNumber(999999);
  assert.equal(menu.feature.value, 5000);
  menu.setFeatureNumber(-5);
  assert.equal(menu.feature.value, 0);
});
