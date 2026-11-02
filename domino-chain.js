/**
 * Stage 3 — chain reaction.
 *
 * Adds only what Stage 2 was missing: a contact constraint and an impulse
 * transfer between neighbouring dominoes. The hinge simulation itself
 * (gravity, damping, substeps, ground contact, reset) is untouched — this
 * module reads and writes `domino.fall.angle` / `.angularVelocity` and
 * nothing else.
 *
 * Adjacency is NOT "i and i + 1": the pair list comes from the path's
 * topology (path.edges() / path.neighbors()), and each pair carries an
 * ORIENTATION — which of its two tiles is the leader, assigned outward
 * from wherever a START event happened. A future input system that knows
 * the DIRECTION of a push (a fingertip arriving from one side) can set
 * that orientation; a click has no direction, so a HIT means exactly one
 * thing here: this tile falls the way the path pointed it, and the
 * wavefront travels that one way only. Nothing ever starts a second
 * wavefront, and no tile is ever re-faced.
 *
 * Per frame, for each adjacent pair A → B (A = the pair's leader):
 *   1. step both with the existing physics
 *   2. test A's body box against B's body box (world-space OBB, the same
 *      corner-in-box test used in the Stage 2.5 diagnostic)
 *   3. on first overlap, hand B a share of A's angular velocity
 *   4. push A back to the largest angle that does NOT overlap B, so the
 *      two bodies never interpenetrate — A then leans on B and follows it
 *      down as B rotates away
 */
import * as THREE from 'three';
import { DOMINO_STATE } from './domino-physics.js';

/* ─── Tunables — the feel of the collision ────────────────────────────── */
export const CHAIN_CONTACT = {
  transferEfficiency: 0.70, // share of A's angular velocity handed to B
  sustainedTransfer: 0.40,  // share while A keeps leaning on B after impact
  impactLoss: 0.13,         // fraction of A's velocity lost in the impact
  minTriggerVelocity: 2.1,  // rad/s floor, so a soft touch still tips B over
  bisectionSteps: 12,       // precision of the non-penetrating angle search
  stuckFrames: 8,           // frames blocked before A is declared settled
};

const _axisA = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const _axisB = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const _delta = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _centerA = new THREE.Vector3();
const _centerB = new THREE.Vector3();

export class DominoChain {
  /**
   * @param {Array}  dominoes in path order
   * @param {object} events   optional { onImpact(i, strength), onSettle(i) },
   *                          fired from the physics events themselves —
   *                          never scheduled, never delayed.
   * @param {object} topology anything exposing neighbors(i) → {prev, next}
   *                          and count — a DominoPath does. Omitted ⇒ a
   *                          plain open line, which is what the straight
   *                          chain always was.
   */
  constructor(dominoes, events = {}, topology = null) {
    this.dominoes = dominoes;
    this.events = events;
    this.lastIndex = null;          // final domino of the active chain
    this.topology = topology || {
      count: dominoes.length,
      neighbors: (i) => ({
        prev: i > 0 ? i - 1 : null,
        next: i < dominoes.length - 1 ? i + 1 : null,
      }),
    };

    /* Pair list from the topology, deduplicated, plus an index of which
       pairs touch each domino. Everything below walks these, never i + 1. */
    this.pairs = [];
    this.pairsOf = Array.from({ length: dominoes.length }, () => []);
    const seen = new Set();
    for (let i = 0; i < dominoes.length; i++) {
      const n = this.topology.neighbors(i);
      for (const j of [n.prev, n.next]) {
        if (j === null || j === undefined || j === i) continue;
        const a = Math.min(i, j), b = Math.max(i, j);
        const key = a + ':' + b;
        if (seen.has(key)) continue;
        seen.add(key);
        const pair = { a, b, dir: 0, idx: this.pairs.length };
        /* dir: 0 unset, +1 a→b, −1 b→a. idx is the pair's own slot in the
           contacting / blockedFrames arrays, so an edge can be re-armed
           without searching for it. */
        this.pairs.push(pair);
        this.pairsOf[a].push(pair);
        this.pairsOf[b].push(pair);
      }
    }
    /* Loop edges — only a path that declares `loopEdges` has any (today only
       the heart: notch tile → tile 00). Each is an ordinary contact pair whose
       leader is FIXED (from → to): never re-oriented by _orientFrom, never
       walked by it, and kept through reset(). Paths without loopEdges get
       exactly the pair list they always had. */
    for (const e of (this.topology.loopEdges || [])) {
      const a = Math.min(e.from, e.to), b = Math.max(e.from, e.to);
      const dir = e.from === a ? 1 : -1;
      const pair = { a, b, dir, fixedDir: dir, fixed: true, idx: this.pairs.length };
      this.pairs.push(pair);
      this.pairsOf[a].push(pair);
      this.pairsOf[b].push(pair);
    }
    this.started = new Set();       // dominoes a START event has fired on

    /* All instances share one body geometry, so one box describes them all. */
    const geometry = dominoes[0].body.geometry;
    geometry.computeBoundingBox();
    const bb = geometry.boundingBox;
    this.halfExtents = new THREE.Vector3(
      (bb.max.x - bb.min.x) / 2, (bb.max.y - bb.min.y) / 2, (bb.max.z - bb.min.z) / 2
    );
    this.boxCenter = bb.getCenter(new THREE.Vector3());
    this.contacting = new Array(this.pairs.length).fill(false);
    this.blockedFrames = new Array(this.pairs.length).fill(0);
    /* Follower side of the same test — its own counter per pair, so the
       leader and follower blocked-frame counts cannot clobber each other. */
    this.blockedFollowerFrames = new Array(this.pairs.length).fill(0);

  }

