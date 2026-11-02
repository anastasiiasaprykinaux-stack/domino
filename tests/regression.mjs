/**
 * Regression suite for the domino scene — runs the REAL entry.js (interaction
 * queue, chain, physics, render tick, Reset button) with a virtual clock.
 * Input is real DOM events: pointerdown on the stage at the projected screen
 * position of a tile, click on the Reset button. Only the WebGL renderer is
 * stubbed (tests/three-stub.mjs).
 *
 *   node tests/regression.mjs heart          one path (heart, flower and treble-clef —
 *                                            the treble clef — add their own checks)
 *   node tests/regression.mjs all            every path, plus the speed checks
 *                                            across paths (every tile to 10°/15° ±2%,
 *                                            wave per curvature band ≤ 1 step);
 *                                            a single path is compared to the line
 *   SPEED_DUMP=1 …                           also prints every timed hop as
 *                                            [turn°, sim steps] to stderr
 *   FPS=30 node tests/regression.mjs heart   fixed frame time (default 60)
 *   JITTER=browser node tests/regression.mjs all   irregular frame times like a
 *     real browser (~60 fps, hitches of 33/50/80 ms); JITTER=heavy: ~45 fps
 *     with frequent 33/50 ms frames. Seeded, so runs are repeatable.
 *
 * Needs jsdom, which is NOT a project dependency: point JSDOM_PATH at an
 * installed copy (…/node_modules/jsdom) or install it wherever Node can find it.
 * Exit code 1 if any check fails.
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PATHS = ['line', 'rainbow', 'heart', 'infinity', 'treble-clef', 'spiral', 'flower'];
const FPS = Number(process.env.FPS || 60);
const STEP_MS = 1000 / FPS;
const JITTER = process.env.JITTER || '';
let jseed = 1;
const jrnd = () => (jseed = (jseed * 16807) % 2147483647) / 2147483647;
function frameMs() {
  if (JITTER === 'browser') { const r = jrnd(); let ms = 16.67 + (jrnd() - 0.5) * 6; if (r < 0.06) ms = 33.3; if (r < 0.015) ms = 50; if (r < 0.005) ms = 80; return ms; }
  if (JITTER === 'heavy') { const r = jrnd(); let ms = 22 + (jrnd() - 0.5) * 12; if (r < 0.2) ms = 33.3; if (r < 0.05) ms = 50; return ms; }
  return STEP_MS;
}

/* ── jsdom ─────────────────────────────────────────────────────────────── */
let JSDOM;
try { ({ JSDOM } = require(process.env.JSDOM_PATH || 'jsdom')); } catch {
  console.error('jsdom not found. Install it outside the project and set JSDOM_PATH=/path/to/node_modules/jsdom');
  process.exit(2);
}

/* ── bundle entry.js with the renderer stub ───────────────────────────── */
const esbuild = require(path.join(ROOT, 'node_modules/esbuild'));
const BUNDLE = path.join(os.tmpdir(), `domino-regression-${process.pid}.cjs`);
await esbuild.build({
  entryPoints: [path.join(ROOT, 'entry.js')], bundle: true, platform: 'node', format: 'cjs',
  outfile: BUNDLE, logLevel: 'error',
  alias: { 'three-real': path.join(ROOT, 'node_modules/three/build/three.module.js') },
  plugins: [{ name: 'renderer-stub', setup(b) {
    b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(ROOT, 'tests/three-stub.mjs') }));
    b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: path.join(ROOT, 'node_modules/three/examples/jsm', a.path.slice('three/addons/'.length)) }));
  } }],
});

/* ── DOM + virtual clock ──────────────────────────────────────────────── */
const { window } = new JSDOM('<!doctype html><body></body>');
globalThis.window = window; globalThis.document = window.document; window.devicePixelRatio = 1;
let vnow = 0, rafId = 1; const rafq = new Map();
Object.defineProperty(globalThis, 'performance', { value: { now: () => vnow }, configurable: true, writable: true });
globalThis.requestAnimationFrame = (cb) => { rafq.set(rafId, cb); return rafId++; };
globalThis.cancelAnimationFrame = (id) => rafq.delete(id);
globalThis.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} };
const { mount, PATH_MIN_PUSH, PATH_SOUND } = require(BUNDLE);
fs.rmSync(BUNDLE, { force: true });

/* ── one scene ────────────────────────────────────────────────────────── */
const ALLOWED = new Set(['idle>falling', 'falling>resting', 'falling>idle', 'falling>resetting', 'resting>resetting', 'resetting>idle']);

function scene(kind, W = 1440, H = 900) {
  /* Each scene starts its own clock at 0, so a result never depends on how
     long the scenes before it ran (float rounding in dt would otherwise make
     runs order-dependent). */
  vnow = 0; rafq.clear(); jseed = 12345;
  const container = document.createElement('div'); document.body.appendChild(container);
  Object.defineProperty(container, 'clientWidth', { value: W }); Object.defineProperty(container, 'clientHeight', { value: H });
  container.getBoundingClientRect = () => ({ left: 0, top: 0, right: W, bottom: H, width: W, height: H, x: 0, y: 0 });
  const resetBtn = document.createElement('button'); document.body.appendChild(resetBtn);
  const app = mount(container, { path: kind, resetButton: resetBtn });
  const ds = app.dominoes, n = ds.length, input = app.input, chain = app.chain;
  const V3 = ds[0].root.position.constructor;
  let prev = ds.map((d) => d.state), violations = [], starts = new Array(n).fill(0);
  const watchers = [];

  function frame() {
    vnow += frameMs();
    globalThis.__renderer._loop?.();
    const q = [...rafq.values()]; rafq.clear(); for (const cb of q) cb(vnow);
    for (let i = 0; i < n; i++) {
      const s = ds[i].state; if (s === prev[i]) continue;
      const k = prev[i] + '>' + s;
      if (!ALLOWED.has(k)) violations.push(`tile ${i} ${k}`);
      if (k === 'idle>falling') starts[i]++;
      prev[i] = s;
    }
    for (const w of watchers) w();
  }
  const run = (sec) => { const end = vnow + sec * 1000; while (vnow < end) frame(); };
  const busy = () => ds.some((d) => d.state === 'falling' || d.state === 'resetting');
  const settle = (maxSec = 120) => { for (let k = 0; k < 5; k++) frame(); const end = vnow + maxSec * 1000; while (busy() && vnow < end) frame(); };

  /* Click the tile through the real pointer path (hover pick + HIT). */
  function click(i, { any = false } = {}) {
    const cam = globalThis.__camera; globalThis.__scene.updateMatrixWorld(true);
    for (const off of [0, 0.35, -0.35, 0.7, -0.7]) {
      const v = ds[i].body.getWorldPosition(new V3()); v.y += off * 0.0507 / 2; v.project(cam);
      const before = input.queue.length;
      container.dispatchEvent(new window.MouseEvent('pointerdown', { clientX: (v.x + 1) / 2 * W, clientY: (1 - v.y) / 2 * H, bubbles: true }));
      if (input.queue.length > before) {
        const hit = input.queue[input.queue.length - 1].index;
        if (hit === i || any) return hit;
        input.queue.pop();
      }
    }
    return null;
  }
  /* Would a click on tile i land on tile i? Same pick the page does (first
     body under the cursor), without sending anything. Tiles hidden behind
     others from the scene camera (inner spiral coils, an infinity crossing)
     are not clickable and are skipped when the suite picks a target. */
  function clickable(i) {
    const T = globalThis.__THREE, cam = globalThis.__camera; globalThis.__scene.updateMatrixWorld(true);
    const bodies = ds.map((d) => d.body), rc = new T.Raycaster();
    for (const off of [0, 0.35, -0.35, 0.7, -0.7]) {
      const v = ds[i].body.getWorldPosition(new V3()); v.y += off * 0.0507 / 2; v.project(cam);
      rc.setFromCamera(new T.Vector2(v.x, v.y), cam);
      if (rc.intersectObjects(bodies, false)[0]?.object === ds[i].body) return true;
    }
    return false;
  }
  /* First tile from `from` onwards (wrapping) that passes `ok` and is clickable. */
  function pick(from, ok = () => true) {
    for (let k = 0; k < n; k++) { const i = (from + k) % n; if (ok(i) && clickable(i)) return i; }
    return null;
  }
  const lastHit = (i) => [...input.log].reverse().find((e) => e.type === 'HIT' && e.index === i);
  const pressReset = () => resetBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const count = (s) => ds.filter((d) => d.state === s).length;
  const upright = () => ds.every((d) => d.state === 'idle' && d.fall.angle === 0 && d.fall.angularVelocity === 0);
  const standingBetween = () => ds.map((d, i) => (i > 0 && i < n - 1 && d.state === 'idle' && ds[i - 1].state === 'resting' && ds[i + 1].state === 'resting') ? i : null).filter((v) => v !== null);
  /* A settled tile is wrong if it is not resting, or if it leans (< 1.5 rad)
     with a real gap (> 0.5 mm) to the tile it leans towards. Leaning ON the
     next tile is the engine's normal end state. */
  function propped() {
    const bad = [];
    for (let i = 0; i < n; i++) {
      const d = ds[i]; if (d.state !== 'resting' || d.fall.angle >= 1.5) continue;
      /* Every tile i leans towards: its next neighbour and any loop-edge
         target (a split tile has two — it may rest on either). */
      const towards = [chain.topology.neighbors(i).next, ...(chain.topology.loopEdges || []).filter((e) => e.from === i).map((e) => e.to)].filter((v) => v !== null && v !== undefined);
      if (!towards.length) continue;
      const gaps = towards.map((j) => chain.clearance(i, j)), gap = Math.min(...gaps), nx = towards[gaps.indexOf(gap)];
      if (gap > 0.0005) bad.push(`${i}→${nx} gap ${(gap * 1000).toFixed(1)} mm`);
    }
    return bad;
  }
  function resetCounters() { violations = []; starts.fill(0); }
  function destroy() { app.destroy(); container.remove(); resetBtn.remove(); }
  return { app, ds, n, input, chain, frame, run, settle, busy, click, clickable, pick, lastHit, pressReset, resetBtn, count, upright, standingBetween, propped, resetCounters, destroy, watchers,
    get violations() { return violations; }, get doubles() { return starts.map((v, i) => (v > 1 ? i : null)).filter((v) => v !== null); } };
}

/* True oriented-box separation (max over the 15 SAT axes): > 0 apart, < 0 penetration. */
function boxSep(A, B, THREE_V3) {
  const ob = (d) => {
    const g = d.body.geometry; g.computeBoundingBox(); const bb = g.boundingBox;
    d.body.updateWorldMatrix(true, false); const m = d.body.matrixWorld;
    const c = bb.getCenter(new THREE_V3()).applyMatrix4(m), size = bb.getSize(new THREE_V3());
    const ax = [0, 1, 2].map((i) => new THREE_V3().setFromMatrixColumn(m, i).normalize());
    return { c, h: [size.x / 2, size.y / 2, size.z / 2], ax };
  };
  const a = ob(A), b = ob(B), t = b.c.clone().sub(a.c); let best = -Infinity;
  const test = (L) => { const l = L.length(); if (l < 1e-9) return; L.divideScalar(l); let ra = 0, rb = 0; for (let i = 0; i < 3; i++) { ra += a.h[i] * Math.abs(a.ax[i].dot(L)); rb += b.h[i] * Math.abs(b.ax[i].dot(L)); } best = Math.max(best, Math.abs(t.dot(L)) - ra - rb); };
  for (let i = 0; i < 3; i++) { test(a.ax[i].clone()); test(b.ax[i].clone()); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) test(new THREE_V3().crossVectors(a.ax[i], b.ax[j]));
  return best;
}

