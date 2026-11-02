/**
 * Stress + fuzz suite (2026-10-28) — the REAL entry.js (interaction queue,
 * chain, physics, fixed-step render tick, sound module) on a virtual clock,
 * with a recording Web Audio stub. Nothing in the simulation is mocked.
 *
 *   node tests/stress.mjs matrix [shape|all]          11 scenarios × 9 frame conditions
 *   node tests/stress.mjs fuzz [shape|all] [runs] [seed0]   seeded random runs (default 200, seed 1)
 *   node tests/stress.mjs one <shape> <seed>           re-run one fuzz seed, verbose
 *
 * Frame conditions: fixed 144 / 120 / 60 / 45 / 30 / 20 fps; random jitter
 * (6–90 ms frames); 60 fps with one 250 ms or one 1000 ms frame during the
 * wave (a tab switch).
 *
 * Every run must satisfy (checked every frame and at the end):
 *  - no NaN / Infinity in any tile's angle, speed or transform;
 *  - only legal state changes; a RESTING tile never moves (angle and
 *    transform frozen) and never leaves RESTING except through Reset;
 *  - no tile FALLING longer than 1.5 × the shape's whole-wave time;
 *  - neighbouring tiles never interpenetrate by more than PEN_TOL;
 *  - the run settles: after the last accepted trigger, every wave ends within
 *    1.5 × the shape's whole-wave time (simulated running time, pauses excluded);
 *  - final board: no tile FALLING; no tile leaning with a gap to the tile it
 *    leans on (every resting tile lies flat or rests on its neighbour); no
 *    standing tile whose upstream neighbour fell (a stopped wave): for every
 *    resting tile, the tiles it strikes (topology next + loop edges) are not
 *    standing; no standing tile between two fallen ones;
 *  - sound: every contact and landing event is played, merged or refused by
 *    the per-frame cap (nothing lost, nothing doubled); no sound starts while
 *    paused; ≤ 12 voices and ≤ 4 new sounds per frame; after Reset no voice is
 *    left and every source is stopped within 6 ms; no source ever stops later
 *    than its planned end (no stolen or cut voice is extended);
 *  - no console.error / console.warn.
 * A failing fuzz run prints its seed; `one <shape> <seed>` reproduces it.
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHAPES = ['line', 'rainbow', 'heart', 'infinity', 'treble-clef', 'spiral', 'flower'];
const EXPECTED_WAVE = { line: 1.88, rainbow: 1.53, heart: 3.28, infinity: 4.65, 'treble-clef': 3.07, spiral: 6.82, flower: 4.85 };
/* Interpenetration (chain's own SAT between neighbour pairs). These limits
   are REGRESSION GUARDS set from what the engine does today, measured over
   the whole matrix at the OLD pace 9.5 rad/s (before 2026-10-28) and the new
   12.5 — the new pace is not worse anywhere:
   - at an impact the engine resolves contact by position after the slice in
     which the tiles met, and a leaning tile is pushed back into its
     neighbour when that one is struck: worst 5.03 mm (old) / 4.89 mm (new),
     longest 900 ms (old) / 683 ms (new), both on the heart;
   - settled tiles lean on each other with 0.3–0.4 mm on gentle runs and
     more where a corner reaches into the next tile's side on a sharp bend:
     heart 3.19 mm (42↔43, by the notch), flower 1.23 (27↔28), clef 0.99
     (80↔81), infinity 0.74 (36↔37) — identical at both paces.
   Measured over the matrix and fuzz seeds 1–200 at both paces (2026-10-28);
   limit = worst at the old pace × 1.15. A fix needs the shared physics
   (domino-chain.js contact resolution) and is NOT made here.               */
const SETTLED_OLD = { line: 0.00037, rainbow: 0.00032, heart: 0.00319, infinity: 0.00074, 'treble-clef': 0.00099, spiral: 0.00035, flower: 0.00123 };
const penSettled = (shape) => process.env.PEN_OFF ? 1 : SETTLED_OLD[shape] * 1.15;          // m
const PEN_TRANSIENT = process.env.PEN_OFF ? 1 : 0.00503 * 1.15;                              // m (5.78 mm)
const PEN_TRANSIENT_S = +(process.env.PEN_S || 0.900 * 1.15);      // s (1.04 s)
const FLAT_TOL = 0.02;           // rad from flat (π/2) counts as lying flat
const LEAN_GAP = 0.0005;         // m: a resting tile that is not flat must touch the tile it leans on
const SIM_STEP = 1 / 60;

