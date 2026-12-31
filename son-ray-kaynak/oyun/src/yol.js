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
export let tohum = 1; const DERE = [], KOY = [], TUNEL = [], ENGEL = [], MDN = []; export const SU = -1.6; // bataklık su yüzeyi, ray üstüne göre
export function kur(t) {
  tohum = t; DERE.length = KOY.length = TUNEL.length = ENGEL.length = MDN.length = 0; const r = rast(t * 7 + 11), r2 = rast(t * 19 + 5);
  for (let i = 0; i < 15; i++) { const a = r(), b = r(), c = r(), g = i / 3 | 0; DERE.push(g === 2 ? { s: i * ARALIK + 372 + a * 26, w: 36, d: 25 } : g === 3 ? { s: i * ARALIK + 350 + a * 280, w: 22 + b * 8, d: 5.5 } : { s: i * ARALIK + 340 + a * 300, w: 15 + b * 8, d: 9 + c * 4 }); } // her 10 km'de bir köprü; dağda uzun ve yüksek
  for (let i = 6; i < 9; i++) TUNEL.push({ a: i * ARALIK + 496, b: i * ARALIK + 496 + 4 * Math.round(28 + r2() * 11) }); // karlı dağın üç tüneli
  // raydaki engeller: ilk 10 km'de yok, sonra gittikçe çok
  for (let i = 1; i < 15; i++) { const g = i / 3 | 0, Y = [118 + r2() * 30, 884 + r2() * 40, 556 + r2() * 44], n = i < 4 ? 1 : i < 9 ? 2 : 3, x = r2(); for (let j = 0; j < n; j++) { const q = n === 1 ? +(x < .5) : j, s = i * ARALIK + Y[q], T = [['agac'], ['agac', 'barikat'], ['kaya', 'agac'], ['agac', 'agac', 'barikat'], ['barikat', 'kaya']][g], tip = T[r2() * T.length | 0], d = DERE[i]; if (Math.abs(s - d.s) < d.w + 18 || i % 5 === 4 && s > (i + 1) * ARALIK - 180) continue; ENGEL.push({ no: i * 10 + q, s, tip }); } }
  for (let i = 0; i < 30; i++) KOY.push({ no: i, s: (i >> 1) * ARALIK + (i % 2 ? 762 : 250) + (r() - .5) * 22, yn: r() < .5 ? -1 : 1 }); // iki sığınak arasında iki köy
  // madenler: her 10 km'de 3 kömür, 2 demir, 1-2 altın, 1 elmas. köyün karşı yakasında, köprüden uzakta
  const r3 = rast(t * 23 + 9); for (let i = 0; i < 15; i++) { const d = DERE[i], A = KOY[i * 2].yn, B = KOY[i * 2 + 1].yn, k = () => r3() < .5 ? -1 : 1; [['komur', 322, 11, -A], ['komur', 478, 11.5, k()], ['komur', 690, 11, -B], ['demir', 206, 15, -A], ['demir', 834, 14, -B], ['altin', 712, 22, -B], ['elmas', 602, 30, k()], ...(i ? [['altin', i === 14 ? 660 : 885, 18, k()]] : [])].forEach(([tip, m, u, y], j) => { let s = i * ARALIK + m + r3() * 12; if (Math.abs(s - d.s) < d.w + 14) s = d.s + (s < d.s ? -1 : 1) * (d.w + 15); MDN.push({ no: 1000 + i * 10 + j, s, u: y * (u + r3() * u * .25), tip }); }); }
}
export const dereler = () => DERE, koyler = () => KOY, tuneller = () => TUNEL, engeller = () => ENGEL, madenler = () => MDN, tunelAt = (s, m = 0) => { for (const t of TUNEL) if (s >= t.a - m && s <= t.b + m) return t; return null; };
// bölge payı: n. bölgenin içinde 1, sınırda yumuşar
const BB = 30 * KM, pay = (n, s) => { const x = s - n * BB; return x < -80 || x > BB + 80 ? 0 : yum((x + 80) / 160) * (1 - yum((x - BB + 80) / 160)); };
export const koyAt = s => KOY[cl(Math.floor(s / ARALIK) * 2 + (((s % ARALIK) + ARALIK) % ARALIK > 500 ? 1 : 0), 0, 29)];
const kpad = (s, u) => { if (s < 0) return 0; const k = koyAt(s), d = Math.abs(s - k.s); if (d > 76) return 0; const v = u * k.yn; return (1 - yum((d - 53) / 23)) * (v > 0 ? 1 - yum((v - 60) / 24) : 1 - yum((-v - 12) / 20)); };
export const dereAt = s => DERE[cl(Math.floor(s / ARALIK), 0, 14)];
const pad = (s, a) => { const d = Math.abs(s - Math.round(s / ARALIK) * ARALIK); return (1 - yum((d - 52) / 26)) * (1 - yum((a - 32) / 22)); };
function ham(s, u) {
  const a = Math.abs(u), p = s > SON - 160 ? 1 - yum((s - SON + 160) / 30) * (1 - yum((a - (s > SON ? 56 : 38)) / 24)) : s < -200 ? 1 : 1 - Math.max(pad(s, a), kpad(s, u)), k = yum((a - 6) / 26) * p, o = tohum % 977;
  let h = ZEMIN - .16 * yum((a - 2.6) / 1.4) * (1 - yum((a - 5) / 3)) * p; const dag = pay(2, s), bat = pay(3, s); if (k > 0) h += k * ((gur(s / 44 + o, u / 44) - .42) * 5.5 + (gur(s / 15 + 90, u / 15 + o) - .5) * 1.3 - bat * .5);
  if (a > 70) h += yum((a - 70) / 110) * (6 + 24 * gur(s / 90 + 33, u / 90 + o)) * (.45 + .55 * p) * (1 - .85 * bat); if (dag > 0 && a > 26) h += dag * p * (yum((a - 26) / 60) * (5 + 13 * gur(s / 60 + 11, u / 50 + o)) + yum((a - 80) / 90) * 34 * gur(s / 75 + 5, u / 80));
  if (dag > 0 && a > 2.6) { const T = tunelAt(s); if (T) { h += 12.4 * yum((a - 3.4) / 2.8) * (1 - yum((a - 60) / 70)); if (a > 6.5) h += yum((a - 6.5) / 26) * (3 + 11 * gur(s / 28 + 7, u / 24)) * (1 - yum((a - 60) / 70)); } }
  if (s > SON + 2) h -= 26 * yum((s - SON - 6.5) / 9) * (1 - yum((s - SON - 55) / 9)); // San Esperanza'nın önündeki uçurum
  const d = dereAt(s), e = Math.abs(s + (gur(u / 30, o) - .5) * 9 * cl(a / 14) - d.s); if (e < d.w) h -= d.d * yum((d.w - e) / (d.w * .62)); if (bat > 0 && h < SU - 1.15) h = lerp(h, SU - 1.15, bat); return h;
}
// su yüksekliği (ray üstüne göre); su yoksa null
export function suY(s, u) { const g = bolgeNo(s); if (g < 1) return null; const d = dereAt(s), ic = Math.abs(s - d.s) < d.w * .85; if (g === 3) return ic || Math.abs(u) > 7 ? SU : null; if (!ic || Math.abs(u) > 200) return null; return nokta(d.s, _w).y - nokta(s, _w).y + ZEMIN - d.d + 1.5; }
const _w = {}; // elektrik direkleri 50 metrede bir; sığınakta duvarın dışından geçer
export const direkU = s => { const S = Math.round(s / ARALIK) * ARALIK; return S > 0 && Math.abs(s - S) < 80 ? -28.5 : -8.6; }, direkS = s => Math.floor(s / 50) * 50 + 25;
export const DS = 4, KOL = (() => { const p = [2.6, 4.2, 6.5, 9, 12, 16, 21, 27, 34, 42, 51, 61, 73, 88, 106, 130, 160, 200]; return [...p.slice().reverse().map(v => -v), 0, ...p]; })();
export const hamY = ham;
// ağın kendisiyle aynı üçgenler: ayak yere tam basar. dönen değer ray üstüne göre
export function zemin(s, u) { const i = Math.floor(s / DS), a = i * DS; let j = 0; while (j < KOL.length - 2 && KOL[j + 1] <= u) j++; const f = cl((s - a) / DS), g = cl((u - KOL[j]) / (KOL[j + 1] - KOL[j])), A_ = ham(a, KOL[j]), D = ham(a + DS, KOL[j + 1]); if (f > g) { const B = ham(a + DS, KOL[j]); return A_ + (B - A_) * f + (D - B) * g; } const C = ham(a, KOL[j + 1]); return A_ + (C - A_) * g + (D - C) * f; }
const _t = {}; export function zeminDunya(x, z) { ters(x, z, _t); return nokta(_t.s, _n).y + zemin(_t.s, _t.u); }

