/**
 * Domino sound — real recorded dominoes, played from simulation events.
 *
 * This module knows nothing about physics. entry.js emits two events and
 * this module subscribes to them:
 *   onDominoHit({ index, impactSpeed, screenX, delay })   a falling tile
 *       touches its neighbour (the chain's own contact event, once per pair)
 *   onDominoLanded({ index, hadNeighbour, screenX, delay }) a tile comes to
 *       rest; hadNeighbour = it struck a neighbour on the way down
 * `delay` is the event's offset inside the current frame on the simulation's
 * fixed 1/60 s clock (k slices in), so the rhythm is the simulation's at any
 * frame rate; nothing is pre-scheduled as a sequence and there are no timers.
 *
 * Samples (domino-sounds/, embedded by tools/embed-sounds.mjs): 8 contact
 * clicks and one solo fall, decoded once at start-up with decodeAudioData
 * (on an OfflineAudioContext, so no audio context exists before a gesture).
 *
 *  - contact: a click from a shuffled bag (never the same twice in a row),
 *    playbackRate 0.94–1.06, gain 0.7–1.0 × impact speed, pan from the tile's
 *    screen x clamped to ±0.6;
 *  - landing after a contact: a random click at 35 % through a 2.5 kHz
 *    lowpass (duller than tile-on-tile);
 *  - landing with no neighbour struck (last tile, a lone tile): the solo fall.
 *
 * Many waves at once: at most 12 voices (the oldest is faded out), hits
 * within 6 ms of each other at the same place merge into one, at most 4 new
 * sounds per animation frame (a long frame after a tab switch never bursts).
 * Everything goes through one master gain and a gentle compressor.
 * Paused: no new sounds (playing clicks finish). Reset: all voices stop now.
 * Muted: nothing new plays; the AudioContext is only created by a gesture.
 */
import { SAMPLE_WAVS } from './domino-audio-samples.js';

/* ─── Settings — ask for adjustments by name ────────────────────────── */
export const AUDIO_SETTINGS = {
  masterGain: 0.5,           // everything, before the compressor
  rateMin: 0.94,             // playbackRate range per click
  rateMax: 1.06,
  gainMin: 0.7,              // random gain range per click …
  gainMax: 1.0,
  impactFloor: 0.6,          // … times this at impact speed 0, rising to 1 at full speed
  /* Fitted to the common pace (12.5 rad/s push, ≈ 30 contacts/s on the
     spiral, ≈ 33 ms apart) — the spiral fit chosen 2026-10-27, now for every
     shape (2026-10-28). */
  impactRef: 15.5,           // rad/s of the raw impact that counts as full speed (0 = the chain's 0–1 strength, full at 12 rad/s)
  hitGainDb: -2.3,           // every contact click
  maxClickMs: 60,            // clicks longer than this fade out at this length (0 = natural length; never the solo fall)
  clickFadeMs: 8,
  /* "Warmer" (owner's choice 2026-10-28 from the softer-sound test). */
  attackMs: 3,               // each click fades in over this long: rounds off the sharpest part of the knock
  clickLowpassHz: 5000,      // lowpass on every click (landings: the lower of this and landingLowpassHz)
  hitSet: 'soft',            // 'all' 8 clicks | 'soft' without the 3 sharpest (02, 03, 05)
  bodyFreqHz: 1200,          // peaking EQ on the mix ("wood") …
  bodyGainDb: 3,             // … this much
  bodyQ: 1,
  outputTrimDb: -1.1,        // after the compressor (keeps the loudness of before)
  panLimit: 0.6,             // stereo pan from the tile's screen x, clamped
  landingGain: 0.25,         // tile landing after it struck a neighbour …
  landingLowpassHz: 2500,    // … through a lowpass, so it is duller
  soloGain: 0.8,             // a tile that falls with no neighbour to hit
  voiceCap: 12,              // simultaneous voices; the oldest is faded out
  dropFadeMs: 8,
  mergeMs: 6,                // two hits closer than this …
  mergePan: 0.2,             // … and this close in pan play as one
  maxNewPerFrame: 4,         // new sounds per animation frame
  stopFadeMs: 5,             // Reset: fade to silence in this long (no click)
  compressorThresholdDb: -10,
  compressorKneeDb: 6,
  compressorRatio: 4,
  compressorAttack: 0.003,
  compressorRelease: 0.15,
};

/* Per-path sound on top of AUDIO_SETTINGS. Empty since 2026-10-28: every
   shape runs at the same pace and shares one sound (the spiral fit of
   2026-10-27 moved into AUDIO_SETTINGS). Kept so a shape can get its own. */