/* ── checks ───────────────────────────────────────────────────────────── */
const results = [];
function record(kind, name, ok, info) { results.push({ kind, name, ok, info }); }
const clean = (s) => s.count('falling') === 0 && s.violations.length === 0 && s.doubles.length === 0 && s.propped().length === 0 && s.standingBetween().length === 0;
const summary = (s) => `resting ${s.count('resting')} standing ${s.count('idle')} stuck ${s.count('falling')}` +
  (s.violations.length ? ` invalid[${s.violations.slice(0, 3)}]` : '') + (s.doubles.length ? ` double[${s.doubles}]` : '') +
  (s.propped().length ? ` propped[${s.propped().slice(0, 3)}]` : '') + (s.standingBetween().length ? ` between[${s.standingBetween()}]` : '');

function standardChecks(kind) {
  const s = scene(kind); s.run(0.3);
  // 1 — tile 00
  s.resetCounters(); let hit = s.click(0); s.run(0.05); s.settle();
  record(kind, '1 click tile 00', hit === 0 && s.lastHit(0)?.accepted && clean(s), summary(s));
  s.pressReset(); s.run(1);
  // 2 — a middle tile on an idle scene (the first clickable one from the middle)
  const mid = s.pick(Math.floor(s.n / 2));
  s.resetCounters(); hit = s.click(mid); s.run(0.05); s.settle();
  record(kind, `2 click middle tile ${mid} (idle)`, hit === mid && s.lastHit(mid)?.accepted && clean(s), summary(s));
  s.pressReset(); s.run(1);
  // 3 + 4 + 5 — triggers during a live wave, refused re-clicks
  s.resetCounters(); s.click(0); s.run(1.0);
  const front = () => Math.max(...s.ds.map((d, i) => (d.state !== 'idle' ? i : -1)));
  const standingAhead = (i) => s.ds[i].state === 'idle' && i > front() + 2;
  const ahead = s.pick(Math.max(Math.floor(s.n * 0.55), front() + 3), standingAhead);
  const h3 = ahead === null ? null : s.click(ahead); s.run(0.05); const a3 = s.lastHit(ahead)?.accepted; s.run(0.25);
  const elsewhere = s.pick(Math.max(Math.floor(s.n * 0.85), front() + 3), (i) => standingAhead(i) && i !== ahead);
  const h4 = elsewhere === null ? null : s.click(elsewhere); s.run(0.05); const a4 = s.lastHit(elsewhere)?.accepted; s.run(0.3);
  const fi = s.pick(0, (i) => s.ds[i].state === 'falling'), ri = s.pick(0, (i) => s.ds[i].state === 'resting');
  const before = [s.ds[fi]?.fall.angle, s.ds[ri]?.fall.angle];
  const rf = fi === null ? null : s.click(fi), rr = ri === null ? null : s.click(ri); s.run(2 / 60);
  const refused = [[fi, rf], [ri, rr]].every(([want, got]) => want === null || (got === want && s.lastHit(want)?.accepted === false));
  const untouched = (fi === null || s.ds[fi].fall.angle >= before[0] - 1e-9) && (ri === null || Math.abs(s.ds[ri].fall.angle - before[1]) < 1e-9);
  s.settle();
  record(kind, `3 tile ${ahead} ahead of a live wave`, ahead !== null && h3 === ahead && a3 === true, `accepted ${a3}`);
  record(kind, `4 tile ${elsewhere} elsewhere, same reaction`, elsewhere !== null && h4 === elsewhere && a4 === true, `accepted ${a4}`);
  record(kind, '5 refused re-clicks, no invalid/duplicate transitions', fi !== null && ri !== null && refused && untouched && clean(s), `re-clicked falling ${fi}, resting ${ri}; ${summary(s)}`);
  // 6 — Reset after the reaction, and during one
  s.pressReset(); s.run(0.6); const after = s.upright();
  s.resetCounters(); s.click(0); s.run(1.0); const wasBusy = s.busy(); s.pressReset(); s.run(0.5); const during = s.upright();
  s.resetCounters();                 // a tile may fall again after a Reset — that is not a duplicate
  const t6 = s.pick(5);
  hit = s.click(t6); s.run(0.05); const acc = s.lastHit(t6)?.accepted; s.settle();
  record(kind, '6 Reset after and during a reaction', after && wasBusy && during && hit === t6 && acc && clean(s), `after ${after}, during ${during}, click on ${t6} after reset accepted ${acc}; ${summary(s)}`);
  s.pressReset(); s.run(1); s.destroy();
}

/* Start marker (2026-10-25: chevron only) — a decorative chevron above the
   centre of tile 0 plus a DOM hint label. Checked per path:
   - chevron: a direct child of the scene, not in the domino set, decorative
     meshes only, no shadows, not raycastable at its own screen spot, inside
     the frame; no floor ring left in the scene;
   - placement: horizontally on tile 0's BODY centre (not its hinge pivot)
     within 2 mm; tip CHEVRON_GAP above the body's top at scale 1 (the gap
     scales with the chevron, bob excluded) — the same constant on every path;
   - lifecycle: shown only in the idle initial state; gone after the first
     HIT (on tile 0, and on a middle tile plus another standing tile during
     that wave — both accepted); back after Reset, also mid-wave;
   - label: in the container, pointer-events none, same lifecycle; a
     pointerdown ON the label at tile 0's spot still hits tile 0. */
const CHEVRON_GAP = 0.042, CHEVRON_GAPS = [];
function bodyCentreTop(d, T) {
  const g = d.body.geometry; g.computeBoundingBox(); const bb = g.boundingBox; d.body.updateWorldMatrix(true, false);
  const c = bb.getCenter(new T.Vector3()).applyMatrix4(d.body.matrixWorld); let top = -Infinity;
  for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) top = Math.max(top, new T.Vector3(x, y, z).applyMatrix4(d.body.matrixWorld).y);
  return { x: c.x, z: c.z, top };
}
/* ── Start zone (2026-10-30) ─────────────────────────────────────────────
   The chevron + START_ZONE_PAD px is a start button: while every tile
   stands, a tap there sends a HIT on tile 0 through the queue; from the
   first HIT on (also during the fade-out) a tap there goes to the tile
   under the pointer. The hint label is not part of it. */
const START_ZONE_PAD = 28;
function zoneScene(kind, W = 1440, H = 900) {
  const s = scene(kind, W, H); s.run(0.3);
  const hint = s.app.startHint;
  /* jsdom has no layout: the label's box is its translate() and the size placeHint() assumes */
  if (hint) hint.getBoundingClientRect = () => { const m = /translate\(([-0-9.]+)px, ([-0-9.]+)px\)/.exec(hint.style.transform || ''); const x = m ? +m[1] : 0, y = m ? +m[2] : 0; return { left: x, top: y, right: x + 180, bottom: y + 22, width: hint.style.visibility === 'hidden' ? 0 : 180, height: hint.style.visibility === 'hidden' ? 0 : 22 }; };
  const T = globalThis.__THREE, bodies = s.ds.map((d) => d.body), rc = new T.Raycaster();
  /* what entry.js's pick() would hit at container px (x, y) */
  const pickAt = (x, y) => { globalThis.__scene.updateMatrixWorld(true); rc.setFromCamera(new T.Vector2(x / W * 2 - 1, -(y / H * 2 - 1)), globalThis.__camera); const h = rc.intersectObjects(bodies, false)[0]; return h ? bodies.indexOf(h.object) : null; };
  /* a real pointerdown at (x, y); returns the index it queued (or null), and leaves it queued if keep */
  const tap = (x, y, { on = null, keep = false } = {}) => {
    const q = s.input.queue.length; (on || s.app.startHint?.parentNode || document.body).dispatchEvent(new window.MouseEvent('pointerdown', { clientX: x, clientY: y, bubbles: true }));
    const got = s.input.queue.length > q ? s.input.queue[s.input.queue.length - 1].index : null;
    if (!keep) s.input.queue.length = q;
    return got;
  };
  return { s, W, H, hint, pickAt, tap };
}
/* The hint tile per path: the heart's is its red 1|1 tile at the bottom front
   (not tile 0); every other path's is tile 0. */