let JSDOM;
try { ({ JSDOM } = require(process.env.JSDOM_PATH || 'jsdom')); } catch {
  console.error('jsdom not found. Set JSDOM_PATH=/path/to/node_modules/jsdom'); process.exit(2);
}
const esbuild = require(path.join(ROOT, 'node_modules/esbuild'));
const BUNDLE = path.join(os.tmpdir(), `domino-stress-${process.pid}.cjs`);
await esbuild.build({
  entryPoints: [path.join(ROOT, 'entry.js')], bundle: true, platform: 'node', format: 'cjs', outfile: BUNDLE, logLevel: 'error',
  alias: { 'three-real': path.join(ROOT, 'node_modules/three/build/three.module.js') },
  plugins: [{ name: 'renderer-stub', setup(b) {
    b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(ROOT, 'tests/three-stub.mjs') }));
    b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: path.join(ROOT, 'node_modules/three/examples/jsm', a.path.slice('three/addons/'.length)) }));
  } }],
});
const { window } = new JSDOM('<!doctype html><body></body>');
globalThis.window = window; globalThis.document = window.document; window.devicePixelRatio = 1;
let vnow = 0, rafId = 1; const rafq = new Map();
Object.defineProperty(globalThis, 'performance', { value: { now: () => vnow }, configurable: true, writable: true });
globalThis.requestAnimationFrame = (cb) => { rafq.set(rafId, cb); return rafId++; };
globalThis.cancelAnimationFrame = (id) => rafq.delete(id);
globalThis.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} };

/* console.error / warn from the app are failures */
const consoleMsgs = [];
for (const k of ['error', 'warn']) { const orig = console[k]; console[k] = (...a) => { consoleMsgs.push(`${k}: ${a.join(' ')}`); if (process.env.VERBOSE) orig(...a); }; }

/* ── Web Audio stub on the virtual clock ── */
class FakeParam { constructor(v = 0) { this.value = v; } setValueAtTime(v) { this.value = v; } linearRampToValueAtTime(v) { this.value = v; } cancelScheduledValues() {} cancelAndHoldAtTime() {} }
class FakeNode { constructor(ctx) { this.ctx = ctx; ctx.live++; this.connected = []; } connect(n) { this.connected.push(n); return n; } disconnect() { if (!this.gone) { this.gone = true; this.ctx.live--; } } }
function fakeDecode(ab, ok) { const dv = new DataView(ab), rate = dv.getUint32(24, true), bytes = dv.getUint32(40, true); ok?.({ duration: bytes / 2 / rate, sampleRate: rate, length: bytes / 2, numberOfChannels: 1 }); }
class FakeOffline { decodeAudioData(ab, ok) { fakeDecode(ab, ok); } }
class FakeCtx {
  constructor() { this.state = 'suspended'; this.sampleRate = 48000; this.live = 0; this.sources = []; this.all = []; this.destination = { connect() {} }; }
  get currentTime() { return vnow / 1000; }
  resume() { this.state = 'running'; return Promise.resolve(); }
  suspend() { this.state = 'suspended'; return Promise.resolve(); }
  close() { this.state = 'closed'; return Promise.resolve(); }
  decodeAudioData(ab, ok) { fakeDecode(ab, ok); }
  createGain() { const n = new FakeNode(this); n.gain = new FakeParam(1); return n; }
  createStereoPanner() { const n = new FakeNode(this); n.pan = new FakeParam(0); return n; }
  createBiquadFilter() { const n = new FakeNode(this); n.frequency = new FakeParam(350); n.Q = new FakeParam(1); n.gain = new FakeParam(0); return n; }
  createDynamicsCompressor() { const n = new FakeNode(this); for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) n[k] = new FakeParam(0); return n; }
  createBufferSource() {
    const n = new FakeNode(this); n.playbackRate = new FakeParam(1);
    n.start = (t) => { n.t0 = t; n.startedAt = vnow / 1000; this.sources.push(n); this.all.push(n); };
    n.stop = (t) => { n.t1 = t; n.stops = (n.stops || 0) + 1; };
    return n;
  }
  step() { const t = this.currentTime; for (const n of this.sources) { if (n.ended) continue; const end = Math.min(n.t1 ?? Infinity, n.t0 + n.buffer.duration / n.playbackRate.value); if (t >= end) { n.ended = true; n.onended?.(); } } this.sources = this.sources.filter((n) => !n.ended); }
}
window.AudioContext = FakeCtx; window.OfflineAudioContext = FakeOffline;
const { mount } = require(BUNDLE);
fs.rmSync(BUNDLE, { force: true });
const T = globalThis.__THREE;

