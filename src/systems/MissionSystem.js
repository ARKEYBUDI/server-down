/* ============================================================================
   src/systems/MissionSystem.js
   Manages Mission Configurations, Phase Transitions (Adaptasi, Sibuk, Panic),
   and Adaptive Difficulty Scaling
============================================================================ */

import { LEVEL_CONFIGS, BALANCE_CONFIG } from '../core/GameState.js';

export class MissionSystem {
  static getConfig(levelKey) {
    return LEVEL_CONFIGS[String(levelKey)] || LEVEL_CONFIGS['1'];
  }

  static updatePhase(state) {
    if (state.elapsed < 20) {
      state.phase = 1;
    } else if (state.elapsed < 40) {
      state.phase = 2;
    } else {
      state.phase = 3;
    }
    return state.phase;
  }

  static computeFaultCooldown(state) {
    const phaseFactor = state.phase === 1 ? 1.0 : state.phase === 2 ? 0.82 : 0.65;
    const endlessFactor = state.config.isEndless ? Math.max(0.45, 1 - state.elapsed / 240) : 1;
    const adaptiveCadence = 1 / Math.max(0.7, state.balance.adaptiveMultiplier);
    return state.config.faultInterval * phaseFactor * endlessFactor * adaptiveCadence;
  }

  static adjustAdaptiveOnSuccess(state) {
    if (!BALANCE_CONFIG.adaptive.enabled) return;
    state.balance.adaptiveMultiplier = Math.max(
      BALANCE_CONFIG.adaptive.minMultiplier,
      Math.min(BALANCE_CONFIG.adaptive.maxMultiplier, state.balance.adaptiveMultiplier + 0.025)
    );
  }

  static adjustAdaptiveOnMistake(state) {
    if (!BALANCE_CONFIG.adaptive.enabled) return;
    state.balance.adaptiveMultiplier = Math.max(
      BALANCE_CONFIG.adaptive.minMultiplier,
      Math.min(BALANCE_CONFIG.adaptive.maxMultiplier, state.balance.adaptiveMultiplier - 0.06)
    );
  }
}
