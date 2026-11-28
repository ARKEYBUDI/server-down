/* ============================================================================
   src/systems/IncidentSystem.js
   Tracks Active Operational Incidents Across All 5 NOC Subsystems and
   Dispatches Operator Investigation Focus
============================================================================ */

export class IncidentSystem {
  static collectActiveIncidents(state, dom) {
    const unlinkedCables = Object.keys(state.cables.connections).filter(
      (k) => !state.cables.connections[k] || state.cables.misconfiguredTo[k] !== null
    ).length;

    const hasCableFault = unlinkedCables > 0;
    const hasThermalFault = state.thermal.temp >= 78 || state.thermal.jammed;
    const anyEdgeBroken = state.flowchart.edges.some((e) => e.broken);
    const hasTopoFault = anyEdgeBroken || !state.flowchart.ifGateCorrect;
    const hasAlgoFault = state.algo.active;
    const hasSocFault = state.terminal.active || state.hacker.active;

    const activeIncidents = [];
    if (hasCableFault) {
      activeIncidents.push({
        code: `INC-NET (${unlinkedCables}) [1]`,
        panel: dom.panelCables,
        moduleKey: 'cables'
      });
    }
    if (hasThermalFault) {
      activeIncidents.push({
        code: state.thermal.jammed ? 'INC-TURBINE [2]' : 'INC-OVERHEAT [2]',
        panel: dom.panelThermal,
        moduleKey: 'thermal'
      });
    }
    if (hasTopoFault) {
      activeIncidents.push({
        code: 'INC-TOPOLOGY [3]',
        panel: dom.panelFlowchart,
        moduleKey: 'flowchart'
      });
    }
    if (hasAlgoFault) {
      activeIncidents.push({
        code: 'INC-KERNEL-BUG [4]',
        panel: dom.panelAlgo,
        moduleKey: 'algo'
      });
    }
    if (state.terminal.active) {
      activeIncidents.push({
        code: 'INC-SOC-TRAFFIC [5]',
        panel: dom.panelTerminal,
        moduleKey: 'terminal'
      });
    }
    if (state.hacker.active) {
      activeIncidents.push({
        code: 'INC-MALWARE [5]',
        panel: dom.panelTerminal,
        moduleKey: 'terminal'
      });
    }
    if (state.genset.blackout) {
      activeIncidents.push({
        code: 'INC-GRID-LOSS',
        panel: dom.btnGensetBreaker,
        moduleKey: null
      });
    }

    return {
      unlinkedCables,
      hasCableFault,
      hasThermalFault,
      hasTopoFault,
      hasAlgoFault,
      hasSocFault,
      activeIncidents
    };
  }
}
