/**
 * Universal path system.
 *
 * A path answers one question: WHERE does domino i stand, and WHICH WAY
 * does it face? It knows nothing about physics, collision or rendering —
 * it only produces placement points:
 *
 *   { index, position: Vector3, tangent: Vector3, yaw: number }
 *
 * `tangent` is the unit direction of travel at that point (00 → 21).
 * `yaw` is derived from it, never authored per domino: a domino's fall
 * axis is its local +Z, so yaw = atan2(tangent.x, tangent.z) turns local
 * +Z onto the tangent and every tile automatically tips along the path.
 *
 * Adding a path means subclassing DominoPath and implementing pointAt();
 * nothing downstream changes.
 */
import * as THREE from 'three';

/** yaw that turns a domino's local +Z (its fall direction) onto `tangent`. */
export function yawFromTangent(tangent) {
  return Math.atan2(tangent.x, tangent.z);
}

export class DominoPath {
  /** @param {number} count how many dominoes the path must place
   *  @param {boolean} closed true if the LAST domino is a neighbour of the
   *         FIRST one (a ring). Every path here is an open chain — the heart
   *         has a deliberate gap at the notch — but a future infinity or
   *         spiral may close, and the topology below then wraps with no
   *         other change anywhere. */
  constructor(count, closed = false) {
    this.count = count;
    this.closed = closed;
  }

  /**
   * TOPOLOGY — the only thing downstream code may ask about adjacency.
   *
   * Nothing outside this method is allowed to assume "next = i + 1": the
   * chain, the interaction layer and any future input system all ask the
   * path who stands either side of a tile. A path with branches, a ring or
   * a self-crossing figure-of-eight can answer differently without any of
   * them changing.
   *
   * @returns {{prev: number|null, next: number|null}} null = end of path
   */
  neighbors(i) {
    if (i < 0 || i >= this.count) return { prev: null, next: null };
    const wrap = this.closed && this.count > 2;
    return {
      prev: i > 0 ? i - 1 : (wrap ? this.count - 1 : null),
      next: i < this.count - 1 ? i + 1 : (wrap ? 0 : null),
    };
  }

  /** HINT TILE (2026-10-30): the tile the start hint (chevron, start zone,
   *  hint label) stands over and a tap on the chevron starts. Tile 0 on every
   *  path unless a path says otherwise; it never changes the numbering, the
   *  colours, the pips, the loop edges or the fall order. */
  get hintTile() { return 0; }

  /** Every unordered neighbour pair of the path, deduplicated. */
  edges() {
    const out = [];
    const seen = new Set();
    for (let i = 0; i < this.count; i++) {
      const n = this.neighbors(i);
      for (const j of [n.prev, n.next]) {
        if (j === null) continue;
        const key = i < j ? i + ':' + j : j + ':' + i;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(i < j ? { a: i, b: j } : { a: j, b: i });
      }
    }
    return out;
  }

  /**
   * Placement for domino `i`, 0 ≤ i < count.
   * Subclasses implement this and nothing else.
   * @returns {{position: THREE.Vector3, tangent: THREE.Vector3}}
   */
  pointAt(i) {
    throw new Error('pointAt() not implemented');
  }

  /** The full ordered placement list: index 0 is domino 00, last is 21. */
  points() {
    const out = [];
    for (let i = 0; i < this.count; i++) {
      const { position, tangent } = this.pointAt(i);
      const t = tangent.clone().normalize();
      out.push({ index: i, position: position.clone(), tangent: t, yaw: yawFromTangent(t) });
    }
    return out;
  }
}

/**
 * Straight line — the original arrangement.
 *
 * Reproduces the previous layout exactly: the same DOMINO_SPACING, the
 * same chain direction (derived from the camera, so the sequence recedes
 * from the viewer), centred on the origin. Placement jitter is gone; the
 * path alone decides where tiles stand.
 */
export class LinePath extends DominoPath {
  /**
   * @param {number}        count
   * @param {THREE.Vector3} direction world direction of travel, 00 → 21
   * @param {number}        spacing   metres between consecutive dominoes
   */
  constructor(count, direction, spacing) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;
    this.length = spacing * (count - 1);
  }

  pointAt(i) {
    return {
      position: this.direction.clone().multiplyScalar(i * this.spacing - this.length / 2),
      tangent: this.direction.clone(),
    };
  }
}

/**
 * Rainbow — a semicircular arch lying flat on the ground.
 *
 * Generated mathematically, no assets. Dominoes are placed at equal arc
 * length (a circle is naturally arc-length parameterised, so equal angle
 * steps ARE equal spacing), and the tangent is the analytic derivative of
 * the circle, which makes every tile turn with the arc automatically.
 *
 * The arch lies in the ground plane (dominoes must stand on the floor, so
 * it cannot bow vertically). To READ as a rainbow ∩ rather than a sideways
 * C, it is oriented against the view: the chord runs ACROSS the view and
 * the bow goes AWAY from the camera. Under a camera looking down at the
 * scene, greater depth projects higher on screen, so the far middle of the
 * arc becomes the apex and both ends sit low — exactly ∩.
 *
 * `direction` is therefore interpreted as the AWAY-FROM-CAMERA axis (the
 * same vector the line uses); the chord is derived perpendicular to it.
 */
export class RainbowPath extends DominoPath {
  /**
   * @param {number}        count
   * @param {THREE.Vector3} direction away-from-camera axis; the arch bows
   *                                  along it and the chord runs across it
   * @param {number}        spacing   arc-length spacing between dominoes
   * @param {number}        sweep     total turn in radians (π = half circle)
   *
   * MEASURED LIMITATION: sweep = π over 21 intervals puts 8.57° of relative
   * yaw between every neighbouring pair. The single-body positional
   * constraint in domino-chain.js cannot resolve non-parallel contact, so
   * peak interpenetration reaches −4.50 mm mid-fall (50% of the 9 mm tile);
   * placement and rest are clean (0.00 / −0.16 mm) and propagation is
   * unaffected. Lower the sweep to reduce it, or resolve it properly with a
   * two-body impulse resolver.
   */
  constructor(count, direction, spacing, sweep = Math.PI) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;
    this.sweep = sweep;

    /* Arc length must equal the straight chain's length so the tiles keep
       their spacing: L = spacing × (count − 1) = radius × sweep. */
    this.arcLength = spacing * (count - 1);
    this.radius = this.arcLength / sweep;

    /* Local frame: _forward along the chord (across the view), _side the
       direction the arch bows into (away from the camera). Chosen so the
       apex is the point furthest from the viewer. */
    this._side = this.direction.clone().negate();
    this._forward = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();

    /* Centre the arch on the origin, as the line was: the chord midpoint
       of the arc (in local coordinates) is shifted to (0, 0). */
    const p0 = this._local(0);
    const p1 = this._local(count - 1);
    this._offset = { u: -(p0.u + p1.u) / 2, v: -(p0.v + p1.v) / 2 };
  }

  /** Local arc coordinates: u along the chord, v sideways. */
  _local(i) {
    const a = (i / (this.count - 1)) * this.sweep - this.sweep / 2;
    return { u: this.radius * Math.sin(a), v: this.radius * (1 - Math.cos(a)) };
  }

  pointAt(i) {
    const { u, v } = this._local(i);
    const position = this._forward.clone().multiplyScalar(u + this._offset.u)
      .addScaledVector(this._side, v + this._offset.v);

    // Analytic tangent: d/da (sin a, 1 − cos a) = (cos a, sin a).
    const a = (i / (this.count - 1)) * this.sweep - this.sweep / 2;
    const tangent = this._forward.clone().multiplyScalar(Math.cos(a))
      .addScaledVector(this._side, Math.sin(a));

    return { position, tangent };
  }
}

