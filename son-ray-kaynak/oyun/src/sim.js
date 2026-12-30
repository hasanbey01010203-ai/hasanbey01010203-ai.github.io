// Oyunun gerçeği. Yalnız odayı kuranın cihazında işler; herkes 'istek' gönderir, sonuç buradan dağılır. (2. aşamada ağ buraya bağlanır.)
import * as THREE from 'three';
import { TREN, KOMUR, GUN, ESYA, MESLEK, KIZIL, SILAH, BASLA, IYI, DUKKAN, OYUNCU } from './deger.js';
import { Suru } from './suru.js';
import { KM, SON, ARALIK, cl, rast, kur as yolKur } from './yol.js';
import { SIGINAK } from './yapilar.js';
import { adim, C, dunyaya, toprak } from './fizik.js';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export function yeniDurum(tohum) {
  return { tohum, t: 0, gun: GUN.basla, gunNo: 0, kizil: 0, tren: { s: 0, v: 0, gaz: 0, fren: 1, ocak: KOMUR.baslangicOcak, komur: KOMUR.baslangicVagon, can: TREN.can, duduk: 0, surucu: null, buhar: 1 }, kapi: {}, sandik: {}, esya: new Map(), sonNo: 1, kisi: {}, sonSiginak: 0, yol: 0, gorulen: {}, canli: new Map(), para: 0, arandi: {}, kasaAcik: {}, kod: {} };
}
export class Sim {
  constructor(olay) { this.S = null; this.olay = olay; this.bos = 0; this.suru = new Suru(this); }
  basla(tohum) { yolKur(tohum); this.S = yeniDurum(tohum); this.r = rast(tohum + 99); }
  kisi(id) { return this.S.kisi[id] ??= { kurek: 0, tasi: 0, trende: 0, yuru: 0, is: 'engineer', can: OYUNCU.can, canta: [...BASLA.canta], adet: {}, sarj: { ...BASLA.sarj }, mermi: { ...BASLA.mermi }, heybe: [], heybeMax: BASLA.heybe, w: null, f: -1 }; }
  is(id) { return MESLEK[this.S.kisi[id]?.is] || {}; }
  esyaKoy(tip, f, p, v) { const e = { id: this.S.sonNo++, tip, f, p: p.clone ? p.clone() : new THREE.Vector3(p.x, p.y, p.z), v: new THREE.Vector3(v?.x || 0, v?.y || 0, v?.z || 0), yaw: this.r() * 6.28, yer: 0, kim: null, uyku: 0 }; this.S.esya.set(e.id, e); return e; }
  // parça ilk kez açılınca eşyaları bir kez ortaya çıkar
  parca(k, p) { const S = this.S; if (!S || S.gorulen[k]) return; S.gorulen[k] = 1; for (const [t, q] of p.esya) this.esyaKoy(t, -1, q); for (const [t, q, o] of p.canli || []) this.suru.ekle(t, q, o); }
  kod(no) { return String(1000 + Math.floor(rast(this.S.tohum * 17 + no * 971 + 3)() * 9000)); }
  canAzalt(k, n, p) { if (k.can <= 0 || this.S.t < (k.korunma || 0)) return; const id = Object.keys(this.S.kisi).find(i => this.S.kisi[i] === k); k.can = Math.max(0, k.can - n); k.sonHasar = this.S.t; this.olay('hasar', { kim: id, n, p }); if (k.can <= 0) { if (this.S.tren.surucu === id) { this.S.tren.surucu = null; } this.olay('oldu', { kim: id }); } }
  // eşyayı cebe/çantaya koy: mermi, silah, sargı ya da heybe. dönen: yazı ya da false
  cebe(k, e) { const q = ESYA[e.tip]; if (q.mermi) { k.mermi[q.mermi] = (k.mermi[q.mermi] || 0) + (e.n || q.n); return '+' + (e.n || q.n) + ' ' + q.ad.toLocaleLowerCase('tr'); } if (q.iyi || q.silah) { const v = k.canta.indexOf(e.tip); if (v >= 0) { if (q.silah) { if (!SILAH[e.tip].sarjor) return false; k.mermi[e.tip] = (k.mermi[e.tip] || 0) + SILAH[e.tip].sarjor; return '+' + SILAH[e.tip].sarjor + ' mermi, bu silahın var'; } if (k.adet[e.tip] >= 9) return false; k.adet[e.tip]++; return q.ad; } const b = k.canta.indexOf(null); if (b < 0) return false; k.canta[b] = e.tip; if (q.iyi) k.adet[e.tip] = 1; else if (SILAH[e.tip].sarjor) k.sarj[e.tip] = SILAH[e.tip].sarjor; return q.ad; } if (q.cep) { if (k.heybe.length >= k.heybeMax) return false; k.heybe.push(e.tip); return q.ad + ', heybe ' + k.heybe.length + ' / ' + k.heybeMax; } return false; }
  // ---- istekler: dönen değer false ise olmadı ----
  istek(id, tip, a = {}) {
    const S = this.S, T = S.tren, k = this.kisi(id), o = (ad, b) => this.olay(ad, { kim: id, ...b }), e = a.id && S.esya.get(a.id);
    switch (tip) {
      case 'is': { const m = MESLEK[a.ad]; if (!m?.acik) return false; k.is = a.ad; if (a.ilk) { if (m.mermi) k.mermi.tabanca += m.mermi; if (m.sargi) { k.canta[2] = 'sargi'; k.adet.sargi = m.sargi; } } return true; }
      // ---- savaş ----
      case 'ates': { const q = SILAH[a.s]; if (!q?.sarjor || !(k.sarj[a.s] > 0)) return false; k.sarj[a.s]--; this.suru.ses(k.w, a.s === 'tabanca' ? 38 : 52); return true; }
      case 'vur': { const m = S.canli.get(a.id), q = SILAH[a.s]; if (!m || !q) return false; const M = this.is(id), g = S.kizil ? M.kizil : S.gece ? M.gece : null; let n = q.hasar * (a.t || 1) * (a.k && q.kafa ? 1 + (q.kafa - 1) * (a.kt ?? 1) : 1); if (a.s === 'tabanca' && M.tabanca) n *= M.tabanca; if (a.s === 'pence') n *= g?.pence || 0; if (k.is === 'werewolf' && g && !q.sarjor && a.s !== 'pence') n *= 1.3; const y = this.suru.hasar(m, n, id, k.w); this.olay('vurus', { kim: id, id: m.id, k: a.k, oldu: y, p: a.p, tip: m.tip }); return true; }
      case 'sarj': { const q = SILAH[a.s], n = Math.min(q.sarjor - (k.sarj[a.s] || 0), k.mermi[a.s] || 0); if (n <= 0) return false; k.sarj[a.s] = (k.sarj[a.s] || 0) + n; k.mermi[a.s] -= n; return true; }
      case 'iyiles': { const v = k.canta.indexOf(a.t); if (v < 0 || !IYI[a.t] || k.can >= OYUNCU.can || k.can <= 0) return false; k.can = Math.min(OYUNCU.can, k.can + IYI[a.t] * (this.is(id).sifa && a.t === 'sargi' ? 2 : 1)); if (--k.adet[a.t] <= 0) k.canta[v] = null; o('iyiles', { t: a.t }); return true; }
      // ---- yağma ----
      case 'cep': { if (!e || e.kim) return false; const q = ESYA[e.tip]; if (q.oku) { S.kod[e.no] = this.kod(e.no); S.esya.delete(e.id); o('kagit', { no: e.no, kod: S.kod[e.no] }); return true; } const y = this.cebe(k, e); if (!y) { o('doldu', { heybe: q.cep }); return false; } S.esya.delete(e.id); o('cepte', { y, tip: e.tip }); return true; }
      case 'cikar': { if (k.tasi || !k.heybe.length) return false; const t = k.heybe.pop(), q = this.esyaKoy(t, -1, k.w); q.kim = id; k.tasi = q.id; o('al', { tip: t }); return true; }
      case 'ara': { if (S.arandi[a.id]) return false; S.arandi[a.id] = 1; const r = rast(S.tohum * 7 + a.no * 101 + 13), leg = Math.floor(a.no / 1e5), L = [], x = r(); if (x < .42) { const n = 4 + (r() * 9 | 0) + leg; S.para += n; L.push('+' + n + '$'); } else if (x < .72) { const t = r() < .62 || !leg ? 'mermi' : r() < .5 ? 'fisek' : 'tufekM', n = Math.ceil(ESYA[t].n * (.4 + r() * .4)); L.push(this.cebe(k, { tip: t, n })); } else if (x < .93) { const t = r() < .3 ? 'sargi' : r() < .6 ? ['saat', 'vazo', 'samdan', 'kitap'][r() * 4 | 0] : r() < .8 ? 'gumus' : 'altin'; this.esyaKoy(t, -1, a.p).v.y = 1.6; L.push(ESYA[t].ad); } else L.push('Boş'); o('arandi', { L, p: a.p }); return true; }
      case 'kasa': { if (S.kasaAcik[a.no]) return false; if (a.kod !== this.kod(a.no)) { this.suru.ses(k.w, 80); for (let i = 0; i < 3; i++) this.suru.ekle(i ? 'zombi' : 'kosan', a.dis, { uyan: 1 }); o('alarm', { p: a.p }); return false; } S.kasaAcik[a.no] = 1; const r = rast(S.tohum + a.no * 57), n = 40 + (r() * 40 | 0) + a.no * 3; S.para += n; for (let i = 0; i < 3; i++) this.esyaKoy(r() < .7 ? 'altin' : 'gumus', -1, V3(a.p.x + (i - 1) * .34, a.p.y + .3 + i * .1, a.p.z)); if (r() < .4) this.esyaKoy('heykel', -1, V3(a.p.x, a.p.y + .8, a.p.z)); o('kasaacildi', { n, p: a.p }); return true; }
      // ---- satış ve dükkân ----
      case 'sat': { const L = [], el = S.esya.get(k.tasi); let t = 0; const ek = tip => { const d = ESYA[tip].deger || 0; if (d) { t += d; L.push(tip); } return d; }; if (el) { if (!ek(el.tip)) return false; S.esya.delete(el.id); k.tasi = 0; } else { k.heybe = k.heybe.filter(x => !ek(x)); for (const q of [...S.esya.values()]) if (!q.kim && q.f < 0 && a.p && q.p.distanceTo(a.p) < 3.4 && ESYA[q.tip].deger && ek(q.tip)) S.esya.delete(q.id); } if (!L.length) { o('satyok'); return false; } S.para += t; o('satti', { t, L }); return true; }
      case 'satinal': { const q = DUKKAN.find(x => x[0] === a.u); if (!q || S.para < q[1] || S.sonSiginak < q[3] * 10) return false; let y; if (q[0] === 'heybe') { if (k.heybeMax >= BASLA.heybe + 12) return false; k.heybeMax += q[2]; y = 'Heybe büyüdü: ' + k.heybeMax; } else if (q[0] === 'cuval') { if (T.komur + 3 > TREN.komurMax) return false; T.komur += 3; y = 'Vagona 3 kömür kondu'; } else if (ESYA[q[0]].silah && k.canta.includes(q[0])) return false; else y = this.cebe(k, { tip: q[0], n: q[2] }); if (!y) return false; S.para -= q[1]; o('aldi', { y }); return true; }
      case 'sur': if (a.v) { if (T.surucu && T.surucu !== id) return false; T.surucu = id; } else if (T.surucu === id) T.surucu = null; return true;
      case 'gaz': { const g = cl(a.v, -1, 1); if (Math.sign(g) !== Math.sign(T.gaz) || Math.abs(g - T.gaz) > .2) o('kol'); T.gaz = g; if (g) T.fren = 0; return true; }
      case 'fren': if (T.fren !== +!!a.v) { T.fren = +!!a.v; if (T.fren && a.kes) T.gaz = 0; o('fren', { v: T.fren }); } return true;
      case 'duduk': if (T.duduk !== +!!a.v) { T.duduk = +!!a.v; o('duduk', { v: T.duduk }); } return true;
      case 'kurekle': if (k.kurek || T.komur < 1) return false; T.komur -= 1; k.kurek = 1; o('kurekle'); return true;
      case 'ocak': if (!k.kurek) return false; if (T.ocak > TREN.ocakMax - .5) { o('dolu'); return false; } k.kurek = 0; T.ocak = Math.min(TREN.ocakMax, T.ocak + (this.is(id).kurek || 1)); o('ocak'); return true;
      case 'kurekBosalt': if (!k.kurek) return false; k.kurek = 0; T.komur = Math.min(TREN.komurMax, T.komur + 1); o('kurekle'); return true;
      case 'al': if (!e || e.kim || k.tasi) return false; e.kim = id; k.tasi = e.id; e.uyku = 0; o('al', { tip: e.tip }); return true;
      case 'birak': { const q = S.esya.get(k.tasi); if (!q) return false; q.kim = null; k.tasi = 0; q.f = a.f; q.p.set(a.p.x, a.p.y, a.p.z); q.v.set(a.v?.x || 0, a.v?.y || 0, a.v?.z || 0); q.yaw = a.yaw || 0; q.yer = 0; q.uyku = 0; o('birak', { tip: q.tip }); return true; }
      case 'bosalt': { const q = S.esya.get(k.tasi), m = q && (ESYA[q.tip].komur || a.yer === 'ocak' && ESYA[q.tip].yakit); if (!m) return false; if (a.yer === 'ocak') { if (T.ocak + m > TREN.ocakMax + .6) { o('dolu'); return false; } T.ocak = Math.min(TREN.ocakMax, T.ocak + m); o('ocak', { m }); } else { if (T.komur >= TREN.komurMax) { o('dolu'); return false; } T.komur = Math.min(TREN.komurMax, T.komur + m); o('bosalt', { m }); } S.esya.delete(q.id); k.tasi = 0; return true; }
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
    // ---- canlılar ve can ----
    this.suru.adim(dt); for (const id in S.kisi) { const k = S.kisi[id], m = this.is(id); if (k.can <= 0 || !k.w) continue; const ic = n > 0 && n < 150 && Math.abs(k.sr - n * KM) < 45; if (k.can < OYUNCU.can) k.can = Math.min(OYUNCU.can, k.can + (ic ? 5 : S.t - (k.sonHasar || -99) > 6 ? m.sifa || 0 : 0) * dt); }
    // ---- eşyalar ----
    for (const e of S.esya.values()) { if (e.kim) continue; if (e.uyku > .6) continue; const q = ESYA[e.tip]; e.yaw0 = e.yaw; adim(e, dt, { r: q.r, h: q.h, basamak: .15 }); if (e.yer) { const m = Math.exp(-dt * 9); e.v.x *= m; e.v.z *= m; if (Math.hypot(e.v.x, e.v.z) < .06) e.uyku += dt; else e.uyku = 0; if (e.dustu) { if (e.dustu > 2) this.olay('dustu', { tip: e.tip, e: e.id }); e.dustu = 0; } } if (e.p.y < -400) S.esya.delete(e.id); }
  }
  // ---- kayıt: sığınağa varınca alınır, ölünce ve 'Devam et'te buradan başlar ----
  kayit() { const S = this.S, T = S.tren, K = {}; for (const id in S.kisi) { const k = S.kisi[id]; K[id] = JSON.parse(JSON.stringify({ is: k.is, canta: k.canta, adet: k.adet, sarj: k.sarj, mermi: k.mermi, heybe: k.heybe, heybeMax: k.heybeMax })); } return { tohum: S.tohum, n: S.sonSiginak, para: S.para, komur: T.komur, ocak: T.ocak, gun: S.gun, gunNo: S.gunNo, sandik: { ...S.sandik }, kod: { ...S.kod }, kisi: K, yuk: [...S.esya.values()].filter(e => e.f >= 0 && !e.kim).slice(0, 80).map(e => [e.tip, e.f, +e.p.x.toFixed(2), +e.p.y.toFixed(2), +e.p.z.toFixed(2), +e.yaw.toFixed(2), e.gor || 0]) }; }
  yukle(q) { this.basla(q.tohum); const S = this.S, T = S.tren; Object.assign(S, { para: q.para, gun: q.gun, gunNo: q.gunNo, sandik: { ...q.sandik }, kod: { ...q.kod }, sonSiginak: q.n }); T.komur = Math.max(q.komur, 6); T.ocak = Math.max(q.ocak, 2); T.s = q.n * KM + SIGINAK.dur; for (const id in q.kisi) Object.assign(this.kisi(id), JSON.parse(JSON.stringify(q.kisi[id])), { can: OYUNCU.can }); for (const [t, f, x, y, z, yaw, g] of q.yuk) { const e = this.esyaKoy(t, f, V3(x, y, z)); e.yaw = yaw; if (g) e.gor = g; } }
  // önündeki ilk engel: kapalı çıkış kapısı (tren peronda dursun) ya da yolun sonu
  durak(s) { const n = Math.max(1, Math.round(s / ARALIK)), S0 = n * ARALIK; if (S0 < SON && s < S0 + SIGINAK.dur + .5 && !((this.S.kapi['cikis' + n * 10] || 0) > .6)) return S0 + SIGINAK.dur; const m = (n + 1) * ARALIK; if (S0 < SON && s >= S0 + SIGINAK.dur + .5 && m < SON) return m + SIGINAK.dur; return SON - 12; }
}
