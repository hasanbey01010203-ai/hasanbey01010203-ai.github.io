// Ray çizgisi ve arazi. Her şey ray boyunca metre (s) ve raydan yana metre (u) ile yerleştirilir. 1 oyun km'si = 100 m.
export const KM = 100, SON = 150 * KM, ARALIK = 10 * KM, BAS = -90, ZEMIN = -.55; // ZEMIN: ray üstüne göre toprak
export const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, yum = t => { t = cl(t); return t * t * (3 - 2 * t); };
// tohumlu rastgele
export const rast = t => { let a = t >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
const h2 = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const gur = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j), h2(i + 1, j), f), lerp(h2(i, j + 1), h2(i + 1, j + 1), f), g); };

// ---- ray tablosu: 2 metrede bir nokta ----
const T0 = -600, T1 = SON + 1000, AD = 2, N = (T1 - T0) / AD + 1, X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), A = new Float64Array(N);
const maske = s => { const d = Math.abs(s - Math.round(s / ARALIK) * ARALIK); return s < 40 || s > SON - 60 ? 0 : yum((d - 75) / 140); }; // duraklarda ray düz
const yon = s => maske(s) * (.2 * Math.sin(s / 200 + .7) + .1 * Math.sin(s / 90 + 2.1)), egim = s => maske(s) * (.015 * Math.sin(s / 260 + .4) + .01 * Math.sin(s / 140 + 1));
{ const i0 = -T0 / AD; for (const y of [1, -1]) for (let i = i0 + y; i >= 0 && i < N; i += y) { const o = T0 + (i - y * .5) * AD, a = yon(o); X[i] = X[i - y] + Math.sin(a) * AD * y; Z[i] = Z[i - y] - Math.cos(a) * AD * y; Y[i] = Y[i - y] + egim(o) * AD * y; } for (let i = 0; i < N; i++) A[i] = yon(T0 + i * AD); }
// s'deki ray noktası. yaw: three.js dönüşü (ileri = -z)
export function nokta(s, o = {}) { const f = cl((s - T0) / AD, 0, N - 1.001), i = Math.floor(f), t = f - i, a = lerp(A[i], A[i + 1], t); o.x = lerp(X[i], X[i + 1], t); o.y = lerp(Y[i], Y[i + 1], t); o.z = lerp(Z[i], Z[i + 1], t); o.yaw = -a; o.sn = Math.sin(a); o.cs = Math.cos(a); return o; }
const _n = {};
export function yer(s, u, o = {}) { nokta(s, _n); o.x = _n.x + _n.cs * u; o.z = _n.z + _n.sn * u; o.yaw = _n.yaw; o.ry = _n.y; return o; }
// dünya → (s,u)
export function ters(x, z, o = {}) { let a = 0, b = N - 1; while (b - a > 1) { const m = a + b >> 1; if (Z[m] > z) a = m; else b = m; } let s = T0 + a * AD; for (let k = 0; k < 7; k++) { nokta(s, _n); const d = (x - _n.x) * _n.sn - (z - _n.z) * _n.cs; s += d * .9; if (Math.abs(d) < 1e-4) break; } nokta(s, _n); o.s = s; o.u = (x - _n.x) * _n.cs + (z - _n.z) * _n.sn; return o; }

