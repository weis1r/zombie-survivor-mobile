const tcb = require("@cloudbase/node-sdk");

const app = tcb.init({});
const db = app.database();
const PROFILE_COLLECTION = "zombie_profiles";
const LEADERBOARD_COLLECTION = "zombie_leaderboard";

function corsHeaders(contentType) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Cache-Control": "no-store",
    "Content-Type": contentType
  };
}

function json(statusCode, payload) {
  return {
    statusCode,
    headers: corsHeaders("application/json; charset=utf-8"),
    body: JSON.stringify(payload)
  };
}

function text(statusCode, body, contentType = "text/plain; charset=utf-8") {
  return {
    statusCode,
    headers: corsHeaders(contentType),
    body
  };
}

function parseJson(input, fallback = {}) {
  if (!input) {
    return fallback;
  }

  if (typeof input === "object") {
    return input;
  }

  try {
    return JSON.parse(input);
  } catch {
    return fallback;
  }
}

function requestFromEvent(event = {}) {
  const method = String(event.httpMethod || event.method || "GET").toUpperCase();
  const path = String(event.path || event.requestContext?.path || "/").split("?")[0];
  const query = event.queryStringParameters || event.query || {};
  const body = parseJson(event.body, {});

  return { method, path, query, body };
}

function safeNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function safeString(value, fallback = "") {
  if (typeof value !== "string") {
    return fallback;
  }
  return value.trim();
}

function xmlEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&apos;");
}

function normalizeMeta(meta = {}) {
  const unlockedTalents = Array.isArray(meta.unlockedTalents)
    ? meta.unlockedTalents.filter((item) => typeof item === "string")
    : [];
  const runHistory = Array.isArray(meta.runHistory)
    ? meta.runHistory.slice(0, 20).map((entry) => ({
      id: safeString(entry.id, `run-${Date.now()}`),
      score: safeNumber(entry.score),
      time: safeNumber(entry.time),
      kills: safeNumber(entry.kills),
      bossKills: safeNumber(entry.bossKills),
      rewardCores: safeNumber(entry.rewardCores),
      theme: safeString(entry.theme, "未知"),
      playedAt: safeString(entry.playedAt, new Date().toISOString()),
      name: safeString(entry.name, "Survivor")
    }))
    : [];

  return {
    version: 1,
    cores: Math.max(0, safeNumber(meta.cores)),
    lifetimeKills: Math.max(0, safeNumber(meta.lifetimeKills)),
    lifetimeBossKills: Math.max(0, safeNumber(meta.lifetimeBossKills)),
    lifetimeRuns: Math.max(0, safeNumber(meta.lifetimeRuns)),
    bestScore: Math.max(0, safeNumber(meta.bestScore)),
    bestTime: Math.max(0, safeNumber(meta.bestTime)),
    unlockedTalents,
    runHistory
  };
}

async function findProfile(profileId) {
  const result = await db.collection(PROFILE_COLLECTION).where({ profileId }).limit(1).get();
  return result.data && result.data.length ? result.data[0] : null;
}

async function saveProfile(profileId, name, meta) {
  const profile = {
    profileId,
    name,
    meta,
    bestScore: meta.bestScore,
    bestTime: meta.bestTime,
    lifetimeBossKills: meta.lifetimeBossKills,
    lifetimeKills: meta.lifetimeKills,
    updatedAtMs: Date.now()
  };

  const existing = await findProfile(profileId);
  if (existing) {
    await db.collection(PROFILE_COLLECTION).doc(existing._id).update(profile);
    return { ...existing, ...profile };
  }

  const created = await db.collection(PROFILE_COLLECTION).add(profile);
  return { _id: created.id, ...profile };
}

async function saveLeaderboardEntry(payload) {
  const entry = {
    profileId: safeString(payload.profileId),
    name: safeString(payload.name, "Survivor"),
    score: Math.max(0, safeNumber(payload.score)),
    time: Math.max(0, safeNumber(payload.time)),
    kills: Math.max(0, safeNumber(payload.kills)),
    bossKills: Math.max(0, safeNumber(payload.bossKills)),
    rewardCores: Math.max(0, safeNumber(payload.rewardCores)),
    theme: safeString(payload.theme, "未知"),
    playedAt: safeString(payload.playedAt, new Date().toISOString()),
    createdAtMs: Date.now()
  };

  await db.collection(LEADERBOARD_COLLECTION).add(entry);
  return entry;
}

async function listLeaderboard(limit = 12) {
  const total = Math.max(1, Math.min(50, safeNumber(limit, 12)));
  const result = await db.collection(LEADERBOARD_COLLECTION).orderBy("score", "desc").limit(total).get();
  return (result.data || [])
    .sort((left, right) => right.score - left.score || right.time - left.time || right.createdAtMs - left.createdAtMs)
    .slice(0, total)
    .map((entry, index) => ({
      rank: index + 1,
      name: safeString(entry.name, "Survivor"),
      score: Math.max(0, safeNumber(entry.score)),
      time: Math.max(0, safeNumber(entry.time)),
      kills: Math.max(0, safeNumber(entry.kills)),
      bossKills: Math.max(0, safeNumber(entry.bossKills)),
      rewardCores: Math.max(0, safeNumber(entry.rewardCores)),
      theme: safeString(entry.theme, "未知"),
      playedAt: safeString(entry.playedAt, "")
    }));
}

