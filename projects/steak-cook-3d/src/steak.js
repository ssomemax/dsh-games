import * as THREE from 'three';
import { KB, SI } from './generated/physics.js';
import { vfbm } from './noise.js';

// 长度单位：1 = 10 厘米。30 毫米厚的肉高 0.30。
const RX = 0.69;
const RZ = 0.47;
const THETA = 160; // 必须是 4 的倍数：x=0 平面正好落在顶点列上，切开时不用裁剪
const N = SI.N_LAYERS;

// 眼肉轮廓沿用 2D 版的贝塞尔曲线
const RIBEYE = [
  [-0.92, -0.24], [-0.76, -0.96, 0.14, -1.06, 0.78, -0.66], [1.08, -0.3, 1.04, 0.56, 0.48, 0.86],
  [-0.04, 1.02, -0.66, 0.92, -0.92, 0.46], [-1.08, 0.14, -1.04, -0.04, -0.92, -0.24],
];
function outlineRadii() {
  const pts = [];
  let [px, pz] = RIBEYE[0];
  for (const [ax, az, bx, bz, cx, cz] of RIBEYE.slice(1)) {
    for (let i = 0; i < 60; i++) {
      const t = i / 60, u = 1 - t;
      const x = (u * u * u * px + 3 * u * u * t * ax + 3 * u * t * t * bx + t * t * t * cx) * RX;
      const z = (u * u * u * pz + 3 * u * u * t * az + 3 * u * t * t * bz + t * t * t * cz) * RZ;
      pts.push([Math.atan2(z, x), Math.hypot(x, z)]);
    }
    px = cx; pz = cz;
  }
  pts.sort((a, b) => a[0] - b[0]);
  const out = new Float32Array(THETA);
  for (let i = 0; i < THETA; i++) {
    let a = (i / THETA) * Math.PI * 2;
    if (a > Math.PI) a -= Math.PI * 2;
    let k = pts.findIndex((p) => p[0] >= a);
    if (k < 0) k = 0;
    const p1 = pts[k], p0 = pts[(k - 1 + pts.length) % pts.length];
    const span = k === 0 ? p1[0] - p0[0] + Math.PI * 2 : p1[0] - p0[0];
    const d = k === 0 && a > p1[0] ? a - p0[0] : k === 0 ? a - p0[0] + Math.PI * 2 : a - p0[0];
    const r = p0[1] + (p1[1] - p0[1]) * THREE.MathUtils.clamp(d / span, 0, 1);
    out[i] = r * (1 + 0.022 * vfbm(Math.cos(a) * 2.2 + 4, 1.3, Math.sin(a) * 2.2));
  }
  return out;
}

// 剖面：顶面 → 圆角 → 侧壁 → 圆角 → 底面
function profile(H) {
  const b = 0.085, bv = Math.min(0.085, H * 0.36), half = H / 2, p = [];
  const top = 26, bev = 12, side = 14;
  for (let i = 0; i < top; i++) p.push({ q: i / top, inset: 0, y: half });
  for (let i = 0; i <= bev; i++) {
    const a = (i / bev) * Math.PI * 0.5;
    p.push({ q: 1, inset: b * (1 - Math.sin(a)), y: half - bv * (1 - Math.cos(a)) });
  }
  for (let i = 1; i < side; i++) p.push({ q: 1, inset: 0, y: half - bv - (H - 2 * bv) * (i / side) });
  const n = p.length;
  for (let i = bev; i >= 0; i--) {
    const a = (i / bev) * Math.PI * 0.5;
    p.push({ q: 1, inset: b * (1 - Math.sin(a)), y: -half + bv * (1 - Math.cos(a)) });
  }
  for (let i = top - 1; i >= 0; i--) p.push({ q: i / top, inset: 0, y: -half });
  return { rows: p, b, sideStart: n };
}

