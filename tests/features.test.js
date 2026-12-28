import test from "node:test";
import assert from "node:assert/strict";
import { createFeatureCategories } from "../src/features.js";

test("includes all mandatory feature categories", () => {
  const categories = createFeatureCategories();
  const ids = categories.flatMap((category) => category.features.map((feature) => feature.id));

  assert.deepEqual(ids, [
    "restore-health", "restore-stamina", "super-jump", "fast-run", "clear-wanted",
    "add-cash", "set-cash", "add-bank", "set-bank",
    "weather", "time", "teleport",
    "repair", "spawn"
  ]);
});

test("every feature action is mock-only", () => {
  const categories = createFeatureCategories();
  for (const category of categories) {
    for (const feature of category.features) {
      assert.equal(feature.unverified, true);
      const args = feature.type === "toggle"
        ? [true]
        : feature.type === "select"
          ? [feature.options[feature.optionIndex]]
          : feature.type === "number"
            ? [feature.value]
            : [];
      const result = feature.action(...args);
      assert.equal(result.mockOnly, true);
      assert.equal(result.ok, false);
    }
  }
});
