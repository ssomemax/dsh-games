import { TOOLS } from '../src/config/balance.ts';
import { simulatePlaythrough } from './bot.ts';

for (const ad of [true, false]) {
  const res = simulatePlaythrough(ad);
  console.log(ad ? '\n=== 看广告翻倍离线 ===' : '\n=== 不看广告 ===');
  for (const v of res.venues) {
    console.log(
      `  ${v.venueName}: 第${v.day}天, 累计在线 ${v.onlineMinutes.toFixed(1)} 分钟, 距开始 ${v.wallHours.toFixed(1)} 小时`,
    );
  }
  console.log(
    `  终局: 手法Lv.${res.techniqueLevel}, 帮手[${res.helperLevels.join(',')}], 工具${res.toolsOwned}/${TOOLS.length}, 离线上限${res.offlineCapHours}h, 点按${res.tapRate.toFixed(1)}/s, 帮手${res.helperRate.toFixed(1)}/s`,
  );
}