const HINT_EXPECT = { heart: 22 };
function hintTileCheck(kind) {
  const s = scene(kind); s.run(0.3); const HT = s.app.hintTile, d = s.ds[HT];
  const want = HINT_EXPECT[kind] ?? 0;
  const pips = `${d.top}|${d.bottom}`, col = '#' + d.baseColor.getHexString().toUpperCase();
  const okHeart = kind !== 'heart' || (HT !== 0 && pips === '1|1' && col === '#F35533');
  record(kind, `M hint tile: ${kind === 'heart' ? 'not tile 0 (red 1|1 at the bottom front)' : 'tile 0'}`, HT === want && okHeart,
    `hint tile ${HT} (want ${want}), colour ${col}, pips ${pips}`);
  s.destroy();
}
function zoneChecks(kind) {
  /* (1) active only while idle, sends HIT on tile 0, inactive from the first hit — and back after Reset */
  {
    const { s, pickAt, tap } = zoneScene(kind); const HT = s.app.hintTile;
    const r0 = s.app.startZone.rect(), act0 = s.app.startZone.active();
    const cx = (r0.chevron.x0 + r0.chevron.x1) / 2, cy = (r0.chevron.y0 + r0.chevron.y1) / 2;
    const pts = [[cx, cy], [r0.x0 + 2, r0.y1 - 2], [r0.x1 - 2, r0.y1 - 2], [r0.x0 + 2, (r0.y0 + r0.y1) / 2], [r0.x1 - 2, (r0.y0 + r0.y1) / 2]];
    /* in the chevron's own box → the hint tile; in the padding → the hint tile over the floor or the hint tile, else the domino under the pointer */
    const onCh = (x, y) => x >= r0.chevron.x0 && x <= r0.chevron.x1 && y >= r0.chevron.y0 && y <= r0.chevron.y1;
    const expect = (x, y) => { const u = pickAt(x, y); return onCh(x, y) || u === null || u === HT ? HT : u; };
    const idleTaps = pts.map(([x, y]) => tap(x, y)), idleWant = pts.map(([x, y]) => expect(x, y));
    /* every 4th px of the whole zone (minus the label): the rule above holds everywhere */
    const hb = s.app.startHint?.getBoundingClientRect(); let grid = 0, gridBad = [], padDominoes = 0;
    for (let y = Math.ceil(r0.y0); y <= r0.y1; y += 4) for (let x = Math.ceil(r0.x0); x <= r0.x1; x += 4) {
      if (hb && hb.width && x >= hb.left && x <= hb.right && y >= hb.top && y <= hb.bottom) continue;
      grid++; const want = expect(x, y), got = tap(x, y); if (!onCh(x, y) && want !== HT) padDominoes++;
      if (got !== want) gridBad.push(`${x},${y}: ${got} not ${want}`);
    }
    const behind = pickAt(cx, cy);
    const first = tap(cx, cy, { keep: true });              // the real start
    const actQueued = s.app.startZone.active();             // a HIT is waiting: already inactive
    s.run(0.08);
    const fading = s.app.startMarker.visible && s.app.startMarker.userData.opacity > 0.05;
    const actFading = s.app.startZone.active();
    const behindNow = pickAt(cx, cy), during = tap(cx, cy);   // goes to the tile under the pointer
    s.settle(); const t0 = s.ds[HT].state, acc = s.lastHit(HT)?.accepted;
    const doneClean = clean(s);
    s.pressReset(); s.run(1.5);
    const back = s.app.startZone.active() && s.app.startZone.rect() !== null && tap(cx, cy) === HT;
    const ok = act0 && idleTaps.every((v, k) => v === idleWant[k]) && !gridBad.length && first === HT && !actQueued && fading && !actFading && during === behindNow && t0 === 'resting' && acc && doneClean && back;
    record(kind, 'M chevron start zone: active only while idle, sends HIT on the hint tile, inactive from the first hit', ok,
      `hint tile ${HT}; idle: active ${act0}, taps at centre/edges → ${idleTaps.join(',')} (want ${idleWant.join(',')}; under the chevron: ${behind ?? 'floor'}); ${grid} zone points: ${gridBad.length ? 'WRONG ' + gridBad.slice(0, 3).join('; ') : 'all right'} (${padDominoes} of them over another domino in the padding → that domino); tap → HIT ${first}, inactive at once ${!actQueued}, fading ${fading} & inactive ${!actFading}, tap then → ${during ?? 'nothing'} (under it: ${behindNow ?? 'floor'}); hint tile ${t0}, accepted ${acc}; after Reset active again and → ${HT}: ${back}`);
    s.pressReset(); s.run(1); s.destroy();
  }
  /* (2) a tap in the zone starts the same wave as a click on the hint tile */
  {
    const { s, tap } = zoneScene(kind); const r = s.app.startZone.rect(), HT = s.app.hintTile;
    s.resetCounters(); tap((r.chevron.x0 + r.chevron.x1) / 2, (r.chevron.y0 + r.chevron.y1) / 2, { keep: true }); s.run(0.05); s.settle();
    const viaZone = s.ds.map((d) => d.state === 'resting'); const okZ = s.ds[HT].state === 'resting' && s.lastHit(HT)?.accepted && clean(s);
    s.pressReset(); s.run(1.5); s.resetCounters(); const h = s.click(HT); s.run(0.05); s.settle();
    const viaTile = s.ds.map((d) => d.state === 'resting'); const same = h === HT && viaZone.every((v, i) => v === viaTile[i]);
    record(kind, 'M start zone: a tap starts the hint tile (same wave as a click on it)', okZ && same,
      `hint tile ${HT}: zone tap → ${viaZone.filter(Boolean).length}/${s.n} down, click on tile ${HT} → ${viaTile.filter(Boolean).length}/${s.n}; same tiles ${same}; ${summary(s)}`);
    s.pressReset(); s.run(1); s.destroy();
  }
  /* (3) the label is not part of the zone: a tap on a domino under the label hits that domino */
  {
    const { s, hint, pickAt, tap } = zoneScene(kind); const r = s.app.startZone.rect();
    const hb = hint.getBoundingClientRect(); let tried = 0, inZone = 0, floorInZone = 0, bad = []; let sample = null;
    for (let y = Math.ceil(hb.top) + 1; y < hb.bottom; y += 3) for (let x = Math.ceil(hb.left) + 1; x < hb.right; x += 3) {
      const under = pickAt(x, y);
      if (under === null) {   // over the floor: the label ignores the pointer, so nothing is hit — even inside the zone's box
        if (x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1) { floorInZone++; const got = tap(x, y, { on: hint }); if (got !== null) bad.push(`${x},${y} (floor): ${got}`); }
        continue;
      }
      tried++; const z = x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1; if (z) inZone++;
      const got = tap(x, y, { on: hint }); if (got !== under) bad.push(`${x},${y}: ${got} not ${under}`); else if (!sample || z) sample = `${under}`;
    }
    record(kind, 'M start zone: the hint label is not part of it (a domino under it is still hit)', !bad.length,
      `${tried} label points over a domino (${inZone} of them inside the zone's box) — each hit the domino under it; ${floorInZone} label points over the floor inside the zone's box — none starts the hint tile${bad.length ? '; WRONG ' + bad.slice(0, 4).join('; ') : ''}${tried ? '' : ' (no domino under the label on this shape)'}`);
    s.pressReset(); s.run(1); s.destroy();
  }
  /* (4) the zone is the chevron box + the padding, no larger — desktop and mobile */
  for (const [W, H, dev] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
    const { s } = zoneScene(kind, W, H); const r = s.app.startZone.rect(), c = r.chevron;
    const padL = c.x0 - r.x0, padR = r.x1 - c.x1, padT = c.y0 - r.y0, padB = r.y1 - c.y1;
    const ok = [padL, padR, padT, padB].every((p) => p <= 32 + 1e-6 && p >= 24 - 1e-6) && c.x1 - c.x0 < 80 && c.y1 - c.y0 < 80;
    record(kind, `M start zone size (${dev} ${W}×${H})`, ok,
      `zone ${(r.x1 - r.x0).toFixed(0)}×${(r.y1 - r.y0).toFixed(0)} px = chevron ${(c.x1 - c.x0).toFixed(0)}×${(c.y1 - c.y0).toFixed(0)} px + ${[padL, padR, padT, padB].map((p) => p.toFixed(0)).join('/')} px (allowed 24–32 px)`);
    s.destroy();
  }
}

function markerChecks(kind) {
  const s = scene(kind); s.run(0.3); const HT = s.app.hintTile;
  const T = globalThis.__THREE, cam = globalThis.__camera, sc = globalThis.__scene, m = s.app.startMarker, hint = s.app.startHint;
  const op = () => m.userData.opacity;
  const shown = () => m.visible && op() > 0.99, gone = () => !m.visible && op() === 0;
  const hintShown = () => !!hint && hint.style.visibility === 'visible' && Number(hint.style.opacity) > 0.99;
  const hintGone = () => !!hint && hint.style.visibility === 'hidden' && Number(hint.style.opacity) === 0;
  const errs = [];
  if (!m || m.name !== 'StartChevron' || m.parent !== sc) errs.push('chevron not a direct child of the scene');
  let inSet = false; for (let o = m?.parent; o; o = o.parent) if (o.name === 'DominoSet') inSet = true;
  if (inSet) errs.push('inside the domino set');
  if (sc.getObjectByName('StartMarker') || sc.getObjectByName('StartMarkerXray')) errs.push('floor ring still in the scene');
  const meshes = []; m.traverse((o) => { if (o.isMesh) meshes.push(o); });
  if (!meshes.length || meshes.some((o) => !o.userData.decorative || o.castShadow || o.receiveShadow)) errs.push('chevron not decorative');
  sc.updateMatrixWorld(true);
  const cw = m.getWorldPosition(new T.Vector3());
  const cv = cw.clone().project(cam), ct = cw.clone().setY(cw.y + 0.024 * m.scale.y).project(cam);
  if (ct.y > 0.98 || Math.abs(cv.x) > 0.98 || ct.z > 1) errs.push('chevron clipped by the frame');
  const cs = cw.clone().setY(cw.y + 0.003 * m.scale.y).project(cam);   // inside the filled tip of the V
  const rc = new T.Raycaster(); rc.setFromCamera(new T.Vector2(cs.x, cs.y), cam);
  if (rc.intersectObjects(sc.children, true).some((h) => h.object.userData.decorative)) errs.push('chevron raycastable');
  // placement over the body centre
  const b0 = bodyCentreTop(s.ds[HT], T), off = Math.hypot(cw.x - b0.x, cw.z - b0.z);
  const gap = (cw.y - (m.userData.bob || 0) - b0.top) / m.scale.y; CHEVRON_GAPS.push([kind, gap]);
  const placed = off <= 0.002 && Math.abs(gap - CHEVRON_GAP) <= 0.0005;
  record(kind, 'M chevron above the centre of the hint tile', placed,
    `hint tile ${HT}: horizontal offset from the body centre ${(off * 1000).toFixed(2)} mm (limit 2), tip ${((cw.y - (m.userData.bob || 0) - b0.top) * 1000).toFixed(1)} mm above the top at scale ${m.scale.y.toFixed(2)} = ${(gap * 1000).toFixed(2)} mm at scale 1 (want ${CHEVRON_GAP * 1000})`);
  // label
  const hintErrs = [];
  if (!hint || hint.parentNode !== s.app.startHint?.parentNode || !hint.isConnected) hintErrs.push('no label');
  else {
    if (hint.style.pointerEvents !== 'none') hintErrs.push('label takes the pointer');
    if (hint.textContent !== 'Start here, or tap any domino') hintErrs.push('label text');
  }
  const idle0 = shown(), hint0 = hintShown();
  // a pointerdown ON the label at tile 0's spot must still reach the canvas and hit tile 0
  let viaLabel = null;
  if (hint) {
    const W = 1440, H = 900, before = s.input.queue.length;
    for (const o of [0, 0.35, -0.35, 0.7, -0.7]) {        // same visible spots the click helper tries
      const v = s.ds[HT].body.getWorldPosition(new T.Vector3()); v.y += o * 0.0507 / 2; v.project(cam);
      hint.dispatchEvent(new window.MouseEvent('pointerdown', { clientX: (v.x + 1) / 2 * W, clientY: (1 - v.y) / 2 * H, bubbles: true }));
      if (s.input.queue.length > before) { viaLabel = s.input.queue[s.input.queue.length - 1].index; s.input.queue.length = before; if (viaLabel === HT) break; }
    }
    s.input.queue.length = before;   // not applied: this only probes that the event goes through
  }
  // first HIT on tile 0: accepted, chevron + label fade out and stay out until Reset
  s.resetCounters(); const h0 = s.click(HT); s.run(0.4); const out1 = gone() && hintGone(); s.settle(); const out1b = gone() && hintGone();
  s.pressReset(); s.run(1.5); const back1 = shown() && hintShown() && s.upright();
  // a HIT on another tile, then another standing tile during that reaction
  const mid = s.pick(Math.floor(s.n / 2)); s.resetCounters(); const hm = s.click(mid); s.run(0.4); const out2 = gone() && hintGone();
  const other = s.pick(3, (i) => s.ds[i].state === 'idle' && i < mid); const ho = other === null ? null : s.click(other); s.run(0.05);
  const accO = s.lastHit(other)?.accepted; s.settle(); const out2b = gone() && hintGone();
  // Reset during a live reaction brings it back
  s.pressReset(); s.run(1.5); const back2 = shown() && hintShown();
  s.resetCounters(); s.click(0); s.run(1.0); const busy = s.busy(); s.pressReset(); s.run(1.5); const back3 = shown() && hintShown() && s.upright();
  const ok = !errs.length && idle0 && h0 === HT && out1 && out1b && back1 && hm === mid && out2 && ho === other && accO && out2b && back2 && busy && back3 && clean(s);
  record(kind, 'M start chevron: idle only, meshes not raycastable, back after Reset', ok,
    `${errs.join(', ') || 'decorative'}; idle ${idle0}, hit ${HT} → hidden ${out1 && out1b}, reset → ${back1}; hit ${mid}+${other} → hidden ${out2 && out2b} (accepted ${accO}), reset → ${back2}; reset mid-wave → ${back3}; ${summary(s)}`);
  record(kind, 'M hint label: idle only, ignores the pointer', !hintErrs.length && hint0 && viaLabel === HT && out1 && back1 && out2 && back3,
    `${hintErrs.join(', ') || 'pointer-events none'}; idle ${hint0}; pointerdown on the label hits tile ${viaLabel}; hidden after hits ${out1 && out2}, back after Reset ${back1 && back3}`);
  s.pressReset(); s.run(1); const conn = hint?.isConnected; s.destroy();
  if (hint && hint.isConnected) record(kind, 'M hint label removed on destroy', false, `still in the page (was connected ${conn})`);
}

