# 霓虹僵尸幸存者

一个可直接静态部署的 Canvas H5 割草游戏，当前版本已经从“桌面原型”重构为 **竖屏手游优先 / 微信 H5 优先** 的玩法形态。

## 当前版本特性

- **竖屏手游 HUD**
  - 游戏内改为顶部窄条 `HP / XP / Boss HP`
  - 右上只保留紧凑状态胶囊：`Lv / Time / Kills / Power`
  - 底部固定双手操作区：左摇杆、右冲刺、小暂停按钮
- **移动端操作**
  - 左下虚拟摇杆移动
  - 右下冲刺按钮：短距离冲刺、短暂无敌、冷却反馈
  - 自动攻击保留，桌面仍支持 `WASD / 方向键`
- **多 Boss 模板**
  - 冲锋型：冲刺、环形弹幕、召唤
  - 疫病型：毒圈、跟踪投射物、小怪孵化
  - 骨王型：护甲、骨墙、扇形压制、地面预警
- **地图主题**
  - 霓虹街区
  - 墓园废墟
  - 地铁站台
- **技能与表现**
  - 自动步枪、多重射击、穿透、爆裂弹
  - 链雷、冰环、无人机、燃痕、飞刃、护盾、吸血
  - 新增冲刺相关技能：`跃迁震波`、`位移充能`
  - 主题化 WebAudio BGM、Boss 战强化层、击杀/升级/冲刺音效
- **局外成长**
  - 新增数据核心货币、局外成长面板、永久解锁天赋树
  - 永久节点会直接改变新开局的初始属性 / 护盾 / 冲刺 / 无人机
- **社交与云能力**
  - 开始页支持昵称、Cloud API 地址、本地/远程存档切换
  - 新增排行榜面板、本地历史战绩、CloudBase 远程排行榜接口
  - 新增结算分享海报，可导出本地 PNG，也预留 CloudBase SVG 分享图接口
- **资源方案**
  - 继续使用 repo 内 SVG 资源
  - 玩家、普通怪、Boss、无人机已切到轻量序列帧方案
  - 不引入 atlas 打包或复杂构建管线
- **Boss 二阶段**
  - 三个 Boss 都有二阶段独立序列帧
  - 二阶段新增更长的组合技：连环冲锋、疫爆连射、骨牢压制

## 明确不做

这一轮 **没有做局外成长**，也 **没有接账号后端 / 存档接口**。

当前仍然是：

- 前端 Canvas 战斗逻辑
- 静态部署 / Node 静态服务 / 双部署分发
- 发链接即可在微信内按 H5 方式打开

## 访问入口

### 国际 / 通用入口

- `https://zombie-survivor-mobile.vercel.app`

### 中国大陆 / 微信试玩入口

- 推荐使用 **CloudBase 中国镜像地址**
- 你第一次部署完成后，把 CloudBase 控制台生成的默认 `HTTPS` 地址填到这里
- 具体步骤见 `DEPLOY_CN.md`

原因：

- `vercel.app` 在中国大陆网络下可能不稳定
- 这不是游戏代码问题，而是托管线路问题

## 源码托管与发布流

当前推荐的发布流如下：

1. 源码托管到 `GitHub`
2. `Vercel` 直接连接 Git 仓库，`main` 分支自动触发生产部署
3. 国内镜像继续手动执行 `npm run prepare:cloudbase` 后上传 `cloudbase-dist/`

这样可以保持：

- 代码以 GitHub 为唯一源码真源
- 国际 / 通用入口走 Vercel 自动更新
- 中国大陆 / 微信入口走 CloudBase 镜像

当前仓库地址约定为：

- `https://github.com/weis1r/zombie-survivor-mobile`

## 云能力配置

如果你想启用：

- 远程存档
- 云排行榜
- CloudBase SVG 分享图

需要把 `Cloud API` 配成你的 CloudBase HTTP 云函数地址，例如：

```text
https://<你的服务域名>/zombie-api
```

注意：

- `CloudBase` 体验版可以正常托管静态站点
- 但体验版默认**不能开启 HTTP 服务**
- 所以如果你还是体验版，国内镜像可以正常玩，排行榜 / 云存档 / 远程分享图会自动回退到本地模式
- 想启用这些远程接口，需要把 CloudBase 环境升级到支持 HTTP 服务的套餐

前端会自动请求：

- `GET /leaderboard`
- `POST /leaderboard`
- `GET /save`
- `POST /save`
- `GET /share-card`

## 本地运行

直接双击 `index.html` 就可以试玩。

如果要用本地静态服务：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

也可以直接使用项目内置服务：

```bash
npm start
```

默认端口是 `8080`。

## 部署方式

### Vercel

继续保留 Vercel 作为国际 / 备用入口。

如果你已经把项目接到 GitHub，推荐直接在 Vercel 控制台导入 Git 仓库，让后续每次推送 `main` 都自动部署。

也可以继续用 CLI 手动发布：

```bash
npm run deploy:vercel
```

如果 Vercel CLI 提示 token 无效，先重新登录：

```bash
npx vercel login
```

### CloudBase 中国镜像

项目已经提供一个“只打包中国镜像所需文件”的脚本：

```bash
npm run prepare:cloudbase
```

运行后会生成：

```bash
cloudbase-dist
```

把这个目录里的文件上传到 CloudBase 静态托管即可。

如果你已经开通 CloudBase CLI，也可以直接一键部署：

```bash
CLOUDBASE_ENV_ID=<你的环境ID> npm run deploy:cloudbase
```

这条命令会同时：

- 部署静态站点
- 部署 `cloud/functions/zombie-service`
- 生成 `zombie-api` 这组排行榜 / 存档 / 分享图接口

如果命令行提示当前套餐无法开启 HTTP 服务，说明你现在的 CloudBase 环境还是体验版；这时静态站点仍然会正常更新，但远程接口不会对外开放。

更完整说明见：

- `DEPLOY.md`
- `DEPLOY_CN.md`

## 操作说明

### 手机

- 左下摇杆：移动
- 右下按钮：冲刺
- 自动攻击最近敌人
- 右上暂停按钮：暂停 / 查看当前 Build

### 桌面调试

- `WASD` / 方向键：移动
- `Space`：冲刺
- `P`：暂停
- `Enter`：结算后快速重开

## 项目结构

- `index.html`：竖屏 HUD、控制层、开始/暂停/升级弹层
- `styles.css`：竖屏手游优先样式、安全区适配、底部操作区
- `game.js`：玩法循环、Boss 模板、地图主题、输入、音效、渲染
- `assets/`：角色 / 怪物 / Boss / 无人机 SVG 序列帧与掉落物资源
- `server.js`：Node 静态服务
- `scripts/prepare-cloudbase.js`：CloudBase 上传目录生成脚本
- `scripts/deploy-cloudbase.js`：CloudBase 静态托管 + 云函数自动部署脚本
- `vercel.json`：Vercel 部署配置
- `cloud/functions/zombie-service/`：CloudBase HTTP 云函数，提供排行榜 / 远程存档 / 分享图接口
- `miniprogram/`：微信小程序 `web-view` 壳工程
- `DEPLOY.md`：Vercel / 通用部署说明
- `DEPLOY_CN.md`：中国镜像部署说明

## 适合继续扩展的方向

- CloudBase 自动化部署脚本
- 自定义域名与双域名分发
- 更完整的 Boss 二阶段专属美术与更长攻击组合
- 原生微信小游戏 / Canvas 小游戏版
- 排行榜赛季制、好友榜、分享裂变素材
