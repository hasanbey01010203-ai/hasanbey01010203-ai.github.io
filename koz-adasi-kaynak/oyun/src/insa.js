// Yapı ustası: basit parçaları tek renkli-köşeli ağda birleştirir; ortak çizgi film malzemesi
import { T, V, rast } from './mat.js'; import { ISIK, SIS, GLG } from './boya.js';
const c1 = new T.Color(), m1 = new T.Matrix4(), q1 = new T.Quaternion(), e1 = new T.Euler();
export class Insa {
  constructor(t = 1) { this.p = []; this.n = []; this.c = []; this.i = []; this.M = new T.Matrix4(); this.r = rast(t); this.y = []; }
  it(x, y, z, ry = 0, s = 1) { this.y.push(this.M.clone()); this.M.multiply(m1.compose(V(x, y, z), q1.setFromEuler(e1.set(0, ry, 0)), typeof s === 'number' ? V(s, s, s) : V(...s))); return this; }
  cik() { this.M = this.y.pop(); return this; }
  ekle(G, renk, o = {}) { const p = G.attributes.position, n = G.attributes.normal, b = this.p.length / 3, m = this.M.clone().multiply(m1.compose(V(...(o.k || [0, 0, 0])), q1.setFromEuler(e1.set(...(o.r || [0, 0, 0]))), V(...(o.s || [1, 1, 1])))), nm = new T.Matrix3().getNormalMatrix(m), v = V(); const ust = o.ust !== undefined ? new T.Color(o.ust) : 0, a = new T.Color(renk); G.computeBoundingBox(); const y0 = G.boundingBox.min.y, y1 = G.boundingBox.max.y; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = (v.y - y0) / (y1 - y0 || 1); if (o.boz) v.addScalar(0).add(V(this.r() - .5, this.r() - .5, this.r() - .5).multiplyScalar(o.boz)); v.applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); c1.copy(a); if (ust) c1.lerp(ust, t); this.c.push(c1.r, c1.g, c1.b, o.par || 0); } const ix = G.index; if (ix) for (let i = 0; i < ix.count; i++) this.i.push(ix.getX(i) + b); else for (let i = 0; i < p.count; i++) this.i.push(i + b); return this; }
  kutu(x, y, z, w, h, d, renk, o = {}) { return this.ekle(new T.BoxGeometry(w, h, d), renk, { k: [x, y + h / 2, z], ...o }); }
  sil(x, y, z, r0, r1, h, renk, o = {}) { return this.ekle(new T.CylinderGeometry(r1, r0, h, o.n || 10, 1, o.acik), renk, { k: [x, y + h / 2, z], ...o }); }
  kon(x, y, z, r, h, renk, o = {}) { return this.ekle(new T.ConeGeometry(r, h, o.n || 9), renk, { k: [x, y + h / 2, z], ...o }); }
  kur(x, y, z, r, renk, o = {}) { const G = new T.IcosahedronGeometry(r, o.d ?? 1); return this.ekle(G, renk, { k: [x, y, z], ...o }); }
  // beşik/kırma çatı
  cati(x, y, z, w, h, d, renk, o = {}) { const a = w / 2, b = d / 2, k = o.kirma || 0, S = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-a + k, h, 0], [a - k, h, 0]], F = [[3, 2, 5, 4], [1, 0, 4, 5], [0, 3, 4], [2, 1, 5], [0, 1, 2, 3]], P = [], I = [], N = []; for (const f of F) { const c = P.length / 3, A = V(...S[f[0]]), n = V(...S[f[1]]).sub(A).cross(V(...S[f[2]]).sub(A)).normalize(); for (const q of f) { P.push(...S[q]); N.push(n.x, n.y, n.z); } for (let i = 2; i < f.length; i++) I.push(c, c + i - 1, c + i); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G.setIndex(I); return this.ekle(G, renk, { k: [x, y, z], ...o }); }
  geo() { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); G.setAttribute('renk', new T.Float32BufferAttribute(this.c, 4)); G.setIndex(this.i); G.computeBoundingSphere(); return G; }
}
const VS = `attribute vec4 renk; varying vec3 vN,vW; varying vec4 vC; uniform float zaman; uniform float salin;
void main(){ vec4 w=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 w=instanceMatrix*w; n=mat3(instanceMatrix)*n;
#endif
 w=modelMatrix*w; if(salin>0.){ float y=max(0.,position.y-1.); w.x+=sin(zaman*1.3+w.x*.2+w.z*.17)*y*salin; w.z+=cos(zaman*1.1+w.z*.21)*y*salin*.7; } vN=normalize(mat3(modelMatrix)*n); vC=renk;
#ifdef USE_INSTANCING_COLOR
 vC.rgb*=instanceColor.rgb;
#endif
 vW=w.xyz; `;
export function yapiM(o = {}) { return new T.ShaderMaterial({ uniforms: { ...ISIK, salin: { value: o.salin || 0 }, flas: { value: 0 } }, side: o.iki ? T.DoubleSide : T.FrontSide, vertexShader: VS + `gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `varying vec3 vN,vW; varying vec4 vC; uniform vec3 yon,renk,golge,nokta,noktaR; uniform float zaman; ${SIS} ${GLG} void main(){ vec3 n=normalize(vN); ${o.iki ? 'if(!gl_FrontFacing) n=-n;' : ''} float d=dot(n,yon); float g=smoothstep(.0,.06,d)*golgele(vW+n*.14); vec3 c=vC.rgb*(.94+.06*smoothstep(-.2,.6,n.y)); vec3 r=c*mix(golge*(.86+.2*n.y),renk,g); vec3 p=nokta-vW; float pd=length(p); r+=c*noktaR*smoothstep(-.1,.25,dot(n,p/pd))/(1.+pd*pd*.04); if(vC.a>0.) r=mix(r,vC.rgb*(1.15+.15*sin(zaman*2.+vW.x)),vC.a); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <colorspace_fragment>
}` }); }
export function yapiC(o = {}) { return new T.ShaderMaterial({ uniforms: { ...ISIK, salin: { value: o.salin || 0 }, kal: { value: o.kal || 1 } }, side: T.BackSide, vertexShader: 'uniform float kal; ' + VS + ` vec4 c=projectionMatrix*viewMatrix*w; w.xyz+=vN*(.0045*kal*clamp(c.w,3.,40.)*.5+.004); gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z+=.0006*gl_Position.w; }`, fragmentShader: `varying vec3 vN,vW; varying vec4 vC; ${SIS} void main(){ gl_FragColor=vec4(sisle(vC.rgb*vC.rgb*.14+vec3(.012,.008,.02),length(cameraPosition-vW)*1.6),1.);
 #include <colorspace_fragment>
}` }); }
