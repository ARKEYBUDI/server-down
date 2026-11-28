/* ============================================================================
   src/core/GameState.js
   Centralized Game State, Balancing Configuration, Mission Database,
   and Challenge Definitions for SERVER DOWN! 3D NOC Simulator
============================================================================ */

export const BALANCE_CONFIG = {
  damage: {
    minorRoutingError: 3.0,
    restrictedRoutingError: 4.0,
    incorrectLogicalDecision: 4.0,
    maliciousPacketBypass: 6.5,
    criticalSystemFailure: 10.0
  },
  dot: {
    overheatInterval: 2.0,
    overheatDamage: 1.8,
    cableSeveredInterval: 3.5,
    cableSeveredDamagePerPort: 0.8,
    blackoutInterval: 2.5,
    blackoutDamage: 1.5,
    systemDegradedInterval: 3.0,
    systemDegradedDamage: 1.5
  },
  protection: {
    gracePeriodSeconds: 1.6,
    graceReductionFactor: 0.45,
    maxDamageWindowSeconds: 3.0,
    maxDamagePerWindow: 14.0,
    criticalWarningGrace: 2.5
  },
  recovery: {
    passiveSolveHeal: 2.5,
    comboBonusHeal: 1.2,
    emergencyRepairCharges: 3,
    emergencyRepairHeal: 18.0,
    emergencyRepairEnergyCost: 22.0,
    emergencyRepairCooldown: 8.0,
    thermalRecoveryBonus: 2.5,
    networkStabilizationBonus: 3.5,
    lastStandShieldHeal: 12.0,
    lastStandEnergyCost: 25.0
  },
  adaptive: {
    enabled: true,
    minMultiplier: 0.72,
    maxMultiplier: 1.15
  }
};

