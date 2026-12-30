// SON RAY — 1. aşama: tren, ray, kömür, birinci şahıs hareket, telefon ve bilgisayar kontrolleri, sığınak
import * as THREE from 'three';
import { KM, SON, ARALIK, cl, lerp, ters, yer, nokta, zemin, kur as yolKur } from './yol.js';
import { yaziKur, U, mal, yaziMal } from './malzeme.js';
import { Dunya, SIG_AD } from './dunya.js';
import { Tren } from './tren.js';
import { Sim } from './sim.js';
import { Oyuncu } from './oyuncu.js';
import { Eller } from './eller.js';
import { Esyalar } from './esya.js';
import { Gok } from './gok.js';
import { Efekt } from './efekt.js';
import { Ses } from './ses.js';
import { Girdi } from './girdi.js';
import { Arayuz } from './arayuz.js';
import { C, dunyaya, yerele, kesisir, toprak } from './fizik.js';
import { OYUNCU, ESYA, TREN, MESLEK } from './deger.js';
import { SIGINAK } from './yapilar.js';
import { ACILIS, BELGE } from './hikaye.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = new URLSearchParams(location.search), BEN = 'ben';
const O = window.O = { hal: 'yuk', canta: ['kurek', null, null, null, null, null], secili: 0, test: Q.has('test') };

// ---- çizici ve kalite ----
const tuval = document.querySelector('#tuval'), dok = document.querySelector('#dok'); O.G = new Girdi(tuval, dok); O.ses = new Ses();
const R = O.R = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.autoClear = false; R.info.autoReset = false;
const sahne = O.sahne = new THREE.Scene(), kam = O.kam = new THREE.PerspectiveCamera(75, 1, .06, 1300); O.dunya = new Dunya(sahne); O.gok = new Gok(sahne, kam); O.efekt = new Efekt(O.dunya, 300); O.eller = new Eller(); O.oy = new Oyuncu(kam); O.esyalar = new Esyalar(O.dunya);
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
const olay = (ad, b = {}) => {
  if (O.hal !== 'oyun') return; const T = O.tren, B = T.V[0].B, ses = O.ses, ben = b.kim === BEN;
  switch (ad) {
    case 'kurekle': ses.cal('kurekle'); if (ben) O.eller.oynat('al', .42); break;
    case 'ocak': ses.cal('ocak'); if (ben && !b.m) O.eller.oynat('at', .5); for (let i = 0; i < 12; i++) O.efekt.at(trNok(0, B.ocak).add(V(0, .05, 0)), { v: V(0, 1.2, 0), yay: 1.1, b0: .035, b1: .01, om: .7, renk: i % 2 ? 0xffb347 : 0xff6a2a, ag: 1.5, parlak: 1 }); O.gorevSay = (O.gorevSay || 0) + 1; break;
    case 'dolu': if (ben) { ses.cal('hayir'); O.ay.haber('Dolu, daha almaz'); } break;
    case 'bosalt': ses.cal('bosalt'); break; case 'al': ses.cal('al'); break; case 'birak': break; case 'kol': ses.cal('kol', .7); break; case 'fren': ses.cal('fren', .8); break; case 'sandik': ses.cal('sandik'); break;
    case 'dustu': { const m = O.esyalar.M.get(b.e); ses.cal('dustu', m ? uzak(m.position.clone().add(O.dunya.mer)) : 1); break; }
    case 'kapi': ses.cal('kapi', b.giris ? .5 : 1); if (b.giris) O.kapiN = b.no; else O.ay.haber('Kapı açılıyor'); break; case 'kapandi': ses.cal('kapandi', .7); break;
    case 'siginak': ses.cal('can'); O.ay.haber(SIG_AD[b.no / 10 - 1], b.no + '. kilometre', 4200); break;
    case 'kizil': if (b.v) { ses.cal('kizil'); O.ay.haber('Kızıl Ay', O.is === 'werewolf' ? 'Gücün ikiye katlandı' : 'Bu gece dışarısı tehlikeli', 4200); if (O.is === 'werewolf') setTimeout(() => ses.cal('uluma'), 1500); } break;
    case 'gece': if (!b.v) { if (S().t > 5) O.ay.haber('Gün doğdu'); } else if (!S().kizil) O.ay.haber(O.is === 'werewolf' ? 'Gece oldu, pençelerin çıktı' : 'Gece oldu'); if (b.v && O.is === 'werewolf' && !S().kizil) ses.cal('uluma'); if (O.is === 'werewolf') O.oy.sars = .5; break;
    case 'bosFren': O.ay.haber('Trende kimse yok, fren tuttu'); break;
    case 'durdu': if (b.s < SON - 20) { ses.cal('fren'); } else O.ay.haber('Köprü kalkık. Ray burada bitiyor.', 0, 5000); break;
  }
};
O.sim = new Sim(olay); O.dunya.yeniParca = (k, p) => { if (O.hal === 'oyun') O.sim.parca(k, p); };
const ist = O.istek = (t, a) => O.sim.istek(BEN, t, a), S = () => O.sim.S, KIS = () => O.sim.kisi(BEN);