export function buildSteakGeometry(H) {
  const R = outlineRadii();
  const { rows, b } = profile(H);
  const M = rows.length;
  const pos = new Float32Array(M * THETA * 3);
  const edge = new Float32Array(M * THETA);
  for (let j = 0; j < M; j++) {
    const row = rows[j];
    for (let i = 0; i < THETA; i++) {
      const a = (i / THETA) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      const flat = row.q < 1;
      let r = flat ? (R[i] - b) * row.q : R[i] - row.inset;
      let y = row.y;
      const k = Math.abs(y) / (H / 2);
      if (!flat && row.inset === 0) {
        // 侧壁微微鼓出，带肌束起伏
        const t = 1 - k * k;
        r += 0.018 * t + 0.02 * t * vfbm(c * 5, y * 9, s * 5);
      }
      const x = Math.abs(c * r) < 1e-7 ? 0 : c * r, z = s * r;
      // 顶底面是手切的，不会绝对平
      const lump = vfbm(x * 3.1 + 2, Math.sign(y) * 3, z * 3.1 + 8) * 0.016 + vfbm(x * 11, Math.sign(y) * 7, z * 11) * 0.005;
      if (k > 0.5) y += Math.sign(y) * lump * (k - 0.5) * 2;
      const o = (j * THETA + i) * 3;
      pos[o] = x; pos[o + 1] = y; pos[o + 2] = z;
      edge[j * THETA + i] = flat ? R[i] - r : row.inset;
    }
  }
  const idxPos = [], idxNeg = [];
  for (let j = 0; j < M - 1; j++) {
    for (let i = 0; i < THETA; i++) {
      const i2 = (i + 1) % THETA;
      const a = j * THETA + i, d = j * THETA + i2, e = (j + 1) * THETA + i, f = (j + 1) * THETA + i2;
      const target = i < THETA / 4 || i >= (THETA * 3) / 4 ? idxPos : idxNeg;
      if (rows[j].q > 0) target.push(a, d, e);
      if (rows[j + 1].q > 0) target.push(d, f, e);
    }
  }
  const full = new THREE.BufferGeometry();
  full.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  full.setAttribute('aEdge', new THREE.BufferAttribute(edge, 1));
  full.setIndex([...idxPos, ...idxNeg]);
  full.computeVertexNormals();
  // 圆心处多个顶点重合，直接指定法线
  const nor = full.attributes.normal;
  for (let i = 0; i < THETA; i++) { nor.setXYZ(i, 0, 1, 0); nor.setXYZ((M - 1) * THETA + i, 0, -1, 0); }

  const half = (index) => {
    const g = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'aEdge']) g.setAttribute(k, full.attributes[k]);
    g.setIndex(index);
    return g;
  };

  // 切面：直接用 x=0 那两列顶点围成，和外壳严丝合缝
  const K = 48, q1 = THETA / 4, q3 = (THETA * 3) / 4;
  const cap = (dir) => {
    const cp = [], ce = [], cn = [], ci = [];
    for (let j = 0; j < M; j++) {
      const A = (j * THETA + q3) * 3, B = (j * THETA + q1) * 3;
      for (let k = 0; k <= K; k++) {
        const t = k / K;
        const z = pos[A + 2] + (pos[B + 2] - pos[A + 2]) * t;
        cp.push(0, pos[A + 1] + (pos[B + 1] - pos[A + 1]) * t, z);
        cn.push(dir, 0, 0);
        ce.push(Math.min(z - -R[q3], R[q1] - z));
      }
    }
    for (let j = 0; j < M - 1; j++) for (let k = 0; k < K; k++) {
      const a = j * (K + 1) + k, d = a + 1, e = a + K + 1, f = e + 1;
      if (dir > 0) ci.push(a, d, e, d, f, e); else ci.push(a, e, d, d, e, f);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(cn, 3));
    g.setAttribute('aEdge', new THREE.Float32BufferAttribute(ce, 1));
    g.setIndex(ci);
    return g;
  };
  return { pos: half(idxPos), neg: half(idxNeg), capPos: cap(-1), capNeg: cap(1), H };
}

// 熟度颜色只有一个来源：2D 版引擎里的峰值温度→颜色函数
let rampTex = null;
function donenessRamp() {
  if (rampTex) return rampTex;
  const d = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const c = SI.donenessColorFromPeakTemp(KB, i);
    d.set([c[0], c[1], c[2], 255], i * 4);
  }
  rampTex = new THREE.DataTexture(d, 256, 1, THREE.RGBAFormat);
  rampTex.colorSpace = THREE.SRGBColorSpace;
  rampTex.minFilter = rampTex.magFilter = THREE.LinearFilter;
  rampTex.needsUpdate = true;
  return rampTex;
}

