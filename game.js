const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const hpFill = document.getElementById("hpFill");
const hpText = document.getElementById("hpText");
const xpFill = document.getElementById("xpFill");
const xpText = document.getElementById("xpText");
const bossFill = document.getElementById("bossFill");
const bossText = document.getElementById("bossText");
const bossName = document.getElementById("bossName");
const levelText = document.getElementById("levelText");
const killsText = document.getElementById("killsText");
const timeText = document.getElementById("timeText");
const powerText = document.getElementById("powerText");
const shieldText = document.getElementById("shieldText");
const skillsPanel = document.getElementById("skillsPanel");
const bossHud = document.getElementById("bossHud");

const startOverlay = document.getElementById("startOverlay");
const levelOverlay = document.getElementById("levelOverlay");
const pauseOverlay = document.getElementById("pauseOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");
const upgradeGrid = document.getElementById("upgradeGrid");
const summaryText = document.getElementById("summaryText");
const metaOverlay = document.getElementById("metaOverlay");
const leaderboardOverlay = document.getElementById("leaderboardOverlay");
const shareOverlay = document.getElementById("shareOverlay");
const talentGrid = document.getElementById("talentGrid");
const metaSummaryText = document.getElementById("metaSummaryText");
const metaWalletText = document.getElementById("metaWalletText");
const leaderboardList = document.getElementById("leaderboardList");
const leaderboardSummaryText = document.getElementById("leaderboardSummaryText");
const sharePreviewImage = document.getElementById("sharePreviewImage");
const shareCaptionText = document.getElementById("shareCaptionText");
const shareDownloadLink = document.getElementById("shareDownloadLink");
const toast = document.getElementById("toast");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const resumeButton = document.getElementById("resumeButton");
const audioButton = document.getElementById("audioButton");
const pauseButton = document.getElementById("pauseButton");
const pauseSkillsPanel = document.getElementById("pauseSkillsPanel");
const shieldPill = document.getElementById("shieldPill");
const dashButton = document.getElementById("dashButton");
const dashCooldownText = document.getElementById("dashCooldownText");
const joystickArea = document.getElementById("joystickArea");
const joystickKnob = document.getElementById("joystickKnob");
const gameUi = document.getElementById("gameUi");
const metaButton = document.getElementById("metaButton");
const leaderboardButton = document.getElementById("leaderboardButton");
const closeMetaButton = document.getElementById("closeMetaButton");
const closeLeaderboardButton = document.getElementById("closeLeaderboardButton");
const refreshLeaderboardButton = document.getElementById("refreshLeaderboardButton");
const profileNameInput = document.getElementById("profileNameInput");
const cloudApiInput = document.getElementById("cloudApiInput");
const cloudStatusText = document.getElementById("cloudStatusText");
const saveProfileButton = document.getElementById("saveProfileButton");
const syncButton = document.getElementById("syncButton");
const metaSyncButton = document.getElementById("metaSyncButton");
const pauseMetaButton = document.getElementById("pauseMetaButton");
const shareButton = document.getElementById("shareButton");
const gameOverLeaderboardButton = document.getElementById("gameOverLeaderboardButton");
const shareCloseButton = document.getElementById("shareCloseButton");

const TAU = Math.PI * 2;
const view = { width: window.innerWidth, height: window.innerHeight, dpr: 1 };
const storageKeys = {
  audioEnabled: "zombie-survivor:audio-enabled",
  metaProgress: "zombie-survivor:meta-progress",
  profile: "zombie-survivor:profile",
  cloudApiBase: "zombie-survivor:cloud-api-base"
};
const defaultCloudConfig = window.ZOMBIE_SURVIVOR_CLOUD || {};

function spriteFrames(prefix, count) {
  return Array.from({ length: count }, (_, index) => `assets/${prefix}-frame-${index + 1}.svg`);
}

const mapThemes = [
  {
    id: "neonStreet",
    name: "霓虹街区",
    accent: "#57e3ff",
    accent2: "#ff67d8",
    terrainA: "rgba(10,18,28,0.96)",
    terrainB: "rgba(6,12,20,0.98)",
    line: "rgba(87,227,255,0.05)",
    deco: "rgba(255,110,196,0.11)",
    particle: "rgba(210,245,255,0.78)",
    fog: "rgba(87,227,255,0.08)",
    skyline: "#0a121a",
    music: {
      tempo: 108,
      bass: [110, 110, 130.81, 130.81, 146.83, 146.83, 98, 98],
      lead: [440, 523.25, 587.33, 523.25, 392, 440, 349.23, 392],
      pad: [220, 261.63, 293.66, 261.63]
    }
  },
  {
    id: "graveyardRuins",
    name: "墓园废墟",
    accent: "#98ffca",
    accent2: "#7cd2ff",
    terrainA: "rgba(18,24,24,0.95)",
    terrainB: "rgba(12,16,16,0.98)",
    line: "rgba(152,255,202,0.04)",
    deco: "rgba(190,255,220,0.09)",
    particle: "rgba(218,255,234,0.72)",
    fog: "rgba(152,255,202,0.07)",
    skyline: "#091010",
    music: {
      tempo: 96,
      bass: [87.31, 87.31, 98, 98, 110, 110, 82.41, 82.41],
      lead: [261.63, 329.63, 392, 349.23, 293.66, 329.63, 246.94, 293.66],
      pad: [174.61, 196, 220, 196]
    }
  },
  {
    id: "subwayPlatform",
    name: "地铁站台",
    accent: "#ffd36a",
    accent2: "#57e3ff",
    terrainA: "rgba(18,20,28,0.98)",
    terrainB: "rgba(11,13,18,0.98)",
    line: "rgba(255,211,106,0.05)",
    deco: "rgba(87,227,255,0.08)",
    particle: "rgba(255,242,204,0.66)",
    fog: "rgba(255,211,106,0.07)",
    skyline: "#080a12",
    music: {
      tempo: 114,
      bass: [98, 98, 123.47, 123.47, 146.83, 146.83, 110, 110],
      lead: [329.63, 392, 440, 392, 493.88, 440, 369.99, 392],
      pad: [196, 246.94, 293.66, 246.94]
    }
  }
];

const bossArchetypes = [
  {
    id: "charger",
    title: "裂刃暴君",
    spriteKey: "bossCharge",
    phase2SpriteKey: "bossChargePhase2",
    aura: "rgba(255,96,125,0.52)",
    color: "#ff728f",
    radius: 46,
    speed: 68,
    hp: 1080
  },
  {
    id: "plague",
    title: "疫沼主脑",
    spriteKey: "bossPlague",
    phase2SpriteKey: "bossPlaguePhase2",
    aura: "rgba(122,255,143,0.46)",
    color: "#63e3b4",
    radius: 48,
    speed: 58,
    hp: 1220
  },
  {
    id: "bone",
    title: "深墓骨王",
    spriteKey: "bossBone",
    phase2SpriteKey: "bossBonePhase2",
    aura: "rgba(199,214,255,0.48)",
    color: "#dbe5ff",
    radius: 52,
    speed: 52,
    hp: 1380
  }
];

const metaTalentDefs = [
  {
    id: "swiftBoots",
    name: "迅影靴",
    tag: "机动",
    cost: 4,
    description: "初始移动速度永久提升 8%，更容易拉扯尸潮。",
    requires: [],
    apply(player) {
      player.speed *= 1.08;
    }
  },
  {
    id: "reinforcedSuit",
    name: "强化战衣",
    tag: "生存",
    cost: 4,
    description: "初始最大生命永久 +24，开局容错更高。",
    requires: [],
    apply(player) {
      player.maxHp += 24;
      player.hp += 24;
    }
  },
  {
    id: "weaponTune",
    name: "武器调谐",
    tag: "火力",
    cost: 5,
    description: "开局伤害 +12%，并微幅缩短射击间隔。",
    requires: [],
    apply(player) {
      player.damage *= 1.12;
      player.fireInterval *= 0.94;
    }
  },
  {
    id: "magnetArray",
    name: "磁轨牵引",
    tag: "资源",
    cost: 5,
    description: "拾取与吸附半径永久提高 28%，刷图更顺手。",
    requires: ["swiftBoots"],
    apply(player) {
      player.pickupRadius *= 1.18;
      player.magnetRadius *= 1.28;
    }
  },
  {
    id: "reactorDash",
    name: "反应堆冲刺",
    tag: "冲刺",
    cost: 6,
    description: "基础冲刺冷却永久减少 0.42 秒。",
    requires: ["swiftBoots"],
    apply(player) {
      state.dash.baseCooldown = Math.max(2.7, state.dash.baseCooldown - 0.42);
      player.speed *= 1.02;
    }
  },
  {
    id: "guardianMesh",
    name: "守护矩阵",
    tag: "防御",
    cost: 6,
    description: "开局直接拥有 1 层护盾，并提高护盾回复效率。",
    requires: ["reinforcedSuit"],
    apply(player) {
      player.maxShield = Math.max(player.maxShield, 1);
      player.shield = Math.max(player.shield, 1);
      player.shieldChargeInterval *= 0.84;
    }
  },
  {
    id: "protoDrone",
    name: "原型无人机",
    tag: "召唤",
    cost: 8,
    description: "永久解锁开局无人机 1 级，形成第一个局外解锁流派。",
    requires: ["weaponTune"],
    apply(player) {
      player.droneLevel = Math.max(player.droneLevel, 1);
      player.droneFireCooldown = Math.min(player.droneFireCooldown, 0.3);
    }
  },
  {
    id: "phaseResonator",
    name: "相位共振",
    tag: "冲刺",
    cost: 8,
    description: "开局自带 1 级冲刺震波，Boss 战规避更稳定。",
    requires: ["reactorDash"],
    apply(player) {
      player.dashBurstLevel = Math.max(player.dashBurstLevel, 1);
    }
  }
];

const assetSources = {
  player: spriteFrames("player", 4),
  walker: spriteFrames("walker", 3),
  runner: spriteFrames("runner", 3),
  brute: spriteFrames("brute", 3),
  bossCharge: spriteFrames("boss-charge", 3),
  bossChargePhase2: spriteFrames("boss-charge-phase2", 4),
  bossPlague: spriteFrames("boss-plague", 3),
  bossPlaguePhase2: spriteFrames("boss-plague-phase2", 4),
  bossBone: spriteFrames("boss-bone", 3),
  bossBonePhase2: spriteFrames("boss-bone-phase2", 4),
  drone: spriteFrames("drone", 2),
  xp: "assets/xp-gem.svg",
  heal: "assets/heal-orb.svg"
};

let enemyId = 0;

const state = {
  running: false,
  paused: true,
  autoPaused: false,
  over: false,
  levelup: false,
  time: 0,
  kills: 0,
  bossKills: 0,
  score: 0,
  lastFrame: 0,
  spawnTimer: 0,
  eliteTimer: 26,
  bossTimer: 55,
  bossCount: 0,
  keys: new Set(),
  pointer: {
    active: false,
    id: null
  },
  joystick: {
    active: false,
    id: null,
    centerX: 0,
    centerY: 0,
    vectorX: 0,
    vectorY: 0,
    strength: 0,
    maxRadius: 42
  },
  dash: {
    cooldown: 0,
    duration: 0,
    directionX: 1,
    directionY: 0,
    baseCooldown: 3.8,
    activeBoost: 0
  },
  bullets: [],
  enemyProjectiles: [],
  enemies: [],
  gems: [],
  particles: [],
  rings: [],
  links: [],
  zones: [],
  flash: 0,
  upgradeCards: [],
  boss: null,
  bossArchetype: null,
  player: null,
  meta: null,
  profile: null,
  lastRun: null,
  mapTheme: mapThemes[0],
  cloud: {
    apiBase: "",
    online: false,
    syncing: false,
    status: "当前使用本地存档。",
    leaderboard: [],
    leaderboardMode: "local"
  },
  share: {
    dataUrl: "",
    remoteUrl: "",
    caption: ""
  },
  ui: {
    skillSignature: "",
    pauseSkillSignature: "",
    hudSignature: "",
    dashSignature: "",
    lastHudUpdateAt: -Infinity,
    mobileUiMode: "overlay"
  },
  renderCache: {
    background: { key: "", canvas: null },
    vignette: { key: "", canvas: null }
  },
  assets: {
    images: {}
  },
  performance: {
    hudInterval: 0.1,
    maxParticles: 260,
    maxRings: 32,
    maxLinks: 8
  },
  audio: {
    enabled: true,
    ctx: null,
    unlocked: false,
    musicStep: 0,
    musicNextTime: 0
  },
  audioStamps: {}
};

let toastTimer = 0;

function loadBooleanPreference(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    if (value === null) {
      return fallback;
    }
    return value === "1";
  } catch {
    return fallback;
  }
}