// ---- bölgeler ---- gor: görüş payı, hava: 1 kar 2 sis 3 kül, su rengi, dir: direk kıvılcımı
export const BOLGE = [
  { ad: 'Rattlesnake Desert', tr: 'Çöl. Zombiler yavaş', kum: 0xd9a066, kum2: 0xc98a55, kaya: 0xb8653f, kaya2: 0x96502f, sis: 0xf0cfa0, gor: 1, hava: 0, su: 0x3f7f92 },
  { ad: 'Buffalo Prairie', tr: 'Bozkır. Koşan zombiler ve atlı haydutlar', kum: 0xb4ab58, kum2: 0x959a4c, kaya: 0x9c7f62, kaya2: 0x7d654e, sis: 0xe6e6c0, gor: 1, hava: 0, su: 0x3f86a0 },
  { ad: 'Frostfang Mountains', tr: 'Karlı dağ. Gece kurt adam avlanır', kum: 0xf0f4f7, kum2: 0xd6e2ec, kaya: 0x76828f, kaya2: 0x5c6875, sis: 0xd9e6f2, gor: .82, hava: 1, su: 0x9fd2e6 },
  { ad: 'Hollowmoor Swamp', tr: 'Sisli bataklık. Zehirliden uzak dur', kum: 0x66733f, kum2: 0x505f36, kaya: 0x5b5f4c, kaya2: 0x474c3d, sis: 0xa3b596, gor: .5, hava: 2, su: 0x3c5140 },
  { ad: 'The Scorched Land', tr: 'Yanık topraklar. Direklere yaklaşma', kum: 0x54443e, kum2: 0x3d3230, kaya: 0x3b3336, kaya2: 0x2a2528, sis: 0xc08a6c, gor: .74, hava: 3, su: 0xff6a1e }
];
export const bolgeNo = s => cl(Math.floor(s / (30 * KM)), 0, 4);
// basılan yer: arazi ve üstündeki ray yatağı (taş + travers). köprüde tabliyenin kendi kutusu var
export function basilan(s, u) { const z = zemin(s, u), a = Math.abs(u); if (a > 2.05 || s > SON + 5 && s < SON + 65 || s < BAS) return z; const d = dereAt(s); if (Math.abs(s - d.s) < d.w + 1.5) return z; return Math.max(z, a < 1.27 ? -.15 : a < 1.47 ? -.25 : lerp(-.25, -.6, (a - 1.47) / .58)); }
