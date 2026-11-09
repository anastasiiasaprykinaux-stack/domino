# CLAUDE.md

Guidance for Claude Code sessions in this repository. `README.md` (install, published
version, backups) and `HANDOFF.md` (full history, decisions, test limits) have the detail.

## What this is

Domino Chain: an interactive 3D domino chain built with three.js. It has seven shapes
(`line`, `rainbow`, `heart`, `infinity`, `treble-clef`, `spiral`, `flower`). A click on
any standing domino starts a wave, and more waves can be started while one runs. Pause and
Reset are supported. Every contact plays a recorded click.

`entry.js` is bundled with esbuild into `domino-app.js` (IIFE, global `DominoApp`). That
bundle is what the Claude Design artifact page loads, via `artifact/*/project/Main.dc.html`
and the call `DominoApp.mount(stage, { path, resetButton })`.

## Folder map

| Path | Contents |
|---|---|
| `entry.js` | Scene, camera, render loop with the fixed 1/60 s step, pace, `mount()`, simulation events, start-zone wiring |
| `domino-path.js` | Layout of every shape: positions, tangents, topology, colours, `hintTile` |
| `domino-chain.js` | Contact between neighbours. **Shared engine** |
| `domino-physics.js` | The fall of one domino. **Shared engine** |
| `domino.js`, `domino-set.js` | Tile mesh and pips; the 22-colour set |
| `domino-interaction.js` | Click queue: HIT / STOP / RESUME / RESET. **Shared engine** |
| `domino-audio.js` | Sound: samples, voices, EQ, compressor, mute button (M key) |
| `domino-audio-samples.js` | GENERATED from `domino-sounds/` by `tools/embed-sounds.mjs`. Do not edit by hand |
| `domino-start-marker.js` | Start chevron, hint label, start-zone geometry |
| `domino-app.js` | The built bundle, tracked |
| `domino-sounds/` | Processed sample pack: 8 clicks, 1 solo fall, `manifest.json` |
| `audio/` | Source recordings, plus files from earlier tests that the build does not use (`audio/README.md`) |
| `tests/` | `regression.mjs`, `stress.mjs`, `three-stub.mjs` (renderer stub) |
| `tools/embed-sounds.mjs` | Regenerates `domino-audio-samples.js` |
| `artifact/` | Snapshots of the artifact page (`Main.dc.html`, `canvas.json`) |
| `reports/` | Stress report and render pages |

## Commands

```sh
npm install
npm install --no-save jsdom          # tests only; or set JSDOM_PATH=/path/to/node_modules/jsdom

# build domino-app.js
./node_modules/.bin/esbuild entry.js --bundle --format=iife --global-name=DominoApp --minify --target=es2020 --outfile=domino-app.js

# after changing domino-sounds/: regenerate, then build again
node tools/embed-sounds.mjs

# full regression: all five modes (one shape: replace `all` with e.g. `heart`)
FPS=60 node tests/regression.mjs all
FPS=45 node tests/regression.mjs all
FPS=30 node tests/regression.mjs all
JITTER=browser node tests/regression.mjs all
JITTER=heavy node tests/regression.mjs all

# stress and fuzz
node tests/stress.mjs matrix all              # 7 shapes × 11 scenarios × 9 frame conditions
node tests/stress.mjs fuzz all 200 1          # seeds 1–200
node tests/stress.mjs fuzz all 200 1001       # held-out seeds 1001–1200
node tests/stress.mjs one <shape> <seed>      # re-run one fuzz seed, verbose
```

Every suite exits with code 1 if any check fails. `README.md` lists the expected counts for
the published version.

## Constants that matter

| Constant | Where | Value |
|---|---|---|
| `COMMON_MIN_PUSH` | `entry.js` | `12.5` rad/s. The pace: every knocked-over tile starts with this push |
| `PATH_MIN_PUSH` | `entry.js` | `{}` (per-shape override; empty) |
| `SIM_STEP` / `FIXED_STEP_MAX_STEPS` / `FIXED_STEP_MAX_FRAME` | `entry.js` | 1/60 s / 4 / 0.1 s |
| `CAMERA_ELEVATION_DEG` | `entry.js` (`mount`) | `40` |
| `FRAME_FIT` | `entry.js` (`mount`) | `0.9` |
| `hintTile` | `domino-path.js` | `0` on every path except `heart`, which uses `22` |
| `START_ZONE_PAD` / `CHEVRON_GAP` | `domino-start-marker.js` | `28` px / `0.042` m |
| `AUDIO_SETTINGS` | `domino-audio.js` | Shared by every shape; see below |
| `PATH_SOUND` | `domino-audio.js` | `{}` (per-shape sound override; empty) |

`AUDIO_SETTINGS` holds the spiral fit plus the "Warmer" preset:
- **Levels:** `masterGain 0.5`, `impactRef 15.5`, `hitGainDb −2.3`, `outputTrimDb −1.1`
- **Click shaping:** `maxClickMs 60` (`clickFadeMs 8`), `attackMs 3`, `clickLowpassHz 5000`
- **Samples and EQ:** `hitSet 'soft'` (leaves out clicks 02, 03 and 05); body EQ +3 dB at 1200 Hz, Q 1
- **Landings:** `landingGain 0.25` through a 2500 Hz lowpass; `soloGain 0.8`
- **Voices:** `voiceCap 12`; hits under 6 ms and 0.2 pan apart are merged; `maxNewPerFrame 4`
- **Compressor:** −10 dB, knee 6, 4:1, 3 ms / 150 ms

## Standing rules

- **Preserve multi-point interaction and retriggering on every path.** All of these must stay true:
  - a click on any standing domino starts its own wave;
  - another standing domino can be clicked while a reaction is running;
  - several triggers keep working at once;
  - a trigger never restarts, resets or interrupts dominoes that are already falling or resting;
  - Reset keeps working.
- **Do not change `domino-chain.js`, `domino-physics.js`, `domino.js`, `domino-interaction.js`
  or the fixed 1/60 s step without the owner's explicit approval.** A change to one shape
  touches only that shape's path code.
- **Take a rollback copy of the build before each step.** Keep it outside the repo; the
  `domino-build-backup-*` folders are gitignored.
- **Before reporting work as done, run the full regression in all five modes.** Run stress
  and fuzz as well when behaviour changes.
- **The early-contact exclusion list is closed.** `EARLY_CONTACT_KNOWN` in
  `tests/regression.mjs` holds heart tile 21 and treble-clef tile 67 only. Never widen it
  to make a test pass.
- **Never weaken a test to get green.** That includes thresholds, tolerances, exception
  lists and skipped checks. If a limit looks wrong, report it and ask.
- **Nothing ships without explicit approval.** No commit, push, merge or deploy, and no
  republish of the Artifact, until the owner says so. The page's opening shape and layout
  stay as the owner set them.
- **Report changes against the last published version.** Every report states what changed
  relative to it (README.md records which version that is).
