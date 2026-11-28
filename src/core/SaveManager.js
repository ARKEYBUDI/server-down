/* ============================================================================
   src/core/SaveManager.js
   Persistent LocalStorage Manager for Top 5 NOC Operator Leaderboard & Progress
============================================================================ */

const LEADERBOARD_KEY = 'server_down_noc_leaderboard_v1';
const PROGRESSION_KEY = 'server_down_noc_progression_v2';

export class SaveManager {
  static loadLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [
      { name: 'SYS_ADMIN', mode: 'LVL 05', score: 6450, combo: 'x6' },
      { name: 'BINUS_NOC', mode: 'LVL 04', score: 4820, combo: 'x5' },
      { name: 'KRS_HERO', mode: 'LVL 03', score: 3400, combo: 'x4' }
    ];
  }

  static saveLeaderboardEntry(name, mode, score, combo) {
    const cleanName =
      (name || 'OPERATOR')
        .toUpperCase()
        .replace(/[^A-Z0-9_-]/g, '')
        .slice(0, 10) || 'OPERATOR';

    const list = SaveManager.loadLeaderboard();
    list.push({
      name: cleanName,
      mode,
      score: Math.floor(score),
      combo: `x${combo}`
    });

    list.sort((a, b) => b.score - a.score);
    const top5 = list.slice(0, 5);

    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top5));
    } catch (_) {}
    return top5;
  }

  static clearLeaderboard() {
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
    } catch (_) {}
  }

  static saveProgression(unlockedMissions, achievements) {
    try {
      localStorage.setItem(
        PROGRESSION_KEY,
        JSON.stringify({ unlockedMissions, achievements, updatedAt: Date.now() })
      );
    } catch (_) {}
  }

  static loadProgression() {
    try {
      const raw = localStorage.getItem(PROGRESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      unlockedMissions: ['1', '2', '3', '4', '5', 'endless'],
      achievements: []
    };
  }
}
