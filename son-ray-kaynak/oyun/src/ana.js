// SON RAY — 1. aşama: tren, ray, kömür, birinci şahıs hareket, telefon ve bilgisayar kontrolleri, sığınak
import * as THREE from 'three';
import { KM, SON, ARALIK, cl, lerp, ters, yer, nokta, zemin, zeminDunya, koyAt, bolgeNo, kur as yolKur } from './yol.js';
import { yaziKur, U, mal, yaziMal } from './malzeme.js';
import { Dunya, SIG_AD } from './dunya.js';
import { Tren } from './tren.js';
import { Sim } from './sim.js';
import { Oyuncu } from './oyuncu.js';
import { Eller } from './eller.js';
import { Esyalar } from './esya.js';
import { Canlilar } from './canli.js';
import { KOY_AD } from './kasaba.js';
import { Gok } from './gok.js';
import { Efekt } from './efekt.js';
import { Ses } from './ses.js';
import { Girdi } from './girdi.js';
import { Arayuz } from './arayuz.js';
import { C, dunyaya, yerele, kesisir, isin, toprak } from './fizik.js';
import { OYUNCU, ESYA, TREN, MESLEK, SILAH, IYI, CANLI, OZELAT, COK, SOZ } from './deger.js';
import { Kurucu, Konuk } from './ag.js';
import { SIGINAK } from './yapilar.js';
import { ACILIS, BELGE } from './hikaye.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = new URLSearchParams(location.search); let BEN = 'ben';
const O = window.O = { ben: BEN, ag: null, yer, ters, zeminDunya, isin, hal: 'yuk', secili: 0, nis: 0, test: Q.has('test') };

// ---- çizici ve kalite ----
const tuval = document.querySelector('#tuval'), dok = document.querySelector('#dok'); O.G = new Girdi(tuval, dok); O.ses = new Ses();
const R = O.R = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.autoClear = false; R.info.autoReset = false;
const sahne = O.sahne = new THREE.Scene(), kam = O.kam = new THREE.PerspectiveCamera(75, 1, .06, 1300); O.dunya = new Dunya(sahne); O.gok = new Gok(sahne, kam); O.efekt = new Efekt(O.dunya, 300); O.eller = new Eller(); O.oy = new Oyuncu(kam); O.esyalar = new Esyalar(O.dunya); O.canlilar = new Canlilar(O.dunya, C); O.efekt.n = 300;
Object.defineProperty(O, 'canta', { get: () => KIS()?.canta || [] });
const KAL = [{ px: .8, golge: 0, uz: 235, gor: [2, 3], isik: 1 }, { px: 1.1, golge: 1024, gr: 34, uz: 290, gor: [2, 3], isik: 2 }, { px: 1.75, golge: 2048, gr: 50, uz: 350, gor: [2, 4], isik: 3 }];
const kal = O.kal = { n: 1, oto: true, o: 1, L: [], bek: 0 };
function kaliteKur(n) { const k = KAL[kal.n = n], g = O.gok; g.gunes.castShadow = k.golge > 0; if (k.golge) { g.gunes.shadow.mapSize.set(k.golge, k.golge); g.gunes.shadow.map?.dispose(); g.gunes.shadow.map = null; g.golge(k.gr); } g.uz = k.uz; O.dunya.gorus = k.gor; if (O.dunya.az !== n < 2) { O.dunya.az = n < 2; if (O.dunya.P.size) O.dunya.dogaKur(); } g.isik.forEach((l, i) => { l.visible = i < k.isik; }); boyut(); }
O.kaliteSec = v => { kal.oto = v === 'oto'; const n = kal.oto ? (O.G.mob ? 1 : 2) : +v; if (kal.sec !== v) { kal.sec = v; kal.o = 1; kaliteKur(n); } };
function boyut() { const w = innerWidth, h = innerHeight, p = Math.min(devicePixelRatio || 1, KAL[kal.n].px) * kal.o; R.setPixelRatio(p); R.setSize(w, h, false); kam.aspect = w / h; O.oy.gorus = w / h > 1.9 ? 66 : 74; kam.fov = O.oy.gorus; kam.updateProjectionMatrix(); O.eller.boyut(w / h, O.oy.gorus); }
addEventListener('resize', boyut); addEventListener('orientationchange', () => setTimeout(boyut, 250));
// kare süresi yükselirse önce çözünürlük, sonra kalite iner
function kaliteOlc(ms) { if (!kal.oto || document.hidden || O.hal === 'yuk') return; kal.L.push(ms); if (kal.L.length < 75) return; const L = kal.L.sort((a, b) => a - b), m = L[45]; kal.L = []; const us = O.G.mob ? 27 : 19; if (kal.bek > 0) { kal.bek--; return; } if (m > us) { kal.iyi = 0; if (kal.o > .72) { kal.o = Math.max(.7, kal.o - .15); boyut(); } else if (kal.n > 0) { kal.o = .85; kaliteKur(kal.n - 1); } else if (kal.o > .5) { kal.o = .5; boyut(); } kal.bek = 1; } else if (m < us * .66 && kal.o < 1 && ++kal.iyi > 6) { kal.iyi = 0; kal.o = Math.min(1, kal.o + .1); boyut(); } }