/* Opening camera (2026-10-25): one elevation (40°) for every path, the
   shape fitted and centred by its projected bounding box. At desktop
   1440×900 and mobile portrait 390×844: every tile's projected box lies
   within ±FRAME_FIT (0.9, 5 % margin) and is centred; tile 0 and the start
   chevron are inside the viewport; the elevation is 40°. Picking at that
   view: the first, middle, last and innermost tiles (spiral end, flower
   centre ring, the tiles at the infinity crossing; elsewhere the tile
   nearest the footprint centre) each take a real click on themselves. */
const CAMERA_ELEVATION = 40, FRAME_FIT = 0.9, ELEVATIONS = [];
/* Desktop, artboard, large monitors, tablets and phones (2026-10-25: the
   responsive check added everything after the first two). */
const VIEWPORTS = [['desktop', 1440, 900], ['mobile', 390, 844], ['artboard', 1440, 867], ['laptop', 1280, 720], ['full-hd', 1920, 1080],
  ['qhd', 2560, 1440], ['tablet-land', 1024, 768], ['tablet-port', 768, 1024], ['phone-small', 360, 740], ['phone-land', 844, 390]];
function innermost(kind, s) {
  const pos = s.ds.map((d) => d.root.position), n = s.n;
  if (kind === 'spiral') return [n - 1];
  if (kind === 'flower') return [70, 70 + 11, n - 1];                       // centre ring: start, opposite side, end
  let cx = 0, cz = 0; for (const p of pos) { cx += p.x; cz += p.z; } cx /= n; cz /= n;
  const byDist = pos.map((p, i) => [Math.hypot(p.x - cx, p.z - cz), i]).sort((a, b) => a[0] - b[0]);
  return byDist.slice(0, kind === 'infinity' ? 4 : 1).map(([, i]) => i);  // infinity: the 4 tiles at the crossing
}
function cameraChecks(kind) {
  for (const [asp, W, H] of VIEWPORTS) {
    const s = scene(kind, W, H); s.run(0.3);
    const T = globalThis.__THREE, cam = globalThis.__camera, sc = globalThis.__scene; sc.updateMatrixWorld(true);
    const tgt = s.app.controls.target, off = cam.position.clone().sub(tgt), elev = Math.asin(off.y / off.length()) * 180 / Math.PI;
    ELEVATIONS.push([kind, asp, elev]);
    const corners = (d) => { const g = d.body.geometry; g.computeBoundingBox(); const bb = g.boundingBox, res = [];
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) res.push(new T.Vector3(x, y, z).applyMatrix4(d.body.matrixWorld).project(cam)); return res; };
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const d of s.ds) for (const v of corners(d)) { x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const TOL = 0.005;
    const fits = x0 >= -FRAME_FIT - TOL && x1 <= FRAME_FIT + TOL && y0 >= -FRAME_FIT - TOL && y1 <= FRAME_FIT + TOL;
    const snug = Math.max(-x0, x1, -y0, y1) >= FRAME_FIT - 0.08;                  // fitted, not just small
    const centred = Math.abs(x0 + x1) < 0.03;
    const inside = (v) => Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1 && v.z < 1;
    const tile0In = corners(s.ds[0]).every(inside), hintIn = corners(s.ds[s.app.hintTile]).every(inside);
    const chev = s.app.startMarker.getObjectByName('StartChevron'), cw = chev.getWorldPosition(new T.Vector3());
    const chevIn = inside(cw.clone().project(cam)) && inside(cw.clone().setY(cw.y + 0.024 * chev.scale.y).project(cam));
    const elevOk = Math.abs(elev - CAMERA_ELEVATION) < 0.05;
    record(kind, `C camera ${asp} ${W}×${H}: 40°, fitted, start in view`, fits && snug && centred && tile0In && hintIn && chevIn && elevOk,
      `elev ${elev.toFixed(2)}°, box x ${x0.toFixed(3)}…${x1.toFixed(3)} y ${y0.toFixed(3)}…${y1.toFixed(3)} (limit ±${FRAME_FIT}), tile 0 in ${tile0In}, hint tile ${s.app.hintTile} in ${hintIn}, chevron in ${chevIn}`);
    // picking: each target must take a real click on itself
    const targets = [...new Set([0, Math.floor(s.n / 2), s.n - 1, ...innermost(kind, s)])];
    const bad = [];
    for (const i of targets) {
      s.resetCounters(); const hit = s.click(i); s.run(0.05);
      if (hit !== i || !s.lastHit(i)?.accepted) bad.push(i);
      s.pressReset(); s.run(0.6);
    }
    record(kind, `C picking ${asp}: first, middle, last, innermost`, bad.length === 0 && s.upright(),
      `targets ${targets.join(', ')}; ${bad.length ? 'missed ' + bad.join(', ') : 'all hit themselves'}`);
    s.destroy();
  }
}

/* Reset pill (2026-10-25): visible whenever the scene is not pristine — a
   tile falling or fallen, also after the wave has finished and everything
   rests — and hidden only while every domino stands. Clicking it (after a
   finished wave and mid-wave) restores the pristine state, hides it again
   and brings back the start chevron and the hint label. */
function resetPillChecks(kind) {
  const s = scene(kind); s.run(0.3);
  const shownBtn = () => s.resetBtn.style.visibility === 'visible', hiddenBtn = () => s.resetBtn.style.visibility === 'hidden';
  const m = s.app.startMarker, hint = s.app.startHint;
  const markerBack = () => m.visible && m.userData.opacity > 0.99 && hint.style.visibility === 'visible' && Number(hint.style.opacity) > 0.99;
  const pristine0 = hiddenBtn() && s.upright();
  s.resetCounters(); s.click(0); s.run(0.5); const midWave = shownBtn() && s.busy();
  s.settle(); const finished = shownBtn() && !s.busy() && s.count('resting') > 0;
  s.pressReset(); s.run(1.5); const restored1 = hiddenBtn() && s.upright() && markerBack();
  const mid = s.pick(Math.floor(s.n / 2)); s.resetCounters(); s.click(mid); s.run(0.5); const midWave2 = shownBtn() && s.busy();
  s.pressReset(); s.run(1.5); const restored2 = hiddenBtn() && s.upright() && markerBack();
  record(kind, 'R Reset pill: hidden only while all stand, restores the start', pristine0 && midWave && finished && restored1 && midWave2 && restored2,
    `pristine hidden ${pristine0}; mid-wave shown ${midWave}; after the finished wave shown ${finished}; Reset → pristine + chevron + label ${restored1}; mid-wave (tile ${mid}) shown ${midWave2}, Reset → ${restored2}`);
  s.destroy();
}

/* ── Sound (2026-10-27: recorded samples, driven by simulation events) ───
   A recording stub of the Web Audio API on the virtual clock (no real
   audio): it counts nodes, starts, stops and releases, ends each source when
   its buffer (or a stop) runs out, and starts 'suspended' as a browser does
   before a gesture. decodeAudioData reads the real embedded WAV headers.
   Installed only inside these checks. */
class FakeParam { constructor(v = 0) { this.value = v; } setValueAtTime(v) { this.value = v; } linearRampToValueAtTime(v) { this.value = v; } cancelScheduledValues() {} cancelAndHoldAtTime() {} }
class FakeNode { constructor(ctx) { this.ctx = ctx; ctx.live++; ctx.created++; this.connected = []; } connect(n) { this.connected.push(n); return n; } disconnect() { if (!this.gone) { this.gone = true; this.ctx.live--; } } }
function fakeDecode(ab, ok) {   // a WAV: 44-byte header, 16-bit mono 48 kHz
  const dv = new DataView(ab), rate = dv.getUint32(24, true), bytes = dv.getUint32(40, true);
  const buf = { duration: bytes / 2 / rate, sampleRate: rate, length: bytes / 2, numberOfChannels: 1 };
  ok?.(buf); return undefined;
}
class FakeOffline { constructor() { FakeOffline.made++; } decodeAudioData(ab, ok) { FakeOffline.decoded++; return fakeDecode(ab, ok); } }
FakeOffline.made = 0; FakeOffline.decoded = 0;
class FakeCtx {
  constructor() { this.state = 'suspended'; this.sampleRate = 48000; this.live = 0; this.created = 0; this.sources = []; this.all = []; this.destination = { connect() {} }; this.resumes = 0; FakeCtx.last = this; }
  get currentTime() { return vnow / 1000; }
  resume() { this.resumes++; this.state = 'running'; return Promise.resolve(); }
  suspend() { this.state = 'suspended'; return Promise.resolve(); }
  close() { this.state = 'closed'; return Promise.resolve(); }
  decodeAudioData(ab, ok) { return fakeDecode(ab, ok); }
  createGain() { const n = new FakeNode(this); n.gain = new FakeParam(1); return n; }
  createStereoPanner() { const n = new FakeNode(this); n.pan = new FakeParam(0); return n; }
  createBiquadFilter() { const n = new FakeNode(this); n.type = 'lowpass'; n.frequency = new FakeParam(350); n.Q = new FakeParam(1); n.gain = new FakeParam(0); return n; }
  createDynamicsCompressor() { const n = new FakeNode(this); for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) n[k] = new FakeParam(0); return n; }
  createBufferSource() { const n = new FakeNode(this); n.playbackRate = new FakeParam(1); n.start = (t) => { n.t0 = t; this.sources.push(n); this.all.push(n); }; n.stop = (t) => { n.t1 = t; }; return n; }
  step() { const t = this.currentTime; for (const n of this.sources) { if (n.ended) continue; const end = Math.min(n.t1 ?? Infinity, n.t0 + n.buffer.duration / n.playbackRate.value); if (t >= end) { n.ended = true; n.onended?.(); } } this.sources = this.sources.filter((n) => !n.ended); }
}
/* tile → its own floor, rad. Empty since 2026-10-30: clef tile 33 moved 1 mm along 67's fall, 67 now strikes at ≥ 0.21 rad (the 0.09 floor for 67 is gone). */
const CONTACT_ANGLE_EXCEPTIONS = {};
const AUDIO_CAP = 12, AUDIO_PER_FRAME = 4; let AUDIO_FIXED_NODES = 4;   // voices; new sounds per frame; master, body EQ, compressor, trim (read from the module)
function audioScene(kind) {
  window.AudioContext = FakeCtx; window.OfflineAudioContext = FakeOffline; FakeCtx.last = null;
  const s = scene(kind); s.run(0.3);
  const a = s.app.audio, log = [], contacts = [], landed = [];
  AUDIO_FIXED_NODES = a.fixedNodes;
  a.onEvent = (type, i) => log.push({ type, i, t: vnow / 1000 });
  /* An independent listener on the same simulation events (what MediaPipe or visuals would use). */
  s.app.on('dominoHit', (e) => contacts.push({ i: e.index, t: vnow / 1000, angle: s.ds[e.index].fall.angle, speed: e.impactSpeed, x: e.screenX, d: e.delay }));
  s.app.on('dominoLanded', (e) => landed.push({ i: e.index, solo: !e.hadNeighbour, t: vnow / 1000, x: e.screenX, d: e.delay }));
  let perFrame = 0;
  s.watchers.push(() => { a.ctx?.step?.(); perFrame = Math.max(perFrame, a.frameCount); });
  return { s, a, log, contacts, landed, maxPerFrame: () => perFrame };
}
/* Every contact one hit event; every fallen tile exactly one landing (solo
   when it struck nobody); nothing for standing tiles. */
