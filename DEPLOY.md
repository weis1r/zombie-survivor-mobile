# 一键部署到公网

当前推荐把这个项目托管到 `GitHub`，再让 `Vercel` 直接连接仓库自动部署。

如果你的用户主要在中国大陆，请先看 `DEPLOY_CN.md`。

原因很简单：

- `Vercel` 适合国际 / 通用访问
- 但 `vercel.app` 在中国大陆网络下可能不稳定
- 这不是游戏代码问题，而是托管线路问题

这套配置默认走 `Vercel`，原因是：

- 不需要你自己配服务器
- 自动给 `HTTPS`
- 手机和微信里直接打开就是 H5 页面
- 这个项目本身是前端 Canvas 游戏，非常适合静态托管

## 推荐发布方式：GitHub + Vercel 自动部署

推荐流程：

1. 把项目推到 GitHub 仓库
2. 在 Vercel 控制台选择 **Add New Project**
3. 导入这个 GitHub 仓库
4. Framework 选择静态站点 / Other
5. 不填写额外安装命令、构建命令和输出目录
6. 部署后让 `main` 分支作为生产分支

这样后续只要：

```bash
git push origin main
```

Vercel 就会自动更新线上版本。

## 最快发布方式

在项目目录执行：

```bash
npm run deploy:vercel
```

第一次会让你登录 Vercel。

部署成功后，终端会直接输出一个公网链接，你把这个链接发给朋友即可。

## 首次使用

如果你本机还没登录过 Vercel，可以先执行：

```bash
npx vercel login
```

然后再执行：

```bash
npm run deploy:vercel
```

## 中国镜像的更新方式

CloudBase 镜像继续保持手动上传，不和 Git 自动部署绑定：

```bash
npm run prepare:cloudbase
```

然后上传生成的 `cloudbase-dist/` 目录。

如果你已经打通了 CloudBase CLI，可以直接使用：

```bash
CLOUDBASE_ENV_ID=<你的环境ID> npm run deploy:cloudbase
```

它会一并部署：

- 静态 H5
- CloudBase HTTP 云函数 `zombie-service`
- 排行榜 / 远程存档 / 分享图接口

如果 CloudBase CLI 提示“当前套餐无法执行此操作”，说明你的环境还是体验版；这时静态站点照常更新，但 HTTP 接口不会真正开放。

## 预览发布

如果你想先测试一个预览地址，再决定要不要正式发布：

```bash
npm run deploy:preview
```

## 微信里试玩

建议直接把部署成功后的 `https://...vercel.app` 地址发给朋友。

如果你的朋友主要在中国大陆或微信内试玩，建议改发：

- **中国镜像地址**：CloudBase 默认 HTTPS 地址
- 具体步骤见 `DEPLOY_CN.md`

如果你后面绑定自己的域名，也建议继续保持：

- `HTTPS`
- 手机访问优先
- 域名尽量短，方便微信里直接点开

## 补充说明

- 当前游戏逻辑主要运行在浏览器端，不需要专门游戏后端
- `server.js` 主要用于本地或通用 Node 静态托管
- `vercel.json` 是线上托管配置
- 推荐的双部署结构是：`Vercel + CloudBase`
