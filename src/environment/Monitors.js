/* ============================================================================
   src/environment/Monitors.js
   Three.js 3D Triple-Monitor Rig with Dynamic CanvasTextures that Render
   Live Telemetry Waveforms, Infrastructure Status, and Raycastable Screen Meshes
============================================================================ */

import * as THREE from 'three';

export class MonitorsRig {
  constructor(scene) {
    this.group = new THREE.Group();
    this.screens = [];
    this.canvases = {};
    this.textures = {};
    this.refreshTimer = 0;

    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x161f2c,
      roughness: 0.35,
      metalness: 0.8
    });

    const standMat = new THREE.MeshStandardMaterial({
      color: 0x0d131c,
      roughness: 0.45,
      metalness: 0.85
    });

    // Define 3 Physical Monitors on the Operator Desk: Left Wing, Center Ultrawide, Right Wing
    const monitorSpecs = [
      {
        wing: 'left',
        title: 'LEFT WING // [1] PATCH MATRIX | [2] THERMAL',
        w: 0.96,
        h: 0.62,
        x: -1.14,
        y: 1.18,
        z: -0.22,
        rotY: 0.32
      },
      {
        wing: 'center',
        title: 'CENTER PRIMARY // [3] INFRASTRUCTURE TOPOLOGY',
        w: 1.22,
        h: 0.68,
        x: 0.0,
        y: 1.2,
        z: -0.38,
        rotY: 0.0
      },
      {
        wing: 'right',
        title: 'RIGHT WING // [4] LOGIC PATCHER | [5] SOC CLI',
        w: 0.96,
        h: 0.62,
        x: 1.14,
        y: 1.18,
        z: -0.22,
        rotY: -0.32
      }
    ];

    monitorSpecs.forEach((spec) => {
      const monGroup = new THREE.Group();
      monGroup.position.set(spec.x, spec.y, spec.z);
      monGroup.rotation.y = spec.rotY;

      // Outer Metal Bezel
      const bezelMesh = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w + 0.05, spec.h + 0.05, 0.045),
        bezelMat
      );
      monGroup.add(bezelMesh);

      // Stand Neck & Heavy Base on Desk
      const neckMesh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, 0.06), standMat);
      neckMesh.position.set(0, -spec.h / 2 - 0.14, -0.03);
      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.24), standMat);
      baseMesh.position.set(0, -spec.h / 2 - 0.33, 0.02);
      monGroup.add(neckMesh, baseMesh);

      // Dynamic 2D Canvas Texture for the 3D Screen Surface
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;

      const screenMat = new THREE.MeshBasicMaterial({ map: texture });
      const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), screenMat);
      screenMesh.position.set(0, 0, 0.024);
      screenMesh.userData = { wing: spec.wing, isMonitorScreen: true };
      monGroup.add(screenMesh);

      this.canvases[spec.wing] = canvas;
      this.textures[spec.wing] = texture;
      this.screens.push(screenMesh);
      this.group.add(monGroup);
    });

    scene.add(this.group);
  }

  // Draw live operational telemetry onto the 3D monitor CanvasTextures
  renderCanvasScreens(state) {
    ['left', 'center', 'right'].forEach((wing) => {
      const canvas = this.canvases[wing];
      const tex = this.textures[wing];
      if (!canvas || !tex) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const isFocused = state.workstation.focusedWing === wing;

      // Background
      ctx.fillStyle = isFocused ? '#0c1522' : '#080d15';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Technical grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < canvas.width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvas.height);
        ctx.stroke();
      }
      for (let gy = 0; gy < canvas.height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(canvas.width, gy);
        ctx.stroke();
      }

      // Header Bar
      ctx.fillStyle = isFocused ? '#16283f' : '#111a27';
      ctx.fillRect(0, 0, canvas.width, 36);

      ctx.font = 'bold 14px monospace';
      ctx.fillStyle = '#38bdf8';

      if (wing === 'left') {
        const mod = state.workstation.leftModule.toUpperCase();
        ctx.fillText(`AUX-L01 // ACTIVE: ${mod} [CLICK TO FOCUS]`, 14, 23);

        // Draw Live Patch Cables & Thermal Summary on 3D Screen
        const linked = Object.values(state.cables.connections).filter(Boolean).length;
        ctx.fillStyle = linked === 4 ? '#22c55e' : '#ef4444';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(`PATCH MATRIX: ${linked}/4 PORTS LINKED`, 20, 82);

        ctx.fillStyle = state.thermal.temp >= 80 ? '#ef4444' : '#38bdf8';
        ctx.fillText(
          `CORE TEMP: ${state.thermal.temp.toFixed(1)}°C [${state.thermal.coolingMode}]`,
          20,
          122
        );

        ctx.fillStyle = '#94a3b8';
        ctx.font = '15px monospace';
        ctx.fillText(
          `THROUGHPUT: ${state.telemetryHistory.inGbps} / ${state.telemetryHistory.outGbps} Gbps`,
          20,
          162
        );
        ctx.fillText(`NETWORK STABILITY: ${Math.round(state.networkStability)}%`, 20, 192);
        ctx.fillText(`POWER RESERVES: ${Math.round(state.energy)}%`, 20, 222);
      } else if (wing === 'center') {
        ctx.fillText('PRIMARY-C00 // 03 INFRASTRUCTURE TOPOLOGY', 14, 23);

        const anyBroken = state.flowchart.edges.some((e) => e.broken);
        ctx.fillStyle = anyBroken || !state.flowchart.ifGateCorrect ? '#ef4444' : '#22c55e';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(
          anyBroken || !state.flowchart.ifGateCorrect
            ? 'STATUS: TOPOLOGY FAULT DETECTED'
            : 'STATUS: PIPELINE STREAM NOMINAL',
          20,
          82
        );

        ctx.fillStyle = '#38bdf8';
        ctx.font = '16px monospace';
        ctx.fillText(
          `PACKETS DELIVERED: ${state.flowchart.packetsDelivered} | QUARANTINED: ${state.flowchart.packetsQuarantined}`,
          20,
          122
        );
        ctx.fillText(`SERVER INTEGRITY: ${state.health.toFixed(1)}%`, 20, 156);

        // Draw mini node schematic on 3D screen
        const nodes = [90, 190, 290, 390];
        nodes.forEach((nx, idx) => {
          ctx.strokeStyle = anyBroken && idx === 1 ? '#ef4444' : '#22c55e';
          ctx.lineWidth = 3;
          ctx.strokeRect(nx, 200, 64, 40);
          if (idx < nodes.length - 1) {
            ctx.beginPath();
            ctx.moveTo(nx + 64, 220);
            ctx.lineTo(nodes[idx + 1], 220);
            ctx.stroke();
          }
        });
      } else {
        const mod = state.workstation.rightModule.toUpperCase();
        ctx.fillText(`AUX-R02 // ACTIVE: ${mod} [CLICK TO FOCUS]`, 14, 23);

        ctx.fillStyle = state.algo.active ? '#f59e0b' : '#22c55e';
        ctx.font = 'bold 19px monospace';
        ctx.fillText(
          state.algo.active ? 'LOGIC PATCHER: BUG ACTIVE' : 'LOGIC PATCHER: STANDBY',
          20,
          82
        );

        ctx.fillStyle = state.terminal.active ? '#ef4444' : '#38bdf8';
        ctx.fillText(
          state.terminal.active
            ? `SOC ALERT: TYPE [${state.terminal.word}]`
            : 'SOC FIREWALL: DPI ARMED',
          20,
          122
        );

        ctx.fillStyle = '#94a3b8';
        ctx.font = '15px monospace';
        ctx.fillText(`THREAT INDEX: ${Math.round(state.threatLevel)}%`, 20, 165);
        ctx.fillText(
          `MITIGATED: ${state.securitySuccesses} | FALSE POS: ${state.falsePositives}`,
          20,
          195
        );
      }

      // Outer border glow on 3D monitor canvas
      ctx.strokeStyle = isFocused ? '#38bdf8' : '#243244';
      ctx.lineWidth = isFocused ? 5 : 2;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

      tex.needsUpdate = true;
    });
  }

  update(dt, state) {
    this.refreshTimer += dt;
    if (this.refreshTimer >= 0.25) {
      this.refreshTimer = 0;
      this.renderCanvasScreens(state);
    }
  }
}