function eventCheck(s, log, contacts, landed) {
  const bad = [];
  const hits = log.filter((e) => e.type === 'hit').length;
  if (hits !== contacts.length) bad.push(`${hits} hit events for ${contacts.length} contacts`);
  for (let i = 0; i < s.n; i++) {
    const l = log.filter((e) => (e.type === 'land' || e.type === 'solo') && e.i === i);
    const struck = contacts.some((c) => c.i === i);
    const fell = s.ds[i].state === 'resting';
    if (fell ? l.length !== 1 : l.length !== 0) bad.push(`${i}: ${l.length} landings${fell ? '' : ' (standing)'}`);
    else if (fell && (l[0].type === 'solo') === struck) bad.push(`${i}: ${l[0].type} but ${struck ? 'struck' : 'struck nobody'}`);
  }
  return bad;
}
function audioChecks(kind) {
  const { s, a, log, contacts, landed, maxPerFrame } = audioScene(kind);
  // decoded at start-up without an AudioContext; context only from the gesture
  const decoded = a.decoded, before = a.ctx === null;
  s.resetCounters(); const tClick = vnow / 1000; s.click(0); const ctx = a.ctx; const running = !!ctx && ctx.state === 'running';
  s.run(0.05); s.settle(); s.run(0.5);
  const bad1 = eventCheck(s, log, contacts, landed);
  /* Per-path sound (PATH_SOUND): the spiral's clicks are cut to its maxClickMs; every other path plays them whole. */
  const maxMs = a.settings.maxClickMs || 0;   // AUDIO_SETTINGS (+ PATH_SOUND for this path)
  const lens = ctx.all.filter((n) => n.buffer.duration < 0.2).map((n) => ((n.t1 ?? (n.t0 + n.buffer.duration / n.playbackRate.value)) - n.t0) * 1000);
  record(kind, `A sound: this path's sound profile (${maxMs ? 'clicks ≤ ' + maxMs + ' ms' : 'natural click length'})`,
    a.profile === kind && (maxMs ? Math.max(...lens) <= maxMs + 0.01 : Math.max(...lens) > 100),
    `profile ${a.profile}; ${lens.length} clicks, longest ${Math.max(...lens).toFixed(1)} ms${maxMs ? `; impactRef ${a.settings.impactRef} rad/s, landing ${a.settings.landingGain}, ${a.settings.hitGainDb} dB` : ''}`);
  if (process.env.AUDIO_DUMP_DIR) fs.writeFileSync(`${process.env.AUDIO_DUMP_DIR}/${kind}.json`, JSON.stringify({ contacts, landed }));
  const firstSound = log.length ? log[0].t - tClick : Infinity;
  /* A striker must already be ≥ 0.15 rad over at its contact (a sound at the
     contact, not at the start of the tilt). No exceptions since 2026-10-30
     (CONTACT_ANGLE_EXCEPTIONS). */
  const angleFloor = (i) => (CONTACT_ANGLE_EXCEPTIONS[kind] || {})[i] ?? 0.15;
  const lowContacts = contacts.filter((c) => c.angle <= angleFloor(c.i));
  const minAngle = Math.min(...contacts.filter((c) => angleFloor(c.i) === 0.15).map((c) => c.angle));
  record(kind, 'A sound: each contact one hit, each landing one sound (run from 0)',
    decoded === 9 && before && running && !bad1.length && !lowContacts.length && firstSound > 0.05 && ctx.live === AUDIO_FIXED_NODES && a.voices.length === 0 && a.stats.maxVoices <= AUDIO_CAP && maxPerFrame() <= AUDIO_PER_FRAME,
    `${decoded}/9 samples decoded before any gesture; context before gesture ${before ? 'none' : 'EXISTS'}, after ${running ? 'running' : 'NOT running'}; ${contacts.length} contacts → ${log.filter((e) => e.type === 'hit').length} hits, ${log.filter((e) => e.type === 'land').length} landings + ${log.filter((e) => e.type === 'solo').length} solo for ${s.count('resting')} fallen${bad1.length ? '; WRONG ' + bad1.slice(0, 5).join(', ') : ''}; ` +
    `first sound ${(firstSound * 1000).toFixed(0)} ms after the click (at the first contact, not the push); striker already ≥ ${minAngle.toFixed(2)} rad over at its contact${Object.keys(CONTACT_ANGLE_EXCEPTIONS[kind] || {}).length ? ` (tile ${Object.keys(CONTACT_ANGLE_EXCEPTIONS[kind]).join(', ')}: ${contacts.filter((c) => (CONTACT_ANGLE_EXCEPTIONS[kind] || {})[c.i] !== undefined).map((c) => c.angle.toFixed(3)).join('/')} rad, floor ${Object.values(CONTACT_ANGLE_EXCEPTIONS[kind]).join(', ')})` : ''}${lowContacts.length ? '; TOO EARLY ' + lowContacts.map((c) => `${c.i}@${c.angle.toFixed(3)}`).join(' ') : ''}; peak voices ${a.stats.maxVoices} (cap ${AUDIO_CAP}), ${maxPerFrame()} new per frame max; merged ${a.stats.merged}, capped ${a.stats.capped}; live nodes after ${ctx.live}`);
  // middle tile, then another standing tile ahead/elsewhere during that wave, twice, a falling tile, the middle again
  s.pressReset(); s.run(1.2); log.length = 0; contacts.length = 0; landed.length = 0;
  const mid = s.pick(Math.floor(s.n / 2)); s.resetCounters(); s.click(mid); s.run(0.4);
  const other = s.pick(3, (i) => s.ds[i].state === 'idle' && i < mid - 3);
  if (other !== null) { s.click(other); s.run(0.05); s.click(other); }
  const falling = s.pick(0, (i) => s.ds[i].state === 'falling'); if (falling !== null) s.click(falling);
  s.click(mid); s.run(0.05); s.settle(); s.run(0.5);
  const bad2 = eventCheck(s, log, contacts, landed);
  record(kind, 'A sound: multi-point + repeat clicks, no duplicates', !bad2.length && clean(s) && a.stats.maxVoices <= AUDIO_CAP && maxPerFrame() <= AUDIO_PER_FRAME,
    `start ${mid}, then ${other} (twice), falling ${falling}, ${mid} again; ${contacts.length} contacts, ${log.length} sound events for ${s.count('resting')} fallen${bad2.length ? '; WRONG ' + bad2.slice(0, 5).join(', ') : ''}`);
  // Pause (STOP) mid-wave: no new sounds; playing clicks finish; RESUME carries on
  s.pressReset(); s.run(1.2); log.length = 0; contacts.length = 0; landed.length = 0;
  s.resetCounters(); s.click(0); s.run(0.6);
  /* STOP while a click is sounding: the STOP is applied at the start of the
     next frame (time tStop); a click is "playing" if it started before tStop
     and its planned end is after it. Frame lengths vary (jitter), so if no
     click was sounding at that instant, RESUME and try again (the wave goes on). */
  const plannedEnd = (n) => n.t0 + Math.min(n.buffer.duration / n.playbackRate.value, a.settings.maxClickMs && n.buffer.duration < 0.2 ? a.settings.maxClickMs / 1000 : Infinity);
  let playing = [], startedAtPause = 0, tries = 0;
  for (; tries < 40 && s.busy(); tries++) {
    for (let f = 0; f < 60 && !ctx.sources.some((n) => !n.ended && n.t0 <= vnow / 1000); f++) s.frame();
    s.input.dispatch({ type: 'STOP' }); s.frame();
    const tStop = vnow / 1000;
    playing = ctx.all.filter((n) => n.t0 <= tStop && plannedEnd(n) > tStop + 1e-6);
    startedAtPause = ctx.all.length;
    if (playing.length) break;
    s.input.dispatch({ type: 'RESUME' }); s.frame();
  }
  s.run(0.8);
  /* cut short = stopped before its planned end (its natural length, or the path's maxClickMs) */
  const planned = (n) => Math.min(n.buffer.duration / n.playbackRate.value, (a.settings.maxClickMs && n.buffer.duration < 0.2) ? a.settings.maxClickMs / 1000 : Infinity);
  const startedDuring = ctx.all.length - startedAtPause, cutShort = playing.filter((n) => n.t1 !== undefined && n.t1 < n.t0 + planned(n) - 1e-6).length;
  s.input.dispatch({ type: 'RESUME' }); s.run(0.05); s.settle(); s.run(0.5);
  const bad4 = eventCheck(s, log, contacts, landed);
  record(kind, 'A sound: paused = no new sounds, playing ones finish, resume carries on', playing.length > 0 && startedDuring === 0 && cutShort === 0 && !bad4.length && clean(s),
    `${playing.length} playing at STOP (attempt ${tries + 1}), ${cutShort} cut short; ${startedDuring} started during 0.8 s paused; after RESUME ${bad4.length ? 'WRONG ' + bad4.slice(0, 4).join(', ') : 'every contact and landing sounded once'}`);
  // Reset mid-wave: every voice stops now, nothing after, a new run works
  s.pressReset(); s.run(1.2); log.length = 0; contacts.length = 0; landed.length = 0;
  s.resetCounters(); s.click(0); s.run(0.6); const busy = s.busy(); const nBefore = log.length;
  s.pressReset(); const tReset = vnow / 1000; s.frame(); const voicesNext = a.voices.length, stopsAt = Math.max(0, ...ctx.all.filter((n) => n.t1 !== undefined && n.t1 >= tReset).map((n) => n.t1 - tReset));
  s.run(1.5);
  const after = log.filter((e) => e.t > tReset).length, liveAfter = ctx.live;
  log.length = 0; contacts.length = 0; landed.length = 0; s.resetCounters(); s.click(0); s.run(0.05); s.settle(); s.run(0.5);
  const bad3 = eventCheck(s, log, contacts, landed);
  record(kind, 'A sound: Reset stops every voice now, silent after, next run works', busy && nBefore > 0 && after === 0 && voicesNext === 0 && stopsAt <= 0.006 && liveAfter === AUDIO_FIXED_NODES && !bad3.length,
    `${nBefore} events before Reset, ${after} after; voices left next frame ${voicesNext}, all stopped within ${(stopsAt * 1000).toFixed(1)} ms; live nodes ${liveAfter}; new run ${bad3.length ? 'WRONG ' + bad3.slice(0, 4).join(', ') : 'correct'}`);
  // caps: a burst in one frame (≤ 4 start), long sounds over many frames (≤ 12 voices), merging
  s.pressReset(); s.run(1.2);
  a.beginFrame(); for (let k = 0; k < 30; k++) a.hit({ index: k % s.n, impactSpeed: 1, screenX: (k % 7) / 7 - 0.5, delay: 0.001 * (k % 3) * 10 });
  const burst = a.frameCount;
  let peak = 0; for (let f = 0; f < 12; f++) { a.beginFrame(); for (let k = 0; k < 4; k++) a.land({ index: k, hadNeighbour: false, screenX: k / 4 - 0.5 }); peak = Math.max(peak, a.voices.length); s.frame(); }
  s.run(0.6);
  a.beginFrame(); const m0 = a.stats.merged, v0 = ctx.all.length;
  a.hit({ index: 1, screenX: 0.1, delay: 0 }); a.hit({ index: 2, screenX: 0.12, delay: 0.004 }); a.hit({ index: 3, screenX: -0.5, delay: 0.002 });
  const merged = a.stats.merged - m0, started = ctx.all.length - v0;
  s.run(0.6); const drained = a.voices.length === 0 && ctx.live === AUDIO_FIXED_NODES;
  record(kind, 'A sound: ≤ 4 new per frame, ≤ 12 voices, near hits merge, all released', burst <= AUDIO_PER_FRAME && peak <= AUDIO_CAP && a.stats.dropped > 0 && merged === 1 && started === 2 && drained,
    `30 hits in one frame → ${burst} started; 4 solos per frame for 12 frames → peak ${peak} voices (cap ${AUDIO_CAP}, ${a.stats.dropped} oldest faded out); 3 hits within 4 ms (two at the same place, one far left) → ${started} voices, ${merged} merged; all released ${drained}`);
  // A long frame (tab refocus) never bursts
  s.pressReset(); s.run(1.2); s.resetCounters(); s.click(0); s.run(0.4);
  const p0 = maxPerFrame(); vnow += 2000; s.frame(); s.run(0.05); s.settle(); s.run(0.3);
  record(kind, 'A sound: a 2 s frame (tab refocus) starts ≤ 4 sounds', maxPerFrame() <= AUDIO_PER_FRAME, `max ${maxPerFrame()} new sounds in one frame (before the long frame ${p0})`);
  // mute: button aria-pressed, M key, no nodes while muted, events still emitted
  s.pressReset(); s.run(1.2);
  const btn = s.app.soundToggle;
  btn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const pressed = btn.getAttribute('aria-pressed'), muted = a.muted, createdMuted = ctx.created;
  log.length = 0; contacts.length = 0; s.resetCounters(); s.click(0); s.run(0.05); s.settle();
  const noNodes = ctx.created === createdMuted && a.voices.length === 0, counted = contacts.length > 0;
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'm' }));
  const keyUnmuted = !a.muted && btn.getAttribute('aria-pressed') === 'false';
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'M' }));
  const keyMuted = a.muted && btn.getAttribute('aria-pressed') === 'true';
  btn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  record(kind, 'A sound: mute button (aria-pressed) and M key; muted = no nodes', muted && pressed === 'true' && noNodes && counted && keyUnmuted && keyMuted && !a.muted,
    `button → muted ${muted}, aria-pressed ${pressed}; ${ctx.created - createdMuted} nodes created during a muted run (${contacts.length} contacts still emitted); M → unmuted ${keyUnmuted}; M again → muted ${keyMuted}; button → on ${!a.muted}`);
  s.pressReset(); s.run(1); s.destroy();
  delete window.AudioContext; delete window.OfflineAudioContext;
}
/* Heart, two wave fronts at once. (The current heart is one closed loop: a
   start anywhere runs ONE way round — checked for every start tile — so two
   independent streams come from two starts during the same reaction: tile 0,
   then the opposite tile while the first front is running.) */