// ---- olaylar: sim'den gelir, ses ve görüntü olur ----
const uzak = p => p ? 1 / (1 + Math.pow(p.distanceTo(O.oy.goz) / 9, 1.6)) : 1, trNok = (i, v) => v.clone().applyMatrix4(C[i].M);
const olay = O.olay = (ad, b = {}) => {
  O.ag?.gorsel(ad, b);
  if (O.hal !== 'oyun') return; const T = O.tren, B = T.V[0].B, ses = O.ses, ben = b.kim === BEN;
  switch (ad) {
    case 'kurekle': ses.cal('kurekle'); if (ben) O.eller.oynat('al', .42); break;
    case 'ocak': ses.cal('ocak'); if (ben && !b.m) O.eller.oynat('at', .5); for (let i = 0; i < 12; i++) O.efekt.at(trNok(0, B.ocak).add(V(0, .05, 0)), { v: V(0, 1.2, 0), yay: 1.1, b0: .035, b1: .01, om: .7, renk: i % 2 ? 0xffb347 : 0xff6a2a, ag: 1.5, parlak: 1 }); O.gorevSay = (O.gorevSay || 0) + 1; break;
    case 'dolu': if (ben) { ses.cal('hayir'); O.ay.haber('Dolu, daha almaz'); } break;
    case 'bosalt': ses.cal('bosalt'); break; case 'al': ses.cal('al'); break; case 'birak': break; case 'kol': ses.cal('kol', .7); break; case 'fren': ses.cal('fren', .8); break; case 'sandik': ses.cal('sandik'); break;
    // ---- arkadaşlar ----
    case 'geldi': ses.cal('can'); O.ay.haber(b.ad + (b.don ? ' geri döndü' : ' trene katıldı')); break; case 'gitti': ses.cal('kapandi'); O.ay.haber(b.ad + ' ayrıldı. Aynı kodla dönebilir', 0, 4200); break;
    case 'soz': { const m = O.ag?.A.get(b.kim); ses.cal('mors', .8); if (m) { m.soz = SOZ[b.n]; m.sozT = performance.now() / 1000 + 5; } O.ay.haber((ben ? 'Sen' : O.ag?.adi(b.kim)) + ': ' + SOZ[b.n], 0, 3400); break; }
    case 'yatti': if (ben) yattim(); else { ses.canli('olum', .5); O.ay.haber(O.ag?.adi(b.kim) + ' yere düştü, kaldır!', 0, 4200); } break;
    case 'kalkti': ses.cal('iyi'); if (ben) { O.ay.yaraSil(); O.ay.haber((O.ag?.adi(b.eden) || 'Arkadaşın') + ' seni kaldırdı'); } else O.ay.haber(O.ag?.adi(b.kim) + ' ayağa kalktı'); break;
    case 'uyandi': if (ben) { basaKoy(); O.ay.yaraSil(); O.ay.haber('Trende uyandın', 'Heyben düştüğün yerde kaldı', 3600); } else O.ay.haber(O.ag?.adi(b.kim) + ' trende uyandı'); break;
    case 'hepsi': hepsi(); break;
    case 'sal': if (!ben && b.p) ses.cal('savur', .6 * uzak(b.p)); break;
    case 'ates': if (!ben && b.p) { const d = b.d || V(0, 0, -1), p = b.p.clone().setY(b.p.y + 1.4).addScaledVector(d, .9); ses.silah(b.s, .15 + .85 * uzak(b.p)); O.efekt.at(p, { b0: .24, b1: .05, om: .07, renk: 0xffd070, parlak: 1 }); for (let i = 2; i < 34; i += 2.4) O.efekt.at(p.clone().addScaledVector(d, i), { v: d.clone().multiplyScalar(40), b0: .026, b1: .01, om: .06, renk: 0xffe9a8, parlak: 1 }); } break;
    case 'dustu': { const m = O.esyalar.M.get(b.e); ses.cal('dustu', m ? uzak(m.position.clone().add(O.dunya.mer)) : 1); break; }
    case 'kapi': ses.cal('kapi', b.giris ? .5 : 1); if (b.giris) O.kapiN = b.no; else { O.ay.haber('Kapı açılıyor'); kaydet(); } break; case 'kapandi': ses.cal('kapandi', .7); break;
    case 'siginak': ses.cal('can'); O.ay.haber(SIG_AD[b.no / 10 - 1], b.no + '. kilometre, kaydedildi', 4200); kaydet(); break;
    case 'kizil': if (b.v) { ses.cal('kizil'); O.ay.haber('Kızıl Ay', O.is === 'werewolf' ? 'Gücün ikiye katlandı' : 'Bu gece dışarısı tehlikeli', 4200); if (O.is === 'werewolf') setTimeout(() => ses.cal('uluma'), 1500); } break;
    case 'gece': if (!b.v) { if (S().t > 5) O.ay.haber('Gün doğdu'); } else if (!S().kizil) O.ay.haber(O.is === 'werewolf' ? 'Gece oldu, pençelerin çıktı' : 'Gece oldu'); if (b.v && O.is === 'werewolf' && !S().kizil) ses.cal('uluma'); if (O.is === 'werewolf') O.oy.sars = .5; break;
    case 'bosFren': O.ay.haber('Trende kimse yok, fren tuttu'); break;
    // ---- savaş ----
    case 'hirla': ses.canli(b.tip === 'haydut' ? 'hey' : b.tip === 'iri' ? 'iri' : 'hirla', uzak(b.p) * (b.az ? .6 : 1)); break; case 'kisne': ses.canli('kisne', uzak(b.p)); break; case 'saldir': ses.canli('saldir', uzak(b.p)); break; case 'tekme': ses.cal('vurus', 1); break;
    case 'vurus': { const p = b.p, tk = b.tip === 'tek', oz = b.tip === 'ozel'; if (p) for (let i = 0; i < (b.k ? 13 : 8); i++) O.efekt.at(p, { v: V(0, 1.4, 0), yay: 2.3, b0: .055, b1: .025, om: .55, ag: 9, renk: tk ? [0xff9ad0, 0x9ad0ff, 0xffffff][i % 3] : oz ? 0xffa030 : i % 3 ? 0x6e2620 : 0x4a5a2c, parlak: tk || oz ? 1 : 0 }); if (ben) { O.ay.isabet(b.oldu ? 2 : b.k ? 1 : 0); ses.cal(b.k ? 'kafa' : 'et', 1); } break; }
    case 'oldurdu': ses.canli(CANLI[b.tip].insan ? 'olum' : 'kisne', uzak(b.p)); if (ben && b.tip === 'tek') O.ay.haber('Tek boynuzlu at düştü', 'Trene taşı, sığınakta 200$ eder', 3600); else if (ben && b.tip === 'ozel') O.ay.haber(OZELAT[bolgeNo(S().tren.s)] + ' düştü', 'Trene taşı, sığınakta 100$ eder', 3600); else if (ben && b.tip === 'banker') O.ay.haber('Banka görevlisi öldü', 'Üstünden bir kâğıt düştü', 3200); break;
    case 'carpti': ses.cal('vurus', uzak(b.p)); O.oy.sars = Math.max(O.oy.sars, .3 * uzak(b.p)); for (let i = 0; i < 12; i++) O.efekt.at(b.p.clone().setY(b.p.y + 1), { v: V(0, 2.4, 0), yay: 3, b0: .07, b1: .03, om: .8, ag: 9, renk: i % 2 ? 0x6e2620 : 0x4a5a2c }); break;
    case 'haydutates': { ses.silah('tabanca', uzak(b.p) * .8 + .1); const d = b.h.clone().sub(b.p), L = d.length(); d.normalize(); if (!b.is) b.h.add(V(Math.random() - .5, Math.random() * .6, Math.random() - .5).multiplyScalar(1.6)); O.efekt.at(b.p.clone().addScaledVector(d, .7), { b0: .22, b1: .05, om: .07, renk: 0xffd070, parlak: 1 }); for (let i = 2; i < L; i += 1.6) O.efekt.at(b.p.clone().addScaledVector(d, i), { v: d.clone().multiplyScalar(26), b0: .03, b1: .01, om: .07, renk: 0xffe9a8, parlak: 1 }); break; }
    case 'hasar': if (ben) { O.oy.can = KIS().can; O.oy.sars = Math.min(1.4, .5 + b.n * .03); ses.cal('aci'); O.ay.yara(b.n); } break; case 'oldu': if (ben) oldum(); break;
    case 'iyiles': ses.cal('iyi'); if (ben) O.ay.haber('Canın doldu: ' + Math.ceil(KIS().can)); break;
    // ---- yağma ve satış ----
    case 'cepte': if (ben) { ses.cal('al'); O.ay.haber(b.y); O.eller.oynat('uzan', .3); } break; case 'doldu': if (ben) { ses.cal('hayir'); O.ay.haber(b.heybe ? 'Heybe doldu, elinde taşı' : 'Yer yok'); } break;
    case 'arandi': ses.cal('cekmece'); if (ben) O.ay.haber(b.L.map(x => x || 'Çanta dolu').join(', ')); if (b.L[0]?.endsWith?.('$')) ses.cal('para', .7); break; case 'kagit': ses.cal('kagit'); if (ben) { O.ay.haber('Kasa şifresi: ' + b.kod, KOY_AD[b.no] + ' bankası', 4200); } break;
    case 'alarm': ses.cal('alarm', 1); O.ay.haber('Yanlış şifre! Zil zombileri çağırdı'); break; case 'kasaacildi': ses.cal('kasa'); ses.cal('para'); O.ay.haber('Kasa açıldı', '+' + b.n + '$ ve külçeler', 3600); for (let i = 0; i < 22; i++) O.efekt.at(b.p.clone().setY(b.p.y + .9), { v: V(0, 1.7, 0), yay: 1.6, b0: .05, b1: .02, om: 1.1, ag: 3, renk: 0xffd45a, parlak: 1 }); break;
    case 'satti': ses.cal('para'); O.ay.haber('+' + b.t + '$', b.L.length > 1 ? b.L.length + ' parça satıldı' : ESYA[b.L[0]].ad + ' satıldı', 2600); kaydet(); break; case 'satyok': if (ben) { ses.cal('hayir'); O.ay.haber('Satacak bir şeyin yok'); } break; case 'aldi': ses.cal('para', .8); O.ay.haber(b.y); kaydet(); break;
    case 'durdu': if (b.s < SON - 20) { ses.cal('fren'); } else O.ay.haber('Köprü kalkık. Ray burada bitiyor.', 0, 5000); break;
  }
};
O.sim = new Sim((ad, b = {}) => { if (O.ag?.host) O.ag.yay(ad, b); olay(ad, b); }); O.dunya.yeniParca = (k, p) => { if (O.hal === 'oyun' && !O.sim.konuk) O.sim.parca(k, p); };
O.benSec = id => { BEN = O.ben = id; };
const ist = O.istek = (t, a) => O.ag && !O.ag.host ? O.ag.istek(t, a) : O.sim.istek(BEN, t, a), S = () => O.sim.S, KIS = () => O.sim.kisi(BEN);