const COMMON = /* glsl */ `
uniform vec4 uL[${N}];      // 每层：峰值温度、当前温度、含水比例、融脂
uniform float uH, uImf, uGloss, uButter, uCap, uPepper;
uniform vec2 uCrust, uChar; // x=本地底面(y-)  y=本地顶面(y+)，0..1
uniform sampler2D uNoise, uRamp;
varying vec3 vP; varying vec3 vN; varying float vEdge;

vec4 layerAt(float t){
  float f=clamp(t,0.,1.)*${N}.-.5; float i=floor(f);
  int a=int(clamp(i,0.,${N - 1}.)), b=int(clamp(i+1.,0.,${N - 1}.));
  return mix(uL[a],uL[b],clamp(f-i,0.,1.));
}
vec2 meatUv(vec3 p){ return p.xz*.62+.5+p.y*vec2(.62,.22); }
// 高频细节按朝向取样，侧壁不会拉丝
vec4 fineAt(vec3 p, vec3 n, float k){
  vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z;
  return texture2D(uNoise,p.zy*k+.31)*w.x+texture2D(uNoise,p.xz*k)*w.y+texture2D(uNoise,p.xy*k+.67)*w.z;
}
// 只有纹理部分的高度；系数由着色点算好传入，邻点复用
float bumpAt(vec3 p, vec3 n, vec4 k){
  return fineAt(p,n,7.).b*k.x+dot(fineAt(p,n,2.6).ba,k.yz)+texture2D(uNoise,meatUv(p)).g*k.w;
}
float seamFat(vec3 p, float wob){
  // 老饕盖与眼心之间的弧形脂肪带，中段鼓成一块脂肪眼
  vec2 q=p.xz-vec2(.07,.42);
  float ang=atan(q.y,q.x);
  float d=abs(length(q*vec2(.92,1.))-.60-.03*sin(p.y*6.)+(wob-.5)*.085);
  float w=.004+.018*exp(-pow((ang+1.95)*3.2,2.))+.016*(wob-.45);
  return 1.-smoothstep(w,w+.014+.012*uCap,d);
}
float rimFat(vec3 p, float edge, float wob){
  float ang=atan(p.z,p.x);
  float span=smoothstep(.5,-.1,abs(ang+1.75)-1.05);
  float w=.040*span*(.55+.9*wob);
  return span*(1.-smoothstep(w,w+.012,edge));
}`;

