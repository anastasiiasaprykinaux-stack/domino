# Domino Chain

An interactive 3D domino chain built with three.js. Seven shapes (line, rainbow,
heart, infinity, treble clef, spiral, flower). You can start a wave from any
standing domino, start more while one is running, pause it, and Reset. Every
contact plays one of your own recorded clicks.

It runs inside the Claude Design artifact "Domino Chain". The page
(`artifact/v380/project/Main.dc.html`) loads the built bundle `domino-app.js`
and calls `DominoApp.mount(stage, { path, resetButton })`.

- **Published version:** artifact **v380** (2026-10-30), bundle `/_blob/be3edfa0fbbb197c9d83c28dd05bc8b0`.
- **Opening shape:** v380 opens on **infinity**. After publishing, the page was
  saved once more from the editor with **treble-clef** as the opening shape.
  That copy is in `artifact/current-editor-save/`. It uses the same bundle.
- **Full engineering notes:** `HANDOFF.md`.

## Install

Requires Node.js 18 or later (tested with Node 22).

```sh
npm install                 # esbuild + three (exact versions from package-lock.json)
npm install --no-save jsdom # only for the tests; jsdom is not a project dependency
```

If jsdom is installed somewhere else, point the tests to it:
`JSDOM_PATH=/path/to/node_modules/jsdom`.

## Build `domino-app.js`

```sh
./node_modules/.bin/esbuild entry.js --bundle --format=iife --global-name=DominoApp --minify --target=es2020 --outfile=domino-app.js
```

To change the sound samples, edit `domino-sounds/` and regenerate the embedded
module with `node tools/embed-sounds.mjs`. Then build again.

## Tests

```sh
node tests/regression.mjs all                    # 370 checks, 60 fps
FPS=45 node tests/regression.mjs all
FPS=30 node tests/regression.mjs all
JITTER=browser node tests/regression.mjs all
JITTER=heavy node tests/regression.mjs all
node tests/regression.mjs heart                  # one shape only (compared with the line)

node tests/stress.mjs matrix all                 # 7 shapes × 11 scenarios × 9 frame conditions = 693 runs
node tests/stress.mjs fuzz all 200 1             # 200 seeded random runs per shape (seeds 1–200)
node tests/stress.mjs fuzz all 200 1001          # held-out seeds 1001–1200
node tests/stress.mjs one heart 17               # re-run one fuzz seed, verbose

# diagnostics
node tests/stress.mjs pick all                   # how much of tile 0 can be clicked, what a chevron tap hits
node tests/stress.mjs tiles heart 21             # colour / pips / camera distance of tiles
node tests/stress.mjs wave heart 22              # one start tile at 60/45/30 fps + both jitters
```

Expected results at v380:
- regression: 370/370 in all five modes;
- stress matrix: 693/693;
- fuzz: 1400/1400 for each seed range;
- heart from tile 22: 45/45.

All suites exit with code 1 if anything fails.

## Folder map

| Path | What it is |
|---|---|
| `entry.js` | Scene, camera, render loop with the fixed 1/60 s step, pace, `mount()`, simulation events, start zone wiring |
| `domino-path.js` | Layout of every shape (positions, tangents, topology, colours, `hintTile`) |
| `domino-chain.js` | Contact between neighbours (shared engine; do not change without approval) |
| `domino-physics.js` | One domino's fall (shared engine; do not change without approval) |
| `domino.js`, `domino-set.js` | Tile mesh, pips and the 22-colour set |
| `domino-interaction.js` | Click queue: HIT / STOP / RESUME / RESET (do not change without approval) |
| `domino-audio.js` | Sound module (samples, voices, EQ, compressor, mute button) |
| `domino-audio-samples.js` | GENERATED: the WAVs from `domino-sounds/` as base64 |
| `domino-start-marker.js` | Start chevron, hint label, start-zone geometry |
| `domino-app.js` | The built bundle the artifact loads (v380) |
| `domino-sounds/` | Processed sample pack used by the build (8 clicks, 1 solo fall, manifest) |
| `tools/embed-sounds.mjs` | Rebuilds `domino-audio-samples.js` |
| `tests/` | `regression.mjs`, `stress.mjs`, `three-stub.mjs` (renderer stub) |
| `artifact/v380/project/` | The exact v380 page (`Main.dc.html`) and the canvas index |
| `artifact/current-editor-save/project/` | The page as saved from the editor after v380 (opening shape treble-clef) |
| `audio/source-recordings/` | Your recordings: chain, one domino, two dominoes (m4a) and the sample-pack zip |
| `audio/earlier-test-files/` | Audio used only in earlier sound tests, not in the build (see `audio/README.md`) |
| `reports/` | Stress report (2026-10-28), clef/overlap renders (10-29), start zone (10-30), heart hint tile (10-30) |
| `HANDOFF.md` | Full history, decisions, test limits, rollback points |

## Constants that matter