  /** Signed OBB clearance between two dominoes as they stand right now,
   *  in metres: positive = a real gap, negative = penetration depth. Public
   *  so placement can be VERIFIED before any physics runs — the same
   *  15-axis SAT the collision uses, not a centre-distance approximation. */
  clearance(i, j) {
    return this._separation(this.dominoes[i], this.dominoes[j]);
  }

  /** Initial-placement audit: every neighbour pair from the topology. */
  placementReport() {
    const rows = this.pairs.map(({ a, b }) => ({
      a, b,
      centers: this.dominoes[a].root.position.distanceTo(this.dominoes[b].root.position),
      yaw: Math.abs(
        Math.atan2(
          Math.sin(this.dominoes[b].root.rotation.y - this.dominoes[a].root.rotation.y),
          Math.cos(this.dominoes[b].root.rotation.y - this.dominoes[a].root.rotation.y)
        )
      ),
      clearance: this.clearance(a, b),
    }));
    const worst = rows.reduce((m, r) => (r.clearance < m.clearance ? r : m), rows[0]);
    return { rows, worst, overlapping: rows.filter((r) => r.clearance <= 0) };
  }

  /** The two path neighbours of a domino — for input layers and UI. */
  neighbors(i) {
    return this.topology.neighbors(i);
  }

  /** Dominoes currently in motion. A paused chain remembers these as the
   *  front it would resume from. */
  activeIndices() {
    const out = [];
    for (let i = 0; i < this.dominoes.length; i++) {
      if (this.dominoes[i].state === DOMINO_STATE.FALLING) out.push(i);
    }
    return out;
  }

  /** Leader/follower of a pair under its current orientation. dir 0 means
   *  no START has reached it yet; the authored order a → b is the default. */
  _oriented(pair) {
    return pair.dir < 0 ? { i: pair.b, j: pair.a } : { i: pair.a, j: pair.b };
  }

