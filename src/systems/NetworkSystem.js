/* ============================================================================
   src/systems/NetworkSystem.js
   4:8 Patch Bay Matrix Logic: Protocol Matching, Misconfigured Cross-Links,
   Priority Ports, Restricted Ports, and Splice Repair Budgets
============================================================================ */

import { CABLE_COLORS } from '../core/GameState.js';

export class NetworkSystem {
  static SOURCE_Y_COORDS = [32, 85, 139, 192];
  static TARGET_Y_COORDS = [16, 44, 72, 100, 127, 155, 183, 210];

  static shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  static createShuffledTargetSlots(state) {
    const pool = ['red', 'blue', 'yellow', 'green', 'aux', 'aux', 'aux', 'aux'];
    const shuffled = NetworkSystem.shuffleArray(pool);
    return shuffled.map((type, idx) => {
      const isRestricted =
        state.config.cableMode === 'restricted' && type === 'aux' && idx % 2 === 1;
      const colorInfo = CABLE_COLORS.find((c) => c.id === type);
      return {
        portCode: `P-0${idx + 1}`,
        color: type,
        proto: colorInfo ? colorInfo.proto : isRestricted ? 'LOCK' : 'AUX',
        restricted: isRestricted,
        slotIndex: idx
      };
    });
  }

  static countUnlinked(state) {
    return Object.keys(state.cables.connections).filter(
      (k) => !state.cables.connections[k] || state.cables.misconfiguredTo[k] !== null
    ).length;
  }
}