export const LEVEL_CONFIGS = {
  '1': {
    id: '1',
    code: 'LVL 01',
    name: 'LVL 01 // INITIALIZATION',
    briefing: 'BRIEFING: Learn protocol routing, maintain CPU temperature via cooling modes, and validate pipeline data.',
    duration: 60,
    isEndless: false,
    damageScale: 0.75,
    cables: true,
    cableMode: 'basic',
    repairBudget: null,
    thermal: true,
    flowchart: true,
    flowchartBranched: false,
    algo: true,
    algoTier: 1,
    terminal: false,
    popups: false,
    trollPopups: false,
    genset: false,
    hackerOutbreak: false,
    maxOutbreaks: 0,
    baseWorkload: 30,
    baseHeatRate: 1.45,
    faultInterval: 7.2,
    targetPackets: 5,
    targetFixes: 3
  },
  '2': {
    id: '2',
    code: 'LVL 02',
    name: 'LVL 02 // NETWORK INSTABILITY',
    briefing: 'BRIEFING: Correct misconfigured & damaged routes, handle rising CPU workload, and debug multi-condition logic.',
    duration: 60,
    isEndless: false,
    damageScale: 0.85,
    cables: true,
    cableMode: 'misconfigured',
    repairBudget: null,
    thermal: true,
    flowchart: true,
    flowchartBranched: false,
    algo: true,
    algoTier: 2,
    terminal: true,
    popups: false,
    trollPopups: false,
    genset: false,
    hackerOutbreak: true,
    maxOutbreaks: 1,
    baseWorkload: 40,
    baseHeatRate: 1.65,
    faultInterval: 6.2,
    targetPackets: 6,
    targetFixes: 4
  },
  '3': {
    id: '3',
    code: 'LVL 03',
    name: 'LVL 03 // SECURITY BREACH',
    briefing: 'BRIEFING: Route PRIORITY ports first, filter suspicious vs legitimate traffic, and quarantine malicious pipeline packets.',
    duration: 60,
    isEndless: false,
    damageScale: 0.95,
    cables: true,
    cableMode: 'priority',
    repairBudget: null,
    thermal: true,
    flowchart: true,
    flowchartBranched: false,
    algo: true,
    algoTier: 3,
    terminal: true,
    popups: true,
    trollPopups: true,
    genset: false,
    hackerOutbreak: true,
    maxOutbreaks: 1,
    baseWorkload: 48,
    baseHeatRate: 1.8,
    faultInterval: 5.5,
    targetPackets: 7,
    targetFixes: 5
  },
  '4': {
    id: '4',
    code: 'LVL 04',
    name: 'LVL 04 // CRITICAL OVERLOAD',
    briefing: 'BRIEFING: Restricted ports active, limited cable repair budget (12 splices), balance energy reserves vs cooling, and survive blackouts.',
    duration: 60,
    isEndless: false,
    damageScale: 1.0,
    cables: true,
    cableMode: 'restricted',
    repairBudget: 12,
    thermal: true,
    flowchart: true,
    flowchartBranched: true,
    algo: true,
    algoTier: 4,
    terminal: true,
    popups: true,
    trollPopups: true,
    genset: true,
    hackerOutbreak: true,
    maxOutbreaks: 2,
    baseWorkload: 55,
    baseHeatRate: 1.95,
    faultInterval: 5.0,
    targetPackets: 8,
    targetFixes: 6
  },
  '5': {
    id: '5',
    code: 'LVL 05',
    name: 'LVL 05 // TOTAL SYSTEM FAILURE',
    briefing: 'BRIEFING: Emergency recovery! Server starts degraded with multiple simultaneous failures. Stabilize all 5 interconnected systems.',
    duration: 60,
    isEndless: false,
    damageScale: 1.0,
    cables: true,
    cableMode: 'restricted',
    repairBudget: 12,
    thermal: true,
    flowchart: true,
    flowchartBranched: true,
    algo: true,
    algoTier: 5,
    terminal: true,
    popups: true,
    trollPopups: true,
    genset: true,
    hackerOutbreak: true,
    maxOutbreaks: 2,
    baseWorkload: 60,
    baseHeatRate: 2.05,
    faultInterval: 4.8,
    targetPackets: 8,
    targetFixes: 7,
    startDegraded: true
  },
  'endless': {
    id: 'endless',
    code: 'ENDLESS',
    name: 'ENDLESS // OVERCLOCK MELTDOWN',
    briefing: 'BRIEFING: All simulation subsystems & security threats active. Survive escalating workload for exhibition high score.',
    duration: Infinity,
    isEndless: true,
    damageScale: 1.0,
    cables: true,
    cableMode: 'restricted',
    repairBudget: null,
    thermal: true,
    flowchart: true,
    flowchartBranched: true,
    algo: true,
    algoTier: 5,
    terminal: true,
    popups: true,
    trollPopups: true,
    genset: true,
    hackerOutbreak: true,
    maxOutbreaks: Infinity,
    baseWorkload: 50,
    baseHeatRate: 1.9,
    faultInterval: 5.0,
    targetPackets: 12,
    targetFixes: 8
  }
};

export const CABLE_COLORS = [
  { id: 'red', label: 'A-01', proto: 'AUTH', pktType: 'SEC', hex: '#EF4444', name: 'RED' },
  { id: 'blue', label: 'B-02', proto: 'DATA', pktType: 'STREAM', hex: '#38BDF8', name: 'BLUE' },
  { id: 'yellow', label: 'C-03', proto: 'SYNC', pktType: 'CTRL', hex: '#F59E0B', name: 'AMBER' },
  { id: 'green', label: 'D-04', proto: 'REPL', pktType: 'BULK', hex: '#22C55E', name: 'GREEN' }
];

export const COOLING_PROFILES = {
  OFF: { label: 'OFF', coolingRate: -0.3, energyDelta: +2.8, targetRpm: 800 },
  ECO: { label: 'ECO', coolingRate: 1.15, energyDelta: +0.9, targetRpm: 1900 },
  MOD: { label: 'MOD', coolingRate: 2.35, energyDelta: -0.75, targetRpm: 3400 },
  MAX: { label: 'MAX', coolingRate: 4.4, energyDelta: -2.6, targetRpm: 5600 }
};