  /**
   * Orient every edge reachable from `from` to point AWAY from it, and
   * return the reachable indices in breadth-first order.
   *
   * This is the whole of the "start anywhere" mechanism. A start at the
   * bottom of the heart sits between 20 and 22; the edge {20,21} gets
   * oriented 21 → 20 and the edge {21,22} gets oriented 21 → 22, so the
   * SAME one-directional contact logic then carries a wavefront each way.
   * Collision never became bidirectional — only the direction it is
   * allowed to flow was decided by the start.
   *
   * First assignment wins WITHIN a start (see `armed` below), so the
   * outward walk cannot reverse its own work; but each new start
   * re-derives, which is what makes successive hits work.
   */
  _orientFrom(from) {
    const order = [from];
    const visited = new Set([from]);
    /* Is another wavefront already in motion? Re-derivation is safe only on
       a still board. While a front is live, re-facing edges it has not yet
       reached points them backwards INTO it: the falling tile becomes the
       follower of an idle "leader", gets clamped every frame, and the chain
       dies there. So a mid-flight hit leaves every already-oriented edge
       alone and simply rides the orientation the live front is using — it
       adds a tile to that front rather than re-facing the graph. With the
       board still (a fresh reset, or a run that has fully settled) nothing
       is live, full re-derivation runs as before, and successive hits keep
       working. */
    const owned = this._ownedEdges(from);
    /* Edges already oriented by THIS start. The walk reaches every edge
       from both of its endpoints, and the second visit would reverse what
       the first one set — so the first assignment wins within a start,
       while a new start still re-derives from scratch. */
    const armed = new Set();
    for (let head = 0; head < order.length; head++) {
      const u = order[head];
      for (const pair of this.pairsOf[u]) {
        /* A loop edge keeps its fixed leader and is not walked: walking it
           would close the ring and face its far half backwards. */
        if (pair.fixed) continue;
        const v = pair.a === u ? pair.b : pair.a;
        /* Orientation belongs to the START, not to the lifetime of the
           board, so it is RE-DERIVED here on every start.

           Leaving a previous start's assignment in place is what broke
           successive hits: a run from 10 orients the whole path outward
           from 10, which points every edge BELOW it backwards (11→10,
           10→9, … 6→5). A later hit on 5 then finds edge {5,6} still
           oriented 6→5, so the contact loop treats the falling tile 5 as
           the FOLLOWER of a stationary 6 — it clamps 5 back to its last
           clear angle every frame and, after stuckFrames, freezes it at
           RESTING. The tile falls a few degrees, jams, and hands on no
           impulse. Re-deriving points {5,6} forward again.

           A pair in live contact is left alone: flipping the edge a
           wavefront is currently crossing would swap leader and follower
           mid-impact. Its blocked-frame counters are re-armed too, so a
           count left at the stuck threshold by an earlier run cannot
           freeze the new wavefront on its first blocked frame. */
        /* Only the edges a live front can still CROSS are off limits — see
           _ownedEdges. Everything else, including a whole stretch left
           pointing backwards by an earlier start, is re-faced as before,
           so a hit behind or far from a moving front still works. */
        if (!armed.has(pair.idx) && !this.contacting[pair.idx] &&
            !owned.has(pair.idx)) {
          armed.add(pair.idx);
          pair.dir = pair.a === u ? 1 : -1;
          this.blockedFrames[pair.idx] = 0;
          this.blockedFollowerFrames[pair.idx] = 0;
        }
        if (visited.has(v)) continue;
        /* The walk stops at anything not IDLE: a new hit may only claim the
           still-standing tiles ahead of it, never reach across a moving or
           fallen front and re-face what lies beyond. */
        if (this.dominoes[v].state !== DOMINO_STATE.IDLE) continue;
        visited.add(v);
        order.push(v);
      }
    }
    return order;
  }

