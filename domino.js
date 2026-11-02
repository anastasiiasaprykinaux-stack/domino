/**
 * Master Domino — one geometry, many colour variants.
 *
 *   DominoRoot (THREE.Group)   ← pivot: bottom FRONT edge, on the ground
 *     └── DominoMesh (Group)   ← the actual body + pips, offset so it stands
 *           ├── domino_body
 *           ├── domino_divider
 *           └── pip_*
 *
 * Rotating DominoRoot on +X tips the domino forward around its bottom edge.
 * Stage 1 never does that — the structure is only prepared for it.
 */
import * as THREE from 'three';
import { DominoFallSimulation, DOMINO_STATE } from './domino-physics.js';
export { DOMINO_STATE };

/* ─── Dimensions (metres, life-size domino) ───────────────────────────── */
/* Ratios measured off the Figma export (ref-crimson.png, 110 × 223 px body):
   w/h 0.493 · corner radius 0.125w · pip Ø 0.209w · divider 0.79w wide.
   Depth is the one value the 2D reference can't give — set by eye. */
export const DOMINO_WIDTH  = 0.025;
export const DOMINO_HEIGHT = 0.0507;   // 0.493 width/height ratio
export const DOMINO_DEPTH  = 0.009;    // assumption: not derivable from the PNG
export const DOMINO_RADIUS = 0.00313;  // 0.125 × width
export const DOMINO_BEVEL  = 0.00055;  // edge break on front + back faces

/* ─── Colour system ───────────────────────────────────────────────────── */
/* Crimson is the master variant, sampled from the Figma export. */
export const DOMINO_COLORS = {
  crimson: '#EF444C',
  blue:    '#3B7BEF',
  yellow:  '#EFB53B',
  green:   '#3BB86B',
};
export const DOMINO_COLOR  = DOMINO_COLORS.crimson;
export const PIP_COLOR     = '#F4F4F4';  // reads as the reference's pure white under the key light
/* The divider in the reference is a darker tint of the shell, not white —
   it is derived per variant in createDividerMaterial(). */
export const DIVIDER_DARKEN = 0.055;

/** Resolve a palette key ("crimson") or any css/hex colour to a hex string. */
export function resolveColor(color) {
  return DOMINO_COLORS[color] || color;
}

/* ─── Pips ────────────────────────────────────────────────────────────── */
const PIP_RADIUS   = DOMINO_WIDTH * 0.1045;  // Ø 0.209 × width
const PIP_RELIEF   = 0.00028;                // how far a pip stands proud
const DIVIDER_LEN  = DOMINO_WIDTH * 0.79;
const DIVIDER_W    = DOMINO_HEIGHT * 0.011;
const DIVIDER_RELIEF = 0.00008;              // barely a hairline, printed-thin

/* Pip placement, measured off the reference: three per half on a
   descending diagonal, spaced 0.2815w across and 0.1345h down, each
   half's group centred 0.2413h from the middle of the face. */
const PIP_SPREAD_X  = DOMINO_WIDTH  * 0.279;
const PIP_SPREAD_Y  = DOMINO_HEIGHT * 0.1345;
const PIP_HALF_RISE = DOMINO_HEIGHT * 0.240;

/** Pip positions inside one half-face, in normalised (-1..1) coordinates. */
const PIP_LAYOUTS = {
  0: [],
  1: [[0, 0]],
  2: [[-1, 1], [1, -1]],
  3: [[-1, 1], [0, 0], [1, -1]],
  4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
  5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
  6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]],
};

/* ─── Geometry (built once, shared by every instance) ─────────────────── */
function roundedRectShape(w, h, r) {
  const x = w / 2, y = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);   s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** Body: rounded-rect profile extruded through the thickness, with a small
 *  bevel on both faces so the edges catch light instead of reading as a card. */