// ---- etkileşim: bakılan şeyi seç ----
function hedefSec() {
  const s = S(), T = s.tren, k = KIS(), yuk = k.tasi && s.esya.get(k.tasi), g = O.oy.goz, d = V(0, 0, -1).applyQuaternion(kam.quaternion), L = [], t0 = O.tren.V[0], t1 = O.tren.V[1], mob = O.G.mob;
  const ekle = (id, p, r, yazi, e, o = {}) => { const v = p.clone().sub(g), u = v.length(); if (u > OYUNCU.erisim + (o.uz || 0)) return; const a = v.dot(d); if (a < .05) return; const pr = Math.sqrt(Math.max(0, u * u - a * a)) / r; if (pr > (mob ? 1.7 : 1.25)) return; L.push({ id, p, yazi, e, sk: pr + u * .1 - (o.on || 0), ...o }); };
  if (Math.abs(C[0].x - g.x) + Math.abs(C[0].z - g.z) < 24) {
    const ko = yuk ? ESYA[yuk.tip].komur : 0, oc = trNok(0, t0.B.ocak), ka = trNok(1, t1.B.al);
    if (ko) { ekle('ocak', oc, .62, 'Ocağa boşalt', () => ist('bosalt', { yer: 'ocak' })); ekle('komur', ka, .95, 'Vagona boşalt', () => ist('bosalt', { yer: 'vagon' }), { uz: .5 }); }
    if (!yuk) {
      if (k.kurek) ekle('ocak', oc, .65, 'Ocağa at', () => ist('ocak')); if (!k.kurek) ekle('komur', ka, .95, T.komur >= 1 ? 'Kürekle kömür al' : 'Kömür kalmadı', () => { if (O.canta[O.secili] !== 'kurek') O.yuva(O.canta.indexOf('kurek')); ist('kurekle'); }, { uz: .4 }); else ekle('komur', ka, .8, 'Kömürü geri bırak', () => ist('kurekBosalt'), { uz: .4, on: -.3 });
      ekle('gaz', trNok(0, V(0, .42, .1).add(t0.B.gaz)), .3, 'Gaz kolunu tut', () => { if (ist('sur', { v: 1 })) { O.sur = 1; O.ses.cal('kol'); } }); ekle('fren', trNok(0, V(0, .38, -.05).add(t0.B.frenK)), .24, T.fren ? 'Freni bırak' : 'Freni çek', () => ist('fren', { v: !T.fren, kes: 1 })); ekle('ip', trNok(0, V(0, 0, 0).add(t0.B.ip)), .24, 'Düdük', () => { O.ipte = 1; ist('duduk', { v: 1 }); });
    }
  }
  for (const q of O.dunya.etk) { if (q.p.distanceToSquared(g) > 30) continue; if (yuk && q.tip !== 'telgraf') continue; if (q.tip === 'telgraf' && BELGE[q.s / KM]) ekle(q.id, q.p, .55, 'Telgrafı oku', () => O.belge(q.s / KM), { duv: 1 }); if (q.tip === 'sandik' && !s.sandik[q.s]) ekle(q.id, q.p, .95, 'Kömür sandığını aç', () => { const P = [...O.dunya.P.values()].find(p => p.durak === q.s); ist('sandik', { s: q.s, yer: P.sandikYer }); }); if (q.tip === 'kapikol' && !(s.kapi['cikis' + q.s / KM] > 0)) ekle(q.id, q.p, .7, 'Çıkış kapısını aç', () => ist('kapi', { no: q.s / KM })); }
  if (!yuk) for (const e of s.esya.values()) { if (e.kim) continue; const p = dunyaya(e.f, e.p); if (p.distanceToSquared(g) > 14) continue; const q = ESYA[e.tip]; p.y += q.h / 2; ekle('e' + e.id, p, q.r + .12, q.ad, () => ist('al', { id: e.id }), { esya: 1, duv: 1 }); }
  L.sort((a, b) => a.sk - b.sk); for (const h of L) if (!h.duv || !kesisir(g, h.p)) return h; return null;
}
function birak(firlat) {
  const k = KIS(), e = S().esya.get(k.tasi); if (!e) return; const q = ESYA[e.tip], o = O.oy.o, g = O.oy.goz, d = V(0, 0, -1).applyQuaternion(kam.quaternion); if (!firlat) { d.y = Math.max(d.y, -.6); d.normalize(); }
  let uz = firlat ? .8 : 1.15 + q.r * .5; const h = V(); for (; uz > .2; uz -= .15) { h.copy(g).addScaledVector(d, uz); if (!kesisir(g, h.clone().addScaledVector(d, q.r + .3))) break; } const p = h.setY(h.y - q.h * .7), l = yerele(o.f, p), z = toprak(o.f, l); if (l.y < z + .02) l.y = z + .02;
  const v = firlat ? d.clone().multiplyScalar(6.4).setY(d.y * 6.4 + 1.6) : V(); if (o.f >= 0) v.transformDirection(C[o.f].Mi).multiplyScalar(firlat ? 6.6 : 0); v.x += o.v.x * .8; v.z += o.v.z * .8; if (ist('birak', { f: o.f, p: l, v, yaw: o.yaw })) { O.ses.cal(firlat ? 'savur' : 'al', .6); O.eller.oynat('uzan', .3); }
}
O.yuva = i => { if (O.hal !== 'oyun' || KIS().tasi) return; O.secili = O.secili === i ? -1 : i; if (O.secili >= 0 && !O.canta[i]) O.secili = i; O.ses.cal('tik', .6); };
O.belge = no => { O.ses.cal('kagit'); O.ses.cal('mors'); O.G.sifirla(); O.okuyor = 1; O.ay.belge(BELGE[no], () => { O.okuyor = 0; O.okudu = no; O.ses.cal('kagit', .7); }); };
O.surBirak = () => { if (!O.sur) return; O.sur = 0; ist('duduk', { v: 0 }); ist('sur', { v: 0 }); if (S().tren.gaz === 0) O.frenBas = 0; };

