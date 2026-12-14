# 叠完外婆的一百万个塑料袋（plastic-bags）

原创竖屏点按放置微信小游戏。Canvas 2D + TypeScript，无引擎、无外部资源。

## 常用命令（先 `npm install`）
- `npm run dev`：浏览器试玩 http://127.0.0.1:5191 （`?speed=10` 加速调试）
- `npm run check`：类型检查 + 构建 + 全部测试，提交前必跑
- `npm run balance`：模拟每天 3 次 × 8 分钟（看广告 / 不看广告）通关节奏曲线

## 结构
- 数值与文案：`src/config/balance.ts`、`src/config/collection.ts`、`src/config/dialogue.ts`、`src/config/ads.ts`
- `src/core/`：纯逻辑（计数、存档校验、离线收益、每日委托、广告频控）
- `src/platform/`：微信小游戏与浏览器试玩双端适配
- `src/render/`、`src/ui/`：90 年代手绘房间剖面、塑料袋山、三折操作台与抽屉弹窗
- 构建后用微信开发者工具导入 `dist/wechat`

## 约定
- 改数值后跑 `npm run balance`；`tests/core.test.ts` 守住首间 ≤ 3.5 分钟、看广告第 4–6 天通关、不看第 6–9 天通关、5 位家人与 5 件工具全部上场。
- 分享和邀请严格不给任何游戏内奖励（避开微信诱导分享规范）。
- 上线前清单见 [README.md](./README.md)「上线前」。
