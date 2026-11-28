/* ============================================================================
   src/core/Game.js
   Master Modular Controller Connecting Three.js 3D Environment, Centralized
   Simulation State, Subsystems, Procedural Web Audio, and Monitor Interfaces
============================================================================ */

import {
  state,
  BALANCE_CONFIG,
  LEVEL_CONFIGS,
  CABLE_COLORS,
  COOLING_PROFILES,
  ALGO_CHALLENGES_BY_TIER,
  TRAFFIC_PACKETS,
  FIREWALL_RULES,
  VIRUS_SIGNATURES,
  POPUP_TEMPLATES
} from './GameState.js';
import { SaveManager } from './SaveManager.js';
import { sfx } from '../audio/AudioManager.js';
import { NOCEnvironment3D } from '../environment/Scene.js';
import { NetworkSystem } from '../systems/NetworkSystem.js';
import { ThermalSystem } from '../systems/ThermalSystem.js';
import { InfrastructureSystem } from '../systems/InfrastructureSystem.js';
import { SecuritySystem } from '../systems/SecuritySystem.js';
import { MissionSystem } from '../systems/MissionSystem.js';
import { ScoringSystem } from '../systems/ScoringSystem.js';
import { Notifications } from '../ui/Notifications.js';
import { HUD } from '../ui/HUD.js';
import { MonitorInterface } from '../ui/MonitorInterface.js';
import { IncidentPanel } from '../ui/IncidentPanel.js';
import { TerminalUI } from '../ui/Terminal.js';