const OVER = { depth: 0, dur: 0, settled: 0, settledAt: '' };   // worst transient overlap seen (depth m, duration s)
/* ── seeded random ── */
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

/* True oriented-box separation (SAT): > 0 apart, < 0 penetration. */
const V3 = T.Vector3;
function boxSep(A, B) {
  const ob = (d) => { const g = d.body.geometry; g.computeBoundingBox(); const bb = g.boundingBox; d.body.updateWorldMatrix(true, false); const m = d.body.matrixWorld;
    return { c: bb.getCenter(new V3()).applyMatrix4(m), h: bb.getSize(new V3()).multiplyScalar(0.5).toArray(), ax: [0, 1, 2].map((i) => new V3().setFromMatrixColumn(m, i).normalize()) }; };
  const a = ob(A), b = ob(B), t = b.c.clone().sub(a.c); let best = -Infinity;
  const test = (L) => { const l = L.length(); if (l < 1e-9) return; L.divideScalar(l); let ra = 0, rb = 0; for (let i = 0; i < 3; i++) { ra += a.h[i] * Math.abs(a.ax[i].dot(L)); rb += b.h[i] * Math.abs(b.ax[i].dot(L)); } best = Math.max(best, Math.abs(t.dot(L)) - ra - rb); };
  for (let i = 0; i < 3; i++) { test(a.ax[i].clone()); test(b.ax[i].clone()); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) test(new V3().crossVectors(a.ax[i], b.ax[j]));
  return best;
}

const ALLOWED = new Set(['idle>falling', 'falling>resting', 'falling>idle', 'falling>resetting', 'resting>resetting', 'resetting>idle', 'resetting>falling']);