// ---- arazi ----
export let tohum = 1; const DERE = [], KOY = [];
export function kur(t) {
  tohum = t; DERE.length = KOY.length = 0; const r = rast(t * 7 + 11);
  for (let i = 0; i < 15; i++) DERE.push({ s: i * ARALIK + 340 + r() * 300, w: 15 + r() * 8, d: 9 + r() * 4 }); // her 10 km'de bir köprü
  for (let i = 0; i < 30; i++) KOY.push({ no: i, s: (i >> 1) * ARALIK + (i % 2 ? 762 : 250) + (r() - .5) * 22, yn: r() < .5 ? -1 : 1 }); // iki sığınak arasında iki köy
}
export const dereler = () => DERE, koyler = () => KOY;
export const koyAt = s => KOY[cl(Math.floor(s / ARALIK) * 2 + (((s % ARALIK) + ARALIK) % ARALIK > 500 ? 1 : 0), 0, 29)];
const kpad = (s, u) => { if (s < 0) return 0; const k = koyAt(s), d = Math.abs(s - k.s); if (d > 76) return 0; const v = u * k.yn; return (1 - yum((d - 53) / 23)) * (v > 0 ? 1 - yum((v - 60) / 24) : 1 - yum((-v - 12) / 20)); };
export const dereAt = s => DERE[cl(Math.floor(s / ARALIK), 0, 14)];
const pad = (s, a) => { const d = Math.abs(s - Math.round(s / ARALIK) * ARALIK); return (1 - yum((d - 52) / 26)) * (1 - yum((a - 32) / 22)); };
function ham(s, u) {
  const a = Math.abs(u), p = s > SON - 200 || s < -200 ? 1 : 1 - Math.max(pad(s, a), kpad(s, u)), k = yum((a - 6) / 26) * p, o = tohum % 977;
  let h = ZEMIN - .16 * yum((a - 2.6) / 1.4) * (1 - yum((a - 5) / 3)) * p; if (k > 0) h += k * ((gur(s / 44 + o, u / 44) - .42) * 5.5 + (gur(s / 15 + 90, u / 15 + o) - .5) * 1.3);
  if (a > 70) h += yum((a - 70) / 110) * (6 + 24 * gur(s / 90 + 33, u / 90 + o)) * (.45 + .55 * p);
  const d = dereAt(s), e = Math.abs(s + (gur(u / 30, o) - .5) * 9 * cl(a / 14) - d.s); if (e < d.w) h -= d.d * yum((d.w - e) / (d.w * .62)); return h;
}
export const DS = 4, KOL = (() => { const p = [2.6, 4.2, 6.5, 9, 12, 16, 21, 27, 34, 42, 51, 61, 73, 88, 106, 130, 160, 200]; return [...p.slice().reverse().map(v => -v), 0, ...p]; })();
export const hamY = ham;
// ağın kendisiyle aynı üçgenler: ayak yere tam basar. dönen değer ray üstüne göre
export function zemin(s, u) { const i = Math.floor(s / DS), a = i * DS; let j = 0; while (j < KOL.length - 2 && KOL[j + 1] <= u) j++; const f = cl((s - a) / DS), g = cl((u - KOL[j]) / (KOL[j + 1] - KOL[j])), A_ = ham(a, KOL[j]), D = ham(a + DS, KOL[j + 1]); if (f > g) { const B = ham(a + DS, KOL[j]); return A_ + (B - A_) * f + (D - B) * g; } const C = ham(a, KOL[j + 1]); return A_ + (C - A_) * g + (D - C) * f; }
const _t = {}; export function zeminDunya(x, z) { ters(x, z, _t); return nokta(_t.s, _n).y + zemin(_t.s, _t.u); }

// ---- bölgeler ----
export const BOLGE = [
  { ad: 'Çöl', kum: 0xd9a066, kum2: 0xc98a55, kaya: 0xb8653f, kaya2: 0x96502f, sis: 0xf0cfa0 },
  { ad: 'Bozkır', kum: 0xb9a860, kum2: 0x9c9650, kaya: 0x9c7f62, kaya2: 0x7d654e, sis: 0xe6d9b0 },
  { ad: 'Kar Geçidi', kum: 0xe9eef2, kum2: 0xcfdbe4, kaya: 0x7d8792, kaya2: 0x626c78, sis: 0xd5e0ea },
  { ad: 'Sisli Bataklık', kum: 0x5f6b43, kum2: 0x4d5a3a, kaya: 0x5b5f4c, kaya2: 0x474c3d, sis: 0xa8b59a },
  { ad: 'Yanık Topraklar', kum: 0x5a4a44, kum2: 0x463a37, kaya: 0x3b3336, kaya2: 0x2c272a, sis: 0xb48a78 }
];
export const bolgeNo = s => cl(Math.floor(s / (30 * KM)), 0, 4);
