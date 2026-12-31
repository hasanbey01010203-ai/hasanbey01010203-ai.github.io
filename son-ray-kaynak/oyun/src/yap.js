// Köşeli model kurucu: kutu, silindir ve yazılar tek ağda birleşir. renk + desen + metre cinsinden doku yeri her köşede durur.
import * as THREE from 'three';
export const D = { duz: 0, tahta: 1, metal: 2, tugla: 3, toprak: 4, tas: 5, isik: 6, oluk: 7, bez: 8, siva: 9, komur: 10, tas2: 11, yaprak: 12, su: 13, kor: 14 };
const V = () => new THREE.Vector3(), _a = V(), _b = V(), _c = V(), _r = new THREE.Color(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(1, 1, 1);
const onb = new Map(); export const renk = h => { let c = onb.get(h); if (!c) { _r.setHex(h); onb.set(h, c = [_r.r, _r.g, _r.b]); } return c; }; // doğrusal
export class Yap {
  constructor() { this.p = []; this.n = []; this.c = []; this.t = []; this.d = []; this.e = []; this.kol = []; this.yz = []; this.M = new THREE.Matrix4(); this.yi = []; this.yaw = 0; this.K = new THREE.Matrix4(); }
  it(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { this.yi.push(this.M.clone(), this.yaw); this.M.multiply(new THREE.Matrix4().compose(_a.set(x, y, z).clone(), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s)); this.yaw += ry; return this; }
  cek() { this.yaw = this.yi.pop(); this.M = this.yi.pop(); return this; }
  yuz(L, c, tip, uv, kn, nr) { // dörtgen ya da üçgen: köşeler saat yönünün tersine
    const q = L.map(v => v.clone().applyMatrix4(this.K)); _a.subVectors(q[1], q[0]); _b.subVectors(q[2], q[0]); _c.crossVectors(_a, _b); if (_c.lengthSq() < 1e-12 && q[3]) { _a.subVectors(q[2], q[0]); _b.subVectors(q[3], q[0]); _c.crossVectors(_a, _b); } _c.normalize();
    for (const i of q.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) { this.p.push(q[i].x, q[i].y, q[i].z); this.n.push(_c.x, _c.y, _c.z); this.c.push(c[0], c[1], c[2]); this.d.push(uv[i][0], uv[i][1]); this.t.push(tip); if (nr) { _b.copy(nr[i]).transformDirection(this.K); const u = this.n.length; this.n[u - 3] = _b.x; this.n[u - 2] = _b.y; this.n[u - 1] = _b.z; } if (kn) this.e.push(...[[0, kn[0], 0, kn[1]], [kn[0], 0, 0, kn[1]], [kn[0], 0, kn[1], 0], [0, kn[0], kn[1], 0]][i]); else this.e.push(9, 9, 9, 9); }
  }
  // x,z orta; y ALT kenar. o: ry rx rz dönüş, dar üst yüz oranı, ust üst renk, k çarpışma, yon 'x'|'y'|'z' tahta yönü, alt altı da çiz
  kutu(x, y, z, w, h, d, r, tip = 0, o = {}) {
    this.K.compose(_a.set(x, y + h / 2, z).clone(), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), _s).premultiply(this.M);
    const X = w / 2, Y = h / 2, Z = d / 2, a = o.dar ?? 1, b = o.darz ?? a, kx = o.kx || 0, kz = o.kz || 0, c = renk(r), u = renk(o.ust ?? r), P = (i, j, k) => new THREE.Vector3(j > 0 ? i * X * a + kx : i * X, j * Y, j > 0 ? k * Z * b + kz : k * Z);
    const uv = (U, W, dik) => dik ? [[0, 0], [0, U], [W, U], [W, 0]] : [[0, 0], [U, 0], [U, W], [0, W]], y_ = o.yon, of = (x * 1.7 + z * .9 + y) % 7, kay = L => L.map(q => [q[0] + of, q[1]]);
    const ken = Math.min(w, h, d) > .09 && tip !== 6 ? (p, q) => [p, q] : () => null, yan = (U) => kay(uv(U, h, y_ === 'y' || (!y_ && h > U * 1.2)));
    this.yuz([P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], c, tip, yan(w), ken(w, h)); this.yuz([P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1)], c, tip, yan(w), ken(w, h));
    this.yuz([P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1)], c, tip, yan(d), ken(d, h)); this.yuz([P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1)], c, tip, yan(d), ken(d, h));
    const us = kay(uv(w, d, y_ ? y_ === 'z' : d > w)); if (a > .01 || b > .01) this.yuz([P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1)], u, tip, us, ken(w, d));
    if (o.alt !== 0) this.yuz([P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1)], c.map(v => v * .72), tip, us);
    if (o.k) this.engel(x, y, z, w, h, d, o.ry || 0, o.k === 1 ? null : o.k); return this;
  }
  engel(x, y, z, w, h, d, ry = 0, ek) { const m = new THREE.Vector3(x, y + h / 2, z).applyMatrix4(this.M), a = this.yaw + ry; this.kol.push({ x: m.x, y: m.y, z: m.z, hx: w / 2, hy: h / 2, hz: d / 2, c: Math.cos(a), s: Math.sin(a), yaw: a, ...ek }); return this; }
  // silindir: y alt/başlangıç; eks 'x'|'y'|'z'. r2 üst yarıçap
  sil(x, y, z, r, h, rk, tip = 0, o = {}) {
    const n = Math.max(o.n || 14, r > .3 && (o.n || 9) > 8 ? 16 : 0), r2 = o.r2 ?? r, c = renk(rk), u = renk(o.ust ?? rk), e = o.eks || 'y'; this.K.compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(e === 'z' ? Math.PI / 2 : (o.rx || 0), o.ry || 0, e === 'x' ? -Math.PI / 2 : (o.rz || 0), 'YXZ')), _s).premultiply(this.M);
    const P = (i, R, y) => new THREE.Vector3(Math.cos(i / n * Math.PI * 2) * R, y, -Math.sin(i / n * Math.PI * 2) * R), g = Math.PI * 2 * r / n, eg = (r - r2) / (h || 1), N = i => new THREE.Vector3(Math.cos(i / n * Math.PI * 2), eg, -Math.sin(i / n * Math.PI * 2)).normalize(), yu = n > 8;
    for (let i = 0; i < n; i++) { this.yuz([P(i, r, 0), P(i + 1, r, 0), P(i + 1, r2, h), P(i, r2, h)], c, tip, o.boy ? [[0, i * g], [0, i * g + g], [h, i * g + g], [h, i * g]] : [[i * g, 0], [i * g + g, 0], [i * g + g, h], [i * g, h]], null, yu && [N(i), N(i + 1), N(i + 1), N(i)]); if (o.kapak !== 0) { if (r2 > .01) this.yuz([P(i, r2, h), P(i + 1, r2, h), new THREE.Vector3(0, h, 0)], u, tip, [[0, 0], [g, 0], [0, r]]); this.yuz([P(i + 1, r, 0), P(i, r, 0), new THREE.Vector3(0, 0, 0)], u, tip, [[0, 0], [g, 0], [0, r]]); } }
    if (o.k) this.engel(x, y, z, r * 1.75, h, r * 1.75, 0); return this;
  }
  // iki yüzlü ince yaprak: a'dan b'ye, ucu sivri. uc: sivri değilse uç genişliği
  serit(a, b, w, r, uc = 0, yan) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), n = yan ? new THREE.Vector3(...yan) : new THREE.Vector3(d.z, 0, -d.x); if (n.lengthSq() < 1e-6) n.set(1, 0, 0); n.normalize(); const e = v => v.multiplyScalar(1), P = (o, k) => o.clone().addScaledVector(n, k), c = renk(r); this.K.copy(this.M); const L = uc ? [P(A, -w / 2), P(A, w / 2), P(B, uc / 2), P(B, -uc / 2)] : [P(A, -w / 2), P(A, w / 2), B], N = new THREE.Vector3(d.x * .4, 1, d.z * .4).normalize(), uv = L.map(() => [0, 0]), nr = L.map(() => N); this.yuz(L, c.map(v => v), 0, uv, null, nr); this.yuz([...L].reverse(), c.map(v => v * .86), 0, uv, null, nr); return this; }
  // düz üçgen: a b c köşeleri, yukarı bakar
  yuz3(a, b, c, r, tip = 0) { this.K.copy(this.M); this.yuz([a, b, c].map(v => new THREE.Vector3(...v)), renk(r), tip, [[0, 0], [1, 0], [1, 1]]); return this; }
  // düzensiz taş/yaprak kümesi: bozulmuş küre. o: {t tohum, boz bozulma, yum yumuşak, ust üst renk, det ayrıntı}
  tas(x, y, z, w, h, d, r, tip = 0, o = {}) {
    const g = new THREE.IcosahedronGeometry(1, o.det ?? 1), P = g.attributes.position, c = renk(r), u = renk(o.ust ?? r), t = o.t || 1, a = o.boz ?? .22; this.K.compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(0, o.ry || 0, o.rz || 0, 'YXZ')), _s).premultiply(this.M);
    const V3 = i => { const v = new THREE.Vector3().fromBufferAttribute(P, i), k = 1 + a * (Math.sin(v.x * 5.1 + t * 3.7) * Math.sin(v.y * 4.3 + t * 1.9) + Math.sin(v.z * 6.7 + t * 2.3) * .6); return v.multiplyScalar(k); };
    for (let i = 0; i < P.count; i += 3) { const L = [V3(i), V3(i + 1), V3(i + 2)], my = (L[0].y + L[1].y + L[2].y) / 3, nr = o.yum ? L.map(v => v.clone().normalize()) : null; for (const v of L) { v.x *= w / 2; v.y *= h / 2; v.z *= d / 2; } if (my < -.8 && o.dip !== 1) continue; const f = .78 + .22 * Math.min(1, Math.max(0, my + .8)), k = my > .42 ? u : c; this.yuz(L, k.map(q => q * f), tip, L.map(v => [v.x + v.z, v.y]), null, nr); }
    g.dispose(); if (o.k) this.engel(x, y - h * .4, z, w * .72, h * .82, d * .72, o.ry || 0); return this;
  }
  // katmanlı kaya kulesi: düzensiz çokgen dilimler. L: [[yükseklik, yarıçap, renk], ...]
  kule(x, y, z, L, o = {}) {
    const n = o.n || 11, t = o.t || 1, ez = o.ez || .8, B = i => 1 + .2 * Math.sin(i * 2.4 + t) + .13 * Math.sin(i * 5.3 + t * 2.7); this.K.makeTranslation(x, y, z).premultiply(this.M); const P = (i, r, h) => { const a = i / n * Math.PI * 2, k = r * B(i % n); return new THREE.Vector3(Math.cos(a) * k, h, -Math.sin(a) * k * ez); };
    for (let q = 0; q < L.length - 1; q++) { const [h0, r0, c0] = L[q], [h1, r1] = L[q + 1], c = renk(c0); for (let i = 0; i < n; i++) { const g = r0 * 6.28 / n; this.yuz([P(i, r0, h0), P(i + 1, r0, h0), P(i + 1, r1, h1), P(i, r1, h1)], c.map(v => v * (.93 + .14 * ((i * 7 + q * 3) % 5) / 5)), D.tas2, [[i * g, h0], [i * g + g, h0], [i * g + g, h1], [i * g, h1]]); } }
    const s = L[L.length - 1], c = renk(s[2]); for (let i = 0; i < n; i++) this.yuz([P(i, s[1], s[0]), P(i + 1, s[1], s[0]), new THREE.Vector3(0, s[0] + s[1] * .05, 0)], c, D.toprak, [[0, 0], [1, 0], [1, 1]]); return this;
  }
  // iki nokta arası çubuk
  cubuk(a, b, k, r, tip = 0, o = {}) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), ry = Math.atan2(d.x, d.z), rx = -Math.asin(d.y / L); return this.kutu((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - k / 2, (a[2] + b[2]) / 2, o.w || k, k, L, r, tip, { rx, ry, ...o }); }
  // yazı: yazi.js harf atlasından dörtgenler. x,y,z orta nokta; yüzü +z'ye bakar
  yazi(m, x, y, z, boy, r = 0xffffff, o = {}) { this.K.compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, 0, 'YXZ')), _s).premultiply(this.M); this.yz.push({ m, boy, r: renk(r), K: this.K.clone(), en: o.en }); return this; }
  geo() { const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3)); g.setAttribute('doku', F(this.d, 2)); g.setAttribute('tip', F(this.t, 1)); while (this.e.length < this.t.length * 4) this.e.push(9, 9, 9, 9); g.setAttribute('kenar', F(this.e, 4)); g.computeBoundingSphere(); return g; }
}
