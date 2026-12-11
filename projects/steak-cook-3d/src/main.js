import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { bakeNoise } from './noise.js';
import { buildSteakGeometry, Steak } from './steak.js';
import { BOARD, buildKitchen, buildLights, makeEnvironment, STOVE_Y } from './kitchen.js';
import { Particles } from './particles.js';
import { Sizzle } from './audio.js';
import { avgCrust, DT, makeCook, MAX_W, newSim, ORDER_TEXT, RECIPES, runToEnd } from './cook.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const $ = (id) => document.getElementById(id);
const { clamp, lerp, smoothstep, degToRad } = THREE.MathUtils;
const canvas = $('view');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a1512);
scene.environment = makeEnvironment(renderer);
scene.environmentIntensity = 0.75;
const noise = bakeNoise(renderer);
const kit = buildKitchen(scene, noise);
const lights = buildLights(scene);
const fx = new Particles(scene, noise);
const snd = new Sizzle();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

// —— 后期：只有一道移轴虚化，做出微缩模型感 ——
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera));
const tilt = [[1, 0], [0, 1]].map(([x, y]) => {
  const p = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2(x, y) }, uPx: { value: new THREE.Vector2() }, uFocus: { value: new THREE.Vector3(0.5, 0.26, 0.34) }, uAmt: { value: 7 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform vec2 uDir,uPx; uniform vec3 uFocus; uniform float uAmt;
      void main(){ float b=smoothstep(uFocus.y,uFocus.y+uFocus.z,abs(vUv.y-uFocus.x))*uAmt; if(b<.15){ gl_FragColor=texture2D(tDiffuse,vUv); return; }
        vec4 s=vec4(0.); float w=0.; for(int i=-6;i<=6;i++){ float f=float(i)/6.; float k=exp(-f*f*2.6); s+=texture2D(tDiffuse,clamp(vUv+uDir*uPx*f*b,vec2(.001),vec2(.999)))*k; w+=k; } gl_FragColor=s/w; }`,
  });
  composer.addPass(p);
  return p;
});
composer.addPass(new OutputPass());

// —— 机位 ——
const look = { pos: new THREE.Vector3(1, 3, 7), at: new THREE.Vector3(0.6, 0.2, 0), fov: 32 };
const SHOTS = {
  wide: { pos: [1.1, 2.7, 7.6], at: [0.95, 0.25, -0.3], half: 3.5, fov: 34, focus: [0.46, 0.2, 0.4] },
  pan: { pos: [0.22, 3.55, 3.35], at: [0.2, -0.05, 0.16], half: 1.85, fov: 32, focus: [0.48, 0.34, 0.3] },
  board: { pos: [BOARD.x, 2.35, 3.7], at: [BOARD.x, -0.08, 0.2], half: 1.45, fov: 30, focus: [0.48, 0.24, 0.4] },
  cut: { pos: [BOARD.x - 0.12, 1.5, 3.35], at: [BOARD.x - 0.12, 0.0, 0.22], half: 1.28, fov: 30, focus: [0.48, 0.26, 0.4] },
  line: { pos: [-5.4, 1.9, 4.4], at: [-5.4, -0.26, 0.3], half: 2.42, fov: 30, focus: [0.48, 0.26, 0.4] },
  line2: { pos: [-5.4, 3.0, 4.4], at: [-5.4, -0.2, 0.45], half: 1.36, fov: 32, focus: [0.5, 0.5, 0.4] },
};
// 窄屏另给一套构图：上面让出点菜单，下面让出旋钮和按钮
const NARROW = {
  wide: { pos: [0.9, 3.1, 7.8], at: [0.9, 0.35, 0.1], half: 2.1 },
  pan: { pos: [0, 4.1, 4.5], at: [0, -0.1, 0.62], half: 1.62, focus: [0.5, 0.44, 0.3] },
  board: { pos: [BOARD.x, 2.7, 4.1], at: [BOARD.x, 0.25, 0.3], half: 1.2 },
  cut: { pos: [BOARD.x, 2.5, 4.0], at: [BOARD.x, 0.80, 0.25], half: 1.16, focus: [0.3, 0.28, 0.4] },
};
const narrow = () => camera.aspect < 1.2;
let shot = 'wide';
const pointer = new THREE.Vector2();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function cameraStep(dt, snap = false) {
  const s = narrow() && NARROW[shot] ? { ...SHOTS[shot], ...NARROW[shot] } : SHOTS[shot], at = new THREE.Vector3(...s.at), dir = new THREE.Vector3(...s.pos).sub(at);
  const base = dir.length(), tanH = Math.tan(degToRad(s.fov) / 2) * camera.aspect;
  dir.setLength(Math.max(base, s.half / tanH)); // 竖屏自动退后，保证主体放得下
  const pos = at.clone().add(dir);
  if (!reduceMotion) pos.add(new THREE.Vector3(pointer.x * 0.16, -pointer.y * 0.09, 0));
  const k = snap ? 1 : 1 - Math.exp(-dt * 3.4);
  look.pos.lerp(pos, k); look.at.lerp(at, k); look.fov = lerp(look.fov, s.fov, k);
  camera.position.copy(look.pos); camera.lookAt(look.at);
  if (Math.abs(camera.fov - look.fov) > 1e-3) { camera.fov = look.fov; camera.updateProjectionMatrix(); }
  for (const t of tilt) { const f = t.uniforms.uFocus.value; f.x = lerp(f.x, s.focus[0], k); f.y = lerp(f.y, s.focus[1], k); f.z = lerp(f.z, s.focus[2], k); }
}

let dpr = Math.min(devicePixelRatio || 1, 2);
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr); composer.setSize(w, h);
  for (const t of tilt) { t.uniforms.uPx.value.set(1 / (w * dpr), 1 / (h * dpr)); t.uniforms.uAmt.value = h * dpr * 0.0085; }
  camera.aspect = w / h; camera.updateProjectionMatrix();
  // 旋钮：横屏放右侧，竖屏放锅前
  kit.knob.position.set(...(narrow() ? [0, STOVE_Y + 0.02, 2.06] : [1.83, STOVE_Y + 0.02, 1.12]));
  if (mode === 'line') openLineup();
}

// —— 牛排与状态 ——
const geo = buildSteakGeometry(0.3);
const steak = new Steak(geo, noise);
const REST_Y = 0.155;
let mode = 'ready'; // ready | drop | sear | lift | rest | slice | opening | result | line
let sim = newSim();
let acc = 0, speed = 4, modeT = 0, flip = null, peek = 0, peekHeld = false, baste = 0, basteHeld = false, basteT = 0;
let melt = 0, brown = 0, cut = 0, knifeZ = 0, report = null, probeOn = false, auto = null, lineup = null, shake = 0, knobDeg = 0, knobShown = 0, openT = 0;

const powerToDeg = (w) => -135 + (270 * w) / MAX_W;
function setPower(w) { sim.setStovePowerW(w); knobDeg = powerToDeg(sim.state.stovePowerW); }

function setShot(s) { shot = s; }

function reset() {
  clearLineup();
  kit.group.visible = true;
  sim = newSim();
  acc = 0; flip = null; peek = baste = basteT = melt = brown = cut = openT = 0; peekHeld = basteHeld = false; report = null; auto = null;
  steak.gloss = 0.05; steak.setOpen(0); steak.sync(sim.state);
  steak.root.rotation.set(0, 0, 0); steak.spin.rotation.set(0, 0, 0);
  scene.add(steak.root);
  steak.root.position.set(BOARD.x, BOARD.y + REST_Y, BOARD.z);
  kit.herbs.visible = kit.pat.visible = false; kit.juice.material.opacity = 0;
  for (const t of Object.values(kit.tools)) t.visible = false;
  fx.clear();
  setPower(1500); knobShown = knobDeg;
  $('t-result').hidden = true; $('t-time').hidden = true;
  mode = 'ready'; modeT = 0; setShot('wide'); ui();
}

function go(m) { mode = m; modeT = 0; ui(); }

function dropIn() { snd.unlock(); go('drop'); setShot('pan'); }
function doFlip() {
  if (mode !== 'sear' || flip) return;
  flip = { t: 0, swapped: false, from: steak.spin.rotation.x }; peekHeld = false;
  snd.burst(0.2, 3000, 0.25);
}
function doButter() {
  if (mode !== 'sear' || sim.state.butterAdded) return;
  sim.addButter(); kit.pat.visible = true; kit.pat.position.set(-0.72, 0.07, 0.62); kit.pat.rotation.y = 0.5;
  snd.thud(150, 0.2, 0.08); snd.burst(0.7, 1800, 0.3); ui();
}
function doHerbs() {
  if (mode !== 'sear' || sim.state.aromaticsAdded) return;
  for (const k of ['garlic', 'thyme', 'rosemary']) sim.setAromatic(k, true);
  kit.herbs.visible = true; snd.burst(0.9, 5200, 0.35); ui();
}
function doPull() { if (mode !== 'sear') return; basteHeld = peekHeld = false; sim.startRest(); snd.burst(0.4, 2500, 0.2); go('lift'); setShot('board'); }
function doSlice() { if (mode === 'rest') { go('slice'); setShot('cut'); } else if (mode === 'slice') { auto = auto || { knife: true }; auto.knife = true; } }

function finishCut() {
  const early = !sim.state.restPeakReached && sim.state.restTime < 150;
  report = sim.evaluateResult(early);
  kit.juice.userData.max = early ? 0.85 : 0.4;
  kit.juice.scale.setScalar(0.25);
  snd.thud(70, 0.5, 0.12); shake = 0.5;
  go('opening');
}

function showResult() {
  const r = report, box = $('t-result');
  box.innerHTML = `<div class="stamp">${r.stamp}</div><dl>${[['总分', r.total], ['实际', r.doneness.name_zh], ...r.dims.map((d) => [d.label, d.score])].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p class="roast">${r.roast}</p>`;
  box.hidden = false; $('t-time').hidden = true;
  go('result');
}

// —— 四块对照：同一套物理煎出来的四种结果，先猜再揭晓 ——
function openLineup() {
  clearLineup();
  const defs = [['生', null], [RECIPES.mediumRare.label, RECIPES.mediumRare], [RECIPES.medium.label, RECIPES.medium], [RECIPES.burnt.label, RECIPES.burnt]];
  for (let i = defs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [defs[i], defs[j]] = [defs[j], defs[i]]; }
  const g = new THREE.Group();
  const wide = !narrow();
  lineup = { group: g, items: [], shown: false };
  defs.forEach(([label, recipe], i) => {
    const { sim: s } = runToEnd(recipe);
    const st = new Steak(geo, noise);
    st.gloss = recipe ? (recipe.careless ? 0.05 : 0.6) : 0.05;
    st.sync(s.state); st.setOpen(1);
    const x = wide ? (i - 1.5) * 1.1 : (i % 2 ? 1 : -1) * 0.62, z = wide ? 0.5 : i < 2 ? -0.2 : 1.0;
    st.halves[1].visible = false; st.halves[0].position.set(0, 0, 0);
    st.root.rotation.y = (1.5 - i) * (wide ? 0.07 : 0);
    st.root.position.set(x, STOVE_Y + 0.16 + REST_Y, z);
    g.add(st.root);
    const core = (s.state.maxT[9] + s.state.maxT[10]) / 2;
    lineup.items.push({ label: recipe && !recipe.careless ? s.getDonenessInfo(core).name_zh : label, st, core });
  });
  const b = new THREE.Mesh(new RoundedBoxGeometry(wide ? 4.75 : 2.75, 0.14, wide ? 1.35 : 2.7, 4, 0.05), kit.board.material);
  b.position.set(0, STOVE_Y + 0.085, wide ? 0.2 : 0.2); b.castShadow = b.receiveShadow = true; g.add(b);
  g.position.x = -5.4;
  scene.add(g);
  lights.rig.position.x = -5.4;
  go('line'); setShot(wide ? 'line' : 'line2'); cameraStep(0, true);
}
function clearLineup() {
  if (!lineup) return;
  scene.remove(lineup.group); lineup = null; lights.rig.position.x = 0; $('labels').innerHTML = '';
}
function reveal() { lineup.shown = true; ui(); }

// —— 界面 ——
$('t-cut').textContent = ORDER_TEXT.cut; $('t-size').textContent = ORDER_TEXT.size; $('t-want').textContent = ORDER_TEXT.want;
const HINTS = {
  ready: '锅已经热了', sear: '拖动旋钮调火。看侧面和底面的颜色，决定什么时候翻',
  rest: '肉在回温，等一会儿再切', slice: '按住刀，上下拉', line: '哪块是生的、三分熟、五分熟、焦糊？',
};
function ui() {
  const s = sim.state, B = [];
  if (mode === 'ready') B.push(['下锅', dropIn, 'main'], ['四块对照', openLineup]);
  if (mode === 'sear') {
    B.push(['翻面', doFlip, 'main']);
    if (!s.butterAdded) B.push(['黄油', doButter]); else B.push(['按住淋油', null, 'hold-baste']);
    if (!s.aromaticsAdded) B.push(['香料', doHerbs]);
    B.push(['按住掀起', null, 'hold-peek'], ['起锅', doPull]);
  }
  if (mode === 'rest') B.push(['现在切', doSlice, 'main']);
  if (mode === 'slice') B.push(['切开', doSlice, 'main']);
  if (mode === 'result') B.push(['再煎一块', reset, 'main'], ['四块对照', openLineup]);
  if (mode === 'line') { if (!lineup.shown) B.push(['揭晓', reveal, 'main'], ['换个顺序', openLineup]); else B.push(['再猜一次', openLineup, 'main']); B.push(['回灶台', reset]); }
  const box = $('actions'); box.innerHTML = '';
  for (const [label, fn, cls = ''] of B) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.className = cls;
    if (cls.startsWith('hold')) {
      const set = (v) => { if (cls === 'hold-baste') basteHeld = v; else peekHeld = v; b.classList.toggle('held', v); };
      b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); set(true); };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => set(false);
      b.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true); } };
      b.onkeyup = b.onblur = () => set(false);
    } else b.onclick = fn;
    box.append(b);
  }
  $('hint').textContent = mode === 'line' && lineup.shown ? '' : HINTS[mode] || '';
  $('ticket').hidden = $('rail').hidden = mode === 'line';
  $('speed').hidden = !['sear', 'rest'].includes(mode);
}
$('speed').onclick = () => { speed = speed === 1 ? 4 : speed === 4 ? 12 : 1; $('speed').textContent = speed === 1 ? '原速' : `${speed} 倍速`; };
$('probe').onclick = () => { probeOn = !probeOn; $('probe').setAttribute('aria-pressed', probeOn); $('probe-read').hidden = !probeOn; };
$('sound').onclick = () => { snd.unlock(); $('sound').setAttribute('aria-pressed', !snd.toggle()); };

// —— 输入 ——
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let drag = null;
const knobAngle = (e) => { const p = kit.knob.getWorldPosition(new THREE.Vector3()).project(camera); return Math.atan2(e.clientX - ((p.x + 1) / 2) * innerWidth, -(e.clientY - ((1 - p.y) / 2) * innerHeight)); };
canvas.addEventListener('pointerdown', (e) => {
  snd.unlock();
  ndc.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
  ray.setFromCamera(ndc, camera);
  if (mode === 'sear' && ray.intersectObject(kit.knob.userData.hit).length) drag = { kind: 'knob', a: knobAngle(e) };
  else if (mode === 'sear' && ray.intersectObject(steak.root, true).length) drag = { kind: 'meat', y: e.clientY };
  else if (mode === 'slice') drag = { kind: 'knife', y: e.clientY };
  if (drag) canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  if (!drag) return;
  if (drag.kind === 'knob') {
    const a = knobAngle(e); let d = a - drag.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    drag.a = a;
    const deg = clamp(knobDeg + THREE.MathUtils.radToDeg(d), -135, 135);
    if (Math.floor((deg + 135) / 33.75) !== Math.floor((knobDeg + 135) / 33.75)) snd.burst(0.02, 2600, 0.18);
    sim.setStovePowerW(((deg + 135) / 270) * MAX_W); knobDeg = deg;
  } else if (drag.kind === 'meat' && drag.y - e.clientY > 46) { doFlip(); drag = null; } else if (drag.kind === 'knife') {
    const dy = e.clientY - drag.y; drag.y = e.clientY;
    knifeZ = clamp(knifeZ + dy * 0.006, -0.5, 0.5);
    if (cut < 1) { const before = cut; cut = Math.min(1, cut + Math.abs(dy) * 0.0021); if (Math.floor(before * 14) !== Math.floor(cut * 14)) snd.burst(0.07, 1400 + Math.random() * 600, 0.12); }
  }
});
const endDrag = () => { drag = null; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('wheel', (e) => { if (mode === 'sear') setPower(clamp(sim.state.stovePowerW - Math.sign(e.deltaY) * 130, 0, MAX_W)); }, { passive: true });
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
  const k = e.key.toLowerCase();
  if (mode === 'sear') {
    if (k === ' ') { e.preventDefault(); if (!e.repeat) doFlip(); }
    if (k === 'arrowright') setPower(clamp(sim.state.stovePowerW + 105, 0, MAX_W));
    if (k === 'arrowleft') setPower(clamp(sim.state.stovePowerW - 105, 0, MAX_W));
    if (k === 'b' && !e.repeat) { if (sim.state.butterAdded) basteHeld = true; else doButter(); }
    if (k === 'v') peekHeld = true;
  }
});
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (k === 'b') basteHeld = false; if (k === 'v') peekHeld = false; });
addEventListener('blur', () => { basteHeld = peekHeld = false; drag = null; });
addEventListener('resize', resize);

// —— 每帧 ——
const tmp = new THREE.Vector3();
// 示范打法走和玩家一样的入口，动画、声音、旋钮都跟着动
function autoHands() {
  return { state: sim.state, getCoreTemp: sim.getCoreTemp, flip: doFlip, setStovePowerW: setPower, addButter: doButter, setAromatic: doHerbs, triggerBaste: () => { basteHeld = true; } };
}
function physics(dt) {
  if (mode !== 'sear' && mode !== 'rest' && mode !== 'lift') return;
  const rate = mode === 'sear' ? speed : speed === 1 ? 1 : 15;
  acc += dt * rate;
  let n = 0;
  while (acc >= DT && n++ < 60) {
    if (auto?.act && mode === 'sear') { if (auto.act(autoHands())) { doPull(); break; } }
    if (baste > 0.6 && mode === 'sear') sim.triggerBaste(0.3);
    sim.step(); acc -= DT;
    if (mode === 'rest' && sim.state.restPeakReached) { doSlice(); break; }
  }
  if (acc > DT * 4) acc = 0;
}

function animateSteak(dt) {
  const s = sim.state, r = steak.root;
  if (mode === 'drop') {
    const t = clamp(modeT / 0.95, 0, 1), e = t * t * (3 - 2 * t);
    r.position.set(lerp(BOARD.x, 0, e), lerp(BOARD.y + REST_Y, REST_Y, e) + Math.sin(Math.PI * t) * 1.15, lerp(BOARD.z, 0, e));
    if (t >= 1) { kit.panPivot.attach(r); r.position.set(0, REST_Y, 0); r.rotation.set(0, 0, 0); snd.land(); shake = 1; for (let i = 0; i < 26; i++) splat(); go('sear'); $('t-time').hidden = false; }
  }
  if (flip) {
    flip.t += dt / 0.62;
    const t = Math.min(1, flip.t), e = t * t * (3 - 2 * t);
    if (!flip.swapped && t > 0.5) { flip.swapped = true; if (!flip.silent) sim.flip(); steak.gloss = Math.max(steak.gloss, 0.5); }
    steak.spin.rotation.x = flip.from - Math.PI * e;
    r.position.y = REST_Y + Math.sin(Math.PI * t) * 0.62;
    if (t >= 1) { flip = null; r.position.y = REST_Y; shake = 0.8; snd.land(); for (let i = 0; i < 18; i++) splat(); }
  }
  // 掀起：以远端为轴，把贴锅面亮给镜头看
  peek = lerp(peek, peekHeld && mode === 'sear' && !flip ? 1 : 0, 1 - Math.exp(-dt * 11));
  if (mode === 'sear') {
    const a = peek * 2.0; // 转过竖直，底面才正对 45 度俯视的镜头
    r.rotation.x = -a;
    if (!flip) { r.position.y = REST_Y + Math.sin(Math.min(a, 1.57)) * 0.46; r.position.z = -peek * 0.22; }
  }
  if (mode === 'lift') {
    if (r.parent !== scene) { scene.attach(r); r.userData.from = r.position.clone(); r.rotation.set(0, 0, 0); }
    const t = clamp(modeT / 1.0, 0, 1), e = t * t * (3 - 2 * t), f = r.userData.from;
    r.position.set(lerp(f.x, BOARD.x, e), lerp(f.y, BOARD.y + REST_Y, e) + Math.sin(Math.PI * t) * 1.0, lerp(f.z, BOARD.z, e));
    if (t >= 1) { snd.thud(110, 0.3); go('rest'); }
  }
  if (mode === 'slice') {
    if (auto?.knife && cut < 1) { cut = Math.min(1, cut + dt * 1.5); knifeZ = Math.sin(modeT * 11) * 0.34; }
    if (cut >= 1) finishCut();
  }
  if (mode === 'opening') {
    openT = Math.min(1, openT + dt / 1.1); steak.setOpen(openT);
    kit.juice.material.opacity = openT * (kit.juice.userData.max || 0.3);
    kit.juice.scale.set(lerp(0.2, 0.62, openT), 1, lerp(0.10, 0.30, openT));
    if (openT >= 1 && modeT > 1.5) showResult();
  }
  if (s.searTime > 0 && mode === 'sear') steak.gloss = lerp(steak.gloss, baste > 0.6 ? 1 : 0.42, 1 - Math.exp(-dt * (baste > 0.6 ? 2.2 : 0.12)));
  if (mode === 'rest') steak.gloss = lerp(steak.gloss, 0.42, 1 - Math.exp(-dt * 0.3));
}

function splat() {
  const a = Math.random() * 6.283;
  steak.root.getWorldPosition(tmp);
  fx.emit(2, tmp.x + Math.cos(a) * 0.68, 0.06, tmp.z + Math.sin(a) * 0.48);
}

function animateTools(dt) {
  const { spoon, tongs, knife } = kit.tools;
  // 淋油：锅朝身前倾，黄油聚到锅边再舀起来
  baste = lerp(baste, basteHeld && mode === 'sear' && sim.state.butterAdded && !flip ? 1 : 0, 1 - Math.exp(-dt * 6));
  const tiltA = baste * 0.24;
  kit.panPivot.rotation.x = tiltA + Math.sin(performance.now() * 0.06) * shake * 0.008;
  kit.panPivot.position.y = Math.sin(tiltA) * 1.25 + shake * 0.015 * Math.sin(performance.now() * 0.09);
  kit.fluid.u.uTilt.value.set(0, baste * 0.42);
  shake = Math.max(0, shake - dt * 4);
  spoon.visible = baste > 0.08;
  if (spoon.visible) {
    basteT += dt * 1.55;
    const c = basteT % 1, dip = new THREE.Vector3(0.18, -0.10, 1.06), up = new THREE.Vector3(0.10, 0.80, 0.18);
    const k = c < 0.42 ? smoothstep(c, 0.08, 0.42) : 1 - smoothstep(c, 0.72, 1);
    spoon.position.lerpVectors(dip, up, k); spoon.position.y += (1 - baste) * 0.8;
    const pour = smoothstep(c, 0.42, 0.52) * (1 - smoothstep(c, 0.72, 0.8));
    spoon.rotation.set(-pour * 0.95, -0.45, 0.06);
    spoon.userData.load.visible = c > 0.12 && c < 0.64;
    spoon.userData.load.material.color.setRGB(lerp(0.50, 0.24, brown), lerp(0.27, 0.085, brown), lerp(0.045, 0.015, brown));
    if (pour > 0.4 && baste > 0.6) for (let i = 0; i < 2; i++) fx.emit(2, spoon.position.x + (Math.random() - 0.5) * 0.34, spoon.position.y - 0.08, spoon.position.z - 0.12, { drip: true });
  }
  // 夹子：翻面和掀起时出现
  const tk = flip ? Math.sin(Math.PI * Math.min(1, flip.t)) : peek;
  tongs.visible = tk > 0.04 || mode === 'lift' || (mode === 'drop' && modeT < 0.9);
  if (tongs.visible) {
    steak.root.getWorldPosition(tmp);
    if (flip || mode === 'drop' || mode === 'lift') tongs.position.set(tmp.x + 0.52, tmp.y + 0.02, tmp.z + 0.08);
    else tongs.position.set(tmp.x + 0.56, tmp.y + 0.12 * peek, tmp.z - 0.02);
    tongs.rotation.set(0, -0.6, flip ? 0.1 : 0.18);
    for (const a of tongs.children) a.rotation.y = a.userData.d * -(flip || mode !== 'sear' ? 0.02 : 0.05);
  }
  knife.visible = mode === 'slice' || (mode === 'opening' && modeT < 0.5);
  if (knife.visible) {
    const lift = mode === 'opening' ? modeT * 3 : 0;
    knife.position.set(BOARD.x, BOARD.y + lerp(0.42, 0.02, cut) + lift, BOARD.z + 0.95 + knifeZ * 0.5);
    knife.rotation.set(0, Math.PI / 2, 0.10 * (1 - cut));
  }
  knobShown = lerp(knobShown, knobDeg, 1 - Math.exp(-dt * 18));
  kit.knob.userData.cap.rotation.y = -degToRad(knobShown);
}

let emitT = 0;
function atmosphere(dt, time) {
  const s = sim.state, cooking = mode === 'sear', contact = cooking && !flip && peek < 0.3;
  const wet = s.WInit[0] > 0 ? clamp(s.W[0] / s.WInit[0], 0, 1) : 0;
  const heat = contact ? clamp((s.panTemp - 95) / 115, 0, 1) : 0;
  if (cooking && s.butterAdded) {
    melt = Math.min(1, melt + dt * speed * clamp((s.panTemp - 60) / 900, 0.02, 0.2));
    brown = clamp(brown + dt * speed * clamp((s.panTemp - 118) / 1400, 0, 0.06), 0, 1);
  }
  const left = 1 - smoothstep(melt, 0, 0.9);
  kit.pat.visible = s.butterAdded && left > 0.03 && (cooking || mode === 'lift');
  kit.pat.scale.set(0.5 + 0.5 * left, Math.max(0.05, left), 0.5 + 0.5 * left); kit.pat.position.y = 0.02 + 0.055 * left;
  const f = kit.fluid.u;
  f.uTime.value = time; f.uHeat.value = lerp(f.uHeat.value, cooking ? clamp((s.panTemp - 92) / 80, 0, 1) * (contact ? 1 : 0.5) : 0, 0.1);
  f.uButter.value = melt; f.uBrown.value = brown; f.uBurn.value = clamp(s.butterBurnScore / 70, 0, 1);
  f.uMeat.value.set(steak.root.position.x, steak.root.position.z, 0, 0); f.uMeat.value.z = contact ? 1 : 0;

  const power = ['ready', 'drop', 'sear'].includes(mode) ? s.stovePowerW / MAX_W : 0;
  const fm = kit.flames.userData.mat.uniforms;
  fm.uTime.value = time; fm.uPower.value = lerp(fm.uPower.value, power, 1 - Math.exp(-dt * 7));
  kit.glow.material.opacity = fm.uPower.value * 0.26 * (0.92 + 0.08 * Math.sin(time * 19));

  emitT += dt;
  if (emitT > 0.05) {
    emitT = 0;
    const R = () => (Math.random() - 0.5);
    if (contact && Math.random() < heat * (0.30 + 0.7 * wet)) fx.emit(0, R() * 1.35, 0.12, R() * 0.95, { alpha: 0.45 + 0.5 * wet });
    if (contact && Math.random() < heat * 0.55) splat();
    if (cooking && s.oilSmoking && Math.random() < 0.55) fx.emit(1, R() * 1.8, 0.05, R() * 1.8, { alpha: clamp((s.panTemp - 195) / 45, 0.3, 1.3) });
    if (mode === 'rest' && Math.random() < 0.1) fx.emit(0, BOARD.x + R() * 0.9, BOARD.y + 0.3, BOARD.z + R() * 0.6, { alpha: 0.4 });
    if ((mode === 'opening' || mode === 'result') && Math.random() < 0.12) fx.emit(0, BOARD.x + R() * 1.4, BOARD.y + 0.3, BOARD.z + 0.2, { alpha: 0.35 });
    if (mode === 'ready' && Math.random() < 0.12) fx.emit(0, R() * 1.4, 0.05, R() * 1.4, { alpha: 0.35 });
  }
  snd.update(heat, wet, cooking && s.butterAdded ? melt * clamp((s.panTemp - 95) / 50, 0, 1) : 0, fm.uPower.value, dt);
}

function hud() {
  const s = sim.state;
  if (mode === 'sear' || mode === 'rest') {
    const t = Math.floor(mode === 'sear' ? s.searTime : s.restTime);
    $('t-time').textContent = `${mode === 'sear' ? '已煎' : '已醒'} ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  }
  if (probeOn) $('probe-read').innerHTML = `锅 ${Math.round(s.panTemp)}℃<br>肉心 ${sim.getCoreTemp().toFixed(1)}℃`;
  if (lineup) {
    const box = $('labels');
    if (lineup.shown && !box.childElementCount) for (const it of lineup.items) { const e = document.createElement('span'); e.textContent = it.label === '生' ? '生' : `${it.label} ${it.core.toFixed(0)}℃`; box.append(e); it.el = e; }
    for (const it of lineup.items) if (it.el) { it.st.root.getWorldPosition(tmp); tmp.z += narrow() ? 0.4 : 0.85; tmp.y -= 0.12; tmp.project(camera); it.el.style.left = `${((tmp.x + 1) / 2) * innerWidth}px`; it.el.style.top = `${((1 - tmp.y) / 2) * innerHeight}px`; }
  }
}

const perf = { frames: 0, t: 0, fps: 0, worst: 0, log: [] };
const showFps = new URLSearchParams(location.search).has('fps');
$('fps').hidden = !showFps;
let last = performance.now(), slow = 0, fast = 0;
function tick(now) {
  const raw = (now - last) / 1000; last = now;
  if (!perf.manual) { update(clamp(raw, 0.001, 0.05), now / 1000); composer.render(); }
  perf.frames++; perf.t += raw; perf.worst = Math.max(perf.worst, raw);
  if (perf.t >= 1) {
    perf.fps = perf.frames / perf.t; perf.log.push([Math.round(perf.fps), Math.round(perf.worst * 1000)]); if (perf.log.length > 120) perf.log.shift();
    if (showFps) $('fps').textContent = `${perf.fps.toFixed(0)} 帧 最慢 ${(perf.worst * 1000).toFixed(0)} 毫秒 ${renderer.domElement.width}×${renderer.domElement.height}`;
    // 连续掉帧就降渲染分辨率，不降玩法
    slow = perf.fps < 50 && document.visibilityState === 'visible' ? slow + 1 : 0;
    fast = perf.fps > 90 ? fast + 1 : 0;
    const full = Math.min(devicePixelRatio || 1, 2);
    if (slow >= 3 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.82); slow = 0; resize(); }
    else if (fast >= 4 && dpr < full) { dpr = Math.min(full, dpr / 0.82); fast = 0; resize(); }
    perf.frames = perf.t = perf.worst = 0;
  }
  requestAnimationFrame(tick);
}
function update(dt, time) {
  modeT += dt;
  physics(dt); animateSteak(dt); animateTools(dt); atmosphere(dt, time);
  steak.sync(sim.state);
  fx.update(dt, renderer.domElement.height / (2 * Math.tan(degToRad(camera.fov) / 2)));
  cameraStep(dt); hud();
}

