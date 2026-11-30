/* Domino Wave · hand tracking, loaded only when it is needed.
   js/hands.js (and the MediaPipe runtime + model behind it) are fetched the first time gestures are switched on — or straight away
   when «domino.gestures» is already «1» in localStorage. Until then window.DWHands is this light stand-in with the same API:
   listeners registered meanwhile are replayed on the real tracker once it has loaded, start()/warm() trigger the load. */
(function () {
  if (window.DWHands) return;   // inside the gallery's game frame the gallery's own tracker is handed in (see DWShell in index.html)
  var SRC = new URL('hands.js', document.currentScript.src).href;
  var search = location.search, debug = /[?&]debug\b/.test(search), shot = /[?&]shot(&|=|$)/.test(search);
  var subs = [], real = null, pending = null, wantRun = false;

  function emitState(state, info) {
    subs.forEach(function (s) { if (s[0] === 'state') { try { s[1]({ state: state, info: info }); } catch (e) {} } });
  }
  function load() {
    if (real) return Promise.resolve(real);
    if (pending) return pending;
    pending = new Promise(function (resolve, reject) {
      var el = document.createElement('script');
      el.src = SRC; el.async = true;
      el.onload = function () {
        var r = window.DWHands;
        if (!r || r === stub) { pending = null; reject(new Error('hands.js did not define DWHands')); return; }
        real = r;
        subs.forEach(function (s) { real.on(s[0], s[1]); }); subs = [];
        resolve(real);
      };
      el.onerror = function () { pending = null; reject(new Error('hands.js failed to load')); };
      document.head.appendChild(el);
    });
    return pending;
  }
  function start() {
    wantRun = true;
    return load().then(function (r) { if (wantRun) r.start(); }, function () { emitState('error', 'hands.js'); });
  }
  function stop() { wantRun = false; if (real) real.stop(); }

  var stub = {
    lazy: true,
    on: function (e, f) { if (real) real.on(e, f); else subs.push([e, f]); return this; },
    off: function (e, f) {
      if (real) { real.off(e, f); return this; }
      subs = subs.filter(function (s) { return !(s[0] === e && s[1] === f); });
      return this;
    },
    start: start, stop: stop,
    warm: function () { return load().then(function (r) { r.warm(); }, function () {}); },
    draw: function () { if (real) return real.draw.apply(real, arguments); },
    overlay: function () { if (real) return real.overlay.apply(real, arguments); },
    load: load,
    get dbg() { return real ? real.dbg : ''; },
    get state() { return real ? real.state : 'off'; },
    get face() { return real ? real.face : undefined; },
    get video() { return real ? real.video : null; },
    get running() { return real ? real.running : false; },
    get pose() { return real ? real.pose : undefined; },
    debug: debug
  };
  window.DWHands = stub;

  try { if (!shot && localStorage.getItem('domino.gestures') === '1') load().catch(function () {}); } catch (e) {}
})();
