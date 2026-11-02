/**
 * Start marker — a small downward chevron hovering above the first domino
 * (tile 0), plus a short DOM hint label next to it: "Start here, or tap any
 * domino".
 *
 * (2026-10-25: chevron only. The floor ring, its ripple and its see-through
 * pass were removed — the ring was drawn over the front of tile 0 rather
 * than round it and read as an impact burst.)
 *
 * START ZONE (2026-10-30): the chevron plus START_ZONE_PAD px round it is a
 * start button. entry.js asks zoneContains() on a pointerdown; inside it,
 * and only while every tile stands and no HIT is queued, the tap sends a
 * HIT on tile 0 through the interaction queue instead of picking the tile
 * under the pointer (on line, spiral and treble clef that is a tile BEHIND
 * the chevron; on infinity tile 0 is half covered by 32/33). From the first
 * HIT on — also while the chevron fades out — the zone is inactive and taps
 * go to the tile under the pointer as before. The hint label is NOT part of
 * the zone: it still ignores the pointer, and the zone excludes its box.
 * In the PADDING the zone gives way to dominoes: a tap there that lands on a
 * domino other than tile 0 hits that domino (so every domino stays
 * clickable where it can be seen); only the chevron's own box always starts
 * tile 0.
 *
 * Otherwise decorative. Neither part belongs to the domino set or the
 * simulation:
 *   - the chevron is added to the scene beside the domino group, never inside
 *     it, after the opening framing (entry.js includes the chevron's top in
 *     that fit via chevronTopAbove(), so it stays inside the viewport);
 *   - no shadows, no depth test or write, and raycast() does nothing, so it
 *     can never be picked or block a click (entry.js only raycasts the tile
 *     bodies anyway);
 *   - the label is a DOM element with pointer-events: none, so every click
 *     goes through to the canvas underneath;
 *   - both read the chain's state, never write it.
 *
 * Anchor: the CENTRE of tile 0's body (x, z) and the top of the body — not
 * the tile's root, whose pivot is the bottom FRONT edge it hinges on.
 *
 * Lifecycle (chevron and label together): visible only while every domino
 * stands idle; fade out in ≈ 0.2 s after a HIT on any tile; fade back in
 * ≈ 0.6 s after a Reset (also a Reset mid-wave); a path switch remounts and
 * builds new ones. prefers-reduced-motion: no bob, and no fades (shown and
 * hidden at once).
 *
 * The chevron always faces the camera (billboard), is drawn on top of
 * everything (so it is seen even where tile 0 is partly hidden, as in the
 * infinity crossing) and bobs slowly. Its size and hover height scale with
 * the camera's distance to tile 0, so it looks the same size on every path.
 */
import * as THREE from 'three';

/** Start zone: the chevron's screen box grown by this many px on each side. */
export const START_ZONE_PAD = 28;
const FADE_OUT_RATE = 16;           // 1/s — gone in ≈ 0.2 s after the first HIT
const FADE_IN_RATE = 5;             // 1/s — back in ≈ 0.6 s after a Reset

/* Chevron sizes in m for a tile CHEVRON_REF_DIST from the camera. The tip
   hovers CHEVRON_GAP above the tile's top: at 25°–50° a neighbour 1–3
   spacings nearer the camera reaches up to ≈ 40 mm higher on screen, so
   42 mm keeps the chevron clear of them. */
const CHEVRON_WIDTH = 0.022;
const CHEVRON_HEIGHT = 0.014;
const CHEVRON_STROKE = 0.0062;
const CHEVRON_OUTLINE = 0.0022;     // white rim, so it reads on coloured tiles
export const CHEVRON_GAP = 0.042;   // tile top → chevron tip, at scale 1
const BOB_AMPLITUDE = 0.004;        // m, at scale 1
const BOB_PERIOD = 2.4;             // s
const CHEVRON_REF_DIST = 0.75;      // m
const CHEVRON_SCALE_MIN = 0.35;
const CHEVRON_SCALE_MAX = 1.6;

