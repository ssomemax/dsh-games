# 快挖！鼹鼠队

原创竖屏放置挖宝微信小游戏，首版 MVP。原生 Canvas 2D + TypeScript，没有引擎和外部素材：画面由代码绘制，音效实时合成。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 浏览器试玩 http://127.0.0.1:5190 ，加 `?speed=10` 可加速单局 |
| `npm run check` | 类型检查、构建、全部测试 |
| `npm run balance` | 机器人跑三座花园，打印节奏、收工时机和点击收益 |

`npm run build` 后，用微信开发者工具导入 `dist/wechat`。

## 规则

- **收工**：已运回的和背在身上的全部到手，再加 20% 平安奖；洞里没背走的丢掉。
- **塌方**：只剩已运回的。
- **裂缝与狂挖**：土里会冒出发光裂缝，2.2 秒内点中就是一次重击并攒 1 格，漏掉扣 2 格；攒满 5 格狂挖 5 秒，自动满干劲，宝物直接飞回窝。
- **按住挖**：按住屏幕就能维持干劲，和连点一样快；手指滑到裂缝上就是重击，全程不用抬手。
- **新手前三局**：地震更快，首局约一分半，第四局起恢复 3 到 5 分钟。首局地震值到 90% 还没收工，会自动替玩家收一次。
- 地震值过 60% 后有余震，随机跳涨 2.5% 到 8%，所以卡在 99% 收工有风险。
- 局中退出游戏，已运回的在下次打开时补发。

全部数值在 `src/config/balance.ts`，宝物在 `src/config/treasures.ts`。改完跑 `npm run balance` 看曲线；`tests/core.test.ts` 会守住前三局由短到长、之后单局 3 到 5 分钟、15 到 40 局解锁搬家、硬挖不划算、开局点击见效、瞄准裂缝比闷头连点赚、按住不比连点亏这几条。

## 结构

```
src/config/    数值、宝物、广告位
src/core/      单局模拟、升级、搬家、离线、存档、插屏频控（纯逻辑）
src/platform/  微信 / 浏览器适配
src/services/  广告、打点、音效
src/render/    鼹鼠、宝物、地层、粒子
src/ui/        局内、窝、弹窗、引导
src/app.ts     总控
tools/         构建、数值机器人
wechat/        小游戏配置模板
```

## 打点

先在微信公众平台登记同名事件和字段，否则后台收不到。

| 事件 | 字段 |
| --- | --- |
| `run_start` | `run_no` `gold_shovel` `start_depth` |
| `run_cashout` / `run_collapse` | `run_no` `depth` `duration` `coins` `lost` `quake` `held` |
| `ad_show` / `ad_complete` / `ad_fail` | `placement` |
| `move_house` | `moves` `prints` `best_depth` |
| `offline_return` | `seconds` `coins` |

`placement`：`settle_double` 结算翻倍、`hold_roof` 撑住洞顶、`offline_double` 离线翻倍、`gold_shovel` 金铲子、`settle_interstitial` 结算插屏。搬家次数看 `move_house` 的 `moves`。

## 上线前

1. `wechat/project.config.json` 的 `appid` 现在是游客号，换成正式 AppID。
2. 在 `src/config/ads.ts` 填广告位 ID。留空时开发版和体验版弹模拟广告，正式版隐藏视频入口。
3. 登记打点事件。
4. 用真机各走一遍：声音、激励视频、插屏、切后台回来。