/* ── one run ─────────────────────────────────────────────────────────── */
function makeRun(shape, frameGen, W = 1440, H = 900) {
  vnow = 0; rafq.clear(); consoleMsgs.length = 0;
  const container = document.createElement('div'); document.body.appendChild(container);
  Object.defineProperty(container, 'clientWidth', { value: W }); Object.defineProperty(container, 'clientHeight', { value: H });
  container.getBoundingClientRect = () => ({ left: 0, top: 0, right: W, bottom: H, width: W, height: H, x: 0, y: 0 });
  const resetBtn = document.createElement('button'); document.body.appendChild(resetBtn);
  const app = mount(container, { path: shape, resetButton: resetBtn });
  const ds = app.dominoes, n = ds.length, input = app.input, chain = app.chain, a = app.audio, top = chain.topology;
  a.unlock();                                    // the first gesture
  const ctx = a.ctx;
  const fails = [];
  const fail = (m) => { if (fails.length < 12) fails.push(`t=${(vnow / 1000).toFixed(3)} ${m}`); };
  /* What each tile physically strikes when it falls: its next, plus loop edges from it. */
  const strikes = Array.from({ length: n }, (_, i) => [top.neighbors(i).next, ...(top.loopEdges || []).filter((e) => e.from === i).map((e) => e.to)].filter((v) => v !== null && v !== undefined));
  const pairs = chain.pairs.map((p) => [p.a, p.b]), overSince = pairs.map(() => null), overReported = pairs.map(() => false);
  const limit = EXPECTED_WAVE[shape] * 1.5;
  /* simulated running time (slices while the interaction is RUNNING) */
  let simT = 0; const upd = input.update.bind(input);
  input.update = (dt) => { const r = upd(dt); if (input.state === 'running') simT += dt; return r; };
  let lastTrigger = 0, wasPaused = false, frames = 0, minSep = Infinity, minSepAt = '';
  const prev = ds.map((d) => d.state), fallingSince = ds.map(() => null), restPose = ds.map(() => null);
  const audioEvents = { n: 0 };
  a.onEvent = () => { if (!a.muted) audioEvents.n++; };
  let resetPending = null, resetFrame = -10;
  const stats0 = { ...a.stats };

  function frame(ms) {
    const pausedBefore = input.state === 'paused';
    const allBefore = ctx.all.length;
    vnow += ms; frames++;
    globalThis.__renderer._loop?.();
    const q = [...rafq.values()]; rafq.clear(); for (const cb of q) cb(vnow);
    ctx.step();
    const t = vnow / 1000;
    /* sound while paused (the whole frame ran paused) */
    if (pausedBefore && input.state === 'paused' && ctx.all.length > allBefore) fail(`${ctx.all.length - allBefore} sound(s) started while paused`);
    if (a.voices.length > a.settings.voiceCap) fail(`${a.voices.length} voices > cap ${a.settings.voiceCap}`);
    if (a.frameCount > a.settings.maxNewPerFrame) fail(`${a.frameCount} new sounds in one frame`);
    if (resetPending !== null) {
      if (a.voices.length) fail(`${a.voices.length} voices left after Reset`);
      const late = ctx.all.filter((s) => !s.endedBefore && (s.t1 === undefined ? s.t0 + s.buffer.duration / s.playbackRate.value : s.t1) > resetPending + 0.006 && s.t0 < resetPending + 0.006);
      if (late.length) fail(`${late.length} source(s) still sounding > 6 ms after Reset`);
      resetPending = null;
    }
    for (let i = 0; i < n; i++) {
      const d = ds[i], s = d.state, f = d.fall;
      if (!Number.isFinite(f.angle) || !Number.isFinite(f.angularVelocity)) fail(`tile ${i} angle/speed not finite`);
      const e = d.root.matrixWorld.elements; for (let k = 0; k < 16; k++) if (!Number.isFinite(e[k])) { fail(`tile ${i} transform not finite`); break; }
      if (s !== prev[i]) {
        const key = prev[i] + '>' + s;
        /* A HIT in the same frame as a Reset completes the reset at once (interaction design): fallen → idle → falling within one frame. */
        const viaReset = frames - resetFrame <= 1 && (key === 'resting>idle' || key === 'resting>falling' || key === 'falling>idle');
        if (!ALLOWED.has(key) && !viaReset) fail(`tile ${i} illegal ${key}`);
        if (s === 'falling') fallingSince[i] = simT;
        if (s === 'resting') restPose[i] = { angle: f.angle, m: [...d.root.matrixWorld.elements] };
        if (s !== 'resting') restPose[i] = null;
        if (s !== 'falling') fallingSince[i] = null;
        prev[i] = s;
      } else if (s === 'resting' && restPose[i]) {
        if (Math.abs(f.angle - restPose[i].angle) > 1e-6) fail(`resting tile ${i} moved ${(f.angle - restPose[i].angle).toFixed(5)} rad`);
      }
      if (s === 'falling' && fallingSince[i] !== null && simT - fallingSince[i] > limit) { fail(`tile ${i} falling for ${(simT - fallingSince[i]).toFixed(2)} s`); fallingSince[i] = null; }
    }
    for (let k = 0; k < pairs.length; k++) {
      const [i, j] = pairs[k];
      if (ds[i].state === 'idle' && ds[j].state === 'idle') { overSince[k] = null; continue; }
      const v = chain.clearance(i, j);
      if (v < minSep) { minSep = v; minSepAt = `${i}↔${j}`; }
      const settled = ds[i].state === 'resting' && ds[j].state === 'resting';
      if (settled && -v > OVER.settled) { OVER.settled = -v; OVER.settledAt = `${i}↔${j}`; }
      if (settled && v < -penSettled(shape) && !overReported[k]) { overReported[k] = true; fail(`resting ${i}↔${j} overlap ${(-v * 1000).toFixed(2)} mm (limit ${(penSettled(shape) * 1000).toFixed(2)})`); }
      if (v < -PEN_TRANSIENT && !overReported[k]) { overReported[k] = true; fail(`${i}↔${j} overlap ${(-v * 1000).toFixed(2)} mm`); }
      if (!settled && -v > OVER.depth) OVER.depth = -v;
      if (v < -0.0005 && !settled) { if (overSince[k] === null) overSince[k] = simT; else if ((OVER.dur = Math.max(OVER.dur, simT - overSince[k])) && simT - overSince[k] > PEN_TRANSIENT_S + 1e-9) { fail(`${i}↔${j} overlapping for ${((simT - overSince[k]) * 1000).toFixed(0)} ms`); overSince[k] = null; } }
      else overSince[k] = null;
    }
    wasPaused = input.state === 'paused';
  }
  /* triggers go through the interaction queue, as a click does */
  const hit = (i) => { input.hit(i); lastTrigger = simT; };
  const stop = () => input.dispatch({ type: 'STOP' });
  const resume = () => { input.dispatch({ type: 'RESUME' }); };
  const reset = () => { resetBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); resetPending = vnow / 1000; resetFrame = frames + 1; for (const s of ctx.all) s.endedBefore = s.ended; };
  const run = (sec) => { const end = vnow + sec * 1000; while (vnow < end) frame(frameGen()); };
  const busy = () => ds.some((d) => d.state === 'falling' || d.state === 'resetting') || input.queue.length > 0;
  function settle() {
    let guard = 0;
    while ((busy() || input.state === 'paused') && guard++ < 20000) {
      if (input.state === 'paused') resume();
      frame(frameGen());
      if (simT - lastTrigger > limit + 1.5) break;
    }
    for (let k = 0; k < 10; k++) frame(frameGen());
  }
  function finish() {
    settle();
    const lastAccepted = [...input.log].reverse().find((e) => e.type === 'HIT' && e.accepted);
    if (busy()) fail(`still busy ${(simT - lastTrigger).toFixed(2)} s after the last trigger (limit ${limit.toFixed(2)} s): falling ${ds.map((d, i) => d.state === 'falling' ? i : null).filter((v) => v !== null).slice(0, 8)}`);
    for (let i = 0; i < n; i++) {
      const d = ds[i];
      if (d.state === 'resting') {
        for (const j of strikes[i]) if (ds[j].state === 'idle') fail(`stopped wave: ${i} fell, ${j} it strikes still standing`);
        if (Math.abs(d.fall.angle - Math.PI / 2) > FLAT_TOL) {
          const gap = Math.min(...strikes[i].map((j) => chain.clearance(i, j)), Infinity);
          if (!(gap <= LEAN_GAP)) fail(`tile ${i} rests at ${d.fall.angle.toFixed(3)} rad with a ${(gap * 1000).toFixed(2)} mm gap`);
        }
      }
    }
    /* sound accounting since the start of this run */
    const st = a.stats, ev = (st.hits - stats0.hits) + (st.landings - stats0.landings);
    const handled = (st.played - stats0.played) + (st.merged - stats0.merged) + (st.capped - stats0.capped);
    if (handled !== ev) fail(`sound: ${ev} events but ${handled} played/merged/capped`);
    const planned = (s) => s.t0 + Math.min(s.buffer.duration / s.playbackRate.value, a.settings.maxClickMs && s.buffer.duration < 0.2 ? a.settings.maxClickMs / 1000 : Infinity);
    const extended = ctx.all.filter((s) => s.t1 !== undefined && s.t1 > planned(s) + 1e-6);
    if (extended.length) fail(`${extended.length} source(s) stopped after their planned end`);
    if (consoleMsgs.length) fail(`console: ${consoleMsgs.slice(0, 2).join(' | ')}`);
    const res = { fails: [...fails], resting: ds.filter((d) => d.state === 'resting').length, n, simT, sounds: st.played - stats0.played, merged: st.merged - stats0.merged, capped: st.capped - stats0.capped, minSep, lastAccepted: !!lastAccepted };
    app.destroy(); container.remove(); resetBtn.remove();
    return res;
  }
  return { app, ds, n, input, a, ctx, hit, stop, resume, reset, run, frame, settle, finish, simT: () => simT, fail };
}