export const PATH_SOUND = {};

/* 'soft': the 3 sharpest clicks (crest 23–28 dB, peak within 2–4 ms) left out. */
const HIT_SETS = {
  soft: ['domino-hit-01', 'domino-hit-04', 'domino-hit-06', 'domino-hit-07', 'domino-hit-08'],
};

const HIT_KEYS = ['domino-hit-01', 'domino-hit-02', 'domino-hit-03', 'domino-hit-04',
  'domino-hit-05', 'domino-hit-06', 'domino-hit-07', 'domino-hit-08'];
const SOLO_KEY = 'domino-solo';

function base64ToArrayBuffer(b64) {
  const bin = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8.buffer;
}

export class DominoAudio {
  constructor({ muted = false, settings = null, random = Math.random } = {}) {
    this.settings = { ...AUDIO_SETTINGS, ...(settings || {}) };
    this.baseSettings = { ...this.settings };
    this.profile = null;
    this.random = random;
    this.ctx = null;
    this.muted = !!muted;
    this.paused = false;
    this.voices = [];
    this.buffers = {};
    this.bag = [];
    this.lastHitKey = null;
    this.lastLandKey = null;
    this.frameCount = 0;
    this.fixedNodes = 4;            // master gain, body EQ, compressor, output trim
    this.stats = { hits: 0, landings: 0, solos: 0, played: 0, merged: 0, capped: 0, dropped: 0, maxVoices: 0, maxPerFrame: 0, stopAll: 0, nodesCreated: 0, nodesReleased: 0 };
    this._decodeAll();
  }

  get ready() { return !!this.ctx && !this.muted && this.ctx.state !== 'closed'; }
  get decoded() { return Object.keys(this.buffers).length; }

  /* Decode every sample once, at start-up, without an AudioContext (an
     AudioBuffer is not tied to a context). Falls back to decoding on the
     real context at unlock() where OfflineAudioContext is missing. */
  _decodeAll(ctx = null) {
    const g = typeof window !== 'undefined' ? window : globalThis;
    let dec = ctx;
    if (!dec) {
      const Off = g.OfflineAudioContext || g.webkitOfflineAudioContext;
      if (!Off) return;
      try { dec = new Off(1, 1, 48000); } catch (e) { return; }
    }
    for (const [key, b64] of Object.entries(SAMPLE_WAVS)) {
      if (this.buffers[key]) continue;
      try {
        const done = (buf) => { if (buf) this.buffers[key] = buf; };
        const pr = dec.decodeAudioData(base64ToArrayBuffer(b64), done, () => {});
        if (pr && pr.then) pr.then(done, () => {});
      } catch (e) { /* this sample stays silent */ }
    }
  }

  /** Call from a user gesture (click, key, start of hand tracking). */
  unlock() {
    if (this.muted) return false;
    if (!this.ctx) {
      const g = typeof window !== 'undefined' ? window : globalThis;
      const Ctx = g.AudioContext || g.webkitAudioContext;
      if (!Ctx) return false;
      try { this.ctx = new Ctx(); } catch (e) { this.ctx = null; return false; }
      const s = this.settings, ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = s.masterGain;
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = s.compressorThresholdDb;
      this.compressor.knee.value = s.compressorKneeDb;
      this.compressor.ratio.value = s.compressorRatio;
      this.compressor.attack.value = s.compressorAttack;
      this.compressor.release.value = s.compressorRelease;
      this.body = ctx.createBiquadFilter();
      this.body.type = 'peaking';
      this.body.frequency.value = s.bodyFreqHz;
      this.body.gain.value = s.bodyGainDb;
      this.body.Q.value = s.bodyQ;
      this.trim = ctx.createGain();
      this.trim.gain.value = Math.pow(10, s.outputTrimDb / 20);
      this.master.connect(this.body);
      this.body.connect(this.compressor);
      this.compressor.connect(this.trim);
      this.trim.connect(ctx.destination);
      if (this.decoded < Object.keys(SAMPLE_WAVS).length) this._decodeAll(ctx);
    }
    try { if (this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) { /* stays silent */ }
    return true;
  }

  /** entry.js, on mount: the path's own sound (PATH_SOUND) over the base settings. */
  setProfile(name) {
    this.profile = name;
    Object.assign(this.settings, this.baseSettings, PATH_SOUND[name] || {});
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.muted) this.stopAll();
    else this.unlock();
  }

  /** entry.js: the simulation is paused (no new sounds; playing ones finish). */
  setPaused(paused) { this.paused = !!paused; }

