/**
 * Falling simulation for one domino — pure numbers, no three.js.
 *
 * The domino is treated as a rigid slab hinged on its bottom FRONT edge.
 * Gravity applies a torque about that hinge; the sim integrates angular
 * acceleration → angular velocity → angle with delta time, so the motion
 * is frame-rate independent.
 *
 *   θ = 0      upright
 *   θ > 0      tipped forward (towards the camera / +Z)
 *   θ = π/2    lying flat on its front face — the resting angle
 *
 * One instance per domino: a future row of dominoes each owns its own
 * simulation and steps independently.
 */

/* ─── Tunables — everything that changes the FEEL of the fall ─────────── */
export const DOMINO_PHYSICS = {
  gravity: 9.81,          // m/s² — real gravity; lower = floatier fall
  timeScale: 0.52,        // <1 slows the sim. A 5 cm domino falls in ~0.25 s
                          // in real time, which reads as a snap on screen.
  fallImpulse: 4.6,       // rad/s given on trigger; must beat the tip-over
                          // barrier (see tipOverAngle) or it rocks back
  angularDamping: 0.55,   // 1/s — air/hinge friction bleeding off velocity
  maxAngularVelocity: 26, // rad/s hard clamp, keeps a bad frame from
                          // flinging the domino through the floor
  impactRestitution: 0.16,// 0 = dead stop on the ground, 1 = perfect bounce
  impactFriction: 0.55,   // extra velocity lost in each ground contact
  settleVelocity: 0.45,   // rad/s below which a contact counts as settled
  resetDuration: 0.35,    // s — eased return to upright
};

export const DOMINO_STATE = {
  IDLE: 'idle',
  FALLING: 'falling',
  RESTING: 'resting',
  RESETTING: 'resetting',
};

const HALF_PI = Math.PI / 2;

export class DominoFallSimulation {
  /**
   * @param {number} height  domino height (m)
   * @param {number} depth   domino thickness (m)
   * @param {object} params  overrides for DOMINO_PHYSICS
   */
  constructor(height, depth, params = {}) {
    this.p = { ...DOMINO_PHYSICS, ...params };
    this.height = height;
    this.depth = depth;

    /* Geometry-derived constants, all measured from the bottom-front hinge.
       Centre of mass sits half a height up and half a thickness BEHIND the
       hinge, which is exactly why an upright domino is stable. */
    this.comY = height / 2;
    this.comZ = -depth / 2;
    /* Moment of inertia of a slab about an edge axis, divided by mass:
       I/m = (h² + d²) / 3. Mass cancels out of the whole simulation. */
    this.inertiaPerMass = (height * height + depth * depth) / 3;
    /* Past this lean the centre of mass has crossed over the hinge and
       gravity pulls the domino down instead of back. ≈10° here. */
    this.tipOverAngle = Math.atan(depth / height);
    /* Lying flat on its front face: the hinge is the contact edge, so the
       body comes to rest exactly at 90° with no ground penetration. */
    this.restAngle = HALF_PI;

    this.reset();
  }

  reset() {
    this.angle = 0;
    this.angularVelocity = 0;
    this.angularAcceleration = 0;
    this.state = DOMINO_STATE.IDLE;
    this._resetFrom = 0;
    this._resetT = 0;
  }

  /** Deterministic return to upright, eased over resetDuration. */
  startReset() {
    if (this.state === DOMINO_STATE.IDLE) return;
    this._resetFrom = this.angle;
    this._resetT = 0;
    this.angularVelocity = 0;
    this.angularAcceleration = 0;
    this.state = DOMINO_STATE.RESETTING;
  }

  /** The trigger: one small push, then gravity owns the motion. */
  startFall(impulse = this.p.fallImpulse) {
    if (this.state !== DOMINO_STATE.IDLE) return false;
    this.angularVelocity = impulse;
    this.state = DOMINO_STATE.FALLING;
    return true;
  }

  /** Gravitational torque per unit mass, about the hinge, at angle θ.
   *  Positive once the centre of mass has passed over the hinge. */
  torquePerMass(angle) {
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    // horizontal (Z) offset of the centre of mass from the hinge
    const leverZ = this.comY * s + this.comZ * c;
    return this.p.gravity * leverZ;
  }

  /** Advance the simulation. `dt` is real seconds from the render loop. */
  step(dt) {
    const p = this.p;
    if (this.state === DOMINO_STATE.RESETTING) {
      this._resetT = Math.min(this._resetT + dt / p.resetDuration, 1);
      const e = 1 - Math.pow(1 - this._resetT, 3); // ease-out cubic
      this.angle = this._resetFrom * (1 - e);
      if (this._resetT >= 1) this.reset();
      return;
    }
    if (this.state !== DOMINO_STATE.FALLING) return;

    // Substep so a long frame can't tunnel through the ground contact.
    const scaled = dt * p.timeScale;
    const steps = Math.min(Math.ceil(scaled / 0.004), 8);
    const h = scaled / steps;

    for (let i = 0; i < steps; i++) {
      this.angularAcceleration = this.torquePerMass(this.angle) / this.inertiaPerMass;
      this.angularVelocity += this.angularAcceleration * h;
      this.angularVelocity *= Math.exp(-p.angularDamping * h);
      this.angularVelocity = Math.max(
        -p.maxAngularVelocity,
        Math.min(p.maxAngularVelocity, this.angularVelocity)
      );
      this.angle += this.angularVelocity * h;

      if (this.angle >= this.restAngle) this._resolveGroundContact();
      // Rocked backwards past upright without enough energy: fall back and
      // stand still again rather than swinging off behind.
      if (this.angle <= 0 && this.angularVelocity <= 0) {
        this.angle = 0;
        this.angularVelocity = 0;
        this.angularAcceleration = 0;
        this.state = DOMINO_STATE.IDLE;
        return;
      }
    }
  }

  /** Face hits the floor: clamp, bounce back a little, stop when calm. */
  _resolveGroundContact() {
    const p = this.p;
    this.angle = this.restAngle;
    const speed = Math.abs(this.angularVelocity);
    // Energy kept through the contact; below settleVelocity there is not
    // enough left for a visible rock, so the domino simply lies down.
    const rebound = speed * p.impactRestitution * (1 - p.impactFriction * 0.5);
    if (rebound < p.settleVelocity) {
      this.angularVelocity = 0;
      this.angularAcceleration = 0;
      this.state = DOMINO_STATE.RESTING;
      return;
    }
    this.angularVelocity = -rebound;
  }
}