  /**
   * Edges a wavefront already in motion still has ahead of it.
   *
   * From every FALLING tile (except `exclude` — the tile this start just
   * pushed, which is falling by the time orientation runs), walk FORWARD
   * along the path's own direction (topology `next`) and collect the edges
   * on the way. A domino topples towards its next neighbour and nowhere
   * else, so those are exactly the edges the live front will travel;
   * re-facing one would make the falling tile the follower of a tile that
   * is not moving, which clamps it every frame and kills the chain.
   *
   * The path direction is what matters here, not the edge's current dir:
   * a start also points the edges BEHIND it backwards, and those are inert
   * (the tile leans away from them), so they must stay re-faceable or a
   * later hit behind a live front would be stuck as a follower forever.
   *
   * Everything outside this set is fair game, so a hit in a region no live
   * front can reach re-derives its own orientation exactly as it did
   * before.
   */
  _ownedEdges(exclude) {
    const owned = new Set();
    for (let i = 0; i < this.dominoes.length; i++) {
      if (i === exclude || this.dominoes[i].state !== DOMINO_STATE.FALLING) continue;
      let u = i;
      const seen = new Set([u]);
      for (;;) {
        const v = this.topology.neighbors(u).next;
        if (v === null || v === undefined || seen.has(v)) break;
        const pair = this.pairBetween(u, v);
        if (!pair) break;
        owned.add(pair.idx);
        seen.add(v);
        u = v;
      }
    }
    return owned;
  }

  /** The pair joining two tiles, or null if they are not neighbours. */
  pairBetween(i, j) {
    for (const pair of this.pairsOf[i]) {
      if (pair.a === j || pair.b === j) return pair;
    }
    return null;
  }

  /**
   * START event — the only way a fall is ever initiated by intent.
   *
   * Exactly ONE domino is pushed, and it falls the single way its
   * placement lets it: about its bottom front edge, towards its next
   * neighbour. Everything after that is contact, tile by tile — no timers,
   * no scheduled falls, no batch startFall(), and nothing that reaches
   * back down the path. A hit in the middle therefore drops one side of
   * the heart and leaves the other standing, which is the physical truth
   * of tipping one tile.
   *
   * startFall() itself refuses anything that is not IDLE, so a repeat
   * event on a falling, fallen or paused tile is a no-op.
   */
  start(i) {
    if (i == null || i < 0 || i >= this.dominoes.length) return false;
    if (this.dominoes[i].state !== DOMINO_STATE.IDLE) return false;
    if (!this.dominoes[i].startFall()) return false;

    this.started.add(i);
    /* Orient the edges this fall can reach, then let contact do the rest. */
    this._orientFrom(i);
    /* The settle event belongs to the last tile this wavefront can actually
       reach: walk forward from the hit and stop at the first tile that is
       already down, since the chain ends there rather than at the end of
       the path. */
    let last = i;
    const guard = new Set([i]);
    for (;;) {
      const n = this.topology.neighbors(last).next;
      if (n === null || n === undefined || guard.has(n)) break;
      if (this.dominoes[n].state !== DOMINO_STATE.IDLE) break;
      guard.add(n);
      last = n;
    }
    this.lastIndex = last;
    this._settled = false;
    return true;
  }

  /**
   * A tile knocked over THROUGH a loop edge starts a wave of its own: the
   * same bookkeeping start() does after its push — orient the still-standing
   * tiles ahead of it (live fronts' edges stay untouched, exactly as for a
   * click) and point the settle event at the new wave's end. Without it the
   * tiles behind an earlier start would still face backwards and stop it.
   */
  _continueFrom(i) {
    this.started.add(i);
    this._orientFrom(i);
    let last = i;
    const guard = new Set([i]);
    for (;;) {
      const n = this.topology.neighbors(last).next;
      if (n === null || n === undefined || guard.has(n)) break;
      if (this.dominoes[n].state !== DOMINO_STATE.IDLE) break;
      guard.add(n);
      last = n;
    }
    this.lastIndex = last;
    this._settled = false;
  }

  /** Back-compatible alias; the straight chain called this. */
  trigger(i) {
    return this.start(i);
  }

  reset() {
    for (const d of this.dominoes) d.reset();
    this.contacting.fill(false);
    this.blockedFrames.fill(0);
    this.blockedFollowerFrames.fill(0);
    for (const pair of this.pairs) pair.dir = pair.fixed ? pair.fixedDir : 0;
    this.started.clear();
    this.lastIndex = null;          // clears any pending settle event
    this._settled = false;
  }

