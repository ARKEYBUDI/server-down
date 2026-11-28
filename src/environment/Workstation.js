/* ============================================================================
   src/environment/Workstation.js
   Three.js 3D Operator Desk, Over-the-Shoulder Operator Silhouette Mesh,
   3D Mechanical Keyboard with Live Keycap Press Animation, Mouse, & KVM Deck
============================================================================ */

import * as THREE from 'three';

export class WorkstationMesh {
  constructor(scene) {
    this.group = new THREE.Group();
    this.keycaps = new Map();

    // 1. Industrial Operator Console Desk Surface
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x111722,
      roughness: 0.4,
      metalness: 0.65
    });
    const deskTrimMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.75
    });

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 1.45), deskMat);
    deskTop.position.set(0, 0.74, 0.08);
    this.group.add(deskTop);

    const deskFrontBevel = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.09, 0.08), deskTrimMat);
    deskFrontBevel.position.set(0, 0.745, 0.8);
    this.group.add(deskFrontBevel);

    // 2. Desk Mat
    const matMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.012, 0.58),
      new THREE.MeshStandardMaterial({ color: 0x080b11, roughness: 0.8, metalness: 0.2 })
    );
    matMesh.position.set(0.05, 0.785, 0.36);
    this.group.add(matMesh);

    // 3. 3D Mechanical Keyboard with Individual Animated Keycaps
    this.keyboardGroup = new THREE.Group();
    this.keyboardGroup.position.set(-0.08, 0.8, 0.36);
    this.keyboardGroup.rotation.x = 0.08;

    const kbBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.025, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x17202e, roughness: 0.35, metalness: 0.7 })
    );
    this.keyboardGroup.add(kbBase);

    const keyLabels = [
      ['1', '2', '3', '4', '5', 'Q', 'W', 'E', 'R', 'P'],
      ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'ENTER'],
      ['Z', 'X', 'C', 'SPACE', 'M']
    ];

    const keyGeo = new THREE.BoxGeometry(0.05, 0.018, 0.048);
    const spaceGeo = new THREE.BoxGeometry(0.24, 0.018, 0.048);

    keyLabels.forEach((row, rIdx) => {
      const zPos = -0.07 + rIdx * 0.068;
      row.forEach((label, cIdx) => {
        const isSpace = label === 'SPACE';
        const mat = new THREE.MeshStandardMaterial({
          color: isSpace ? 0x1e3a5f : 0x222f42,
          emissive: isSpace ? 0x0c4a6e : 0x071019,
          emissiveIntensity: 0.6,
          roughness: 0.4
        });
        const mesh = new THREE.Mesh(isSpace ? spaceGeo : keyGeo, mat);
        const xPos = isSpace ? 0.02 : -0.28 + cIdx * 0.062;
        mesh.position.set(xPos, 0.018, zPos);
        this.keyboardGroup.add(mesh);
        this.keycaps.set(label, { mesh, baseY: 0.018, timer: 0 });
      });
    });

    this.group.add(this.keyboardGroup);

    // 4. 3D Optical Mouse
    const mouseGroup = new THREE.Group();
    mouseGroup.position.set(0.46, 0.802, 0.36);
    const mouseBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.032, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x192332, roughness: 0.3, metalness: 0.6 })
    );
    const mouseWheel = new THREE.Mesh(
      new THREE.BoxGeometry(0.016, 0.015, 0.035),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    mouseWheel.position.set(0, 0.018, -0.03);
    mouseGroup.add(mouseBody, mouseWheel);
    this.group.add(mouseGroup);

    // 5. Left Desk Hardware KVM Switcher Box
    const kvmBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.045, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x151e2b, roughness: 0.4, metalness: 0.8 })
    );
    kvmBox.position.set(-0.78, 0.805, 0.32);
    kvmBox.rotation.y = 0.22;
    this.group.add(kvmBox);

    // 6. Over-the-Shoulder Operator Silhouette (Left Shoulder, Torso, Head & glowing Headset Mic)
    this.operatorGroup = new THREE.Group();
    const silhouetteMat = new THREE.MeshStandardMaterial({
      color: 0x070a10,
      roughness: 0.85,
      metalness: 0.15
    });

    // Left Shoulder & Upper Torso positioned in foreground left
    const shoulderMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.48, 0.32), silhouetteMat);
    shoulderMesh.position.set(-0.56, 0.92, 1.18);
    shoulderMesh.rotation.y = -0.25;
    shoulderMesh.rotation.z = -0.12;
    this.operatorGroup.add(shoulderMesh);

    // Operator Head (seen partially from behind/side)
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.145, 20, 16), silhouetteMat);
    headMesh.position.set(-0.52, 1.28, 1.14);
    this.operatorGroup.add(headMesh);

    // NOC Operator Headset Band & Glowing Cyan Earcup Ring
    const earcupRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.008, 10, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    earcupRing.position.set(-0.375, 1.28, 1.12);
    earcupRing.rotation.y = Math.PI / 2;
    this.operatorGroup.add(earcupRing);

    const micTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.012, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x22c55e })
    );
    micTip.position.set(-0.36, 1.23, 0.98);
    this.operatorGroup.add(micTip);

    this.group.add(this.operatorGroup);
    scene.add(this.group);
  }

  pressKey(keyLabel) {
    const entry = this.keycaps.get(keyLabel.toUpperCase());
    if (entry) {
      entry.mesh.position.y = entry.baseY - 0.009;
      entry.mesh.material.emissive.setHex(0x38bdf8);
      entry.mesh.material.emissiveIntensity = 2.0;
      entry.timer = 0.12;
    }
  }

  update(dt, elapsed = 0) {
    // Subtle operator breathing movement
    this.operatorGroup.position.y = Math.sin(elapsed * 1.5) * 0.005;

    for (const [, entry] of this.keycaps) {
      if (entry.timer > 0) {
        entry.timer -= dt;
        if (entry.timer <= 0) {
          entry.mesh.position.y = entry.baseY;
          entry.mesh.material.emissive.setHex(0x071019);
          entry.mesh.material.emissiveIntensity = 0.6;
        }
      }
    }
  }
}