export const ALGO_CHALLENGES_BY_TIER = {
  1: [
    {
      tier: 1,
      category: 'BASIC CONDITION',
      title: 'VALIDATE TEMP SENSOR THRESHOLD',
      steps: [
        '1. READ_SENSOR(CPU_TEMP)',
        '2. IF (TEMP > 80) FLAG_WARN()',
        '3. RETURN STATUS_OK'
      ],
      trap: 'IF (TEMP > 80) SHUTDOWN_FORCE()'
    },
    {
      tier: 1,
      category: 'BASIC SEQUENCE',
      title: 'INIT PACKET BUFFER',
      steps: [
        '1. ALLOC_BUFFER(1024)',
        '2. CLEAR_MEM_ZERO()',
        '3. BIND_PORT(443)'
      ],
      trap: 'FREE_ALL_MEMORY(NULL)'
    }
  ],
  2: [
    {
      tier: 2,
      category: 'MULTIPLE CONDITIONS',
      title: 'FIX KRS AUTH TOKEN GUARD',
      steps: [
        '1. IF (!TOKEN_EXISTS) REJECT()',
        '2. ELSE IF (TTL_EXPIRED) REFRESH()',
        '3. ELSE GRANT_SESSION()'
      ],
      trap: 'IF (TOKEN_EXISTS) DROP_TABLE_USERS()'
    },
    {
      tier: 2,
      category: 'VARIABLE VALIDATION',
      title: 'SANITIZE DB QUERY PARAMS',
      steps: [
        '1. PARSE_INPUT(USER_ID)',
        '2. ASSERT(IS_INT(USER_ID))',
        '3. EXEC_PREPARED_STMT()'
      ],
      trap: 'EXEC_RAW_SQL(UNTRUSTED_STR)'
    }
  ],
  3: [
    {
      tier: 3,
      category: 'NESTED LOGIC',
      title: 'REPAIR TLS HANDSHAKE PIPELINE',
      steps: [
        '1. IF (SYN_ACK) { VERIFY_CERT(); }',
        '2. IF (CERT_OK && CIPHER_256) {OPEN();}',
        '3. EMIT_TLS_READY()'
      ],
      trap: 'WHILE (SYN_ACK) { FORK_DAEMON(); }'
    },
    {
      tier: 3,
      category: 'CONDITIONAL REPAIR',
      title: 'PATCH LOAD BALANCER FAILOVER',
      steps: [
        '1. CHECK_PRIMARY_HEARTBEAT()',
        '2. IF (LATENCY > 200) SWITCH_BACKUP()',
        '3. SYNC_ROUTING_TABLE()'
      ],
      trap: 'IF (LATENCY > 0) UNMOUNT_RAID()'
    }
  ],
  4: [
    {
      tier: 4,
      category: 'INTERDEPENDENT LOGIC',
      title: 'RESOLVE DEADLOCK IN WAL WRITER',
      steps: [
        '1. ACQUIRE_LOCK(MUTEX_A)',
        '2. IF (QUORUM_OK) FLUSH_WAL_DISK()',
        '3. RELEASE_LOCK(MUTEX_A)'
      ],
      trap: 'WAIT_FOREVER(MUTEX_A, MUTEX_A)'
    },
    {
      tier: 4,
      category: 'ENERGY GOVERNOR CONFIG',
      title: 'CALIBRATE UPS VOLTAGE RAIL',
      steps: [
        '1. SAMPLE_LOAD_CURRENT()',
        '2. CLAMP_VOLTAGE(11.8V, 12.2V)',
        '3. ENGAGE_PFC_RELAY()'
      ],
      trap: 'BYPASS_FUSE_LIMIT(999V)'
    }
  ],
  5: [
    {
      tier: 5,
      category: 'COMPLEX DEBUGGING',
      title: 'RECOVER CORRUPTED KERNEL INODE',
      steps: [
        '1. ISOLATE_FAULT_SECTOR(0x7F)',
        '2. RECONSTRUCT_PARITY_BLOCKS()',
        '3. REMOUNT_FS_READWRITE()'
      ],
      trap: 'FORMAT_PARTITION(/DEV/NVME0N1)'
    },
    {
      tier: 5,
      category: 'ZERO-DAY MITIGATION',
      title: 'PATCH RCE BUFFER OVERFLOW',
      steps: [
        '1. CHECK_BOUNDS(LEN <= MAX_BUF)',
        '2. COPY_SAFE_PAYLOAD(DST, SRC, LEN)',
        '3. VERIFY_STACK_CANARY()'
      ],
      trap: 'MEMCPY_UNCHECKED(STACK_PTR, RAW)'
    }
  ]
};