// ---- etkileşim: bakılan şeyi seç ----
function hedefSec() {
  const s = S(), T = s.tren, k = KIS(), yuk = k.tasi && s.esya.get(k.tasi), g = O.oy.goz, d = V(0, 0, -1).applyQuaternion(kam.quaternion), L = [], t0 = O.tren.V[0], t1 = O.tren.V[1], mob = O.G.mob;
  const ekle = (id, p, r, yazi, e, o = {}) => { const v = p.clone().sub(g), u = v.length(); if (u > OYUNCU.erisim + (o.uz || 0)) return; const a = v.dot(d); if (a < .05) return; const pr = Math.sqrt(Math.max(0, u * u - a * a)) / r; if (pr > (mob ? 1.7 : 1.25)) return; L.push({ id, p, yazi, e, sk: pr + u * .1 - (o.on || 0), ...o }); };
  if (Math.abs(C[0].x - g.x) + Math.abs(C[0].z - g.z) < 24) {
    const ko = yuk ? ESYA[yuk.tip].komur : 0, ya = yuk ? ESYA[yuk.tip].yakit : 0, oc = trNok(0, t0.B.ocak), ka = trNok(1, t1.B.al);
    if (ko) { ekle('ocak', oc, .62, 'Ocağa boşalt', () => ist('bosalt', { yer: 'ocak' })); ekle('komur', ka, .95, 'Vagona boşalt', () => ist('bosalt', { yer: 'vagon' }), { uz: .5 }); } else if (ya) ekle('ocak', oc, .62, 'Ocakta yak', () => ist('bosalt', { yer: 'ocak' }));
    if (!yuk) {
      if (k.kurek) ekle('ocak', oc, .65, 'Ocağa at', () => ist('ocak')); if (!k.kurek) ekle('komur', ka, .95, T.komur >= 1 ? 'Kürekle kömür al' : 'Kömür kalmadı', () => { if (O.canta[O.secili] !== 'kurek') O.yuva(O.canta.indexOf('kurek')); ist('kurekle'); }, { uz: .4 }); else ekle('komur', ka, .8, 'Kömürü geri bırak', () => ist('kurekBosalt'), { uz: .4, on: -.3 });
      ekle('gaz', trNok(0, V(0, .42, .1).add(t0.B.gaz)), .3, T.surucu && T.surucu !== BEN ? 'Kolu ' + (O.ag?.adi(T.surucu) || 'biri') + ' tutuyor' : 'Gaz kolunu tut', () => { if (ist('sur', { v: 1 })) { O.sur = 1; O.ses.cal('kol'); } }); ekle('fren', trNok(0, V(0, .38, -.05).add(t0.B.frenK)), .24, T.fren ? 'Freni bırak' : 'Freni çek', () => ist('fren', { v: !T.fren, kes: 1 })); ekle('ip', trNok(0, V(0, 0, 0).add(t0.B.ip)), .24, 'Düdük', () => { O.ipte = 1; ist('duduk', { v: 1 }); });
    }
  }
  for (const q of O.dunya.etk) { if (q.p.distanceToSquared(g) > 30) continue; if (yuk && q.tip !== 'telgraf' && q.tip !== 'satis') continue; if (q.tip === 'dolap') { if (!s.arandi[q.no]) ekle(q.id, q.p, .5, q.tur === 'sandik' ? 'Sandığı aç' : 'Çekmeceyi ara', () => ist('ara', { id: q.no, no: q.no, p: q.cik }), { uz: .2, duv: 1, mn: .55 }); continue; } if (q.tip === 'kasa') { if (!s.kasaAcik[q.no]) ekle(q.id, q.p, .6, 'Kasanın şifresini gir', () => O.kasa(q), { duv: 1, mn: .9 }); continue; }
    if (q.tip === 'satis') { const t = yuk ? ESYA[yuk.tip].deger || 0 : k.heybe.reduce((a, x) => a + (ESYA[x].deger || 0), 0) + [...s.esya.values()].reduce((a, e) => a + (!e.kim && e.f < 0 && e.p.distanceTo(q.p) < 3.4 ? ESYA[e.tip].deger || 0 : 0), 0); ekle(q.id, q.p, 1.3, t ? (yuk ? ESYA[yuk.tip].ad + ' sat, ' : 'Hepsini sat, ') + t + '$' : 'Satacak eşya getir', () => ist('sat', { p: q.p }), { uz: 1.2 }); continue; } if (q.tip === 'dukkan') { ekle(q.id, q.p, 1.1, 'Alışveriş yap', () => O.dukkan(), { uz: 1.2 }); continue; } if (q.tip === 'telgraf' && BELGE[q.s / KM]) ekle(q.id, q.p, .55, 'Telgrafı oku', () => O.belge(q.s / KM), { duv: 1 }); if (q.tip === 'sandik' && !s.sandik[q.s]) ekle(q.id, q.p, .95, 'Kömür sandığını aç', () => { const P = [...O.dunya.P.values()].find(p => p.durak === q.s); ist('sandik', { s: q.s, yer: P.sandikYer }); }); if (q.tip === 'kapikol' && !(s.kapi['cikis' + q.s / KM] > 0)) ekle(q.id, q.p, .7, 'Çıkış kapısını aç', () => ist('kapi', { no: q.s / KM })); }
  if (!yuk) for (const e of s.esya.values()) { if (e.kim) continue; const p = dunyaya(e.f, e.p); if (p.distanceToSquared(g) > 14) continue; const q = ESYA[e.tip]; p.y += q.h / 2; const cp = q.cep || q.mermi || q.iyi || q.silah || q.oku; ekle('e' + e.id, p, Math.max(.2, q.r) + .12, (e.tip === 'les_ozel' ? OZELAT[+e.gor?.[1] || 0] : q.ad) + (q.deger > 9 ? ', ' + q.deger + '$' : ''), () => ist(cp ? 'cep' : 'al', { id: e.id }), { esya: 1, cep: cp, id2: e.id, duv: 1 }); }
  for (const m of s.oyn || []) if (m.hal === 'ol') ekle('kaldir', V(m.w.x, m.w.y + .3, m.w.z), .95, 'Basılı tut, kaldır: ' + O.ag.adi(m.kid), () => { O.kal = { id: m.kid, t: 0 }; }, { uz: .8, on: 2 });
  L.sort((a, b) => a.sk - b.sk); for (const h of L) { if (!h.duv) return h; const v = h.mn ? _h.copy(h.p).sub(g) : null; if (!kesisir(g, v ? v.multiplyScalar(Math.max(.1, 1 - h.mn / v.length())).add(g) : h.p)) return h; } return null;
}
const _h = V();
function birak(firlat) {
  const k = KIS(), e = S().esya.get(k.tasi); if (!e) return; const q = ESYA[e.tip], o = O.oy.o, g = O.oy.goz, d = V(0, 0, -1).applyQuaternion(kam.quaternion); if (!firlat) { d.y = Math.max(d.y, -.6); d.normalize(); }
  let uz = firlat ? .8 : 1.15 + q.r * .5; const h = V(); for (; uz > .2; uz -= .15) { h.copy(g).addScaledVector(d, uz); if (!kesisir(g, h.clone().addScaledVector(d, q.r + .3))) break; } const p = h.setY(h.y - q.h * .7), l = yerele(o.f, p), z = toprak(o.f, l); if (l.y < z + .02) l.y = z + .02;
  const v = firlat ? d.clone().multiplyScalar(6.4).setY(d.y * 6.4 + 1.6) : V(); if (o.f >= 0) v.transformDirection(C[o.f].Mi).multiplyScalar(firlat ? 6.6 : 0); v.x += o.v.x * .8; v.z += o.v.z * .8; if (ist('birak', { f: o.f, p: l, v, yaw: o.yaw })) { O.ses.cal(firlat ? 'savur' : 'al', .6); O.eller.oynat('uzan', .3); }
}
O.yuva = i => { if (O.hal !== 'oyun' || KIS().tasi) return; if (O.secili !== i) { O.dolT = 0; O.iyT = 0; O.nisT = 0; O.vurT = Math.max(O.vurT || 0, .22); } O.secili = i; O.ses.cal('tik', .6); };
O.belge = no => { O.ses.cal('kagit'); O.ses.cal('mors'); O.G.sifirla(); O.okuyor = 1; O.ay.belge(BELGE[no], () => { O.okuyor = 0; O.okudu = no; O.ses.cal('kagit', .7); }); };
O.surBirak = () => { if (!O.sur) return; O.sur = 0; ist('duduk', { v: 0 }); ist('sur', { v: 0 }); if (S().tren.gaz === 0) O.frenBas = 0; };