const SURFACE = /* glsl */ `
  vec3 n0=normalize(vN);
  vec4 nz=texture2D(uNoise,meatUv(vP));
  vec4 fine=fineAt(vP,n0,2.6);
  vec4 micro=fineAt(vP,n0,7.);
  float t=vP.y/uH+.5;
  // 加热前沿本来就不是一条直线，切面上轻微抖动
  float tj=t+(nz.g-.5)*.045*uCap;
  vec4 L=layerAt(tj);
  float topness=smoothstep(.30,.80,abs(n0.y))*smoothstep(.48,.80,abs(t-.5)*2.)*(1.-uCap);
  float isTop=step(0.,n0.y);
  float crustFace=mix(uCrust.x,uCrust.y,isTop), charFace=mix(uChar.x,uChar.y,isTop);

  float fat=max(smoothstep(.80-uImf*1.10,1.06-uImf*.70,nz.r+(micro.b-.5)*.22)*.9, max(seamFat(vP,nz.g),rimFat(vP,vEdge,nz.g)));
  float peak=L.x;
  vec3 lean=texture2D(uRamp,vec2((peak+.5)/256.,.5)).rgb;
  float raw=1.-smoothstep(36.,53.,peak);
  float done=smoothstep(60.,76.,peak);
  // 生肉压暗降艳，熟肉提亮：照着真牛排调，色相仍来自物理温度
  lean=mix(lean,vec3(.205,.030,.026),raw*.72);
  lean=mix(lean,mix(lean*vec3(1.05,.80,.58)+vec3(.018,.008,.002),lean*vec3(1.50,1.16,.86)+vec3(.050,.026,.010),uCap),done);
  // 三到五分熟的粉心带汁，比煮熟的灰肉更亮
  float blush=smoothstep(46.,55.,peak)*(1.-smoothstep(60.,70.,peak));
  lean*=mix(vec3(1.),mix(vec3(.86,.80,.62),vec3(1.20,1.22,.98),uCap),blush);
  lean*=mix(1.,.72+.56*fine.a,.55+.25*uCap);
  lean*=.88+.24*nz.g;
  vec3 fatRaw=vec3(.80,.66,.50), fatHot=vec3(.70,.43,.17);
  float melt=clamp(L.w*1.1,0.,1.);
  vec3 fatCol=mix(fatRaw,fatHot,melt*.75*(1.-uCap*.55));
  // 融掉的细脂会渗进肌束，边界变柔
  float fatVis=fat*mix(1.,.62,melt*(1.-smoothstep(.55,.9,fat)));
  vec3 base=mix(lean,fatCol,fatVis*.92);

  // 焦壳：同一面的总量由物理引擎给，只在面内按焦斑分配快慢
  float edgeBoost=smoothstep(.16,.0,vEdge)*.16;
  float cr=pow(crustFace,.75)*topness;
  float local=clamp(cr*1.27-(1.-nz.g)*.74-(micro.b-.5)*.28+edgeBoost*cr-fat*.10*(1.-cr),0.,1.);
  float brown=smoothstep(.0,.34,local);
  vec3 tan_=vec3(.165,.074,.032), maho=vec3(.088,.028,.010), dark=vec3(.026,.011,.007);
  vec3 crustCol=mix(tan_,maho,smoothstep(.20,.74,local+(fine.b-.5)*.36));
  crustCol=mix(crustCol,dark,smoothstep(.72,1.12,local+(micro.b-.5)*.5)*.72);
  crustCol=mix(crustCol,crustCol*vec3(1.75,1.5,1.15),fat*.55*(1.-local*.6));
  base=mix(base,crustCol,brown*.96);
  float ch=clamp(charFace*topness*1.5-(1.-nz.g)*.42+(micro.b-.5)*.35*charFace,0.,1.);
  base=mix(base,vec3(.011,.0095,.009),smoothstep(0.,.6,ch)*.97);

  // 切面外缘那一圈焦壳，厚度约 1 毫米
  float dTop=uH*.5-vP.y, dBot=uH*.5+vP.y;
  float rimT=uCap*uCrust.y*(1.-smoothstep(.006,.020+.010*nz.g,dTop));
  float rimB=uCap*uCrust.x*(1.-smoothstep(.006,.020+.010*nz.g,dBot));
  base=mix(base,mix(maho,dark,max(rimT*uChar.y,rimB*uChar.x)),clamp(max(rimT,rimB)*1.2,0.,.95));

  // 黑胡椒碎
  float pep=smoothstep(.80,.86,fineAt(vP,n0,4.7).b)*uPepper*topness;
  base=mix(base,vec3(.035,.026,.02),pep*.85);
  diffuseColor.rgb=base;

  float sWet=mix(.35+.65*L.z,1.,uCap);
  float crustiness=brown*topness;
  vec4 bk=vec4(.34-.20*crustiness+ch*1.2,.35+.45*crustiness,.45-.30*crustiness,crustiness*1.9)*mix(1.,.40,uCap);
  vec3 dPx=dFdx(vP), dPy=dFdy(vP);
  float h0=bumpAt(vP,n0,bk);
  vec2 dH=vec2(bumpAt(vP+dPx,n0,bk)-h0,bumpAt(vP+dPy,n0,bk)-h0);
  float bumpRough=0.;
`;