// ---- oyuncu işleri ----
function oyna(dt) {
  const G = O.G, s = S(), T = s.tren, k = KIS(), ser = O.serbest = !O.ay.pen && !O.giris; k.trende = O.oy.o.f >= 0 || O.sur ? 1 : 0; O.vurT = Math.max(0, (O.vurT || 0) - dt);
  if (O.okuyor && (G.yeni('kul') || G.yeni('ates') || G.yeni('menu'))) { O.ay.kapat(); return null; }
  if (!ser) return null; let h = null;
  if (O.sur) { // sürücü: W/S ya da çubuk kolu oynatır, boşluk fren, tık düdük
    const y = G.yon().y, on = T.gaz; if (Math.abs(y) > .15) { if (!(O.gazKil && Math.sign(y) === O.gazKil)) { let g = on + y * dt * .85; if (on > 0 && g <= 0 || on < 0 && g >= 0) { g = 0; O.gazKil = Math.sign(y); O.ses.cal('kol', .5); } ist('gaz', { v: g }); } } else O.gazKil = 0;
    if (G.var('zip')) { if (!O.frenBas) { O.frenBas = 1; ist('fren', { v: 1, kes: 1 }); } } else if (O.frenBas) { O.frenBas = 0; if (Math.abs(T.v) > .3) ist('fren', { v: 0 }); } if (G.var('ates') !== !!T.duduk) ist('duduk', { v: G.var('ates') }); if (G.yeni('kul') || G.yeni('tasi')) O.surBirak(); return { id: 'sur' };
  }
  if (O.ipte && !G.var('kul')) { O.ipte = 0; ist('duduk', { v: 0 }); }
  h = hedefSec(); for (let i = 0; i < 6; i++) if (G.yeni('y' + (i + 1))) O.yuva(i); if (G.tek && !k.tasi) O.yuva(((O.secili + G.tek) % 6 + 6) % 6);
  if (k.tasi) { if (G.yeni('kul') && h) { h.e(); return h; } if (G.yeni('tasi')) { birak(0); return h; } if (G.yeni('ates')) birak(1); return h; }
  if (G.yeni('kul') && h) { h.e(); if (h.id !== 'komur' && h.id !== 'ocak' && !h.esya) O.eller.oynat('uzan', .32); } else if (G.yeni('tasi') && h?.esya) h.e();
  else if (G.yeni('ates') && O.vurT <= 0) { if (h && (h.id === 'ocak' || (h.id === 'komur' && !k.kurek)) && O.canta[O.secili] === 'kurek') { h.e(); O.vurT = .4; } else if (O.canta[O.secili] === 'kurek' && !k.kurek) { O.eller.oynat('vur', .5); O.ses.cal('savur'); O.vurT = .5; } else if (O.canta[O.secili] !== 'kurek') { O.eller.oynat('pence', O.kurt ? .32 : .42); O.ses.cal('savur', O.kurt ? 1 : .6); O.vurT = .34; } }
  return h;
}
// ---- meslek gücü: gece ve Kızıl Ay'a göre her karede ----
function meslek(dt) {
  const s = S(), m = MESLEK[O.is], w = O.is === 'werewolf', q = w ? (s.kizil ? m.kizil : s.gece ? m.gece : null) : m; O.kurt = w && !!s.gece; O.oy.kat.kos = q?.kos || 1; O.oy.kat.zipla = q?.zipla || 1; O.gok.gorusK = O.kurt ? 1.9 : 1;
  O.isYazi = w ? (s.kizil ? 'Gücün iki kat' : s.gece ? 'Gece gücü açık' : 'Gücün gece açılır') : O.is === 'miner' ? (O.gok.gece > .4 ? 'Lamba yanıyor' : 'Lamba gece yanar') : m.tr; O.isGuc = w ? (s.kizil ? 2 : s.gece ? 1 : 0) : 0;
  if (kask.visible) { kask.intensity = 420 * O.gok.gece * (1 - O.oy.ic * .6); kask.position.copy(kam.position).sub(O.dunya.mer); kask.target.position.copy(kask.position).add(V(0, -.05, -10).applyQuaternion(kam.quaternion)); }
  if (m.goz) { O.izT = (O.izT || 0) - dt; if (O.izT < 0) { O.izT = .3; for (const e of s.esya.values()) { if (e.kim) continue; const p = dunyaya(e.f, e.p), u = p.distanceTo(O.oy.goz); if (u < m.goz && u > 4) O.efekt.at(p.setY(p.y + 1), { v: V(0, 1.3, 0), yay: .06, b0: .07 + u * .003, b1: .03, om: 1.1, renk: 0xffe06a, parlak: 1, sur: .3 }); } } }
}
// ---- görev satırı: ne yapacağını söyler ----
function gorev() {
  const s = S(), T = s.tren, k = KIS(), n = s.sonSiginak, ic = O.sigIc; let a = '', b = ''; const E = O.G.mob ? 'Kullan' : 'E';
  if (!O.g1) { a = 'Trene bin'; b = 'Perondan kırmızı kabine geç'; if (k.trende) O.g1 = 1; }
  else if (!O.g2) { a = 'Ocağı besle ' + Math.min(4, O.gorevSay || 0) + ' / 4'; b = k.kurek ? 'Kömürü öndeki ocağa at' : 'Arkadaki vagondan kömür al'; if ((O.gorevSay || 0) >= 4) O.g2 = 1; }
  else if (!O.g3) { a = 'Treni yürüt'; b = O.sur ? (O.G.mob ? 'Çubuğu yukarı it' : 'W ile kolu ileri it') : 'Sağdaki kırmızı gaz kolunu tut'; if (T.s > 25) O.g3 = 1; }
  else if (ic) { const no = ic; if (!s.sandik[no * KM]) { a = 'Kömür sandığını aç'; b = 'Peronda, lokomotifin arkasında'; } else if (!O['cv' + no] && [...s.esya.values()].some(e => e.tip === 'cuval' && e.f < 0 && Math.abs(e.p.z - nokta(no * KM).z) < 40)) { a = 'Çuvalları kömür vagonuna boşalt'; b = O.G.mob ? 'Taşı ile al, Kullan ile boşalt' : 'F ile al, E ile boşalt'; } else if (!(s.kapi['cikis' + no] > 0)) { a = 'Hazırsan yola çık'; b = 'Çıkış kapısının kolunu çek'; } else { a = 'Yola çık'; b = ''; } }
  else if (T.s < SON - 40) { const no = Math.max(1, Math.ceil((T.s - 26) / ARALIK)); a = no < 15 ? SIG_AD[no - 1] + ' sığınağına var' : 'San Esperanza’ya var'; b = T.ocak < 1.5 ? 'Ocak sönüyor, kömür at' : ''; }
  O.ay.gorev(a, b);
}
function ekranYaz(h) {
  const s = S(), T = s.tren, k = KIS(), G = O.G, m = G.mob, yuk = k.tasi && s.esya.get(k.tasi), L = [], a = O.ay;
  if (O.sur) { if (!m) L.push(['W / S', 'Gaz'], ['Boşluk', 'Fren'], ['Sol tık', 'Düdük'], ['E', 'Kolu bırak']); } else if (h) L.push([h.esya ? (m ? '' : 'F') : 'E', h.esya ? 'Taşı: ' + h.yazi : h.yazi]); if (yuk && !m && !O.sur) L.push(['F', 'Bırak'], ['Sol tık', 'Fırlat']); a.ipucu(L);
  if (m) { if (O.sur) { a.dugme('zip', 'fren', 'Fren', 0, 0); a.dugme('ates', 'duduk', 'Düdük', 0, 0); a.dugme('kul', 'cik', 'Bırak', 1, 0); a.dugme('tasi', 'tasi', 'Taşı', 0, 1); } else { a.dugme('zip', 'zip', 'Zıpla', 0, 0); a.dugme('ates', 'ates', yuk ? 'Fırlat' : 'Salla', 0, 0); a.dugme('kul', 'kul', 'Kullan', h && !(h.esya), 0); a.dugme('tasi', 'tasi', yuk ? 'Bırak' : 'Taşı', yuk || h?.esya, 0); } }
  a.yuvalar(O.canta, O.secili); O.sigIc = (() => { const n = Math.round(T.s / ARALIK); return n > 0 && n < 15 && T.s > n * ARALIK - 30 && T.s < n * ARALIK + 47 ? n * 10 : 0; })();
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
  const s = S(), T = s.tren, dur = O.hal === 'oyun' && O.ay.pen && O.ay.pen.ad !== 'belge'; U.t.value += dt;
  if (!dur) { if (O.hal === 'oyun') sonH = oyna(dt); O.sim.adim(dt); } const G = O.G;
  O.tren.guncelle(T, dt, U.t.value); O.dunya.kapiGoster(s);
  if (O.hal === 'oyun') { if (!dur) { O.oy.guncelle(dt, G, O.serbest, O.sur ? O.tren.V[0].B.surucu : null); if (O.oy.o.p.y < -300 && O.oy.o.f < 0) basaKoy(); } } else menuKam(dt);
  const g = O.hal === 'oyun' ? O.oy.goz : kam.position; O.dunya.merkez(g.x, g.z); const su = ters(g.x, g.z); O.dunya.guncelle(O.hal === 'oyun' ? su.s : T.s - 10);
  for (const p of O.dunya.P.values()) if (p.durak) { const no = p.durak / KM, h = s.sandik[p.durak] ? 1 : 0; p.kapak.rotation.z = lerp(p.kapak.rotation.z, h * -1.9, 1 - Math.exp(-dt * 5)); p.cikisKol.rotation.x = lerp(p.cikisKol.rotation.x, s.kapi['cikis' + no] > 0 ? .8 : -.5, 1 - Math.exp(-dt * 6)); }
  O.tren.guncelleYer?.(); for (const v of O.tren.V) v.g.position.set(v.C.x, v.C.y, v.C.z).sub(O.dunya.mer);
  if (!dur) { parcacik(dt); O.efekt.guncelle(dt); } O.esyalar.guncelle(s, BEN, dt);
  // ışık
  const cg = _g.copy(g).sub(O.dunya.mer); O.gok.guncelle(s.gun, T.s, cg, dt, O.hal === 'oyun' ? s.kizil : 0); if (O.hal === 'oyun') meslek(dt); for (const p of O.dunya.P.values()) if (p.cark) for (const c of p.cark) c.rotation.z -= dt * 1.5; const trI = O.tren.V.flatMap(v => (v.B.isik ? [{ p: v.B.isik.clone().applyMatrix4(v.C.M), g: .42 }] : [])); O.gok.lambalar([...trI, ...O.dunya.isiklar], cg, O.dunya.mer, U.t.value); O.tren.far.intensity = 60 + 900 * O.gok.gece;
  O.ses.guncelle(dt, dur ? { ...T, v: 0, duduk: 0, fren: 0 } : T, Math.hypot(C[0].x - g.x, C[0].z - g.z), O.hal === 'oyun' ? O.oy.o.f >= 0 : 1, O.gok.gece);
  hudT -= dt; if (O.hal === 'oyun' && hudT < 0 && !dur) { hudT = .07; ekranYaz(sonH); }
  // çizim: dünya, sonra eller
  if (O.cizme) { G.son(); return; } kam.position.copy(cg); R.info.reset(); R.clear(); R.render(sahne, kam);
  if (O.hal === 'oyun' && !O.elGizle) { const k = KIS(), e = k.tasi && s.esya.get(k.tasi), i = kam.quaternion.clone().invert(), t0 = O.tren.V[0], kp = (p, m) => trNok(0, V(0, .5, 0).applyEuler(m.rotation).add(p)).sub(g).applyQuaternion(i), oc = trNok(0, t0.B.ocak).distanceTo(g); O.eller.guncelle(dur ? 0 : dt, O._d = { kurt: O.kurt, kurek: O.canta[O.secili] === 'kurek', dolu: k.kurek, yuk: e?.tip, sur: O.sur && { gaz: kp(t0.B.gaz, O.tren.gazM), fren: kp(t0.B.frenK, O.tren.frenM), frende: T.fren }, sal: O.oy.sal, salF: O.oy.salF, bx: G.bx, by: G.by, dy: O.oy.dal }); O.eller.isikla(O.gok, kam, O.oy.ic, T.ocak > 0 ? 1.7 * cl(1.6 - oc / 2.4) : 0); R.clearDepth(); R.render(O.eller.s, O.eller.k); }
  kam.position.copy(g === kam.position ? cg.add(O.dunya.mer) : g); G.son();
}
const _g = V();
function dongu() { requestAnimationFrame(dongu); const n = performance.now(), ms = n - on; on = n; if (O.elle) return; kaliteOlc(ms); if (O.ay.a.fps) { O.fT = (O.fT || 0) + ms; O.fN = (O.fN || 0) + 1; if (O.fT > 500) { O.ay.fps.textContent = Math.round(O.fN * 1000 / O.fT) + ' kare'; O.fT = O.fN = 0; } } kare(Math.min(.05, ms / 1000)); }
O.kare = kare;
// menüde trenin damında gidiyoruz: yine birinci şahıs, görünen kimse yok
function menuKam() { const t = U.t.value, f = 2, p = dunyaya(f, V(-.35, 5.35, 1.2)); kam.position.copy(p); O.oy.goz.copy(p); kam.quaternion.setFromRotationMatrix(C[f].M).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.075 + Math.sin(t * .7) * .004, .16 + Math.sin(t * .13) * .05, 0, 'YXZ'))); }
function basaKoy() { O.oy.koy(0, O.tren.V[0].B.surucu.clone().add(V(-.6, .05, .5)), 0); }

