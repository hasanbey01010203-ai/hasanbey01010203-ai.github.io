// Hayalet izler: dövüşçünün o anki duruşunun renkli kopyası, bir an kalıp dağılır
import { T, V } from './mat.js'; import { ISIK, SIS } from './boya.js';
const VS = `#include <common>
#include <skinning_pars_vertex>
varying vec3 vN,vW; varying float vY; uniform float u,bu,ge;
void main(){
#include <skinbase_vertex>
vec3 objectNormal=normalize(normal); vec3 transformed=position; vY=position.y;
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); w.xyz+=vN*bu*u; w.xyz+=normalize(w.xyz-cameraPosition)*ge; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `varying vec3 vN,vW; varying float vY; uniform vec3 r1,r2; uniform float u,sk; ${SIS}
void main(){ vec2 q=floor(gl_FragCoord.xy); float d=fract(52.98*fract(dot(q,vec2(.0671,.00584)))); if(d>(1.-u*u)*sk) discard; float k=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); vec3 c=mix(r2,r1,smoothstep(.42,.5,k+.12*sin(vY*16.-u*9.))); c=mix(c,vec3(1.35),smoothstep(.8,.84,k)); gl_FragColor=vec4(sisle(c,length(cameraPosition-vW)),1.);
 #include <colorspace_fragment>
}`;
export class Hayalet {
  constructor(sahne, n = 14) { this.s = sahne; this.n = n; this.H = new Map(); this.L = []; }
  // o: {t ömür, r1 kenar, r2 iç, sk doluluk, bu şişme, v kayma hızı}
  at(d, o = {}) { const m = d.m; if (!m || !d.is || !d.m.g.visible || this.L.length >= this.n) return null; const G = m.ana.geometry, pr = m.pr && m.pr[0].visible ? m.pr[0].geometry : null, kk = d.is.kemik; let H = this.H.get(G); if (!H) this.H.set(G, H = []); let e = H.pop(); if (!e) { const K = kk.map(() => ({ matrixWorld: new T.Matrix4() })), sk = new T.Skeleton(K, d.is.sk.boneInverses), M = new T.ShaderMaterial({ uniforms: { sis: ISIK.sis, sisY: ISIK.sisY, sisU: ISIK.sisU, carp: ISIK.carp, u: { value: 0 }, ge: { value: 0 }, bu: { value: 0 }, sk: { value: 1 }, r1: { value: new T.Color() }, r2: { value: new T.Color() } }, vertexShader: VS, fragmentShader: FS }), yap = g => { const s = new T.SkinnedMesh(g, M); s.bindMode = T.DetachedBindMode; s.bind(sk, new T.Matrix4()); s.frustumCulled = false; return s; }; e = { K, M, G, g: new T.Group(), a: yap(G), yap, H }; e.g.add(e.a); } if (pr && !e.b) { e.b = e.yap(pr); e.g.add(e.b); } if (e.b) { e.b.visible = !!pr; if (pr) e.b.geometry = pr; } for (let i = 0; i < kk.length; i++) e.K[i].matrixWorld.copy(kk[i].matrixWorld); const U = e.M.uniforms; U.u.value = 0; U.bu.value = o.bu || 0; U.ge.value = o.ge || 0; U.sk.value = o.sk ?? .85; U.r1.value.set(o.r1 ?? d.k.renk[0]); U.r2.value.set(o.r2 ?? d.k.renk[1]); e.y = 0; e.t = o.t || .4; e.v = o.v || null; e.fn = o.fn; e.g.position.set(0, 0, 0); this.s.add(e.g); this.L.push(e); return e; }
  guncelle(dt) { for (let i = this.L.length - 1; i >= 0; i--) { const e = this.L[i]; e.y += dt; const u = e.y / e.t; if (u >= 1) { e.g.removeFromParent(); this.L.splice(i, 1); e.H.push(e); continue; } e.M.uniforms.u.value = u; if (e.v) e.g.position.addScaledVector(e.v, dt); e.fn?.(e, u, dt); } }
}
