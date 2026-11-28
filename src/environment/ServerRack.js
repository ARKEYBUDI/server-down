/* ============================================================================
   src/environment/ServerRack.js
   Three.js 3D Data Center Server Rack Cabinets Behind the NOC Glass Partition
   with Live Blinking Blade LEDs and Cooling Fan Grilles
============================================================================ */

import * as THREE from 'three';

export class ServerRackGroup {
  constructor(scene) {
    this.group = new THREE.Group();
    this.leds = [];

    const cabinetMat = new THREE.MeshStandardMaterial({
      color: 0x0b1017,
      roughness: 0.45,
      metalness: 0.7
    });

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x1c2838,
      roughness: 0.35,
      metalness: 0.8
    });

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x111924,
      roughness: 0.5,
      metalness: 0.6
    });

    const rackPositions = [-2.55, -1.35, 1.35, 2.55];

    rackPositions.forEach((rx, rIdx) => {
      const rack = new THREE.Group();
      rack.position.set(rx, 1.35, -3.35);

      // Main 42U Cabinet Body
      const bodyGeo = new THREE.BoxGeometry(0.96, 2.5, 0.85);
      const bodyMesh = new THREE.Mesh(bodyGeo, cabinetMat);
      rack.add(bodyMesh);

      // Front Bezel Pillars
      const pillarGeo = new THREE.BoxGeometry(0.06, 2.52, 0.06);
      const leftPillar = new THREE.Mesh(pillarGeo, frameMat);
      leftPillar.position.set(-0.46, 0, 0.43);
      const rightPillar = new THREE.Mesh(pillarGeo, frameMat);
      rightPillar.position.set(0.46, 0, 0.43);
      rack.add(leftPillar, rightPillar);

      // 8 Server Blade Units per Rack with Glowing Status LEDs
      const bladeGeo = new THREE.BoxGeometry(0.84, 0.22, 0.05);
      const ledGeo = new THREE.BoxGeometry(0.035, 0.025, 0.02);

      for (let b = 0; b < 8; b++) {
        const by = 0.92 - b * 0.27;
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.position.set(0, by, 0.43);
        rack.add(blade);

        // 3 Status LEDs per blade
        for (let l = 0; l < 3; l++) {
          const isCyan = (rIdx + b + l) % 2 === 0;
          const baseColor = isCyan ? 0x38bdf8 : 0x22c55e;
          const ledMat = new THREE.MeshBasicMaterial({ color: baseColor });
          const ledMesh = new THREE.Mesh(ledGeo, ledMat);
          ledMesh.position.set(-0.34 + l * 0.07, by, 0.465);
          rack.add(ledMesh);

          this.leds.push({
            mesh: ledMesh,
            baseColor,
            phaseOffset: rIdx * 1.7 + b * 0.9 + l * 0.5,
            rackIndex: rIdx
          });
        }
      }

      this.group.add(rack);
    });

    // Observation Glass Window Wall separating Operator Room from Server Hall
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.22,
      roughness: 0.1,
      metalness: 0.1
    });
    const glassGeo = new THREE.PlaneGeometry(8.5, 3.2);
    const glassWall = new THREE.Mesh(glassGeo, glassMat);
    glassWall.position.set(0, 1.5, -2.15);
    this.group.add(glassWall);

    // Window Mullion Beams
    const mullionGeo = new THREE.BoxGeometry(0.1, 3.2, 0.12);
    [-1.95, 0, 1.95].forEach((mx) => {
      const m = new THREE.Mesh(mullionGeo, frameMat);
      m.position.set(mx, 1.5, -2.15);
      this.group.add(m);
    });

    scene.add(this.group);
  }

  update(dt, state) {
    const t = state.elapsed || performance.now() * 0.001;
    const isCritical = state.health < 35 || state.thermal.temp >= 80 || state.hacker.active;

    for (let i = 0; i < this.leds.length; i++) {
      const item = this.leds[i];
      const blink = Math.sin(t * 4.5 + item.phaseOffset);
      if (isCritical && i % 3 === 0) {
        item.mesh.material.color.setHex(blink > 0 ? 0xef4444 : 0x450a0a);
      } else {
        item.mesh.material.color.setHex(blink > -0.3 ? item.baseColor : 0x09131c);
      }
    }
  }
}
