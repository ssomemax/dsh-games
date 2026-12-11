import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const PAL = {
  tile: 0x1f5a4e, iron: 0x141416, walnut: 0x6a3d22, brass: 0xc08a35, tallow: 0xf1e3c6, linen: 0xd9cdb8,
};
export const BOARD = new THREE.Vector3(3.5, -0.22, 0.25);
export const STOVE_Y = -0.4;

const std = (o) => new THREE.MeshStandardMaterial(o);

// 反射环境：暗室里几块柔光，油面和瓷砖的高光全靠它
export function makeEnvironment(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x0b0d0c);
  const panel = (w, h, color, k, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m);
  };
  panel(5, 3, 0xffc98a, 13, [2.5, 6, -5]);
  panel(2.2, 6, 0xffe2bd, 5, [7, 3, 1]);
  panel(6, 2.2, 0x9fc4d8, 2.2, [-7, 4, 2]);
  panel(9, 5, 0x3a2a1c, 1.0, [0, 2, 8]);
  panel(16, 16, 0x2a1b10, 0.7, [0, -5, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(s, 0.035).texture;
  pm.dispose();
  return t;
}

export function addBump(mat, noise, { scale = 1, amp = 0.01, ch = 'b', rough = 0 } = {}) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uNoise = { value: noise };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP; varying vec3 vON;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position; vON=normal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uNoise; varying vec3 vOP; varying vec3 vON;
        float tri(vec3 p){ vec3 w=pow(abs(normalize(vON)),vec3(4.)); w/=w.x+w.y+w.z;
          return texture2D(uNoise,p.zy).${ch}*w.x+texture2D(uNoise,p.xz).${ch}*w.y+texture2D(uNoise,p.xy).${ch}*w.z; }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float nB=tri(vOP*${scale.toFixed(3)}); roughnessFactor=clamp(roughnessFactor+(nB-.5)*${rough.toFixed(3)},.05,1.);`)
      .replace('#include <normal_fragment_maps>', `{
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec2 dh=vec2(dFdx(nB),dFdy(nB))*${amp.toFixed(4)};
        vec3 r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2)); }`);
  };
  mat.customProgramCacheKey = () => `bump-${scale}-${amp}-${ch}-${rough}`;
  return mat;
}

function woodMaterial(noise, color, scale = 1) {
  const m = std({ color, roughness: 0.58 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uNoise = { value: noise };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; varying vec3 vOP;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 wu=vec2(vOP.x*.16+vOP.y*.4, vOP.z*.55)*${scale.toFixed(2)};
        float gr=texture2D(uNoise,wu*vec2(.35,1.)+.2).a, big=texture2D(uNoise,wu*vec2(.18,.5)).g;
        float ring=abs(sin((vOP.z*3.1+big*2.6+vOP.x*.12)*${(5 * scale).toFixed(2)}));
        diffuseColor.rgb*=mix(.50,1.22,gr)*mix(.72,1.08,smoothstep(.05,.7,ring));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(.50+(1.-gr)*.35,.2,1.);');
  };
  m.customProgramCacheKey = () => `wood-${scale}`;
  return m;
}

function lathe(points, seg = 72) {
  return new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}

function buildPan(noise) {
  const g = new THREE.Group();
  const iron = addBump(std({ color: PAL.iron, roughness: 0.44, metalness: 0.5 }), noise, { scale: 1.5, amp: 0.0022, rough: 0.16 });
  const prof = [];
  prof.push([0, 0], [1.08, 0]);
  for (let i = 1; i <= 8; i++) { const a = (i / 8) * 1.12; prof.push([1.08 + Math.sin(a) * 0.15, (1 - Math.cos(a)) * 0.15]); }
  prof.push([1.40, 0.40], [1.425, 0.425], [1.47, 0.425], [1.485, 0.40], [1.30, 0.02], [1.25, -0.045], [1.18, -0.07], [0, -0.07]);
  const body = new THREE.Mesh(lathe(prof, 112), iron);
  body.castShadow = body.receiveShadow = true;
  g.add(body);

  const sh = new THREE.Shape();
  sh.moveTo(-0.15, 0); sh.bezierCurveTo(-0.12, 0.4, -0.13, 0.9, -0.17, 1.28);
  sh.bezierCurveTo(-0.17, 1.52, 0.17, 1.52, 0.17, 1.28); sh.bezierCurveTo(0.13, 0.9, 0.12, 0.4, 0.15, 0);
  const hole = new THREE.Path();
  hole.absellipse(0, 1.26, 0.065, 0.13, 0, Math.PI * 2, true);
  sh.holes.push(hole);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 20 });
  hg.rotateX(Math.PI / 2);
  const handle = new THREE.Mesh(hg, iron);
  handle.position.set(0, 0.40, 1.36);
  handle.rotation.x = -0.10;
  handle.castShadow = true;
  const arm = new THREE.Group();
  arm.add(handle);
  arm.rotation.y = -0.86; // 把手朝左前方，给旋钮和砧板让位
  g.add(arm);

  const hs = new THREE.Shape();
  hs.moveTo(-0.26, 0); hs.quadraticCurveTo(-0.2, 0.22, 0, 0.22); hs.quadraticCurveTo(0.2, 0.22, 0.26, 0);
  const helper = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), iron);
  helper.geometry.rotateX(Math.PI / 2);
  helper.position.set(0, 0.41, 1.42);
  helper.castShadow = true;
  const arm2 = new THREE.Group();
  arm2.add(helper); arm2.rotation.y = -0.86 + Math.PI;
  g.add(arm2);
  g.userData.iron = iron;
  return g;
}

// 锅底的油与黄油：一张贴着锅底的薄膜
export function buildFluid(noise) {
  const u = {
    uTime: { value: 0 }, uHeat: { value: 0 }, uButter: { value: 0 }, uBrown: { value: 0 }, uBurn: { value: 0 },
    uTilt: { value: new THREE.Vector2() }, uMeat: { value: new THREE.Vector4(0, 0, 0, 0) }, uNoise: { value: noise },
  };
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, roughness: 0.06, metalness: 0, ior: 1.47, depthWrite: false, premultipliedAlpha: true, envMapIntensity: 0.5 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vOP; uniform float uTime,uHeat,uButter,uBrown,uBurn; uniform vec2 uTilt; uniform vec4 uMeat; uniform sampler2D uNoise;
        vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
        // 一层会生灭的气泡，返回 (圆顶高度, 边缘亮环)
        vec2 bubbles(vec2 p,float rate){
          vec2 i=floor(p), f=fract(p); vec2 o=vec2(0.);
          for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
            vec2 c=vec2(float(x),float(y)); vec2 r=h2(i+c);
            float life=fract(uTime*rate*(.6+.8*r.x)+r.y*7.); vec2 jit=h2(i+c+floor(uTime*rate*(.6+.8*r.x)+r.y*7.)*1.7);
            float rad=(.12+.34*jit.x)*smoothstep(0.,.35,life)*step(life,.93);
            float d=length(c+.15+.7*jit-f);
            float k=smoothstep(rad,rad*.2,d);
            if(k>o.x) o.x=k;
            o.y=max(o.y,smoothstep(rad*.62,rad*.9,d)*(1.-smoothstep(rad*.9,rad*1.06,d)));
          }
          return o; }`)
      .replace('#include <color_fragment>', `
        vec2 q=vOP.xz; float wob=texture2D(uNoise,q*.23+vec2(uTime*.006,0.)).g;
        float slosh=length(uTilt);
        float pool=length(q-uTilt*1.15)+(wob-.5)*.30;
        float R=mix(1.16,.74,clamp(slosh*1.6,0.,1.));
        float film=1.-smoothstep(R-.16,R,pool);
        // 薄油会挂成一条条，不是整片
        float legs=smoothstep(.34,.60,texture2D(uNoise,q*.20+3.).g);
        film*=mix(.45+.55*legs,1.,clamp(uButter+slosh,0.,1.));
        vec2 mq=(q-uMeat.xy)/vec2(.70,.48);
        float near=uMeat.z*(1.-smoothstep(1.0,1.34,length(mq)));
        float act=clamp(uHeat*(near*1.25+uButter*.42*smoothstep(.35,.65,wob)),0.,1.);
        vec2 b1=bubbles(q*11.,1.5), b2=bubbles(q*24.+9.,2.3);
        float dome=max(b1.x*step(.35,act),b2.x*.6)*act, ringB=max(b1.y*step(.35,act),b2.y*.8)*act;
        vec3 oilC=vec3(.40,.27,.075);
        vec3 butC=mix(vec3(.44,.27,.055),vec3(.20,.085,.016),uBrown);
        butC=mix(butC,vec3(.020,.012,.008),uBurn);
        vec3 foam=mix(vec3(.95,.82,.52),vec3(.56,.31,.11),uBrown); foam=mix(foam,vec3(.07,.045,.03),uBurn);
        // 泡沫聚成一团团：肉边最多，锅中间是清亮的黄油
        float clump=texture2D(uNoise,q*.55+vec2(uTime*.010,uTime*.007)).g, fz=texture2D(uNoise,q*2.1-vec2(uTime*.03,0.)).b;
        float deep=smoothstep(0.,.62,R-pool);
        float foamA=uButter*(1.-uBurn*.5)*smoothstep(.50,.74,clump*.72+near*.34+(1.-smoothstep(.0,.16,abs(pool-R+.12)))*.20)*(.45+.75*fz)*clamp(uHeat*1.3,0.,1.);
        float rings=ringB*(.35+.65*near);
        diffuseColor.rgb=mix(mix(oilC,butC,uButter),foam,clamp(foamA*.95+rings*.45,0.,.95));
        diffuseColor.a=film*clamp(mix(.16,.15+.17*deep,uButter)+slosh*.42*uButter*deep+rings*.30+foamA*.75+uBurn*.35,0.,.95);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(.09+.10*uButter+.55*foamA+.18*rings,.06,.9);')
      .replace('#include <normal_fragment_maps>', `{
        float rip=texture2D(uNoise,q*.5+vec2(uTime*.02*uHeat,-uTime*.013)).g*.7+texture2D(uNoise,q*.95-vec2(uTime*.05*uHeat,0.)).g*.3;
        float hF=rip*(.015+.010*uHeat)+dome*.016+foamA*.012+film*.02;
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec2 dh=vec2(dFdx(hF),dFdy(hF))*.9;
        vec3 r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2)); }`)
      // 底色按透明度混合，高光整份叠加：薄油才会又清又亮
      .replace('#include <opaque_fragment>', `
        vec3 dif=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
        gl_FragColor=vec4(dif*diffuseColor.a+(outgoingLight-dif)*film,diffuseColor.a);`)
      .replace('#include <premultiplied_alpha_fragment>', '');
  };
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(1.17, 96).rotateX(-Math.PI / 2), m);
  mesh.position.y = 0.008;
  mesh.renderOrder = 1;
  return { mesh, u };
}

function buildFlames() {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uPower: { value: 0.7 } },
    vertexShader: `varying float vH; uniform float uTime,uPower; void main(){ vH=uv.y; vec3 p=position; float id=float(gl_InstanceID);
      p.y*=(.25+1.05*uPower)*(1.+.16*sin(uTime*17.+id*2.4)); p.x+=sin(uTime*23.+id)*.012*vH; p.z+=vH*vH*.05*uPower;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vH; uniform float uPower; void main(){
      vec3 c=mix(vec3(.10,.28,1.),vec3(.22,.55,1.),smoothstep(.1,.5,vH)); c=mix(c,vec3(1.,.52,.16),smoothstep(.72,1.,vH)*.55);
      gl_FragColor=vec4(c*1.7,(1.-vH)*(1.-vH*.3)*.62*smoothstep(0.,.05,uPower)); }`,
  });
  const cone = new THREE.ConeGeometry(0.036, 0.30, 8, 6, true).translate(0, 0.15, 0);
  const n = 46, inst = new THREE.InstancedMesh(cone, mat, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    o.position.set(Math.sin(a) * 0.98, -0.33, Math.cos(a) * 0.98);
    o.rotation.set(0.92, a, 0, 'YXZ'); // 贴着锅底往外舔，不能高过锅底，否则会穿进锅里
    o.updateMatrix(); inst.setMatrixAt(i, o.matrix);
  }
  inst.frustumCulled = false;
  g.add(inst);
  g.userData.mat = mat;
  return g;
}

export function buildKnob() {
  const g = new THREE.Group();
  const brass = std({ color: PAL.brass, roughness: 0.28, metalness: 1 });
  const black = std({ color: 0x101012, roughness: 0.42, metalness: 0.1 });
  const base = new THREE.Mesh(lathe([[0, 0], [0.37, 0], [0.37, 0.025], [0.33, 0.045], [0, 0.045]]), brass);
  const cap = new THREE.Group();
  cap.add(new THREE.Mesh(lathe([[0, 0.17], [0.22, 0.17], [0.245, 0.155], [0.265, 0.05], [0, 0.05]]), black));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.262, 0.013, 10, 60).rotateX(Math.PI / 2), brass);
  ring.position.y = 0.06;
  const bar = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.1, 0.5, 3, 0.03), black);
  bar.position.y = 0.2;
  const tick = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.006, 0.19), new THREE.MeshBasicMaterial({ color: 0xfff1d2 }));
  tick.position.set(0, 0.252, -0.14);
  cap.add(ring, bar, tick);
  // 外圈刻度：关→大，圆点越来越大
  for (let i = 0; i <= 8; i++) {
    const a = THREE.MathUtils.degToRad(-135 + (270 * i) / 8);
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.012 + i * 0.0026, 0.012 + i * 0.0026, 0.006, 16), new THREE.MeshBasicMaterial({ color: i === 0 ? 0x8b8f8d : new THREE.Color().lerpColors(new THREE.Color(0xf3cf8d), new THREE.Color(0xff5a1f), i / 8) }));
    d.position.set(Math.sin(a) * 0.45, 0.006, -Math.cos(a) * 0.45);
    g.add(d);
  }
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 20), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.15; hit.name = 'knob';
  g.add(base, cap, hit);
  g.traverse((m) => { if (m.isMesh && m !== hit) { m.castShadow = true; m.receiveShadow = true; } });
  g.userData = { cap, hit };
  return g;
}

function buildHerbs() {
  const g = new THREE.Group();
  const skin = std({ color: 0xe6d3b4, roughness: 0.55 });
  for (const [x, z, r, s] of [[0.86, 0.28, 0.4, 1], [0.78, 0.52, 2.2, 0.86], [0.97, 0.06, 1.2, 0.8]]) {
    const geo = new THREE.SphereGeometry(0.1, 24, 18);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / 0.1;
      const k = 1 - 0.42 * Math.max(0, y) ** 1.5;
      p.setXYZ(i, p.getX(i) * k * 0.82, p.getY(i) * 1.35, p.getZ(i) * k * 0.62);
    }
    geo.computeVertexNormals();
    const c = new THREE.Mesh(geo, skin);
    c.rotation.set(0.1, r, 1.45); c.scale.setScalar(s); c.position.set(x, 0.07, z);
    c.castShadow = c.receiveShadow = true;
    g.add(c);
  }
  const stemM = std({ color: 0x5d4a2b, roughness: 0.8 }), leafM = std({ color: 0x4d6b3a, roughness: 0.62, side: THREE.DoubleSide });
  const leaf = new THREE.ConeGeometry(0.0135, 0.135, 5).translate(0, 0.067, 0);
  for (const [pts, n] of [[[[-0.92, 0.04, 0.30], [-0.80, 0.09, 0.55], [-0.50, 0.06, 0.76], [-0.18, 0.05, 0.84]], 84], [[[-0.98, 0.04, -0.12], [-0.90, 0.08, 0.1], [-0.82, 0.05, 0.34]], 44]]) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.013, 6), stemM));
    const inst = new THREE.InstancedMesh(leaf, leafM, n), o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < n; i++) {
      const t = 0.06 + (0.94 * i) / n, p = curve.getPointAt(t), tan = curve.getTangentAt(t);
      const a = i * 2.4, side = new THREE.Vector3(Math.cos(a), Math.sin(a) * 0.8, Math.sin(a * 1.7)).addScaledVector(tan, 0.95).normalize();
      o.position.copy(p); o.quaternion.setFromUnitVectors(up, side); o.scale.setScalar(0.7 + 0.5 * Math.abs(Math.sin(i * 7.3)));
      o.updateMatrix(); inst.setMatrixAt(i, o.matrix);
    }
    inst.castShadow = true;
    g.add(inst);
  }
  return g;
}

function buildTools() {
  const steel = std({ color: 0xc9ccce, roughness: 0.2, metalness: 1 });
  const wood = std({ color: 0x3b2114, roughness: 0.5 });
  const spoon = new THREE.Group();
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.19, 28, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), steel.clone());
  bowl.material.side = THREE.DoubleSide; bowl.scale.set(1.15, 0.48, 0.85);
  const sh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.2, 0, 0], [0.5, 0.16, 0], [1.0, 0.5, 0], [1.9, 1.0, 0]].map((p) => new THREE.Vector3(...p))), 24, 0.024, 8), steel);
  const load = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xb06c1c, roughness: 0.08, clearcoat: 1 }));
  load.scale.set(1.12, 1, 0.82); load.position.y = -0.012;
  spoon.add(bowl, sh, load); spoon.userData.load = load;

  const tongs = new THREE.Group();
  for (const d of [1, -1]) {
    const arm = new THREE.Group();
    const c = new THREE.CatmullRomCurve3([[0, 0, 0.03 * d], [0.55, 0.1, 0.13 * d], [1.5, 0.75, 0.15 * d], [2.2, 1.25, 0.05 * d]].map((p) => new THREE.Vector3(...p)));
    const bar = new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.03, 8), steel);
    const tip = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.03, 0.16, 2, 0.013), steel);
    tip.position.set(0, 0, 0.03 * d); tip.rotation.x = Math.PI / 2;
    arm.add(bar, tip); arm.userData.d = d; tongs.add(arm);
  }
  const knife = new THREE.Group();
  const bs = new THREE.Shape();
  bs.moveTo(0, 0); bs.lineTo(1.55, 0.02); bs.quadraticCurveTo(1.95, 0.08, 2.1, 0.27); bs.lineTo(0, 0.27); bs.closePath();
  const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 1 }), steel);
  blade.position.z = -0.006;
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.2, 0.11, 4, 0.05), wood);
  grip.position.set(-0.42, 0.17, 0);
  const bolster = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.25, 0.1, 2, 0.02), std({ color: PAL.brass, roughness: 0.3, metalness: 1 }));
  bolster.position.set(0.02, 0.15, 0);
  knife.add(blade, grip, bolster);
  for (const t of [spoon, tongs, knife]) { t.visible = false; t.traverse((m) => { if (m.isMesh) m.castShadow = true; }); }
  return { spoon, tongs, knife };
}

export function buildKitchen(scene, noise) {
  const k = new THREE.Group();
  scene.add(k);
  const add = (m, shadow = 3) => { m.traverse((o) => { if (o.isMesh) { o.castShadow = !!(shadow & 1); o.receiveShadow = !!(shadow & 2); } }); k.add(m); return m; };

  // 釉面砖墙：每块角度、颜色略有不同，反光才像手工砖
  const tileM = std({ color: 0xffffff, roughness: 0.16, metalness: 0.0 });
  const cols = 34, rows = 11, S = 0.56;
  const tiles = new THREE.InstancedMesh(new RoundedBoxGeometry(S - 0.028, S - 0.028, 0.09, 2, 0.03), tileM, cols * rows);
  const o = new THREE.Object3D(), c = new THREE.Color();
  for (let y = 0, n = 0; y < rows; y++) for (let x = 0; x < cols; x++, n++) {
    const r = (s) => { const v = Math.sin(n * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
    o.position.set((x - cols / 2 + 0.5) * S + 1.2, STOVE_Y + 0.28 + y * S, -3.0);
    o.rotation.set((r(1) - 0.5) * 0.05, (r(2) - 0.5) * 0.05, 0);
    o.updateMatrix(); tiles.setMatrixAt(n, o.matrix);
    c.setHex(PAL.tile).offsetHSL((r(3) - 0.5) * 0.035, 0, (r(4) - 0.5) * 0.045); tiles.setColorAt(n, c);
  }
  tiles.receiveShadow = true; k.add(tiles);
  const grout = new THREE.Mesh(new THREE.PlaneGeometry(22, 8), std({ color: 0x0c1d1a, roughness: 0.95 }));
  grout.position.set(1, 2, -3.02); k.add(grout);

  const counter = new THREE.Mesh(new RoundedBoxGeometry(20, 0.5, 6.4, 3, 0.06), addBump(std({ color: 0x343735, roughness: 0.42 }), noise, { scale: 0.5, amp: 0.0012, rough: 0.2 }));
  counter.position.set(1, STOVE_Y - 0.29, 0.2); add(counter, 2);
  const hob = new THREE.Mesh(new RoundedBoxGeometry(4.3, 0.1, 4.9, 4, 0.05), std({ color: 0x0c0d0e, roughness: 0.19, metalness: 0.25 }));
  hob.position.set(0.12, STOVE_Y - 0.03, 0.22); add(hob, 2);

  const ironM = std({ color: 0x1b1c1e, roughness: 0.6, metalness: 0.5 });
  const burner = new THREE.Mesh(lathe([[0, 0.12], [0.62, 0.12], [0.8, 0.1], [0.86, 0.03], [0.86, 0], [0, 0]]), ironM);
  burner.position.y = STOVE_Y + 0.01; add(burner);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bar = new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.09, 0.1, 2, 0.03), ironM);
    bar.position.set(Math.cos(a) * 1.15, STOVE_Y + 0.265, Math.sin(a) * 1.15); bar.rotation.y = -a; add(bar);
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.32, 0.1, 2, 0.03), ironM);
    leg.position.set(Math.cos(a) * 1.72, STOVE_Y + 0.16, Math.sin(a) * 1.72); leg.rotation.y = -a; add(leg);
  }
  const flames = buildFlames(); k.add(flames);
  const gc = document.createElement('canvas'); gc.width = gc.height = 256;
  const gx = gc.getContext('2d'), gr = gx.createRadialGradient(128, 128, 30, 128, 128, 128);
  gr.addColorStop(0, 'rgba(40,90,255,.15)'); gr.addColorStop(0.5, 'rgba(60,120,255,.9)'); gr.addColorStop(0.68, 'rgba(50,90,220,.35)'); gr.addColorStop(1, 'rgba(20,40,120,0)');
  gx.fillStyle = gr; gx.fillRect(0, 0, 256, 256);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  glow.position.y = STOVE_Y + 0.024; k.add(glow);

  const panPivot = new THREE.Group(); // 倾斜锅子时绕这里转
  const pan = buildPan(noise);
  const fluid = buildFluid(noise);
  panPivot.add(pan, fluid.mesh);
  k.add(panPivot);

  const board = new THREE.Mesh(new RoundedBoxGeometry(2.36, 0.16, 1.75, 5, 0.06), woodMaterial(noise, 0x9a6238));
  board.position.set(BOARD.x, BOARD.y - 0.08, BOARD.z); board.rotation.y = -0.05; add(board);
  const jg = new THREE.RingGeometry(0.001, 1, 96, 10).rotateX(-Math.PI / 2), jp = jg.attributes.position, jc = new Float32Array(jp.count * 4);
  for (let i = 0; i < jp.count; i++) {
    const x = jp.getX(i), z = jp.getZ(i), a = Math.atan2(z, x), q = Math.hypot(x, z);
    const w = 0.78 + 0.14 * Math.sin(a * 3 + 0.7) + 0.09 * Math.sin(a * 7 + 2) + 0.05 * Math.sin(a * 13);
    jp.setXYZ(i, x * w, 0, z * w);
    jc.set([1, 1, 1, 1 - THREE.MathUtils.smoothstep(q, 0.72, 1)], i * 4);
  }
  jg.setAttribute('color', new THREE.BufferAttribute(jc, 4));
  const juice = new THREE.Mesh(jg, new THREE.MeshPhysicalMaterial({ vertexColors: true, color: 0x7a1710, roughness: 0.08, transparent: true, opacity: 0, depthWrite: false, clearcoat: 1 }));
  juice.position.set(BOARD.x, BOARD.y + 0.004, BOARD.z + 0.25); k.add(juice);

  // 后景道具
  const mill = new THREE.Mesh(lathe([[0, 1.2], [0.09, 1.18], [0.12, 1.1], [0.07, 1.02], [0.15, 0.94], [0.17, 0.8], [0.12, 0.66], [0.13, 0.4], [0.21, 0.16], [0.22, 0], [0, 0]]), woodMaterial(noise, 0x54301b, 2));
  mill.position.set(-2.55, STOVE_Y, -1.65); add(mill);
  const bottle = new THREE.Mesh(lathe([[0, 1.5], [0.07, 1.5], [0.07, 1.14], [0.1, 1.0], [0.22, 0.84], [0.24, 0.7], [0.24, 0.04], [0.2, 0], [0, 0]]), new THREE.MeshPhysicalMaterial({ color: 0x4f5a12, roughness: 0.07, clearcoat: 1, transparent: true, opacity: 0.86 }));
  bottle.position.set(-3.15, STOVE_Y, -1.2); add(bottle);
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.12, 20), std({ color: 0xb58b5a, roughness: 0.9 }));
  cork.position.set(-3.15, STOVE_Y + 1.54, -1.2); add(cork);
  const dish = new THREE.Mesh(lathe([[0, 0.03], [0.44, 0.03], [0.56, 0.1], [0.59, 0.1], [0.46, 0], [0, 0]]), std({ color: 0xe9e2d4, roughness: 0.25 }));
  dish.position.set(-2.55, STOVE_Y, 0.35); add(dish);
  const butterBlock = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.2, 0.3, 4, 0.04), std({ color: 0xf2cf6f, roughness: 0.42 }));
  butterBlock.position.set(-2.55, STOVE_Y + 0.13, 0.35); butterBlock.rotation.y = 0.5; add(butterBlock);
  const plates = new THREE.Group();
  for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(lathe([[0, 0.02], [0.4, 0.02], [0.62, 0.08], [0.65, 0.075], [0.42, 0], [0, 0]]), dish.material); p.position.y = i * 0.055; plates.add(p); }
  plates.position.set(4.6, STOVE_Y, -1.75); add(plates);

  const herbs = buildHerbs(); herbs.visible = false; panPivot.add(herbs);
  const pat = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.13, 0.26, 4, 0.035), new THREE.MeshPhysicalMaterial({ color: 0xf6d27a, roughness: 0.32, clearcoat: 0.6 }));
  pat.visible = false; pat.castShadow = true; panPivot.add(pat);
  const tools = buildTools(); scene.add(tools.spoon, tools.tongs, tools.knife);
  const knob = buildKnob(); k.add(knob);

  return { group: k, panPivot, pan, fluid, flames, herbs, pat, tools, knob, juice, board, glow };
}

export function buildLights(scene) {
  const rig = new THREE.Group();
  const key = new THREE.SpotLight(0xffc88c, 260, 22, 0.62, 0.75, 2);
  key.position.set(2.2, 6.2, -3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 2; key.shadow.camera.far = 13;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.radius = 4;
  const fill = new THREE.DirectionalLight(0xffe9d2, 1.7);
  fill.position.set(-1.6, 3.4, 6);
  const cool = new THREE.DirectionalLight(0x9cc8e0, 0.42);
  cool.position.set(-6, 3, -1);
  const hemi = new THREE.HemisphereLight(0xffe2c2, 0x2a1b10, 0.6);
  rig.add(key, key.target, fill, fill.target, cool, cool.target, hemi);
  // 墙面单独补一道暖光，不然后景一片死黑
  const wall = new THREE.SpotLight(0xffb877, 60, 12, 0.95, 1, 2);
  wall.position.set(0.6, 4.6, -0.6); wall.target.position.set(0.6, 0.4, -3.1);
  rig.add(wall, wall.target);
  scene.add(rig);
  return { rig, key };
}