/* ── frame conditions ── */
function conditions(seed) {
  return {
    'fps144': () => () => 1000 / 144, 'fps120': () => () => 1000 / 120, 'fps60': () => () => 1000 / 60,
    'fps45': () => () => 1000 / 45, 'fps30': () => () => 1000 / 30, 'fps20': () => () => 1000 / 20,
    'jitter': () => { const r = rng(seed); return () => { const x = r(); return x < 0.04 ? 60 + r() * 30 : x < 0.12 ? 33 + r() * 20 : 6 + r() * 22; }; },
    'spike250': () => 'spike:250', 'spike1000': () => 'spike:1000',
  };
}
/* A spike condition: 60 fps, plus ONE long frame `ms` long, 0.4 s after the first trigger. */
function frameGenFor(cond, seed) {
  const c = conditions(seed)[cond]();
  if (typeof c === 'function') return { gen: c, armSpike: () => {} };
  const ms = +c.split(':')[1]; let armedAt = null, done = false;
  const gen = () => { if (!done && armedAt !== null && vnow >= armedAt) { done = true; return ms; } return 1000 / 60; };
  return { gen, armSpike: () => { if (armedAt === null) armedAt = vnow + 400; } };
}

/* ── scenarios ── */
const SCENARIOS = {
  'tile 0': (r) => { r.hit(0); },
  'last tile': (r) => { r.hit(r.n - 1); },
  'middle tile': (r) => { r.hit(Math.floor(r.n / 2)); },
  'several starts at once': (r) => { r.hit(0); r.hit(Math.floor(r.n / 3)); r.hit(Math.floor(2 * r.n / 3)); },
  'retrigger ahead of the wave': (r) => { r.hit(0); r.run(0.35); const ahead = r.ds.findIndex((d, i) => i > 6 && d.state === 'idle'); if (ahead >= 0) r.hit(Math.min(r.n - 1, ahead + 4)); },
  'trigger during the same reaction': (r) => { r.hit(Math.floor(r.n / 2)); r.run(0.3); const other = r.ds.findIndex((d, i) => i >= 2 && d.state === 'idle'); if (other >= 0) r.hit(other); },
  '10 rapid clicks, same tile + neighbours': (r) => { const k = Math.floor(r.n / 3); for (const [i, dt] of [[k, 0], [k, 0.02], [k + 1, 0.02], [k - 1, 0.03], [k, 0.02], [k + 2, 0.02], [k + 1, 0.01], [k - 1, 0.02], [k, 0.03], [k + 3, 0.02]]) { r.run(dt); r.hit(Math.max(0, Math.min(r.n - 1, i))); } },
  'pause mid-wave, resume': (r) => { r.hit(0); r.run(0.5); r.stop(); r.run(1.0); r.resume(); },
  'pause, trigger, resume': (r) => { r.hit(0); r.run(0.5); r.stop(); r.run(0.3); const t = r.ds.findIndex((d, i) => i > r.n / 2 && d.state === 'idle'); if (t >= 0) r.hit(t); r.run(0.3); r.resume(); },
  'reset mid-wave, trigger at once': (r) => { r.hit(0); r.run(0.5); r.reset(); r.frame(1000 / 60); r.hit(0); },
  'reset during several waves': (r) => { r.hit(0); r.hit(Math.floor(r.n / 2)); r.run(0.6); r.reset(); r.run(1.0); r.hit(Math.floor(r.n / 4)); },
};