function buildBodyGeometry() {
  const g = new THREE.ExtrudeGeometry(
    roundedRectShape(DOMINO_WIDTH, DOMINO_HEIGHT, DOMINO_RADIUS),
    {
      depth: DOMINO_DEPTH - DOMINO_BEVEL * 2,
      bevelEnabled: true,
      bevelThickness: DOMINO_BEVEL,
      bevelSize: DOMINO_BEVEL,
      bevelSegments: 3,
      curveSegments: 24,
    }
  );
  // Extrude runs 0 → depth on +Z; recentre so the body straddles the origin.
  g.translate(0, 0, -DOMINO_DEPTH / 2 + DOMINO_BEVEL);
  g.computeVertexNormals();
  return g;
}

/** Pip: a shallow disc, very slightly tapered. Built facing +Z; each
 *  instance is yawed 180° so the relief stands proud of the -Z face. */
function buildPipGeometry() {
  const g = new THREE.CylinderGeometry(PIP_RADIUS * 0.985, PIP_RADIUS, PIP_RELIEF, 48);
  g.rotateX(Math.PI / 2);           // lay it against the front face
  g.translate(0, 0, PIP_RELIEF / 2);
  return g;
}

const BODY_GEOMETRY    = buildBodyGeometry();
BODY_GEOMETRY.computeBoundingBox();
/* Exact offsets that put the mesh's bottom edge on y = 0 and its front
   face on z = 0 — i.e. the DominoRoot origin IS the bottom front edge the
   domino hinges on. (The extrude bevel makes these a hair off H/2 and D/2.) */
const MESH_OFFSET_Y = -BODY_GEOMETRY.boundingBox.min.y;
const MESH_OFFSET_Z = -BODY_GEOMETRY.boundingBox.max.z;
const PIP_GEOMETRY     = buildPipGeometry();
const DIVIDER_GEOMETRY = new THREE.BoxGeometry(DIVIDER_LEN, DIVIDER_W, DIVIDER_RELIEF);

/* ─── Materials ───────────────────────────────────────────────────────── */
/** Matte-satin shell: reads as moulded resin, not glossy plastic. */
export function createBodyMaterial(color = DOMINO_COLOR) {
  return new THREE.MeshStandardMaterial({
    name: 'domino_shell',
    color: new THREE.Color(resolveColor(color)),
    roughness: 0.46,
    metalness: 0.0,
  });
}
function createInkMaterial(name, color) {
  return new THREE.MeshStandardMaterial({
    name,
    color: new THREE.Color(color),
    roughness: 0.34,
    metalness: 0.0,
  });
}

/* ─── Master component ────────────────────────────────────────────────── */
export class Domino {
  /**
   * @param {object}  opts
   * @param {string}  opts.color   hex from the Figma set, or a DOMINO_COLORS key
   * @param {number}  opts.top     pips on the upper half, 0–6
   * @param {number}  opts.bottom  pips on the lower half, 0–6
   */
  constructor({ color = DOMINO_COLOR, top = 3, bottom = 3 } = {}) {
    this.bodyMaterial    = createBodyMaterial(color);
    this.pipMaterial     = createInkMaterial('domino_pip', PIP_COLOR);
    this.dividerMaterial = createInkMaterial('domino_divider', PIP_COLOR);
    this._applyDividerTint(color);

    // ── Mesh group: geometry lives here, origin at the centre of the body.
    const mesh = new THREE.Group();
    mesh.name = 'DominoMesh';

    const body = new THREE.Mesh(BODY_GEOMETRY, this.bodyMaterial);
    body.name = 'domino_body';
    mesh.add(body);

    const divider = new THREE.Mesh(DIVIDER_GEOMETRY, this.dividerMaterial);
    divider.name = 'domino_divider';
    divider.position.z = -(DOMINO_DEPTH / 2 + DIVIDER_RELIEF / 2 - 0.00002);
    mesh.add(divider);

    this.top = top;
    this.bottom = bottom;
    this._pips = [];
    this._rebuildPips(mesh);

    // ── Root: the transform handle. Sits on the ground at the bottom FRONT
    //    edge, so root.rotation.x tips the domino forward about that edge.
    const root = new THREE.Group();
    root.name = 'DominoRoot';
    /* YXZ so the yaw (which way this domino faces along the chain) is applied
       BEFORE the tipping rotation — the fall then happens about the domino's
       own bottom edge, not the world X axis. */
    root.rotation.order = 'YXZ';
    mesh.position.set(0, MESH_OFFSET_Y, MESH_OFFSET_Z);
    root.add(mesh);

    this.root = root;
    this.mesh = mesh;
    this.body = body;

    /* ── Physics: owned by the instance, so a future row of dominoes each
       runs its own independent simulation. No scene knowledge in here. */
    this.fall = new DominoFallSimulation(DOMINO_HEIGHT, DOMINO_DEPTH);
    this._syncTransform();
  }