  /** Fill the world-space frame (centre + 3 unit axes) of a domino body. */
  _frame(domino, center, axes) {
    domino.mesh.updateWorldMatrix(true, false);
    const m = domino.mesh.matrixWorld;
    center.copy(this.boxCenter).applyMatrix4(m);
    const e = m.elements;
    axes[0].set(e[0], e[1], e[2]).normalize();
    axes[1].set(e[4], e[5], e[6]).normalize();
    axes[2].set(e[8], e[9], e[10]).normalize();
  }

  /** Signed separation of two body boxes along the best separating axis,
   *  by 15-axis SAT: positive = a real gap, negative = penetration depth.
   *  A corner-distance SDF is NOT usable here — for face-aligned contact
   *  its inside term collapses to 0 and reports overlap as touching. */
  _separation(a, b) {
    this._frame(a, _centerA, _axisA);
    this._frame(b, _centerB, _axisB);
    _delta.subVectors(_centerB, _centerA);
    const h = this.halfExtents;
    const hv = [h.x, h.y, h.z];
    let best = -Infinity;

    const test = (axis) => {
      const len = axis.length();
      if (len < 1e-8) return true;                 // degenerate cross product
      axis.multiplyScalar(1 / len);
      let ra = 0, rb = 0;
      for (let i = 0; i < 3; i++) {
        ra += hv[i] * Math.abs(_axisA[i].dot(axis));
        rb += hv[i] * Math.abs(_axisB[i].dot(axis));
      }
      const gap = Math.abs(_delta.dot(axis)) - (ra + rb);
      if (gap > best) best = gap;
      return gap <= 0;                             // false ⇒ separated, stop
    };

    for (let i = 0; i < 3; i++) if (!test(_axis.copy(_axisA[i]))) return best;
    for (let i = 0; i < 3; i++) if (!test(_axis.copy(_axisB[i]))) return best;
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        if (!test(_axis.crossVectors(_axisA[i], _axisB[j]))) return best;

    return best;                                   // ≤ 0: penetration depth
  }

