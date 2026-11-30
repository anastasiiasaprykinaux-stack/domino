/**
 * Interaction layer — abstract events in, simulation out.
 *
 * The physics knows nothing about input. Everything that can start, stop
 * or resume the simulation goes through one queue of abstract events:
 *
 *   { type: 'HIT',    index }   push this domino; both path directions open
 *   { type: 'STOP'    }         freeze the simulation where it stands
 *   { type: 'RESUME', index? }  unfreeze; optionally HIT a domino as well
 *   { type: 'RESET'   }         everything upright again
 *
 * A mouse click, a touch, a future MediaPipe fingertip or a scripted test
 * all produce the same four shapes, so adding an input device later means
 * writing a producer for this queue and touching nothing else. (No
 * MediaPipe, webcam or gesture code exists here — only the seam it will
 * plug into.)
 *
 * Two run states:
 *
 *   RUNNING   update(dt) steps the chain
 *   PAUSED    update(dt) steps nothing; the falling front is remembered in
 *             `pausedFront`, so a later RESUME can carry on from, or aim
 *             at, the tile that was mid-fall. Pausing is a gate on the
 *             integrator, not a change to it: no state is rewound, and
 *             resuming continues from the exact angles and velocities that
 *             were frozen.
 *
 * Events are drained at the top of update(), never handled inline, so an
 * input burst (or two inputs in one frame) cannot re-enter the physics
 * mid-step.
 */
import { DOMINO_STATE } from './domino-physics.js';

export const SIM_STATE = {
  RUNNING: 'running',
  PAUSED: 'paused',
};

export class DominoInteraction {
  /**
   * @param {DominoChain} chain
   * @param {object} hooks optional { onEvent(event), onStateChange(state) } —
   *        for UI (a target highlight, a paused badge) that must not be
   *        wired into the physics.
   */
  constructor(chain, hooks = {}) {
    this.chain = chain;
    this.hooks = hooks;
    this.state = SIM_STATE.RUNNING;
    this.queue = [];
    this.pausedFront = [];    // indices that were falling when STOP arrived
    this.log = [];            // { t, type, index, accepted } — verification
    this._t = 0;
  }

  /* ─── Event producers. An input device calls one of these. ─────────── */
  dispatch(event) { this.queue.push(event); return this; }
  hit(index)      { return this.dispatch({ type: 'HIT', index }); }
  stop()          { return this.dispatch({ type: 'STOP' }); }
  resume(index)   { return this.dispatch({ type: 'RESUME', index }); }
  reset()         { return this.dispatch({ type: 'RESET' }); }

  /**
   * True while any tile is still easing back upright.
   *
   * A reset is not instantaneous — each tile animates to upright over
   * resetDuration (~350 ms) and only becomes IDLE when it arrives — and it
   * is not uniform either, because a tile that never fell is already IDLE
   * and skips the animation. So for a third of a second after a reset the
   * board is a MIX of upright-and-ready and still-returning tiles, which
   * is not the state a fresh page load is in.
   */
  isResetting() {
    return this.chain.dominoes.some((d) => d.state === DOMINO_STATE.RESETTING);
  }

  /**
   * Finish an in-flight reset NOW, instead of waiting out its animation.
   *
   * Every tile still easing upright is snapped to the state it was going
   * to reach anyway: fall.reset() is the same call the integrator makes on
   * the animation's final frame (angle 0, velocities 0, state IDLE), so
   * this skips to the end of the existing reset rather than introducing a
   * second notion of what "upright" means. No physics is changed — nothing
   * here touches a parameter, an equation, or the integrator.
   *
   * This is what makes a run REUSABLE: once it has run, the board is in
   * exactly the fresh-page state, so the very next HIT behaves like a
   * first click no matter how soon it arrives or which tile it targets.
   */
  _completeReset() {
    for (const d of this.chain.dominoes) {
      if (d.state !== DOMINO_STATE.RESETTING) continue;
      d.fall.reset();
      d._syncTransform();
    }
  }

  /** Whether a HIT on this domino would do anything — for cursor/UI only.
   *  A tile mid-reset counts as hittable: the HIT completes the reset
   *  first, so the click lands either way. */
  canHit(index) {
    const d = this.chain.dominoes[index];
    return !!d && (d.state === DOMINO_STATE.IDLE ||
                   d.state === DOMINO_STATE.RESETTING);
  }

  _accept(event) {
    switch (event.type) {
      case 'HIT':
        /* A click that arrives while the board is still standing back up
           completes that reset on this frame and then falls, rather than
           being queued for later: a deferred HIT replays ~350 ms after the
           click, which reads as the click having been ignored and then
           something moving on its own — and two impatient clicks replay as
           two simultaneous wavefronts from different tiles.

           Deferral is still right for PAUSED (see update), where the user
           is deliberately holding the world still. It is wrong here. */
        if (this.isResetting()) this._completeReset();
        /* One-time trigger guard lives in the chain and in the fall
           simulation itself; a HIT on anything not IDLE is simply refused,
           so duplicate events, a second start on the same tile, or a hit on
           a tile the wavefront already claimed cannot restart it. */
        return this.chain.start(event.index);

      case 'STOP':
        if (this.state === SIM_STATE.PAUSED) return false;
        this.pausedFront = this.chain.activeIndices();
        this._setState(SIM_STATE.PAUSED);
        return true;

      case 'RESUME': {
        const was = this.state;
        this._setState(SIM_STATE.RUNNING);
        /* A RESUME may carry a target (the future "finger hits the paused
           domino"); with none, the frozen front simply keeps falling. */
        const hit = event.index != null ? this.chain.start(event.index) : false;
        this.pausedFront = [];
        return hit || was === SIM_STATE.PAUSED;
      }

      case 'RESET':
        this.chain.reset();
        this.pausedFront = [];
        this._setState(SIM_STATE.RUNNING);
        return true;

      default:
        return false;
    }
  }

  _setState(state) {
    if (this.state === state) return;
    this.state = state;
    if (this.hooks.onStateChange) this.hooks.onStateChange(state);
  }

  /** Called once per frame from the render loop instead of chain.update. */
  update(dt) {
    this._t += dt;
    const deferred = [];
    while (this.queue.length) {
      const event = this.queue.shift();
      /* A paused world must not change. A HIT that arrives while paused is
         HELD, not dropped, and lands the moment the simulation is running
         again — which is also exactly the "aim while stopped, then release"
         behaviour a later palm-stop gesture wants.

         Only PAUSED defers. A HIT during a RESET is handled immediately
         (see _accept), because there the user expects the click to respond
         now, not after the animation. */
      if (event.type === 'HIT' && this.state === SIM_STATE.PAUSED) {
        deferred.push(event);
        continue;
      }
      const accepted = this._accept(event);
      this.log.push({ t: +this._t.toFixed(3), type: event.type, index: event.index ?? null, accepted });
      if (this.hooks.onEvent) this.hooks.onEvent(event, accepted);
    }
    if (deferred.length) this.queue.push(...deferred);
    if (this.state === SIM_STATE.RUNNING) this.chain.update(dt);
  }
}