export const TRAFFIC_PACKETS = [
  {
    isThreat: true,
    actionWord: 'DROP',
    proto: 'UDP_AMP',
    srcIp: '185.220.101.44',
    rate: '94,000 PPS',
    signature: 'SYN_FLOOD_BOTNET',
    desc: 'MALICIOUS SYN FLOOD [TYPE: DROP]'
  },
  {
    isThreat: true,
    actionWord: 'KILL',
    proto: 'TCP_RAW',
    srcIp: '45.142.214.99',
    rate: '62,500 PPS',
    signature: 'SQLI_UNION_PAYLOAD',
    desc: 'SQL INJECTION EXPLOIT [TYPE: KILL]'
  },
  {
    isThreat: true,
    actionWord: 'BLOCK',
    proto: 'ICMP_ECHO',
    srcIp: '91.240.118.12',
    rate: '128,000 PPS',
    signature: 'SMURF_PING_STORM',
    desc: 'ICMP AMPLIFICATION [TYPE: BLOCK]'
  },
  {
    isThreat: true,
    actionWord: 'PURGE',
    proto: 'HTTP_POST',
    srcIp: '103.15.22.88',
    rate: '41,000 PPS',
    signature: 'RCE_SHELLSHOCK_HDR',
    desc: 'REMOTE SHELL PAYLOAD [TYPE: PURGE]'
  },
  {
    isThreat: false,
    actionWord: 'ALLOW',
    proto: 'HTTPS_TLS',
    srcIp: '10.20.4.15',
    rate: '420 PPS',
    signature: 'KRS_STUDENT_AUTH_OK',
    desc: 'LEGITIMATE KRS LOGIN [TYPE: ALLOW]'
  },
  {
    isThreat: false,
    actionWord: 'PASS',
    proto: 'PGSQL_SSL',
    srcIp: '10.20.1.08',
    rate: '180 PPS',
    signature: 'REPLICA_HEARTBEAT_OK',
    desc: 'VALID DB REPLICA SYNC [TYPE: PASS]'
  },
  {
    isThreat: false,
    actionWord: 'TRUST',
    proto: 'DNS_SEC',
    srcIp: '10.20.0.01',
    rate: '95 PPS',
    signature: 'INTERNAL_GATEWAY_RESOLVE',
    desc: 'VERIFIED NOC GATEWAY [TYPE: TRUST]'
  }
];

export const FIREWALL_RULES = [
  { id: 'STD', label: 'RULE:STD', filterBonus: 1.0, energyDrain: 0.0, falsePosRisk: 0 },
  { id: 'STRICT', label: 'RULE:STRICT', filterBonus: 0.75, energyDrain: 0.45, falsePosRisk: 0.15 },
  { id: 'ADAPT', label: 'RULE:ADAPT', filterBonus: 0.85, energyDrain: 0.25, falsePosRisk: 0 }
];

export const VIRUS_SIGNATURES = [
  { name: 'TROJAN.EXE', hex: '0x7F9A_INJECT' },
  { name: 'ROOTKIT_04', hex: '0xDEAD_KERNEL' },
  { name: 'WORM_INJECT', hex: '0xC001_SPREAD' },
  { name: 'RANSOM_LOCK', hex: '0xBAD0_CIPHER' },
  { name: 'KEYLOG_DAEMON', hex: '0x99F1_HOOK' },
  { name: 'BOTNET_BEACON', hex: '0x44A2_SYNFLD' }
];

export const POPUP_TEMPLATES = [
  {
    title: 'CAMPUS PORTAL ALERT',
    msg: 'KRS ENROLLMENT QUEUE AT 99.8% CAPACITY. ALLOCATE SWAP MEMORY?',
    sub: 'ERR_KRS_OVERFLOW_0x88',
    fakeBtn: 'CANCEL QUEUE'
  },
  {
    title: 'SYSTEM UPDATE REQUIRED',
    msg: 'AUTO-REBOOT SCHEDULED DURING FINAL EXAM IN 00:05 SECONDS.',
    sub: 'WIN_UPD_FORCE_REBOOT',
    fakeBtn: 'REBOOT NOW'
  },
  {
    title: 'RAM 99.4% SATURATED',
    msg: 'UNCLOSED DOCKER CONTAINERS DETECTED ON RACK NODE 04.',
    sub: 'MEM_OOM_KILLER_WARN',
    fakeBtn: 'IGNORE WARNING'
  },
  {
    title: 'SSL CERTIFICATE EXPIRED',
    msg: 'BINUSMAYA GATEWAY HANDSHAKE REJECTED BY UPSTREAM PROXY.',
    sub: 'TLS_CERT_REVOKED',
    fakeBtn: 'BYPASS SSL'
  }
];