  update(dt) {
    const before = this.dominoes.map((d) => d.fall.angle);
    for (const d of this.dominoes) d.update(dt);

    for (let k = 0; k < this.pairs.length; k++) {
      const { i: ai, j: bi } = this._oriented(this.pairs[k]);
      const a = this.dominoes[ai];
      const b = this.dominoes[bi];
      if (this._separation(a, b) > 0) {
        /* Loop edge only (Heart 44 → 00). Once the leader has touched a
           RESTING tile, a frame in which it is held still by its OTHER
           neighbour (it rests against 43 on one side, 00 on the other)
           still counts as blocked here. Otherwise the two pairs clamp it in
           turn, each clear frame resets the other's count, and at low frame
           rates it never reaches stuckFrames: it sits at its resting lean
           reported FALLING forever. */
        if (this.pairs[k].fixed && this.blockedFrames[k] > 0 &&
            a.state === DOMINO_STATE.FALLING && b.state === DOMINO_STATE.RESTING &&
            a.fall.angle - before[ai] < 1e-5) {
          if (++this.blockedFrames[k] >= CHAIN_CONTACT.stuckFrames) {
            a.fall.angularVelocity = 0;
            a.fall.angularAcceleration = 0;
            a.fall.state = DOMINO_STATE.RESTING;
          }
          continue;
        }
        this.contacting[k] = false;
        this.blockedFrames[k] = 0;
        this.blockedFollowerFrames[k] = 0;
        continue;
      }

      /* A is not advancing (already leaning or resting) but the pair
         overlaps — so it is B that rotated into A. Back B off to its own
         last clear angle. Without this the pair is skipped and B sinks
         into a stationary A. */
      if (a.fall.angle <= before[ai]) {
        this.contacting[k] = false;
        if (b.fall.angle > before[bi]) {
          let blo = before[bi], bhi = b.fall.angle;
          for (let k = 0; k < CHAIN_CONTACT.bisectionSteps; k++) {
            const mid = (blo + bhi) / 2;
            b.fall.angle = mid;
            b._syncTransform();
            if (this._separation(a, b) > 0) blo = mid; else bhi = mid;
          }
          b.fall.angle = blo;
          b._syncTransform();

          /* Same stuck test as the leader's below, applied to the FOLLOWER.
             Without it a tile wedged as the follower of its blocking pair
             is re-clamped every frame while gravity re-saturates its
             velocity, and nothing ever transitions it: it sits at
             maxAngularVelocity with zero creep, reported FALLING forever,
             and keeps handing that pent-up speed to its neighbour. The
             leader branch could not catch it, because the leader of this
             pair is still creeping and so the pair never counts as
             blocked. Counted in its own slot so the two sides cannot
             clobber each other's frame count. */
          if (b.fall.angle - before[bi] < 1e-5) {
            /* Only a blocker that is itself in motion or already down can
               freeze a follower. An IDLE leader is not really in the way,
               so a tile must never be declared resting against one. */
            if (++this.blockedFollowerFrames[k] >= CHAIN_CONTACT.stuckFrames &&
                b.state === DOMINO_STATE.FALLING &&
                a.state !== DOMINO_STATE.IDLE) {
              b.fall.angularVelocity = 0;
              b.fall.angularAcceleration = 0;
              b.fall.state = DOMINO_STATE.RESTING;
            }
          } else {
            this.blockedFollowerFrames[k] = 0;
          }
        } else {
          this.blockedFollowerFrames[k] = 0;
        }
        continue;
      }

      const impact = Math.abs(a.fall.angularVelocity);
      const p = CHAIN_CONTACT;

      if (!this.contacting[k]) {
        /* First frame of contact: the impulse. B starts from upright and
           tips visibly; its speed scales with how hard A arrived. */
        this.contacting[k] = true;
        const handed = Math.max(impact * p.transferEfficiency, p.minTriggerVelocity);
        /* One-time trigger: startFall() refuses anything that is not
           IDLE, so a tile cannot be re-started by a second contact. */
        if (b.state === DOMINO_STATE.IDLE) {
          b.fall.startFall(handed);
          if (this.pairs[k].fixed) this._continueFrom(bi);   // loop edge
        } else if (b.state === DOMINO_STATE.FALLING) {
          b.fall.angularVelocity = Math.max(b.fall.angularVelocity, handed);
        }
        a.fall.angularVelocity *= 1 - p.impactLoss;
        /* The contact event itself — one call per pair per contact, so a
           sound cannot double-fire while A keeps leaning on B. */
        if (this.events.onImpact) {
          this.events.onImpact(ai, Math.min(1, impact / 12));
        }
      } else if (b.state === DOMINO_STATE.FALLING) {
        /* Still leaning on B: keep feeding it, weaker than the first hit. */
        b.fall.angularVelocity = Math.max(
          b.fall.angularVelocity, impact * p.sustainedTransfer
        );
      }

      /* Position-level contact constraint: back A off to the largest angle
         that clears B. As B rotates away this angle grows, so A follows it
         down instead of stopping dead or passing through. */
      const low = before[ai];
      let lo = low, hi = a.fall.angle;
      for (let k = 0; k < p.bisectionSteps; k++) {
        const mid = (lo + hi) / 2;
        a.fall.angle = mid;
        a._syncTransform();
        if (this._separation(a, b) > 0) lo = mid; else hi = mid;
      }
      a.fall.angle = lo;
      a._syncTransform();

      /* A blocked for several frames is resting against B — a real domino
         that landed on top of its neighbour rather than on the ground. */
      if (a.fall.angle - low < 1e-5) {
        if (++this.blockedFrames[k] >= p.stuckFrames && a.state === DOMINO_STATE.FALLING) {
          a.fall.angularVelocity = 0;
          a.fall.angularAcceleration = 0;
          a.fall.state = DOMINO_STATE.RESTING;
        }
      } else {
        this.blockedFrames[k] = 0;
      }
    }

    /* Final settle: the last tile of the chain reaching its resting state.
       Read from the existing state machine, not from a timer. */
    if (this.lastIndex !== null && !this._settled &&
        this.dominoes[this.lastIndex].state === DOMINO_STATE.RESTING) {
      this._settled = true;
      if (this.events.onSettle) this.events.onSettle(this.lastIndex);
    }
  }
}