/**
 * Heart — a smooth closed curve, arc-length resampled.
 *
 * A circle is naturally arc-length parameterised; a heart is NOT, so equal
 * parameter steps would bunch dominoes in the lobes and stretch them down
 * the sides. This path therefore builds a smooth curve first and samples it
 * at equal ARC LENGTH, which is the machinery every future non-circular
 * path (infinity, spiral) will need too.
 *
 * The outline comes from a symmetric control-point table (notch at top,
 * two lobes, tapering to a bottom point) run through a centripetal
 * Catmull-Rom spline. A spline is used rather than the classic
 * 16·sin³t heart because that formula has genuine CUSPS at both the notch
 * and the bottom tip — points where the tangent reverses through 180°, so
 * neighbouring dominoes would face back at each other and the chain could
 * never propagate. Catmull-Rom is C1 everywhere: curvature stays finite
 * and the tip roundness is controlled by the two points either side of it.
 *
 * The chain is open, so one gap is unavoidable on a closed outline: it is
 * placed at the TOP NOTCH, which is where a real domino heart would break
 * anyway, leaving the notch legible as the space between the two lobes.
 *
 * Orientation: the heart lies flat in the ground plane (dominoes stand on
 * the floor). Its local +y maps to the away-from-camera axis — under this
 * camera greater depth projects higher on screen — so the notch reads at
 * the top and the point at the bottom.
 */
/* ─── The heart, authored as ONE half ─────────────────────────────────
   TRACED FROM THE REFERENCE IMAGE, IN TRUE WORLD SPACE. The red heart-shaped
   tube in the reference was reduced to its CENTRELINE (ray-cast from the
   interior, inner and outer edge averaged, folded about the vertical axis,
   lightly smoothed). Measured on that centreline: width:height 1.123, notch
   depth 15.6 % of the height, widest point 29 % down from the top, lobe radius
   0.26 of the width, straight flanks at 44.7° from vertical, tip included
   angle about 90–100°. The numbers below follow it, with one change: the tip.
   Do not edit them by hand — they are data, not a formula.

   Only the RIGHT half exists: 36 control points running clockwise from the
   notch on the symmetry axis to the tip on the symmetry axis. The left half
   is produced by mirrorHalf() below — the same numbers with x negated — so
   the two sides cannot drift apart by construction.

   The points are a uniform arc-length resampling (0.085 apart) of the traced
   centreline up to the lower flank, then a straight run and a circular tip
   fillet (r = 0.17, about 40 mm once scaled to the domino spacing). The
   reference tip is nearly sharp; the path turns about 85° there, and a pair
   of dominoes cannot follow that in one step. r = 0.17 spreads the turn over
   three pairs and keeps the tightest at 44°, under the ~50° contact ceiling
   (r = 0.12 is 57°, r = 0.15 is 48°). The notch is left as traced: it sits
   inside the chain gap, so no domino stands on it, and its arms leave it at
   about 45° — an open V, not a slit.

   Outline box 1.998 × 1.791, aspect 1.116 (reference 1.123), notch depth
   15.1 % (reference 15.6 %). The aspect is a property of the WORLD footprint:
   HeartPath applies no depth stretch. */
const HEART_HALF = [
  [ 0.0000,  0.6194], [ 0.0714,  0.6673], [ 0.1336,  0.7294],
  [ 0.1978,  0.7893], [ 0.2697,  0.8394], [ 0.3512,  0.8721],
  [ 0.4377,  0.8872], [ 0.5254,  0.8879], [ 0.6118,  0.8720],
  [ 0.6946,  0.8427], [ 0.7710,  0.7995], [ 0.8391,  0.7442],
  [ 0.8948,  0.6764], [ 0.9399,  0.6010], [ 0.9732,  0.5198],
  [ 0.9946,  0.4347], [ 0.9981,  0.3470], [ 0.9953,  0.2591],
  [ 0.9833,  0.1722], [ 0.9589,  0.0878], [ 0.9262,  0.0064],
  [ 0.8860, -0.0718], [ 0.8380, -0.1454], [ 0.7867, -0.2167],
  [ 0.7291, -0.2831], [ 0.6700, -0.3481], [ 0.6066, -0.4090],
  [ 0.5416, -0.4682], [ 0.4766, -0.5273], [ 0.4116, -0.5865],
  [ 0.3466, -0.6456], [ 0.2816, -0.7048], [ 0.2166, -0.7640],
  [ 0.1516, -0.8231], [ 0.0840, -0.8790], [ 0.0000, -0.9012],
];

/** The other half: the same points, mirrored. The notch (first) and tip
 *  (last) sit ON the axis and belong to both halves, so they appear once. */
function mirrorHalf(half) {
  return half.slice(1, -1).reverse().map(([x, y]) => [-x, y]);
}

/** The closed control net: right half, then its mirror. */
function heartOutline() {
  return HEART_HALF.concat(mirrorHalf(HEART_HALF));
}

export const HEART_COUNT = 45;      // 44 outline tiles (22 × 2: the colour set
                                    //  repeats exactly, so 00 and 22 are both the
                                    //  red 1|1 and 21 and 43 the pink 3|3) plus
                                    //  the notch tile, index 44, the chain's tail

/* The chain is open: one visible gap, centred on the notch at u = 0.
   The ends of the chain stand either side of it, and the last dominoes fall
   into it. Closest approach between the two ends over 20 runs (10 start
   tiles × both contact presets): 1.8 → 4.9 mm, 2.0 → 7.6 mm, 2.2 → 10.3 mm,
   2.4 → 13.8 mm, 2.6 → 18.1 mm. 2.4 keeps the gap small (the end dominoes
   stand about 58 mm apart, centre to centre) with a real margin. */
const HEART_GAP = 2.4;              // × spacing

/* Uniform vertical trim on the authored outline. 1.00 = as traced. The heart
   is built in true world space, so no trim is used to match a camera. */
const HEART_HEIGHT = 1.00;

/* Facing of the notch tile, in degrees from the heart's horizontal (across
   its axis); positive turns it towards tile 00 (up and out of the notch),
   negative towards the tip. See HeartPath.pointAt. +41 gives it the same
   standing proportions as tiles 42 and 01 from the approved camera (broad
   face / height ≈ 0.375 vs 0.366 / 0.364; broad face ~100% of the
   neighbours' apparent width, side face ~108%; 0 read as a thin edge, +37
   as noticeably slimmer). It comes to rest with its top edge on tile 00,
   ~15.4° from horizontal, no overhang. Above ~+42 the 44 → 00 loop edge
   breaks. */
const HEART_NOTCH_TILT = 41;

/* No heart-specific spacing multiplier. The heart, like the line and the
   rainbow, describes only a curve; the universal placement code owns
   spacing, yaw and everything downstream of it. */

export class HeartPath extends DominoPath {
  /** The start hint sits over tile 22: the red 1|1 domino at the bottom of
   *  the heart, the one nearest the viewer at the 40° camera (335 mm on the
   *  1440×900 view), first after the bottom tip 21. Its wave runs 22 → 44,
   *  over the loop edge 44 → 0, and 0 → 21: the whole heart falls. Tile 0
   *  (by the top notch) is still where the numbering and colours start. */
  get hintTile() { return 22; }

