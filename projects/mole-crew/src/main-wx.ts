import { App } from './app.ts';
import type { Wx } from './platform/wx-types.ts';
import { createWxPlatform } from './platform/wx.ts';

declare const wx: Wx;

new App(createWxPlatform(wx)).start();
