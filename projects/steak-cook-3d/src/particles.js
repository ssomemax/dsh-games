import * as THREE from 'three';

// 蒸汽、油烟、油星共用一个点云
const MAX = 220;
export class Particles {
  constructor(scene, noise) {
    this.p = Array.from({ length: MAX }, () => ({ life: 0, max: 1, pos: new THREE.Vector3(), vel: new THREE.Vector3(), size: 1, kind: 0, seed: 0 }));
    this.i = 0;
    const g = (this.geo = new THREE.BufferGeometry());
    for (const [k, n] of [['position', 3], ['aInfo', 4]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(MAX * n), n).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uNoise: { value: noise }, uScale: { value: 600 } },
      vertexShader: `attribute vec4 aInfo; varying vec4 vI; uniform float uScale; void main(){ vI=aInfo; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(420.,aInfo.x*uScale/-mv.z); }`,
      fragmentShader: `varying vec4 vI; uniform sampler2D uNoise; void main(){
        vec2 c=gl_PointCoord-.5; float r=length(c)*2.; if(vI.y<=0.||r>1.) discard;
        if(vI.z>1.5){ gl_FragColor=vec4(vec3(1.,.74,.34)*1.5,vI.y*smoothstep(1.,.3,r)); return; }
        float n=texture2D(uNoise,gl_PointCoord*.24+vec2(vI.w,vI.w*1.7)).g;
        float a=smoothstep(1.,.05,r)*smoothstep(.28,.72,n+.18*(1.-r));
        vec3 col=vI.z>.5?vec3(.40,.43,.47):vec3(.96,.90,.82);
        gl_FragColor=vec4(col,a*vI.y); }`,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
  }

  emit(kind, x, y, z, o = {}) {
    const q = this.p[this.i = (this.i + 1) % MAX];
    q.kind = kind; q.seed = Math.random(); q.life = 0;
    q.pos.set(x, y, z);
    if (kind === 2) {
      q.max = 0.28 + Math.random() * 0.3; q.size = 0.018 + Math.random() * 0.022;
      const a = Math.random() * 6.283, v = 0.5 + Math.random() * 1.2;
      q.vel.set(Math.cos(a) * v * 0.7, 1.1 + Math.random() * 1.5, Math.sin(a) * v * 0.7);
      if (o.drip) { q.vel.set((Math.random() - 0.5) * 0.1, -0.6, (Math.random() - 0.5) * 0.1); q.size = 0.05; q.max = 0.3; }
    } else {
      q.max = kind ? 2.6 + Math.random() : 1.5 + Math.random() * 1.1;
      q.size = (kind ? 0.8 : 0.5) * (0.7 + Math.random() * 0.6);
      q.vel.set((Math.random() - 0.5) * 0.16, 0.45 + Math.random() * 0.35, -0.10 + (Math.random() - 0.5) * 0.12);
    }
    q.alpha = o.alpha ?? 1;
  }

  update(dt, pxScale) {
    this.mat.uniforms.uScale.value = pxScale;
    const pos = this.geo.attributes.position, info = this.geo.attributes.aInfo;
    for (let i = 0; i < MAX; i++) {
      const q = this.p[i];
      let a = 0, size = q.size;
      if (q.life < q.max) {
        q.life += dt;
        const t = Math.min(1, q.life / q.max);
        if (q.kind === 2) { q.vel.y -= 7 * dt; a = 1 - t; } else { q.vel.x += Math.sin(q.life * 2 + q.seed * 9) * 0.12 * dt; size *= 0.7 + t * 1.9; a = Math.sin(Math.PI * Math.min(1, t * 1.02)) * (q.kind ? 0.34 : 0.17); }
        q.pos.addScaledVector(q.vel, dt);
        a *= q.alpha;
      }
      pos.setXYZ(i, q.pos.x, q.pos.y, q.pos.z);
      info.setXYZW(i, size, Math.max(0, a), q.kind, q.seed);
    }
    pos.needsUpdate = info.needsUpdate = true;
  }

  clear() { for (const q of this.p) q.life = q.max; }
}