  /**
   * @param {number}        count
   * @param {THREE.Vector3} direction away-from-camera axis; the heart's
   *                                  local +y is laid along it
   * @param {number}        spacing   arc-length spacing between dominoes
   * @param {number}        depthStretch  accepted for createPath()'s shared
   *        signature and IGNORED, exactly as SpiralPath ignores it. The heart
   *        is built in TRUE WORLD SPACE: the same scale on both ground axes,
   *        so it is the same shape from every camera elevation. This class
   *        used to pre-deform the outline by 1/sin(elevation) for the one
   *        design camera; that made the world footprint 322 × 531 mm, and
   *        only the design camera saw a heart — from any other elevation (an
   *        orbit, a steeper view) it read as an elongated egg.
   */
  constructor(count, direction, spacing, depthStretch = 1) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;

    /* Ground-plane frame: _up is away from the camera (screen up), _right
       is perpendicular to it. The outline is symmetric, so the sign of
       _right only decides which lobe domino 00 starts on. */
    this._up = this.direction.clone();
    this._right = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();

    /* Closed spline through the outline, in the curve's own 2-D units
       (mapped onto x/y of a Vector3 so three.js can spline it). */
    void depthStretch;
    this.depthStretch = 1;

    /* Two-pass construction. Centripetal Catmull-Rom ripples when a long
       segment follows short ones, which is how an unevenly spaced control
       net produces alternating-sign yaw. The authored half is already
       uniform, and the mirror keeps it uniform; this pass makes it exact —
       spline the control net once, resample that curve at UNIFORM arc
       length, spline the uniform net. Same silhouette, no ripple. */
    const authored = new THREE.CatmullRomCurve3(
      heartOutline().map(([x, y]) => new THREE.Vector3(x, y * HEART_HEIGHT * this.depthStretch, 0)),
      true, 'centripetal'
    );
    authored.arcLengthDivisions = 4000;
    const uniform = authored.getSpacedPoints(72).slice(0, 72);

    this.curve = new THREE.CatmullRomCurve3(uniform, true, 'centripetal');
    this.curve.arcLengthDivisions = 4000;   // dense LUT → accurate resampling

    /* The LAST index is the notch tile (see pointAt); every other index is an
       outline tile. Total path length grows with the OUTLINE count:
       (outlineCount − 1) intervals at DOMINO_SPACING plus the notch gap. The
       heart therefore gets physically LARGER with more dominoes rather than
       packing them into a fixed perimeter. The notch tile takes no outline
       spacing, so tiles 00–43 stand exactly where they did without it. */
    this.outlineCount = count - 1;
    this.spanUnits = (this.outlineCount - 1) + HEART_GAP;

    /* The loop: the notch tile (the chain's tail) knocks over tile 00, so the
       wave runs … → 43 → 44 → 00 → 01 → … round the heart. ONE directed edge
       that DominoChain treats as fixed: 44 always leads, it is never
       re-oriented, and the open topology (neighbors) is unchanged. If 00 is
       already down, 44 simply lands on it. Only HeartPath declares this. */
    this.loopEdges = [{ from: this.outlineCount, to: 0 }];
    this.arcLength = this.spacing * this.spanUnits;
    this.scale = this.arcLength / this.curve.getLength();

    /* Centre the heart on the origin, as the other paths are. */
    const box = new THREE.Box3().setFromPoints(this.curve.getSpacedPoints(400));
    this._center = box.getCenter(new THREE.Vector3());
  }

  /** Arc-length fraction for domino i. Consecutive dominoes are exactly
   *  one spacing apart; the leftover HEART_GAP straddles u = 0, which is
   *  the first control point — the notch. */
  _fractionAt(i) {
    return (i + HEART_GAP / 2) / this.spanUnits;
  }

  pointAt(i) {
    /* Notch tile: the chain's tail, standing on the notch point (u = 0), on
       the axis of symmetry, centred in the gap between tiles 43 and 00. It
       faces across the axis towards tile 00's side, turned up by
       HEART_NOTCH_TILT (+37°), so its fall meets 00 at ~8° to 00's own fall
       direction. Not the curve tangent there, which turns through ~180°
       across the V. The topology
       stays open (43 → 44 is an ordinary neighbour pair, 44 has no next, 00
       has no prev); 44 → 00 contact comes from loopEdges instead. */
    if (i === this.outlineCount) {
      const notch = this.curve.getPointAt(0).sub(this._center).multiplyScalar(this.scale);
      const position = this._right.clone().multiplyScalar(notch.x)
        .addScaledVector(this._up, notch.y);
      const side = Math.sign(position.clone().sub(this.pointAt(i - 1).position).dot(this._right)) || 1;
      const tilt = HEART_NOTCH_TILT * Math.PI / 180;
      const tangent = this._right.clone().multiplyScalar(side * Math.cos(tilt))
        .addScaledVector(this._up, Math.sin(tilt));
      return { position, tangent };
    }

    const u = this._fractionAt(i);
    const p = this.curve.getPointAt(u).sub(this._center).multiplyScalar(this.scale);
    const t = this.curve.getTangentAt(u);   // from the curve, never authored

    return {
      position: this._right.clone().multiplyScalar(p.x)
        .addScaledVector(this._up, p.y),
      tangent: this._right.clone().multiplyScalar(t.x)
        .addScaledVector(this._up, t.y),
    };
  }
}


/* ─── Infinity ────────────────────────────────────────────────────────
   After the reference ∞ icon: two ROUND lobes joined by two straight
   strands that cross in the middle, one of them broken at the crossing.

   Geometry, in shape units across the view (x) and along it (y): two lobe
   circles of radius INFINITY_LOBE_RADIUS centred at ±1, and the two lines
   through the origin TANGENT to both circles (the reference's crossing
   strands, ~55° from horizontal). The curve runs: crossing → up-right along
   one strand → round the right lobe → back through the crossing along the
   other strand → round the left lobe → back to the start. Arc and line
   meet tangentially, so there is no corner anywhere.

   THE CROSSING. A figure-8 passes the middle twice; tiles from both
   strands cannot stand on the same spot. The chain's one gap straddles the
   crossing on the first strand (exactly as before, and as the reference
   draws one stroke broken), so the second strand runs through an empty
   middle.

   Floor shape. The ∞ is laid on the floor exactly as drawn — round lobes,
   no depth stretch — so seen from above (and after the fall) it matches
   the reference. The depthStretch argument is accepted for the common
   createPath() signature and ignored.

   Only position + tangent are supplied; spacing, yaw, contact and
   propagation stay with the engine. */

export const INFINITY_COUNT = 66;   // 22 × 2 — the colour set repeats twice

/* Lobe radius relative to the lobe-centre offset (1). 0.82 matches the
   reference: lobes ~2.45 radii apart, strands crossing at ~55°. */
const INFINITY_LOBE_RADIUS = 0.82;

/* The chain's single gap at the crossing, in spacings: the first tile stands
   INFINITY_GAP_AFTER past the crossing, the last INFINITY_GAP_BEFORE short of
   it. 3.4 spacings in all is the smallest gap at which the two strands never
   touch while falling (+3.5 mm clearance at 60 and 30 fps, 9 start tiles);
   3.2 already penetrates. */
const INFINITY_GAP_AFTER = 1.0;
const INFINITY_GAP_BEFORE = 2.4;

export class InfinityPath extends DominoPath {
  /**
   * @param {number}        count
   * @param {THREE.Vector3} direction away-from-camera axis
   * @param {number}        spacing   arc-length spacing between dominoes
   * @param {number}        depthStretch  ignored: the ∞ lies on the floor unstretched
   */
  constructor(count, direction, spacing, depthStretch = 1) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;
    this._up = this.direction.clone();
    this._right = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();

