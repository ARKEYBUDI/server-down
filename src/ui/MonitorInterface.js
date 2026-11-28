/* ============================================================================
   src/ui/MonitorInterface.js
   Manages 3D Workstation Multi-Monitor KVM Channel Switching and Camera Focus
============================================================================ */

export class MonitorInterface {
  static renderWorkstationMonitors(dom, state, env3D = null) {
    const showCables = state.workstation.leftModule === 'cables';
    // Keep both left-side tools visible; the KVM state now highlights the
    // selected tool while the dashboard shows the full operator view.
    if (dom.panelCables) dom.panelCables.classList.remove('hidden');
    if (dom.panelThermal) dom.panelThermal.classList.remove('hidden');
    if (dom.tabMonCables) dom.tabMonCables.classList.toggle('active-tab', showCables);
    if (dom.tabMonThermal) dom.tabMonThermal.classList.toggle('active-tab', !showCables);
    if (dom.kvmBtn1) dom.kvmBtn1.classList.toggle('active-kvm', showCables);
    if (dom.kvmBtn2) dom.kvmBtn2.classList.toggle('active-kvm', !showCables);

    const showAlgo = state.workstation.rightModule === 'algo';
    if (dom.panelAlgo) dom.panelAlgo.classList.remove('hidden');
    if (dom.panelTerminal) dom.panelTerminal.classList.remove('hidden');
    if (dom.tabMonAlgo) dom.tabMonAlgo.classList.toggle('active-tab', showAlgo);
    if (dom.tabMonTerminal) dom.tabMonTerminal.classList.toggle('active-tab', !showAlgo);
    if (dom.kvmBtn4) dom.kvmBtn4.classList.toggle('active-kvm', showAlgo);
    if (dom.kvmBtn5) dom.kvmBtn5.classList.toggle('active-kvm', !showAlgo);

    const wing = state.workstation.focusedWing;
    if (dom.monitorWingLeft) dom.monitorWingLeft.classList.remove('monitor-focused');
    if (dom.monitorWingCenter) dom.monitorWingCenter.classList.remove('monitor-focused');
    if (dom.monitorWingRight) dom.monitorWingRight.classList.remove('monitor-focused');

    if (env3D) env3D.setFocusedWing('overview');
  }
}
