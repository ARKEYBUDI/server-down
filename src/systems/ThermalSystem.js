/* ============================================================================
   src/systems/ThermalSystem.js
   CPU Thermal Physics, Cooling Power Profiles (OFF/ECO/MOD/MAX), Workload
   Heat Generation, Energy Reserve Balance, and Turbine Bearing Jam Logic
============================================================================ */

import { COOLING_PROFILES, FIREWALL_RULES } from '../core/GameState.js';

export class ThermalSystem {
  static getProfile(mode) {
    return COOLING_PROFILES[mode] || COOLING_PROFILES.MOD;
  }

  static computeNetEnergyDelta(state) {
    const prof = ThermalSystem.getProfile(state.thermal.coolingMode);
    const fwRule = FIREWALL_RULES[state.terminal.firewallRuleIdx] || FIREWALL_RULES[0];
    const blackoutDrain = state.genset.blackout ? -2.2 : 0;
    return prof.energyDelta - fwRule.energyDrain + blackoutDrain;
  }

  static computeNetHeatDelta(state) {
    const prof = ThermalSystem.getProfile(state.thermal.coolingMode);
    const workloadHeatFactor = 0.65 + (state.workload / 100) * 1.15;
    const phaseMultiplier = state.phase === 1 ? 1.0 : state.phase === 2 ? 1.22 : 1.48;
    const heatGenerated = state.config.baseHeatRate * workloadHeatFactor * phaseMultiplier;
    const effectiveCooling = state.thermal.jammed ? 0 : prof.coolingRate;
    return heatGenerated - effectiveCooling;
  }
}
