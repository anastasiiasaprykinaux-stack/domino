# Domino Wave

An interactive 3D domino chain in the browser. Pick a pattern, push the first tile
and watch the wave run — with the mouse, a finger on a phone, or hands-free with
your camera.

**Live site:** https://dominowave.figma.site

![Domino Wave](img/hero.webp)

## What it does

- **Seven patterns:** line, rainbow, heart, infinity, treble clef, spiral, flower.
- **Start a wave from any standing tile.** Start more waves while one is running;
  tiles that already fell are never reset. Pause and Reset at any time.
- **Hands-free mode.** Turn on Gestures and push a tile with your index finger,
  or show an open palm to stop. Hand tracking runs on the device (MediaPipe);
  no video leaves the browser.
- **Real sound.** Every contact plays one of my own recorded domino clicks.
- **Two languages** (English / Ukrainian), works on desktop and mobile.

## My role

Concept, UX/UI design (Figma) and product decisions are mine. The code was built
with Claude Code from my designs, specs and reviews: I defined the behaviour,
checked every version and decided what shipped.

## How it is built

| Part | Where | Notes |
|---|---|---|
| Gallery (first screen) | `index.html` | Pattern cards, intro animation, gestures toggle |
| Game | `game.html` | 3D scene, controls, camera states, end card |
| 3D engine | `js/domino-app.js` | Built bundle (three.js scene, physics, sound, camera framing) |
| Engine source | `engine/` | Source of the bundle, with tests — see `engine/README.md` |
| Hand tracking | `js/hands.js`, `js/hands-lazy.js`, `vendor/mediapipe/`, `models/` | MediaPipe HandLandmarker, self-hosted, loaded only when needed |
| UI sounds | `js/sfx.js` | Web Audio (whoosh, shuffle, click) |
| Images | `img/` | Card images (`img/m/` for mobile) |
| Build notes | `SPEC.md` | Rules and change history of every version |

The site is a static site with no build step: open `index.html` through any
local web server. It is hosted with Figma Make (`.figma/`).

**Tools:** Figma, Claude Code, three.js, MediaPipe Tasks Vision, GSAP, Web Audio API.

## Links

- Behance: https://www.behance.net/N_S_
- LinkedIn: https://www.linkedin.com/in/anastasiiasaprykina/

## Copyright

© 2026 Anastasiia Saprykina. All rights reserved.

This repository is public so the work can be viewed as part of my portfolio.
No licence is granted to copy, modify or redistribute the code, design, images or
sounds. See [LICENSE](LICENSE). Third-party libraries in `vendor/` keep their own
licences.
