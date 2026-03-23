const config = require("../../utils/config");

function appendQuery(url, query) {
  const hasQuery = url.includes("?");
  return `${url}${hasQuery ? "&" : "?"}${query}`;
}

Page({
  data: {
    gameUrl: config.GAME_URL
  },

  onLoad() {
    const segments = ["platform=miniprogram"];
    if (config.CLOUD_API_BASE) {
      segments.push(`apiBase=${encodeURIComponent(config.CLOUD_API_BASE)}`);
    }

    this.setData({
      gameUrl: appendQuery(config.GAME_URL, segments.join("&"))
    });

    wx.showShareMenu({
      menus: ["shareAppMessage", "shareTimeline"]
    });
  },

  onGameMessage(event) {
    const messages = event.detail && Array.isArray(event.detail.data) ? event.detail.data : [];
    const payload = messages.length ? messages[messages.length - 1] : null;
    if (!payload || payload.type !== "run-summary") {
      return;
    }

    this.lastRunSummary = payload;
  },

  onShareAppMessage() {
    const summary = this.lastRunSummary;
    const title = summary
      ? `我在霓虹尸潮里打出 ${summary.score} 分，击败 ${summary.bossKills} 个 Boss`
      : config.SHARE_TITLE;

    const result = {
      title,
      path: "/pages/index/index"
    };

    if (config.SHARE_IMAGE) {
      result.imageUrl = config.SHARE_IMAGE;
    }

    return result;
  },

  onShareTimeline() {
    const summary = this.lastRunSummary;
    return {
      title: summary
        ? `霓虹僵尸幸存者 · ${summary.score} 分 / ${summary.bossKills} Boss`
        : config.SHARE_TITLE
    };
  }
});
