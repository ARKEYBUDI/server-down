/* ============================================================================
   src/ui/Terminal.js
   Renders the SOC Firewall & Operator CLI Console Panel
============================================================================ */

import { Notifications } from './Notifications.js';

export class TerminalUI {
  static appendLog(dom, text, type = '') {
    if (!dom.terminalLogLines) return;
    const div = document.createElement('div');
    div.className = `term-line ${type}`;
    div.textContent = text;
    dom.terminalLogLines.appendChild(div);
    while (dom.terminalLogLines.children.length > 3) {
      dom.terminalLogLines.removeChild(dom.terminalLogLines.children[0]);
    }
  }

  static render(dom, state) {
    if (!dom.terminalTypedBuffer) return;
    dom.terminalTypedBuffer.textContent = state.terminal.typed;

    if (!state.terminal.active || !state.terminal.packet) {
      dom.terminalThreatBox.classList.remove('threat-active');
      dom.threatStatusLabel.textContent = `NO ACTIVE INTRUSION // THREAT: ${Math.round(state.threatLevel)}%`;
      dom.threatTimerText.textContent = '--';
      dom.terminalTargetWord.innerHTML = '<span class="idle-word">AWAITING PACKET SIGNATURE</span>';
      Notifications.setLedColor(dom.ledTerminal, 'green');
      Notifications.setBadgeState(dom.badgeTerminal, 'DPI ARMED', 'ok');
      dom.panelTerminal.classList.remove('panel-alert', 'panel-warn');
      return;
    }

    const pkt = state.terminal.packet;
    dom.terminalThreatBox.classList.add('threat-active');
    dom.threatStatusLabel.textContent = `${pkt.srcIp} [${pkt.rate}] -> ${pkt.desc}`;
    dom.threatTimerText.textContent = `${state.terminal.timeLeft.toFixed(1)}s`;

    if (pkt.isThreat) {
      Notifications.setLedColor(dom.ledTerminal, 'red');
      Notifications.setBadgeState(dom.badgeTerminal, 'MALICIOUS FLOOD', 'crit');
      dom.panelTerminal.classList.add('panel-alert');
      dom.panelTerminal.classList.remove('panel-warn');
    } else {
      Notifications.setLedColor(dom.ledTerminal, 'amber');
      Notifications.setBadgeState(dom.badgeTerminal, 'VERIFY TRAFFIC', 'warn');
      dom.panelTerminal.classList.add('panel-warn');
      dom.panelTerminal.classList.remove('panel-alert');
    }

    dom.terminalTargetWord.innerHTML = '';
    const chars = state.terminal.word.split('');
    chars.forEach((ch, idx) => {
      const span = document.createElement('span');
      const isMatched = idx < state.terminal.typed.length;
      const isError = state.terminal.errorFlashTimer > 0;
      span.className = `target-char ${isMatched ? 'char-matched' : ''} ${isError ? 'char-error' : ''}`;
      span.textContent = ch;
      dom.terminalTargetWord.appendChild(span);
    });
  }
}
