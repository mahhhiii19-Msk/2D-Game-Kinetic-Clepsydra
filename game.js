/**
 * Kinetic Clepsydra — Phase 1: Project Foundation
 * Modular 2D HTML5 Canvas engine for a wind-powered momentum crank & water siphon game.
 */
(() => {
  "use strict";

  // Safe roundRect polyfill for older Canvas 2D implementations
  if (typeof CanvasRenderingContext2D !== "undefined" && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) {
      this.rect(x, y, w, h);
    };
  }

  // ============================================================================
  // 1. LEVEL CONFIGURATIONS (Ready for Phase 2 & 3 extensions)
  // ============================================================================
  const LEVELS = [
    {
      id: 1,
      name: "Clepsydra Basics",
      kicker: "Phase 1 · Level 1",
      targetLevel: 0.75,
      targetTolerance: 0.05,
      minLevel: 0,
      maxLevel: 1,
      maxActions: 12,
      windBase: 0.28,
      windGustAmp: 0.14,
      windFreq: 0.55,
      siphonThreshold: 0.24,
      siphonRate: 0.25,
      friction: 0.4,
      impulsePower: 0.5,
      tutorialEnabled: true,
      dualLaneEnabled: false,
      gearPuzzleEnabled: false,
      gearNotches: [0, 0],
      targetLevelB: 0.6,
      gravityEnabled: false,
      gravityRotateEvery: 5,
      windLabel: "Gentle Tailwind (+)",
      scopeLabel: "Core Crank & Siphon (Playable)",
      mechanicKey: "basics",
      description:
        "Spin the wind-assisted momentum crank to drive the siphon and fill the glass vessel to the target line before your actions run out.",
      note: "Tutorial active: learn how crank impulses, wind assistance, and siphon flow work together."
    },
    {
      id: 2,
      name: "Split Siphon Lanes",
      kicker: "Phase 8 · Level 2",
      targetLevel: 0.8,
      targetLevelB: 0.6,
      targetTolerance: 0.05,
      minLevel: 0,
      maxLevel: 1,
      maxActions: 15,
      windBase: 0.2,
      windGustAmp: 0.24,
      windFreq: 0.78,
      siphonThreshold: 0.27,
      siphonRate: 0.24,
      friction: 0.43,
      impulsePower: 0.49,
      tutorialEnabled: false,
      dualLaneEnabled: true,
      gearPuzzleEnabled: true,
      gearNotches: [1, 3],
      gravityEnabled: true,
      gravityRotateEvery: 5,
      windLabel: "Controlled Gusts & Lulls",
      scopeLabel: "Dual Lanes, Dual Gates, Gears & Gravity",
      mechanicKey: "split_lanes",
      description:
        "Align both kinetic gears [E], switch between Lane A (80%) and Lane B (60%) with [S], adapt to 5-action gravity shifts, and open both sluice gates [G] with proper timing.",
      note: "Level 2 Split-Lane Challenge: align gears, balance both vessels, and time Gate A & Gate B."
    },
    {
      id: 3,
      name: "Rotating Gravity",
      kicker: "Phase 10 · Level 3",
      targetLevel: 0.78,
      targetLevelB: 0.68,
      targetTolerance: 0.045,
      minLevel: 0,
      maxLevel: 1,
      maxActions: 16,
      windBase: 0.1,
      windGustAmp: 0.28,
      windFreq: 0.9,
      siphonThreshold: 0.28,
      siphonRate: 0.24,
      friction: 0.45,
      impulsePower: 0.49,
      tutorialEnabled: false,
      dualLaneEnabled: true,
      gearPuzzleEnabled: true,
      gearNotches: [2, 1],
      gravityEnabled: true,
      gravityRotateEvery: 5,
      windLabel: "Variable Crosswind & Lulls",
      scopeLabel: "Rotating Clepsydra · 4-Way Gravity",
      mechanicKey: "rotating_gravity",
      description:
        "Master the rotating kinetic clepsydra: align gears [E], manage crank momentum through wind gusts, and adapt as gravity shifts 90° clockwise every 5 actions.",
      note: "Watch for the 1-action gravity warning before each 90° shift; open both Gate A & Gate B [G] when vessels match."
    },
    {
      id: 4,
      name: "Gust and Gear Challenge",
      kicker: "Phase 11 · Level 4",
      targetLevel: 0.82,
      targetLevelB: 0.65,
      targetTolerance: 0.045,
      minLevel: 0,
      maxLevel: 1,
      maxActions: 16,
      windBase: -0.02,
      windGustAmp: 0.42,
      windFreq: 1.15,
      siphonThreshold: 0.3,
      siphonRate: 0.25,
      friction: 0.46,
      impulsePower: 0.5,
      tutorialEnabled: false,
      dualLaneEnabled: true,
      gearPuzzleEnabled: true,
      gearNotches: [1, 2, 3],
      gearJamEnabled: true,
      gateTimingEnabled: true,
      gustFrontEnabled: true,
      shortLulls: true,
      gravityEnabled: true,
      gravityRotateEvery: 5,
      windLabel: "Moving Gust Fronts & Short Lulls",
      scopeLabel: "3-Gear Timing · Moving Gusts · Gravity",
      mechanicKey: "gust_gear",
      description:
        "Ride sweeping wind gust fronts while managing 3 kinetic gears. Short gust lulls and occasional gear slips on gravity shifts test your timing!",
      note: "Align all 3 gears [E], time impulses with moving gust fronts, and open both Gate A & Gate B [G].",
      winTitle: "Gust & Gear Mastered!",
      winDesc: "You tamed the sweeping gust fronts and 3-gear timing locks to unlock Level 5."
    },
    {
      id: 5,
      name: "Grand Kinetic Clepsydra",
      kicker: "Phase 13 · Final Stage",
      targetLevel: 0.65,
      targetLevelB: 0.5,
      stage2TargetA: 0.88,
      stage2TargetB: 0.72,
      stagesTotal: 2,
      targetTolerance: 0.05,
      minLevel: 0,
      maxLevel: 1,
      maxActions: 15,
      windBase: 0.04,
      windGustAmp: 0.42,
      windFreq: 1.2,
      siphonThreshold: 0.3,
      siphonRate: 0.26,
      friction: 0.47,
      impulsePower: 0.5,
      tutorialEnabled: false,
      dualLaneEnabled: true,
      gearPuzzleEnabled: true,
      gearNotches: [2, 3, 1],
      gearJamEnabled: true,
      gateTimingEnabled: true,
      gustFrontEnabled: true,
      shortLulls: true,
      gravityEnabled: true,
      gravityRotateEvery: 5,
      windLabel: "Turbulent Gales, Gust Fronts & Lulls",
      scopeLabel: "2-Stage Grand Clepsydra · All Mechanics",
      mechanicKey: "grand_clepsydra",
      description:
        "The grand 2-stage finale! Align 3 gears, balance dual lanes through 4-way gravity shifts and gust fronts, and complete two timed gate calibrations.",
      note: "Stage 1 targets 65% / 50%; Stage 2 raises targets to 88% / 72% with +5 bonus actions.",
      winTitle: "Grand Clepsydra Mastered!",
      winDesc:
        "All kinetic gears, dual siphon lanes, gravity shifts, and timed gates are in harmony. You conquered Kinetic Clepsydra!"
    }
  ];

  // ============================================================================
  // 2. DOM REFERENCES
  // ============================================================================
  const dom = {
    canvas: document.getElementById("gameCanvas"),
    windCard: document.getElementById("windCard"),
    windArrow: document.getElementById("windArrow"),
    windValue: document.getElementById("windValue"),
    windBarFill: document.getElementById("windBarFill"),
    windStateLabel: document.getElementById("windStateLabel"),
    momentumValue: document.getElementById("momentumValue"),
    momentumBarFill: document.getElementById("momentumBarFill"),
    momentumThresholdMarker: document.getElementById("momentumThresholdMarker"),
    actionsValue: document.getElementById("actionsValue"),
    crankRpmValue: document.getElementById("crankRpmValue"),
    flowStatusValue: document.getElementById("flowStatusValue"),
    gearStatusValue: document.getElementById("gearStatusValue"),
    vesselValue: document.getElementById("vesselValue"),
    vesselTargetValue: document.getElementById("vesselTargetValue"),
    vesselTargetBand: document.getElementById("vesselTargetBand"),
    vesselBarFill: document.getElementById("vesselBarFill"),
    vesselTargetMarker: document.getElementById("vesselTargetMarker"),
    vesselBRow: document.getElementById("vesselBRow"),
    vesselBValue: document.getElementById("vesselBValue"),
    vesselBTargetValue: document.getElementById("vesselBTargetValue"),
    vesselBTargetBand: document.getElementById("vesselBTargetBand"),
    vesselBBarFill: document.getElementById("vesselBBarFill"),
    vesselBTargetMarker: document.getElementById("vesselBTargetMarker"),
    vesselZoneLabel: document.getElementById("vesselZoneLabel"),
    laneSwitchRow: document.getElementById("laneSwitchRow"),
    laneABtn: document.getElementById("laneABtn"),
    laneBBtn: document.getElementById("laneBBtn"),
    gearControlRow: document.getElementById("gearControlRow"),
    gearControlLabel: document.getElementById("gearControlLabel"),
    gearStepBtn: document.getElementById("gearStepBtn"),
    gravityCard: document.getElementById("gravityCard"),
    gravityArrow: document.getElementById("gravityArrow"),
    gravityValue: document.getElementById("gravityValue"),
    gravityCounterValue: document.getElementById("gravityCounterValue"),
    gateStatusBadge: document.getElementById("gateStatusBadge"),
    openGateBtn: document.getElementById("openGateBtn"),
    startBtn: document.getElementById("startBtn"),
    restartBtn: document.getElementById("restartBtn"),
    menuBtn: document.getElementById("menuBtn"),
    muteBtn: document.getElementById("muteBtn"),
    levelInfoBtn: document.getElementById("levelInfoBtn"),
    helpBtn: document.getElementById("helpBtn"),
    pumpBtn: document.getElementById("pumpBtn"),
    pumpCcwBtn: document.getElementById("pumpCcwBtn"),
    crankStateLabel: document.getElementById("crankStateLabel"),
    levelList: document.getElementById("levelList"),
    tutorialBanner: document.getElementById("tutorialBanner"),
    tutorialStepPill: document.getElementById("tutorialStepPill"),
    tutorialText: document.getElementById("tutorialText"),
    tutorialDismissBtn: document.getElementById("tutorialDismissBtn"),
    stageOverlay: document.getElementById("stageOverlay"),
    overlayKicker: document.getElementById("overlayKicker"),
    overlayTitle: document.getElementById("overlayTitle"),
    overlayDesc: document.getElementById("overlayDesc"),
    overlayStats: document.getElementById("overlayStats"),
    statWater: document.getElementById("statWater"),
    statActions: document.getElementById("statActions"),
    statRpm: document.getElementById("statRpm"),
    overlayPrimaryBtn: document.getElementById("overlayPrimaryBtn"),
    overlayNextBtn: document.getElementById("overlayNextBtn"),
    overlayMenuBtn: document.getElementById("overlayMenuBtn"),
    mainMenuOverlay: document.getElementById("mainMenuOverlay"),
    menuPlayBtn: document.getElementById("menuPlayBtn"),
    menuLevelsBtn: document.getElementById("menuLevelsBtn"),
    menuHowToBtn: document.getElementById("menuHowToBtn"),
    menuSettingsBtn: document.getElementById("menuSettingsBtn"),
    levelSelectModal: document.getElementById("levelSelectModal"),
    levelSelectGrid: document.getElementById("levelSelectGrid"),
    closeLevelSelectBtn: document.getElementById("closeLevelSelectBtn"),
    levelSelectBackBtn: document.getElementById("levelSelectBackBtn"),
    settingsModal: document.getElementById("settingsModal"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    settingsMuteBtn: document.getElementById("settingsMuteBtn"),
    progressSummaryText: document.getElementById("progressSummaryText"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    resetConfirmRow: document.getElementById("resetConfirmRow"),
    confirmResetBtn: document.getElementById("confirmResetBtn"),
    cancelResetBtn: document.getElementById("cancelResetBtn"),
    settingsBackBtn: document.getElementById("settingsBackBtn"),
    progressFraction: document.getElementById("progressFraction"),
    progressCurrentLevel: document.getElementById("progressCurrentLevel"),
    progressGatesCount: document.getElementById("progressGatesCount"),
    achievementsBtn: document.getElementById("achievementsBtn"),
    menuProgressText: document.getElementById("menuProgressText"),
    menuAchievementsText: document.getElementById("menuAchievementsText"),
    menuProgressFill: document.getElementById("menuProgressFill"),
    achievementsModal: document.getElementById("achievementsModal"),
    closeAchievementsBtn: document.getElementById("closeAchievementsBtn"),
    achievementsGrid: document.getElementById("achievementsGrid"),
    achievementToast: document.getElementById("achievementToast"),
    achievementToastTitle: document.getElementById("achievementToastTitle"),
    infoModal: document.getElementById("infoModal"),
    infoModalKicker: document.getElementById("infoModalKicker"),
    infoModalTitle: document.getElementById("infoModalTitle"),
    infoModalDesc: document.getElementById("infoModalDesc"),
    specTarget: document.getElementById("specTarget"),
    specActions: document.getElementById("specActions"),
    specWind: document.getElementById("specWind"),
    specScope: document.getElementById("specScope"),
    infoModalNote: document.getElementById("infoModalNote"),
    closeInfoModalBtn: document.getElementById("closeInfoModalBtn"),
    helpModal: document.getElementById("helpModal"),
    closeHelpModalBtn: document.getElementById("closeHelpModalBtn")
  };

  const ctx = dom.canvas.getContext("2d");

  // ============================================================================
  // 3. GAME STATE
  // ============================================================================
  const state = {
    levelIndex: 0,
    phase: "ready", // "ready" | "playing" | "paused" | "won" | "lost"
    time: 0,
    crankAngle: 0,
    crankVelocity: 0,
    peakRpm: 0,
    windForce: 0,
    targetWindForce: 0,
    windCondition: "steady", // "calm" | "steady" | "gust" | "lull"
    upcomingWindCondition: null,
    windWarningTimer: 0,
    windPhaseTimer: 4,
    gateWindowPhase: 0,
    gustFrontX: -0.25,
    gustFrontCooldown: 3.5,
    gearSlipBannerTimer: 0,
    sculpturePhase: 0,
    sculptureSpeed: 1,
    lullBannerAlpha: 0,
    muted: false,
    gravityIndex: 0, // 0: down, 1: left, 2: up, 3: right
    gravityAngle: 0,
    targetGravityAngle: 0,
    gravityActionCounter: 0,
    gravityBannerTimer: 0,
    gravityBannerText: "",
    siphonFlow: 0,
    siphonFlowA: 0,
    siphonFlowB: 0,
    activeLane: "A",
    vesselLevel: 0,
    displayVesselLevel: 0,
    vesselLevelB: 0,
    displayVesselLevelB: 0,
    waterWaveAmp: 0.8,
    waterWaveAmpB: 0.8,
    waterSlosh: 0,
    waterSloshVel: 0,
    actionsLeft: 12,
    actionsUsed: 0,
    gateOpen: false,
    gateProgress: 0,
    gateOpenB: false,
    gateProgressB: 0,
    gateAttemptTimer: 0,
    gateAttemptTimerB: 0,
    gateRejectedMsg: "",
    gateRejectedMsgB: "",
    winCelebrationTimer: 0,
    winOverlayShown: false,
    stageIndex: 1,
    stageBannerTimer: 0,
    idleHintTimer: 0,
    gateFeedbackTimer: 0,
    gateFeedbackText: "",
    waterSoundTimer: 0,
    gearSoundTimer: 0,
    unlockedUpTo: 1,
    completedLevels: [],
    gatesOpenedTotal: 0,
    unlockedAchievements: [],
    toastTimer: null,
    crankHovered: false,
    crankPulseFlash: 0,
    crankPulseDir: 1,
    actionFeedbacks: [],
    lastImpulseAt: -10,
    holdActive: false,
    holdDirection: 1,
    holdTimer: 0,
    isDraggingCrank: false,
    dragLastAngle: 0,
    dragAccumAngle: 0,
    dragTriggered: false,
    tutorialDismissed: false,
    tutorialStep: 1,
    particles: [],
    splashes: [],
    bubbles: [],
    bubblesB: [],
    gears: [],
    windStreaks: [],
    geometry: {
      width: 800,
      height: 500,
      crankX: 400,
      crankY: 270,
      crankRadius: 82
    }
  };

  // ============================================================================
  // 3B. SOUND-EFFECT HOOKS (Web Audio API, Zero External Files)
  // ============================================================================
  const AudioEngine = {
    ctx: null,
    ensureContext() {
      if (state.muted) return null;
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.ctx = new AudioCtx();
          }
        }
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    },
    tone(freq, duration, type = "sine", gainVal = 0.06, endFreq = null) {
      const ac = this.ensureContext();
      if (!ac || ac.state !== "running") return;
      try {
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq !== null) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
        }
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (_) {
        // Ignore if browser blocks audio
      }
    },
    playCrank(dir) {
      this.tone(dir > 0 ? 220 : 170, 0.08, "triangle", 0.06, dir > 0 ? 310 : 120);
      this.tone(dir > 0 ? 440 : 320, 0.035, "sine", 0.025);
    },
    playWaterTick(flow) {
      const base = flow > 0 ? 520 + Math.random() * 140 : 360 + Math.random() * 80;
      this.tone(base, 0.055, "sine", 0.018, base * 1.18);
    },
    playGearStep(aligned) {
      this.tone(aligned ? 540 : 300, 0.08, "triangle", 0.05, aligned ? 680 : 250);
    },
    playGearTick() {
      this.tone(180 + Math.random() * 35, 0.03, "square", 0.01);
    },
    playGust() {
      this.tone(190, 0.32, "sine", 0.035, 340);
    },
    playGateOpen() {
      this.tone(392, 0.18, "sine", 0.07, 523.25);
    },
    playGateReject() {
      this.tone(140, 0.16, "sawtooth", 0.05, 95);
    },
    playLull() {
      this.tone(240, 0.25, "sine", 0.04, 110);
    },
    playGravityShift() {
      this.tone(330, 0.16, "triangle", 0.06, 440);
    },
    playWin() {
      this.tone(523.25, 0.2, "sine", 0.06);
      setTimeout(() => this.tone(659.25, 0.25, "sine", 0.06), 90);
      setTimeout(() => this.tone(783.99, 0.35, "sine", 0.07), 180);
    },
    playFinalVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => this.tone(n, 0.32, "sine", 0.07), idx * 105);
      });
    }
  };

  const PROGRESS_STORAGE_KEY = "kinetic_clepsydra_progress_v1";

  const ACHIEVEMENTS = [
    { id: "lvl_1", title: "First Flow", desc: "Complete Level 1: Clepsydra Basics." },
    { id: "lvl_2", title: "Split-Lane Master", desc: "Complete Level 2: Split Siphon Lanes." },
    { id: "lvl_3", title: "Gravity Whisperer", desc: "Complete Level 3: Rotating Gravity." },
    { id: "lvl_4", title: "Storm & Gear Tactician", desc: "Complete Level 4: Gust and Gear Challenge." },
    { id: "lvl_5", title: "Grand Horologist", desc: "Complete Level 5: Grand Kinetic Clepsydra." },
    { id: "all_levels", title: "Master of the Clepsydra", desc: "Complete all five levels in the game." },
    { id: "gate_10", title: "Precision Gatekeeper", desc: "Successfully open 10 sluice gates." }
  ];

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.unlockedUpTo === "number") {
        state.unlockedUpTo = Math.max(1, Math.min(LEVELS.length, parsed.unlockedUpTo));
      }
      if (Array.isArray(parsed.completedLevels)) {
        state.completedLevels = parsed.completedLevels.filter(
          (id) => typeof id === "number" && id >= 1 && id <= LEVELS.length
        );
      }
      if (typeof parsed.gatesOpenedTotal === "number" && parsed.gatesOpenedTotal >= 0) {
        state.gatesOpenedTotal = parsed.gatesOpenedTotal;
      }
      if (Array.isArray(parsed.unlockedAchievements)) {
        state.unlockedAchievements = parsed.unlockedAchievements.filter(
          (id) => typeof id === "string" && ACHIEVEMENTS.some((a) => a.id === id)
        );
      }
    } catch (_) {
      // Ignore storage access errors
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify({
          unlockedUpTo: state.unlockedUpTo,
          completedLevels: state.completedLevels,
          gatesOpenedTotal: state.gatesOpenedTotal,
          unlockedAchievements: state.unlockedAchievements
        })
      );
    } catch (_) {
      // Ignore storage access errors
    }
  }

  function showAchievementToast(title) {
    dom.achievementToastTitle.textContent = title;
    dom.achievementToast.classList.remove("hidden");
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    state.toastTimer = setTimeout(() => {
      dom.achievementToast.classList.add("hidden");
    }, 3400);
  }

  function grantAchievement(id) {
    if (state.unlockedAchievements.includes(id)) return;
    const item = ACHIEVEMENTS.find((a) => a.id === id);
    if (!item) return;
    state.unlockedAchievements.push(id);
    saveProgress();
    showAchievementToast(item.title);
    renderAchievementsGrid();
    updateProgressUI();
  }

  function recordGateOpened() {
    state.gatesOpenedTotal += 1;
    saveProgress();
    if (state.gatesOpenedTotal >= 10) {
      grantAchievement("gate_10");
    }
    updateProgressUI();
  }

  function unlockNextLevel(completedId) {
    if (!state.completedLevels.includes(completedId)) {
      state.completedLevels.push(completedId);
    }
    if (completedId >= state.unlockedUpTo && completedId < LEVELS.length) {
      state.unlockedUpTo = completedId + 1;
    }
    grantAchievement(`lvl_${completedId}`);
    if (state.completedLevels.length >= LEVELS.length) {
      grantAchievement("all_levels");
    }
    saveProgress();
    renderLevelList();
    renderLevelSelectGrid();
    updateSettingsUI();
    updateProgressUI();
  }

  function resetProgress() {
    state.unlockedUpTo = 1;
    state.completedLevels = [];
    state.gatesOpenedTotal = 0;
    state.unlockedAchievements = [];
    saveProgress();
    loadLevel(0, false);
    renderLevelSelectGrid();
    renderAchievementsGrid();
    updateSettingsUI();
    updateProgressUI();
  }

  function toggleMute() {
    state.muted = !state.muted;
    const label = state.muted ? "Muted" : "Sound: On";
    dom.muteBtn.textContent = label;
    dom.muteBtn.classList.toggle("muted", state.muted);
    dom.muteBtn.setAttribute("aria-pressed", String(state.muted));
    if (dom.settingsMuteBtn) {
      dom.settingsMuteBtn.textContent = label;
    }
  }

  const GRAVITY_DIRECTIONS = ["down", "left", "up", "right"];
  const GRAVITY_LABELS = {
    down: "Down",
    left: "Left",
    up: "Up",
    right: "Right"
  };

  function getCurrentLevel() {
    return LEVELS[state.levelIndex];
  }

  function getGravityVector() {
    return {
      x: -Math.sin(state.gravityAngle),
      y: Math.cos(state.gravityAngle)
    };
  }

  function getTargetForLane(level, lane = "A") {
    if ((level.stagesTotal || 1) > 1 && state.stageIndex === 2) {
      return lane === "B" ? (level.stage2TargetB ?? 0.72) : (level.stage2TargetA ?? 0.88);
    }
    return lane === "B" ? (level.targetLevelB ?? 0.6) : level.targetLevel;
  }

  function getTargetRange(level, lane = "A") {
    const tol = level.targetTolerance || 0.05;
    const target = getTargetForLane(level, lane);
    return {
      min: Math.max(level.minLevel ?? 0, target - tol),
      max: Math.min(level.maxLevel ?? 1, target + tol)
    };
  }

  function getVesselZone(level, lane = "A") {
    const range = getTargetRange(level, lane);
    const val = lane === "B" ? state.vesselLevelB : state.vesselLevel;
    if (val < range.min) return "below";
    if (val > range.max) return "above";
    return "match";
  }

  function isReadyToOpenGate(level) {
    const zoneA = getVesselZone(level, "A");
    if (!level.dualLaneEnabled) {
      return zoneA === "match";
    }
    const zoneB = getVesselZone(level, "B");
    return zoneA === "match" && zoneB === "match";
  }

  function areAllGatesOpen(level) {
    return level.dualLaneEnabled ? state.gateOpen && state.gateOpenB : state.gateOpen;
  }

  function isGateTimingOptimal(level) {
    if (!level.gateTimingEnabled) return true;
    const p = 0.5 + 0.5 * Math.sin(state.gateWindowPhase);
    return p >= 0.28;
  }

  function switchLane(targetLane = null) {
    const level = getCurrentLevel();
    if (!level.dualLaneEnabled || state.gateOpen) return;
    const next = targetLane === "A" || targetLane === "B"
      ? targetLane
      : state.activeLane === "A"
      ? "B"
      : "A";
    if (next !== state.activeLane) {
      state.activeLane = next;
      AudioEngine.tone(next === "A" ? 440 : 370, 0.06, "sine", 0.04);
      updateHUD();
    }
  }

  // ============================================================================
  // 4. INITIALIZATION & LEVEL MANAGEMENT
  // ============================================================================
  const GEAR_SPECS = [
    { label: "G1", angleRad: -2.48, radiusScale: 0.42, teeth: 10, ratio: -1.65 },
    { label: "G2", angleRad: -0.64, radiusScale: 0.38, teeth: 9, ratio: -1.85 },
    { label: "G3", angleRad: 0.68, radiusScale: 0.36, teeth: 8, ratio: -2.05 }
  ];

  function initGears(level) {
    const notches = level.gearNotches || [0, 0];
    state.gears = notches.map((notch, idx) => {
      const spec = GEAR_SPECS[idx % GEAR_SPECS.length];
      return {
        ...spec,
        notch,
        displayNotchAngle: notch * (Math.PI / 2),
        spinAngle: 0,
        angularVel: 0,
        engageProgress: notch === 0 ? 1 : 0,
        hovered: false,
        x: 0,
        y: 0,
        r: 28
      };
    });
  }

  function areAllGearsAligned() {
    return state.gears.every((g) => g.notch === 0);
  }

  function stepGear(index) {
    const level = getCurrentLevel();
    const g = state.gears[index];
    if (!level.gearPuzzleEnabled || !g || state.gateOpen) return;
    g.notch = (g.notch + 1) % 4;
    AudioEngine.playGearStep(g.notch === 0);
    updateHUD();
  }

  function stepNextMisalignedGear() {
    const idx = state.gears.findIndex((g) => g.notch !== 0);
    if (idx !== -1) {
      stepGear(idx);
    } else if (state.gears.length > 0) {
      stepGear(0);
    }
  }

  function initWindStreaks() {
    state.windStreaks = Array.from({ length: 22 }, () => ({
      x: Math.random(),
      y: 0.08 + Math.random() * 0.84,
      len: 26 + Math.random() * 44,
      speed: 0.14 + Math.random() * 0.24,
      alpha: 0.08 + Math.random() * 0.16
    }));
  }

  function loadLevel(index, autoStart = false) {
    state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    const level = getCurrentLevel();

    state.phase = autoStart ? "playing" : "ready";
    state.time = 0;
    state.crankAngle = 0;
    state.crankVelocity = 0;
    state.peakRpm = 0;
    state.windForce = level.windBase;
    state.targetWindForce = level.windBase;
    state.windCondition = "steady";
    state.upcomingWindCondition = null;
    state.windWarningTimer = 0;
    state.windPhaseTimer = 4.2;
    state.gateWindowPhase = 0;
    state.gustFrontX = -0.25;
    state.gustFrontCooldown = 3.5;
    state.gearSlipBannerTimer = 0;
    state.sculpturePhase = 0;
    state.sculptureSpeed = 1;
    state.lullBannerAlpha = 0;
    state.gravityIndex = 0;
    state.gravityAngle = 0;
    state.targetGravityAngle = 0;
    state.gravityActionCounter = 0;
    state.gravityBannerTimer = 0;
    state.gravityBannerText = "";
    state.siphonFlow = 0;
    state.siphonFlowA = 0;
    state.siphonFlowB = 0;
    state.activeLane = "A";
    state.vesselLevel = 0;
    state.displayVesselLevel = 0;
    state.vesselLevelB = 0;
    state.displayVesselLevelB = 0;
    state.waterWaveAmp = 0.8;
    state.waterWaveAmpB = 0.8;
    state.waterSlosh = 0;
    state.waterSloshVel = 0;
    state.actionsLeft = level.maxActions;
    state.actionsUsed = 0;
    state.gateOpen = false;
    state.gateProgress = 0;
    state.gateOpenB = false;
    state.gateProgressB = 0;
    state.gateAttemptTimer = 0;
    state.gateAttemptTimerB = 0;
    state.gateRejectedMsg = "";
    state.gateRejectedMsgB = "";
    state.winCelebrationTimer = 0;
    state.winOverlayShown = false;
    state.stageIndex = 1;
    state.stageBannerTimer = 0;
    state.idleHintTimer = 0;
    state.gateFeedbackTimer = 0;
    state.gateFeedbackText = "";
    state.waterSoundTimer = 0;
    state.gearSoundTimer = 0;
    state.crankPulseFlash = 0;
    state.crankPulseDir = 1;
    state.actionFeedbacks = [];
    state.holdActive = false;
    state.holdDirection = 1;
    state.holdTimer = 0;
    state.isDraggingCrank = false;
    state.tutorialDismissed = false;
    state.tutorialStep = 1;
    state.particles = [];
    state.splashes = [];
    state.bubbles = [];
    state.bubblesB = [];
    initGears(level);

    renderLevelList();
    updateLevelInfoModal();
    updateTutorialUI();
    updateOverlayUI();
    updateHUD();
    updateProgressUI();
  }

  function startGame() {
    if (state.phase === "ready") {
      state.phase = "playing";
      updateOverlayUI();
      updateTutorialUI();
      updateHUD();
    } else if (state.phase === "paused") {
      state.phase = "playing";
      updateOverlayUI();
      updateHUD();
    } else if (state.phase === "playing") {
      state.phase = "paused";
      updateOverlayUI();
      updateHUD();
    } else if (state.phase === "won" || state.phase === "lost") {
      loadLevel(state.levelIndex, true);
    }
  }

  function restartLevel() {
    loadLevel(state.levelIndex, true);
  }

  // ============================================================================
  // 5. CRANK IMPULSE & PHYSICS SIMULATION
  // ============================================================================
  function triggerCrankImpulse(direction = 1) {
    if (state.phase === "ready") {
      startGame();
    }
    if (state.phase !== "playing" || areAllGatesOpen(getCurrentLevel())) {
      return;
    }
    if (state.actionsLeft <= 0) {
      return;
    }
    // Prevent accidental double-triggers within 130ms
    if (state.time - state.lastImpulseAt < 0.13) {
      return;
    }

    const dir = direction >= 0 ? 1 : -1;
    const level = getCurrentLevel();
    state.lastImpulseAt = state.time;
    state.actionsLeft -= 1;
    state.actionsUsed += 1;
    state.idleHintTimer = 0;
    const rawVel = state.crankVelocity + dir * level.impulsePower;
    state.crankVelocity = Math.max(-1.6, Math.min(1.6, rawVel));
    state.crankPulseFlash = 1;
    state.crankPulseDir = dir;
    AudioEngine.playCrank(dir);

    state.actionFeedbacks.push({
      text: dir > 0 ? "+CW" : "-CCW",
      dir,
      life: 1
    });

    const rpm = Math.round(Math.abs(state.crankVelocity) * 120);
    if (rpm > state.peakRpm) {
      state.peakRpm = rpm;
    }

    if (level.tutorialEnabled && state.tutorialStep === 1 && dir > 0) {
      state.tutorialStep = 2;
      updateTutorialUI();
    }

    // Phase 5: Rotate gravity 90 degrees clockwise after every 5th player action (Level 3+)
    if (level.gravityEnabled) {
      const rotateEvery = level.gravityRotateEvery || 5;
      state.gravityActionCounter += 1;
      if (state.gravityActionCounter >= rotateEvery) {
        state.gravityActionCounter = 0;
        state.gravityIndex = (state.gravityIndex + 1) % GRAVITY_DIRECTIONS.length;
        state.targetGravityAngle += Math.PI / 2;
        const dirName = GRAVITY_LABELS[GRAVITY_DIRECTIONS[state.gravityIndex]];
        state.gravityBannerText = `GRAVITY ROTATED: ${dirName.toUpperCase()}`;
        state.gravityBannerTimer = 2.2;
        AudioEngine.playGravityShift();

        // Phase 11: On Level 4+, a gravity shift can slip 1 aligned gear by 1 notch
        if (level.gearJamEnabled && state.gears.length > 0) {
          const alignedIdx = state.gears.findIndex((g) => g.notch === 0);
          if (alignedIdx !== -1) {
            state.gears[alignedIdx].notch = 1;
            state.gearSlipBannerTimer = 1.9;
          }
        }
      }
    }

    updateHUD();
  }

  function spawnWaterDroplet(x, y) {
    if (state.particles.length >= 60) {
      return;
    }
    const grav = getGravityVector();
    state.particles.push({
      x: x + (Math.random() - 0.5) * 8,
      y,
      vx: grav.x * 20 + (Math.random() - 0.5) * 18,
      vy: grav.y * 35 + 25 + Math.random() * 35,
      radius: 2 + Math.random() * 2,
      life: 1
    });
  }

  function spawnWaterSplash(x, y) {
    if (state.splashes.length >= 36) {
      return;
    }
    const grav = getGravityVector();
    const count = 2;
    for (let i = 0; i < count; i += 1) {
      state.splashes.push({
        x: x + (Math.random() - 0.5) * 14,
        y,
        vx: -grav.x * (18 + Math.random() * 20) + (Math.random() - 0.5) * 34,
        vy: -grav.y * (24 + Math.random() * 28) - 12,
        radius: 1.4 + Math.random() * 1.6,
        life: 0.85
      });
    }
  }

  function updateWindConditions(dt, level) {
    state.windPhaseTimer -= dt;
    if (state.windPhaseTimer <= 1.35 && !state.upcomingWindCondition && state.phase === "playing") {
      const roll = Math.random();
      state.upcomingWindCondition =
        roll < 0.24 ? "lull" : roll < 0.5 ? "calm" : roll < 0.8 ? "steady" : "gust";
      state.windWarningTimer =
        state.upcomingWindCondition === "gust" || state.upcomingWindCondition === "lull" ? 1.35 : 0;
    }

    if (state.windWarningTimer > 0) {
      state.windWarningTimer = Math.max(0, state.windWarningTimer - dt);
    }

    if (state.windPhaseTimer <= 0 && state.phase === "playing") {
      const prevCondition = state.windCondition;
      state.windCondition = state.upcomingWindCondition || "steady";
      state.upcomingWindCondition = null;
      state.windWarningTimer = 0;

      if (state.windCondition === "lull") {
        state.windPhaseTimer = level.shortLulls
          ? 1.8 + Math.random() * 0.7
          : 2.6 + Math.random() * 1.1;
        if (prevCondition !== "lull") {
          AudioEngine.playLull();
        }
      } else if (state.windCondition === "calm") {
        state.windPhaseTimer = 3.2 + Math.random() * 1.4;
      } else if (state.windCondition === "steady") {
        state.windPhaseTimer = 3.8 + Math.random() * 1.5;
      } else {
        state.windPhaseTimer = 2.8 + Math.random() * 1.4;
        if (prevCondition !== "gust") {
          AudioEngine.playGust();
        }
      }
    }

    const wave = Math.sin(state.time * level.windFreq) * 0.55;
    if (state.windCondition === "calm") {
      state.targetWindForce = level.windBase * 0.35 + wave * level.windGustAmp * 0.25;
    } else if (state.windCondition === "steady") {
      state.targetWindForce = level.windBase + wave * level.windGustAmp * 0.55;
    } else if (state.windCondition === "gust") {
      state.targetWindForce =
        level.windBase + level.windGustAmp * 1.15 + Math.abs(wave) * level.windGustAmp * 0.4;
    } else {
      // Gust lull: sharp drop in wind assistance
      state.targetWindForce = Math.min(-0.08, level.windBase - level.windGustAmp * 0.95);
    }

    // Moving wind gust front (Level 4+)
    let gustFrontBoost = 0;
    if (level.gustFrontEnabled && state.phase === "playing") {
      if (state.gustFrontX > 1.2) {
        state.gustFrontCooldown -= dt;
        if (state.gustFrontCooldown <= 0) {
          state.gustFrontX = -0.2;
          state.gustFrontCooldown = 4.5 + Math.random() * 2.5;
        }
      } else {
        state.gustFrontX += 0.24 * dt;
        if (state.gustFrontX >= 0.08 && state.gustFrontX <= 0.56) {
          gustFrontBoost = 0.26;
        }
      }
    }

    // Smooth wind & kinetic sculpture transitions
    state.windForce +=
      (state.targetWindForce + gustFrontBoost - state.windForce) * Math.min(1, dt * 2.4);
    if (state.windWarningTimer > 0 && state.phase === "playing" && state.gearSlipBannerTimer <= 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.windWarningTimer * 1.2);
      const isGust = state.upcomingWindCondition === "gust";
      const bw = 210;
      const bh = 25;
      const bx = w * 0.14 + 40;
      const by = 18;
      ctx.fillStyle = isGust ? "rgba(16, 46, 54, 0.9)" : "rgba(58, 28, 24, 0.9)";
      ctx.strokeStyle = isGust ? "#7ee8f5" : "#ffb87a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isGust ? "#7ee8f5" : "#ffd1a3";
      ctx.font = "700 10px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isGust ? "⚠ INCOMING STRONG GUST" : "⚠ INCOMING WIND LULL", bx + bw / 2, by + 16);
      ctx.restore();
    }

    if (state.gearSlipBannerTimer > 0) {
      state.gearSlipBannerTimer = Math.max(0, state.gearSlipBannerTimer - dt);
    }
    const targetSculptureSpeed =
      state.windCondition === "lull"
        ? 0.25
        : Math.max(0.45, 1.0 + state.windForce * 2.4);
    state.sculptureSpeed +=
      (targetSculptureSpeed - state.sculptureSpeed) * Math.min(1, dt * 3.0);
    state.sculpturePhase += state.sculptureSpeed * dt;

    const targetLullAlpha = state.windCondition === "lull" && state.phase === "playing" ? 1 : 0;
    state.lullBannerAlpha += (targetLullAlpha - state.lullBannerAlpha) * Math.min(1, dt * 4.5);
  }

  function updateSimulation(dt) {
    const level = getCurrentLevel();

    // Animate background wind and sculpture even on ready/won screens
    state.time += dt;
    updateWindConditions(dt, level);

    for (const streak of state.windStreaks) {
      streak.x += (streak.speed + state.windForce * 0.25) * dt;
      if (streak.x > 1.15) streak.x = -0.15;
      if (streak.x < -0.15) streak.x = 1.15;
    }

    if (state.phase !== "playing") {
      return;
    }

    // Hold-to-pump cadence
    if (state.holdActive && state.actionsLeft > 0 && !areAllGatesOpen(level)) {
      state.holdTimer += dt;
      if (state.holdTimer >= 0.42) {
        state.holdTimer = 0;
        triggerCrankImpulse(state.holdDirection);
      }
    }

    // Wind assists or resists crank velocity; gust lulls apply balanced drag
    const windTorque = state.windForce * 0.24;
    state.crankVelocity += windTorque * dt;
    if (state.windCondition === "lull" && state.crankVelocity > 0) {
      state.crankVelocity -= Math.min(state.crankVelocity, 0.18 * dt);
    }

    // Rotational friction (damps toward 0 in both CW and CCW directions)
    state.crankVelocity -= state.crankVelocity * level.friction * dt;
    if (Math.abs(state.crankVelocity) < 0.005 && Math.abs(windTorque) < 0.02) {
      state.crankVelocity = 0;
    }
    state.crankVelocity = Math.max(-1.7, Math.min(1.7, state.crankVelocity));

    // Integrate crank angle
    state.crankAngle += state.crankVelocity * Math.PI * 2.2 * dt;
    state.crankPulseFlash = Math.max(0, state.crankPulseFlash - dt * 3.2);

    // Update floating action feedback
    for (let i = state.actionFeedbacks.length - 1; i >= 0; i -= 1) {
      state.actionFeedbacks[i].life -= dt * 1.6;
      if (state.actionFeedbacks[i].life <= 0) {
        state.actionFeedbacks.splice(i, 1);
      }
    }

    const currentRpm = Math.round(Math.abs(state.crankVelocity) * 120);
    if (currentRpm > state.peakRpm) {
      state.peakRpm = currentRpm;
    }

    // Smoothly animate gravity angle & banner timer
    state.gravityAngle += (state.targetGravityAngle - state.gravityAngle) * Math.min(1, dt * 6);
    if (state.gravityBannerTimer > 0) {
      state.gravityBannerTimer = Math.max(0, state.gravityBannerTimer - dt);
    }

    const grav = getGravityVector();
    const { crankX: cx, crankY: cy, crankRadius: cr } = state.geometry;
    const gravityGearDrag = 1 - Math.abs(grav.x) * 0.06;

    // Update kinetic gears: engagement animation, collision coords & inertia-smoothed spin
    for (const g of state.gears) {
      g.r = cr * g.radiusScale;
      const targetEngage = g.notch === 0 ? 1 : 0;
      g.engageProgress += (targetEngage - g.engageProgress) * Math.min(1, dt * 8);
      const meshDist = cr + g.r + 3 + (1 - g.engageProgress) * 15;
      g.x = cx + Math.cos(g.angleRad) * meshDist + grav.x * 2;
      g.y = cy + Math.sin(g.angleRad) * meshDist + grav.y * 2;

      const targetNotchRad = g.notch * (Math.PI / 2);
      g.displayNotchAngle += (targetNotchRad - g.displayNotchAngle) * Math.min(1, dt * 12);
      const targetVel =
        g.engageProgress > 0.35
          ? state.crankVelocity * g.ratio * g.engageProgress * gravityGearDrag
          : 0;
      g.angularVel += (targetVel - g.angularVel) * Math.min(1, dt * 9);
      g.spinAngle += g.angularVel * Math.PI * 2.2 * dt;
    }

    if (level.gateTimingEnabled) {
      state.gateWindowPhase += dt * 2.4;
    }

    // Siphon flow activates when clockwise momentum meets threshold AND all puzzle gears are aligned;
    // wind strength and gravity vector modulate flow efficiency; CCW past threshold drains excess.
    const gearsReady = !level.gearPuzzleEnabled || areAllGearsAligned();
    const windAssist = Math.max(0.75, Math.min(1.35, 1 + state.windForce * 0.35));
    const gravityAssist = 0.88 + grav.y * 0.12;
    const lane = level.dualLaneEnabled ? state.activeLane : "A";
    const activeLevel = lane === "B" ? state.vesselLevelB : state.vesselLevel;
    const activeBubbles = lane === "B" ? state.bubblesB : state.bubbles;
    const spoutX = level.dualLaneEnabled
      ? lane === "B"
        ? state.geometry.width * 0.77
        : state.geometry.width * 0.63
      : state.geometry.width * 0.72;
    const spoutY = level.dualLaneEnabled && lane === "B"
      ? state.geometry.height * 0.42
      : state.geometry.height * 0.36;

    if (gearsReady && state.crankVelocity >= level.siphonThreshold && !areAllGatesOpen(level)) {
      const effectiveRatio =
        (state.crankVelocity - level.siphonThreshold) / (1.15 - level.siphonThreshold);
      state.siphonFlow = Math.max(0.12, Math.min(1.4, effectiveRatio * windAssist * gravityAssist));
      const nextVal = Math.min(
        level.maxLevel ?? 1,
        activeLevel + state.siphonFlow * level.siphonRate * dt
      );
      if (lane === "B") {
        state.vesselLevelB = nextVal;
      } else {
        state.vesselLevel = nextVal;
      }

      if (Math.random() < state.siphonFlow * 0.5) {
        spawnWaterDroplet(spoutX, spoutY);
      }
      if (Math.random() < state.siphonFlow * 0.35) {
        const { width, height } = state.geometry;
        const vy = level.dualLaneEnabled && lane === "B" ? height * 0.39 : height * 0.33;
        const vh = height - 42 - vy;
        const surfY = vy + vh - 4 - (vh - 8) * activeLevel;
        spawnWaterSplash(spoutX, surfY);
      }
      if (Math.random() < state.siphonFlow * 0.28 && activeBubbles.length < 24) {
        activeBubbles.push({
          rx: 0.15 + Math.random() * 0.7,
          ry: 0.92,
          r: 1.5 + Math.random() * 2.5,
          speed: 0.25 + Math.random() * 0.35
        });
      }
    } else if (
      state.crankVelocity <= -level.siphonThreshold &&
      !areAllGatesOpen(level) &&
      activeLevel > 0
    ) {
      const reverseRatio =
        (Math.abs(state.crankVelocity) - level.siphonThreshold) / (1.15 - level.siphonThreshold);
      state.siphonFlow = -Math.max(0.1, Math.min(0.85, reverseRatio));
      const nextVal = Math.max(
        level.minLevel ?? 0,
        activeLevel + state.siphonFlow * (level.siphonRate * 0.65) * dt
      );
      if (lane === "B") {
        state.vesselLevelB = nextVal;
      } else {
        state.vesselLevel = nextVal;
      }
    } else {
      state.siphonFlow = 0;
    }

    state.siphonFlowA = lane === "A" ? state.siphonFlow : 0;
    state.siphonFlowB = level.dualLaneEnabled && lane === "B" ? state.siphonFlow : 0;

    // Throttled gentle water-flow & gear rotation sounds (only while actively playing & moving)
    if (state.siphonFlow !== 0 && !areAllGatesOpen(level)) {
      state.waterSoundTimer -= dt;
      if (state.waterSoundTimer <= 0) {
        AudioEngine.playWaterTick(state.siphonFlow);
        state.waterSoundTimer = Math.max(0.14, 0.34 - Math.abs(state.siphonFlow) * 0.14);
      }
    } else {
      state.waterSoundTimer = 0;
    }

    if (Math.abs(state.crankVelocity) >= 0.18 && state.gears.some((g) => g.engageProgress > 0.6)) {
      state.gearSoundTimer -= dt;
      if (state.gearSoundTimer <= 0) {
        AudioEngine.playGearTick();
        state.gearSoundTimer = Math.max(0.12, 0.36 - Math.abs(state.crankVelocity) * 0.16);
      }
    } else {
      state.gearSoundTimer = 0;
    }

    // Smooth water rising, sloshing, and settling animation (independent per lane)
    state.displayVesselLevel += (state.vesselLevel - state.displayVesselLevel) * Math.min(1, dt * 8);
    state.displayVesselLevelB += (state.vesselLevelB - state.displayVesselLevelB) * Math.min(1, dt * 8);

    const targetWaveA = state.siphonFlowA !== 0 ? 3.4 : 0.55;
    const targetWaveB = state.siphonFlowB !== 0 ? 3.4 : 0.55;
    state.waterWaveAmp += (targetWaveA - state.waterWaveAmp) * Math.min(1, dt * 4);
    state.waterWaveAmpB += (targetWaveB - state.waterWaveAmpB) * Math.min(1, dt * 4);

    // Spring-damped lateral slosh driven by gravity X
    const sloshAccel = (grav.x * 8.5 - state.waterSlosh) * 18 - state.waterSloshVel * 4.2;
    state.waterSloshVel += sloshAccel * dt;
    state.waterSlosh += state.waterSloshVel * dt;

    // Update splash particles
    for (let i = state.splashes.length - 1; i >= 0; i -= 1) {
      const sp = state.splashes[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx += grav.x * 160 * dt;
      sp.vy += grav.y * 160 * dt;
      sp.life -= dt * 2.1;
      if (sp.life <= 0) {
        state.splashes.splice(i, 1);
      }
    }

    // Update vessel rising bubbles
    for (let i = state.bubbles.length - 1; i >= 0; i -= 1) {
      const b = state.bubbles[i];
      b.ry -= b.speed * dt;
      if (b.ry < 1 - state.displayVesselLevel + 0.04) {
        state.bubbles.splice(i, 1);
      }
    }
    for (let i = state.bubblesB.length - 1; i >= 0; i -= 1) {
      const b = state.bubblesB[i];
      b.ry -= b.speed * dt;
      if (b.ry < 1 - state.displayVesselLevelB + 0.04) {
        state.bubblesB.splice(i, 1);
      }
    }

    // Update water droplets using current gravity vector
    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx += grav.x * 190 * dt;
      p.vy += grav.y * 190 * dt;
      p.life -= dt * 1.4;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    // Tutorial progression
    if (level.tutorialEnabled && state.tutorialStep === 2 && state.vesselLevel >= 0.2) {
      state.tutorialStep = 3;
      updateTutorialUI();
    }

    // Gate opening / failed-timing closing animation (Gate A & Gate B)
    if (state.gateAttemptTimer > 0) {
      state.gateAttemptTimer = Math.max(0, state.gateAttemptTimer - dt);
      if (state.gateAttemptTimer === 0) state.gateRejectedMsg = "";
    }
    if (state.gateAttemptTimerB > 0) {
      state.gateAttemptTimerB = Math.max(0, state.gateAttemptTimerB - dt);
      if (state.gateAttemptTimerB === 0) state.gateRejectedMsgB = "";
    }

    if (state.gateOpen) {
      state.gateProgress = Math.min(1, state.gateProgress + dt * 1.35);
    } else {
      const targetClosedA = state.gateAttemptTimer > 0.45 ? 0.18 : 0;
      state.gateProgress += (targetClosedA - state.gateProgress) * Math.min(1, dt * 10);
    }

    if (level.dualLaneEnabled) {
      if (state.gateOpenB) {
        state.gateProgressB = Math.min(1, state.gateProgressB + dt * 1.35);
      } else {
        const targetClosedB = state.gateAttemptTimerB > 0.45 ? 0.18 : 0;
        state.gateProgressB += (targetClosedB - state.gateProgressB) * Math.min(1, dt * 10);
      }
    }

    if (state.gateFeedbackTimer > 0) {
      state.gateFeedbackTimer = Math.max(0, state.gateFeedbackTimer - dt);
    }
    if (state.siphonFlow !== 0) {
      state.idleHintTimer = 0;
    } else if (!areAllGatesOpen(level)) {
      state.idleHintTimer += dt;
    }

    if (state.stageBannerTimer > 0) {
      state.stageBannerTimer = Math.max(0, state.stageBannerTimer - dt);
    }

    if (areAllGatesOpen(level)) {
      state.winCelebrationTimer += dt;
      const totalStages = level.stagesTotal || 1;
      if (state.stageIndex < totalStages && state.winCelebrationTimer >= 0.85) {
        // Advance to next calibration stage in Level 5
        state.stageIndex += 1;
        state.gateOpen = false;
        state.gateOpenB = false;
        state.gateRejectedMsg = "";
        state.gateRejectedMsgB = "";
        state.actionsLeft += 5;
        state.winCelebrationTimer = 0;
        state.stageBannerTimer = 2.4;
        AudioEngine.playGravityShift();
        updateHUD();
      } else if (
        state.stageIndex >= totalStages &&
        !state.winOverlayShown &&
        state.winCelebrationTimer >= 0.95
      ) {
        state.winOverlayShown = true;
        state.phase = "won";
        unlockNextLevel(level.id);
        if (state.levelIndex === LEVELS.length - 1) {
          AudioEngine.playFinalVictory();
        } else {
          AudioEngine.playWin();
        }
        updateOverlayUI();
      }
    } else {
      if (
        state.actionsLeft <= 0 &&
        Math.abs(state.crankVelocity) < level.siphonThreshold &&
        !isReadyToOpenGate(level)
      ) {
        // Out of actions and insufficient momentum to reach target range(s)
        state.phase = "lost";
        updateOverlayUI();
      }
    }

    updateHUD();
  }

  // ============================================================================
  // 6. CANVAS RENDERING (Kinetic Sculpture, Crank, Siphon, Vessel, Gate)
  // ============================================================================
  function resizeCanvas() {
    const rect = dom.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dom.canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    dom.canvas.height = Math.max(260, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    state.geometry.width = rect.width;
    state.geometry.height = rect.height;
    state.geometry.crankX = rect.width * 0.44;
    state.geometry.crankY = rect.height * 0.56;
    state.geometry.crankRadius = Math.max(54, Math.min(88, Math.min(rect.width, rect.height) * 0.17));
  }

  function render() {
    const { width: w, height: h } = state.geometry;
    ctx.clearRect(0, 0, w, h);

    drawBackdropGrid(w, h);
    drawRotatingClepsydraBackdrop();
    drawWindStreams(w, h);
    drawMovingGustFront(w, h);
    drawWindTurbine(w, h);
    drawAqueductReservoir(w, h);
    drawSiphonPipe(w, h);
    drawAuxiliaryGears();
    drawMomentumCrank();
    drawReceivingVessel(w, h);
    drawSluiceGate(w, h);
    drawParticles();
    drawGravityNotification(w);
  }

  function drawRotatingClepsydraBackdrop() {
    const level = getCurrentLevel();
    if (level.id < 3) return;
    const { crankX: cx, crankY: cy, crankRadius: r } = state.geometry;
    const outerR = r + 58;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.gravityAngle);

    // Grand astrolabe / rotating clepsydra ring
    ctx.strokeStyle = "rgba(212, 169, 98, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(126, 232, 245, 0.14)";
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, outerR - 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating gravity-sensitive escapement balance arms
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      ctx.strokeStyle = i === 0 ? "rgba(240, 203, 133, 0.55)" : "rgba(212, 169, 98, 0.22)";
      ctx.lineWidth = i === 0 ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (outerR - 18), Math.sin(a) * (outerR - 18));
      ctx.lineTo(Math.cos(a) * (outerR + 8), Math.sin(a) * (outerR + 8));
      ctx.stroke();
    }

    // Active gravity pointer notch at bottom of rotating frame
    ctx.fillStyle = "rgba(240, 203, 133, 0.7)";
    ctx.beginPath();
    ctx.arc(0, outerR, 5, 0, Math.PI * 2);
    ctx.fill();

    // Level 5 Grand Kinetic Clepsydra ornate outer crown
    if (level.id === 5) {
      ctx.strokeStyle = "rgba(240, 203, 133, 0.32)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, outerR + 18, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 8; k += 1) {
        const ka = (k * Math.PI) / 4;
        ctx.fillStyle = "rgba(126, 232, 245, 0.45)";
        ctx.beginPath();
        ctx.arc(Math.cos(ka) * (outerR + 18), Math.sin(ka) * (outerR + 18), 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function getContextualHint(level) {
    if (level.gearPuzzleEnabled && !areAllGearsAligned()) {
      return "Hint: Click misaligned gears or press [E] so water can flow.";
    }
    const zoneA = getVesselZone(level, "A");
    const zoneB = level.dualLaneEnabled ? getVesselZone(level, "B") : "match";
    if (zoneA === "match" && (!state.gateOpen || (level.dualLaneEnabled && zoneB === "match" && !state.gateOpenB))) {
      return level.gateTimingEnabled
        ? "Hint: Press [G] while the gate timing bar is green!"
        : "Hint: Vessel is in range — press [G] or click the Gate!";
    }
    if (zoneA === "above" || (level.dualLaneEnabled && zoneB === "above")) {
      return "Hint: Vessel overfilled — pump CCW [A] to drain back into range.";
    }
    if (level.dualLaneEnabled && zoneA === "match" && state.activeLane === "A" && zoneB !== "match") {
      return "Hint: Vessel A is ready! Press [S] to switch to Lane B.";
    }
    if (level.dualLaneEnabled && zoneB === "match" && state.activeLane === "B" && zoneA !== "match") {
      return "Hint: Vessel B is ready! Press [S] to switch to Lane A.";
    }
    return "Hint: Pump CW [Space / D] to keep momentum above the green ring.";
  }

  function drawGravityNotification(w) {
    const level = getCurrentLevel();
    // Advance warning 1 action before gravity rotates
    const rotateEvery = level.gravityRotateEvery || 5;
    if (
      level.gravityEnabled &&
      state.phase === "playing" &&
      !areAllGatesOpen(level) &&
      state.gravityActionCounter === rotateEvery - 1 &&
      state.gravityBannerTimer <= 0
    ) {
      ctx.save();
      const pulse = 0.72 + Math.sin(state.time * 6) * 0.25;
      ctx.globalAlpha = pulse;
      const bw = 266;
      const bh = 28;
      const bx = w / 2 - bw / 2;
      const by = 54;
      ctx.fillStyle = "rgba(60, 34, 20, 0.9)";
      ctx.strokeStyle = "#ffb87a";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffd1a3";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("⚠ GRAVITY SHIFT ON NEXT ACTION", w / 2, by + 18);
      ctx.restore();
      return;
    }

    if (state.windWarningTimer > 0 && state.phase === "playing" && state.gearSlipBannerTimer <= 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.windWarningTimer * 1.2);
      const isGust = state.upcomingWindCondition === "gust";
      const bw = 210;
      const bh = 25;
      const bx = w * 0.14 + 40;
      const by = 18;
      ctx.fillStyle = isGust ? "rgba(16, 46, 54, 0.9)" : "rgba(58, 28, 24, 0.9)";
      ctx.strokeStyle = isGust ? "#7ee8f5" : "#ffb87a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isGust ? "#7ee8f5" : "#ffd1a3";
      ctx.font = "700 10px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isGust ? "⚠ INCOMING STRONG GUST" : "⚠ INCOMING WIND LULL", bx + bw / 2, by + 16);
      ctx.restore();
    }

    if (state.gearSlipBannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.gearSlipBannerTimer * 1.5);
      const bw = 230;
      const bh = 26;
      const bx = w / 2 - bw / 2;
      const by = 92;
      ctx.fillStyle = "rgba(58, 24, 24, 0.9)";
      ctx.strokeStyle = "#e96b6b";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffb3b3";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("GEAR SLIPPED — ALIGN [E]!", w / 2, by + 17);
      ctx.restore();
    }

    if (state.gateFeedbackTimer > 0) {
      state.gateFeedbackTimer = Math.max(0, state.gateFeedbackTimer - dt);
    }
    if (state.siphonFlow !== 0) {
      state.idleHintTimer = 0;
    } else if (!areAllGatesOpen(level)) {
      state.idleHintTimer += dt;
    }

    if (state.stageBannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.stageBannerTimer * 1.4);
      const bw = 290;
      const bh = 30;
      const bx = w / 2 - bw / 2;
      const by = 126;
      ctx.fillStyle = "rgba(18, 46, 38, 0.92)";
      ctx.strokeStyle = "#4fd198";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#7ef5c4";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`STAGE ${state.stageIndex}/2 — FINAL CALIBRATION!`, w / 2, by + 19);
      ctx.restore();
    }

    if (state.gateFeedbackTimer > 0 && state.gateFeedbackText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.gateFeedbackTimer * 1.4);
      const bw = 310;
      const bh = 26;
      const bx = w / 2 - bw / 2;
      const by = state.geometry.height - 74;
      ctx.fillStyle = "rgba(58, 26, 26, 0.92)";
      ctx.strokeStyle = "#e96b6b";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffc2c2";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.gateFeedbackText, w / 2, by + 17);
      ctx.restore();
    } else if (
      state.phase === "playing" &&
      !level.tutorialEnabled &&
      state.idleHintTimer >= 5.5 &&
      !areAllGatesOpen(level)
    ) {
      ctx.save();
      const bw = 360;
      const bh = 26;
      const bx = w / 2 - bw / 2;
      const by = state.geometry.height - 74;
      ctx.fillStyle = "rgba(15, 29, 36, 0.9)";
      ctx.strokeStyle = "rgba(126, 232, 245, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#b9eef5";
      ctx.font = "600 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(getContextualHint(level), w / 2, by + 17);
      ctx.restore();
    }

    if (state.gravityBannerTimer <= 0) return;
    const alpha = Math.min(1, state.gravityBannerTimer * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    const bw = 250;
    const bh = 32;
    const bx = w / 2 - bw / 2;
    const by = 54;
    ctx.fillStyle = "rgba(24, 34, 42, 0.92)";
    ctx.strokeStyle = "#f0cb85";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 999);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f0cb85";
    ctx.font = "700 12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(state.gravityBannerText, w / 2, by + 20);
    ctx.restore();
  }

  const LEVEL_THEMES = {
    1: { bgInner: "#182d36", bgOuter: "#0b1419", accent: "rgba(126, 232, 245, 0.08)" },
    2: { bgInner: "#152b38", bgOuter: "#0a141c", accent: "rgba(91, 224, 242, 0.09)" },
    3: { bgInner: "#1b2438", bgOuter: "#0b101b", accent: "rgba(212, 169, 98, 0.1)" },
    4: { bgInner: "#232730", bgOuter: "#0d1117", accent: "rgba(233, 145, 107, 0.09)" },
    5: { bgInner: "#1f2233", bgOuter: "#090c14", accent: "rgba(240, 203, 133, 0.12)" }
  };

  function drawBackdropGrid(w, h) {
    const level = getCurrentLevel();
    const theme = LEVEL_THEMES[level.id] || LEVEL_THEMES[1];
    ctx.save();
    const bgGrad = ctx.createRadialGradient(w * 0.45, h * 0.42, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bgGrad.addColorStop(0, theme.bgInner);
    bgGrad.addColorStop(1, theme.bgOuter);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle kinetic sculpture drafting arcs
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(state.geometry.crankX, state.geometry.crankY, state.geometry.crankRadius * 2.35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(154, 198, 206, 0.05)";
    ctx.lineWidth = 1;
    const step = 44;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Base plinth
    ctx.fillStyle = "rgba(12, 22, 27, 0.88)";
    ctx.fillRect(0, h - 42, w, 42);
    ctx.strokeStyle = "rgba(212, 169, 98, 0.25)";
    ctx.beginPath();
    ctx.moveTo(0, h - 42);
    ctx.lineTo(w, h - 42);
    ctx.stroke();
    ctx.restore();
  }

  function drawMovingGustFront(w, h) {
    const level = getCurrentLevel();
    if (!level.gustFrontEnabled || state.gustFrontX < -0.15 || state.gustFrontX > 1.15) {
      return;
    }
    const gx = state.gustFrontX * w;
    ctx.save();
    const grad = ctx.createLinearGradient(gx - 42, 0, gx + 42, 0);
    grad.addColorStop(0, "rgba(126, 232, 245, 0)");
    grad.addColorStop(0.5, "rgba(126, 232, 245, 0.16)");
    grad.addColorStop(1, "rgba(126, 232, 245, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(gx - 42, 0, 84, h - 42);

    ctx.strokeStyle = "rgba(126, 232, 245, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(gx, 16);
    ctx.lineTo(gx, h - 52);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(126, 232, 245, 0.85)";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GUST FRONT +", gx, 28);
    ctx.restore();
  }

  function drawWindStreams(w, h) {
    ctx.save();
    const dir = state.windForce >= 0 ? 1 : -1;
    const isGust = state.windCondition === "gust";
    const isLull = state.windCondition === "lull";
    for (const s of state.windStreaks) {
      const sx = s.x * w;
      const sy = s.y * h;
      const alpha = isGust ? Math.min(0.42, s.alpha * 1.9) : isLull ? s.alpha * 0.55 : s.alpha;
      ctx.strokeStyle =
        isLull
          ? `rgba(233, 145, 107, ${alpha})`
          : dir > 0
          ? `rgba(126, 232, 245, ${alpha})`
          : `rgba(233, 145, 107, ${alpha})`;
      ctx.lineWidth = isGust ? 2.0 : 1.3;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      if (isGust) {
        const wave = Math.sin(state.time * 6 + s.y * 10) * 5;
        ctx.quadraticCurveTo(sx + s.len * dir * 0.5, sy + wave, sx + s.len * dir * 1.2, sy);
      } else {
        ctx.lineTo(sx + s.len * dir, sy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWindTurbine(w, h) {
    const tx = w * 0.14;
    const ty = h * 0.48;
    const mastBottom = h - 42;
    const bladeLen = Math.min(72, h * 0.16);
    const phase = state.sculpturePhase;

    ctx.save();
    // Articulated kinetic linkage legs at sculpture base
    ctx.strokeStyle = "rgba(212, 169, 98, 0.55)";
    ctx.lineWidth = 2.5;
    for (let leg = -1; leg <= 1; leg += 2) {
      const hipX = tx + leg * 12;
      const hipY = mastBottom - 54;
      const kneeX = hipX + leg * 16 + Math.sin(phase * 2.2 + leg) * 10;
      const kneeY = mastBottom - 26 + Math.cos(phase * 2.2 + leg) * 5;
      const footX = hipX + leg * 24 + Math.cos(phase * 2.2 + leg) * 6;
      ctx.beginPath();
      ctx.moveTo(tx, mastBottom - 62);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, mastBottom);
      ctx.stroke();
    }

    // Support mast
    ctx.strokeStyle = "#8a6d42";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx, mastBottom);
    ctx.stroke();

    // Fluttering wind pennant
    const pennantDir = state.windForce >= -0.02 ? 1 : -1;
    const flutter = Math.sin(state.time * (5 + state.sculptureSpeed * 3)) * 5;
    ctx.strokeStyle =
      state.windCondition === "lull"
        ? "rgba(233, 107, 107, 0.75)"
        : "rgba(126, 232, 245, 0.75)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx, ty - bladeLen * 0.85);
    ctx.quadraticCurveTo(
      tx + pennantDir * 22,
      ty - bladeLen * 0.85 + flutter,
      tx + pennantDir * 42,
      ty - bladeLen * 0.85 - flutter * 0.6
    );
    ctx.stroke();

    // Wind-driven sails (smoothly driven by sculpturePhase)
    ctx.translate(tx, ty);
    ctx.rotate(phase * 1.45);
    for (let i = 0; i < 4; i += 1) {
      ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = "#d4a962";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(bladeLen, 0);
      ctx.stroke();

      ctx.fillStyle =
        state.windCondition === "gust"
          ? "rgba(126, 232, 245, 0.24)"
          : state.windCondition === "lull"
          ? "rgba(233, 107, 107, 0.14)"
          : "rgba(232, 224, 206, 0.16)";
      ctx.strokeStyle = "rgba(240, 203, 133, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(bladeLen, -14);
      ctx.lineTo(bladeLen - 6, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = "#f0cb85";
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();

    // Level 2+ enhanced counter-rotating inner kinetic sculpture ring
    if (getCurrentLevel().id >= 2) {
      ctx.rotate(-phase * 2.6);
      ctx.strokeStyle = "rgba(126, 232, 245, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, bladeLen * 0.48, 0, Math.PI * 2);
      ctx.stroke();
      for (let j = 0; j < 3; j += 1) {
        const a = (j * Math.PI * 2) / 3;
        ctx.fillStyle = "rgba(240, 203, 133, 0.7)";
        ctx.beginPath();
        ctx.arc(Math.cos(a) * bladeLen * 0.48, Math.sin(a) * bladeLen * 0.48, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Gravity-aligned kinetic plumb pendulum on sculpture mast
    ctx.save();
    const sway = Math.sin(state.time * 2.4) * 0.08 + state.windForce * 0.18;
    const pendLen = 30;
    const px = tx;
    const py = ty + 34;
    ctx.translate(px, py);
    ctx.rotate(state.gravityAngle + sway);
    ctx.strokeStyle = "rgba(240, 203, 133, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, pendLen);
    ctx.stroke();
    ctx.fillStyle = "#d4a962";
    ctx.beginPath();
    ctx.arc(0, pendLen, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Clear visual feedback on canvas when a gust lull occurs
    if (state.lullBannerAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = state.lullBannerAlpha;
      ctx.fillStyle = "rgba(58, 22, 24, 0.86)";
      ctx.strokeStyle = "rgba(233, 107, 107, 0.8)";
      ctx.lineWidth = 1.5;
      const bw = 248;
      const bh = 28;
      const bx = w * 0.14 - bw / 2 + 40;
      const by = h - 78;
      ctx.beginPath();
      ctx.roundRect(Math.max(12, bx), by, bw, bh, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffb3b3";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("GUST LULL — PUMP TO RECOVER", Math.max(12, bx) + bw / 2, by + 18);
      ctx.restore();
    }
  }

  function drawAqueductReservoir(w, h) {
    const rx = w * 0.16;
    const ry = h * 0.14;
    const rw = w * 0.18;
    const rh = 62;

    ctx.save();
    ctx.fillStyle = "rgba(18, 35, 42, 0.85)";
    ctx.strokeStyle = "rgba(212, 169, 98, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 8);
    ctx.fill();
    ctx.stroke();

    // Reservoir water
    ctx.fillStyle = "rgba(60, 198, 216, 0.55)";
    ctx.fillRect(rx + 4, ry + 18, rw - 8, rh - 22);

    ctx.fillStyle = "#98b0b6";
    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillText("UPPER RESERVOIR", rx + 8, ry - 8);
    ctx.restore();
  }

  function drawPipeSegment(x1, y1, cx1, cy1, cx2, cy2, x2, y2, flow, isActiveLane) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = isActiveLane
      ? "rgba(240, 203, 133, 0.75)"
      : "rgba(212, 169, 98, 0.28)";
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x2, y2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(14, 28, 34, 0.92)";
    ctx.lineWidth = 7.5;
    ctx.stroke();

    if (flow !== 0) {
      const flowSpeed = Math.abs(flow);
      const flowDir = flow > 0 ? 1 : -1;
      ctx.strokeStyle = flow > 0 ? "#5be0f2" : "#e9916b";
      ctx.lineWidth = Math.min(6.5, 3.2 + flowSpeed * 2.4);
      ctx.setLineDash([13, 9]);
      ctx.lineDashOffset = -flowDir * state.time * (95 + flowSpeed * 115);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawSiphonPipe(w, h) {
    const level = getCurrentLevel();
    const startX = w * 0.34;
    const startY = h * 0.22;
    const valveX = state.geometry.crankX + 26;
    const valveY = state.geometry.crankY - state.geometry.crankRadius - 26;

    // Main feed pipe from reservoir to diverter valve
    drawPipeSegment(
      startX,
      startY,
      state.geometry.crankX - 40,
      startY - 35,
      state.geometry.crankX - 5,
      valveY - 20,
      valveX,
      valveY,
      state.siphonFlow,
      true
    );

    if (!level.dualLaneEnabled) {
      drawPipeSegment(
        valveX,
        valveY,
        valveX + 60,
        valveY + 10,
        w * 0.72 - 35,
        h * 0.34 - 50,
        w * 0.72,
        h * 0.34,
        state.siphonFlowA,
        true
      );
      return;
    }

    // Dual-lane split: Lane A -> Vessel A, Lane B -> Vessel B
    const endAX = w * 0.625;
    const endAY = h * 0.34;
    const endBX = w * 0.765;
    const endBY = h * 0.4;

    drawPipeSegment(
      valveX,
      valveY,
      valveX + 36,
      valveY - 12,
      endAX - 24,
      endAY - 36,
      endAX,
      endAY,
      state.siphonFlowA,
      state.activeLane === "A"
    );

    drawPipeSegment(
      valveX,
      valveY,
      valveX + 54,
      valveY + 28,
      endBX - 36,
      endBY - 42,
      endBX,
      endBY,
      state.siphonFlowB,
      state.activeLane === "B"
    );

    // Interactive brass diverter valve
    ctx.save();
    ctx.fillStyle = "#1a2d35";
    ctx.strokeStyle = "#f0cb85";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(valveX, valveY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#5be0f2";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(state.activeLane, valveX, valveY + 3.5);
    ctx.fillStyle = "#f0cb85";
    ctx.font = "600 10px Inter, sans-serif";
    ctx.fillText(`LANE ${state.activeLane} [S]`, valveX, valveY - 18);
    ctx.restore();
  }

  function drawAuxiliaryGears() {
    const level = getCurrentLevel();
    const { crankX: cx, crankY: cy, crankRadius: cr } = state.geometry;
    const grav = getGravityVector();

    for (const g of state.gears) {
      g.r = cr * g.radiusScale;
      const meshDist = cr + g.r + 3 + (1 - g.engageProgress) * 15;
      g.x = cx + Math.cos(g.angleRad) * meshDist + grav.x * 2;
      g.y = cy + Math.sin(g.angleRad) * meshDist + grav.y * 2;

      const aligned = g.notch === 0;
      if (g.engageProgress > 0.72 && Math.abs(state.crankVelocity) > 0.15) {
        const contactX = cx + Math.cos(g.angleRad) * (cr + 2);
        const contactY = cy + Math.sin(g.angleRad) * (cr + 2);
        ctx.save();
        ctx.fillStyle = "rgba(126, 232, 245, 0.55)";
        ctx.beginPath();
        ctx.arc(contactX, contactY, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(g.x, g.y);

      // Fixed housing alignment index marker (top of gear)
      ctx.fillStyle = aligned ? "#4fd198" : "#f0cb85";
      ctx.beginPath();
      ctx.arc(0, -g.r - 7, 3, 0, Math.PI * 2);
      ctx.fill();

      // Hover ring for interactive gears
      if (level.gearPuzzleEnabled && g.hovered) {
        ctx.strokeStyle = "rgba(126, 232, 245, 0.75)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, g.r + 7, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.rotate(g.spinAngle + g.displayNotchAngle);

      // Gear teeth
      ctx.fillStyle = aligned ? "#c99b56" : "#8b5c47";
      for (let i = 0; i < g.teeth; i += 1) {
        const a = (i / g.teeth) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.fillRect(g.r - 3, -3.5, 7, 7);
        ctx.restore();
      }

      // Gear body
      ctx.fillStyle = "#172930";
      ctx.strokeStyle = aligned ? "#4fd198" : "#e96b6b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, g.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Spokes
      ctx.strokeStyle = aligned ? "#d4a962" : "#a66c55";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        const a = (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (g.r - 3), Math.sin(a) * (g.r - 3));
        ctx.stroke();
      }

      // Rotating alignment keyway dot (at top when notch === 0 & spinAngle === 0)
      ctx.fillStyle = aligned ? "#4fd198" : "#ff8d8d";
      ctx.beginPath();
      ctx.arc(0, -g.r * 0.65, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      if (level.gearPuzzleEnabled && !aligned) {
        ctx.save();
        ctx.fillStyle = "#ffb3b3";
        ctx.font = "700 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${g.label} ALIGN`, g.x, g.y + g.r + 14);
        ctx.restore();
      }
    }
  }

  function drawMomentumCrank() {
    const { crankX: cx, crankY: cy, crankRadius: r } = state.geometry;
    const level = getCurrentLevel();

    ctx.save();
    // Linkage frame stand
    ctx.strokeStyle = "rgba(200, 116, 75, 0.55)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 42, state.geometry.height - 42);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + 42, state.geometry.height - 42);
    ctx.stroke();

    // Threshold halo ring
    const isPumping = state.crankVelocity >= level.siphonThreshold;
    ctx.strokeStyle = isPumping
      ? "rgba(79, 209, 152, 0.45)"
      : state.crankHovered
      ? "rgba(240, 203, 133, 0.5)"
      : "rgba(212, 169, 98, 0.2)";
    ctx.lineWidth = isPumping ? 4 : 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
    ctx.stroke();

    // Impulse flash ring
    if (state.crankPulseFlash > 0) {
      ctx.strokeStyle =
        state.crankPulseDir > 0
          ? `rgba(126, 232, 245, ${state.crankPulseFlash * 0.75})`
          : `rgba(233, 145, 107, ${state.crankPulseFlash * 0.75})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 14 + (1 - state.crankPulseFlash) * 22, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Rotating gear & spokes
    ctx.translate(cx, cy);
    ctx.rotate(state.crankAngle);

    // Gear teeth
    const teeth = 16;
    ctx.fillStyle = "#b58545";
    for (let i = 0; i < teeth; i += 1) {
      const a = (i / teeth) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillRect(r - 4, -5, 10, 10);
      ctx.restore();
    }

    // Outer brass rim
    ctx.fillStyle = "#1a2d35";
    ctx.strokeStyle = "#f0cb85";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spokes
    ctx.strokeStyle = "#d4a962";
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
      ctx.stroke();
    }

    // Crank handle pin
    ctx.fillStyle = "#5be0f2";
    ctx.strokeStyle = "#0e1a20";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(r * 0.68, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Center hub
    ctx.fillStyle = "#f0cb85";
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Label & floating action feedback below/above crank
    ctx.save();
    ctx.fillStyle = isPumping
      ? "#4fd198"
      : state.crankVelocity <= -level.siphonThreshold
      ? "#e9916b"
      : "#98b0b6";
    ctx.font = "600 11px Inter, sans-serif";
    ctx.textAlign = "center";
    const gearsReady = !level.gearPuzzleEnabled || areAllGearsAligned();
    ctx.fillText(
      !gearsReady
        ? "GEARS DISENGAGED — CLICK GEARS / [E]"
        : isPumping
        ? "SIPHON FLOWING (CW)"
        : state.crankVelocity <= -level.siphonThreshold
        ? "REVERSE DRAIN (CCW)"
        : "DRAG CRANK OR SPACE / A-D",
      cx,
      cy + r + 32
    );

    for (const fb of state.actionFeedbacks) {
      const yOffset = (1 - fb.life) * 24;
      ctx.fillStyle =
        fb.dir > 0
          ? `rgba(126, 232, 245, ${fb.life})`
          : `rgba(233, 145, 107, ${fb.life})`;
      ctx.font = "700 13px Inter, sans-serif";
      ctx.fillText(fb.text, cx, cy - r - 18 - yOffset);
    }
    ctx.restore();
  }

  function drawSingleVessel(opts) {
    const {
      vx,
      vy,
      vw,
      vh,
      actualLevel,
      displayLevel,
      targetLevel,
      range,
      zone,
      bubbles,
      waveAmp,
      title,
      isActiveLane,
      showMinMax
    } = opts;

    ctx.save();
    // Vessel glass body
    ctx.fillStyle = "rgba(15, 30, 36, 0.78)";
    ctx.strokeStyle =
      zone === "match"
        ? "rgba(79, 209, 152, 0.9)"
        : zone === "above"
        ? "rgba(233, 107, 107, 0.85)"
        : isActiveLane
        ? "rgba(126, 232, 245, 0.75)"
        : "rgba(154, 198, 206, 0.4)";
    ctx.lineWidth = zone === "match" || isActiveLane ? 2.8 : 2;
    ctx.beginPath();
    ctx.roundRect(vx, vy, vw, vh, 10);
    ctx.fill();
    ctx.stroke();

    // Target range shaded zone
    const rangeTopY = vy + vh - (vh - 8) * range.max - 4;
    const rangeBotY = vy + vh - (vh - 8) * range.min - 4;
    ctx.fillStyle = zone === "match" ? "rgba(79, 209, 152, 0.24)" : "rgba(79, 209, 152, 0.12)";
    ctx.fillRect(vx + 3, rangeTopY, vw - 6, Math.max(4, rangeBotY - rangeTopY));

    // Animated water fill (strictly clipped inside vessel boundaries)
    const fillH = Math.max(0, (vh - 8) * displayLevel);
    if (fillH > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(vx + 2, vy + 2, vw - 4, vh - 4, 8);
      ctx.clip();

      const grav = getGravityVector();
      const waterTop = vy + vh - 4 - fillH;
      const grad = ctx.createLinearGradient(0, waterTop, 0, vy + vh);
      if (zone === "match") {
        grad.addColorStop(0, "rgba(126, 245, 196, 0.88)");
        grad.addColorStop(1, "rgba(38, 163, 118, 0.94)");
      } else if (zone === "above") {
        grad.addColorStop(0, "rgba(245, 156, 126, 0.88)");
        grad.addColorStop(1, "rgba(186, 74, 74, 0.94)");
      } else {
        grad.addColorStop(0, "rgba(126, 232, 245, 0.85)");
        grad.addColorStop(1, "rgba(29, 141, 163, 0.92)");
      }
      ctx.fillStyle = grad;

      const surfaceTilt = state.waterSlosh;
      const upwardLift = grav.y < -0.5 ? Math.sin(state.time * 5) * 1.8 : 0;
      ctx.beginPath();
      ctx.moveTo(vx, vy + vh);
      ctx.lineTo(vx, waterTop - surfaceTilt);
      for (let x = 0; x <= vw; x += 6) {
        const normX = (x - vw / 2) / (vw / 2);
        const wave = Math.sin(state.time * 4.5 + x * 0.14) * waveAmp + upwardLift;
        ctx.lineTo(vx + x, waterTop + wave + normX * surfaceTilt);
      }
      ctx.lineTo(vx + vw, vy + vh);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(235, 252, 255, 0.55)";
      for (const b of bubbles) {
        const bx = vx + 6 + b.rx * (vw - 12);
        const by = vy + 4 + b.ry * (vh - 8);
        if (by > waterTop + 4) {
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Glass specular highlight & brass top/bottom collars
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    ctx.fillRect(vx + 6, vy + 8, 5, vh - 16);
    ctx.fillStyle = "rgba(212, 169, 98, 0.45)";
    ctx.fillRect(vx - 2, vy - 2, vw + 4, 4);
    ctx.fillRect(vx - 2, vy + vh - 2, vw + 4, 4);

    // Ticks
    ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i += 1) {
      const ty = vy + vh - (vh * i) / 5;
      ctx.beginPath();
      ctx.moveTo(vx + 4, ty);
      ctx.lineTo(vx + 14, ty);
      ctx.stroke();
    }
    if (showMinMax) {
      ctx.fillStyle = "rgba(152, 176, 182, 0.85)";
      ctx.font = "600 9px Inter, sans-serif";
      ctx.fillText("MAX", vx + 6, vy + 13);
      ctx.fillText("MIN", vx + 6, vy + vh - 7);
    }

    // Target line
    const targetY = vy + vh - (vh - 8) * targetLevel - 4;
    ctx.strokeStyle = zone === "match" || state.gateOpen ? "#4fd198" : "#f0cb85";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(vx - 6, targetY);
    ctx.lineTo(vx + vw + 6, targetY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = zone === "match" || state.gateOpen ? "#4fd198" : "#f0cb85";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.fillText(`${Math.round(range.min * 100)}–${Math.round(range.max * 100)}%`, vx, rangeTopY - 5);

    ctx.fillStyle = zone === "match" ? "#4fd198" : zone === "above" ? "#e96b6b" : "#98b0b6";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.fillText(`${title} ${Math.round(actualLevel * 100)}%`, vx, vy - 10);

    // Status indicator below/inside vessel
    const needLabel =
      zone === "match" ? "READY ✓" : zone === "above" ? "OVER (CCW)" : "NEEDS WATER";
    ctx.fillStyle =
      zone === "match" ? "#4fd198" : zone === "above" ? "#e96b6b" : "#7ee8f5";
    ctx.font = "700 9px Inter, sans-serif";
    ctx.fillText(needLabel, vx + 6, vy + vh + 14);
    ctx.restore();
  }

  function drawReceivingVessel(w, h) {
    const level = getCurrentLevel();
    if (!level.dualLaneEnabled) {
      const vy = h * 0.33;
      drawSingleVessel({
        vx: w * 0.67,
        vy,
        vw: Math.min(118, w * 0.15),
        vh: h - 42 - vy,
        actualLevel: state.vesselLevel,
        displayLevel: state.displayVesselLevel,
        targetLevel: getTargetForLane(level, "A"),
        range: getTargetRange(level, "A"),
        zone: getVesselZone(level, "A"),
        bubbles: state.bubbles,
        waveAmp: state.waterWaveAmp,
        title: "VESSEL",
        isActiveLane: true,
        showMinMax: true
      });
      return;
    }

    const vw = Math.min(82, w * 0.105);
    const vyA = h * 0.33;
    const vyB = h * 0.39;
    drawSingleVessel({
      vx: w * 0.585,
      vy: vyA,
      vw,
      vh: h - 42 - vyA,
      actualLevel: state.vesselLevel,
      displayLevel: state.displayVesselLevel,
      targetLevel: getTargetForLane(level, "A"),
      range: getTargetRange(level, "A"),
      zone: getVesselZone(level, "A"),
      bubbles: state.bubbles,
      waveAmp: state.waterWaveAmp,
      title: "V-A",
      isActiveLane: state.activeLane === "A",
      showMinMax: true
    });

    drawSingleVessel({
      vx: w * 0.725,
      vy: vyB,
      vw,
      vh: h - 42 - vyB,
      actualLevel: state.vesselLevelB,
      displayLevel: state.displayVesselLevelB,
      targetLevel: getTargetForLane(level, "B"),
      range: getTargetRange(level, "B"),
      zone: getVesselZone(level, "B"),
      bubbles: state.bubblesB,
      waveAmp: state.waterWaveAmpB,
      title: "V-B",
      isActiveLane: state.activeLane === "B",
      showMinMax: false
    });
  }

  function drawSingleGate(gx, groundY, gateW, gateH, isOpen, progress, attemptTimer, rejectedMsg, label, w) {
    const slideOffset = progress * 64;
    const rattleX = attemptTimer > 0 ? Math.sin(state.time * 55) * 2.5 * attemptTimer : 0;

    ctx.save();
    ctx.fillStyle = "#22363e";
    ctx.strokeStyle = rejectedMsg ? "#e96b6b" : "#d4a962";
    ctx.lineWidth = 2;
    ctx.fillRect(gx - 5, groundY - gateH - 10, gateW + 10, gateH + 10);
    ctx.strokeRect(gx - 5, groundY - gateH - 10, gateW + 10, gateH + 10);

    ctx.fillStyle = isOpen ? "#4fd198" : rejectedMsg ? "#e96b6b" : "#c8744b";
    ctx.fillRect(gx + rattleX, groundY - gateH - slideOffset, gateW, gateH);

    // Active / Inactive gate status beacon light
    ctx.fillStyle = isOpen ? "#4fd198" : rejectedMsg ? "#e96b6b" : "#d4a962";
    ctx.beginPath();
    ctx.arc(gx + gateW / 2, groundY - gateH - 5, 3.5, 0, Math.PI * 2);
    ctx.fill();

    if (isOpen && progress > 0.15) {
      ctx.fillStyle = "rgba(91, 224, 242, 0.75)";
      ctx.fillRect(gx + 3, groundY - 22 * progress, w - gx, 22 * progress);
    }

    // Gate timing window bar on Level 4+
    const level = getCurrentLevel();
    if (level.gateTimingEnabled && !isOpen) {
      const p = 0.5 + 0.5 * Math.sin(state.gateWindowPhase);
      const barY = groundY - gateH - 8;
      ctx.fillStyle = "rgba(12, 22, 27, 0.9)";
      ctx.fillRect(gx - 4, barY, gateW + 8, 5);
      ctx.fillStyle = p >= 0.28 ? "#4fd198" : "#e96b6b";
      ctx.fillRect(gx - 4, barY, (gateW + 8) * p, 5);
    }

    ctx.fillStyle = isOpen ? "#4fd198" : rejectedMsg ? "#e96b6b" : "#f0cb85";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      isOpen ? `${label} OPEN` : rejectedMsg ? `${label}: ${rejectedMsg}` : `${label} [G]`,
      gx + gateW / 2,
      groundY - gateH - 18
    );
    ctx.restore();
  }

  function drawSluiceGate(w, h) {
    const level = getCurrentLevel();
    const groundY = h - 42;
    if (!level.dualLaneEnabled) {
      drawSingleGate(
        w * 0.85,
        groundY,
        24,
        96,
        state.gateOpen,
        state.gateProgress,
        state.gateAttemptTimer,
        state.gateRejectedMsg,
        "GATE",
        w
      );
      return;
    }

    drawSingleGate(
      w * 0.84,
      groundY,
      20,
      92,
      state.gateOpen,
      state.gateProgress,
      state.gateAttemptTimer,
      state.gateRejectedMsg,
      "G-A",
      w
    );
    drawSingleGate(
      w * 0.915,
      groundY,
      20,
      78,
      state.gateOpenB,
      state.gateProgressB,
      state.gateAttemptTimerB,
      state.gateRejectedMsgB,
      "G-B",
      w
    );
  }

  function drawParticles() {
    ctx.save();
    for (const p of state.particles) {
      ctx.fillStyle = `rgba(126, 232, 245, ${Math.max(0, p.life)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const sp of state.splashes) {
      ctx.fillStyle = `rgba(210, 250, 255, ${Math.max(0, sp.life)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ============================================================================
  // 7. HUD, LEVEL LIST & OVERLAY UPDATES
  // ============================================================================
  function updateHUD() {
    const level = getCurrentLevel();
    const windKt = (state.windForce * 18).toFixed(1);
    const windPct = Math.max(0, Math.min(100, (state.windForce + 0.6) / 1.2 * 100));

    dom.windValue.textContent = `${state.windForce >= 0 ? "+" : ""}${windKt} kt`;
    dom.windArrow.style.transform = state.windForce >= 0 ? "rotate(0deg)" : "rotate(180deg)";
    dom.windArrow.style.color =
      state.windCondition === "lull"
        ? "#e96b6b"
        : state.windForce >= 0
        ? "#7ee8f5"
        : "#e9916b";
    dom.windBarFill.style.width = `${windPct}%`;

    const windLabels = {
      calm: "Calm Breeze",
      steady: "Steady Wind",
      gust: "Strong Gust!",
      lull: "Gust Lull!"
    };
    if (state.windWarningTimer > 0 && state.upcomingWindCondition) {
      dom.windStateLabel.textContent =
        state.upcomingWindCondition === "gust" ? "⚠ Gust Incoming!" : "⚠ Lull Incoming!";
    } else {
      dom.windStateLabel.textContent = windLabels[state.windCondition] || "Steady Wind";
    }
    dom.windCard.classList.toggle("lull", state.windCondition === "lull");
    dom.windCard.classList.toggle("gust", state.windCondition === "gust");
    dom.windStateLabel.classList.toggle("lull-text", state.windCondition === "lull");
    dom.windStateLabel.classList.toggle("gust-text", state.windCondition === "gust");

    // Crank Momentum & Water-Flow HUD
    const momPct = Math.round((state.crankVelocity / 1.5) * 100);
    const momBarPct = Math.min(100, Math.abs(momPct));
    const thresholdPct = Math.round((level.siphonThreshold / 1.5) * 100);
    const dirLabel =
      state.crankVelocity > 0.02 ? "CW" : state.crankVelocity < -0.02 ? "CCW" : "Idle";

    dom.momentumValue.textContent = `${momPct > 0 ? "+" : ""}${momPct}% (${dirLabel})`;
    dom.momentumBarFill.style.width = `${momBarPct}%`;
    dom.momentumBarFill.classList.toggle("active", state.siphonFlow > 0);
    dom.momentumBarFill.classList.toggle("reverse", state.crankVelocity < -0.02);
    dom.momentumThresholdMarker.style.left = `${thresholdPct}%`;

    dom.actionsValue.textContent = `${state.actionsLeft} / ${level.maxActions}`;
    const rpm = Math.round(Math.abs(state.crankVelocity) * 120);
    const flowText =
      state.siphonFlow > 0
        ? `Flow: ${(state.siphonFlow * 2.4).toFixed(1)} L/s`
        : state.siphonFlow < 0
        ? "Flow: Reverse Drain"
        : "Flow: Stopped";
    dom.crankRpmValue.textContent = `${rpm} RPM · ${flowText}`;
    dom.flowStatusValue.textContent =
      state.siphonFlow > 0
        ? "Siphon: Active"
        : state.siphonFlow < 0
        ? "Siphon: Draining"
        : level.gearPuzzleEnabled && !areAllGearsAligned()
        ? "Siphon: Gears Disengaged"
        : "Siphon: Low Momentum";

    const alignedCount = state.gears.filter((g) => g.notch === 0).length;
    const totalGears = state.gears.length;
    const gearsAligned = areAllGearsAligned();
    dom.gearControlRow.classList.toggle("hidden", !level.gearPuzzleEnabled);
    if (level.gearPuzzleEnabled) {
      dom.gearStatusValue.textContent = gearsAligned
        ? `Gears: ${alignedCount}/${totalGears} Engaged`
        : `Gears: ${alignedCount}/${totalGears} (Align [E])`;
      dom.gearControlLabel.textContent = `Gears: ${alignedCount}/${totalGears}`;
    } else {
      dom.gearStatusValue.textContent = "Gears: Engaged (L1)";
    }
    dom.gearStatusValue.classList.toggle("gear-aligned", !level.gearPuzzleEnabled || gearsAligned);
    dom.gearStatusValue.classList.toggle("gear-misaligned", level.gearPuzzleEnabled && !gearsAligned);

    // Vessel Level & Target Range HUD (Single or Dual-Lane)
    const rangeA = getTargetRange(level, "A");
    const zoneA = getVesselZone(level, "A");
    const vesselPct = Math.round(state.vesselLevel * 100);
    dom.vesselValue.textContent = level.dualLaneEnabled ? `A: ${vesselPct}%` : `${vesselPct}%`;
    dom.vesselTargetValue.textContent = `Target ${Math.round(rangeA.min * 100)}–${Math.round(
      rangeA.max * 100
    )}%`;
    dom.vesselBarFill.style.width = `${vesselPct}%`;
    dom.vesselBarFill.classList.toggle("match", zoneA === "match");
    dom.vesselBarFill.classList.toggle("above", zoneA === "above");
    dom.vesselTargetBand.style.left = `${Math.round(rangeA.min * 100)}%`;
    dom.vesselTargetBand.style.width = `${Math.max(2, Math.round((rangeA.max - rangeA.min) * 100))}%`;
    dom.vesselTargetMarker.style.left = `${Math.round(getTargetForLane(level, "A") * 100)}%`;

    dom.vesselBRow.classList.toggle("hidden", !level.dualLaneEnabled);
    dom.laneSwitchRow.classList.toggle("hidden", !level.dualLaneEnabled);

    const readyGate = isReadyToOpenGate(level);
    let anyAbove = zoneA === "above";
    if (level.dualLaneEnabled) {
      const rangeB = getTargetRange(level, "B");
      const zoneB = getVesselZone(level, "B");
      const pctB = Math.round(state.vesselLevelB * 100);
      dom.vesselBValue.textContent = `B: ${pctB}%`;
      dom.vesselBTargetValue.textContent = `Target ${Math.round(rangeB.min * 100)}–${Math.round(
        rangeB.max * 100
      )}%`;
      dom.vesselBBarFill.style.width = `${pctB}%`;
      dom.vesselBBarFill.classList.toggle("match", zoneB === "match");
      dom.vesselBBarFill.classList.toggle("above", zoneB === "above");
      dom.vesselBTargetBand.style.left = `${Math.round(rangeB.min * 100)}%`;
      dom.vesselBTargetBand.style.width = `${Math.max(
        2,
        Math.round((rangeB.max - rangeB.min) * 100)
      )}%`;
      dom.vesselBTargetMarker.style.left = `${Math.round(getTargetForLane(level, "B") * 100)}%`;

      dom.laneABtn.classList.toggle("active", state.activeLane === "A");
      dom.laneBBtn.classList.toggle("active", state.activeLane === "B");
      anyAbove = anyAbove || zoneB === "above";

      if (readyGate) {
        dom.vesselZoneLabel.textContent = "Both Ready — Open Gate!";
      } else if (zoneA !== "match" && zoneB !== "match") {
        dom.vesselZoneLabel.textContent = `Active: Lane ${state.activeLane} · Both Need Adjust`;
      } else {
        const needLane = zoneA !== "match" ? "A" : "B";
        dom.vesselZoneLabel.textContent = `Lane ${needLane} Needs ${
          (needLane === "A" ? zoneA : zoneB) === "above" ? "CCW Drain" : "Water"
        }`;
      }
    } else {
      dom.vesselZoneLabel.textContent =
        zoneA === "match"
          ? "In Target Range — Ready!"
          : zoneA === "above"
          ? "Above Target (Use CCW)"
          : "Below Target";
    }
    dom.vesselZoneLabel.classList.toggle("zone-match", readyGate);
    dom.vesselZoneLabel.classList.toggle("zone-above", !readyGate && anyAbove);

    // Gate Status & Inline Trigger
    const dirKey = GRAVITY_DIRECTIONS[state.gravityIndex];
    dom.gravityValue.textContent = GRAVITY_LABELS[dirKey];
    dom.gravityArrow.style.transform = `rotate(${state.gravityIndex * 90}deg)`;
    const rotateEvery = level.gravityRotateEvery || 5;
    const isGravityWarning =
      level.gravityEnabled && state.gravityActionCounter === rotateEvery - 1 && state.phase === "playing";
    if (level.gravityEnabled) {
      const remaining = rotateEvery - state.gravityActionCounter;
      dom.gravityCounterValue.textContent = isGravityWarning
        ? "⚠ Shift NEXT action!"
        : `Shift in ${remaining} / ${rotateEvery}`;
    } else {
      dom.gravityCounterValue.textContent = "Fixed (L1)";
    }
    dom.gravityCard.classList.toggle("shifted", state.gravityBannerTimer > 0.6);
    dom.gravityCard.classList.toggle("gravity-warn", isGravityWarning && state.gravityBannerTimer <= 0);
    dom.gravityCounterValue.classList.toggle("warn-text", isGravityWarning);

    const allGatesOpen = areAllGatesOpen(level);
    const anyGateRejected = Boolean(state.gateRejectedMsg || state.gateRejectedMsgB);
    if (level.dualLaneEnabled) {
      const aText = state.gateOpen ? "A:OPEN" : state.gateRejectedMsg || "A:LOCK";
      const bText = state.gateOpenB ? "B:OPEN" : state.gateRejectedMsgB || "B:LOCK";
      const stagePrefix = (level.stagesTotal || 1) > 1 ? `S${state.stageIndex}/${level.stagesTotal} · ` : "";
      dom.gateStatusBadge.textContent = `${stagePrefix}${aText} · ${bText}`;
    } else {
      dom.gateStatusBadge.textContent = state.gateOpen
        ? "OPEN"
        : state.gateRejectedMsg
        ? state.gateRejectedMsg
        : "LOCKED";
    }
    dom.gateStatusBadge.classList.toggle("open", allGatesOpen);
    dom.gateStatusBadge.classList.toggle("rejected", !allGatesOpen && anyGateRejected);

    const timingOk = isGateTimingOptimal(level);
    const anyGateReadyToTrigger =
      ((zoneA === "match" && !state.gateOpen) ||
        (level.dualLaneEnabled && getVesselZone(level, "B") === "match" && !state.gateOpenB)) &&
      timingOk;
    dom.openGateBtn.classList.toggle("ready", anyGateReadyToTrigger && !allGatesOpen);
    dom.openGateBtn.disabled = allGatesOpen;
    dom.openGateBtn.textContent = allGatesOpen
      ? "Gates Open"
      : level.gateTimingEnabled && !timingOk
      ? "Wait Timing..."
      : "Open Gate (G)";

    dom.crankStateLabel.textContent =
      state.siphonFlow > 0
        ? "Siphoning"
        : state.siphonFlow < 0
        ? "Draining"
        : rpm > 0
        ? "Coasting"
        : "Idle";

    if (state.phase === "playing") {
      dom.startBtn.textContent = "Pause";
    } else if (state.phase === "paused") {
      dom.startBtn.textContent = "Resume";
    } else {
      dom.startBtn.textContent = "Start";
    }
  }

  function renderLevelList() {
    dom.levelList.innerHTML = "";
    LEVELS.forEach((lvl, idx) => {
      const unlocked = lvl.id <= state.unlockedUpTo;
      const completed = state.completedLevels.includes(lvl.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-item${idx === state.levelIndex ? " active" : ""}${
        !unlocked ? " locked" : ""
      }`;
      btn.disabled = !unlocked;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === state.levelIndex));

      const badgeText = !unlocked
        ? "Locked"
        : completed
        ? "Done ✓"
        : lvl.tutorialEnabled
        ? "Tutorial"
        : "Unlocked";
      const badgeClass = !unlocked
        ? "level-pill locked"
        : completed
        ? "level-pill done"
        : lvl.tutorialEnabled
        ? "level-pill"
        : "level-pill foundation";

      btn.innerHTML = `
        <div class="level-item-top">
          <span>L${lvl.id}: ${lvl.name}</span>
          <span class="${badgeClass}">${badgeText}</span>
        </div>
        <div class="level-item-sub">Target ${Math.round(lvl.targetLevel * 100)}% · ${lvl.maxActions} Actions</div>
      `;

      btn.addEventListener("click", () => {
        if (!unlocked) return;
        loadLevel(idx, false);
      });

      dom.levelList.appendChild(btn);
    });
  }

  function renderLevelSelectGrid() {
    dom.levelSelectGrid.innerHTML = "";
    LEVELS.forEach((lvl, idx) => {
      const unlocked = lvl.id <= state.unlockedUpTo;
      const completed = state.completedLevels.includes(lvl.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `level-select-card${!unlocked ? " locked" : ""}${
        completed ? " completed" : ""
      }`;
      card.disabled = !unlocked;

      const statusBadge = !unlocked
        ? '<span class="level-pill locked">🔒 Locked</span>'
        : completed
        ? '<span class="level-pill done">Done ✓</span>'
        : '<span class="level-pill">Unlocked</span>';

      const targetText = lvl.dualLaneEnabled
        ? `Targets: ${Math.round(lvl.targetLevel * 100)}% &amp; ${Math.round((lvl.targetLevelB ?? 0.6) * 100)}%`
        : `Target: ${Math.round(lvl.targetLevel * 100)}%`;

      card.innerHTML = `
        <div class="level-select-head">
          <span>Level ${lvl.id}: ${lvl.name}</span>
          ${statusBadge}
        </div>
        <p class="level-select-desc">${lvl.description}</p>
        <div class="level-select-meta">${
          unlocked ? `${targetText} · ${lvl.maxActions} Actions` : `Complete Level ${lvl.id - 1} to unlock`
        }</div>
      `;

      card.addEventListener("click", () => {
        if (!unlocked) return;
        dom.levelSelectModal.classList.add("hidden");
        dom.mainMenuOverlay.classList.add("hidden");
        loadLevel(idx, true);
      });

      dom.levelSelectGrid.appendChild(card);
    });
  }

  function updateProgressUI() {
    const level = getCurrentLevel();
    const doneCount = state.completedLevels.length;
    const isDone = state.completedLevels.includes(level.id);
    const achCount = state.unlockedAchievements.length;

    dom.progressFraction.textContent = `${doneCount} / ${LEVELS.length} Done`;
    dom.progressCurrentLevel.textContent = `L${level.id} · ${isDone ? "Done ✓" : "Active"}`;
    dom.progressGatesCount.textContent = String(state.gatesOpenedTotal);
    dom.achievementsBtn.textContent = `Achievements (${achCount} / ${ACHIEVEMENTS.length})`;

    dom.menuProgressText.textContent = `Progress: ${doneCount} / ${LEVELS.length} Levels`;
    dom.menuAchievementsText.textContent = `${achCount} / ${ACHIEVEMENTS.length} Achievements`;
    dom.menuProgressFill.style.width = `${Math.round((doneCount / LEVELS.length) * 100)}%`;
  }

  function renderAchievementsGrid() {
    dom.achievementsGrid.innerHTML = "";
    for (const ach of ACHIEVEMENTS) {
      const unlocked = state.unlockedAchievements.includes(ach.id);
      const card = document.createElement("div");
      card.className = `achievement-card${unlocked ? " unlocked" : ""}`;
      card.innerHTML = `
        <div class="achievement-card-head">
          <span>${ach.title}</span>
          <span>${unlocked ? "★ Unlocked" : "Locked"}</span>
        </div>
        <p>${ach.desc}</p>
      `;
      dom.achievementsGrid.appendChild(card);
    }
  }

  function updateSettingsUI() {
    if (dom.progressSummaryText) {
      dom.progressSummaryText.textContent = `${state.unlockedUpTo} of ${LEVELS.length} levels unlocked (${state.completedLevels.length} completed).`;
    }
    if (dom.settingsMuteBtn) {
      dom.settingsMuteBtn.textContent = state.muted ? "Muted" : "Sound: On";
    }
  }

  function openMainMenu() {
    if (state.phase === "playing") {
      state.phase = "paused";
      updateOverlayUI();
      updateHUD();
    }
    dom.levelSelectModal.classList.add("hidden");
    dom.settingsModal.classList.add("hidden");
    dom.mainMenuOverlay.classList.remove("hidden");
  }

  function closeMainMenu() {
    dom.mainMenuOverlay.classList.add("hidden");
  }

  function updateTutorialUI() {
    const level = getCurrentLevel();
    const shouldShow =
      level.tutorialEnabled &&
      !state.tutorialDismissed &&
      state.phase === "playing" &&
      !state.gateOpen;

    dom.tutorialBanner.classList.toggle("hidden", !shouldShow);
    if (!shouldShow) return;

    const steps = {
      1: "Click/drag the crank CW (or press Space / D) to build momentum.",
      2: "Keep CW momentum above the green threshold so water flows into the vessel.",
      3: "Stop inside the green target range (70–80%), then press G or click Open Gate!"
    };
    dom.tutorialStepPill.textContent = `Step ${state.tutorialStep}/3`;
    dom.tutorialText.textContent = steps[state.tutorialStep] || steps[3];
  }

  function updateOverlayUI() {
    const level = getCurrentLevel();
    const show = state.phase !== "playing";
    dom.stageOverlay.classList.toggle("hidden", !show);
    if (!show) return;

    dom.overlayStats.classList.add("hidden");
    dom.overlayNextBtn.classList.add("hidden");

    if (state.phase === "ready") {
      dom.overlayKicker.textContent = level.kicker;
      dom.overlayTitle.textContent = level.name;
      dom.overlayDesc.textContent = level.description;
      dom.overlayPrimaryBtn.textContent = "Begin Simulation";
    } else if (state.phase === "paused") {
      dom.overlayKicker.textContent = "Simulation Paused";
      dom.overlayTitle.textContent = level.name;
      dom.overlayDesc.textContent = "Resume when you are ready to continue pumping the momentum crank.";
      dom.overlayPrimaryBtn.textContent = "Resume";
    } else if (state.phase === "won") {
      dom.overlayKicker.textContent =
        state.levelIndex === LEVELS.length - 1
          ? "Final Victory · All Stages Complete"
          : "Sluice Gate Opened";
      dom.overlayTitle.textContent = level.winTitle || "Level Complete!";
      dom.overlayDesc.textContent =
        state.levelIndex === LEVELS.length - 1
          ? `${level.winDesc} Summary: ${state.completedLevels.length}/${LEVELS.length} levels, ${state.gatesOpenedTotal} gates opened, ${state.unlockedAchievements.length}/${ACHIEVEMENTS.length} achievements.`
          : level.winDesc
          ? level.winDesc
          : level.dualLaneEnabled
          ? `Both vessels reached their target ranges (A: ${Math.round(
              state.vesselLevel * 100
            )}%, B: ${Math.round(state.vesselLevelB * 100)}%) and opened both sluice gates.`
          : `The vessel reached ${Math.round(
              state.vesselLevel * 100
            )}% capacity and unlocked the brass sluice gate.`;
      dom.overlayStats.classList.remove("hidden");
      dom.statWater.textContent = level.dualLaneEnabled
        ? `${Math.round(state.vesselLevel * 100)}% / ${Math.round(state.vesselLevelB * 100)}%`
        : `${Math.round(state.vesselLevel * 100)}%`;
      dom.statActions.textContent = `${state.actionsUsed} / ${level.maxActions}`;
      dom.statRpm.textContent = `${state.peakRpm} RPM`;
      dom.overlayPrimaryBtn.textContent = "Replay Level";
      dom.overlayNextBtn.classList.remove("hidden");
      dom.overlayNextBtn.textContent =
        state.levelIndex < LEVELS.length - 1 ? "Next Level" : "Play From Level 1";
    } else if (state.phase === "lost") {
      dom.overlayKicker.textContent = "Momentum Exhausted";
      dom.overlayTitle.textContent = "Out of Actions";
      dom.overlayDesc.textContent = `The crank stalled at ${Math.round(
        state.vesselLevel * 100
      )}% before reaching the ${Math.round(
        level.targetLevel * 100
      )}% target. Time your impulses with positive wind gusts!`;
      dom.overlayStats.classList.remove("hidden");
      dom.statWater.textContent = `${Math.round(state.vesselLevel * 100)}%`;
      dom.statActions.textContent = `${state.actionsUsed} / ${level.maxActions}`;
      dom.statRpm.textContent = `${state.peakRpm} RPM`;
      dom.overlayPrimaryBtn.textContent = "Try Again";
    }
  }

  function updateLevelInfoModal() {
    const level = getCurrentLevel();
    dom.infoModalKicker.textContent = `Level ${level.id} Configuration`;
    dom.infoModalTitle.textContent = level.name;
    dom.infoModalDesc.textContent = level.description;
    dom.specTarget.textContent = level.dualLaneEnabled
      ? `A: ${Math.round(level.targetLevel * 100)}% · B: ${Math.round((level.targetLevelB ?? 0.6) * 100)}%`
      : `${Math.round(level.targetLevel * 100)}%`;
    dom.specActions.textContent = `${level.maxActions} Actions`;
    dom.specWind.textContent = level.windLabel;
    dom.specScope.textContent = level.scopeLabel;
    dom.infoModalNote.textContent = level.note;
  }

  // ============================================================================
  // 8. INPUT HANDLERS (Mouse, Touch, Keyboard)
  // ============================================================================
  function attemptOpenGate(targetGate = null) {
    const level = getCurrentLevel();
    if (state.phase !== "playing" || areAllGatesOpen(level)) {
      return;
    }

    if (!level.dualLaneEnabled) {
      const zoneA = getVesselZone(level, "A");
      if (zoneA === "match") {
        state.gateOpen = true;
        state.gateRejectedMsg = "";
        state.gateAttemptTimer = 0;
        state.winCelebrationTimer = 0;
        recordGateOpened();
        AudioEngine.playGateOpen();
      } else {
        state.gateOpen = false;
        state.gateAttemptTimer = 0.75;
        state.gateRejectedMsg = zoneA === "below" ? "TOO LOW" : "TOO HIGH";
        state.gateFeedbackText =
          zoneA === "below"
            ? "Gate Locked: Fill Vessel into target range first!"
            : "Gate Locked: Overfilled — use CCW [A] to drain!";
        state.gateFeedbackTimer = 2.0;
        AudioEngine.playGateReject();
      }
      updateHUD();
      return;
    }

    // Dual-lane mode: Gate A and Gate B open independently when their vessel is in target range
    const zoneA = getVesselZone(level, "A");
    const zoneB = getVesselZone(level, "B");
    const timingOk = isGateTimingOptimal(level);
    let openedAny = false;
    let rejectedAny = false;

    const tryGateA = targetGate === "A" || (targetGate === null && !state.gateOpen);
    const tryGateB = targetGate === "B" || (targetGate === null && !state.gateOpenB);

    if (tryGateA && !state.gateOpen) {
      if (zoneA === "match" && timingOk) {
        state.gateOpen = true;
        state.gateRejectedMsg = "";
        state.gateAttemptTimer = 0;
        openedAny = true;
        recordGateOpened();
      } else if (zoneA === "match" && !timingOk) {
        state.gateAttemptTimer = 0.75;
        state.gateRejectedMsg = "TIMING";
        rejectedAny = true;
      } else if (targetGate === "A" || zoneB !== "match") {
        state.gateAttemptTimer = 0.75;
        state.gateRejectedMsg = zoneA === "below" ? "LOW" : "HIGH";
        rejectedAny = true;
      }
    }

    if (tryGateB && !state.gateOpenB) {
      if (zoneB === "match" && timingOk) {
        state.gateOpenB = true;
        state.gateRejectedMsgB = "";
        state.gateAttemptTimerB = 0;
        openedAny = true;
        recordGateOpened();
      } else if (zoneB === "match" && !timingOk) {
        state.gateAttemptTimerB = 0.75;
        state.gateRejectedMsgB = "TIMING";
        rejectedAny = true;
      } else if (targetGate === "B" || zoneA !== "match") {
        state.gateAttemptTimerB = 0.75;
        state.gateRejectedMsgB = zoneB === "below" ? "LOW" : "HIGH";
        rejectedAny = true;
      }
    }

    if (openedAny) {
      state.winCelebrationTimer = 0;
      state.gateFeedbackTimer = 0;
      AudioEngine.playGateOpen();
    } else if (rejectedAny) {
      if (state.gateRejectedMsg === "TIMING" || state.gateRejectedMsgB === "TIMING") {
        state.gateFeedbackText = "Gate Locked: Wait for the green timing bar!";
      } else {
        state.gateFeedbackText = "Gate Locked: Vessel must be inside its target range!";
      }
      state.gateFeedbackTimer = 2.0;
      AudioEngine.playGateReject();
    }
    updateHUD();
  }

  function getGearAtPoint(clientX, clientY) {
    const level = getCurrentLevel();
    if (!level.gearPuzzleEnabled) return -1;
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    return state.gears.findIndex((g) => Math.hypot(x - g.x, y - g.y) <= g.r + 14);
  }

  function isPointOnValve(clientX, clientY) {
    const level = getCurrentLevel();
    if (!level.dualLaneEnabled) return false;
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const vx = state.geometry.crankX + 26;
    const vy = state.geometry.crankY - state.geometry.crankRadius - 26;
    return Math.hypot(x - vx, y - vy) <= 22;
  }

  function isPointOnCrank(clientX, clientY) {
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dx = x - state.geometry.crankX;
    const dy = y - state.geometry.crankY;
    return Math.hypot(dx, dy) <= state.geometry.crankRadius + 24;
  }

  function getGateAtPoint(clientX, clientY) {
    const level = getCurrentLevel();
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const groundY = state.geometry.height - 42;
    if (y < groundY - 120 || y > groundY) return null;

    if (!level.dualLaneEnabled) {
      const gx = state.geometry.width * 0.85;
      return x >= gx - 16 && x <= gx + 42 ? "A" : null;
    }
    const gxA = state.geometry.width * 0.84;
    const gxB = state.geometry.width * 0.915;
    if (x >= gxA - 10 && x <= gxA + 30) return "A";
    if (x >= gxB - 10 && x <= gxB + 32) return "B";
    return null;
  }

  function getPointerAngleFromCrank(clientX, clientY) {
    const rect = dom.canvas.getBoundingClientRect();
    return Math.atan2(
      clientY - rect.top - state.geometry.crankY,
      clientX - rect.left - state.geometry.crankX
    );
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);

    dom.startBtn.addEventListener("click", startGame);
    dom.restartBtn.addEventListener("click", restartLevel);
    dom.menuBtn.addEventListener("click", openMainMenu);
    dom.overlayMenuBtn.addEventListener("click", openMainMenu);
    dom.muteBtn.addEventListener("click", toggleMute);
    dom.openGateBtn.addEventListener("click", () => attemptOpenGate(null));
    dom.laneABtn.addEventListener("click", () => switchLane("A"));
    dom.laneBBtn.addEventListener("click", () => switchLane("B"));
    dom.gearStepBtn.addEventListener("click", stepNextMisalignedGear);

    // Main Menu, Level Select & Settings navigation
    dom.menuPlayBtn.addEventListener("click", () => {
      closeMainMenu();
      const targetIdx = Math.max(0, Math.min(LEVELS.length - 1, state.unlockedUpTo - 1));
      loadLevel(targetIdx, true);
    });
    dom.menuLevelsBtn.addEventListener("click", () => {
      renderLevelSelectGrid();
      dom.levelSelectModal.classList.remove("hidden");
    });
    dom.closeLevelSelectBtn.addEventListener("click", () => {
      dom.levelSelectModal.classList.add("hidden");
    });
    dom.levelSelectBackBtn.addEventListener("click", () => {
      dom.levelSelectModal.classList.add("hidden");
      openMainMenu();
    });
    dom.levelSelectModal.addEventListener("click", (e) => {
      if (e.target === dom.levelSelectModal) dom.levelSelectModal.classList.add("hidden");
    });

    dom.menuHowToBtn.addEventListener("click", () => {
      dom.helpModal.classList.remove("hidden");
    });
    dom.menuSettingsBtn.addEventListener("click", () => {
      updateSettingsUI();
      dom.settingsModal.classList.remove("hidden");
    });
    dom.closeSettingsBtn.addEventListener("click", () => {
      dom.settingsModal.classList.add("hidden");
    });
    dom.settingsBackBtn.addEventListener("click", () => {
      dom.settingsModal.classList.add("hidden");
      openMainMenu();
    });
    dom.settingsModal.addEventListener("click", (e) => {
      if (e.target === dom.settingsModal) dom.settingsModal.classList.add("hidden");
    });
    dom.settingsMuteBtn.addEventListener("click", toggleMute);
    dom.resetProgressBtn.addEventListener("click", () => {
      dom.resetConfirmRow.classList.remove("hidden");
    });
    dom.confirmResetBtn.addEventListener("click", () => {
      dom.resetConfirmRow.classList.add("hidden");
      resetProgress();
    });
    dom.cancelResetBtn.addEventListener("click", () => {
      dom.resetConfirmRow.classList.add("hidden");
    });

    dom.achievementsBtn.addEventListener("click", () => {
      renderAchievementsGrid();
      dom.achievementsModal.classList.remove("hidden");
    });
    dom.closeAchievementsBtn.addEventListener("click", () => {
      dom.achievementsModal.classList.add("hidden");
    });
    dom.achievementsModal.addEventListener("click", (e) => {
      if (e.target === dom.achievementsModal) dom.achievementsModal.classList.add("hidden");
    });

    dom.overlayPrimaryBtn.addEventListener("click", () => {
      if (state.phase === "won" || state.phase === "lost") {
        restartLevel();
      } else {
        startGame();
      }
    });

    dom.overlayNextBtn.addEventListener("click", () => {
      if (state.levelIndex < LEVELS.length - 1) {
        loadLevel(state.levelIndex + 1, true);
      } else {
        loadLevel(0, true);
      }
    });

    // Pump buttons (CW and CCW) mouse/touch
    const startHoldPump = (btnEl, dir) => (e) => {
      e.preventDefault();
      btnEl.classList.add("pressed");
      triggerCrankImpulse(dir);
      state.holdActive = true;
      state.holdDirection = dir;
      state.holdTimer = 0;
    };
    const stopHoldPump = () => {
      dom.pumpBtn.classList.remove("pressed");
      dom.pumpCcwBtn.classList.remove("pressed");
      state.holdActive = false;
      state.holdTimer = 0;
    };

    dom.pumpBtn.addEventListener("pointerdown", startHoldPump(dom.pumpBtn, 1));
    dom.pumpCcwBtn.addEventListener("pointerdown", startHoldPump(dom.pumpCcwBtn, -1));
    window.addEventListener("pointerup", () => {
      stopHoldPump();
      if (state.isDraggingCrank && !state.dragTriggered) {
        triggerCrankImpulse(1);
      }
      state.isDraggingCrank = false;
    });
    window.addEventListener("pointercancel", () => {
      stopHoldPump();
      state.isDraggingCrank = false;
    });

    // Canvas crank drag/click, gear click, valve click & gate click interaction
    dom.canvas.addEventListener("pointermove", (e) => {
      state.crankHovered = isPointOnCrank(e.clientX, e.clientY);
      const hoveredIdx = getGearAtPoint(e.clientX, e.clientY);
      state.gears.forEach((g, idx) => {
        g.hovered = idx === hoveredIdx;
      });
      if (state.isDraggingCrank) {
        const angle = getPointerAngleFromCrank(e.clientX, e.clientY);
        let delta = angle - state.dragLastAngle;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        state.dragLastAngle = angle;
        state.dragAccumAngle += delta;

        if (Math.abs(state.dragAccumAngle) >= 0.34) {
          const dir = state.dragAccumAngle > 0 ? 1 : -1;
          triggerCrankImpulse(dir);
          state.dragAccumAngle = 0;
          state.dragTriggered = true;
        }
      }
    });

    dom.canvas.addEventListener("pointerdown", (e) => {
      const gearIdx = getGearAtPoint(e.clientX, e.clientY);
      if (gearIdx !== -1) {
        stepGear(gearIdx);
      } else if (isPointOnValve(e.clientX, e.clientY)) {
        switchLane();
      } else if (isPointOnCrank(e.clientX, e.clientY)) {
        state.isDraggingCrank = true;
        state.dragLastAngle = getPointerAngleFromCrank(e.clientX, e.clientY);
        state.dragAccumAngle = 0;
        state.dragTriggered = false;
      } else {
        const clickedGate = getGateAtPoint(e.clientX, e.clientY);
        if (clickedGate) {
          attemptOpenGate(clickedGate);
        }
      }
    });

    // Tutorial dismiss
    dom.tutorialDismissBtn.addEventListener("click", () => {
      state.tutorialDismissed = true;
      updateTutorialUI();
    });

    // Modals
    const toggleModal = (modalEl, btnEl, open) => {
      modalEl.classList.toggle("hidden", !open);
      btnEl.setAttribute("aria-expanded", String(open));
    };

    dom.levelInfoBtn.addEventListener("click", () => {
      updateLevelInfoModal();
      toggleModal(dom.infoModal, dom.levelInfoBtn, true);
    });
    dom.closeInfoModalBtn.addEventListener("click", () => {
      toggleModal(dom.infoModal, dom.levelInfoBtn, false);
    });
    dom.infoModal.addEventListener("click", (e) => {
      if (e.target === dom.infoModal) toggleModal(dom.infoModal, dom.levelInfoBtn, false);
    });

    dom.helpBtn.addEventListener("click", () => {
      toggleModal(dom.helpModal, dom.helpBtn, true);
    });
    dom.closeHelpModalBtn.addEventListener("click", () => {
      toggleModal(dom.helpModal, dom.helpBtn, false);
    });
    dom.helpModal.addEventListener("click", (e) => {
      if (e.target === dom.helpModal) toggleModal(dom.helpModal, dom.helpBtn, false);
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        toggleModal(dom.infoModal, dom.levelInfoBtn, false);
        toggleModal(dom.helpModal, dom.helpBtn, false);
        dom.levelSelectModal.classList.add("hidden");
        dom.settingsModal.classList.add("hidden");
        dom.achievementsModal.classList.add("hidden");
        return;
      }

      if (
        !dom.infoModal.classList.contains("hidden") ||
        !dom.helpModal.classList.contains("hidden") ||
        !dom.levelSelectModal.classList.contains("hidden") ||
        !dom.settingsModal.classList.contains("hidden") ||
        !dom.achievementsModal.classList.contains("hidden") ||
        !dom.mainMenuOverlay.classList.contains("hidden")
      ) {
        return;
      }

      if (
        e.code === "Space" ||
        e.key === "w" ||
        e.key === "W" ||
        e.key === "d" ||
        e.key === "D" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault();
        if (!e.repeat) {
          dom.pumpBtn.classList.add("pressed");
          triggerCrankImpulse(1);
        }
      } else if (
        e.key === "a" ||
        e.key === "A" ||
        e.key === "q" ||
        e.key === "Q" ||
        e.key === "ArrowLeft"
      ) {
        e.preventDefault();
        if (!e.repeat) {
          dom.pumpCcwBtn.classList.add("pressed");
          triggerCrankImpulse(-1);
        }
      } else if (e.key === "e" || e.key === "E") {
        if (getCurrentLevel().gearPuzzleEnabled && state.phase === "playing") {
          e.preventDefault();
          stepNextMisalignedGear();
        }
      } else if (e.key === "s" || e.key === "S" || e.key === "ArrowDown" || e.key === "Tab") {
        if (getCurrentLevel().dualLaneEnabled && state.phase === "playing") {
          e.preventDefault();
          switchLane();
        }
      } else if (e.key === "g" || e.key === "G" || e.key === "Enter") {
        if (state.phase === "playing") {
          e.preventDefault();
          attemptOpenGate();
        }
      } else if (e.key === "r" || e.key === "R") {
        restartLevel();
      } else if (e.key === "m" || e.key === "M") {
        toggleMute();
      } else if (e.key === "p" || e.key === "P") {
        if (state.phase === "playing" || state.phase === "paused") {
          startGame();
        }
      } else if (e.key >= "1" && e.key <= "5") {
        const targetLvl = Number(e.key);
        if (targetLvl <= state.unlockedUpTo) {
          loadLevel(targetLvl - 1, false);
        }
      }
    });

    window.addEventListener("keyup", (e) => {
      if (
        e.code === "Space" ||
        e.key === "w" ||
        e.key === "W" ||
        e.key === "d" ||
        e.key === "D" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowRight"
      ) {
        dom.pumpBtn.classList.remove("pressed");
      } else if (
        e.key === "a" ||
        e.key === "A" ||
        e.key === "q" ||
        e.key === "Q" ||
        e.key === "ArrowLeft"
      ) {
        dom.pumpCcwBtn.classList.remove("pressed");
      }
    });
  }

  // ============================================================================
  // 9. MAIN ANIMATION LOOP
  // ============================================================================
  let lastTimestamp = 0;

  function loop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;

    updateSimulation(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Bootstrap
  loadProgress();
  initWindStreaks();
  resizeCanvas();
  bindEvents();
  loadLevel(0, false);
  renderLevelSelectGrid();
  renderAchievementsGrid();
  updateSettingsUI();
  updateProgressUI();
  requestAnimationFrame(loop);
})();