function buildShareSvg(entry) {
  const name = xmlEscape(entry.name || "Survivor");
  const score = xmlEscape(entry.score || 0);
  const time = xmlEscape(entry.time || 0);
  const bossKills = xmlEscape(entry.bossKills || 0);
  const kills = xmlEscape(entry.kills || 0);
  const theme = xmlEscape(entry.theme || "霓虹街区");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#08111a"/>
      <stop offset="60%" stop-color="#112235"/>
      <stop offset="100%" stop-color="#1e0f33"/>
    </linearGradient>
    <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#16304a" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#0d1d2f" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#bg)"/>
  <circle cx="810" cy="320" r="240" fill="#ff67d8" opacity="0.16"/>
  <circle cx="250" cy="410" r="220" fill="#57e3ff" opacity="0.14"/>
  <rect x="90" y="170" width="900" height="1460" rx="48" fill="url(#card)" stroke="#57e3ff" stroke-opacity="0.4"/>
  <text x="140" y="270" fill="#dff8ff" font-size="48" font-family="Arial, PingFang SC, sans-serif">霓虹僵尸幸存者</text>
  <text x="140" y="340" fill="#57e3ff" font-size="92" font-weight="700" font-family="Arial, PingFang SC, sans-serif">${score}</text>
  <text x="140" y="400" fill="#9bc8e8" font-size="34" font-family="Arial, PingFang SC, sans-serif">Score / ${name}</text>
  <text x="140" y="520" fill="#ffffff" font-size="36" font-family="Arial, PingFang SC, sans-serif">生存时长</text>
  <text x="140" y="580" fill="#f4f8ff" font-size="62" font-family="Arial, PingFang SC, sans-serif">${time}s</text>
  <text x="140" y="710" fill="#ffffff" font-size="36" font-family="Arial, PingFang SC, sans-serif">Boss 击破</text>
  <text x="140" y="770" fill="#ff9eb2" font-size="62" font-family="Arial, PingFang SC, sans-serif">${bossKills}</text>
  <text x="140" y="900" fill="#ffffff" font-size="36" font-family="Arial, PingFang SC, sans-serif">击杀数</text>
  <text x="140" y="960" fill="#c7ffb6" font-size="62" font-family="Arial, PingFang SC, sans-serif">${kills}</text>
  <text x="140" y="1090" fill="#ffffff" font-size="36" font-family="Arial, PingFang SC, sans-serif">地图主题</text>
  <text x="140" y="1150" fill="#ffd36a" font-size="62" font-family="Arial, PingFang SC, sans-serif">${theme}</text>
  <rect x="140" y="1280" width="800" height="2" fill="#57e3ff" opacity="0.35"/>
  <text x="140" y="1390" fill="#dff8ff" font-size="38" font-family="Arial, PingFang SC, sans-serif">左摇杆走位 · 右手冲刺 · 自动攻击割草</text>
  <text x="140" y="1490" fill="#9bc8e8" font-size="32" font-family="Arial, PingFang SC, sans-serif">排行榜 / 云存档 / 分享海报 已接入 CloudBase</text>
  <text x="140" y="1640" fill="#ffffff" font-size="28" font-family="Arial, PingFang SC, sans-serif">GitHub: weis1r/zombie-survivor-mobile</text>
</svg>`;
}

exports.main = async (event) => {
  const request = requestFromEvent(event);
  const path = request.path.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS") {
    return text(204, "");
  }

  try {
    if (path.endsWith("/leaderboard") && request.method === "GET") {
      const list = await listLeaderboard(request.query.limit);
      return json(200, { ok: true, items: list });
    }

    if (path.endsWith("/leaderboard") && request.method === "POST") {
      const entry = await saveLeaderboardEntry(request.body);
      return json(200, { ok: true, entry });
    }

    if (path.endsWith("/save") && request.method === "GET") {
      const profileId = safeString(request.query.profileId);
      if (!profileId) {
        return json(400, { ok: false, error: "missing_profile_id" });
      }

      const profile = await findProfile(profileId);
      if (!profile) {
        return json(200, { ok: true, profile: null });
      }

      return json(200, {
        ok: true,
        profile: {
          profileId: profile.profileId,
          name: profile.name,
          meta: normalizeMeta(profile.meta || {})
        }
      });
    }

    if (path.endsWith("/save") && request.method === "POST") {
      const profileId = safeString(request.body.profileId);
      const name = safeString(request.body.name, "Survivor");
      const meta = normalizeMeta(request.body.meta || {});

      if (!profileId) {
        return json(400, { ok: false, error: "missing_profile_id" });
      }

      const profile = await saveProfile(profileId, name, meta);
      return json(200, {
        ok: true,
        profile: {
          profileId: profile.profileId,
          name: profile.name,
          meta: normalizeMeta(profile.meta || meta)
        }
      });
    }

    if (path.endsWith("/share-card") && request.method === "GET") {
      let entry = {
        name: safeString(request.query.name, "Survivor"),
        score: safeNumber(request.query.score),
        time: safeNumber(request.query.time),
        bossKills: safeNumber(request.query.bossKills),
        kills: safeNumber(request.query.kills),
        theme: safeString(request.query.theme, "霓虹街区")
      };

      const profileId = safeString(request.query.profileId);
      if (profileId) {
        const profile = await findProfile(profileId);
        if (profile) {
          const latestRun = Array.isArray(profile.meta?.runHistory) && profile.meta.runHistory.length
            ? profile.meta.runHistory[0]
            : null;
          entry = {
            name: profile.name,
            score: latestRun?.score || profile.bestScore || 0,
            time: latestRun?.time || profile.bestTime || 0,
            bossKills: latestRun?.bossKills || 0,
            kills: latestRun?.kills || 0,
            theme: latestRun?.theme || "霓虹街区"
          };
        }
      }

      return text(200, buildShareSvg(entry), "image/svg+xml; charset=utf-8");
    }

    return json(404, { ok: false, error: "not_found", path });
  } catch (error) {
    return json(500, {
      ok: false,
      error: "server_error",
      message: error && error.message ? error.message : "unknown_error"
    });
  }
};
