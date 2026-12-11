# 快挖！鼹鼠队（mole-crew）

原创竖屏放置挖宝微信小游戏。Canvas 2D + TypeScript，无引擎、无外部素材。

## 常用命令（先 `npm install`）
- `npm run dev`：浏览器试玩 http://127.0.0.1:5190 （`?speed=10` 加速）
- `npm run check`：类型检查 + 构建 + 测试，提交前必跑
- `npm run balance`：机器人跑数值曲线

## 结构
- 数值全在 `src/config/balance.ts`，宝物在 `src/config/treasures.ts`，广告位在 `src/config/ads.ts`
- `src/core/` 纯逻辑，`src/platform/` 微信与浏览器适配，`src/render/`、`src/ui/` 画面
- 构建后用微信开发者工具导入 `dist/wechat`

## 约定
- 改数值后跑 `npm run balance`；`tests/core.test.ts` 守住前三局由短到长（首局约一分半）、之后单局 3–5 分钟、15–40 局解锁搬家、硬挖不划算。
- 上线前清单见 README「上线前」：换正式 AppID、填广告位、登记打点、真机走查。
