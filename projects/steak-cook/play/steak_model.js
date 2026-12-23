/* ============================================================================
 * 牛排模型：按部位生成轮廓、肌肉分区、脂肪与表面起伏，再打光上色成像素
 *   buildTop    几何与材质，只跟部位、油花、尺寸有关，算一次
 *   shadeTop    按焦壳、焦糊、湿润程度上色，焦壳变化时重算
 *   shadeSlab   切面，以及西冷立煎时的侧立断面
 * 纯计算，不碰画布；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var TAU2 = Math.PI * 2;

/* ---------- 噪声 ---------- */
var LAT = (function () {
  var t = new Float32Array(65536);
  var s = 20261223;
  for (var i = 0; i < t.length; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    t[i] = (s >>> 8) / 0x7fffff;
  }
  return t;
})();

function noise(x, y) {
  var xi = Math.floor(x);
  var yi = Math.floor(y);
  var fx = x - xi;
  var fy = y - yi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  var x0 = xi & 255;
  var x1 = (xi + 1) & 255;
  var y0 = (yi & 255) << 8;
  var y1 = ((yi + 1) & 255) << 8;
  var a = LAT[y0 + x0];
  var c = LAT[y1 + x0];
  a += (LAT[y0 + x1] - a) * fx;
  c += (LAT[y1 + x1] - c) * fx;
  return a + (c - a) * fy;
}

function fbm(x, y) {
  return noise(x, y) * 0.55 + noise(x * 2.1 + 31, y * 2.1 + 17) * 0.29 + noise(x * 4.3 + 7, y * 4.3 + 53) * 0.16;
}

function sat(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function step(a, b, v) { v = sat((v - a) / (b - a)); return v * v * (3 - 2 * v); }
function mix(a, b, t) { return a + (b - a) * t; }

/* ---------- 轮廓 ----------
 * 归一化坐标：u = x / rx，v = y / ry，y 向下。控制点照各部位横切肉排的外形取 */
var OUTLINES = {
  // 眼肉：上方老饕盖肉鼓起，右侧肉尾处内凹
  ribeye: [[-0.99, 0.06], [-0.95, -0.40], [-0.66, -0.80], [-0.18, -0.98], [0.30, -0.95], [0.68, -0.78], [0.93, -0.46], [0.90, -0.12], [1.03, 0.20], [0.90, 0.62], [0.50, 0.90], [0.02, 0.92], [-0.46, 0.88], [-0.84, 0.56]],
  // 西冷：上缘平直带脂肪帽，一头厚一头收尖
  striploin: [[-1.08, 0.16], [-0.98, -0.22], [-0.60, -0.58], [-0.06, -0.72], [0.48, -0.78], [0.90, -0.70], [1.06, -0.32], [1.03, 0.20], [0.84, 0.62], [0.42, 0.82], [-0.06, 0.74], [-0.50, 0.62], [-0.90, 0.44]],
  // 菲力：近圆，边上有侧链肉的小凹口
  filet_mignon: [[-0.66, 0.06], [-0.63, -0.46], [-0.36, -0.88], [0.04, -0.98], [0.42, -0.86], [0.66, -0.46], [0.70, 0.06], [0.60, 0.56], [0.30, 0.92], [-0.08, 0.97], [-0.34, 0.80], [-0.54, 0.58]],
  // 板腱：扁长，两头略钝
  flat_iron: [[-1.10, 0.08], [-0.96, -0.34], [-0.48, -0.58], [0.10, -0.68], [0.60, -0.62], [0.99, -0.40], [1.11, 0.00], [1.00, 0.38], [0.58, 0.58], [0.08, 0.68], [-0.46, 0.62], [-0.94, 0.44]]
};

// 主肌纤维的走向。切开页的「逆纹」刀线与它垂直，改这里要连 getSliceGuideCoords 一起改
var FIBER_ANG = 0.40;

var ANG_N = 720;
var polarCache = {};

// 闭合 Catmull-Rom 曲线转成「角度 → 半径」表
function polar(cutId) {
  if (polarCache[cutId]) return polarCache[cutId];
  var p = OUTLINES[cutId] || OUTLINES.ribeye;
  var n = p.length;
  var tab = new Float32Array(ANG_N);
  var prevA = null;
  var prevR = 0;
  for (var i = 0; i < n; i++) {
    var a = p[(i + n - 1) % n];
    var b = p[i];
    var c = p[(i + 1) % n];
    var d = p[(i + 2) % n];
    for (var k = 0; k <= 64; k++) {
      var t = k / 64;
      var t2 = t * t;
      var t3 = t2 * t;
      var x = 0.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3);
      var y = 0.5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3);
      var ang = Math.atan2(y, x) / TAU2 * ANG_N;
      if (ang < 0) ang += ANG_N;
      var r = Math.sqrt(x * x + y * y);
      if (prevA !== null) {
        var da = ang - prevA;
        if (da > ANG_N / 2) da -= ANG_N;
        if (da < -ANG_N / 2) da += ANG_N;
        var m = Math.max(1, Math.ceil(Math.abs(da)));
        for (var j = 0; j <= m; j++) {
          var idx = Math.round(prevA + da * j / m);
          tab[((idx % ANG_N) + ANG_N) % ANG_N] = mix(prevR, r, j / m);
        }
      }
      prevA = ang;
      prevR = r;
    }
  }
  polarCache[cutId] = tab;
  return tab;
}

