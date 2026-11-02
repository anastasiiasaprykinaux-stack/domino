# Domino Chain — handoff

Interactive 3D domino chain (three.js), mounted by the Design artifact
"Domino Chain" (`project/Main.dc.html` loads the bundled `domino-app.js` as an
uploaded `/_blob/…`; Tweaks prop `path`: spiral, rainbow, line, treble-clef,
infinity, heart, flower — the default is set in the artifact's editor).

**Current: published v380 (2026-10-30)**, bundle `/_blob/be3edfa0fbbb197c9d83c28dd05bc8b0`,
opening shape infinity as published. After v380 the owner saved the page from the
editor once (version 1793395950-608f): same bundle, opening shape set to
treble-clef. Working build: `/home/claude/domino-build`, mirrored to
`outputs/domino-build/`; the project archive is `domino-project-2026-10-30.zip`.

## State at v380 — summary

| Topic | Value |
|---|---|
| Pace | `COMMON_MIN_PUSH = 12.5` rad/s on every shape (`PATH_MIN_PUSH` empty). Straight 12 tiles/s, bends 15. |
| Whole wave from tile 0 | line 1.88 s, rainbow 1.53, heart 3.28, infinity 4.65, treble clef 3.08, spiral 6.82, flower 4.85 |
| Simulation | fixed 1/60 s slices (`SIM_STEP`), frame clamped to 0.1 s, ≤ 4 slices per frame; fall substeps ≤ 4 ms |
| Camera | `CAMERA_ELEVATION_DEG = 40`, `FRAME_FIT = 0.9` (auto-fit on tile body corners + chevron top); spiral seen from the opposite bearing; clef keeps the whole figure in frame while orbiting |
| Start hint | chevron (`CHEVRON_GAP` 42 mm at scale 1) + label "Start here, or tap any domino" + start zone (`START_ZONE_PAD` 28 px) over the path's hint tile |
| Hint tile | `path.hintTile`: tile 0 on every path; heart 22 (red 1|1, bottom front) — see "Hint tile" below |
| Early-contact list | closed: heart 21, treble clef 67 (`EARLY_CONTACT_KNOWN`) |
| Contact-angle exceptions | none (`CONTACT_ANGLE_EXCEPTIONS` empty since clef tile 33 moved 1 mm) |
| Sound | the owner's 8 clicks + solo fall; `AUDIO_SETTINGS` = spiral fit + "Warmer" for all shapes (`PATH_SOUND` empty); mute button + M key |
| Tests | regression 370/370 (60/45/30 fps, both jitters); stress 693/693; fuzz 1400 + 1400 |

| Path | Tile 0 | Hint tile |
|---|---|---|
| line | first tile | 0 |
| rainbow | first tile | 0 |
| heart | by the top notch (red 1|1) | **22** — red 1|1 at the bottom front, nearest the viewer |
| infinity | in the crossing (half covered by 32/33 from the camera) | 0 (the start zone makes it easy to hit) |
| treble clef | tip of the inner curl | 0 |
| spiral | outer end | 0 |
| flower | petal ring, 1|1 on the left front petal | 0 |

### Known accepted issues (owner's decisions)
- Overlap of lying dominoes (shared physics, not changed): settled heart 42↔43
  up to 3.2 mm by the notch, flower 27↔28 1.2 mm, clef 80↔81 1.0 mm, gentle
  stretches 0.2–0.4 mm; at impact up to ≈ 5 mm for under 1 s. Guarded in
  `tests/stress.mjs` at the old worst × 1.15. Renders: `test-build/overlap-2026-10-29/`.
- Clef tile 67 still touches ring tile 33 before 15° (that is how the split
  starts the ring), so 67 stays in the early-contact list. A ≈ 31 mm link
  breaks the ring (`test-build/clef67-2026-10-29/`).
- At 12.5 rad/s the flower runs ≈ 14.4 tiles/s on average, 15 at peak (the
  rejected old FAST flower was ≈ 14). The owner checks it by eye.
- Tapping the chevron used to hit a tile behind it (line → 1, spiral → 1, clef
  → 4); since v380 the start zone handles that. Inside the zone's padding a
  tap over another domino still hits that domino.

### Open tasks
- The owner's eye check of the flower's pace; tempo stays 12.5 for now.
- Licence: the freesound_community recording (Pixabay naming) used in the
  early sound tests is NOT in the build; the build uses only the owner's own
  recordings (`domino-sounds/`).
- `jsdom` is not a project dependency: tests need it installed separately
  (`JSDOM_PATH`), see README.md.
- The artifact type has a newer release; the artifact moves to it on its own
  when opened.


## Files

| File | What it holds |
|---|---|
| `entry.js` | Scene, the ONE opening camera (40°, auto-fit), render loop with the fixed 1/60 s simulation step, the ONE contact preset, `mount()` |
| `domino-path.js` | Every path's layout (positions, tangents, topology, colours) |
| `domino-chain.js` | Contact between neighbours: hand-off, leaning, settling (shared engine) |
| `domino-physics.js` | One domino's fall: gravity, damping, ground contact (shared engine) |
| `domino.js`, `domino-set.js` | Tile mesh and the 22-colour set |
| `domino-interaction.js` | Click queue: any standing tile can be clicked at any time, also during a wave |
| `domino-audio.js` | Sound: recorded samples played from simulation events (contact / landing), voices, compressor, mute toggle; knows nothing about physics |
| `domino-audio-samples.js` | GENERATED from `domino-sounds/` by `node tools/embed-sounds.mjs` (WAVs as base64) |
| `domino-sounds/` | The owner's recorded sample pack: 8 contact clicks, 1 solo fall, manifest.json |
| `domino-start-marker.js` | Start chevron above the hint tile + DOM hint label + the start zone geometry (zoneRect / zoneContains); not part of the simulation |
| `domino-app.js` | The built bundle (IIFE, global `DominoApp`) that the artifact page loads |
| `tests/regression.mjs` | Headless suite (real entry.js, real pointer/Reset events, virtual clock), 370 checks |
| `tests/stress.mjs` | Stress matrix, seeded fuzz, plus diagnostics (`pick`, `tiles`, `wave`) |
| `tests/three-stub.mjs` | Renderer stub for the headless suites (real three.js otherwise) |
| `tools/embed-sounds.mjs` | Regenerates `domino-audio-samples.js` from `domino-sounds/` |

Build: `./node_modules/.bin/esbuild entry.js --bundle --format=iife --global-name=DominoApp --minify --target=es2020 --outfile=domino-app.js`

Test: `JSDOM_PATH=/path/to/node_modules/jsdom node tests/regression.mjs all`
(also `FPS=45`, `FPS=30`, `JITTER=browser`, `JITTER=heavy`). Expected: 370/370.

Stress (2026-10-28: 693/693 matrix, 1400/1400 fuzz seeds 1–200, 1400/1400 held-out seeds 1001–1200; Playwright on the real page with a virtual clock: every shape full wave at 60 fps and 30 fps + one 1000 ms frame, screenshots in `test-build/stress-2026-10-28/`):
Stress: `node tests/stress.mjs matrix all` (7 shapes × 11 scenarios × 9 frame
conditions = 693 runs) and `node tests/stress.mjs fuzz all 200 1` (seeded;
`node tests/stress.mjs one <shape> <seed>` re-runs one). Expected: all pass.

## Speed: one rule on every path (2026-10-22)

**2026-10-28: every shape at the spiral's pace.** The owner approved "like
the spiral" for all shapes in the all-shapes speed test: `COMMON_MIN_PUSH =
12.5` rad/s (`PATH_MIN_PUSH` is empty again). Time to 10° 44.4 ms, straight
12 tiles/s, every bend 15 tiles/s. Whole waves (`EXPECTED_WAVE` in the
tests, ± 0.1 s): line 1.88 s (was 2.22), rainbow 1.53 (2.20), heart 3.28
(4.17), infinity 4.65 (5.78), treble clef 3.07 (3.97), spiral 6.82 (since
2026-10-27; 9.57 before), flower 4.85 (5.98). (2026-10-27 only the spiral had
12.5, via `PATH_MIN_PUSH`.) The numbers below are the history at 9.5.

dt safety (checked 2026-10-28): the render loop never integrates a frame's
dt directly. It accumulates frame time and runs whole 1/60 s slices
(`FIXED_STEP`), clamps a frame to 0.1 s (`FIXED_STEP_MAX_FRAME`) and runs at
most 4 slices per frame (`FIXED_STEP_MAX_STEPS`); each slice runs the
contact pass, and the fall itself substeps at ≤ 4 ms (`domino-physics.js`).
A long frame (tab switch) therefore slows the wave for that frame (1000 ms →
66.7 ms simulated) and never skips a contact.

Test limits changed 2026-10-28 (old → new, why):
- `SHARP_MAX_RATE` (bends > 22°): 12.5 → 17.25 tiles/s. Measured maximum at
  12.5 rad/s is 15.0 (clef, flower; every frame mode) × 1.15. Still an upper
  bound (the next discrete rate, 20 tiles/s, fails).
- Striker angle at its contact ≥ 0.15 rad: unchanged for every tile except
  treble-clef 67, which gets its own floor 0.09 rad
  (`CONTACT_ANGLE_EXCEPTIONS`). Measured 0.106 rad. [2026-10-30: removed — clef tile 33
  moved 1 mm, 67 strikes at ≥ 0.21 rad; no exceptions left.] Root cause: 67 strikes
  the ring's first tile 33 over the loop edge 67→33, and 33 stands 24.5 mm
  from 67 — the clef's normal spacing is 31.2 mm (21 % tighter), so the
  contact comes earlier in the fall (it was the known early-contact tile at
  9.5 already). Proposed fix, NOT applied: move tile 33 (or 67) along the
  clef path so 67→33 is ≈ 31 mm — a change to that shape's path only.
- Spiral's own-push check (2026-10-27) → one whole-wave check per shape
  (`EXPECTED_WAVE`, ± 0.1 s).
- Sound-profile check: clicks ≤ `maxClickMs` (60 ms) now on every shape.
- Pause test: picks a moment when a click is really sounding at the STOP (a
  RESUME-and-retry loop, since clicks are now ≤ 60 ms and frames jitter);
  "cut short" = stopped before its planned end (natural or 60 ms).
- Fixed audio nodes 2 → 4 (master, body EQ, compressor, trim).

- There are no per-path contact presets. `entry.js` applies the line-tuned
  `CHAIN_CONTACT` defaults plus one common minimum push to every path:
  `COMMON_MIN_PUSH = 9.5` rad/s (preset **L**, chosen 2026-10-24; was M 8.0
  on 2026-10-23, 6.0 on 2026-10-22). Every domino knocked over by a neighbour
  starts with that same push, so each tile's own start of fall is identical
  everywhere: time to 10° ≈ 53.6 ms and to 15° ≈ 72 ms.
- Why L: the first common pace (6.0 rad/s) was even but slow (spiral 25.8 s);
  M (8.0) was still felt as slow. L is the fastest of the compared presets
  that stays clearly below the old per-path FAST preset (flower wave ≈ 14
  tiles/s, 30° in ≈ 115 ms). Rejected levers: a faster fall (`timeScale` >
  0.6) leaves tiles stuck (the chain's settle rule counts steps), and more
  contact momentum (`transferEfficiency`) makes the push depend on the shape.
- Whole-wave times at L (M in brackets): line 2.22 s (2.55), rainbow 2.20 s
  (2.53), heart 4.17 s (4.88), infinity 5.78 s (7.68), treble clef 3.97 s
  (4.72), flower 6.02 s (7.07); spiral 12.1 s with the 125-tile spiral
  (16.0 s with the old 166-tile one, 18.97 s at M).
- The wave speed depends only on the PATH CURVATURE, by the same rule on every
  path: on a bend the inner corner of a falling tile reaches its neighbour
  sooner, so each hop is shorter. This is geometry, not a preset — do not
  "fix" it with per-path presets or timing multipliers.
- The simulation runs in fixed 1/60 s steps and a contact can only start the
  next tile at a step boundary, so every hop lasts a whole number of steps
  and the wave speed is DISCRETE: 60/7 = 8.57, 60/6 = 10, 60/5 = 12 tiles/s.
  At L: straight 10.0, bends 6–12° 10.0–12.0 (a 9° bend lands on 6 steps,
  an 11° bend on 5), bends 12–22° 12.0, sharpest turns > 22° 12.0 (treble
  clef hook and dot curl 22.7–30.9°, flower petal tips 29.1°).
- `tests/regression.mjs` asserts it: every tile to 10° and to 15° within ±2%
  of the mean over all tiles (a tile meets the next one at ≈ 18–22°, so t30
  includes that impact and is only reported); per curvature band (straight,
  6–12°, 12–22°) a path's mean hop time may differ from the band's mean over
  the paths by at most one 1/60 s step; on every path the wave must not get
  slower on a sharper turn; bends > 22° stay ≤ 12.5 tiles/s
  (`SHARP_MAX_RATE`).
- Early-contact guard (2026-10-24): the per-tile 10°/15° timing leaves out a
  tile only if the test itself detects that it touched another tile — other
  than the one that knocked it over — before that angle (body separation
  ≤ 0.01 mm, checked in every step that began below 15°). Such tiles are
  printed in the result and must be in the CLOSED list `EARLY_CONTACT_KNOWN`:
  heart 21 (the bottom point, meets its successor at ≈ 14–16°) and treble
  clef 67 (the stem tile below the curl, knocked by the curl end, meets the
  ring's first tile at ≈ 5°). Any other tile that touches early fails the
  check, so a new early contact cannot hide.

## Spiral (2026-10-25)

- 101 tiles: the outermost 63 and the 2 innermost tiles of the full 166-tile
  spiral are left off (`SPIRAL_SKIP_OUTER`, `SPIRAL_SKIP_INNER` in
  `domino-path.js`); the rest stand exactly where tiles 63…163 stood. Same
  coils (107 mm apart), spacing (31.1–31.5 mm), direction and colour rule;
  2.54 turns, outer radius 332 mm (was 421), inner end 60 mm (was 40),
  largest turn between neighbours 28.9°, footprint 579 × 575 mm.
- Whole fall at pace L 9.57 s. Smallest gap between non-neighbour tiles
  (more than two apart) 55.3 mm standing, 31.0 mm during the fall.
- Why 2 off the centre: the published 103-tile version (v259) kept the tight
  40 mm centre — its two innermost tiles met their neighbour before 15°
  (early contact) and its last tile was hidden from the main camera. Leaving
  2 off removes both; it is the smallest cut that does. No tile on the
  spiral touches early; the closed early-contact list is still heart 21 and
  treble clef 67 only.
- Chosen by the owner over variant A (125 tiles, centre opened to 60 mm).
- Full regression 94/94 at FPS 60, 45 and 30 and with both jittered frame
  modes (browser, heavy); stuck tiles 0.

## Flower start tiles (2026-10-25)

- Each ring's first tile is now red and at the front, nearest the main
  camera: petal tile 0 sits on the left front petal, mid front edge, on the
  petal arc (17.5° between neighbours, not in a notch; 478 mm from the
  camera); the centre ring's first tile (70) is the front of that ring
  (602 mm). Both rainbows start from red there.
- Only the numbering round each ring moved (`FLOWER_PETAL_START = 34`,
  `FLOWER_CENTRE_START = 17` whole tiles) and the colour start
  (`FLOWER_*_SEAM_COLOUR = 0`). Tile positions, spacing, counts (70 + 22),
  petal shape, fall direction and both loop-edge closures are unchanged.
  The loop-edge seam always runs last → first, so it now sits just before
  each start: petal seam on a smooth arc pair, centre seam on the circle.
- Before: petal tile 0 was blue on the far petal; the red tiles were on the
  left front petal mid-ring. On any closed ring about half the tiles show
  their numbered face to the camera (the numbers are on the trailing face),
  whichever way the wave runs; that is unchanged.

## Flower start on the 1|1 tile (2026-10-25, published v322)

- The owner moved the petal start two tiles along, onto the red 1|1 tile in
  the front edge of the left front petal: `FLOWER_PETAL_START` 34 → 36. The
  old tiles 0 and 1 (3|0 and 5|5, the old start was nearest the camera at
  422 mm) are now petal tiles 68 and 69 and fall last; the seam (69 → 0)
  now sits on the smooth arc pair old 1 → 2 (3.8° turn).
- Only the numbering and the colour start moved: every tile stands where it
  stood (same positions and yaws), counts, spacing, petal shape, fall
  direction (index order: rightwards along the front edge, then into the
  notch) and both loop edges are unchanged. The rainbow starts red on the new
  tile 0, so the colours shift two tiles along the petal ring.
- Pips stay on their physical tiles: `facesAt()` computes the faces for the
  index the tile had when they were chosen (`FLOWER_FACE_SHIFT` =
  start − 34), and `FLOWER_FACE_OVERRIDES` is keyed by that index. No two
  neighbouring petal tiles share pips, across the seam included.
- The centre ring is unchanged (tile 70, red 1|1, nearest to the viewer at
  526 mm; same positions, colours, pips).
- The chevron, hint label, camera fit and the tile-0 checks follow tile 0
  automatically (chevron 0 mm from its centre).
- Whole flower wave from tile 0: 5.98 s (6.02 s from the old start). The
  ring is the same, but the wave now starts two tiles later and the hop it
  does not make is the old 1 → 2 pair instead of the old 69 → 0 seam, so
  the sum of the hop times differs by ≈ 0.04 s. Per-tile fall timing and the
  per-band wave speeds are unchanged.

## Flower pip faces (2026-10-25)

- The petal ring stretches the 22 colours over 70 tiles, so about three
  neighbours share a colour. Colours are unchanged, but each petal tile now
  gets the pip faces of a different set entry — `FlowerPath.facesAt(i)`,
  stepping 5 through the 22-entry set (coprime with 22) — so no petal tile
  has the same faces as its neighbours. The centre ring keeps its set faces.
- `entry.js` uses `path.facesAt(i)` when a path provides it (only the
  flower does); every other path keeps the faces of its colour.
- Full regression 94/94 at FPS 60, 45, 30 and both jittered modes; stuck 0.
- One hand-picked exception (owner, 2026-10-25): petal tile 2 — front row,
  two tiles after the red start — shows 1|1 instead of 2|1
  (`FLOWER_FACE_OVERRIDES` in `domino-path.js`). Its neighbours 1 (5|5) and
  3 (2|2) still differ from it; colour unchanged. Regression 94/94 in all
  five modes. Published as v285.

## Start marker: chevron + hint label (2026-10-25, published v322)

Shows where to start: a small downward chevron hovering above the centre of
tile 0, in tile 0's colour (red #f35533 on every path), and a DOM hint label
"Start here, or tap any domino" just above it. `domino-start-marker.js`,
wired by a few lines in `entry.js`.

- The floor ring (with its ripple and see-through pass, published v287–v294)
  was REMOVED on every path: it was centred on the tile's hinge pivot and
  drawn over the front of tile 0 rather than round it, so it read as an
  impact burst. Only the chevron (and now the label) remain.
- Anchor: the centre of tile 0's BODY (x, z) at the height of the body's top
  (`START_ANCHOR` in `entry.js`, also used by the camera fit). Before, the
  marker hung from the tile's root, whose pivot is the bottom FRONT edge the
  tile hinges on — 4.5 mm in front of the centre on every path.
- Chevron: billboard (always faces the camera), drawn on top of everything
  (seen even where tile 0 is partly hidden, as in the infinity crossing),
  white rim, bobs 4 mm every 2.4 s. Its size, hover height and bob scale with
  the camera's distance to tile 0 (×0.35–1.6, 1 at 0.75 m), so it looks the
  same size on screen; the tip is `CHEVRON_GAP` = 42 mm × that scale above
  the tile's top (desktop 40°: 23 mm on line/spiral/flower, 40 mm infinity,
  53 mm clef; mobile ≈ 70 mm at the ×1.6 cap).
- Label: plain DOM in the container, `pointer-events: none` (a click on it
  goes through to the canvas and the tile under it), 12 px, white pill; kept
  8 px inside the container, moved below tile 0 if there is no room above,
  and off the Reset button if it would overlap it. It follows the chevron's
  un-bobbed position, so it never bobs.
- Rules (both): purely decorative — the chevron sits beside the domino set,
  no shadows, no depth test or write, `raycast()` does nothing (and
  `entry.js` only raycasts tile bodies); both read the chain state, never
  write it. Visible only while every tile is IDLE; fade out in ≈ 0.2 s after
  a HIT on any tile, back in ≈ 0.6 s after Reset (also mid-wave); a path
  switch remounts and builds new ones. `prefers-reduced-motion`: no bob and
  no fades (shown/hidden at once).
- Known look: on the near starts (line, spiral, flower) the space above
  tile 0 is where the tiles behind it appear on screen, so the chevron is
  drawn over the next tile's face; it is still exactly above tile 0's centre.
- Tests (per path): `M chevron above the centre of tile 0` (horizontal offset
  ≤ 2 mm from the body centre, gap = 42 mm at scale 1 ± 0.5 mm);
  `M start chevron: idle only, not pickable, back after Reset` (child of the
  scene, not in the set, no ring left, no shadows, not raycastable at its
  own tip, inside the frame; hides after clicking tile 0, and after clicking
  a middle tile plus another standing tile during that wave — both accepted;
  back after Reset, also mid-wave); `M hint label: idle only, ignores the
  pointer` (pointer-events none, same lifecycle, a pointerdown on the label at
  tile 0's spot hits tile 0). Plus one `M chevron gap above tile 0 the same
  on every path`. Each was broken on purpose once (pivot anchor, raycastable
  chevron, never hiding, label taking the pointer, a different gap on one
  path) and failed.

Tile 0 on each path, from the opening camera (40°, 1440 × 900; tile height
and chevron height on screen):

| Path | Where | Distance | Tile / chevron | Seen |
|---|---|---|---|---|
| line | bottom centre, nearest tile | 441 mm | 102 / 16 px | fully |
| rainbow | left end, near | 474 mm | 114 / 21 px | fully |
| heart | top middle, at the back | 642 mm | 105 / 25 px | fully |
| infinity | centre, in the crossing | 735 mm | 83 / 21 px | ≈ 40 % (the crossing strand covers the rest) — the chevron marks it |
| treble clef | tip of the inner curl | 1012 mm | 68 / 21 px | fully |
| spiral | outer end, at the FRONT (spiral viewed from the opposite side) | 422 mm | 160 / 17 px | fully |
| flower | front edge of the left front petal, the red 1|1 tile | 437 mm | 134 / ≈ 17 px | fully |

On mobile portrait (390 × 844) every shape is limited by the width, so tiles
are 24–48 px tall and the chevron 9–19 px.

## Camera (2026-10-25, published v294)

- ONE opening view for every path: the original main camera's compass
  bearing, `CAMERA_ELEVATION_DEG = 40` above the floor (`entry.js`,
  `frameView()`). It replaced the shared 25.4° fixed-aim fit, the spiral's own
  8° tail view and the clef's 50° view.
- Fit: the projected bounding box of every tile's corners (foot and top) plus
  the top of the start chevron (`chevronTopAbove()` from
  `domino-start-marker.js`, which depends on the camera distance) is brought
  within ±`FRAME_FIT = 0.9` of the viewport (5 % margin on the limiting side)
  by the distance, then CENTRED by moving the aim — the camera is re-centred
  on the shape, never tilted round a fixed point. A candidate distance with
  any point behind the camera is rejected. The same function runs on first
  load and on every resize (the fit depends on the aspect).
- OrbitControls unchanged; the camera never moves during a fall. The clef
  keeps its keep-in-frame-while-orbiting, now starting from the 40° fit.
  The shadow area is sized from the chain length and does not depend on the
  camera.
- Why 40° (study of 25/35/40/45/50° at 1440×900 and 390×844, contact sheets
  `test-build/camera-contact-*.png`): the lowest angle at which every tile on
  every path is clickable at both aspects. At 25° the auto-fit pulls the
  camera close on shapes seen end-on: line 17 tiles hidden, clef 43, heart 10,
  flower 7; at 35° line 2 and clef 4. The infinity start tile is 40 % visible
  (23 % at 25.4°), heart and clef start tiles are larger than before (heart
  73 → 105 px, clef 52 → 68 px). 45–50° flatten the tiles and the pips get
  harder to read.
- The heart's look changed: the approved 25.4° view had wide margins (the old
  fit never centred or tightened it); at 40° it is centred and fills the frame
  with the 5 % margin. A tight 25° fit would hide 10 heart tiles.
- Spiral start side (decided 2026-10-25: variant b, published v294): with the shared compass direction the
  spiral's start tile is at the BACK (944 mm, 73 px, fully visible, chevron
  25 px). Rotating only the spiral's direction 180° (variant b) brings it to
  the front (422 mm, 160 px, chevron 17 px); both have 0 hidden tiles and the
  first, last (innermost) and innermost-turn tiles clickable. In (b) the view
  looks into the key light, so shadows fall towards the viewer and the
  visible faces are darker. The owner chose (b): `entry.js` negates the
  compass bearing for the spiral only (same 40° and the same fit); every
  other path keeps the shared direction. Render
  `test-build/spiral-direction-a-vs-b.png`.
- Tests (`C …`, per path at 1440×900 and 390×844): projected box within
  ±0.9 (+0.005), fitted (limiting side ≥ 0.82) and centred horizontally;
  tile 0 and the chevron inside the viewport; elevation 40° (and the same on
  all 14 views, one combined check); a real click on the first, middle, last
  and innermost tiles (spiral end, flower centre ring 70/81/91, the 4 tiles
  at the infinity crossing, elsewhere the tile nearest the footprint centre)
  lands on that tile and is accepted. Setting the elevation to 25° fails them.

## Responsive check (2026-10-25, page fix published v374)

- The bundle has no fixed size: `entry.js` sizes the renderer from the
  container's `clientWidth`/`clientHeight`, re-fits the camera on every
  container resize (ResizeObserver → `frameView()`), caps the pixel ratio at
  2 (read once at mount), and uses no vh/dvh or safe-area values. The hint
  label is clamped to the container.
- Fix in `entry.js`: the opening fit now uses every standing tile's real
  BODY corners. It used a square round the root (the hinge pivot on the
  tile's bottom front edge), which missed the body's back corners by up to
  ≈ 2 mm; on wide viewports (1280×720, 1440×867, 1920×1080, 2560×1440,
  844×390) the spiral's nearest tile then sat 0.5 % past the 5 % margin.
  Same method, 40°, FRAME_FIT, marker and label otherwise unchanged.
- Browser study (Chromium, stage filling the viewport), 7 shapes × 1280×720,
  1440×900, 1440×867, 1920×1080, 2560×1440, 1024×768, 768×1024, 390×844,
  360×740, 844×390: all 70 pass — shape within the margin, nothing cropped,
  tile 0 and the chevron in view, hint label fully in view and not over
  tile 0, first/middle/last/innermost tiles clickable (raycast AND the
  canvas is the element under the cursor). Live resize and an orientation
  change (390×844 → 844×390 → 1440×900) mid-wave: the view re-fits, no tile
  goes back to standing, no fall angle goes backwards, a further click is
  accepted. Results in `test-build/responsive/study-*.json`.
- The ARTIFACT PAGE (`project/Main.dc.html`, not part of this build) had
  fixed sizes (background div 1440×900, stage div 1440×901 at top −2 px):
  every viewport smaller than 1440×900 cropped the scene. Its Reset button
  was `position:absolute; inset:0` UNDER the stage div, so it could never be
  clicked (0 of 828 sampled points). Fixed with the owner's approval (page
  changes only):
  - background div and stage div `position:absolute; inset:0` (fill the
    board, no fixed size);
  - Reset: a small pill top-right above the stage (`z-index: 3`), same
    colours as before. Shown whenever the scene is not pristine — a tile
    falling or fallen, also after the wave has finished — and hidden only
    while every domino stands (`entry.js` sets its visibility); a click
    restores the pristine state, the chevron and the label;
  - "Drag to orbit · scroll to zoom · right-drag to pan": moved to the top
    left at 11 px (it sat bottom-left under the tiles on 1280×720 spiral and
    flower, on both portrait phones with the line, and on 844×390), and
    hidden when the page is ≤ 500 px tall or ≤ 600 px wide (`.orbit-hint`
    media rule in the page's helmet style; touch screens have no right-drag
    anyway).
- Page-level check (Chromium, the page's markup with the bundle, 7 shapes ×
  10 viewports, pristine AND after every tile has fallen): Reset never
  covers a tile and is the element under its own centre mid-wave, visible
  after the finished wave, and restores the pristine state; the hint label
  never overlaps Reset; the orbit text never overlaps a tile; every tile is
  clickable (the canvas is under the cursor and the raycast picks it).
  70/70 pass.
- Test `R Reset pill: hidden only while all stand, restores the start` (per
  path): hidden in the pristine state, shown mid-wave and after the finished
  wave, Reset → pristine + chevron + label, and the same for a wave started
  on a middle tile. Showing Reset only while tiles are falling fails it.
- Tests: the `C camera`/`C picking` checks now run at all 10 viewports per
  path (the 2 earlier ones plus artboard 1440×867, 1280×720, 1920×1080,
  2560×1440, 1024×768, 768×1024, 360×740, 844×390); one combined check that
  the elevation is identical on all 70 views.

## Sound: recorded samples on simulation events (2026-10-27; published v380)

**2026-10-28 (published v380):** one sound for every shape = the spiral
fit + the owner's "Warmer" preset, in `AUDIO_SETTINGS`: impactRef 15.5 rad/s,
hitGainDb −2.3, maxClickMs 60 (8 ms fade), landingGain 0.25, attackMs 3 (each
click fades in over 3 ms), clickLowpassHz 5000, hitSet 'soft' (clicks 02, 03,
05 — the sharpest — left out), body peaking EQ +3 dB at 1.2 kHz (Q 1) on the
mix, outputTrimDb −1.1 after the compressor. `PATH_SOUND` is empty. Chain:
voice → mix gain → body EQ → compressor → trim → output.
Fixes found by the stress suite: (1) a voice taken by the 12-voice cap that
had already finished could be stopped LATER than its end (stop(now + fade)
after its planned end) — now never later than its planned end, and a
finished voice is not faded at all; (2) pause was read once per frame, so the
first contacts in the slice where a RESUME landed were refused — pause now
follows the interaction's own onStateChange hook (passed to the existing
`DominoInteraction(chain, hooks)` parameter in entry.js).


Replaces the procedural tick/clack of 2026-10-26.

- Why the old sound failed: it was synthesised (noise burst + resonances, no
  recording); its "tick" fired when a tile entered `falling` (for tile 0 that
  is the user's push, before any contact) and a louder "clack" when the tile
  came to rest ≈ 0.95 s later. The earlier own-recording tests used grains cut
  out of a chain recording, each carrying neighbours' impacts and 150 ms of
  rattle BEFORE its strike, so the strike sounded 150 ms after the contact.
- Event hook (the only one; physics untouched): `domino-chain.js` already
  calls `events.onImpact(i, strength)` once per pair on the first frame tile i
  touches its neighbour; `entry.js` now passes `{ onImpact }` to the chain
  (it passed `{}`) and re-emits it as `dominoHit { index, impactSpeed,
  worldPosition, screenX, delay }`. A tile entering `resting` (read after
  each slice) is emitted as `dominoLanded { index, hadNeighbour, worldPosition,
  screenX, delay }` (hadNeighbour = it struck a neighbour; flags clear when it
  leaves `resetting`). `delay` = slice offset in the frame on the fixed 1/60 s
  clock. `mount()` returns `on(type, fn)` → unsubscribe, for any other
  listener (MediaPipe, visuals). The audio module subscribes; it never sees
  input events.
- Samples: `domino-sounds/` (owner's recordings), embedded verbatim as base64
  by `tools/embed-sounds.mjs` (single-page artifact, no asset pipeline),
  decoded with decodeAudioData at start-up on an OfflineAudioContext — so all
  9 are ready before the first gesture and no AudioContext exists until one.
- Per contact: a click from a shuffled bag of 8 (never the same twice in a
  row, also across bag refills), playbackRate 0.94–1.06, gain 0.7–1.0 ×
  (0.6 + 0.4 × impactSpeed), StereoPanner from screen x clamped ±0.6.
  Landing after a contact: a random click × 0.35 through a 2.5 kHz lowpass.
  Landing having struck nobody (last tile of an open chain, a lone tile): the
  solo fall.
- Many waves: ≤ 12 voices (oldest faded out in 8 ms), a hit within 6 ms and
  0.2 pan of another merges into it (gain = their RMS sum), ≤ 4 new sounds per
  animation frame (a long frame after a tab switch never bursts). master gain
  0.5 → DynamicsCompressor (−10 dB, knee 6, 4:1, 3 ms / 150 ms) → output.
- Paused (interaction STOP): entry.js passes the state each frame; no new
  sounds, playing clicks finish. Reset: every voice (also ones scheduled
  later in the frame) stops within 5 ms. Mute: no new sounds, no nodes.
- Per-path sound (`PATH_SOUND` in `domino-audio.js`, applied by
  `audio.setProfile(path)` on mount). Spiral (≈ 30 contacts/s at its own
  push): impactRef 15.5 rad/s (the event now also carries `impactRaw`, the
  unclipped impact — at 12.5 nearly every strength would be "full"),
  maxClickMs 60 (the two 122 ms clicks fade out at 60 ms, 8 ms fade),
  landingGain 0.25, hitGainDb −2.3 → ≈ −26 LUFS like the old pace; peak
  −9 dBFS, no clipping.
- Mute button: the 32 px round speaker button (same look and corner logic as
  before), aria-pressed = muted, aria-label "Mute sound (M)"; the M key
  toggles it (not with modifiers or in a text field). State lives only in the
  DominoAudio instance (no storage).
- Offline renders of every pattern (Chromium, real module, the test runs'
  event logs): peaks −4.9 (treble clef, 5 fronts) to −8.8 dBFS (line), no
  clipping; heart with two fronts −5.7 dBFS, 7 voices.
- `renderer.shadowMap.type` is now `PCFShadowMap`: three r184 already used it
  in place of PCFSoftShadowMap and printed a deprecation warning on every
  load; same pixels, clean console.
- Tests (`A sound …`, per path, Web Audio stub reading the real WAV headers):
  each contact → one hit and each fallen tile → one landing (solo exactly for
  tiles that struck nobody), first sound at the first contact not the push,
  context only after the gesture and running, 9/9 decoded before it; the
  multi-point/retrigger run; pause (no new sounds, playing ones not cut,
  resume correct); Reset (all stopped within 5 ms, nothing after, next run
  correct); caps (30 hits in a frame → 4, 12-voice cap, merge); a 2 s frame
  → ≤ 4 sounds; mute button + M key, muted = no nodes. Heart: two fronts at
  once (tile 0, then tile 22) → two streams sounding together ≈ 1.8 s.
  Note: in the current heart no single start splits both ways (every start
  tile checked — the loop runs one way round); two fronts come from two taps.
- Test page: `test-build/domino-sound-samples-test.html` (all 7 patterns, a
  Pause button that sends STOP/RESUME, live voice counters).

## Published v380 (2026-10-30)

Bundle `/_blob/be3edfa0fbbb197c9d83c28dd05bc8b0` (was `85a3412a…` at v374); the page is unchanged apart from that line (opening shape: infinity). Validation before publishing: regression 370/370 in all five modes, stress 693/693, fuzz 1400/1400 + 1400/1400, heart from tile 22 45/45 in all five modes.

## Hint tile (2026-10-30; tested in `domino-test-hint`, ported to the working build after the owner's OK)

The start hint (chevron, start zone, hint label, hover highlight, the
camera's start-in-view fit) follows `path.hintTile` instead of tile 0
(`DominoPath.hintTile` = 0; `HeartPath.hintTile` = 22). Numbering, colours,
pips, loop edges and fall order are unchanged.

| Path | Tile 0 | Hint tile |
|---|---|---|
| line, rainbow, infinity, treble clef, spiral, flower | start of the numbering | tile 0 (unchanged) |
| heart | by the top notch, red 1|1, 625 mm from the camera (1440×900) | **tile 22**: red 1|1 (#F35533), bottom front, 335 mm — the tile nearest the viewer; first after the bottom tip 21 (31 mm from it) |

Tile 22 is the only red 1|1 on the heart besides tile 0. A wave from 22 runs
22 → 44, over the loop edge 44 → 0, and 0 → 21: 45/45 fall, nothing standing
or stuck, at 60 / 45 / 30 fps and both jitter modes (3.72 s simulated vs 3.70
from tile 0). Checks: "M hint tile: not tile 0 (red 1|1 at the bottom front)"
on the heart, "M hint tile: tile 0" elsewhere; the chevron-over-centre, label,
zone and camera checks use the hint tile. Each new check was broken once on
purpose and failed. The early-contact list is unchanged (heart 21, clef 67).

## Clef link and chevron start zone (2026-10-30; published v380)

**Clef tile 33 moved 1 mm** along stem tile 67's fall (756.3, 692.3 →
756.4, 691.3 in `CLEF_TILES`; 33→34 now 30.7 mm). Everything falls as before
and the clef looks the same; 67 now strikes at ≥ 0.21 rad, so its own 0.09
rad floor is gone (`CONTACT_ANGLE_EXCEPTIONS` is empty: every striker ≥ 0.15
rad). The early-contact list is unchanged (heart 21, clef 67: 67 still
touches 33 before 15° — that is how the split starts the ring). Clef whole
wave 3.08 s (was 3.07).

**Chevron start zone** (`domino-start-marker.js` zoneRect/zoneContains,
`entry.js` startZoneActive/inStartZone; owner's option (a), chevron only):
- zone = the chevron's screen box + `START_ZONE_PAD` 28 px each side;
- active only while every tile stands and no HIT/RESET is queued — from the
  first HIT on (also while the chevron fades out) it is off; back after a
  Reset has stood every tile up, and on a new mount (path switch);
- a tap in the chevron's own box sends `input.hit(0)` (the same queue a click
  on tile 0 uses); in the padding it does so only over the floor or tile 0 —
  over any other domino the tap hits that domino, so every domino stays
  clickable where it can be seen; the hint label is not part of it (still
  pointer-events none; the zone excludes its box);
- hovering the zone shows the pointer cursor and highlights tile 0.
Why: a tap on the chevron used to hit the tile BEHIND it (line → 1, spiral →
1, treble clef → 4) or the floor, and on infinity tile 0 is half covered by
32/33.
Checks (per path): "M chevron start zone: active only while idle, sends HIT
on tile 0, inactive from the first hit" (replaces the pickability part of the
old chevron check, now "M start chevron: idle only, meshes not raycastable,
back after Reset"); "M start zone: a tap starts tile 0 (same wave as a click
on it)"; "M start zone: the hint label is not part of it"; "M start zone size
(desktop 1440×900 / mobile 390×844)" (each side 24–32 px). Each was broken
once on purpose and failed (zone never switching off; HIT on tile 1; label
not excluded; 40 px padding). On the real page layout (Playwright, all seven
shapes, desktop and mobile): the zone never overlaps Reset, the sound button
or the orbit text (a 700 px padding made that check fail), a mouse tap on the
chevron starts tile 0, a second tap goes to the tile behind; renders in
`test-build/start-zone-2026-10-30/`.

## Findings 2026-10-29 (report only; nothing changed in the build)

**Clef tile 67 → ring tile 33 (the "24.5 mm link").** Tile 33 is not a
neighbour along the path: it stands BESIDE stem tile 67, 24.5 mm to the side
and 2.0 mm along 67's fall, angled −25°, so the falling 67 catches its
corner and starts the ring branch. The clef notes record this offset as
swept (works 22–26.5 mm). Tested at 12.5 rad/s (regression, treble clef):
- 26.5 mm sideways: everything falls; 67 still touches 33 early (6–10°).
- 28 or 31 mm sideways: the ring branch (11 tiles) never starts — tile 0 fells
  83 of 94.
- 31 mm by moving 33 further along 67's fall (19.5 mm): 33 lands in stem tile
  68 (−2.4 mm), 9 checks fail; already at 14 mm it overlaps 68 (−0.3 mm).
- 1 mm further along the fall (33 at 756.4, 691.3; 33→34 30.7 mm): all clef
  checks pass and 67's contact angle is ≥ 0.21 rad, so its 0.09 rad floor
  (`CONTACT_ANGLE_EXCEPTIONS`) would no longer be needed. The early-contact
  exclusion (`EARLY_CONTACT_KNOWN` 67) is still needed in EVERY working
  variant: 67 touches 33 before 15° (6–12°) by design of the split; at 8 mm
  along (12°) 33→34 shrinks to 28.6 mm, at 11 mm (12–15.5°) to 27.8 mm.
So "≈ 31 mm" breaks the clef; it was NOT applied (2026-10-30: the 1 mm move was applied instead, see above). Renders:
`test-build/clef67-2026-10-29/`. Options are in the owner's hands.

**Overlap of lying tiles** (shared physics, unchanged): renders at the 40°
camera, standing and after the wave, in `test-build/overlap-2026-10-29/`:
heart 42↔43 (3.2 mm), flower 27↔28 (1.2 mm), clef 80↔81 (1.0 mm), line 9↔10
(0.37 mm, gentle).

**Infinity click trap.** Pickable share of tile 0 (first body under the
pointer, the way entry.js picks), opening camera: 1440×900 1431 of 2794 px
(51 %, the rest covered by 33 and 32), 1280×720 51 %, 390×844 128 of 237 px
(54 %), 844×390 49 %. A tap on the chevron itself hits the floor (infinity,
rainbow, heart, flower) or ANOTHER tile: line → tile 1, spiral → tile 1, treble
clef → tile 4 (tile 0 then stays standing). `node tests/stress.mjs pick all`
prints the table. Options and the recommendation are in the 2026-10-29
report; nothing implemented.

**Peak wave speed at 12.5 rad/s** (all frame modes): straight 12.0 tiles/s;
every bend band 15.0 (rainbow, heart, infinity, clef, spiral, flower; clef and
flower > 22° 15.0). Average over a whole wave from tile 0: line 11.7, rainbow
14.4, heart 13.7, infinity 14.2, spiral 14.8, flower petals 14.4 (70 tiles in
4.85 s) — the rejected old per-path FAST flower was ≈ 14.

## Infinity start stays in the crossing (2026-10-25)

`InfinityPath` is an OPEN chain: tile 0 stands 1.0 spacing past the crossing
on the up-right strand, tile 65 stands 2.4 spacings before it on the same
straight strand. The 3.4-spacing gap (≈ 107 mm) is what keeps the two strands
from touching while they fall. Heart and flower can start anywhere because
they are closed rings joined by a loop edge (last → first); infinity has no
such join, and a loop edge cannot bridge the gap — contact is the real
oriented-box separation, and a 50.7 mm tile cannot reach 107 mm. Moving tile 0
onto a loop would leave the stretch between the crossing and the new start
standing after one click. So the start stays where it is (no tile moved) and
the start chevron shows it.

## Standing rules

- Multi-point interaction must keep working on every path: click any standing
  domino, click another during an active reaction, a trigger never restarts or
  interrupts tiles already falling or resting, Reset works.
- Don't change `domino-chain.js`, `domino-physics.js`, `domino.js`, the
  interaction queue (`domino-interaction.js`) or the fixed simulation step
  without explicit approval. A path change touches only that path's code.
- Every change: rollback backup first, test copy when asked, full validation
  (regression in 5 modes, stress, fuzz) before anything is published.
- Nothing is published, committed or released without the owner's "публікуй".

## Rollback points

`outputs/domino-build-backup-*` folders (38), newest first:
- `domino-build-backup-before-heart-hint-tile-2026-10-30` — v380 minus the heart hint tile (heart hint on tile 0); clef 33 moved, start zone in.
- `domino-build-backup-before-clef67-start-button-2026-10-30` — state of 2026-10-29 (clef 33 at 2 mm, no start zone).
- `domino-build-backup-before-clef67-2026-10-29` — all shapes at 12.5 + Warmer sound (state of 2026-10-28; the clef-67 study changed nothing).
- `domino-build-backup-before-fast-all-2026-10-28` — spiral alone at 12.5, others at 9.5; sound without Warmer.
- `domino-build-backup-before-spiral-speed-2026-10-27` — recorded-sample sound, spiral on the common push (9.57 s).
- `domino-build-backup-before-sample-audio-2026-10-27` — procedural sound (unpublished), before the recorded samples.
- `domino-build-backup-before-audio-2026-10-26` — published v374 (no sound).
- `domino-build-backup-before-page-fix-publish-2026-10-25` — fit on body corners, camera tests at 10 viewports, before the Reset test.
- `domino-build-backup-before-responsive-check-2026-10-25` — published v322/v372 (fit on pivot squares, camera tests at 2 viewports).
- `domino-build-backup-before-flower-start-shift-2026-10-25` — chevron-only marker, flower start on 3|0 (petal start 34).
- `domino-build-backup-before-marker-chevron-only-2026-10-25` — published v294 (ring + chevron, 40° camera, spiral from the front).
- `domino-build-backup-before-spiral-flip-2026-10-25` — 40° camera, spiral still on the shared direction (a).
- `domino-build-backup-before-camera-apply-2026-10-25` — published v287 (start marker), before the 40° camera.
- `domino-build-backup-before-camera-2026-10-25` — same content (taken before the camera study).
- `domino-build-backup-before-start-marker-2026-10-25` — published v285 (flower tile 2 = 1|1), before the start marker.
- `domino-build-backup-before-flower-tile2-2026-10-25` — published v277.
- `domino-build-backup-before-flower-pips-2026-10-25` — published v274.
- `domino-build-backup-before-flower-start-2026-10-25` — published v267 (old flower start).
- `domino-build-backup-before-spiral-centre-fix-2026-10-25` — published v259 (103-tile spiral).
- `domino-build-backup-before-spiral103-2026-10-25` — variant A spiral (125).
- `domino-build-backup-before-spiral-2026-10-24` — pace L, early-contact guard,
  old 166-tile spiral.
- `domino-build-backup-before-early-contact-guard-2026-10-24` — pace L before the guard.
- `domino-build-backup-before-preset-L-2026-10-23` — preset M; also holds the
  S/M/L test build (`test-build-pace-S-M-L/`).
- `domino-build-backup-before-preset-M-2026-10-23` — before preset M (common push 6.0).
- `domino-build-backup-before-pace-2026-10-22` — published version 244.
- `domino-build-backup-before-common-push-2026-10-22` — published version 218,
  before the common contact preset.
