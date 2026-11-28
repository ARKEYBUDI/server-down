/* ============================================================================
   src/systems/InfrastructureSystem.js
   Infrastructure Topology & Data Pipeline Flowchart definitions, Conditional
   IF/ELSE Routing, Packet Validation, and Tiered Logic Patcher Challenges
============================================================================ */

import { ALGO_CHALLENGES_BY_TIER } from '../core/GameState.js';

export class InfrastructureSystem {
  static getFlowchartTopology(branched = false) {
    if (!branched) {
      return {
        nodes: [
          { id: 'START', label: 'EDGE-GW01', sub: 'INGRESS ROUTER', x: 270, y: 52, w: 142, h: 42, type: 'rect' },
          { id: 'CHECK', label: 'DPI-FIREWALL', sub: 'CLICK: SCRUB PACKET', x: 270, y: 152, w: 162, h: 44, type: 'rect' },
          { id: 'DECISION', label: 'CORE-ROUTER', sub: 'CLICK TO SWITCH GATE', x: 270, y: 272, w: 180, h: 68, type: 'diamond' },
          { id: 'PROCESS', label: 'APP-CLUSTER', sub: 'PRIMARY COMPUTE', x: 270, y: 400, w: 158, h: 44, type: 'rect' },
          { id: 'DROP', label: 'QUARANTINE', sub: 'SANDBOX SINK', x: 450, y: 272, w: 118, h: 42, type: 'sink' },
          { id: 'END', label: 'DB-REPLICA', sub: 'COMMITTED STORAGE', x: 270, y: 504, w: 142, h: 42, type: 'rect' }
        ],
        edges: [
          { id: 'e1', from: 'START', to: 'CHECK', x1: 270, y1: 73, x2: 270, y2: 130, canBreak: true },
          { id: 'e2', from: 'CHECK', to: 'DECISION', x1: 270, y1: 174, x2: 270, y2: 238, canBreak: true },
          { id: 'e3', from: 'DECISION', to: 'PROCESS', x1: 270, y1: 306, x2: 270, y2: 378, canBreak: true, isTrueBranch: true },
          { id: 'e_false', from: 'DECISION', to: 'DROP', x1: 360, y1: 272, x2: 391, y2: 272, canBreak: false, isFalseBranch: true },
          { id: 'e4', from: 'PROCESS', to: 'END', x1: 270, y1: 422, x2: 270, y2: 483, canBreak: true }
        ]
      };
    }

    return {
      nodes: [
        { id: 'START', label: 'EDGE-GW01', sub: 'INGRESS ROUTER', x: 270, y: 50, w: 142, h: 40, type: 'rect' },
        { id: 'CHECK', label: 'DPI-FIREWALL', sub: 'CLICK: SCRUB PACKET', x: 270, y: 145, w: 162, h: 42, type: 'rect' },
        { id: 'DECISION', label: 'CORE-ROUTER', sub: 'CLICK TO SWITCH PATH', x: 270, y: 262, w: 184, h: 68, type: 'diamond' },
        { id: 'PROC_A', label: 'CLUSTER-A [PRI]', sub: 'PRIMARY COMPUTE', x: 145, y: 392, w: 156, h: 44, type: 'rect' },
        { id: 'PROC_B', label: 'CLUSTER-B [AUX]', sub: 'FAILOVER COMPUTE', x: 395, y: 392, w: 156, h: 44, type: 'rect' },
        { id: 'END', label: 'DB-REPLICA', sub: 'COMMITTED STORAGE', x: 270, y: 506, w: 142, h: 42, type: 'rect' }
      ],
      edges: [
        { id: 'e1', from: 'START', to: 'CHECK', x1: 270, y1: 70, x2: 270, y2: 124, canBreak: true },
        { id: 'e2', from: 'CHECK', to: 'DECISION', x1: 270, y1: 166, x2: 270, y2: 228, canBreak: true },
        { id: 'e3_a', from: 'DECISION', to: 'PROC_A', x1: 215, y1: 282, x2: 145, y2: 370, canBreak: true, branch: 'A' },
        { id: 'e3_b', from: 'DECISION', to: 'PROC_B', x1: 325, y1: 282, x2: 395, y2: 370, canBreak: true, branch: 'B' },
        { id: 'e4_a', from: 'PROC_A', to: 'END', x1: 145, y1: 414, x2: 235, y2: 485, canBreak: true, branch: 'A' },
        { id: 'e4_b', from: 'PROC_B', to: 'END', x1: 395, y1: 414, x2: 305, y2: 485, canBreak: true, branch: 'B' }
      ]
    };
  }

  static pickChallengeForTier(maxTier = 1) {
    const candidatePool = [];
    for (let t = 1; t <= maxTier; t++) {
      if (ALGO_CHALLENGES_BY_TIER[t]) {
        candidatePool.push(...ALGO_CHALLENGES_BY_TIER[t]);
      }
    }
    const tierList = ALGO_CHALLENGES_BY_TIER[maxTier] || candidatePool;
    const sourceList = Math.random() < 0.7 ? tierList : candidatePool;
    return sourceList[Math.floor(Math.random() * sourceList.length)];
  }
}
