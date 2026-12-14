# 叠完外婆的一百万个塑料袋

外婆攒了一辈子的塑料袋，一百万个，你来叠。原创竖屏 2D 零失败点按放置微信小游戏，原生 Canvas 2D + TypeScript，画面由代码绘制、塑料袋揉搓与落箱音效实时合成。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 浏览器试玩 http://127.0.0.1:5191 ，加 `?speed=10` 可加速调试 |
| `npm run check` | 类型检查、构建双端产物、运行全部单测与微信包烟测 |
| `npm run balance` | 模拟看广告翻倍与不看广告的 6 房间通关曲线 |

`npm run build` 后，用微信开发者工具导入 `dist/wechat`。

## 玩法与规则

- **核心循环**：点按或长按操作台将塑料袋折 3 下（摊平 → 对折 → 卷三角塞紧），三角飞入收纳箱换成整理值，上方袋子山同步变矮。
- **手感彩蛋**：连续叠 10 个不停手触发 `+20%` 连击（停手 2 秒清零）；5% 几率出完美三角（`×3` 整理值）；每 50 个出现一次大号编织袋（6 折算 10 个）；每装满 100 个外公搬走一箱。
- **6 个房间**：厨房抽屉（1千）→ 储物间（9千）→ 衣柜和床底（4万）→ 阁楼（10万）→ 车库（25万）→ 地下室（60万），总计 1,000,000 个，全部清空可看外婆的纸条并选择三结局。
- **合规**：进度分享卡与结局海报均为纯分享，不给整理值、不锁功能、不弹诱导红点。

## 打点事件

先在微信公众平台「数据分析 - 事件管理」登记同名事件和字段：

| 事件 | 字段 |
| --- | --- |
| `session_start` | `bags` `room` |
| `room_clear` | `room` `bags` |
| `heirloom_find` | `id` `count` |
| `ad_show` / `ad_complete` / `ad_fail` | `placement` |
| `share_card` | `kind` `bags` |
| `offline_return` | `seconds` `bags` `doubled` |
| `ending_choose` | `ending` |

`placement`：`offline_double`、`grandma_snack`、`call_helper`、`tool_trial`、`room_interstitial`。

## 上线前

1. `wechat/project.config.json` 的 `appid` 替换为正式小游戏 AppID。
2. 在 `src/config/ads.ts` 填入流量主广告位 ID；留空时开发版和体验版弹模拟广告，正式版自动隐藏视频入口。
3. 核对微信小游戏备案、软著、适龄提示与隐私合规声明。
4. 真机走查：ASMR 音效、离线收益翻倍、激励视频、第 3 间起插屏与分享卡。
