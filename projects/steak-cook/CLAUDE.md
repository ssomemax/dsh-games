# 你会煎牛排吗（steak-cook）

2D 竖屏煎牛排，已在微信公众平台提审。原生 JS，无依赖。

## 常用命令
- 构建：`node scripts/build.mjs`（`--check` 只核对产物与源码是否一致）
- 测试：`node --test tests/`
- 物理校验：`node scripts/verify_physics.mjs`

## 结构
- `game.js` 主程序；`physics/si_engine.js` 物理；`play/` 首局剧本与节奏；`data/` 知识库
- `scripts/build.mjs` 把物理、知识库、play 内嵌进 `game.js`，产出 `dist/index.html` 与 `wx-minigame/js/core-game.js`。不要手改产物。
- `wx-minigame/`：微信开发者工具导入这里。`wechat-release-kit/`：提审图。

## 约定
- 视觉与文案看 `DESIGN.md`；第二期计划看 `docs/微信小游戏改造方案.md`。
- 本机交接写 `.claude/state.md`（不进仓库）。
- `steak-cook-3d` 读取本游戏的物理和知识库：改 `physics/` 或 `data/` 的结构时，跑一次 3D 版的 `npm run check`。
