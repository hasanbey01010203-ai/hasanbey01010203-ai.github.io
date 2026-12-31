// Oda: 1-4 cihaz aynı trende. Kurucu gerçeği (sim.js) işletir; konuk istek yollar, kurucudan gelen anları yumuşatarak gösterir.
// Mesajlar: s = an (15/sn, seyreltilebilir), q = istekler, e/d/g/k/o = eşya, silinen, genel, kişi, olay (sıralı), yn = yavaş tazeleme
import * as THREE from 'three';
import { C, dunyaya, yerele, adim as fizik } from './fizik.js';
import { cl, lerp, ters } from './yol.js';
import { COK, CANLI, ESYA, MESLEK, SILAH } from './deger.js';
import { mal } from './malzeme.js';
import { eldeGeo } from './esya.js';
export const SURUM = 2, RENKY = ['#ff8a72', '#86c2f5', '#ffd05a', '#93dc8e'];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _a = V(), _b = V(), simdi = () => performance.now() / 1000, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000, TIP = Object.keys(CANLI), SIL = [0, 'kurek', 'tabanca', 'pompali', 'tufek', 'balta', 'sargi', 'tonik', 'bicak', 'kilic', 'cekic', 'durbunlu', 'makineli', 'dinamit', 'molotof'], Yaw = f => f < 0 ? 0 : C[f].yaw, sayi = L => Array.isArray(L) && L.every(Number.isFinite);
export const paketle = v => v?.isVector3 ? { _: [r3(v.x), r3(v.y), r3(v.z)] } : Array.isArray(v) ? v.map(paketle) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(q => q[1] !== undefined).map(([k, x]) => [k, paketle(x)])) : typeof v === 'number' ? r3(v) : v;
export const coz = (v, d = 0) => { if (d > 5 || typeof v === 'function') return null; if (typeof v === 'string') return v.slice(0, 80); if (!v || typeof v !== 'object') return v; if (Array.isArray(v._)) return sayi(v._) && v._.length === 3 ? V(...v._) : V(); if (Array.isArray(v)) return v.slice(0, 40).map(x => coz(x, d + 1)); return Object.fromEntries(Object.entries(v).slice(0, 20).map(([k, x]) => [k, coz(x, d + 1)])); };
// uzaktaki cihazın saati: gösterilen an = son gelen an - gecikme payı. Pay, mesajların geliş düzenine göre ayarlanır
class Saat {
  constructor() { this.rt = null; this.son = this.al = 0; this.ar = .067; this.sap = .012; }
  geldi(t) { const n = simdi(); if (this.al) { const g = n - this.al; this.ar = lerp(this.ar, cl(g, 0, .6), .1); this.sap = lerp(this.sap, Math.min(.4, Math.abs(g - (t - this.son))), .1); } this.son = t; this.al = n; }
  ilerle(dt) { const h = this.son + Math.min(simdi() - this.al, .5) - cl(this.ar * 1.3 + this.sap * 2.4, .07, .7); if (this.rt === null || Math.abs(h - this.rt) > 1.2) this.rt = h; else this.rt += dt + (h - this.rt - dt) * (1 - Math.exp(-dt * 2.2)); return this.rt; }
}
// L: zaman sıralı anlar. rt'nin iki yanı ve aradaki oran
function yanlar(L, rt) { let i = L.length - 1; while (i > 0 && L[i].t > rt) i--; const a = L[i], b = L[i + 1] || a; return [a, b, b === a ? 0 : cl((rt - a.t) / Math.max(.001, b.t - a.t))]; }
// iki an arasındaki yer. trenden inip binince çerçeve değişir: eski yer yeni çerçeveye çevrilir
function ara(a, b, u, o) {
  let x = a.x, y = a.y, z = a.z, w = a.yaw; if (a.f !== b.f) { _a.set(x, y, z); dunyaya(a.f, _a, _b); yerele(b.f, _b, _a); x = _a.x; y = _a.y; z = _a.z; w += Yaw(a.f) - Yaw(b.f); } if (Math.abs(x - b.x) + Math.abs(z - b.z) > 14) u = 1;
  o.f = b.f; o.p.set(lerp(x, b.x, u), lerp(y, b.y, u), lerp(z, b.z, u)); o.yaw = w + Math.atan2(Math.sin(b.yaw - w), Math.cos(b.yaw - w)) * u;
}
const cer = f => f >= 0 && f < C.length ? f | 0 : -1;

