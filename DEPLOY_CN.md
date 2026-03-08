# 中国镜像部署（CloudBase 静态托管）

这份文档用于解决一个实际问题：

- `vercel.app` 在中国大陆网络下可能打不开、很慢、或微信内不稳定
- 这个项目本质上是纯前端静态 H5，所以更适合补一个 **中国镜像**

推荐方案：

- 保留 `Vercel` 作为国际 / 备用入口
- 新增 **腾讯云 CloudBase 静态托管** 作为中国镜像入口
- 源码主仓库统一放在 `GitHub`
- 如需排行榜 / 云存档 / 分享图，再补一组 CloudBase HTTP 云函数

## 最终分享策略

- **国内朋友 / 微信内试玩**：发 CloudBase 镜像地址
- **海外 / 通用访问**：发 `https://zty-game.vercel.app`

## 前置条件

如果你现在还没有腾讯云账号，按这个顺序处理：

1. 注册腾讯云账号
2. 完成个人实名
3. 打开 CloudBase 控制台
4. 创建一个新环境

推荐：

- 地域优先选 **广州**
- 如果广州不方便，再选 **上海**

## 生成上传目录

项目已经提供了一个“只打包 CloudBase 需要文件”的脚本。

在项目目录执行：

```bash
npm run prepare:cloudbase
```

执行完成后，会生成一个本地目录：

```bash
cloudbase-dist
```

这个目录里只包含中国镜像需要上传的内容：

- `index.html`
- `styles.css`
- `game.js`
- `assets/`

不会包含这些不需要上传的文件：

- `server.js`
- `.vercel/`
- `README.md`
- `DEPLOY.md`
- `package.json`

推荐维护方式：

- 平时改代码后先提交到 GitHub
- 国际入口由 Vercel 自动更新
- 国内入口需要重新执行一次 `npm run prepare:cloudbase` 再上传

补充说明：

- CloudBase **体验版**可以正常部署静态网站
- 但体验版通常**不能开启 HTTP 服务**
- 所以体验版下，国内朋友依然能直接玩到 H5 正式页面
- 只是 `Cloud API` 相关的远程存档 / 排行榜 / 远程分享图会自动回退成本地模式

如果你已经配置好 CloudBase CLI，也可以直接一键部署：

```bash
CLOUDBASE_ENV_ID=<你的环境ID> npm run deploy:cloudbase
```

这个脚本会：

- 自动生成 `cloudbase-dist/`
- 发布静态托管
- 部署 `cloud/functions/zombie-service`
- 供前端填写 `Cloud API` 地址后启用远程存档 / 排行榜 / 分享图

如果命令行返回“当前套餐无法执行此操作”，不是代码问题，而是你的 CloudBase 套餐不支持开启 HTTP 服务；这时静态托管部分仍然可以继续使用。

## CloudBase 控制台上传步骤

1. 进入 **CloudBase 控制台**
2. 打开刚创建的环境
3. 找到 **静态网站托管 / Hosting**
4. 如果还没开通，先点开通
5. 进入文件管理或部署页面
6. 上传整个 `cloudbase-dist/` 目录内的内容
7. 等待发布完成

注意：

- 上传的是 **`cloudbase-dist` 里面的文件内容**
- 不是把整个项目根目录直接丢上去

## 部署完成后要拿到什么

部署成功后，CloudBase 会提供一个默认的 `HTTPS` 访问地址。

这个地址就是你的 **中国镜像公开 URL**。

后续建议你记录成两条入口：

- 国际入口：`https://zty-game.vercel.app`
- 中国镜像入口：`你的 CloudBase 默认 HTTPS 地址`

## 上线后验证

请重点验证下面几项：

- 中国大陆手机蜂窝网络可直接打开
- 中国大陆 Wi‑Fi 下可直接进入游戏
- 微信内打开不空白、不长时间转圈
- 开始页、HUD、升级弹层、摇杆、冲刺都正常
- `assets/` 贴图、`styles.css`、`game.js` 无 404

## 常见问题

### 1）为什么不直接继续只用 Vercel？

因为 Vercel 对中国大陆网络不稳定，这不是你游戏代码的问题，而是托管线路问题。

### 2）为什么这版不直接做 CloudBase CLI 一键部署？

现在已经补上了 CLI 自动部署脚本，控制台上传和 CLI 两种都能走。

但如果你的环境还是体验版，CLI 只能帮你自动更新静态托管，不能真正打开 HTTP 服务。

### 3）以后可以买域名再统一吗？

可以。

但当前你还没有域名和备案，第一版先用默认 HTTPS 域名最省事。