    /* Dense outline, starting at the crossing on the up-right strand. */
    const r = INFINITY_LOBE_RADIUS, d = 1;
    const th = Math.asin(r / d);                 // strand angle from horizontal
    const tl = Math.sqrt(d * d - r * r);         // origin → tangent point
    const pts = [];
    const line = (x0, y0, x1, y1, m) => { for (let j = 0; j < m; j++) pts.push([x0 + (x1 - x0) * j / m, y0 + (y1 - y0) * j / m]); };
    const arc = (cx, a0, a1, m) => { for (let j = 0; j < m; j++) { const a = a0 + (a1 - a0) * j / m; pts.push([cx + r * Math.cos(a), r * Math.sin(a)]); } };
    const ux = Math.cos(th), uy = Math.sin(th);
    /* Tangent points: strand 1 (y = +x·tanθ) touches the right lobe at
       (tl·ux, tl·uy) and the left lobe at (−tl·ux, −tl·uy); strand 2 is its
       mirror (y = −x·tanθ). */
    const aR1 = Math.atan2(tl * uy, tl * ux - d), aR2 = Math.atan2(-tl * uy, tl * ux - d);
    const aL2 = Math.atan2(tl * uy, -tl * ux + d), aL1 = Math.atan2(-tl * uy, -tl * ux + d);
    line(0, 0, tl * ux, tl * uy, 400);                                   // up-right strand
    arc(d, aR1, aR2, 3000);                                              // right lobe, clockwise (the long way, through 0)
    line(tl * ux, -tl * uy, -tl * ux, tl * uy, 800);                     // back through the middle
    arc(-d, aL2, aL1 + 2 * Math.PI, 3000);                               // left lobe, anticlockwise
    line(-tl * ux, -tl * uy, 0, 0, 400);                                 // back to the start