class Ag {
  constructor(O, oda, kod, ad) { this.O = O; this.oda = oda; this.kod = kod; this.ad = ad; this.A = new Map(); this.tS = this.tD = this.tY = 0; this.saatB = simdi(); }
  get S() { return this.O.sim.S; }
  // ekranda görünen arkadaş
  ark(id) { let m = this.A.get(id); if (!m) { m = { id: 1000 + this.A.size * 7, kid: id, tip: 'oyuncu', f: -1, p: V(), w: V(), yaw: 0, pi: 0, hal: 'bos', t: 0, vur: 0, hiz: 0, aci: 0, sil: 0, nis: 0, sur: 0, atT: 0 }; this.A.set(id, m); } return m; }
  arkSil(id) { const m = this.A.get(id); if (!m) return; m.mesh?.removeFromParent(); this.O.ay.etiketSil(id); this.A.delete(id); }
  adi(id) { return this.S.kisi[id]?.ad || 'Arkadaşın'; }
  // tren yerini aldıktan sonra: dünya yerleri, görünüş, eldeki yük
  sonra(dt) {
    const S = this.S, O = this.O; for (const id of [...this.A.keys()]) if (!S.kisi[id]) this.arkSil(id);
    for (const m of this.A.values()) { const k = S.kisi[m.kid]; dunyaya(m.f, m.p, m.w); if (O.sim.konuk) { k.w = m.w; k.f = m.f; } const ol = k.can <= 0 || k.yat > 0; m.hal = ol ? 'ol' : 'bos'; m.t = ol ? m.t + dt : 0; m.vur = Math.max(0, m.vur - dt); m.atT = Math.max(0, m.atT - dt); m.aci = Math.max(0, m.aci - dt); m.no = k.no || 0; m.gor = 'j' + k.is + (k.is === 'werewolf' && S.gece ? 'G' : '') + '_' + m.no; m.tut = k.tasi; m.kd = k.kurek; const e = S.esya.get(k.tasi); if (e) { const y = m.yaw + Yaw(m.f); e.elde = { p: V(m.w.x - Math.sin(y) * .6, m.w.y + 1.2 - ESYA[e.tip].h * .6, m.w.z - Math.cos(y) * .6), yaw: y }; } }
    S.oyn = [...this.A.values()]; if (O.sim.konuk) for (const m of S.canli.values()) dunyaya(m.f, m.p, m.w);
  }
  // canlılar çizim listesine yazıldıktan sonra: eldeki silah ve ad yazısı
  ciz() {
    const O = this.O, S = this.S, K = O.kam, g = O.oy.goz, qi = K.quaternion.clone().invert(), ty = Math.tan(K.fov * Math.PI / 360);
    for (const m of this.A.values()) {
      const k = S.kisi[m.kid]; if (!k) continue; const ad = m.hal === 'ol' || m.sur || m.tut || S.tren.kule === m.kid ? 0 : m.sil === 'kurek' && m.kd ? 'kurekD' : m.sil; if (!m.mesh) { m.mesh = new THREE.Mesh(eldeGeo('kurek'), mal); m.mesh.matrixAutoUpdate = false; m.mesh.castShadow = true; m.mesh.frustumCulled = false; O.dunya.g.add(m.mesh); } m.mesh.visible = !!ad && !!m.elM; if (m.mesh.visible) { m.mesh.geometry = eldeGeo(ad); m.mesh.matrix.multiplyMatrices(m.elM, EL); m.mesh.matrixWorldNeedsUpdate = true; }
      _a.copy(m.w); _a.y += m.hal === 'ol' ? .9 : 2.12; _a.sub(g); const u = _a.length(); _a.applyQuaternion(qi); const on = _a.z < -.3; O.ay.etiket(m.kid, on ? .5 + _a.x / (-_a.z * ty * K.aspect) / 2 : -1, on ? .5 - _a.y / (-_a.z * ty) / 2 : -1, k.ad, RENKY[m.no], k.yat > 0 ? 'Yerde, ' + Math.ceil(k.yat) + ' sn' : u > 26 ? Math.round(u) + ' m' : '', k.yat > 0, m.soz && m.sozT > simdi() ? m.soz : '');
    }
  }
  bayrak() { const O = this.O; return (O.oy.o.f >= 0 || O.sur ? 1 : 0) | (O.sur ? 2 : 0) | (O.nis > .5 ? 4 : 0) | (document.hidden ? 8 : 0); }
  kendi() { const O = this.O, o = O.oy.o, f = O.sur ? 0 : o.f; return [f, r3(o.p.x), r3(o.p.y), r3(o.p.z), r2(o.yaw), r2(O.oy.pitch), this.bayrak(), r2(O.oy.hizi || 0), Math.max(0, SIL.indexOf(O.canta[O.secili] || 0))]; }
  yaz(m, a, b, u) { ara(a, b, u, m); m.pi = lerp(a.pi, b.pi, u); m.hiz = b.hiz; m.sur = b.bay & 2; m.nis = b.bay & 4; m.sil = SIL[b.sil] || 0; }
  static an(L, t) { return { t, f: cer(L[0]), x: L[1], y: L[2], z: L[3], yaw: L[4], pi: L[5], bay: L[6], hiz: L[7], sil: L[8] }; }
  gorsel(ad, b) { const m = b.kim && this.A.get(b.kim); if (!m) return null; if (ad === 'sal') m.vur = .45; if (ad === 'ates') m.atT = .3; if (ad === 'hasar') m.aci = .14; return m; }
  ekler() { return []; }
}
const EL = new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0, -.68, 0);

