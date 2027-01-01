// Dönüşüm parçaları: gövdenin kemiklerine bağlanan, büyüyerek çıkan süsler (dal, tüy, kristal, kol…)
import { T, V, cl, lp, PI2, rast } from './mat.js';
export const hex = s => [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16));
const m4 = new T.Matrix4(), q4 = new T.Quaternion(), e4 = new T.Euler(), n3 = new T.Matrix3(), v = V(), YUK = V(0, 1, 0);
const v3 = a => a.isVector3 ? a : V(...a);
export const sekil = L => { const s = new T.Shape(); L.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath(); return s; };
export const cevir = (n, f) => Array.from({ length: n }, (_, i) => f(i / n, i));
// düz şekiller: dip (0,0), uç +y
export const SEKIL = {
  cinar: (() => { const L = []; for (const [a, r] of [[-2.55, .12], [-2.1, .52], [-1.75, .3], [-1.15, .86], [-.62, .46], [0, 1.08], [.62, .46], [1.15, .86], [1.75, .3], [2.1, .52], [2.55, .12]]) L.push([Math.sin(a) * r, Math.cos(a) * r + .1]); return sekil(L); })(),
  tuy: sekil([...cevir(13, u => [-.115 * Math.sin(Math.PI * u ** .8) - .012, u]), [0, 1.06], ...cevir(13, u => [.115 * Math.sin(Math.PI * (1 - u) ** .8) + .012, 1 - u])]),
  yildiz: sekil(cevir(10, (u, i) => { const r = i % 2 ? .42 : 1; return [Math.sin(u * PI2) * r, Math.cos(u * PI2) * r]; })),
  hilal: sekil([...cevir(19, u => { const a = -2.5 + u * 5; return [Math.sin(a), -Math.cos(a)]; }), ...cevir(19, u => { const a = 2.5 - u * 5; return [Math.sin(a) * .78, -Math.cos(a) * .78 + .28]; })]),
  disli: sekil(cevir(40, (u, i) => { const r = i % 4 < 2 ? 1 : .76; return [Math.sin(u * PI2) * r, Math.cos(u * PI2) * r]; })),
  yuzgec: sekil([[0, 0], [.16, .34], [.3, .9], [.42, .62], [.6, .7], [.62, .36], [.82, .3], [.6, 0]]),
  istiridye: sekil([[0, 0], ...cevir(15, (u, i) => { const a = -1.15 + u * 2.46, r = i % 2 ? 1 : .88; return [Math.sin(a) * r, Math.cos(a) * r]; })]),
};
export class Parca {
  constructor(t = 7) { this.A = { p: [], n: [], c: [], k: [], h: [], b: [], i: [] }; this.K = 2; this.ko = [0, 1, 0]; this.hr = [0, 0, 0, 0]; this.r = rast(t); }
  // kemik, büyüme/dönme merkezi, hareket: [yatay dönüş, yüz dönüşü, çırpma, yaylanma]
  bag(k, kok, hr = [0, 0, 0, 0]) { this.K = k; this.ko = kok; this.hr = hr; return this; }
  nokta(p, n, c, kod) { const A = this.A; A.p.push(p.x, p.y, p.z); A.n.push(n.x, n.y, n.z); A.c.push(c[0], c[1], c[2], kod); A.k.push(...this.ko); A.h.push(...this.hr); A.b.push(this.K); }
  ekle(G, renk, o = {}) {
    if (o.mat) m4.copy(o.mat); else { if (o.q) q4.copy(o.q); else q4.setFromEuler(e4.set(...(o.r || [0, 0, 0]), 'YXZ')); m4.compose(v3(o.k || [0, 0, 0]), q4, typeof o.s === 'number' ? V(o.s, o.s, o.s) : V(...(o.s || [1, 1, 1]))); }
    n3.getNormalMatrix(m4); const p = G.attributes.position, n = G.attributes.normal, b = this.A.p.length / 3, a = hex(renk), u = hex(o.ust || renk), k0 = o.kod || 0, k1 = o.ustK ?? k0; G.computeBoundingBox(); const y0 = G.boundingBox.min.y, yh = G.boundingBox.max.y - y0 || 1, N = V();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = (v.y - y0) / yh, c = a.map((x, j) => lp(x, u[j], t)); if (o.boz) v.add(V(this.r() - .5, this.r() - .5, this.r() - .5).multiplyScalar(o.boz)); v.applyMatrix4(m4); N.fromBufferAttribute(n, i).applyMatrix3(n3).normalize(); this.nokta(v, N, c, lp(k0, k1, t)); }
    if (G.index) for (const x of G.index.array) this.A.i.push(b + x); else for (let i = 0; i < p.count; i++) this.A.i.push(b + i); return this;
  }
  // noktalardan geçen incelen boru; yas: [en, kalınlık] yassı kesit
  tup(L, r0, r1, renk, o = {}) {
    const C = new T.CatmullRomCurve3(L.map(v3)), n = o.n || L.length * 4, m = o.m || 7, F = C.computeFrenetFrames(n, false), a = hex(renk), u = hex(o.ust || renk), k0 = o.kod || 0, k1 = o.ustK ?? k0, b = this.A.p.length / 3, [ya, yb] = o.yas || [1, 1], q = V(), N = V();
    for (let i = 0; i <= n; i++) { const t = i / n, c = C.getPointAt(t), R = o.rf ? r0 * o.rf(t) : lp(r0, r1, t), rk = a.map((x, j) => lp(x, u[j], t)); for (let j = 0; j < m; j++) { const w = j / m * PI2, x = Math.cos(w), y = Math.sin(w); N.set(0, 0, 0).addScaledVector(F.normals[i], x / ya).addScaledVector(F.binormals[i], y / yb).normalize(); q.copy(c).addScaledVector(F.normals[i], x * R * ya).addScaledVector(F.binormals[i], y * R * yb); this.nokta(q, N, rk, lp(k0, k1, t)); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const c = b + i * m + j, d = b + i * m + (j + 1) % m; this.A.i.push(c, d, c + m, d, d + m, c + m); }
    for (const [i, s] of [[0, -1], [n, 1]]) { const c = C.getPointAt(i / n); N.copy(F.tangents[i]).multiplyScalar(s); this.nokta(c, N, i ? u : a, i ? k1 : k0); const z = this.A.p.length / 3 - 1; for (let j = 0; j < m; j++) { const p = b + i * m + j, q = b + i * m + (j + 1) % m; s > 0 ? this.A.i.push(z, p, q) : this.A.i.push(z, q, p); } } return this;
  }
  // iki nokta arasında kesik koni
  boru(A, B, r0, r1, renk, o = {}) { const a = v3(A), b = v3(B), d = b.clone().sub(a), L = d.length(); return this.ekle(new T.CylinderGeometry(r1, r0, L, o.n || 8, 1, false), renk, { ...o, k: a.clone().addScaledVector(d, .5), q: new T.Quaternion().setFromUnitVectors(YUK, d.divideScalar(L)) }); }
  // sivri kristal
  kristal(p, yon, L, r, renk, o = {}) { const d = v3(yon).clone().normalize(), q = new T.Quaternion().setFromUnitVectors(YUK, d), a = v3(p), n = o.n || 5; this.ekle(new T.CylinderGeometry(r, r * .7, L * .62, n).toNonIndexed(), renk, { ...o, q, k: a.clone().addScaledVector(d, L * .31) }); const G = new T.ConeGeometry(r, L * .38, n).toNonIndexed(); return this.ekle(G, o.ust || renk, { kod: o.ustK ?? o.kod, q, k: a.clone().addScaledVector(d, L * .81) }); }
  // alev dili
  alev(p, yon, L, r, renk, o = {}) { const d = v3(yon).clone().normalize(), a = v3(p), y = o.bk || [0, .3, -.1]; return this.tup([a, a.clone().addScaledVector(d, L * .35), a.clone().addScaledVector(d, L * .7).add(V(y[0] * L * .3, y[1] * L * .3, y[2] * L * .3)), a.clone().addScaledVector(d, L * .9).add(V(y[0] * L, y[1] * L, y[2] * L))], r, 0, renk, { n: 9, m: 6, rf: t => Math.max(.02, Math.sin(Math.PI * (.22 + t * .78)) ** .8), ...o }); }
  levha(ad, kal, renk, o = {}) { const k = ad + kal; const G = (Parca.LV ||= {})[k] ||= new T.ExtrudeGeometry(SEKIL[ad], { depth: kal, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -kal / 2); return this.ekle(G, renk, o); }
  kure(k, r, renk, o = {}) { return this.ekle(new T.SphereGeometry(r, o.n || 12, o.m || 8), renk, { k, ...o }); }
  tas(k, r, renk, o = {}) { return this.ekle(new T.IcosahedronGeometry(r, o.d ?? 1), renk, { k, ...o }); }
  kutu(k, b, renk, o = {}) { return this.ekle(new T.BoxGeometry(...b), renk, { k, ...o }); }
  halka(k, R, r, renk, o = {}) { return this.ekle(new T.TorusGeometry(R, r, o.m || 6, o.n || 36, o.yay || PI2), renk, { k, ...o }); }
  // kol/bacak çevresinde dolanan kök
  sarmal(A, B, R0, R1, tur, r, renk, o = {}) { const a = v3(A), b = v3(B), d = b.clone().sub(a).normalize(), x = V(0, 0, 1).addScaledVector(d, -d.z).normalize(), y = V().crossVectors(d, x), n = Math.ceil(tur * 7); return this.tup(cevir(n + 1, (_, i) => { const u = i / n, w = u * tur * PI2 + (o.faz || 0), R = lp(R0, R1, u); return a.clone().lerp(b, u).addScaledVector(x, Math.cos(w) * R).addScaledVector(y, Math.sin(w) * R); }), r, r * (o.uc ?? .4), renk, { n: n * 3, m: 5, ...o }); }
  // yaprak öbeği
  obek(c, r, n, R, o = {}) { this.tas(c, r * .72, o.koyu || '2f7a34', { d: 1, boz: r * .2, ust: R[0] }); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, w = i * 2.4 + this.r(), k = Math.sqrt(1 - y * y), d = V(Math.cos(w) * k, y * .9 + .15, Math.sin(w) * k).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), d).multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), this.r() * 6.3)); this.levha('cinar', .02, R[i % R.length], { k: v3(c).clone().addScaledVector(d, r * .78), q, s: r * (o.y || .62) * (.8 + this.r() * .4), kod: o.kod }); } return this; }
  geo() { const A = this.A, n = A.p.length / 3, G = new T.BufferGeometry(), f = (k, a, s, S = Float32Array, nm) => G.setAttribute(k, new T.BufferAttribute(new S(a), s, nm)); f('position', A.p, 3); f('normal', A.n, 3); f('renk4', A.c.map(x => cl(Math.round(x), 0, 255)), 4, Uint8Array, true); f('kok', A.k, 3); f('hr', A.h, 4); const I = new Uint8Array(n * 4), W = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { I[i * 4] = A.b[i]; W[i * 4] = 255; } f('skinIndex', I, 4, Uint8Array); f('skinWeight', W, 4, Uint8Array, true); G.setIndex(A.i); G.boundingSphere = new T.Sphere(V(0, 1, 0), 99); return G; }
}