function radiusAt(tab, ang) {
  var f = ang / TAU2 * ANG_N;
  if (f < 0) f += ANG_N;
  var i = Math.floor(f);
  return mix(tab[i % ANG_N], tab[(i + 1) % ANG_N], f - i);
}

// 给投影、裁剪用的轮廓路径
function tracePath(g, cutId, rx, ry) {
  var tab = polar(cutId);
  g.beginPath();
  for (var i = 0; i < ANG_N; i += 10) {
    var a = i / ANG_N * TAU2;
    var x = Math.cos(a) * tab[i] * rx;
    var y = Math.sin(a) * tab[i] * ry;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
}

/* ---------- 油花 ----------
 * 脂肪长在肌束之间，所以按细胞边界来算：把肉切成沿纤维拉长的肌束，
 * 脂肪填在束与束的缝里，宽窄随位置变化，窄到一定程度就断开 */
var cellId = 0;

function cellGap(x, y) {
  var xi = Math.floor(x);
  var yi = Math.floor(y);
  var d1 = 9;
  var d2 = 9;
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      var cx = (xi + i) & 255;
      var cy = (yi + j) & 255;
      var n = (cy << 8) + cx;
      var dx = xi + i + 0.12 + LAT[n] * 0.76 - x;
      var dy = yi + j + 0.12 + LAT[(n + 19937) & 65535] * 0.76 - y;
      var d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; cellId = LAT[(n + 4099) & 65535]; }
      else if (d < d2) d2 = d;
    }
  }
  return Math.sqrt(d2) - Math.sqrt(d1);
}

function marbling(x, y, grain, imf, seed) {
  var wx = fbm(x * 2.6 + seed, y * 2.6 + 9) - 0.5;
  var wy = fbm(x * 2.6 + 71, y * 2.6 + seed) - 0.5;
  var px = x + wx * 0.30 + (noise(x * 13, y * 13 + seed) - 0.5) * 0.035;
  var py = y + wy * 0.30 + (noise(x * 13 + 80, y * 13) - 0.5) * 0.035;
  var cs = Math.cos(grain);
  var sn = Math.sin(grain);
  var a = px * cs + py * sn;
  var b = -px * sn + py * cs;
  var rich = sat((imf - 4) / 27);
  var patch = step(0.28, 0.72, fbm(x * 1.5 + seed * 3, y * 1.5 + 40));
  // 粗脉：大肌束之间，断断续续
  var w1 = mix(0.10, 0.34, rich) * mix(0.15, 1.35, patch) * mix(-0.30, 1.75, noise(a * 3.1 + 90, b * 5.0 + seed * 5));
  var v = 0;
  if (w1 > 0.03) v = (1 - step(w1 * 0.3, w1, cellGap(a * 2.3 + seed, b * 4.6))) * step(0.03, 0.14, w1);
  // 细丝：小肌束之间，越肥越密
  var w2 = mix(0.10, 0.42, rich) * mix(0.35, 1.2, patch) * mix(-0.55, 1.6, noise(a * 6.0 + 20, b * 9.0 + seed));
  if (w2 > 0.04) v = Math.max(v, (1 - step(w2 * 0.1, w2, cellGap(a * 6.2 + 7, b * 13 + seed))) * mix(0.55, 0.88, rich) * step(0.04, 0.24, w2));
  return v;
}