    const cum = [0];
    for (let j = 1; j <= pts.length; j++) { const a = pts[j - 1], b = pts[j % pts.length]; cum.push(cum[j - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    this._pts = pts; this._cum = cum; this.curveLength = cum[pts.length];

    /* Same span rule as every other open chain: (count − 1) intervals of
       one spacing, plus the gap. */
    this.spanUnits = (count - 1) + INFINITY_GAP_AFTER + INFINITY_GAP_BEFORE;
    this.arcLength = this.spacing * this.spanUnits;
    this.scale = this.arcLength / this.curveLength;
  }

  pointAt(i) {
    /* Domino i sits (i + gap/2) spacings along the curve from the
       crossing, so the leftover gap straddles it. */
    const s = ((i + INFINITY_GAP_AFTER) / this.spanUnits) * this.curveLength;
    const pts = this._pts, cum = this._cum, n = pts.length;
    let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
    const a = pts[lo], b = pts[(lo + 1) % n], u = (s - cum[lo]) / (cum[lo + 1] - cum[lo]);
    const x = (a[0] + (b[0] - a[0]) * u) * this.scale, y = (a[1] + (b[1] - a[1]) * u) * this.scale;
    const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty);
    return {
      position: this._right.clone().multiplyScalar(x).addScaledVector(this._up, y),
      tangent: this._right.clone().multiplyScalar(tx / l).addScaledVector(this._up, ty / l),
    };
  }
}


/* ─── Treble clef (path key 'treble-clef') ───────────────────────────
   Traced from the reference clef — top loop, stem, hook curling into the
   dot, belly, inner curl, S-curve — and laid out tile by tile. The layout
   is stored as a table (CLEF_TILES: x, y in mm, y = away from the camera,
   and the unit tangent), because the stroke meets itself and the
   junctions needed hand-tuned positions that no formula reproduces.

   THE FALL STARTS IN THE MIDDLE OF THE CURL. The stem is one unbroken
   straight line. Tile 0 is the tip of the inner curl; one click there
   fells everything:
     0  inner curl, from the tip outwards to the stem. Its last tile stands
        square to the stem and knocks the two stem tiles either side of
        its axis at once (both placed mirror-symmetric about it, so they
        are struck at the same angle in the same frame)
     1  stem upwards from the curl, round the top loop anticlockwise and
        down its right side, stopping short of the stem   (split: curl)
     2  the ring, straight on from the curl: leaves the stem tile just
        below the curl (falling down) to the right, starts a little below
        the curl's end and runs clockwise down the right side of the
        belly, stopping short of the stem at the bottom   (split: stem)
     3  bottom of the belly: leaves the stem at the bottom, runs clockwise
        along the bottom, up the left side and into the S-curve
                                                          (split: stem)
     4  stem downwards from the curl, round the hook into the dot
                                                          (split: curl)
   Each split is a loopEdge (an ordinary fixed contact pair, as Heart and
   Flower use). A domino only falls forwards, and the curl reaches the
   stem from below, so with an unbroken stem the stem above the curl and
   the top loop fall upwards — the reverse of how the clef is written.
   A line that ends next to another (the ring at the bottom, both sides of
   the S-curve) stops short of it: its last tile falls towards it and must
   not land on tiles that have already fallen.
   Values were chosen from sweeps (FPS 60 and 30), in the middle of the
   range where every branch starts and no unrelated tiles touch: curl's
   last tile 33 mm from the stem axis (works 30–36), stem tiles 16.5 mm
   either side of its axis (works 14.5–18.5); the ring's first tile 3 mm
   below (along the stem tile's fall; 2 mm until 2026-10-30, moved 1 mm so
   the stem tile is ≥ 0.21 rad over when it strikes, was 0.106 at the
   12.5 rad/s pace) and 24.5 mm right of the stem tile that knocks it, which stands
   square in the stem so it falls straight down and lies in line on the
   next stem tile (works 22–26.5), heading −25° (works −35…−15);
   bottom-left 28 mm from the stem (works 23–33); the stem tile that
   starts the bottom-left branch turned 12° towards it. Clicking anywhere
   else fells that tile's strand from there on plus every branch split
   off downstream.

   SHAPE. The big lower curl is ONE logarithmic spiral (centre 690, 560;
   radius 141 mm at the top, growing 9 % per radian clockwise): the right
   half and the left half are the same curve, so the radius grows evenly
   all the way round (right half 154–173 mm, bottom and left 193–226 mm,
   within ±3 % of an even rise, then on into the S-curve). Each branch leaves its stem tile on a short
   blend onto the spiral. The S-curve passes behind the stem (each side
   stops short of it) and runs up into the top loop. The loop leaves the
   stem on an easement (curvature rising from 0 to 1/68 mm over 80 mm),
   turns on a 68 mm radius and eases out over 70 mm into its right side,
   where the radius keeps growing, the same way the big curl's does. The
   inner curl and the hook into the dot are as before.
   Turns stay under the Flower's 32.8° between neighbours (tightest: the
   dot, 31°); radius ≥ 68 mm everywhere except the dot (59 mm, unchanged);
   spacing 31.0–31.6 mm everywhere.

   Colours run along each strand like the spiral's (consecutive tiles never
   share a colour) and follow the chain from the red start tile: the curl,
   the ring and the bottom-left strand read as one spiral, so the ring
   starts one colour after the curl's last tile and the bottom-left strand
   one after the ring's. The two stem strands can't also continue (their
   first tiles stand beside the ring's), so they start on contrasting
   colours (up: red, down: blue). Tiles within 6 cm of each other are at
   least 5 colours apart, within 11 cm at least 2 (except the two spiral
   hand-overs, which continue the gradient) — no two identical dominoes
   stand side by side.
   Laid on the floor as drawn (no depth stretch) and pushed CLEF_OFFSET away
   from the camera; entry.js views it from its own, steeper elevation
   (CLEF_ELEVATION) so its long axis is not squashed.

   Only position + tangent (and the topology) are supplied; spacing, yaw,
   contact and propagation stay with the engine. */

const CLEF_TILES = [
  633.1,544.5,-0.611,0.792, 617.4,571.7,-0.378,0.926, 610.4,602.2,-0.070,0.998, 612.7,633.4,0.210,0.978, 622.9,663.1,0.439,0.898, 641.1,688.4,0.769,0.639,
  668.1,704.4,0.936,0.353, 698.5,710.3,1.000,0.021, 731.1,726.8,-0.021,1.000, 730.5,758.0,-0.021,1.000, 729.8,789.3,-0.021,1.000, 729.2,820.5,-0.021,1.000,
  728.5,851.7,-0.021,1.000, 727.9,883.0,-0.021,1.000, 727.2,914.2,-0.021,1.000, 726.6,945.5,-0.021,1.000, 725.9,976.7,-0.021,1.000, 725.3,1007.9,-0.021,1.000,
  724.6,1039.2,-0.021,1.000, 724.0,1070.7,0.001,1.000, 725.3,1102.1,0.111,0.994, 732.8,1132.6,0.392,0.920, 751.0,1158.0,0.751,0.661, 778.5,1172.7,0.967,0.256,
  809.7,1173.6,0.979,-0.204, 838.0,1160.4,0.785,-0.620, 858.0,1136.3,0.484,-0.875, 868.6,1106.7,0.192,-0.981, 870.3,1075.4,-0.092,-0.996, 862.7,1044.9,-0.376,-0.927,
  847.5,1017.3,-0.570,-0.822, 827.7,992.9,-0.680,-0.733, 805.2,970.8,-0.740,-0.673, 756.4,691.3,0.906,-0.423, 783.6,677.1,0.833,-0.554, 807.7,657.5,0.704,-0.710,
  827.3,633.2,0.545,-0.838, 841.6,605.5,0.370,-0.929, 850.2,575.6,0.183,-0.983, 853.0,544.6,-0.006,-1.000, 849.8,513.6,-0.193,-0.981, 841.0,483.7,-0.370,-0.929,
  826.9,455.9,-0.531,-0.847, 808.1,431.1,-0.673,-0.739, 710.4,379.5,-0.979,-0.204, 679.7,374.0,-0.992,-0.123, 648.5,373.7,-0.994,0.112, 618.0,380.1,-0.959,0.284,
  589.0,391.3,-0.902,0.432, 562.0,406.9,-0.823,0.568, 537.8,426.5,-0.726,0.688, 516.9,449.6,-0.613,0.790, 499.7,475.6,-0.488,0.873, 486.5,503.9,-0.353,0.936,
  477.7,533.8,-0.213,0.977, 473.3,564.7,-0.070,0.998, 473.4,595.8,0.073,0.997, 477.8,626.7,0.212,0.977, 486.5,656.6,0.346,0.938, 499.3,685.1,0.468,0.884,
  515.4,711.7,0.563,0.827, 534.2,736.6,0.639,0.769, 555.1,759.8,0.696,0.718, 577.5,781.6,0.737,0.676, 600.9,802.1,0.764,0.645, 625.0,821.9,0.780,0.625,
  649.5,841.3,0.787,0.617, 731.8,693.8,0.021,-1.000, 732.5,662.2,0.021,-1.000, 733.1,630.6,0.021,-1.000, 733.8,599.0,0.021,-1.000, 734.4,567.5,0.021,-1.000,
  735.1,535.9,0.021,-1.000, 735.8,504.3,0.021,-1.000, 736.4,472.7,0.021,-1.000, 737.1,441.1,0.021,-1.000, 737.7,409.5,-0.187,-0.982, 738.4,377.9,0.021,-1.000,
  739.1,346.4,0.021,-1.000, 739.7,314.8,0.021,-1.000, 740.4,283.2,0.021,-1.000, 741.0,251.6,0.021,-1.000, 735.7,220.6,-0.289,-0.957, 721.5,192.8,-0.559,-0.829,
  703.4,167.2,-0.644,-0.765, 679.6,146.9,-0.860,-0.510, 650.3,136.3,-0.993,-0.120, 619.4,139.6,-0.924,0.382, 592.9,156.2,-0.732,0.682, 577.3,183.1,-0.280,0.960,
  577.1,214.2,0.250,0.968, 592.6,241.2,0.712,0.702, 619.6,256.6,0.971,0.240, 650.6,256.5,0.960,-0.280,
];
const CLEF_STRANDS = [[0,8], [8,25], [33,11], [44,23], [67,27]];
const CLEF_SPLITS = [[7,8], [7,67], [67,33], [76,44]];

const CLEF_OFFSET = 300;                       // mm away from the camera
const CLEF_STRAND_COLOURS = [0, 21, 8, 19, 15];    // first colour of each strand (curl, up, ring, bottom-left, down)

export const TREBLE_CLEF_COUNT = CLEF_TILES.length / 4;

export class ClefPath extends DominoPath {
  /**
   * @param {number}        count
   * @param {THREE.Vector3} direction away-from-camera axis (the clef's "up")
   * @param {number}        spacing   unused: the table is laid out at the
   *                                  standard DOMINO_HEIGHT · 0.62
   */
  constructor(count, direction, spacing) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;
    this._up = this.direction.clone();
    this._right = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();
    this.strands = CLEF_STRANDS.map(([first, n]) => ({ first, n }));
    this.loopEdges = CLEF_SPLITS.map(([from, to]) => ({ from, to }));
    const xs = [], ys = [];
    for (let i = 0; i < CLEF_TILES.length; i += 4) { xs.push(CLEF_TILES[i]); ys.push(CLEF_TILES[i + 1]); }
    this._c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2 - CLEF_OFFSET];
  }

  _strand(i) { return this.strands.find((s) => i >= s.first && i < s.first + s.n) || null; }

  /** Colour of tile i as an index into the colour set: one step per tile
   *  along its strand (like the spiral), from the strand's own offset. */
  colorIndex(i, setLength = 22) {
    const s = this._strand(i), k = this.strands.indexOf(s);
    return (CLEF_STRAND_COLOURS[k % CLEF_STRAND_COLOURS.length] + (i - s.first)) % setLength;
  }

  neighbors(i) {
    const s = this._strand(i);
    if (!s) return { prev: null, next: null };
    return { prev: i > s.first ? i - 1 : null, next: i < s.first + s.n - 1 ? i + 1 : null };
  }

  pointAt(i) {
    const [x, y, tx, ty] = CLEF_TILES.slice(4 * i, 4 * i + 4);
    return {
      position: this._right.clone().multiplyScalar((x - this._c[0]) / 1000).addScaledVector(this._up, (y - this._c[1]) / 1000),
      tangent: this._right.clone().multiplyScalar(tx).addScaledVector(this._up, ty),
    };
  }
}