resize();
reset();
cameraStep(0, true);
// 预热：把藏着的东西全亮一遍，着色器在后台编译完再开场，下锅那一下就不卡
async function boot() {
  const hidden = [];
  scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
  renderer.setRenderTarget(composer.readBuffer);
  const t0 = performance.now();
  // 个别显卡驱动不回报编译进度，最多等 8 秒就直接开场
  await Promise.race([renderer.compileAsync(scene, camera), new Promise((r) => setTimeout(r, 8000))]);
  renderer.setRenderTarget(null);
  composer.render(0.016);
  for (const o of hidden) o.visible = false;
  perf.bootMs = Math.round(performance.now() - t0);
  $('boot').remove();
  last = performance.now();
  requestAnimationFrame(tick);
}
boot();

// 自动验证入口：照示范打法推进到指定时刻，画面与物理保持一致
window.__spike = {
  perf, dropIn, doFlip, doButter, doHerbs, doPull, doSlice, openLineup, reveal, reset, setPower,
  state: () => ({ mode, shot, seconds: +sim.state.searTime.toFixed(1), pan: +sim.state.panTemp.toFixed(1), core: +sim.getCoreTemp().toFixed(1), crust: [...sim.state.crust].map((v) => +v.toFixed(0)), char: [...sim.state.charAmt].map((v) => +v.toFixed(0)), flips: sim.state.flipCount, total: report?.total, stamp: report?.stamp, dpr, calls: renderer.info.render.calls }),
  hold: (what, v) => { if (what === 'peek') peekHeld = v; else basteHeld = v; },
  lineup: () => lineup?.items.map((i) => [i.label, +i.core.toFixed(1)]),
  autoCook: (name = 'mediumRare') => { auto = { act: makeCook(RECIPES[name]), knife: true }; },
  // 直接跳到煎了 sec 秒的样子
  jump(sec, name = 'mediumRare') {
    reset(); kit.panPivot.attach(steak.root); steak.root.position.set(0, REST_Y, 0);
    const act = makeCook(RECIPES[name]);
    while (sim.state.searTime < sec && !act(sim)) sim.step();
    steak.spin.rotation.x = -Math.PI * sim.state.flipCount;
    if (sim.state.butterAdded) { melt = 1; brown = 0.45; steak.gloss = 0.9; } else steak.gloss = 0.4;
    kit.herbs.visible = sim.state.aromaticsAdded; knobDeg = powerToDeg(sim.state.stovePowerW);
    go('sear'); setShot('pan'); cameraStep(0, true); $('t-time').hidden = false;
    return this.state();
  },
  avgCrust: () => avgCrust(sim.state),
  // 窗口隐藏时浏览器会限速：改为手动按 1/60 秒推进，操作照样走真实输入
  advance(sec) {
    perf.manual = true;
    const t0 = performance.now(), n = Math.round(sec * 60);
    for (let i = 0; i < n; i++) update(1 / 60, (perf.clock = (perf.clock || 0) + 1 / 60));
    const cpu = (performance.now() - t0) / n;
    composer.render();
    return { ...this.state(), cpuMsPerFrame: +cpu.toFixed(2) };
  },
  // 渲染 n 帧并强制显卡完成，返回每帧毫秒
  gpuMs(n = 20) {
    const gl = renderer.getContext(), px = new Uint8Array(4), sync = () => { renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    composer.render(0.016); sync();
    const t = performance.now(); for (let i = 0; i < n; i++) { composer.render(0.016); sync(); }
    return +((performance.now() - t) / n).toFixed(2);
  },
  setDpr(v) { dpr = v; slow = fast = -1e9; resize(); },
};