// ---- KURUCU ----
const SAY = ['para', 'gunNo', 'gece', 'kizil', 'sonSiginak', 'yol'], HAR = ['kapi', 'sandik', 'arandi', 'kasaAcik', 'kod', 'engel', 'parca'], AL = (S, h) => h === 'parca' ? S.tren.parca : S[h];
export class Kurucu extends Ag {
  constructor(O, oda, kod, ad) {
    super(O, oda, kod, ad); this.host = 1; this.P = new Map(); this.B = new Map(); this.sifirla();
    oda.onMsg((i, m) => { try { this.al(i, m); } catch (e) { console.warn('oda mesajı', e.message); } }); oda.onPeers(c => { const v = new Set(c.peers.map(p => p.id)); for (const p of [...this.P.values()]) if (!v.has(p.oda)) this.gitti(p); for (const i of [...this.B.keys()]) if (!v.has(i)) { this.B.delete(i); this.O.ay.lobiYaz?.(); } }, () => this.koptu());
    this.ph = () => this.veda(); addEventListener('pagehide', this.ph, true);
  }
  sifirla() { this.ol = []; this.E = new Map(); this.G = Object.fromEntries(HAR.map(h => [h, {}])); this.K = {}; this.sil = []; this.ysi = 0; }
  tek(i, m) { const c = this.oda.b.get(i); if (c?.open) c.send({ t: 'm', i: this.oda.ben, v: m }); }
  adlar() { return [this.ad, ...[...this.B.values()].map(q => q.ad)]; }
  // ---- gelenler ----
  al(i, m) {
    if (!m || typeof m !== 'object') return; if (m.j) return this.katil(i, m.j); const p = this.P.get(i); if (!p || this.O.hal !== 'oyun') return; p.son = simdi();
    if (Array.isArray(m.s) && m.s.length === 10 && sayi(m.s)) { const [t, ...L] = m.s; if (t > (p.sonT ?? -1)) { p.sonT = t; p.saat.geldi(t); p.iz.push(Ag.an(L, t)); if (p.iz.length > 24) p.iz.shift(); } }
    if (Array.isArray(m.q)) for (const q of m.q.slice(0, 40)) { const n = q[0] | 0, tip = String(q[1]), a = coz(q[2]) || {}; p.ack = Math.max(p.ack, n); p.kir = 1; if (tip === 'is') continue; if ('f' in a) a.f = cer(a.f); const k = this.S.kisi[p.id], t = k?.tasi; let r = false; try { r = this.O.sim.istek(p.id, tip, a); } catch (e) { console.warn('istek', tip, e.message); } if (!r) { this.E.delete(a.id); this.E.delete(t); } }
  }
  katil(i, j) {
    const n = simdi(), O = this.O; if (j.v !== SURUM) return this.tek(i, { r: 'surum' }); let id = String(j.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 12); if (id.length < 4) return; const ad = O.temizAd(j.ad), is = MESLEK[j.is]?.acik ? j.is : 'engineer';
    if (!this.basladi) { if (!this.B.has(i) && this.B.size >= COK.enCok - 1) return this.tek(i, { r: 'dolu' }); const y = !this.B.has(i); this.B.set(i, { ad, j }); this.tek(i, { b: this.adlar() }); if (y) { O.ses.cal('tik'); O.ay.lobiYaz?.(); } return; }
    let p = this.P.get(i); if (!p) {
      for (const q of [...this.P.values()]) if (q.id === id) { if (q.sek === j.sek || n - q.son > 4) this.gitti(q, 1); else id = id.slice(0, 10) + 'x' + (this.P.size % 9); } if (this.P.size >= COK.enCok - 1) return this.tek(i, { r: 'dolu' });
      const don = !!O.sim.ayrilan[id], D = new Set([...this.P.values()].map(q => q.no)); let no = 1; while (D.has(no)) no++; p = { oda: i, id, sek: j.sek, ad, is, no, saat: new Saat(), iz: [], son: n, ack: 0, tam: -9 }; this.P.set(i, p); O.sim.gir(id, ad, is).no = no; this.yay('geldi', { kim: id, ad, don }); O.olay('geldi', { kim: id, ad, don });
    } if (n - p.tam > 2.5) { p.tam = n; p.ack = 0; p.sonT = -1; p.iz = []; p.saat = new Saat(); this.tamYolla(p); }
  }
  gitti(p, sessiz) { this.P.delete(p.oda); this.O.sim.cik(p.id); this.arkSil(p.id); if (!sessiz) { this.yay('gitti', { kim: p.id, ad: p.ad }); this.O.olay('gitti', { kim: p.id, ad: p.ad }); } }
  // yola çıkılınca ve kayda dönülünce: herkes yeni duruma geçer
  yeniden() { const sim = this.O.sim; this.basladi = 1; this.sifirla(); sim.cok = 1; sim.kisi('ben').ad = this.ad; sim.kisi('ben').no = 0; for (const p of this.P.values()) { sim.gir(p.id, p.ad, p.is).no = p.no; p.tam = simdi(); p.iz = []; p.sonT = -1; p.saat = new Saat(); this.tamYolla(p); } for (const [i, b] of [...this.B]) { this.B.delete(i); this.katil(i, b.j); } }
  // ---- gidenler ----
  yay(ad, b) { if (this.basladi && this.P.size && this.ol.length < 400) this.ol.push([ad, paketle(b)]); }
  kYaz(k) { return { is: k.is, ad: k.ad, no: k.no || 0, kurek: k.kurek, tasi: k.tasi, can: Math.ceil(k.can), yat: k.yat > 0 ? Math.ceil(k.yat) : 0, sok: k.sok > 0 ? 1 : 0, zehir: k.zehir > 0 ? 1 : 0, canta: k.canta, adet: k.adet, sarj: k.sarj, mermi: k.mermi, heybe: k.heybe, heybeMax: k.heybeMax }; }
  eYaz(e) { const p = e.p, L = [e.id, e.tip, e.f, r2(p.x), r2(p.y), r2(p.z), r2(e.yaw), e.kim || 0, e.gor || 0, e.no || 0, e.n || 0, e.yan > 0 ? 1 : 0]; while (L[L.length - 1] === 0 && L.length > 7) L.pop(); return L; }
  ackler() { const a = {}; for (const p of this.P.values()) a[p.id] = p.ack; return a; }
  genel(tam) { const S = this.S, g = {}; for (const a of SAY) if (tam || this.G[a] !== S[a]) g[a] = this.G[a] = S[a]; for (const h of HAR) { const o = AL(S, h), e = this.G[h]; for (const a in o) { const v = h === 'kapi' ? Math.ceil(o[a] * 20) / 20 : o[a]; if (tam || e[a] !== v) { e[a] = v; (g[h] ??= {})[a] = v; } } } return g; }
  kisiler(tam) { const S = this.S, k = {}; for (const id in S.kisi) { const o = this.kYaz(S.kisi[id]), j = JSON.stringify(o), p = [...this.P.values()].find(q => q.id === id); if (tam || this.K[id] !== j || p?.kir) { if (!tam) { this.K[id] = j; if (p) p.kir = 0; } k[id] = o; } } if (!tam) for (const id in this.K) if (!S.kisi[id]) { delete this.K[id]; k[id] = null; } return k; }
  tamYolla(p) { const S = this.S, L = [...S.esya.values()].map(e => this.eYaz(e)), g = { ...this.G }; this.tek(p.oda, { w: { id: p.id, tohum: S.tohum, t: r3(S.t), s: r3(S.tren.s), n: this.O.kayit?.n || 0, gun: S.gun } }); for (let i = 0; i < L.length; i += 110) this.tek(p.oda, { e: L.slice(i, i + 110) }); for (const h of HAR) g[h] = { ...this.G[h] }; const k = this.kisiler(1), gn = this.genel(1); this.G = g; this.tek(p.oda, { g: gn, k, tam: 1, z: 1 }); }
  degisen() {
    const S = this.S, L = [], d = [], E = this.E; for (const e of S.esya.values()) { const q = E.get(e.id), uy = e.uyku > .6, kim = e.kim || 0, p = e.p; if (q && q.kim === kim && (kim || (uy && q.uy))) continue; if (!q || q.kim !== kim || q.f !== e.f || Math.abs(q.x - p.x) + Math.abs(q.y - p.y) + Math.abs(q.z - p.z) > .012) { L.push(this.eYaz(e)); E.set(e.id, { kim, f: e.f, x: p.x, y: p.y, z: p.z, uy }); } else q.uy = uy; } for (const id of [...E.keys()]) if (!S.esya.has(id)) { E.delete(id); d.push(id); }
    const g = this.genel(), k = this.kisiler(), m = {}; if (Object.keys(g).length) m.g = g; if (Object.keys(k).length) m.k = k; if (d.length) m.d = d; if (this.ol.length) m.o = this.ol.splice(0, 60); while (L.length > 80) this.yolla({ a: this.ackler(), e: L.splice(0, 80) }); if (L.length) m.e = L; if (Object.keys(m).length) { m.a = this.ackler(); this.yolla(m); }
  }
  yolla(m) { if (this.P.size) this.oda.send(m); }
  // tek paket kaybolsa bile birkaç saniyede düzelsin
  tazele() { const L = [...this.S.esya.values()]; if (this.ysi >= L.length) this.ysi = 0; const q = L.slice(this.ysi, this.ysi + 60), son = this.ysi + 60 >= L.length; this.yolla({ a: this.ackler(), yn: [this.ysi ? L[this.ysi - 1].id : 0, son ? 1e9 : q[q.length - 1].id, q.map(e => this.eYaz(e))] }); this.ysi += 60; if (++this.ytn % 3 === 0) { const g = this.G, y = { ...g }; for (const h of HAR) y[h] = { ...g[h] }; const gn = this.genel(1); this.G = y; this.yolla({ a: this.ackler(), g: gn, k: this.kisiler(1), tam: 1 }); } }
  ytn = 0;
  an() {
    const S = this.S, T = S.tren, P = [['ben', ...this.kendi()]], M = [], Y = []; for (const p of this.P.values()) { const m = this.A.get(p.id), s = p.iz[p.iz.length - 1]; if (!m || !s) continue; Y.push(m.w); P.push([p.id, m.f, r3(m.p.x), r3(m.p.y), r3(m.p.z), r2(m.yaw), r2(m.pi), s.bay, r2(m.hiz), s.sil]); }
    for (const m of S.canli.values()) { if (!Y.some(w => Math.abs(w.x - m.w.x) < 170 && Math.abs(w.z - m.w.z) < 170)) continue; const L = [m.id, TIP.indexOf(m.tip), m.f, r2(m.p.x), r2(m.p.y), r2(m.p.z), r2(m.yaw), (m.hal === 'ol' ? 1 : 0) | (m.uyan ? 2 : 0) | (m.nis > 0 ? 4 : 0) | (m.otla ? 8 : 0) | (m.vur > 0 ? 16 : 0) | (m.aci > 0 ? 32 : 0), r2(m.hiz || 0)]; if (m.bolge) L.push(m.bolge); M.push(L); }
    return [r3(S.t), [r3(T.s), r3(T.v), r3(T.gaz), T.fren, r2(T.ocak), r2(T.komur), T.duduk, T.surucu, r2(T.buhar), r2(T.a || 0), Math.ceil(T.can * 10) / 10, T.bozuk, r2(T.isi), T.kizdi || 0, T.dolap, T.kule], Math.round(S.gun * 1e5) / 1e5, P, M, this.ackler()];
  }
  // ---- her kare, sim'den önce ----
  once(dt) {
    const S = this.S, n = simdi(); for (const p of this.P.values()) {
      const k = S.kisi[p.id]; if (!k) continue; const uz = n - p.son > 3; if (p.iz.length) { const [a, b, u] = yanlar(p.iz, p.saat.ilerle(dt)), m = this.ark(p.id); this.yaz(m, a, b, u); if (uz) m.hiz = 0; k.f = m.f; k.p = m.p; k.w = dunyaya(m.f, m.p, m.w); k.hizi = m.hiz; k.trende = m.f >= 0 ? 1 : 0; k.sr = ters(k.w.x, k.w.z).s; k.yok = uz || b.bay & 8; } if (k.yok || uz) { k.korunma = Math.max(k.korunma || 0, S.t + .7); if (uz && S.tren.surucu === p.id) this.O.sim.istek(p.id, 'sur', { v: 0 }); }
    }
    this.tS -= dt; if (this.tS <= 0) { this.tS = Math.max(this.tS + .066, 0); this.yolla({ s: this.an() }); } this.tD -= dt; if (this.tD <= 0) { this.tD = .06; this.degisen(); } this.tY -= dt; if (this.tY <= 0) { this.tY = 1; if (this.P.size) this.tazele(); }
  }
  ekler() { const L = []; for (const p of this.P.values()) { const k = this.S.kisi[p.id]; if (k?.w && Number.isFinite(k.sr)) L.push(k.sr); } return L; }
  liste() { return [...this.P.values()].map(p => ({ id: p.id, ad: p.ad, no: p.no })); }
  veda() { if (this.bitti) return; for (const i of [...this.P.keys(), ...this.B.keys()]) this.tek(i, { x: { n: this.O.kayit?.n || 0 } }); }
  koptu() { if (!this.bitti) this.O.ay.haber('Oda bağlantısı koptu. Arkadaşların giremez.', 0, 5000); }
  kapat() { if (this.bitti) return; this.veda(); this.bitti = 1; removeEventListener('pagehide', this.ph, true); for (const id of [...this.A.keys()]) this.arkSil(id); const o = this.oda; setTimeout(() => o.leave(), 350); }
}

