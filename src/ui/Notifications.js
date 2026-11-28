/* ============================================================================
   src/ui/Notifications.js
   Status Ticker Logger and Screen Shake Feedback Controller
============================================================================ */

export class Notifications {
  static formatTimeMMSS(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  static setLedColor(el, color) {
    if (!el) return;
    el.classList.remove('led-green', 'led-amber', 'led-red');
    el.classList.add(`led-${color}`);
  }

  static setBadgeState(el, text, level) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove('status-ok', 'status-warn', 'status-crit');
    el.classList.add(`status-${level}`);
  }

  static pushTickerLog(dom, state, message, severity = 'info') {
    if (!dom.statusTickerFeed) return;
    const timestamp = Notifications.formatTimeMMSS(
      state.config.isEndless ? state.elapsed : state.timeLeft
    );
    dom.statusTickerFeed.innerHTML = '';
    const span = document.createElement('span');
    span.className = `ticker-entry ticker-${severity}`;
    span.textContent = `[${timestamp}] ${message}`;
    dom.statusTickerFeed.appendChild(span);

    if (severity === 'crit') {
      Notifications.setLedColor(dom.tickerLed, 'red');
    } else if (severity === 'warn') {
      Notifications.setLedColor(dom.tickerLed, 'amber');
    } else {
      Notifications.setLedColor(dom.tickerLed, 'green');
    }
  }

  static triggerScreenShake(dom) {
    if (!dom.appRoot) return;
    dom.appRoot.classList.remove('shake-hard');
    void dom.appRoot.offsetWidth;
    dom.appRoot.classList.add('shake-hard');
    setTimeout(() => {
      dom.appRoot.classList.remove('shake-hard');
    }, 420);
  }
}
