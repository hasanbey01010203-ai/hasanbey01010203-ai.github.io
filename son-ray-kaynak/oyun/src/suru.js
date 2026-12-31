// Zombi, haydut ve atların davranışı. Yalnız odayı kuranda işler.
import * as THREE from 'three';
import { CANLI, SURU, MESLEK } from './deger.js';
import { adim, C, dunyaya, yerele, kesisir, isin } from './fizik.js';
import { ARALIK, SON, cl, ters, yer, nokta, zemin, zeminDunya, bolgeNo, dereAt } from './yol.js';
import { tur } from './kasaba.js';
import { gorunus } from './canli.js';
const V = () => new THREE.Vector3(), _a = V(), _b = V(), _s = {}, _y = {};
export class Suru {
  constructor(sim) { this.sim = sim; this.dogT = 3; this.temT = 5; }
  ekle(tip, p, o = {}) { const S = this.sim.S, T = CANLI[tip]; if (S.canli.size > 90) return null; const m = { id: S.sonNo++, tip, f: -1, p: V().copy(p), v: V(), w: V().copy(p), yaw: this.sim.r() * 6.28, yer: 0, can: T.can, hal: 'bos', t: 0, vur: 0, bek: 0, tak: 0, sap: 0, sapT: 0, dus: 0, ...o }; S.canli.set(m.id, m); return m; }
  // gürültü: silah sesi yakındakileri uyandırır, atları kaçırır
  ses(p, r) { if (this.sim.konuk || !p) return; for (const m of this.sim.S.canli.values()) if (m.hal !== 'ol' && m.w.distanceTo(p) < r) { if (CANLI[m.tip].kacar) this.kac(m, p); else this.uyandir(m); } }
  uyandir(m) { if (!m.uyan) { m.uyan = 1; this.sim.olay('hirla', { p: m.w, tip: m.tip }); } }
  kac(m, p) { const a = Math.atan2(m.w.x - p.x, m.w.z - p.z) + (this.sim.r() - .5) * .9; m.kx = Math.sin(a); m.kz = Math.cos(a); if (!(m.kacT > 0)) this.sim.olay('kisne', { p: m.w, tip: m.tip }); m.kacT = 3.6 + this.sim.r() * 2.2; }
  hasar(m, n, kim, p) {
    if (m.hal === 'ol') return false; m.can -= n; m.aci = .14; const T = CANLI[m.tip]; if (T.kacar) this.kac(m, p || m.w); else { this.uyandir(m); m.kiz = 1; } if (m.can > 0) return false; m.hal = 'ol'; m.t = 0; m.vur = 0; m.nis = 0; m.hiz = 0; m.kim = kim; this.sim.olay('oldurdu', { kim, tip: m.tip, p: m.w, id: m.id }); return true;
  }
  // hedef: en yakın ayakta oyuncu
  hedef(m) { let e = null, d = 1e9; for (const k of Object.values(this.sim.S.kisi)) { if (!k.w || k.can <= 0 || k.yok) continue; const q = Math.hypot(k.w.x - m.w.x, k.w.z - m.w.z) + Math.abs(k.w.y - m.w.y) * .5; if (q < d) { d = q; e = k; } } m.hd = d; return e; }
  adim(dt) {
    const sim = this.sim, S = sim.S, T = S.tren; let kisiler = Object.values(S.kisi).filter(k => k.w && Number.isFinite(k.w.x)); if (!kisiler.length) return; const yakin = [];
    for (const m of S.canli.values()) {
      const c = CANLI[m.tip]; m.aci = Math.max(0, (m.aci || 0) - dt); if (m.hal === 'ol') { m.t += dt; m.v.x *= .9; m.v.z *= .9; adim(m, dt, { r: .3, h: .5, basamak: .3 }); dunyaya(m.f, m.p, m.w); if (m.t > .62) { S.canli.delete(m.id); if (c.les) { const e = sim.esyaKoy(c.les, m.f, m.p); e.yaw = m.yaw; e.gor = gorunus(m); e.yer = 1; } if (m.tip === 'banker') { const e = sim.esyaKoy('kagit', m.f, _a.copy(m.p).setY(m.p.y + .6)); e.no = m.koy; } } continue; }
      const h = this.hedef(m); if (!h || m.hd > 105) { m.hiz = 0; m.uyan = 0; continue; } yakin.push(m); m.vurT = Math.max(0, (m.vurT || 0) - dt); m.dus = Math.max(0, m.dus - dt);
      if (c.kacar) this.at(m, c, h, dt); else if (c.hucum) this.hucum(m, c, h, dt); else this.insan(m, c, h, dt);
      // tren çarpması
      if (m.f < 0 && Math.abs(T.v) > 1.2 && C.length) { const l = yerele(0, m.w, _a), L = C[0].boy / 2, on = T.v > 0 ? -1 : 1; if (Math.abs(l.x) < 1.9 && l.y < 2.6 && l.z * on > L - 1.2 && l.z * on < L + 1.5) { const hz = Math.abs(T.v); if (hz > SURU.ray || m.tip !== 'iri') { this.hasar(m, hz * 30, T.surucu); m.v.set(C[0].v.x * .7 + (l.x > 0 ? 5 : -5), 6, C[0].v.z * .7); m.yer = 0; T.v *= m.tip === 'iri' || !c.insan ? .82 : .96; sim.olay('carpti', { p: m.w }); } } }
    }
    // birbirlerinin içine girmesinler
    for (let i = 0; i < yakin.length; i++) for (let j = i + 1; j < yakin.length; j++) { const a = yakin[i], b = yakin[j]; if (a.f !== b.f) continue; const x = b.p.x - a.p.x, z = b.p.z - a.p.z, r = CANLI[a.tip].r + CANLI[b.tip].r + .12, d = x * x + z * z; if (d < r * r && d > 1e-5 && Math.abs(a.p.y - b.p.y) < 1.5) { const q = Math.sqrt(d), k = (r - q) / q * 5; a.v.x -= x * k; a.v.z -= z * k; b.v.x += x * k; b.v.z += z * k; } }
    this.dogur(dt, kisiler); this.temT -= dt; if (this.temT < 0) { this.temT = 5; const s = Math.min(...kisiler.map(k => ters(k.w.x, k.w.z, _s).s)), e = Math.max(...kisiler.map(k => ters(k.w.x, k.w.z, _s).s)); for (const m of S.canli.values()) { const q = ters(m.w.x, m.w.z, _s).s; if (q < s - 260 || (m.dog && (q < s - 95 || q > e + 130)) || m.w.y < -300) S.canli.delete(m.id); } let n = 0; const L = [...S.esya.values()].reverse(); for (const q of L) { if (q.f >= 0 || q.kim) continue; if (ters(q.p.x, q.p.z, _s).s < s - 420 || (q.tip === 'les_zombi' && ++n > 34)) S.esya.delete(q.id); } }
  }
  // istenen dünya yönüne (birim x,z) h hızıyla yürüt
  yuru(m, c, x, z, h, dt, don = 9) {
    if (m.ho) { const a = m.w.x - m.ho.x, b = m.w.z - m.ho.z, L = Math.hypot(a, b), en = .78 + c.r; if (L < en && Math.abs(m.w.y - m.ho.y) < 1.7) { x = L > .05 ? a / L : 1; z = L > .05 ? b / L : 0; h = 1 + (en - L) * 7; don = 16; } } // oyuncunun içine girmesin
    if (m.f >= 0) { const q = C[m.f].yaw, k = Math.cos(-q), s = Math.sin(-q), a = x * k + z * s; z = -x * s + z * k; x = a; } const iv = m.yer ? 1 - Math.exp(-dt * don) : .02; m.v.x += (x * h - m.v.x) * iv; m.v.z += (z * h - m.v.z) * iv; const ox = m.p.x, oz = m.p.z, of = m.f; adim(m, dt, { r: c.r, h: c.h, basamak: .55, istek: h > .1 ? { x, z } : null, tirman: c.insan ? 1.9 : 0 }); dunyaya(m.f, m.p, m.w); if (m.f === of) m.hiz = Math.hypot(m.p.x - ox, m.p.z - oz) / dt; if (h > .1 && m.hiz < h * .3) m.tak += dt; else m.tak = Math.max(0, m.tak - dt * 2); if (m.dustu) m.dustu = 0;
  }
  bak(m, x, z, dt, hiz = 7) { let a = Math.atan2(-x, -z); if (m.f >= 0) a -= C[m.f].yaw; m.yaw += Math.atan2(Math.sin(a - m.yaw), Math.cos(a - m.yaw)) * (1 - Math.exp(-dt * hiz)); }
  // kapıdan geçerek gidilecek nokta
  yol(m, h, o) {
    const bin = this.sim.bina; if (!bin) return o.copy(h.w); const a = bin(m.w.x, m.w.z), b = bin(h.w.x, h.w.z); if (a === b) return o.copy(h.w); const B = a || b, lx = (q => q.x * B.c - q.z * B.s)({ x: m.w.x - B.x, z: m.w.z - B.z }), lz = (m.w.x - B.x) * B.s + (m.w.z - B.z) * B.c, hiz = Math.abs(lx - B.kx) < .5; let tx = B.kx, tz; if (a) tz = hiz || lz > B.d - .2 ? B.d + 1.6 : B.d - 1; else tz = hiz && lz > B.d - .4 ? B.d - 1.4 : B.d + 1.5; if (!a && lz < B.d + .4 && (!hiz || lz < 0)) { tx = (lx > 0 ? 1 : -1) * (B.w + 1.1); tz = Math.abs(lx) > B.w + .5 ? B.d + 1.6 : lz; } return o.set(B.x + tx * B.c + tz * B.s, h.w.y, B.z - tx * B.s + tz * B.c);
  }
  insan(m, c, h, dt) {
    const S = this.sim.S, r = this.sim.r, d = m.hd, gc = S.kizil ? 1.35 : S.gece ? 1.15 : 1, dx = h.w.x - m.w.x, dz = h.w.z - m.w.z, dy = h.w.y - m.w.y; m.ho = h.w; if (m.vur > 0) { // vuruş: önce kalkar, sonra iner
      m.vur -= dt; this.bak(m, dx, dz, dt); this.yuru(m, c, 0, 0, 0, dt, 6); if (m.vur < .2 && !m.vurdu) { m.vurdu = 1; if (Math.hypot(dx, dz) < c.menzil + .45 && Math.abs(dy) < 1.9 && !kesisir(_a.copy(m.w).setY(m.w.y + 1.3), _b.copy(h.w).setY(h.w.y + 1.1))) this.sim.canAzalt(h, c.hasar * (S.kizil ? 1.3 : 1), m.w); } return;
    }
    if (!m.uyan) { const g = c.gor * gc * (h.sessiz ? .7 : 1); m.lT = (m.lT || 0) - dt; if (d < g && m.lT <= 0 && (m.lT = .3) && (d < 5 || isin(_a.copy(m.w).setY(m.w.y + 1.5), _b.copy(h.w).setY(h.w.y + 1.5)) < 0)) this.uyandir(m); else { m.bek -= dt; if (m.bek < 0) { m.bek = 2 + r() * 5; m.gx = r() < .5 ? 0 : Math.sin(m.gy = r() * 6.28); m.gz = m.gx ? Math.cos(m.gy) : 0; } if (m.gx) this.bak(m, m.gx, m.gz, dt, 3); if (d < 60) this.yuru(m, c, m.gx || 0, m.gz || 0, m.gx ? .55 : 0, dt); else m.hiz = 0; return; } }
    if (d > 75) { m.uyan = 0; return; } m.sesT = (m.sesT ?? r() * 6) - dt; if (m.sesT < 0) { m.sesT = 4 + r() * 7; this.sim.olay('hirla', { p: m.w, tip: m.tip, az: 1 }); }
    if (c.ates) return this.haydut(m, c, h, dt, dx, dz, d);
    if (Math.hypot(dx, dz) < c.menzil && Math.abs(dy) < 1.7 && m.vurT <= 0) { m.vur = .45; m.vurdu = 0; m.vurT = c.ara; this.sim.olay('saldir', { p: m.w, tip: m.tip }); return; }
    const t = this.yol(m, h, _a); let x = t.x - m.w.x, z = t.z - m.w.z; const L = Math.hypot(x, z) || 1; x /= L; z /= L; this.bak(m, x, z, dt);
    if (m.tak > .4) { m.tak = 0; m.sap = r() < .5 ? -1 : 1; m.sapT = .7 + r() * .8; } if (m.sapT > 0) { m.sapT -= dt; const q = m.sap * 1.25, k = Math.cos(q), s = Math.sin(q), a = x * k + z * s; z = -x * s + z * k; x = a; }
    // trene ya da kaldırıma sıçra
    if (m.yer && dy > .7 && dy < 3.4 && Math.hypot(dx, dz) < 5.5 && m.dus <= 0 && (h.f >= 0 || m.sapT > 0)) { m.dus = 2 + r() * 2; m.v.y = Math.min(12.5, Math.max(7.4, Math.sqrt(44 * (dy + 1.1)))); m.v.x = x * 4; m.v.z = z * 4; m.yer = 0; }
    this.yuru(m, c, x, z, Math.hypot(dx, dz) < c.menzil * .75 && Math.abs(dy) < 1.7 ? 0 : c.hiz * (S.kizil ? 1.3 : S.gece ? 1.12 : 1) * (.88 + (m.id % 7) * .04), dt);
  }
  haydut(m, c, h, dt, dx, dz, d) {
    const r = this.sim.r, L = Math.hypot(dx, dz) || 1, gor = m.gorT > 0 ? m.gordu : (m.gordu = isin(_a.copy(m.w).setY(m.w.y + 1.5), _b.copy(h.w).setY(h.w.y + 1.35)) < 0); m.gorT = m.gorT > 0 ? m.gorT - dt : .2; let x = dx / L, z = dz / L; this.bak(m, x, z, dt, 9);
    if (gor && d < c.menzil) { m.nis = (m.nis || 0) + dt; if (m.nis > 1.05 && m.vurT <= 0) { m.vurT = c.ara * (.8 + r() * .5); m.nis = .15; const is = r() < cl(1.05 - d / 34, .12, .85) * (h.hizi > 5 ? .5 : h.hizi > 2 ? .75 : 1); this.sim.olay('haydutates', { p: V().copy(m.w).setY(m.w.y + 1.4), h: V().copy(h.w).setY(h.w.y + 1.3), is }); if (is) this.sim.canAzalt(h, c.hasar, m.w); } m.yan = (m.yan || 1); if ((m.yanT = (m.yanT || 0) - dt) < 0) { m.yanT = 1 + r() * 1.6; m.yan = r() < .5 ? -1 : 1; m.dur = r() < .45; } const q = d < 8 ? -1 : d > 18 ? .8 : 0, a = x; x = x * q - z * m.yan * .6; z = z * q + a * m.yan * .6; const k = Math.hypot(x, z) || 1; this.yuru(m, c, x / k, z / k, m.dur && d > 8 || m.nis > .5 ? 0 : c.hiz * .7, dt); }
    else { m.nis = 0; const t = this.yol(m, h, _a); x = t.x - m.w.x; z = t.z - m.w.z; const k = Math.hypot(x, z) || 1; x /= k; z /= k; if (m.tak > .4) { m.tak = 0; m.sap = r() < .5 ? -1 : 1; m.sapT = 1; } if (m.sapT > 0) { m.sapT -= dt; const a = x; x = -z * m.sap; z = a * m.sap; } this.yuru(m, c, x, z, c.hiz, dt); }
  }
  at(m, c, h, dt) { // yabani: otlar, yaklaşınca kaçar
    const r = this.sim.r, d = m.hd; if (!(m.kacT > 0) && d < c.gor * (h.sessiz ? .55 : 1)) this.kac(m, h.w); let x = 0, z = 0, hz = 0;
    if (m.kacT > 0) { m.kacT -= dt; m.otla = 0; ters(m.w.x, m.w.z, _s); if (Math.abs(_s.u) > 72 || Math.abs(_s.u) < 7) { const n = nokta(_s.s, _y), y = Math.sign(_s.u) * (Math.abs(_s.u) > 72 ? -1 : 1); m.kx += n.cs * y * dt * 4; m.kz += n.sn * y * dt * 4; const L = Math.hypot(m.kx, m.kz); m.kx /= L; m.kz /= L; } if (m.tak > .3) { m.tak = 0; const a = r() * 2 + 1, k = Math.cos(a), s = Math.sin(a), q = m.kx * k + m.kz * s; m.kz = -m.kx * s + m.kz * k; m.kx = q; } x = m.kx; z = m.kz; hz = c.hiz * (m.can < c.can * .5 ? .7 : 1); }
    else { m.bek -= dt; if (m.bek < 0) { m.bek = 2 + r() * 5; m.otla = r() < .6; const a = r() * 6.28; m.gx = Math.sin(a); m.gz = Math.cos(a); } if (!m.otla) { x = m.gx || 0; z = m.gz || 0; hz = 1.1; } } if (hz) this.bak(m, x, z, dt, 6); if (d < 80 || m.kacT > 0) this.yuru(m, c, x, z, hz, dt, 5); else m.hiz = 0;
  }
  hucum(m, c, h, dt) { // lanetli at: uzaktan hızlanıp içinden geçer, döner, yine gelir
    const r = this.sim.r, dx = h.w.x - m.w.x, dz = h.w.z - m.w.z, L = Math.hypot(dx, dz) || 1; if (!m.uyan) { if (m.hd < c.gor * (h.sessiz ? .6 : 1) || m.kiz) { m.uyan = 1; this.sim.olay('kisne', { p: m.w, tip: m.tip }); } else { m.bek -= dt; if (m.bek < 0) { m.bek = 3 + r() * 4; m.otla = r() < .5; m.gy = r() * 6.28; } if (!m.otla && m.gy) { this.bak(m, Math.sin(m.gy), Math.cos(m.gy), dt, 4); this.yuru(m, c, Math.sin(m.gy), Math.cos(m.gy), 1, dt); } else m.hiz = 0; return; } }
    if (m.hd > 80) { m.uyan = m.kiz = 0; return; } m.otla = 0; m.gecT = Math.max(0, (m.gecT || 0) - dt); if (m.vur > 0) m.vur -= dt; if (m.dx === undefined) { m.dx = dx / L; m.dz = dz / L; }
    if (m.gecT <= 0) { const a = Math.atan2(m.dx, m.dz), b = Math.atan2(dx, dz), f = Math.atan2(Math.sin(b - a), Math.cos(b - a)), q = a + cl(f, -2.3 * dt, 2.3 * dt); m.dx = Math.sin(q); m.dz = Math.cos(q); m.yavas = Math.abs(f) > .9; } if (m.tak > .35) { m.tak = 0; const q = Math.atan2(m.dx, m.dz) + (r() < .5 ? 1.6 : -1.6); m.dx = Math.sin(q); m.dz = Math.cos(q); m.gecT = .8; }
    if (L < c.menzil && m.vurT <= 0 && Math.abs(h.w.y - m.w.y) < 1.8) { m.vurT = c.ara; m.vur = .45; m.gecT = 1.1; this.sim.canAzalt(h, c.hasar, m.w); this.sim.olay('tekme', { p: m.w }); } this.bak(m, m.dx, m.dz, dt, 8); this.yuru(m, c, m.dx, m.dz, c.hiz * (m.yavas ? .45 : 1), dt, 5);
  }
  // yolda ve gece: karanlıktan gelenler
  dogur(dt, kisiler) {
    const sim = this.sim, S = sim.S, r = sim.r; this.dogT -= dt; if (this.dogT > 0) return; const leg = Math.floor(S.tren.s / ARALIK), gc = S.kizil ? 2 : S.gece ? 1 : 0; this.dogT = (gc === 2 ? 1.5 : gc ? 3 : 7) / sim.kat; const k = kisiler[r() * kisiler.length | 0]; if (k.can <= 0) return; const ks = ters(k.w.x, k.w.z, _s).s; if (ks < 90 && !gc) return; const sg = Math.round(ks / ARALIK) * ARALIK; if (sg > 0 && Math.abs(ks - sg) < 62 || ks < 60 && !gc) return; if (ks > SON - 60) return;
    let n = 0; for (const m of S.canli.values()) if (m.dog && m.hal !== 'ol') n++; if (n >= Math.min(SURU.enCok, (gc === 2 ? SURU.kizil : gc ? SURU.gece : SURU.gunduz) * sim.kat) || S.canli.size > 70) return; const v = S.tren.v, bin = k.f >= 0 && v > 3, s = ks + (bin ? 48 + r() * 34 : (r() < .5 ? -1 : 1) * (26 + r() * 22)), u = (r() < .5 ? -1 : 1) * (bin ? 3 + r() * 9 : 9 + r() * 26); if (s < 40 || Math.abs(s - Math.round(s / ARALIK) * ARALIK) < 60 && s > 500) return; const d = dereAt(s); if (Math.abs(s - d.s) < d.w + 3) return; yer(s, u, _y); if (sim.bina?.(_y.x, _y.z)) return; const tp = tur(r, leg, gc); const m = this.ekle(tp, _a.set(_y.x, _y.ry + zemin(s, u) + .05, _y.z), { dog: 1 }); if (m && gc) { m.uyan = 1; }
  }
}
