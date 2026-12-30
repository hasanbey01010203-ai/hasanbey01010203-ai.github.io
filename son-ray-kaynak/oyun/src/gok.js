// Gökyüzü, gün döngüsü, ışık ve sis
import * as THREE from 'three';
import { Yap, D, renk } from './yap.js';
import { U } from './malzeme.js';
import { BOLGE, bolgeNo, cl, lerp, yum, KM } from './yol.js';
// saat: [gök üst, ufuk, güneş rengi, güneş gücü, gök ışığı rengi, yer ışığı, gök gücü]
const A = [
  [0, 0x0b1430, 0x1b2748, 0xa9c0ff, .85, 0x6a86cc, 0x3a3850, 1.35], [.215, 0x101b3c, 0x2b3357, 0xa9c0ff, .8, 0x6a86cc, 0x3a3850, 1.35], [.255, 0x3c5a94, 0xf0a070, 0xff9a5c, 1.2, 0x9a9ac8, 0x6a4a40, 1.3], [.31, 0x4f92d8, 0xf6d3a4, 0xffdca8, 2.7, 0xb7d2f2, 0xa07850, 1.6],
  [.5, 0x3f8de0, 0xe6dcc0, 0xfff2d8, 3.3, 0xc4defa, 0xb08a5c, 1.75], [.68, 0x4a86cc, 0xf2cf96, 0xffd79a, 2.9, 0xc0d0ea, 0xa87a50, 1.6], [.745, 0x3d4f8e, 0xf0834e, 0xff7e42, 1.7, 0xa58fc0, 0x74483c, 1.25], [.79, 0x141d42, 0x43365c, 0xa9c0ff, .7, 0x6c80c4, 0x3c3850, 1.35], [1, 0x0b1430, 0x1b2748, 0xa9c0ff, .85, 0x6a86cc, 0x3a3850, 1.35]
];
const c = h => new THREE.Color(h);
export class Gok {
  constructor(sahne, kam) {
    this.s = sahne; this.uz = 300; this.g = new THREE.Group(); sahne.add(this.g); this.gun = .3; this.sis = new THREE.Fog(0xffffff, 60, 300); sahne.fog = this.sis; this.R = { ust: c(0), ufuk: c(0), gun: c(0), gok: c(0), yer: c(0) }; this.gece = 0;
    this.u = { ust: { value: this.R.ust }, ufuk: { value: this.R.ufuk }, gu: { value: new THREE.Vector3() }, ay: { value: new THREE.Vector3() }, gc: { value: this.R.gun }, gece: { value: 0 }, kz: { value: 0 }, t: U.t }; this.kz = 0; this.gorusK = 1;
    const k = new THREE.Mesh(new THREE.IcosahedronGeometry(1000, 4), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: this.u, vertexShader: 'varying vec3 y;void main(){y=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 y;uniform vec3 ust,ufuk,gu,ay,gc;uniform float gece,kz,t;float h(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 d=normalize(y);float e=max(d.y,0.);vec3 r=mix(ufuk,ust,pow(smoothstep(0.,.55,e+.02),.62));float g=dot(d,gu);r+=gc*(pow(max(g,0.),7.)*.16+pow(max(g,0.),60.)*.3)*(1.-gece);if(g>.9988)r=mix(gc,vec3(1.),.6)*1.7*(1.-gece)+r*gece;float a=dot(d,ay);if(a>.9984-kz*.0022){vec3 q=d*70.;r=mix(r,mix(vec3(.93,.94,.86),vec3(1.05,.035,.02),kz)*(.86+.14*step(.5,h(floor(q)))),gece);}r+=mix(vec3(.5,.6,.9)*pow(max(a,0.),50.)*.14,vec3(.9,.04,.03)*(pow(max(a,0.),14.)*.34+pow(max(a,0.),90.)*.4),kz)*gece;
vec3 q=floor(d*190.);float s=h(q);if(gece>.02&&e>.03&&s>.9965)r+=vec3(.95,.95,1.)*gece*smoothstep(.03,.3,e)*(.5+.5*sin(t*2.+s*9e3));gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); k.renderOrder = -10; k.frustumCulled = false; this.g.add(k);
    // uzak tepeler: köşeli kaya masaları, ufka karışır
    const y = new Yap(); let z = 7; const r = () => (z = (z * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + r() * .1, u = 560 + r() * 220, w = 60 + r() * 130, h = 26 + r() * r() * 120; const x = Math.sin(a) * u, q = Math.cos(a) * u, b = r() < .5 ? 0xffffff : 0xeae2e0; const t = i * 1.7 + 1, W = w * .62; y.kule(x, -30, q, [[0, W * 1.5, 0xf2e6e0], [30 + h * .3, W * 1.02, b], [30 + h * .55, W * .84, 0xe2d2cc], [30 + h * .6, W * .7, 0xffffff], [30 + h * .95, W * .64, b], [30 + h, W * .67, 0xffffff]], { t, n: 12 }); }
    const n = y.n, cc = y.c; for (let i = 0; i < n.length; i += 3) { const v = .8 + .2 * cl(n[i] * .7 + n[i + 1] * .8 + .3); cc[i] *= v; cc[i + 1] *= v; cc[i + 2] *= v; } this.tepeM = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, depthWrite: true }); const t = new THREE.Mesh(y.geo(), this.tepeM); t.renderOrder = -8; t.frustumCulled = false; this.g.add(t);
    // köşeli bulutlar
    this.bulM = new THREE.MeshLambertMaterial({ fog: false, flatShading: true }); this.bul = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.62, 1), this.bulM, 105); this.bul.frustumCulled = false; this.bul.renderOrder = -7; this.B = []; for (let i = 0; i < 15; i++) { const x = (r() - .5) * 1400, q = (r() - .5) * 1400, h = 150 + r() * 70, b = 30 + r() * 46; for (let j = 0; j < 7; j++) { const e = 1 - Math.abs(j - 3) / 4.2; this.B.push([x + (j - 3) * b * .36, h + e * 8 + r() * 4, q + (r() - .5) * 26, b * (.55 + e * .5), 9 + e * 22, b * (.5 + r() * .3)]); } } this.g.add(this.bul);
    this.gunes = new THREE.DirectionalLight(0xffffff, 3); this.gunes.castShadow = true; const sh = this.gunes.shadow; sh.mapSize.set(2048, 2048); sh.camera.near = 1; sh.camera.far = 190; sh.bias = -.0006; sh.normalBias = .05; sahne.add(this.gunes, this.gunes.target); this.hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1.5); sahne.add(this.hemi); this.golge(46); this.yon = new THREE.Vector3(0, 1, 0);
    this.isik = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffc070, 0, 17, 1.5); sahne.add(l); return l; });
  }
  golge(r) { const k = this.gunes.shadow.camera; k.left = k.bottom = -r; k.right = k.top = r; k.updateProjectionMatrix(); this.gr = r; }
  guncelle(gun, s, goz, dt, kizil = 0) { this.kz = lerp(this.kz, kizil, 1 - Math.exp(-dt * .8)); this.u.kz.value = this.kz; // goz: çizim koordinatında kamera
    this.gun = gun; let i = 0; while (A[i + 1][0] < gun) i++; const p = A[i], q = A[i + 1], f = yum((gun - p[0]) / (q[0] - p[0])), K = (n, o) => o.setHex(p[n]).lerp(_c.setHex(q[n]), f), R = this.R, L = n => lerp(p[n], q[n], f);
    K(1, R.ust); K(2, R.ufuk); K(3, R.gun); K(5, R.gok); K(6, R.yer); const g = 1 - yum((Math.sin((gun - .25) * 6.2832) + .13) / .2); this.gece = g; this.u.gece.value = g;
    const b = BOLGE[bolgeNo(s)]; _b.setHex(b.sis); R.ufuk.lerp(_d.copy(R.ufuk).multiply(_b), .5);
    { const z = this.kz * g; R.ust.lerp(_d.setHex(0x2a0a18), z * .75); R.ufuk.lerp(_d.setHex(0x6a1c1c), z * .72); R.gun.lerp(_d.setHex(0xff8a70), z * .7); R.gok.lerp(_d.setHex(0xb8808e), z * .5); }
    const a = (gun - .25) * 6.2832, x = Math.cos(a), yk = Math.sin(a), gu = this.u.gu.value.set(x * .82, yk, .42).normalize(), ay = this.u.ay.value.set(-x * .7, Math.max(-yk, .02) * .9, -.5).normalize(); const v = this.yon.copy(yk > -.08 ? gu : ay); if (v.y < .16) { v.y = .16; v.normalize(); }
    this.gunes.color.copy(R.gun); this.gunes.intensity = L(4) * (yk > -.08 ? cl((yk + .08) / .12, .15, 1) : 1); this.hemi.color.copy(R.gok); this.hemi.groundColor.copy(R.yer); this.hemi.intensity = L(7) * lerp(1, this.gorusK, g) * (1 + .75 * (this.icK || 0)); const m = this.gr * 2 / this.gunes.shadow.mapSize.x * 4, ox = Math.round(goz.x / m) * m, oz = Math.round(goz.z / m) * m; this.gunes.target.position.set(ox, goz.y - 2, oz); this.gunes.position.copy(this.gunes.target.position).addScaledVector(v, 95);
    this.sis.color.copy(R.ufuk); this.sis.far = this.uz; this.sis.near = this.uz * .3; this.tepeM.color.copy(R.ufuk).lerp(_c.setHex(b.kaya).multiplyScalar(lerp(1, .14, g)), .34); this.bulM.color.setRGB(.5, .5, .5); this.bulM.emissive.setRGB(1, 1, 1).lerp(R.ufuk, .45).multiplyScalar(lerp(.62, .07, g)); U.isik.value = lerp(.25, 1.5, g); this.g.position.copy(goz); this.g.position.y = 0;
    const M = _m; for (let j = 0; j < this.B.length; j++) { const o = this.B[j]; const sx = ((o[0] + U.t.value * 1.6 + 700) % 1400 + 1400) % 1400 - 700; M.makeScale(o[3], o[4], o[5]); M.setPosition(sx, o[1], o[2]); this.bul.setMatrixAt(j, M); } this.bul.count = this.B.length; this.bul.instanceMatrix.needsUpdate = true;
  }
  // en yakın lambalar: birkaç gerçek ışık gezdirilir
  lambalar(L, goz, mer, t) { const n = this.isik.filter(l => l.visible).length; if (!n) return; const y = L.map(q => [q, (q.p.x - mer.x - goz.x) ** 2 + (q.p.z - mer.z - goz.z) ** 2]).filter(q => q[1] < 3600).sort((a, b) => a[1] - b[1]).slice(0, n); for (let i = 0; i < this.isik.length; i++) { const l = this.isik[i], q = y[i]?.[0]; if (!q || !l.visible) { l.intensity = 0; continue; } l.position.set(q.p.x - mer.x, q.p.y, q.p.z - mer.z); l.color.setHex(q.ates ? 0xff8a3a : 0xffc070); l.intensity = lerp(2 + 9 * (this.icK || 0), 17, this.gece) * q.g * (q.ates ? .85 + .15 * Math.sin(t * 17) * Math.sin(t * 9.1) : 1); } }
}
const _c = c(0), _b = c(0), _d = c(0), _m = new THREE.Matrix4();
