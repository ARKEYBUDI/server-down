/* ============================================================================
   src/systems/SecuritySystem.js
   SOC Firewall Traffic Inspection, Normal vs Suspicious Packet Signatures,
   Firewall Filter Policies (STD/STRICT/ADAPT), and Hacker Virus Outbreaks
============================================================================ */

import { TRAFFIC_PACKETS, FIREWALL_RULES, VIRUS_SIGNATURES } from '../core/GameState.js';

export class SecuritySystem {
  static pickRandomTrafficPacket() {
    return TRAFFIC_PACKETS[Math.floor(Math.random() * TRAFFIC_PACKETS.length)];
  }

  static getFirewallRule(idx) {
    return FIREWALL_RULES[idx] || FIREWALL_RULES[0];
  }

  static pickVirusSignature() {
    return VIRUS_SIGNATURES[Math.floor(Math.random() * VIRUS_SIGNATURES.length)];
  }
}
