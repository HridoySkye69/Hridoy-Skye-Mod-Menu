export function createMockAction(featureName) {
  return (...args) => ({
    ok: false,
    mockOnly: true,
    featureName,
    args,
    message: `${featureName}: MOCK ONLY — no verified game integration`
  });
}

export function createFeatureCategories() {
  const mock = (name) => createMockAction(name);

  return [
    {
      id: "player",
      name: "Player",
      features: [
        { id: "restore-health", name: "Restore Health", type: "action", action: mock("Restore Health"), description: "Restore the player's health.", unverified: true },
        { id: "restore-stamina", name: "Restore Stamina", type: "action", action: mock("Restore Stamina"), description: "Restore the player's stamina.", unverified: true },
        { id: "super-jump", name: "Super Jump", type: "toggle", enabled: false, action: mock("Super Jump"), description: "Toggle the super jump effect.", unverified: true },
        { id: "fast-run", name: "Fast Run", type: "toggle", enabled: false, action: mock("Fast Run"), description: "Toggle faster running.", unverified: true },
        { id: "clear-wanted", name: "Clear Wanted Level", type: "action", action: mock("Clear Wanted Level"), description: "Clear the current wanted level.", unverified: true }
      ]
    },
    {
      id: "money",
      name: "Money / Banking",
      features: [
        { id: "add-cash", name: "Add Cash", type: "number", value: 10000, step: 1000, min: 1000, max: 10000000, action: mock("Add Cash"), description: "Choose an amount of cash to add.", unverified: true },
        { id: "set-cash", name: "Set Cash Amount", type: "number", value: 50000, step: 1000, min: 0, max: 100000000, action: mock("Set Cash Amount"), description: "Choose the cash balance to set.", unverified: true },
        { id: "add-bank", name: "Add Bank Money", type: "number", value: 10000, step: 1000, min: 1000, max: 10000000, action: mock("Add Bank Money"), description: "Choose an amount to add to the bank balance.", unverified: true },
        { id: "set-bank", name: "Set Bank Balance", type: "number", value: 100000, step: 1000, min: 0, max: 100000000, action: mock("Set Bank Balance"), description: "Choose the bank balance to set.", unverified: true }
      ]
    },
    {
      id: "world",
      name: "World",
      features: [
        { id: "weather", name: "Change Weather", type: "select", options: ["Sunny", "Cloudy", "Rain", "Storm"], optionIndex: 0, action: mock("Change Weather"), description: "Select a weather preset.", unverified: true },
        { id: "time", name: "Change Time of Day", type: "number", value: 12, step: 1, min: 0, max: 23, action: mock("Change Time of Day"), description: "Set the hour from 00 to 23.", unverified: true },
        { id: "teleport", name: "Teleport to Waypoint", type: "action", action: mock("Teleport to Waypoint"), description: "Teleport to the current map waypoint.", unverified: true }
      ]
    },
    {
      id: "vehicles",
      name: "Vehicles",
      features: [
        { id: "repair", name: "Repair Current Vehicle", type: "action", action: mock("Repair Current Vehicle"), description: "Repair the vehicle currently being driven.", unverified: true },
        { id: "spawn", name: "Spawn Selected Vehicle", type: "select", options: ["Compact", "Sports", "SUV", "Motorbike"], optionIndex: 0, action: mock("Spawn Selected Vehicle"), description: "Select a vehicle category to spawn.", unverified: true }
      ]
    }
  ];
}