// ---- KONUK ----
const TAH = new Set(['sur', 'gaz', 'fren', 'duduk', 'kurekle', 'ocak', 'kurekBosalt', 'bosalt', 'al', 'birak', 'ates', 'sarj', 'kule']), KOL = new Set(['sur', 'gaz', 'fren', 'duduk', 'kule']), OCAK = new Set(['kurekle', 'ocak', 'kurekBosalt', 'bosalt']);
const KEN = new Set(['kurekle', 'ocak', 'bosalt', 'dolu', 'al', 'birak', 'kol', 'fren', 'duduk', 'ates', 'sal', 'attim', 'kizdi']); // konuğun kendi yaptığı, sesi zaten çalınmış olaylar
export class Konuk extends Ag {
  constructor(O, oda, kod, ad, is) { super(O, oda, kod, ad); this.is = is; this.temizle(); this.bagla(oda); this.jz = setInterval(() => this.sor(), 1200); this.sor(); }
  temizle() { this.anL = []; this.saat = new Saat(); this.q = []; this.sq = this.ack = 0; this.sK = this.sG = this.sO = 0; this.sKt = this.sGt = this.sOt = 0; this.esq = new Map(); this.kapH = {}; this.tQ = 0; }
  bagla(oda) { this.oda = oda; this.hid = [...oda.L.keys()][0]; oda.onMsg((i, m) => { if (i !== this.hid || this.bitti || oda !== this.oda) return; try { this.al(m); } catch (e) { console.warn('oda mesajı', e.message); } }); oda.onPeers(() => { if (oda === this.oda && !oda.h && !oda.host) this.koptu(); else if (oda === this.oda && oda.host) this.koptu(); }, () => { if (oda === this.oda) this.koptu(); }); }
  sor() { if (!this.acik && this.oda && !this.bitti) this.oda.send({ j: { v: SURUM, id: this.O.cihazNo, sek: this.O.sekmeNo, ad: this.ad, is: this.is } }); }
  // ---- gelenler ----
  al(m) {
    if (!m || typeof m !== 'object') return; this.sonG = simdi(); if (m.r) return this.bit(m.r === 'surum' ? ['Oyun yenilenmiş', 'Kurucuyla sürümün farklı. İkiniz de sayfayı yenileyin.'] : ['Oda dolu', 'Bir odada en çok 4 kişi oynar.']); if (m.b) return void this.O.ay.lobiBekle(m.b); if (m.x) return this.bit(['Kurucu odayı kapattı', this.kayitYazi(m.x.n)], 1);
    if (m.w) { this.bek = [m]; return; } if (this.bek) { this.bek.push(m); if (m.z) { const L = this.bek; this.bek = null; this.kur(L); } return; } if (!this.kurulu) return; this.isle(m);
  }
  kayitYazi(n) { return n ? 'Yolculuk ' + n + '. kilometredeki sığınakta kayıtlı. Kurucu kayıttan yeni oda açınca oradan sürer, çantan da durur.' : 'Henüz sığınağa varılmamıştı, kayıt yok.'; }
  kur(L) { const w = L[0].w, O = this.O, sim = O.sim, ayni = this.kurulu && sim.S?.tohum === w.tohum && Math.abs(sim.S.tren.s - w.s) < 700 && this.don; for (const id of [...this.A.keys()]) this.arkSil(id); O.benSec(w.id); sim.konuk = 1; sim.cok = 1; const eg = sim.S?.gun; sim.basla(w.tohum); const S = sim.S; S.t = w.t; S.gun = w.gun ?? eg; S.tren.s = w.s; this.n = w.n; this.temizle(); this.kurulu = 1; for (const m of L.slice(1)) if (!m.s) this.isle(m); this.acik = 1; this.don = 0; this.O.konukBasla(ayni); }
  isle(m) {
    const S = this.S, ben = this.O.ben, n = simdi(); if (m.a && ben in m.a) this.ack = m.a[ben];
    if (m.s) { const [t, tr, gun, P, M, a] = m.s; if (ben in a) this.ack = a[ben]; if (t <= (this.anL[this.anL.length - 1]?.t ?? -1)) return; this.saat.geldi(t); this.anL.push({ t, s: tr[0], v: tr[1], P: new Map(P.map(q => [q[0], Ag.an(q.slice(1), t)])), M: new Map(M.map(q => [q[0], { tip: TIP[q[1]], f: cer(q[2]), x: q[3], y: q[4], z: q[5], yaw: q[6], bay: q[7], hiz: q[8], bolge: q[9] }])) }); if (this.anL.length > 24) this.anL.shift(); S.gun = gun; const T = S.tren; T.buhar = tr[8]; T.a = tr[9]; if (this.ack >= this.sG || n - this.sGt > 1.6) { T.gaz = tr[2]; T.fren = tr[3]; T.duduk = tr[6]; T.surucu = tr[7]; T.kule = tr[15]; } T.can = tr[10]; T.bozuk = tr[11]; if (T.kule !== ben) { T.isi = tr[12]; T.kizdi = tr[13]; } T.dolap = tr[14]; if (this.ack >= this.sO || n - this.sOt > 1.6) { T.ocak = tr[4]; T.komur = tr[5]; } }
    if (m.g) for (const a in m.g) { if (a === 'kapi') { for (const b in m.g.kapi) { this.kapH[b] = m.g.kapi[b]; if (m.tam && S.kapi[b] === undefined) S.kapi[b] = m.g.kapi[b]; } } else if (HAR.includes(a)) Object.assign(AL(S, a), m.g[a]); else if (SAY.includes(a)) S[a] = m.g[a]; }
    if (m.k) { for (const id in m.k) { const o = m.k[id]; if (!o) { delete S.kisi[id]; continue; } const k = S.kisi[id]; if (!k) S.kisi[id] = { w: null, f: -1, trende: 0, ...o }; else if (id === ben && this.ack < this.sK && n - this.sKt < 1.6) { k.can = o.can; k.yat = o.yat; k.heybe = o.heybe; } else Object.assign(k, o); } if (m.tam) for (const id in S.kisi) if (!(id in m.k)) delete S.kisi[id]; }
    if (m.e) for (const q of m.e) this.esya(q); if (m.d) for (const id of m.d) { S.esya.delete(id); this.esq.delete(id); }
    if (m.yn) { const [a, b, L] = m.yn, v = new Set(); for (const q of L) { v.add(q[0]); this.esya(q); } for (const id of S.esya.keys()) if (id > a && id <= b && !v.has(id) && !((this.esq.get(id) || 0) > this.ack)) S.esya.delete(id); }
    if (m.o) for (const [ad, b] of m.o) { const c = coz(b) || {}; if (c.kim === ben && KEN.has(ad)) continue; if (ad === 'durdu') { S.tren.gaz = 0; S.tren.fren = 1; } if (ad === 'hasar' && c.kim === ben && Number.isFinite(c.can)) S.kisi[ben].can = c.can; this.O.olay(ad, c); }
  }
  esya(q) {
    const S = this.S, [id, tip, f0, x, y, z, yaw, kim = 0, gor = 0, no = 0, n = 0, yan = 0] = q, f = cer(f0); if (!ESYA[tip]) return; const s = this.esq.get(id); if (s) { if (s > this.ack) return; this.esq.delete(id); } let e = S.esya.get(id);
    if (!e) { e = { id, tip, f, p: V(x, y, z), v: V(), yaw, yer: 0, kim: kim || null, uyku: 0, h: null }; if (gor) e.gor = gor; if (no) e.no = no; if (n) e.n = n; if (yan) e.yan = 1; S.esya.set(id, e); return; }
    if (kim) { e.kim = kim; e.h = null; return; } if (e.kim || e.f !== f || e.p.distanceToSquared(_a.set(x, y, z)) > 9) { e.f = f; e.p.set(x, y, z); e.h = null; } else e.h = V(x, y, z); e.kim = null; e.yaw = yaw; e.yerel = 0;
  }
  // ---- istek: kendi elindeki işler hemen görünür, kurucu onaylar ya da düzeltir ----
  istek(tip, a = {}) {
    const S = this.S, ben = this.O.ben, k = this.O.sim.kisi(ben), n = simdi(); if (!this.acik || !this.oda) return false; const e = tip === 'birak' || tip === 'bosalt' ? S.esya.get(k.tasi) : tip === 'al' ? S.esya.get(a.id) : null; if (TAH.has(tip)) { if (!this.O.sim.istek(ben, tip, a)) return false; if (tip === 'birak' && e) e.yerel = 1; } else if (k.can <= 0 && tip !== 'soz') return false; if (tip === 'cikar') this.O.ses.cal('al');
    const s = ++this.sq, son = this.q[this.q.length - 1]; if (KOL.has(tip)) { this.sG = s; this.sGt = n; } else if (TAH.has(tip)) { this.sK = s; this.sKt = n; } if (OCAK.has(tip)) { this.sO = s; this.sOt = n; } if (e) this.esq.set(e.id, s); const y = [s, tip, paketle(a)]; if (tip === 'gaz' && son?.[1] === 'gaz') this.q[this.q.length - 1] = y; else this.q.push(y); return true;
  }
  // ---- her kare ----
  adim(dt) {
    const S = this.S, T = S.tren, ben = this.O.ben, n = simdi(); if (T.kule === ben) { if (!(T.isi > 0)) T.kizdi = 0; else T.isi = Math.max(0, T.isi - SILAH.kule.sogu * (T.kizdi ? .75 : S.t - (this.O.sim.kuT || 0) > .25 ? 1 : .2) * dt); }
    if (this.anL.length) {
      const rt = this.saat.ilerle(dt), [a, b, u] = yanlar(this.anL, rt); S.t = Math.max(S.t, rt); if (a === b) { const g = cl(rt - a.t, 0, .5); T.v = a.v; T.s = a.s + a.v * g; } else { const h = b.t - a.t, u2 = u * u, u3 = u2 * u; T.s = (2 * u3 - 3 * u2 + 1) * a.s + (u3 - 2 * u2 + u) * h * a.v + (3 * u2 - 2 * u3) * b.s + (u3 - u2) * h * b.v; T.v = lerp(a.v, b.v, u); }
      for (const [id, q] of b.P) if (id !== ben && S.kisi[id]) this.yaz(this.ark(id), a.P.get(id) || q, q, u);
      for (const [id, q] of b.M) { if (!q.tip) continue; let m = S.canli.get(id); if (!m) { m = { id, tip: q.tip, f: q.f, p: V(q.x, q.y, q.z), w: V(), yaw: q.yaw, hal: 'bos', t: 0, vur: 0, aci: 0, hiz: 0, can: 1, bolge: q.bolge }; S.canli.set(id, m); dunyaya(m.f, m.p, m.w); } ara(a.M.get(id) || q, q, u, m); m.hiz = q.hiz; m.uyan = q.bay & 2; m.nis = q.bay & 4; m.otla = q.bay & 8; if (q.bay & 1) { m.hal = 'ol'; m.t += dt; } if (q.bay & 16 && !m.vb) m.vur = .45; m.vb = q.bay & 16; if (q.bay & 32 && !m.ab) m.aci = .14; m.ab = q.bay & 32; m.vur = Math.max(0, m.vur - dt); m.aci = Math.max(0, m.aci - dt); } for (const id of S.canli.keys()) if (!b.M.has(id)) S.canli.delete(id);
    }
    for (const e of S.esya.values()) { if (e.kim) continue; if (e.yerel) { const q = ESYA[e.tip]; fizik(e, dt, { r: q.r, h: q.h, basamak: .15 }); } else if (e.h) { e.p.lerp(e.h, 1 - Math.exp(-dt * 15)); if (e.p.distanceToSquared(e.h) < 1e-5) e.h = null; } } for (const a in this.kapH) { const h = this.kapH[a], v = S.kapi[a] ?? 0; S.kapi[a] = v < h ? Math.min(h, v + dt / 1.5) : Math.max(h, v - dt / 1.5); } for (const id in S.kisi) if (S.kisi[id].yat > 0) S.kisi[id].yat = Math.max(.01, S.kisi[id].yat - dt);
    this.tS -= dt; if (this.oda && this.tS <= 0) { this.tS = Math.max(this.tS + .066, 0); this.oda.send({ s: [r3(n - this.saatB), ...this.kendi()] }); } this.tQ -= dt; if (this.oda && this.tQ <= 0 && this.q.length) { this.tQ = .06; this.oda.send({ q: this.q.splice(0, 30) }); } const bk = this.oda && n - (this.sonG || n) > 2.5; if (bk !== this.bkY) { this.bkY = bk; this.O.ay.bekle(bk ? 'Kurucu bekleniyor' : ''); }
  }
  once() { } liste() { return Object.entries(this.S.kisi).filter(q => q[0] !== this.O.ben).map(([id, k]) => ({ id, ad: k.ad, no: k.no })); }
  // ---- bağlantı ----
  async koptu() {
    if (this.bitti || !this.oda) return; const o = this.oda; this.oda = null; o.leave(); if (!this.kurulu) return this.bit(['Oda kapandı', 'Kurucu odadan çıktı.']); this.acik = 0; this.don = 1; this.q = []; this.O.surBirak?.(); this.O.ay.bekle('Bağlantı koptu, odaya dönülüyor'); const t0 = simdi();
    while (!this.bitti && simdi() - t0 < 45) { try { const y = await this.O.odaGir(this.kod); if (this.bitti) { y.leave(); return; } this.bagla(y); this.sonG = simdi(); this.bkY = undefined; this.O.ay.bekle(''); this.sor(); return; } catch { await new Promise(r => setTimeout(r, 1500)); } } if (!this.bitti) this.bit(['Kurucuya ulaşılamıyor', this.kayitYazi(this.n)], 1, 1);
  }
  bit(y, oyunda, tekrar) { if (this.bitti) return; const kod = this.kod; this.O.odaBitti(y[0], y[1], tekrar ? kod : ''); }
  kapat() { if (this.bitti) return; this.bitti = 1; clearInterval(this.jz); for (const id of [...this.A.keys()]) this.arkSil(id); const o = this.oda; this.oda = null; o?.leave(); }
}
