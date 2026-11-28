/* ============================================================================
   src/environment/Interactions.js
   Three.js Raycaster for Clicking 3D Monitor Screens in the WebGL Scene
   and Mouse Parallax Camera Tracking
============================================================================ */

import * as THREE from 'three';

export class SceneInteractions {
  constructor(cameraController, monitorsRig, onSelectWing) {
    this.cameraController = cameraController;
    this.monitorsRig = monitorsRig;
    this.onSelectWing = onSelectWing;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
  }

  bind(canvasEl) {
    if (!canvasEl) return;

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      this.cameraController.setMouseParallax(nx, ny);
    });

    canvasEl.addEventListener('pointerdown', (e) => {
      const rect = canvasEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.cameraController.camera);
      const hits = this.raycaster.intersectObjects(this.monitorsRig.screens, false);
      if (hits.length > 0) {
        const wing = hits[0].object.userData.wing;
        if (wing && typeof this.onSelectWing === 'function') {
          this.onSelectWing(wing);
        }
      }
    });
  }
}