/* ─── Flower ──────────────────────────────────────────────────────────
   Five round petals with a separate circle in the middle, after the
   reference drawing: the petals almost touch, so the notches between them
   run deep towards the centre.

   TWO closed rings, one path:
     · petals — indices 0 … FLOWER_PETAL_TILES − 1. Built like the heart's
       outline: five circles (the petals) joined by small concave arcs (the
       notches), so every bend has a known minimum radius. The notch radius
       is what limits the turn between neighbouring tiles; it is set so the
       sharpest turn stays well under the heart's and the spiral's.
     · centre — the next FLOWER_CENTRE_TILES indices: a circle round the
       middle, its size set by its own tile count.
   neighbors() keeps the two rings apart: no tile of one is a neighbour of a
   tile of the other, so a wave on the petals never reaches the centre and
   the centre is started by its own click. Each ring closes through one
   loop edge (last → first), exactly like the heart's notch edge.

   True world space, like the heart: no depth stretch, so the five petals
   are identical (exact 5-fold symmetry). From the approved camera the near
   petals still look larger — that is the camera's perspective, not the
   path; a depth stretch does not change it (measured), only enlarging the
   far petals would, which would break the symmetry.

   Size, at the shared spacing: 70 petal tiles (2.20 m) — petal tip 329 mm
   from the centre, notches 108 mm deep and rounded at 61 mm, the sharpest
   turn between neighbours 29.1° (heart 43.8°). The centre ring is 22 tiles,
   radius 110 mm (0.33 of the petal tip), 110 mm clear of the notches.
   A smaller flower needs a smaller notch rounding, which the turn limit
   does not allow.

   Colours: each ring runs the 22-colour set ONCE (colorIndex()), starting
   with red at the ring's first tile.

   Start tiles (2026-10-25): each ring's first tile is where a viewer clicks
   first, so it sits at the front, nearest the main camera, and is red. The
   petal ring's tile 0 is on the left front petal, mid front edge, on the
   petal arc (not in a notch); the centre ring's first tile is the front of
   that ring. Only the numbering round each ring (and so the colour start
   and the loop-edge seam, which always runs last → first) moved: tile
   positions, spacing, count, shape and fall direction are unchanged.
   Only position, tangent and colour index are supplied. */

const FLOWER_PETAL_TILES = 70;
const FLOWER_CENTRE_TILES = 22;
export const FLOWER_COUNT = FLOWER_PETAL_TILES + FLOWER_CENTRE_TILES;

const FLOWER_PETALS = 5;
const FLOWER_PETAL_RADIUS = 0.5;     // shape units; only ratios matter
const FLOWER_PETAL_OFFSET = 1.1;     // petal centre from the flower centre (2.2 × radius)
const FLOWER_NOTCH_RADIUS = 0.3;     // rounding of the notch between petals (0.6 × radius)
const FLOWER_DEPTH_STRETCH = 1;      // true world space
const FLOWER_SEAM_AT = 0.3;          // reference point: fraction along the top petal
/* First tile of each ring, counted in tiles round the ring from the old
   numbering (petal tile 0 on the top petal, centre tile 0 on its right):
   36 puts petal tile 0 on the red 1|1 tile in the front edge of the left
   front petal (34 until 2026-10-25, two tiles earlier; the owner moved the
   start onto the 1|1 tile), 17 puts the centre ring's first tile at its
   front. Whole tiles, so every position is exactly where a tile already
   stood. */
const FLOWER_PETAL_START = 36;
/* Pip faces stay on their PHYSICAL tiles when the start moves: tile i now
   stands where tile (i + FLOWER_FACE_SHIFT) stood when the faces were
   chosen (FLOWER_PETAL_START was 34), so its faces are computed for that
   index. */
const FLOWER_FACE_SHIFT = FLOWER_PETAL_START - 34;
const FLOWER_CENTRE_START = 17;
/* Rainbow start: the first tile of each ring is red (colour 0). */
/* Hand-picked faces (owner's choice, 2026-10-25), keyed by the index the
   tile had when the faces were chosen (start 34): that tile 2, in the front
   row of the left front petal, shows 1|1 instead of 2|1 — it is now the
   start, petal tile 0. Its neighbours (5|5 before it, 2|2 after it) still
   differ from it. */
const FLOWER_FACE_OVERRIDES = { 2: { top: 1, bottom: 1 } };
const FLOWER_PETAL_SEAM_COLOUR = 0;
const FLOWER_CENTRE_SEAM_COLOUR = 0;

export class FlowerPath extends DominoPath {
  constructor(count, direction, spacing) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;
    this._up = this.direction.clone();
    this._right = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();

    this.petalCount = FLOWER_PETAL_TILES;
    this.centreCount = count - FLOWER_PETAL_TILES;
    const P = this.petalCount, C = this.centreCount;
    this.loopEdges = [{ from: P - 1, to: 0 }, { from: P + C - 1, to: P }];

    /* Petal outline in shape units: arcs of the five petal circles and the
       five concave notch arcs between them, in order round the flower. */
    const r = FLOWER_PETAL_RADIUS, f = FLOWER_NOTCH_RADIUS, k = FLOWER_DEPTH_STRETCH;
    const n = FLOWER_PETALS, step = (2 * Math.PI) / n;
    const petal = (i) => { const a = Math.PI / 2 + i * step; return [FLOWER_PETAL_OFFSET * Math.cos(a), FLOWER_PETAL_OFFSET * Math.sin(a)]; };
    const notches = [];
    for (let i = 0; i < n; i++) {
      /* Notch circle: tangent to petals i and i+1 from outside, on the
         bisector between them, the outer of the two solutions. */
      const am = Math.PI / 2 + (i + 0.5) * step, half = step / 2;
      const d = FLOWER_PETAL_OFFSET * Math.cos(half) + Math.sqrt((r + f) ** 2 - (FLOWER_PETAL_OFFSET * Math.sin(half)) ** 2);
      const c = [d * Math.cos(am), d * Math.sin(am)];
      const tan = (p) => { const dx = c[0] - p[0], dy = c[1] - p[1], l = Math.hypot(dx, dy); return [p[0] + r * dx / l, p[1] + r * dy / l]; };
      notches.push({ c, a: tan(petal(i)), b: tan(petal((i + 1) % n)) });
    }
    const pts = [];
    const arc = (cx, cy, rad, a0, a1, ccw, m) => {
      if (ccw) { while (a1 < a0) a1 += 2 * Math.PI; } else { while (a1 > a0) a1 -= 2 * Math.PI; }
      for (let j = 0; j < m; j++) { const t = a0 + (a1 - a0) * j / m; pts.push([cx + rad * Math.cos(t), cy + rad * Math.sin(t)]); }
    };
    const angle = (p, c) => Math.atan2(p[1] - c[1], p[0] - c[0]);
    const marks = [];
    for (let i = 0; i < n; i++) {
      const c = petal(i), from = notches[(i + n - 1) % n].b, to = notches[i].a;
      marks.push(pts.length);
      arc(c[0], c[1], r, angle(from, c), angle(to, c), true, 1600);
      const N = notches[i];
      arc(N.c[0], N.c[1], f, angle(N.a, N.c), angle(N.b, N.c), false, 400);
    }
    marks.push(pts.length);
    for (const p of pts) p[1] *= k;

