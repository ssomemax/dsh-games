import { App } from './app.ts';
import { createWebPlatform } from './platform/web.ts';

const stage = document.getElementById('stage')!;
const app = new App(createWebPlatform(document.querySelector('canvas')!, stage));
// 试玩加速与节点模拟：?speed=10&date=2027-02-05T20:00&from=张姨；控制台可用 dumplings.game.save 查看存档
app.timeScale = Math.max(1, Number(new URLSearchParams(location.search).get('speed')) || 1);
(window as unknown as { dumplings: App }).dumplings = app;
app.start();
