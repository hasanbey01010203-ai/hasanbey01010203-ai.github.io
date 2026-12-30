// Arazi: tek çizimde bölünen kare ağaç, katmanlı zemin, yollar, göl
import * as THREE from 'three/webgpu';
import { Fn, vec2, vec3, vec4, float, uniform, texture, textureLoad, ivec2, positionWorld, positionLocal, cameraPosition, mix, smoothstep, saturate, max, min, dot, normalize, pow, exp, abs, fract, floor, length, attribute, uv, varying, step, uniformArray, Loop, viewportSharedTexture, viewportDepthTexture, screenUV, perspectiveDepthToViewZ, cameraNear, cameraFar, positionView, cameraProjectionMatrix, cameraViewMatrix, reflect, If, Break, interleavedGradientNoise, screenCoordinate, bool } from 'three/tsl';
import { U, gur, tx, yuzey, egNormal, nxy, gokRenk, halka, gorusN, sisDugum, sisRenk } from './ortak.js';

async function ac(u) { const r = await fetch(u); if (!r.ok) throw Error(u + ' ' + r.status); let b = await r.arrayBuffer(); const x = new Uint8Array(b, 0, 2); if (x[0] === 0x1f && x[1] === 0x8b) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return new Uint8Array(b); }
export async function araziYukle(kok) {
  const [M, hb, sb] = await Promise.all([fetch(kok + 'veri/harita.json').then(r => r.json()), ac(kok + 'veri/h.bin'), ac(kok + 'veri/boya.bin')]);
  const N = M.N, H = new Float32Array(N * N), s = (M.max - M.min) / 65535; for (let y = 0; y < N; y++) { let q = 0; for (let x = 0; x < N; x++) { const i = y * N + x; q = (q + (hb[i] | hb[N * N + i] << 8)) & 65535; H[i] = M.min + q * s; } }
  // göl kulübesi kıyıda düz bir yere oturur
  M.yer.kulubeB = [257, 32.95, 264, 8, 7, 0]; const duz = (x, z, r, y, k = 9) => { const C = M.W / (N - 1); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const d = Math.max(Math.abs(i * C - M.W / 2 - x), Math.abs(j * C - M.W / 2 - z)) - r; if (d < k) { const w = Math.min(1, Math.max(0, 1 - d / k)), q = w * w * (3 - 2 * w), n = j * N + i; H[n] += (y - H[n]) * q; } } }; duz(257, 264, 6.5, 32.95, 8);
  const S = N - 1, B = new Uint8Array(S * S * 4); for (let k = 0; k < 4; k++) for (let i = 0; i < S * S; i++) B[i * 4 + k] = sb[k * S * S + i];
  return new Arazi(M, H, B);
}
export class Arazi {
  constructor(M, H, B) {
    this.M = M; this.H = H; this.B = B; this.N = M.N; this.W = M.W; this.C = M.W / (M.N - 1); this.su = M.su; this.delik = [];
    const N = M.N, n = new Uint8Array(N * N * 4), C = this.C; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = H[y * N + Math.max(0, x - 1)], b = H[y * N + Math.min(N - 1, x + 1)], c = H[Math.max(0, y - 1) * N + x], d = H[Math.min(N - 1, y + 1) * N + x]; let nx = (a - b) / (2 * C), nz = (c - d) / (2 * C); const l = Math.hypot(nx, 1, nz), i = (y * N + x) * 4; n[i] = nx / l * 127 + 128; n[i + 1] = 127 / l + 128; n[i + 2] = nz / l * 127 + 128; n[i + 3] = 255; }
    const t = (d, w, f, typ, lin) => { const q = new THREE.DataTexture(d, w, w, f, typ); q.minFilter = lin ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter; q.magFilter = lin ? THREE.LinearFilter : THREE.NearestFilter; q.generateMipmaps = lin; q.needsUpdate = true; return q; };
    this.hT = t(H, N, THREE.RedFormat, THREE.FloatType, false); this.nT = t(n, N, THREE.RGBAFormat, THREE.UnsignedByteType, true); this.nT.anisotropy = 4; this.bT = t(B, N - 1, THREE.RGBAFormat, THREE.UnsignedByteType, true);
  }
  // çimensiz yerler: yollar ve bina altları
  maskele(yerler) {
    const N = this.N, d = this.nT.image.data, C = this.C, nok = (x, z, r) => { const u = (x + this.W / 2) / C, v = (z + this.W / 2) / C, q = r / C, a = Math.ceil(q); for (let j = Math.max(0, Math.round(v) - a); j <= Math.min(N - 1, Math.round(v) + a); j++) for (let i = Math.max(0, Math.round(u) - a); i <= Math.min(N - 1, Math.round(u) + a); i++) { const m = Math.hypot(i - u, j - v), k = (j * N + i) * 4 + 3, w = Math.max(0, Math.min(1, m - q + .5)); d[k] = Math.min(d[k], w * 255); } };
    for (const y of Object.values(this.M.yol)) { const w = y.t === 'asfalt' ? y.w + .5 : y.w * .72; for (let i = 1; i < y.p.length; i++) { const a = y.p[i - 1], b = y.p[i], L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.ceil(L / 1.2); for (let k = 0; k < n; k++) nok(a[0] + (b[0] - a[0]) * k / n, a[2] + (b[2] - a[2]) * k / n, w); } }
    for (const [x, z, w, dd, r] of yerler) { const c = Math.cos(r), s = Math.sin(r); for (let a = -w; a <= w; a += 1) for (let b = -dd; b <= dd; b += 1) nok(x + a * c + b * s, z - a * s + b * c, 1); }
    this.nT.needsUpdate = true;
  }
  // işlemci tarafı yükseklik
  // asfaltın araziden yüksekliği (yolun üstünde yürüyen ve dönen her şey buna basar)
  hy(x, z) { return this.h(x, z) + this.yolUst(x, z); }
  yolUst(x, z) {
    if (!this.yolK) { this.yolK = new Map(); for (const y of Object.values(this.M.yol)) { if (y.t !== 'asfalt') continue; const w = y.w + .35, p = y.p; for (let i = 1; i < p.length; i++) { const s = [p[i - 1][0], p[i - 1][2], p[i][0], p[i][2], w], x0 = Math.floor((Math.min(s[0], s[2]) - w) / 8), x1 = Math.floor((Math.max(s[0], s[2]) + w) / 8), z0 = Math.floor((Math.min(s[1], s[3]) - w) / 8), z1 = Math.floor((Math.max(s[1], s[3]) + w) / 8); for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) { const k = a * 4096 + b; (this.yolK.get(k) || this.yolK.set(k, []).get(k)).push(s); } } } }
    let en = 0; for (const [ax, az, bx, bz, w] of this.yolK.get(Math.floor(x / 8) * 4096 + Math.floor(z / 8)) || []) { const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), d = Math.hypot(ax + dx * t - x, az + dz * t - z) / w; if (d < 1) en = Math.max(en, .035 + .05 * (1 - d * d)); } return en;
  }
  h(x, z) { const C = this.C, N = this.N; let u = (x + this.W / 2) / C, v = (z + this.W / 2) / C; u = Math.min(N - 1.001, Math.max(0, u)); v = Math.min(N - 1.001, Math.max(0, v)); const i = u | 0, j = v | 0, a = u - i, b = v - j, H = this.H, k = j * N + i, A = H[k], B = H[k + 1], D = H[k + N], E = H[k + N + 1]; return a + b < 1 ? A + (B - A) * a + (D - A) * b : E + (D - E) * (1 - a) + (B - E) * (1 - b); }
  n(x, z, o = new THREE.Vector3()) { const e = 1.2; return o.set(this.h(x - e, z) - this.h(x + e, z), 2 * e, this.h(x, z - e) - this.h(x, z + e)).normalize(); }
  boya(x, z, k) { const S = this.N - 1, u = Math.min(S - 1, Math.max(0, (x + this.W / 2) / this.C | 0)), v = Math.min(S - 1, Math.max(0, (z + this.W / 2) / this.C | 0)); return this.B[(v * S + u) * 4 + k] / 255; }
  delikte(x, z) { for (const d of this.delik) { const c = Math.cos(d.r), s = Math.sin(d.r), a = (x - d.x) * c - (z - d.z) * s, b = (x - d.x) * s + (z - d.z) * c; if (a > d.x0 && a < d.x1 && b > d.z0 && b < d.z1) return true; } return false; }
  // gölgelendirici tarafı yükseklik
  hG = xz => { const p = xz.add(this.W / 2).div(this.C).clamp(0, this.N - 1.001), i = ivec2(floor(p)), f = fract(p), T = this.hT, L = (x, y) => textureLoad(T, i.add(ivec2(x, y))).r; const a = L(0, 0), b = L(1, 0), c = L(0, 1), d = L(1, 1); return f.x.add(f.y).lessThan(1).select(a.add(b.sub(a).mul(f.x)).add(c.sub(a).mul(f.y)), d.add(c.sub(d).mul(float(1).sub(f.x))).add(b.sub(d).mul(float(1).sub(f.y)))); };
  uvG = xz => xz.add(this.W / 2).div(this.C).add(.5).div(this.N);
  nG = xz => texture(this.nT, this.uvG(xz)).xyz.mul(2).sub(1.0039).normalize();
  zemin(kal) {
    const G = 32, g = new THREE.InstancedBufferGeometry(), P = [], I = []; for (let y = 0; y <= G; y++) for (let x = 0; x <= G; x++) P.push(x, 0, y);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const a = y * (G + 1) + x; (I.push(a, a + G + 1, a + 1, a + 1, a + G + 1, a + G + 2)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const MX = 400; this.kA = new THREE.InstancedBufferAttribute(new Float32Array(MX * 4), 4); this.kA.setUsage(THREE.DynamicDrawUsage); g.setAttribute('kare', this.kA); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    const m = new THREE.MeshStandardNodeMaterial(); this.mZ = m;
    const k = attribute('kare', 'vec4'), gp = positionLocal.xz, w0 = k.xy.add(gp.mul(k.z)), yak = length(w0.sub(U.oyuncu.xz)), mo = smoothstep(k.w.mul(.72), k.w.mul(.96), yak), tek = fract(gp.mul(.5)).mul(2), w = w0.sub(tek.mul(k.z).mul(mo));
    m.positionNode = vec3(w.x, this.hG(w), w.y);
    // delikler (mağara, sığınak girişleri)
    this.dU = uniformArray(Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 1)), 'vec4'); this.dV = uniformArray(Array.from({ length: 6 }, () => new THREE.Vector4(9e5, 9e5, 0, 0)), 'vec4');
    const p = positionWorld, xz = p.xz;
    m.maskNode = Fn(() => { const ok = bool(true).toVar(); Loop(6, ({ i }) => { const d = this.dU.element(i), e = this.dV.element(i), q = xz.sub(d.xy), a = q.x.mul(d.w).sub(q.y.mul(d.z)), b = q.x.mul(d.z).add(q.y.mul(d.w)); ok.assign(ok.and(a.greaterThan(e.x).and(a.lessThan(e.y)).and(b.greaterThan(e.z)).and(b.lessThan(e.w)).not())); }); return ok; })();
    const T = this.doku, u1 = xz.mul(.46), n0 = this.nG(xz), sp = texture(this.bT, xz.add(this.W / 2).div(this.W)), gn = gur(xz.mul(.021)), g2 = gur(xz.mul(.17)), g3 = gur(xz.mul(.0045));
    const D = (i, q) => tx(T.terra_d, q).depth(i), Nn = (i, q) => tx(T.terra_n, q).depth(i);
    const OL = [1, .82, 1.1, 1.3, .7], L = [0, 1, 2, 3, 5].map((k, i) => ({ d: D(k, u1.mul(OL[i])), n: Nn(k, u1.mul(OL[i])) })), cim = smoothstep(.62, .22, sp.a.add(gn.r.sub(.5).mul(.5))).mul(smoothstep(.72, .35, g2.r.mul(.35).add(gn.b.mul(.65)))).mul(sp.g.oneMinus()).mul(sp.b.oneMinus());
    const egim = float(1).sub(n0.y), kayaW = smoothstep(.2, .36, egim.add(g2.g.sub(.5).mul(.12)));
    const lum = c => dot(c.rgb, vec3(.33)), wi = [float(.42).add(sp.r.oneMinus().mul(.6)).mul(cim.mul(.7).oneMinus()), sp.r.mul(1.7), sp.g.mul(1.9), sp.b.mul(2.1), cim.mul(1.7)].map((w, i) => pow(w.mul(lum(L[i].d).mul(1.4).add(.45)).max(0), 3)), top = wi.reduce((a, b) => a.add(b)).add(1e-4);
    let c = vec3(0), nr = vec3(0), pr = float(0); L.forEach((l, i) => { const w = wi[i].div(top); c = c.add((i === 4 ? l.d.rgb.mul(vec3(.80, 1.02, .62)) : l.d.rgb).mul(w)); pr = pr.add(l.d.a.mul(w)); nr = nr.add(nxy(l.n).mul(w)); });
    // renk: gece ormanı koyu ve soğuk tonda
    c = mix(vec3(lum(c)), c, .72).mul(mix(vec3(.44, .45, .34), vec3(.38, .50, .26), saturate(sp.r.mul(gn.r).mul(1.7).add(cim.mul(.45))))).mul(g3.r.mul(.5).add(gn.g.mul(.45)).add(.42)); c = mix(c, c.mul(c).mul(3.2), .45);
    const ku = p.mul(.21), b1 = pow(n0.abs(), vec3(5)), bs = b1.x.add(b1.z).add(1e-3), kx = b1.x.div(bs), kd = mix(D(4, ku.xy), D(4, ku.zy), kx), kn = nxy(mix(Nn(4, ku.xy), Nn(4, ku.zy), kx)), kc = kd.rgb.mul(vec3(.62, .66, .68)).mul(gur(p.xy.mul(.03)).r.mul(.7).add(.5)), yos = smoothstep(.55, .75, n0.y.add(g2.r.mul(.25))).mul(.6);
    const zn = egNormal(n0, normalize(nr).mul(vec3(1.15, 1.15, 1)), 'y'), kz = normalize(n0.add(vec3(kn.x.mul(kx.oneMinus()), kn.y, kn.x.mul(kx)).mul(.9)));
    const cc = mix(c, mix(kc, vec3(.09, .12, .05), yos), kayaW), pp = mix(pr, kd.a, kayaW).clamp(.35, 1), nn = normalize(mix(zn, kz, kayaW));
    const bir = smoothstep(.56, .66, gn.b.add(sp.g.mul(.34)).add(sp.b.mul(.16)).sub(.18).add(U.islak.sub(.6).mul(.35))).mul(smoothstep(.985, .997, n0.y)).mul(U.islak).mul(kayaW.oneMinus()).mul(float(1).sub(U.kar.mul(1.2)).max(0));
    yuzey(m, { renk: cc, puruz: pp, n: nn, emer: .6, birikinti: kal.birikinti ? bir : null });
    const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; me.matrixAutoUpdate = false; this.mesh = me; return me;
  }
  delikYaz() { this.delik.slice(0, 6).forEach((d, i) => { this.dU.array[i].set(d.x, d.z, Math.sin(d.r), Math.cos(d.r)); this.dV.array[i].set(d.x0, d.x1, d.z0, d.z1); }); }
  // kare ağaç: kameradan uzaklığa göre böl, görünmeyeni ele
  guncelle(kam, fr, kal) {
    const A = this.kA.array, W = this.W, x = kam.x, z = kam.z; let n = 0; const kut = this._k ??= new THREE.Box3(), R = kal.zemin;
    const git = (x0, z0, s, d) => {
      const [mn, mx] = this.sinir(x0, z0, s); kut.min.set(x0, mn - 1, z0); kut.max.set(x0 + s, mx + 1, z0 + s); if (!fr.intersectsBox(kut)) return;
      const dx = Math.max(x0 - x, 0, x - x0 - s), dz = Math.max(z0 - z, 0, z - z0 - s), u = Math.hypot(dx, dz), men = s * R;
      if (d > 0 && u < men * .5) { const h = s / 2; git(x0, z0, h, d - 1); git(x0 + h, z0, h, d - 1); git(x0, z0 + h, h, d - 1); git(x0 + h, z0 + h, h, d - 1); return; }
      if (n >= 400) return; if (u > 90 && this.ortulu(kam, x0 + s / 2, mx, z0 + s / 2, s)) return; A[n * 4] = x0; A[n * 4 + 1] = z0; A[n * 4 + 2] = s / 32; A[n * 4 + 3] = d === 4 ? 1e9 : men; n++;
    };
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) git(-W / 2 + i * W / 2, -W / 2 + j * W / 2, W / 2, 4);
    this.mesh.geometry.instanceCount = n; this.kA.needsUpdate = true; this.kareSay = n;
  }
  sinir(x0, z0, s) { this._s ??= new Map(); const k = x0 + ',' + z0 + ',' + s; let r = this._s.get(k); if (!r) { let a = 1e9, b = -1e9; const N = this.N, C = this.C, i0 = Math.round((x0 + this.W / 2) / C), j0 = Math.round((z0 + this.W / 2) / C), q = Math.round(s / C), ad = Math.max(1, q >> 5); for (let j = j0; j <= j0 + q; j += ad) for (let i = i0; i <= i0 + q; i += ad) { const h = this.H[Math.min(N - 1, j) * N + Math.min(N - 1, i)]; if (h < a) a = h; if (h > b) b = h; } this._s.set(k, r = [a, b]); } return r; }
  // tepe arkasında kalan kare çizilmez
  ortulu(k, x, y, z, s) { for (const [a, b] of [[0, 0], [-.5, -.5], [.5, .5], [-.5, .5], [.5, -.5]]) { const X = x + a * s, Z = z + b * s, D = Math.hypot(X - k.x, Z - k.z), n = Math.min(40, D / 12 | 0); let kapali = false; for (let i = 1; i < n; i++) { const t = i / n; if (this.h(k.x + (X - k.x) * t, k.z + (Z - k.z) * t) > k.y + (y + 14 - k.y) * t + 2) { kapali = true; break; } } if (!kapali) return false; } return true; }
  yollar(kal) {
    const gr = new THREE.Group(), T = this.doku; this.yolHat = this.M.yol;
    const m = new THREE.MeshStandardNodeMaterial(); const u = uv(), xz = positionWorld.xz, g = gur(xz.mul(.09)), g2 = gur(xz.mul(.5)), d = tx(T.asfalt_d, u.mul(vec2(1, 1)).div(3.1)), n = nxy(tx(T.asfalt_n, u.div(3.1))), kenar = attribute('kenar', 'float'), n0 = this.nG(xz);
    const cz = smoothstep(.09, .05, u.x.abs()).mul(step(.45, fract(u.y.div(7)))).mul(smoothstep(.35, .6, g2.a.add(g.r.mul(.3)))), kc = smoothstep(.06, .03, kenar.sub(.32).abs()).mul(smoothstep(.4, .6, g2.a.add(g.g.mul(.25))));
    const catlak = smoothstep(.49, .5, gur(xz.mul(.13)).r).mul(smoothstep(.51, .5, gur(xz.mul(.13)).r)).mul(.7);
    let c = d.rgb.mul(vec3(.36, .37, .39)).mul(g.r.mul(.5).add(.75)).mul(catlak.oneMinus()); c = mix(c, vec3(.42, .3, .07), cz.mul(.6)); c = mix(c, vec3(.42, .42, .4), kc.mul(.55));
    c = mix(c, vec3(.05, .042, .03), smoothstep(.55, .05, kenar.add(g2.r.mul(.5)).sub(.2)).mul(.8));
    m.maskNode = kenar.add(g2.a.mul(.5).add(g.b.mul(.35))).greaterThan(.42);
    const bir = smoothstep(.55, .63, g.b.mul(.75).add(gur(xz.mul(.031)).r.mul(.4)).add(U.islak.sub(.7).mul(.3))).mul(U.islak).mul(float(1).sub(U.kar.mul(1.2)).max(0)).mul(smoothstep(.2, .8, kenar));
    yuzey(m, { renk: c, puruz: d.a.mul(.9).add(.08), n: egNormal(n0, n, 'y'), emer: .55, birikinti: bir }); this.mYol = m;
    for (const y of Object.values(this.M.yol)) {
      if (y.t !== 'asfalt') continue; const P = [], K = [], V = [], I = [], pp = y.p, w = y.w + .35, dil = 8; let uz = 0;
      for (let i = 0; i < pp.length; i++) { const a = pp[Math.max(0, i - 1)], b = pp[Math.min(pp.length - 1, i + 1)], c = pp[i]; let dx = b[0] - a[0], dz = b[2] - a[2]; const l = Math.hypot(dx, dz); dx /= l; dz /= l; if (i) uz += Math.hypot(c[0] - pp[i - 1][0], c[2] - pp[i - 1][2]);
        for (let k = 0; k <= dil; k++) { const s = (k / dil * 2 - 1) * w, X = c[0] - dz * s, Z = c[2] + dx * s; P.push(X, this.h(X, Z) + .035 + .05 * (1 - (s / w) ** 2), Z); K.push(Math.min(w - Math.abs(s), 1)); V.push(s, uz); if (i && k) { const q = P.length / 3 - 1, r = q - dil - 1; I.push(r - 1, r, q - 1, q - 1, r, q); } } }
      const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.setAttribute('kenar', new THREE.Float32BufferAttribute(K, 1)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(V, 2)); ge.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); ge.setIndex(I); const me = new THREE.Mesh(ge, m); me.receiveShadow = true; me.matrixAutoUpdate = false; gr.add(me);
    } return gr;
  }
  golSu(kal) {
    const g = new THREE.CircleGeometry(250, 64); g.rotateX(-Math.PI / 2); const m = new THREE.MeshBasicNodeMaterial(); m.transparent = true; m.depthWrite = true; m.fog = false;
    const p = positionWorld, xz = p.xz, a = gur(xz.mul(.05).add(U.t.mul(.006))), b = gur(xz.mul(.13).sub(vec2(U.t.mul(.011), U.t.mul(-.007)))), dn = 1.2; const G = q => gur(q.mul(.05).add(U.t.mul(.006))).b.add(gur(q.mul(.16).sub(vec2(U.t.mul(.013), U.t.mul(-.008)))).b.mul(.5)).add(gur(q.mul(.6).add(U.t.mul(.02))).a.mul(.12));
    const h0 = G(xz), hx = G(xz.add(vec2(.25, 0))), hz = G(xz.add(vec2(0, .25))), sid = U.ruzgar.mul(.22).add(.05), hl = halka(xz), N = normalize(vec3(h0.sub(hx).mul(4).mul(sid).add(hl.x.mul(.12)), 1, h0.sub(hz).mul(4).mul(sid).add(hl.y.mul(.12))));
    const V = normalize(cameraPosition.sub(p)), F = pow(float(1).sub(max(dot(N, V), 0)), 5).mul(.96).add(.02), R0 = reflect(V.negate(), N), R = normalize(vec3(R0.x, R0.y.abs(), R0.z));
    const zY = z => perspectiveDepthToViewZ(z, cameraNear, cameraFar).negate();
    const der = zY(viewportDepthTexture(screenUV).r).sub(positionView.z.negate()), kir = N.xz.mul(.035).mul(saturate(der.mul(.5))), ard = viewportSharedTexture(screenUV.add(kir)).rgb;
    const alt = ard.mul(exp(der.max(0).mul(vec3(-.55, -.33, -.36)))).add(gokRenk(vec3(0, 1, 0)).mul(vec3(.02, .035, .035)).mul(U.kisik));
    // ekran yansıması
    const yan = Fn(() => {
      const c = gokRenk(R).mul(U.kisik).toVar(), O = positionView, D = normalize(cameraViewMatrix.mul(vec4(R, 0)).xyz), ad = kal.yansima; if (!ad) return c;
      const t = float(.6).add(interleavedGradientNoise(screenCoordinate.xy).mul(1.5)).toVar(), hit = float(0).toVar();
      Loop(ad, () => { const q = O.add(D.mul(t)), cp = cameraProjectionMatrix.mul(vec4(q, 1)), s = cp.xy.div(cp.w).mul(vec2(.5, -.5)).add(.5); If(s.x.lessThan(0).or(s.x.greaterThan(1)).or(s.y.lessThan(0)).or(s.y.greaterThan(1)), () => { Break(); }); const z = zY(viewportDepthTexture(s).r), dz = q.z.negate().sub(z); If(dz.greaterThan(0).and(dz.lessThan(t.mul(.35).add(1.5))), () => { const ke = smoothstep(0, .08, s.x).mul(smoothstep(1, .92, s.x)).mul(smoothstep(0, .08, s.y)); c.assign(mix(c, viewportSharedTexture(s).rgb, ke)); Break(); }); t.mulAssign(1.32); }); return c;
    })();
    const H = normalize(V.add(U.isikYon)), sp = pow(max(dot(N, H), 0), 340).mul(9).add(pow(max(dot(N, H), 0), 60).mul(.35)); let c = mix(alt, yan, F).add(U.gunRenk.mul(sp)); const kop = smoothstep(.28, 0, der.add(a.r.mul(.25)).sub(.05)).mul(.12); c = c.add(gokRenk(vec3(0, 1, 0)).mul(kop).mul(U.kisik));
    m.colorNode = mix(c, sisRenk(), sisDugum()); m.opacityNode = saturate(der.mul(8)); const me = new THREE.Mesh(g, m); me.position.set(430, this.su, 230); me.scale.set(.85, 1, .72); me.renderOrder = 5; this.golMesh = me; return me;
  }
}
