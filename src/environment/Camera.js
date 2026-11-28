/* ============================================================================
   src/environment/Camera.js
   Three.js Over-the-Shoulder 3D Perspective Camera Controller with Smooth
   Interpolation Between Left, Center, Right Monitors & Full Desk Overview
============================================================================ */

import * as THREE from 'three';

export class CameraController {
  constructor(aspect = 16 / 9) {
    this.camera = new THREE.PerspectiveCamera(44, aspect, 0.1, 100);

    // Over-the-shoulder base operator camera position (slightly behind & above left shoulder)
    this.poses = {
      overview: {
        pos: new THREE.Vector3(-0.22, 1.52, 2.28),
        look: new THREE.Vector3(0.0, 1.12, -0.65)
      },
      center: {
        pos: new THREE.Vector3(-0.08, 1.38, 1.62),
        look: new THREE.Vector3(0.0, 1.17, -0.45)
      },
      left: {
        pos: new THREE.Vector3(-0.26, 1.37, 1.68),
        look: new THREE.Vector3(-1.08, 1.16, -0.32)
      },
      right: {
        pos: new THREE.Vector3(0.14, 1.37, 1.68),
        look: new THREE.Vector3(1.08, 1.16, -0.32)
      }
    };

    this.currentTargetKey = 'center';
    this.currentLook = this.poses.center.look.clone();
    this.camera.position.copy(this.poses.center.pos);
    this.camera.lookAt(this.currentLook);

    // Subtle mouse parallax offset
    this.parallaxX = 0;
    this.parallaxY = 0;
  }

  setTargetWing(wingKey) {
    if (this.poses[wingKey]) {
      this.currentTargetKey = wingKey;
    }
  }

  setMouseParallax(normX, normY) {
    this.parallaxX = normX * 0.06;
    this.parallaxY = normY * 0.04;
  }

  resize(width, height) {
    this.camera.aspect = Math.max(0.5, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  update(dt, elapsed = 0) {
    const pose = this.poses[this.currentTargetKey] || this.poses.center;
    const lerpSpeed = Math.min(1, dt * 5.2);

    // Subtle operator breathing motion
    const breathY = Math.sin(elapsed * 1.4) * 0.004;

    const desiredPos = new THREE.Vector3(
      pose.pos.x + this.parallaxX,
      pose.pos.y + breathY - this.parallaxY,
      pose.pos.z
    );

    const desiredLook = new THREE.Vector3(
      pose.look.x + this.parallaxX * 0.6,
      pose.look.y + this.parallaxY * 0.5,
      pose.look.z
    );

    this.camera.position.lerp(desiredPos, lerpSpeed);
    this.currentLook.lerp(desiredLook, lerpSpeed);
    this.camera.lookAt(this.currentLook);
  }
}
