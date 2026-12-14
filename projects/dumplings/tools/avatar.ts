/** 出小游戏头像：node tools/avatar.ts。48×48 美术像素，导出 144（上传用）和 1024（留底）。 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';
import { PAL } from '../src/render/draw.ts';
import { Pix, shade } from '../src/render/pixel.ts';

const N = 48;
const art = new Pix(N, N);

// 朱红底 + 暖色光芒
art.rect(0, 0, N, N, PAL.red);
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const a = Math.atan2(y - 27.5, x - 23.5) / (Math.PI * 2) + 1;
    if (Math.floor(a * 24) % 2 === 0) art.set(x, y, '#DC4A2C');
  }
}

// 竹编盖帘
const MAT = '#E9A94A';
art.disc(23.5, 36, 20, 6.5, PAL.ink);
art.disc(23.5, 38, 20, 7, PAL.ink);
art.disc(23.5, 37, 19, 6, '#B9692C');
art.disc(23.5, 36, 19, 5.5, MAT);
for (let y = 31; y < 42; y++) {
  for (let x = 5; x < 43; x++) {
    const d = ((x - 23.5) / 17.5) ** 2 + ((y - 36) / 4.6) ** 2;
    if (d < 1 && (x + (y % 4 < 2 ? 0 : 3)) % 6 === 0) art.set(x, y, '#C67F35');
    if (d < 1 && y % 2 === 0 && (x + y) % 6 === 2) art.set(x, y, '#FFD27A');
  }
}

// 饺子：上沿一圈捏褶，下面是鼓肚子
const d = new Pix(N, N);
const RIM = '#F6D9A0';
const DOUGH = '#FFF6DC';
for (let i = -4; i <= 4; i++) {
  const t = (i / 4) * 1.32;
  d.disc(23.5 + Math.sin(t) * 16.5, 27.5 - Math.cos(t) * 12.5, 3.4, 3.4, RIM);
}
d.disc(23.5, 27, 16, 11, RIM);
for (let i = -4; i < 4; i++) {
  const t = ((i + 0.5) / 4) * 1.32;
  const s = Math.sin(t), k = Math.cos(t);
  d.line(23.5 + s * 18.5, 27.5 - k * 14.5, 23.5 + s * 14.5, 27.5 - k * 10.5, '#C9854A');
}
for (let i = -3; i <= 2; i++) {
  const t = (i / 4) * 1.32;
  d.disc(23 + Math.sin(t) * 16.5, 26.5 - Math.cos(t) * 13, 1, 0.8, '#FFFFFF');
}
d.disc(23.5, 29, 17.5, 9.5, shade(DOUGH, -0.14));
d.disc(23.5, 28, 17, 8.8, DOUGH);
d.rect(13, 22, 6, 1, '#FFFFFF');
d.rect(11, 23, 4, 1, '#FFFFFF');
// 表情
for (const x of [15, 29]) {
  d.rect(x, 26, 3, 4, PAL.ink);
  d.set(x, 26, '#FFFFFF');
}
d.rect(10, 31, 4, 2, '#F59A7C');
d.rect(33, 31, 4, 2, '#F59A7C');
d.rows(20, 30, ['K.....K', 'KKKKKKK', '.KRRRK.', '..KKK..'], { K: PAL.ink, R: PAL.red });
d.outline();
art.stamp(d, 0, 0);

// 热气
for (const [x, y] of [[15, 6], [23, 3], [31, 6]] as const) {
  art.rows(x, y, ['.WW', 'WW.', 'WW.', '.WW', '.WW', 'WW.'], { W: '#FFE3A8' });
}

function png(size: number): Buffer {
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      raw.writeUIntBE(art.get(Math.floor((x * N) / size), Math.floor((y * N) / size)), y * (size * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const chunk = (type: string, body: Buffer): Buffer => {
    const b = Buffer.concat([Buffer.from(type), body]);
    const out = Buffer.alloc(b.length + 8);
    out.writeUInt32BE(body.length, 0);
    b.copy(out, 4);
    out.writeUInt32BE(crc32(b), b.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync('release/avatar', { recursive: true });
writeFileSync('release/avatar/头像_144.png', png(144));
writeFileSync('release/avatar/头像_留底_960.png', png(960));
