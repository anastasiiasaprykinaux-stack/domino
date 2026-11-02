/**
 * Domino chain — bundled entry for the Design canvas.
 *
 * Ports two things the original project got from the page itself:
 *   1. <three-d-stage> (renderer, lights, orbit controls, ground shadow,
 *      resize) — rebuilt here as plain functions on a container element,
 *      because an artboard has no import map and no custom-element host.
 *   2. The module script of domino-stage-1.html (path, placement, camera
 *      framing, light tuning, hover/click picking, render tick).
 *
 * Every number below is copied from those two sources. The physics,
 * chain, path, interaction and domino modules are bundled unchanged.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  Domino, DOMINO_WIDTH, DOMINO_HEIGHT, DOMINO_DEPTH, DOMINO_STATE,
} from './domino.js';
import { DOMINO_SET } from './domino-set.js';
import { DominoChain, CHAIN_CONTACT } from './domino-chain.js';
import { DominoInteraction } from './domino-interaction.js';
import {
  createPath, HEART_COUNT, INFINITY_COUNT, TREBLE_CLEF_COUNT, SPIRAL_COUNT, FLOWER_COUNT,
} from './domino-path.js';
import { createStartMarker, chevronTopAbove } from './domino-start-marker.js';
import { DominoAudio, createSoundToggle } from './domino-audio.js';

/* CHAIN_CONTACT is one shared mutable object that the original page patched
   once at load. Here a path can be switched without reloading, so the
   line-tuned defaults are remembered and restored before each mount.

   ONE contact preset for every path — no per-path presets. On top of the
   line-tuned defaults every domino that is knocked over starts with the same
   push: minTriggerVelocity is raised above what a falling neighbour hands
   over (impact × transferEfficiency ≈ 4–6 rad/s), so each tile's own
   tipping motion (time to 10°, 20°) is the same on every shape. The wave
   speed then depends only on the path's curvature (a tile on a bend is
   reached sooner by its neighbour's inner corner), by one rule everywhere.

   COMMON_MIN_PUSH is THE pace setting: 12.5 rad/s since 2026-10-28 (the
   owner approved "like the spiral" for every shape in the all-shapes speed
   test); before that preset "L" 9.5 (2026-10-24, from S 7.0 / M 8.0 / L 9.5),
   M 8.0, 6.0. It speeds every shape up by the same rule — no per-path speed,
   no change to the fall physics (timeScale) or to the contact momentum,
   which would make the start of a fall depend on the shape or leave tiles
   stuck. Whole waves: line 1.88 s, rainbow 1.53, heart 3.28, infinity 4.65,
   treble clef 3.07, spiral 6.82, flower 4.85. */
const COMMON_MIN_PUSH = 12.5;         // rad/s, same push for every knocked-over tile (2026-10-28: the spiral's pace, for all shapes)
const CONTACT_DEFAULTS = { ...CHAIN_CONTACT };
const COMMON_CONTACT = {
  minTriggerVelocity: COMMON_MIN_PUSH,
};
/* Per-path push override (2026-10-27 the spiral had 12.5 here; since
   2026-10-28 that is the common push, so this is empty). */
export const PATH_MIN_PUSH = {};   // 2026-10-28: empty — the spiral's 12.5 rad/s became the common push
export { PATH_SOUND } from './domino-audio.js';

/* Fixed simulation step for every path. The chain's contact settling counts
   frames (CHAIN_CONTACT.stuckFrames), so at a sustained 30–45 fps a tile
   wedged between two neighbours could sit at ~72–74° forever. Stepping the
   simulation in 1/60 s slices makes every display rate behave like 60 fps.
   Set FIXED_STEP = false to go back to one variable step per frame. */
const FIXED_STEP = true;
const SIM_STEP = 1 / 60;               // s per simulation slice
const FIXED_STEP_MAX_STEPS = 4;        // catch-up cap per rendered frame
const FIXED_STEP_MAX_FRAME = 0.1;      // frame time clamp, s (background tab, hitch)

const PATH_COUNTS = {
  line: DOMINO_SET.length,
  rainbow: DOMINO_SET.length,
  heart: HEART_COUNT,
  infinity: INFINITY_COUNT,
  'treble-clef': TREBLE_CLEF_COUNT,
  spiral: SPIRAL_COUNT,
  flower: FLOWER_COUNT,
};
export const PATH_NAMES = Object.keys(PATH_COUNTS);
export { AUDIO_SETTINGS, DominoAudio } from './domino-audio.js';