/* ---------- 顶面几何与材质 ---------- */
// 逐行推进，好让慢机型分到几帧里算完；step 每次算一行，返回是否算完
function runRows(job, ms, now) {
  var t0 = now ? now() : 0;
  while (!job.done) {
    job.row(job.next);
    job.next++;
    if (job.next >= job.rows) {
      if (job.finish) job.finish();
      job.done = true;
    } else if (now && now() - t0 >= ms) break;
  }
  return job.done;
}

function stepTop(job, ms, now) { return runRows(job, ms, now); }
function stepSlab(job, ms, now) { return runRows(job, ms, now); }

function buildTop(cutId, imf, w, h, rx, ry, depth) {
  var job = startTop(cutId, imf, w, h, rx, ry, depth);
  runRows(job);
  return job.model;
}

function startTop(cutId, imf, w, h, rx, ry, depth) {
  var tab = polar(cutId);
  var n = w * h;
  var m = {
    w: w, h: h, depth: depth,
    kind: new Uint8Array(n),        // 0 空 | 1 顶面 | 2 侧面
    alpha: new Uint8Array(n),
    fat: new Float32Array(n),
    tone: new Float32Array(n),      // 肉色深浅
    light: new Float32Array(n),     // 大起伏受光
    rough: new Float32Array(n),     // 焦壳颗粒受光
    gloss: new Float32Array(n),
    sear: new Float32Array(n),      // 局部焦化快慢
    sideV: new Float32Array(n)
  };
  var H = new Float32Array(n);
  var G = new Float32Array(n);
  var cx = w / 2;
  var cy = (h - depth) / 2;
  var aspect = rx / ry;
  var px = 1 / ry;
  var seed = cutId === 'ribeye' ? 11 : (cutId === 'striploin' ? 23 : (cutId === 'filet_mignon' ? 37 : 53));

  function row(j) {
    for (var i = 0; i < w; i++) {
      var k = j * w + i;
      var u = (i + 0.5 - cx) / rx;
      var v = (j + 0.5 - cy) / ry;
      var ang = Math.atan2(v, u);
      var rho = Math.sqrt(u * u + v * v);
      var x = u * aspect;
      var y = v;
      var R = radiusAt(tab, ang) * (1 + (noise(x * 5 + seed, y * 5) - 0.5) * 0.030);
      if (rho > R + px * 2) continue;
      // 归一化空间换算成画面上的离边距离（以 ry 为 1）
      var ex = Math.cos(ang) * aspect;
      var ey = Math.sin(ang);
      var e = (R - rho) * Math.sqrt(ex * ex + ey * ey);
      var cover = sat(e / px + 0.5);
      if (cover <= 0) continue;
      m.kind[k] = 1;
      m.alpha[k] = Math.round(cover * 255);

      var wob = fbm(x * 2.6 + seed, y * 2.6 + 3) - 0.5;
      var fat = 0;
      var crease = 0;
      var grain = FIBER_ANG;
      var rim = 0;

      if (cutId === 'ribeye') {
        // 眼心、老饕盖肉、副肌，中间由脂肪缝隔开
        var eu = (u - 0.10) / 0.80;
        var ev = (v - 0.20) / 0.62;
        var eye = Math.sqrt(eu * eu + ev * ev) + wob * 0.20;
        var inCap = eye > 1;
        grain = inCap ? Math.atan2(ev, eu * aspect) + 1.45 : FIBER_ANG;
        var seamW = 0.030 + 0.075 * step(0.35, 0.75, noise(x * 2.2 + 5, y * 2.2 + 60)) + 0.05 * step(0.45, 0.75, u);
        var seamOn = step(0.50, 0.20, v) + step(-0.55, -0.75, u);
        var seam = (1 - step(seamW * 0.55, seamW, Math.abs(eye - 1.0))) * sat(seamOn);
        // 眼肉标志性的脂肪核，三块肌肉交汇处
        var kx = (u + 0.42 + wob * 0.2) / 0.17;
        var ky = (v + 0.30 + wob * 0.3) / 0.15;
        var kernel = 1 - step(0.62, 1.0, Math.sqrt(kx * kx + ky * ky));
        fat = Math.max(seam, kernel);
        crease = Math.exp(-Math.pow((eye - 1.0 - seamW) / 0.03, 2)) * 0.7 * sat(seamOn);
        rim = 0.050 + 0.060 * step(0.2, 0.8, noise(ang * 2.2 + 9, 4)) + 0.085 * step(0.55, 0.95, u) * step(-0.25, 0.15, v);
      } else if (cutId === 'striploin') {
        // 整条上缘脂肪帽，贴肉一侧有一条筋膜
        var capT = (0.215 + wob * 0.10) * step(-1.05, -0.55, u) * step(0.12, -0.18, v);
        rim = Math.max(0.018, capT);
        crease = capT > 0.05 ? Math.exp(-Math.pow((e - capT - 0.022) / 0.014, 2)) * 0.55 : 0;
        fat = capT > 0.05 ? Math.exp(-Math.pow((e - capT - 0.055) / 0.013, 2)) * 0.55 * step(0.35, 0.6, noise(x * 3, 8)) : 0;
      } else if (cutId === 'filet_mignon') {
        var chain = Math.abs((u + 0.40) * 0.86 + (v - 0.52) * -0.42 + wob * 0.16);
        var chainOn = step(-0.02, -0.18, u) * step(0.16, 0.38, v);
        fat = (1 - step(0.012, 0.030, chain)) * chainOn * 0.85;
        crease = Math.exp(-Math.pow((chain - 0.035) / 0.022, 2)) * chainOn * 0.8;
        rim = 0.012;
      } else {
        // 板腱：中间一条筋贯穿，油花像羽毛向两侧斜出
        var mid = v - 0.03 - 0.05 * Math.sin(u * 3.1) - wob * 0.05;
        grain = FIBER_ANG + (mid < 0 ? -0.22 : 0.22);
        var band = 0.026 + 0.018 * noise(x * 2.4, 2);
        fat = 1 - step(band * 0.6, band, Math.abs(mid));
        crease = Math.exp(-Math.pow((Math.abs(mid) - band - 0.02) / 0.018, 2)) * 0.6;
        rim = 0.014 + 0.030 * step(0.55, 0.8, noise(ang * 2.4 + 3, 7));
      }
      rim *= 0.72 + 0.7 * noise(x * 7 + 2, y * 7 + seed);
      var rimF = 1 - step(rim * 0.78, rim + px * 1.5, e);
      var isCut = cutId === 'filet_mignon' ? imf * 0.55 : imf;
      var marb = marbling(x, y, grain, isCut, seed);
      fat = sat(Math.max(fat, rimF, marb * (1 - crease)));
      m.fat[k] = fat;

      var ca = Math.cos(grain);
      var sa = Math.sin(grain);
      var ga = x * ca + y * sa;
      var gb = -x * sa + y * ca;
      var fiber = noise(ga * 5 + seed, gb * 34) * 0.6 + noise(ga * 9, gb * 62 + seed) * 0.4;
      var lump = fbm(x * 3.4 + 20, y * 3.4 + seed);
      m.tone[k] = (fiber - 0.5) * 0.55 + (lump - 0.5) * 0.9 - crease * 0.55;
      m.sear[k] = sat(0.5 + (fbm(x * 3.6 + 60, y * 3.6 + 12) - 0.5) * 1.5 + (noise(ga * 8, gb * 22 + 9) - 0.5) * 0.30 - crease * 0.25 + fat * 0.06);

      var dome = 1 - Math.exp(-e * 11);
      H[k] = dome * 0.115 + (lump - 0.5) * 0.085 + (fiber - 0.5) * 0.010 + fat * 0.012 - crease * 0.030;
      G[k] = (fbm(x * 8, y * 8 + 5) - 0.5) * 0.034 + (noise(ga * 9 + 3, gb * 26) - 0.5) * 0.010 + (noise(x * 34, y * 34) - 0.5) * 0.004;
    }
  }

  function finish() {
    // 由高度求受光：光从左上来
    var q = ry * 0.5;
    for (var jj = 1; jj < h - 1; jj++) {
      for (var ii = 1; ii < w - 1; ii++) {
        var c = jj * w + ii;
        if (m.kind[c] !== 1) continue;
        var h0 = H[c];
        var hl = m.kind[c - 1] ? H[c - 1] : h0 - 0.02;
        var hr = m.kind[c + 1] ? H[c + 1] : h0 - 0.02;
        var ht = m.kind[c - w] ? H[c - w] : h0 - 0.02;
        var hb = m.kind[c + w] ? H[c + w] : h0 - 0.02;
        var dx = (hr - hl) * q;
        var dy = (hb - ht) * q;
        var len = Math.sqrt(dx * dx + dy * dy + 1);
        m.light[c] = (0.42 * dx + 0.55 * dy + 0.72) / len;
        var gx = (m.kind[c + 1] && m.kind[c - 1]) ? (G[c + 1] - G[c - 1]) * q : 0;
        var gy = (m.kind[c + w] && m.kind[c - w]) ? (G[c + w] - G[c - w]) * q : 0;
        m.rough[c] = 0.42 * gx + 0.55 * gy;
        var sx = dx + gx * 0.55;
        var sy = dy + gy * 0.55;
        var sl = Math.sqrt(sx * sx + sy * sy + 1);
        m.gloss[c] = Math.pow(sat((0.24 * sx + 0.32 * sy + 0.915) / sl), 90);
      }
    }

    // 厚度侧面：每列从顶面下缘往下拉一段，脂肪与肉的分界顺着延伸
    for (var col = 0; col < w; col++) {
      var bottom = -1;
      for (var row = h - 1; row >= 0; row--) {
        if (m.kind[row * w + col] === 1 && m.alpha[row * w + col] > 127) { bottom = row; break; }
      }
      if (bottom < 0) continue;
      var src = Math.max(0, bottom - 2) * w + col;
      var x2 = (col - cx) / ry;
      for (var s = 1; s <= depth + 1; s++) {
        var kk = (bottom + s) * w + col;
        if (kk >= n) break;
        var sv = s / depth;
        m.kind[kk] = 2;
        m.alpha[kk] = s > depth ? 110 : 255;
        m.sideV[kk] = sat(sv);
        var bend = (noise(x2 * 3 + seed, sv * 1.4) - 0.5) * 0.10;
        var srcFat = (m.fat[src - 3] + m.fat[src + 4] + m.fat[src - 9] + m.fat[src + 10] + m.fat[src - 16] + m.fat[src + 17]) / 6;
        m.fat[kk] = Math.max(srcFat * step(1.30, 0.70, sv + bend * 4), marbling(x2 + bend, sv * depth / ry + 6, 0.25, imf * 0.6, seed + 3) * 0.7);
        m.tone[kk] = (fbm(x2 * 5 + bend * 3, sv * 1.1 + seed) - 0.5) * 1.3 + (noise(x2 * 16 + sv * 2.5, sv * 4) - 0.5) * 0.22;
        m.sear[kk] = noise(x2 * 9, sv * 3 + 20);
      }
    }
  }

  return { model: m, rows: h, next: 0, done: false, row: row, finish: finish };
}