  /** entry.js: once per animation frame, before its simulation slices. */
  beginFrame() { this.frameCount = 0; }

  /* Shuffled bag of the 8 clicks; a new bag never starts with the last one. */
  _nextHitKey() {
    if (!this.bag.length) {
      const bag = (HIT_SETS[this.settings.hitSet] || HIT_KEYS).slice();
      for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(this.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
      if (bag[bag.length - 1] === this.lastHitKey) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      this.bag = bag;
    }
    return (this.lastHitKey = this.bag.pop());
  }

  _rand(lo, hi) { return lo + (hi - lo) * this.random(); }

  /** A falling tile touches its neighbour. */
  hit({ index = 0, impactSpeed = 1, impactRaw = 0, screenX = 0, delay = 0 } = {}) {
    this.stats.hits++;
    if (this.onEvent) this.onEvent('hit', index, delay);
    if (!this._canStart()) return;
    const s = this.settings, v = Math.max(0, Math.min(1, s.impactRef && impactRaw ? impactRaw / s.impactRef : impactSpeed));
    const gain = Math.pow(10, s.hitGainDb / 20) * this._rand(s.gainMin, s.gainMax) * (s.impactFloor + (1 - s.impactFloor) * v);
    const pan = Math.max(-s.panLimit, Math.min(s.panLimit, screenX));
    const when = this.ctx.currentTime + Math.max(0, delay);
    /* Merge: another hit at (nearly) the same time and place is the same click. */
    const twin = this.voices.find((x) => x.kind === 'hit' && !x.dropped && Math.abs(x.start - when) < s.mergeMs / 1000 && Math.abs(x.panValue - pan) < s.mergePan);
    if (twin) {
      this.stats.merged++;
      const g = Math.min(s.gainMax, Math.hypot(twin.g, gain));
      try { if (s.attackMs > 0) twin.gain.gain.linearRampToValueAtTime(g, twin.start + s.attackMs / 1000); else twin.gain.gain.setValueAtTime(g, twin.start); } catch (e) { twin.gain.gain.value = g; }
      twin.g = g;
      return;
    }
    this._voice('hit', this._nextHitKey(), gain, this._rand(s.rateMin, s.rateMax), pan, when, 0);
  }

  /** A tile comes to rest. */
  land({ index = 0, hadNeighbour = true, screenX = 0, delay = 0 } = {}) {
    this.stats.landings++;
    if (this.onEvent) this.onEvent(hadNeighbour ? 'land' : 'solo', index, delay);
    if (!this._canStart()) return;
    const s = this.settings, pan = Math.max(-s.panLimit, Math.min(s.panLimit, screenX));
    const when = this.ctx.currentTime + Math.max(0, delay);
    if (!hadNeighbour) {
      this.stats.solos++;
      this._voice('solo', SOLO_KEY, s.soloGain * this._rand(0.9, 1), this._rand(0.97, 1.03), pan, when, 0);
      return;
    }
    let key = HIT_KEYS[Math.floor(this.random() * HIT_KEYS.length)];
    if (key === this.lastLandKey) key = HIT_KEYS[(HIT_KEYS.indexOf(key) + 1) % HIT_KEYS.length];
    this.lastLandKey = key;
    this._voice('land', key, s.landingGain * this._rand(s.gainMin, s.gainMax), this._rand(s.rateMin, s.rateMax), pan, when, s.landingLowpassHz);
  }

  _canStart() {
    if (!this.ready || this.paused) return false;
    if (this.frameCount >= this.settings.maxNewPerFrame) { this.stats.capped++; return false; }
    return true;
  }

  _voice(kind, key, g, rate, pan, when, lowpassHz) {
    const buffer = this.buffers[key];
    if (!buffer) return;
    const s = this.settings, ctx = this.ctx;
    while (this.voices.length >= s.voiceCap) { this.stats.dropped++; this._fadeOut(this.voices.shift(), s.dropFadeMs / 1000); }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    const gain = ctx.createGain();
    if (s.attackMs > 0) { gain.gain.setValueAtTime(0, when); gain.gain.linearRampToValueAtTime(g, when + s.attackMs / 1000); }
    else gain.gain.value = g;
    const nodes = [src, gain];
    let tail = gain;
    if (s.clickLowpassHz && kind !== 'solo') lowpassHz = lowpassHz ? Math.min(lowpassHz, s.clickLowpassHz) : s.clickLowpassHz;
    if (lowpassHz) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = lowpassHz; lp.Q.value = 0.707;
      tail.connect(lp); tail = lp; nodes.push(lp);
    }
    src.connect(gain);
    if (ctx.createStereoPanner) {
      const pn = ctx.createStereoPanner(); pn.pan.value = pan;
      tail.connect(pn); tail = pn; nodes.push(pn);
    }
    tail.connect(this.master);
    this.stats.nodesCreated += nodes.length;
    let len = buffer.duration / rate;
    if (s.maxClickMs && kind !== 'solo' && len > s.maxClickMs / 1000) {   // shorter click with a short fade
      len = s.maxClickMs / 1000; const f = s.clickFadeMs / 1000;
      gain.gain.setValueAtTime(g, when + len - f); gain.gain.linearRampToValueAtTime(0, when + len);
    }
    const voice = { kind, key, src, gain, nodes, g, panValue: pan, start: when, end: when + len, released: false, dropped: false };
    src.onended = () => this._release(voice);
    src.start(when);
    if (len < buffer.duration / rate - 1e-4) src.stop(when + len);
    this.voices.push(voice);
    this.frameCount++;
    this.stats.played++;
    this.stats.maxVoices = Math.max(this.stats.maxVoices, this.voices.length);
    this.stats.maxPerFrame = Math.max(this.stats.maxPerFrame, this.frameCount);
    if (this.stats.intervals) this.stats.intervals.push([voice.start, voice.end, kind]);
  }