function prefersReducedMotion() {
  try {
    return !!(typeof window !== 'undefined' && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) { return false; }
}

/** Chevron scale for a tile top `distance` m from the camera. */
function chevronScale(distance) {
  return THREE.MathUtils.clamp(distance / CHEVRON_REF_DIST, CHEVRON_SCALE_MIN, CHEVRON_SCALE_MAX);
}

/** Highest point of the chevron above the tile's top (bob at its peak, white
 *  rim included), for a camera `distance` m from the tile's top. entry.js
 *  uses it to keep the chevron inside the opening frame. */
export function chevronTopAbove(distance) {
  return (CHEVRON_GAP + BOB_AMPLITUDE + CHEVRON_HEIGHT + CHEVRON_OUTLINE) * chevronScale(distance);
}

/** Downward chevron, tip at (0, tipY), in the xy plane. */
function chevronShape(w, h, t, tipY) {
  const s = new THREE.Shape();
  s.moveTo(0, tipY);
  s.lineTo(w / 2, tipY + h);
  s.lineTo(w / 2 - t, tipY + h);
  s.lineTo(0, tipY + t * 1.25);
  s.lineTo(-w / 2 + t, tipY + h);
  s.lineTo(-w / 2, tipY + h);
  s.closePath();
  return s;
}

/**
 * @param {{ anchor: THREE.Vector3, color: THREE.Color, container?: HTMLElement }} opts
 *   anchor — centre of tile 0's body (x, z) at the height of its top (y)
 * @returns {{ chevron: THREE.Group, hint: HTMLElement|null,
 *             update(now: number, dt: number, idle: boolean, camera: THREE.Camera, avoid?: HTMLElement|null): void,
 *             dispose(): void }}
 */
export function createStartMarker({ anchor, color, container = null }) {
  const reduced = prefersReducedMotion();

  const chevron = new THREE.Group();
  chevron.name = 'StartChevron';
  const b = CHEVRON_OUTLINE;
  const rimGeometry = new THREE.ShapeGeometry(chevronShape(
    CHEVRON_WIDTH + 2 * b * 1.6, CHEVRON_HEIGHT + 2 * b, CHEVRON_STROKE + 2 * b, -b * 1.6));
  const fillGeometry = new THREE.ShapeGeometry(chevronShape(CHEVRON_WIDTH, CHEVRON_HEIGHT, CHEVRON_STROKE, 0));
  const rimMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, depthWrite: false });
  const fillMaterial = new THREE.MeshBasicMaterial({ color: color.clone(), transparent: true, depthTest: false, depthWrite: false });
  const rim = new THREE.Mesh(rimGeometry, rimMaterial);
  const fill = new THREE.Mesh(fillGeometry, fillMaterial);
  rim.renderOrder = 3; fill.renderOrder = 4;
  for (const m of [rim, fill]) {
    m.castShadow = false; m.receiveShadow = false; m.raycast = () => {}; m.userData.decorative = true;
    chevron.add(m);
  }
  chevron.userData.decorative = true;
  chevron.userData.reducedMotion = reduced;
  chevron.userData.anchor = anchor.clone();
  chevron.position.set(anchor.x, anchor.y + CHEVRON_GAP, anchor.z);

  /* Hint label: plain DOM over the canvas, never a pointer target. */
  let hint = null;
  if (container && typeof document !== 'undefined') {
    hint = document.createElement('div');
    hint.className = 'domino-start-hint';
    hint.textContent = 'Start here, or tap any domino';
    hint.setAttribute('role', 'note');
    Object.assign(hint.style, {
      position: 'absolute', left: '0px', top: '0px', zIndex: '2',
      pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap',
      font: '500 12px/1.3 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      color: '#2A2825', background: 'rgba(255,255,255,0.88)',
      padding: '4px 9px', borderRadius: '999px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.12)', opacity: '1',
    });
    try {
      const view = container.ownerDocument && container.ownerDocument.defaultView;
      if (view && view.getComputedStyle(container).position === 'static') container.style.position = 'relative';
    } catch (e) { /* keep the container as it is */ }
    container.appendChild(hint);
  }

  let opacity = 1;
  const tmp = new THREE.Vector3();
  function update(now, dt, idle, camera, avoid = null) {
    const target = idle ? 1 : 0;
    if (reduced) opacity = target;
    else {
      const rate = target > opacity ? FADE_IN_RATE : FADE_OUT_RATE;
      opacity += (target - opacity) * (1 - Math.exp(-rate * Math.max(dt, 0)));
      if (target === 0 && opacity < 0.002) opacity = 0;
      if (target === 1 && opacity > 0.998) opacity = 1;
    }
    rimMaterial.opacity = 0.9 * opacity;
    fillMaterial.opacity = opacity;
    chevron.visible = opacity > 0;
    chevron.userData.opacity = opacity;

    const k = camera ? chevronScale(camera.position.distanceTo(anchor)) : 1;
    const bob = reduced ? 0 : BOB_AMPLITUDE * 0.5 * (1 - Math.cos((2 * Math.PI * (now / 1000)) / BOB_PERIOD));
    chevron.scale.setScalar(k);
    chevron.position.set(anchor.x, anchor.y + (CHEVRON_GAP + bob) * k, anchor.z);
    chevron.userData.scale = k;
    chevron.userData.bob = bob * k;
    if (camera) chevron.quaternion.copy(camera.quaternion);   // face the camera

    if (hint) {
      hint.style.opacity = String(opacity);
      hint.style.visibility = opacity > 0 ? 'visible' : 'hidden';
      if (camera && opacity > 0) placeHint(camera, k, avoid);
    }
  }

  /* The label sits just above the chevron (its un-bobbed top), centred on
     it, kept 8 px inside the container; if there is no room above, it goes
     just below tile 0. It is moved off the given element (the Reset button)
     if it would overlap it. */
  function placeHint(camera, k, avoid) {
    const W = container.clientWidth || 1, H = container.clientHeight || 1;
    const lw = hint.offsetWidth || 180, lh = hint.offsetHeight || 22;
    const toPx = (v) => { tmp.copy(v).project(camera); return [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H]; };
    const top = toPx(new THREE.Vector3(anchor.x, anchor.y + (CHEVRON_GAP + CHEVRON_HEIGHT + CHEVRON_OUTLINE) * k, anchor.z));
    let x = top[0] - lw / 2, y = top[1] - lh - 6;
    if (y < 8) {
      const foot = toPx(new THREE.Vector3(anchor.x, anchor.y - 0.0507, anchor.z));
      y = foot[1] + 8;
    }
    x = Math.min(Math.max(x, 8), W - lw - 8);
    y = Math.min(Math.max(y, 8), H - lh - 8);
    if (avoid && avoid.style.visibility !== 'hidden' && avoid.getBoundingClientRect) {
      const r = avoid.getBoundingClientRect(), c = container.getBoundingClientRect();
      const ax0 = r.left - c.left, ay0 = r.top - c.top, ax1 = ax0 + r.width, ay1 = ay0 + r.height;
      if (r.width && r.height && x < ax1 && x + lw > ax0 && y < ay1 && y + lh > ay0) y = ay1 + 6 + lh <= H - 8 ? ay1 + 6 : ay0 - lh - 6;
    }
    hint.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }

  /** The start zone in container px {x0, y0, x1, y1} (chevron box + pad), or
   *  null when the chevron is not shown. */
  const _corner = new THREE.Vector3();
  function zoneRect(camera, W, H, pad = START_ZONE_PAD) {
    if (!chevron.visible || !camera) return null;
    rimGeometry.computeBoundingBox();
    const bb = rimGeometry.boundingBox;
    chevron.updateMatrixWorld(true);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) {
      _corner.set(x, y, 0).applyMatrix4(chevron.matrixWorld).project(camera);
      const px = (_corner.x + 1) / 2 * W, py = (1 - _corner.y) / 2 * H;
      x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
    }
    return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad, chevron: { x0, y0, x1, y1 } };
  }
  /** Where (x, y) — container px — falls: 'chevron' (the chevron's own box),
   *  'pad' (the padding round it) or false (outside, or on the hint label). */
  function zoneContains(x, y, camera, W, H) {
    const r = zoneRect(camera, W, H);
    if (!r || x < r.x0 || x > r.x1 || y < r.y0 || y > r.y1) return false;
    const c = r.chevron, onChevron = x >= c.x0 && x <= c.x1 && y >= c.y0 && y <= c.y1;
    if (hint && hint.style.visibility !== 'hidden' && container && hint.getBoundingClientRect) {
      const h = hint.getBoundingClientRect(), c = container.getBoundingClientRect();
      const hx = h.left - c.left, hy = h.top - c.top;
      if (h.width && h.height && x >= hx && x <= hx + h.width && y >= hy && y <= hy + h.height) return false;
    }
    return onChevron ? 'chevron' : 'pad';
  }

  function dispose() {
    rimGeometry.dispose(); fillGeometry.dispose(); rimMaterial.dispose(); fillMaterial.dispose();
    if (hint && hint.parentNode) hint.parentNode.removeChild(hint);
  }
  return { chevron, hint, update, dispose, zoneRect, zoneContains };
}