const REFUSE_FLASH_MS = 420;
/* The Heart's notch tile (its last index): the red double-six from Figma
   (file dzctTVrm3vPB7nJYHJ2u4z, node 123:421). Overridable from the page via
   options.notchColor. */
export const NOTCH_COLOR = '#F33D33';

/**
 * Build the whole scene inside `container` and start it.
 * @param {HTMLElement} container  positioned element the canvas fills
 * @param {{path?: string, resetButton?: HTMLElement}} options
 * @returns {{destroy(): void, input, chain, dominoes, path: string}}
 */
export function mount(container, options = {}) {
  const activePath = Object.prototype.hasOwnProperty.call(PATH_COUNTS, options.path)
    ? options.path : 'spiral';
  const resetBtn = options.resetButton || null;
  let alive = true;

  /* ── Stage (was three-d-stage.js) ─────────────────────────────────── */
  const renderer = new THREE.WebGLRenderer({
    antialias: true, alpha: true, preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;   // three r184 maps PCFSoft to this anyway (and warns); same pixels, no console warning
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.outline = 'none';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 500);
  camera.position.set(3, 2.2, 4);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;

  const hemi = new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 1.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0002;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff4e6, 0.5);
  fill.position.set(-5, 3, -4);
  scene.add(fill);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const fit = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  fit();

  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });

  /** Own the object: shadows on, rest on the ground, auto-frame (the page
   *  then overrides the framing below, exactly as the original did). */
  let currentObject = null;
  function setObject(object) {
    if (currentObject) scene.remove(currentObject);
    currentObject = object;
    object.traverse((o) => {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
    });
    const box = new THREE.Box3().setFromObject(object);
    if (!box.isEmpty()) {
      ground.position.y = box.min.y;
      const sphere = box.getBoundingSphere(new THREE.Sphere());
      const dist = (sphere.radius / Math.tan((camera.fov * Math.PI) / 360)) * 1.35;
      const dir = new THREE.Vector3(1, 0.55, 1.25).normalize();
      camera.position.copy(sphere.center).add(dir.multiplyScalar(dist));
      camera.near = Math.max(dist / 100, 0.01);
      camera.far = dist * 100;
      camera.updateProjectionMatrix();
      controls.target.copy(sphere.center);
      controls.update();
      const span = sphere.radius * 3;
      key.shadow.camera.left = -span;
      key.shadow.camera.right = span;
      key.shadow.camera.top = span;
      key.shadow.camera.bottom = -span;
      key.shadow.camera.updateProjectionMatrix();
    }
    scene.add(object);
  }

  /* ── Scene wiring (was the module script of domino-stage-1.html) ──── */
  const CAMERA_POSITION = new THREE.Vector3(-0.640130, 0.321397, 0.030315);
  const look = new THREE.Vector3(0, 0.017745, 0);

  const DOMINO_SPACING = DOMINO_HEIGHT * 0.62;     // < height, so a fall can reach
  const CHAIN_DIRECTION = new THREE.Vector3(
    look.x - CAMERA_POSITION.x, 0, look.z - CAMERA_POSITION.z
  ).normalize();

  const CAMERA_ELEVATION = Math.atan2(
    CAMERA_POSITION.y - look.y,
    Math.hypot(CAMERA_POSITION.x - look.x, CAMERA_POSITION.z - look.z)
  );
  const DEPTH_STRETCH = 1 / Math.sin(CAMERA_ELEVATION);

  const path = createPath(activePath, {
    /* options.lineCount: the sound preview's short run (line only); the
       page never passes it, so every path keeps its count. */
    count: activePath === 'line' && options.lineCount > 1 ? Math.min(options.lineCount, PATH_COUNTS.line) : PATH_COUNTS[activePath],
    direction: CHAIN_DIRECTION,
    spacing: DOMINO_SPACING,
    depthStretch: DEPTH_STRETCH,
  });
  const placements = path.points();

  Object.assign(CHAIN_CONTACT, CONTACT_DEFAULTS, COMMON_CONTACT,
    PATH_MIN_PUSH[activePath] ? { minTriggerVelocity: PATH_MIN_PUSH[activePath] } : {});

  const CHAIN_LENGTH = DOMINO_SPACING * (DOMINO_SET.length - 1);

  const set = new THREE.Group();
  set.name = 'DominoSet';
  /* Heart only: the last index is the notch tile; every other index keeps its
     DOMINO_SET colour and faces, exactly as before. */
  const notchIndex = activePath === 'heart' ? placements.length - 1 : -1;
  const notchTile = { id: 'notch', color: options.notchColor || NOTCH_COLOR, top: 6, bottom: 6 };
  const dominoes = placements.map((placement, i) => {
    /* A path with its own colorIndex() picks the tile's colour itself
       (Flower: once round each ring; the clef: one step per tile along each
       strand). Every other path keeps i mod 22. */
    const colour = path.colorIndex ? path.colorIndex(i, DOMINO_SET.length) : i;
    const data = i === notchIndex ? notchTile : DOMINO_SET[colour % DOMINO_SET.length];
    /* A path may vary the pip faces per tile without changing the colour
       (Flower petals: neighbours that share a colour get different faces). */
    const faces = i !== notchIndex && path.facesAt ? path.facesAt(i, DOMINO_SET) : null;
    const domino = new Domino({ color: data.color, top: faces ? faces.top : data.top, bottom: faces ? faces.bottom : data.bottom });
    domino.data = data;
    domino.root.name = 'DominoRoot_' + String(i).padStart(2, '0');
    domino.placement = placements[i];
    domino.root.position.copy(placements[i].position);
    domino.root.rotation.y = placements[i].yaw;
    set.add(domino.root);
    return domino;
  });
  setObject(set);

  /* Hint tile (2026-10-30): the tile the start hint stands over and the
     chevron starts — path.hintTile, tile 0 on every path except the heart. */
  const HINT = Math.max(0, Math.min(dominoes.length - 1, path.hintTile ?? 0));

  /* Start anchor: the centre of the hint tile's BODY (x, z) at the height of
     its top — not the root, whose pivot is the bottom front edge the tile
     hinges on. Used by the opening fit and by the start chevron. */
  set.updateMatrixWorld(true);
  const START_ANCHOR = (() => {
    const body = dominoes[HINT].body;
    body.geometry.computeBoundingBox();
    const bb = body.geometry.boundingBox, c = bb.getCenter(new THREE.Vector3()).applyMatrix4(body.matrixWorld);
    let top = -Infinity;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) {
      top = Math.max(top, new THREE.Vector3(x, y, z).applyMatrix4(body.matrixWorld).y);
    }
    return new THREE.Vector3(c.x, top, c.z);
  })();

  /* ── Simulation events (2026-10-27) ─────────────────────────────────
     The ONLY hook into the simulation: the chain's existing contact event
     (domino-chain.js calls events.onImpact(i, strength) once per pair, on
     the first frame tile i touches its neighbour) is re-emitted as
     `dominoHit`, and a tile entering `resting` (read after each slice, never
     written) as `dominoLanded`. Physics knows nothing about who listens:
     the sound module subscribes below, and app.on(type, fn) lets anything
     else (a future MediaPipe layer, visuals) do the same. `delay` = the
     slice's offset inside this frame on the fixed simulation clock. */
  const simListeners = { dominoHit: new Set(), dominoLanded: new Set() };
  const on = (type, fn) => { simListeners[type].add(fn); return () => simListeners[type].delete(fn); };
  let sliceDelay = 0;
  const struckNeighbour = dominoes.map(() => false);
  const landedFlag = dominoes.map(() => false);
  const prevState = dominoes.map((d) => d.state);
  const evTmp = new THREE.Vector3();
  function eventPlace(i) {
    const worldPosition = new THREE.Vector3().setFromMatrixPosition(dominoes[i].root.matrixWorld);
    evTmp.copy(worldPosition).project(camera);
    return { worldPosition, screenX: Math.max(-1, Math.min(1, evTmp.x)) };
  }
  function emit(type, e) { for (const fn of simListeners[type]) fn(e); }
  const chain = new DominoChain(dominoes, {
    onImpact(i, strength) {
      struckNeighbour[i] = true;
      /* impactRaw: the unclipped impact in rad/s (strength is capped at 12 rad/s) */
      emit('dominoHit', { index: i, impactSpeed: strength, impactRaw: Math.abs(dominoes[i].fall.angularVelocity) / (1 - CHAIN_CONTACT.impactLoss), ...eventPlace(i), delay: sliceDelay });
    },
  }, path);
  /* Pause follows the interaction's own state change (its existing
     onStateChange hook), so a RESUME and the contacts in the same slice are
     heard. (2026-10-28: was read once per frame, which dropped the sound of
     the first contact after a RESUME.) */
  let onPausedChange = null;
  const input = new DominoInteraction(chain, { onStateChange: (state) => { if (onPausedChange) onPausedChange(state === 'paused'); } });

  /* ── Camera: ONE elevation and compass direction for every path ──────
     (2026-10-25, replaces the shared 25.4° fixed-aim fit, the spiral's own
     8° tail view and the clef's 50° view).
     Every path opens from the same direction: the original camera's compass
     bearing, CAMERA_ELEVATION_DEG above the floor. The distance and the aim
     are fitted per path: the projected bounding box of every tile's corners
     plus the top of the start chevron is brought within ±FRAME_FIT of the
     viewport (5 % margin each side) and centred in it — the camera is
     re-centred on the shape, never tilted round a fixed point. The same
     function runs on first load and on every resize (the fit depends on the
     aspect). Points behind the camera make a candidate distance invalid.
     This sets the INITIAL view only; OrbitControls are unchanged and the
     camera never moves during a fall. */
  const CAMERA_ELEVATION_DEG = 40;
  const FRAME_FIT = 0.9;
  const CAMERA_BEARING = new THREE.Vector3(CAMERA_POSITION.x - look.x, 0, CAMERA_POSITION.z - look.z).normalize();
  /* Spiral only: viewed from the opposite side (owner's choice 2026-10-25,
     variant b), so its start tile is at the front and near (≈ 420 mm)
     instead of at the back (≈ 940 mm). Same elevation and fit as every path. */
  if (activePath === 'spiral') CAMERA_BEARING.negate();
  const VIEW_DIR = (() => {
    const e = THREE.MathUtils.degToRad(CAMERA_ELEVATION_DEG);
    return CAMERA_BEARING.clone().multiplyScalar(Math.cos(e)).setY(Math.sin(e)).normalize();
  })();
  const VIEW_DIST = CAMERA_POSITION.distanceTo(look);
  const FIT_LIMIT = FRAME_FIT;

  /* Every standing tile's real body corners (8 per tile). Until
     2026-10-25 these were a square round the root position — the hinge
     pivot on the tile's bottom FRONT edge — which missed the body's back
     corners by up to ≈ 2 mm; on wide viewports the spiral's nearest tile
     then poked 0.5 % past the margin. */
  const FIT_POINTS = [];
  for (const d of dominoes) {
    const bb = d.body.geometry.boundingBox || (d.body.geometry.computeBoundingBox(), d.body.geometry.boundingBox);
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) {
      FIT_POINTS.push(new THREE.Vector3(x, y, z).applyMatrix4(d.body.matrixWorld));
    }
  }
  /* The start chevron's top: its hover height scales with the camera's
     distance to the hint tile, so it is recomputed for every candidate distance. */
  const START_TOP = START_ANCHOR;
  const chevronPoint = new THREE.Vector3();

  function frameBounds(probe, dir, dist, aim) {
    probe.position.copy(aim).addScaledVector(dir, dist);
    probe.lookAt(aim);
    probe.updateMatrixWorld(true);
    probe.updateProjectionMatrix();
    chevronPoint.copy(START_TOP).setY(START_TOP.y + chevronTopAbove(probe.position.distanceTo(START_TOP)));
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const v = new THREE.Vector3();
    for (let k = 0; k <= FIT_POINTS.length; k++) {
      v.copy(k < FIT_POINTS.length ? FIT_POINTS[k] : chevronPoint).project(probe);
      if (v.z > 1 || v.z < -1) return { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity, worst: Infinity };
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    return { minX, maxX, minY, maxY, worst: Math.max(-minX, maxX, -minY, maxY) };
  }

  /* Treble clef only: keep the whole figure in frame while orbiting.
     The opening distance is fitted for the opening view; seen from another
     side the figure needs a different distance (from above its long axis
     is no longer foreshortened) and would run off the frame. When the user rotates,
     the camera distance follows the distance the figure needs from the new
     direction, scaled by whatever zoom the user has applied. Zoom and pan
     work as before, and nothing here touches the simulation. */
  const KEEP_IN_FRAME = activePath === 'treble-clef';
  const orbitProbe = camera.clone();
  let orbitRef = null;                 // { dir, need } at the last rotation
  let orbitAdjusting = false;

  function worstFrom(dir, dist, aim) {
    orbitProbe.aspect = camera.aspect;
    orbitProbe.position.copy(aim).addScaledVector(dir, dist);
    orbitProbe.up.copy(camera.up);
    orbitProbe.lookAt(aim);
    orbitProbe.updateMatrixWorld(true);
    orbitProbe.updateProjectionMatrix();
    let worst = 0;
    const v = new THREE.Vector3();
    for (const p of FIT_POINTS) {
      v.copy(p).project(orbitProbe);
      if (v.z > 1) return Infinity;      // behind the camera
      worst = Math.max(worst, Math.abs(v.x), Math.abs(v.y));
    }
    return worst;
  }

  function fitDistance(dir, aim) {
    let dist = VIEW_DIST;
    for (let i = 0; i < 80 && worstFrom(dir, dist, aim) > FIT_LIMIT; i++) dist *= 1.03;
    for (let i = 0; i < 80 && worstFrom(dir, dist * 0.98, aim) <= FIT_LIMIT; i++) dist *= 0.98;
    return dist;
  }

  function captureOrbitFit() {
    if (!KEEP_IN_FRAME) return;
    const dir = camera.position.clone().sub(controls.target).normalize();
    orbitRef = { dir, need: fitDistance(dir, controls.target) };
  }

  if (KEEP_IN_FRAME) {
    controls.addEventListener('change', () => {
      if (orbitAdjusting || !orbitRef) return;
      const offset = camera.position.clone().sub(controls.target);
      const dist = offset.length();
      const dir = offset.divideScalar(dist);
      if (dir.angleTo(orbitRef.dir) < 1e-4) return;     // zoom or pan only
      const ratio = dist / orbitRef.need;
      const need = fitDistance(dir, controls.target);
      orbitRef = { dir: dir.clone(), need };
      orbitAdjusting = true;
      camera.position.copy(controls.target).addScaledVector(dir, need * ratio);
      camera.far = Math.max(camera.far, need * ratio * 20);
      camera.updateProjectionMatrix();
      orbitAdjusting = false;
    });
  }

  /** Fit and centre the opening view (first load and every resize). */
  function frameView() {
    const probe = camera.clone();
    probe.aspect = camera.aspect;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const p of placements) {
      x0 = Math.min(x0, p.position.x); x1 = Math.max(x1, p.position.x);
      z0 = Math.min(z0, p.position.z); z1 = Math.max(z1, p.position.z);
    }
    const aim = new THREE.Vector3((x0 + x1) / 2, DOMINO_HEIGHT / 2, (z0 + z1) / 2);
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), VIEW_DIR).normalize();
    const up = new THREE.Vector3().crossVectors(VIEW_DIR, right).normalize();
    let dist = VIEW_DIST * 3;
    for (let pass = 0; pass < 10; pass++) {
      for (let i = 0; i < 80 && frameBounds(probe, VIEW_DIR, dist, aim).worst > FRAME_FIT; i++) dist *= 1.03;
      for (let i = 0; i < 80 && frameBounds(probe, VIEW_DIR, dist * 0.985, aim).worst <= FRAME_FIT; i++) dist *= 0.985;
      const b = frameBounds(probe, VIEW_DIR, dist, aim);
      const halfH = Math.tan((camera.fov * Math.PI) / 360) * dist;
      aim.addScaledVector(right, ((b.minX + b.maxX) / 2) * halfH * camera.aspect)
         .addScaledVector(up, ((b.minY + b.maxY) / 2) * halfH);
    }
    for (let i = 0; i < 80 && frameBounds(probe, VIEW_DIR, dist, aim).worst > FRAME_FIT; i++) dist *= 1.005;

    camera.position.copy(aim).addScaledVector(VIEW_DIR, dist);
    camera.near = 0.01;
    camera.far = Math.max(40, dist * 20);
    camera.updateProjectionMatrix();
    orbitAdjusting = true;               // not a user rotation
    controls.target.copy(aim);
    controls.update();
    orbitAdjusting = false;
    captureOrbitFit();
  }
  frameView();

  /* A narrow frame has a narrower horizontal frustum, so the required
     distance changes with aspect — re-fit whenever the container resizes. */
  let framePending = false;
  const ro = new ResizeObserver(() => {
    fit();
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => {
      framePending = false;
      if (alive) { frameView(); soundTogglePending = true; }
    });
  });
  ro.observe(container);

  /* Light rig — verbatim. */
  key.position.set(CHAIN_LENGTH * 0.35, CHAIN_LENGTH * 0.55, CHAIN_LENGTH * 0.45);
  key.intensity = 2.2;
  key.shadow.bias = -0.00004;
  key.shadow.normalBias = 0.0006;
  const sc = key.shadow.camera;
  sc.near = CHAIN_LENGTH * 0.2; sc.far = CHAIN_LENGTH * 2.2;
  sc.left = -CHAIN_LENGTH * 0.62; sc.right = CHAIN_LENGTH * 0.62;
  sc.top = CHAIN_LENGTH * 0.62; sc.bottom = -CHAIN_LENGTH * 0.62;
  sc.updateProjectionMatrix();
  ground.material.opacity = 0.3;
  hemi.intensity = 1.7;
  fill.color.set('#ffffff');
  fill.intensity = 1.0;
  fill.position.set(-CHAIN_LENGTH * 0.5, CHAIN_LENGTH * 0.25, CHAIN_LENGTH * 0.4);
  controls.update();

  /* ── Interaction: hover tint, click-to-hit, refusal flash — verbatim. ── */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const bodies = dominoes.map((d) => d.body);
  const byBody = new Map(dominoes.map((d) => [d.body, d]));
  for (const d of dominoes) {
    d.baseColor = d.bodyMaterial.color.clone();
    d.hoverColor = d.baseColor.clone().lerp(new THREE.Color('#ffffff'), 0.10);
    d.refusedColor = d.baseColor.clone().lerp(new THREE.Color('#5E2B26'), 0.72);
  }
  /* Start marker: a small chevron above the centre of the hint tile, in that tile's
     own colour, and a DOM hint label next to it — shown only while every
     tile stands idle (see domino-start-marker.js). The chevron is added to
     the scene beside the domino set, after framing; the label ignores the
     pointer. Neither touches picking, physics, shadows or framing. */
  const startMarker = createStartMarker({
    anchor: START_ANCHOR, color: dominoes[HINT].baseColor, container,
  });
  scene.add(startMarker.chevron);

  /* ── Sound (domino-audio.js): subscribes to the simulation events ─── */
  const audio = options.audio || new DominoAudio();
  audio.setPaused(input.state === 'paused');
  onPausedChange = (paused) => audio.setPaused(paused);   // paused: no new sounds
  audio.setProfile(activePath);
  const offHit = on('dominoHit', (e) => audio.hit(e));
  const offLand = on('dominoLanded', (e) => audio.land(e));
  const soundTmp = new THREE.Vector3();
  /* Landings: falling → resting, once per tile per run; the flags clear
     when the tile leaves `resetting`. */
  function landingEvents() {
    for (let i = 0; i < dominoes.length; i++) {
      const prev = prevState[i], cur = dominoes[i].state;
      if (cur === prev) continue;
      if (prev === DOMINO_STATE.RESETTING) { landedFlag[i] = false; struckNeighbour[i] = false; }
      if (prev === DOMINO_STATE.FALLING && cur === DOMINO_STATE.RESTING && !landedFlag[i]) {
        landedFlag[i] = true;
        emit('dominoLanded', { index: i, hadNeighbour: struckNeighbour[i], ...eventPlace(i), delay: sliceDelay });
      }
      prevState[i] = cur;
    }
  }
  const soundToggle = options.soundToggle === false ? null : createSoundToggle(container, audio, () => placeSoundToggle());
  /* The toggle sits in a corner the shape does not reach: the first of
     bottom-right, bottom-left, top-right below the Reset button whose box
     clears every tile — standing, and where it can lie once fallen (one
     tile height either way along its fall axis, on the floor) — the hint
     label and the Reset button. */
  const LIE_POINTS = [];
  for (const d of dominoes) {
    const base = new THREE.Vector3().setFromMatrixPosition(d.root.matrixWorld);
    const axis = new THREE.Vector3(0, 0, 1).transformDirection(d.root.matrixWorld).setY(0).normalize();
    for (const sgn of [-1, 1]) LIE_POINTS.push(base.clone().addScaledVector(axis, sgn * (DOMINO_HEIGHT + DOMINO_DEPTH)));
  }
  function placeSoundToggle() {
    if (!soundToggle) return;
    const W = container.clientWidth || 1, H = container.clientHeight || 1, S = 32, M = 16;
    const cr = container.getBoundingClientRect ? container.getBoundingClientRect() : { left: 0, top: 0 };
    const boxes = [];
    for (let t = 0; t < FIT_POINTS.length; t += 8) {
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let k = t; k < t + 8; k++) {
        soundTmp.copy(FIT_POINTS[k]).project(camera);
        const x = (soundTmp.x + 1) / 2 * W, y = (1 - soundTmp.y) / 2 * H;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      for (const k of [(t / 8) * 2, (t / 8) * 2 + 1]) {          // where this tile can lie
        soundTmp.copy(LIE_POINTS[k]).project(camera);
        const x = (soundTmp.x + 1) / 2 * W, y = (1 - soundTmp.y) / 2 * H;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      boxes.push([x0, y0, x1, y1]);
    }
    const rectOf = (el) => {
      if (!el || !el.getBoundingClientRect) return null;
      const r = el.getBoundingClientRect();
      return r.width && r.height ? [r.left - cr.left, r.top - cr.top, r.right - cr.left, r.bottom - cr.top] : null;
    };
    const others = [rectOf(resetBtn), rectOf(startMarker.hint)].filter(Boolean);
    const resetR = rectOf(resetBtn);
    const below = resetR ? resetR[3] + 8 : 62;
    const spots = [[W - M - S, H - M - S], [M, H - M - S], [W - M - S, below]];
    const free = ([x, y]) => {
      const r = [x - 4, y - 4, x + S + 4, y + S + 4];
      const hit = (b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1];
      return !boxes.some(hit) && !others.some(hit);
    };
    const [x, y] = spots.find(free) || spots[0];
    soundToggle.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    soundToggle.dataset.corner = String(spots.findIndex((p) => p[0] === x && p[1] === y));
  }
  let soundTogglePending = true;     // placed after the first frame, once the hint label has its spot

  let refused = null;
  let refusedAt = 0;
  let hovered = null;

  function updatePointer(e) {
    const r = container.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  }
  function pick() {
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(bodies, false)[0];
    return hit ? byBody.get(hit.object) : null;
  }
  const onMove = (e) => {
    updatePointer(e);
    if (inStartZone(e)) { hovered = dominoes[HINT]; container.style.cursor = 'pointer'; return; }   // the chevron starts the hint tile: show it
    hovered = pick();
    container.style.cursor = hovered
      ? (input.canHit(dominoes.indexOf(hovered)) ? 'pointer' : 'not-allowed')
      : '';
  };
  const onLeave = () => { hovered = null; container.style.cursor = ''; };
  /* Start zone (domino-start-marker.js): active only while every tile stands
     and no HIT is waiting in the queue — i.e. until the first HIT; it is back
     once a Reset has stood every tile up again, and on a new mount. */
  const startZoneActive = () => dominoes.every((d) => d.state === DOMINO_STATE.IDLE)
    && !input.queue.some((ev) => ev.type === 'HIT' || ev.type === 'RESET');
  /* True if this pointer event starts the hint tile: on the chevron itself, or in
     its padding where no other domino is under the pointer. */
  const inStartZone = (e) => {
    if (!startZoneActive()) return false;
    const r = container.getBoundingClientRect();
    const where = startMarker.zoneContains(e.clientX - r.left, e.clientY - r.top, camera, container.clientWidth || 1, container.clientHeight || 1);
    if (where === 'chevron') return true;
    if (where !== 'pad') return false;
    updatePointer(e);
    const under = pick();
    return !under || under === dominoes[HINT];
  };
  const onDown = (e) => {
    audio.unlock();                    // a user gesture: create / resume the AudioContext
    if (inStartZone(e)) { input.hit(HINT); return; }   // the chevron: start at the hint tile (same queue as a click on it)
    updatePointer(e);
    const domino = pick();
    if (!domino) return;
    const index = dominoes.indexOf(domino);
    if (!input.canHit(index)) {
      refused = domino;
      refusedAt = performance.now();
    }
    input.hit(index);
  };
  const onReset = () => { audio.unlock(); audio.stopAll(); input.reset(); };
  /* Any key is a gesture (unlocks sound); M toggles mute when this mount
     owns a mute button and the key is not typed into a field. */
  const onKey = (e) => {
    audio.unlock();
    if (!soundToggle || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.key !== 'm' && e.key !== 'M')) return;
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    audio.setMuted(!audio.muted);
    soundToggle.sync();
  };
  window.addEventListener('keydown', onKey);
  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerleave', onLeave);
  container.addEventListener('pointerdown', onDown);
  if (resetBtn) resetBtn.addEventListener('click', onReset);

  /* ── Render tick ───────────────────────────────────────────────────── */
  let last = performance.now();
  let raf = 0;
  let resetShown = null;
  let simDebt = 0;            // FIXED_STEP: frame time not yet simulated, s
  function tick() {
    if (!alive) return;
    const now = performance.now();
    let dt;
    audio.beginFrame();                          // at most N new sounds per animation frame
    if (FIXED_STEP) {
      /* Fixed simulation step. Real frame time is accumulated and the
         simulation always advances in whole SIM_STEP slices, so it behaves
         exactly as at 60 fps whatever the display rate. input.update() is
         called once per slice; its queue is drained by the first call
         (clicks and Reset are only enqueued by DOM events between frames),
         so each event is handled exactly once per rendered frame, before
         the remaining slices. A frame with a pending event but no full
         slice due borrows one, so a click is never held back. */
      dt = Math.min((now - last) / 1000, FIXED_STEP_MAX_FRAME);
      simDebt += dt;
      let steps = Math.floor(simDebt / SIM_STEP + 1e-6);
      if (steps === 0 && input.queue.length) steps = 1;
      if (steps > FIXED_STEP_MAX_STEPS) { steps = FIXED_STEP_MAX_STEPS; simDebt = steps * SIM_STEP; }
      for (let k = 0; k < steps; k++) { sliceDelay = k * SIM_STEP; input.update(SIM_STEP); landingEvents(); }
      sliceDelay = 0;
      simDebt = Math.max(simDebt - steps * SIM_STEP, -SIM_STEP);   // borrow at most one slice
    } else {
      dt = Math.min((now - last) / 1000, 0.05);
      sliceDelay = 0;
      input.update(dt);
      landingEvents();
    }
    last = now;
    let allIdle = true;
    const refusing = (now - refusedAt < REFUSE_FLASH_MS) ? refused : null;
    for (const d of dominoes) {
      const target = d === refusing ? d.refusedColor
        : (d === hovered ? d.hoverColor : d.baseColor);
      d.bodyMaterial.color.lerp(target, 1 - Math.exp(-10 * dt));
      if (d.state !== DOMINO_STATE.IDLE) allIdle = false;
    }
    startMarker.update(now, dt, allIdle, camera, resetBtn);
    if (soundTogglePending) { soundTogglePending = false; placeSoundToggle(); }
    if (resetBtn && resetShown !== !allIdle) {
      resetShown = !allIdle;
      resetBtn.style.visibility = resetShown ? 'visible' : 'hidden';
    }
    raf = requestAnimationFrame(tick);
  }
  tick();

  // console handles while iterating, as in the original page
  window.dominoes = dominoes;
  window.chain = chain;
  window.input = input;
  window.CHAIN = {
    path: activePath,
    placements,
    direction: CHAIN_DIRECTION,
    spacing: DOMINO_SPACING,
    yawOf: (i) => dominoes[i].root.rotation.y,
    neighbors: (i) => path.neighbors(i),
  };

  function destroy() {
    alive = false;
    cancelAnimationFrame(raf);
    renderer.setAnimationLoop(null);
    ro.disconnect();
    container.removeEventListener('pointermove', onMove);
    container.removeEventListener('pointerleave', onLeave);
    container.removeEventListener('pointerdown', onDown);
    if (resetBtn) resetBtn.removeEventListener('click', onReset);
    window.removeEventListener('keydown', onKey);
    if (soundToggle && soundToggle.parentNode) soundToggle.parentNode.removeChild(soundToggle);
    offHit(); offLand();
    if (!options.audio) audio.dispose(); else audio.stopAll();
    container.style.cursor = '';
    controls.dispose();
    scene.remove(startMarker.chevron);
    startMarker.dispose();
    scene.traverse((o) => {
      if (o.material) {
        const list = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of list) m.dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
  }

  return { destroy, input, chain, dominoes, path: activePath, hintTile: HINT, startMarker: startMarker.chevron, startHint: startMarker.hint, startZone: { rect: () => startMarker.zoneRect(camera, container.clientWidth || 1, container.clientHeight || 1), active: () => startZoneActive(), starts: (x, y) => inStartZone({ clientX: x + container.getBoundingClientRect().left, clientY: y + container.getBoundingClientRect().top }) }, controls, audio, soundToggle, on };
}