  _fadeOut(voice, fade) {
    if (!voice) return;
    const t = this.ctx.currentTime, p = voice.gain.gain;
    voice.dropped = true;
    /* A voice that has already finished (its source just has not reported
       `ended` yet) is never extended: no fade, no later stop. */
    if (voice.end <= t) { try { voice.src.stop(voice.end); } catch (e) { /* already stopped */ } return; }
    try {
      if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); }
      p.linearRampToValueAtTime(0, t + fade);
    } catch (e) { /* stops below anyway */ }
    try { voice.src.stop(Math.max(t, Math.min(voice.end, t + fade))); } catch (e) { this._release(voice); }   // never later than its planned end
  }

  _release(voice) {
    if (voice.released) return;
    voice.released = true;
    voice.src.onended = null;
    for (const n of voice.nodes) { try { n.disconnect(); } catch (e) { /* gone */ } }
    this.stats.nodesReleased += voice.nodes.length;
    const i = this.voices.indexOf(voice);
    if (i >= 0) this.voices.splice(i, 1);
  }

  /** Reset / mute: every voice (also ones scheduled later in this frame) stops now. */
  stopAll() {
    this.stats.stopAll++;
    if (!this.ctx) { this.voices.length = 0; return; }
    const fade = this.settings.stopFadeMs / 1000;
    for (const v of this.voices.splice(0)) this._fadeOut(v, fade);
  }

  dispose() {
    this.stopAll();
    if (this.ctx) {
      for (const n of [this.master, this.body, this.compressor, this.trim]) { try { n.disconnect(); } catch (e) { /* ignore */ } }
      try { this.ctx.close(); } catch (e) { /* ignore */ }
    }
    this.ctx = null;
  }
}

/* ─── Mute button — same look as the other round controls ───────────── */
const ICON_ON = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.7a6 6 0 0 1 0 8.6" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>';
const ICON_OFF = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';

/** A round mute button: aria-pressed = muted. The state lives only in the
 *  DominoAudio instance (no storage). Returns the button; button.sync()
 *  repaints it after a change made elsewhere (the M key). */
export function createSoundToggle(container, audio, onChange) {
  if (!container || typeof document === 'undefined') return null;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'domino-sound-toggle';
  Object.assign(btn.style, {
    position: 'absolute', left: '0px', top: '0px', zIndex: '3',
    width: '32px', height: '32px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#5E5B55', background: 'rgba(255,255,255,0.9)', border: '1px solid #0000001a', borderRadius: '999px',
    cursor: 'pointer',
  });
  const paint = () => {
    const off = audio.muted;
    btn.innerHTML = off ? ICON_OFF : ICON_ON;
    btn.setAttribute('aria-pressed', off ? 'true' : 'false');
    btn.setAttribute('aria-label', 'Mute sound (M)');
    btn.title = off ? 'Sound off (M)' : 'Sound on (M)';
  };
  btn.addEventListener('pointerdown', (e) => e.stopPropagation());   // never a domino click
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.setMuted(!audio.muted);
    paint();
    if (onChange) onChange(audio.muted);
  });
  btn.sync = paint;
  paint();
  container.appendChild(btn);
  return btn;
}