function heartAudioChecks() {
  const kind = 'heart';
  const { s, a, log, contacts, landed, maxPerFrame } = audioScene(kind);
  const half = Math.floor(s.n / 2), second = s.pick(half, (i) => i >= half - 2 && i <= half + 2);
  s.resetCounters(); s.click(0); s.run(0.3); const hit2 = s.click(second); s.run(0.05); s.settle(); s.run(0.5);
  const bad = eventCheck(s, log, contacts, landed);
  const A = contacts.filter((c) => c.i < second), B = contacts.filter((c) => c.i >= second);
  const overlap = Math.min(A.at(-1)?.t ?? 0, B.at(-1)?.t ?? 0) - Math.max(A[0]?.t ?? 0, B[0]?.t ?? 0);
  const sides = new Set(contacts.map((c) => Math.sign(Math.round(c.x * 10))));
  if (process.env.AUDIO_DUMP_DIR) fs.writeFileSync(`${process.env.AUDIO_DUMP_DIR}/heart-two-fronts.json`, JSON.stringify({ contacts, landed }));
  record(kind, 'A sound: heart, two fronts at once → two independent streams', hit2 === second && !bad.length && A.length > 5 && B.length > 5 && overlap > 1 && a.stats.maxVoices <= AUDIO_CAP && maxPerFrame() <= AUDIO_PER_FRAME && clean(s),
    `click 0, then ${second} 0.3 s later: ${A.length} contacts in one stream, ${B.length} in the other, sounding together for ${overlap.toFixed(2)} s; pans on ${sides.size} sides; ${a.stats.merged} merged, ${a.stats.capped} capped, peak ${a.stats.maxVoices} voices, ${maxPerFrame()} new per frame max${bad.length ? '; WRONG ' + bad.slice(0, 4).join(', ') : ''} (clipping: offline render)`);
  s.pressReset(); s.run(1); s.destroy();
  delete window.AudioContext; delete window.OfflineAudioContext;
}

function heartChecks() {
  const kind = 'heart';
  const s0 = scene(kind); const N = s0.n, NOTCH = N - 1; s0.destroy();
  function loopRun(label, start, expect) {
    const s = scene(kind); s.run(0.3); s.resetCounters();
    let minSep = Infinity; const V = s.ds[0].root.position.constructor;
    s.watchers.push(() => { if (s.ds[NOTCH].state !== 'idle') minSep = Math.min(minSep, boxSep(s.ds[NOTCH], s.ds[0], V)); });
    const hit = s.click(start); s.run(0.05); s.settle();
    const ok = hit === start && clean(s) && expect(s) && minSep >= -1e-5;
    record(kind, label, ok, `${summary(s)}; tile ${NOTCH} ${s.ds[NOTCH].state} @ ${s.ds[NOTCH].fall.angle.toFixed(2)}, tile 00 ${s.ds[0].state} @ ${s.ds[0].fall.angle.toFixed(2)}; min ${NOTCH}↔00 ${(minSep * 1e6).toFixed(1)} µm`);
    s.pressReset(); s.run(1); s.destroy();
    return minSep;
  }
  const allDown = (s) => s.count('resting') === s.n;
  const m1 = loopRun('(a) click 00: wave goes round, 44 stops on fallen 00', 0, (s) => allDown(s) && s.ds[NOTCH].fall.angle < Math.PI / 2 - 0.05);
  const m2 = loopRun('(b) click 30: 30 → 44 → 00 → … until fallen tiles', 30, allDown);
  const m3 = loopRun('(c) click 44 itself', NOTCH, allDown);
  record(kind, '(d) 44 ↔ 00 never penetrate (a–c)', Math.min(m1, m2, m3) >= -1e-5, `minimum ${(Math.min(m1, m2, m3) * 1e6).toFixed(1)} µm`);
}


