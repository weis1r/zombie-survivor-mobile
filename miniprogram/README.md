# 微信小程序壳

这是一个基于 `web-view` 的微信小程序壳，用来承载当前 H5 版本。

## 你要改的地方

编辑：

- `miniprogram/utils/config.js`

把里面的：

- `GAME_URL`
- `CLOUD_API_BASE`
- `SHARE_IMAGE`

改成你自己的线上地址。

## 当前方案

- 小程序本身负责入口、分享、胶囊区适配
- 游戏逻辑仍然跑在 H5
- H5 内的排行榜 / 远程存档 / 分享海报继续复用 CloudBase API
