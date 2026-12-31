// Ara canavarlar (50, 100), Edison'un hoparlörleri (110-140) ve son savaş (150). Yalnız odayı kuranda işler; sonuç S.edi ile dağılır.
import * as THREE from 'three';
import { CANLI, PATRON as P, COK, SOK, OYUNCU, PARCA } from './deger.js';
import { C, dunyaya, yerele, isin } from './fizik.js';
import { KM, SON, cl, yer, nokta, zemin, zeminDunya, ters } from './yol.js';
import { YER } from './arena.js';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), _a = V3(), _b = V3(), _s = {};
const nk = (s, u, y = 0) => { const n = yer(s, u); return V3(n.x, n.ry + zemin(s, u) + y, n.z); };
export class Patron {
  constructor(sim) { this.sim = sim; this.sifirla(); }
  sifirla() { this.V = []; this.K = []; this.m = null; this.jen = []; this.dalT = 6; this.simT = 4; this.karT = 0; this.kT = 0; this.isT = 0; this.bag = 0; this.yT = 0; this.kp = this.kD = 0; this.w0T = 0; this.cepT = P.cephane; }
  get E() { return this.sim.S.edi; }
  get acik() { return !!(this.m && this.sim.S.canli.has(this.m.id)); }
  get kac() { return Math.max(1, Object.keys(this.sim.S.kisi).length); }
  get gucK() { return 1 + P.kisi * (this.kac - 1); }
  canlilar() { return Object.values(this.sim.S.kisi).filter(k => k.w && k.can > 0 && !k.yok); }
  konus(no) { this.sim.olay('konus', { no }); }
  // durak: canavar yenilene dek tren kapının önünde bekler
  dur(s, d) { for (const b of [50, 100]) if (!this.E['p' + b] && s < b * KM - P.dur + 1 && d > b * KM - P.dur) return b * KM - P.dur; return d; }
  kapali(n) { return (n === 50 || n === 100) && !this.E['p' + n]; }
  get sonda() { const f = this.E.faz || 0; return f > 0 && f < 4; }
  // ---- yere düşen yıldırım: önce yer parlar ----
  simsek(p, s, r, h, o = {}) { const q = { p: V3(p.x, zeminDunya(p.x, p.z), p.z), t: s, r, h, ...o }; if (o.y > q.p.y) q.p.y = o.y; this.V.push(q); this.sim.olay('isaret', { p: q.p, s, r }); }
  dus(q) { const sim = this.sim, S = sim.S; sim.olay('simsek', { p: q.p, r: q.r }); for (const k of this.canlilar()) { const u = Math.hypot(k.w.x - q.p.x, k.w.z - q.p.z); if (u < q.r + .2 && Math.abs(k.w.y - q.p.y) < 4.5) { k.sok = Math.max(k.sok || 0, 1.2); sim.canAzalt(k, q.h * (k.f >= 0 ? .55 : 1), q.p, 'sok'); } } let ya = 99; for (const c of C) ya = Math.min(ya, Math.hypot(c.x - q.p.x, c.z - q.p.z) - c.boy / 2); if (ya < 1.2) sim.trenHasar(P.trenSimsek, q.p); for (const m of [...S.canli.values()]) if (m.hal !== 'ol' && CANLI[m.tip].insan && !CANLI[m.tip].patron && Math.hypot(m.w.x - q.p.x, m.w.z - q.p.z) < q.r) sim.suru.hasar(m, 60, null, q.p); }
  // yere vuruş: havadayken ya da yüksekteyken işlemez
  sars(m, r, h) { const sim = this.sim; sim.olay('sarsinti', { p: V3(m.w.x, m.w.y, m.w.z), r }); for (const k of this.canlilar()) { const u = Math.hypot(k.w.x - m.w.x, k.w.z - m.w.z); if (u < r && k.w.y - zeminDunya(k.w.x, k.w.z) < .42 && k.w.y < m.w.y + 2) sim.canAzalt(k, h * (1 - u / r * .5), m.w, 'sars'); } let ya = 99; for (const c of C) ya = Math.min(ya, Math.hypot(c.x - m.w.x, c.z - m.w.z) - c.boy / 2); if (ya < r - 2) sim.trenHasar(P.trenSars, m.w); }
  dalga(n, s, u0, tip) { const sim = this.sim, S = sim.S, r = sim.r; let var_ = 0; for (const m of S.canli.values()) if (m.hal !== 'ol' && CANLI[m.tip].insan && !CANLI[m.tip].patron) var_++; n = Math.min(n, P.dalgaEnCok - var_); for (let i = 0; i < n; i++) { const q = s + (r() - .5) * 26, u = (r() < .5 ? -1 : 1) * (u0 + r() * 10), t = tip || (r() < .6 ? 'zombi' : r() < .6 ? 'kosan' : 'elektrikli'), m = sim.suru.ekle(t, nk(q, u, .05), { uyan: 1, dog: 1 }); if (m) sim.olay('cikti', { p: m.w }); } }
  yaz(m, tip) { const E = this.E, v = m ? Math.max(0, Math.ceil(m.can / m.mx * 100)) : 0; E.tip = tip; E.can = v; }
  cephane(s, u) { const sim = this.sim, n = this.kac; for (let i = 0; i < 2 * n; i++) sim.esyaKoy('mermi', -1, nk(s + i * .5, u, .8)); for (let i = 0; i < n; i++) sim.esyaKoy('sargi', -1, nk(s + i * .5, u + 1, .8)); if (s > 9000) for (let i = 0; i < n; i++) { sim.esyaKoy('tufekM', -1, nk(s + i * .5, u + 1.6, .8)); sim.esyaKoy('fisek', -1, nk(s + i * .5, u - .6, .8)); } }
  dogur(tip, s, u, o = {}) { const c = CANLI[tip], can = c.can * this.gucK, m = this.sim.suru.ekle(tip, nk(s, u, .05), { uyan: 1, ...o }); if (!m) return null; m.can = m.mx = can; m.saldT = 3; m.sarT = 9; m.st = ''; const n = nokta(s); m.yaw = n.yaw + Math.PI; return m; }
  // ---- hasar: kalkan, zırh, açık çekirdek, sırttaki pil ----
  vuruldu(m, n, kf, kim) {
    const E = this.E; if (m.tip === 'golyat') return n * (E.sar ? .3 : 1); if (m.tip === 'makine') return n * (E.sar === 2 ? 2 : .55); if (m.tip === 'edison') { if (E.faz !== 2 || !(m.sers > 0)) { this.uyari(kim, E.faz === 1 ? 'kule' : 'kalkan'); return 0; } return n; } if (m.tip === 'zirhli') { if (kf === 'patla') return n * .5; if (!kf) { this.uyari(kim, 'zirh'); return n * .05; } return n * (m.dinlen > 0 ? 1.25 : 1); } return n;
  }
  uyari(kim, t) { if (!kim || this.sim.S.t - (this.uT || -9) < 3.5) return; this.uT = this.sim.S.t; this.sim.olay('islemez', { kim, t }); }
  oldu(m, kim) {
    const sim = this.sim, E = this.E, S = sim.S; if (m.tip === 'jenerator') { E['j' + m.jn] = 0; const k = [0, 1, 2].filter(i => E['j' + i] === 0).length; sim.olay('jenkir', { p: m.w, n: k }); if (k < 3) this.konus('j' + k); else this.faz2(); return; }
    if (m.tip === 'golyat' || m.tip === 'makine') { const b = m.tip === 'golyat' ? 50 : 100; E['p' + b] = 1; E.tip = 0; E.sar = 0; this.V = []; S.ist.boss++; const p = V3(m.w.x, m.w.y + 1.2, m.w.z); sim.olay('devrildi', { p, b }); this.konus(b === 50 ? 'devo' : 'mako'); if (b === 50) sim.esyaKoy('plaka', -1, p, { x: 0, y: 3, z: 0 }); else for (let i = 0; i < this.kac; i++) { const q = YER.lab; sim.esyaKoy('yildirim', -1, nk(b * KM + q.s + (i - (this.kac - 1) / 2) * .6, q.u - 7.8, .6)); } for (let i = 0; i < 4; i++) sim.esyaKoy(i ? 'gumus' : 'altin', -1, p, { x: (sim.r() - .5) * 4, y: 3, z: (sim.r() - .5) * 4 }); return; }
    if (m.tip === 'edison') { this.faz3(m); return; } if (m.tip === 'zirhli') this.zafer(m);
  }
  // ---- son savaş ----
  basla(tekrar) {
    const S = this.sim.S, E = this.E; Object.assign(E, { faz: 1, j0: 1, j1: 1, j2: 1, kar: 0, sar: 0, sers: 0, tip: 3, can: 100, isk: 0, kasa: 0, kopru: 0 }); this.V = []; this.jen = YER.jen.map((q, i) => { const m = this.dogur('jenerator', SON + q.s, q.u, { jn: i }); return m; }); const t = YER.kule, n = yer(SON + t.s, t.u); this.m = this.dogur('edison', SON + t.s, t.u); this.m.p.set(n.x, n.ry + t.h, n.z); this.m.w.copy(this.m.p); this.m.kulede = 1; this.simT = 5; this.dalT = 12; this.cephane(SON - 58, -4.6); this.konus(tekrar ? 'tekrar' : 's1'); this.sim.olay('savas', { tekrar });
  }
  faz2() { const E = this.E, m = this.m; E.faz = 2; E.kar = 1; E.tip = 4; E.can = 100; this.V = []; m.kulede = 0; const p = nk(SON - 34, 12, .05); this.sim.olay('simsek', { p, r: 3 }); m.p.copy(p); m.v.set(0, 0, 0); m.can = m.mx; m.sers = 0; m.bag = 0; m.saldT = 3.5; this.dalT = 3; this.konus('s2'); this.sim.olay('karanlik', { v: 1 }); }
  faz3(m0) { const E = this.E; E.faz = 3; E.sers = 0; E.tip = 5; E.can = 100; this.V = []; this.sim.S.canli.delete(m0.id); this.m = this.dogur('zirhli', SON - 40, 20); this.m.saldT = 3; this.m.vurSay = 0; this.konus('s3'); this.sim.olay('devrildi', { p: m0.w, b: 0 }); this.cephane(SON - 58, -4.6); }
  zafer(m) { const sim = this.sim, S = sim.S, E = this.E; E.faz = 4; E.kar = 0; E.tip = 0; E.isk = 0; this.V = []; S.ist.boss++; if (S.gun > .3 || S.gun < .24) { if (S.gun > .3) S.gunNo++; S.gun = .262; } S.kizil = S.gece = 0; sim.olay('zafer', { p: m.w }); this.konus('son'); for (const q of [...S.canli.values()]) if (q !== m && q.hal !== 'ol' && !CANLI[q.tip].kacar) sim.suru.hasar(q, 1e6, null, null, 'son'); for (const k of Object.values(S.kisi)) if (k.can <= 0) { k.yat = Math.min(k.yat || 1, 1); } }
  // herkes düşerse savaş baştan başlar
  yeniden() { const sim = this.sim, S = sim.S; for (const m of [...S.canli.values()]) if (!CANLI[m.tip].kacar) S.canli.delete(m.id); S.alan.length = 0; for (const id in S.kisi) { const k = S.kisi[id]; Object.assign(k, { can: OYUNCU.can, yat: 0, zehir: 0, sok: 0, korunma: S.t + 6 }); k.mermi.tabanca = Math.max(k.mermi.tabanca || 0, 36); if (k.canta.includes('tufek')) k.mermi.tufek = Math.max(k.mermi.tufek || 0, 16); if (k.canta.includes('pompali')) k.mermi.pompali = Math.max(k.mermi.pompali || 0, 12); } const T = S.tren; T.can = Math.max(T.can, sim.canMax * .6); T.bozuk = 0; sim.hepT = 0; this.sifirla(); this.basla(1); }
  // ---- her adım ----
  adim(dt) {
    const sim = this.sim, S = sim.S, E = this.E, T = S.tren, L = this.canlilar(); if (!L.length && !this.V.length) return;
    for (let i = this.V.length - 1; i >= 0; i--) { const q = this.V[i]; if ((q.t -= dt) <= 0) { this.V.splice(i, 1); this.dus(q); } }
    const on = Math.max(T.s, ...L.map(k => Number.isFinite(k.sr) ? k.sr : -99));
    // kapının önündeki canavarlar
    for (const b of [50, 100]) if (!E['p' + b] && on > b * KM - P.dogUz && on < b * KM + 60 && !(this.m && S.canli.has(this.m.id))) { this.m = this.dogur(b === 50 ? 'golyat' : 'makine', b * KM - (b === 50 ? 58 : 62), 0); this.V = []; if (this.m) { this.cephane(b * KM - 104, 4.4); this.konus(b === 50 ? 'dev' : 'mak'); sim.olay('patron', { b, p: this.m.w }); } }
    if (this.m && (this.m.tip === 'golyat' || this.m.tip === 'makine') && S.canli.has(this.m.id)) { if (on < (this.m.tip === 'golyat' ? 50 : 100) * KM - 260) { S.canli.delete(this.m.id); this.m = null; E.tip = 0; E.sar = 0; } else if (this.m.hal !== 'ol') this.yaz(this.m, this.m.tip === 'golyat' ? 1 : 2); }
    // hoparlörler: 110-140 arasında tehdit eder, ışıkları söndürür
    for (const h of [110, 120, 130, 140]) if (!E['h' + h] && T.s > h * KM - 420 && T.s < h * KM - 120) { E['h' + h] = 1; this.konus('h' + h); this.karT = P.karanlik; this.karB = 6; }
    if (this.karT > 0 && !(E.faz > 0)) { if (this.karB > 0) { if ((this.karB -= dt) <= 0) { E.kar = 1; sim.olay('karanlik', { v: 1 }); } } else if ((this.karT -= dt) <= 0) { E.kar = 0; sim.olay('karanlik', { v: 0 }); } }
    if (!E.faz && on > SON - P.sonUz) this.basla(); if (E.faz === 4 && E.kasa && E.kopru < 1) E.kopru = Math.min(1, (this.kp = (this.kp ?? 0) + dt / 7)); else if (E.faz === 4 && E.kasa && E.kopru >= 1 && !this.kD) { this.kD = 1; sim.olay('kopru', {}); }
    if (!this.sonda) return; const f = E.faz, r = sim.r; if ((this.cepT = (this.cepT ?? P.cephane) - dt) < 0) { this.cepT = P.cephane; let n = 0; for (const e of S.esya.values()) if (!e.kim && (e.tip === 'mermi' || e.tip === 'tufekM') && e.f < 0) { const q = ters(e.p.x, e.p.z, _s); if (q.s > SON - 100) n++; } if (n < 2 + this.kac) { this.cephane(SON - 58, -4.6); sim.olay('cephane', {}); } }
    if (E.isk && !(S.kisi[E.isk]?.can > 0)) E.isk = 0;
    if (f === 1) { let c = 0, mx = 0; for (const m of this.jen) if (m) { mx += m.mx; if (S.canli.has(m.id) && m.hal !== 'ol') c += m.can; } E.tip = 3; E.can = Math.ceil(c / mx * 100); if ((this.simT -= dt) < 0) { this.simT = P.simAra * (.8 + r() * .4); for (const k of L) { const v = k.hizi > 2 && k.w0 ? _a.subVectors(k.w, k.w0).multiplyScalar(1.5) : _a.set(0, 0, 0); if (v.length() > 9) v.setLength(9); this.simsek({ x: k.w.x + v.x, z: k.w.z + v.z }, P.simUyar, P.simR, P.simHasar, { y: k.f >= 0 ? k.w.y : -1e9 }); } if (r() < .5) { const k = L[r() * L.length | 0]; this.simsek({ x: k.w.x + (r() - .5) * 14, z: k.w.z + (r() - .5) * 14 }, P.simUyar + .3, P.simR, P.simHasar); } } }
    if ((this.w0T = (this.w0T || 0) - dt) < 0) { this.w0T = .5; for (const k of L) k.w0 = V3(k.w.x, k.w.y, k.w.z); }
    if ((this.dalT -= dt) < 0) { this.dalT = P.dalga[f] * (.85 + r() * .3); this.dalga(Math.round((f === 2 ? 4 : 3) * sim.kat), SON - 80, 20); }
  }
  hareket(m, c, h, dt) { if (m.tip === 'jenerator') { m.v.set(0, 0, 0); m.hiz = 0; return; } if (m.tip === 'golyat') this.golyat(m, c, h, dt); else if (m.tip === 'makine') this.makine(m, c, h, dt); else if (m.tip === 'edison') this.edison(m, c, h, dt); else this.zirhli(m, c, h, dt); }
  git(m, c, x, z, hiz, dt, don) { const L = Math.hypot(x, z) || 1; if (m.tak > .5) { m.tak = 0; m.sap = this.sim.r() < .5 ? -1 : 1; m.sapT = 1.2; } if (m.sapT > 0) { m.sapT -= dt; const a = x; x = x * .3 - z * m.sap; z = z * .3 + a * m.sap; } const s = ters(m.w.x, m.w.z, _s); if (Math.abs(s.u) > 38) { const n = nokta(s.s), y = -Math.sign(s.u); x += n.cs * y * L * 2; z += n.sn * y * L * 2; } const Q = Math.hypot(x, z) || 1; this.sim.suru.yuru(m, c, x / Q, z / Q, hiz, dt, don); }
  // 50. km: demir plakalı dev. yere vurur (zıpla), uzaktakine yıldırım çağırır, arada zırhı akım tutar
  golyat(m, c, h, dt) {
    const E = this.E, d = Math.hypot(h.w.x - m.w.x, h.w.z - m.w.z), x = h.w.x - m.w.x, z = h.w.z - m.w.z, sv = this.sim.suru; m.ho = null; if (m.vur > 0) m.vur -= dt; m.saldT -= dt; m.sarT -= dt; if (m.sarT < 0) { E.sar = E.sar ? 0 : 1; m.sarT = E.sar ? 4.5 : 11; if (E.sar) this.sim.olay('zirhsarj', { p: m.w }); }
    const f = m.can / m.mx; if (f < .66 && !m.c1 || f < .33 && !m.c2) { if (!m.c1) m.c1 = 1; else m.c2 = 1; this.dalga(Math.round(3 * this.sim.kat), 5000 - 85, 14, 'zombi'); }
    if (m.nis > 0) { m.nis -= dt; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.nis <= 0) { m.nis = 0; m.vur = .45; this.sars(m, c.sarsR, c.hasar); m.saldT = c.ara * (f < .4 ? .75 : 1); m.dinlen = 1.1; } return; } if (m.dinlen > 0) { m.dinlen -= dt; sv.yuru(m, c, 0, 0, 0, dt, 8); return; } sv.bak(m, x, z, dt, 3.5);
    const trn = h.f >= 0; if (d < (trn ? 5.6 : 6.2) && m.saldT <= 0) { m.nis = 1; this.sim.olay('kaldir', { p: m.w, r: c.sarsR }); return; } if ((d > 13 || trn) && (m.yilT = (m.yilT ?? 4) - dt) < 0) { m.yilT = 3.4 + this.sim.r() * 1.4; this.simsek(h.w, 1.25, 2.6, 22, { y: trn ? h.w.y : -1e9 }); }
    this.git(m, c, x, z, d < 3 ? 0 : c.hiz * (f < .33 ? 1.35 : 1), dt, 5);
  }
  // 100. km: dört bacaklı makine. uzaktan yıldırım yağdırır, ısınınca durup çekirdeğini açar
  makine(m, c, h, dt) {
    const E = this.E, r = this.sim.r, sv = this.sim.suru, x = h.w.x - m.w.x, z = h.w.z - m.w.z, d = Math.hypot(x, z) || 1; m.ho = null; if (m.vur > 0) m.vur -= dt; if (m.dinlen > 0) { m.dinlen -= dt; m.nis = 0; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.dinlen <= 0) { E.sar = 0; m.say = 0; m.saldT = 1; } return; } sv.bak(m, x, z, dt, 3.2); if (m.nis > 0) { m.nis -= dt; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.nis <= 0) { m.nis = 0; m.vur = .45; if (m.ezT) { m.ezT = 0; this.sars(m, c.sarsR, c.hasar); } } return; }
    m.saldT -= dt; if (m.saldT <= 0) { if ((m.say || 0) >= 3) { m.dinlen = 5; E.sar = 2; this.sim.olay('isindi', { p: m.w }); return; } m.say = (m.say || 0) + 1; m.saldT = c.ara; if (d < 6.5 && h.f < 0) { m.nis = .85; m.ezT = 1; this.sim.olay('kaldir', { p: m.w, r: c.sarsR }); return; } m.nis = 1; const n = m.can < m.mx * .5 ? 4 : 3; for (const k of this.canlilar()) { const u = Math.hypot(k.w.x - m.w.x, k.w.z - m.w.z); if (u > 60 && k !== h) continue; for (let i = 0; i < n; i++) { const a = r() * 6.28, q = i ? 2.5 + r() * 3.5 : 0; this.simsek({ x: k.w.x + Math.cos(a) * q, z: k.w.z + Math.sin(a) * q }, 1.1 + i * .22, 2.3, 24, { y: k.f >= 0 && !i ? k.w.y : -1e9 }); } } }
    m.yan ??= 1; if ((m.yanT = (m.yanT || 0) - dt) < 0) { m.yanT = 2.5 + r() * 2.5; m.yan = r() < .5 ? -1 : 1; } const q = d > 19 ? 1 : d < 10 ? -.8 : 0; this.git(m, c, x / d * q - z / d * m.yan * .8, z / d * q + x / d * m.yan * .8, c.hiz, dt, 5);
  }
  // Edison: önce kulede, sonra yerde. ışıldak üstünde kalırsa sersemler
  edison(m, c, h, dt) {
    const E = this.E, S = this.sim.S, r = this.sim.r, sv = this.sim.suru, x = h.w.x - m.w.x, z = h.w.z - m.w.z, d = Math.hypot(x, z) || 1; m.ho = null; if (m.vur > 0) m.vur -= dt; if (m.kulede) { sv.bak(m, x, z, dt, 4); m.v.set(0, 0, 0); m.hiz = 0; m.nis = this.V.length ? 1 : 0; return; } this.yaz(m, 4);
    if (m.sers > 0) { m.sers -= dt; m.nis = 0; E.sers = 1; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.sers <= 0) { E.sers = 0; m.bag = P.bagisik; } return; } m.bag = Math.max(0, m.bag - dt); const Q = YER.isildak; let ic = 0; if (E.isk && !m.bag) { const n = yer(SON + Q.s, Q.u), g = _a.set(n.x, n.ry + zemin(SON + Q.s, Q.u) + Q.h, n.z), cp = Math.cos(E.isP || 0), yon = _b.set(-Math.sin(E.isY || 0) * cp, Math.sin(E.isP || 0), -Math.cos(E.isY || 0) * cp), v = V3(m.w.x - g.x, m.w.y + 1.1 - g.y, m.w.z - g.z), u = v.length(); if (v.dot(yon) / u > P.isikAci && u < 80 && isin(g.clone().addScaledVector(v, 1.6 / u), V3(m.w.x, m.w.y + 1.2, m.w.z)) < 0) ic = 1; } m.isT = ic ? (m.isT || 0) + dt : Math.max(0, (m.isT || 0) - dt * 2); if (m.isT > .4) { m.isT = 0; m.sers = P.sersem + (this.sim.pr('projektor') ? P.sersemEk : 0); this.V = []; this.sim.olay('sersem', { p: m.w }); this.konus('sers'); return; }
    sv.bak(m, x, z, dt, 6); if (m.nis > 0) { m.nis -= dt; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.nis <= 0) { m.nis = 0; m.vur = .45; } return; } m.saldT -= dt; if (m.saldT <= 0) { m.saldT = c.ara * (.8 + r() * .4); m.nis = .7; for (const k of this.canlilar()) this.simsek(k.w, 1, 2.3, 22, { y: k.f >= 0 ? k.w.y : -1e9 }); return; }
    if ((m.yanT = (m.yanT || 0) - dt) < 0) { m.yanT = 2 + r() * 2; const a = SON - 62 + r() * 48, u = (r() < .5 ? -1 : 1) * (6 + r() * 16); m.he = nk(a, u); } if (m.he) { const a = m.he.x - m.w.x, b = m.he.z - m.w.z; this.git(m, c, a, b, Math.hypot(a, b) < 1.5 ? 0 : c.hiz, dt, 7); }
  }
  // mekanik zırh: treni ezer, yaklaşana yere vurur. pili sırtında
  zirhli(m, c, h, dt) {
    const E = this.E, T = this.sim.S.tren, sv = this.sim.suru; this.yaz(m, 5); m.ho = null; if (m.vur > 0) m.vur -= dt; let q = null, e = 1e9; for (const v of C) { const u = Math.hypot(v.x - m.w.x, v.z - m.w.z); if (u < e) { e = u; q = v; } } const dh = Math.hypot(h.w.x - m.w.x, h.w.z - m.w.z), oy = T.can <= 0 || (m.kizT = Math.max(0, (m.kizT || 0) - dt)) > 0, hx = oy || !q ? h.w.x : q.x, hz = oy || !q ? h.w.z : q.z, x = hx - m.w.x, z = hz - m.w.z, d = oy ? dh : e;
    if (m.dinlen > 0) { m.dinlen -= dt; E.sar = 2; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.dinlen <= 0) { E.sar = 0; m.kizT = m.kizS ? 0 : 9; m.kizS = !m.kizS; } return; } if (m.nis > 0) { m.nis -= dt; sv.yuru(m, c, 0, 0, 0, dt, 8); if (m.nis <= 0) { m.nis = 0; m.vur = .45; if (m.ezT) this.sars(m, c.sarsR, c.hasar); else { this.sim.trenHasar(c.trenVur, V3(m.w.x + x * .4, m.w.y + 1, m.w.z + z * .4)); this.sim.olay('sarsinti', { p: V3(m.w.x, m.w.y, m.w.z), r: 3 }); } m.saldT = c.ara; if (++m.vurSay % 3 === 0) { m.dinlen = 4.2; this.sim.olay('isindi', { p: m.w }); } } return; }
    m.saldT -= dt; if (m.saldT <= 0) { if (dh < 5.8 && h.f < 0) { m.ezT = 1; m.nis = .9; this.sim.olay('kaldir', { p: m.w, r: c.sarsR }); return; } if (!oy && d < 5.4) { m.ezT = 0; m.nis = .8; return; } if (oy && dh > 11) { m.saldT = 2.6; m.vur = .45; this.simsek(h.w, 1.1, 2.4, 24, { y: h.f >= 0 ? h.w.y : -1e9 }); } }
    let a = Math.atan2(-x, -z) - m.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); m.yaw += cl(a, -c.don * dt, c.don * dt); const du = oy ? 4 : 4.6; if (d > du) { const f = Math.abs(a) < 1 ? 1 : .25; this.git(m, c, x, z, c.hiz * f, dt, 5); } else sv.yuru(m, c, 0, 0, 0, dt, 8);
  }
}