// ---- akış ----
const kask = new THREE.SpotLight(0xfff0c8, 0, 46, .46, .6, 1.1); kask.visible = false; sahne.add(kask, kask.target);
O.menu = () => { O.hal = 'menu'; O.G.acik = false; O.G.coz(); O.sur = 0; O.sim.basla(20 + (Date.now() % 9)); O.dunya.temizle(); O.esyalar.temizle(); const s = S(), T = s.tren; s.gun = .728; T.s = 1420; T.fren = 0; T.gaz = .85; T.v = 8; T.ocak = 1e6; T.komur = 24; s.kisi.x = { trende: 1 }; s.gece = 0; O.tren.guncelle(T, .016, 0); O.dunya.mer.set(C[0].x | 0, 0, C[0].z | 0); O.dunya.guncelle(T.s, true); O.ay.anaMenu(); };
O.is = MESLEK[localStorage.getItem('sonray-is')]?.acik ? localStorage.getItem('sonray-is') : 'engineer';
O.basla = async tohum => {
  kask.visible = O.is === 'miner';
  O.G.acik = true; if (!O.G.mob) O.G.kilitle(); else O.tamEkran(); O.ses.ac(); O.ay.kapat(1); const p = O.test ? null : O.ay.perde(ACILIS, 2300); O.hal = 'oyun'; Object.assign(O, { g1: 0, g2: 0, g3: 0, gorevSay: 0, sur: 0, okuyor: 0, secili: 0, giris: p ? 1 : 0, sigIc: 0 }); O.oy.can = OYUNCU.can;
  O.sim.basla(tohum ?? (Math.random() * 1e6 | 0) + 1); O.sim.istek(BEN, 'is', { ad: O.is }); O.dunya.temizle(); O.esyalar.temizle(); const T = S().tren; T.s = 0; O.tren.guncelle(T, .016, 0); O.dunya.mer.set(0, 0, 0); O.dunya.guncelle(0, true); const n = yer(-19, 4.7); O.oy.koy(-1, V(n.x, n.ry - .55 + 1.7, n.z), .55); O.ay.h.hidden = false;
  O.G.sifirla(); if (p) { await p; O.giris = 0; O.ay.haber('Dusthaven', 'Son tren: Nighthawk', 3800); }
};
O.duraklat = () => { if (O.hal !== 'oyun' || O.ay.pen) return; O.G.coz(); O.G.sifirla(); O.ay.duraklat(); };
O.devam = () => { O.ay.kapat(1); O.G.sifirla(); if (!O.G.mob) O.G.kilitle(); }; O.G.cikti = () => { if (O.okuyor) return; O.duraklat(); };
addEventListener('keydown', e => { if ((e.code === 'Escape' || e.code === 'KeyM') && O.hal === 'oyun' && !O.okuyor) { if (!O.ay.pen) { if (!O.G.kilit || e.code === 'KeyM') O.duraklat(); } else if (O.ay.pen.ad === 'dur' && !e.repeat && performance.now() - (O.durT || 0) > 400) O.devam(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && O.hal === 'oyun') O.duraklat(); });
O.tamEkran = z => { try { const e = document.documentElement; if (document.fullscreenElement) { if (z) document.exitFullscreen(); return; } e.requestFullscreen?.({ navigationUI: 'hide' })?.then(() => screen.orientation?.lock?.('landscape')?.catch(() => { })).catch(() => { }); } catch { /* desteklenmiyor */ } };
const mobil = O.G.mobil = v => { O.G.mob = v; document.documentElement.classList.toggle('mobil', v); }; mobil(O.G.mob); addEventListener('mousemove', e => { if (O.G.mob && e.movementX && !matchMedia('(pointer:coarse)').matches) mobil(false); }); addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !O.G.mob) mobil(true); O.ses.ac(); }, true);
(async () => {
  O.ay = new Arayuz(O); O.ay.yukle(.15); await yaziKur(); O.ay.yukle(.45); await new Promise(r => setTimeout(r)); yolKur(3); O.tren = new Tren(O.dunya); O.sim.trenBoy = O.tren.boy; O.ay.yukle(.7); await new Promise(r => setTimeout(r)); O.menu(); O.ay.yukle(.9); R.compile(sahne, kam); kare(.016); O.ay.yukle(1); on = performance.now(); requestAnimationFrame(dongu); window.hazir = 1;
})().catch(e => { console.error('HATA', e); document.querySelector('#ui').textContent = 'Oyun açılamadı. Tarayıcını güncelleyip yeniden dene.'; });
