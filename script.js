/* ============================================================================
   SERVER DOWN! — CORE GAME SYSTEM & CENTRALIZED SERVER SIMULATION ENGINE
   Architecture:
   1. Procedural Web Audio Synthesizer (sfx)
   2. Mission Definitions & Progression Database (Levels 01–05 + Endless)
   3. Centralized Simulation State (state) & Deterministic Cause-and-Effect Rules
   4. Module 1: Patch Bay 4:8 Routing (Basic, Damaged, Misconfigured, Priority, Restricted)
   5. Module 2: Core Thermal & Turbine Resource Management (OFF/ECO/MOD/MAX, Energy, Workload)
   6. Module 3: Data Pipeline Flowchart Logic & Packet Validation (CRC, Malicious Quarantine, Optimization)
   7. Module 4: Logic Patcher Debugging Challenges (Tiers 1–5 Solvable Code Reasoning)
   8. Module 5: DDoS Shell Defense & Firewall Traffic Filtering (Normal vs Suspicious, False Positives)
   9. Module 6–8: OS Pop-up Troll Spam, Genset Grid Blackout, Hacker Virus Outbreak
   10. Comprehensive Scoring, Mission Ratings (S/A/B/C), Achievements & Testable API
============================================================================ */

(() => {
  'use strict';

  // ==========================================================================
  // 1. PROCEDURAL WEB AUDIO SYNTHESIZER (100% Web Audio API)
  // ==========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    init() {
      if (typeof window === 'undefined') return;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    playClick(freq = 820) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.045);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    playKeyType() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1150 + Math.random() * 220, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    }

    playFanWhoosh(rpmRatio = 0.5) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const baseFreq = 140 + rpmRatio * 180;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.35, now + 0.07);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }

    playShortCircuit() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.35;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.32, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);

      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(55, now + 0.35);

      oscGain.gain.setValueAtTime(0.24, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }

    playErrorBuzzer() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.setValueAtTime(125, now + 0.09);

      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    playPopupPing() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.setValueAtTime(980, now + 0.055);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    playSuccessChime(pitchBoost = 1) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [523.25 * pitchBoost, 659.25 * pitchBoost, 783.99 * pitchBoost];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(Math.min(freq, 2400), now + idx * 0.045);

        gain.gain.setValueAtTime(0.15, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.14);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.15);
      });
    }

    playPacketDelivered() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.08);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    }

    playCriticalAlarm() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.linearRampToValueAtTime(420, now + 0.18);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    playCyberIntrusionAlarm() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const freqs = [880, 440, 960, 480];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + idx * 0.075);

        gain.gain.setValueAtTime(0.18, now + idx * 0.075);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.07);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.075);
        osc.stop(now + idx * 0.075 + 0.072);
      });
    }

    playVirusZap() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1480, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.085);

      gain.gain.setValueAtTime(0.17, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    }

    playPowerDown() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.55);

      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    }

    playVictoryFanfare() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const melody = [523.25, 659.25, 783.99, 1046.5];
      melody.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        gain.gain.setValueAtTime(0.2, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.3);
      });
    }

    playGameOverFanfare() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [392.0, 349.23, 311.13, 261.63];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.18, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.32);
      });
    }
  }

  const sfx = new SoundEngine();

  // ==========================================================================
  // 2. CENTRALIZED BALANCING CONFIGURATION & MISSION DEFINITIONS
  // ==========================================================================
  const BALANCE_CONFIG = {
    // Proportional Immediate Damage Categories (Single mistakes never cause sudden death)
    damage: {
      minorRoutingError: 3.0,        // 2–4% target: wrong color or AUX port
      restrictedRoutingError: 4.0,   // 2–4% target: restricted port violation
      incorrectLogicalDecision: 4.0, // 3–5% target: algorithm trap, jammed fan click, false positive, pipeline drop
      maliciousPacketBypass: 6.5,    // 5–8% target: DDoS breach or malicious pipeline packet entering PROCESS
      criticalSystemFailure: 10.0    // 8–12% target: Ransomware 100% encryption
    },

    // Periodic Damage-Over-Time (DoT) Intervals & Amounts (Never continuous frame-by-frame drain)
    dot: {
      overheatInterval: 2.0,         // Every 2.0 seconds above 82°C
      overheatDamage: 1.8,           // 1–3% per interval
      cableSeveredInterval: 3.5,     // Every 3.5 seconds while cables remain severed
      cableSeveredDamagePerPort: 0.8,// Gentle pressure per severed cable
      blackoutInterval: 2.5,         // Every 2.5 seconds during main grid blackout
      blackoutDamage: 1.5,
      systemDegradedInterval: 3.0,   // Every 3.0 seconds when Net Stability < 25% or Threat > 85%
      systemDegradedDamage: 1.5
    },

    // Cooldowns, Grace Periods & Anti-Stacking Protection
    protection: {
      gracePeriodSeconds: 1.6,       // Short grace period after immediate damage (50% reduction to secondary hits)
      graceReductionFactor: 0.45,
      maxDamageWindowSeconds: 3.0,   // Rolling 3-second window cap
      maxDamagePerWindow: 14.0,      // Prevents multiple simultaneous events from stacking >14% in 3s
      criticalWarningGrace: 2.5      // Extra warning buffer when integrity drops below 15%
    },

    // Server Recovery System Parameters
    recovery: {
      passiveSolveHeal: 2.5,         // Integrity restored per clean task resolution
      comboBonusHeal: 1.2,           // Additional heal on x3+ combo
      emergencyRepairCharges: 3,     // Limited manual repairs per mission [E]
      emergencyRepairHeal: 18.0,     // Restores +18% Server Integrity
      emergencyRepairEnergyCost: 22.0, // Costs 22% Energy Reserves
      emergencyRepairCooldown: 8.0,  // 8s cooldown between manual repairs
      thermalRecoveryBonus: 2.5,     // Restored when cooling from >80°C back below 65°C
      networkStabilizationBonus: 3.5,// Restored when all 4 cables + pipeline links are restored
      lastStandShieldHeal: 12.0,     // One-time Emergency System Reboot when hitting 0% with >=25% Energy
      lastStandEnergyCost: 25.0
    },

    // Adaptive Difficulty Parameters (Assists struggling players, adds bonus goals for skilled players)
    adaptive: {
      enabled: true,
      minMultiplier: 0.72,           // Struggling players get slower fault cadence & clearer hints
      maxMultiplier: 1.15            // Skilled players get slightly faster cadence & bonus score objectives (NEVER extra damage)
    }
  };

  const LEVEL_CONFIGS = {
    '1': {
      id: '1',
      code: 'LVL 01',
      name: 'LVL 01 // INITIALIZATION',
      briefing: 'BRIEFING: Learn protocol routing, maintain CPU temperature via cooling modes, and validate pipeline data.',
      duration: 60,
      isEndless: false,
      damageScale: 0.75,             // Very forgiving for learning core mechanics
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
      damageScale: 0.85,             // Moderate penalties, allows mistakes and recovery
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
      damageScale: 0.95,             // Interconnected system failures, fair moderate damage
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
      damageScale: 1.0,              // Standard proportional damage, complexity comes from resource trade-offs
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
      damageScale: 1.0,              // Never inflates damage; difficulty comes from recovering simultaneous faults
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

  // Patch Bay Source Ports with Protocol & Packet Type Identifiers
  const CABLE_COLORS = [
    { id: 'red', label: 'A-01', proto: 'AUTH', pktType: 'SEC', hex: '#EF4444', name: 'RED' },
    { id: 'blue', label: 'B-02', proto: 'DATA', pktType: 'STREAM', hex: '#38BDF8', name: 'BLUE' },
    { id: 'yellow', label: 'C-03', proto: 'SYNC', pktType: 'CTRL', hex: '#F59E0B', name: 'AMBER' },
    { id: 'green', label: 'D-04', proto: 'REPL', pktType: 'BULK', hex: '#22C55E', name: 'GREEN' }
  ];

  // Cooling Power Level Profiles (Thermal Resource Management)
  const COOLING_PROFILES = {
    OFF: { label: 'OFF', coolingRate: -0.3, energyDelta: +2.8, targetRpm: 800 },
    ECO: { label: 'ECO', coolingRate: 1.15, energyDelta: +0.9, targetRpm: 1900 },
    MOD: { label: 'MOD', coolingRate: 2.35, energyDelta: -0.75, targetRpm: 3400 },
    MAX: { label: 'MAX', coolingRate: 4.4, energyDelta: -2.6, targetRpm: 5600 }
  };

  // Tiered Programming & Logic Debugging Challenges (Tiers 1 to 5)
  const ALGO_CHALLENGES_BY_TIER = {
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

  // Simulated Incoming Traffic Signatures for DDoS Shell Defense (Normal vs Suspicious)
  const TRAFFIC_PACKETS = [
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

  const FIREWALL_RULES = [
    { id: 'STD', label: 'RULE:STD', filterBonus: 1.0, energyDrain: 0.0, falsePosRisk: 0 },
    { id: 'STRICT', label: 'RULE:STRICT', filterBonus: 0.75, energyDrain: 0.45, falsePosRisk: 0.15 },
    { id: 'ADAPT', label: 'RULE:ADAPT', filterBonus: 0.85, energyDrain: 0.25, falsePosRisk: 0 }
  ];

  const VIRUS_SIGNATURES = [
    { name: 'TROJAN.EXE', hex: '0x7F9A_INJECT' },
    { name: 'ROOTKIT_04', hex: '0xDEAD_KERNEL' },
    { name: 'WORM_INJECT', hex: '0xC001_SPREAD' },
    { name: 'RANSOM_LOCK', hex: '0xBAD0_CIPHER' },
    { name: 'KEYLOG_DAEMON', hex: '0x99F1_HOOK' },
    { name: 'BOTNET_BEACON', hex: '0x44A2_SYNFLD' }
  ];

  const POPUP_TEMPLATES = [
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

  const LEADERBOARD_KEY = 'server_down_noc_leaderboard_v1';
  const PROGRESSION_KEY = 'server_down_noc_progression_v2';

  // ==========================================================================
  // 3. CENTRALIZED GAME SIMULATION STATE
  // ==========================================================================
  const state = {
    running: false,
    paused: false,
    levelKey: '1',
    config: LEVEL_CONFIGS['1'],
    elapsed: 0,
    timeLeft: 60,
    phase: 1, // 1: Adaptasi (0-20s), 2: Sibuk (20-40s), 3: Panic Mode (40-60s)

    // Core Interconnected Simulation Metrics
    health: 100.0,            // Server Integrity (0 - 100%)
    energy: 100.0,            // Energy Reserves (0 - 100%)
    networkStability: 100.0,  // Network Stability (0 - 100%)
    workload: 35.0,           // Processing Workload (0 - 100%)
    memoryUsage: 42.0,        // Memory Allocation (0 - 100%)
    processingEfficiency: 100.0, // CPU Processing Efficiency (reduced by overheat or low energy)
    threatLevel: 0.0,         // Security Threat Level (0 - 100%)

    // Live NOC Waveform History Buffers (For Real-Time SVG Sparklines)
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
      focusedWing: 'center',   // 'left' | 'center' | 'right'
      leftModule: 'cables',    // 'cables' | 'thermal'
      rightModule: 'algo'      // 'algo' | 'terminal'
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

    // Module 1: Patch Bay 4:8 Routing State
    cables: {
      targetSlots: [],
      // connection state per color: 'linked' | 'broken' | 'misconfigured'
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

    // Module 2: Core Thermal & Turbine Resource Management
    thermal: {
      temp: 38.0,
      coolingMode: 'MOD', // 'OFF' | 'ECO' | 'MOD' | 'MAX'
      rpm: 2400,
      angle: 0,
      jammed: false,
      jammedTimer: 0,
      nextJamCooldown: 9.0
    },

    // Module 3: Data Pipeline Flowchart & Packet Validation
    flowchart: {
      edges: [],
      ifGateCorrect: true,
      conditionMode: 'CRC_VALID', // 'CRC_VALID' | 'INVERTED_BUG'
      requiredBranch: 'A',        // 'A' (Primary) | 'B' (Optimized Failover)
      packets: [],
      packetSpawnTimer: 1.5,
      packetsDelivered: 0,
      packetsQuarantined: 0,
      packetsLost: 0,
      faultCooldown: 5.0
    },

    // Module 4: Logic Patcher Debugging State
    algo: {
      active: false,
      frozenTimer: 0,
      challenge: null,
      slots: [null, null, null],
      pool: [],
      nextSpawnCooldown: 4.0,
      damageTick: 0
    },

    // Module 5: DDoS Shell Defense & Firewall State
    terminal: {
      active: false,
      packet: null,
      word: '',
      typed: '',
      timeLeft: 0,
      maxTime: 11,
      firewallRuleIdx: 0, // 0: STD, 1: STRICT, 2: ADAPT
      nextSpawnCooldown: 4.5,
      errorFlashTimer: 0
    },

    // Module 6: OS Pop-up Spam & Troll State
    popups: {
      list: [],
      nextId: 1,
      nextSpawnCooldown: 7.5
    },

    // Module 7: Genset Blackout State
    genset: {
      blackout: false,
      nextOutageCooldown: 15.0
    },

    // Module 8: Hacker Intrusion & Virus Outbreak State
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

  // ==========================================================================
  // 4. DOM ELEMENT REFERENCES
  // ==========================================================================
  const dom = {
    appRoot: document.getElementById('app-root'),
    panicVignette: document.getElementById('panic-vignette'),
    shortcircuitOverlay: document.getElementById('shortcircuit-overlay'),
    powerOutageLayer: document.getElementById('power-outage-layer'),

    // Top HUD
    hudMainLed: document.getElementById('hud-main-led'),
    hudPhaseBadge: document.getElementById('hud-phase-badge'),
    hudIncidentCount: document.getElementById('hud-incident-count'),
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

  // ==========================================================================
  // 5. UTILITY, TELEMETRY & CENTRALIZED SIMULATION CAUSE-AND-EFFECT
  // ==========================================================================
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTimeMMSS(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function setLedColor(el, color) {
    if (!el) return;
    el.classList.remove('led-green', 'led-amber', 'led-red');
    el.classList.add(`led-${color}`);
  }

  function setBadgeState(el, text, level) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove('status-ok', 'status-warn', 'status-crit');
    el.classList.add(`status-${level}`);
  }

  function pushTickerLog(message, severity = 'info') {
    if (!dom.statusTickerFeed) return;
    const timestamp = formatTimeMMSS(state.config.isEndless ? state.elapsed : state.timeLeft);
    dom.statusTickerFeed.innerHTML = '';
    const span = document.createElement('span');
    span.className = `ticker-entry ticker-${severity}`;
    span.textContent = `[${timestamp}] ${message}`;
    dom.statusTickerFeed.appendChild(span);

    if (severity === 'crit') {
      setLedColor(dom.tickerLed, 'red');
    } else if (severity === 'warn') {
      setLedColor(dom.tickerLed, 'amber');
    } else {
      setLedColor(dom.tickerLed, 'green');
    }
  }

  function triggerScreenShake() {
    if (!dom.appRoot) return;
    dom.appRoot.classList.remove('shake-hard');
    void dom.appRoot.offsetWidth;
    dom.appRoot.classList.add('shake-hard');
    setTimeout(() => {
      dom.appRoot.classList.remove('shake-hard');
    }, 450);
  }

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

    // Meaningful Recovery on Good Decisions: Passive integrity heal + combo bonus heal
    const healAmount =
      BALANCE_CONFIG.recovery.passiveSolveHeal +
      (state.combo >= 3 ? BALANCE_CONFIG.recovery.comboBonusHeal : 0);
    state.health = clamp(state.health + healAmount, 0, 100);

    // Check Network Stabilization Recovery Bonus (when all 4 cables and pipeline links are healthy)
    checkNetworkStabilizationRecovery();

    // Update Adaptive Difficulty slightly upward on consistent success (never increases damage)
    if (BALANCE_CONFIG.adaptive.enabled) {
      state.balance.adaptiveMultiplier = clamp(
        state.balance.adaptiveMultiplier + 0.025,
        BALANCE_CONFIG.adaptive.minMultiplier,
        BALANCE_CONFIG.adaptive.maxMultiplier
      );
      if (state.combo >= 5 && !state.balance.bonusObjectiveActive && !state.balance.bonusObjectiveCompleted) {
        state.balance.bonusObjectiveActive = true;
      } else if (state.balance.bonusObjectiveActive && state.combo >= 6) {
        state.balance.bonusObjectiveActive = false;
        state.balance.bonusObjectiveCompleted = true;
        state.score += 300;
        state.energy = clamp(state.energy + 15, 0, 100);
      }
    }

    if (labelMessage) {
      pushTickerLog(`${labelMessage} (+${gained} PTS // +${healAmount.toFixed(1)}% INT // x${state.combo})`, 'ok');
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

  // Manual Emergency Repair Mechanic [E] (Costs Energy Reserves to Restore Server Integrity)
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
    if (BALANCE_CONFIG.adaptive.enabled) {
      state.balance.adaptiveMultiplier = clamp(
        state.balance.adaptiveMultiplier - 0.06,
        BALANCE_CONFIG.adaptive.minMultiplier,
        BALANCE_CONFIG.adaptive.maxMultiplier
      );
    }
    applyHealthPenalty(healthPenalty, reasonMessage, { category, isDoT: false });
  }

  // Proportional Damage Handler with Grace Period, Rolling Window Cap, & Last-Stand Reboot
  function applyHealthPenalty(amount, reasonMessage, options = {}) {
    const category = options.category || 'logic';
    const isDoT = Boolean(options.isDoT);
    const bypassGrace = Boolean(options.bypassGrace);

    // 1. Apply Mission Difficulty Scale (Level 1 is 0.75x, Level 2 is 0.85x, etc.)
    const levelScale = state.config.damageScale || 1.0;
    let effectiveDamage = amount * levelScale;

    // 2. Apply Adaptive Difficulty Protection when player is struggling (<35% integrity)
    if (BALANCE_CONFIG.adaptive.enabled && state.health < 35) {
      effectiveDamage *= 0.78;
    }

    // 3. Apply Grace Period Mitigation for Immediate Damage
    if (!isDoT && !bypassGrace && state.balance.graceTimer > 0) {
      effectiveDamage *= BALANCE_CONFIG.protection.graceReductionFactor;
    }

    // 4. Rolling 3-Second Anti-Stacking Damage Cap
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

    // 5. Fair Warning Signal when entering Critical Integrity (<20%)
    if (state.health > 0 && state.health < 20 && !isDoT) {
      pushTickerLog(
        `${reasonMessage || '[CRITICAL WARNING]'} — INTEGRITY CRITICAL (${state.health.toFixed(1)}%)! PRESS [E] FOR EMERGENCY REPAIR`,
        'crit'
      );
    } else if (reasonMessage) {
      pushTickerLog(reasonMessage, 'crit');
    }

    // 6. Emergency System Auto-Reboot (Last-Stand Shield):
    // If health hits 0% for the first time and player has >= 25% Energy Reserves, auto-reboot to 12% Integrity!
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

  // Centralized Cause-and-Effect Simulation Step (Uses Periodic DoT Intervals instead of rapid frame drain)
  function stepCentralSimulation(dt) {
    // Update Damage Grace Period & Rolling Anti-Stacking Window timers
    if (state.balance.graceTimer > 0) {
      state.balance.graceTimer = Math.max(0, state.balance.graceTimer - dt);
    }
    if (state.balance.emergencyRepairCooldown > 0) {
      state.balance.emergencyRepairCooldown = Math.max(0, state.balance.emergencyRepairCooldown - dt);
    }
    state.balance.windowTimer += dt;
    if (state.balance.windowTimer >= BALANCE_CONFIG.protection.maxDamageWindowSeconds) {
      state.balance.windowTimer = 0;
      state.balance.windowDamage = 0;
    }

    // 1. Calculate unlinked/misconfigured cable count
    const unlinkedCables = Object.keys(state.cables.connections).filter(
      (c) => !state.cables.connections[c] || state.cables.misconfiguredTo[c] !== null
    ).length;

    // 2. Network Stability is driven by Patch Bay connections, Flowchart health, and DDoS threat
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

    // 3. Processing Workload is driven by mission baseline, active algorithm bugs, popups, and network retries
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

    // 4. Security Threat Level increases from active DDoS attacks, hacker outbreaks, or bypassed packets
    const threatRise =
      (state.terminal.active && state.terminal.packet && state.terminal.packet.isThreat ? 2.6 : 0) +
      (state.hacker.active ? 4.2 : 0);
    const threatDecay = !state.terminal.active && !state.hacker.active ? 3.5 : 0;
    state.threatLevel = clamp(state.threatLevel + (threatRise - threatDecay) * dt, 0, 100);

    // 5. Processing Efficiency drops when CPU Overheats (>75°C) or Energy Reserves are depleted (<15%)
    let eff = 100;
    if (state.thermal.temp > 75) {
      eff -= (state.thermal.temp - 75) * 2.0;
    }
    if (state.energy < 20) {
      eff -= (20 - state.energy) * 1.5;
    }
    if (state.genset.blackout) {
      eff -= 20;
    }
    state.processingEfficiency = clamp(eff, 25, 100);

    // 6. Periodic Degraded Network / Threat DoT (Every 3.0s only when severely neglected, avoiding duplicate stacking)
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

    // 7. Compute Realistic NOC Telemetry (Memory Allocation, Throughput Gbps, Latency, & Sparklines)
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
  // 6. MODULE 1: PATCH BAY 4:8 ROUTING (5 CHALLENGE TYPES & VALIDATION)
  // ==========================================================================
  const SOURCE_Y_COORDS = [32, 85, 139, 192];
  const TARGET_Y_COORDS = [16, 44, 72, 100, 127, 155, 183, 210];

  function createShuffledTargetSlots() {
    const pool = ['red', 'blue', 'yellow', 'green', 'aux', 'aux', 'aux', 'aux'];
    const shuffled = shuffleArray(pool);
    return shuffled.map((type, idx) => {
      // In 'restricted' mode (Level 4/5/Endless), 2 AUX ports become RESTRICTED firewall ports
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

  function initPatchBay() {
    state.cables.targetSlots = createShuffledTargetSlots();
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

    // Left Column: 4 Source Input sockets with Port ID + Protocol Tag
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

    // Right Column: 8 Target Output sockets (P-01 to P-08)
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

    // Challenge Type C: Misconfigured routing (in Level 2+)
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

    // Challenge Type B & D: Damaged routing + Priority routing flag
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

    // Check priority routing rule: if another port has HIGH PRIORITY, warn if player ignores it
    const hasOtherPriority =
      state.cables.priorityColor &&
      state.cables.priorityColor !== sourceColor &&
      !state.cables.connections[state.cables.priorityColor];

    if (sourceColor === targetColor) {
      if (!state.cables.connections[sourceColor] || state.cables.misconfiguredTo[sourceColor] !== null) {
        // Consume repair budget if limited in Mission 4 / 5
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

        // Network stability & workload improvement in centralized simulation
        state.networkStability = clamp(state.networkStability + 12, 0, 100);
        state.workload = clamp(state.workload - 5, 10, 100);

        let bonusPts = 125;
        if (state.cables.priorityColor === sourceColor) {
          bonusPts = 190; // Priority objective bonus
          state.cables.priorityColor = null;
          state.cables.priorityTimer = 0;
        } else if (hasOtherPriority) {
          bonusPts = 80; // Lower score for fixing non-priority cable first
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
      // Incorrect connection penalty -> Short-circuit blackout + network stability drop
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

    // Proportional Damage: 3.0% for minor routing error, 4.0% for restricted port violation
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
      const y1 = SOURCE_Y_COORDS[srcIdx];
      const targetSlot = state.cables.targetSlots.find((s) => s.color === c.id);
      const targetIdx = targetSlot ? targetSlot.slotIndex : srcIdx * 2;
      const y2 = TARGET_Y_COORDS[targetIdx];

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
        // Misconfigured cable connected to wrong destination port (dashed warning line)
        const wrongY2 = TARGET_Y_COORDS[misIdx] || y2;
        const misD = `M 4 ${y1} C 130 ${y1}, 190 ${wrongY2}, 316 ${wrongY2}`;
        const misPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        misPath.setAttribute('d', misD);
        misPath.setAttribute('class', 'cable-bezier-broken');
        misPath.setAttribute('stroke', '#EF4444');
        dom.cablePathsLayer.appendChild(misPath);
      } else {
        // Dangling severed cable stub + animated electric sparks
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
      const y1 = SOURCE_Y_COORDS[srcIdx];
      const mx = state.cables.dragMouseX;
      const my = state.cables.dragMouseY;
      dom.cableDragLine.setAttribute('d', `M 4 ${y1} C 110 ${y1}, ${mx - 60} ${my}, ${mx} ${my}`);
      dom.cableDragLine.classList.remove('hidden');
    } else if (dom.cableDragLine) {
      dom.cableDragLine.classList.add('hidden');
    }

    if (linkedCount === 4) {
      setLedColor(dom.ledCables, 'green');
      setBadgeState(dom.badgeCables, '4/4 LINKED', 'ok');
      dom.panelCables.classList.remove('panel-alert');
    } else {
      setLedColor(dom.ledCables, 'red');
      setBadgeState(dom.badgeCables, `${linkedCount}/4 LINKED`, 'crit');
      dom.panelCables.classList.add('panel-alert');
    }
  }

  // ==========================================================================
  // 7. MODULE 2: CORE THERMAL & TURBINE — RESOURCE & ENERGY MANAGEMENT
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
      `[THERMAL] COOLING POWER SET TO [${prof.label}] (ENERGY RATE: ${prof.energyDelta >= 0 ? '+' : ''}${prof.energyDelta}/s)`,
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

    // Clicking while JAMMED increases temperature +5°C and applies proportional 3% logical decision penalty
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

    // Surge cooling consumes 4.0% Energy Reserve to immediately drop temperature by 4.5°C
    if (state.energy < 4.0) {
      sfx.playErrorBuzzer();
      pushTickerLog('[WARN] INSUFFICIENT ENERGY RESERVES (<4%) FOR SURGE COOLING!', 'warn');
      return;
    }

    if (state.thermal.temp < 42) {
      state.balance.energyWasted += 4.0;
    }
    state.energy = clamp(state.energy - 4.0, 0, 100);
    state.thermal.temp = clamp(state.thermal.temp - 4.5, 35, 100);
    state.thermal.rpm = clamp(state.thermal.rpm + 750, 800, 6400);
    sfx.playFanWhoosh((state.thermal.rpm - 800) / 5600);

    // Check Thermal Recovery Bonus when cooling from overheat back below 65°C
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
    pushTickerLog('[WARN] COOLING TURBINE JAMMED (0.8s) — WAIT OR PULL UNJAM LEVER!', 'warn');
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

    // If energy hits 0, force cooling mode to ECO so turbine cannot draw MAX power
    if (state.energy <= 1 && (state.thermal.coolingMode === 'MAX' || state.thermal.coolingMode === 'MOD')) {
      setCoolingMode('OFF');
      pushTickerLog('[CRITICAL] ENERGY RESERVES DEPLETED — COOLING TURBINE DROPPED TO [OFF]', 'crit');
    }

    const prof = COOLING_PROFILES[state.thermal.coolingMode] || COOLING_PROFILES.MOD;
    const fwRule = FIREWALL_RULES[state.terminal.firewallRuleIdx] || FIREWALL_RULES[0];

    // Energy Reserve balance: Cooling mode delta - firewall rule drain - blackout drain
    const blackoutDrain = state.genset.blackout ? -2.2 : 0;
    const netEnergyRate = prof.energyDelta - fwRule.energyDrain + blackoutDrain;
    state.energy = clamp(state.energy + netEnergyRate * dt, 0, 100);

    // Workload-dependent heat generation: higher CPU workload generates more heat
    const workloadHeatFactor = 0.65 + (state.workload / 100) * 1.15;
    const phaseMultiplier = state.phase === 1 ? 1.0 : state.phase === 2 ? 1.22 : 1.48;
    const heatGenerated = state.config.baseHeatRate * workloadHeatFactor * phaseMultiplier;
    const effectiveCooling = state.thermal.jammed ? 0 : prof.coolingRate;

    state.thermal.temp = clamp(state.thermal.temp + (heatGenerated - effectiveCooling) * dt, 35, 100);

    // Smooth RPM interpolation toward cooling profile target RPM
    const targetRpm = state.thermal.jammed ? 0 : prof.targetRpm;
    state.thermal.rpm = clamp(
      state.thermal.rpm + (targetRpm - state.thermal.rpm) * Math.min(1, dt * 4.5),
      0,
      6400
    );

    if (!state.thermal.jammed && dom.fanBladesGroup) {
      const degPerSec = (state.thermal.rpm / 60) * 32;
      state.thermal.angle = (state.thermal.angle + degPerSec * dt) % 360;
      dom.fanBladesGroup.setAttribute('transform', `rotate(${state.thermal.angle.toFixed(1)} 60 60)`);
    }

    // Track wasted energy when running MAX cooling at already-low temperatures (<42°C)
    if (state.thermal.coolingMode === 'MAX' && state.thermal.temp < 42) {
      state.balance.energyWasted += Math.abs(prof.energyDelta) * dt;
    }

    // Thermal Recovery Check: When server cools from overheat (>80°C) back down to safe zone (<=65°C)
    if (state.balance.wasOverheated && state.thermal.temp <= 65.0) {
      state.balance.wasOverheated = false;
      state.balance.recoveriesUsed += 1;
      state.health = clamp(state.health + BALANCE_CONFIG.recovery.thermalRecoveryBonus, 0, 100);
      pushTickerLog(
        `[THERMAL RECOVERY] CORE STABILIZED BELOW 65°C (+${BALANCE_CONFIG.recovery.thermalRecoveryBonus}% INTEGRITY RESTORED)`,
        'ok'
      );
    }

    // Overheating (>80°C) applies gradual periodic damage (1.8% per 2.0s interval) instead of rapid continuous drain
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
      setLedColor(dom.ledThermal, 'red');
      setBadgeState(dom.badgeThermal, 'OVERHEAT >80°C', 'crit');
      dom.panelThermal.classList.add('panel-alert');
      dom.panelThermal.classList.remove('panel-warn');
    } else if (t >= 66 || state.thermal.jammed) {
      dom.thermalTempDigits.classList.add('temp-warn');
      dom.thermalBarFill.classList.add('fill-warn');
      setLedColor(dom.ledThermal, 'amber');
      setBadgeState(
        dom.badgeThermal,
        state.thermal.jammed ? 'TURBINE JAMMED' : `LOAD ${Math.round(state.workload)}%`,
        'warn'
      );
      dom.panelThermal.classList.add('panel-warn');
      dom.panelThermal.classList.remove('panel-alert');
    } else {
      setLedColor(dom.ledThermal, 'green');
      setBadgeState(dom.badgeThermal, `NOMINAL (${state.thermal.coolingMode})`, 'ok');
      dom.panelThermal.classList.remove('panel-alert', 'panel-warn');
    }

    dom.fanJammedBanner.classList.toggle('hidden', !state.thermal.jammed);
    dom.btnFanPulse.classList.toggle('fan-jammed-btn', state.thermal.jammed);
  }

  // ==========================================================================
  // 8. MODULE 3: DATA PIPELINE FLOWCHART — LOGIC, QUARANTINE & OPTIMIZATION
  // ==========================================================================
  function getFlowchartTopology() {
    const branched = state.config.flowchartBranched;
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

    // Branched IF/ELSE Topology with Load Optimization (Cluster A vs Cluster B)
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

  function initFlowchart() {
    const topo = getFlowchartTopology();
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
        : 'MODE: CRC VALIDATION + QUARANTINE GATE';
    }
    if (dom.flowchartPacketStat) {
      dom.flowchartPacketStat.textContent = 'OK: 0 | QUAR: 0';
    }

    renderFlowchartSVG();
  }

  function triggerFlowchartFault() {
    const breakableEdges = state.flowchart.edges.filter((e) => {
      if (!e.canBreak || e.broken) return false;
      if (state.config.flowchartBranched && e.branch && e.branch !== state.flowchart.requiredBranch) {
        return false;
      }
      return true;
    });

    // Challenge Category 2: Incorrect IF Condition / Inverted Gate
    if (state.flowchart.ifGateCorrect && Math.random() < 0.45) {
      state.flowchart.ifGateCorrect = false;
      state.flowchart.conditionMode = 'INVERTED_BUG';
      sfx.playPopupPing();
      pushTickerLog(
        '[ALERT] PIPELINE CONDITION CORRUPTED (IF CRC!=OK) — CLICK DIAMOND NODE TO FIX LOGIC',
        'warn'
      );
      renderFlowchartSVG();
      return true;
    }

    // Challenge Category 1: Repair Broken Links
    if (breakableEdges.length > 0) {
      const pick = breakableEdges[Math.floor(Math.random() * breakableEdges.length)];
      pick.broken = true;
      sfx.playPopupPing();
      pushTickerLog(`[ALERT] PIPELINE LINK ${pick.from} -> ${pick.to} SEVERED`, 'warn');
      renderFlowchartSVG();
      return true;
    }

    return false;
  }

  // Challenge Category 3 & 4: Spawn Valid Data Packets OR Malicious Corrupt Packets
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

    // Packet processing speed scales with CPU processing efficiency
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
          `[DATA LOSS] PACKET DROPPED ON SEVERED LINK (${edge.from} -> ${edge.to}) (-${BALANCE_CONFIG.damage.minorRoutingError}% INT)`,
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
          // Arrived at IF DECISION NODE:
          // Valid packets need TRUE branch; Malicious packets should be routed to QUARANTINE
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
          // Arrived at QUARANTINE Sink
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
            // Malicious packet allowed into PROCESS node -> Proportional 6.5% Security Breach damage
            sfx.playErrorBuzzer();
            triggerScreenShake();
            state.threatLevel = clamp(state.threatLevel + 14, 0, 100);
            recordIncorrectDecision(
              BALANCE_CONFIG.damage.maliciousPacketBypass,
              `[SECURITY BREACH] MALICIOUS PACKET BYPASSED GATE INTO PROCESS NODE (-${BALANCE_CONFIG.damage.maliciousPacketBypass}% INT)!`,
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
          // Valid Packet delivered to END
          state.flowchart.packetsDelivered += 1;
          state.networkStability = clamp(state.networkStability + 4.5, 0, 100);
          state.score += Math.round(45 * state.combo);
          updateFlowchartStatChip();
          sfx.playPacketDelivered();

          // Challenge Category 5: Optimize processing path when cluster load shifts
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

  // Clicking CHECK node or malicious packet scrubs/quarantines in-flight malware packet
  function scrubInFlightMaliciousPacket() {
    const malIdx = state.flowchart.packets.findIndex((p) => p.malicious);
    if (malIdx !== -1) {
      state.flowchart.packets.splice(malIdx, 1);
      state.flowchart.packetsQuarantined += 1;
      state.threatLevel = clamp(state.threatLevel - 8, 0, 100);
      sfx.playVirusZap();
      addScore(110, '[OK] CORRUPT PIPELINE PACKET SCRUBBED AT CRC CHECK');
      updateFlowchartStatChip();
      renderFlowchartPackets();
      return true;
    }
    return false;
  }

  function renderFlowchartSVG() {
    if (!dom.fcEdgesLayer || !dom.fcNodesLayer) return;
    const topo = getFlowchartTopology();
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
            addScore(110, `[OK] PIPELINE LINK ${edge.from} -> ${edge.to} RECONNECTED`);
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
            addScore(110, `[OK] PIPELINE LINK ${edge.from} -> ${edge.to} RECONNECTED`);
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
            ? 'IF (CRC==OK) -> PROC'
            : 'BUG: IF (CRC!=OK) -> QUAR!';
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
            addScore(135, '[OK] PIPELINE CONDITIONAL LOGIC (IF CRC==OK) RESTORED');
          } else {
            // Allow intentional toggling to route malicious packet to QUARANTINE
            state.flowchart.ifGateCorrect = !state.flowchart.ifGateCorrect;
            sfx.playClick(740);
            pushTickerLog('[PIPELINE] IF GATE MANUALLY DIVERTED TO QUARANTINE SINK', 'info');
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
      setLedColor(dom.ledFlowchart, 'red');
      setBadgeState(dom.badgeFlowchart, 'LOGIC / LINK FAULT', 'crit');
      dom.panelFlowchart.classList.add('panel-alert');
    } else {
      setLedColor(dom.ledFlowchart, 'green');
      setBadgeState(dom.badgeFlowchart, 'PIPELINE NOMINAL', 'ok');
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
  // 9. MODULE 4: LOGIC PATCHER — TIERED DEBUGGING CHALLENGES (TIERS 1-5)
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

    const maxTier = state.config.algoTier || 1;
    const candidatePool = [];
    for (let t = 1; t <= maxTier; t++) {
      if (ALGO_CHALLENGES_BY_TIER[t]) {
        candidatePool.push(...ALGO_CHALLENGES_BY_TIER[t]);
      }
    }
    const tierList = ALGO_CHALLENGES_BY_TIER[maxTier] || candidatePool;
    const sourceList = Math.random() < 0.7 ? tierList : candidatePool;
    const template = sourceList[Math.floor(Math.random() * sourceList.length)];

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
      `[WARN] LOGIC BUG [TIER ${template.tier} // ${template.category}]: ${template.title}`,
      'warn'
    );
    renderAlgoPanel();
    return true;
  }

  function placeAlgoBlockInSlot(blockId, targetSlotIndex = null) {
    if (!state.running || state.paused || !state.algo.active || state.algo.frozenTimer > 0) return;

    const block = state.algo.pool.find((b) => b.id === blockId);
    if (!block || block.used) return;

    // Trap block execution -> 2s Kernel Freeze + +10°C Thermal Spike + Proportional 4% Logical Decision Penalty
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

        // Resolving logic bug reduces CPU workload and improves stability
        state.workload = clamp(state.workload - 16, 10, 100);
        state.networkStability = clamp(state.networkStability + 8, 0, 100);

        sfx.playSuccessChime(1.2);
        addScore(165 + tierBonus, `[OK] LOGIC PATCH VERIFIED: ${title}`);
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
      // Active logic bug increases CPU workload rather than double-draining integrity directly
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
      setLedColor(dom.ledAlgo, 'green');
      setBadgeState(dom.badgeAlgo, 'STANDBY', 'ok');
      dom.panelAlgo.classList.remove('panel-alert');
    } else {
      dom.algoTaskName.textContent = `[T${state.algo.challenge.tier}] ${state.algo.challenge.title}`;
      dom.algoTaskName.style.color = 'var(--amber-warn)';
      setLedColor(dom.ledAlgo, 'amber');
      setBadgeState(dom.badgeAlgo, state.algo.challenge.category, 'warn');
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
        contentEl.textContent = state.algo.active ? 'DROP / CLICK BLOCK' : '--';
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
  // 10. MODULE 5: DDOS SHELL DEFENSE — TRAFFIC INSPECTION & FIREWALL RULES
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
        <div class="term-line">[SYS] DPI FIREWALL LISTENING ON PORT 443 (POLICY: STD)...</div>
        <div class="term-line">[SYS] INSPECT PACKET: TYPE ACTION WORD OR CLICK [ALLOW / DROP]</div>
      `;
    }
    renderTerminalPanel();
  }

  function appendTerminalLog(text, type = '') {
    if (!dom.terminalLogLines) return;
    const div = document.createElement('div');
    div.className = `term-line ${type}`;
    div.textContent = text;
    dom.terminalLogLines.appendChild(div);
    while (dom.terminalLogLines.children.length > 3) {
      dom.terminalLogLines.removeChild(dom.terminalLogLines.children[0]);
    }
  }

  function cycleFirewallRule() {
    if (!state.running || state.paused) return;
    state.terminal.firewallRuleIdx = (state.terminal.firewallRuleIdx + 1) % FIREWALL_RULES.length;
    const rule = FIREWALL_RULES[state.terminal.firewallRuleIdx];
    if (dom.btnDdosRule) {
      dom.btnDdosRule.textContent = rule.label;
    }
    sfx.playClick(910);
    appendTerminalLog(`[POLICY] FIREWALL MODE SET TO ${rule.id} (NRG DRAIN: ${rule.energyDrain}/s)`, 'term-ok');
    pushTickerLog(`[FIREWALL] FILTER POLICY SWITCHED TO [${rule.id}]`, 'info');
  }

  function spawnTerminalAttack(forcePacket = null) {
    if (!state.config.terminal || state.terminal.active) return false;

    const pkt =
      forcePacket || TRAFFIC_PACKETS[Math.floor(Math.random() * TRAFFIC_PACKETS.length)];

    // STRICT or ADAPT firewall policy has a chance to auto-mitigate obvious floods
    const rule = FIREWALL_RULES[state.terminal.firewallRuleIdx];
    if (!forcePacket && pkt.isThreat && rule.id === 'ADAPT' && Math.random() < 0.25) {
      state.terminal.nextSpawnCooldown = 4.5;
      appendTerminalLog(`[AUTO-FILTER] ADAPTIVE RULE DROPPED ${pkt.signature}`, 'term-ok');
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
    appendTerminalLog(
      `[PKT] ${pkt.srcIp} (${pkt.rate}) SIG:${pkt.signature} -> ${pkt.desc}`,
      logClass
    );
    pushTickerLog(
      `[FIREWALL] INSPECT ${pkt.proto} FROM ${pkt.srcIp}: ${pkt.desc}`,
      pkt.isThreat ? 'crit' : 'warn'
    );
    renderTerminalPanel();
    return true;
  }

  // Evaluate player's defensive decision ('ALLOW' vs 'DROP')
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
      appendTerminalLog(actionMsg, 'term-ok');
      addScore(155, actionMsg);
    } else if (!pkt.isThreat && playerChoseDrop) {
      // FALSE POSITIVE PENALTY: Proportional 4.0% Logical Decision Penalty + Net Stability drop
      state.falsePositives += 1;
      state.networkStability = clamp(state.networkStability - 12, 0, 100);
      sfx.playErrorBuzzer();
      triggerScreenShake();
      appendTerminalLog(`[FALSE POSITIVE] LEGITIMATE TRAFFIC ${pkt.signature} DROPPED!`, 'term-err');
      recordIncorrectDecision(
        BALANCE_CONFIG.damage.incorrectLogicalDecision,
        `[FALSE POSITIVE] BLOCKED LEGITIMATE ${pkt.signature} (-${BALANCE_CONFIG.damage.incorrectLogicalDecision}% INT & -12% NET STAB)`,
        'logic'
      );
    } else {
      // FALSE NEGATIVE PENALTY: Proportional 6.5% Malicious Packet Bypass Penalty + Threat Level rise
      state.threatLevel = clamp(state.threatLevel + 18, 0, 100);
      sfx.playShortCircuit();
      triggerScreenShake();
      appendTerminalLog(`[BREACH] MALICIOUS PAYLOAD ${pkt.signature} ALLOWED THROUGH!`, 'term-err');
      recordIncorrectDecision(
        BALANCE_CONFIG.damage.maliciousPacketBypass,
        `[SECURITY BREACH] ALLOWED MALICIOUS ${pkt.signature} (-${BALANCE_CONFIG.damage.maliciousPacketBypass}% INT & +18% THREAT)`,
        'security'
      );
    }

    renderTerminalPanel();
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
        appendTerminalLog('[ERR] INCOMPLETE FILTER COMMAND — BUFFER RESET', 'term-err');
        renderTerminalPanel();
      }
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      const nextIndex = state.terminal.typed.length;
      const expectedChar = state.terminal.word[nextIndex];

      if (key === expectedChar) {
        state.terminal.typed += key;
        sfx.playKeyType();
        renderTerminalPanel();
      } else {
        state.terminal.typed = '';
        state.terminal.errorFlashTimer = 0.32;
        sfx.playErrorBuzzer();
        appendTerminalLog(`[ERR] TYPO "${key}"! COMMAND BUFFER RESET`, 'term-warn');
        pushTickerLog(`[WARN] TERMINAL TYPO ("${key}") — WORD "${state.terminal.word}" RESET!`, 'warn');
        renderTerminalPanel();
      }
    }
  }

  function updateTerminal(dt) {
    if (!state.config.terminal) return;

    if (state.terminal.errorFlashTimer > 0) {
      state.terminal.errorFlashTimer = Math.max(0, state.terminal.errorFlashTimer - dt);
    }

    if (state.terminal.active) {
      const rule = FIREWALL_RULES[state.terminal.firewallRuleIdx];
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
          appendTerminalLog(`[FATAL] UNFILTERED DDoS BREACHED FIREWALL (${pkt.signature})`, 'term-err');
          applyHealthPenalty(
            BALANCE_CONFIG.damage.maliciousPacketBypass,
            `[SECURITY BREACH] DDoS TIMEOUT (${pkt.signature}) — -${BALANCE_CONFIG.damage.maliciousPacketBypass}% INTEGRITY`,
            { category: 'security', isDoT: false }
          );
        } else if (pkt) {
          // Legitimate packet timed out waiting for verification
          state.networkStability = clamp(state.networkStability - 10, 0, 100);
          sfx.playErrorBuzzer();
          appendTerminalLog(`[TIMEOUT] LEGITIMATE SESSION DROPPED (${pkt.signature})`, 'term-warn');
          applyHealthPenalty(
            BALANCE_CONFIG.damage.minorRoutingError,
            `[WARN] LEGITIMATE TRAFFIC TIMED OUT (${pkt.signature}) — -${BALANCE_CONFIG.damage.minorRoutingError}% INTEGRITY`,
            { category: 'routing', isDoT: false }
          );
        }
      }
      renderTerminalPanel();
    } else {
      state.terminal.nextSpawnCooldown -= dt;
      if (state.terminal.nextSpawnCooldown <= 0) {
        spawnTerminalAttack();
      }
    }
  }

  function renderTerminalPanel() {
    if (!dom.terminalTypedBuffer) return;
    dom.terminalTypedBuffer.textContent = state.terminal.typed;

    if (!state.terminal.active || !state.terminal.packet) {
      dom.terminalThreatBox.classList.remove('threat-active');
      dom.threatStatusLabel.textContent = `NO ACTIVE INTRUSION // THREAT: ${Math.round(state.threatLevel)}%`;
      dom.threatTimerText.textContent = '--';
      dom.terminalTargetWord.innerHTML = '<span class="idle-word">AWAITING PACKET SIGNATURE</span>';
      setLedColor(dom.ledTerminal, 'green');
      setBadgeState(dom.badgeTerminal, 'FIREWALL ARMED', 'ok');
      dom.panelTerminal.classList.remove('panel-alert', 'panel-warn');
      return;
    }

    const pkt = state.terminal.packet;
    dom.terminalThreatBox.classList.add('threat-active');
    dom.threatStatusLabel.textContent = `${pkt.srcIp} [${pkt.rate}] -> ${pkt.desc}`;
    dom.threatTimerText.textContent = `${state.terminal.timeLeft.toFixed(1)}s`;

    if (pkt.isThreat) {
      setLedColor(dom.ledTerminal, 'red');
      setBadgeState(dom.badgeTerminal, 'MALICIOUS FLOOD', 'crit');
      dom.panelTerminal.classList.add('panel-alert');
      dom.panelTerminal.classList.remove('panel-warn');
    } else {
      setLedColor(dom.ledTerminal, 'amber');
      setBadgeState(dom.badgeTerminal, 'VERIFY TRAFFIC', 'warn');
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

  // ==========================================================================
  // 11. MODULE 6: POP-UP ERROR & TROLL SPAM (OVERLAY LAYER)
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
  // 12. MODULE 7: SAKLAR GENSET & BLACKOUT FLASHLIGHT
  // ==========================================================================
  function initGenset() {
    state.genset.blackout = false;
    state.genset.nextOutageCooldown = 16.0;
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.classList.remove('genset-tripped');
    setLedColor(dom.gensetLed, 'green');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'ONLINE';
  }

  function triggerPowerOutage() {
    if (!state.config.genset || state.genset.blackout) return false;

    state.genset.blackout = true;
    if (dom.powerOutageLayer) dom.powerOutageLayer.classList.remove('hidden');
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.classList.add('genset-tripped');
    setLedColor(dom.gensetLed, 'red');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'TRIPPED [PULL]';

    sfx.playPowerDown();
    triggerScreenShake();
    pushTickerLog('[BLACKOUT] MAIN GRID POWER LOST! ENGAGE GENSET BREAKER IN TOP HUD', 'crit');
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
    setLedColor(dom.gensetLed, 'green');
    if (dom.gensetStateLabel) dom.gensetStateLabel.textContent = 'ONLINE';

    sfx.playSuccessChime(1.3);
    addScore(200, '[OK] EMERGENCY GENSET ENGAGED — +25% ENERGY RESERVES RESTORED');
  }

  function updateGenset(dt) {
    if (!state.config.genset) return;

    if (state.genset.blackout) {
      state.balance.blackoutDotTimer += dt;
      if (state.balance.blackoutDotTimer >= BALANCE_CONFIG.dot.blackoutInterval) {
        state.balance.blackoutDotTimer = 0;
        applyHealthPenalty(
          BALANCE_CONFIG.dot.blackoutDamage,
          '[BLACKOUT] UPS BATTERY DRAINING (-1.5% INT) — PULL GENSET BREAKER IN TOP HUD!',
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
  // 13. MODULE 8: SERANGAN HACKER & VIRUS OUTBREAK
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
    const sig = VIRUS_SIGNATURES[Math.floor(Math.random() * VIRUS_SIGNATURES.length)];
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
    dom.hackerNodesRemaining.textContent = `NODES: ${state.hacker.nodes.length}`;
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

        // Ransomware hit: Proportional 10.0% Critical System Failure damage, 1.5s glitch, +10°C thermal spike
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
  // 14. MASTER FAULT DIRECTOR, HUD UPDATER, & MAIN SIMULATION LOOP
  // ==========================================================================
  function updatePhaseAndDifficulty() {
    if (state.elapsed < 20) {
      state.phase = 1;
    } else if (state.elapsed < 40) {
      state.phase = 2;
    } else {
      state.phase = 3;
    }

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
      dom.appRoot.classList.toggle('shake-critical', state.health < 25 && state.running && !state.paused);
    }
  }

  function stepFaultDirector(dt) {
    state.faultCooldown -= dt;
    if (state.faultCooldown > 0) return;

    const phaseFactor = state.phase === 1 ? 1.0 : state.phase === 2 ? 0.82 : 0.65;
    const endlessFactor = state.config.isEndless ? Math.max(0.45, 1 - state.elapsed / 240) : 1;
    // Adaptive Difficulty: if player is struggling (multiplier < 1), slow down incoming faults
    const adaptiveCadence = 1 / Math.max(0.7, state.balance.adaptiveMultiplier);
    state.faultCooldown = state.config.faultInterval * phaseFactor * endlessFactor * adaptiveCadence;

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

  function updateTopHud() {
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
        state.energy < 25 ? 'var(--red-crit)' : state.energy < 50 ? 'var(--amber-warn)' : 'var(--text-primary)';
    }

    if (dom.btnEmergencyRepair) {
      const cd = state.balance.emergencyRepairCooldown;
      const charges = state.balance.emergencyRepairsLeft;
      dom.btnEmergencyRepair.innerHTML =
        cd > 0
          ? `<span>WAIT ${Math.ceil(cd)}s</span>`
          : `<span>REPAIR [E:${charges}]</span>`;
    }

    dom.hudHealthBar.classList.remove('health-warn', 'health-crit');
    if (state.health < 25) {
      dom.hudHealthBar.classList.add('health-crit');
      dom.hudHealthText.style.color = 'var(--red-crit)';
      setLedColor(dom.hudMainLed, 'red');
    } else if (state.health < 55) {
      dom.hudHealthBar.classList.add('health-warn');
      dom.hudHealthText.style.color = 'var(--amber-warn)';
      setLedColor(dom.hudMainLed, 'amber');
    } else {
      dom.hudHealthText.style.color = 'var(--green-ok)';
      setLedColor(dom.hudMainLed, 'green');
    }

    dom.hudTimer.textContent = state.config.isEndless
      ? formatTimeMMSS(state.elapsed)
      : formatTimeMMSS(state.timeLeft);

    dom.hudScore.textContent = String(Math.floor(state.score)).padStart(6, '0');
    dom.hudCombo.textContent = `x${state.combo}`;

    updateWorkstationTelemetryAndIncidents();
  }

  // Switch Active Module on Left/Center/Right Monitor & Lean Camera Toward That Display
  function switchWorkstationModule(moduleKey, playAudio = true) {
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

  function renderWorkstationMonitors() {
    // 1. Toggle visible module inside Left Wing Monitor
    const showCables = state.workstation.leftModule === 'cables';
    if (dom.panelCables) dom.panelCables.classList.toggle('hidden', !showCables);
    if (dom.panelThermal) dom.panelThermal.classList.toggle('hidden', showCables);
    if (dom.tabMonCables) dom.tabMonCables.classList.toggle('active-tab', showCables);
    if (dom.tabMonThermal) dom.tabMonThermal.classList.toggle('active-tab', !showCables);
    if (dom.kvmBtn1) dom.kvmBtn1.classList.toggle('active-kvm', showCables);
    if (dom.kvmBtn2) dom.kvmBtn2.classList.toggle('active-kvm', !showCables);

    // 2. Toggle visible module inside Right Wing Monitor
    const showAlgo = state.workstation.rightModule === 'algo';
    if (dom.panelAlgo) dom.panelAlgo.classList.toggle('hidden', !showAlgo);
    if (dom.panelTerminal) dom.panelTerminal.classList.toggle('hidden', showAlgo);
    if (dom.tabMonAlgo) dom.tabMonAlgo.classList.toggle('active-tab', showAlgo);
    if (dom.tabMonTerminal) dom.tabMonTerminal.classList.toggle('active-tab', !showAlgo);
    if (dom.kvmBtn4) dom.kvmBtn4.classList.toggle('active-kvm', showAlgo);
    if (dom.kvmBtn5) dom.kvmBtn5.classList.toggle('active-kvm', !showAlgo);

    // 3. Apply 3D Camera Focus Class to Active Monitor Wing
    const wing = state.workstation.focusedWing;
    if (dom.monitorWingLeft) dom.monitorWingLeft.classList.toggle('monitor-focused', wing === 'left');
    if (dom.monitorWingCenter) dom.monitorWingCenter.classList.toggle('monitor-focused', wing === 'center');
    if (dom.monitorWingRight) dom.monitorWingRight.classList.toggle('monitor-focused', wing === 'right');
  }

  // Highlight a specific workstation panel (and switch its monitor channel into view)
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

  function buildSparklinePoints(values, width, height, minVal, maxVal) {
    if (!values || values.length === 0) return '';
    const stepX = width / Math.max(1, values.length - 1);
    return values
      .map((v, i) => {
        const norm = clamp((v - minVal) / Math.max(1, maxVal - minVal), 0, 1);
        const x = (i * stepX).toFixed(1);
        const y = (height - 2 - norm * (height - 4)).toFixed(1);
        return `${x},${y}`;
      })
      .join(' ');
  }

  function setInfraPillState(el, status) {
    if (!el) return;
    el.classList.remove('node-online', 'node-warn', 'node-crit');
    el.classList.add(`node-${status}`);
  }

  // Synchronize all NOC Workstation Telemetry Widgets, Sparklines, Infrastructure Ribbon & Incident Queue
  function updateWorkstationTelemetryAndIncidents() {
    // 1. Live Network Monitoring Strip (Panel 01)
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
        buildSparklinePoints(state.telemetryHistory.throughputGbps, 110, 24, 0, 11)
      );
    }

    // 2. Server Resource Telemetry (CPU Workload, Memory Allocation, Thermal Sparkline in Panel 02)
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
        buildSparklinePoints(state.telemetryHistory.tempHistory, 70, 18, 35, 100)
      );
    }

    // 3. SOC Security Telemetry Header (Panel 05)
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

    // 4. Infrastructure Node Health Status Ribbon (Panel 03)
    const unlinkedCables = Object.keys(state.cables.connections).filter(
      (k) => !state.cables.connections[k] || state.cables.misconfiguredTo[k] !== null
    ).length;
    const e1Broken = state.flowchart.edges.some((e) => e.id === 'e1' && e.broken);
    const e2Broken = state.flowchart.edges.some((e) => e.id === 'e2' && e.broken);
    const e3Broken = state.flowchart.edges.some(
      (e) => (e.id === 'e3' || e.id === 'e3_a' || e.id === 'e3_b') && e.broken
    );
    const e4Broken = state.flowchart.edges.some(
      (e) => (e.id === 'e4' || e.id === 'e4_a' || e.id === 'e4_b') && e.broken
    );

    setInfraPillState(
      dom.infraPillGw,
      unlinkedCables >= 2 || e1Broken ? 'crit' : unlinkedCables === 1 ? 'warn' : 'online'
    );
    setInfraPillState(
      dom.infraPillFw,
      state.terminal.active || e2Broken ? 'crit' : state.threatLevel > 40 ? 'warn' : 'online'
    );
    setInfraPillState(
      dom.infraPillCore,
      !state.flowchart.ifGateCorrect || e3Broken ? 'crit' : 'online'
    );
    setInfraPillState(
      dom.infraPillApp,
      state.algo.active || state.thermal.temp >= 80
        ? 'crit'
        : state.thermal.temp >= 68
          ? 'warn'
          : 'online'
    );
    setInfraPillState(dom.infraPillDb, e4Broken || state.hacker.active ? 'crit' : 'online');

    // 5. Operator Incident Management Queue, KVM Alert LEDs & Active Incident Counter
    const hasCableFault = unlinkedCables > 0;
    const hasThermalFault = state.thermal.temp >= 78 || state.thermal.jammed;
    const anyEdgeBroken = state.flowchart.edges.some((e) => e.broken);
    const hasTopoFault = anyEdgeBroken || !state.flowchart.ifGateCorrect;
    const hasAlgoFault = state.algo.active;
    const hasSocFault = state.terminal.active || state.hacker.active;

    // Update Monitor Bezel Tab Alert Dots & Desk KVM Switcher LEDs so off-screen modules signal faults
    if (dom.tabDotCables) dom.tabDotCables.classList.toggle('dot-alert', hasCableFault);
    if (dom.kvmLedCables) dom.kvmLedCables.classList.toggle('kvm-led-alert', hasCableFault);

    if (dom.tabDotThermal) dom.tabDotThermal.classList.toggle('dot-alert', hasThermalFault);
    if (dom.kvmLedThermal) dom.kvmLedThermal.classList.toggle('kvm-led-alert', hasThermalFault);

    if (dom.tabDotFlowchart) dom.tabDotFlowchart.classList.toggle('dot-alert', hasTopoFault);
    if (dom.kvmLedFlowchart) dom.kvmLedFlowchart.classList.toggle('kvm-led-alert', hasTopoFault);

    if (dom.tabDotAlgo) dom.tabDotAlgo.classList.toggle('dot-alert', hasAlgoFault);
    if (dom.kvmLedAlgo) dom.kvmLedAlgo.classList.toggle('kvm-led-alert', hasAlgoFault);

    if (dom.tabDotTerminal) dom.tabDotTerminal.classList.toggle('dot-alert', hasSocFault);
    if (dom.kvmLedTerminal) dom.kvmLedTerminal.classList.toggle('kvm-led-alert', hasSocFault);

    const activeIncidents = [];
    if (hasCableFault) {
      activeIncidents.push({
        code: `INC-NET (${unlinkedCables}) [1]`,
        panel: dom.panelCables,
        moduleKey: 'cables'
      });
    }
    if (hasThermalFault) {
      activeIncidents.push({
        code: state.thermal.jammed ? 'INC-TURBINE [2]' : 'INC-OVERHEAT [2]',
        panel: dom.panelThermal,
        moduleKey: 'thermal'
      });
    }
    if (hasTopoFault) {
      activeIncidents.push({
        code: 'INC-TOPOLOGY [3]',
        panel: dom.panelFlowchart,
        moduleKey: 'flowchart'
      });
    }
    if (hasAlgoFault) {
      activeIncidents.push({
        code: 'INC-KERNEL-BUG [4]',
        panel: dom.panelAlgo,
        moduleKey: 'algo'
      });
    }
    if (state.terminal.active) {
      activeIncidents.push({
        code: 'INC-SOC-TRAFFIC [5]',
        panel: dom.panelTerminal,
        moduleKey: 'terminal'
      });
    }
    if (state.hacker.active) {
      activeIncidents.push({
        code: 'INC-MALWARE [5]',
        panel: dom.panelTerminal,
        moduleKey: 'terminal'
      });
    }
    if (state.genset.blackout) {
      activeIncidents.push({
        code: 'INC-GRID-LOSS',
        panel: dom.btnGensetBreaker,
        moduleKey: null
      });
    }

    if (dom.hudIncidentCount) {
      dom.hudIncidentCount.textContent = `INCIDENTS: ${activeIncidents.length}`;
      dom.hudIncidentCount.classList.toggle('incidents-active', activeIncidents.length > 0);
    }

    if (dom.incidentQueuePills) {
      dom.incidentQueuePills.innerHTML = '';
      if (activeIncidents.length === 0) {
        const span = document.createElement('span');
        span.className = 'inc-dispatch-pill inc-nominal';
        span.textContent = 'ALL SUBSYSTEMS NOMINAL';
        dom.incidentQueuePills.appendChild(span);
      } else {
        activeIncidents.slice(0, 4).forEach((inc) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'inc-dispatch-pill';
          btn.textContent = inc.code;
          btn.title = 'Click to switch monitor & highlight affected subsystem';
          btn.addEventListener('click', () => focusPanelByKey(inc.panel, inc.moduleKey));
          dom.incidentQueuePills.appendChild(btn);
        });
      }
    }
  }

  // Deterministic Single-Step Simulation Tick (Used by both requestAnimationFrame and Automated Tests)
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

    const severedCables = Object.keys(state.cables.connections).filter(
      (k) => !state.cables.connections[k] || state.cables.misconfiguredTo[k] !== null
    ).length;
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
    if (!state.running) return;

    if (!state.lastTimestamp) {
      state.lastTimestamp = timestamp;
    }
    const dt = Math.min(0.1, (timestamp - state.lastTimestamp) / 1000);
    state.lastTimestamp = timestamp;

    if (!state.paused) {
      stepSimulation(dt);
    }

    if (state.running) {
      state.rafId = requestAnimationFrame(gameLoop);
    }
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

  // ==========================================================================
  // 15. SCORING, RATINGS, PROGRESSION, & POST-MORTEM EVALUATION
  // ==========================================================================
  function calculateMissionPerformance(isVictory) {
    const routingAcc =
      state.routingAttempts > 0
        ? Math.round((state.routingSuccesses / state.routingAttempts) * 100)
        : 100;
    const securityEff =
      state.securityAttempts > 0
        ? Math.round((state.securitySuccesses / state.securityAttempts) * 100)
        : 100;

    // Evaluate mission objectives
    const objPacketsMet = state.flowchart.packetsDelivered >= state.config.targetPackets;
    const objFixesMet = state.incidentsResolved >= state.config.targetFixes;
    const objIntegrityMet = state.health >= 50;
    const objectivesCompleted = [objPacketsMet, objFixesMet, objIntegrityMet].filter(Boolean).length;

    let bonus = 0;
    if (isVictory) {
      const integrityBonus = Math.round(state.health * 12);
      const energyBonus = Math.round(state.energy * 6);
      const accuracyBonus = Math.round((routingAcc + securityEff) * 2.5);
      const objBonus = objectivesCompleted * 150;
      const errorPenalty = state.incorrectDecisions * 90;
      bonus = Math.max(0, integrityBonus + energyBonus + accuracyBonus + objBonus - errorPenalty);
      state.score += bonus;
    }

    // Calculate Mission Rating (S / A / B / C / F)
    let rating = 'F';
    if (isVictory) {
      if (state.health >= 80 && state.incorrectDecisions === 0 && objectivesCompleted === 3) {
        rating = 'S';
      } else if (state.health >= 60 && state.incorrectDecisions <= 2) {
        rating = 'A';
      } else if (state.health >= 35) {
        rating = 'B';
      } else {
        rating = 'C';
      }
    }

    // Check Achievement Conditions
    const earned = [];
    if (isVictory && state.incorrectDecisions === 0) earned.push('ZERO-FAULT OPERATOR');
    if (isVictory && state.energy >= 70) earned.push('ENERGY SAVER');
    if (state.maxCombo >= 6) earned.push('HYPER-MULTITASKER');
    if (state.flowchart.packetsQuarantined >= 2) earned.push('MALWARE HUNTER');

    earned.forEach((ach) => {
      if (!state.achievements.includes(ach)) {
        state.achievements.push(ach);
      }
    });

    return {
      routingAcc,
      securityEff,
      objectivesCompleted,
      rating,
      earned
    };
  }

  // Generate Post-Mortem Diagnostic Report (Main Cause of Failure, Damage Breakdown, Suggestions)
  function generateFailureDiagnosticReport() {
    const src = state.balance.damageBySource;
    const entries = [
      { key: 'routing', label: 'PATCH BAY & PIPELINE ROUTING', val: src.routing },
      { key: 'logic', label: 'LOGIC & FALSE-POSITIVE DECISIONS', val: src.logic },
      { key: 'security', label: 'MALICIOUS PACKET / DDOS BREACHES', val: src.security },
      { key: 'thermal', label: 'CPU CORE OVERHEATING (>80°C)', val: src.thermal },
      { key: 'critical', label: 'RANSOMWARE / GRID BLACKOUT', val: src.critical }
    ];
    entries.sort((a, b) => b.val - a.val);
    const primary = entries[0].val > 0 ? entries[0] : { key: 'general', label: 'CUMULATIVE SYSTEM WEAR', val: 0 };

    const suggestions = {
      routing: 'SUGGESTION: Reconnect severed Patch Bay cables & broken Flowchart links promptly to prevent Network Stability decay.',
      logic: 'SUGGESTION: Avoid malicious trap blocks in Logic Patcher, never click the turbine while JAMMED, and ALLOW legitimate traffic.',
      security: 'SUGGESTION: Type DDoS DROP/KILL commands quickly and divert corrupt red pipeline packets to QUARANTINE.',
      thermal: 'SUGGESTION: Use [MOD] or [MAX] cooling when CPU workload rises, then switch to [ECO] to conserve Energy Reserves.',
      critical: 'SUGGESTION: Destroy all Malware Outbreak nodes before Encryption hits 100% and pull the GENSET breaker during blackouts.',
      general: 'SUGGESTION: Use Emergency Repair [E] when Server Integrity drops below 40%.'
    };

    return {
      primaryCause: primary.label,
      totalDamage: Math.round(state.balance.totalDamageTaken),
      mistakesMade: state.incorrectDecisions,
      energyWasted: Math.round(state.balance.energyWasted),
      suggestion: suggestions[primary.key] || suggestions.general
    };
  }

  function startShift(levelKey) {
    sfx.init();
    sfx.playClick(950);

    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }

    state.levelKey = String(levelKey);
    state.config = LEVEL_CONFIGS[state.levelKey] || LEVEL_CONFIGS['1'];
    state.running = true;
    state.paused = false;
    state.elapsed = 0;
    state.timeLeft = state.config.duration;
    state.phase = 1;

    // Initialize Centralized Simulation Metrics (Level 5 starts degraded at fair 85% integrity)
    state.health = state.config.startDegraded ? 85.0 : 100.0;
    state.energy = state.config.startDegraded ? 80.0 : 100.0;
    state.networkStability = state.config.startDegraded ? 75.0 : 100.0;
    state.workload = state.config.baseWorkload;
    state.processingEfficiency = 100.0;
    state.threatLevel = state.config.startDegraded ? 20.0 : 0.0;

    // Reset Balancing, Grace Period, Recovery & Diagnostic Tracking
    state.balance = {
      graceTimer: 2.0, // Initial spawn grace period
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
    state.lastTimestamp = 0;
    state.faultCooldown = 3.2;
    state.shortCircuitTimer = 0;

    if (dom.modalMenu) dom.modalMenu.classList.add('hidden');
    if (dom.modalGameover) dom.modalGameover.classList.add('hidden');
    if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.add('hidden');
    if (dom.panicVignette) dom.panicVignette.classList.add('hidden');
    if (dom.appRoot) {
      dom.appRoot.classList.remove('shake-hard', 'shake-critical', 'cyber-outbreak-active', 'cyber-glitch-heavy');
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
    renderWorkstationMonitors();

    // Level 05 (Total System Failure) starts with simultaneous faults to recover
    if (state.config.startDegraded) {
      disconnectRandomCable();
      triggerFlowchartFault();
      spawnAlgoBug();
    }

    updateTopHud();
    pushTickerLog(`[${state.config.code}] ${state.config.briefing}`, 'info');
    state.rafId = requestAnimationFrame(gameLoop);
  }

  function endShift(isVictory, reasonText) {
    state.running = false;
    state.paused = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }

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

    if (isVictory) {
      sfx.playVictoryFanfare();
      setLedColor(dom.endStatusLed, 'green');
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
      setLedColor(dom.endStatusLed, 'red');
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

    if (dom.endStatScore) dom.endStatScore.textContent = String(Math.floor(state.score));
    if (dom.endStatCombo) dom.endStatCombo.textContent = `x${state.maxCombo}`;
    if (dom.endStatFixed) dom.endStatFixed.textContent = String(state.incidentsResolved);
    if (dom.endStatTime) dom.endStatTime.textContent = formatTimeMMSS(state.elapsed);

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

  // LocalStorage Top 5 Leaderboard
  function loadLeaderboard() {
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

  function saveLeaderboardEntry(name, mode, score, combo) {
    const cleanName =
      (name || 'OPERATOR')
        .toUpperCase()
        .replace(/[^A-Z0-9_-]/g, '')
        .slice(0, 10) || 'OPERATOR';

    const list = loadLeaderboard();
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
    renderLeaderboardTable();
  }

  function renderLeaderboardTable() {
    if (!dom.leaderboardTbody) return;
    const list = loadLeaderboard();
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

  // ==========================================================================
  // 16. GLOBAL INPUT LISTENERS (SINGLE-BIND GUARD AGAINST DUPLICATES)
  // ==========================================================================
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
      if (document.activeElement === dom.inputOperatorName) {
        return;
      }

      const keyUpper = e.key.toUpperCase();

      // Physical Desk Mechanical Keyboard Keycap Flash Feedback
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

      // [1 - 5]: KVM Monitor Channel Hotkeys
      if (['1', '2', '3', '4', '5'].includes(e.key) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const map = { '1': 'cables', '2': 'thermal', '3': 'flowchart', '4': 'algo', '5': 'terminal' };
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

      // [E]: Emergency Integrity Repair (+18% Integrity / -22% Energy) unless typing a terminal word containing 'E'
      if (keyUpper === 'E' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsE =
          state.running && !state.paused && state.terminal.active && state.terminal.word.includes('E');
        if (!terminalNeedsE) {
          e.preventDefault();
          triggerEmergencyRepair();
          return;
        }
      }

      // [P]: Pause / Resume Simulation unless typing a terminal word containing 'P'
      if (keyUpper === 'P' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsP =
          state.running && !state.paused && state.terminal.active && state.terminal.word.includes('P');
        if (!terminalNeedsP) {
          e.preventDefault();
          togglePause();
          return;
        }
      }

      // [R]: Quick Instant Restart (<1s) unless typing a terminal word containing 'R'
      if (keyUpper === 'R' && !e.ctrlKey && !e.metaKey) {
        const terminalNeedsR =
          state.running && !state.paused && state.terminal.active && state.terminal.word.includes('R');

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

    // Cooling Mode Selector Buttons (OFF / ECO / MOD / MAX)
    if (dom.coolingModeGroup) {
      const modeBtns = dom.coolingModeGroup.querySelectorAll('.cooling-mode-btn');
      modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          setCoolingMode(btn.dataset.coolMode);
        });
      });
    }

    // DDoS Firewall Decision Buttons (ALLOW / DROP / RULE)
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
    if (dom.btnGensetBreaker) dom.btnGensetBreaker.addEventListener('click', () => engageGensetBreaker());
    if (dom.btnEmergencyRepair) dom.btnEmergencyRepair.addEventListener('click', () => triggerEmergencyRepair());
    if (dom.btnPause) dom.btnPause.addEventListener('click', () => togglePause());

    // 3D Multi-Monitor Bezel Tabs, Monitor Click-to-Focus & Desk KVM Deck Buttons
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
          state.workstation.focusedWing = 'left';
          renderWorkstationMonitors();
        }
      });
    }
    if (dom.monitorWingCenter) {
      dom.monitorWingCenter.addEventListener('pointerdown', () => {
        if (state.workstation.focusedWing !== 'center') {
          state.workstation.focusedWing = 'center';
          renderWorkstationMonitors();
        }
      });
    }
    if (dom.monitorWingRight) {
      dom.monitorWingRight.addEventListener('pointerdown', () => {
        if (state.workstation.focusedWing !== 'right') {
          state.workstation.focusedWing = 'right';
          renderWorkstationMonitors();
        }
      });
    }

    if (dom.btnMute) dom.btnMute.addEventListener('click', () => toggleAudioMuteUI());
    if (dom.btnQuickRestart) dom.btnQuickRestart.addEventListener('click', () => startShift(state.levelKey));
    if (dom.btnOpenMenu) {
      dom.btnOpenMenu.addEventListener('click', () => {
        state.running = false;
        state.paused = false;
        if (state.rafId) {
          cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
        clearAllPopups();
        if (dom.powerOutageLayer) dom.powerOutageLayer.classList.add('hidden');
        if (dom.shortcircuitOverlay) dom.shortcircuitOverlay.classList.add('hidden');
        if (dom.panicVignette) dom.panicVignette.classList.add('hidden');
        if (dom.hackerBanner) dom.hackerBanner.classList.add('hidden');
        if (dom.virusOutbreakLayer) dom.virusOutbreakLayer.innerHTML = '';
        if (dom.appRoot) dom.appRoot.classList.remove('cyber-outbreak-active', 'cyber-glitch-heavy');
        renderLeaderboardTable();
        if (dom.modalGameover) dom.modalGameover.classList.add('hidden');
        if (dom.modalMenu) dom.modalMenu.classList.remove('hidden');
      });
    }

    const levelButtons = document.querySelectorAll('.level-select-card');
    levelButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.dataset.level;
        startShift(lvl);
      });
    });

    if (dom.btnClearLb) {
      dom.btnClearLb.addEventListener('click', () => {
        try {
          localStorage.removeItem(LEADERBOARD_KEY);
        } catch (_) {}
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
        saveLeaderboardEntry(
          dom.inputOperatorName ? dom.inputOperatorName.value : 'OPERATOR',
          state.config.code,
          state.score,
          state.maxCombo
        );
        if (dom.saveScoreFeedback) dom.saveScoreFeedback.classList.remove('hidden');
      });
    }

    if (dom.btnEndRestart) dom.btnEndRestart.addEventListener('click', () => startShift(state.levelKey));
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

  // ==========================================================================
  // 17. BOOTSTRAP & PUBLIC DETERMINISTIC TEST HARNESS API
  // ==========================================================================
  function init() {
    initPatchBay();
    renderThermalPanel();
    initFlowchart();
    initAlgoPanel();
    initTerminalPanel();
    renderLeaderboardTable();
    bindEvents();
  }

  init();

  // Expose deterministic simulation controller for automated unit & E2E browser testing
  if (typeof window !== 'undefined') {
    window.ServerDownEngine = {
      state,
      BALANCE_CONFIG,
      LEVEL_CONFIGS,
      COOLING_PROFILES,
      TRAFFIC_PACKETS,
      startShift,
      endShift,
      stepSimulation,
      togglePause,
      switchWorkstationModule,
      triggerEmergencyRepair,
      generateFailureDiagnosticReport,
      // Module 1: Patch Bay
      disconnectRandomCable,
      attemptCableConnection,
      // Module 2: Thermal & Energy
      setCoolingMode,
      pulseCoolingFan,
      triggerFanJam,
      manualUnjamFan,
      // Module 3: Pipeline Flowchart
      triggerFlowchartFault,
      spawnFlowchartPacket,
      scrubInFlightMaliciousPacket,
      // Module 4: Logic Patcher
      spawnAlgoBug,
      placeAlgoBlockInSlot,
      clearAlgoSlots,
      // Module 5: DDoS Shell Defense
      spawnTerminalAttack,
      resolveTerminalPacketDecision,
      handleTerminalKeyInput,
      cycleFirewallRule,
      // Module 6-8: Popups, Genset, Hacker Outbreak
      spawnPopupWindow,
      triggerPowerOutage,
      engageGensetBreaker,
      triggerHackerOutbreak,
      destroyVirusNode,
      calculateMissionPerformance
    };
  }
})();
