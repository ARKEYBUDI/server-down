/* ============================================================================
   src/environment/Lighting.js
   Three.js Dynamic NOC Room Lighting: Ambient Fill, Overhead Data Center
   Beams, Monitor Screen Glow Lights, and Emergency Siren Strobe
============================================================================ */

import * as THREE from 'three';

export class LightingController {
  constructor(scene) {
    this.scene = scene;

    // 1. Deep blue-gray ambient room fill
    this.ambient = new THREE.AmbientLight(0x1e2d42, 1.4);
    scene.add(this.ambient);

    // 2. Main overhead NOC ceiling directional light
    this.dirLight = new THREE.DirectionalLight(0x93c5fd, 1.15);
    this.dirLight.position.set(1.5, 4.5, 2.5);
    scene.add(this.dirLight);

    // 3. Three Monitor Screen Emission PointLights (Cast realistic light onto desk & keyboard)
    this.leftScreenLight = new THREE.PointLight(0x38bdf8, 1.1, 3.2);
    this.leftScreenLight.position.set(-1.12, 1.22, -0.05);
    scene.add(this.leftScreenLight);

    this.centerScreenLight = new THREE.PointLight(0x38bdf8, 1.4, 3.8);
    this.centerScreenLight.position.set(0.0, 1.24, -0.12);
    scene.add(this.centerScreenLight);

    this.rightScreenLight = new THREE.PointLight(0x38bdf8, 1.1, 3.2);
    this.rightScreenLight.position.set(1.12, 1.22, -0.05);
    scene.add(this.rightScreenLight);

    // 4. Data Center Server Hall Backlight
    this.rackHallLight = new THREE.PointLight(0x0ea5e9, 1.6, 8.0);
    this.rackHallLight.position.set(0.0, 2.4, -3.2);
    scene.add(this.rackHallLight);

    // 5. Emergency Red Overhead Alarm Light (Pulses during Panic Mode or low health)
    this.emergencyLight = new THREE.PointLight(0xef4444, 0.0, 9.0);
    this.emergencyLight.position.set(0.0, 2.9, 0.4);
    scene.add(this.emergencyLight);
  }

  update(dt, state) {
    // Power Outage Blackout dims overhead & rack lights
    if (state.genset && state.genset.blackout) {
      this.ambient.intensity = 0.25;
      this.dirLight.intensity = 0.15;
      this.rackHallLight.intensity = 0.2;
    } else {
      this.ambient.intensity = 1.4;
      this.dirLight.intensity = 1.15;
      this.rackHallLight.intensity = 1.6;
    }

    // Emergency siren strobe when Integrity < 30% or Phase 3 Panic Mode
    const isEmergency = state.phase === 3 || state.health < 30 || (state.hacker && state.hacker.active);
    if (isEmergency && state.running) {
      const pulse = 0.5 + 0.5 * Math.sin(state.elapsed * 7.5);
      this.emergencyLight.intensity = 0.8 + pulse * 2.2;
    } else {
      this.emergencyLight.intensity = 0.0;
    }

    // Tint monitor lights based on active subsystem faults
    const leftFault =
      Object.values(state.cables.connections).some((v) => !v) ||
      state.thermal.temp >= 80 ||
      state.thermal.jammed;
    this.leftScreenLight.color.setHex(leftFault ? 0xf59e0b : 0x38bdf8);

    const centerFault =
      state.flowchart.edges.some((e) => e.broken) || !state.flowchart.ifGateCorrect;
    this.centerScreenLight.color.setHex(centerFault ? 0xef4444 : 0x38bdf8);

    const rightFault = state.algo.active || state.terminal.active || state.hacker.active;
    this.rightScreenLight.color.setHex(rightFault ? 0xef4444 : 0x38bdf8);
  }
}