// ---- oyuncu işleri ----
function oyna(dt) {
  const G = O.G, s = S(), T = s.tren, k = KIS(), ser = O.serbest = !O.ay.pen && !O.giris && k.can > 0; k.trende = O.oy.o.f >= 0 || O.sur ? 1 : 0; O.vurT = Math.max(0, (O.vurT || 0) - dt);
  if (O.okuyor && (G.yeni('kul') || G.yeni('ates') || G.yeni('menu'))) { O.ay.kapat(); return null; }
  if (O.ag) { if (G.yeni('soz')) O.sozAc(); if (O.ay.sozA) for (let i = 0; i < SOZ.length; i++) if (G.yeni('y' + (i + 1))) { G.bas.delete('y' + (i + 1)); O.sozDe(i); } if (O.sur && T.surucu !== BEN) { O.sur = 0; O.ay.haber('Kol elinden alındı'); } }
  if (!ser) { O.kal = 0; return null; } let h = null;
  if (O.sur) { // sürücü: W/S ya da çubuk kolu oynatır, boşluk fren, tık düdük
    const y = G.yon().y, on = T.gaz; if (Math.abs(y) > .15) { if (!(O.gazKil && Math.sign(y) === O.gazKil)) { let g = on + y * dt * .85; if (on > 0 && g <= 0 || on < 0 && g >= 0) { g = 0; O.gazKil = Math.sign(y); O.ses.cal('kol', .5); } ist('gaz', { v: g }); } } else O.gazKil = 0;
    if (G.var('zip')) { if (!O.frenBas) { O.frenBas = 1; ist('fren', { v: 1, kes: 1 }); } } else if (O.frenBas) { O.frenBas = 0; if (Math.abs(T.v) > .3) ist('fren', { v: 0 }); } if (G.var('ates') !== !!T.duduk) ist('duduk', { v: G.var('ates') }); if (G.yeni('kul') || G.yeni('tasi')) O.surBirak(); return { id: 'sur' };
  }
  if (O.ipte && !G.var('kul')) { O.ipte = 0; ist('duduk', { v: 0 }); }
  h = hedefSec(); for (let i = 0; i < 6; i++) if (G.yeni('y' + (i + 1))) O.yuva(i); if (G.tek && !k.tasi) O.yuva(((O.secili + G.tek) % 6 + 6) % 6);
  if (O.kal) { const q = s.kisi[O.kal.id]; if (!G.var('kul') || !(q?.yat > 0) || !q.w || q.w.distanceTo(O.oy.dunyaYer) > 4) O.kal = 0; else { O.kal.t += dt; O.kalS = COK.kaldir * (MESLEK[O.is].sifa ? .5 : 1); if (O.kal.t >= O.kalS) { ist('kaldir', { kim: O.kal.id }); O.kal = 0; O.eller.oynat('uzan', .4); } } return h; }
  silahli(G, k, dt); if (k.tasi) { if (G.yeni('kul') && h) { h.e(); return h; } if (G.yeni('tasi')) { birak(0); return h; } if (G.yeni('ates')) birak(1); return h; }
  if (G.yeni('kul') && h) { h.e(); if (h.id !== 'komur' && h.id !== 'ocak' && !h.esya) O.eller.oynat('uzan', .32); } else if (G.yeni('tasi') && h?.esya) ist('al', { id: h.id2 }); else if ((G.yeni('tasi') && !h || G.yeni('heybe')) && k.heybe.length) ist('cikar');
  else if (SILAH[O.canta[O.secili]]?.sarjor || IYI[O.canta[O.secili]]) return h;
  else if (G.yeni('ates') && O.vurT <= 0) { if (h && (h.id === 'ocak' || (h.id === 'komur' && !k.kurek)) && O.canta[O.secili] === 'kurek') { h.e(); O.vurT = .4; } else if (O.canta[O.secili] === 'kurek' && !k.kurek) { O.eller.oynat('vur', .5); O.ses.cal('savur'); sal(); O.vurT = SILAH.kurek.ara; yakin('kurek', .15); } else if (O.canta[O.secili] === 'balta') { O.eller.oynat('vur', .5); O.ses.cal('savur'); sal(); O.vurT = SILAH.balta.ara; yakin('balta', .15); } else if (O.canta[O.secili] !== 'kurek') { O.eller.oynat('pence', O.kurt ? .32 : .42); O.ses.cal('savur', O.kurt ? 1 : .6); sal(); O.vurT = O.kurt ? SILAH.pence.ara : SILAH.bos.ara; yakin(O.kurt ? 'pence' : 'bos', .1); } }
  return h;
}
const sal = () => { if (O.ag) ist('sal', {}); };
// ---- silahlar ----
const gz = V(), yn = V(), hd = V(), tp = V();
// ışın hangi canlıya değiyor: { m, p, kafa, u }
function canliVur(o, d, en, pay) { let r = null; for (const m of S().canli.values()) { if (m.hal === 'ol' || !m.w || Math.hypot(m.w.x - o.x, m.w.z - o.z) > en + 2) continue; for (const [x, y, z, q, kf] of O.canlilar.govdeler(m)) { hd.set(x - o.x, y - o.y, z - o.z); const t = hd.dot(d), R = q + pay; if (t < 0 || t > en || (r && t > r.u)) continue; const e2 = hd.lengthSq() - t * t; if (e2 < R * R) r = { m, kafa: kf, u: Math.max(.05, t - Math.sqrt(R * R - e2) * .7) }; } } if (r) r.p = o.clone().addScaledVector(d, r.u); return r; }
function yakin(ad, gec) { O.yakin = { ad, t: gec }; }
function yakinVur(ad) { const q = SILAH[ad], o = O.oy.goz; yn.set(0, 0, -1).applyQuaternion(kam.quaternion); let e = null; for (const m of S().canli.values()) { if (m.hal === 'ol' || !m.w) continue; for (const [x, y, z, r, kf] of O.canlilar.govdeler(m)) { hd.set(x - o.x, y - o.y, z - o.z); const L = hd.length() - r; if (L > q.menzil) continue; const a = hd.normalize().dot(yn); if (a < .72) continue; const sk = L - a * 2; if (!e || sk < e.sk) e = { m, sk, p: tp.set(x, y, z).clone(), kafa: 0 }; } } if (e && isin(o, e.p) < 0) { ist('vur', { id: e.m.id, s: ad, p: e.p }); O.oy.sars = Math.max(O.oy.sars, .25); } }
function atesEt(ad) {
  const q = SILAH[ad], o = gz.copy(O.oy.goz).clone(); if (!ist('ates', { s: ad, d: V(0, 0, -1).applyQuaternion(kam.quaternion) })) { O.ses.cal('bosclik'); doldur(ad); return; } O.ses.silah(ad, 1); O.eller.oynat('ates', ad === 'tabanca' ? .24 : .5); O.vurT = q.ara; const sc = q.sac * (1 - O.nis * .55) * (1 + cl(O.oy.hizi / 7) * .8), H = new Map(), uc = V(.16 * (1 - O.nis), -.1, -.95).applyQuaternion(kam.quaternion).add(o);
  for (let i = 0; i < (q.tane || 1); i++) { yn.set((Math.random() + Math.random() - 1) * sc, (Math.random() + Math.random() - 1) * sc, -1).normalize().applyQuaternion(kam.quaternion); const h = canliVur(o, yn, q.menzil, (O.G.mob ? .15 : .03) + (q.tane ? .05 : 0)), son = o.clone().addScaledVector(yn, h ? h.u : Math.min(q.menzil, 90)), dv = isin(o, son); if (h && dv < 0) { const e = H.get(h.m.id) || { t: 0, k: 0, p: h.p }; e.t++; e.k += h.kafa; H.set(h.m.id, e); } else iz(o, yn, dv, q); if (i < 3) for (let u = 3; u < Math.min(h ? h.u : 40, 40); u += 5) O.efekt.at(o.clone().addScaledVector(yn, u).add(V(0, -.05, 0)), { v: yn.clone().multiplyScalar(40), b0: .022, b1: .01, om: .05, renk: 0xffe9a8, parlak: 1 }); }
  for (const [id, e] of H) ist('vur', { id, s: ad, t: e.t, k: e.k > 0, kt: e.k / e.t, p: e.p }); O.oy.pitch = Math.min(1.5, O.oy.pitch + q.tepme * (1 - O.nis * .35)); O.oy.o.yaw += (Math.random() - .5) * q.tepme * .5; O.oy.sars = Math.max(O.oy.sars, q.tepme * 6); for (let i = 0; i < 3; i++) O.efekt.at(uc, { v: yn.clone().multiplyScalar(1.4).add(V(0, .5, 0)), yay: .4, b0: .05, b1: .22, om: .6, renk: 0xc9c6bd, ag: -.3, sur: 2 });
}
// boşa giden kurşun: duvarda kıymık, toprakta toz
function iz(o, d, dv, q) { let u = dv; if (u < 0) { u = 0; for (let t = 1.5; t < Math.min(q.menzil, 60); t += 1.5) { tp.copy(o).addScaledVector(d, t); if (tp.y < zeminDunya(tp.x, tp.z)) { u = t; break; } } if (!u) return; } tp.copy(o).addScaledVector(d, u - .05); for (let i = 0; i < 4; i++) O.efekt.at(tp, { v: d.clone().multiplyScalar(-1).add(V(0, .9, 0)), yay: 1.1, b0: .035, b1: .1, om: .5, renk: dv < 0 ? 0xcfa878 : 0x9a6a3f, ag: 3, sur: 2 }); }
function doldur(ad) { const k = KIS(), q = SILAH[ad]; if (O.dolT > 0 || !(k.sarj[ad] < q.sarjor)) return; if (!(k.mermi[ad] > 0)) { O.ay.haber('Mermin bitti'); return; } O.dolS = O.dolT = q.dolum * (MESLEK[O.is].dolum || 1); O.ses.dolum(O.dolS); }
function silahli(G, k, dt) {
  const ad = O.canta[O.secili], q = SILAH[ad], si = !k.tasi && !O.sur && q?.sarjor; if (O.yakin && (O.yakin.t -= dt) <= 0) { yakinVur(O.yakin.ad); O.yakin = 0; } if (!si) { O.nisT = 0; O.dolT = 0; }
  if (O.G.mob && G.yeni('nisan')) O.nisT = !O.nisT; const ni = si && !(O.dolT > 0) && (O.G.mob ? O.nisT : G.var('nisan')); O.nis = lerp(O.nis, ni ? 1 : 0, 1 - Math.exp(-dt * 13)); O.oy.zum = si ? lerp(1, q.zum, O.nis) : 1;
  if (si) { if (O.dolT > 0) { O.dolT -= dt; if (O.dolT <= 0) { O.dolT = 0; ist('sarj', { s: ad }); } } else { if (G.yeni('sarj')) doldur(ad); if (G.yeni('ates') && O.vurT <= 0) atesEt(ad); else if (!k.sarj[ad] && k.mermi[ad] > 0 && O.vurT <= 0) doldur(ad); } }
  else if (!k.tasi && IYI[ad]) { if (O.iyT > 0) { O.iyT -= dt; if (O.iyT <= 0) { O.iyT = 0; ist('iyiles', { t: ad }); } } else if (G.yeni('ates')) { if (k.can >= OYUNCU.can) O.ay.haber('Canın zaten dolu'); else { O.iyT = IYI.sure; O.ses.cal(ad === 'tonik' ? 'ic' : 'sar'); } } } else O.iyT = 0;
}
// ---- pencereler ----
O.kasa = q => { O.G.sifirla(); O.G.coz(); O.ay.tuslar(KOY_AD[q.no] + ' bankası', S().kod[q.no], kod => { const t = ist('kasa', { no: q.no, kod, p: q.cik, dis: q.dis }); if (t) O.devam(); else O.devam(); }); };
O.sozAc = v => { if (O.hal !== 'oyun' || !O.ag) return; O.ay.sozPen(v ?? !O.ay.sozA); }; O.sozDe = n => { ist('soz', { n }); O.ay.sozPen(0); };
O.dukkan = () => { O.G.sifirla(); O.G.coz(); O.ay.dukkan(); };
// ---- ölüm ve kayıt ----
const KYT = on => on ? 'sonray-kayit-oda' : 'sonray-kayit'; // tek başına ve odadaki yolculuk ayrı kaydedilir
function kaydet() { if (O.hal !== 'oyun' || O.sim.konuk || !S().sonSiginak || !O.ag && KIS().can <= 0 || O.oldu) return; O.kayit = O.sim.kayit(); try { localStorage.setItem(KYT(O.ag), JSON.stringify(O.kayit)); } catch { /* gizli pencere */ } }
O.kayitOku = on => { try { const q = JSON.parse(localStorage.getItem(KYT(on)) || 'null'); return q && q.kisi?.ben ? q : null; } catch { return null; } };
function oldum() { O.surBirak(); O.oy.can = 0; O.giris = 1; O.oldu = 1; O.G.sifirla(); O.ses.cal('dustum'); const q = O.kayit; O.ay.olum(q ? SIG_AD[q.n / 10 - 1] + ' sığınağında uyanacaksın' : 'Dusthaven’dan yeniden', q ? 'Oradan sonra topladıkların kayboldu' : 'İlk sığınağa varınca oyun kaydedilir'); O.olT = setTimeout(() => O.basla(q ? q.tohum : S().tohum, q, 1), O.test ? 10 : 3400); }
// ---- odada düşmek: arkadaşı kaldırabilir. herkes düşerse son sığınağa dönülür ----
function yattim() { O.surBirak(); O.ipte = 0; O.nisT = O.dolT = O.iyT = 0; O.kal = 0; if (['dukkan', 'kasa'].includes(O.ay.pen?.ad)) O.devam(); O.G.sifirla(); O.ses.cal('dustum'); }
function hepsi() { O.surBirak(); O.oldu = 1; O.giris = 1; O.G.sifirla(); const n = O.ag.host ? O.kayit?.n : O.ag.n; O.ay.olum(n ? SIG_AD[n / 10 - 1] + ' sığınağında uyanacaksınız' : 'Dusthaven’dan yeniden', n ? 'Oradan sonra topladıklarınız kayboldu' : 'İlk sığınağa varınca oyun kaydedilir', 'Herkes düştü'); if (O.ag.host) { const q = O.kayit; O.olT = setTimeout(() => O.basla(q ? q.tohum : S().tohum, q, 1), O.test ? 60 : COK.hepsi * 1000); } }
// ---- meslek gücü: gece ve Kızıl Ay'a göre her karede ----
function meslek(dt) {
  const s = S(), m = MESLEK[O.is], w = O.is === 'werewolf', q = w ? (s.kizil ? m.kizil : s.gece ? m.gece : null) : m; O.kurt = w && !!s.gece; O.oy.kat.kos = q?.kos || 1; O.oy.kat.zipla = q?.zipla || 1; O.gok.gorusK = O.kurt ? 1.9 : 1;
  if (O.nis > .5) O.oy.kat.kos *= .6; O.isYazi = w ? (s.kizil ? 'Gücün iki kat' : s.gece ? 'Gece gücü açık' : 'Gücün gece açılır') : O.is === 'miner' ? (O.gok.gece > .4 ? 'Lamba yanıyor' : 'Lamba gece yanar') : m.tr; O.isGuc = w ? (s.kizil ? 2 : s.gece ? 1 : 0) : 0;
  if (kask.visible) { kask.intensity = 420 * O.gok.gece * (1 - O.oy.ic * .6); kask.position.copy(kam.position).sub(O.dunya.mer); kask.target.position.copy(kask.position).add(V(0, -.05, -10).applyQuaternion(kam.quaternion)); }
  if (m.goz) { O.izT = (O.izT || 0) - dt; if (O.izT < 0) { O.izT = .3; for (const e of s.esya.values()) { if (e.kim) continue; const p = dunyaya(e.f, e.p), u = p.distanceTo(O.oy.goz); if (u < m.goz && u > 4) O.efekt.at(p.setY(p.y + 1), { v: V(0, 1.3, 0), yay: .06, b0: .07 + u * .003, b1: .03, om: 1.1, renk: 0xffe06a, parlak: 1, sur: .3 }); } } }
}
// ---- görev satırı: ne yapacağını söyler ----
function gorev() {
  const s = S(), T = s.tren, k = KIS(), n = s.sonSiginak, ic = O.sigIc; let a = '', b = ''; const E = O.G.mob ? 'Kullan' : 'E';
  const yk = (s.oyn || []).find(m => m.hal === 'ol'); if (yk && k.can > 0) { a = O.ag.adi(yk.kid) + ' yerde, kaldır'; b = Math.round(yk.w.distanceTo(O.oy.goz)) + ' m uzakta. Yanında ' + (O.G.mob ? 'Kullan’ı' : 'E’yi') + ' basılı tut'; }
  else if (!O.g1) { a = 'Trene bin'; b = 'Perondan kırmızı kabine geç'; if (k.trende) O.g1 = 1; }
  else if (!O.g2) { a = 'Ocağı besle ' + Math.min(4, O.gorevSay || 0) + ' / 4'; b = k.kurek ? 'Kömürü öndeki ocağa at' : 'Arkadaki vagondan kömür al'; if ((O.gorevSay || 0) >= 4) O.g2 = 1; }
  else if (!O.g3) { a = 'Treni yürüt'; b = O.sur ? (O.G.mob ? 'Çubuğu yukarı it' : 'W ile kolu ileri it') : 'Sağdaki kırmızı gaz kolunu tut'; if (T.s > 25) O.g3 = 1; }
  else if (ic) { const no = ic; const gan = k.heybe.some(x => ESYA[x].deger) || yukVar(); if (gan && !O['sat' + no]) { a = 'Ganimeti sat'; b = 'Kırmızı çizgili TRADING POST tezgâhında'; } else if (!s.sandik[no * KM]) { a = 'Kömür sandığını aç'; b = 'Peronda, lokomotifin arkasında'; } else if (!O['cv' + no] && [...s.esya.values()].some(e => e.tip === 'cuval' && e.f < 0 && Math.abs(e.p.z - nokta(no * KM).z) < 40)) { a = 'Çuvalları kömür vagonuna boşalt'; b = O.G.mob ? 'Taşı ile al, Kullan ile boşalt' : 'F ile al, E ile boşalt'; } else if (!(s.kapi['cikis' + no] > 0)) { a = 'Hazırsan yola çık'; b = 'Çıkış kapısının kolunu çek'; } else { a = 'Yola çık'; b = ''; } }
  else if (O.koyde) { const K = O.koyde, kd = s.kod[K.no] && !s.kasaAcik[K.no]; a = KOY_AD[K.no] + ' köyünü yağmala'; b = kd ? 'Kasa şifresi: ' + s.kod[K.no] : k.heybe.length >= k.heybeMax ? 'Heybe doldu. Kalanı trene elinde taşı' : 'Çekmeceleri ara, leşleri trene taşı'; }
  else if (T.s < SON - 40 && T.s > 0 && koyAt(T.s) && T.s < koyAt(T.s).s + 40 && koyAt(T.s).s - T.s < 420) { const K = koyAt(T.s), u = Math.max(0, K.s - T.s) / KM; a = u > .35 ? 'Köy ' + u.toFixed(1).replace('.', ',') + ' km ileride' : 'Köye geldin, treni durdur'; b = T.ocak < 1.5 ? 'Ocak sönüyor, kömür at' : KOY_AD[K.no] + (K.yn > 0 ? ', sağda' : ', solda'); }
  else if (T.s < SON - 40) { const no = Math.max(1, Math.ceil((T.s - 26) / ARALIK)); a = no < 15 ? SIG_AD[no - 1] + ' sığınağına var' : 'San Esperanza’ya var'; b = T.ocak < 1.5 ? 'Ocak sönüyor, kömür at' : ''; }
  O.ay.gorev(a, b);
}
const yukVar = () => { for (const e of S().esya.values()) if (e.f >= 0 && !e.kim && ESYA[e.tip].deger > 9) return 1; return 0; };
function ekranYaz(h) {
  const s = S(), T = s.tren, k = KIS(), G = O.G, m = G.mob, yuk = k.tasi && s.esya.get(k.tasi), L = [], a = O.ay;
  if (O.sur) { if (!m) L.push(['W / S', 'Gaz'], ['Boşluk', 'Fren'], ['Sol tık', 'Düdük'], ['E', 'Kolu bırak']); } else if (h) { if (h.esya && !h.cep) L.push([m ? '' : 'F', 'Taşı: ' + h.yazi]); else { L.push(['E', h.cep ? 'Al: ' + h.yazi : h.yazi]); if (h.cep && !m) L.push(['F', 'Elinde taşı']); } } const sad = O.canta[O.secili], sq = SILAH[sad]?.sarjor && !yuk && !O.sur, iyi = IYI[sad] && !yuk && !O.sur; if (iyi && !h && !m) L.push(['Sol tık', O.iyT > 0 ? 'Kullanılıyor' : sad === 'tonik' ? 'Toniği iç' : 'Yaranı sar']); if (yuk && !m && !O.sur) L.push(['F', 'Bırak'], ['Sol tık', 'Fırlat']); a.ipucu(L);
  if (m) { if (O.sur) { a.dugme('zip', 'fren', 'Fren', 0, 0); a.dugme('ates', 'duduk', 'Düdük', 0, 0); a.dugme('kul', 'cik', 'Bırak', 1, 0); a.dugme('tasi', 'tasi', 'Taşı', 0, 1); } else { a.dugme('zip', 'zip', 'Zıpla', 0, 0); a.dugme('ates', sq ? 'nokta' : iyi ? sad : 'ates', yuk ? 'Fırlat' : sq ? 'Ateş' : iyi ? 'Kullan' : 'Salla', 0, 0); a.dugme('kul', 'kul', h?.cep ? 'Al' : 'Kullan', h && (!h.esya || h.cep), 0); a.dugme('tasi', 'tasi', yuk ? 'Bırak' : 'Taşı', yuk || h?.esya, 0); } a.dugme('nisan', 'nisan', 'Nişan', O.nisT, !sq); a.dugme('sarj', 'sarj', 'Doldur', sq && !k.sarj[sad], !sq); }
  a.savas({ para: s.para, heybe: k.heybe.length, heybeMax: k.heybeMax, mermi: sq ? [k.sarj[sad] || 0, k.mermi[sad] || 0] : null, dol: O.kal ? O.kal.t / O.kalS : O.dolT > 0 ? 1 - O.dolT / O.dolS : O.iyT > 0 ? 1 - O.iyT / IYI.sure : 0, nis: O.nis, silah: !!sq }); a.yatY(k.yat > 0 && !O.oldu ? Math.ceil(k.yat) : 0, O.ag && Object.keys(s.kisi).length > 1); if (O.ag) { a.arkadas(O.ag.liste().map(q => ({ ...q, k: s.kisi[q.id] })), O.ag.kod); if (a.pen?.ad === 'dukkan') a.pen.ciz?.(); } if (!m && !G.kilit && !a.pen && !O.giris) L.push(['Tıkla', 'Bakmak için ekrana tıkla']), a.ipucu(L);
  a.yuvalar(O.canta, O.secili, k.adet); O.oy.can = k.can; { const w = ters(O.oy.goz.x, O.oy.goz.z), K = w.s > 0 && koyAt(w.s); O.koyde = K && Math.abs(w.s - K.s) < 60 && w.u * K.yn > 8 && w.u * K.yn < 70 ? K : 0; if (O.koyde && O.sonKoy !== K.no) { O.sonKoy = K.no; O.ses.cal('koy'); a.haber(KOY_AD[K.no], 'Terk edilmiş köy', 3400); } if (O.sigIc && !yukVar() && !k.heybe.length) O['sat' + O.sigIc] = 1; } O.sigIc = (() => { const n = Math.round(T.s / ARALIK); return n > 0 && n < 15 && T.s > n * ARALIK - 30 && T.s < n * ARALIK + 47 ? n * 10 : 0; })();
  a.hud({ s: T.s, can: O.oy.can, ocak: T.ocak, komur: T.komur, sur: O.sur, gaz: T.gaz, sigIc: O.sigIc, is: MESLEK[O.is].ad, isY: O.isYazi, isG: O.isGuc }); gorev();
}
// ---- parçacıklar ----
O.ses.cuf = () => baca(1);
let bacaT = 0; function baca(n) { const T = S()?.tren; if (!T) return; const t0 = O.tren.V[0], p = trNok(0, t0.B.baca), v = C[0].v, g = Math.abs(T.gaz); for (let i = 0; i < 2 * n; i++) O.efekt.at(p, { v: V(v.x * .72, 2.6 + g * 2.6, v.z * .72), yay: .45, sac: .12, b0: .4, b1: 1.15 + g * .8, om: 2.1 + g, renk: [0x54565c, 0x6a6c72, 0x44464c, 0x85868a][Math.random() * 4 | 0], ag: -.35, sur: .75 }); if (O.gok.gece > .4 && Math.random() < .5) O.efekt.at(p, { v: V(v.x * .7, 3.4, v.z * .7), yay: .9, b0: .06, b1: .02, om: 1.3, renk: 0xff9a3c, parlak: 1, sur: .6 }); }
function parcacik(dt) {
  const T = S().tren, H = Math.abs(T.v), o = O.oy; bacaT -= dt; if (bacaT < 0) { bacaT = T.gaz && H > .3 ? (O.ses.c ? 9 : .24) : .55; if (!O.ses.c || !(T.gaz && H > .3)) { if (T.ocak > 0) O.efekt.at(trNok(0, O.tren.V[0].B.baca), { v: V(C[0].v.x * .7, 1.7, C[0].v.z * .7), yay: .2, b0: .28, b1: .85, om: 2.4, renk: 0x8d8f94, ag: -.3 }); } }
  if (T.gaz && H < 5 && T.buhar > .2 && Math.random() < dt * 16) for (const i of [-1, 1]) O.efekt.at(trNok(0, V(i * 1.6, .5, -4.6)), { v: C[0].v.clone().multiplyScalar(.7).add(V(i * 1.8, .4, 0).applyAxisAngle(V(0, 1, 0), C[0].yaw)), yay: .4, b0: .2, b1: .7, om: .9, renk: 0xf2f2ee, ag: -.5, sur: 1.6 });
  if (T.duduk && Math.random() < dt * 40) O.efekt.at(trNok(0, O.tren.V[0].B.duduk), { v: V(C[0].v.x * .8, 3.4, C[0].v.z * .8), yay: .3, b0: .14, b1: .5, om: .6, renk: 0xffffff }); if (H > 4 && Math.random() < dt * H * .8) O.efekt.at(trNok(2, V((Math.random() - .5) * 2.4, .05, 5.4)), { v: V(0, .6, 0), yay: .6, b0: .2, b1: .8, om: 1.2, renk: 0xcda777, sur: 1.4 }); if (T.fren && H > 2) for (const i of [-1, 1]) if (Math.random() < dt * 24) O.efekt.at(trNok(0, V(i * .8, .1, -1.7)), { v: C[0].v.clone().multiplyScalar(.5), yay: 1.4, b0: .05, b1: .02, om: .35, renk: 0xffc860, ag: 6, parlak: 1 });
  for (const q of O.dunya.isiklar) if (q.ates && q.p.distanceToSquared(o.goz) < 1200 && Math.random() < dt * 9) O.efekt.at(q.p, { v: V(0, 1.6, 0), yay: .25, b0: .09, b1: .02, om: 1, renk: 0xffa23c, parlak: 1, ag: -.6 });
  // ayak sesi ve toz
  if (o.adimS > (o.kosuyor ? 2.3 : 1.75)) { o.adimS = 0; const z = o.o.zemin, y = o.o.f >= 0 || z ? 'tahta' : 'kum'; O.ses.adim(y, o.kosuyor ? .9 : .6); if (y === 'kum') for (let i = 0; i < 3; i++) O.efekt.at(o.dunyaYer.setY(o.goz.y - 1.55), { v: V(0, .5, 0), yay: .5, b0: .06, b1: .18, om: .5, renk: 0xd0a878, sur: 2 }); } if (o.inis) { if (o.inis > 3.5) O.ses.cal('inis', cl(o.inis / 9)); o.inis = 0; }
}