export const state = {
  running: false,
  paused: false,
  levelKey: '1',
  config: LEVEL_CONFIGS['1'],
  elapsed: 0,
  timeLeft: 60,
  phase: 1,

  // Core Interconnected Simulation Metrics
  health: 100.0,
  energy: 100.0,
  networkStability: 100.0,
  workload: 35.0,
  memoryUsage: 42.0,
  processingEfficiency: 100.0,
  threatLevel: 0.0,

  // Live NOC Waveform History Buffers
  telemetryHistory: {
    sampleTimer: 0,
    throughputGbps: [4.8, 4.9, 4.7, 5.0, 4.8, 4.9, 5.1, 4.8],
    tempHistory: [38, 38, 39, 38, 39, 40, 39, 38],
    latencyMs: 12,
    inGbps: 4.8,
    outGbps: 4.7
  },

  // 3D Multi-Monitor KVM Workstation Display State
  workstation: {
    focusedWing: 'center',
    leftModule: 'cables',
    rightModule: 'algo',
    cameraOverview: false
  },

  // Scoring & Progression Metrics
  score: 0,
  combo: 1,
  maxCombo: 1,
  incidentsResolved: 0,
  incorrectDecisions: 0,
  routingAttempts: 0,
  routingSuccesses: 0,
  securityAttempts: 0,
  securitySuccesses: 0,
  falsePositives: 0,
  scoreSaved: false,
  unlockedMissions: ['1', '2', '3', '4', '5', 'endless'],
  achievements: [],

  // Timers & Loop Synchronization
  lastTimestamp: 0,
  rafId: null,
  faultCooldown: 3.0,
  alarmBeepCooldown: 0,
  shortCircuitTimer: 0,

  // Damage Balancing, Cooldowns, Recovery & Adaptive Difficulty State
  balance: {
    graceTimer: 0,
    windowTimer: 0,
    windowDamage: 0,
    overheatDotTimer: 0,
    cableDotTimer: 0,
    blackoutDotTimer: 0,
    degradedDotTimer: 0,
    wasOverheated: false,
    networkNeedsStabilization: false,
    emergencyRepairsLeft: 3,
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
  },

  cables: {
    targetSlots: [],
    connections: { red: true, blue: true, yellow: true, green: true },
    misconfiguredTo: { red: null, blue: null, yellow: null, green: null },
    priorityColor: null,
    priorityTimer: 0,
    repairsRemaining: null,
    selectedSource: null,
    draggingSource: null,
    dragMouseX: 0,
    dragMouseY: 0,
    sparkTick: 0
  },

  thermal: {
    temp: 38.0,
    coolingMode: 'MOD',
    rpm: 2400,
    angle: 0,
    jammed: false,
    jammedTimer: 0,
    nextJamCooldown: 9.0
  },

  flowchart: {
    edges: [],
    ifGateCorrect: true,
    conditionMode: 'CRC_VALID',
    requiredBranch: 'A',
    packets: [],
    packetSpawnTimer: 1.5,
    packetsDelivered: 0,
    packetsQuarantined: 0,
    packetsLost: 0,
    faultCooldown: 5.0
  },

  algo: {
    active: false,
    frozenTimer: 0,
    challenge: null,
    slots: [null, null, null],
    pool: [],
    nextSpawnCooldown: 4.0,
    damageTick: 0
  },

  terminal: {
    active: false,
    packet: null,
    word: '',
    typed: '',
    timeLeft: 0,
    maxTime: 11,
    firewallRuleIdx: 0,
    nextSpawnCooldown: 4.5,
    errorFlashTimer: 0
  },

  popups: {
    list: [],
    nextId: 1,
    nextSpawnCooldown: 7.5
  },

  genset: {
    blackout: false,
    nextOutageCooldown: 15.0
  },

  hacker: {
    active: false,
    encryption: 0,
    encryptionSpeed: 10.8,
    nodes: [],
    nextNodeId: 1,
    outbreaksTriggered: 0,
    nextOutbreakCooldown: 14.0,
    heavyGlitchTimer: 0
  }
};
