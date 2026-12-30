// Oyunun gerçeği. Yalnız odayı kuranın cihazında işler; herkes 'istek' gönderir, sonuç buradan dağılır. (2. aşamada ağ buraya bağlanır.)
import * as THREE from 'three';
import { TREN, KOMUR, GUN, ESYA, MESLEK, KIZIL } from './deger.js';
import { KM, SON, ARALIK, cl, rast, kur as yolKur } from './yol.js';
import { SIGINAK } from './yapilar.js';
import { adim, C } from './fizik.js';
export function yeniDurum(tohum) {
  return { tohum, t: 0, gun: GUN.basla, gunNo: 0, kizil: 0, tren: { s: 0, v: 0, gaz: 0, fren: 1, ocak: KOMUR.baslangicOcak, komur: KOMUR.baslangicVagon, can: TREN.can, duduk: 0, surucu: null, buhar: 1 }, kapi: {}, sandik: {}, esya: new Map(), sonNo: 1, kisi: {}, sonSiginak: 0, yol: 0, gorulen: {} };
}
export class Sim {
  constructor(olay) { this.S = null; this.olay = olay; this.bos = 0; }
  basla(tohum) { yolKur(tohum); this.S = yeniDurum(tohum); this.r = rast(tohum + 99); }
  kisi(id) { return this.S.kisi[id] ??= { kurek: 0, tasi: 0, trende: 0, yuru: 0, is: 'engineer' }; }
  is(id) { return MESLEK[this.S.kisi[id]?.is] || {}; }
  esyaKoy(tip, f, p, v) { const e = { id: this.S.sonNo++, tip, f, p: p.clone ? p.clone() : new THREE.Vector3(p.x, p.y, p.z), v: new THREE.Vector3(v?.x || 0, v?.y || 0, v?.z || 0), yaw: this.r() * 6.28, yer: 0, kim: null, uyku: 0 }; this.S.esya.set(e.id, e); return e; }
  // parça ilk kez açılınca eşyaları bir kez ortaya çıkar
  parca(k, p) { const S = this.S; if (!S || S.gorulen[k]) return; S.gorulen[k] = 1; for (const [t, q] of p.esya) this.esyaKoy(t, -1, q); }
  // ---- istekler: dönen değer false ise olmadı ----
  istek(id, tip, a = {}) {
    const S = this.S, T = S.tren, k = this.kisi(id), o = (ad, b) => this.olay(ad, { kim: id, ...b }), e = a.id && S.esya.get(a.id);
    switch (tip) {
      case 'is': if (!MESLEK[a.ad]?.acik) return false; k.is = a.ad; return true;
      case 'sur': if (a.v) { if (T.surucu && T.surucu !== id) return false; T.surucu = id; } else if (T.surucu === id) T.surucu = null; return true;
      case 'gaz': { const g = cl(a.v, -1, 1); if (Math.sign(g) !== Math.sign(T.gaz) || Math.abs(g - T.gaz) > .2) o('kol'); T.gaz = g; if (g) T.fren = 0; return true; }
      case 'fren': if (T.fren !== +!!a.v) { T.fren = +!!a.v; if (T.fren && a.kes) T.gaz = 0; o('fren', { v: T.fren }); } return true;
      case 'duduk': if (T.duduk !== +!!a.v) { T.duduk = +!!a.v; o('duduk', { v: T.duduk }); } return true;
      case 'kurekle': if (k.kurek || T.komur < 1) return false; T.komur -= 1; k.kurek = 1; o('kurekle'); return true;
      case 'ocak': if (!k.kurek) return false; if (T.ocak > TREN.ocakMax - .5) { o('dolu'); return false; } k.kurek = 0; T.ocak = Math.min(TREN.ocakMax, T.ocak + (this.is(id).kurek || 1)); o('ocak'); return true;
      case 'kurekBosalt': if (!k.kurek) return false; k.kurek = 0; T.komur = Math.min(TREN.komurMax, T.komur + 1); o('kurekle'); return true;
      case 'al': if (!e || e.kim || k.tasi) return false; e.kim = id; k.tasi = e.id; e.uyku = 0; o('al', { tip: e.tip }); return true;
      case 'birak': { const q = S.esya.get(k.tasi); if (!q) return false; q.kim = null; k.tasi = 0; q.f = a.f; q.p.set(a.p.x, a.p.y, a.p.z); q.v.set(a.v?.x || 0, a.v?.y || 0, a.v?.z || 0); q.yaw = a.yaw || 0; q.yer = 0; q.uyku = 0; o('birak', { tip: q.tip }); return true; }
      case 'bosalt': { const q = S.esya.get(k.tasi), m = q && ESYA[q.tip].komur; if (!m) return false; if (a.yer === 'ocak') { if (T.ocak + m > TREN.ocakMax + .6) { o('dolu'); return false; } T.ocak = Math.min(TREN.ocakMax, T.ocak + m); o('ocak', { m }); } else { if (T.komur >= TREN.komurMax) { o('dolu'); return false; } T.komur = Math.min(TREN.komurMax, T.komur + m); o('bosalt', { m }); } S.esya.delete(q.id); k.tasi = 0; return true; }
      case 'sandik': if (S.sandik[a.s]) return false; S.sandik[a.s] = 1; for (let i = 0; i < KOMUR.sandikCuval + (this.is(id).cuval || 0); i++) this.esyaKoy('cuval', -1, a.yer[i]); o('sandik', { s: a.s }); return true;
      case 'kapi': { const ad = 'cikis' + a.no; if (S.kapi[ad]) return false; S.kapi[ad] = .001; o('kapi', { ad, no: a.no }); return true; }
    } return false;
  }
  adim(dt) {
    const S = this.S, T = S.tren, v0 = T.v; S.t += dt; S.gun += dt / GUN.sure; if (S.gun >= 1) { S.gun -= 1; S.gunNo++; } { const no = S.gunNo + (S.gun > .5 ? 1 : 0), gc = S.gun > .775 || S.gun < .235, kz = +(gc && no >= KIZIL.ilk && (no - KIZIL.ilk) % KIZIL.ara === 0); if (kz !== S.kizil) { S.kizil = kz; this.olay('kizil', { v: kz }); } if (+gc !== S.gece) { S.gece = +gc; this.olay('gece', { v: +gc }); } } const M = this.is(T.surucu), HZ = TREN.hiz * (M.hiz || 1);
    // ---- tren ----
    const g = T.gaz, yan = Math.abs(g); T.buhar = cl(T.buhar + (T.ocak > 0 ? dt / 1.5 : -dt / 7)); if (yan > .01) T.ocak = Math.max(0, T.ocak - TREN.yakit * Math.pow(yan, 1.35) * dt * (.35 + .65 * cl(Math.abs(T.v) / HZ + .2)));
    const hed = g >= 0 ? HZ * Math.pow(g, .8) * T.buhar : -TREN.geri * yan * T.buhar;
    if (Math.abs(hed) > Math.abs(T.v) || Math.sign(hed) !== Math.sign(T.v || hed)) { if (yan > .01 && T.buhar > .05) T.v += Math.sign(hed - T.v) * Math.min(Math.abs(hed - T.v), TREN.ivme * dt * T.buhar); } else T.v -= Math.sign(T.v) * Math.min(Math.abs(T.v - hed), (T.buhar < .4 ? TREN.sonuk : TREN.surtun + .3 * (1 - yan)) * dt);
    let fr = T.fren; const kisi = Object.values(S.kisi), var_ = kisi.some(k => k.trende); this.bos = var_ || !kisi.length ? 0 : this.bos + dt; if (this.bos > TREN.bosFren && Math.abs(T.v) > .05) { fr = 1; if (!this.bosD) { this.bosD = 1; this.olay('bosFren', {}); } } else if (var_) this.bosD = 0; if (this.bosD) T.gaz = 0;
    if (fr) T.v -= Math.sign(T.v) * Math.min(Math.abs(T.v), TREN.fren * (M.fren || 1) * dt);
    // kapalı kapının ve yolun sonunun önünde kendiliğinden durur
    const dur = this.durak(T.s), uz = dur - T.s; if (T.v > 0 && uz < 60) { const m = Math.sqrt(Math.max(0, 2 * 1.55 * (uz - .05))); if (T.v > m) { T.v = Math.max(0, m); if (uz < .4) { T.v = 0; if (T.gaz > 0) { T.gaz = 0; T.fren = 1; this.olay('durdu', { s: dur }); } } } } if (T.v < 0 && T.s < 1) { T.v = 0; }
    T.s = cl(T.s + T.v * dt, -5, dur); if (dur - T.s < .06 && T.gaz > 0) { T.v = 0; T.gaz = 0; T.fren = 1; this.olay('durdu', { s: dur }); } T.a = (T.v - v0) / Math.max(dt, 1e-4); S.yol = Math.max(S.yol, T.s);
    // ---- kapılar ----
    const n = Math.round(T.s / ARALIK) * 10; if (n > 0 && n < 150) { const S0 = n * KM, gi = 'giris' + n, ci = 'cikis' + n, on = T.s, ar = T.s - this.trenBoy, G = S0 - SIGINAK.on, Z = S0 - SIGINAK.arka; const ac = on > G - 60 && ar < G + 2; if (S.kapi[gi] === undefined) S.kapi[gi] = 0; const y = cl(S.kapi[gi] + (ac ? dt / 1.6 : -dt / 2.2)); if (ac && S.kapi[gi] === 0) this.olay('kapi', { ad: gi, no: n, giris: 1 }); if (!ac && S.kapi[gi] === 1 && y < 1) this.olay('kapandi', { ad: gi, no: n }); S.kapi[gi] = y; if (S.kapi[ci] > 0) { const git = ar > Z + 6; S.kapi[ci] = cl(S.kapi[ci] + (git ? -dt / 2.2 : dt / 1.8), git ? 0 : .001); } if (on > G + 20 && S.sonSiginak !== n) { S.sonSiginak = n; this.olay('siginak', { no: n }); } }
    // ---- eşyalar ----
    for (const e of S.esya.values()) { if (e.kim) continue; if (e.uyku > .6) continue; const q = ESYA[e.tip]; e.yaw0 = e.yaw; adim(e, dt, { r: q.r, h: q.h, basamak: .15 }); if (e.yer) { const m = Math.exp(-dt * 9); e.v.x *= m; e.v.z *= m; if (Math.hypot(e.v.x, e.v.z) < .06) e.uyku += dt; else e.uyku = 0; if (e.dustu) { if (e.dustu > 2) this.olay('dustu', { tip: e.tip, e: e.id }); e.dustu = 0; } } if (e.p.y < -400) S.esya.delete(e.id); }
  }
  // önündeki ilk engel: kapalı çıkış kapısı (tren peronda dursun) ya da yolun sonu
  durak(s) { const n = Math.max(1, Math.round(s / ARALIK)), S0 = n * ARALIK; if (S0 < SON && s < S0 + SIGINAK.dur + .5 && !((this.S.kapi['cikis' + n * 10] || 0) > .6)) return S0 + SIGINAK.dur; const m = (n + 1) * ARALIK; if (S0 < SON && s >= S0 + SIGINAK.dur + .5 && m < SON) return m + SIGINAK.dur; return SON - 12; }
}