| Constant | Where | Value |
|---|---|---|
| `COMMON_MIN_PUSH` | `entry.js` | `12.5` rad/s: the pace; every knocked-over tile starts with this push |
| `PATH_MIN_PUSH` | `entry.js` | `{}`: per-shape override (empty) |
| `SIM_STEP`, `FIXED_STEP_MAX_STEPS`, `FIXED_STEP_MAX_FRAME` | `entry.js` | 1/60 s, 4 slices per frame, 0.1 s frame clamp |
| `CAMERA_ELEVATION_DEG` | `entry.js` (inside `mount`) | `40` |
| `FRAME_FIT` | `entry.js` (inside `mount`) | `0.9`: the opening view fills 90 % of the frame |
| `hintTile` | `domino-path.js` | `0` on every shape, `22` on the heart |
| `START_ZONE_PAD` | `domino-start-marker.js` | `28` px around the chevron |
| `CHEVRON_GAP` | `domino-start-marker.js` | `0.042` m from tile top to chevron tip (scale 1) |
| `AUDIO_SETTINGS` | `domino-audio.js` | see below |
| `PATH_SOUND` | `domino-audio.js` | `{}`: per-shape sound override (empty) |

`AUDIO_SETTINGS` is the spiral fit plus the "Warmer" preset, used for every shape:

```
masterGain 0.5 · rate 0.94–1.06 · gain 0.7–1.0 · impactFloor 0.6 · impactRef 15.5 rad/s
hitGainDb −2.3 · maxClickMs 60 (clickFadeMs 8) · attackMs 3 · clickLowpassHz 5000
hitSet 'soft' (clicks 02, 03, 05 left out) · body EQ +3 dB at 1200 Hz, Q 1 · outputTrimDb −1.1
panLimit 0.6 · landingGain 0.25 through a 2500 Hz lowpass · soloGain 0.8
voiceCap 12 (dropFadeMs 8) · merge hits < 6 ms and < 0.2 pan · maxNewPerFrame 4 · stopFadeMs 5
compressor −10 dB, knee 6, 4:1, 3 ms / 150 ms
```

## Rollback backups

The rollback backups are full copies of the working build folder (without `node_modules`), kept next to it in
`outputs/` as `domino-build-backup-*`. Newest first:

- `before-heart-hint-tile-2026-10-30`: v380 without the heart hint tile (heart hint on tile 0); clef tile 33 moved, start zone included.
- `before-clef67-start-button-2026-10-30`: state of 10-29 (clef tile 33 at 2 mm, no start zone).
- `before-clef67-2026-10-29`: all shapes at 12.5 + Warmer sound (state of 10-28).
- `before-fast-all-2026-10-28`: spiral alone at 12.5, others at 9.5; sound without Warmer.
- `before-spiral-speed-2026-10-27`: recorded-sample sound, every shape at 9.5.
- `before-sample-audio-2026-10-27`: procedural sound (never published).
- `before-audio-2026-10-26`: published v374 (no sound).
- `before-page-fix-publish-2026-10-25`, `before-responsive-check-2026-10-25`: published v372/v374 states.
- `before-flower-start-shift-2026-10-25`, `before-marker-chevron-only-2026-10-25` (v294), `before-spiral-flip-2026-10-25`,
  `before-camera-apply-2026-10-25` (v287), `before-camera-2026-10-25`, `before-start-marker-2026-10-25` (v285),
  `before-flower-tile2-2026-10-25` (v277), `before-flower-pips-2026-10-25` (v274), `before-flower-start-2026-10-25` (v267),
  `before-spiral-centre-fix-2026-10-25` (v259), `before-spiral103-2026-10-25`.
- Older: `before-spiral-2026-10-24`, `before-early-contact-guard-2026-10-24`, `before-preset-L-2026-10-23`,
  `before-preset-M-2026-10-23`, `before-pace-2026-10-22` (v244), `before-common-push-2026-10-22` (v218),
  plus the clef and spiral study backups of 10-20 to 10-23.

`HANDOFF.md` describes each one in a line.

## Standing rules

- **Multi-point interaction and retriggering on every shape:**
  - any standing domino starts its own wave;
  - another standing domino can be started while a reaction is running;
  - several triggers work at once;
  - a trigger never restarts, resets or interrupts dominoes that are already falling or resting;
  - Reset always works.
- **Shared code is not changed without the owner's explicit approval:**
  `domino-chain.js`, `domino-physics.js`, `domino.js`, the interaction queue
  (`domino-interaction.js`) and the fixed simulation step. A change to one
  shape touches only that shape's path code.
- **Before any change:**
  - make a rollback backup;
  - use a test copy when asked;
  - run the full validation: regression in all five modes, the stress matrix and fuzz.
- **Publishing:** nothing is published, committed, pushed, merged or deployed
  without the owner's «публікуй». The page's opening shape and layout stay as
  the owner set them.
