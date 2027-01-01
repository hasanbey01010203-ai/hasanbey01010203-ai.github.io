// Düşman ve bot zekâsı: yaklaş, dolan, vur, blokla, yetenek kullan, sırayla saldır
import { V, cl, acFark, rs, PI2, sec } from './mat.js';
export class Zeka {
  constructor(oy) { this.oy = oy; }
  hedef(d) { let en = null, m = d.bot.gor ?? 26; for (const h of this.oy.dl) { if (h === d || !h.canli || h.takim === d.takim || h.gizli || !h.hazir) continue; const u = h.p.distanceTo(d.p) - (h === d.sonVur && this.oy.t - d.sonVurT < 5 ? 6 : 0) + (h.kozA ? 1 : 0); if (u < m) { m = u; en = h; } } return en; }
  // aynı kişiye aynı anda en çok n düşman saldırır
  sira(d, h) { let n = 0; for (const q of this.oy.dl) if (q !== d && q.bot && q.bot.sal === h && q.canli && this.oy.t < (q.bot.salT || 0)) n++; return n < (d.bot.kac ?? 2); }
  guncelle(d, dt) {
    const g = d.gd, b = d.bot, oy = this.oy; g.mx = g.mz = 0; g.blok = 0; g.yuru = 0; if (!d.canli || !d.hazir) return; const s = b.sev ?? .3; b.k = (b.k || 0) - dt; if (b.k <= 0) { b.k = .3; b.h = this.hedef(d); } const h = b.h && b.h.canli ? b.h : (b.h = null); d.hdf2 = h;
    if (b.poz > 0) { b.poz -= dt; if (!b.pz) { b.pz = 1; d.hareket(7); } if (h && h.p.distanceTo(d.p) > 4 && d.st === 'serbest') return; b.poz = 0; d.har = 0; } if (b.sev_ && d.st === 'serbest' && d.yer) { b.sev_ = 0; if (Math.random() < .75) { d.hareket(sec([0, 2, 3, 4, 7])); b.sv = rs(2.2, 3.4); } } if (b.sv > 0) { b.sv -= dt; if (!h || h.p.distanceTo(d.p) > 6) return; b.sv = 0; }
    if (!h) { this.don(d, dt); return; }
    const x = h.p.x - d.p.x, z = h.p.z - d.p.z, u = Math.hypot(x, z), a = Math.atan2(x, z), er = 1.75 * (d.k.erim || 1) * d.olc; b.t = (b.t || 0) - dt;
    if (d.st === 'vurus') { if (u < er + 1.4 && d.stT > d.vk.v + .06 && !b.kn) { b.kn = 1; if (Math.random() < .55 + s * .42) { g.vur = 1; if (d.vn === 2 && Math.random() < s * .35) g.zipla = 1; } } return; } b.kn = 0; g.zipla = 0;
    if (d.st === 'hasar' || d.st === 'savrul') { if (!b.kcs) { b.kcs = 1; if (Math.random() < (s - .35) * .32) { g.mx = -Math.sin(a); g.mz = -Math.cos(a); g.atil = 1; } } return; } b.kcs = 0; if (d.st !== 'serbest' && d.st !== 'blok') return;
    // tehlike: karşı vuruyorsa blok ya da yana kaç
    const teh = (h.st === 'vurus' || h.st === 'yetenek') && u < 4.6 && Math.abs(acFark(h.yon, a + Math.PI)) < .9; if (teh && !b.tk) { b.tk = 1; const r = Math.random(); if (r < s * .62) b.blT = rs(.35, .8); else if (r < s * .85) { const q = a + (Math.random() < .5 ? 1.5 : -1.5); g.mx = Math.sin(q); g.mz = Math.cos(q); g.atil = 1; return; } } if (!teh) b.tk = 0; if (b.blT > 0) { b.blT -= dt; g.blok = 1; if (h.st !== 'vurus' && h.st !== 'yetenek') b.blT = 0; return; }
    // koz
    if (d.koz >= 100 && !d.kozA && d.k.koz.klip && u < 12 && Math.random() < dt * 1.4) { g.koz = 1; return; } if (d.kozA && !d.sonK && d.k.son && d.kozS < 18 && u < 13 && Math.random() < dt * (.5 + s)) { g.koz = 1; return; }
    if (b.t <= 0) { b.t = rs(.35, 1.1) * (1.3 - s * .7); const sr = this.sira(d, h); b.mod = !sr ? 'don' : Math.random() < .2 - s * .1 ? 'don' : 'yak'; if (sr && b.mod === 'yak') { b.sal = h; b.salT = oy.t + 2.4; } b.yn = Math.random() < .5 ? 1 : -1; if (sr && Math.random() < .25 + s * .5 + (d.ust ? .25 : 0)) { const Y = d.yl, L = Y.map((y, i) => i).filter(i => Y[i] && d.cd[i] <= 0 && u < Math.min(Y[i].men, 14) * .8 && !(d.ad === 'zerre' && !d.ust && i === 1 && d.can > d.tam * .5)); if (L.length) { g.yet = sec(L); b.sal = h; b.salT = oy.t + 2; return; } } if (u > 8 && u < 18 && Math.random() < s * .5) { g.mx = Math.sin(a); g.mz = Math.cos(a); g.atil = 1; } }
    if (b.mod === 'yak') { if (u < er + .5 && Math.abs(h.p.y - d.p.y) < 1.8) { d.hy = a; if (h.st === 'yerde' || h.dmz > .3) { this.yuru(d, a + 2.6, dt, .6); g.yuru = 1; } else if (Math.random() < dt * (5 + s * 16)) { g.vur = 1; b.sal = h; b.salT = oy.t + 1.6; } } else this.yuru(d, a, dt, 1); } else { const R = 4.6 + (d.id.length % 3) * .8 + d.olc, k = cl((u - R) * .5, -1, 1); this.yuru(d, a + b.yn * (1.57 - k * 1.2), dt, 1); if (u < R + 3) g.yuru = 1; d.hy = a; }
    if (h.p.y > d.p.y + 2 && u < 5 && d.yer && Math.random() < dt * 1.6) g.zipla1 = 1;
  }
  // engelden sıyrılarak yürü
  yuru(d, a, dt, k) { const b = d.bot, g = d.gd, D_ = this.oy.dunya; if (b.sap > 0) { b.sap -= dt; a += b.sy; } g.mx = Math.sin(a) * k; g.mz = Math.cos(a) * k; const q = Math.hypot(d.v.x, d.v.z); b.tk2 = q < 1.2 && d.st === 'serbest' ? (b.tk2 || 0) + dt : 0; if (b.tk2 > .28) { b.tk2 = 0; if (d.yer) g.zipla1 = 1; b.sap = rs(.5, 1.1); b.sy = Math.random() < .5 ? 1.1 : -1.1; } const y = D_.yer(d.p.x + g.mx * 2.6, d.p.z + g.mz * 2.6, d.p.y + 1.5); if (y < -.7 && d.p.y > -.6 && !b.yuz) { g.mx *= -.4; g.mz *= -.4; } }
  // yerine dön / gez
  don(d, dt) { const b = d.bot, e = b.ev; if (!e) { if (b.gez) this.gez(d, dt); return; } const x = e.x - d.p.x, z = e.z - d.p.z, u = Math.hypot(x, z); if (u > 3.5) { this.yuru(d, Math.atan2(x, z), dt, 1); d.gd.yuru = u < 14; } else if (d.can < d.tam && d.st === 'serbest') d.can = Math.min(d.tam, d.can + d.tam * .1 * dt); }
  gez(d, dt) { const b = d.bot; if (!b.n || Math.hypot(b.n.x - d.p.x, b.n.z - d.p.z) < 3 || (b.nt = (b.nt || 0) - dt) < 0) { const a = rs(PI2), r = rs(4, 22); b.n = V(Math.cos(a) * r, 0, Math.sin(a) * r); b.nt = 9; } this.yuru(d, Math.atan2(b.n.x - d.p.x, b.n.z - d.p.z), dt, 1); }
}
