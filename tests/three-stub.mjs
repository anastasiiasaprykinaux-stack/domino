/* Test double for the GPU renderer ONLY. Everything else is the real three.js
   (re-exported from the package). The stub records the camera and scene it is
   asked to draw and exposes the animation loop so the test can drive frames. */
export * from 'three-real';
import * as THREE_REAL from 'three-real';
globalThis.__THREE = THREE_REAL;   // the bundle's own three, for the test's raycasts

export class WebGLRenderer {
  constructor() {
    this.domElement = globalThis.document.createElement('canvas');
    this.shadowMap = { enabled: false, type: 0 };
    this._loop = null;
    globalThis.__renderer = this;
  }
  setPixelRatio() {}
  setSize() {}
  dispose() {}
  forceContextLoss() {}
  render(scene, camera) { globalThis.__camera = camera; globalThis.__scene = scene; }
  setAnimationLoop(fn) { this._loop = fn; }
}
