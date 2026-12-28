# Hridoy Skye Mod Menu

Offline, host-only prototype for a GTA VI PS5 menu. The interface is named **Hridoy Skye** exactly.

## Features

The prototype contains:

- Player: health, stamina, super jump, fast run, wanted level
- Money / Banking: add/set cash and add/set bank balance
- World: weather, time of day, waypoint teleport
- Vehicles: repair and vehicle selection

At this stage every game action is a mock. It does not modify a game or save.

## Run locally

No package installation is needed.

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173` in a browser.

## Test

```sh
npm run check
npm test
```

## Controls

- R1 / E: next category
- L1 / Q: previous category
- Arrow Up/Down: feature navigation
- Arrow Left/Right: adjust numeric or selection values
- Enter/X: activate
- Escape/Backspace/O: close
- F4/Home: toggle menu visibility

Browser Gamepad API supports L1, R1, D-pad, Cross, and Circle.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Compatibility](docs/COMPATIBILITY.md)
