export function createMockAction(featureName) {
  return (...args) => ({
    ok: false,
    mockOnly: true,
    featureName,
    args,
    message: `${featureName}: এই সংস্করণে এখনো গেমে বাস্তবসম্মত সংযোগ নেই`
  });
}

export function createFeatureCategories() {
  const mock = (name) => createMockAction(name);

  return [
    {
      id: "player",
      name: "Player",
      features: [
        { id: "restore-health", name: "Restore Health", type: "action", action: mock("Restore Health"), description: "প্লেয়ারের স্বাস্থ্য পূর্ণ করার প্রস্তুত কাজ।", unverified: true },
        { id: "restore-stamina", name: "Restore Stamina", type: "action", action: mock("Restore Stamina"), description: "প্লেয়ারের stamina পূর্ণ করার প্রস্তুত কাজ।", unverified: true },
        { id: "super-jump", name: "Super Jump", type: "toggle", enabled: false, action: mock("Super Jump"), description: "চালু হলে আরও উঁচু লাফের কাজ।", unverified: true },
        { id: "fast-run", name: "Fast Run", type: "toggle", enabled: false, action: mock("Fast Run"), description: "চালু হলে দ্রুত দৌড়ের কাজ।", unverified: true },
        { id: "clear-wanted", name: "Clear Wanted Level", type: "action", action: mock("Clear Wanted Level"), description: "বর্তমান wanted level মুছে ফেলার প্রস্তুত কাজ।", unverified: true }
      ]
    },
    {
      id: "money",
      name: "Money / Banking",
      features: [
        { id: "add-cash", name: "Add Cash", type: "number", value: 10000, step: 1000, min: 1000, max: 10000000, action: mock("Add Cash"), description: "নির্বাচিত পরিমাণ হাতে টাকা যোগ করার প্রস্তুত কাজ।", unverified: true },
        { id: "set-cash", name: "Set Cash Amount", type: "number", value: 50000, step: 1000, min: 0, max: 100000000, action: mock("Set Cash Amount"), description: "হাতে থাকা টাকার নির্দিষ্ট পরিমাণ সেট করার প্রস্তুত কাজ।", unverified: true },
        { id: "add-bank", name: "Add Bank Money", type: "number", value: 10000, step: 1000, min: 1000, max: 10000000, action: mock("Add Bank Money"), description: "নির্বাচিত পরিমাণ ব্যাংক ব্যালেন্স যোগ করার প্রস্তুত কাজ।", unverified: true },
        { id: "set-bank", name: "Set Bank Balance", type: "number", value: 100000, step: 1000, min: 0, max: 100000000, action: mock("Set Bank Balance"), description: "ব্যাংক ব্যালেন্স নির্দিষ্ট পরিমাণে সেট করার প্রস্তুত কাজ।", unverified: true }
      ]
    },
    {
      id: "world",
      name: "World",
      features: [
        { id: "weather", name: "Change Weather", type: "select", options: ["Sunny", "Cloudy", "Rain", "Storm"], optionIndex: 0, action: mock("Change Weather"), description: "আবহাওয়ার একটি বিকল্প নির্বাচন করুন।", unverified: true },
        { id: "time", name: "Change Time of Day", type: "number", value: 12, step: 1, min: 0, max: 23, action: mock("Change Time of Day"), description: "দিনের ঘন্টা ০ থেকে ২৩ এর মধ্যে সেট করুন।", unverified: true },
        { id: "teleport", name: "Teleport to Waypoint", type: "action", action: mock("Teleport to Waypoint"), description: "মানচিত্রে থাকা waypoint-এ teleport করার প্রস্তুত কাজ।", unverified: true }
      ]
    },
    {
      id: "vehicles",
      name: "Vehicles",
      features: [
        { id: "repair", name: "Repair Current Vehicle", type: "action", action: mock("Repair Current Vehicle"), description: "বর্তমান গাড়ি মেরামত করার প্রস্তুত কাজ।", unverified: true },
        { id: "spawn", name: "Spawn Selected Vehicle", type: "select", options: ["Compact", "Sports", "SUV", "Motorbike"], optionIndex: 0, action: mock("Spawn Selected Vehicle"), description: "একটি vehicle category নির্বাচন করুন।", unverified: true }
      ]
    }
  ];
}
