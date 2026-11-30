/* Domino Wave · hand tracking (MediaPipe HandLandmarker) shared by the gallery and the game.
   Events: state {state, info} · frame {hand, fps} · point {x, y} (0..1, mirrored, while pointing) ·
   gesture {type: point | flick | fist | palm | thumb | swipe-left | swipe-right | lost | found} · pose {pose}
   States: off · ask · loading · search · tracking · lost · blocked · nocam · error */
(function () {
  if (window.DWHands && !window.DWHands.lazy) return;   // (the light stand-in from hands-lazy.js is replaced) inside the gallery's game frame the gallery's own tracker is handed in (see DWShell in index.html)
  const VER = '0.10.14';
  const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@' + VER;
  const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  // self-hosted copies are tried first (vendor/mediapipe/, models/hand_landmarker.task), then the public CDN
  const ROOT = new URL('../', (document.currentScript && document.currentScript.src) || location.href).href;
  const LIBS = [[ROOT + 'vendor/mediapipe', 'vision_bundle.js', 'project'], [CDN, 'vision_bundle.mjs', 'CDN']];
  const MODELS = [[ROOT + 'models/hand_landmarker.bin', 'project'], [ROOT + 'models/hand_landmarker.task', 'project (.task)'], [MODEL, 'Google storage']];   // .bin = the same .task file under an extension every host serves
  const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' timed out')), ms))]);
  // the model is fetched here so a missing file (404, or a host answering every path with its HTML page) is noticed
  // …and kept in Cache Storage, so the second page (and every later visit) gets it without a download
  async function fetchModel(u) {
    let store = null;
    try { store = await caches.open('dw-hand-model-1'); const hit = await store.match(u); if (hit) { const b = new Uint8Array(await hit.arrayBuffer()); if (b.length > 1e6 && b[0] !== 0x3C) return b; } } catch (e) { store = null; }
    const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status);
    const keep = store ? r.clone() : null;
    const buf = new Uint8Array(await r.arrayBuffer());
    if (buf.length < 1e6 || buf[0] === 0x3C) throw new Error('not a model file (' + buf.length + ' bytes)');   // too small, or an HTML page
    if (keep) store.put(u, keep).catch(() => {});
    return buf;
  }
  // v28: the wasm runtime (≈9 MB) used to be fetched by MediaPipe only AFTER the model had finished. We fetch it ourselves, in parallel with the model,
  // keep it in Cache Storage too (so every later visit is instant), and hand MediaPipe a blob: URL. Any problem → the original URL is used, as before.
  async function fetchWasm(u) {
    try {
      let store = null, r = null;
      try { store = await caches.open('dw-hand-wasm-1'); r = await store.match(u); } catch (e) { store = null; }
      if (!r) { r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); if (store) store.put(u, r.clone()).catch(() => {}); }
      const buf = await r.arrayBuffer(), b = new Uint8Array(buf, 0, 4);
      if (buf.byteLength < 1e6 || b[0] !== 0 || b[1] !== 0x61 || b[2] !== 0x73 || b[3] !== 0x6d) throw new Error('not a wasm file');
      return URL.createObjectURL(new Blob([buf], { type: 'application/wasm' }));
    } catch (e) { log('wasm: using the library\'s own download', (e && e.message) || e); return u; }
  }
  const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
  const L = {}; const emit = (e, d) => (L[e] || []).forEach(f => { try { f(d); } catch (err) { console.error('[camera]', err); } });
  let stream = null, video = null, lm = null, vision = null, running = false, raf = 0, state = 'off', starting = null;
  let lastSeen = 0, lastVT = -1, fps = 0, fN = 0, fT = 0, wasLost = false;
  const log = (...a) => console.info('[camera]', ...a);

  function setState(s, info) { state = s; emit('state', { state: s, info: info || '' }); }

  // one shared load; `quiet` while it runs ahead of the camera permission (warm-up) so the UI state stays truthful
  let lmP = null, quiet = false;
  function loadTracker() { return lm ? Promise.resolve(lm) : (lmP || (lmP = loadTracker1().catch(e => { lmP = null; throw e; }))); }
  function warm() { if (lm || lmP || running) return; quiet = true; loadTracker().catch(() => {}).then(() => { quiet = false; }); }
  async function loadTracker1() {
    const errs = [];
    quiet || setState('loading', 'model');
    // v28: the model (≈8 MB) and the library + wasm (≈10 MB) download AT THE SAME TIME — they used to go one after the other, which added the two times together
    const modelP = (async () => {
      for (const [u, from] of MODELS) {
        try { const m = await withTimeout(fetchModel(u), 45000, 'model'); log('model from', from); return m; }
        catch (e) { errs.push('model/' + from + ': ' + ((e && e.message) || e)); }
      }
      return null;
    })();
    modelP.catch(() => {});
    for (const [base, file, from] of LIBS) {
      try {
        const v = await withTimeout(import(base + '/' + file), 30000, 'library');
        const files = await withTimeout(v.FilesetResolver.forVisionTasks(base + '/wasm'), 30000, 'wasm');
        if (files && files.wasmBinaryPath && from === 'project') files.wasmBinaryPath = await withTimeout(fetchWasm(files.wasmBinaryPath), 45000, 'wasm file');
        const model = await modelP;
        if (!model) throw new Error(errs.join(' · '));
        const opts = d => ({ baseOptions: { modelAssetBuffer: model, delegate: d }, runningMode: 'VIDEO', numHands: 1,
          minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.5 });
        for (const d of (/[?&]mp=cpu\b/.test(location.search) ? ['CPU'] : ['GPU', 'CPU'])) {
          try { lm = await withTimeout(v.HandLandmarker.createFromOptions(files, opts(d)), 40000, 'tracker'); vision = v; log('library from', from, '· tracker on', d); return lm; }
          catch (e) { errs.push('tracker/' + from + '/' + d + ': ' + ((e && e.message) || e)); }
        }
      } catch (e) { errs.push('library/' + from + ': ' + ((e && e.message) || e)); }
    }
    throw new Error(errs.join(' · '));
  }

  async function start() {
    if (running) return true;
    if (starting) return starting;
    starting = (async () => {
      if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setState('nocam', 'no getUserMedia (needs https)'); return false; }
      setState('ask');
      quiet = true; const tracker = loadTracker(); tracker.catch(() => {});   // the model and the library load while the browser asks for the camera
      if (stream && stream.active) { /* camera already on (retry after a tracker error) */ }
      else try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } }); }
      catch (e) {
        console.warn('[camera] getUserMedia', e.name, e.message);
        const n = e.name;
        setState(n === 'NotAllowedError' || n === 'SecurityError' ? 'blocked' : (n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'NotReadableError' ? 'nocam' : 'error'), n + ': ' + e.message);
        return false;
      }
      if (!video || video.srcObject !== stream) {
        video = document.createElement('video');
        video.muted = true; video.playsInline = true; video.autoplay = true;
        video.setAttribute('playsinline', ''); video.setAttribute('muted', '');
        video.srcObject = stream;
        try { await video.play(); } catch (e) { console.warn('[camera] video.play', e); }
        if (video.readyState < 2) await new Promise(r => { video.addEventListener('loadeddata', r, { once: true }); setTimeout(r, 3000); });
        emit('video', video);
      }
      quiet = false; if (!lm) setState('loading', 'model');
      try { await tracker; }
      catch (e) { console.error('[camera] MediaPipe failed to load', e); setState('error', String((e && e.message) || e)); return false; }   // the camera stays on
      running = true; lastSeen = 0; wasLost = false; fT = performance.now(); fN = 0;
      setState('search'); loop(); return true;
    })();
    const ok = await starting; starting = null; return ok;
  }

  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null; if (video) { video.pause(); video.srcObject = null; }
    G.pose = 'none'; setState('off');
  }

  function loop() {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden || !video || video.readyState < 2 || video.currentTime === lastVT) return;
    lastVT = video.currentTime;
    const t = performance.now(); let res;
    try { res = lm.detectForVideo(video, t); } catch (e) { console.warn('[camera] detect', e); return; }
    fN++; if (t - fT >= 1000) { fps = Math.round(fN * 1000 / (t - fT)); fN = 0; fT = t; }
    G.fdt = G.fdt ? G.fdt * .8 + (t - (G.pf || t)) * .2 : 50; G.pf = t;   // smoothed interval between detections
    const hand = res && res.landmarks && res.landmarks[0];
    if (hand) {
      lastSeen = t;
      if (state !== 'tracking') { const back = wasLost; setState('tracking'); if (back) emit('gesture', { type: 'found' }); wasLost = false; }
      const hd = (res.handedness || res.handednesses || [])[0]; classify(hand, t, hd && hd[0], res.worldLandmarks && res.worldLandmarks[0]);
    } else if ((state === 'tracking') && t - lastSeen > 1000) {
      wasLost = true; G.pose = 'none'; G.hist = []; setState('lost'); emit('gesture', { type: 'lost' });
    }
    emit('frame', { hand: hand || null, fps, pose: G.pose, face: G.face });
  }

  // ---- gestures ----
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const G = { pose: 'none', since: 0, fired: {}, hist: [], lastPush: 0, lastSwipe: 0, lastDir: null, face: null, tip: null, cockT: 0, cockD: 0 };
  const ext = (h, tip, pip) => dist(h[tip], h[0]) > dist(h[pip], h[0]) * 1.08;
  // palm or back of the hand towards the camera. MediaPipe labels handedness as if the image were mirrored;
  // our video is not, so the label is flipped. The first calm open palm re-checks this (people show their palm first).
  let flipHand = true, calibrated = false;
  function facing(h, hd, scale) {
    if (!hd || hd.score < .7) return null;
    const cr = (h[5].x - h[0].x) * (h[17].y - h[0].y) - (h[5].y - h[0].y) * (h[17].x - h[0].x);
    if (Math.abs(cr) / (scale * scale) < .12) return null;      // hand edge-on to the camera
    const right = (hd.categoryName === 'Right') !== flipHand;
    return (right ? cr < 0 : cr > 0) ? 'palm' : 'back';
  }
  // a finger aimed at the screen points at the camera, so in the flat image it looks short and "curled".
  // The 3D (world) landmarks do not foreshorten: the fingertip is ~1.8 knuckle-distances from the wrist when straight, ~1.1 when curled.
  const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
  const reach = (w, tip, mcp) => d3(w[tip], w[0]) / Math.max(d3(w[mcp], w[0]), 1e-4);
  function classify(h, t, hd, w) {
    const I = ext(h, 8, 6), M = ext(h, 12, 10), R = ext(h, 16, 14), P = ext(h, 20, 18);
    const I3 = !!w && reach(w, 8, 5) > 1.55, curl3 = !!w && reach(w, 16, 13) < 1.38 && reach(w, 20, 17) < 1.38;
    G.dbg = w ? reach(w, 8, 5).toFixed(2) + '/' + reach(w, 16, 13).toFixed(2) : '';
    const T = dist(h[4], h[17]) > dist(h[3], h[17]) * 1.05 && dist(h[4], h[5]) > dist(h[0], h[5]) * 0.5;
    let pose = 'none';
    const pinch = dist(h[4], h[8]);
    if (I && M && R && P) pose = 'palm';
    else if (I && !R && !P) pose = 'point';                 // index alone, or index + middle — people point both ways
    else if (I3 && curl3 && !(R && P)) pose = 'point';      // index aimed straight at the screen
    else if (T && !I && !M && !R && !P && h[4].y < h[3].y && h[4].y < Math.min(h[5].y, h[6].y, h[10].y, h[14].y, h[18].y) - dist(h[0], h[9]) * .25) pose = 'thumb';   // thumb tip clearly the highest point
    else if (!I && !M && !R && !P) pose = 'fist';   // all fingers curled — a fist, or the index cocked against the thumb before a flick
    // a pointing hand that blurs for a frame or two keeps pointing: the cursor must not blink
    if (G.pose === 'point' && pose === 'none') { if (!G.unT) G.unT = t; if (t - G.unT < 220) pose = 'point'; } else G.unT = 0;
    if (pose !== G.pose) { G.pose = pose; G.since = t; G.fired = {}; emit('pose', { pose }); }
    const held = t - G.since, scale = dist(h[0], h[9]), wx = 1 - h[0].x;
    G.hist.push({ t, scale, z: h[8].z, wx, wy: h[0].y, pt: pose === 'point', tx: 1 - h[8].x, ty: h[8].y }); while (G.hist.length && t - G.hist[0].t > 700) G.hist.shift();
    G.face = facing(h, hd, scale);
    // PUSH: the pointing finger is moved towards the camera, like pressing a button. Aiming first (pointing at a domino) and pushing second
    // are two different moves, so brushing past a domino never knocks it over: the hand must have pointed steadily for a moment,
    // stayed where it was on screen, and then come closer — the hand grows in the image and the fingertip moves in front of the wrist.
    if (pose === 'point' && held > 260 && t - G.lastPush > 800) {
      const o = G.hist.find(q => q.pt && t - q.t >= 90 && t - q.t <= 500);
      if (o) {
        const T = window.DW_PUSH || {}, grow = scale / o.scale - 1, dz = (o.z - h[8].z) / Math.max(scale, .02), lat = Math.hypot((1 - h[8].x) - o.tx, h[8].y - o.ty);
        const score = grow + dz * .4; G.pushDbg = grow.toFixed(2) + '/' + dz.toFixed(2) + '/' + lat.toFixed(2);
        if (grow > (T.grow || .07) && score > (T.score || .17) && lat < (T.lat || .09)) { G.lastPush = t; G.fired.point = 1; G.hist = []; emit('gesture', { type: 'flick' }); }
      }
    }
    if (pose === 'point') {
      const raw = { x: 1 - h[8].x, y: h[8].y };
      G.tip = G.tip ? { x: G.tip.x + (raw.x - G.tip.x) * 0.35, y: G.tip.y + (raw.y - G.tip.y) * 0.35 } : raw;
      emit('point', G.tip);
      if (!G.fired.point && held > 300) { G.fired.point = 1; emit('gesture', { type: 'point' }); }   // a deliberate poke, not a passing pose
    } else G.tip = null;
    // wipe, like wiping the screen: palm towards the camera gliding right → left = the gallery scrolls left (next);
    // back of the hand gliding left → right = the gallery scrolls right (previous). The return stroke of a wipe
    // (palm still towards the camera, moving back) is ignored. Distances are in hand lengths, so any distance from the camera works.
    if (pose === 'palm' && !calibrated && G.face && held > 700 && h[12].y < h[0].y - scale * .8) {
      const o = G.hist[0]; if (o && Math.abs(wx - o.wx) < .02) { calibrated = true; if (G.face === 'back') { flipHand = !flipHand; G.face = 'palm'; } log('palm side calibrated, flip =', flipHand); }
    }
    if (pose !== 'point') {
      const o = G.hist.find(q => t - q.t <= 600);
      if (o && t - G.lastSwipe > 450 && t - o.t >= 90) {
        const dx = wx - o.wx, dy = h[0].y - o.wy, dist = Math.abs(dx);
        if (dist > Math.max(.1, scale) && Math.abs(dy) < dist * .75) {
          const dirn = dx < 0 ? 'left' : 'right';                      // as the user sees it
          const want = dirn === 'left' ? 'palm' : 'back';
          let ok = G.face ? G.face === want : !(G.lastDir && G.lastDir !== dirn && t - G.lastSwipe < 900);
          // two refused sweeps the same way in a row can only mean the palm/back guess is inverted: flip it and carry on
          if (!ok && G.face) { if (G.miss === dirn) { flipHand = !flipHand; calibrated = true; G.miss = null; ok = true; log('palm side corrected, flip =', flipHand); } else G.miss = dirn; }
          G.hist = [];
          if (ok) { G.miss = null; G.lastSwipe = t; G.lastDir = dirn; G.fired.palm = 1; emit('gesture', { type: 'swipe-' + dirn, speed: dist / ((t - o.t) / 1000) }); }
        }
      }
    }
    if (pose === 'palm' && held > 250 && !G.fired.palm) { G.fired.palm = 1; emit('gesture', { type: 'palm' }); }
    if (pose === 'thumb' && held > 400 && !G.fired.thumb) { G.fired.thumb = 1; emit('gesture', { type: 'thumb' }); }
    if (pose === 'fist' && held > 600 && !G.fired.fist) { G.fired.fist = 1; emit('gesture', { type: 'fist' }); }
  }

  // draws the landmarks into the two existing <g> groups of a 76×76 svg (the svg itself is mirrored in CSS)
  function draw(bonesG, jointsG, hand) {
    if (!hand) { bonesG.innerHTML = ''; jointsG.innerHTML = ''; return; }
    const xs = hand.map(p => p.x), ys = hand.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = 60 / Math.max(x1 - x0, y1 - y0, 0.01), ox = 38 - (x0 + x1) / 2 * s, oy = 38 - (y0 + y1) / 2 * s;
    const P = hand.map(p => [(p.x * s + ox).toFixed(1), (p.y * s + oy).toFixed(1)]);
    bonesG.innerHTML = BONES.map(([a, b]) => `<path d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}"/>`).join('');
    jointsG.innerHTML = P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${[4, 8, 12, 16, 20].includes(i) ? 2.4 : i === 0 ? 2.6 : 1.7}"/>`).join('');
  }

  // live landmark overlay that sits exactly on top of a mirrored, object-fit: cover video inside `el`
  function overlay(el) {
    if (el.querySelector('svg.lm')) return;
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'lm'); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;transform:scaleX(-1);pointer-events:none';
    const v = el.querySelector('video'); el.insertBefore(svg, v ? v.nextSibling : el.firstChild);
    on('frame', ({ hand }) => {
      if (!svg.isConnected) return;
      const W = (video && video.videoWidth) || 640, H = (video && video.videoHeight) || 480, u = W / 160;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      if (!hand) { svg.innerHTML = ''; return; }
      const P = hand.map(p => [(p.x * W).toFixed(1), (p.y * H).toFixed(1)]);
      svg.innerHTML = `<g stroke="#3DDC84" stroke-width="${(1.6 * u).toFixed(1)}" fill="none" stroke-linecap="round">` + BONES.map(([a, b]) => `<path d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}"/>`).join('') + '</g><g fill="#fff">' + P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${((i % 4 === 0 ? 2.4 : 1.7) * u).toFixed(1)}"/>`).join('') + '</g>';
    });
  }
  function on(e, f) { (L[e] = L[e] || []).push(f); }
  function off(e, f) { const a = L[e]; if (!a) return; const i = a.indexOf(f); if (i >= 0) a.splice(i, 1); }

  window.DWHands = {
    on(e, f) { on(e, f); return this; },
    off(e, f) { off(e, f); return this; },
    start, stop, draw, overlay, warm,
    get dbg() { return (G.dbg || '') + (G.pushDbg ? ' · push ' + G.pushDbg : ''); },
    get state() { return state; }, get face() { return G.face; }, get video() { return video; }, get running() { return running; }, get pose() { return G.pose; },
    debug: /[?&]debug\b/.test(location.search),
    _emit: /[?&]debug\b/.test(location.search) ? emit : undefined,   // test hook, only with ?debug
  };
  addEventListener('pagehide', stop);
})();