export function bootServerDownGame() {
  const dom = {
    appRoot: document.getElementById('app-root'),
    webglContainer: document.getElementById('webgl-scene-container'),
    panicVignette: document.getElementById('panic-vignette'),
    shortcircuitOverlay: document.getElementById('shortcircuit-overlay'),
    powerOutageLayer: document.getElementById('power-outage-layer'),

    // Top HUD
    hudMainLed: document.getElementById('hud-main-led'),
    hudPhaseBadge: document.getElementById('hud-phase-badge'),
    hudIncidentCount: document.getElementById('hud-incident-count'),
    btnCamView: document.getElementById('btn-cam-view'),
    hudLevelName: document.getElementById('hud-level-name'),
    hudSimSummary: document.getElementById('hud-sim-summary'),
    hudHealthText: document.getElementById('hud-health-text'),
    hudHealthBar: document.getElementById('hud-health-bar'),
    hudTimer: document.getElementById('hud-timer'),
    hudEnergy: document.getElementById('hud-energy'),
    hudScore: document.getElementById('hud-score'),
    hudCombo: document.getElementById('hud-combo'),
    btnGensetBreaker: document.getElementById('btn-genset-breaker'),
    gensetLed: document.getElementById('genset-led'),
    gensetStateLabel: document.getElementById('genset-state-label'),
    btnEmergencyRepair: document.getElementById('btn-emergency-repair'),
    btnPause: document.getElementById('btn-pause'),
    btnMute: document.getElementById('btn-mute'),
    iconAudioOn: document.getElementById('icon-audio-on'),
    iconAudioOff: document.getElementById('icon-audio-off'),
    btnQuickRestart: document.getElementById('btn-quick-restart'),
    btnOpenMenu: document.getElementById('btn-open-menu'),

    // Panel 1: Cables & Live Network Monitoring
    panelCables: document.getElementById('panel-cables'),
    ledCables: document.getElementById('led-cables'),
    badgeCables: document.getElementById('badge-cables'),
    netTrafficRate: document.getElementById('net-traffic-rate'),
    netLatencyVal: document.getElementById('net-latency-val'),
    netStabilityVal: document.getElementById('net-stability-val'),
    netSparklinePoly: document.getElementById('net-sparkline-poly'),
    patchRuleBanner: document.getElementById('patch-rule-banner'),
    patchBayStage: document.getElementById('patch-bay-stage'),
    cableSources: document.getElementById('cable-sources'),
    cableTargets: document.getElementById('cable-targets'),
    cableSvg: document.getElementById('cable-svg'),
    cablePathsLayer: document.getElementById('cable-paths-layer'),
    cableDragLine: document.getElementById('cable-drag-line'),
    cableSparksLayer: document.getElementById('cable-sparks-layer'),

    // Panel 2: Thermal & Server Resource Telemetry
    panelThermal: document.getElementById('panel-thermal'),
    ledThermal: document.getElementById('led-thermal'),
    badgeThermal: document.getElementById('badge-thermal'),
    thermalTempDigits: document.getElementById('thermal-temp-digits'),
    tempSparklinePoly: document.getElementById('temp-sparkline-poly'),
    srvCpuText: document.getElementById('srv-cpu-text'),
    srvCpuBar: document.getElementById('srv-cpu-bar'),
    srvMemText: document.getElementById('srv-mem-text'),
    srvMemBar: document.getElementById('srv-mem-bar'),
    thermalBarFill: document.getElementById('thermal-bar-fill'),
    fanBladesGroup: document.getElementById('fan-blades-group'),
    fanJammedBanner: document.getElementById('fan-jammed-banner'),
    btnFanUnjam: document.getElementById('btn-fan-unjam'),
    coolingModeGroup: document.getElementById('cooling-mode-group'),
    thermalRpmText: document.getElementById('thermal-rpm-text'),
    btnFanPulse: document.getElementById('btn-fan-pulse'),

    // Panel 3: Infrastructure Topology & Flowchart
    panelFlowchart: document.getElementById('panel-flowchart'),
    ledFlowchart: document.getElementById('led-flowchart'),
    badgeFlowchart: document.getElementById('badge-flowchart'),
    infraPillGw: document.getElementById('infra-pill-gw'),
    infraPillFw: document.getElementById('infra-pill-fw'),
    infraPillCore: document.getElementById('infra-pill-core'),
    infraPillApp: document.getElementById('infra-pill-app'),
    infraPillDb: document.getElementById('infra-pill-db'),
    flowchartPacketStat: document.getElementById('flowchart-packet-stat'),
    flowchartModeTag: document.getElementById('flowchart-mode-tag'),
    fcEdgesLayer: document.getElementById('fc-edges-layer'),
    fcNodesLayer: document.getElementById('fc-nodes-layer'),
    fcPacketsLayer: document.getElementById('fc-packets-layer'),

    // Panel 4: Algorithm & Incident Diagnostics
    panelAlgo: document.getElementById('panel-algo'),
    ledAlgo: document.getElementById('led-algo'),
    badgeAlgo: document.getElementById('badge-algo'),
    algoLockOverlay: document.getElementById('algo-lock-overlay'),
    algoFreezeOverlay: document.getElementById('algo-freeze-overlay'),
    algoTaskName: document.getElementById('algo-task-name'),
    btnAlgoReset: document.getElementById('btn-algo-reset'),
    algoSlotsContainer: document.getElementById('algo-slots-container'),
    algoPoolContainer: document.getElementById('algo-pool-container'),

    // Panel 5: SOC Security & Operator Console
    panelTerminal: document.getElementById('panel-terminal'),
    ledTerminal: document.getElementById('led-terminal'),
    badgeTerminal: document.getElementById('badge-terminal'),
    terminalLockOverlay: document.getElementById('terminal-lock-overlay'),
    socThreatVal: document.getElementById('soc-threat-val'),
    socBlockedVal: document.getElementById('soc-blocked-val'),
    socFpVal: document.getElementById('soc-fp-val'),
    terminalLogLines: document.getElementById('terminal-log-lines'),
    terminalThreatBox: document.getElementById('terminal-threat-box'),
    threatStatusLabel: document.getElementById('threat-status-label'),
    threatTimerText: document.getElementById('threat-timer-text'),
    terminalTargetWord: document.getElementById('terminal-target-word'),
    terminalTypedBuffer: document.getElementById('terminal-typed-buffer'),
    btnDdosAllow: document.getElementById('btn-ddos-allow'),
    btnDdosDrop: document.getElementById('btn-ddos-drop'),
    btnDdosRule: document.getElementById('btn-ddos-rule'),

    // Popups, Virus Outbreak & Ticker
    popupLayer: document.getElementById('popup-layer'),
    hackerBanner: document.getElementById('hacker-banner'),
    hackerNodesRemaining: document.getElementById('hacker-nodes-remaining'),
    hackerEncryptionFill: document.getElementById('hacker-encryption-fill'),
    hackerEncryptionPct: document.getElementById('hacker-encryption-pct'),
    virusOutbreakLayer: document.getElementById('virus-outbreak-layer'),
    tickerLed: document.getElementById('ticker-led'),
    statusTickerFeed: document.getElementById('status-ticker-feed'),
    incidentQueuePills: document.getElementById('incident-queue-pills'),

    // 3D Multi-Monitor Rig & Desk KVM Switcher Elements
    monitorRig: document.getElementById('monitor-rig'),
    monitorWingLeft: document.getElementById('monitor-wing-left'),
    monitorWingCenter: document.getElementById('monitor-wing-center'),
    monitorWingRight: document.getElementById('monitor-wing-right'),
    tabMonCables: document.getElementById('tab-mon-cables'),
    tabMonThermal: document.getElementById('tab-mon-thermal'),
    tabMonFlowchart: document.getElementById('tab-mon-flowchart'),
    tabMonAlgo: document.getElementById('tab-mon-algo'),
    tabMonTerminal: document.getElementById('tab-mon-terminal'),
    tabDotCables: document.getElementById('tab-dot-cables'),
    tabDotThermal: document.getElementById('tab-dot-thermal'),
    tabDotFlowchart: document.getElementById('tab-dot-flowchart'),
    tabDotAlgo: document.getElementById('tab-dot-algo'),
    tabDotTerminal: document.getElementById('tab-dot-terminal'),
    kvmBtn1: document.getElementById('kvm-btn-1'),
    kvmBtn2: document.getElementById('kvm-btn-2'),
    kvmBtn3: document.getElementById('kvm-btn-3'),
    kvmBtn4: document.getElementById('kvm-btn-4'),
    kvmBtn5: document.getElementById('kvm-btn-5'),
    kvmLedCables: document.getElementById('kvm-led-cables'),
    kvmLedThermal: document.getElementById('kvm-led-thermal'),
    kvmLedFlowchart: document.getElementById('kvm-led-flowchart'),
    kvmLedAlgo: document.getElementById('kvm-led-algo'),
    kvmLedTerminal: document.getElementById('kvm-led-terminal'),

    // Modals
    modalMenu: document.getElementById('modal-menu'),
    leaderboardTbody: document.getElementById('leaderboard-tbody'),
    btnClearLb: document.getElementById('btn-clear-lb'),

    modalGameover: document.getElementById('modal-gameover'),
    endStatusLed: document.getElementById('end-status-led'),
    gameoverKicker: document.getElementById('gameover-kicker'),
    gameoverHeading: document.getElementById('gameover-heading'),
    gameoverModeBadge: document.getElementById('gameover-mode-badge'),
    gameoverSubtitle: document.getElementById('gameover-subtitle'),
    endStatScore: document.getElementById('end-stat-score'),
    endStatCombo: document.getElementById('end-stat-combo'),
    endStatFixed: document.getElementById('end-stat-fixed'),
    endStatTime: document.getElementById('end-stat-time'),
    formSaveScore: document.getElementById('form-save-score'),
    inputOperatorName: document.getElementById('input-operator-name'),
    saveScoreFeedback: document.getElementById('save-score-feedback'),
    btnEndRestart: document.getElementById('btn-end-restart'),
    btnEndNext: document.getElementById('btn-end-next'),
    btnEndMenu: document.getElementById('btn-end-menu')
  };

  // Initialize Real Three.js 3D Over-the-Shoulder NOC Environment
  let env3D = null;
  if (dom.webglContainer) {
    env3D = new NOCEnvironment3D(dom.webglContainer, (selectedWing) => {
      state.workstation.cameraOverview = false;
      state.workstation.focusedWing = selectedWing;
      sfx.playClick(910);
      renderWorkstationMonitors();
    });
    if (env3D.webglAvailable && dom.appRoot) {
      dom.appRoot.classList.add('webgl-active');
    }
  }

  const clamp = HUD.clamp;
  const shuffleArray = NetworkSystem.shuffleArray;
  const pushTickerLog = (msg, sev) => Notifications.pushTickerLog(dom, state, msg, sev);
  const triggerScreenShake = () => Notifications.triggerScreenShake(dom);

  function addScore(basePoints, labelMessage) {
    const efficiencyFactor = 0.65 + 0.35 * (state.processingEfficiency / 100);
    const adaptiveBonus = state.balance.adaptiveMultiplier > 1.02 ? 1.15 : 1.0;
    const gained = Math.round(basePoints * state.combo * efficiencyFactor * adaptiveBonus);
    state.score += gained;
    state.incidentsResolved += 1;
    state.combo = Math.min(8, state.combo + 1);
    if (state.combo > state.maxCombo) {
      state.maxCombo = state.combo;
    }

    const healAmount =
      BALANCE_CONFIG.recovery.passiveSolveHeal +
      (state.combo >= 3 ? BALANCE_CONFIG.recovery.comboBonusHeal : 0);
    state.health = clamp(state.health + healAmount, 0, 100);

    checkNetworkStabilizationRecovery();
    MissionSystem.adjustAdaptiveOnSuccess(state);

    if (labelMessage) {
      pushTickerLog(
        `${labelMessage} (+${gained} PTS // +${healAmount.toFixed(1)}% INT // x${state.combo})`,
        'ok'
      );
    }
    updateTopHud();
  }

  function checkNetworkStabilizationRecovery() {
    if (!state.balance.networkNeedsStabilization) return;
    const allCablesOk = Object.keys(state.cables.connections).every(
      (k) => state.cables.connections[k] && state.cables.misconfiguredTo[k] === null
    );
    const allEdgesOk =
      state.flowchart.edges.every((e) => !e.broken) && state.flowchart.ifGateCorrect;

    if (allCablesOk && allEdgesOk) {
      state.balance.networkNeedsStabilization = false;
      state.balance.recoveriesUsed += 1;
      state.health = clamp(state.health + BALANCE_CONFIG.recovery.networkStabilizationBonus, 0, 100);
      state.networkStability = clamp(state.networkStability + 15, 0, 100);
      pushTickerLog(
        `[RECOVERY] NETWORK FULLY STABILIZED (+${BALANCE_CONFIG.recovery.networkStabilizationBonus}% INTEGRITY RESTORED)`,
        'ok'
      );
    }
  }

  function triggerEmergencyRepair() {
    if (!state.running || state.paused) return false;

    if (state.balance.emergencyRepairsLeft <= 0) {
      sfx.playErrorBuzzer();
      pushTickerLog('[REPAIR] NO EMERGENCY REPAIR CHARGES REMAINING (0/3)!', 'warn');
      return false;
    }
    if (state.balance.emergencyRepairCooldown > 0) {
      sfx.playErrorBuzzer();
      pushTickerLog(
        `[REPAIR] EMERGENCY CAPACITOR RECHARGING (${state.balance.emergencyRepairCooldown.toFixed(1)}s)...`,
        'warn'
      );
      return false;
    }
    if (state.health >= 98) {
      sfx.playClick(640);
      pushTickerLog('[REPAIR] SERVER INTEGRITY ALREADY OPTIMAL', 'info');
      return false;
    }
    if (state.energy < BALANCE_CONFIG.recovery.emergencyRepairEnergyCost) {
      sfx.playErrorBuzzer();
      pushTickerLog(
        `[REPAIR] INSUFFICIENT ENERGY (<${BALANCE_CONFIG.recovery.emergencyRepairEnergyCost}%) — SWITCH COOLING TO [ECO/OFF]`,
        'warn'
      );
      return false;
    }

    state.balance.emergencyRepairsLeft -= 1;
    state.balance.emergencyRepairCooldown = BALANCE_CONFIG.recovery.emergencyRepairCooldown;
    state.balance.recoveriesUsed += 1;
    state.energy = clamp(state.energy - BALANCE_CONFIG.recovery.emergencyRepairEnergyCost, 0, 100);
    state.health = clamp(state.health + BALANCE_CONFIG.recovery.emergencyRepairHeal, 0, 100);
    state.networkStability = clamp(state.networkStability + 12, 0, 100);
    state.threatLevel = clamp(state.threatLevel - 12, 0, 100);

    sfx.playSuccessChime(1.3);
    pushTickerLog(
      `[EMERGENCY REPAIR] +${BALANCE_CONFIG.recovery.emergencyRepairHeal}% INTEGRITY RESTORED (-${BALANCE_CONFIG.recovery.emergencyRepairEnergyCost}% ENERGY // ${state.balance.emergencyRepairsLeft} LEFT)`,
      'ok'
    );
    updateTopHud();
    return true;
  }

  function recordIncorrectDecision(healthPenalty, reasonMessage, category = 'logic') {
    state.incorrectDecisions += 1;
    MissionSystem.adjustAdaptiveOnMistake(state);
    applyHealthPenalty(healthPenalty, reasonMessage, { category, isDoT: false });
  }

  function applyHealthPenalty(amount, reasonMessage, options = {}) {
    const category = options.category || 'logic';
    const isDoT = Boolean(options.isDoT);
    const bypassGrace = Boolean(options.bypassGrace);

    const levelScale = state.config.damageScale || 1.0;
    let effectiveDamage = amount * levelScale;

    if (BALANCE_CONFIG.adaptive.enabled && state.health < 35) {
      effectiveDamage *= 0.78;
    }

    if (!isDoT && !bypassGrace && state.balance.graceTimer > 0) {
      effectiveDamage *= BALANCE_CONFIG.protection.graceReductionFactor;
    }

    const remainingWindowAllowance = Math.max(
      0,
      BALANCE_CONFIG.protection.maxDamagePerWindow - state.balance.windowDamage
    );
    effectiveDamage = Math.min(effectiveDamage, remainingWindowAllowance);
    effectiveDamage = Math.max(0, Number(effectiveDamage.toFixed(2)));

    if (!isDoT) {
      state.balance.graceTimer = BALANCE_CONFIG.protection.gracePeriodSeconds;
      state.combo = 1;
    }

    state.balance.windowDamage += effectiveDamage;
    state.balance.totalDamageTaken += effectiveDamage;
    if (state.balance.damageBySource[category] !== undefined) {
      state.balance.damageBySource[category] += effectiveDamage;
    }

    state.health = clamp(state.health - effectiveDamage, 0, 100);

    if (state.health > 0 && state.health < 20 && !isDoT) {
      pushTickerLog(
        `${reasonMessage || '[CRITICAL WARNING]'} — INTEGRITY CRITICAL (${state.health.toFixed(1)}%)! PRESS [E] FOR EMERGENCY REPAIR`,
        'crit'
      );
    } else if (reasonMessage) {
      pushTickerLog(reasonMessage, 'crit');
    }

    if (state.health <= 0 && state.running) {
      if (
        !state.balance.lastStandUsed &&
        state.energy >= BALANCE_CONFIG.recovery.lastStandEnergyCost
      ) {
        state.balance.lastStandUsed = true;
        state.balance.recoveriesUsed += 1;
        state.energy = clamp(state.energy - BALANCE_CONFIG.recovery.lastStandEnergyCost, 0, 100);
        state.health = BALANCE_CONFIG.recovery.lastStandShieldHeal;
        state.balance.graceTimer = BALANCE_CONFIG.protection.criticalWarningGrace;
        sfx.playPopupPing();
        pushTickerLog(
          `[EMERGENCY AUTO-REBOOT] BACKUP CAPACITOR PREVENTED CRASH! RESTORED TO ${state.health}% INTEGRITY (-25% ENERGY)`,
          'warn'
        );
        updateTopHud();
        return;
      }

      updateTopHud();
      endShift(false, reasonMessage || 'SERVER INTEGRITY REACHED 0.0% — CRITICAL SYSTEM COLLAPSE');
      return;
    }

    updateTopHud();
  }

  function stepCentralSimulation(dt) {
    if (state.balance.graceTimer > 0) {
      state.balance.graceTimer = Math.max(0, state.balance.graceTimer - dt);
    }
    if (state.balance.emergencyRepairCooldown > 0) {
      state.balance.emergencyRepairCooldown = Math.max(
        0,
        state.balance.emergencyRepairCooldown - dt
      );
    }
    state.balance.windowTimer += dt;
    if (state.balance.windowTimer >= BALANCE_CONFIG.protection.maxDamageWindowSeconds) {
      state.balance.windowTimer = 0;
      state.balance.windowDamage = 0;
    }

    const unlinkedCables = NetworkSystem.countUnlinked(state);
    const brokenEdges = state.flowchart.edges.filter((e) => e.broken).length;
    if (unlinkedCables > 0 || brokenEdges > 0 || !state.flowchart.ifGateCorrect) {
      state.balance.networkNeedsStabilization = true;
    }

    const netDrain = unlinkedCables * 1.6 + brokenEdges * 1.4 + (state.terminal.active ? 1.1 : 0);
    const netRecovery = unlinkedCables === 0 && brokenEdges === 0 ? 4.2 : 0;
    state.networkStability = clamp(
      state.networkStability + (netRecovery - netDrain) * dt,
      0,
      100
    );

    const algoLoad = state.algo.active ? 15 : 0;
    const popupLoad = state.popups.list.length * 4;
    const retryLoad = (100 - state.networkStability) * 0.2;
    const phaseLoad = (state.phase - 1) * 6;
    const targetWorkload = clamp(
      state.config.baseWorkload + algoLoad + popupLoad + retryLoad + phaseLoad,
      15,
      100
    );
    state.workload = clamp(
      state.workload + (targetWorkload - state.workload) * Math.min(1, dt * 2.5),
      10,
      100
    );

    const threatRise =
      (state.terminal.active && state.terminal.packet && state.terminal.packet.isThreat ? 2.6 : 0) +
      (state.hacker.active ? 4.2 : 0);
    const threatDecay = !state.terminal.active && !state.hacker.active ? 3.5 : 0;
    state.threatLevel = clamp(state.threatLevel + (threatRise - threatDecay) * dt, 0, 100);

    let eff = 100;
    if (state.thermal.temp > 75) eff -= (state.thermal.temp - 75) * 2.0;
    if (state.energy < 20) eff -= (20 - state.energy) * 1.5;
    if (state.genset.blackout) eff -= 20;
    state.processingEfficiency = clamp(eff, 25, 100);

    if (state.networkStability < 25 || state.threatLevel > 85) {
      state.balance.degradedDotTimer += dt;
      if (state.balance.degradedDotTimer >= BALANCE_CONFIG.dot.systemDegradedInterval) {
        state.balance.degradedDotTimer = 0;
        const isThreatCause = state.threatLevel > 85;
        applyHealthPenalty(
          BALANCE_CONFIG.dot.systemDegradedDamage,
          isThreatCause
            ? '[SECURITY ALERT] CRITICAL THREAT LEVEL (>85%) DEGRADING KERNEL INTEGRITY'
            : '[NETWORK ALERT] LOW NETWORK STABILITY (<25%) CAUSING PACKET TIMEOUTS',
          { category: isThreatCause ? 'security' : 'routing', isDoT: true }
        );
      }
    } else {
      state.balance.degradedDotTimer = 0;
    }

    const targetMem = clamp(
      34 + state.workload * 0.42 + state.popups.list.length * 7 + (state.algo.active ? 10 : 0),
      20,
      99
    );
    state.memoryUsage = clamp(
      state.memoryUsage + (targetMem - state.memoryUsage) * Math.min(1, dt * 3.0),
      20,
      99
    );

    const stabilityFactor = state.networkStability / 100;
    const effFactor = state.processingEfficiency / 100;
    state.telemetryHistory.inGbps = Number(
      (2.4 + (state.workload / 100) * 6.2 + (state.terminal.active ? 2.8 : 0)).toFixed(1)
    );
    state.telemetryHistory.outGbps = Number(
      (state.telemetryHistory.inGbps * stabilityFactor * effFactor).toFixed(1)
    );
    state.telemetryHistory.latencyMs = Math.round(
      9 + (100 - state.networkStability) * 1.9 + (state.terminal.active ? 42 : 0)
    );

    state.telemetryHistory.sampleTimer += dt;
    if (state.telemetryHistory.sampleTimer >= 0.65) {
      state.telemetryHistory.sampleTimer = 0;
      state.telemetryHistory.throughputGbps.push(state.telemetryHistory.outGbps);
      if (state.telemetryHistory.throughputGbps.length > 8) {
        state.telemetryHistory.throughputGbps.shift();
      }
      state.telemetryHistory.tempHistory.push(state.thermal.temp);
      if (state.telemetryHistory.tempHistory.length > 8) {
        state.telemetryHistory.tempHistory.shift();
      }
    }
  }

  // ==========================================================================
  // MODULE 1: PATCH BAY 4:8 ROUTING
  // ==========================================================================
  function initPatchBay() {
    state.cables.targetSlots = NetworkSystem.createShuffledTargetSlots(state);
    state.cables.connections = { red: true, blue: true, yellow: true, green: true };
    state.cables.misconfiguredTo = { red: null, blue: null, yellow: null, green: null };
    state.cables.priorityColor = null;
    state.cables.priorityTimer = 0;
    state.cables.repairsRemaining = state.config.repairBudget;
    state.cables.selectedSource = null;
    state.cables.draggingSource = null;

    rebuildPatchBayDOM();
    updatePatchBayRuleBanner();
    renderPatchBay();
  }

  function updatePatchBayRuleBanner() {
    if (!dom.patchRuleBanner) return;
    const modeLabels = {
      basic: 'MODE: BASIC PROTOCOL MATCH',
      misconfigured: 'MODE: DETECT & FIX MISCONFIGURED ROUTES',
      priority: 'MODE: PRIORITY PACKET ROUTING',
      restricted: 'MODE: RESTRICTED PORTS [AVOID LOCK/AUX]'
    };
    const modeTxt = modeLabels[state.config.cableMode] || modeLabels.basic;
    const budgetTxt =
      state.cables.repairsRemaining !== null
        ? `REPAIRS LEFT: ${state.cables.repairsRemaining}`
        : 'REPAIRS: UNLIMITED';
    const prioTxt = state.cables.priorityColor
      ? ` // PRIORITY: ${state.cables.priorityColor.toUpperCase()}!`
      : '';
    dom.patchRuleBanner.textContent = `${modeTxt} // ${budgetTxt}${prioTxt}`;
  }

  function rebuildPatchBayDOM() {
    if (!dom.cableSources || !dom.cableTargets) return;
    dom.cableSources.innerHTML = '';
    dom.cableTargets.innerHTML = '';

    CABLE_COLORS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'socket-port';
      btn.dataset.side = 'source';
      btn.dataset.color = c.id;
      const isPrio = state.cables.priorityColor === c.id;
      btn.innerHTML = `
        <span class="socket-label-group">
          <span class="socket-pin-led pin-live" data-pin-led="${c.id}"></span>
          <span>${c.label}:${c.proto}${isPrio ? '*' : ''}</span>
        </span>
        <span class="socket-jack jack-${c.id}"></span>
      `;

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
        sfx.playClick(920);
        state.cables.selectedSource = c.id;
        state.cables.draggingSource = c.id;
        updateCableDragPosition(e);
        renderPatchBay();
      });

      dom.cableSources.appendChild(btn);
    });

    state.cables.targetSlots.forEach((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'socket-port';
      btn.dataset.side = 'target';
      btn.dataset.color = slot.color;
      btn.dataset.slotIndex = String(slot.slotIndex);

      const tagText =
        slot.color === 'aux'
          ? `${slot.portCode} ${slot.restricted ? 'DENY' : 'AUX'}`
          : `${slot.portCode} ${slot.proto}`;

      btn.innerHTML = `
        <span class="socket-jack jack-${slot.color}"></span>
        <span class="socket-label-group">
          <span>${tagText}</span>
          <span class="socket-pin-led ${slot.color === 'aux' ? 'pin-aux' : 'pin-live'}" data-target-led="${slot.slotIndex}"></span>
        </span>
      `;

      btn.addEventListener('pointerup', (e) => {
        e.preventDefault();
        if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
        const activeSrc = state.cables.draggingSource || state.cables.selectedSource;
        if (activeSrc) {
          attemptCableConnection(activeSrc, slot.color, slot);
        }
      });

      btn.addEventListener('click', () => {
        if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
        if (state.cables.selectedSource) {
          attemptCableConnection(state.cables.selectedSource, slot.color, slot);
        }
      });

      dom.cableTargets.appendChild(btn);
    });
  }

  function updateCableDragPosition(e) {
    if (!dom.cableSvg) return;
    const rect = dom.cableSvg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 320;
    const relY = ((e.clientY - rect.top) / rect.height) * 224;
    state.cables.dragMouseX = clamp(relX, 0, 320);
    state.cables.dragMouseY = clamp(relY, 0, 224);
  }

  function relocateDisconnectedPortToEmptySlot(disconnectedColor) {
    const currentIdx = state.cables.targetSlots.findIndex((s) => s.color === disconnectedColor);
    const auxIndices = state.cables.targetSlots
      .map((s, idx) => (s.color === 'aux' ? idx : -1))
      .filter((idx) => idx !== -1);

    if (currentIdx !== -1 && auxIndices.length > 0) {
      const swapIdx = auxIndices[Math.floor(Math.random() * auxIndices.length)];
      const colorInfo = CABLE_COLORS.find((c) => c.id === disconnectedColor);

      state.cables.targetSlots[currentIdx].color = 'aux';
      state.cables.targetSlots[currentIdx].proto = state.cables.targetSlots[currentIdx].restricted
        ? 'LOCK'
        : 'AUX';

      state.cables.targetSlots[swapIdx].color = disconnectedColor;
      state.cables.targetSlots[swapIdx].proto = colorInfo ? colorInfo.proto : 'PORT';
      state.cables.targetSlots[swapIdx].restricted = false;
      rebuildPatchBayDOM();
    }
  }

  function disconnectRandomCable() {
    const healthy = Object.keys(state.cables.connections).filter(
      (k) => state.cables.connections[k] && state.cables.misconfiguredTo[k] === null
    );
    if (healthy.length === 0) return false;

    const pick = healthy[Math.floor(Math.random() * healthy.length)];
    const info = CABLE_COLORS.find((c) => c.id === pick);

    if (
      (state.config.cableMode === 'misconfigured' ||
        state.config.cableMode === 'priority' ||
        state.config.cableMode === 'restricted') &&
      Math.random() < 0.38
    ) {
      const auxSlots = state.cables.targetSlots.filter((s) => s.color === 'aux');
      if (auxSlots.length > 0) {
        const wrongSlot = auxSlots[Math.floor(Math.random() * auxSlots.length)];
        state.cables.connections[pick] = false;
        state.cables.misconfiguredTo[pick] = wrongSlot.slotIndex;
        sfx.playPopupPing();
        pushTickerLog(
          `[WARN] MISCONFIGURED ROUTE: ${info.label}:${info.proto} CROSSED TO ${wrongSlot.portCode} — REROUTE!`,
          'warn'
        );
        updatePatchBayRuleBanner();
        renderPatchBay();
        return true;
      }
    }

    state.cables.connections[pick] = false;
    state.cables.misconfiguredTo[pick] = null;
    relocateDisconnectedPortToEmptySlot(pick);

    if (
      (state.config.cableMode === 'priority' || state.config.cableMode === 'restricted') &&
      !state.cables.priorityColor
    ) {
      state.cables.priorityColor = pick;
      state.cables.priorityTimer = 8.0;
    }

    const targetSlot = state.cables.targetSlots.find((s) => s.color === pick);
    const portLabel = targetSlot ? `${targetSlot.portCode} (${targetSlot.proto})` : 'P-XX';

    sfx.playShortCircuit();
    pushTickerLog(
      `[WARN] PATCH BAY ${info.label}:${info.proto} SEVERED — CONNECT TO ${portLabel}`,
      'warn'
    );
    rebuildPatchBayDOM();
    updatePatchBayRuleBanner();
    renderPatchBay();
    return true;
  }

  function attemptCableConnection(sourceColor, targetColor, targetSlotObj = null) {
    state.cables.draggingSource = null;
    state.cables.selectedSource = null;
    if (dom.cableDragLine) dom.cableDragLine.classList.add('hidden');

    state.routingAttempts += 1;

    const hasOtherPriority =
      state.cables.priorityColor &&
      state.cables.priorityColor !== sourceColor &&
      !state.cables.connections[state.cables.priorityColor];

    if (sourceColor === targetColor) {
      if (
        !state.cables.connections[sourceColor] ||
        state.cables.misconfiguredTo[sourceColor] !== null
      ) {
        if (state.cables.repairsRemaining !== null) {
          if (state.cables.repairsRemaining <= 0) {
            sfx.playErrorBuzzer();
            pushTickerLog('[CRITICAL] PATCH REPAIR BUDGET EXHAUSTED (0 SPLICES LEFT)!', 'crit');
            return;
          }
          state.cables.repairsRemaining -= 1;
        }

        state.cables.connections[sourceColor] = true;
        state.cables.misconfiguredTo[sourceColor] = null;
        state.routingSuccesses += 1;

        state.networkStability = clamp(state.networkStability + 12, 0, 100);
        state.workload = clamp(state.workload - 5, 10, 100);

        let bonusPts = 125;
        if (state.cables.priorityColor === sourceColor) {
          bonusPts = 190;
          state.cables.priorityColor = null;
          state.cables.priorityTimer = 0;
        } else if (hasOtherPriority) {
          bonusPts = 80;
        }

        const info = CABLE_COLORS.find((c) => c.id === sourceColor);
        const targetSlot = state.cables.targetSlots.find((s) => s.color === sourceColor);
        sfx.playSuccessChime(1.1);
        addScore(
          bonusPts,
          `[OK] ROUTE ${info.label}:${info.proto} -> ${targetSlot ? targetSlot.portCode : 'PORT'} VERIFIED`
        );
        rebuildPatchBayDOM();
        updatePatchBayRuleBanner();
      } else {
        sfx.playClick(650);
      }
    } else {
      const isRestrictedHit = targetSlotObj && targetSlotObj.restricted;
      triggerShortCircuitBlackout(targetColor === 'aux', isRestrictedHit);
    }

    renderPatchBay();
  }

  function triggerShortCircuitBlackout(wasAuxTrap = false, wasRestricted = false) {
    state.shortCircuitTimer = 1.5;
    if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.remove('hidden');
    sfx.playShortCircuit();
    triggerScreenShake();

    state.networkStability = clamp(state.networkStability - 12, 0, 100);
    state.energy = clamp(state.energy - 5, 0, 100);
    state.balance.energyWasted += 5;

    const penalty = wasRestricted
      ? BALANCE_CONFIG.damage.restrictedRoutingError
      : BALANCE_CONFIG.damage.minorRoutingError;
    const msg = wasRestricted
      ? `[ROUTING FAULT] RESTRICTED PORT VIOLATION (DENY) — -${penalty}% INTEGRITY & 1.5s BLACKOUT`
      : wasAuxTrap
        ? `[ROUTING FAULT] PLUGGED INTO LIVE AUX PORT — -${penalty}% INTEGRITY & 1.5s BLACKOUT`
        : `[ROUTING FAULT] PROTOCOL MISMATCH ON PATCH BAY — -${penalty}% INTEGRITY & 1.5s BLACKOUT`;
    recordIncorrectDecision(penalty, msg, 'routing');
  }

  function renderPatchBay() {
    if (!dom.cableSources || !dom.cableTargets) return;
    const sourceButtons = dom.cableSources.querySelectorAll('.socket-port');
    sourceButtons.forEach((btn) => {
      const c = btn.dataset.color;
      const isConnected = state.cables.connections[c] && state.cables.misconfiguredTo[c] === null;
      btn.classList.toggle('socket-selected', state.cables.selectedSource === c);
      btn.classList.toggle('socket-disconnected', !isConnected);
      const pinLed = btn.querySelector('.socket-pin-led');
      if (pinLed) {
        pinLed.className = `socket-pin-led ${isConnected ? 'pin-live' : 'pin-fault'}`;
      }
    });

    const targetButtons = dom.cableTargets.querySelectorAll('.socket-port');
    targetButtons.forEach((btn) => {
      const c = btn.dataset.color;
      const isDisconnectedTarget =
        c !== 'aux' && (!state.cables.connections[c] || state.cables.misconfiguredTo[c] !== null);
      btn.classList.toggle('socket-disconnected', isDisconnectedTarget);
      const pinLed = btn.querySelector('.socket-pin-led');
      if (pinLed) {
        if (c === 'aux') {
          pinLed.className = 'socket-pin-led pin-aux';
        } else {
          const ok = state.cables.connections[c] && state.cables.misconfiguredTo[c] === null;
          pinLed.className = `socket-pin-led ${ok ? 'pin-live' : 'pin-fault'}`;
        }
      }
    });

    dom.cablePathsLayer.innerHTML = '';
    dom.cableSparksLayer.innerHTML = '';

    let linkedCount = 0;
    CABLE_COLORS.forEach((c, srcIdx) => {
      const y1 = NetworkSystem.SOURCE_Y_COORDS[srcIdx];
      const targetSlot = state.cables.targetSlots.find((s) => s.color === c.id);
      const targetIdx = targetSlot ? targetSlot.slotIndex : srcIdx * 2;
      const y2 = NetworkSystem.TARGET_Y_COORDS[targetIdx];
      const misIdx = state.cables.misconfiguredTo[c.id];

      if (state.cables.connections[c.id] && misIdx === null) {
        linkedCount += 1;
        const d = `M 4 ${y1} C 130 ${y1}, 190 ${y2}, 316 ${y2}`;

        const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        shadow.setAttribute('d', d);
        shadow.setAttribute('class', 'cable-bezier-shadow');
        dom.cablePathsLayer.appendChild(shadow);

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('class', 'cable-bezier-line');
        path.setAttribute('stroke', c.hex);
        dom.cablePathsLayer.appendChild(path);
      } else if (misIdx !== null) {
        const wrongY2 = NetworkSystem.TARGET_Y_COORDS[misIdx] || y2;
        const misD = `M 4 ${y1} C 130 ${y1}, 190 ${wrongY2}, 316 ${wrongY2}`;
        const misPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        misPath.setAttribute('d', misD);
        misPath.setAttribute('class', 'cable-bezier-broken');
        misPath.setAttribute('stroke', '#EF4444');
        dom.cablePathsLayer.appendChild(misPath);
      } else {
        const stubEndY = clamp(y1 + 26, 18, 212);
        const stubD = `M 4 ${y1} C 48 ${y1 + 5}, 78 ${stubEndY - 6}, 106 ${stubEndY}`;
        const stub = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        stub.setAttribute('d', stubD);
        stub.setAttribute('class', 'cable-bezier-broken');
        stub.setAttribute('stroke', c.hex);
        dom.cablePathsLayer.appendChild(stub);

        const sx = 106;
        const sy = stubEndY;
        const j1 = (Math.random() - 0.5) * 18;
        const j2 = (Math.random() - 0.5) * 18;
        const spark = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        spark.setAttribute(
          'points',
          `${sx},${sy} ${sx + 9},${sy + j1} ${sx + 5},${sy - j2} ${sx + 16},${sy + j2}`
        );
        spark.setAttribute('class', 'electric-spark');
        dom.cableSparksLayer.appendChild(spark);
      }
    });

    if (state.cables.draggingSource) {
      const srcIdx = CABLE_COLORS.findIndex((c) => c.id === state.cables.draggingSource);
      const y1 = NetworkSystem.SOURCE_Y_COORDS[srcIdx];
      const mx = state.cables.dragMouseX;
      const my = state.cables.dragMouseY;
      dom.cableDragLine.setAttribute('d', `M 4 ${y1} C 110 ${y1}, ${mx - 60} ${my}, ${mx} ${my}`);
      dom.cableDragLine.classList.remove('hidden');
    } else if (dom.cableDragLine) {
      dom.cableDragLine.classList.add('hidden');
    }

    if (linkedCount === 4) {
      Notifications.setLedColor(dom.ledCables, 'green');
      Notifications.setBadgeState(dom.badgeCables, '4/4 INTERFACED', 'ok');
      dom.panelCables.classList.remove('panel-alert');
    } else {
      Notifications.setLedColor(dom.ledCables, 'red');
      Notifications.setBadgeState(dom.badgeCables, `${linkedCount}/4 INTERFACED`, 'crit');
      dom.panelCables.classList.add('panel-alert');
    }
  }

  // ==========================================================================
  // MODULE 2: CORE THERMAL & TURBINE
  // ==========================================================================
  function setCoolingMode(mode) {
    if (!COOLING_PROFILES[mode]) return;
    state.thermal.coolingMode = mode;
    sfx.playClick(840);

    if (dom.coolingModeGroup) {
      const btns = dom.coolingModeGroup.querySelectorAll('.cooling-mode-btn');
      btns.forEach((b) => {
        b.classList.toggle('active-mode', b.dataset.coolMode === mode);
      });
    }

    const prof = COOLING_PROFILES[mode];
    pushTickerLog(
      `[THERMAL] COOLING PROFILE SET TO [${prof.label}] (PWR RATE: ${prof.energyDelta >= 0 ? '+' : ''}${prof.energyDelta}/s)`,
      'info'
    );
    renderThermalPanel();
  }

  function pulseCoolingFan() {
    if (!state.running || state.paused || state.shortCircuitTimer > 0) return;

    if (dom.btnFanPulse) {
      dom.btnFanPulse.classList.add('fan-pressed');
      setTimeout(() => dom.btnFanPulse.classList.remove('fan-pressed'), 80);
    }

    if (state.thermal.jammed) {
      state.thermal.temp = clamp(state.thermal.temp + 5.0, 35, 100);
      sfx.playErrorBuzzer();
      triggerScreenShake();
      recordIncorrectDecision(
        3.0,
        '[ALERT] TURBINE BEARING JAMMED! FORCED SURGE ADDED +5.0°C HEAT (-3% INT)',
        'thermal'
      );
      renderThermalPanel();
      return;
    }

    if (state.energy < 4.0) {
      sfx.playErrorBuzzer();
      pushTickerLog('[WARN] INSUFFICIENT POWER RESERVES (<4%) FOR CRYOGENIC SURGE!', 'warn');
      return;
    }

    if (state.thermal.temp < 42) {
      state.balance.energyWasted += 4.0;
    }
    state.energy = clamp(state.energy - 4.0, 0, 100);
    state.thermal.temp = clamp(state.thermal.temp - 4.5, 35, 100);
    state.thermal.rpm = clamp(state.thermal.rpm + 750, 800, 6400);
    sfx.playFanWhoosh((state.thermal.rpm - 800) / 5600);

    if (state.balance.wasOverheated && state.thermal.temp <= 65.0) {
      state.balance.wasOverheated = false;
      state.balance.recoveriesUsed += 1;
      state.health = clamp(state.health + BALANCE_CONFIG.recovery.thermalRecoveryBonus, 0, 100);
      pushTickerLog(
        `[THERMAL RECOVERY] CORE COOLED BELOW 65°C (+${BALANCE_CONFIG.recovery.thermalRecoveryBonus}% INTEGRITY RESTORED)`,
        'ok'
      );
    }

    if (state.thermal.nextJamCooldown <= 0 && Math.random() < 0.22) {
      triggerFanJam();
    }

    renderThermalPanel();
    updateTopHud();
  }

  function triggerFanJam() {
    state.thermal.jammed = true;
    state.thermal.jammedTimer = 0.85;
    state.thermal.nextJamCooldown = 7.0 + Math.random() * 4.5;
    sfx.playPopupPing();
    pushTickerLog('[WARN] COOLING TURBINE JAMMED (0.8s) — WAIT OR ENGAGE OVERRIDE!', 'warn');
    renderThermalPanel();
  }

  function manualUnjamFan(e) {
    if (e) e.stopPropagation();
    if (!state.running || state.paused || !state.thermal.jammed) return;
    state.thermal.jammed = false;
    state.thermal.jammedTimer = 0;
    state.thermal.temp = clamp(state.thermal.temp - 2.0, 35, 100);
    sfx.playClick(1080);
    addScore(60, '[OK] TURBINE BEARING MANUALLY UNJAMMED');
    renderThermalPanel();
  }

  function updateThermal(dt) {
    if (state.thermal.jammed) {
      state.thermal.jammedTimer -= dt;
      if (state.thermal.jammedTimer <= 0) {
        state.thermal.jammed = false;
        state.thermal.jammedTimer = 0;
      }
    } else {
      state.thermal.nextJamCooldown = Math.max(0, state.thermal.nextJamCooldown - dt);
    }

    if (
      state.energy <= 1 &&
      (state.thermal.coolingMode === 'MAX' || state.thermal.coolingMode === 'MOD')
    ) {
      setCoolingMode('OFF');
      pushTickerLog(
        '[CRITICAL] POWER RESERVES DEPLETED — COOLING TURBINE DROPPED TO [OFF]',
        'crit'
      );
    }

    const prof = ThermalSystem.getProfile(state.thermal.coolingMode);
    const netEnergyRate = ThermalSystem.computeNetEnergyDelta(state);
    state.energy = clamp(state.energy + netEnergyRate * dt, 0, 100);

    const netHeatDelta = ThermalSystem.computeNetHeatDelta(state);
    state.thermal.temp = clamp(state.thermal.temp + netHeatDelta * dt, 35, 100);

    const targetRpm = state.thermal.jammed ? 0 : prof.targetRpm;
    state.thermal.rpm = clamp(
      state.thermal.rpm + (targetRpm - state.thermal.rpm) * Math.min(1, dt * 4.5),
      0,
      6400
    );

    if (!state.thermal.jammed && dom.fanBladesGroup) {
      const degPerSec = (state.thermal.rpm / 60) * 32;
      state.thermal.angle = (state.thermal.angle + degPerSec * dt) % 360;
      dom.fanBladesGroup.setAttribute(
        'transform',
        `rotate(${state.thermal.angle.toFixed(1)} 60 60)`
      );
    }

    if (state.thermal.coolingMode === 'MAX' && state.thermal.temp < 42) {
      state.balance.energyWasted += Math.abs(prof.energyDelta) * dt;
    }

    if (state.balance.wasOverheated && state.thermal.temp <= 65.0) {
      state.balance.wasOverheated = false;
      state.balance.recoveriesUsed += 1;
      state.health = clamp(state.health + BALANCE_CONFIG.recovery.thermalRecoveryBonus, 0, 100);
      pushTickerLog(
        `[THERMAL RECOVERY] CORE STABILIZED BELOW 65°C (+${BALANCE_CONFIG.recovery.thermalRecoveryBonus}% INTEGRITY RESTORED)`,
        'ok'
      );
    }

    if (state.thermal.temp >= 80) {
      state.balance.wasOverheated = true;
      state.balance.overheatDotTimer += dt;
      if (state.balance.overheatDotTimer >= BALANCE_CONFIG.dot.overheatInterval) {
        state.balance.overheatDotTimer = 0;
        const severityScale = state.thermal.temp >= 92 ? 1.4 : 1.0;
        const dotDmg = Number((BALANCE_CONFIG.dot.overheatDamage * severityScale).toFixed(2));
        applyHealthPenalty(
          dotDmg,
          `[THERMAL WARNING] CORE OVERHEATING (${state.thermal.temp.toFixed(1)}°C) — -${dotDmg}% INTEGRITY (ENGAGE COOLING)`,
          { category: 'thermal', isDoT: true }
        );
      }
    } else {
      state.balance.overheatDotTimer = 0;
    }

    renderThermalPanel();
  }

  function renderThermalPanel() {
    if (!dom.thermalTempDigits) return;
    const t = state.thermal.temp;
    dom.thermalTempDigits.textContent = `${t.toFixed(1)}°C`;
    dom.thermalRpmText.textContent = state.thermal.jammed
      ? '0 RPM [JAM]'
      : `${Math.round(state.thermal.rpm)} RPM // ${Math.round(state.processingEfficiency)}% EFF`;

    const fillPct = clamp(((t - 35) / 65) * 100, 4, 100);
    dom.thermalBarFill.style.height = `${fillPct.toFixed(1)}%`;

    dom.thermalTempDigits.classList.remove('temp-warn', 'temp-crit');
    dom.thermalBarFill.classList.remove('fill-warn', 'fill-crit');

    if (t >= 80) {
      dom.thermalTempDigits.classList.add('temp-crit');
      dom.thermalBarFill.classList.add('fill-crit');
      Notifications.setLedColor(dom.ledThermal, 'red');
      Notifications.setBadgeState(dom.badgeThermal, 'OVERHEAT >80°C', 'crit');
      dom.panelThermal.classList.add('panel-alert');
      dom.panelThermal.classList.remove('panel-warn');
    } else if (t >= 66 || state.thermal.jammed) {
      dom.thermalTempDigits.classList.add('temp-warn');
      dom.thermalBarFill.classList.add('fill-warn');
      Notifications.setLedColor(dom.ledThermal, 'amber');
      Notifications.setBadgeState(
        dom.ledThermal,
        state.thermal.jammed ? 'TURBINE JAMMED' : `LOAD ${Math.round(state.workload)}%`,
        'warn'
      );
      dom.panelThermal.classList.add('panel-warn');
      dom.panelThermal.classList.remove('panel-alert');
    } else {
      Notifications.setLedColor(dom.ledThermal, 'green');
      Notifications.setBadgeState(dom.badgeThermal, `NOMINAL (${state.thermal.coolingMode})`, 'ok');
      dom.panelThermal.classList.remove('panel-alert', 'panel-warn');
    }

    dom.fanJammedBanner.classList.toggle('hidden', !state.thermal.jammed);
    dom.btnFanPulse.classList.toggle('fan-jammed-btn', state.thermal.jammed);
  }

  // ==========================================================================
  // MODULE 3: INFRASTRUCTURE TOPOLOGY & DATA PIPELINE
  // ==========================================================================
  function initFlowchart() {
    const topo = InfrastructureSystem.getFlowchartTopology(state.config.flowchartBranched);
    state.flowchart.edges = topo.edges.map((e) => ({
      ...e,
      broken: false
    }));
    state.flowchart.ifGateCorrect = true;
    state.flowchart.conditionMode = 'CRC_VALID';
    state.flowchart.requiredBranch = 'A';
    state.flowchart.packets = [];
    state.flowchart.packetSpawnTimer = 1.2;
    state.flowchart.packetsDelivered = 0;
    state.flowchart.packetsQuarantined = 0;
    state.flowchart.packetsLost = 0;

    if (dom.flowchartModeTag) {
      dom.flowchartModeTag.textContent = state.config.flowchartBranched
        ? 'MODE: DUAL IF/ELSE + PATH OPTIMIZER'
        : 'MODE: CRC VALIDATION + QUARANTINE';
    }
    updateFlowchartStatChip();
    renderFlowchartSVG();
  }

  function triggerFlowchartFault() {
    const breakableEdges = state.flowchart.edges.filter((e) => {
      if (!e.canBreak || e.broken) return false;
      if (
        state.config.flowchartBranched &&
        e.branch &&
        e.branch !== state.flowchart.requiredBranch
      ) {
        return false;
      }
      return true;
    });

    if (state.flowchart.ifGateCorrect && Math.random() < 0.45) {
      state.flowchart.ifGateCorrect = false;
      state.flowchart.conditionMode = 'INVERTED_BUG';
      sfx.playPopupPing();
      pushTickerLog(
        '[ALERT] CORE ROUTER GATE INVERTED — CLICK DIAMOND NODE TO RESTORE ROUTING',
        'warn'
      );
      renderFlowchartSVG();
      return true;
    }

    if (breakableEdges.length > 0) {
      const pick = breakableEdges[Math.floor(Math.random() * breakableEdges.length)];
      pick.broken = true;
      sfx.playPopupPing();
      pushTickerLog(`[ALERT] TOPOLOGY TRUNK ${pick.from} -> ${pick.to} SEVERED`, 'warn');
      renderFlowchartSVG();
      return true;
    }

    return false;
  }

  function spawnFlowchartPacket(forceMalicious = null) {
    const firstEdge = state.flowchart.edges.find((e) => e.id === 'e1');
    if (!firstEdge) return;

    const allowMalicious = Number(state.levelKey) >= 2 || state.config.isEndless;
    const isMalicious =
      forceMalicious !== null ? forceMalicious : allowMalicious && Math.random() < 0.28;

    state.flowchart.packets.push({
      edgeId: 'e1',
      progress: 0,
      malicious: isMalicious
    });
  }

  function updateFlowchart(dt) {
    state.flowchart.packetSpawnTimer -= dt;
    if (state.flowchart.packetSpawnTimer <= 0) {
      spawnFlowchartPacket();
      const baseCadence = state.phase === 3 ? 2.1 : state.phase === 2 ? 2.5 : 2.9;
      state.flowchart.packetSpawnTimer = baseCadence;
    }

    const effMultiplier = 0.65 + 0.35 * (state.processingEfficiency / 100);
    const speed = (state.phase === 3 ? 0.6 : 0.48) * effMultiplier;
    const survivingPackets = [];

    for (const pkt of state.flowchart.packets) {
      const edge = state.flowchart.edges.find((e) => e.id === pkt.edgeId);
      if (!edge) continue;

      pkt.progress += speed * dt;

      if (edge.broken && pkt.progress >= 0.48) {
        sfx.playErrorBuzzer();
        triggerScreenShake();
        state.flowchart.packetsLost += 1;
        state.networkStability = clamp(state.networkStability - 6, 0, 100);
        applyHealthPenalty(
          BALANCE_CONFIG.damage.minorRoutingError,
          `[DATA LOSS] PACKET DROPPED ON SEVERED TRUNK (${edge.from} -> ${edge.to}) (-${BALANCE_CONFIG.damage.minorRoutingError}% INT)`,
          { category: 'routing', isDoT: false }
        );
        continue;
      }

      if (pkt.progress >= 1) {
        if (edge.id === 'e1') {
          pkt.edgeId = 'e2';
          pkt.progress = 0;
          survivingPackets.push(pkt);
        } else if (edge.id === 'e2') {
          if (!state.config.flowchartBranched) {
            const routeToProcess = state.flowchart.ifGateCorrect;
            pkt.edgeId = routeToProcess ? 'e3' : 'e_false';
            pkt.progress = 0;
            survivingPackets.push(pkt);
          } else {
            const chosenBranch = state.flowchart.ifGateCorrect
              ? state.flowchart.requiredBranch
              : state.flowchart.requiredBranch === 'A'
                ? 'B'
                : 'A';
            pkt.edgeId = chosenBranch === 'A' ? 'e3_a' : 'e3_b';
            pkt.progress = 0;
            survivingPackets.push(pkt);
          }
        } else if (edge.id === 'e_false') {
          if (pkt.malicious) {
            state.flowchart.packetsQuarantined += 1;
            state.threatLevel = clamp(state.threatLevel - 8, 0, 100);
            sfx.playSuccessChime(1.15);
            addScore(95, '[OK] MALICIOUS PACKET ISOLATED IN QUARANTINE SINK');
            updateFlowchartStatChip();
          } else {
            sfx.playErrorBuzzer();
            triggerScreenShake();
            state.flowchart.packetsLost += 1;
            recordIncorrectDecision(
              BALANCE_CONFIG.damage.incorrectLogicalDecision,
              `[DATA LOSS] VALID DATA PACKET ROUTED TO QUARANTINE (-${BALANCE_CONFIG.damage.incorrectLogicalDecision}% INT)!`,
              'logic'
            );
          }
        } else if (edge.id === 'e3') {
          if (pkt.malicious) {
            sfx.playErrorBuzzer();
            triggerScreenShake();
            state.threatLevel = clamp(state.threatLevel + 14, 0, 100);
            recordIncorrectDecision(
              BALANCE_CONFIG.damage.maliciousPacketBypass,
              `[SECURITY BREACH] MALICIOUS PACKET BYPASSED GATE INTO APP-CLUSTER (-${BALANCE_CONFIG.damage.maliciousPacketBypass}% INT)!`,
              'security'
            );
          } else {
            pkt.edgeId = 'e4';
            pkt.progress = 0;
            survivingPackets.push(pkt);
          }
        } else if (edge.id === 'e3_a' || edge.id === 'e3_b') {
          const branchTaken = edge.id === 'e3_a' ? 'A' : 'B';
          if (pkt.malicious) {
            sfx.playErrorBuzzer();
            state.threatLevel = clamp(state.threatLevel + 14, 0, 100);
            recordIncorrectDecision(
              BALANCE_CONFIG.damage.maliciousPacketBypass,
              `[SECURITY BREACH] CORRUPT PACKET EXECUTED ON CLUSTER (-${BALANCE_CONFIG.damage.maliciousPacketBypass}% INT)!`,
              'security'
            );
          } else if (branchTaken !== state.flowchart.requiredBranch) {
            sfx.playErrorBuzzer();
            triggerScreenShake();
            state.flowchart.packetsLost += 1;
            recordIncorrectDecision(
              BALANCE_CONFIG.damage.incorrectLogicalDecision,
              `[DATA LOSS] PACKET ROUTED TO OVERLOADED CLUSTER ${branchTaken} (-${BALANCE_CONFIG.damage.incorrectLogicalDecision}% INT)!`,
              'logic'
            );
          } else {
            pkt.edgeId = branchTaken === 'A' ? 'e4_a' : 'e4_b';
            pkt.progress = 0;
            survivingPackets.push(pkt);
          }
        } else if (edge.id === 'e4' || edge.id === 'e4_a' || edge.id === 'e4_b') {
          state.flowchart.packetsDelivered += 1;
          state.networkStability = clamp(state.networkStability + 4.5, 0, 100);
          state.score += Math.round(45 * state.combo);
          updateFlowchartStatChip();
          sfx.playPacketDelivered();

          if (state.config.flowchartBranched && Math.random() < 0.35) {
            state.flowchart.requiredBranch = state.flowchart.requiredBranch === 'A' ? 'B' : 'A';
            renderFlowchartSVG();
          }
          updateTopHud();
        }
      } else {
        survivingPackets.push(pkt);
      }
    }

    state.flowchart.packets = survivingPackets;
    renderFlowchartPackets();
  }

  function updateFlowchartStatChip() {
    if (dom.flowchartPacketStat) {
      dom.flowchartPacketStat.textContent = `OK: ${state.flowchart.packetsDelivered} | QUAR: ${state.flowchart.packetsQuarantined}`;
    }
  }

  function scrubInFlightMaliciousPacket() {
    const malIdx = state.flowchart.packets.findIndex((p) => p.malicious);
    if (malIdx !== -1) {
      state.flowchart.packets.splice(malIdx, 1);
      state.flowchart.packetsQuarantined += 1;
      state.threatLevel = clamp(state.threatLevel - 8, 0, 100);
      sfx.playVirusZap();
      addScore(110, '[OK] CORRUPT PIPELINE PACKET SCRUBBED AT DPI-FIREWALL');
      updateFlowchartStatChip();
      renderFlowchartPackets();
      return true;
    }
    return false;
  }

  function renderFlowchartSVG() {
    if (!dom.fcEdgesLayer || !dom.fcNodesLayer) return;
    const topo = InfrastructureSystem.getFlowchartTopology(state.config.flowchartBranched);
    dom.fcEdgesLayer.innerHTML = '';
    dom.fcNodesLayer.innerHTML = '';

    state.flowchart.edges.forEach((edge) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', edge.x1);
      line.setAttribute('y1', edge.y1);
      line.setAttribute('x2', edge.x2);
      line.setAttribute('y2', edge.y2);

      let isCurrentlyActiveRoute = true;
      if (!state.config.flowchartBranched && edge.isFalseBranch) {
        isCurrentlyActiveRoute = !state.flowchart.ifGateCorrect;
      }
      if (state.config.flowchartBranched && edge.branch) {
        const routedBranch = state.flowchart.ifGateCorrect
          ? state.flowchart.requiredBranch
          : state.flowchart.requiredBranch === 'A'
            ? 'B'
            : 'A';
        isCurrentlyActiveRoute = edge.branch === routedBranch;
      }

      if (edge.broken) {
        line.setAttribute('class', 'fc-edge-line fc-edge-broken');
        line.setAttribute('marker-end', 'url(#arrow-broken)');
      } else if (!isCurrentlyActiveRoute) {
        line.setAttribute('class', 'fc-edge-line fc-edge-inactive');
      } else if (
        edge.isFalseBranch ||
        (state.config.flowchartBranched &&
          edge.branch &&
          edge.branch !== state.flowchart.requiredBranch)
      ) {
        line.setAttribute('class', 'fc-edge-line fc-edge-broken');
        line.setAttribute('marker-end', 'url(#arrow-broken)');
      } else {
        line.setAttribute('class', 'fc-edge-line fc-edge-ok');
        line.setAttribute('marker-end', 'url(#arrow-ok)');
      }

      g.appendChild(line);

      if (edge.canBreak) {
        const hitbox = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        hitbox.setAttribute('x1', edge.x1);
        hitbox.setAttribute('y1', edge.y1);
        hitbox.setAttribute('x2', edge.x2);
        hitbox.setAttribute('y2', edge.y2);
        hitbox.setAttribute('class', 'fc-edge-hitbox');
        hitbox.addEventListener('click', () => {
          if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
          if (edge.broken) {
            edge.broken = false;
            state.networkStability = clamp(state.networkStability + 10, 0, 100);
            sfx.playSuccessChime(1.05);
            addScore(110, `[OK] TOPOLOGY TRUNK ${edge.from} -> ${edge.to} RESTORED`);
            renderFlowchartSVG();
          }
        });
        g.appendChild(hitbox);

        if (edge.broken) {
          const mx = (edge.x1 + edge.x2) / 2;
          const my = (edge.y1 + edge.y2) / 2;
          const pill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          pill.setAttribute('x', mx - 46);
          pill.setAttribute('y', my - 11);
          pill.setAttribute('width', 92);
          pill.setAttribute('height', 22);
          pill.setAttribute('rx', 2);
          pill.setAttribute('class', 'fc-repair-pill');
          pill.addEventListener('click', () => {
            if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
            edge.broken = false;
            state.networkStability = clamp(state.networkStability + 10, 0, 100);
            sfx.playSuccessChime(1.05);
            addScore(110, `[OK] TOPOLOGY TRUNK ${edge.from} -> ${edge.to} RESTORED`);
            renderFlowchartSVG();
          });

          const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          txt.setAttribute('x', mx);
          txt.setAttribute('y', my + 1);
          txt.setAttribute('class', 'fc-repair-text');
          txt.textContent = 'LINK BROKEN [FIX]';

          g.appendChild(pill);
          g.appendChild(txt);
        }
      }

      dom.fcEdgesLayer.appendChild(g);
    });

    topo.nodes.forEach((node) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const isDecisionFault = node.id === 'DECISION' && !state.flowchart.ifGateCorrect;
      g.setAttribute('class', `fc-node-group ${isDecisionFault ? 'fc-node-fault' : ''}`);

      if (node.type === 'diamond') {
        const hw = node.w / 2;
        const hh = node.h / 2;
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        poly.setAttribute(
          'points',
          `${node.x},${node.y - hh} ${node.x + hw},${node.y} ${node.x},${node.y + hh} ${node.x - hw},${node.y}`
        );
        poly.setAttribute('class', 'fc-node-box');
        g.appendChild(poly);
      } else {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', node.x - node.w / 2);
        rect.setAttribute('y', node.y - node.h / 2);
        rect.setAttribute('width', node.w);
        rect.setAttribute('height', node.h);
        rect.setAttribute('rx', 2);
        rect.setAttribute('class', 'fc-node-box');
        if (node.type === 'sink') {
          rect.setAttribute('stroke', '#EF4444');
        }
        g.appendChild(rect);
      }

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', node.x);
      label.setAttribute('y', node.y - 5);
      label.setAttribute('class', 'fc-node-label');

      if (node.id === 'DECISION') {
        if (!state.config.flowchartBranched) {
          label.textContent = state.flowchart.ifGateCorrect
            ? 'IF (CRC==OK) -> APP'
            : 'DIVERT -> QUARANTINE!';
        } else {
          const reqLabel = state.flowchart.requiredBranch === 'A' ? 'CLUSTER A' : 'CLUSTER B';
          label.textContent = state.flowchart.ifGateCorrect
            ? `OPT ROUTE [${reqLabel}]`
            : 'ROUTE INVERTED [FIX]';
        }
      } else {
        label.textContent = node.label;
      }
      g.appendChild(label);

      const sub = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      sub.setAttribute('x', node.x);
      sub.setAttribute('y', node.y + 10);
      sub.setAttribute('class', 'fc-node-sub');
      sub.textContent = node.sub;
      g.appendChild(sub);

      if (node.id === 'DECISION') {
        g.addEventListener('click', () => {
          if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
          if (!state.flowchart.ifGateCorrect) {
            state.flowchart.ifGateCorrect = true;
            state.flowchart.conditionMode = 'CRC_VALID';
            state.networkStability = clamp(state.networkStability + 10, 0, 100);
            sfx.playSuccessChime(1.15);
            addScore(135, '[OK] CORE ROUTER CONDITIONAL GATE RESTORED');
          } else {
            state.flowchart.ifGateCorrect = !state.flowchart.ifGateCorrect;
            sfx.playClick(740);
            pushTickerLog('[TOPOLOGY] CORE ROUTER MANUALLY DIVERTED TO QUARANTINE SINK', 'info');
          }
          renderFlowchartSVG();
        });
      } else if (node.id === 'CHECK' || node.id === 'DROP') {
        g.addEventListener('click', () => {
          if (!state.running || state.paused || state.shortCircuitTimer > 0) return;
          if (!scrubInFlightMaliciousPacket()) {
            sfx.playClick(680);
          }
        });
      }

      dom.fcNodesLayer.appendChild(g);
    });

    const anyBroken = state.flowchart.edges.some((e) => e.broken);
    if (anyBroken || !state.flowchart.ifGateCorrect) {
      Notifications.setLedColor(dom.ledFlowchart, 'red');
      Notifications.setBadgeState(dom.badgeFlowchart, 'LOGIC / LINK FAULT', 'crit');
      dom.panelFlowchart.classList.add('panel-alert');
    } else {
      Notifications.setLedColor(dom.ledFlowchart, 'green');
      Notifications.setBadgeState(dom.badgeFlowchart, 'TOPOLOGY NOMINAL', 'ok');
      dom.panelFlowchart.classList.remove('panel-alert');
    }
  }

  function renderFlowchartPackets() {
    if (!dom.fcPacketsLayer) return;
    dom.fcPacketsLayer.innerHTML = '';
    for (const pkt of state.flowchart.packets) {
      const edge = state.flowchart.edges.find((e) => e.id === pkt.edgeId);
      if (!edge) continue;

      const cx = edge.x1 + (edge.x2 - edge.x1) * pkt.progress;
      const cy = edge.y1 + (edge.y2 - edge.y1) * pkt.progress;

      const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      halo.setAttribute('cx', cx);
      halo.setAttribute('cy', cy);
      halo.setAttribute('r', 10);
      halo.setAttribute('class', 'fc-packet-outer');
      if (pkt.malicious) {
        halo.setAttribute('fill', 'rgba(239, 68, 68, 0.35)');
      }

      const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      core.setAttribute('cx', cx);
      core.setAttribute('cy', cy);
      core.setAttribute('r', 5);
      core.setAttribute('class', 'fc-packet-core');
      if (pkt.malicious) {
        core.setAttribute('fill', '#EF4444');
        core.setAttribute('stroke', '#FCA5A5');
      }

      dom.fcPacketsLayer.appendChild(halo);
      dom.fcPacketsLayer.appendChild(core);
    }
  }

  // ==========================================================================
  // MODULE 4: LOGIC PATCHER
  // ==========================================================================
  function initAlgoPanel() {
    state.algo.active = false;
    state.algo.frozenTimer = 0;
    state.algo.challenge = null;
    state.algo.slots = [null, null, null];
    state.algo.pool = [];
    state.algo.nextSpawnCooldown = 3.5;

    if (dom.algoLockOverlay) dom.algoLockOverlay.classList.toggle('hidden', state.config.algo);
    if (dom.algoFreezeOverlay) dom.algoFreezeOverlay.classList.add('hidden');
    renderAlgoPanel();
  }

  function spawnAlgoBug() {
    if (!state.config.algo || state.algo.active) return false;

    const template = InfrastructureSystem.pickChallengeForTier(state.config.algoTier || 1);
    state.algo.active = true;
    state.algo.challenge = template;
    state.algo.slots = [null, null, null];
    state.algo.damageTick = 0;

    const blocks = [
      { id: 'step_0', code: template.steps[0], order: 0, isTrap: false, used: false },
      { id: 'step_1', code: template.steps[1], order: 1, isTrap: false, used: false },
      { id: 'step_2', code: template.steps[2], order: 2, isTrap: false, used: false },
      { id: 'trap_x', code: template.trap, order: -1, isTrap: true, used: false }
    ];

    state.algo.pool = shuffleArray(blocks);
    sfx.playPopupPing();
    pushTickerLog(
      `[WARN] INCIDENT TICKET [TIER ${template.tier} // ${template.category}]: ${template.title}`,
      'warn'
    );
    renderAlgoPanel();
    return true;
  }

  function placeAlgoBlockInSlot(blockId, targetSlotIndex = null) {
    if (!state.running || state.paused || !state.algo.active || state.algo.frozenTimer > 0) return;

    const block = state.algo.pool.find((b) => b.id === blockId);
    if (!block || block.used) return;

    if (block.isTrap) {
      state.algo.frozenTimer = 2.0;
      state.algo.slots = [null, null, null];
      state.algo.pool.forEach((b) => {
        b.used = false;
      });
      state.thermal.temp = clamp(state.thermal.temp + 10.0, 35, 100);
      state.workload = clamp(state.workload + 14, 10, 100);
      sfx.playCriticalAlarm();
      triggerScreenShake();
      recordIncorrectDecision(
        BALANCE_CONFIG.damage.incorrectLogicalDecision,
        `[LOGIC FAULT] TRAP INSTRUCTION "${block.code}" EXECUTED! (-${BALANCE_CONFIG.damage.incorrectLogicalDecision}% INT, +10°C & 2s FREEZE)`,
        'logic'
      );
      renderAlgoPanel();
      renderThermalPanel();
      return;
    }

    let slotIdx = targetSlotIndex;
    if (slotIdx === null || state.algo.slots[slotIdx] !== null) {
      slotIdx = state.algo.slots.findIndex((s) => s === null);
    }
    if (slotIdx === -1) return;

    sfx.playClick(980);
    block.used = true;
    state.algo.slots[slotIdx] = block;

    if (state.algo.slots.every((s) => s !== null)) {
      const isCorrectOrder =
        state.algo.slots[0].order === 0 &&
        state.algo.slots[1].order === 1 &&
        state.algo.slots[2].order === 2;

      if (isCorrectOrder) {
        const title = state.algo.challenge.title;
        const tierBonus = (state.algo.challenge.tier || 1) * 25;
        state.algo.active = false;
        state.algo.challenge = null;
        state.algo.slots = [null, null, null];
        state.algo.pool = [];
        state.algo.nextSpawnCooldown = 6.5 + Math.random() * 3.5;

        state.workload = clamp(state.workload - 16, 10, 100);
        state.networkStability = clamp(state.networkStability + 8, 0, 100);

        sfx.playSuccessChime(1.2);
        addScore(165 + tierBonus, `[OK] INCIDENT PATCH VERIFIED: ${title}`);
      } else {
        state.incorrectDecisions += 1;
        sfx.playErrorBuzzer();
        pushTickerLog('[WARN] INSTRUCTION ORDER INVALID — SLOTS RESET', 'warn');
        state.algo.slots = [null, null, null];
        state.algo.pool.forEach((b) => {
          b.used = false;
        });
      }
    }

    renderAlgoPanel();
  }

  function clearAlgoSlots() {
    if (!state.algo.active || state.algo.frozenTimer > 0) return;
    sfx.playClick(600);
    state.algo.slots = [null, null, null];
    state.algo.pool.forEach((b) => {
      b.used = false;
    });
    renderAlgoPanel();
  }

  function updateAlgo(dt) {
    if (!state.config.algo) return;

    if (state.algo.frozenTimer > 0) {
      state.algo.frozenTimer = Math.max(0, state.algo.frozenTimer - dt);
      if (dom.algoFreezeOverlay) {
        dom.algoFreezeOverlay.classList.toggle('hidden', state.algo.frozenTimer <= 0);
      }
    }

    if (state.algo.active) {
      state.algo.damageTick += dt;
      if (state.algo.damageTick >= 5.0) {
        state.algo.damageTick = 0;
        state.workload = clamp(state.workload + 4.0, 10, 100);
        updateTopHud();
      }
    } else {
      state.algo.nextSpawnCooldown -= dt;
      if (state.algo.nextSpawnCooldown <= 0) {
        spawnAlgoBug();
      }
    }
  }

  function renderAlgoPanel() {
    if (!dom.algoTaskName) return;
    if (dom.algoFreezeOverlay) {
      dom.algoFreezeOverlay.classList.toggle('hidden', state.algo.frozenTimer <= 0);
    }

    if (!state.algo.active) {
      dom.algoTaskName.textContent = 'ALL LOGIC MODULES NOMINAL';
      dom.algoTaskName.style.color = 'var(--green-ok)';
      Notifications.setLedColor(dom.ledAlgo, 'green');
      Notifications.setBadgeState(dom.badgeAlgo, 'STANDBY', 'ok');
      dom.panelAlgo.classList.remove('panel-alert');
    } else {
      dom.algoTaskName.textContent = `[T${state.algo.challenge.tier}] ${state.algo.challenge.title}`;
      dom.algoTaskName.style.color = 'var(--amber-warn)';
      Notifications.setLedColor(dom.ledAlgo, 'amber');
      Notifications.setBadgeState(dom.badgeAlgo, state.algo.challenge.category, 'warn');
      dom.panelAlgo.classList.add('panel-alert');
    }

    const slotEls = dom.algoSlotsContainer.querySelectorAll('.algo-slot');
    slotEls.forEach((slotEl, idx) => {
      const item = state.algo.slots[idx];
      const contentEl = slotEl.querySelector('.slot-content');
      if (item) {
        slotEl.classList.add('slot-filled');
        contentEl.textContent = item.code;
      } else {
        slotEl.classList.remove('slot-filled');
        contentEl.textContent = state.algo.active ? 'SELECT INSTRUCTION' : '--';
      }
    });

    dom.algoPoolContainer.innerHTML = '';
    if (state.algo.active) {
      state.algo.pool.forEach((block) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `algo-block-btn ${block.used ? 'block-used' : ''}`;
        btn.draggable = !block.used;
        btn.innerHTML = `
          <span>${block.code}</span>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        `;

        btn.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', block.id);
        });

        btn.addEventListener('click', () => {
          placeAlgoBlockInSlot(block.id, null);
        });

        dom.algoPoolContainer.appendChild(btn);
      });
    }
  }

  function bindAlgoSlotDropEvents() {
    if (!dom.algoSlotsContainer) return;
    const slotEls = dom.algoSlotsContainer.querySelectorAll('.algo-slot');
    slotEls.forEach((slotEl, idx) => {
      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        slotEl.classList.add('slot-dragover');
      });
      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('slot-dragover');
      });
      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        slotEl.classList.remove('slot-dragover');
        const blockId = e.dataTransfer.getData('text/plain');
        if (blockId) {
          placeAlgoBlockInSlot(blockId, idx);
        }
      });
      slotEl.addEventListener('click', () => {
        if (!state.algo.active || state.algo.frozenTimer > 0) return;
        const current = state.algo.slots[idx];
        if (current) {
          current.used = false;
          state.algo.slots[idx] = null;
          sfx.playClick(540);
          renderAlgoPanel();
        }
      });
    });
  }

  // ==========================================================================
  // MODULE 5: SOC FIREWALL & OPERATOR CONSOLE
  // ==========================================================================
  function initTerminalPanel() {
    state.terminal.active = false;
    state.terminal.packet = null;
    state.terminal.word = '';
    state.terminal.typed = '';
    state.terminal.timeLeft = 0;
    state.terminal.firewallRuleIdx = 0;
    state.terminal.nextSpawnCooldown = 4.5;

    if (dom.terminalLockOverlay) {
      dom.terminalLockOverlay.classList.toggle('hidden', state.config.terminal);
    }
    if (dom.btnDdosRule) {
      dom.btnDdosRule.textContent = FIREWALL_RULES[0].label;
    }
    if (dom.terminalLogLines) {
      dom.terminalLogLines.innerHTML = `
        <div class="term-line">[SOC] DPI FIREWALL LISTENING ON PORT 443 (POLICY: STD)...</div>
        <div class="term-line">[SOC] INSPECT PACKET HEADER: TYPE COMMAND OR SELECT [ALLOW / DROP]</div>
      `;
    }
    TerminalUI.render(dom, state);
  }

  function cycleFirewallRule() {
    if (!state.running || state.paused) return;
    state.terminal.firewallRuleIdx = (state.terminal.firewallRuleIdx + 1) % FIREWALL_RULES.length;
    const rule = SecuritySystem.getFirewallRule(state.terminal.firewallRuleIdx);
    if (dom.btnDdosRule) {
      dom.btnDdosRule.textContent = rule.label;
    }
    sfx.playClick(910);
    TerminalUI.appendLog(
      dom,
      `[POLICY] FIREWALL MODE SET TO ${rule.id} (PWR DRAIN: ${rule.energyDrain}/s)`,
      'term-ok'
    );
    pushTickerLog(`[FIREWALL] FILTER POLICY SWITCHED TO [${rule.id}]`, 'info');
  }

  function spawnTerminalAttack(forcePacket = null) {
    if (!state.config.terminal || state.terminal.active) return false;

    const pkt = forcePacket || SecuritySystem.pickRandomTrafficPacket();
    const rule = SecuritySystem.getFirewallRule(state.terminal.firewallRuleIdx);
    if (!forcePacket && pkt.isThreat && rule.id === 'ADAPT' && Math.random() < 0.25) {
      state.terminal.nextSpawnCooldown = 4.5;
      TerminalUI.appendLog(dom, `[AUTO-FILTER] ADAPTIVE RULE DROPPED ${pkt.signature}`, 'term-ok');
      return true;
    }

    state.terminal.active = true;
    state.terminal.packet = pkt;
    state.terminal.word = pkt.actionWord;
    state.terminal.typed = '';
    state.terminal.maxTime = state.phase === 3 ? 8.5 : 11.0;
    state.terminal.timeLeft = state.terminal.maxTime;

    sfx.playPopupPing();
    const logClass = pkt.isThreat ? 'term-err' : 'term-warn';
    TerminalUI.appendLog(
      dom,
      `[PKT] ${pkt.srcIp} (${pkt.rate}) SIG:${pkt.signature} -> ${pkt.desc}`,
      logClass
    );
    pushTickerLog(
      `[FIREWALL] INSPECT ${pkt.proto} FROM ${pkt.srcIp}: ${pkt.desc}`,
      pkt.isThreat ? 'crit' : 'warn'
    );
    TerminalUI.render(dom, state);
    return true;
  }

  function resolveTerminalPacketDecision(decisionType) {
    if (!state.running || state.paused || !state.terminal.active || !state.terminal.packet) return;

    const pkt = state.terminal.packet;
    state.securityAttempts += 1;

    const playerChoseDrop = decisionType === 'DROP';
    const isCorrect = (pkt.isThreat && playerChoseDrop) || (!pkt.isThreat && !playerChoseDrop);

    state.terminal.active = false;
    state.terminal.packet = null;
    state.terminal.word = '';
    state.terminal.typed = '';
    state.terminal.nextSpawnCooldown = 5.0 + Math.random() * 3.0;

    if (isCorrect) {
      state.securitySuccesses += 1;
      state.threatLevel = clamp(state.threatLevel - 14, 0, 100);
      state.networkStability = clamp(state.networkStability + 8, 0, 100);
      sfx.playSuccessChime(1.25);
      const actionMsg = pkt.isThreat
        ? `[OK] MALICIOUS ${pkt.signature} BLOCKED`
        : `[OK] LEGITIMATE ${pkt.signature} ALLOWED`;
      TerminalUI.appendLog(dom, actionMsg, 'term-ok');
      addScore(155, actionMsg);
    } else if (!pkt.isThreat && playerChoseDrop) {
      state.falsePositives += 1;
      state.networkStability = clamp(state.networkStability - 12, 0, 100);
      sfx.playErrorBuzzer();
      triggerScreenShake();
      TerminalUI.appendLog(
        dom,
        `[FALSE POSITIVE] LEGITIMATE TRAFFIC ${pkt.signature} DROPPED!`,
        'term-err'
      );
      recordIncorrectDecision(
        BALANCE_CONFIG.damage.incorrectLogicalDecision,
        `[FALSE POSITIVE] BLOCKED LEGITIMATE ${pkt.signature} (-${BALANCE_CONFIG.damage.incorrectLogicalDecision}% INT & -12% NET STAB)`,
        'logic'
      );
    } else {
      state.threatLevel = clamp(state.threatLevel + 18, 0, 100);
      sfx.playShortCircuit();
      triggerScreenShake();
      TerminalUI.appendLog(
        dom,
        `[BREACH] MALICIOUS PAYLOAD ${pkt.signature} ALLOWED THROUGH!`,
        'term-err'
      );
      recordIncorrectDecision(
        BALANCE_CONFIG.damage.maliciousPacketBypass,
        `[SECURITY BREACH] ALLOWED MALICIOUS ${pkt.signature} (-${BALANCE_CONFIG.damage.maliciousPacketBypass}% INT & +18% THREAT)`,
        'security'
      );
    }

    TerminalUI.render(dom, state);
  }

  function handleTerminalKeyInput(key) {
    if (!state.running || state.paused || !state.config.terminal || !state.terminal.active) return;
    if (state.shortCircuitTimer > 0) return;

    if (key === 'ENTER') {
      if (state.terminal.typed === state.terminal.word) {
        const isDropCmd = ['DROP', 'KILL', 'BLOCK', 'PURGE'].includes(state.terminal.word);
        resolveTerminalPacketDecision(isDropCmd ? 'DROP' : 'ALLOW');
      } else {
        state.terminal.typed = '';
        state.terminal.errorFlashTimer = 0.28;
        sfx.playErrorBuzzer();
        TerminalUI.appendLog(dom, '[ERR] INCOMPLETE FILTER COMMAND — BUFFER RESET', 'term-err');
        TerminalUI.render(dom, state);
      }
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      const nextIndex = state.terminal.typed.length;
      const expectedChar = state.terminal.word[nextIndex];

      if (key === expectedChar) {
        state.terminal.typed += key;
        sfx.playKeyType();
        TerminalUI.render(dom, state);
      } else {
        state.terminal.typed = '';
        state.terminal.errorFlashTimer = 0.32;
        sfx.playErrorBuzzer();
        TerminalUI.appendLog(dom, `[ERR] TYPO "${key}"! COMMAND BUFFER RESET`, 'term-warn');
        pushTickerLog(
          `[WARN] TERMINAL TYPO ("${key}") — WORD "${state.terminal.word}" RESET!`,
          'warn'
        );
        TerminalUI.render(dom, state);
      }
    }
  }

  function updateTerminal(dt) {
    if (!state.config.terminal) return;

    if (state.terminal.errorFlashTimer > 0) {
      state.terminal.errorFlashTimer = Math.max(0, state.terminal.errorFlashTimer - dt);
    }

    if (state.terminal.active) {
      const rule = SecuritySystem.getFirewallRule(state.terminal.firewallRuleIdx);
      state.terminal.timeLeft -= dt * rule.filterBonus;
      if (state.terminal.timeLeft <= 0) {
        const pkt = state.terminal.packet;
        state.terminal.active = false;
        state.terminal.packet = null;
        state.terminal.word = '';
        state.terminal.typed = '';
        state.terminal.nextSpawnCooldown = 4.2;

        if (pkt && pkt.isThreat) {
          state.threatLevel = clamp(state.threatLevel + 16, 0, 100);
          sfx.playShortCircuit();
          triggerScreenShake();
          TerminalUI.appendLog(
            dom,
            `[FATAL] UNFILTERED DDoS BREACHED FIREWALL (${pkt.signature})`,
            'term-err'
          );
          applyHealthPenalty(
            BALANCE_CONFIG.damage.maliciousPacketBypass,
            `[SECURITY BREACH] DDoS TIMEOUT (${pkt.signature}) — -${BALANCE_CONFIG.damage.maliciousPacketBypass}% INTEGRITY`,
            { category: 'security', isDoT: false }
          );
        } else if (pkt) {
          state.networkStability = clamp(state.networkStability - 10, 0, 100);
          sfx.playErrorBuzzer();
          TerminalUI.appendLog(
            dom,
            `[TIMEOUT] LEGITIMATE SESSION DROPPED (${pkt.signature})`,
            'term-warn'
          );
          applyHealthPenalty(
            BALANCE_CONFIG.damage.minorRoutingError,
            `[WARN] LEGITIMATE TRAFFIC TIMED OUT (${pkt.signature}) — -${BALANCE_CONFIG.damage.minorRoutingError}% INTEGRITY`,
            { category: 'routing', isDoT: false }
          );
        }
      }
      TerminalUI.render(dom, state);
    } else {
      state.terminal.nextSpawnCooldown -= dt;
      if (state.terminal.nextSpawnCooldown <= 0) {
        spawnTerminalAttack();
      }
    }
  }

  // ==========================================================================
  // MODULE 6: POP-UP ERROR & TROLL SPAM
  // ==========================================================================
  function clearAllPopups() {
    state.popups.list = [];
    if (dom.popupLayer) dom.popupLayer.innerHTML = '';
  }

  function spawnPopupWindow(customX = null, customY = null) {
    if (!state.config.popups || !dom.popupLayer) return false;
    if (state.popups.list.length >= 6) return false;

    const tpl = POPUP_TEMPLATES[Math.floor(Math.random() * POPUP_TEMPLATES.length)];
    const isTroll = state.config.trollPopups && Math.random() < 0.65;
    const id = state.popups.nextId++;

    const layerRect = dom.popupLayer.getBoundingClientRect();
    const maxW = Math.max(320, (layerRect.width || 900) - 290);
    const maxH = Math.max(200, (layerRect.height || 500) - 170);

    const x =
      customX !== null
        ? clamp(customX, 20, maxW)
        : Math.floor(maxW * 0.26 + Math.random() * (maxW * 0.68));
    const y =
      customY !== null ? clamp(customY, 20, maxH) : Math.floor(24 + Math.random() * (maxH - 30));

    const popupObj = {
      id,
      isTroll,
      evasionsLeft: isTroll ? (Math.random() < 0.5 ? 2 : 1) : 0
    };
    state.popups.list.push(popupObj);

    const win = document.createElement('div');
    win.className = `os-popup-window ${isTroll ? 'popup-troll' : ''}`;
    win.dataset.popupId = String(id);
    win.style.left = `${x}px`;
    win.style.top = `${y}px`;

    win.innerHTML = `
      <div class="popup-titlebar">
        <div class="popup-title-text">
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span>${tpl.title}</span>
        </div>
        <button class="btn-popup-close" type="button" title="Close Alert">
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="popup-content">
        <div class="popup-msg">${tpl.msg}</div>
        <div class="popup-sub">CODE: ${tpl.sub}</div>
        <div class="popup-footer">
          <button class="btn-popup-fake" type="button">${tpl.fakeBtn}</button>
        </div>
      </div>
    `;

    const closeBtn = win.querySelector('.btn-popup-close');
    const fakeBtn = win.querySelector('.btn-popup-fake');

    closeBtn.addEventListener('pointerenter', () => {
      if (popupObj.evasionsLeft > 0) {
        popupObj.evasionsLeft -= 1;
        sfx.playClick(1250);
        const shiftX = (Math.random() < 0.5 ? -1 : 1) * (55 + Math.random() * 45);
        const shiftY = (Math.random() < 0.5 ? -1 : 1) * (35 + Math.random() * 35);
        const curX = parseFloat(win.style.left) || x;
        const curY = parseFloat(win.style.top) || y;
        win.style.left = `${clamp(curX + shiftX, 16, maxW)}px`;
        win.style.top = `${clamp(curY + shiftY, 16, maxH)}px`;
      }
    });

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.running || state.paused) return;
      state.popups.list = state.popups.list.filter((p) => p.id !== id);
      win.remove();
      state.workload = clamp(state.workload - 5, 10, 100);
      sfx.playClick(760);
      addScore(75, '[OK] SYSTEM POP-UP DISMISSED');
    });

    fakeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.running || state.paused) return;
      state.incorrectDecisions += 1;
      sfx.playErrorBuzzer();
      pushTickerLog('[TROLL] FAKE POP-UP BUTTON CLICKED — WINDOW DUPLICATED!', 'warn');
      spawnPopupWindow(x + 28, y + 28);
    });

    dom.popupLayer.appendChild(win);
    sfx.playPopupPing();
    return true;
  }

  function updatePopups(dt) {
    if (!state.config.popups) return;

    state.popups.nextSpawnCooldown -= dt;
    if (state.popups.nextSpawnCooldown <= 0) {
      spawnPopupWindow();
      const baseWait = state.phase === 3 ? 5.2 : 7.5;
      state.popups.nextSpawnCooldown = baseWait + Math.random() * 3.0;
    }
  }

  // ==========================================================================
  // MODULE 7: SAKLAR GENSET & BLACKOUT FLASHLIGHT
  // ==========================================================================
  function initGenset() {
    state.genset.blackout = false;
    state.genset.nextOutageCooldown = 16.0;
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.classList.remove('genset-tripped');
    Notifications.setLedColor(dom.gensetLed, 'green');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'ONLINE';
  }

  function triggerPowerOutage() {
    if (!state.config.genset || state.genset.blackout) return false;

    state.genset.blackout = true;
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.remove('hidden');
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.classList.add('genset-tripped');
    Notifications.setLedColor(dom.gensetLed, 'red');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'TRIPPED [PULL]';

    sfx.playPowerDown();
    triggerScreenShake();
    pushTickerLog(
      '[BLACKOUT] MAIN GRID POWER LOST! ENGAGE GENSET BREAKER IN OVERHEAD BAR',
      'crit'
    );
    return true;
  }

  function engageGensetBreaker() {
    if (!state.running || state.paused) return;
    if (!state.genset.blackout) {
      sfx.playClick(600);
      return;
    }

    state.genset.blackout = false;
    state.genset.nextOutageCooldown = 18.0 + Math.random() * 8.0;
    state.energy = clamp(state.energy + 25.0, 0, 100);
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.classList.remove('genset-tripped');
    Notifications.setLedColor(dom.gensetLed, 'green');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'ONLINE';

    sfx.playSuccessChime(1.3);
    addScore(200, '[OK] EMERGENCY GENSET ENGAGED — +25% POWER RESERVES RESTORED');
  }

  function updateGenset(dt) {
    if (!state.config.genset) return;

    if (state.genset.blackout) {
      state.balance.blackoutDotTimer += dt;
      if (state.balance.blackoutDotTimer >= BALANCE_CONFIG.dot.blackoutInterval) {
        state.balance.blackoutDotTimer = 0;
        applyHealthPenalty(
          BALANCE_CONFIG.dot.blackoutDamage,
          '[BLACKOUT] UPS BATTERY DRAINING (-1.5% INT) — PULL GENSET BREAKER IN OVERHEAD BAR!',
          { category: 'critical', isDoT: true }
        );
      }
    } else {
      state.balance.blackoutDotTimer = 0;
      state.genset.nextOutageCooldown -= dt;
      if (state.genset.nextOutageCooldown <= 0) {
        triggerPowerOutage();
      }
    }
  }

  // ==========================================================================
  // MODULE 8: SERANGAN HACKER & VIRUS OUTBREAK
  // ==========================================================================
  function initHackerOutbreak() {
    state.hacker.active = false;
    state.hacker.encryption = 0;
    state.hacker.nodes = [];
    state.hacker.outbreaksTriggered = 0;
    state.hacker.heavyGlitchTimer = 0;
    state.hacker.nextOutbreakCooldown = 13.0 + Math.random() * 5.0;

    if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
    if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
    if (dom.appRoot) dom.appRoot.classList.remove('cyber-outbreak-active', 'cyber-glitch-heavy');
  }

  function triggerHeavyCyberGlitch(durationSec = 0.55) {
    state.hacker.heavyGlitchTimer = Math.max(state.hacker.heavyGlitchTimer, durationSec);
    if (dom.appRoot) dom.appRoot.classList.add('cyber-glitch-heavy');
  }

  function triggerHackerOutbreak() {
    if (!state.config.hackerOutbreak || state.hacker.active) return false;
    if (state.hacker.outbreaksTriggered >= state.config.maxOutbreaks) return false;

    state.hacker.active = true;
    state.hacker.encryption = 0;
    state.hacker.encryptionSpeed = state.phase === 3 ? 11.8 : 10.6;
    state.hacker.outbreaksTriggered += 1;
    state.hacker.nodes = [];

    if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
    if (dom.hackerBanner) dom.hackerBanner.classList.remove('hidden');
    if (dom.appRoot) dom.appRoot.classList.add('cyber-outbreak-active');

    triggerHeavyCyberGlitch(0.5);
    triggerScreenShake();
    sfx.playCyberIntrusionAlarm();
    pushTickerLog('[CRITICAL] HACKER INTRUSION DETECTED // PURGE ALL MALWARE NODES!', 'crit');

    const nodeCount = state.levelKey === '2' ? 4 : 5;
    const layerRect = dom.virusOutbreakLayer
      ? dom.virusOutbreakLayer.getBoundingClientRect()
      : { width: 1200, height: 600 };
    const maxW = Math.max(300, (layerRect.width || 1100) - 195);
    const maxH = Math.max(220, (layerRect.height || 550) - 125);

    for (let i = 0; i < nodeCount; i++) {
      spawnSingleVirusNode(i, nodeCount, maxW, maxH);
    }

    renderHackerBanner();
    return true;
  }

  function spawnSingleVirusNode(idx, total, maxW, maxH) {
    const sig = SecuritySystem.pickVirusSignature();
    const id = state.hacker.nextNodeId++;

    const bandW = maxW / total;
    const baseX = bandW * idx + Math.random() * Math.max(24, bandW - 60);
    const x = clamp(Math.floor(20 + baseX), 16, maxW);
    const y = clamp(Math.floor(58 + Math.random() * (maxH - 65)), 54, maxH);

    state.hacker.nodes.push({ id, name: sig.name });

    if (!dom.virusOutbreakLayer) return;
    const card = document.createElement('div');
    card.className = 'virus-node-card';
    card.dataset.virusId = String(id);
    card.style.left = `${x}px`;
    card.style.top = `${y}px`;

    const isSkull = idx % 2 === 0;
    const svgMarkup = isSkull
      ? `<svg class="virus-skull-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
           <polygon points="12 2 19 6 19 14 16 17 16 21 8 21 8 17 5 14 5 6 12 2"></polygon>
           <rect x="8" y="9" width="2.5" height="2.5"></rect>
           <rect x="13.5" y="9" width="2.5" height="2.5"></rect>
           <line x1="10" y1="17" x2="10" y2="21"></line>
           <line x1="12" y1="17" x2="12" y2="21"></line>
           <line x1="14" y1="17" x2="14" y2="21"></line>
         </svg>`
      : `<svg class="virus-skull-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
           <polygon points="12 4 17 8 17 17 12 20 7 17 7 8 12 4"></polygon>
           <line x1="3" y1="7" x2="7" y2="9"></line>
           <line x1="21" y1="7" x2="17" y2="9"></line>
           <line x1="2" y1="12" x2="7" y2="12"></line>
           <line x1="22" y1="12" x2="17" y2="12"></line>
           <line x1="3" y1="18" x2="7" y2="16"></line>
           <line x1="21" y1="18" x2="17" y2="16"></line>
           <line x1="12" y1="9" x2="12" y2="16"></line>
         </svg>`;

    card.innerHTML = `
      <div class="virus-node-header">
        <span>MALWARE NODE // 0${idx + 1}</span>
        <span>[PID:${1040 + id * 17}]</span>
      </div>
      <div class="virus-node-body">
        ${svgMarkup}
        <div class="virus-node-meta">
          <span class="virus-name">${sig.name}</span>
          <span class="virus-hex">${sig.hex}</span>
        </div>
      </div>
      <div class="virus-kill-hint">CLICK TO TERMINATE PROCESS</div>
    `;

    card.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!state.running || state.paused || !state.hacker.active) return;
      destroyVirusNode(id, card, e.clientX, e.clientY);
    });

    dom.virusOutbreakLayer.appendChild(card);
  }

  function destroyVirusNode(id, cardEl, clientX = 0, clientY = 0) {
    state.hacker.nodes = state.hacker.nodes.filter((n) => n.id !== id);
    sfx.playVirusZap();

    if (dom.virusOutbreakLayer && cardEl) {
      const layerRect = dom.virusOutbreakLayer.getBoundingClientRect();
      const zap = document.createElement('div');
      zap.className = 'virus-zap-burst';
      zap.style.left = `${clientX - layerRect.left}px`;
      zap.style.top = `${clientY - layerRect.top}px`;
      dom.virusOutbreakLayer.appendChild(zap);
      setTimeout(() => zap.remove(), 260);
      cardEl.remove();
    }

    if (state.hacker.nodes.length === 0) {
      state.hacker.active = false;
      state.hacker.encryption = 0;
      state.hacker.nextOutbreakCooldown = 17.0 + Math.random() * 5.0;
      state.threatLevel = clamp(state.threatLevel - 25, 0, 100);

      if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
      if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
      if (dom.appRoot) dom.appRoot.classList.remove('cyber-outbreak-active');

      sfx.playSuccessChime(1.35);
      state.score += 400;
      state.incidentsResolved += 1;
      state.securitySuccesses += 1;
      state.securityAttempts += 1;
      state.combo = Math.min(8, state.combo + 1);
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      pushTickerLog('[OK] THREAT NEUTRALIZED (+400 PTS) — SYSTEM ENCRYPTION ABORTED', 'ok');
      updateTopHud();
    } else {
      renderHackerBanner();
    }
  }

  function renderHackerBanner() {
    if (!state.hacker.active || !dom.hackerNodesRemaining) return;
    const pct = clamp(state.hacker.encryption, 0, 100);
    dom.hackerNodesRemaining.textContent = `VECTORS: ${state.hacker.nodes.length}`;
    dom.hackerEncryptionFill.style.width = `${pct.toFixed(1)}%`;
    dom.hackerEncryptionPct.textContent = `${Math.floor(pct)}%`;
  }

  function updateHackerOutbreak(dt) {
    if (state.hacker.heavyGlitchTimer > 0) {
      state.hacker.heavyGlitchTimer = Math.max(0, state.hacker.heavyGlitchTimer - dt);
      if (state.hacker.heavyGlitchTimer <= 0 && dom.appRoot) {
        dom.appRoot.classList.remove('cyber-glitch-heavy');
      }
    }

    if (!state.config.hackerOutbreak) return;

    if (state.hacker.active) {
      state.hacker.encryption += state.hacker.encryptionSpeed * dt;
      renderHackerBanner();

      if (state.hacker.encryption >= 100) {
        state.hacker.active = false;
        state.hacker.encryption = 0;
        state.hacker.nodes = [];
        state.hacker.nextOutbreakCooldown = 16.0 + Math.random() * 6.0;

        if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
        if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
        if (dom.appRoot) dom.appRoot.classList.remove('cyber-outbreak-active');

        triggerHeavyCyberGlitch(1.5);
        triggerScreenShake();
        sfx.playShortCircuit();
        sfx.playCyberIntrusionAlarm();
        state.thermal.temp = clamp(state.thermal.temp + 10.0, 35, 100);
        state.threatLevel = clamp(state.threatLevel + 20, 0, 100);
        renderThermalPanel();
        applyHealthPenalty(
          BALANCE_CONFIG.damage.criticalSystemFailure,
          `[RANSOMWARE] ENCRYPTION HIT 100%! -${BALANCE_CONFIG.damage.criticalSystemFailure}% INTEGRITY & CORE TEMP +10.0°C`,
          { category: 'critical', isDoT: false }
        );
      }
    } else if (state.hacker.outbreaksTriggered < state.config.maxOutbreaks) {
      state.hacker.nextOutbreakCooldown -= dt;
      if (state.hacker.nextOutbreakCooldown <= 0) {
        triggerHackerOutbreak();
      }
    }
  }

  // ==========================================================================
  // MASTER FAULT DIRECTOR, HUD UPDATER, & MAIN SIMULATION LOOP
  // ==========================================================================
  function updatePhaseAndDifficulty() {
    MissionSystem.updatePhase(state);

    const phaseNames = {
      1: 'PHASE 1 // ADAPTASI',
      2: 'PHASE 2 // SIBUK',
      3: 'PHASE 3 // PANIC MODE'
    };
    if (dom.hudPhaseBadge) {
      dom.hudPhaseBadge.textContent = state.paused ? 'PAUSED [P]' : phaseNames[state.phase];
    }

    const isCritical = state.phase === 3 || state.health < 30;
    if (dom.panicVignette) dom.panicVignette.classList.toggle('hidden', !isCritical);
    if (dom.hudTimer) dom.hudTimer.classList.toggle('timer-panic', state.phase === 3);
    if (dom.appRoot) {
      dom.appRoot.classList.toggle(
        'shake-critical',
        state.health < 25 && state.running && !state.paused
      );
    }
  }

  function stepFaultDirector(dt) {
    state.faultCooldown -= dt;
    if (state.faultCooldown > 0) return;

    state.faultCooldown = MissionSystem.computeFaultCooldown(state);

    const candidates = [];
    if (state.config.cables) candidates.push('cable');
    if (state.config.flowchart) candidates.push('flowchart');
    if (state.config.algo && !state.algo.active) candidates.push('algo');
    if (state.config.terminal && !state.terminal.active) candidates.push('terminal');
    if (state.config.popups) candidates.push('popup');

    const shuffled = shuffleArray(candidates);
    for (const type of shuffled) {
      let triggered = false;
      if (type === 'cable') triggered = disconnectRandomCable();
      else if (type === 'flowchart') triggered = triggerFlowchartFault();
      else if (type === 'algo') triggered = spawnAlgoBug();
      else if (type === 'terminal') triggered = spawnTerminalAttack();
      else if (type === 'popup') triggered = spawnPopupWindow();

      if (triggered) break;
    }
  }

  function switchWorkstationModule(moduleKey, playAudio = true) {
    state.workstation.cameraOverview = false;
    if (dom.monitorRig) dom.monitorRig.classList.remove('rig-overview-mode');

    if (moduleKey === 'cables') {
      state.workstation.leftModule = 'cables';
      state.workstation.focusedWing = 'left';
    } else if (moduleKey === 'thermal') {
      state.workstation.leftModule = 'thermal';
      state.workstation.focusedWing = 'left';
    } else if (moduleKey === 'flowchart') {
      state.workstation.focusedWing = 'center';
    } else if (moduleKey === 'algo') {
      state.workstation.rightModule = 'algo';
      state.workstation.focusedWing = 'right';
    } else if (moduleKey === 'terminal') {
      state.workstation.rightModule = 'terminal';
      state.workstation.focusedWing = 'right';
    }

    if (playAudio) {
      sfx.playClick(940);
    }
    renderWorkstationMonitors();
  }

  function toggleCameraOverview() {
    state.workstation.cameraOverview = !state.workstation.cameraOverview;
    if (dom.monitorRig) {
      dom.monitorRig.classList.toggle('rig-overview-mode', state.workstation.cameraOverview);
    }
    sfx.playClick(860);
    renderWorkstationMonitors();
  }

  function renderWorkstationMonitors() {
    MonitorInterface.renderWorkstationMonitors(dom, state, env3D);
  }

  function focusPanelByKey(panelEl, moduleKey = null) {
    if (moduleKey) {
      switchWorkstationModule(moduleKey, true);
    }
    if (!panelEl) return;
    panelEl.classList.remove('panel-focus-highlight');
    void panelEl.offsetWidth;
    panelEl.classList.add('panel-focus-highlight');
    sfx.playClick(980);
  }

  function updateTopHud() {
    HUD.updateTopHeader(dom, state);

    if (dom.netTrafficRate) {
      dom.netTrafficRate.textContent = `${state.telemetryHistory.inGbps.toFixed(1)} / ${state.telemetryHistory.outGbps.toFixed(1)} Gbps`;
    }
    if (dom.netLatencyVal) {
      dom.netLatencyVal.textContent = `${state.telemetryHistory.latencyMs} ms`;
      dom.netLatencyVal.style.color =
        state.telemetryHistory.latencyMs > 80
          ? 'var(--red-crit)'
          : state.telemetryHistory.latencyMs > 40
            ? 'var(--amber-warn)'
            : 'var(--blue-data)';
    }
    if (dom.netStabilityVal) {
      dom.netStabilityVal.textContent = `${Math.round(state.networkStability)}%`;
      dom.netStabilityVal.style.color =
        state.networkStability < 45
          ? 'var(--red-crit)'
          : state.networkStability < 75
            ? 'var(--amber-warn)'
            : 'var(--green-ok)';
    }
    if (dom.netSparklinePoly) {
      dom.netSparklinePoly.setAttribute(
        'points',
        HUD.buildSparklinePoints(state.telemetryHistory.throughputGbps, 110, 24, 0, 11)
      );
    }

    if (dom.srvCpuText && dom.srvCpuBar) {
      const cpuPct = Math.round(state.workload);
      dom.srvCpuText.textContent = `${cpuPct}%`;
      dom.srvCpuBar.style.width = `${cpuPct}%`;
      dom.srvCpuBar.style.backgroundColor =
        cpuPct > 80 ? 'var(--red-crit)' : cpuPct > 60 ? 'var(--amber-warn)' : 'var(--blue-data)';
    }
    if (dom.srvMemText && dom.srvMemBar) {
      const memPct = Math.round(state.memoryUsage);
      dom.srvMemText.textContent = `${memPct}%`;
      dom.srvMemBar.style.width = `${memPct}%`;
      dom.srvMemBar.style.backgroundColor =
        memPct > 85 ? 'var(--red-crit)' : memPct > 68 ? 'var(--amber-warn)' : 'var(--blue-data)';
    }
    if (dom.tempSparklinePoly) {
      dom.tempSparklinePoly.setAttribute(
        'points',
        HUD.buildSparklinePoints(state.telemetryHistory.tempHistory, 70, 18, 35, 100)
      );
    }

    if (dom.socThreatVal) {
      dom.socThreatVal.textContent = `${Math.round(state.threatLevel)}%`;
      dom.socThreatVal.style.color =
        state.threatLevel >= 60
          ? 'var(--red-crit)'
          : state.threatLevel >= 30
            ? 'var(--amber-warn)'
            : 'var(--green-ok)';
    }
    if (dom.socBlockedVal) {
      dom.socBlockedVal.textContent = String(state.securitySuccesses);
    }
    if (dom.socFpVal) {
      dom.socFpVal.textContent = String(state.falsePositives);
      dom.socFpVal.style.color = state.falsePositives > 0 ? 'var(--amber-warn)' : 'var(--blue-data)';
    }

    IncidentPanel.updateIncidentsAndRibbon(dom, state, focusPanelByKey);
  }

  function stepSimulation(dt) {
    if (!state.running || state.paused) return;

    state.elapsed += dt;
    if (!state.config.isEndless) {
      state.timeLeft = Math.max(0, state.config.duration - state.elapsed);
      if (state.timeLeft <= 0) {
        endShift(true, 'MISSION COMPLETED — SERVER CLUSTER STABILIZED WITHIN SLA');
        return;
      }
    }

    if (state.shortCircuitTimer > 0) {
      state.shortCircuitTimer = Math.max(0, state.shortCircuitTimer - dt);
      if (state.shortCircuitTimer <= 0 && dom.shortcircuitOverlay) {
        dom.shortcircuitOverlay.classList.add('hidden');
      }
    }

    if (state.cables.priorityColor) {
      state.cables.priorityTimer = Math.max(0, state.cables.priorityTimer - dt);
      if (state.cables.priorityTimer <= 0) {
        state.cables.priorityColor = null;
        updatePatchBayRuleBanner();
      }
    }

    updatePhaseAndDifficulty();
    stepCentralSimulation(dt);
    stepFaultDirector(dt);

    const severedCables = NetworkSystem.countUnlinked(state);
    if (severedCables > 0) {
      state.balance.cableDotTimer += dt;
      if (state.balance.cableDotTimer >= BALANCE_CONFIG.dot.cableSeveredInterval) {
        state.balance.cableDotTimer = 0;
        const cableDot = Number(
          (severedCables * BALANCE_CONFIG.dot.cableSeveredDamagePerPort).toFixed(2)
        );
        applyHealthPenalty(
          cableDot,
          `[PATCH BAY] ${severedCables} UNLINKED PORT(S) DEGRADING UPTIME (-${cableDot}% INT)`,
          { category: 'routing', isDoT: true }
        );
      }
    } else {
      state.balance.cableDotTimer = 0;
    }

    state.cables.sparkTick += dt;
    if (state.cables.sparkTick >= 0.12) {
      state.cables.sparkTick = 0;
      if (severedCables > 0) {
        renderPatchBay();
      }
    }

    updateThermal(dt);
    updateFlowchart(dt);
    updateAlgo(dt);
    updateTerminal(dt);
    updatePopups(dt);
    updateGenset(dt);
    updateHackerOutbreak(dt);

    if (state.health < 25 || state.phase === 3) {
      state.alarmBeepCooldown -= dt;
      if (state.alarmBeepCooldown <= 0) {
        state.alarmBeepCooldown = state.health < 25 ? 1.2 : 2.4;
        sfx.playCriticalAlarm();
      }
    }

    updateTopHud();
  }

  function gameLoop(timestamp) {
    if (!state.lastTimestamp) {
      state.lastTimestamp = timestamp;
    }
    const dt = Math.min(0.1, (timestamp - state.lastTimestamp) / 1000);
    state.lastTimestamp = timestamp;

    if (state.running && !state.paused) {
      stepSimulation(dt);
    }

    if (env3D) {
      env3D.update(dt, state);
    }

    state.rafId = requestAnimationFrame(gameLoop);
  }

  function togglePause() {
    if (!state.running) return;
    state.paused = !state.paused;
    sfx.playClick(state.paused ? 520 : 940);
    updatePhaseAndDifficulty();
    pushTickerLog(
      state.paused ? '[SIMULATION PAUSED] PRESS [P] TO RESUME SHIFT' : '[SIMULATION RESUMED]',
      state.paused ? 'warn' : 'info'
    );
  }

  function calculateMissionPerformance(isVictory) {
    return ScoringSystem.calculateMissionPerformance(state, isVictory);
  }

  function generateFailureDiagnosticReport() {
    return ScoringSystem.generateFailureDiagnosticReport(state);
  }

  function startShift(levelKey) {
    sfx.init();
    sfx.playClick(950);

    state.levelKey = String(levelKey);
    state.config = MissionSystem.getConfig(state.levelKey);
    state.running = true;
    state.paused = false;
    state.elapsed = 0;
    state.timeLeft = state.config.duration;
    state.phase = 1;

    state.health = state.config.startDegraded ? 85.0 : 100.0;
    state.energy = state.config.startDegraded ? 80.0 : 100.0;
    state.networkStability = state.config.startDegraded ? 75.0 : 100.0;
    state.workload = state.config.baseWorkload;
    state.memoryUsage = 42.0;
    state.processingEfficiency = 100.0;
    state.threatLevel = state.config.startDegraded ? 20.0 : 0.0;

    state.balance = {
      graceTimer: 2.0,
      windowTimer: 0,
      windowDamage: 0,
      overheatDotTimer: 0,
      cableDotTimer: 0,
      blackoutDotTimer: 0,
      degradedDotTimer: 0,
      wasOverheated: false,
      networkNeedsStabilization: false,
      emergencyRepairsLeft: BALANCE_CONFIG.recovery.emergencyRepairCharges,
      emergencyRepairCooldown: 0,
      lastStandUsed: false,
      recoveriesUsed: 0,
      adaptiveMultiplier: 1.0,
      bonusObjectiveActive: false,
      bonusObjectiveCompleted: false,
      damageBySource: {
        routing: 0,
        logic: 0,
        security: 0,
        thermal: 0,
        critical: 0
      },
      totalDamageTaken: 0,
      energyWasted: 0
    };

    state.score = 0;
    state.combo = 1;
    state.maxCombo = 1;
    state.incidentsResolved = 0;
    state.incorrectDecisions = 0;
    state.routingAttempts = 0;
    state.routingSuccesses = 0;
    state.securityAttempts = 0;
    state.securitySuccesses = 0;
    state.falsePositives = 0;
    state.scoreSaved = false;
    state.faultCooldown = 3.2;
    state.shortCircuitTimer = 0;

    if (dom.modalMenu) dom.modalMenu.classList.add('hidden');
    if (dom.modalGameover) dom.modalGameover.classList.add('hidden');
    if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.add('hidden');
    if (dom.panicVignette) dom.panicVignette.classList.add('hidden');
    if (dom.appRoot) {
      dom.appRoot.classList.remove(
        'shake-hard',
        'shake-critical',
        'cyber-outbreak-active',
        'cyber-glitch-heavy'
      );
    }

    state.thermal.temp = state.config.startDegraded ? 62.0 : 38.0;
    state.thermal.rpm = 2400;
    state.thermal.jammed = false;
    state.thermal.jammedTimer = 0;
    state.thermal.nextJamCooldown = 9.0;

    initPatchBay();
    setCoolingMode('MOD');
    renderThermalPanel();
    initFlowchart();
    initAlgoPanel();
    initTerminalPanel();
    clearAllPopups();
    initGenset();
    initHackerOutbreak();

    state.workstation.leftModule = 'cables';
    state.workstation.rightModule = 'algo';
    state.workstation.focusedWing = 'center';
    state.workstation.cameraOverview = false;
    renderWorkstationMonitors();

    if (state.config.startDegraded) {
      disconnectRandomCable();
      triggerFlowchartFault();
      spawnAlgoBug();
    }

    updateTopHud();
    pushTickerLog(`[${state.config.code}] ${state.config.briefing}`, 'info');
  }

  function endShift(isVictory, reasonText) {
    state.running = false;
    state.paused = false;

    if (dom.appRoot) {
      dom.appRoot.classList.remove('shake-critical', 'cyber-outbreak-active', 'cyber-glitch-heavy');
    }
    if (dom.panicVignette) dom.panicVignette.classList.add('hidden');
    if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.add('hidden');
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
    if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
    if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
    clearAllPopups();

    const perf = calculateMissionPerformance(isVictory);
    const diag = generateFailureDiagnosticReport();
    SaveManager.saveProgression(state.unlockedMissions, state.achievements);

    if (isVictory) {
      sfx.playVictoryFanfare();
      Notifications.setLedColor(dom.endStatusLed, 'green');
      if (dom.gameoverKicker) {
        dom.gameoverKicker.textContent = `MISSION RATING: [${perf.rating}] // OBJECTIVES: ${perf.objectivesCompleted}/3`;
      }
      if (dom.gameoverHeading) {
        dom.gameoverHeading.textContent = `SHIFT SURVIVED — RATING ${perf.rating}`;
      }
      const achTxt = perf.earned.length > 0 ? ` // ACHIEVEMENTS: ${perf.earned.join(', ')}` : '';
      if (dom.gameoverSubtitle) {
        dom.gameoverSubtitle.textContent = `${reasonText} | ROUTE ACC: ${perf.routingAcc}% | SEC EFF: ${perf.securityEff}% | MISTAKES: ${state.incorrectDecisions} | DMG TAKEN: ${diag.totalDamage}%${achTxt}`;
      }
    } else {
      sfx.playGameOverFanfare();
      Notifications.setLedColor(dom.endStatusLed, 'red');
      if (dom.gameoverKicker) {
        dom.gameoverKicker.textContent = `FAILURE CAUSE: ${diag.primaryCause} // DMG: ${diag.totalDamage}%`;
      }
      if (dom.gameoverHeading) {
        dom.gameoverHeading.textContent = 'SERVER DOWN — KERNEL PANIC';
      }
      if (dom.gameoverSubtitle) {
        dom.gameoverSubtitle.textContent = `MISTAKES: ${diag.mistakesMade} | DMG RECEIVED: ${diag.totalDamage}% | NRG WASTED: ${diag.energyWasted}% — ${diag.suggestion}`;
      }
    }

    if (dom.gameoverModeBadge) dom.gameoverModeBadge.textContent = `${state.config.code} [${perf.rating}]`;
    if (dom.endStatScore) dom.endStatScore.textContent = String(Math.floor(state.score));
    if (dom.endStatCombo) dom.endStatCombo.textContent = `x${state.maxCombo}`;
    if (dom.endStatFixed) dom.endStatFixed.textContent = String(state.incidentsResolved);
    if (dom.endStatTime) dom.endStatTime.textContent = Notifications.formatTimeMMSS(state.elapsed);

    const nextLvlNum = Number(state.levelKey) + 1;
    const hasNextLevel = isVictory && !state.config.isEndless && LEVEL_CONFIGS[String(nextLvlNum)];
    if (dom.btnEndNext) {
      dom.btnEndNext.classList.toggle('hidden', !hasNextLevel);
      if (hasNextLevel) {
        dom.btnEndNext.dataset.nextLevel = String(nextLvlNum);
      }
    }

    if (dom.saveScoreFeedback) dom.saveScoreFeedback.classList.add('hidden');
    if (dom.modalGameover) dom.modalGameover.classList.remove('hidden');
  }

  function renderLeaderboardTable() {
    if (!dom.leaderboardTbody) return;
    const list = SaveManager.loadLeaderboard();
    dom.leaderboardTbody.innerHTML = '';

    if (list.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="5">NO LOCAL RECORDS LOGGED</td>';
      dom.leaderboardTbody.appendChild(tr);
      return;
    }

    list.forEach((item, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>0${idx + 1}</td>
        <td><strong>${item.name}</strong></td>
        <td>${item.mode}</td>
        <td>${item.score}</td>
        <td>${item.combo}</td>
      `;
      dom.leaderboardTbody.appendChild(tr);
    });
  }

  let eventsBound = false;
  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;

    window.addEventListener('pointermove', (e) => {
      if (state.genset.blackout && dom.powerOutageLayer) {
        dom.powerOutageLayer.style.setProperty('--mouse-x', `${e.clientX}px`);
        dom.powerOutageLayer.style.setProperty('--mouse-y', `${e.clientY}px`);
      }

      if (state.cables.draggingSource) {
        updateCableDragPosition(e);
        renderPatchBay();
      }
    });

    window.addEventListener('pointerup', () => {
      if (state.cables.draggingSource) {
        state.cables.draggingSource = null;
        if (dom.cableDragLine) dom.cableDragLine.classList.add('hidden');
        renderPatchBay();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement === dom.inputOperatorName) return;

      const keyUpper = e.key.toUpperCase();

      if (env3D) {
        env3D.pressKey3D(e.code === 'Space' ? 'SPACE' : e.key === 'Enter' ? 'ENTER' : keyUpper);
      }

      if (typeof document.querySelectorAll === 'function') {
        const keyCaps = document.querySelectorAll('.kb-key');
        keyCaps.forEach((cap) => {
          const label = (cap.dataset && cap.dataset.kb) || cap.textContent;
          if (
            label === keyUpper ||
            (e.code === 'Space' && label.includes('SPACE')) ||
            (e.key === 'Enter' && label === 'ENTER')
          ) {
            cap.classList.add('kb-pressed');
            setTimeout(() => cap.classList.remove('kb-pressed'), 110);
          }
        });
      }

      if (['1', '2', '3', '4', '5'].includes(e.key) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const map = {
          '1': 'cables',
          '2': 'thermal',
          '3': 'flowchart',
          '4': 'algo',
          '5': 'terminal'
        };
        switchWorkstationModule(map[e.key], true);
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        if (state.running && !state.paused) {
          pulseCoolingFan();
        }
        return;
      }

      if (keyUpper === 'E' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsE =
          state.running &&
          !state.paused &&
          state.terminal.active &&
          state.terminal.word.includes('E');
        if (!terminalNeedsE) {
          e.preventDefault();
          triggerEmergencyRepair();
          return;
        }
      }

      if (keyUpper === 'P' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsP =
          state.running &&
          !state.paused &&
          state.terminal.active &&
          state.terminal.word.includes('P');
        if (!terminalNeedsP) {
          e.preventDefault();
          togglePause();
          return;
        }
      }

      if (keyUpper === 'R' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsR =
          state.running &&
          !state.paused &&
          state.terminal.active &&
          state.terminal.word.includes('R');
        if (!terminalNeedsR) {
          e.preventDefault();
          startShift(state.levelKey);
          return;
        }
      }

      if (state.running && !state.paused && state.config.terminal && state.terminal.active) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleTerminalKeyInput('ENTER');
          return;
        }
        if (/^[A-Z]$/.test(keyUpper) && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          handleTerminalKeyInput(keyUpper);
          return;
        }
      }

      if (keyUpper === 'M' && (!state.terminal.active || !state.running)) {
        e.preventDefault();
        toggleAudioMuteUI();
      }
    });

    if (dom.coolingModeGroup) {
      const modeBtns = dom.coolingModeGroup.querySelectorAll('.cooling-mode-btn');
      modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => setCoolingMode(btn.dataset.coolMode));
      });
    }

    if (dom.btnDdosAllow) {
      dom.btnDdosAllow.addEventListener('click', () => resolveTerminalPacketDecision('ALLOW'));
    }
    if (dom.btnDdosDrop) {
      dom.btnDdosDrop.addEventListener('click', () => resolveTerminalPacketDecision('DROP'));
    }
    if (dom.btnDdosRule) {
      dom.btnDdosRule.addEventListener('click', () => cycleFirewallRule());
    }

    if (dom.btnFanPulse) dom.btnFanPulse.addEventListener('click', () => pulseCoolingFan());
    if (dom.btnFanUnjam) dom.btnFanUnjam.addEventListener('click', (e) => manualUnjamFan(e));
    if (dom.btnAlgoReset) dom.btnAlgoReset.addEventListener('click', () => clearAlgoSlots());
    if (dom.btnGensetBreaker) {
      dom.btnGensetBreaker.addEventListener('click', () => engageGensetBreaker());
    }
    if (dom.btnEmergencyRepair) {
      dom.btnEmergencyRepair.addEventListener('click', () => triggerEmergencyRepair());
    }
    if (dom.btnPause) dom.btnPause.addEventListener('click', () => togglePause());
    if (dom.btnCamView) dom.btnCamView.addEventListener('click', () => toggleCameraOverview());

    const kvmTargets = [
      { el: dom.tabMonCables, mod: 'cables' },
      { el: dom.tabMonThermal, mod: 'thermal' },
      { el: dom.tabMonFlowchart, mod: 'flowchart' },
      { el: dom.tabMonAlgo, mod: 'algo' },
      { el: dom.tabMonTerminal, mod: 'terminal' },
      { el: dom.kvmBtn1, mod: 'cables' },
      { el: dom.kvmBtn2, mod: 'thermal' },
      { el: dom.kvmBtn3, mod: 'flowchart' },
      { el: dom.kvmBtn4, mod: 'algo' },
      { el: dom.kvmBtn5, mod: 'terminal' }
    ];
    kvmTargets.forEach((item) => {
      if (item.el) {
        item.el.addEventListener('click', (e) => {
          e.stopPropagation();
          switchWorkstationModule(item.mod, true);
        });
      }
    });

    if (dom.monitorWingLeft) {
      dom.monitorWingLeft.addEventListener('pointerdown', () => {
        if (state.workstation.focusedWing !== 'left') {
          state.workstation.cameraOverview = false;
          state.workstation.focusedWing = 'left';
          renderWorkstationMonitors();
        }
      });
    }
    if (dom.monitorWingCenter) {
      dom.monitorWingCenter.addEventListener('pointerdown', () => {
        if (state.workstation.focusedWing !== 'center') {
          state.workstation.cameraOverview = false;
          state.workstation.focusedWing = 'center';
          renderWorkstationMonitors();
        }
      });
    }
    if (dom.monitorWingRight) {
      dom.monitorWingRight.addEventListener('pointerdown', () => {
        if (state.workstation.focusedWing !== 'right') {
          state.workstation.cameraOverview = false;
          state.workstation.focusedWing = 'right';
          renderWorkstationMonitors();
        }
      });
    }

    if (dom.btnMute) dom.btnMute.addEventListener('click', () => toggleAudioMuteUI());
    if (dom.btnQuickRestart) {
      dom.btnQuickRestart.addEventListener('click', () => startShift(state.levelKey));
    }
    if (dom.btnOpenMenu) {
      dom.btnOpenMenu.addEventListener('click', () => {
        state.running = false;
        state.paused = false;
        clearAllPopups();
        if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
        if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.add('hidden');
        if (dom.panicVignette) dom.panicVignette.classList.add('hidden');
        if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
        if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
        if (dom.appRoot) {
          dom.appRoot.classList.remove('cyber-outbreak-active', 'cyber-glitch-heavy');
        }
        renderLeaderboardTable();
        if (dom.modalGameover) dom.modalGameover.classList.add('hidden');
        if (dom.modalMenu) dom.modalMenu.classList.remove('hidden');
      });
    }

    const levelButtons = document.querySelectorAll('.level-select-card');
    levelButtons.forEach((btn) => {
      btn.addEventListener('click', () => startShift(btn.dataset.level));
    });

    if (dom.btnClearLb) {
      dom.btnClearLb.addEventListener('click', () => {
        SaveManager.clearLeaderboard();
        sfx.playClick(500);
        renderLeaderboardTable();
      });
    }

    if (dom.formSaveScore) {
      dom.formSaveScore.addEventListener('submit', (e) => {
        e.preventDefault();
        if (state.scoreSaved) return;
        state.scoreSaved = true;
        sfx.playSuccessChime(1.1);
        SaveManager.saveLeaderboardEntry(
          dom.inputOperatorName ? dom.inputOperatorName.value : 'OPERATOR',
          state.config.code,
          state.score,
          state.maxCombo
        );
        renderLeaderboardTable();
        if (dom.saveScoreFeedback) dom.saveScoreFeedback.classList.remove('hidden');
      });
    }

    if (dom.btnEndRestart) {
      dom.btnEndRestart.addEventListener('click', () => startShift(state.levelKey));
    }
    if (dom.btnEndNext) {
      dom.btnEndNext.addEventListener('click', () => {
        const nextLvl = dom.btnEndNext.dataset.nextLevel || '2';
        startShift(nextLvl);
      });
    }
    if (dom.btnEndMenu) {
      dom.btnEndMenu.addEventListener('click', () => {
        renderLeaderboardTable();
        if (dom.modalGameover) dom.modalGameover.classList.add('hidden');
        if (dom.modalMenu) dom.modalMenu.classList.remove('hidden');
      });
    }

    bindAlgoSlotDropEvents();
  }

  function toggleAudioMuteUI() {
    const isMuted = sfx.toggleMute();
    if (dom.iconAudioOn) dom.iconAudioOn.classList.toggle('hidden', isMuted);
    if (dom.iconAudioOff) dom.iconAudioOff.classList.toggle('hidden', !isMuted);
    if (!isMuted) {
      sfx.playClick(880);
    }
  }

  initPatchBay();
  renderThermalPanel();
  initFlowchart();
  initAlgoPanel();
  initTerminalPanel();
  renderLeaderboardTable();
  bindEvents();

  if (typeof requestAnimationFrame === 'function') {
    state.rafId = requestAnimationFrame(gameLoop);
  }

  const api = {
    state,
    BALANCE_CONFIG,
    LEVEL_CONFIGS,
    COOLING_PROFILES,
    TRAFFIC_PACKETS,
    env3D,
    startShift,
    endShift,
    stepSimulation,
    togglePause,
    switchWorkstationModule,
    toggleCameraOverview,
    triggerEmergencyRepair,
    generateFailureDiagnosticReport,
    disconnectRandomCable,
    attemptCableConnection,
    setCoolingMode,
    pulseCoolingFan,
    triggerFanJam,
    manualUnjamFan,
    triggerFlowchartFault,
    spawnFlowchartPacket,
    scrubInFlightMaliciousPacket,
    spawnAlgoBug,
    placeAlgoBlockInSlot,
    clearAlgoSlots,
    spawnTerminalAttack,
    resolveTerminalPacketDecision,
    handleTerminalKeyInput,
    cycleFirewallRule,
    spawnPopupWindow,
    triggerPowerOutage,
    engageGensetBreaker,
    triggerHackerOutbreak,
    destroyVirusNode,
    calculateMissionPerformance
  };

  if (typeof window !== 'undefined') {
    window.ServerDownEngine = api;
  }

  return api;
}