function flowerChecks() {
  const kind = 'flower';
  const s0 = scene(kind); const N = s0.n, P = s0.app.chain.topology.petalCount;
  /* Non-paired tiles that stand close at the start (notch arms, the two rings):
     they share no contact pair, so nothing in the engine keeps them apart. */
  const paired = new Set(s0.chain.pairs.map((p) => p.a + ':' + p.b)); const close = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (!paired.has(i + ':' + j) && s0.ds[i].root.position.distanceTo(s0.ds[j].root.position) < 0.11) close.push([i, j]);
  /* Notch tiles: the sharpest turns of the petal ring. */
  const yaw = s0.ds.map((d) => d.root.rotation.y), turn = (i) => { let d = yaw[(i + 1) % P] - yaw[i]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
  const notch = [...Array(P).keys()].sort((a, b) => turn(b) - turn(a))[0];
  s0.destroy();
  let worstSeam = Infinity, worstFar = Infinity;
  function loopRun(label, start, expect) {
    const s = scene(kind); s.run(0.3); s.resetCounters();
    let seamP = Infinity, seamC = Infinity, far = Infinity, farAt = null, f = 0; const V = s.ds[0].root.position.constructor;
    s.watchers.push(() => {
      if (s.ds[P - 1].state !== 'idle' || s.ds[0].state !== 'idle') seamP = Math.min(seamP, boxSep(s.ds[P - 1], s.ds[0], V));
      if (s.ds[N - 1].state !== 'idle' || s.ds[P].state !== 'idle') seamC = Math.min(seamC, boxSep(s.ds[N - 1], s.ds[P], V));
      if (++f % 2) return;
      for (const [i, j] of close) { if (s.ds[i].state === 'idle' && s.ds[j].state === 'idle') continue; const v = boxSep(s.ds[i], s.ds[j], V); if (v < far) { far = v; farAt = [i, j]; } }
    });
    const target = s.pick(start, (i) => (start < P ? i < P : i >= P)); const hit = s.click(target); s.run(0.05); s.settle();
    const seam = Math.min(seamP, seamC); worstSeam = Math.min(worstSeam, seam); worstFar = Math.min(worstFar, far);
    const ok = hit === target && clean(s) && expect(s) && seam >= -1e-5 && far >= 0;
    const pd = s.ds.slice(0, P).filter((d) => d.state === 'resting').length, cd = s.ds.slice(P).filter((d) => d.state === 'resting').length;
    record(kind, label.replace('#', target), ok, `petals down ${pd}/${P}, centre down ${cd}/${N - P}; seam min ${(seam * 1e3).toFixed(3)} mm; non-pair min ${(far * 1e3).toFixed(2)} mm ${farAt ? farAt.join('↔') : ''}; ${summary(s)}`);
    s.pressReset(); s.run(1); s.destroy();
  }
  const petalsOnly = (s) => s.ds.slice(0, P).every((d) => d.state === 'resting') && s.ds.slice(P).every((d) => d.state === 'idle');
  const centreOnly = (s) => s.ds.slice(P).every((d) => d.state === 'resting') && s.ds.slice(0, P).every((d) => d.state === 'idle');
  loopRun('(a) click petal tile # (first): wave goes round, centre stays', 0, petalsOnly);
  loopRun('(b) click petal tile # (last before the seam)', P - 1, petalsOnly);
  for (let p = 0; p < 5; p++) loopRun(`(c${p + 1}) click tile # on petal ${p + 1}`, Math.round((p + 0.1) * P / 5), petalsOnly);
  loopRun('(d) click notch tile #', notch, petalsOnly);
  loopRun('(e) click centre tile #: only the centre falls', P, centreOnly);
  loopRun('(f) click centre tile #', P + Math.round((N - P) / 2), centreOnly);
  record(kind, '(g) seams never penetrate, non-paired tiles never touch', worstSeam >= -1e-5 && worstFar >= 0, `seam min ${(worstSeam * 1e3).toFixed(3)} mm, non-pair min ${(worstFar * 1e3).toFixed(2)} mm over ${close.length} close pairs`);
}

/* Treble clef (path key 'treble-clef'): tile 0 is the tip of the inner
   curl; the curl's last tile knocks the stem both ways, and the belly
   branches off the stem, all through split tiles (loopEdges). A click
   fells its tile, the rest of its strand and every branch split off
   downstream — tile 0 therefore fells the whole clef. */
function clefChecks() {
  const kind = 'treble-clef';
  const s0 = scene(kind); const N = s0.n, topo = s0.app.chain.topology, strands = topo.strands, splits = topo.loopEdges;
  const paired = new Set(s0.chain.pairs.map((p) => Math.min(p.a, p.b) + ':' + Math.max(p.a, p.b))); const close = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (!paired.has(i + ':' + j) && s0.ds[i].root.position.distanceTo(s0.ds[j].root.position) < 0.11) close.push([i, j]);
  const reach = (t) => { const out = new Set(), todo = [t]; while (todo.length) { const i = todo.pop(); if (out.has(i)) continue; out.add(i); const n = topo.neighbors(i).next; if (n !== null) todo.push(n); for (const e of splits) if (e.from === i) todo.push(e.to); } return out; };
  const up = topo._up, h = s0.ds.map((d) => d.root.position.dot(up));
  const yaw = s0.ds.map((d) => d.root.rotation.y);
  const turn = (i) => { const nx = topo.neighbors(i).next; if (nx === null) return 0; let d = yaw[nx] - yaw[i]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
  /* The top of the loop is the farthest tile from the camera; the last
     strand is stem → hook → dot. */
  const idx = (st) => [...Array(st.n).keys()].map((k) => st.first + k);
  const stem = strands[strands.length - 1];
  const loopTop = [...Array(N).keys()].reduce((a, b) => (h[b] > h[a] ? b : a)), hookLow = idx(stem).reduce((a, b) => (h[b] < h[a] ? b : a));
  const corner = [...Array(N).keys()].sort((a, b) => turn(b) - turn(a))[0];
  s0.destroy();
  let worstFar = Infinity;
  function run(label, want, exact = false) {
    const s = scene(kind); s.run(0.3); s.resetCounters();
    const st = strands.find((x) => want >= x.first && want < x.first + x.n);
    let far = Infinity, farAt = null, f = 0; const V = s.ds[0].root.position.constructor;
    s.watchers.push(() => {
      if (++f % 2) return;
      for (const [i, j] of close) { if (s.ds[i].state === 'idle' && s.ds[j].state === 'idle') continue; const v = boxSep(s.ds[i], s.ds[j], V); if (v < far) { far = v; farAt = [i, j]; } }
    });
    /* exact: that tile, or — if the camera cannot see it — the nearest
       visible tile BEFORE it on its strand, so the wave still runs through it. */
    let target = exact ? want : s.pick(want, (i) => i >= want && i < st.first + st.n);
    if (exact && !s.clickable(want)) { target = null; for (let i = want - 1; i >= st.first; i--) if (s.clickable(i)) { target = i; break; } }
    const hit = target === null ? null : s.click(target); s.run(0.05); s.settle();
    worstFar = Math.min(worstFar, far);
    const R = target === null ? new Set() : reach(target);
    const expect = s.ds.every((d, i) => (R.has(i) ? d.state === 'resting' : d.state === 'idle'));
    const ok = target !== null && hit === target && clean(s) && expect && far >= 0;
    record(kind, label.replace('#', target), ok, `down ${s.count('resting')}, expected ${R.size}; non-pair min ${(far * 1e3).toFixed(2)} mm ${farAt ? farAt.join('↔') : ''}; ${summary(s)}`);
    s.pressReset(); s.run(1); s.destroy();
  }
  run('(a) click tile # (start of the stroke): the whole clef falls', 0, true);
  strands.forEach((st, k) => { if (k) run(`(b${k}) click first tile # of branch ${k}`, st.first); });
  strands.forEach((st, k) => run(`(c${k}) click last tile # of strand ${k}`, st.first + st.n - 1));
  splits.forEach((e, k) => run(`(d${k + 1}) wave through split tile ${e.from} (click #): both lines go on`, e.from, true));
  run('(e) click tile # on the top loop', loopTop);
  run('(f) click tile # on the hook', hookLow);
  run('(g) click tile # in the dot curl', stem.first + stem.n - 4);
  run('(h) click the sharpest-turn tile #', corner);
  record(kind, '(i) non-paired tiles never touch (a–h)', worstFar >= 0, `non-pair min ${(worstFar * 1e3).toFixed(2)} mm over ${close.length} close pairs`);
}

/* Spiral: clicks on the first tile, the last (innermost) tile and the tiles
   of the innermost turn. The spiral is one open line walked outside-in, so a
   click on tile i fells i … n−1 and leaves 0 … i−1 standing. */
function spiralChecks() {
  const kind = 'spiral';
  const s0 = scene(kind); const n = s0.n; s0.destroy();
  /* innermost-turn targets: the first tiles from n−8 and from n−3 that the
     camera can actually reach (inner coils can hide behind outer ones) */
  for (const [label, from] of [['first tile', 0], ['innermost turn', n - 8], ['innermost turn', n - 3], ['last (innermost) tile', n - 1]]) {
    const s = scene(kind); s.run(0.3); s.resetCounters();
    const want = from === 0 || from === n - 1 ? from : s.pick(from, (i) => i >= from && i < n - 1);
    const hit = want === null ? null : s.click(want); s.run(0.05); s.settle();
    const ok = want !== null && hit === want && clean(s) && s.ds.every((d, i) => (i >= want ? d.state === 'resting' : d.state === 'idle'));
    record(kind, `click ${label} ${want}`, ok, `down ${s.count('resting')}, expected ${n - want}; ${summary(s)}`);
    s.pressReset(); s.run(1); s.destroy();
  }
}

/* ── speed: the same start of fall and the same wave rule on every path ──
   Every path uses ONE contact preset (entry.js: the line-tuned defaults plus
   COMMON_MIN_PUSH, the same minimum push for every knocked-over tile — preset
   L, 9.5 rad/s); there are no per-path presets. One run per path from tile 0
   (a real click). Every tile knocked over by a neighbour is timed from the
   simulation step it was triggered in:
     t10 / t15   time to 10° / 15° of fall, PER TILE: every tile on every
       path must be within ±2% of the mean over all tiles of all paths —
       except tiles that touch another tile (other than the one that knocked
       them over) before that angle; those are detected, printed and must be
       in EARLY_CONTACT_KNOWN below, or the check fails.
       At preset L a tile meets the next one at ≈ 18–22° of fall (earlier on
       bends), so up to 15° its motion is its own and identical everywhere;
       t30 already includes that impact (shape-dependent) and is only
       reported (path mean).
   The wave is timed hop by hop along the path's topology from tile 0: a hop
   is the time between a tile's trigger and its next neighbour's (hops into a
   branch through a split edge are left out — they start a line, they are
   not a stretch of it). Hops are grouped by the turn between the two tiles,
   only where the previous hop is in the same band (a stretch of one
   curvature) and at least 6 hops from the start (past the run-up):
     straight < 2°, bend 6–12°, bend 12–22°   compared ACROSS paths: on each
       path with ≥ 5 such hops, the band's mean hop time may differ from that
       band's mean over the paths by at most ONE simulation step (1/60 s).
       Why a step and not a percentage: the simulation runs in fixed 1/60 s
       steps and a contact can only start the next tile at a step boundary,
       so every hop lasts a whole number of steps and the wave speed is
       discrete — 60/7 = 8.57, 60/6 = 10, 60/5 = 12 tiles/s at preset L.
       Inside one band the turn decides which of two neighbouring step
       counts a hop lands on (6–12°: 6 steps on a 9° bend, 5 on an 11° one),
       so one step (17–20% at these speeds) is the finest difference the
       simulation can show;
     bend > 22°   only the treble clef's hook and dot curl and the flower's
       petal tips (29°) reach it, so a cross-path comparison means little
       there; the speed must stay ≤ SHARP_MAX_RATE.
   On every path the wave speed must not decrease with the turn (straight ≤
   6–12° ≤ 12–22° ≤ > 22°, on the bands the path has).
   Measured at the common push 12.5 rad/s (2026-10-28), 60/45/30 fps and
   jittered frames: straight 12.0 tiles/s, 6–12° 15.0, 12–22° 15.0, > 22° 15.0
   (treble clef 22.7–30.9°, flower 29.1°). (Preset L 9.5: 10.0 / 10.0–12.0 /
   12.0 / 12.0.)
   The faster wave on sharper bends comes from the PATH CURVATURE, not from
   any preset: on a bend the inner corner of a falling tile reaches its
   neighbour sooner, so each hop is shorter. */
/* Tiles touched early by geometry: they meet another tile (their successor,
   or a tile pushing them sideways) before 10° or 15° of fall, so their timing
   to that angle is not their own fall. The test DETECTS such tiles itself and
   leaves them out of the ±2% timing — but only these known ones; any other
   tile it detects fails the check, so a new early contact cannot hide.
     heart 21        the bottom point (sharp V, meets its successor early)
     treble-clef 67  the stem tile below the curl: knocked by the curl end and
                     immediately meets the ring's first tile beside it
   The list is CLOSED at these two tiles. (Spiral 163/164 used to touch early
   on the old 166-tile spiral's innermost turn; the 125-tile spiral, which
   ends at a 60 mm radius, has no such tile.)                                 */
const EARLY_CONTACT_KNOWN = { heart: [21], 'treble-clef': [67] };
/* Whole-wave time from a click on tile 0 at the common push 12.5 rad/s
   (2026-10-28), ± WAVE_TIME_TOL. */
const EXPECTED_WAVE = { line: 1.88, rainbow: 1.53, heart: 3.28, infinity: 4.65, 'treble-clef': 3.07, spiral: 6.82, flower: 4.85 };
const WAVE_TIME_TOL = 0.1;
const FALL_TOL = 0.02, SIM_DT = 1 / 60, WAVE_STEP_TOL = SIM_DT;   // ±2% per tile; one 1/60 s step per hop
/* 2026-10-28: 12.5 → 17.25. At the common push 12.5 rad/s the measured
   maximum on bends > 22° is 15.0 tiles/s (treble clef and flower, every frame
   mode) — 4 steps per hop; 17.25 = 15.0 × 1.15. Still an upper bound: 5 steps
   per hop would be 20 tiles/s and fails. (Preset L 9.5: 12.0 clef / flower.) */
const SHARP_MAX_RATE = 17.25;  // tiles/s, upper bound for bends > 22°
/* [label, from°, to°, compared across paths] */
const TURN_CLASSES = [['straight <2°', 0, 2, true], ['bend 6–12°', 6, 12, true], ['bend 12–22°', 12, 22, true], ['bend >22°', 22, 180, false]];
function speedProfile(kind) {
  const s = scene(kind); s.run(0.3);
  const { ds, n, chain } = s, topo = chain.topology;
  let step = 0; const trig = new Array(n).fill(null), hist = ds.map(() => []);
  /* Early contact: the angle at which a tile first touches any paired tile
     OTHER than the one that knocked it over (its successor, or a tile
     pushing it sideways). Contact = the chain's own body separation ≤ 0.01 mm. */
  const trigBy = new Array(n).fill(null), touchDeg = new Array(n).fill(Infinity), touchEnd = new Array(n).fill(null);
  const touching = (i, j) => chain._separation(ds[i], ds[j]) <= 1e-5;   // 0.01 mm
  const hitter = (i) => { let best = null, ang = -1; for (const pr of chain.pairsOf[i]) { const j = pr.a === i ? pr.b : pr.a; if (ds[j].state !== 'idle' && touching(i, j) && ds[j].fall.angle > ang) { ang = ds[j].fall.angle; best = j; } } return best; };
  ds.forEach((d, i) => {
    const f = d.fall, orig = f.startFall.bind(f);
    f.startFall = (imp) => { const was = f.state, r = orig(imp); if (was === 'idle' && f.state === 'falling' && trig[i] === null) { trig[i] = step; trigBy[i] = hitter(i); } return r; };
  });
  const update = chain.update.bind(chain);
  chain.update = (dt) => {
    update(dt); step++;
    for (let i = 0; i < n; i++) {
      if (trig[i] === null) continue;
      const a = ds[i].fall.angle, before = hist[i].length ? hist[i][hist[i].length - 1][1] : 0;
      if (hist[i].length < 120) hist[i].push([step, a]);
      /* checked in every step that STARTED below 15°, so a contact in the
         step that carries the tile past 15° counts too; recorded as the
         angle the tile had at the start of that step */
      if (touchDeg[i] === Infinity && before < 15 * Math.PI / 180) for (const pr of chain.pairsOf[i]) { const j = pr.a === i ? pr.b : pr.a; if (j !== trigBy[i] && touching(i, j)) { touchDeg[i] = before * 180 / Math.PI; touchEnd[i] = a * 180 / Math.PI; break; } }
    }
  };
  s.resetCounters(); const hit = s.click(0); s.run(0.05); s.settle();
  const at = (i, deg) => { const th = deg * Math.PI / 180; let pa = 0, ps = trig[i]; for (const [st, a] of hist[i]) { if (a >= th) return (ps + (th - pa) / Math.max(a - pa, 1e-9) * (st - ps) - trig[i]) * SIM_DT; pa = a; ps = st; } return null; };
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const knocked = [...Array(n).keys()].filter((i) => i !== hit && trig[i] !== null);
  /* a tile is timed to an angle only if nothing but its own trigger touched it before that angle */
  const clean10 = knocked.filter((i) => touchDeg[i] >= 10), clean15 = knocked.filter((i) => touchDeg[i] >= 15);
  const early = knocked.filter((i) => touchDeg[i] < 15).map((i) => ({ i, deg: touchDeg[i], end: touchEnd[i], by: trigBy[i] }));
  const t10s = clean10.map((i) => at(i, 10)).filter((v) => v !== null), t15s = clean15.map((i) => at(i, 15)).filter((v) => v !== null);
  const tileT = knocked.map((i) => [i, touchDeg[i] >= 10 ? at(i, 10) : null, touchDeg[i] >= 15 ? at(i, 15) : null]);
  const t10 = mean(t10s), t15 = mean(t15s);
  const t30 = mean(knocked.map((i) => at(i, 30)).filter((v) => v !== null));
  /* hops along the topology from the clicked tile */
  const nexts = (i) => [topo.neighbors(i).next, ...(topo.loopEdges || []).filter((e) => e.from === i).map((e) => e.to)].filter((v) => v !== null && v !== undefined);
  const depth = new Array(n).fill(-1), parent = new Array(n).fill(-1), viaSplit = new Array(n).fill(false);
  if (hit !== null) { depth[hit] = 0; const q = [hit]; while (q.length) { const u = q.shift(); for (const v of nexts(u)) if (depth[v] < 0) { depth[v] = depth[u] + 1; parent[v] = u; viaSplit[v] = topo.neighbors(u).next !== v; q.push(v); } } }
  const turnDeg = (a, b) => { let d = ds[b].root.rotation.y - ds[a].root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); return Math.abs(d) * 180 / Math.PI; };
  const cls = (deg) => TURN_CLASSES.findIndex(([, lo, hi]) => deg >= lo && deg < hi);
  const hops = TURN_CLASSES.map(() => []);
  for (let i = 0; i < n; i++) {
    const p = parent[i]; if (p < 0 || depth[i] < 6 || viaSplit[i] || trig[i] === null || trig[p] === null || parent[p] < 0) continue;
    const c = cls(turnDeg(p, i)); if (c < 0 || cls(turnDeg(parent[p], p)) !== c) continue;
    hops[c].push({ dt: (trig[i] - trig[p]) * SIM_DT, turn: turnDeg(p, i) });
  }
  const wave = hops.map((h) => (h.length >= 5 ? { n: h.length, rate: h.length / h.reduce((x, y) => x + y.dt, 0), hop: h.reduce((x, y) => x + y.dt, 0) / h.length, hops: h } : null));
  if (process.env.SPEED_DUMP) console.error(kind, JSON.stringify(hops.map((h) => h.map((x) => [+x.turn.toFixed(1), Math.round(x.dt * 60)]))));
  const total = Math.max(...trig.filter((t) => t !== null)) * SIM_DT;
  const out = { kind, ok: hit === 0 && clean(s), t10, t15, t10s, t15s, tileT, early, t30, wave, total, summary: summary(s) };
  s.destroy();
  return out;
}
/* Paths are compared with the paths that get the SAME push: the common push,
   or a path's own (PATH_MIN_PUSH: the spiral, 2026-10-27), which is then
   held to the same rules against its own mean. */
const pushOf = (kind) => (PATH_MIN_PUSH || {})[kind] || 'common';
function speedChecks(kinds) {
  const prof = kinds.map(speedProfile);
  for (const g of new Set(prof.map((p) => pushOf(p.kind)))) speedGroup(prof.filter((p) => pushOf(p.kind) === g), g);
  /* Every path's whole wave at the common push (EXPECTED_WAVE). */
  for (const p of prof) {
    const want = EXPECTED_WAVE[p.kind];
    record(p.kind, 'speed: whole wave at the common push', want !== undefined && Math.abs(p.total - want) <= WAVE_TIME_TOL,
      `whole wave ${p.total.toFixed(2)} s (expected ${want} ± ${WAVE_TIME_TOL})`);
  }
}
function speedGroup(prof, group) {
  const all10 = prof.flatMap((p) => p.t10s), all15 = prof.flatMap((p) => p.t15s);
  const m10 = all10.reduce((x, y) => x + y, 0) / all10.length, m15 = all15.reduce((x, y) => x + y, 0) / all15.length;
  const m30 = prof.reduce((x, p) => x + p.t30, 0) / prof.length;
  const classHop = TURN_CLASSES.map((_, c) => { const r = prof.map((p) => p.wave[c]).filter(Boolean); return r.length ? r.reduce((x, w) => x + w.hop, 0) / r.length : null; });
  const pct = (v, m) => `${v >= m ? '+' : ''}${((v / m - 1) * 100).toFixed(1)}%`;
  const range = (a) => [Math.min(...a), Math.max(...a)];
  for (const p of prof) {
    const [lo10, hi10] = range(p.t10s), [lo15, hi15] = range(p.t15s);
    const ok10 = lo10 >= m10 * (1 - FALL_TOL) && hi10 <= m10 * (1 + FALL_TOL);
    const ok15 = lo15 >= m15 * (1 - FALL_TOL) && hi15 <= m15 * (1 + FALL_TOL);
    const off = p.tileT.filter(([, a, b]) => (a !== null && Math.abs(a / m10 - 1) > FALL_TOL) || (b !== null && Math.abs(b / m15 - 1) > FALL_TOL)).map(([i, a, b]) => `${i} (${(a * 1000).toFixed(1)}/${(b * 1000).toFixed(1)} ms)`);
    const known = new Set(EARLY_CONTACT_KNOWN[p.kind] || []);
    const unknown = p.early.filter((e) => !known.has(e.i));
    const earlyTxt = p.early.length ? `; excluded (touched early): ${p.early.map((e) => `${e.i} (contact between ${e.deg.toFixed(1)}° and ${e.end.toFixed(1)}°)`).join(', ')}` : '';
    record(p.kind, 'speed: every tile to 10° and 15° of fall (±2%)', p.ok && ok10 && ok15 && unknown.length === 0,
      `t10 ${(lo10 * 1000).toFixed(1)}–${(hi10 * 1000).toFixed(1)} ms (${pct(lo10, m10)} … ${pct(hi10, m10)}), t15 ${(lo15 * 1000).toFixed(1)}–${(hi15 * 1000).toFixed(1)} ms (${pct(lo15, m15)} … ${pct(hi15, m15)}); t30 ${(p.t30 * 1000).toFixed(1)} ms (${pct(p.t30, m30)}, reported only); whole wave ${p.total.toFixed(2)} s; ${p.summary}${earlyTxt}${unknown.length ? ` — NOT IN THE KNOWN SET: ${unknown.map((e) => e.i).join(', ')}` : ''}${off.length ? `; outside ±2%: ${off.slice(0, 8).join(', ')}` : ''}`);
    const parts = [];
    let okW = true;
    TURN_CLASSES.forEach(([name, , , cross], c) => {
      const w = p.wave[c]; if (!w) return;
      if (cross) {
        const d = (w.hop - classHop[c]) / SIM_DT;
        parts.push(`${name} ${w.rate.toFixed(2)} t/s n${w.n} (${d >= 0 ? '+' : ''}${d.toFixed(2)} step)`);
        okW = okW && Math.abs(w.hop - classHop[c]) <= WAVE_STEP_TOL + 1e-9;
      } else {
        parts.push(`${name} ${w.rate.toFixed(2)} t/s n${w.n} (≤ ${SHARP_MAX_RATE})`);
        okW = okW && w.rate <= SHARP_MAX_RATE;
      }
    });
    /* never slower on a sharper turn, over the bands this path has */
    const rates = p.wave.filter(Boolean).map((w) => w.rate);
    const mono = rates.every((r, k) => k === 0 || r >= rates[k - 1] - 1e-9);
    okW = okW && mono;
    parts.push(mono ? 'never slower on a sharper turn' : 'SLOWER on a sharper turn');
    record(p.kind, 'speed: wave per curvature band (≤1 step; >22° bounded)', okW, parts.join(', ') || 'no stretch long enough');
  }
}

/* ── run ──────────────────────────────────────────────────────────────── */
const which = process.argv[2] || 'heart';
const kinds = which === 'all' ? PATHS : [which];
for (const k of kinds) { standardChecks(k); markerChecks(k); hintTileCheck(k); zoneChecks(k); cameraChecks(k); resetPillChecks(k); audioChecks(k); if (k === 'heart') { heartChecks(); heartAudioChecks(); } if (k === 'flower') flowerChecks(); if (k === 'treble-clef') clefChecks(); if (k === 'spiral') spiralChecks(); }
/* Speed is compared ACROSS paths: a single-path run is measured against the line. */
speedChecks(which === 'all' ? PATHS : [...new Set([which, 'line'])]);
{ const gs = CHEVRON_GAPS.map(([, g]) => g), spread = gs.length ? Math.max(...gs) - Math.min(...gs) : 0;
  record('all', 'M chevron gap above the hint tile the same on every path', gs.length > 0 && spread < 0.0001,
    `${gs.length} paths, ${(Math.min(...gs) * 1000).toFixed(2)}…${(Math.max(...gs) * 1000).toFixed(2)} mm at scale 1`); }
{ const es = ELEVATIONS.map(([, , e]) => e), spread = Math.max(...es) - Math.min(...es);
  record('all', 'C same elevation on every path and viewport', spread < 0.01 && Math.abs(es[0] - CAMERA_ELEVATION) < 0.05,
    `${ELEVATIONS.length} views, ${Math.min(...es).toFixed(3)}°…${Math.max(...es).toFixed(3)}°`); }

let fails = 0;
console.log(JITTER ? `domino regression — jittered frame times (${JITTER})` : `domino regression — ${FPS} fps fixed frame time`);
for (const r of results) {
  if (!r.ok) fails++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.kind.padEnd(12)} ${r.name.padEnd(56)} ${r.info}`);
}
console.log(`${results.length - fails}/${results.length} passed`);
process.exit(fails ? 1 : 0);
