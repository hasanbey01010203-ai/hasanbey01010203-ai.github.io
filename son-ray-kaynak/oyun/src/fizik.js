// Çerçeveli hareket: her cisim ya dünyada (f = -1) ya da bir vagonun kendi koordinatında (f = 0,1,2…) yaşar.
// Tren üstünde titreme ve kayma bu yüzden olmaz: vagonun içindeki yer, tren ne yaparsa yapsın sabittir.
import * as THREE from 'three';
import { ters, basilan, nokta } from './yol.js';
import { YERCEKIMI } from './deger.js';
export const C = []; // vagon çerçeveleri: { M, Mi, yaw, v:Vector3 (dünya hızı), kol:[], boy, x,y,z }
export const kutuKaynak = { dunya: () => [] };
const v3 = () => new THREE.Vector3(), _a = v3(), _b = v3(), _p = v3(), _t = {}, _n = {};
export const dunyaya = (f, p, o = v3()) => f < 0 ? o.copy(p) : o.copy(p).applyMatrix4(C[f].M);
export const yerele = (f, p, o = v3()) => f < 0 ? o.copy(p) : o.copy(p).applyMatrix4(C[f].Mi);
const Yaw = f => f < 0 ? 0 : C[f].yaw;
export function donYon(v, a) { const c = Math.cos(a), s = Math.sin(a), x = v.x * c + v.z * s; v.z = -v.x * s + v.z * c; v.x = x; return v; } // y ekseninde a kadar döndür
export function cerceveDegis(o, g) { if (o.f === g) return; const w = dunyaya(o.f, o.p, _a), d = Yaw(o.f) - Yaw(g); donYon(o.v, Yaw(o.f)); if (o.f >= 0) o.v.add(C[o.f].v); if (g >= 0) o.v.sub(C[g].v); donYon(o.v, -Yaw(g)); yerele(g, w, o.p); if (o.yaw !== undefined) o.yaw += d; o.f = g; o.degisti = 1; }
// ---- yakındaki kutuları cismin çerçevesine topla ----
const HAV = Array.from({ length: 400 }, () => ({ x: 0, y: 0, z: 0, hx: 0, hy: 0, hz: 0, c: 1, s: 0, f: -1, a: null })); let nK = 0;
function ekle(k, kf, f) {
  const o = HAV[nK]; if (!o) return; let yaw = k.yaw || 0; if (kf === f) { o.x = k.x; o.y = k.y; o.z = k.z; o.c = k.c; o.s = k.s; } else { _a.set(k.x, k.y, k.z); dunyaya(kf, _a, _b); yerele(f, _b, _a); o.x = _a.x; o.y = _a.y; o.z = _a.z; yaw += Yaw(kf) - Yaw(f); o.c = Math.cos(yaw); o.s = Math.sin(yaw); }
  o.hx = k.hx; o.hy = k.hy; o.hz = k.hz; o.f = kf; o.a = k; nK++;
}
function topla(o, r, h) {
  nK = 0; const w = dunyaya(o.f, o.p, _p), wx = w.x, wy = w.y, wz = w.z;
  for (let i = 0; i < C.length; i++) { const c = C[i]; if (Math.hypot(c.x - wx, c.z - wz) > c.boy / 2 + 4) continue; const l = yerele(i, w, _b), lx = l.x, ly = l.y, lz = l.z; for (const k of c.kol) { if (k.kapali) continue; const e = Math.max(k.hx, k.hz) + r + 1.1; if (Math.abs(k.x - lx) < e && Math.abs(k.z - lz) < e && Math.abs(k.y - ly - h / 2) < k.hy + h / 2 + 1.4) ekle(k, i, o.f); } }
  for (const L of kutuKaynak.dunya(wx, wz)) for (const k of L) { if (k.kapali) continue; const e = Math.max(k.hx, k.hz) * 1.42 + r + 1.1; if (Math.abs(k.x - wx) < e && Math.abs(k.z - wz) < e && Math.abs(k.y - wy - h / 2) < k.hy + h / 2 + 1.4) ekle(k, -1, o.f); }
}
// kutu yerelinde yatay uzaklık: <0 içeride
function yatay(k, x, z, r, it) {
  const dx = x - k.x, dz = z - k.z, lx = dx * k.c - dz * k.s, lz = dx * k.s + dz * k.c, qx = Math.max(-k.hx, Math.min(k.hx, lx)), qz = Math.max(-k.hz, Math.min(k.hz, lz)); let nx = lx - qx, nz = lz - qz, d = Math.hypot(nx, nz); if (d >= r) return false; if (!it) return true;
  if (d > 1e-6) { const m = (r - d) / d; nx *= m; nz *= m; } else { const ax = k.hx - Math.abs(lx), az = k.hz - Math.abs(lz); if (ax < az) { nx = (ax + r) * Math.sign(lx || 1); nz = 0; } else { nz = (az + r) * Math.sign(lz || 1); nx = 0; } }
  it.x = nx * k.c + nz * k.s; it.z = -nx * k.s + nz * k.c; return true;
}
const _i = { x: 0, z: 0 };
// toprak yüksekliği, cismin çerçevesinde
export function toprak(f, p) { const w = dunyaya(f, p, _a); ters(w.x, w.z, _t); const y = nokta(_t.s, _n).y + basilan(_t.s, _t.u); if (f < 0) return y; w.y = y; return yerele(f, w, _b).y; }
/* cisim: { f, p, v, yaw?, yer }  a: { r, h, basamak, istek:{x,z} (çerçevede istenen yön), tirman } */
export function adim(o, dt, a) {
  const { r, h } = a, bas = a.basamak ?? .3; let kal = dt; o.merdiven = 0; o.carp = 0;
  while (kal > 1e-5) {
    const t = Math.min(kal, 1 / 60); kal -= t; topla(o, r, h); const p = o.p, v = o.v, y0 = p.y;
    // merdiven: gövde değiyorsa ve içeri doğru yürünüyorsa tırman
    let mer = null; if (a.tirman && a.istek) for (let i = 0; i < nK; i++) { const k = HAV[i]; if (!k.a.mer || !yatay(k, p.x, p.z, r + .12) || p.y > k.y + k.hy || p.y + h * .8 < k.y - k.hy) continue; const nx = k.a.mer[0] * k.c + k.a.mer[1] * k.s, nz = -k.a.mer[0] * k.s + k.a.mer[1] * k.c; if (a.istek.x * nx + a.istek.z * nz > .3) { mer = k; break; } }
    if (mer) { if (mer.f !== o.f) { cerceveDegis(o, mer.f); topla(o, r, h); } v.y = a.tirman; o.merdiven = 1; o.yer = 0; } else v.y -= YERCEKIMI * t;
    // yatay
    p.x += v.x * t; p.z += v.z * t;
    for (let g = 0; g < 2; g++) for (let i = 0; i < nK; i++) { const k = HAV[i]; if (k.a.mer) continue; const ust = k.y + k.hy, alt = k.y - k.hy; if (ust <= p.y + (o.yer || mer ? bas : .12) || alt >= p.y + h) continue; if (!yatay(k, p.x, p.z, r, _i)) continue; p.x += _i.x; p.z += _i.z; const L = Math.hypot(_i.x, _i.z) || 1, nx = _i.x / L, nz = _i.z / L, d = v.x * nx + v.z * nz; if (d < 0) { v.x -= nx * d; v.z -= nz * d; } o.carp = 1; }
    // dikey
    p.y += v.y * t; let ze = toprak(o.f, p), zf = -1, zk = null;
    for (let i = 0; i < nK; i++) { const k = HAV[i]; if (k.a.mer) continue; const ust = k.y + k.hy, alt = k.y - k.hy; if (!yatay(k, p.x, p.z, r * .8)) continue; if (ust <= y0 + bas && (ust > ze + .03 || (ust > ze - .03 && k.f === o.f))) { ze = ust; zf = k.f; zk = k.a; } else if (v.y > 0 && alt >= y0 + h * .85 && p.y + h > alt) { p.y = alt - h; v.y = 0; } }
    const once = o.yer; o.yer = 0;
    if (v.y <= 0.01 && (p.y <= ze || (once && p.y - ze < .38 && !mer))) { if (!once && v.y < -4) o.dustu = -v.y; if (ze - p.y > .06) o.bas = (o.bas || 0) + (ze - p.y); else if (once && p.y - ze > .06) o.bas = (o.bas || 0) - (p.y - ze); p.y = ze; v.y = 0; o.yer = 1; o.zemin = zk; if (zf !== o.f) { cerceveDegis(o, zf); } }
    else if (!mer) { // havada: vagondan ayrıldı mı, vagonun üstüne mi geldi
      const w = dunyaya(o.f, p, _p); let g = -1; for (let i = 0; i < C.length; i++) { const c = C[i], l = yerele(i, w, _b), e = i === o.f ? .5 : .1; if (Math.abs(l.x) < 1.75 + e && Math.abs(l.z) < c.boy / 2 + .25 + e && l.y > .7) { g = i; break; } } if (g !== o.f) cerceveDegis(o, g);
    }
  }
}
// uzun ışın: a'dan b'ye ilk kutunun uzaklığı, yoksa -1 (kurşun ve görüş için)
const _d = v3(), _o = v3(), _q = v3();
export function isin(a, b) {
  _d.subVectors(b, a); const L = _d.length(); if (L < .01) return -1; _d.divideScalar(L); let en = L;
  const bak = (k, o, q) => { const x = k.x - o.x, y = k.y - o.y, z = k.z - o.z, t = Math.max(0, Math.min(en, x * q.x + y * q.y + z * q.z)), R = k.hx + k.hy + k.hz, ex = x - q.x * t, ey = y - q.y * t, ez = z - q.z * t; if (ex * ex + ey * ey + ez * ez > R * R || k.kapali || k.mer) return; const ox = -(x * k.c - z * k.s), oz = -(x * k.s + z * k.c), dx = q.x * k.c - q.z * k.s, dz = q.x * k.s + q.z * k.c; let t0 = 0, t1 = en; for (let i = 0; i < 3; i++) { const p = i ? i === 1 ? -y : oz : ox, r = i ? i === 1 ? q.y : dz : dx, h = i ? i === 1 ? k.hy : k.hz : k.hx; if (Math.abs(r) < 1e-6) { if (Math.abs(p) > h) return; } else { let m = (-h - p) / r, n = (h - p) / r; if (m > n) { const c = m; m = n; n = c; } if (m > t0) t0 = m; if (n < t1) t1 = n; if (t0 > t1) return; } } if (t0 < en) en = t0; };
  for (let i = 0; i < C.length; i++) { if (Math.hypot(C[i].x - a.x, C[i].z - a.z) > C[i].boy / 2 + 6 + L) continue; _o.copy(a).applyMatrix4(C[i].Mi); _q.copy(_d).transformDirection(C[i].Mi); for (const k of C[i].kol) bak(k, _o, _q); }
  for (const L_ of kutuKaynak.uzun?.(a, b) || []) for (const k of L_) bak(k, a, _d); return en < L ? en : -1;
}
// görüş çizgisi üzerinde kutu var mı (etkileşim duvarın ardından çalışmasın)
export function kesisir(a, b, atla) { // dünya koordinatı
  const d = _p.subVectors(b, a).clone(), L = d.length(); d.divideScalar(L); const bak = (k, f) => { if (k.kapali || k.mer || k === atla) return false; const o = yerele(f, a, _a).clone(), q = d.clone(); if (f >= 0) q.transformDirection(C[f].Mi); const x = o.x - k.x, y = o.y - k.y, z = o.z - k.z, ox = x * k.c - z * k.s, oz = x * k.s + z * k.c, dx = q.x * k.c - q.z * k.s, dz = q.x * k.s + q.z * k.c; let t0 = 0, t1 = L - .3; for (const [p, r, h] of [[ox, dx, k.hx], [y, q.y, k.hy], [oz, dz, k.hz]]) { if (Math.abs(r) < 1e-6) { if (Math.abs(p) > h) return false; } else { let m = (-h - p) / r, n = (h - p) / r; if (m > n) [m, n] = [n, m]; t0 = Math.max(t0, m); t1 = Math.min(t1, n); if (t0 > t1) return false; } } return t1 > .05; };
  for (let i = 0; i < C.length; i++) if (Math.hypot(C[i].x - a.x, C[i].z - a.z) < C[i].boy / 2 + 5) for (const k of C[i].kol) if (bak(k, i)) return true;
  for (const L_ of kutuKaynak.dunya(a.x, a.z)) for (const k of L_) if (Math.abs(k.x - a.x) < Math.max(k.hx, k.hz) + 5 && Math.abs(k.z - a.z) < Math.max(k.hx, k.hz) + 5 && bak(k, -1)) return true; return false;
}