    /* Arc length along the stretched outline; scale so the petal ring is
       exactly P spacings round — the seam pair is an ordinary pair. */
    const cum = [0];
    for (let j = 1; j <= pts.length; j++) { const a = pts[j - 1], b = pts[j % pts.length]; cum.push(cum[j - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const L = cum[pts.length], scale = (P * spacing) / L;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [x, y] of pts) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    this._c = [(minX + maxX) / 2, (minY + maxY) / 2];
    this._pts = pts; this._cum = cum; this._L = L; this.scale = scale;
    const top0 = cum[marks[0]], top1 = cum[marks[0] + 1600];
    this._s0 = top0 + (top1 - top0) * FLOWER_SEAM_AT - 0.5 * L / P + FLOWER_PETAL_START * L / P;

    /* Centre ellipse (R, k·R) with perimeter exactly C spacings. */
    let per = 0; const M = 4000;
    for (let j = 0; j < M; j++) { const t0 = 2 * Math.PI * j / M, t1 = 2 * Math.PI * (j + 1) / M; per += Math.hypot(Math.cos(t1) - Math.cos(t0), k * (Math.sin(t1) - Math.sin(t0))); }
    this._R = (C * spacing) / per;
    this._ecum = [0]; this._et = [0];
    for (let j = 1; j <= M; j++) { const t0 = 2 * Math.PI * (j - 1) / M, t1 = 2 * Math.PI * j / M; this._ecum.push(this._ecum[j - 1] + this._R * Math.hypot(Math.cos(t1) - Math.cos(t0), k * (Math.sin(t1) - Math.sin(t0)))); this._et.push(t1); }
  }

  /** Colour of tile i as an index into the 22-colour set: the set runs once
   *  round each ring, starting at that ring's seam colour. */
  colorIndex(i, setLength = 22) {
    const P = this.petalCount, C = this.centreCount;
    const [j, n, start] = i < P ? [i, P, FLOWER_PETAL_SEAM_COLOUR] : [i - P, C, FLOWER_CENTRE_SEAM_COLOUR];
    const offset = Math.ceil((start * n) / setLength);
    return Math.floor((((j + offset) % n) * setLength) / n);
  }

  /** Pip faces of a petal tile. The petal ring stretches the 22 colours over
   *  70 tiles, so about three neighbours share a colour; giving each tile the
   *  faces of a different set entry (stepping 5 through the set, which is
   *  coprime with 22) makes every petal tile differ from its neighbours.
   *  Colours are untouched. The centre ring keeps its set faces. */
  facesAt(i, set) {
    if (i >= this.petalCount) return null;
    const k = (i + FLOWER_FACE_SHIFT) % this.petalCount;   // index at the time the faces were chosen
    if (FLOWER_FACE_OVERRIDES[k]) return FLOWER_FACE_OVERRIDES[k];
    const f = set[(k * 5 + 3) % set.length];
    return { top: f.top, bottom: f.bottom };
  }

  neighbors(i) {
    const P = this.petalCount, C = this.centreCount;
    if (i < 0 || i >= P + C) return { prev: null, next: null };
    const [a, b] = i < P ? [0, P] : [P, P + C];
    return { prev: i > a ? i - 1 : null, next: i < b - 1 ? i + 1 : null };
  }

  _toWorld(x, y, tx, ty) {
    const l = Math.hypot(tx, ty);
    return {
      position: this._right.clone().multiplyScalar(x).addScaledVector(this._up, y),
      tangent: this._right.clone().multiplyScalar(tx / l).addScaledVector(this._up, ty / l),
    };
  }

  pointAt(i) {
    const P = this.petalCount, k = FLOWER_DEPTH_STRETCH;
    if (i < P) {
      const pts = this._pts, cum = this._cum, L = this._L, n = pts.length;
      let s = (this._s0 + (i * L) / P) % L; if (s < 0) s += L;
      let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
      const a = pts[lo], b = pts[(lo + 1) % n], u = (s - cum[lo]) / (cum[lo + 1] - cum[lo]);
      const x = (a[0] + (b[0] - a[0]) * u - this._c[0]) * this.scale, y = (a[1] + (b[1] - a[1]) * u - this._c[1]) * this.scale;
      return this._toWorld(x, y, b[0] - a[0], b[1] - a[1]);
    }
    /* Centre ring, round the flower's centre (the petal layout's origin). */
    const j = i - P, C = this.centreCount, per = this._ecum[this._ecum.length - 1];
    let s = (((j - 0.5 + FLOWER_CENTRE_START) * per) / C) % per; if (s < 0) s += per;
    let lo = 0, hi = this._ecum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (this._ecum[m] <= s) lo = m; else hi = m; }
    const t = this._et[lo] + (this._et[lo + 1] - this._et[lo]) * (s - this._ecum[lo]) / (this._ecum[lo + 1] - this._ecum[lo]);
    const R = this._R;
    const x = R * Math.cos(t) - this._c[0] * this.scale, y = k * R * Math.sin(t) - this._c[1] * this.scale;
    return this._toWorld(x, y, -Math.sin(t), k * Math.cos(t));
  }
}


/* ─── Spiral ──────────────────────────────────────────────────────────
   An Archimedean spiral, r = r0 + b·θ, which is the one spiral family
   whose turns are a CONSTANT distance apart — 2πb, independent of how far
   out you are. That property is the whole reason for choosing it here: the
   clearance between neighbouring turns is a single number that can be
   checked once, rather than something that tightens as the curve winds in
   (a logarithmic spiral) or blows up (a hyperbolic one).

   Open, not closed: the first and last tiles are at opposite ends, the
   curve never crosses itself, and there is no gap to place.

   Sizing. The path budget is FIXED: 65 intervals at the shared spacing is
   ~2043 mm of curve, and the three constants below spend it. They are
   RATIOS only — the constructor scales the whole curve so its arc length
   matches the budget, so changing the sweep changes the real radius too.

   What the budget buys, measured rather than guessed:

     · 2.0 turns, coils 0.7 × the inner radius apart: a tight centre
       winding out through evenly spaced coils to a loose outer arm. The
       previous values (1.3 turns, coils 1.15 × inner apart) left a hollow
       middle barely smaller than the outer coil, so only one-and-a-bit
       rings were visible and the shape read as two overlapping loops
       rather than as a spiral.
     · Measured: 1.96 turns, inner radius 58 mm, outer 266 mm (a 4.6×
       expansion), spacing 29.4–31.4 mm, max turn-per-tile 58°, minimum
       neighbour OBB clearance +10.7 mm with zero overlaps.
     · The turn count is capped by CURVATURE, not by looks. At 2.4 turns
       the centre reaches 69° of turn per tile, and at that angle a tile's
       forward sweep is nearly perpendicular to its predecessor's, so it
       clips the tile BEHIND it — the backward-oriented edge then hands
       that tile an impulse and one tile of reverse propagation appears
       (measured: hitting 33 also toppled 32, which then jammed). 58° is
       inside the safe range. More turns needs either more tiles or a
       propagation rule that ignores contacts behind the wavefront.
     · Coil gap cannot be bought with the TURN_GAP ratio: it scales the
       inner radius and the gap together, so raising it 0.7 → 1.0 shrank
       the centre by the same factor and left coil clearance unchanged.
       Fewer turns is the only lever, which is the trade made here.

   Same architecture as every other path here: an arc-length table built
   once and inverted, so t is never assumed proportional to distance, and
   only position + tangent are exposed. No spiral-specific spacing,
   physics, collision or propagation; indexing stays sequential, so the
   shared prev/next topology needs no special case. */

const SPIRAL_BASE_COUNT = 158;      // 3 full turns' worth — the approved
                                    //  outer geometry. This number, and ONLY
                                    //  this number, sets the physical scale,
                                    //  so extending the tail below cannot
                                    //  move an existing tile.