  /* ── Falling API (Stage 2) ─────────────────────────────────────────── */

  /** Current lifecycle state: idle | falling | resting | resetting. */
  get state() {
    return this.fall.state;
  }

  /** Trigger the fall. Returns false if the domino isn't standing idle. */
  startFall(impulse) {
    return this.fall.startFall(impulse);
  }

  /** Deterministic return to the upright idle state. */
  reset() {
    this.fall.startReset();
  }

  /** Step the simulation and write the result onto the root transform.
   *  dt is real seconds — call it once per rendered frame. */
  update(dt) {
    this.fall.step(dt);
    this._syncTransform();
  }

  /** The ONLY place the simulation touches the scene graph: forward tipping
   *  is a positive rotation about +X, around the root's bottom-front edge. */
  _syncTransform() {
    this.root.rotation.x = this.fall.angle;
  }

  /** Re-generate the raised pip meshes from the current top/bottom values.
   *  Geometry and materials are shared — only the instance count changes. */
  _rebuildPips(mesh = this.mesh) {
    for (const pip of this._pips) mesh.remove(pip);
    this._pips = [
      ...this._buildPips(this.top, +1),
      ...this._buildPips(this.bottom, -1),
    ];
    for (const pip of this._pips) mesh.add(pip);
  }

  /** Apply one entry of DOMINO_SET to this instance — same geometry,
   *  different colour and pip counts. */
  setData({ color, top, bottom } = {}) {
    if (color !== undefined) this.setColor(color);
    if (top !== undefined) this.top = top;
    if (bottom !== undefined) this.bottom = bottom;
    if (top !== undefined || bottom !== undefined) this._rebuildPips();
    return this;
  }

  _buildPips(count, halfSign) {
    const layout = PIP_LAYOUTS[count] || [];
    const spreadX = PIP_SPREAD_X;
    const spreadY = PIP_SPREAD_Y;
    const halfY   = PIP_HALF_RISE * halfSign;
    /* The numbered face is the -Z face.
       +Z is the LEADING face: the hinge edge sits on it and the domino
       tips that way, so on a chain running away from the viewer the
       numbers stay turned towards the camera while the fall still goes
       towards the successor. x is mirrored because the face is read from
       the -Z side, which preserves the Figma diagonal. */
    const faceZ   = -DOMINO_DEPTH / 2 + 0.00002;

    return layout.map(([nx, ny], i) => {
      const pip = new THREE.Mesh(PIP_GEOMETRY, this.pipMaterial);
      pip.name = `pip_${halfSign > 0 ? 'top' : 'bottom'}_${i}`;
      pip.position.set(-nx * spreadX, halfY + ny * spreadY, faceZ);
      pip.rotation.y = Math.PI;                  // relief protrudes towards -Z
      return pip;
    });
  }

  /** Colour variant — same geometry, different shell colour. */
  setColor(color) {
    const hex = resolveColor(color);
    this.bodyMaterial.color.set(hex);
    this._applyDividerTint(hex);
  }

  /** Divider = the shell colour a few percent darker, as in the reference. */
  _applyDividerTint(color) {
    const hex = resolveColor(color);
    this.dividerMaterial.color.set(hex).offsetHSL(0, 0, -DIVIDER_DARKEN);
  }

  /** Every mesh that should answer a raycast (hover / click). */
  get hitTargets() {
    return [this.body];
  }

  /** Stage 2 hook: the axis the domino will rotate around when it falls.
   *  Already the root's own origin — kept as a method so it stays explicit. */
  get pivotWorldPosition() {
    return this.root.getWorldPosition(new THREE.Vector3());
  }
}
