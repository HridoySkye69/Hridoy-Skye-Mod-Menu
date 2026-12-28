# Architecture

## Phase 1: host-only prototype

The first prototype is a standalone web interface. It does not access GTA VI or a PS5.

- `src/menu-core.js`: category and feature navigation, toggles, selections, and numeric bounds.
- `src/features.js`: feature definitions and mock actions.
- `src/app.js`: keyboard, pointer, and browser Gamepad API input; interface rendering.
- `styles.css`: console-style interface.
- `tests/`: navigation and feature tests.

The feature model has four types:

- `toggle`: on/off state.
- `select`: one choice from a list.
- `number`: bounded numeric value.
- `action`: one-time action.

Every game-connected action must implement the `FeatureResult` shape:

```json
{"ok": false, "mockOnly": true, "featureName": "Example", "message": "Status"}
```

## PS5 integration boundary

PS5 integration must remain isolated behind a platform adapter. Before implementation, the project needs:

1. A verified PS5 payload toolchain.
2. Confirmed compatibility for PPSA38500 01.003.001 on firmware 14.23.
3. Confirmed game APIs or memory layouts for each feature.
4. Save backup and crash recovery procedures.

The current prototype deliberately reports money and all other game actions as mock-only.
