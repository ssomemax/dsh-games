# 包完一亿个饺子（dumplings）

春节限定竖屏 2D 点按放置微信小游戏。Canvas 2D + TypeScript，原创暖调 16-bit 像素田园风，无引擎、无外部素材，WebAudio 实时合成音效。微信首包 dist/wechat 三文件实测 122,357 字节（119.5 KiB），其中 game.js 121,394 字节。

## 常用命令（先 `npm install`）
- `npm run dev`：浏览器试玩 http://127.0.0.1:5192 （支持 `?speed=10` 加速、`?date=2027-02-05T20:00` 模拟节气日期、`?from=大姑` 模拟好友串门）
- `npm run check`：类型检查 + 构建双端产物 + 全部单测与微信包烟测，提交前必跑
- `npm run balance`：模拟每天 3 次 × 8 分钟（看广告翻倍离线 / 不看广告）通关节奏曲线

## 结构
- 配置层：`src/config/balance.ts`、`src/config/goods.ts`、`src/config/dialogue.ts`、`src/config/ads.ts`
- 纯逻辑层：`src/core/`（计数、存档校验、春节日历、离线防回拨、每日委托、广告频控）
- 平台与服务：`src/platform/`（微信与浏览器双端适配）、`src/services/`（广告、埋点、实时合成音效）
- 渲染与界面：`src/render/`、`src/ui/`（7 个斜俯视场地、破五和元宵小场景、竹编盖帘、三步操作台、四抽屉与节庆弹窗）
- 构建后用微信开发者工具导入 `dist/wechat`

## 约定
- 全项目禁止调用 `ctx.roundRect` / `ctx.ellipse` / `ctx.reset`，统一用 `src/render/draw.ts` 的兼容基元。
- 画面用 `src/render/pixel.ts` 的 PX=3 网格、深棕轮廓与色相偏移明暗。新精灵用 sprite 缓存，静态布景用 drawBackdrop，动态角色与进度另画。主画布和分享卡都关闭图像平滑，正文用系统粗体，倒计时大数用位图字形。
- 分享和邀请严格不给任何游戏内奖励，不锁功能，不加小红点。
- 硬币饺子（每第 88 个）、元宝饺（每满 18 连击）、21 件常规年货与 1 件小年藏品均按固定规则出现，不做随机抽奖、不画人民币、不用真实城市/品牌名。
- 改数值后跑 `npm run balance` 与 `npm run check`；`tests/core.test.ts` 守住首场 ≤ 5.5 分钟、看广告第 7–9 天通关、不看第 12–16 天通关、6 位帮手与 6 件工具全部上场。
- 上线前清单见 [README.md](./README.md)「上线前」。
