# Domino Wave — 3D engine source

This folder is the source of `../js/domino-app.js`, the 3D engine the site loads
(three.js scene, domino physics, contact sound, camera framing). The site itself
does not need this folder; it is kept here so the engine can be rebuilt and tested.

The bundle built from this source is byte-identical to `../js/domino-app.js`.

## Build and test

Requires Node.js 18 or later.

```sh
cd engine
npm ci
npm run build                     # writes ../js/domino-app.js

npm install --no-save jsdom       # tests only
FPS=60 node tests/regression.mjs all     # 370 checks
FPS=45 node tests/regression.mjs all
FPS=30 node tests/regression.mjs all
JITTER=browser node tests/regression.mjs all
JITTER=heavy node tests/regression.mjs all
node tests/stress.mjs matrix all         # 7 shapes × 11 scenarios × 9 frame conditions
```

After changing `domino-sounds/`, run `node tools/embed-sounds.mjs`, then build again.

## Files

| File | What it is |
|---|---|
| `entry.js` | Scene, camera, render loop (fixed 1/60 s step), pace, `mount()` |
| `domino-path.js` | Layout of every pattern |
| `domino-chain.js` | Contact between neighbours (shared engine) |
| `domino-physics.js` | The fall of one domino (shared engine) |
| `domino.js`, `domino-set.js` | Tile mesh, pips, 22-colour set |
| `domino-interaction.js` | Click queue: hit / stop / resume / reset (shared engine) |
| `domino-audio.js` | Contact sound |
| `domino-audio-samples.js` | Generated from `domino-sounds/` — do not edit by hand |
| `domino-start-marker.js` | Start chevron and hint |
| `tests/` | Regression and stress suites |

## Rules

- Do not change `domino-chain.js`, `domino-physics.js`, `domino.js`,
  `domino-interaction.js` or the fixed 1/60 s step without the owner's approval.
- Any standing domino starts a wave; a new push never resets tiles that already fell.
- Run the full regression (all five modes) before shipping a new bundle.

The full development history up to the first version (v380) is in the git tag `v380`.

© 2026 Anastasiia Saprykina. All rights reserved.
