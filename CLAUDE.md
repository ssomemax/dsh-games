# dsh-games（仓库根）

ssomemax 的微信小游戏合集。公开仓库，GitHub Pages 直接服务仓库根。

## 目录
- `projects/<slug>/`：每个游戏一个文件夹，源码、微信工程、提审材料都在里面。各自有 `CLAUDE.md`，进哪个游戏就以那份为准。
- 仓库根 `index.html`、`games.json`、`.dsh-game-studio.json`、`<slug>/`：DSH Game Studio 发布的线上网页副本，不是源码。

| slug | 游戏 | 状态 |
|---|---|---|
| steak-cook | 你会煎牛排吗（2D，已提审） | v1.1 开发中 |
| steak-cook-3d | 牛排 3D 版（样片） | 验证画面与手感 |
| mole-crew | 快挖！鼹鼠队 | 首版 MVP |

## 规则
- 一个游戏一条分支（如 `steak-cook-v1.1`、`mole-crew`），只改自己游戏的文件夹；改仓库根要单独说明。
- 合并 `main`、更新仓库根的线上副本，都要先问 Max。
- 仓库公开：不提交 AppSecret、私钥、`.env` 之类的密钥。AppID 和广告位 ID 不算密钥，可以提交。
- 每次收工前推送分支，云端 Project 只能看到 GitHub 上的内容。
- 本机说明（launch.json、state.md、HANDOFF.md）由 `D:\Projects` 的 Hook 排除，不要 `git add`。
