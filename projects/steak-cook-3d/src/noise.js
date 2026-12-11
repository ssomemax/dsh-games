import * as THREE from 'three';

// 启动时在显卡上烘焙一张噪声图，运行时只采样，不逐像素算分形噪声。
// R=脂肪脉络  G=大块焦斑  B=细颗粒  A=肌肉纤维
const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
vec2 hash2(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453)*2.-1.; }
float gn(vec2 p){
  vec2 i=floor(p), f=fract(p), u=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(dot(hash2(i),f),dot(hash2(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(hash2(i+vec2(0,1)),f-vec2(0,1)),dot(hash2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p,int oct){ float a=.5,s=0.; for(int i=0;i<8;i++){ if(i>=oct)break; s+=a*gn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
float ridge(vec2 p,int oct){
  float a=.55,s=0.,w=1.;
  for(int i=0;i<8;i++){ if(i>=oct)break; float n=1.-abs(gn(p))*2.2; n=clamp(n,0.,1.); n*=n; s+=n*a*w; w=clamp(n*1.4,0.,1.); p=mat2(1.5,1.3,-1.3,1.5)*p; a*=.55; }
  return s;
}
void main(){
  vec2 p=vUv;
  vec2 w=vec2(fbm(p*5.+3.1,4),fbm(p*5.+17.7,4));
  // 脉络沿肌束方向拉长，再被扭曲成枝杈状
  float vein=ridge(vec2(p.x*4.2,p.y*7.5)+w*1.5,5);
  float fleck=ridge(vec2(p.x*13.,p.y*19.)+w*3.2+40.,3);
  float marbling=max(smoothstep(.50,1.02,vein), smoothstep(.62,1.0,fleck)*.72);
  float blotch=clamp(fbm(p*7.+w*1.2+9.,5)*1.25+.5,0.,1.);
  float grain=clamp(fbm(p*64.+w*2.,4)*1.15+.5,0.,1.);
  float fiber=clamp(fbm(vec2(p.x*22.,p.y*110.)+w*vec2(5.,16.),4)*1.2+.5,0.,1.);
  gl_FragColor=vec4(marbling,blotch,grain,fiber);
}`;

export function bakeNoise(renderer, size = 1024) {
  const rt = new THREE.WebGLRenderTarget(size, size, {
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.MirroredRepeatWrapping,
    wrapT: THREE.MirroredRepeatWrapping,
    depthBuffer: false,
  });
  rt.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const mat = new THREE.ShaderMaterial({
    fragmentShader: FRAG,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    blending: THREE.NoBlending,
    depthTest: false,
  });
  const scene = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  scene.add(quad);
  renderer.setRenderTarget(rt);
  renderer.render(scene, new THREE.Camera());
  renderer.setRenderTarget(null);
  mat.dispose();
  quad.geometry.dispose();
  return rt.texture;
}

// CPU 侧的小型值噪声，只用来给几何体加起伏
function h3(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
export function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const f = (t) => t * t * (3 - 2 * t);
  const u = f(x - xi), v = f(y - yi), w = f(z - zi);
  const L = (a, b, t) => a + (b - a) * t;
  const c = (i, j, k) => h3(xi + i, yi + j, zi + k);
  return L(
    L(L(c(0, 0, 0), c(1, 0, 0), u), L(c(0, 1, 0), c(1, 1, 0), u), v),
    L(L(c(0, 0, 1), c(1, 0, 1), u), L(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  ) * 2 - 1;
}
export const vfbm = (x, y, z) => vnoise(x, y, z) * 0.6 + vnoise(x * 2.1 + 5, y * 2.1 + 9, z * 2.1 + 2) * 0.28 + vnoise(x * 4.3 + 1, y * 4.3, z * 4.3 + 7) * 0.12;