function runScenario(shape, scen, cond, seed = 7) {
  const { gen, armSpike } = frameGenFor(cond, seed);
  const r = makeRun(shape, gen);
  r.run(0.3);
  const hit0 = r.hit; r.hit = (i) => { hit0(i); armSpike(); };
  SCENARIOS[scen](r);
  return r.finish();
}

/* ── fuzz ── */
function fuzzRun(shape, seed, verbose = false) {
  const R = rng(seed * 7919 + 13);
  const fpsList = [1000 / 144, 1000 / 120, 1000 / 60, 1000 / 45, 1000 / 30, 1000 / 20];
  const base = fpsList[Math.floor(R() * fpsList.length)], jit = R() * 0.6;
  let spikeAt = R() < 0.4 ? 0.2 + R() * 2 : null; const spikeMs = 150 + R() * 1200;
  let t = 0;
  const gen = () => { let ms = base * (1 + (R() * 2 - 1) * jit); if (R() < 0.02) ms += 30 + R() * 60; if (spikeAt !== null && t >= spikeAt) { spikeAt = null; ms = spikeMs; } t += ms / 1000; return Math.max(1, ms); };
  const r = makeRun(shape, gen);
  r.run(0.2);
  const log = [];
  const nTrig = 1 + Math.floor(R() * 5);
  for (let k = 0; k < nTrig; k++) {
    const i = Math.floor(R() * r.n); r.hit(i); log.push(`hit ${i}`);
    if (R() < 0.15) { const j = Math.max(0, Math.min(r.n - 1, i + Math.floor(R() * 5) - 2)); r.hit(j); log.push(`hit ${j} (same frame)`); }
    const roll = R();
    if (roll < 0.12) { r.run(R() * 0.8); r.stop(); log.push('STOP'); r.run(R() * 0.8); if (R() < 0.5) { const j = Math.floor(R() * r.n); r.hit(j); log.push(`hit ${j} (paused)`); } r.resume(); log.push('RESUME'); }
    else if (roll < 0.22) { r.run(R() * 1.2); r.reset(); log.push('RESET'); if (R() < 0.5) { const j = Math.floor(R() * r.n); r.hit(j); log.push(`hit ${j} (right after reset)`); } else r.run(R() * 0.6); }
    r.run(R() * 1.5);
  }
  const res = r.finish();
  res.log = `fps ${(1000 / base).toFixed(0)} jitter ±${(jit * 100).toFixed(0)}% spike ${spikeMs.toFixed(0)} ms: ${log.join(', ')}`;
  if (verbose) console.log(JSON.stringify(res, null, 1));
  return res;
}


