# 牛排 3D 版（steak-cook-3d）

three.js + Vite 的 3D 样片，验证画面与手感，还不是正式工程。物理与知识库直接复用 2D 版，不另写。

## 常用命令（先 `npm install`）
- `npm run dev`：抽取物理后起开发服务器 http://127.0.0.1:5183
- `npm run build`：产出 `dist/steak-3d.html` 单文件
- `npm run check`：抽取物理并跑样片自检

## 结构
- `src/main.js` 场景与流程；`kitchen.js` 厨房；`steak.js` 牛排网格；`cook.js` 煎制逻辑
- `tools/extract-physics.mjs` 从 `../steak-cook/` 抽出物理与知识库到 `src/generated/`（不进仓库，勿手改）

## 约定
- 不要复制或修改 2D 版的物理；需要改物理就去 `projects/steak-cook` 改。
- 要转成正式微信小游戏前，先和 Max 确认目标（包体、性能、真机机型）。
