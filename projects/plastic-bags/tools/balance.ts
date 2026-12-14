import { simulatePlaythrough } from './bot.ts';

for (const ad of [true, false]) {
  const res = simulatePlaythrough(ad);
  console.log(ad ? '\n=== 看广告翻倍离线 ===' : '\n=== 不看广告 ===');
  for (const r of res.rooms) {
    console.log(
      `  ${r.roomName}: 第${r.day}天, 累计在线 ${r.onlineMinutes.toFixed(1)} 分钟, 距开始 ${r.wallHours.toFixed(1)} 小时`,
    );
  }
  console.log(
    `  终局: 手法Lv.${res.techniqueLevel}, 家人[${res.familyLevels.join(',')}], 工具${res.toolsOwned}/5, 离线上限${res.offlineCapHours}h, 点按${res.tapRate.toFixed(1)}/s, 家人${res.familyRate.toFixed(1)}/s`,
  );
}
