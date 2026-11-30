/* Domino Wave · interface sounds, synthesised with Web Audio (no files, no background noise).
   DWSfx.whoosh({ dir, strength })  soft airy wind for scrolling / turning cards (ref. recording 20)
   DWSfx.click(kind)                selection sound when a card is opened: 'chime' (ref. 19) or 'tock' (ref. 18)
   DWSfx.shuffle({ dur, n })        a quick riffle of cards stacking up (the gallery's intro animation)
   DWSfx.muted = true/false         follows the Sound button */
(function () {
  // The game runs framed inside the gallery: ONE audio context for the whole visit (the gallery's — it has had the person's first tap),
  // so a pattern that loads by itself (a swipe, no click anywhere) never starts with a locked, silent context of its own.
  try { if (window.DWFramed && parent !== window && parent.DWSfx && typeof parent.DWSfx.context === 'function') { window.DWSfx = parent.DWSfx; return; } } catch (e) {}
  const NativeAC = window.AudioContext || window.webkitAudioContext;   // captured now: a page may later hand its own code the shared context instead
  let ctx = null, noise = null, out = null, keep = false;
  const S = { muted: false, clickKind: 'tock' };   // wooden tap: no ringing tail on card open
  const subs = new Set();
  const isRunning = () => !!ctx && ctx.state === 'running';
  const isLocked = () => !S.muted && !!ctx && ctx.state !== 'running';   // sound wanted, but the browser keeps the context asleep (no tap yet / iOS interruption)
  const notify = () => { const l = isLocked(); subs.forEach(f => { try { f(l, ctx ? ctx.state : 'none'); } catch (e) {} }); };
  // iOS: Web Audio follows the ring/silent switch unless the page declares itself a "playback" page
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  function wakeCtx() {
    if (!ctx || ctx.state === 'running' || ctx.state === 'closed') return;
    try { const r = ctx.resume(); if (r && r.then) r.then(() => setTimeout(notify, 60), () => setTimeout(notify, 60)); } catch (e) {}
    setTimeout(notify, 320);
  }

  function ac() {
    if (!ctx) {
      const C = NativeAC; if (!C) return null;
      ctx = new C();
      // gentle bus: a little compression so stacked whooshes never clip
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .2;
      out = ctx.createGain(); out.gain.value = .9; out.connect(comp); comp.connect(ctx.destination);
      // 2 s of pink-ish noise, generated once (Paul Kellet filter) — soft, no harsh top end
      const n = ctx.sampleRate * 2, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852;
        b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926;
      }
      noise = buf;
      // an inaudible loop keeps the mobile audio session alive between sounds (the fall plays long after the last tap)
      try { const sb = ctx.createBuffer(1, 2205, 22050), ks = ctx.createBufferSource(), kg = ctx.createGain(); kg.gain.value = .0001; ks.buffer = sb; ks.loop = true; ks.connect(kg); kg.connect(ctx.destination); ks.start(); keep = true; } catch (e) {}
      // phones put the context back to sleep (a call, a tab switch, the camera starting): wake it again, and tell the page when it cannot be woken
      try { ctx.addEventListener('statechange', () => { if (ctx.state !== 'running' && !document.hidden) wakeCtx(); notify(); }); } catch (e) {}
    }
    wakeCtx();
    return ctx;
  }

  // smooth bell-shaped envelope: no clicks at the start or the end
  function swell(g, t, peak, rise, fall) {
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0, t);
    g.gain.setTargetAtTime(peak, t, rise / 3);
    g.gain.setTargetAtTime(0, t + rise, fall / 4);
  }

  // bell-shaped gain curve (raised cosine, slightly longer tail): the sound fades in and out, it never "starts"
  function bell(g, t, peak, len) {
    const n = 96, v = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = Math.pow(i / (n - 1), .72); v[i] = peak * Math.pow(Math.sin(Math.PI * x), 2); }
    g.gain.setValueAtTime(0, t); g.gain.setValueCurveAtTime(v, t, len);
  }
  // a sound is played only while the context is really running — or if it wakes within a moment (the first tap on Safari).
  // Never queued into a sleeping context for long: that is what made a whoosh or a click turn up seconds later, after the
  // next tap. 400 ms covers an ordinary mid-session effect; a caller expecting a longer, still-relevant window (the gallery's
  // intro plays with no tap yet behind it at all: on Safari — desktop or mobile, it never auto-resumes — the shuffle only
  // ever has a chance once the person's first real tap or swipe arrives) can pass `wait` to hold on a little longer.
  function run(fn, wait) {
    const c = ac(); if (!c) return;
    if (c.state === 'running') return fn(c);
    let done = false;
    const go = () => { if (!done && c.state === 'running') { done = true; c.removeEventListener('statechange', go); fn(c); } };
    c.addEventListener('statechange', go); setTimeout(() => { done = true; c.removeEventListener('statechange', go); }, wait == null ? 400 : wait);
  }
  function whoosh(o = {}) { if (S.muted) return; run(c => whooshNow(c, o), o.wait); }
  function whooshNow(c, o) {
    const dir = o.dir || 1, k = Math.max(.15, Math.min(1, o.strength == null ? .7 : o.strength));
    const t = c.currentTime + .01, len = .62 + .28 * k, mid = len * .42;
    const src = c.createBufferSource(); src.buffer = noise; src.playbackRate.value = .8 + .15 * Math.random();
    // body: a low, wide band of air that rises a little and settles — no hiss, no edge
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .45;
    bp.frequency.setValueAtTime(260, t); bp.frequency.exponentialRampToValueAtTime(760 + 340 * k, t + mid); bp.frequency.exponentialRampToValueAtTime(380, t + len);
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 120;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = .2;
    const g = c.createGain(); bell(g, t, .8 * k, len);
    // air: a faint breath on top
    const bp2 = c.createBiquadFilter(); bp2.type = 'bandpass'; bp2.Q.value = .5;
    bp2.frequency.setValueAtTime(1300, t); bp2.frequency.exponentialRampToValueAtTime(2000, t + mid);
    const g2 = c.createGain(); bell(g2, t, .09 * k, len * .9);
    const pan = c.createStereoPanner ? c.createStereoPanner() : null;
    if (pan) { pan.pan.setValueAtTime(dir * .35, t); pan.pan.linearRampToValueAtTime(-dir * .35, t + len); }
    src.connect(hp); hp.connect(bp); bp.connect(lp); lp.connect(g); hp.connect(bp2); bp2.connect(g2);
    const dest = pan || out; g.connect(dest); g2.connect(dest); if (pan) pan.connect(out);
    const off = Math.random() * .8; src.start(t, off, len + .1); src.stop(t + len + .15);
  }

  // partials measured from reference 19: ~1050, 1325, 1575, 2100 Hz — a soft glass tap
  function chime(c, t) {
    const parts = [[1050, .5, .95], [1325, .2, .5], [1575, .3, .7], [2100, .14, .35], [525, .1, .4]];
    for (const [f, a, d] of parts) {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.01, t); o.frequency.exponentialRampToValueAtTime(f, t + .04);
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * .32, t + .004); g.gain.setTargetAtTime(0, t + .004, d / 4);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .2);
    }
  }
  // reference 18: a soft wooden "tock" (~527 + 780 Hz) with a tiny felt click on top
  function tock(c, t) {
    for (const [f, a, d] of [[527, .55, .09], [780, .3, .06], [263, .18, .07]]) {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.06, t); o.frequency.exponentialRampToValueAtTime(f, t + .02);
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * .4, t + .002); g.gain.setTargetAtTime(0, t + .002, d / 4);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .15);
    }
    const src = c.createBufferSource(); src.buffer = noise;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.2;
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .001); g.gain.setTargetAtTime(0, t + .001, .006);
    src.connect(bp); bp.connect(g); g.connect(out); src.start(t, Math.random(), .05);
  }
  // cards landing on a pile, one over another: short soft flips that crowd together towards the end.
  // Each flip is a tiny band-passed noise snap (the card edge) over a faint low tap (the pile).
  function shuffle(o = {}) { if (S.muted) return; run(c => shuffleNow(c, o), o.wait); }
  function shuffleNow(c, o) {
    const k = Math.max(.2, Math.min(1, o.strength == null ? .8 : o.strength));
    const dur = o.dur || .95, n = o.n || 13, t0 = c.currentTime + .02;
    for (let i = 0; i < n; i++) {
      const x = n > 1 ? i / (n - 1) : 0, t = t0 + Math.pow(x, 1.3) * dur + Math.random() * .01;
      const a = (.3 + .7 * Math.sin(Math.PI * Math.min(1, .15 + x * .95))) * .42 * k;
      const src = c.createBufferSource(); src.buffer = noise; src.playbackRate.value = 1.1 + Math.random() * .5;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400 + Math.random() * 900; bp.Q.value = 1.5;
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .005); g.gain.setTargetAtTime(0, t + .005, .02);
      src.connect(bp); bp.connect(g); g.connect(out); src.start(t, Math.random() * 1.5, .09); src.stop(t + .14);
      if (i % 3 === 1) {
        const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.setValueAtTime(290 + Math.random() * 50, t); o2.frequency.exponentialRampToValueAtTime(205, t + .05);
        const g2 = c.createGain(); g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(a * .45, t + .005); g2.gain.setTargetAtTime(0, t + .005, .028);
        o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t + .16);
      }
    }
  }
  function click(kind) { if (S.muted) return; run(c => { const t = c.currentTime + .005; ((kind || S.clickKind) === 'tock' ? tock : chime)(c, t); }); }

  window.DWSfx = {
    whoosh, click, shuffle,
    get muted() { return S.muted; }, set muted(v) { S.muted = !!v; },
    get clickKind() { return S.clickKind; }, set clickKind(v) { S.clickKind = v === 'tock' ? 'tock' : 'chime'; },
    unlock() { ac(); },
    context() { return ac(); },                       // the one shared AudioContext (created on demand)
    get running() { return isRunning(); },
    get locked() { return isLocked(); },
    // fn(locked) — called when the context starts / stops being usable; «locked» is reported only after it has persisted for a moment
    watchLock(fn) {
      let t = null, last = null;
      const f = l => { if (l === last && !t) return; if (l) { if (t) return; t = setTimeout(() => { t = null; last = true; fn(true); }, 450); } else { clearTimeout(t); t = null; if (last !== false) { last = false; fn(false); } } };
      subs.add(f); f(isLocked()); return () => subs.delete(f);
    },
  };
  // browsers only allow sound after a real user gesture: unlock on the first one, and keep waking the context on EVERY gesture —
  // mobile browsers put it back to sleep (that made the fall play only every other time)
  const un = () => { if (ctx && ctx.state === 'running') return; ac(); };
  ['pointerdown', 'pointerup', 'mouseup', 'touchend', 'click', 'keydown', 'keyup'].forEach(e => addEventListener(e, un, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (ctx) wakeCtx(); } });
  addEventListener('pageshow', () => { if (ctx) wakeCtx(); });
  setInterval(() => { try { if (ctx && ctx.state !== 'running' && ctx.state !== 'closed' && !document.hidden && (navigator.userActivation ? navigator.userActivation.hasBeenActive : true)) wakeCtx(); } catch (e) {} }, 1000);
})();
