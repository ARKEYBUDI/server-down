/* ============================================================================
   src/ui/IncidentPanel.js
   Renders Active Incident Queue Pills, Monitor Bezel Alert Dots, and
   Infrastructure Node Health Status Ribbon
============================================================================ */

import { IncidentSystem } from '../systems/IncidentSystem.js';

export class IncidentPanel {
  static setInfraPillState(el, status) {
    if (!el) return;
    el.classList.remove('node-online', 'node-warn', 'node-crit');
    el.classList.add(`node-${status}`);
  }

  static updateIncidentsAndRibbon(dom, state, onFocusIncident) {
    const info = IncidentSystem.collectActiveIncidents(state, dom);

    const e1Broken = state.flowchart.edges.some((e) => e.id === 'e1' && e.broken);
    const e2Broken = state.flowchart.edges.some((e) => e.id === 'e2' && e.broken);
    const e3Broken = state.flowchart.edges.some(
      (e) => (e.id === 'e3' || e.id === 'e3_a' || e.id === 'e3_b') && e.broken
    );
    const e4Broken = state.flowchart.edges.some(
      (e) => (e.id === 'e4' || e.id === 'e4_a' || e.id === 'e4_b') && e.broken
    );

    IncidentPanel.setInfraPillState(
      dom.infraPillGw,
      info.unlinkedCables >= 2 || e1Broken ? 'crit' : info.unlinkedCables === 1 ? 'warn' : 'online'
    );
    IncidentPanel.setInfraPillState(
      dom.infraPillFw,
      state.terminal.active || e2Broken ? 'crit' : state.threatLevel > 40 ? 'warn' : 'online'
    );
    IncidentPanel.setInfraPillState(
      dom.infraPillCore,
      !state.flowchart.ifGateCorrect || e3Broken ? 'crit' : 'online'
    );
    IncidentPanel.setInfraPillState(
      dom.infraPillApp,
      state.algo.active || state.thermal.temp >= 80
        ? 'crit'
        : state.thermal.temp >= 68
          ? 'warn'
          : 'online'
    );
    IncidentPanel.setInfraPillState(
      dom.infraPillDb,
      e4Broken || state.hacker.active ? 'crit' : 'online'
    );

    if (dom.tabDotCables) dom.tabDotCables.classList.toggle('dot-alert', info.hasCableFault);
    if (dom.kvmLedCables) dom.kvmLedCables.classList.toggle('kvm-led-alert', info.hasCableFault);

    if (dom.tabDotThermal) dom.tabDotThermal.classList.toggle('dot-alert', info.hasThermalFault);
    if (dom.kvmLedThermal) dom.kvmLedThermal.classList.toggle('kvm-led-alert', info.hasThermalFault);

    if (dom.tabDotFlowchart) dom.tabDotFlowchart.classList.toggle('dot-alert', info.hasTopoFault);
    if (dom.kvmLedFlowchart) dom.kvmLedFlowchart.classList.toggle('kvm-led-alert', info.hasTopoFault);

    if (dom.tabDotAlgo) dom.tabDotAlgo.classList.toggle('dot-alert', info.hasAlgoFault);
    if (dom.kvmLedAlgo) dom.kvmLedAlgo.classList.toggle('kvm-led-alert', info.hasAlgoFault);

    if (dom.tabDotTerminal) dom.tabDotTerminal.classList.toggle('dot-alert', info.hasSocFault);
    if (dom.kvmLedTerminal) dom.kvmLedTerminal.classList.toggle('kvm-led-alert', info.hasSocFault);

    if (dom.hudIncidentCount) {
      dom.hudIncidentCount.textContent = `INCIDENTS: ${info.activeIncidents.length}`;
      dom.hudIncidentCount.classList.toggle('incidents-active', info.activeIncidents.length > 0);
    }

    if (dom.incidentQueuePills) {
      dom.incidentQueuePills.innerHTML = '';
      if (info.activeIncidents.length === 0) {
        const span = document.createElement('span');
        span.className = 'inc-dispatch-pill inc-nominal';
        span.textContent = 'ALL SUBSYSTEMS NOMINAL';
        dom.incidentQueuePills.appendChild(span);
      } else {
        info.activeIncidents.slice(0, 4).forEach((inc) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'inc-dispatch-pill';
          btn.textContent = inc.code;
          btn.title = 'Click to switch monitor & highlight affected subsystem';
          btn.addEventListener('click', () => onFocusIncident(inc.panel, inc.moduleKey));
          dom.incidentQueuePills.appendChild(btn);
        });
      }
    }
  }
}