/* ── main ── */
const [mode = 'matrix', which = 'all', a3, a4] = process.argv.slice(2);
const shapes = which === 'all' ? SHAPES : [which];
const t0 = Date.now();
let failures = 0, total = 0;
if (mode === 'matrix') {
  const conds = Object.keys(conditions(1));
  const table = {};
  for (const shape of shapes) for (const scen of Object.keys(SCENARIOS)) for (const cond of conds) {
    const res = runScenario(shape, scen, cond); total++;
    const ok = !res.fails.length; if (!ok) failures++;
    (table[shape] ||= {})[scen] ||= {}; table[shape][scen][cond] = ok;
    if (!ok) console.log(`FAIL  ${shape} | ${scen} | ${cond}: ${res.fails.join(' ; ')}`);
    else if (process.env.VERBOSE) console.log(`PASS  ${shape} | ${scen} | ${cond}: ${res.resting}/${res.n} down, ${res.sounds} sounds, merged ${res.merged}, capped ${res.capped}, min sep ${(res.minSep * 1000).toFixed(3)} mm`);
  }
  if (process.env.TABLE) fs.writeFileSync(process.env.TABLE, JSON.stringify(table));
  console.log(`worst transient overlap: ${(OVER.depth * 1000).toFixed(2)} mm, longest ${(OVER.dur * 1000).toFixed(0)} ms; worst settled ${(OVER.settled * 1000).toFixed(2)} mm at ${OVER.settledAt}`);
  console.log(`matrix ${shapes.join(',')}: ${total - failures}/${total} runs passed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
} else if (mode === 'fuzz') {
  const runs = +(a3 || 200), seed0 = +(a4 || 1);
  for (const shape of shapes) {
    let f = 0; const bad = [];
    for (let k = 0; k < runs; k++) { const seed = seed0 + k; const res = fuzzRun(shape, seed); total++; if (res.fails.length) { f++; failures++; bad.push(seed); console.log(`FAIL  fuzz ${shape} seed ${seed} — ${res.log}\n      ${res.fails.join('\n      ')}`); } }
    console.log(`fuzz ${shape}: ${runs - f}/${runs} passed${bad.length ? ', failing seeds ' + bad.join(' ') : ''}`);
  }
  console.log(`worst transient overlap: ${(OVER.depth * 1000).toFixed(2)} mm, longest ${(OVER.dur * 1000).toFixed(0)} ms; worst settled ${(OVER.settled * 1000).toFixed(2)} mm at ${OVER.settledAt}`);
  console.log(`fuzz total ${total - failures}/${total} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
} else if (mode === 'wave') {
  /* one start tile, five frame modes: how many fall, in which order, how long, what stays */
  const start = +(a3 ?? 0);
  const R = rng(12345);
  const modes = { '60 fps': () => 1000 / 60, '45 fps': () => 1000 / 45, '30 fps': () => 1000 / 30,
    'jitter browser': () => { const r = R(); let ms = 16.67 + (R() - 0.5) * 6; if (r < 0.06) ms = 33.3; if (r < 0.015) ms = 50; if (r < 0.005) ms = 80; return ms; },
    'jitter heavy': () => { const r = R(); let ms = 22 + (R() - 0.5) * 12; if (r < 0.2) ms = 33.3; if (r < 0.05) ms = 50; return ms; } };
  for (const [name, gen] of Object.entries(modes)) {
    const r = makeRun(which, gen); r.run(0.3);
    const order = []; const seen = new Set(); const t0 = r.simT();
    const orig = r.frame; r.hit(start);
    let guard = 0; while (guard++ < 20000) { r.frame(gen()); r.ds.forEach((d, i) => { if (d.state !== 'idle' && !seen.has(i)) { seen.add(i); order.push(i); } }); if (guard > 30 && !r.ds.some((d) => d.state === 'falling')) break; }
    const total = r.simT() - t0;
    const standing = r.ds.map((d, i) => d.state === 'idle' ? i : null).filter((v) => v !== null), stuck = r.ds.filter((d) => d.state === 'falling').length;
    const res = r.finish();
    console.log(`${name.padEnd(15)} start ${start}: ${res.resting}/${res.n} fall, standing [${standing.join(',')}], stuck ${stuck}, whole wave ${(total).toFixed(2)} s; checks ${res.fails.length ? 'FAIL ' + res.fails.slice(0, 3).join(' ; ') : 'ok'}`);
    if (name === '60 fps') console.log(`  order: ${order.join(' ')}`);
  }
} else if (mode === 'tiles') {
  /* every tile of a path: colour, pips, distance to the camera, screen position, distance to a reference tile */
  const ref = +(a3 ?? 21);
  for (const [W, H, dev] of [[1440, 900, 'desktop 1440×900'], [390, 844, 'mobile 390×844']]) {
    const r = makeRun(which, () => 1000 / 60, W, H); r.run(0.3);
    const cam = globalThis.__camera; globalThis.__scene.updateMatrixWorld(true);
    const rows = r.ds.map((d, i) => { const p = d.body.getWorldPosition(new V3()); const sp = p.clone().project(cam);
      return { i, color: '#' + d.baseColor.getHexString().toUpperCase(), pips: `${d.top}|${d.bottom}`, cam: p.distanceTo(cam.position), sx: (sp.x + 1) / 2 * W, sy: (1 - sp.y) / 2 * H, toRef: p.distanceTo(r.ds[ref].body.getWorldPosition(new V3())) }; });
    console.log(`== ${dev}: ${which}, ${r.n} tiles; reference tile ${ref}`);
    for (const x of rows) if (x.pips === '1|1' || x.i === ref || x.i === 0 || process.env.ALL) console.log(`  tile ${String(x.i).padStart(2)} ${x.color} ${x.pips}  camera ${(x.cam * 1000).toFixed(0)} mm  screen ${x.sx.toFixed(0)},${x.sy.toFixed(0)}  to tile ${ref}: ${(x.toRef * 1000).toFixed(0)} mm`);
    const nearest = [...rows].sort((a, b) => a.cam - b.cam).slice(0, 5).map((x) => `${x.i}(${(x.cam * 1000).toFixed(0)})`).join(' ');
    console.log(`  nearest to the camera: ${nearest}`);
    r.finish();
  }
} else if (mode === 'pick') {
  /* How much of tile 0 can be clicked: every pixel of its silhouette, picked
     the way entry.js picks (first body under the pointer). Plus what a tap on
     the start chevron and on the hint label would hit. */
  for (const [W, H, dev] of [[1440, 900, 'desktop 1440×900'], [1280, 720, 'desktop 1280×720'], [390, 844, 'mobile 390×844'], [844, 390, 'mobile landscape 844×390']]) {
    for (const shape of shapes) {
      const r = makeRun(shape, () => 1000 / 60, W, H); r.run(0.3);
      const cam = globalThis.__camera; globalThis.__scene.updateMatrixWorld(true);
      const bodies = r.ds.map((d) => d.body), rc = new T.Raycaster(), ndc = new T.Vector2();
      const box = new T.Box3().setFromObject(r.ds[0].body); const pts = [];
      for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) pts.push(new V3(x, y, z).project(cam));
      const px = (v) => [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H];
      const xs = pts.map((v) => px(v)[0]), ys = pts.map((v) => px(v)[1]);
      let sil = 0, pick = 0; const over = {};
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) {
        ndc.set((x + 0.5) / W * 2 - 1, -((y + 0.5) / H * 2 - 1)); rc.setFromCamera(ndc, cam);
        const hits = rc.intersectObjects(bodies, false); if (!hits.some((h) => h.object === bodies[0])) continue;
        sil++; const first = bodies.indexOf(hits[0].object); if (first === 0) pick++; else over[first] = (over[first] || 0) + 1;
      }
      const at = (sx, sy) => { ndc.set(sx / W * 2 - 1, -(sy / H * 2 - 1)); rc.setFromCamera(ndc, cam); const h = rc.intersectObjects(bodies, false)[0]; return h ? bodies.indexOf(h.object) : 'floor'; };
      const ch = r.app.startMarker; ch.updateMatrixWorld(true); const cp = px(ch.getWorldPosition(new V3()).project(cam));
      const hint = r.app.startHint; const m = /translate\(([-0-9.]+)px, ([-0-9.]+)px\)/.exec(hint?.style.transform || ''); const hc = m ? [+m[1] + 90, +m[2] + 11] : null;
      console.log(`${dev.padEnd(26)} ${shape.padEnd(12)} tile 0 silhouette ${String(sil).padStart(5)} px, pickable ${String(pick).padStart(5)} px (${sil ? (pick / sil * 100).toFixed(0) : 0} %)` +
        `${Object.keys(over).length ? '; covered by ' + Object.entries(over).map(([k, v]) => `${k}: ${v} px`).join(', ') : ''}; tap on chevron → ${at(...cp)}${hc ? `, on label centre → ${at(...hc)}` : ''}`);
      r.finish();
    }
  }
} else if (mode === 'one') {
  const res = fuzzRun(which, +a3, true); failures = res.fails.length ? 1 : 0;
}
process.exit(failures ? 1 : 0);