// ---- döngü ----
let on = performance.now(), hudT = 0, sonH = null;
function kare(dt) {
  const dur = O.hal === 'oyun' && !O.ag && O.ay.pen && O.ay.pen.ad !== 'belge', ag = O.hal === 'oyun' && O.ag; U.t.value += dt; // odada menü açılsa da oyun sürer
  if (!dur) { if (O.hal === 'oyun') sonH = oyna(dt); if (ag && !ag.host) ag.adim(dt); else { if (ag) ag.once(dt); O.sim.adim(dt); } } const G = O.G, s = S(), T = s.tren;
  O.tren.guncelle(T, dt, U.t.value); O.dunya.kapiGoster(s); if (ag) { ag.sonra(dt); O.oy.yat = KIS().can <= 0; } else O.oy.yat = 0;
  if (O.hal === 'oyun') { if (!dur) { O.oy.guncelle(dt, G, O.serbest, O.sur ? O.tren.V[0].B.surucu : null); if (O.oy.o.p.y < -300 && O.oy.o.f < 0) basaKoy(); const k = KIS(); k.w = (k.w || V()).copy(O.oy.dunyaYer); k.f = O.sur ? 0 : O.oy.o.f; k.p = O.oy.o.p; k.hizi = O.oy.hizi; k.sr = ters(k.w.x, k.w.z).s; } } else menuKam(dt);
  const g = O.hal === 'oyun' ? O.oy.goz : kam.position; O.dunya.merkez(g.x, g.z); const su = ters(g.x, g.z); O.dunya.guncelle(O.hal === 'oyun' ? su.s : T.s - 10, false, ag ? ag.ekler() : []);
  for (const p of O.dunya.P.values()) if (p.durak) { const no = p.durak / KM, h = s.sandik[p.durak] ? 1 : 0; p.kapak.rotation.z = lerp(p.kapak.rotation.z, h * -1.9, 1 - Math.exp(-dt * 5)); p.cikisKol.rotation.x = lerp(p.cikisKol.rotation.x, s.kapi['cikis' + no] > 0 ? .8 : -.5, 1 - Math.exp(-dt * 6)); }
  O.tren.guncelleYer?.(); for (const v of O.tren.V) v.g.position.set(v.C.x, v.C.y, v.C.z).sub(O.dunya.mer);
  if (!dur) { parcacik(dt); O.efekt.guncelle(dt); } O.esyalar.guncelle(s, BEN, dt); O.canlilar.guncelle(s, dur ? 0 : dt, g); if (ag) ag.ciz(); O.dunya.acilan(s, dt); if (!dur && O.hal === 'oyun') pirilti(dt);
  // ışık
  const cg = _g.copy(g).sub(O.dunya.mer); O.gok.icK = lerp(O.gok.icK || 0, O.dunya.bina(g.x, g.z) ? 1 : 0, 1 - Math.exp(-dt * 5)); O.gok.guncelle(s.gun, T.s, cg, dt, O.hal === 'oyun' ? s.kizil : 0); if (O.hal === 'oyun') meslek(dt); for (const p of O.dunya.P.values()) if (p.cark) for (const c of p.cark) c.rotation.z -= dt * 1.5; const trI = O.tren.V.flatMap(v => (v.B.isik ? [{ p: v.B.isik.clone().applyMatrix4(v.C.M), g: .42 }] : [])); O.gok.lambalar([...trI, ...O.dunya.isiklar], cg, O.dunya.mer, U.t.value); O.tren.far.intensity = 60 + 900 * O.gok.gece;
  O.ses.guncelle(dt, dur ? { ...T, v: 0, duduk: 0, fren: 0 } : T, Math.hypot(C[0].x - g.x, C[0].z - g.z), O.hal === 'oyun' ? O.oy.o.f >= 0 : 1, O.gok.gece);
  hudT -= dt; if (O.hal === 'oyun' && hudT < 0 && !dur) { hudT = .07; ekranYaz(sonH); }
  // çizim: dünya, sonra eller
  if (O.cizme) { G.son(); return; } kam.position.copy(cg); R.info.reset(); R.clear(); R.render(sahne, kam);
  if (O.hal === 'oyun' && !O.elGizle) { const k = KIS(), e = k.tasi && s.esya.get(k.tasi), i = kam.quaternion.clone().invert(), t0 = O.tren.V[0], kp = (p, m) => trNok(0, V(0, .5, 0).applyEuler(m.rotation).add(p)).sub(g).applyQuaternion(i), oc = trNok(0, t0.B.ocak).distanceTo(g); O.eller.guncelle(dur ? 0 : dt, O._d = { kurt: O.kurt, silah: k.tasi || O.sur ? 0 : (SILAH[O.canta[O.secili]] || IYI[O.canta[O.secili]]) && O.canta[O.secili] !== 'kurek' ? O.canta[O.secili] : 0, nis: O.nis, dol: O.dolT > 0 ? 1 - O.dolT / O.dolS : -1, iy: O.iyT > 0 ? 1 - O.iyT / IYI.sure : -1, kurek: O.canta[O.secili] === 'kurek', dolu: k.kurek, yuk: e?.tip, yukG: e?.gor, sur: O.sur && { gaz: kp(t0.B.gaz, O.tren.gazM), fren: kp(t0.B.frenK, O.tren.frenM), frende: T.fren }, sal: O.oy.sal, salF: O.oy.salF, bx: G.bx, by: G.by, dy: O.oy.dal }); O.eller.isikla(O.gok, kam, O.oy.ic, T.ocak > 0 ? 1.7 * cl(1.6 - oc / 2.4) : 0); R.clearDepth(); R.render(O.eller.s, O.eller.k); }
  kam.position.copy(g === kam.position ? cg.add(O.dunya.mer) : g); G.son();
}
const _g = V();
// tek boynuzlu at parıldar, lanetli atın yelesi yanar
function pirilti(dt) { for (const m of S().canli.values()) { if (m.tip !== 'tek' && m.tip !== 'ozel' || !m.w || m.w.distanceToSquared(O.oy.goz) > 4900 || Math.random() > dt * 16) continue; const t = m.tip === 'tek', a = m.yg || 0; O.efekt.at(m.w.clone().add(V(-Math.sin(a) * .7, 1.9, -Math.cos(a) * .7)), { v: V(0, t ? .5 : 1.2, 0), yay: .4, sac: .7, b0: t ? .05 : .09, b1: .015, om: t ? 1.4 : .7, renk: t ? [0xff9ad0, 0x9ad0ff, 0xfff0b0][Math.random() * 3 | 0] : [0xff8a2a, 0xb8e040, 0x9fe4ff, 0x50e0a8, 0xff3a2a][m.bolge || 0], parlak: 1 }); } }
function dongu() { requestAnimationFrame(dongu); const n = performance.now(), ms = n - on; on = n; if (O.elle) return; kaliteOlc(ms); if (O.ay.a.fps) { O.fT = (O.fT || 0) + ms; O.fN = (O.fN || 0) + 1; if (O.fT > 500) { O.ay.fps.textContent = Math.round(O.fN * 1000 / O.fT) + ' kare'; O.fT = O.fN = 0; } } kare(Math.min(.05, ms / 1000)); }
O.kare = kare;
// menüde trenin damında gidiyoruz: yine birinci şahıs, görünen kimse yok
function menuKam() { const t = U.t.value, f = 2, p = dunyaya(f, V(-.35, 5.35, 1.2)); kam.position.copy(p); O.oy.goz.copy(p); kam.quaternion.setFromRotationMatrix(C[f].M).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.075 + Math.sin(t * .7) * .004, .16 + Math.sin(t * .13) * .05, 0, 'YXZ'))); }
function basaKoy() { O.oy.koy(0, O.tren.V[0].B.surucu.clone().add(V(-.6, .05, .5)), 0); }

