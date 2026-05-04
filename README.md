# ConfettiDemo

A React Native / Expo demo app that shows the working of the
[`confetti-cannon-burst-rn-expo`](https://www.npmjs.com/package/confetti-cannon-burst-rn-expo)
npm package.

---

## Preview

<p align="center">
  <img src="assets/preview/effect_Animation.gif" alt="Confetti burst animation" width="300" />
</p>

<p align="center">
  <img src="assets/preview/effect1.png" alt="Confetti effect screenshot 1" width="260" />
  &nbsp;&nbsp;
  <img src="assets/preview/effect2.png" alt="Confetti effect screenshot 2" width="260" />
</p>

---

## What Does This App Do?

It's a single screen with one button. You tap **"🎊 Celebrate!"** and colourful
confetti bursts out from the bottom corners of the screen, arcs upward, spins,
and rains down before fading out. Tap again and another burst fires on top of the
previous one. That's it — clean and simple.

---

## Package Used

| Field | Value |
|---|---|
| **Package** | `confetti-cannon-burst-rn-expo` |
| **Version** | `^1.0.0` |
| **Registry** | [npmjs.com/package/confetti-cannon-burst-rn-expo](https://www.npmjs.com/package/confetti-cannon-burst-rn-expo) |
| **Description** | Physics-based confetti burst animation for React Native and Expo |
| **Peer dependency** | `react-native-svg >= 13.0.0` |

### How it is installed

Installed directly from the npm registry:

```sh
npm install confetti-cannon-burst-rn-expo react-native-svg
```

`package.json` entry:

```json
"dependencies": {
  "confetti-cannon-burst-rn-expo": "^1.0.0",
  "react-native-svg": "^15.12.1"
}
```

---

## How the Package is Used

The app imports `ConfettiCannon` from the package and wires it to a button via
the `burstKey` prop. Every time the button is pressed, `burstKey` increments by 1,
which tells `ConfettiCannon` to fire a new independent burst.

```tsx
import { ConfettiCannon } from 'confetti-cannon-burst-rn-expo';

const [burstKey, setBurstKey] = useState(0);

// Button press handler
onPress={() => setBurstKey((k) => k + 1)}

// Component placed at the root so it renders above all UI
<ConfettiCannon
  burstKey={burstKey}
  count={120}
  colors={['#FF3B30', '#FF9500', '#34C759', '#007AFF', '#AF52DE', '#FFD60A', '#FF2D55', '#5AC8FA']}
  shapes={['rect', 'circle', 'triangle']}
  minSize={5}
  maxSize={10}
  minRiseDuration={400}
  maxRiseDuration={700}
  minFallDuration={900}
  maxFallDuration={1400}
  maxDelay={180}
  fadeDuration={400}
/>
```

### Props used

| Prop | Value | What it does |
|---|---|---|
| `burstKey` | increments on each tap | Triggers a new burst |
| `count` | `120` | 120 particles per burst |
| `colors` | 8 hex colors | Color palette for particles |
| `shapes` | `rect`, `circle`, `triangle` | All three particle shapes |
| `minSize` / `maxSize` | `5` / `10` | Particle size range in dp |
| `minRiseDuration` / `maxRiseDuration` | `400` / `700` ms | How fast particles rise |
| `minFallDuration` / `maxFallDuration` | `900` / `1400` ms | How fast particles fall |
| `maxDelay` | `180` ms | Max stagger between particles |
| `fadeDuration` | `400` ms | Fade-out at end of life |

### How `ConfettiCannon` works internally

- Particles spawn from the **bottom-left and bottom-right** corners
- Each particle follows a **physics arc** — rises to a random peak, then falls off screen
- All animations run on the **native thread** via `useNativeDriver: true` — zero JS thread load
- When a burst finishes, it **unmounts itself** cleanly with no memory leaks
- The component uses `pointerEvents="none"` so it **never blocks touches** on the UI beneath it
- Multiple bursts can **overlap** simultaneously without interfering

---

## Project Setup

| Tool | Version |
|---|---|
| Expo SDK | `~54.0.33` |
| React Native | `0.81.5` |
| React | `19.1.0` |
| TypeScript | `~5.9.2` |

### app.json

```json
{
  "expo": {
    "name": "ConfettiDemo",
    "newArchEnabled": true
  }
}
```

`newArchEnabled: true` — Expo Go always runs React Native's New Architecture, so
this must be `true` (or omitted) when testing with Expo Go. Setting it to `false`
causes a `PlatformConstants could not be found` crash.

### metro.config.js

Standard Expo default — no custom resolver needed since the package is installed
from the registry as a real directory (not a symlink or local path):

```js
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
module.exports = config;
```

---

## Running the App

```sh
# Install dependencies
npm install

# Run on Android emulator (must be running)
npm run android

# Run on iOS simulator (macOS only)
npm run ios
```

> Expo Go must be installed on the emulator / device.
> The emulator will open Expo Go and load the app automatically.

---

## Project Structure

```
ConfettiDemo/
├── assets/
│   ├── preview/
│   │   ├── effect_Animation.gif   # Animated preview of the confetti effect
│   │   ├── effect1.png            # Screenshot — burst from left corner
│   │   └── effect2.png            # Screenshot — burst from right corner
│   ├── icon.png
│   ├── splash-icon.png
│   └── adaptive-icon.png
├── App.tsx          # Single screen — ConfettiCannon demo
├── app.json         # Expo config (newArchEnabled: true)
├── metro.config.js  # Standard Expo Metro config
├── package.json     # Dependencies
└── README.md        # This file
```
