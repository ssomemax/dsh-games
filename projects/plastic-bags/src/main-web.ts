import { App } from './app.ts';
import { createWebPlatform } from './platform/web.ts';

const stage = document.getElementById('stage')!;
const app = new App(createWebPlatform(document.querySelector('canvas')!, stage));
// 试玩加速：?speed=10；控制台可用 bags.game.save 查看存档、bags.analytics.recent 查看埋点
app.timeScale = Math.max(1, Number(new URLSearchParams(location.search).get('speed')) || 1);
(window as unknown as { bags: App }).bags = app;
app.start();