// ---- akış ----
const kask = new THREE.SpotLight(0xfff0c8, 0, 46, .46, .6, 1.1); kask.visible = false; sahne.add(kask, kask.target);
O.menu = () => { O.ag?.kapat(); O.ag = null; O.sim.konuk = O.sim.cok = 0; O.sim.bagli = new Map([['ben', {}]]); O.benSec('ben'); O.ay.odaTemiz(); O.oy.yat = 0; O.kal = 0; clearTimeout(O.olT); O.oldu = 0; O.nis = 0; O.oy.zum = 1; O.ay.yaraSil(); O.hal = 'menu'; O.G.acik = false; O.G.coz(); O.sur = 0; O.sim.basla(20 + (Date.now() % 9)); O.dunya.temizle(); O.esyalar.temizle(); const s = S(), T = s.tren; s.gun = .728; T.s = 1420; T.fren = 0; T.gaz = .85; T.v = 8; T.ocak = 1e6; T.komur = 24; s.kisi.x = { trende: 1 }; s.gece = 0; O.tren.guncelle(T, .016, 0); O.dunya.mer.set(C[0].x | 0, 0, C[0].z | 0); O.dunya.guncelle(T.s, true); O.ay.anaMenu(); };
O.is = MESLEK[localStorage.getItem('sonray-is')]?.acik ? localStorage.getItem('sonray-is') : 'engineer';
O.basla = async (tohum, q, kisa) => {
  clearTimeout(O.olT); O.oldu = 0; O.dolT = O.iyT = O.nisT = O.nis = 0; O.yakin = 0; O.sonKoy = -1; O.koyde = 0; O.kayit = q || null; if (q) O.is = q.kisi[BEN].is; for (const a in O) if (/^(sat|cv)\d/.test(a)) delete O[a]; O.ses.oluk?.();
  kask.visible = O.is === 'miner';
  O.kal = 0; O.G.acik = true; if (!O.G.mob) O.G.kilitle(); else O.tamEkran(); O.ses.ac(); O.ay.kapat(1); const p = O.test || kisa || q || O.ag ? null : O.ay.perde(ACILIS, 2300); O.hal = 'oyun'; Object.assign(O, { g1: 0, g2: 0, g3: 0, gorevSay: 0, sur: 0, okuyor: 0, secili: 0, giris: p ? 1 : 0, sigIc: 0 }); O.oy.can = OYUNCU.can;
  if (q) O.sim.yukle(q); else { O.sim.basla(tohum ?? (Math.random() * 1e6 | 0) + 1); O.sim.istek(BEN, 'is', { ad: O.is, ilk: 1 }); } O.dunya.temizle(); O.esyalar.temizle(); const T = S().tren; if (!q) T.s = 0; else { O.g1 = O.g2 = O.g3 = 1; O.kapiN = q.n; } O.tren.guncelle(T, .016, 0); O.dunya.mer.set(Math.round(C[0].x * +!!q), 0, Math.round(C[0].z * +!!q)); O.dunya.guncelle(T.s, true); const n = q ? yer(q.n * KM - 6, 4.6) : yer(-19, 4.7); O.oy.koy(-1, V(n.x, n.ry - .55 + 1.7, n.z), .55); O.ay.h.hidden = false; if (O.ag) { O.ag.yeniden(); if (!kisa) O.ay.haber('Oda ' + O.ag.kod, 'Arkadaşın bu kodla her an katılabilir', 6000); }
  O.G.sifirla(); if (p) { await p; O.giris = 0; O.ay.haber('Dusthaven', 'Son tren: Nighthawk', 3800); } else if (q && (kisa || !O.ag)) O.ay.haber(SIG_AD[q.n / 10 - 1], q.n + '. kilometre', 3200);
};
// konuk: kurucudan ilk görüntü geldi. ayni: kısa kopmadan sonra dönüş, olduğu yerde kalır
O.konukBasla = ayni => {
  const T = S().tren, k = KIS(), no = k.no || 1; O.is = k.is; clearTimeout(O.olT); O.oldu = O.giris = O.kal = 0; O.dolT = O.iyT = O.nisT = O.nis = 0; O.yakin = 0; O.sur = 0; O.okuyor = 0; O.sigIc = 0; kask.visible = O.is === 'miner'; O.hal = 'oyun'; O.oy.can = k.can; O.ay.kapat(1); O.ay.bekle(''); O.G.acik = true; O.G.sifirla(); O.ay.h.hidden = false; O.esyalar.temizle(); O.tren.guncelle(T, .016, 0);
  if (ayni && (O.oy.o.f >= 0 || O.oy.dunyaYer.distanceTo(C[0].v.clone().set(C[0].x, C[0].y, C[0].z)) < 170)) { O.ay.haber('Odaya döndün'); return; } if (!ayni) { O.sonKoy = -1; O.koyde = 0; O.secili = 0; O.gorevSay = 0; for (const a in O) if (/^(sat|cv)\d/.test(a)) delete O[a]; O.g1 = O.g2 = O.g3 = +(T.s > 25); O.kapiN = O.ag.n; }
  O.dunya.temizle(); O.dunya.mer.set(Math.round(C[0].x), 0, Math.round(C[0].z)); O.dunya.guncelle(T.s, true); const n = Math.round(T.s / ARALIK) * 10, pe = Math.abs(T.v) < .1 && (T.s < 2 ? yer(-19 - no * 1.3, 4.7) : n && Math.abs(T.s - n * KM - SIGINAK.dur) < 2 && O.ag.n === n ? yer(n * KM - 6 - no * 1.4, 4.6) : 0); if (pe) O.oy.koy(-1, V(pe.x, pe.ry - .55 + 1.7, pe.z), .55); else { basaKoy(); O.oy.o.p.x += no * .22 - .3; } if (!O.G.mob) O.G.kilitle(); O.ay.haber('Oda ' + O.ag.kod, O.ag.adi('ben') + ' ile aynı trendesin', 3800);
};
// ---- oda kurma ve katılma ----
const rasgele = (n, H = 'ABCDEFGHJKMNPRSTUVYZ23456789') => [...crypto.getRandomValues(new Uint8Array(n))].map(x => H[x % H.length]).join(''), sakla = (d, k, n) => { try { return d.getItem(k) || (d.setItem(k, k = rasgele(n, 'abcdefghjkmnprstuvyz23456789')), k); } catch { return rasgele(n, 'abcdefghjkmnprstuvyz23456789'); } };
O.cihazNo = sakla(localStorage, 'sonray-cihaz', 10); O.sekmeNo = rasgele(6); O.temizAd = a => (window.KryzeOnline ? KryzeOnline.temiz(a) : String(a || '')).slice(0, 14) || 'Oyuncu';
O.adOku = () => { try { return localStorage.getItem('sonray-ad') || localStorage.getItem('kryze-ad') || ''; } catch { return ''; } };
let onY; const onYukle = () => onY ||= new Promise((ok, no) => { if (window.KryzeOnline) return ok(); const s = document.createElement('script'); s.src = '/online.js?v=sonray2'; s.onload = ok; s.onerror = () => { onY = null; no(new Error('Online açılamadı. İnternetini kontrol et.')); }; document.head.append(s); });
// sunucu yanıt vermezse beklemeyi kes; geç gelen oda kapatılır
const sureli = (p, sn) => new Promise((ok, no) => { let b = 0; const z = setTimeout(() => { b = 1; no(new Error('Eşleştirme sunucusu yanıt vermiyor. Biraz sonra dene.')); }, sn * 1000); p.then(o => { if (b) o.leave(); else { clearTimeout(z); ok(o); } }, e => { clearTimeout(z); no(e); }); });
const yedekMi = k => /^Y[A-Z0-9]{8}$/.test(k); O.odaGir = async kod => { await onYukle(); return KryzeOnline.Oda.gir('son-ray-' + kod, COK.enCok + 1, yedekMi(kod) ? 'relay-guest' : 'join'); };
O.odaKur = async ad => { await onYukle(); let kod, oda; try { for (let i = 0; i < 3; i++) { kod = rasgele(5); oda = await sureli(KryzeOnline.Oda.gir('son-ray-' + kod, COK.enCok + 1), 17); if (oda.host) break; oda.leave(); oda = null; } } catch (e) { kod = 'Y' + rasgele(8); try { oda = await KryzeOnline.Oda.gir('son-ray-' + kod, COK.enCok + 1, 'relay-host'); } catch { throw e; } } if (!oda) throw new Error('Oda açılamadı, yeniden dene.'); O.ag = new Kurucu(O, oda, kod, O.temizAd(ad)); };
O.odaKatil = async (kod, ad) => { let oda; try { oda = await O.odaGir(kod); } catch (e) { throw /dolu/i.test(e.message) ? new Error('Bu oda dolu, en çok 4 kişi.') : /ulaşılamadı|bulunamadı|bağlanılamadı/i.test(e.message) && !/Sunucu/.test(e.message) ? new Error('Bu kodla açık oda bulunamadı. Kodu kontrol et, arkadaşının oyunu ekranda açık kalsın.') : e; } O.ag = new Konuk(O, oda, kod, O.temizAd(ad), O.is); };
O.odaBitti = (b, y, kod) => { O.menu(); O.ay.odaSon(b, y, kod); };
O.duraklat = () => { if (O.hal !== 'oyun' || O.ay.pen || O.oldu) return; O.G.coz(); O.G.sifirla(); O.ay.duraklat(); };
O.devam = () => { O.ay.kapat(1); O.G.sifirla(); if (!O.G.mob) O.G.kilitle(); }; O.G.cikti = () => { if (O.okuyor || O.oldu || O.ay.pen) return; O.duraklat(); };
addEventListener('keydown', e => { if ((e.code === 'Escape' || e.code === 'KeyM') && O.hal === 'oyun' && !O.okuyor) { if (!O.ay.pen) { if (!O.G.kilit || e.code === 'KeyM') O.duraklat(); } else if (['dur', 'dukkan', 'kasa'].includes(O.ay.pen.ad) && !e.repeat && performance.now() - (O.durT || 0) > 400) O.devam(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden || O.hal !== 'oyun') return; if (O.ag) { O.G.sifirla(); arkada(); } else O.duraklat(); });
// odadayken sekme arkada kalırsa oyun çizilmeden işlemeye devam eder; yoksa kurucu başka sekmeye geçince herkes donar
let isci, sonA = 0; function arkada() { if (!isci) try { isci = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'], { type: 'text/javascript' }))); } catch { isci = { onmessage: 0 }; setInterval(() => isci.onmessage?.(), 50); } isci.onmessage = () => { const n = performance.now(); if (!document.hidden || !O.ag || O.hal !== 'oyun') { sonA = n; return; } let d = Math.min(.25, (n - sonA) / 1000); sonA = n; O.cizme = 1; try { while (d > .004) { const t = Math.min(.05, d); d -= t; kare(t); } } finally { O.cizme = 0; } }; }
O.tamEkran = z => { try { const e = document.documentElement; if (document.fullscreenElement) { if (z) document.exitFullscreen(); return; } e.requestFullscreen?.({ navigationUI: 'hide' })?.then(() => screen.orientation?.lock?.('landscape')?.catch(() => { })).catch(() => { }); } catch { /* desteklenmiyor */ } };
const mobil = O.G.mobil = v => { O.G.mob = v; document.documentElement.classList.toggle('mobil', v); }; mobil(O.G.mob); addEventListener('mousemove', e => { if (O.G.mob && e.movementX && !matchMedia('(pointer:coarse)').matches) mobil(false); }); addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !O.G.mob) mobil(true); O.ses.ac(); }, true);
(async () => {
  O.ay = new Arayuz(O); O.ay.yukle(.15); await yaziKur(); O.ay.yukle(.45); await new Promise(r => setTimeout(r)); yolKur(3); O.canlilar.isit(); O.tren = new Tren(O.dunya); O.sim.trenBoy = O.tren.boy; O.ay.yukle(.7); await new Promise(r => setTimeout(r)); O.menu(); O.ay.yukle(.9); R.compile(sahne, kam); kare(.016); O.ay.yukle(1); { const k = (Q.get('oda') || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (k) O.ay.odaMenu(k); } on = performance.now(); requestAnimationFrame(dongu); window.hazir = 1;
})().catch(e => { console.error('HATA', e); document.querySelector('#ui').textContent = 'Oyun açılamadı. Tarayıcını güncelleyip yeniden dene.'; });
