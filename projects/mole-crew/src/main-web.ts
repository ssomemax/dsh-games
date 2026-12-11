import { App } from './app.ts';
import { createWebPlatform } from './platform/web.ts';

const stage = document.getElementById('stage')!;
const app = new App(createWebPlatform(document.querySelector('canvas')!, stage));
// 试玩调试：?speed=10 加速单局；控制台用 mole.save 看存档、mole.analytics.recent 看打点
app.timeScale = Math.max(1, Number(new URLSearchParams(location.search).get('speed')) || 1);
(window as unknown as { mole: App }).mole = app;
app.start();