export function createSteakMaterial(noise, { cap = false } = {}) {
  const uniforms = {
    uL: { value: Array.from({ length: N }, () => new THREE.Vector4(4, 4, 1, 0)) },
    uH: { value: 0.3 }, uImf: { value: 0.2 }, uGloss: { value: 0 }, uButter: { value: 0 },
    uCap: { value: cap ? 1 : 0 }, uPepper: { value: 1 },
    uCrust: { value: new THREE.Vector2() }, uChar: { value: new THREE.Vector2() },
    uNoise: { value: noise }, uRamp: { value: donenessRamp() },
  };
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.25, ior: 1.42 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aEdge; varying vec3 vP; varying vec3 vN; varying float vEdge;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position; vN=normal; vEdge=aEdge;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${COMMON}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${SURFACE}`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `
        float roughnessFactor=mix(.50,.80,crustiness);
        roughnessFactor=mix(roughnessFactor,.96,smoothstep(.1,.7,ch));
        roughnessFactor-=.16*uGloss+.10*fat*(1.-crustiness);
        roughnessFactor=clamp(roughnessFactor,.16,1.);`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `
        {
          vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
          float amp=mix(.010,.019,crustiness)+.008*ch;
          vec2 dh=dH*amp;
          vec3 r1=cross(sy,normal), r2=cross(normal,sx);
          float det=dot(sx,r1);
          vec3 g=sign(det)*(dh.x*r1+dh.y*r2);
          vec3 nb=normalize(abs(det)*normal-g);
          // 像素里装不下的起伏不该变成亮点，折算成更粗糙的表面
          bumpRough=clamp((1.-dot(nb,normal))*1.6,0.,.35);
          normal=nb;
        }`)
      .replace('#include <clearcoat_normal_fragment_maps>', 'clearcoatNormal=normalize(mix(clearcoatNormal,normal,.38));')
      .replace('#include <emissivemap_fragment>', /* glsl */ `#include <emissivemap_fragment>
        // 生肉和粉心透光：没有真的次表面散射，用一点暖色自发光代替
        totalEmissiveRadiance+=base*vec3(.10,.03,.025)*(1.-done)*(1.-crustiness);`)
      .replace('#include <lights_physical_fragment>', /* glsl */ `#include <lights_physical_fragment>
        float film=clamp(uGloss*(.55+.9*smoothstep(.35,.7,fine.b))+(1.-crustiness)*.30*sWet,0.,1.);
        film*=1.-.85*smoothstep(.15,.7,ch);
        film=mix(film,.55+.35*smoothstep(.4,.7,nz.g),uCap);
        material.clearcoat=film;
        material.clearcoatRoughness=min(1.,mix(.36,.20,uGloss)+.10*crustiness+bumpRough);
        material.roughness=min(1.,material.roughness+bumpRough);`);
  };
  m.customProgramCacheKey = () => 'steak-v7';
  m.userData.uniforms = uniforms;
  return m;
}

export class Steak {
  constructor(geo, noise) {
    this.H = geo.H;
    this.matSkin = createSteakMaterial(noise);
    this.matCap = createSteakMaterial(noise, { cap: true });
    this.root = new THREE.Group();   // 位置
    this.spin = new THREE.Group();   // 翻面、掀起
    this.root.add(this.spin);
    this.halves = [['pos', 'capPos', 1], ['neg', 'capNeg', -1]].map(([skin, cap, dir]) => {
      const g = new THREE.Group();
      const a = new THREE.Mesh(geo[skin], this.matSkin);
      const b = new THREE.Mesh(geo[cap], this.matCap);
      a.castShadow = a.receiveShadow = true;
      b.receiveShadow = b.castShadow = true;
      b.visible = false;
      g.add(a, b);
      g.userData = { dir, cap: b };
      this.spin.add(g);
      return g;
    });
    this.gloss = 0;
    this.open = 0;
    this.each((u) => { u.uH.value = geo.H; });
  }

  each(fn) { fn(this.matSkin.userData.uniforms); fn(this.matCap.userData.uniforms); }

  // 物理层 0 永远是贴锅面；肉翻过去之后，它对应的是本地坐标的另一面
  sync(state) {
    const flipped = state.sideFlippedParity === 1;
    const bottom = flipped ? 1 : 0;
    this.each((u) => {
      for (let i = 0; i < N; i++) {
        const k = flipped ? N - 1 - i : i;
        const wet = state.WInit[k] > 1e-9 ? Math.min(1, state.W[k] / state.WInit[k]) : 0;
        u.uL.value[i].set(state.maxT[k], state.T[k], wet, state.fatMelted[k]);
      }
      const c = [state.crust[bottom ? 1 : 0] / 100, state.crust[bottom ? 0 : 1] / 100];
      const h = [state.charAmt[bottom ? 1 : 0] / 100, state.charAmt[bottom ? 0 : 1] / 100];
      u.uCrust.value.set(c[0], c[1]);
      u.uChar.value.set(h[0], h[1]);
      u.uImf.value = state.imfPct / 100;
      u.uGloss.value = this.gloss;
    });
    this.spin.scale.y = state.L / state.L0;
    this.spin.position.y = -(this.H / 2) * (1 - this.spin.scale.y); // 缩水变薄后仍贴着锅面和板面
  }

  // 0=完整 1=两半完全翻开，切面朝向镜头
  setOpen(v) {
    this.open = v;
    const e = v * v * (3 - 2 * v);
    const up = Math.cos(this.spin.rotation.x) < 0 ? -1 : 1; // 翻过奇数次时本地上下颠倒，转向要跟着反，切面才朝镜头
    for (const g of this.halves) {
      const { dir, cap } = g.userData;
      cap.visible = v > 0.001;
      g.rotation.set(0, dir * up * e * 1.28, 0);
      g.position.set(dir * (0.02 + e * 0.50), 0, up * (dir > 0 ? e * 0.10 : e * 0.02));
      if (v === 0) g.position.set(0, 0, 0);
    }
  }
}
