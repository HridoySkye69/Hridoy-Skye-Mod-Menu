export class MenuCore {
  constructor(categories) {
    this.categories = categories;
    this.categoryIndex = 0;
    this.featureIndex = 0;
    this.open = true;
  }

  get category() {
    return this.categories[this.categoryIndex];
  }

  get feature() {
    return this.category?.features[this.featureIndex];
  }

  toggleOpen() {
    this.open = !this.open;
  }

  close() {
    this.open = false;
  }

  nextCategory() {
    this.categoryIndex = (this.categoryIndex + 1) % this.categories.length;
    this.featureIndex = 0;
  }

  previousCategory() {
    this.categoryIndex =
      (this.categoryIndex - 1 + this.categories.length) % this.categories.length;
    this.featureIndex = 0;
  }

  nextFeature() {
    if (!this.category.features.length) return;
    this.featureIndex = (this.featureIndex + 1) % this.category.features.length;
  }

  previousFeature() {
    if (!this.category.features.length) return;
    this.featureIndex =
      (this.featureIndex - 1 + this.category.features.length) %
      this.category.features.length;
  }

  activateFeature(feature = this.feature) {
    if (!feature) return null;

    if (feature.type === "toggle") {
      feature.enabled = !feature.enabled;
      return feature.action(feature.enabled);
    }

    if (feature.type === "select" && feature.options?.length) {
      const next = (feature.optionIndex + 1) % feature.options.length;
      feature.optionIndex = next;
      return feature.action(feature.options[next]);
    }

    if (feature.type === "action") {
      return feature.action();
    }

    if (feature.type === "number") {
      return feature.action(feature.value);
    }

    return null;
  }

  adjustFeature(delta, feature = this.feature) {
    if (!feature) return null;
    if (feature.type === "number") {
      feature.value = Math.max(
        feature.min ?? 0,
        Math.min(feature.max ?? Number.MAX_SAFE_INTEGER, feature.value + delta)
      );
      return feature.action(feature.value);
    }
    if (feature.type === "select" && feature.options?.length) {
      const size = feature.options.length;
      feature.optionIndex =
        (feature.optionIndex + delta + size) % size;
      return feature.action(feature.options[feature.optionIndex]);
    }
    return null;
  }

  setFeatureNumber(value, feature = this.feature) {
    if (!feature || feature.type !== "number") return null;
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) return null;
    feature.value = Math.max(
      feature.min ?? 0,
      Math.min(feature.max ?? Number.MAX_SAFE_INTEGER, parsed)
    );
    return feature.action(feature.value);
  }

  selectCategory(index) {
    if (index < 0 || index >= this.categories.length) return;
    this.categoryIndex = index;
    this.featureIndex = 0;
  }

  selectFeature(index) {
    if (index < 0 || index >= this.category.features.length) return;
    this.featureIndex = index;
  }
}