var FAT_STOPS = [[0, 250, 230, 208], [18, 246, 218, 178], [45, 232, 176, 104], [75, 190, 116, 54], [100, 122, 66, 32]];

function fatColor(c, out) {
  for (var i = 1; i < FAT_STOPS.length; i++) {
    if (c <= FAT_STOPS[i][0] || i === FAT_STOPS.length - 1) {
      var a = FAT_STOPS[i - 1];
      var b = FAT_STOPS[i];
      var t = sat((c - a[0]) / (b[0] - a[0]));
      out[0] = mix(a[1], b[1], t);
      out[1] = mix(a[2], b[2], t);
      out[2] = mix(a[3], b[3], t);
      return;
    }
  }
}

/* ---------- 顶面上色 ----------
 * o.meatLut  Float32Array(101*3)，焦壳 0–100 对应的肉色，由物理引擎的配色函数生成
 * o.crust / o.charAmt 0–100，o.wet 0–1，o.butter，o.dry，o.fibers，o.fatExtra（脂肪额外煎香程度） */
function shadeTop(m, o, data) {
  var lut = o.meatLut;
  var fc = [0, 0, 0];
  var fr = [0, 0, 0];
  var cooked = sat(o.crust / 22);
  var rough = 0.30 + sat(o.crust / 45) * 1.15;
  var gloss = o.butter ? 0.62 : mix(o.dry ? 0.05 : 0.34, 0.24, cooked) + o.wet * 0.45;
  var fiberAmp = o.fibers ? 1.5 : 1;
  for (var k = 0, p = 0; k < m.kind.length; k++, p += 4) {
    var kind = m.kind[k];
    if (!kind) { data[p + 3] = 0; continue; }
    var tone = m.tone[k] * fiberAmp;
    var fat = m.fat[k];
    var local = o.crust * mix(mix(0.42, 0.82, sat(o.crust / 85)), 1.40, m.sear[k]);
    var r;
    var g;
    var b;
    var L;
    if (kind === 1) {
      local = local < 0 ? 0 : (local > 100 ? 100 : local);
      var li = Math.round(local) * 3;
      var shade = 1 + tone * mix(0.42, 0.26, cooked);
      r = lut[li] * shade;
      g = lut[li + 1] * shade * (1 + tone * 0.10);
      b = lut[li + 2] * shade * (1 + tone * 0.10);
      fatColor(Math.min(100, local * 0.82 + (o.fatExtra || 0)), fr);
      var fs = 1 + tone * 0.12;
      // 越细的油花越透出底下的肉色
      var fa = fat * mix(0.94, mix(0.76, 0.46, sat(o.crust / 90)), cooked);
      r = mix(r, fr[0] * fs, fa);
      g = mix(g, fr[1] * fs, fa);
      b = mix(b, fr[2] * fs, fa);
      // 焦化重的地方转成深褐，凸起处先焦，凹处留着肉汁的红褐
      var deep = step(26, 92, local) * mix(0.62, 0.34, fat);
      r *= 1 - deep * 0.36;
      g *= 1 - deep * 0.40;
      b *= 1 - deep * 0.48;
      if (o.charAmt > 4) {
        var ch = sat(o.charAmt / 80 * mix(0.3, 1.9, m.sear[k]));
        r = mix(r, 30, ch);
        g = mix(g, 18, ch);
        b = mix(b, 18, ch);
      }
      L = 0.36 + m.light[k] * 0.90 + m.rough[k] * rough;
      var sp = m.gloss[k] * gloss * 150;
      r = r * L + sp;
      g = g * L + sp * 0.93;
      b = b * L + sp * 0.82;
    } else {
      // 侧面：上下两条焦边，中间是熟成灰褐到粉红的肉
      var sv = m.sideV[k];
      var edge = Math.max(step(0.30, 0.0, sv), step(0.72, 1.0, sv));
      var c2 = Math.min(100, o.crust * mix(0.10, 0.95, edge) * mix(0.7, 1.3, m.sear[k]));
      var l2 = Math.round(c2) * 3;
      r = lut[l2];
      g = lut[l2 + 1];
      b = lut[l2 + 2];
      var gray = cooked * 0.62 * (1 - edge);
      r = mix(r, 164, gray);
      g = mix(g, 104, gray);
      b = mix(b, 84, gray);
      fatColor(c2 * 0.8 + (o.fatExtra || 0) * 0.5, fc);
      r = mix(r, fc[0], fat * 0.85);
      g = mix(g, fc[1], fat * 0.85);
      b = mix(b, fc[2], fat * 0.85);
      if (o.charAmt > 4) {
        var c3 = sat(o.charAmt / 90) * edge;
        r = mix(r, 30, c3);
        g = mix(g, 18, c3);
        b = mix(b, 18, c3);
      }
      L = (0.84 - 0.34 * sv) * (1 + tone * 0.34);
      r *= L * 1.02;
      g *= L * 0.93;
      b *= L * 0.92;
    }
    data[p] = r;
    data[p + 1] = g;
    data[p + 2] = b;
    data[p + 3] = m.alpha[k];
  }
}

