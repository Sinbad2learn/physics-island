# EdgeOne Pages（Makers）部署清单

> 状态：2026-12-17 准备接入，尚未上线。
> 站点是纯静态 HTML/CSS/JS，没有构建步骤；仓库根目录就是网站根目录。

## 1. 当前前提

- 分支：`master`
- 站点文件：108 个，约 2.46 MiB
- 没有单个文件超过 20 MiB
- 公式库已本地化，页面不依赖外部 CDN
- EdgeOne 免费版额度足够：构建 500 次/月、存储 5 GB、单次 20,000 个文件、单文件 25 MB

## 2. 先推到 GitHub

在 GitHub 新建一个**空仓库**，不要勾选自动创建 README、.gitignore 或 license。

把下面的仓库地址换成你新建的地址，执行一次：

```bash
git remote add origin https://github.com/你的用户名/physics-island.git
```

推送：

```bash
git push -u origin master
```

确认远端和状态：

```bash
git remote -v
```

```bash
git status
```

## 3. 在 EdgeOne Makers 导入

1. 登录 EdgeOne Pages / Makers 控制台，开通 Makers 服务。
2. 选择「导入 Git 仓库」，授权 GitHub，选中这个仓库和 `master` 分支。
3. 构建配置按下面填写：
   - 框架预设：`Other` / 静态站点
   - 根目录：`./`
   - 安装命令：留空
   - 构建命令：留空；如果控制台强制必填，填 `echo skip`
   - 输出目录：`./`（也就是 `index.html` 所在目录）
   - 环境变量：不填
4. 点「开始部署」。
5. 首次部署成功后，以后每次 `git push` 到 `master` 都会自动重新部署。

仓库根目录的 `edgeone.json` 已把输出目录固定为 `./`；如果控制台和它冲突，以控制台的构建配置为准。

## 4. 上线后验收

- 首页六册标签显示：必修一 35 / 必修二 54 / 必修三 60 / 选必一 52 / 选必二 55 / 选必三 75
- 任意打开一张有公式的卡，公式正常显示，不请求外部 CDN
- 点「内容报错」，复制出的链接是正式域名，不是 localhost
- 刷新页面后，「继续上次」和已看进度还在
- 在 iPhone / iPad Safari 中打开，字体、按钮和六册标签不拥挤
- 从「添加到主屏幕」进入，页面能正常打开

如果部署成功但页面空白或 404，先检查「输出目录」是不是 `./`，以及 `index.html` 是否在仓库根目录。

## 5. 域名与备案

- 可以先用平台分配的默认域名。
- 绑定自定义域名时，平台提供免费 SSL。
- 自定义域名如果走中国大陆加速，通常涉及 ICP 备案；具体以 EdgeOne 控制台提示为准。不想折腾就先用默认域名。

## 6. 回滚

EdgeOne 控制台保留部署记录，可以直接回滚到上一版；代码侧也可以 `git revert` 后重新推送。