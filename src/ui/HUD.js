/* ============================================================================
   src/ui/HUD.js
   Global Operations Header & Live Telemetry Sparkline Builder
============================================================================ */

import { Notifications } from './Notifications.js';

export class HUD {
  static clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  static buildSparklinePoints(values, width, height, minVal, maxVal) {
    if (!values || values.length === 0) return '';
    const stepX = width / Math.max(1, values.length - 1);
    return values
      .map((v, i) => {
        const norm = HUD.clamp((v - minVal) / Math.max(1, maxVal - minVal), 0, 1);
        const x = (i * stepX).toFixed(1);
        const y = (height - 2 - norm * (height - 4)).toFixed(1);
        return `${x},${y}`;
      })
      .join(' ');
  }

  static updateTopHeader(dom, state) {
    if (!dom.hudLevelName) return;
    dom.hudLevelName.textContent = state.config.name;
    dom.hudHealthText.textContent = `${state.health.toFixed(1)}%`;
    dom.hudHealthBar.style.width = `${state.health.toFixed(1)}%`;

    if (dom.hudSimSummary) {
      const secTag = state.threatLevel >= 65 ? 'HIGH' : state.threatLevel >= 30 ? 'ELEV' : 'LOW';
      dom.hudSimSummary.textContent = `NET:${Math.round(state.networkStability)}% | LOAD:${Math.round(state.workload)}% | SEC:${secTag}`;
    }

    if (dom.hudEnergy) {
      dom.hudEnergy.textContent = `${Math.round(state.energy)}%`;
      dom.hudEnergy.style.color =
        state.energy < 25
          ? 'var(--red-crit)'
          : state.energy < 50
            ? 'var(--amber-warn)'
            : 'var(--text-primary)';
    }

    if (dom.btnEmergencyRepair) {
      const cd = state.balance.emergencyRepairCooldown;
      const charges = state.balance.emergencyRepairsLeft;
      dom.btnEmergencyRepair.innerHTML =
        cd > 0 ? `<span>WAIT ${Math.ceil(cd)}s</span>` : `<span>REPAIR [E:${charges}]</span>`;
    }

    dom.hudHealthBar.classList.remove('health-warn', 'health-crit');
    if (state.health < 25) {
      dom.hudHealthBar.classList.add('health-crit');
      dom.hudHealthText.style.color = 'var(--red-crit)';
      Notifications.setLedColor(dom.hudMainLed, 'red');
    } else if (state.health < 55) {
      dom.hudHealthBar.classList.add('health-warn');
      dom.hudHealthText.style.color = 'var(--amber-warn)';
      Notifications.setLedColor(dom.hudMainLed, 'amber');
    } else {
      dom.hudHealthText.style.color = 'var(--green-ok)';
      Notifications.setLedColor(dom.hudMainLed, 'green');
    }

    dom.hudTimer.textContent = state.config.isEndless
      ? Notifications.formatTimeMMSS(state.elapsed)
      : Notifications.formatTimeMMSS(state.timeLeft);

    dom.hudScore.textContent = String(Math.floor(state.score)).padStart(6, '0');
    dom.hudCombo.textContent = `x${state.combo}`;
  }
}
