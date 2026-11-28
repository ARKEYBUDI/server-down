/* ============================================================================
   src/environment/Scene.js
   Master Three.js 3D NOC Operator Environment Controller with Graceful
   Fallback if WebGL is Unavailable
============================================================================ */

import * as THREE from 'three';
import { CameraController } from './Camera.js';
import { LightingController } from './Lighting.js';
import { ServerRackGroup } from './ServerRack.js';
import { WorkstationMesh } from './Workstation.js';
import { MonitorsRig } from './Monitors.js';
import { SceneInteractions } from './Interactions.js';

export class NOCEnvironment3D {
  constructor(containerEl, onSelectWing) {
    this.containerEl = containerEl;
    this.onSelectWing = onSelectWing;
    this.webglAvailable = false;
    this.renderer = null;
    this.scene = null;
    this.cameraController = null;
    this.lighting = null;
    this.racks = null;
    this.workstation = null;
    this.monitors = null;
    this.interactions = null;

    this.init();
  }

  init() {
    if (typeof window === 'undefined' || !this.containerEl) return;

    try {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x05080d);
      this.scene.fog = new THREE.FogExp2(0x05080d, 0.12);

      const width = window.innerWidth || 1280;
      const height = window.innerHeight || 720;

      this.cameraController = new CameraController(width / height);

      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      this.containerEl.innerHTML = '';
      this.containerEl.appendChild(this.renderer.domElement);

      // Floor & Ceiling architectural planes
      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 14),
        new THREE.MeshStandardMaterial({ color: 0x070a10, roughness: 0.6, metalness: 0.4 })
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = 0;
      this.scene.add(floorMesh);

      this.lighting = new LightingController(this.scene);
      this.racks = new ServerRackGroup(this.scene);
      this.workstation = new WorkstationMesh(this.scene);
      this.monitors = new MonitorsRig(this.scene);
      this.interactions = new SceneInteractions(
        this.cameraController,
        this.monitors,
        this.onSelectWing
      );
      this.interactions.bind(this.renderer.domElement);

      window.addEventListener('resize', () => this.handleResize());
      this.webglAvailable = true;
    } catch (err) {
      // Graceful fallback if running in headless test runner or WebGL-disabled browser
      this.webglAvailable = false;
    }
  }

  handleResize() {
    if (!this.webglAvailable || !this.renderer || !this.cameraController) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.cameraController.resize(w, h);
    this.renderer.setSize(w, h);
  }

  setFocusedWing(wingKey) {
    if (this.cameraController) {
      this.cameraController.setTargetWing(wingKey);
    }
  }

  pressKey3D(keyLabel) {
    if (this.workstation) {
      this.workstation.pressKey(keyLabel);
    }
  }

  update(dt, state) {
    if (!this.webglAvailable) return;
    const elapsed = state.elapsed || performance.now() * 0.001;

    this.cameraController.update(dt, elapsed);
    this.lighting.update(dt, state);
    this.racks.update(dt, state);
    this.workstation.update(dt, elapsed);
    this.monitors.update(dt, state);

    this.renderer.render(this.scene, this.cameraController.camera);
  }

  dispose() {
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
