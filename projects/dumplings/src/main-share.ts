import { App } from './app.ts';
import { INTERSTITIAL_PLACEMENT, PLACEMENT_LABEL } from './config/ads.ts';
import { createWebPlatform } from './platform/web.ts';

/** 给朋友玩的网页版：不放广告，点视频按钮直接给效果；不支持加速与改日期参数。 */
const platform = createWebPlatform(document.querySelector('canvas')!, document.getElementById('stage')!);
new App({
  ...platform,
  now: () => Date.now(),
  showMockAd: (label, onShown) => {
    if (label === PLACEMENT_LABEL[INTERSTITIAL_PLACEMENT]) return Promise.resolve('failed');
    onShown();
    return Promise.resolve('done');
  },
}).start();
