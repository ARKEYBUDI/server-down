/* ============================================================================
   src/core/GameLoop.js
   Deterministic requestAnimationFrame Loop Controller with Delta-Time Clamping
============================================================================ */

export class GameLoop {
  constructor(onStep) {
    this.onStep = onStep;
    this.rafId = null;
    this.lastTimestamp = 0;
    this.active = false;
  }

  start() {
    this.stop();
    this.active = true;
    this.lastTimestamp = 0;
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  stop() {
    this.active = false;
    if (this.rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  tick(timestamp) {
    if (!this.active) return;

    if (!this.lastTimestamp) {
      this.lastTimestamp = timestamp;
    }
    const dt = Math.min(0.1, (timestamp - this.lastTimestamp) / 1000);
    this.lastTimestamp = timestamp;

    this.onStep(dt);

    if (this.active) {
      this.rafId = requestAnimationFrame((ts) => this.tick(ts));
    }
  }
}