/* ---------- 切面 ----------
 * o.layers  自上而下每层的 [r,g,b]；o.crust 0–100；o.imf；o.capEnd 一端留脂肪；
 * o.capBottom 0–1 底部脂肪帽占比（西冷立煎），o.capRgb 脂肪帽颜色 */
function shadeSlab(w, h, o, data) {
  runRows(startSlab(w, h, o, data));
}

function startSlab(w, h, o, data) {
  var hw = w / 2;
  var hh = h / 2;
  var asp = hw / hh;
  var N = o.layers.length;
  var pxs = 1 / hh;
  var seed = o.seed || 5;
  var crustT = o.capBottom ? 0.05 : mix(0.035, 0.085, sat(o.crust / 80));
  var cr = mix(170, 74, sat(o.crust / 85));
  var cg = mix(104, 36, sat(o.crust / 85));
  var cb = mix(66, 22, sat(o.crust / 85));
  var fc = [0, 0, 0];

  function thick(x) {
    // 上下表面各自起伏，两端收圆；真肉受热后中段微鼓、边角不对称
    var a = Math.abs(x) / asp;
    var side = x < 0 ? 0.80 : 0.86;
    var end = a > side ? Math.sqrt(Math.max(0, 1 - Math.pow((a - side) / (1 - side), 2.3))) : 1;
    return end;
  }
  function field(i, j) {
    var x = (i + 0.5 - hw) / hh;
    var y = (j + 0.5 - hh) / hh;
    var t = thick(x);
    var top = -(0.86 + (fbm(x * 1.3 + seed, 2) - 0.5) * 0.20) * t;
    var bot = (0.84 + (fbm(x * 1.5 + 40, seed) - 0.5) * 0.18) * t;
    return [x, y, top, bot];
  }

  function row(j) {
    for (var i = 0; i < w; i++) {
      var p = (j * w + i) * 4;
      var f = field(i, j);
      var x = f[0];
      var y = f[1];
      var top = f[2];
      var bot = f[3];
      var endE = (asp - Math.abs(x)) * 0.9;
      var e = Math.min(y - top, bot - y, endE);
      var cover = sat(e / pxs + 0.5);
      if (cover <= 0) { data[p + 3] = 0; continue; }

      var wob = fbm(x * 2.2 + seed, y * 2.2 + 11) - 0.5;
      var d = sat((y - top) / Math.max(0.001, bot - top) + wob * 0.045);
      // 两端也受热，颜色向表层靠
      var endHeat = step(0.34, 0.0, endE + wob * 0.12) * 0.42;
      d = d < 0.5 ? mix(d, 0.06, endHeat) : mix(d, 0.94, endHeat);
      var lf = d * (N - 1);
      var l0 = Math.floor(lf);
      var l1 = Math.min(N - 1, l0 + 1);
      var A = o.layers[l0];
      var B = o.layers[l1];
      var lt = lf - l0;
      var r = mix(A[0], B[0], lt);
      var g = mix(A[1], B[1], lt);
      var b = mix(A[2], B[2], lt);

      // 肌束断面：斜向的束状纹，束间略深
      var ga = x * 0.86 + y * 0.50;
      var gb = -x * 0.50 + y * 0.86;
      var bundle = noise(ga * 3.2 + wob * 2, gb * 12 + seed);
      var fine = noise(ga * 8, gb * 38 + 4);
      var gap = 1 - step(0.02, 0.15, Math.abs(2 * noise(ga * 2.2 + 50, gb * 8.5 + wob * 3) - 1));
      var tone = 1 + (bundle - 0.5) * 0.26 + (fine - 0.5) * 0.20 - gap * 0.13;
      // 熟成灰褐的层偏暖一点，红肉层不动
      var warm = sat(1 - (r - g) / 60);
      r *= tone * (1 + warm * 0.10);
      g *= tone * (1 + warm * 0.01);
      b *= tone * (1 - warm * 0.12);

      var fat = marbling(x * 0.95, y * 0.95, 0.52, o.imf * 0.34, seed + 8) * 0.64;
      if (o.capEnd) {
        var capE = 0.17 + wob * 0.16;
        fat = Math.max(fat, (1 - step(capE * 0.85, capE + 0.02, asp - x)));
      }
      var inCap = 0;
      if (o.capBottom) {
        var line = bot - (bot - top) * (o.capBottom + wob * 0.12);
        inCap = step(line - 0.03, line + 0.03, y);
      }
      // 油花随熟度化开，颜色偏透
      var hot = 1 - Math.abs(d - 0.5) * 2;
      fatColor(mix(34, 6, hot), fc);
      r = mix(r, fc[0], fat * 0.86);
      g = mix(g, fc[1], fat * 0.86);
      b = mix(b, fc[2], fat * 0.86);
      if (inCap > 0) {
        var ct = 1 + (fbm(x * 5, y * 7) - 0.5) * 0.30;
        r = mix(r, o.capRgb[0] * ct, inCap);
        g = mix(g, o.capRgb[1] * ct, inCap);
        b = mix(b, o.capRgb[2] * ct, inCap);
      }

      // 焦壳：厚薄不匀，外黑内金黄
      var ct2 = crustT * mix(0.55, 1.55, fbm(x * 5 + 3, (y > 0 ? 9 : 2) + y));
      var cz = 1 - step(ct2 * 0.65, ct2 * 1.35, e);
      if (cz > 0) {
        var grit = mix(0.70, 1.34, fbm(x * 11, y * 11));
        var inner = step(0, 1, e / (ct2 * 1.2));
        r = mix(r, mix(cr, cr * 1.55 + 18, inner) * grit, cz);
        g = mix(g, mix(cg, cg * 1.55 + 14, inner) * grit, cz);
        b = mix(b, mix(cb, cb * 1.30 + 6, inner) * grit, cz);
      }

      // 焦壳往里几毫米的过渡：由褐到灰，不是一刀切
      var sub = (1 - step(ct2, ct2 * 3.4, e)) * 0.42 * (1 - cz);
      r = mix(r, 138, sub);
      g = mix(g, 88, sub);
      b = mix(b, 66, sub);

      // 切面湿润的反光，零散成片
      var wet = step(0.60, 0.80, fbm(ga * 2.0 + 12, gb * 6.5 + seed)) * step(0.10, 0.30, e);
      var glint = step(0.70, 0.86, noise(ga * 9 + 30, gb * 24)) * wet;
      var L = 1.06 - (y * 0.10) - step(0.10, 0.0, e) * 0.10;
      r = r * L + glint * 52 + wet * 9;
      g = g * L + glint * 44 + wet * 5;
      b = b * L + glint * 38 + wet * 4;

      data[p] = r;
      data[p + 1] = g;
      data[p + 2] = b;
      data[p + 3] = cover * 255;
    }
  }

  return { rows: h, next: 0, done: false, row: row };
}

module.exports = { FIBER_ANG: FIBER_ANG, buildTop: buildTop, startTop: startTop, stepTop: stepTop, startSlab: startSlab, stepSlab: stepSlab, shadeTop: shadeTop, shadeSlab: shadeSlab, tracePath: tracePath };
