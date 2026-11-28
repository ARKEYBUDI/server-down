/* ============================================================================
   src/systems/ScoringSystem.js
   Evaluates Mission Objectives, Calculates Performance Ratings (S/A/B/C/F),
   Awards Achievements, and Generates Post-Mortem Diagnostic Reports
============================================================================ */

export class ScoringSystem {
  static calculateMissionPerformance(state, isVictory) {
    const routingAcc =
      state.routingAttempts > 0
        ? Math.round((state.routingSuccesses / state.routingAttempts) * 100)
        : 100;
    const securityEff =
      state.securityAttempts > 0
        ? Math.round((state.securitySuccesses / state.securityAttempts) * 100)
        : 100;

    const objPacketsMet = state.flowchart.packetsDelivered >= state.config.targetPackets;
    const objFixesMet = state.incidentsResolved >= state.config.targetFixes;
    const objIntegrityMet = state.health >= 50;
    const objectivesCompleted = [objPacketsMet, objFixesMet, objIntegrityMet].filter(Boolean).length;

    let bonus = 0;
    if (isVictory) {
      const integrityBonus = Math.round(state.health * 12);
      const energyBonus = Math.round(state.energy * 6);
      const accuracyBonus = Math.round((routingAcc + securityEff) * 2.5);
      const objBonus = objectivesCompleted * 150;
      const errorPenalty = state.incorrectDecisions * 90;
      bonus = Math.max(0, integrityBonus + energyBonus + accuracyBonus + objBonus - errorPenalty);
      state.score += bonus;
    }

    let rating = 'F';
    if (isVictory) {
      if (state.health >= 80 && state.incorrectDecisions === 0 && objectivesCompleted === 3) {
        rating = 'S';
      } else if (state.health >= 60 && state.incorrectDecisions <= 2) {
        rating = 'A';
      } else if (state.health >= 35) {
        rating = 'B';
      } else {
        rating = 'C';
      }
    }

    const earned = [];
    if (isVictory && state.incorrectDecisions === 0) earned.push('ZERO-FAULT OPERATOR');
    if (isVictory && state.energy >= 70) earned.push('ENERGY SAVER');
    if (state.maxCombo >= 6) earned.push('HYPER-MULTITASKER');
    if (state.flowchart.packetsQuarantined >= 2) earned.push('MALWARE HUNTER');

    earned.forEach((ach) => {
      if (!state.achievements.includes(ach)) {
        state.achievements.push(ach);
      }
    });

    return {
      routingAcc,
      securityEff,
      objectivesCompleted,
      rating,
      earned
    };
  }

  static generateFailureDiagnosticReport(state) {
    const src = state.balance.damageBySource;
    const entries = [
      { key: 'routing', label: 'PATCH BAY & PIPELINE ROUTING', val: src.routing },
      { key: 'logic', label: 'LOGIC & FALSE-POSITIVE DECISIONS', val: src.logic },
      { key: 'security', label: 'MALICIOUS PACKET / DDOS BREACHES', val: src.security },
      { key: 'thermal', label: 'CPU CORE OVERHEATING (>80°C)', val: src.thermal },
      { key: 'critical', label: 'RANSOMWARE / GRID BLACKOUT', val: src.critical }
    ];
    entries.sort((a, b) => b.val - a.val);
    const primary =
      entries[0].val > 0 ? entries[0] : { key: 'general', label: 'CUMULATIVE SYSTEM WEAR', val: 0 };

    const suggestions = {
      routing:
        'SUGGESTION: Reconnect severed Patch Bay cables & broken Flowchart links promptly to prevent Network Stability decay.',
      logic:
        'SUGGESTION: Avoid malicious trap blocks in Logic Patcher, never click the turbine while JAMMED, and ALLOW legitimate traffic.',
      security:
        'SUGGESTION: Type DDoS DROP/KILL commands quickly and divert corrupt red pipeline packets to QUARANTINE.',
      thermal:
        'SUGGESTION: Use [MOD] or [MAX] cooling when CPU workload rises, then switch to [ECO] to conserve Energy Reserves.',
      critical:
        'SUGGESTION: Destroy all Malware Outbreak nodes before Encryption hits 100% and pull the GENSET breaker during blackouts.',
      general: 'SUGGESTION: Use Emergency Repair [E] when Server Integrity drops below 40%.'
    };

    return {
      primaryCause: primary.label,
      totalDamage: Math.round(state.balance.totalDamageTaken),
      mistakesMade: state.incorrectDecisions,
      energyWasted: Math.round(state.balance.energyWasted),
      suggestion: suggestions[primary.key] || suggestions.general
    };
  }
}
