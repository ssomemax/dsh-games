/** 浏览器里预览备案画面，供 filing-shots.mjs 使用。 */
import { App } from '../src/app.ts';
import { createWebPlatform } from '../src/platform/web.ts';
import { applyShot } from './shots.ts';

const platform = createWebPlatform(document.querySelector('canvas')!, document.getElementById('stage')!);
const app = new App({ ...platform, readSave: () => null, writeSave: () => {} });
app.start();
Object.assign(window, { dumplings: app, applyShot: (i: number) => applyShot(app, i) });