/* Inward extension: tiles added past the old innermost tile, continuing the
   SAME r = r0 + b·θ progression to negative θ at the same 31.4 mm arc
   spacing and the same 106.9 mm coil gap.

   Ten were requested; eight is the most the curve can carry. At the
   unchanged gap only 298.7 mm of curve exists between the old innermost
   tile (r = 100.8 mm) and r = 0 — 9.5 tile intervals — so ten tiles do not
   fit at ANY radius, collision aside. The binding practical limit arrives
   first: yaw per contact is spacing/r, and at eight tiles the innermost
   radius is 40.1 mm, i.e. 44.9° per contact — inside the ceiling the
   original spiral already ran at (51.9°). A ninth tile lands at 33 mm /
   55°, past it. Side clearance is not the limit: the 31.4 mm chord between
   neighbours stays above the 25 mm tile width down to r ≈ 14 mm. */
const SPIRAL_INNER_EXTRA = 8;

const SPIRAL_FULL_COUNT = SPIRAL_BASE_COUNT + SPIRAL_INNER_EXTRA;   // 166, the whole curve
/* Shortened spiral (2026-10-25): the outermost 63 tiles of the full
   166-tile spiral are left off, and the 2 innermost too, so the remaining
   101 stand exactly where tiles 63…163 stood — same coils, spacing and
   direction, 2.54 turns, outer radius 332 mm (was 421), inner end at 60 mm
   (was 40). It falls in ≈ 9.6 s at pace L (was 16 s) with no spiral-specific
   speed. The colour rule is unchanged (from tile 0).
   Why 2 at the centre: with the full tight centre the two innermost tiles
   met their neighbour before 15° of fall (an early contact) and the last
   tile was hidden from the main camera; leaving 2 off removes both — the
   smallest cut that does. */
const SPIRAL_SKIP_OUTER = 63;
const SPIRAL_SKIP_INNER = 2;
export const SPIRAL_COUNT = SPIRAL_FULL_COUNT - SPIRAL_SKIP_OUTER - SPIRAL_SKIP_INNER;

const SPIRAL_INNER = 1;             // inner radius, normalised
const SPIRAL_TURN_GAP = 1.06;       // radial distance between turns / inner
const SPIRAL_SWEEP = 18.85;         // total θ, radians (= 3.0 turns)

export class SpiralPath extends DominoPath {
  constructor(count, direction, spacing, depthStretch = 1) {
    super(count);
    this.direction = direction.clone().setY(0).normalize();
    this.spacing = spacing;

    this._up = this.direction.clone();
    this._right = new THREE.Vector3(-this.direction.z, 0, this.direction.x).normalize();

    this.r0 = SPIRAL_INNER;
    this.b = SPIRAL_TURN_GAP / (Math.PI * 2);
    this.sweep = SPIRAL_SWEEP;
    /* The spiral is a WORLD-space circle, so it takes no depth stretch.
       The stretch exists to pre-compensate the camera's foreshortening for
       shapes that must READ as a silhouette (heart, infinity); applying it
       here turned r·cosθ / r·sinθ into an ellipse. Argument accepted and
       ignored so the shared createPath signature stays uniform. */
    void depthStretch;
    this.depthStretch = 1;

    /* Scale is fixed by the BASE sweep alone: length of θ ∈ [0, sweep]
       against the 157 intervals that stretch of curve has always carried.
       Any inward extension then inherits that scale instead of rescaling
       the whole spiral, which is what keeps the outer geometry identical. */
    const base = this._measure(0, this.sweep);
    this.scale = (this.spacing * (SPIRAL_BASE_COUNT - 1)) / base.length;

    /* How far below θ = 0 the extra tiles reach. Arc length inward from
       θ = 0 is r0·t − b·t²/2 for t = −θ, so t comes from the quadratic;
       the smaller root is the one before the curve turns back on itself.
       A negative discriminant means the request exceeds the curve that
       exists (max inward arc = r0²/2b) — clamped rather than faked. */
    const extra = Math.max(0, SPIRAL_FULL_COUNT - SPIRAL_BASE_COUNT);
    const wantInward = (extra * this.spacing) / this.scale;
    const disc = this.r0 * this.r0 - 2 * this.b * wantInward;
    this.thetaMin = disc > 0
      ? -(this.r0 - Math.sqrt(disc)) / this.b
      : -this.r0 / this.b;

    /* Arc-length table over the whole curve, extension included. */
    const full = this._measure(this.thetaMin, this.sweep, 60000);
    this._th = full.th;
    this._s = full.s;
    this.curveLength = full.length;

    /* Open path: (count − 1) intervals of one spacing. */
    this.arcLength = this.spacing * (count - 1);
  }

  /* Cumulative arc length over a θ range, sampled uniformly. */
  _measure(from, to, N = 40000) {
    const th = new Float64Array(N + 1);
    const s = new Float64Array(N + 1);
    let acc = 0;
    let prev = this._raw(from);
    for (let k = 0; k <= N; k++) {
      const t = from + ((to - from) * k) / N;
      const q = this._raw(t);
      if (k > 0) acc += Math.hypot(q.x - prev.x, q.z - prev.z);
      th[k] = t;
      s[k] = acc;
      prev = q;
    }
    return { th, s, length: acc };
  }

  _raw(th) {
    const r = this.r0 + this.b * th;
    return { x: r * Math.cos(th), z: r * Math.sin(th) * this.depthStretch };
  }

  _thetaAtLength(s) {
    const table = this._s;
    let lo = 0, hi = table.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (table[mid] <= s) lo = mid; else hi = mid;
    }
    const span = table[hi] - table[lo];
    const f = span > 0 ? (s - table[lo]) / span : 0;
    return this._th[lo] + (this._th[hi] - this._th[lo]) * f;
  }

  pointAt(i) {
    /* Traversed OUTSIDE-IN: index 0 is the loose outer tail, the last index
       is the tight centre. The curve itself is unchanged — only the
       direction it is walked, so the arc-length parameter runs backwards
       and the tangent (which is what yaw is derived from) flips with it. */
    const u = 1 - (i + SPIRAL_SKIP_OUTER) / (SPIRAL_FULL_COUNT - 1);
    const th = this._thetaAtLength(u * this.curveLength);
    const q = this._raw(th);
    const position = this._right.clone().multiplyScalar(q.x * this.scale)
      .addScaledVector(this._up, q.z * this.scale);

    /* Analytic derivative of the stretched curve. */
    const r = this.r0 + this.b * th;
    const dx = this.b * Math.cos(th) - r * Math.sin(th);
    const dz = (this.b * Math.sin(th) + r * Math.cos(th)) * this.depthStretch;
    const len = -Math.hypot(dx, dz);   // negative: face inward, not outward
    const tangent = this._right.clone().multiplyScalar(dx / len)
      .addScaledVector(this._up, dz / len);

    return { position, tangent };
  }
}

/** Registry — every path the stage can be switched to. */
export function createPath(kind, { count, direction, spacing, depthStretch = 1 }) {
  switch (kind) {
    case 'line':     return new LinePath(count, direction, spacing);
    case 'rainbow':  return new RainbowPath(count, direction, spacing);
    /* Heart stays available but is not the active layout — its silhouette
       is unresolved and its 48.7° tip yaw is at the contact ceiling. */
    case 'heart':    return new HeartPath(count, direction, spacing, depthStretch);
    case 'infinity': return new InfinityPath(count, direction, spacing, depthStretch);
    case 'treble-clef': return new ClefPath(count, direction, spacing);
    case 'spiral':   return new SpiralPath(count, direction, spacing, depthStretch);
    case 'flower':   return new FlowerPath(count, direction, spacing);
    default: throw new Error('unknown path: ' + kind);
  }
}