function loadStringPreference(key, fallback = "") {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function saveStringPreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function loadJsonPreference(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    if (!value) {
      return fallback;
    }
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function saveJsonPreference(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function safeNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function createDefaultProfile() {
  return {
    id: `survivor-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    name: `Survivor-${Math.floor(random(100, 999))}`
  };
}

function normalizeProfile(raw) {
  if (!raw || typeof raw !== "object") {
    return createDefaultProfile();
  }

  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createDefaultProfile().id,
    name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 16) : createDefaultProfile().name
  };
}

function createDefaultMetaProgress() {
  return {
    version: 1,
    cores: 0,
    lifetimeKills: 0,
    lifetimeBossKills: 0,
    lifetimeRuns: 0,
    bestScore: 0,
    bestTime: 0,
    unlockedTalents: [],
    runHistory: []
  };
}

function normalizeMetaProgress(raw) {
  const fallback = createDefaultMetaProgress();
  if (!raw || typeof raw !== "object") {
    return fallback;
  }

  return {
    version: 1,
    cores: Math.max(0, safeNumber(raw.cores)),
    lifetimeKills: Math.max(0, safeNumber(raw.lifetimeKills)),
    lifetimeBossKills: Math.max(0, safeNumber(raw.lifetimeBossKills)),
    lifetimeRuns: Math.max(0, safeNumber(raw.lifetimeRuns)),
    bestScore: Math.max(0, safeNumber(raw.bestScore)),
    bestTime: Math.max(0, safeNumber(raw.bestTime)),
    unlockedTalents: Array.isArray(raw.unlockedTalents) ? raw.unlockedTalents.filter((item) => typeof item === "string") : [],
    runHistory: Array.isArray(raw.runHistory)
      ? raw.runHistory.slice(0, 20).map((entry) => ({
        id: typeof entry.id === "string" ? entry.id : `run-${Math.random().toString(36).slice(2, 8)}`,
        score: Math.max(0, safeNumber(entry.score)),
        time: Math.max(0, safeNumber(entry.time)),
        kills: Math.max(0, safeNumber(entry.kills)),
        bossKills: Math.max(0, safeNumber(entry.bossKills)),
        rewardCores: Math.max(0, safeNumber(entry.rewardCores)),
        theme: typeof entry.theme === "string" && entry.theme ? entry.theme : "未知",
        playedAt: typeof entry.playedAt === "string" && entry.playedAt ? entry.playedAt : new Date().toISOString(),
        name: typeof entry.name === "string" && entry.name ? entry.name : "Survivor"
      }))
      : []
  };
}

function hasTalent(id) {
  return state.meta?.unlockedTalents?.includes(id);
}

function getTalentDef(id) {
  return metaTalentDefs.find((talent) => talent.id === id) || null;
}

function getCloudApiBase() {
  const queryParams = new URLSearchParams(window.location.search);
  const queryValue = queryParams.get("apiBase");
  const localValue = loadStringPreference(storageKeys.cloudApiBase, "");
  const defaultValue = typeof defaultCloudConfig.apiBase === "string" ? defaultCloudConfig.apiBase : "";
  return (queryValue || localValue || defaultValue).trim().replace(/\/+$/, "");
}

function updateCloudStatus(text, online = false) {
  state.cloud.status = text;
  state.cloud.online = online;
  if (cloudStatusText) {
    cloudStatusText.textContent = text;
  }
}

function showToast(message) {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function saveBooleanPreference(key, value) {
  try {
    window.localStorage.setItem(key, value ? "1" : "0");
  } catch {
    return;
  }
}

function getAdaptiveDpr() {
  const rawDpr = window.devicePixelRatio || 1;
  const physicalPixels = window.innerWidth * window.innerHeight * rawDpr * rawDpr;

  if (physicalPixels > 7000000) {
    return Math.min(rawDpr, 1.5);
  }

  return Math.min(rawDpr, 2);
}

function invalidateRenderCache() {
  state.renderCache.background.key = "";
  state.renderCache.background.canvas = null;
  state.renderCache.vignette.key = "";
  state.renderCache.vignette.canvas = null;
}

function resize() {
  view.width = window.innerWidth;
  view.height = window.innerHeight;
  view.dpr = getAdaptiveDpr();
  canvas.width = Math.floor(view.width * view.dpr);
  canvas.height = Math.floor(view.height * view.dpr);
  canvas.style.width = `${view.width}px`;
  canvas.style.height = `${view.height}px`;
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  invalidateRenderCache();
  updateJoystickCenter();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(start, end, alpha) {
  return start + (end - start) * alpha;
}

function roundedRectPath(targetCtx, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  targetCtx.beginPath();
  targetCtx.moveTo(x + safeRadius, y);
  targetCtx.lineTo(x + width - safeRadius, y);
  targetCtx.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  targetCtx.lineTo(x + width, y + height - safeRadius);
  targetCtx.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  targetCtx.lineTo(x + safeRadius, y + height);
  targetCtx.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  targetCtx.lineTo(x, y + safeRadius);
  targetCtx.quadraticCurveTo(x, y, x + safeRadius, y);
  targetCtx.closePath();
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function fract(value) {
  return value - Math.floor(value);
}

function hash2D(x, y) {
  return fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);
}

function formatTime(seconds) {
  const total = Math.floor(seconds);
  const mm = String(Math.floor(total / 60)).padStart(2, "0");
  const ss = String(total % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function setOverlay(element, visible) {
  element.classList.toggle("overlay--hidden", !visible);
}

function loadAssets() {
  for (const [key, src] of Object.entries(assetSources)) {
    if (Array.isArray(src)) {
      state.assets.images[key] = src.map((path) => {
        const image = new Image();
        image.decoding = "async";
        image.src = path;
        return image;
      });
      continue;
    }

    const image = new Image();
    image.decoding = "async";
    image.src = src;
    state.assets.images[key] = image;
  }
}

function getSpriteFrameCount(key) {
  const image = state.assets.images[key];
  return Array.isArray(image) ? image.length : image ? 1 : 0;
}

function getSprite(key, frame = 0) {
  const source = state.assets.images[key];
  const image = Array.isArray(source)
    ? source[((Math.floor(frame) % source.length) + source.length) % source.length]
    : source;
  if (!image || !image.complete || image.naturalWidth === 0) {
    return null;
  }
  return image;
}

function drawSprite(key, x, y, width, height, options = {}) {
  const image = getSprite(key, options.frame ?? 0);
  if (!image) {
    return false;
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(options.rotation ?? 0);
  ctx.scale(options.flipX ? -1 : 1, options.flipY ? -1 : 1);
  ctx.globalAlpha = options.alpha ?? 1;
  ctx.drawImage(image, -width / 2, -height / 2, width, height);
  ctx.restore();
  ctx.globalAlpha = 1;
  return true;
}

function setGameplayUiVisible(visible) {
  gameUi.classList.toggle("game-ui--hidden", !visible);
}

function applyThemeChrome() {
  const theme = state.mapTheme || mapThemes[0];
  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--accent-2", theme.accent2);
}

function updateJoystickVisual() {
  const offsetX = state.joystick.vectorX * state.joystick.maxRadius * state.joystick.strength;
  const offsetY = state.joystick.vectorY * state.joystick.maxRadius * state.joystick.strength;
  joystickKnob.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
}

function updateJoystickCenter() {
  const rect = joystickArea.getBoundingClientRect();
  state.joystick.centerX = rect.left + rect.width / 2;
  state.joystick.centerY = rect.top + rect.height / 2;
}

function updateJoystickFromClient(clientX, clientY) {
  updateJoystickCenter();
  const dx = clientX - state.joystick.centerX;
  const dy = clientY - state.joystick.centerY;
  const distance = Math.hypot(dx, dy);
  const radius = state.joystick.maxRadius;
  const clamped = Math.min(distance, radius);

  state.joystick.strength = radius <= 0 ? 0 : clamped / radius;

  if (distance > 0) {
    state.joystick.vectorX = dx / distance;
    state.joystick.vectorY = dy / distance;
  } else {
    state.joystick.vectorX = 0;
    state.joystick.vectorY = 0;
  }

  updateJoystickVisual();
}

function clearPointer(pointerId = null) {
  if (!state.pointer.active && !state.joystick.active) {
    return;
  }

  if (pointerId !== null && state.joystick.id !== null && pointerId !== state.joystick.id) {
    return;
  }

  state.pointer.active = false;
  state.pointer.id = null;
  state.joystick.active = false;
  state.joystick.id = null;
  state.joystick.vectorX = 0;
  state.joystick.vectorY = 0;
  state.joystick.strength = 0;
  updateJoystickVisual();
}

function canUsePointerInput() {
  return Boolean(state.player)
    && !state.over
    && !state.paused
    && !state.levelup
    && startOverlay.classList.contains("overlay--hidden");
}

function ensureAudioContext() {
  if (!state.audio.enabled || !state.audio.unlocked) {
    return null;
  }

  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) {
    return null;
  }

  if (!state.audio.ctx) {
    state.audio.ctx = new AudioCtor();
    state.audio.musicNextTime = state.audio.ctx.currentTime + 0.06;
  }

  if (state.audio.ctx.state === "suspended") {
    state.audio.ctx.resume();
  }

  return state.audio.ctx;
}

function updateAudioButton() {
  audioButton.textContent = state.audio.enabled ? "声 开" : "声 关";
}

function resetMusicTimeline() {
  if (state.audio.ctx) {
    state.audio.musicNextTime = state.audio.ctx.currentTime + 0.06;
  } else {
    state.audio.musicNextTime = 0;
  }
  state.audio.musicStep = 0;
}

function playTone({
  type = "sine",
  frequency = 440,
  duration = 0.12,
  gain = 0.03,
  attack = 0.008,
  slideTo = null,
  when = 0
}) {
  const audioCtx = ensureAudioContext();
  if (!audioCtx) {
    return;
  }

  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();
  const now = audioCtx.currentTime + when;

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + duration);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

function scheduleToneAt(audioCtx, startTime, {
  type = "sine",
  frequency = 440,
  duration = 0.12,
  gain = 0.02,
  attack = 0.01,
  slideTo = null
}) {
  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), startTime + duration);
  }

  amp.gain.setValueAtTime(0.0001, startTime);
  amp.gain.exponentialRampToValueAtTime(gain, startTime + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(amp);
  amp.connect(audioCtx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.03);
}

function canPlaySound(name, throttle = 0) {
  const now = performance.now();
  if (throttle > 0 && now - (state.audioStamps[name] || 0) < throttle) {
    return false;
  }
  state.audioStamps[name] = now;
  return true;
}

function playSound(name) {
  if (!state.audio.enabled) {
    return;
  }

  if (name === "shoot") {
    if (!canPlaySound("shoot", 70)) {
      return;
    }
    playTone({ type: "triangle", frequency: 780, slideTo: 420, duration: 0.08, gain: 0.02 });
    return;
  }

  if (name === "hit") {
    if (!canPlaySound("hit", 45)) {
      return;
    }
    playTone({ type: "square", frequency: 210, slideTo: 120, duration: 0.06, gain: 0.018 });
    return;
  }

  if (name === "pickup") {
    if (!canPlaySound("pickup", 65)) {
      return;
    }
    playTone({ type: "sine", frequency: 520, slideTo: 760, duration: 0.1, gain: 0.025 });
    return;
  }

  if (name === "heal") {
    playTone({ type: "sine", frequency: 460, slideTo: 620, duration: 0.14, gain: 0.025 });
    playTone({ type: "triangle", frequency: 640, slideTo: 740, duration: 0.16, gain: 0.015, when: 0.02 });
    return;
  }

  if (name === "levelup") {
    playTone({ type: "sine", frequency: 420, duration: 0.13, gain: 0.03 });
    playTone({ type: "sine", frequency: 560, duration: 0.15, gain: 0.028, when: 0.06 });
    playTone({ type: "triangle", frequency: 760, duration: 0.2, gain: 0.025, when: 0.12 });
    return;
  }

  if (name === "boss") {
    playTone({ type: "sawtooth", frequency: 170, slideTo: 110, duration: 0.28, gain: 0.04 });
    playTone({ type: "square", frequency: 280, slideTo: 180, duration: 0.22, gain: 0.02, when: 0.05 });
    return;
  }

  if (name === "nova") {
    playTone({ type: "triangle", frequency: 280, slideTo: 680, duration: 0.18, gain: 0.025 });
    return;
  }

  if (name === "chain") {
    playTone({ type: "square", frequency: 700, slideTo: 980, duration: 0.07, gain: 0.022 });
    playTone({ type: "square", frequency: 900, slideTo: 760, duration: 0.08, gain: 0.018, when: 0.03 });
    return;
  }

  if (name === "shield") {
    playTone({ type: "triangle", frequency: 260, slideTo: 520, duration: 0.16, gain: 0.025 });
    return;
  }

  if (name === "dash") {
    playTone({ type: "triangle", frequency: 240, slideTo: 620, duration: 0.12, gain: 0.026 });
    playTone({ type: "sine", frequency: 420, slideTo: 920, duration: 0.1, gain: 0.018, when: 0.03 });
    return;
  }

  if (name === "plague") {
    playTone({ type: "square", frequency: 150, slideTo: 90, duration: 0.18, gain: 0.024 });
    return;
  }

  if (name === "bone") {
    playTone({ type: "triangle", frequency: 210, slideTo: 140, duration: 0.16, gain: 0.024 });
    playTone({ type: "square", frequency: 280, slideTo: 180, duration: 0.12, gain: 0.014, when: 0.04 });
    return;
  }

  if (name === "gameover") {
    playTone({ type: "sawtooth", frequency: 220, slideTo: 90, duration: 0.42, gain: 0.038 });
  }
}

function updateBackgroundMusic() {
  if (!state.audio.enabled) {
    return;
  }

  const audioCtx = ensureAudioContext();
  if (!audioCtx) {
    return;
  }

  if (!state.audio.musicNextTime) {
    resetMusicTimeline();
  }

  const theme = state.mapTheme || mapThemes[0];
  const bossIntensity = state.boss ? 1 : 0;
  const phaseIntensity = state.boss?.phase >= 2 ? 0.35 : 0;
  const tempo = theme.music.tempo + bossIntensity * 10;
  const stepDuration = 60 / tempo / 2;
  const bassPattern = theme.music.bass;
  const leadPattern = theme.music.lead;
  const padPattern = theme.music.pad;

  while (state.audio.musicNextTime < audioCtx.currentTime + 0.35) {
    const step = state.audio.musicStep;
    const bass = bassPattern[step % bassPattern.length];
    const lead = leadPattern[step % leadPattern.length];
    const pad = padPattern[step % padPattern.length];
    const startTime = state.audio.musicNextTime;

    if (step % 2 === 0) {
      scheduleToneAt(audioCtx, startTime, {
        type: "triangle",
        frequency: bass,
        duration: stepDuration * 1.7,
        gain: 0.017 + bossIntensity * 0.005,
        slideTo: bass * 0.92
      });
    }

    if (step % 4 === 0) {
      scheduleToneAt(audioCtx, startTime, {
        type: "sine",
        frequency: pad,
        duration: stepDuration * 3.8,
        gain: 0.005 + bossIntensity * 0.002,
        slideTo: pad * 1.01
      });
    }

    scheduleToneAt(audioCtx, startTime, {
      type: state.boss ? "sawtooth" : step % 8 < 4 ? "sine" : "triangle",
      frequency: lead,
      duration: stepDuration * 0.92,
      gain: 0.009 + bossIntensity * 0.004 + phaseIntensity * 0.002,
      slideTo: lead * (state.boss ? 1.08 : 1.02)
    });

    if (step % 8 === 0) {
      scheduleToneAt(audioCtx, startTime, {
        type: "triangle",
        frequency: bass * 2,
        duration: stepDuration * 1.8,
        gain: 0.004 + (theme.id === "subwayPlatform" ? 0.002 : 0)
      });
    }

    if (state.boss && step % 4 === 2) {
      scheduleToneAt(audioCtx, startTime, {
        type: "square",
        frequency: bass * 0.5,
        duration: stepDuration * 0.8,
        gain: 0.01 + phaseIntensity * 0.004,
        slideTo: bass * 0.42
      });
    }

    if (state.boss && step % 8 === 6) {
      scheduleToneAt(audioCtx, startTime, {
        type: "square",
        frequency: lead * 0.5,
        duration: stepDuration * 0.55,
        gain: 0.012 + phaseIntensity * 0.004,
        slideTo: lead * 0.42
      });
    }

    state.audio.musicStep += 1;
    state.audio.musicNextTime += stepDuration;
  }
}

function createPlayer() {
  const player = {
    x: 0,
    y: 0,
    radius: 18,
    speed: 292,
    moveX: 0,
    moveY: 0,
    lastMoveX: 1,
    lastMoveY: 0,
    hp: 145,
    maxHp: 145,
    regen: 1.8,
    damage: 18,
    fireInterval: 0.46,
    fireCooldown: 0,
    bulletSpeed: 700,
    bulletLife: 1.28,
    bulletSize: 5.5,
    multishot: 1,
    pierce: 0,
    spread: 0.16,
    critChance: 0.08,
    critMultiplier: 1.9,
    pickupRadius: 28,
    magnetRadius: 150,
    xpGain: 1,
    level: 1,
    xp: 0,
    xpToNext: 24,
    invulnerable: 0,
    orbitals: 0,
    orbitalRadius: 80,
    orbitalSize: 12,
    orbitalDamage: 18,
    chainLevel: 0,
    chainCooldown: 4.2,
    novaLevel: 0,
    novaCooldown: 6,
    droneLevel: 0,
    droneFireCooldown: 0.85,
    droneDamage: 15,
    trailLevel: 0,
    trailCooldown: 0,
    trailInterval: 0.18,
    trailDamage: 12,
    explosionLevel: 0,
    lifesteal: 0,
    maxShield: 0,
    shield: 0,
    shieldCharge: 0,
    shieldChargeInterval: 15,
    dashBurstLevel: 0,
    dashChargeLevel: 0
  };

  applyMetaTalents(player);
  player.hp = player.maxHp;
  return player;
}

function applyMetaTalents(player) {
  state.dash.baseCooldown = 3.8;

  if (!state.meta) {
    return;
  }

  for (const talentId of state.meta.unlockedTalents) {
    const talent = getTalentDef(talentId);
    if (talent && typeof talent.apply === "function") {
      talent.apply(player);
    }
  }
}

function buildSkillEntries() {
  const player = state.player;
  if (!player) {
    return [];
  }

  const entries = [
    { label: `自动步枪 ${player.multishot}x`, tone: "core" }
  ];

  if (player.chainLevel > 0) {
    entries.push({ label: `链雷 Lv${player.chainLevel}`, tone: "skill" });
  }
  if (player.novaLevel > 0) {
    entries.push({ label: `冰环 Lv${player.novaLevel}`, tone: "skill" });
  }
  if (player.droneLevel > 0) {
    entries.push({ label: `无人机 x${player.droneLevel}`, tone: "skill" });
  }
  if (player.trailLevel > 0) {
    entries.push({ label: `燃痕 Lv${player.trailLevel}`, tone: "skill" });
  }
  if (player.orbitals > 0) {
    entries.push({ label: `飞刃 x${player.orbitals}`, tone: "power" });
  }
  if (player.explosionLevel > 0) {
    entries.push({ label: `爆裂弹 Lv${player.explosionLevel}`, tone: "power" });
  }
  if (player.maxShield > 0) {
    entries.push({ label: `护盾 ${player.shield}/${player.maxShield}`, tone: "survival" });
  }
  if (player.lifesteal > 0) {
    entries.push({ label: `吸血 ${(player.lifesteal * 100).toFixed(0)}%`, tone: "survival" });
  }
  if (player.dashBurstLevel > 0) {
    entries.push({ label: `冲刺震波 Lv${player.dashBurstLevel}`, tone: "power" });
  }
  if (player.dashChargeLevel > 0) {
    entries.push({ label: `位移充能 Lv${player.dashChargeLevel}`, tone: "skill" });
  }

  return entries;
}

function renderSkills() {
  const entries = buildSkillEntries();
  const signature = entries.map((entry) => `${entry.label}:${entry.tone}`).join("|");
  if (signature === state.ui.skillSignature) {
    return;
  }

  state.ui.skillSignature = signature;
  skillsPanel.innerHTML = entries
    .slice(0, 2)
    .map((entry) => `<span class="skill-chip skill-chip--${entry.tone}">${entry.label}</span>`)
    .join("");

  pauseSkillsPanel.innerHTML = entries
    .map((entry) => `<span class="skill-chip skill-chip--${entry.tone}">${entry.label}</span>`)
    .join("");
}

function updateBossHud() {
  const boss = state.boss && !state.boss.dead ? state.boss : null;
  if (!boss) {
    bossHud.classList.add("boss--hidden");
    return;
  }

  const hpRatio = clamp(boss.hp / boss.maxHp, 0, 1);
  bossHud.classList.remove("boss--hidden");
  bossFill.style.width = `${hpRatio * 100}%`;
  bossName.textContent = boss.title;
  bossText.textContent = `${Math.max(0, Math.ceil(boss.hp))} / ${Math.ceil(boss.maxHp)}`;
}

function getDashCooldown() {
  const player = state.player || createPlayer();
  return Math.max(2.1, state.dash.baseCooldown - player.dashChargeLevel * 0.34);
}

function updateDashUi(force = false) {
  const cooldown = getDashCooldown();
  const ratio = 1 - clamp(state.dash.cooldown / cooldown, 0, 1);
  const label = state.dash.cooldown > 0 ? `${state.dash.cooldown.toFixed(1)}s` : "READY";
  const signature = `${label}|${ratio.toFixed(3)}|${state.dash.duration > 0}`;

  if (!force && signature === state.ui.dashSignature) {
    return;
  }

  state.ui.dashSignature = signature;
  dashCooldownText.textContent = label;
  dashButton.style.setProperty("--charge", ratio.toFixed(3));
  dashButton.classList.toggle("is-ready", state.dash.cooldown <= 0);
  dashButton.classList.toggle("is-active", state.dash.duration > 0);
}

function updateHud(force = false) {
  const player = state.player || createPlayer();
  const hpRatio = clamp(player.hp / player.maxHp, 0, 1);
  const xpRatio = clamp(player.xp / player.xpToNext, 0, 1);
  const boss = state.boss && !state.boss.dead ? state.boss : null;
  const snapshot = [
    Math.ceil(player.hp),
    Math.ceil(player.maxHp),
    Math.floor(player.xp),
    player.xpToNext,
    player.level,
    state.kills,
    formatTime(state.time),
    player.multishot,
    Math.round(player.damage),
    player.shield,
    player.maxShield,
    state.dash.cooldown.toFixed(1),
    state.dash.duration.toFixed(2),
    boss ? boss.title : "",
    boss ? Math.max(0, Math.ceil(boss.hp)) : 0,
    boss ? Math.ceil(boss.maxHp) : 0
  ].join("|");

  if (!force) {
    if (snapshot === state.ui.hudSignature) {
      return;
    }

    if (state.time - state.ui.lastHudUpdateAt < state.performance.hudInterval) {
      return;
    }
  }

  state.ui.hudSignature = snapshot;
  state.ui.lastHudUpdateAt = state.time;

  hpFill.style.width = `${hpRatio * 100}%`;
  xpFill.style.width = `${xpRatio * 100}%`;
  hpText.textContent = `${Math.ceil(player.hp)} / ${Math.ceil(player.maxHp)}`;
  xpText.textContent = `${Math.floor(player.xp)} / ${player.xpToNext}`;
  levelText.textContent = `${player.level}`;
  killsText.textContent = `${state.kills}`;
  timeText.textContent = formatTime(state.time);
  powerText.textContent = `${player.multishot}x · ${Math.round(player.damage)}`;
  shieldText.textContent = `${player.shield} / ${player.maxShield}`;
  shieldPill.classList.toggle("is-hidden", player.maxShield <= 0);

  renderSkills();
  updateBossHud();
  updateDashUi(force);
}

function ensureCachedLayer(layerName, renderLayer) {
  const layer = state.renderCache[layerName];
  const key = `${view.width}x${view.height}@${view.dpr}:${state.mapTheme?.id ?? "default"}`;
  if (layer.canvas && layer.key === key) {
    return layer.canvas;
  }

  const buffer = document.createElement("canvas");
  buffer.width = Math.max(1, Math.ceil(view.width * view.dpr));
  buffer.height = Math.max(1, Math.ceil(view.height * view.dpr));
  const bufferCtx = buffer.getContext("2d");
  bufferCtx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  renderLayer(bufferCtx, view.width, view.height);
  layer.canvas = buffer;
  layer.key = key;
  return buffer;
}

function spawnParticle(x, y, color, options = {}) {
  if (state.particles.length >= state.performance.maxParticles) {
    return false;
  }

  state.particles.push({
    x,
    y,
    vx: options.vx ?? random(-90, 90),
    vy: options.vy ?? random(-90, 90),
    life: options.life ?? random(0.24, 0.6),
    size: options.size ?? random(2, 4),
    color
  });
  return true;
}

function burst(x, y, color, amount, spread = 1) {
  const available = Math.max(0, state.performance.maxParticles - state.particles.length);
  const total = Math.min(amount, available);

  for (let index = 0; index < total; index += 1) {
    spawnParticle(x, y, color, {
      vx: random(-180, 180) * spread,
      vy: random(-180, 180) * spread,
      life: random(0.18, 0.6),
      size: random(2, 5)
    });
  }
}

function addRing(x, y, options = {}) {
  if (state.rings.length >= state.performance.maxRings) {
    return;
  }

  state.rings.push({
    x,
    y,
    radius: options.radius ?? 12,
    maxRadius: options.maxRadius ?? 64,
    life: options.life ?? 0.35,
    maxLife: options.life ?? 0.35,
    color: options.color ?? "rgba(87,227,255,0.85)",
    width: options.width ?? 3
  });
}

function addLink(points, color = "rgba(135,225,255,0.95)", width = 4) {
  if (state.links.length >= state.performance.maxLinks) {
    return;
  }

  state.links.push({
    points: points.map((point, index) => ({
      x: point.x,
      y: point.y,
      jitterX: index === 0 || index === points.length - 1 ? 0 : random(-10, 10),
      jitterY: index === 0 || index === points.length - 1 ? 0 : random(-10, 10)
    })),
    life: 0.12,
    maxLife: 0.12,
    color,
    width
  });
}

function addZone(zone) {
  state.zones.push(zone);
}

function healPlayer(amount, playHealSound = false) {
  if (!state.player) {
    return;
  }

  state.player.hp = Math.min(state.player.maxHp, state.player.hp + amount);
  if (playHealSound) {
    playSound("heal");
  }
}

function createEnemy(base, forceElite = false) {
  const scaleHp = 1 + state.time * 0.016;
  const scaleSpeed = 1 + state.time * 0.0022;
  const enemy = {
    id: enemyId += 1,
    x: 0,
    y: 0,
    kind: base.kind,
    speed: base.speed * scaleSpeed,
    hp: base.hp * scaleHp,
    maxHp: base.hp * scaleHp,
    radius: base.radius,
    color: base.color,
    spriteKey: base.spriteKey ?? base.kind,
    xp: base.xp,
    damage: base.damage,
    elite: false,
    boss: false,
    dead: false,
    slow: 1,
    slowTimer: 0,
    hitFlash: 0,
    orbitTick: 0,
    armor: base.armor ?? 0,
    facingX: 1,
    seed: random(0, 1000)
  };

  if (forceElite) {
    enemy.elite = true;
    enemy.speed *= 1.05;
    enemy.hp *= 2.6;
    enemy.maxHp *= 2.6;
    enemy.radius += 6;
    enemy.color = "#ffb26c";
    enemy.xp *= 3;
    enemy.damage *= 1.25;
  }

  return enemy;
}

function chooseEnemyType(forceElite = false) {
  const roll = Math.random();
  const difficulty = state.time;
  let base = {
    kind: "walker",
    speed: 52,
    hp: 26,
    radius: 16,
    color: "#8dfc6f",
    xp: 10,
    damage: 10
  };

  if (difficulty > 16 && roll > 0.72) {
    base = {
      kind: "runner",
      speed: 82,
      hp: 18,
      radius: 13,
      color: "#ffe57a",
      xp: 11,
      damage: 8
    };
  }

  if (difficulty > 34 && roll > 0.86) {
    base = {
      kind: "brute",
      speed: 44,
      hp: 72,
      radius: 23,
      color: "#7affd8",
      xp: 22,
      damage: 15
    };
  }

  return createEnemy(base, forceElite);
}

function spawnEnemy(forceElite = false, origin = null) {
  const player = state.player;
  if (!player) {
    return;
  }

  const angle = random(0, TAU);
  const distance = random(560, 780 + state.time * 4);
  const enemy = chooseEnemyType(forceElite);

  if (origin) {
    enemy.x = origin.x + Math.cos(angle) * random(60, 120);
    enemy.y = origin.y + Math.sin(angle) * random(60, 120);
  } else {
    enemy.x = player.x + Math.cos(angle) * distance;
    enemy.y = player.y + Math.sin(angle) * distance;
  }

  state.enemies.push(enemy);
}

function spawnBoss() {
  const player = state.player;
  if (!player || state.boss) {
    return;
  }

  state.bossCount += 1;

  const archetype = bossArchetypes[(state.bossCount - 1) % bossArchetypes.length];
  const angle = random(0, TAU);
  const distance = 760;
  const hp = archetype.hp + state.bossCount * 260 + state.time * 8;
  const boss = {
    id: enemyId += 1,
    x: player.x + Math.cos(angle) * distance,
    y: player.y + Math.sin(angle) * distance,
    kind: "boss",
    spriteKey: archetype.spriteKey,
    bossType: archetype.id,
    title: archetype.title,
    speed: archetype.speed + state.bossCount * 1.8,
    hp,
    maxHp: hp,
    radius: archetype.radius,
    color: archetype.color,
    aura: archetype.aura,
    xp: 180 + state.bossCount * 30,
    damage: 22 + state.bossCount * 2,
    elite: true,
    boss: true,
    dead: false,
    slow: 1,
    slowTimer: 0,
    hitFlash: 0,
    orbitTick: 0,
    armor: archetype.id === "bone" ? 0.2 : 0,
    plagueTick: 0,
    phase: 1,
    phaseShifted: false,
    volleyTimer: archetype.id === "bone" ? 2.6 : 3.4,
    summonTimer: archetype.id === "charger" ? 8.2 : 6.8,
    blastTimer: archetype.id === "bone" ? 5.2 : 6.8,
    dashTimer: archetype.id === "charger" ? 4.5 : 7.2,
    dashDuration: 0,
    dashAngle: 0,
    rainTimer: archetype.id === "plague" ? 3.6 : 6.4,
    radialTimer: archetype.id === "charger" ? 6.6 : 8.8,
    fanTimer: 4.2,
    wallTimer: 6.4,
    homingTimer: 3.2,
    zoneTimer: 3.8,
    comboShotsRemaining: 0,
    comboShotTimer: 0,
    stormBurstsRemaining: 0,
    stormBurstTimer: 0,
    prisonBurstsRemaining: 0,
    prisonBurstTimer: 0,
    seed: random(0, 1000)
  };

  state.bossArchetype = archetype;
  state.boss = boss;
  state.enemies.push(boss);
  state.flash = 0.22;
  addRing(boss.x, boss.y, { radius: 40, maxRadius: 180, life: 0.7, color: archetype.aura, width: 6 });
  burst(boss.x, boss.y, archetype.aura, 28, 1.2);
  playSound("boss");
}

function applySlow(enemy, factor, duration) {
  enemy.slow = Math.min(enemy.slow, factor);
  enemy.slowTimer = Math.max(enemy.slowTimer, duration);
}

function damageEnemy(enemy, amount, options = {}) {
  if (!enemy || enemy.dead) {
    return;
  }

  const finalAmount = amount * (enemy.armor ? 1 - enemy.armor : 1);
  enemy.hp -= finalAmount;
  enemy.hitFlash = Math.max(enemy.hitFlash, 0.16);

  if (options.slow) {
    applySlow(enemy, options.slow, options.slowDuration ?? 1.4);
  }

  if (options.source === "player" && state.player.lifesteal > 0) {
    healPlayer(Math.min(1.4, finalAmount * state.player.lifesteal));
  }

  if (enemy.boss || Math.random() < 0.45) {
    burst(enemy.x, enemy.y, options.color ?? "rgba(255,255,255,0.15)", enemy.boss ? 6 : 3, 0.3);
  }

  if (enemy.hp <= 0) {
    enemy.dead = true;
  }
}

function spawnGem(x, y, value, kind = "xp") {
  state.gems.push({
    x,
    y,
    radius: kind === "heal" ? 10 : 8,
    value,
    kind,
    speed: random(42, 90)
  });
}

function killEnemy(index) {
  const enemy = state.enemies[index];
  if (!enemy) {
    return;
  }

  state.kills += 1;
  state.score += enemy.maxHp;

  if (enemy.boss) {
    state.bossKills += 1;
    state.boss = null;
    state.bossArchetype = null;
    for (let count = 0; count < 8; count += 1) {
      const angle = (TAU / 8) * count;
      spawnGem(enemy.x + Math.cos(angle) * 12, enemy.y + Math.sin(angle) * 12, 38, "xp");
    }
    spawnGem(enemy.x, enemy.y, 30, "heal");
    addRing(enemy.x, enemy.y, { radius: 50, maxRadius: 220, life: 0.85, color: enemy.aura ?? "rgba(183,76,255,0.95)", width: 7 });
    burst(enemy.x, enemy.y, "rgba(255,96,125,0.9)", 34, 1.4);
  } else {
    spawnGem(enemy.x, enemy.y, enemy.xp, "xp");
    if (enemy.elite || Math.random() < 0.08) {
      spawnGem(enemy.x + random(-8, 8), enemy.y + random(-8, 8), enemy.boss ? 30 : 18, "heal");
    }
    burst(enemy.x, enemy.y, enemy.color, enemy.elite ? 14 : 8, enemy.elite ? 1 : 0.7);
  }

  if (state.player.lifesteal > 0) {
    healPlayer(enemy.boss ? 10 : 2 + state.player.lifesteal * 15);
  }

  state.enemies.splice(index, 1);
}

function cleanupDeadEnemies() {
  for (let index = state.enemies.length - 1; index >= 0; index -= 1) {
    if (state.enemies[index].dead) {
      killEnemy(index);
    }
  }
}

function nearestEnemy(fromX = state.player?.x ?? 0, fromY = state.player?.y ?? 0, maxDistance = Infinity) {
  let target = null;
  let bestDistance = maxDistance * maxDistance;

  for (const enemy of state.enemies) {
    if (enemy.dead) {
      continue;
    }
    const dx = enemy.x - fromX;
    const dy = enemy.y - fromY;
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      bestDistance = distance;
      target = enemy;
    }
  }

  return target;
}

function applyExplosion(x, y, radius, damage, color = "rgba(255,185,90,0.9)") {
  addRing(x, y, { radius: 18, maxRadius: radius, life: 0.28, color, width: 4 });
  burst(x, y, color, 12, 0.8);

  for (const enemy of state.enemies) {
    if (enemy.dead) {
      continue;
    }
    const dx = enemy.x - x;
    const dy = enemy.y - y;
    const limit = radius + enemy.radius;
    if (dx * dx + dy * dy <= limit * limit) {
      damageEnemy(enemy, damage, { source: "player", color });
    }
  }
}

function shoot() {
  const player = state.player;
  const target = nearestEnemy();
  if (!target) {
    return;
  }

  const baseAngle = Math.atan2(target.y - player.y, target.x - player.x);
  const total = player.multishot;
  const spacing = total > 1 ? player.spread : 0;

  for (let index = 0; index < total; index += 1) {
    const angle = baseAngle + (index - (total - 1) / 2) * spacing;
    const crit = Math.random() < player.critChance;
    state.bullets.push({
      x: player.x,
      y: player.y,
      prevX: player.x,
      prevY: player.y,
      vx: Math.cos(angle) * player.bulletSpeed,
      vy: Math.sin(angle) * player.bulletSpeed,
      life: player.bulletLife,
      radius: crit ? player.bulletSize * 1.16 : player.bulletSize,
      damage: player.damage * (crit ? player.critMultiplier : 1),
      pierceLeft: player.pierce,
      hit: new Set(),
      owner: "player",
      color: crit ? "#ffe57a" : "#57e3ff",
      explosionRadius: player.explosionLevel > 0 ? 30 + player.explosionLevel * 12 : 0
    });
  }

  player.fireCooldown = player.fireInterval;
  burst(player.x, player.y, "rgba(87,227,255,0.7)", 6, 0.35);
  playSound("shoot");
}

function shootDroneVolley() {
  const player = state.player;
  if (player.droneLevel <= 0) {
    return;
  }

  const droneCount = Math.min(3, player.droneLevel);
  const radius = 62 + player.droneLevel * 6;

  for (let index = 0; index < droneCount; index += 1) {
    const droneAngle = state.time * 1.6 + (TAU / droneCount) * index;
    const originX = player.x + Math.cos(droneAngle) * radius;
    const originY = player.y + Math.sin(droneAngle) * radius;
    const target = nearestEnemy(originX, originY, 520);
    if (!target) {
      continue;
    }

    const angle = Math.atan2(target.y - originY, target.x - originX);
    state.bullets.push({
      x: originX,
      y: originY,
      prevX: originX,
      prevY: originY,
      vx: Math.cos(angle) * 760,
      vy: Math.sin(angle) * 760,
      life: 1.1,
      radius: 4.2,
      damage: player.droneDamage * (1 + player.droneLevel * 0.18),
      pierceLeft: 0,
      hit: new Set(),
      owner: "drone",
      color: "#c7f1ff",
      explosionRadius: 0
    });
  }

  player.droneFireCooldown = Math.max(0.42, 0.98 - player.droneLevel * 0.1);
}

function fireBossVolley(boss, options = {}) {
  const player = state.player;
  const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
  const count = options.count ?? (boss.phase >= 2 ? 7 : 5);
  const spread = options.spread ?? 0.16;
  const speed = options.speed ?? (boss.phase >= 2 ? 280 : 240);
  const radius = options.radius ?? 8;
  const damage = options.damage ?? (14 + boss.phase * 4);
  const color = options.color ?? boss.color;

  for (let index = 0; index < count; index += 1) {
    const angle = baseAngle + (index - (count - 1) / 2) * spread;
    state.enemyProjectiles.push({
      x: boss.x,
      y: boss.y,
      prevX: boss.x,
      prevY: boss.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      life: 3.4,
      radius,
      damage,
      color
    });
  }

  addRing(boss.x, boss.y, { radius: 22, maxRadius: 86, life: 0.26, color, width: 4 });
}

function fireBossRadialBurst(boss, count = 10, speed = 280, color = null) {
  for (let index = 0; index < count; index += 1) {
    const angle = (TAU / count) * index + state.time * 0.3;
    state.enemyProjectiles.push({
      x: boss.x,
      y: boss.y,
      prevX: boss.x,
      prevY: boss.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      life: 3.2,
      radius: 7,
      damage: 11 + boss.phase * 4,
      color: color ?? (boss.phase >= 2 ? "rgba(255,96,125,0.95)" : boss.color)
    });
  }
  addRing(boss.x, boss.y, { radius: 20, maxRadius: 112, life: 0.34, color: "rgba(255,96,125,0.85)", width: 4 });
}

function fireHomingProjectiles(boss, count, speed, damage, color, homing = 2.6) {
  const player = state.player;
  const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);

  for (let index = 0; index < count; index += 1) {
    const angle = baseAngle + (index - (count - 1) / 2) * 0.18;
    state.enemyProjectiles.push({
      x: boss.x,
      y: boss.y,
      prevX: boss.x,
      prevY: boss.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      life: 4.6,
      radius: 9,
      damage,
      color,
      homing
    });
  }
}

function spawnPoisonPool(x, y, radius, life, damage) {
  addZone({
    kind: "poison",
    x,
    y,
    radius,
    life,
    maxLife: life,
    tick: 0.34,
    damage,
    color: "rgba(99,227,180,0.9)"
  });
}

function spawnBoneWall(boss) {
  const player = state.player;
  const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
  const wallDistance = 170;

  for (let index = -1; index <= 1; index += 1) {
    const angle = baseAngle + Math.PI / 2 + index * 0.36;
    addZone({
      kind: "boneWall",
      x: player.x + Math.cos(angle) * wallDistance,
      y: player.y + Math.sin(angle) * wallDistance,
      radius: 42,
      life: boss.phase >= 2 ? 4.8 : 3.8,
      maxLife: boss.phase >= 2 ? 4.8 : 3.8,
      tick: 0.22,
      damage: 11 + boss.phase * 4,
      color: "rgba(210,224,255,0.95)"
    });
  }
}

function spawnBonePrison(boss) {
  const player = state.player;
  const wallDistance = 128;

  for (let index = 0; index < 6; index += 1) {
    const angle = (TAU / 6) * index + state.time * 0.22;
    addZone({
      kind: "boneWall",
      x: player.x + Math.cos(angle) * wallDistance,
      y: player.y + Math.sin(angle) * wallDistance,
      radius: 34,
      life: 3.6,
      maxLife: 3.6,
      tick: 0.18,
      damage: 16 + boss.phase * 5,
      color: "rgba(235,242,255,0.95)"
    });
  }
}

function triggerChainLightning() {
  const player = state.player;
  if (player.chainLevel <= 0) {
    return;
  }

  let current = nearestEnemy(player.x, player.y, 560);
  if (!current) {
    return;
  }

  const hits = [];
  const visited = new Set();
  const damage = 24 + player.chainLevel * 12;
  const bounceRange = 150 + player.chainLevel * 18;
  const totalHits = 2 + player.chainLevel;

  for (let index = 0; index < totalHits && current; index += 1) {
    hits.push(current);
    visited.add(current.id);
    damageEnemy(current, damage * (1 - index * 0.08), { source: "player", color: "rgba(135,225,255,0.9)" });

    let nextTarget = null;
    let bestDistance = bounceRange * bounceRange;

    for (const enemy of state.enemies) {
      if (enemy.dead || visited.has(enemy.id)) {
        continue;
      }
      const dx = enemy.x - current.x;
      const dy = enemy.y - current.y;
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        bestDistance = distance;
        nextTarget = enemy;
      }
    }

    current = nextTarget;
  }

  if (hits.length > 0) {
    const points = [{ x: player.x, y: player.y }, ...hits.map((enemy) => ({ x: enemy.x, y: enemy.y }))];
    addLink(points, "rgba(135,225,255,0.95)", 4 + player.chainLevel * 0.4);
    playSound("chain");
  }

  player.chainCooldown = Math.max(2.4, 5.3 - player.chainLevel * 0.55);
}

function triggerFrostNova() {
  const player = state.player;
  if (player.novaLevel <= 0) {
    return;
  }

  const radius = 108 + player.novaLevel * 20;
  const damage = 20 + player.novaLevel * 10;
  addRing(player.x, player.y, { radius: 18, maxRadius: radius, life: 0.42, color: "rgba(128,222,255,0.85)", width: 5 });
  burst(player.x, player.y, "rgba(128,222,255,0.8)", 18, 1);

  for (const enemy of state.enemies) {
    if (enemy.dead) {
      continue;
    }
    const dx = enemy.x - player.x;
    const dy = enemy.y - player.y;
    const limit = radius + enemy.radius;
    if (dx * dx + dy * dy <= limit * limit) {
      damageEnemy(enemy, damage, {
        source: "player",
        color: "rgba(128,222,255,0.8)",
        slow: 0.44,
        slowDuration: 2.6 + player.novaLevel * 0.2
      });
    }
  }

  player.novaCooldown = Math.max(3.8, 8.6 - player.novaLevel * 0.9);
  playSound("nova");
}

function spawnTrailZone() {
  const player = state.player;
  addZone({
    kind: "burn",
    x: player.x,
    y: player.y,
    radius: 30 + player.trailLevel * 8,
    life: 2.4,
    maxLife: 2.4,
    tick: 0.14,
    damage: player.trailDamage + player.trailLevel * 6
  });
}

function releaseDashShockwave() {
  const player = state.player;
  if (!player || player.dashBurstLevel <= 0) {
    return;
  }

  const radius = 78 + player.dashBurstLevel * 24;
  const damage = 28 + player.dashBurstLevel * 14;
  addRing(player.x, player.y, {
    radius: 18,
    maxRadius: radius,
    life: 0.28,
    color: "rgba(87,227,255,0.92)",
    width: 5
  });

  for (const enemy of state.enemies) {
    if (enemy.dead) {
      continue;
    }
    const dx = enemy.x - player.x;
    const dy = enemy.y - player.y;
    const limit = radius + enemy.radius;
    if (dx * dx + dy * dy <= limit * limit) {
      damageEnemy(enemy, damage, {
        source: "player",
        color: "rgba(87,227,255,0.85)",
        slow: 0.68,
        slowDuration: 1.2
      });
    }
  }
}

function triggerDash() {
  const player = state.player;
  if (!player || state.over || state.levelup || state.paused) {
    return false;
  }

  if (state.dash.cooldown > 0 || state.dash.duration > 0) {
    return false;
  }

  let directionX = state.joystick.vectorX;
  let directionY = state.joystick.vectorY;

  if (Math.abs(directionX) < 0.01 && Math.abs(directionY) < 0.01) {
    directionX = player.lastMoveX;
    directionY = player.lastMoveY;
  }

  const length = Math.hypot(directionX, directionY) || 1;
  state.dash.directionX = directionX / length;
  state.dash.directionY = directionY / length;
  state.dash.duration = 0.18;
  state.dash.cooldown = getDashCooldown();
  state.dash.activeBoost = 0.95;
  player.invulnerable = Math.max(player.invulnerable, 0.24);
  addRing(player.x, player.y, { radius: 14, maxRadius: 68, life: 0.18, color: "rgba(87,227,255,0.95)", width: 4 });
  burst(player.x, player.y, "rgba(87,227,255,0.85)", 12, 1.1);
  playSound("dash");
  updateDashUi(true);
  return true;
}

function gainXp(amount) {
  const player = state.player;
  player.xp += amount * (player.xpGain || 1);

  while (player.xp >= player.xpToNext) {
    player.xp -= player.xpToNext;
    player.level += 1;
    player.xpToNext = Math.round(player.xpToNext * 1.22 + 10);
    openLevelUp();
    if (state.levelup) {
      break;
    }
  }
}

const upgradeDefs = [
  {
    id: "rapid",
    group: "power",
    tag: "火力",
    name: "连发改造",
    description: "射击间隔再减少 16%，持续抬高清屏效率。",
    detail: "射速 +16%",
    apply(player) {
      player.fireInterval *= 0.84;
    }
  },
  {
    id: "damage",
    group: "power",
    tag: "火力",
    name: "高能弹头",
    description: "每发子弹伤害提升 24%，打精英和 Boss 更稳。",
    detail: "伤害 +24%",
    apply(player) {
      player.damage *= 1.24;
    }
  },
  {
    id: "speed",
    group: "survival",
    tag: "机动",
    name: "战术靴",
    description: "移动速度提升 12%，更从容地躲 Boss 点名。",
    detail: "移速 +12%",
    apply(player) {
      player.speed *= 1.12;
    }
  },
  {
    id: "health",
    group: "survival",
    tag: "生存",
    name: "肾上腺素",
    description: "最大生命值 +24，并立刻回复 24 点。",
    detail: "生命 +24",
    apply(player) {
      player.maxHp += 24;
      player.hp = Math.min(player.maxHp, player.hp + 24);
    }
  },
  {
    id: "multishot",
    group: "power",
    tag: "火力",
    name: "分裂枪栓",
    description: "每轮额外发射 1 枚子弹，扇面清怪更爽。",
    detail: "额外弹道 +1",
    available(player) {
      return player.multishot < 5;
    },
    apply(player) {
      player.multishot += 1;
    }
  },
  {
    id: "pierce",
    group: "power",
    tag: "火力",
    name: "穿甲改造",
    description: "子弹额外穿透 1 个敌人，后期人海收益很高。",
    detail: "穿透 +1",
    available(player) {
      return player.pierce < 4;
    },
    apply(player) {
      player.pierce += 1;
    }
  },
  {
    id: "magnet",
    group: "survival",
    tag: "资源",
    name: "磁力核心",
    description: "经验和治疗球吸附范围增加 35%。",
    detail: "吸附 +35%",
    apply(player) {
      player.magnetRadius *= 1.35;
    }
  },
  {
    id: "orbit",
    group: "skill",
    tag: "召唤",
    name: "回旋飞刃",
    description: "新增 1 枚环绕飞刃，近身压制尸群。",
    detail: "飞刃 +1",
    available(player) {
      return player.orbitals < 4;
    },
    apply(player) {
      player.orbitals += 1;
    }
  },
  {
    id: "heal",
    group: "survival",
    tag: "急救",
    name: "急救喷雾",
    description: "立即回复 40 点生命，适合保命过渡。",
    detail: "回复 40",
    apply(player) {
      player.hp = Math.min(player.maxHp, player.hp + 40);
    }
  },
  {
    id: "chain",
    group: "skill",
    tag: "技能",
    name: "雷暴核心",
    description: "周期性释放链式闪电，自动追击成群敌人。",
    detail: "链雷 +1",
    available(player) {
      return player.chainLevel < 4;
    },
    apply(player) {
      player.chainLevel += 1;
      player.chainCooldown = 1.2;
    }
  },
  {
    id: "nova",
    group: "skill",
    tag: "技能",
    name: "寒潮脉冲",
    description: "周期性释放冰冻冲击，减速并伤害周围敌人。",
    detail: "冰环 +1",
    available(player) {
      return player.novaLevel < 4;
    },
    apply(player) {
      player.novaLevel += 1;
      player.novaCooldown = 1.2;
    }
  },
  {
    id: "drone",
    group: "skill",
    tag: "召唤",
    name: "战术无人机",
    description: "增加 1 架环绕无人机，自动协同射击。",
    detail: "无人机 +1",
    available(player) {
      return player.droneLevel < 3;
    },
    apply(player) {
      player.droneLevel += 1;
      player.droneFireCooldown = 0.2;
    }
  },
  {
    id: "trail",
    group: "skill",
    tag: "范围",
    name: "熔火尾迹",
    description: "移动时留下持续燃烧区域，适合风筝流。",
    detail: "燃痕 +1",
    available(player) {
      return player.trailLevel < 4;
    },
    apply(player) {
      player.trailLevel += 1;
    }
  },
  {
    id: "shield",
    group: "survival",
    tag: "防御",
    name: "偏折护盾",
    description: "增加 1 层自动充能护盾，可直接抵挡一次伤害。",
    detail: "护盾 +1",
    available(player) {
      return player.maxShield < 3;
    },
    apply(player) {
      player.maxShield += 1;
      player.shield = Math.min(player.maxShield, player.shield + 1);
    }
  },
  {
    id: "lifesteal",
    group: "survival",
    tag: "续航",
    name: "血能回路",
    description: "攻击附带吸血，持续作战更轻松。",
    detail: "吸血 +3%",
    available(player) {
      return player.lifesteal < 0.12;
    },
    apply(player) {
      player.lifesteal += 0.03;
    }
  },
  {
    id: "dashBurst",
    group: "power",
    tag: "机动",
    name: "跃迁震波",
    description: "冲刺结束时释放震波，伤害并减速附近敌人。",
    detail: "冲刺震波 +1",
    available(player) {
      return player.dashBurstLevel < 3;
    },
    apply(player) {
      player.dashBurstLevel += 1;
    }
  },
  {
    id: "dashCharge",
    group: "skill",
    tag: "机动",
    name: "位移充能",
    description: "缩短冲刺冷却，并让冲刺后的节奏更顺滑。",
    detail: "冲刺 CD -0.34s",
    available(player) {
      return player.dashChargeLevel < 4;
    },
    apply(player) {
      player.dashChargeLevel += 1;
      state.dash.cooldown = Math.max(0, state.dash.cooldown - 0.34);
    }
  },
  {
    id: "explosion",
    group: "power",
    tag: "爆发",
    name: "爆裂药芯",
    description: "子弹命中后触发小范围爆炸，清密集怪特别爽。",
    detail: "爆裂弹 +1",
    available(player) {
      return player.explosionLevel < 3;
    },
    apply(player) {
      player.explosionLevel += 1;
    }
  }
];

function pickUpgradeCards() {
  const player = state.player;
  const available = upgradeDefs.filter((upgrade) => {
    if (typeof upgrade.available === "function") {
      return upgrade.available(player);
    }
    return true;
  });

  const result = [];
  const pool = [...available];

  while (result.length < 3 && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    result.push(pool.splice(index, 1)[0]);
  }

  while (result.length < 3) {
    result.push(upgradeDefs.find((upgrade) => upgrade.id === "heal"));
  }

  return result;
}

function renderUpgradeCards() {
  upgradeGrid.innerHTML = "";
  for (const upgrade of state.upgradeCards) {
    const button = document.createElement("button");
    button.className = "upgrade-card";
    button.dataset.group = upgrade.group || "power";
    button.type = "button";
    button.innerHTML = `
      <span class="upgrade-card__tag">${upgrade.tag}</span>
      <h3>${upgrade.name}</h3>
      <strong>${upgrade.detail}</strong>
      <p>${upgrade.description}</p>
    `;
    button.addEventListener("click", () => {
      upgrade.apply(state.player);
      closeLevelUp();
      updateHud(true);
    });
    upgradeGrid.appendChild(button);
  }
}

function openLevelUp() {
  state.levelup = true;
  state.paused = true;
  state.autoPaused = false;
  state.ui.mobileUiMode = "overlay";
  clearPointer();
  state.upgradeCards = pickUpgradeCards();
  renderUpgradeCards();
  setOverlay(levelOverlay, true);
  setOverlay(pauseOverlay, false);
  playSound("levelup");
}

function closeLevelUp() {
  state.levelup = false;
  state.paused = false;
  state.autoPaused = false;
  state.ui.mobileUiMode = "portrait-gameplay";
  state.lastFrame = 0;
  setOverlay(levelOverlay, false);
  if (state.player.xp >= state.player.xpToNext) {
    gainXp(0);
  }
}

function saveMetaProgress() {
  saveJsonPreference(storageKeys.metaProgress, state.meta);
}

function saveProfileProgress() {
  saveJsonPreference(storageKeys.profile, state.profile);
  saveStringPreference(storageKeys.cloudApiBase, state.cloud.apiBase);
}

function setCloudApiBase(value) {
  state.cloud.apiBase = value.trim().replace(/\/+$/, "");
  saveStringPreference(storageKeys.cloudApiBase, state.cloud.apiBase);
  updateCloudStatus(
    state.cloud.apiBase
      ? "Cloud API 已配置，可同步排行榜与远程存档。"
      : "当前使用本地存档；配置 Cloud API 后可启用排行榜与远程存档。",
    Boolean(state.cloud.apiBase)
  );
}

function applyProfileInputs() {
  if (profileNameInput) {
    profileNameInput.value = state.profile?.name || "";
  }
  if (cloudApiInput) {
    cloudApiInput.value = state.cloud.apiBase;
  }
}

function persistProfileFromInputs() {
  if (!state.profile) {
    return;
  }

  const nextName = (profileNameInput?.value || state.profile.name).trim().slice(0, 16);
  state.profile.name = nextName || state.profile.name;
  setCloudApiBase(cloudApiInput?.value || "");
  saveProfileProgress();
  renderMetaOverlay();
  applyProfileInputs();
}

function formatDateLabel(value) {
  if (!value) {
    return "刚刚";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function mergeMetaProgress(localMeta, remoteMeta) {
  const local = normalizeMetaProgress(localMeta);
  const remote = normalizeMetaProgress(remoteMeta);
  const mergedRuns = [...local.runHistory, ...remote.runHistory];
  const seen = new Set();
  const runHistory = mergedRuns
    .sort((left, right) => right.score - left.score || right.time - left.time || String(right.playedAt).localeCompare(String(left.playedAt)))
    .filter((entry) => {
      if (seen.has(entry.id)) {
        return false;
      }
      seen.add(entry.id);
      return true;
    })
    .slice(0, 20);

  return {
    version: 1,
    cores: Math.max(local.cores, remote.cores),
    lifetimeKills: Math.max(local.lifetimeKills, remote.lifetimeKills),
    lifetimeBossKills: Math.max(local.lifetimeBossKills, remote.lifetimeBossKills),
    lifetimeRuns: Math.max(local.lifetimeRuns, remote.lifetimeRuns, runHistory.length),
    bestScore: Math.max(local.bestScore, remote.bestScore),
    bestTime: Math.max(local.bestTime, remote.bestTime),
    unlockedTalents: [...new Set([...local.unlockedTalents, ...remote.unlockedTalents])],
    runHistory
  };
}

async function requestCloudJson(path, options = {}) {
  if (!state.cloud.apiBase) {
    throw new Error("cloud_api_missing");
  }

  const response = await fetch(`${state.cloud.apiBase}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json"
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(typeof payload === "string" ? payload : payload?.message || `HTTP ${response.status}`);
  }

  return payload;
}

function buildLocalLeaderboard() {
  return [...(state.meta?.runHistory || [])]
    .sort((left, right) => right.score - left.score || right.time - left.time || String(right.playedAt).localeCompare(String(left.playedAt)))
    .slice(0, 12)
    .map((entry, index) => ({
      rank: index + 1,
      name: entry.name,
      score: entry.score,
      time: entry.time,
      kills: entry.kills,
      bossKills: entry.bossKills,
      rewardCores: entry.rewardCores,
      theme: entry.theme,
      playedAt: entry.playedAt
    }));
}

function renderLeaderboard(items, mode = "local") {
  if (!leaderboardList) {
    return;
  }

  leaderboardSummaryText.textContent = mode === "remote"
    ? "当前展示 CloudBase 云排行榜。"
    : "当前展示本机历史战绩；配置 Cloud API 后可切换为云排行榜。";

  if (!items.length) {
    leaderboardList.innerHTML = "<div class=\"leaderboard-row\"><strong>暂无记录</strong><span>先打一局，再回来看看。</span></div>";
    return;
  }

  leaderboardList.innerHTML = items.map((entry) => `
    <div class="leaderboard-row">
      <div>
        <strong>#${entry.rank} · ${entry.name}</strong>
        <small>${entry.theme} · ${formatDateLabel(entry.playedAt)}</small>
      </div>
      <div>
        <strong>${Math.round(entry.score)}</strong>
        <span>${Math.round(entry.time)}s / Boss ${entry.bossKills}</span>
      </div>
    </div>
  `).join("");
}

async function refreshLeaderboard() {
  if (!state.cloud.apiBase) {
    const localItems = buildLocalLeaderboard();
    state.cloud.leaderboard = localItems;
    state.cloud.leaderboardMode = "local";
    renderLeaderboard(localItems, "local");
    return;
  }

  try {
    const payload = await requestCloudJson("/leaderboard?limit=12");
    const items = Array.isArray(payload.items) ? payload.items : [];
    state.cloud.leaderboard = items;
    state.cloud.leaderboardMode = "remote";
    renderLeaderboard(items, "remote");
    updateCloudStatus("Cloud API 在线，排行榜已刷新。", true);
  } catch (error) {
    const localItems = buildLocalLeaderboard();
    state.cloud.leaderboard = localItems;
    state.cloud.leaderboardMode = "local";
    renderLeaderboard(localItems, "local");
    updateCloudStatus("云排行榜刷新失败，已回退到本地记录。", false);
    showToast("云排行榜刷新失败");
  }
}

async function syncRemoteSave(reason = "manual") {
  if (!state.cloud.apiBase) {
    updateCloudStatus("当前使用本地存档；配置 Cloud API 后可启用远程存档。", false);
    return false;
  }

  if (state.cloud.syncing) {
    return false;
  }

  state.cloud.syncing = true;
  updateCloudStatus("云存档同步中...", true);

  try {
    const remotePayload = await requestCloudJson(`/save?profileId=${encodeURIComponent(state.profile.id)}`);
    if (remotePayload.profile?.meta) {
      state.meta = mergeMetaProgress(state.meta, remotePayload.profile.meta);
    }

    const savedPayload = await requestCloudJson("/save", {
      method: "POST",
      body: {
        profileId: state.profile.id,
        name: state.profile.name,
        meta: state.meta
      }
    });

    if (savedPayload.profile?.meta) {
      state.meta = mergeMetaProgress(state.meta, savedPayload.profile.meta);
      saveMetaProgress();
    }

    renderMetaOverlay();
    updateCloudStatus(reason === "run" ? "战绩已上传，云存档已同步。" : "云存档同步成功，可跨端继续。", true);
    return true;
  } catch (error) {
    updateCloudStatus("云存档同步失败，当前仍使用本地存档。", false);
    showToast("云存档同步失败");
    return false;
  } finally {
    state.cloud.syncing = false;
  }
}

async function submitLeaderboardEntry(entry) {
  if (!state.cloud.apiBase || !entry) {
    return false;
  }

  try {
    await requestCloudJson("/leaderboard", {
      method: "POST",
      body: {
        profileId: state.profile.id,
        name: state.profile.name,
        score: entry.score,
        time: entry.time,
        kills: entry.kills,
        bossKills: entry.bossKills,
        rewardCores: entry.rewardCores,
        theme: entry.theme,
        playedAt: entry.playedAt
      }
    });
    return true;
  } catch {
    showToast("云排行榜上传失败");
    return false;
  }
}

function canUnlockTalent(talent) {
  if (!talent || hasTalent(talent.id)) {
    return false;
  }

  if ((state.meta?.cores || 0) < talent.cost) {
    return false;
  }

  return (talent.requires || []).every((requirement) => hasTalent(requirement));
}

function renderMetaOverlay() {
  if (!state.meta) {
    return;
  }

  metaWalletText.textContent = `数据核心 ${state.meta.cores} · 永久节点 ${state.meta.unlockedTalents.length}/${metaTalentDefs.length}`;
  metaSummaryText.textContent = `累计击杀 ${state.meta.lifetimeKills} · 累计 Boss ${state.meta.lifetimeBossKills} · 历史最高 ${Math.round(state.meta.bestScore)} 分`;

  talentGrid.innerHTML = metaTalentDefs.map((talent) => {
    const owned = hasTalent(talent.id);
    const unlockable = canUnlockTalent(talent);
    const requires = (talent.requires || []).map((item) => getTalentDef(item)?.name || item).join(" · ");

    return `
      <div class="talent-node ${owned ? "talent-node--owned" : "talent-node--locked"}">
        <div class="talent-node__head">
          <strong>${talent.name}</strong>
          <span class="talent-node__meta">${talent.tag} · ${talent.cost} 核心</span>
        </div>
        <p>${talent.description}</p>
        <div class="talent-node__requires">${requires ? `前置：${requires}` : "前置：无"}</div>
        <button class="talent-node__button ${owned ? "button-secondary" : ""}" data-talent-id="${talent.id}" type="button" ${owned || !unlockable ? "disabled" : ""}>
          ${owned ? "已永久解锁" : unlockable ? "解锁节点" : "条件不足"}
        </button>
      </div>
    `;
  }).join("");

  for (const button of talentGrid.querySelectorAll("[data-talent-id]")) {
    button.addEventListener("click", () => unlockTalent(button.dataset.talentId));
  }
}

function unlockTalent(talentId) {
  const talent = getTalentDef(talentId);
  if (!talent || !canUnlockTalent(talent)) {
    return;
  }

  state.meta.cores -= talent.cost;
  state.meta.unlockedTalents.push(talent.id);
  saveMetaProgress();
  renderMetaOverlay();
  showToast(`永久解锁：${talent.name}`);
  void syncRemoteSave("talent");
}

function closeUtilityOverlays() {
  setOverlay(metaOverlay, false);
  setOverlay(leaderboardOverlay, false);
  setOverlay(shareOverlay, false);
}

function openMetaOverlay() {
  if (state.running && !state.paused && !state.over) {
    setPaused(true);
  }

  renderMetaOverlay();
  setOverlay(metaOverlay, true);
  setOverlay(leaderboardOverlay, false);
  setOverlay(shareOverlay, false);
}

function openLeaderboardOverlay() {
  if (state.running && !state.paused && !state.over) {
    setPaused(true);
  }

  setOverlay(metaOverlay, false);
  setOverlay(leaderboardOverlay, true);
  setOverlay(shareOverlay, false);
  void refreshLeaderboard();
}

function postMiniProgramMessage(type, payload = {}) {
  try {
    window.wx?.miniProgram?.postMessage({
      data: {
        type,
        ...payload
      }
    });
  } catch {
    return;
  }
}

function buildSharePosterDataUrl(entry) {
  const poster = document.createElement("canvas");
  poster.width = 1080;
  poster.height = 1920;
  const posterCtx = poster.getContext("2d");
  const gradient = posterCtx.createLinearGradient(0, 0, 1080, 1920);
  gradient.addColorStop(0, "#08111a");
  gradient.addColorStop(0.55, "#13263b");
  gradient.addColorStop(1, "#1a0f30");
  posterCtx.fillStyle = gradient;
  posterCtx.fillRect(0, 0, poster.width, poster.height);

  posterCtx.fillStyle = "rgba(87,227,255,0.14)";
  posterCtx.beginPath();
  posterCtx.arc(820, 300, 220, 0, TAU);
  posterCtx.fill();
  posterCtx.fillStyle = "rgba(255,103,216,0.12)";
  posterCtx.beginPath();
  posterCtx.arc(240, 360, 190, 0, TAU);
  posterCtx.fill();

  posterCtx.fillStyle = "rgba(9,18,30,0.92)";
  posterCtx.strokeStyle = "rgba(87,227,255,0.3)";
  posterCtx.lineWidth = 4;
  roundedRectPath(posterCtx, 90, 170, 900, 1460, 44);
  posterCtx.fill();
  posterCtx.stroke();

  const playerArt = getSprite("player", 0);
  if (playerArt) {
    posterCtx.drawImage(playerArt, 710, 1180, 220, 220);
  }

  posterCtx.fillStyle = "#dff8ff";
  posterCtx.font = "700 52px Inter, PingFang SC, sans-serif";
  posterCtx.fillText("霓虹僵尸幸存者", 140, 280);
  posterCtx.fillStyle = "#57e3ff";
  posterCtx.font = "700 96px Inter, PingFang SC, sans-serif";
  posterCtx.fillText(`${Math.round(entry.score)}`, 140, 388);
  posterCtx.fillStyle = "#9bc8e8";
  posterCtx.font = "34px Inter, PingFang SC, sans-serif";
  posterCtx.fillText(`${entry.name} · ${entry.theme}`, 140, 440);

  const statBlocks = [
    { label: "生存时长", value: `${Math.round(entry.time)} 秒`, color: "#f4f8ff" },
    { label: "Boss 击破", value: `${entry.bossKills}`, color: "#ff9eb2" },
    { label: "击杀数", value: `${entry.kills}`, color: "#c7ffb6" },
    { label: "数据核心", value: `+${entry.rewardCores}`, color: "#ffe57a" }
  ];

  let y = 610;
  for (const block of statBlocks) {
    posterCtx.fillStyle = "#ffffff";
    posterCtx.font = "36px Inter, PingFang SC, sans-serif";
    posterCtx.fillText(block.label, 140, y);
    posterCtx.fillStyle = block.color;
    posterCtx.font = "700 62px Inter, PingFang SC, sans-serif";
    posterCtx.fillText(block.value, 140, y + 70);
    y += 180;
  }

  posterCtx.fillStyle = "#57e3ff";
  posterCtx.fillRect(140, 1385, 780, 2);
  posterCtx.fillStyle = "#dff8ff";
  posterCtx.font = "38px Inter, PingFang SC, sans-serif";
  posterCtx.fillText("左摇杆走位 · 右手冲刺 · 自动攻击割草", 140, 1490);
  posterCtx.fillStyle = "#9bc8e8";
  posterCtx.font = "32px Inter, PingFang SC, sans-serif";
  posterCtx.fillText("局外成长 / 排行榜 / 云存档 / 分享海报 已上线", 140, 1580);
  posterCtx.fillStyle = "#ffffff";
  posterCtx.font = "28px Inter, PingFang SC, sans-serif";
  posterCtx.fillText("GitHub: weis1r/zombie-survivor-mobile", 140, 1680);

  return poster.toDataURL("image/png");
}

function buildRemoteShareCardUrl(entry) {
  if (!state.cloud.apiBase) {
    return "";
  }

  const params = new URLSearchParams({
    profileId: state.profile.id,
    name: entry.name,
    score: entry.score,
    time: Math.round(entry.time),
    bossKills: entry.bossKills,
    kills: entry.kills,
    theme: entry.theme
  });

  return `${state.cloud.apiBase}/share-card?${params.toString()}`;
}

function openShareOverlay() {
  const entry = state.lastRun;
  if (!entry) {
    showToast("先完成一局，再生成分享图");
    return;
  }

  state.share.dataUrl = buildSharePosterDataUrl(entry);
  state.share.remoteUrl = buildRemoteShareCardUrl(entry);
  state.share.caption = `${entry.name} 在 ${entry.theme} 打出 ${Math.round(entry.score)} 分，击败 ${entry.bossKills} 个 Boss`;

  sharePreviewImage.src = state.share.dataUrl;
  shareDownloadLink.href = state.share.dataUrl;
  shareDownloadLink.download = `zombie-survivor-${Math.round(entry.score)}.png`;
  shareCaptionText.textContent = state.share.remoteUrl
    ? "已生成本地海报；云端 SVG 分享图也已准备好，可用于远端分享。"
    : "已生成本地海报，长按或保存后就能发给朋友。";
  setOverlay(shareOverlay, true);
  postMiniProgramMessage("run-summary", entry);
}

function calculateRunRewardCores() {
  return Math.max(1, Math.floor(state.score / 220) + state.bossKills * 4 + Math.floor(state.time / 45));
}

function recordRunProgress() {
  const rewardCores = calculateRunRewardCores();
  const entry = {
    id: `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: state.profile?.name || "Survivor",
    score: Math.round(state.score),
    time: Math.round(state.time),
    kills: state.kills,
    bossKills: state.bossKills,
    rewardCores,
    theme: state.mapTheme.name,
    playedAt: new Date().toISOString()
  };

  state.meta.cores += rewardCores;
  state.meta.lifetimeKills += state.kills;
  state.meta.lifetimeBossKills += state.bossKills;
  state.meta.lifetimeRuns += 1;
  state.meta.bestScore = Math.max(state.meta.bestScore, entry.score);
  state.meta.bestTime = Math.max(state.meta.bestTime, entry.time);
  state.meta.runHistory = [entry, ...state.meta.runHistory]
    .sort((left, right) => right.score - left.score || right.time - left.time || String(right.playedAt).localeCompare(String(left.playedAt)))
    .slice(0, 20);
  state.lastRun = entry;
  saveMetaProgress();

  void submitLeaderboardEntry(entry);
  void syncRemoteSave("run");
  return entry;
}

function hitPlayer(source) {
  const player = state.player;
  if (!player || player.invulnerable > 0 || state.over) {
    return;
  }

  const damage = typeof source === "number" ? source : source.damage;

  if (player.shield > 0) {
    player.shield -= 1;
    player.invulnerable = 0.35;
    addRing(player.x, player.y, { radius: 20, maxRadius: 76, life: 0.24, color: "rgba(122,255,143,0.95)", width: 4 });
    burst(player.x, player.y, "rgba(122,255,143,0.9)", 12, 0.7);
    playSound("shield");
    return;
  }

  player.hp -= damage;
  player.invulnerable = 0.6;
  state.flash = 0.22;
  burst(player.x, player.y, "rgba(255,96,125,0.9)", 14, 1.2);

  if (player.hp <= 0) {
    player.hp = 0;
    endGame();
  }
}

function resetGame() {
  state.running = true;
  state.paused = false;
  state.autoPaused = false;
  state.over = false;
  state.levelup = false;
  state.time = 0;
  state.kills = 0;
  state.bossKills = 0;
  state.score = 0;
  state.lastFrame = 0;
  state.spawnTimer = 0.35;
  state.eliteTimer = 26;
  state.bossTimer = 55;
  state.bossCount = 0;
  state.keys.clear();
  clearPointer();
  state.bullets = [];
  state.enemyProjectiles = [];
  state.enemies = [];
  state.gems = [];
  state.particles = [];
  state.rings = [];
  state.links = [];
  state.zones = [];
  state.flash = 0;
  state.upgradeCards = [];
  state.boss = null;
  state.bossArchetype = null;
  state.dash.cooldown = 0;
  state.dash.duration = 0;
  state.dash.directionX = 1;
  state.dash.directionY = 0;
  state.dash.activeBoost = 0;
  state.mapTheme = mapThemes[Math.floor(Math.random() * mapThemes.length)];
  state.player = createPlayer();
  state.ui.skillSignature = "";
  state.ui.pauseSkillSignature = "";
  state.ui.hudSignature = "";
  state.ui.dashSignature = "";
  state.ui.lastHudUpdateAt = -Infinity;
  state.ui.mobileUiMode = "portrait-gameplay";
  state.share.dataUrl = "";
  state.share.remoteUrl = "";
  state.share.caption = "";
  enemyId = 0;

  applyThemeChrome();
  setGameplayUiVisible(true);
  setOverlay(startOverlay, false);
  setOverlay(levelOverlay, false);
  setOverlay(pauseOverlay, false);
  setOverlay(gameOverOverlay, false);
  closeUtilityOverlays();
  updateHud(true);
}

function startGame() {
  state.audio.unlocked = true;
  ensureAudioContext();
  resetMusicTimeline();
  resetGame();
}

function endGame() {
  if (state.over) {
    return;
  }

  state.over = true;
  state.running = false;
  state.paused = true;
  state.autoPaused = false;
  state.ui.mobileUiMode = "overlay";
  clearPointer();
  const runEntry = recordRunProgress();
  setGameplayUiVisible(false);
  summaryText.textContent = `坚持了 ${formatTime(state.time)}，击杀 ${state.kills}，击败 ${state.bossKills} 个 Boss，地图 ${state.mapTheme.name}，并带回 ${runEntry.rewardCores} 枚数据核心。`;
  setOverlay(gameOverOverlay, true);
  setOverlay(levelOverlay, false);
  setOverlay(pauseOverlay, false);
  renderMetaOverlay();
  updateHud(true);
  playSound("gameover");
  postMiniProgramMessage("run-summary", runEntry);
}

function setPaused(paused, options = {}) {
  const auto = options.auto === true;
  state.paused = paused;
  state.autoPaused = paused && auto;
  state.ui.mobileUiMode = paused ? "pause" : "portrait-gameplay";

  if (paused) {
    clearPointer();
  } else {
    state.lastFrame = 0;
  }

  setOverlay(pauseOverlay, paused);
}

function resumeGame() {
  if (!state.player || state.over || state.levelup || !state.paused) {
    return;
  }

  closeUtilityOverlays();
  setPaused(false);
}

function togglePause() {
  if (!state.player || state.over || state.levelup) {
    return;
  }

  if (state.paused) {
    resumeGame();
    return;
  }

  setPaused(true);
}

function autoPauseGame() {
  if (!state.player || state.over || state.levelup || state.paused) {
    return;
  }

  setPaused(true, { auto: true });
}

function spawnWave(dt) {
  state.spawnTimer -= dt;
  state.eliteTimer -= dt;

  const baseInterval = Math.max(0.28, 0.95 - state.time * 0.0038);

  while (state.spawnTimer <= 0) {
    let amount = 1 + Math.floor(state.time / 34) + (Math.random() < 0.22 ? 1 : 0);
    if (state.boss) {
      amount = Math.max(1, amount - 1);
    }
    for (let index = 0; index < amount; index += 1) {
      spawnEnemy(false);
    }
    state.spawnTimer += baseInterval;
  }

  if (state.eliteTimer <= 0) {
    spawnEnemy(true);
    state.eliteTimer = Math.max(16, 28 - state.time * 0.08);
  }

  if (state.time >= state.bossTimer && !state.boss) {
    spawnBoss();
    state.bossTimer += 65 + state.bossCount * 4;
  }
}

function updatePlayer(dt) {
  const player = state.player;
  player.invulnerable = Math.max(0, player.invulnerable - dt);
  state.dash.cooldown = Math.max(0, state.dash.cooldown - dt);
  state.dash.activeBoost = Math.max(0, state.dash.activeBoost - dt);
  player.fireCooldown -= dt * (state.dash.activeBoost > 0 ? 1.2 : 1);
  player.hp = Math.min(player.maxHp, player.hp + player.regen * dt);

  if (player.maxShield > 0 && player.shield < player.maxShield) {
    player.shieldCharge += dt;
    if (player.shieldCharge >= player.shieldChargeInterval) {
      player.shield += 1;
      player.shieldCharge = 0;
      addRing(player.x, player.y, { radius: 18, maxRadius: 64, life: 0.22, color: "rgba(122,255,143,0.85)", width: 4 });
      playSound("shield");
    }
  }

  let moveX = 0;
  let moveY = 0;
  let moveStrength = 1;

  if (state.keys.has("w") || state.keys.has("arrowup")) {
    moveY -= 1;
  }
  if (state.keys.has("s") || state.keys.has("arrowdown")) {
    moveY += 1;
  }
  if (state.keys.has("a") || state.keys.has("arrowleft")) {
    moveX -= 1;
  }
  if (state.keys.has("d") || state.keys.has("arrowright")) {
    moveX += 1;
  }

  if (moveX === 0 && moveY === 0 && state.joystick.active) {
    moveX = state.joystick.vectorX;
    moveY = state.joystick.vectorY;
    moveStrength = Math.max(0.16, state.joystick.strength);
  }

  const moving = moveX !== 0 || moveY !== 0;

  if (moving) {
    const length = Math.hypot(moveX, moveY) || 1;
    player.moveX = moveX / length;
    player.moveY = moveY / length;
    player.lastMoveX = player.moveX;
    player.lastMoveY = player.moveY;
  } else if (player.trailLevel > 0) {
    player.trailCooldown = Math.max(0, player.trailCooldown - dt);
    player.moveX = 0;
    player.moveY = 0;
  } else {
    player.moveX = 0;
    player.moveY = 0;
  }

  const wasDashing = state.dash.duration > 0;

  if (wasDashing) {
    state.dash.duration = Math.max(0, state.dash.duration - dt);
    player.invulnerable = Math.max(player.invulnerable, 0.08);
    const dashSpeed = player.speed * (4.6 + player.dashChargeLevel * 0.12);
    player.x += state.dash.directionX * dashSpeed * dt;
    player.y += state.dash.directionY * dashSpeed * dt;
    player.moveX = state.dash.directionX;
    player.moveY = state.dash.directionY;
    player.lastMoveX = state.dash.directionX;
    player.lastMoveY = state.dash.directionY;

    if (player.trailLevel > 0) {
      player.trailCooldown -= dt * 1.8;
      if (player.trailCooldown <= 0) {
        spawnTrailZone();
        player.trailCooldown = Math.max(0.06, player.trailInterval - player.trailLevel * 0.02);
      }
    }

    if (state.dash.duration <= 0) {
      releaseDashShockwave();
    }
  } else if (moving) {
    const walkSpeed = player.speed * moveStrength * (1 + (state.dash.activeBoost > 0 ? 0.14 : 0));
    player.x += player.moveX * walkSpeed * dt;
    player.y += player.moveY * walkSpeed * dt;

    if (player.trailLevel > 0) {
      player.trailCooldown -= dt;
      if (player.trailCooldown <= 0) {
        spawnTrailZone();
        player.trailCooldown = Math.max(0.08, player.trailInterval - player.trailLevel * 0.015);
      }
    }
  }

  if (player.fireCooldown <= 0) {
    shoot();
  }

  if (player.chainLevel > 0) {
    player.chainCooldown -= dt;
    if (player.chainCooldown <= 0) {
      triggerChainLightning();
    }
  }

  if (player.novaLevel > 0) {
    player.novaCooldown -= dt;
    if (player.novaCooldown <= 0) {
      triggerFrostNova();
    }
  }

  if (player.droneLevel > 0) {
    player.droneFireCooldown -= dt;
    if (player.droneFireCooldown <= 0) {
      shootDroneVolley();
    }
  }

  updateDashUi();
}

function updateBullets(dt) {
  for (let index = state.bullets.length - 1; index >= 0; index -= 1) {
    const bullet = state.bullets[index];
    bullet.prevX = bullet.x;
    bullet.prevY = bullet.y;
    bullet.x += bullet.vx * dt;
    bullet.y += bullet.vy * dt;
    bullet.life -= dt;

    let removed = false;

    for (const enemy of state.enemies) {
      if (enemy.dead || bullet.hit.has(enemy.id)) {
        continue;
      }

      const dx = enemy.x - bullet.x;
      const dy = enemy.y - bullet.y;
      const distance = enemy.radius + bullet.radius;

      if (dx * dx + dy * dy <= distance * distance) {
        bullet.hit.add(enemy.id);
        damageEnemy(enemy, bullet.damage, {
          source: "player",
          color: bullet.color
        });
        playSound("hit");
        burst(bullet.x, bullet.y, bullet.color, 4, 0.4);

        if (bullet.explosionRadius > 0 && bullet.owner === "player") {
          applyExplosion(bullet.x, bullet.y, bullet.explosionRadius, bullet.damage * 0.55);
        }

        if (bullet.pierceLeft > 0) {
          bullet.pierceLeft -= 1;
        } else {
          state.bullets.splice(index, 1);
          removed = true;
        }
        break;
      }
    }

    if (!removed && bullet.life <= 0) {
      state.bullets.splice(index, 1);
    }
  }
}

function updateEnemyProjectiles(dt) {
  const player = state.player;

  for (let index = state.enemyProjectiles.length - 1; index >= 0; index -= 1) {
    const projectile = state.enemyProjectiles[index];
    projectile.prevX = projectile.x;
    projectile.prevY = projectile.y;

    if (projectile.homing) {
      const angle = Math.atan2(player.y - projectile.y, player.x - projectile.x);
      projectile.vx = lerp(projectile.vx, Math.cos(angle) * projectile.speed, dt * projectile.homing);
      projectile.vy = lerp(projectile.vy, Math.sin(angle) * projectile.speed, dt * projectile.homing);
    }

    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;
    projectile.life -= dt;

    const dx = player.x - projectile.x;
    const dy = player.y - projectile.y;
    const limit = player.radius + projectile.radius;

    if (state.dash.duration > 0 && dx * dx + dy * dy <= (limit + 8) * (limit + 8)) {
      burst(projectile.x, projectile.y, projectile.color, 5, 0.45);
      state.enemyProjectiles.splice(index, 1);
      continue;
    }

    if (dx * dx + dy * dy <= limit * limit) {
      hitPlayer(projectile.damage);
      burst(projectile.x, projectile.y, projectile.color, 8, 0.6);
      state.enemyProjectiles.splice(index, 1);
      continue;
    }

    if (projectile.life <= 0) {
      state.enemyProjectiles.splice(index, 1);
    }
  }
}

function updateBossLogic(enemy, dt) {
  const player = state.player;

  if (!enemy.phaseShifted && enemy.hp <= enemy.maxHp * 0.55) {
    enemy.phase = 2;
    enemy.phaseShifted = true;
    enemy.spriteKey = state.bossArchetype?.phase2SpriteKey || enemy.spriteKey;
    enemy.speed *= 1.14;
    enemy.volleyTimer = 1;
    enemy.summonTimer = 2.4;
    enemy.blastTimer = 1.6;
    enemy.dashTimer = 2.4;
    enemy.rainTimer = 3.2;
    enemy.radialTimer = 1.2;
    enemy.homingTimer = 1.6;
    enemy.wallTimer = 2.2;
    enemy.zoneTimer = 1.8;
    enemy.comboShotsRemaining = enemy.bossType === "charger" ? 2 : 0;
    enemy.comboShotTimer = 0.22;
    enemy.stormBurstsRemaining = enemy.bossType === "plague" ? 3 : 0;
    enemy.stormBurstTimer = 0.3;
    enemy.prisonBurstsRemaining = enemy.bossType === "bone" ? 3 : 0;
    enemy.prisonBurstTimer = 0.25;
    enemy.armor = enemy.bossType === "bone" ? 0.34 : enemy.armor;
    addRing(enemy.x, enemy.y, { radius: 28, maxRadius: 220, life: 0.72, color: "rgba(255,96,125,0.95)", width: 7 });
    burst(enemy.x, enemy.y, "rgba(255,96,125,0.85)", 24, 1.2);
    fireBossRadialBurst(enemy, 14, 320, enemy.color);
    playSound(enemy.bossType === "plague" ? "plague" : enemy.bossType === "bone" ? "bone" : "boss");
  }

  enemy.volleyTimer -= dt;
  enemy.summonTimer -= dt;
  enemy.blastTimer -= dt;
  enemy.dashTimer -= dt;
  enemy.rainTimer -= dt;
  enemy.radialTimer -= dt;
  enemy.fanTimer -= dt;
  enemy.wallTimer -= dt;
  enemy.homingTimer -= dt;
  enemy.zoneTimer -= dt;
  enemy.comboShotTimer -= dt;
  enemy.stormBurstTimer -= dt;
  enemy.prisonBurstTimer -= dt;

  if (enemy.bossType === "charger") {
    if (enemy.comboShotsRemaining > 0 && enemy.comboShotTimer <= 0) {
      fireBossVolley(enemy, {
        count: 3 + enemy.phase,
        spread: 0.18,
        speed: 320 + enemy.phase * 20,
        radius: 7,
        damage: 15 + enemy.phase * 5,
        color: "rgba(255,120,146,0.94)"
      });
      if (enemy.phase >= 2) {
        fireBossRadialBurst(enemy, 8, 260, "rgba(255,96,125,0.75)");
      }
      enemy.comboShotsRemaining -= 1;
      enemy.comboShotTimer = 0.34;
    }

    if (enemy.summonTimer <= 0) {
      const summonCount = enemy.phase >= 2 ? 4 : 3;
      for (let index = 0; index < summonCount; index += 1) {
        spawnEnemy(false, enemy);
      }
      burst(enemy.x, enemy.y, enemy.aura, 14, 0.8);
      enemy.summonTimer = enemy.phase >= 2 ? 5.4 : 7.2;
    }

    if (enemy.radialTimer <= 0) {
      fireBossRadialBurst(enemy, enemy.phase >= 2 ? 16 : 10, enemy.phase >= 2 ? 320 : 280, enemy.color);
      enemy.radialTimer = enemy.phase >= 2 ? 5.2 : 6.8;
    }

    if (enemy.volleyTimer <= 0 && enemy.phase >= 2) {
      fireBossVolley(enemy, {
        count: 5,
        spread: 0.24,
        speed: 320,
        radius: 7,
        damage: 16 + enemy.phase * 4,
        color: "rgba(255,96,125,0.92)"
      });
      enemy.volleyTimer = 3.1;
    }

    if (enemy.dashTimer <= 0 && enemy.dashDuration <= 0) {
      enemy.dashAngle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      enemy.dashDuration = enemy.phase >= 2 ? 0.72 : 0.46;
      enemy.dashTimer = enemy.phase >= 2 ? 3.2 : 4.6;
      enemy.comboShotsRemaining = enemy.phase >= 2 ? 2 : 0;
      enemy.comboShotTimer = 0.18;
      addRing(enemy.x, enemy.y, { radius: 24, maxRadius: 98, life: 0.25, color: "rgba(255,96,125,0.9)", width: 5 });
    }
    return;
  }

  if (enemy.bossType === "plague") {
    if (enemy.stormBurstsRemaining > 0 && enemy.stormBurstTimer <= 0) {
      fireHomingProjectiles(
        enemy,
        3 + enemy.phase,
        210 + enemy.phase * 22,
        13 + enemy.phase * 4,
        "rgba(99,227,180,0.95)",
        3.6
      );
      spawnPoisonPool(
        player.x + random(-70, 70),
        player.y + random(-70, 70),
        62 + enemy.phase * 8,
        4.8,
        10 + enemy.phase * 4
      );
      enemy.stormBurstsRemaining -= 1;
      enemy.stormBurstTimer = 0.42;
    }

    if (enemy.zoneTimer <= 0) {
      const count = enemy.phase >= 2 ? 3 : 2;
      for (let index = 0; index < count; index += 1) {
        spawnPoisonPool(
          player.x + random(-90, 90),
          player.y + random(-90, 90),
          54 + enemy.phase * 10,
          enemy.phase >= 2 ? 5.2 : 4.2,
          9 + enemy.phase * 4
        );
      }
      enemy.zoneTimer = enemy.phase >= 2 ? 2.5 : 3.6;
      playSound("plague");
    }

    if (enemy.homingTimer <= 0) {
      fireHomingProjectiles(
        enemy,
        enemy.phase >= 2 ? 4 : 3,
        enemy.phase >= 2 ? 230 : 200,
        12 + enemy.phase * 4,
        "rgba(99,227,180,0.92)",
        enemy.phase >= 2 ? 3.2 : 2.6
      );
      enemy.homingTimer = enemy.phase >= 2 ? 2.2 : 3.1;
      playSound("plague");
    }

    if (enemy.summonTimer <= 0) {
      const summonCount = enemy.phase >= 2 ? 5 : 3;
      for (let index = 0; index < summonCount; index += 1) {
        spawnEnemy(false, enemy);
      }
      burst(enemy.x, enemy.y, enemy.aura, 14, 0.7);
      enemy.summonTimer = enemy.phase >= 2 ? 4.8 : 6.4;
    }

    if (enemy.radialTimer <= 0 && enemy.phase >= 2) {
      for (let index = 0; index < 2; index += 1) {
        addZone({
          kind: "warning",
          x: player.x + random(-120, 120),
          y: player.y + random(-120, 120),
          radius: 82,
          life: 0.9,
          maxLife: 0.9,
          damage: 26
        });
      }
      enemy.stormBurstsRemaining = 3;
      enemy.stormBurstTimer = 0.18;
      enemy.radialTimer = 6.2;
    }
    return;
  }

  enemy.armor = enemy.phase >= 2 ? 0.34 : 0.2;

  if (enemy.prisonBurstsRemaining > 0 && enemy.prisonBurstTimer <= 0) {
    fireBossVolley(enemy, {
      count: 5 + enemy.phase,
      spread: 0.22,
      speed: 300,
      radius: 7,
      damage: 16 + enemy.phase * 5,
      color: "rgba(219,229,255,0.98)"
    });
    enemy.prisonBurstsRemaining -= 1;
    enemy.prisonBurstTimer = 0.36;
  }

  if (enemy.wallTimer <= 0) {
    spawnBoneWall(enemy);
    enemy.wallTimer = enemy.phase >= 2 ? 4.2 : 6.2;
    playSound("bone");
  }

  if (enemy.volleyTimer <= 0) {
    fireBossVolley(enemy, {
      count: enemy.phase >= 2 ? 7 : 5,
      spread: enemy.phase >= 2 ? 0.11 : 0.08,
      speed: enemy.phase >= 2 ? 320 : 280,
      radius: 7,
      damage: 16 + enemy.phase * 5,
      color: "rgba(210,224,255,0.96)"
    });
    enemy.volleyTimer = enemy.phase >= 2 ? 2.1 : 2.8;
  }

  if (enemy.blastTimer <= 0) {
    const count = enemy.phase >= 2 ? 3 : 2;
    for (let index = 0; index < count; index += 1) {
      addZone({
        kind: "warning",
        x: player.x + random(-120, 120),
        y: player.y + random(-120, 120),
        radius: 76 + enemy.phase * 12,
        life: 1.05,
        maxLife: 1.05,
        damage: 20 + enemy.phase * 6
      });
    }
    enemy.blastTimer = enemy.phase >= 2 ? 4.1 : 5.4;
  }

  if (enemy.dashTimer <= 0 && enemy.phase >= 2) {
    fireBossRadialBurst(enemy, 8, 250, "rgba(210,224,255,0.96)");
    spawnBonePrison(enemy);
    enemy.prisonBurstsRemaining = 3;
    enemy.prisonBurstTimer = 0.18;
    enemy.dashTimer = 5.6;
  }
}

function updateEnemies(dt) {
  const player = state.player;

  for (const enemy of state.enemies) {
    if (enemy.dead) {
      continue;
    }

    enemy.hitFlash = Math.max(0, enemy.hitFlash - dt * 3.6);
    enemy.slowTimer = Math.max(0, enemy.slowTimer - dt);
    enemy.orbitTick = Math.max(0, enemy.orbitTick - dt);
    if (enemy.slowTimer <= 0) {
      enemy.slow = lerp(enemy.slow, 1, 0.12);
    }

    if (enemy.boss) {
      updateBossLogic(enemy, dt);
    }

    const dx = player.x - enemy.x;
    const dy = player.y - enemy.y;
    const distance = Math.hypot(dx, dy) || 1;
    const speedFactor = enemy.slowTimer > 0 ? enemy.slow : 1;
    const personalSpace = enemy.boss ? (enemy.bossType === "plague" ? 170 : 140) : 0;
    enemy.facingX = dx < 0 ? -1 : 1;

    if (enemy.boss && enemy.dashDuration > 0) {
      enemy.dashDuration = Math.max(0, enemy.dashDuration - dt);
      const dashMultiplier = enemy.bossType === "charger" ? 6.4 : 5.2;
      enemy.x += Math.cos(enemy.dashAngle) * enemy.speed * dashMultiplier * dt;
      enemy.y += Math.sin(enemy.dashAngle) * enemy.speed * dashMultiplier * dt;
    } else if (enemy.boss && distance < personalSpace) {
      enemy.x -= (dx / distance) * enemy.speed * 0.28 * dt;
      enemy.y -= (dy / distance) * enemy.speed * 0.28 * dt;
    } else {
      enemy.x += (dx / distance) * enemy.speed * speedFactor * dt;
      enemy.y += (dy / distance) * enemy.speed * speedFactor * dt;
    }

    const postDx = player.x - enemy.x;
    const postDy = player.y - enemy.y;
    const postDistance = Math.hypot(postDx, postDy) || 1;

    if (postDistance <= player.radius + enemy.radius) {
      if (state.dash.duration > 0) {
        damageEnemy(enemy, player.damage * (0.7 + player.dashBurstLevel * 0.18), {
          source: "player",
          color: "rgba(87,227,255,0.9)",
          slow: 0.72,
          slowDuration: 0.8
        });
        enemy.x -= (postDx / postDistance) * 22;
        enemy.y -= (postDy / postDistance) * 22;
        continue;
      }

      hitPlayer(enemy.damage);
      const knockback = enemy.boss ? 14 : 20;
      enemy.x -= (postDx / postDistance) * knockback;
      enemy.y -= (postDy / postDistance) * knockback;
    }
  }
}

function updateOrbitals() {
  const player = state.player;
  if (player.orbitals <= 0) {
    return;
  }

  const angularSpeed = 1.9 + player.orbitals * 0.12;

  for (let bladeIndex = 0; bladeIndex < player.orbitals; bladeIndex += 1) {
    const angle = state.time * angularSpeed + (TAU / player.orbitals) * bladeIndex;
    const bladeX = player.x + Math.cos(angle) * player.orbitalRadius;
    const bladeY = player.y + Math.sin(angle) * player.orbitalRadius;

    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.orbitTick > 0) {
        continue;
      }
      const dx = enemy.x - bladeX;
      const dy = enemy.y - bladeY;
      const limit = enemy.radius + player.orbitalSize;
      if (dx * dx + dy * dy <= limit * limit) {
        damageEnemy(enemy, player.orbitalDamage, { source: "player", color: "rgba(122,255,143,0.8)" });
        applySlow(enemy, 0.72, 0.35);
        enemy.orbitTick = 0.18;
      }
    }
  }
}

function updateZones(dt) {
  for (let index = state.zones.length - 1; index >= 0; index -= 1) {
    const zone = state.zones[index];
    zone.life -= dt;

    if (zone.kind === "burn") {
      zone.tick -= dt;
      if (zone.tick <= 0) {
        zone.tick = 0.18;
        for (const enemy of state.enemies) {
          if (enemy.dead) {
            continue;
          }
          const dx = enemy.x - zone.x;
          const dy = enemy.y - zone.y;
          const limit = zone.radius + enemy.radius;
          if (dx * dx + dy * dy <= limit * limit) {
            damageEnemy(enemy, zone.damage * 0.22, { source: "player", color: "rgba(255,125,72,0.85)" });
          }
        }
      }

      if (zone.life <= 0) {
        state.zones.splice(index, 1);
      }
      continue;
    }

    if (zone.kind === "poison") {
      zone.tick -= dt;
      if (zone.tick <= 0) {
        zone.tick = 0.34;
        const dx = state.player.x - zone.x;
        const dy = state.player.y - zone.y;
        const limit = zone.radius + state.player.radius;
        if (dx * dx + dy * dy <= limit * limit) {
          hitPlayer(zone.damage * 0.22);
        }
      }

      if (zone.life <= 0) {
        state.zones.splice(index, 1);
      }
      continue;
    }

    if (zone.kind === "boneWall") {
      zone.tick -= dt;
      const dx = state.player.x - zone.x;
      const dy = state.player.y - zone.y;
      const distance = Math.hypot(dx, dy) || 1;
      const limit = zone.radius + state.player.radius;
      if (distance <= limit && state.dash.duration <= 0) {
        state.player.x += (dx / distance) * 90 * dt;
        state.player.y += (dy / distance) * 90 * dt;
        if (zone.tick <= 0) {
          zone.tick = 0.26;
          hitPlayer(zone.damage * 0.2);
        }
      }

      if (zone.life <= 0) {
        state.zones.splice(index, 1);
      }
      continue;
    }

    if (zone.kind === "warning" && zone.life <= 0) {
      addRing(zone.x, zone.y, { radius: 24, maxRadius: zone.radius + 30, life: 0.34, color: "rgba(255,96,125,0.95)", width: 5 });
      burst(zone.x, zone.y, "rgba(255,96,125,0.9)", 18, 1);
      const dx = state.player.x - zone.x;
      const dy = state.player.y - zone.y;
      const limit = zone.radius + state.player.radius;
      if (dx * dx + dy * dy <= limit * limit) {
        hitPlayer(zone.damage);
      }
      state.zones.splice(index, 1);
    }
  }
}

function updateGems(dt) {
  const player = state.player;

  for (let index = state.gems.length - 1; index >= 0; index -= 1) {
    const gem = state.gems[index];
    const dx = player.x - gem.x;
    const dy = player.y - gem.y;
    const distance = Math.hypot(dx, dy) || 1;

    if (distance <= player.magnetRadius) {
      const speed = gem.speed + (player.magnetRadius - distance) * 4.2;
      gem.x += (dx / distance) * speed * dt;
      gem.y += (dy / distance) * speed * dt;
    }

    if (distance <= player.pickupRadius + gem.radius) {
      if (gem.kind === "xp") {
        gainXp(gem.value);
        playSound("pickup");
      } else {
        healPlayer(gem.value, true);
      }
      burst(gem.x, gem.y, gem.kind === "xp" ? "rgba(122,255,143,0.95)" : "rgba(255,135,150,0.95)", 8, 0.45);
      state.gems.splice(index, 1);
    }
  }
}

function updateParticles(dt) {
  for (let index = state.particles.length - 1; index >= 0; index -= 1) {
    const particle = state.particles[index];
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.life -= dt;
    if (particle.life <= 0) {
      state.particles.splice(index, 1);
    }
  }
}

function updateRings(dt) {
  for (let index = state.rings.length - 1; index >= 0; index -= 1) {
    const ring = state.rings[index];
    ring.life -= dt;
    const progress = 1 - clamp(ring.life / ring.maxLife, 0, 1);
    ring.radius = lerp(ring.radius, ring.maxRadius, progress * 0.18 + 0.05);
    if (ring.life <= 0) {
      state.rings.splice(index, 1);
    }
  }
}

function updateLinks(dt) {
  for (let index = state.links.length - 1; index >= 0; index -= 1) {
    const link = state.links[index];
    link.life -= dt;
    if (link.life <= 0) {
      state.links.splice(index, 1);
    }
  }
}

function update(dt) {
  if (!state.running || state.paused || state.levelup || state.over) {
    return;
  }

  state.time += dt;
  state.flash = Math.max(0, state.flash - dt);

  updatePlayer(dt);
  spawnWave(dt);
  updateBullets(dt);
  updateEnemyProjectiles(dt);
  updateZones(dt);
  updateOrbitals();
  cleanupDeadEnemies();
  updateEnemies(dt);
  updateGems(dt);
  cleanupDeadEnemies();
  updateParticles(dt);
  updateRings(dt);
  updateLinks(dt);
  updateHud();
}

function renderStaticBackgroundLayer(targetCtx, width, height) {
  const theme = state.mapTheme || mapThemes[0];
  const gradient = targetCtx.createRadialGradient(
    width * 0.5,
    height * 0.32,
    50,
    width * 0.5,
    height * 0.35,
    Math.max(width, height) * 0.88
  );
  if (theme.id === "neonStreet") {
    gradient.addColorStop(0, "#11263a");
    gradient.addColorStop(0.58, "#08131d");
    gradient.addColorStop(1, "#04080d");
  } else if (theme.id === "graveyardRuins") {
    gradient.addColorStop(0, "#18291c");
    gradient.addColorStop(0.58, "#09110f");
    gradient.addColorStop(1, "#040806");
  } else {
    gradient.addColorStop(0, "#1e2334");
    gradient.addColorStop(0.58, "#0a1020");
    gradient.addColorStop(1, "#04070d");
  }
  targetCtx.fillStyle = gradient;
  targetCtx.fillRect(0, 0, width, height);

  if (theme.id === "neonStreet") {
    const skylineBase = height * 0.76;
    targetCtx.fillStyle = "rgba(5, 9, 14, 0.88)";
    for (let index = -1; index < Math.ceil(width / 74) + 2; index += 1) {
      const x = index * 74;
      const buildingHeight = 80 + hash2D(index, 14) * 160;
      targetCtx.fillRect(x, skylineBase - buildingHeight, 68, buildingHeight);
      if (hash2D(index, 21) > 0.28) {
        targetCtx.fillStyle = index % 2 === 0 ? "rgba(87,227,255,0.08)" : "rgba(255,103,216,0.07)";
        targetCtx.fillRect(x + 12, skylineBase - buildingHeight + 16, 6, 18);
        targetCtx.fillRect(x + 28, skylineBase - buildingHeight + 42, 6, 18);
        targetCtx.fillRect(x + 44, skylineBase - buildingHeight + 26, 6, 18);
        targetCtx.fillStyle = "rgba(5, 9, 14, 0.88)";
      }
    }
  } else if (theme.id === "graveyardRuins") {
    targetCtx.fillStyle = "rgba(10, 15, 12, 0.94)";
    targetCtx.fillRect(0, height * 0.76, width, height * 0.24);
    for (let index = -1; index < Math.ceil(width / 54) + 2; index += 1) {
      const x = index * 54;
      const h = 30 + hash2D(index, 33) * 34;
      targetCtx.fillStyle = "rgba(18, 26, 22, 0.95)";
      targetCtx.fillRect(x + 18, height * 0.76 - h, 18, h);
      targetCtx.beginPath();
      targetCtx.arc(x + 27, height * 0.76 - h, 9, Math.PI, TAU);
      targetCtx.fill();
      targetCtx.fillStyle = "rgba(125, 255, 190, 0.05)";
      targetCtx.fillRect(x + 22, height * 0.76 - h + 14, 2, 12);
    }
  } else {
    targetCtx.fillStyle = "rgba(8, 12, 18, 0.92)";
    targetCtx.fillRect(0, height * 0.16, width, height * 0.72);
    targetCtx.fillStyle = "rgba(17, 20, 29, 0.98)";
    targetCtx.fillRect(0, height * 0.78, width, height * 0.22);
    targetCtx.fillStyle = "rgba(255, 211, 106, 0.08)";
    for (let index = 0; index < Math.ceil(width / 58) + 1; index += 1) {
      targetCtx.fillRect(index * 58, height * 0.2, 30, 6);
      targetCtx.fillRect(index * 58, height * 0.73, 26, 4);
    }
    for (let index = 0; index < Math.ceil(width / 120) + 1; index += 1) {
      targetCtx.fillStyle = "rgba(26, 30, 40, 0.95)";
      targetCtx.fillRect(index * 120 + 22, height * 0.24, 16, height * 0.54);
      targetCtx.fillStyle = "rgba(87,227,255,0.06)";
      targetCtx.fillRect(index * 120 + 18, height * 0.3, 24, 8);
    }
  }
}

function drawBackground() {
  const backgroundLayer = ensureCachedLayer("background", renderStaticBackgroundLayer);
  ctx.drawImage(backgroundLayer, 0, 0, backgroundLayer.width, backgroundLayer.height, 0, 0, view.width, view.height);
  const theme = state.mapTheme || mapThemes[0];

  for (let index = 0; index < 26; index += 1) {
    const x = (hash2D(index, 1) * view.width + state.time * (6 + index)) % (view.width + 80) - 40;
    const y = hash2D(index, 4) * view.height * 0.7;
    const radius = 1 + hash2D(index, 7) * 2.4;
    ctx.globalAlpha = 0.22 + hash2D(index, 8) * 0.25;
    ctx.fillStyle = theme.particle;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let index = 0; index < 4; index += 1) {
    const drift = (state.time * (8 + index * 2) + index * 120) % (view.width + 320) - 160;
    const y = view.height * (0.18 + index * 0.13);
    const gradientFog = ctx.createRadialGradient(drift, y, 10, drift, y, 180 + index * 30);
    gradientFog.addColorStop(0, theme.fog);
    gradientFog.addColorStop(1, theme.fog.replace(/0\.\d+\)/, "0)"));
    ctx.fillStyle = gradientFog;
    ctx.beginPath();
    ctx.arc(drift, y, 180 + index * 30, 0, TAU);
    ctx.fill();
  }
}

function drawTerrain(cameraX, cameraY) {
  const theme = state.mapTheme || mapThemes[0];
  const tileSize = 96;
  const startX = Math.floor((cameraX - view.width / 2) / tileSize) * tileSize;
  const endX = cameraX + view.width / 2 + tileSize;
  const startY = Math.floor((cameraY - view.height / 2) / tileSize) * tileSize;
  const endY = cameraY + view.height / 2 + tileSize;

  for (let x = startX; x < endX; x += tileSize) {
    for (let y = startY; y < endY; y += tileSize) {
      const tileX = Math.floor(x / tileSize);
      const tileY = Math.floor(y / tileSize);
      const noise = hash2D(tileX, tileY);
      ctx.fillStyle = noise > 0.5 ? theme.terrainA : theme.terrainB;
      ctx.fillRect(x, y, tileSize, tileSize);

      ctx.strokeStyle = theme.line;
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, tileSize, tileSize);

      if (theme.id === "neonStreet") {
        if (noise > 0.76) {
          ctx.fillStyle = "rgba(87,227,255,0.05)";
          ctx.fillRect(x + 12, y + 12, tileSize - 24, 5);
          ctx.fillRect(x + 12, y + tileSize - 18, tileSize - 24, 5);
        }

        if (hash2D(tileX + 40, tileY + 12) > 0.8) {
          ctx.fillStyle = theme.deco;
          ctx.beginPath();
          ctx.arc(x + 48, y + 48, 18 + hash2D(tileX + 8, tileY + 9) * 10, 0, TAU);
          ctx.fill();
        }
      } else if (theme.id === "graveyardRuins") {
        if (noise < 0.36) {
          ctx.strokeStyle = "rgba(190,255,220,0.06)";
          ctx.beginPath();
          ctx.moveTo(x + 16, y + 24);
          ctx.lineTo(x + 44, y + 48);
          ctx.lineTo(x + 26, y + 78);
          ctx.stroke();
        }

        if (hash2D(tileX + 20, tileY + 17) > 0.82) {
          ctx.fillStyle = "rgba(125, 255, 190, 0.05)";
          ctx.fillRect(x + 42, y + 22, 8, 28);
          ctx.beginPath();
          ctx.arc(x + 46, y + 22, 4, Math.PI, TAU);
          ctx.fill();
        }
      } else {
        if (tileY % 5 === 0) {
          ctx.fillStyle = "rgba(255,211,106,0.08)";
          ctx.fillRect(x + 6, y + 14, tileSize - 12, 6);
        }

        if (hash2D(tileX + 11, tileY + 22) > 0.76) {
          ctx.fillStyle = "rgba(87,227,255,0.05)";
          ctx.fillRect(x + 18, y + 18, tileSize - 36, 4);
          ctx.fillRect(x + 18, y + 74, tileSize - 36, 4);
        }
      }
    }
  }
}

function drawZones() {
  for (const zone of state.zones) {
    if (zone.kind === "burn") {
      const alpha = clamp(zone.life / zone.maxLife, 0, 1);
      const gradient = ctx.createRadialGradient(zone.x, zone.y, 6, zone.x, zone.y, zone.radius);
      gradient.addColorStop(0, `rgba(255,190,90,${0.32 * alpha})`);
      gradient.addColorStop(1, "rgba(255,120,72,0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
      ctx.fill();
      continue;
    }

    if (zone.kind === "poison") {
      const alpha = clamp(zone.life / zone.maxLife, 0, 1);
      const gradient = ctx.createRadialGradient(zone.x, zone.y, 6, zone.x, zone.y, zone.radius);
      gradient.addColorStop(0, `rgba(99,227,180,${0.32 * alpha})`);
      gradient.addColorStop(1, "rgba(33,92,70,0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = `rgba(99,227,180,${0.26 + (1 - alpha) * 0.32})`;
      ctx.lineWidth = 3;
      ctx.stroke();
      continue;
    }

    if (zone.kind === "boneWall") {
      const alpha = clamp(zone.life / zone.maxLife, 0, 1);
      const gradient = ctx.createRadialGradient(zone.x, zone.y, 6, zone.x, zone.y, zone.radius);
      gradient.addColorStop(0, `rgba(218,232,255,${0.18 * alpha})`);
      gradient.addColorStop(1, "rgba(120,140,180,0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = `rgba(210,224,255,${0.35 + (1 - alpha) * 0.25})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
      ctx.stroke();
      continue;
    }

    const alpha = clamp(zone.life / zone.maxLife, 0, 1);
    ctx.strokeStyle = `rgba(255,96,125,${0.35 + (1 - alpha) * 0.45})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
    ctx.stroke();

    ctx.fillStyle = `rgba(255,96,125,${0.08 + (1 - alpha) * 0.1})`;
    ctx.beginPath();
    ctx.arc(zone.x, zone.y, zone.radius, 0, TAU);
    ctx.fill();
  }
}

function getAnimatedFrame(spriteKey, speed, seed, hitFlash = 0, fallback = 0) {
  const frameCount = getSpriteFrameCount(spriteKey);
  if (frameCount <= 1) {
    return fallback;
  }

  if (hitFlash > 0.08) {
    return frameCount - 1;
  }

  return Math.floor((state.time * speed + seed) % Math.max(1, frameCount - 1));
}

function drawGems() {
  for (const gem of state.gems) {
    const spriteKey = gem.kind === "xp" ? "xp" : "heal";
    const spin = gem.kind === "xp" ? state.time * 1.8 : -state.time * 1.2;
    if (drawSprite(spriteKey, gem.x, gem.y, gem.radius * 3.2, gem.radius * 3.2, { rotation: spin })) {
      continue;
    }

    const color = gem.kind === "xp" ? "rgba(122,255,143,0.9)" : "rgba(255,120,150,0.92)";
    const core = gem.kind === "xp" ? "rgba(224,255,231,0.95)" : "rgba(255,232,238,0.96)";
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(gem.x, gem.y, gem.radius, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = core;
    ctx.arc(gem.x, gem.y, gem.radius * 0.42, 0, TAU);
    ctx.fill();
  }
}

function drawBullets() {
  for (const bullet of state.bullets) {
    ctx.strokeStyle = bullet.color;
    ctx.lineWidth = bullet.radius * 1.15;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(bullet.prevX, bullet.prevY);
    ctx.lineTo(bullet.x, bullet.y);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = bullet.color;
    ctx.beginPath();
    ctx.arc(bullet.x, bullet.y, bullet.radius, 0, TAU);
    ctx.fill();
  }
}

function drawEnemyProjectiles() {
  for (const projectile of state.enemyProjectiles) {
    ctx.strokeStyle = projectile.color;
    ctx.lineWidth = projectile.radius * 1.3;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.moveTo(projectile.prevX, projectile.prevY);
    ctx.lineTo(projectile.x, projectile.y);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = projectile.color;
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, projectile.radius, 0, TAU);
    ctx.fill();
  }
}

function drawEnemies() {
  for (const enemy of state.enemies) {
    if (enemy.boss) {
      const bossGlow = ctx.createRadialGradient(enemy.x, enemy.y, 12, enemy.x, enemy.y, enemy.radius + 26);
      bossGlow.addColorStop(0, enemy.aura ?? "rgba(183,76,255,0.42)");
      bossGlow.addColorStop(1, "rgba(183,76,255,0)");
      ctx.fillStyle = bossGlow;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, enemy.radius + 28, 0, TAU);
      ctx.fill();
    }

    const spriteKey = enemy.spriteKey ?? (enemy.boss ? "bossCharge" : enemy.kind);
    const frame = getAnimatedFrame(spriteKey, enemy.boss ? 5.4 : 4.8 + enemy.speed * 0.02, enemy.seed, enemy.hitFlash);
    const spriteDrawn = drawSprite(
      spriteKey,
      enemy.x,
      enemy.y,
      enemy.radius * (enemy.boss ? 3.1 : 2.9),
      enemy.radius * (enemy.boss ? 3.1 : 2.9),
      {
        frame,
        rotation: enemy.boss ? Math.sin(state.time * 1.8 + enemy.seed) * 0.06 : 0,
        flipX: !enemy.boss && enemy.facingX < 0
      }
    );

    if (!spriteDrawn) {
      const flashMix = enemy.hitFlash > 0 ? "#fff7ff" : enemy.color;
      ctx.save();
      ctx.translate(enemy.x, enemy.y);
      ctx.fillStyle = flashMix;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(8, 12, 18, 0.3)";
      ctx.beginPath();
      ctx.arc(-enemy.radius * 0.26, -enemy.radius * 0.18, enemy.radius * 0.16, 0, TAU);
      ctx.arc(enemy.radius * 0.26, -enemy.radius * 0.18, enemy.radius * 0.16, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    if (enemy.hitFlash > 0) {
      ctx.globalAlpha = enemy.hitFlash * 0.6;
      ctx.fillStyle = "#fff8ff";
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, enemy.radius * 0.9, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (enemy.boss) {
      ctx.strokeStyle = enemy.dashDuration > 0 ? "rgba(255,96,125,0.95)" : enemy.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, enemy.radius + 7, 0, TAU);
      ctx.stroke();
      if (enemy.armor > 0) {
        ctx.strokeStyle = "rgba(220,236,255,0.3)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius + 13, 0, TAU);
        ctx.stroke();
      }
    } else if (enemy.elite) {
      ctx.strokeStyle = "rgba(255,178,108,0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, enemy.radius + 5, 0, TAU);
      ctx.stroke();
    }

    const hpRatio = clamp(enemy.hp / enemy.maxHp, 0, 1);
    if (hpRatio < 1) {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(enemy.x - enemy.radius, enemy.y - enemy.radius - 14, enemy.radius * 2, 5);
      ctx.fillStyle = enemy.boss ? "#b74cff" : enemy.elite ? "#ffb26c" : "#8dfc6f";
      ctx.fillRect(enemy.x - enemy.radius, enemy.y - enemy.radius - 14, enemy.radius * 2 * hpRatio, 5);
    }
  }
}

function drawOrbitals() {
  const player = state.player;
  if (!player || player.orbitals <= 0) {
    return;
  }

  for (let bladeIndex = 0; bladeIndex < player.orbitals; bladeIndex += 1) {
    const angle = state.time * (1.9 + player.orbitals * 0.12) + (TAU / player.orbitals) * bladeIndex;
    const bladeX = player.x + Math.cos(angle) * player.orbitalRadius;
    const bladeY = player.y + Math.sin(angle) * player.orbitalRadius;

    ctx.save();
    ctx.translate(bladeX, bladeY);
    ctx.rotate(angle + state.time * 6);
    ctx.fillStyle = "rgba(122,255,143,0.9)";
    ctx.beginPath();
    ctx.moveTo(0, -player.orbitalSize);
    ctx.lineTo(player.orbitalSize * 0.78, 0);
    ctx.lineTo(0, player.orbitalSize);
    ctx.lineTo(-player.orbitalSize * 0.78, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawDrones() {
  const player = state.player;
  if (!player || player.droneLevel <= 0) {
    return;
  }

  const droneCount = Math.min(3, player.droneLevel);
  const radius = 62 + player.droneLevel * 6;

  for (let index = 0; index < droneCount; index += 1) {
    const angle = state.time * 1.6 + (TAU / droneCount) * index;
    const x = player.x + Math.cos(angle) * radius;
    const y = player.y + Math.sin(angle) * radius;

    if (!drawSprite("drone", x, y, 34, 34, { rotation: angle + Math.PI / 2, frame: Math.floor((state.time * 8 + index) % 2) })) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillStyle = "rgba(199,241,255,0.95)";
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(8, 7);
      ctx.lineTo(0, 3);
      ctx.lineTo(-8, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawPlayer() {
  const player = state.player;
  if (!player) {
    return;
  }

  const target = nearestEnemy();
  const facingLeft = target ? target.x < player.x : player.lastMoveX < 0;
  const playerFrame = player.invulnerable > 0.08 || state.dash.duration > 0
    ? 3
    : Math.abs(player.moveX) + Math.abs(player.moveY) > 0.1
      ? 1 + Math.floor(state.time * 10) % 2
      : 0;

  if (player.maxShield > 0) {
    ctx.strokeStyle = "rgba(122,255,143,0.28)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius + 8 + player.shield * 1.4, 0, TAU);
      ctx.stroke();
  }

  if (!drawSprite("player", player.x, player.y, player.radius * 4.4, player.radius * 4.4, {
    frame: playerFrame,
    flipX: facingLeft,
    rotation: player.moveX * 0.03
  })) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.moveX * 0.03);

    ctx.fillStyle = player.invulnerable > 0 ? "#ffadc0" : "#f4f8ff";
    ctx.beginPath();
    ctx.arc(0, 0, player.radius, 0, TAU);
    ctx.fill();

    ctx.fillStyle = "#0a141d";
    ctx.beginPath();
    ctx.arc(-5, -4, 2.2, 0, TAU);
    ctx.arc(5, -4, 2.2, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = "rgba(87,227,255,0.85)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(10, 1);
    ctx.lineTo(24, 1);
    ctx.stroke();

    ctx.restore();
  }

  ctx.strokeStyle = "rgba(87,227,255,0.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.pickupRadius, 0, TAU);
  ctx.stroke();
}

function drawParticles() {
  for (const particle of state.particles) {
    ctx.globalAlpha = clamp(particle.life * 2, 0, 1);
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawRings() {
  for (const ring of state.rings) {
    ctx.globalAlpha = clamp(ring.life / ring.maxLife, 0, 1);
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = ring.width;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.radius, 0, TAU);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawLinks() {
  for (const link of state.links) {
    ctx.globalAlpha = clamp(link.life / link.maxLife, 0, 1);
    ctx.strokeStyle = link.color;
    ctx.lineWidth = link.width;
    ctx.beginPath();

    link.points.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x + point.jitterX, point.y + point.jitterY);
      }
    });

    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawPointerGuide() {
  return;
}

function renderVignetteLayer(targetCtx, width, height) {
  const gradient = targetCtx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.16,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.82
  );
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(1, "rgba(0,0,0,0.46)");
  targetCtx.fillStyle = gradient;
  targetCtx.fillRect(0, 0, width, height);
}

function drawVignette() {
  const vignetteLayer = ensureCachedLayer("vignette", renderVignetteLayer);
  ctx.drawImage(vignetteLayer, 0, 0, vignetteLayer.width, vignetteLayer.height, 0, 0, view.width, view.height);

  if (state.flash > 0) {
    ctx.fillStyle = `rgba(255,96,125,${state.flash * 0.35})`;
    ctx.fillRect(0, 0, view.width, view.height);
  }
}

function render() {
  drawBackground();

  if (!state.player) {
    drawVignette();
    return;
  }

  ctx.save();
  ctx.translate(view.width * 0.5 - state.player.x, view.height * 0.5 - state.player.y);

  drawTerrain(state.player.x, state.player.y);
  drawZones();
  drawGems();
  drawEnemyProjectiles();
  drawBullets();
  drawEnemies();
  drawOrbitals();
  drawDrones();
  drawPlayer();
  drawParticles();
  drawRings();
  drawLinks();

  ctx.restore();

  drawVignette();
}

function loop(timestamp) {
  if (!state.lastFrame) {
    state.lastFrame = timestamp;
  }

  const dt = Math.min((timestamp - state.lastFrame) / 1000, 0.033);
  state.lastFrame = timestamp;
  updateBackgroundMusic();
  update(dt);
  render();
  requestAnimationFrame(loop);
}

function onKeyChange(event, pressed) {
  const key = event.key.toLowerCase();
  if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
    if (pressed) {
      state.keys.add(key);
    } else {
      state.keys.delete(key);
    }
    event.preventDefault();
  }

  if (pressed && (key === " " || key === "space")) {
    triggerDash();
    event.preventDefault();
  }

  if (pressed && key === "p" && !startOverlay.classList.contains("overlay--hidden")) {
    return;
  }

  if (pressed && key === "p") {
    togglePause();
    event.preventDefault();
  }

  if (pressed && key === "enter" && state.over) {
    startGame();
  }
}

function unlockAudio() {
  state.audio.unlocked = true;
  ensureAudioContext();
}

function onCanvasPointerDown(event) {
  if (event.pointerType !== "touch" && event.button !== 0) {
    return;
  }

  unlockAudio();
}

function onJoystickDown(event) {
  if (!canUsePointerInput()) {
    return;
  }

  if (event.pointerType !== "touch" && event.button !== 0) {
    return;
  }

  unlockAudio();
  state.pointer.active = true;
  state.pointer.id = event.pointerId;
  state.joystick.active = true;
  state.joystick.id = event.pointerId;
  updateJoystickFromClient(event.clientX, event.clientY);
  joystickArea.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}

function onJoystickMove(event) {
  if (!state.joystick.active || event.pointerId !== state.joystick.id) {
    return;
  }

  updateJoystickFromClient(event.clientX, event.clientY);
  event.preventDefault();
}

function onJoystickUp(event) {
  clearPointer(event.pointerId);
}

function onDashPointerDown(event) {
  if (!canUsePointerInput()) {
    return;
  }

  unlockAudio();
  triggerDash();
  event.preventDefault();
}

window.addEventListener("resize", resize);
window.addEventListener("blur", () => {
  state.keys.clear();
  clearPointer();
  autoPauseGame();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    return;
  }

  state.keys.clear();
  clearPointer();
  autoPauseGame();
});
window.addEventListener("keydown", (event) => onKeyChange(event, true));
window.addEventListener("keyup", (event) => onKeyChange(event, false));
canvas.addEventListener("pointerdown", onCanvasPointerDown);
joystickArea.addEventListener("pointerdown", onJoystickDown);
joystickArea.addEventListener("pointermove", onJoystickMove);
joystickArea.addEventListener("pointerup", onJoystickUp);
joystickArea.addEventListener("pointercancel", onJoystickUp);
dashButton.addEventListener("pointerdown", onDashPointerDown);

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);
resumeButton.addEventListener("click", resumeGame);
pauseButton.addEventListener("click", togglePause);
metaButton.addEventListener("click", openMetaOverlay);
leaderboardButton.addEventListener("click", openLeaderboardOverlay);
closeMetaButton.addEventListener("click", () => setOverlay(metaOverlay, false));
closeLeaderboardButton.addEventListener("click", () => setOverlay(leaderboardOverlay, false));
refreshLeaderboardButton.addEventListener("click", () => {
  void refreshLeaderboard();
});
pauseMetaButton.addEventListener("click", openMetaOverlay);
shareButton.addEventListener("click", openShareOverlay);
gameOverLeaderboardButton.addEventListener("click", openLeaderboardOverlay);
shareCloseButton.addEventListener("click", () => setOverlay(shareOverlay, false));
saveProfileButton.addEventListener("click", () => {
  persistProfileFromInputs();
  showToast("资料已保存");
});
syncButton.addEventListener("click", async () => {
  persistProfileFromInputs();
  const success = await syncRemoteSave("manual");
  showToast(success ? "云存档已同步" : "请检查 Cloud API");
});
metaSyncButton.addEventListener("click", async () => {
  persistProfileFromInputs();
  const success = await syncRemoteSave("manual");
  showToast(success ? "云存档已同步" : "请检查 Cloud API");
});
audioButton.addEventListener("click", () => {
  state.audio.enabled = !state.audio.enabled;
  if (state.audio.enabled) {
    unlockAudio();
    resetMusicTimeline();
    playTone({ type: "triangle", frequency: 520, slideTo: 720, duration: 0.08, gain: 0.02 });
  } else {
    state.audio.musicNextTime = 0;
  }
  saveBooleanPreference(storageKeys.audioEnabled, state.audio.enabled);
  updateAudioButton();
});

state.audio.enabled = loadBooleanPreference(storageKeys.audioEnabled, true);
state.meta = normalizeMetaProgress(loadJsonPreference(storageKeys.metaProgress, createDefaultMetaProgress()));
state.profile = normalizeProfile(loadJsonPreference(storageKeys.profile, createDefaultProfile()));
state.cloud.apiBase = getCloudApiBase();
saveProfileProgress();
resize();
loadAssets();
applyThemeChrome();
setGameplayUiVisible(false);
updateJoystickVisual();
updateAudioButton();
applyProfileInputs();
updateCloudStatus(
  state.cloud.apiBase
    ? "Cloud API 已配置，可同步排行榜与远程存档。"
    : "当前使用本地存档；配置 Cloud API 后可启用排行榜与远程存档。",
  Boolean(state.cloud.apiBase)
);
renderMetaOverlay();
renderLeaderboard(buildLocalLeaderboard(), "local");
updateHud(true);
requestAnimationFrame(loop);
