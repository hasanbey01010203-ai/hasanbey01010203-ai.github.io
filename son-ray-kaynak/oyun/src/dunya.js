// Dünya: 100 metrelik parçalar. Yaklaşınca kurulur, geride kalınca silinir. Doğa parçaları tek seferde toplu çizilir.
import * as THREE from 'three';
import { Yap, D, renk } from './yap.js';
import { mal, ag, yaziGeo, yaziMal } from './malzeme.js';
import { nokta, yer, ters, zemin, hamY, KOL, DS, KM, SON, ARALIK, ZEMIN, rast, tohum, BOLGE, bolgeNo, dereAt, koyler, koyAt, gur, cl, lerp, yum } from './yol.js';
import { DOGA, istasyon, siginak, kapiKanat, kulube, elektrikDirek, TEL, SIGINAK, R, ahir, araba, degirmen, carkGeo, korkuluk, saman } from './yapilar.js';
import { kutuKaynak } from './fizik.js';
import { BINA, SOKAK, KOY_AD, koyPlan, cekmeceGeo } from './kasaba.js';
export const SIG_AD = ['Lonesome Well', 'Copper Ridge', 'Scorpion Flats', 'Broken Spur', 'Irongate', 'Timberline', 'Frostbite Pass', 'Silver Peak', 'Wolf Hollow', 'Blackwater', 'Mistwood', 'Gallows Creek', 'Ashfall', 'Last Ember'];
const PAR = 100, V = () => new THREE.Vector3();
export class Dunya {
  constructor(sahne) {
    this.g = new THREE.Group(); sahne.add(this.g); this.P = new Map(); this.Koy = new Map(); this.mer = V(); this.kapilar = new Map(); this.isiklar = []; this.etk = []; this.gorus = [2, 3]; this.doga = {};
    for (const [k, f] of Object.entries(DOGA)) { const y = new Yap(); f(y); const m = new THREE.InstancedMesh(y.geo(), mal, k === 'ot' ? 1100 : k === 'cali' ? 360 : k === 'misir' ? 900 : 260); m.count = 0; m.frustumCulled = false; m.castShadow = k !== 'ot' && k !== 'misir'; m.receiveShadow = true; m.setColorAt(0, new THREE.Color(1, 1, 1)); this.g.add(m); this.doga[k] = { m, kol: y.kol }; }
    { const y = new Yap(); elektrikDirek(y); this.direkGeo = y.geo(); this.direkKol = y.kol; const m = new THREE.InstancedMesh(this.direkGeo, mal, 40); m.count = 0; m.frustumCulled = false; m.castShadow = true; this.g.add(m); this.doga.direk = { m, kol: y.kol }; }
    kutuKaynak.dunya = (x, z) => { const s = ters(x, z, this._s ??= {}).s, i = Math.floor(s / PAR), L = this._l ??= []; L.length = 0; for (let k = i - 1; k <= i + 1; k++) { const p = this.P.get(k); if (p && (k === i || Math.abs(s - (k > i ? k * PAR : (k + 1) * PAR)) < 14)) L.push(p.kol); } for (const t of this.Koy.values()) for (const b of t.bin) if (Math.abs(b.x - x) < b.r + 6 && Math.abs(b.z - z) < b.r + 6) L.push(b.kol); return L; };
    kutuKaynak.uzun = (a, b) => { const L = []; for (const k of new Set([Math.floor(ters(a.x, a.z, this._s ??= {}).s / PAR), Math.floor(ters(b.x, b.z, this._s).s / PAR)])) { const p = this.P.get(k); if (p) L.push(p.kol); } for (const t of this.Koy.values()) for (const q of t.bin) { const x = q.x - a.x, z = q.z - a.z, dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, e = cl((x * dx + z * dz) / l, 0, l); if (Math.hypot(x - dx / l * e, z - dz / l * e) < q.r + 1) L.push(q.kol); } return L; };
    this.cekG = {}; for (const t of ['komodin', 'sandik', 'cekmece']) { const y = new Yap(); cekmeceGeo(y, t); this.cekG[t] = y.geo(); this.cekG[t].ortak = 1; }
  }
  temizle() { for (const k of [...this.P.keys()]) this.sil(k); for (const n of [...this.Koy.keys()]) this.koySil(n); this.kirli = 1; }
  // merkez oyuncuya yakın tutulur: uzakta titreme olmaz
  merkez(x, z) { if (Math.hypot(x - this.mer.x, z - this.mer.z) < 300) return false; this.mer.set(Math.round(x), 0, Math.round(z)); for (const p of this.P.values()) p.g.position.copy(p.o).sub(this.mer); for (const p of this.Koy.values()) p.g.position.copy(p.o).sub(this.mer); this.dogaKur(); return true; }
  guncelle(s, hepsi, ek = []) {
    this._sonS = s; const i = Math.floor(s / PAR), a = Math.max(-2, i - this.gorus[0]), b = Math.min(Math.floor(SON / PAR) + 3, i + this.gorus[1]); let d = 0;
    const E = ek.map(q => Math.floor(q / PAR)).filter(q => q > -3 && q < SON / PAR + 4), ucu = q => [s, ...ek].some(q); for (const k of [...this.P.keys()]) if ((k < a - 1 || k > b + 1) && !E.some(q => Math.abs(q - k) < 3)) { this.sil(k); d = 1; }
    const L = []; for (let k = a; k <= b; k++) if (!this.P.has(k)) L.push(k); L.sort((x, y) => Math.abs(x - i) - Math.abs(y - i)); for (const q of E) for (const k of [q, q + 1, q - 1]) if (k >= -2 && !this.P.has(k) && !L.includes(k)) L.push(k); for (const k of hepsi ? L : L.slice(0, 1)) { this.kur(k); d = 1; }
    for (const K of koyler()) { const t = this.Koy.get(K.no); if (!t && ucu(q => K.s - q < 330 && K.s - q > -230)) this.koyKur(K); else if (t && !ucu(q => K.s - q < 400 && K.s - q > -290)) { this.koySil(K.no); d = 1; } } for (const t of this.Koy.values()) while (t.q.length) { t.q.shift()(); d = 1; if (!hepsi) break; }
    if (this._i !== i) { this._i = i; d = 1; } if (d) { this.isiklar = []; this.etk = []; for (const p of this.P.values()) { this.isiklar.push(...p.isik); this.etk.push(...p.etk); } for (const p of this.Koy.values()) { this.isiklar.push(...p.isik); this.etk.push(...p.etk); } this.dogaKur(); } return L.length;
  }
  sil(k) { const p = this.P.get(k); p.g.traverse(o => o.geometry && o.geometry !== this.direkGeo && o.geometry.dispose()); this.g.remove(p.g); this.P.delete(k); for (const [n, q] of this.kapilar) if (q.par === k) this.kapilar.delete(n); }
  kur(k) {
    const s0 = k * PAR, o = nokta(s0), org = new THREE.Vector3(o.x, 0, o.z), g = new THREE.Group(), p = { g, o: org, kol: [], isik: [], etk: [], doga: [], esya: [] }, y = new Yap(), r = rast(tohum * 131 + k * 977 + 5);
    g.position.copy(org).sub(this.mer); this.arazi(k, s0, org, p, y); this.ray(k, s0, org, p, y); g.add(ag(y)); g.children[0].govde.castShadow = false; p.kol.push(...this.tasi(y.kol, org));
    // duraklar
    const S = Math.round((s0 + 50) / ARALIK) * ARALIK; for (const m of [S]) { if (Math.floor((m - 50) / PAR) === k || Math.floor(m / PAR) === k) { if (m === 0 && Math.floor((m - 50) / PAR) === k) this.yapi(p, g, 0, y => { const B = {}; istasyon(y, B); return B; }, 'ist0'); if (m > 0 && m < SON && Math.floor((m - 50) / PAR) === k) this.siginakKur(p, g, m); } }
    if (k === 0 || (k > 3 && k % 10 === 5 && bolgeNo(s0) < 3)) this.ciftlik(p, g, k, r); if (!p.durak) { const j = k % (ARALIK / PAR); if (k >= 0 && (j === 1 || j === 4 || j === 6)) this.kulubeKur(p, g, k, r); this.dogaSec(p, k, s0, r); } else this.dogaSec(p, k, s0, r);
    this.yabani(p, k, r); this.direkler(p, s0, org, g); this.g.add(g); this.P.set(k, p); this.yeniParca?.(k, p);
  }
  tasi(L, o) { for (const k of L) { k.x += o.x; k.y += o.y; k.z += o.z; } return L; }
  // sabit çerçeveli yapı: s konumunda, x = raya göre sağ
  yapi(p, g, s, f, ad, u = 0, ry = 0, dy) {
    const n = yer(s, u), h = dy ?? (nokta(s).y + ZEMIN), y = new Yap(); y.it(n.x - p.o.x, h, n.z - p.o.z, n.yaw + ry); const M = y.M.clone(), B = f(y) || {}; y.cek(); const a = ag(y); g.add(a); p.kol.push(...this.tasi(y.kol, p.o));
    const d = v => new THREE.Vector3(...v).applyMatrix4(M).add(p.o); for (const q of B.isik || []) if (q) p.isik.push({ p: d(q), g: 1 }); if (B.ates) p.isik.push({ p: d(B.ates), g: 1.6, ates: 1 });
    if (B.telgraf) p.etk.push({ id: 'telgraf' + s, tip: 'telgraf', s, p: d(B.telgraf), r: 1.1 }); if (B.sandik) p.etk.push({ id: 'sandik' + s, tip: 'sandik', s, p: d(B.sandik).setY(d(B.sandik).y + .9), r: 1 }); if (B.kol) p.etk.push({ id: 'kol' + s, tip: 'kapikol', s, p: d(B.kol).setY(d(B.kol).y + 1.25), r: .9 });
    for (const [t, x, y, z] of B.etk || []) p.etk.push({ id: t + s, tip: t, s, p: d([x, y, z]) }); for (const [t, ...q] of B.esya || []) p.esya.push([t, d(q)]); B.d = d; B.M = M; return B;
  }
  // ---- köy: her karede bir bina kurulur, takılma olmaz ----
  koyKur(K) {
    const o = nokta(K.s), t = { g: new THREE.Group(), o: new THREE.Vector3(o.x, 0, o.z), kol: [], isik: [], etk: [], esya: [], canli: [], bin: [], q: [], K }, pl = koyPlan(K, tohum), Z = (s, u) => nokta(s).y + zemin(s, u); t.g.position.copy(t.o).sub(this.mer); this.g.add(t.g); this.Koy.set(K.no, t);
    const topla = (B, s, u, r) => { const n = yer(s, u); t.bin.push({ kol: t.kol.splice(0), x: n.x, z: n.z, r, ...B }); }; let dn = 0;
    pl.L.forEach((q, i) => t.q.push(() => {
      const s = K.s + q.s, u = K.yn * q.u, r = rast(tohum * 13 + K.no * 71 + i * 7), B = this.yapi(t, t.g, s, y => { const B = {}; BINA[q.b](y, B, r, K.no); return B; }, 'koy', u, -K.yn * Math.PI / 2 + q.ry, Math.max(Z(s - 4, u), Z(s + 4, u), Z(s, u + 4), Z(s, u - 4)) + .1), yw = nokta(s).yaw - K.yn * Math.PI / 2 + q.ry; topla({ ic: B.ic, c: Math.cos(yw), s: Math.sin(yw), w: B.ic.w, d: B.ic.d, kx: B.ic.kx }, s, u, 10.5);
      for (const [x, a, z, ry, tur] of B.dolap || []) { const no = (K.no >> 1) * 1e5 + K.no * 100 + dn++, c = new THREE.Group(), m = new THREE.Mesh(this.cekG[tur], mal), h = tur === 'sandik' ? .31 : 0; c.applyMatrix4(B.M); m.castShadow = true; m.position.set(x, a + h, z).add(new THREE.Vector3(0, 0, tur === 'sandik' ? -.3 : 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry)); m.rotation.y = ry; c.add(m); t.g.add(c); const on = .3, D3 = (e, b) => B.d([x + Math.sin(ry) * e, a + b, z + Math.cos(ry) * e]); t.etk.push({ id: 'd' + no, tip: 'dolap', no, p: D3(on, tur === 'sandik' ? .4 : .6), cik: D3(.62, .5), m, tur, ry, z0: m.position.clone(), a: 0 }); }
      if (B.kasa) { const y = new Yap(); y.kutu(.72, 0, 0, 1.44, 1.6, .14, 0x4b555e, D.metal); y.kutu(.72, .1, .06, 1.2, 1.4, .06, 0x39424a, D.metal); y.sil(.62, .8, .09, .2, .05, R.sari, D.metal, { eks: 'z', n: 14, rx: 0 }); for (let i = 0; i < 4; i++) { const e = i * Math.PI / 4; y.cubuk([.62 - Math.cos(e) * .24, .8 - Math.sin(e) * .24, .16], [.62 + Math.cos(e) * .24, .8 + Math.sin(e) * .24, .16], .035, R.sari, D.metal); } y.kutu(1.12, .85, .1, .24, .32, .04, 0x1b2024, D.metal); for (let i = 0; i < 9; i++) y.kutu(1.05 + (i % 3) * .07, .89 + (i / 3 | 0) * .09, .13, .045, .055, .015, R.krem, 0); y.kutu(.06, .25, .06, .1, .24, .1, R.sari, D.metal); y.kutu(.06, 1.1, .06, .1, .24, .1, R.sari, D.metal); const m = ag(y), c = new THREE.Group(); c.applyMatrix4(B.M); const [x, a, z] = B.kasa; m.position.set(x - .72, a + .15, z + .52); c.add(m); t.g.add(c); t.etk.push({ id: 'kasa' + K.no, tip: 'kasa', no: K.no, p: B.d([x + .3, a + 1.1, z + .7]), cik: B.d([x, a + .1, z + 1.15]), dis: B.d([-2.6, .3, 7.4]), m, a: 0 }); t.kasaP = B.d([x, a, z]); }
      for (const [tp, x, z] of B.canli || []) t.canli.push([tp || pl.tur(), B.d([x, .3, z]), { koy: K.no }]); this.yeniParca?.('koy' + K.no + '_' + i, { esya: t.esya.splice(0), canli: t.canli.splice(0) });
    }));
    pl.S.forEach(([ad, ds, u0, ry], i) => { const f = () => { const s = K.s + ds, u = K.yn * u0, r = rast(tohum + K.no * 37 + i); this.yapi(t, t.g, s, y => { SOKAK[ad](y, r, KOY_AD[K.no]); return ad === 'fener' ? { isik: [[.6, 2.6, 0]] } : {}; }, 'sokak', u, ad === 'levha' ? K.yn * -ry : -K.yn * Math.PI / 2 + ry, Z(s, u)); topla({}, s, u, ad === 'mezarlik' ? 8 : 3.5); }; if (i % 3 && t.q.son) { const g = t.q.son; t.q[t.q.length - 1] = t.q.son = () => { g(); f(); }; } else t.q.push(t.q.son = f); });
    t.q.push(() => { for (const [tp, ds, u] of pl.C) { const n = yer(K.s + ds, K.yn * u); if (this.bina(n.x, n.z)) continue; t.canli.push([tp, new THREE.Vector3(n.x, n.ry + zemin(K.s + ds, K.yn * u) + .1, n.z), { koy: K.no }]); } this.yeniParca?.('koy' + K.no, { esya: [], canli: t.canli.splice(0) }); t.bitti = 1; });
  }
  koySil(n) { const t = this.Koy.get(n); t.g.traverse(o => o.geometry && !o.geometry.ortak && o.geometry.dispose()); this.g.remove(t.g); this.Koy.delete(n); }
  // bu nokta hangi binanın içinde
  bina(x, z) { for (const t of this.Koy.values()) for (const b of t.bin) { if (!b.ic) continue; const dx = x - b.x, dz = z - b.z; if (dx * dx + dz * dz > 90) continue; if (Math.abs(dx * b.c - dz * b.s) < b.w && Math.abs(dx * b.s + dz * b.c) < b.d) return b; } return null; }
  // açılan dolap ve kasalar
  acilan(S, dt) { for (const t of this.Koy.values()) for (const e of t.etk) { if (!e.m) continue; const h = e.tip === 'kasa' ? S.kasaAcik[e.no] : S.arandi[e.no]; const v = h ? 1 : 0; if (Math.abs(e.a - v) < .002) continue; e.a = lerp(e.a, v, 1 - Math.exp(-dt * 7)); if (e.tip === 'kasa') e.m.rotation.y = -e.a * 1.9; else if (e.tur === 'sandik') e.m.rotation.set(-e.a * 1.5, e.ry, 0, 'YXZ'); else e.m.position.set(e.z0.x + Math.sin(e.ry) * e.a * .24, e.z0.y, e.z0.z + Math.cos(e.ry) * e.a * .24); } }
  // yaban atları, her 10 km'nin lanetli atı ve tek boynuzlu at
  yabani(p, k, r) {
    const s0 = k * PAR, leg = Math.floor(k / 10), j = ((k % 10) + 10) % 10; p.canli = []; if (k < 1 || s0 > SON - 300) return; const q = rast(tohum * 53 + leg * 911), d = dereAt(s0), koy = (tip, s, u, o) => { const n = yer(s, u); p.canli.push([tip, new THREE.Vector3(n.x, n.ry + zemin(s, u) + .1, n.z), o]); }, y1 = q() < .5 ? -1 : 1, y2 = q() < .5 ? -1 : 1, tk = q();
    const so = d.s > leg * ARALIK + 480 ? d.s - d.w - 42 : d.s + d.w + 42; if (Math.floor(so / PAR) === k) koy('ozel', so, y1 * 27, { bolge: bolgeNo(s0) }); const st = leg * ARALIK + 866; if (Math.floor(st / PAR) === k && (leg === 0 || tk < .3)) koy('tek', st, y2 * 40);
    if ((j === 1 && (leg === 0 || r() < .6)) || ((j === 5 || j === 9) && r() < .3)) { const n = 2 + (r() * 2 | 0), u = (r() < .5 ? -1 : 1) * (34 + r() * 14), s = s0 + 30 + r() * 30; if (Math.abs(s - dereAt(s).s) > dereAt(s).w + 14) for (let i = 0; i < n; i++) koy('at', s + i * 4, u + (r() - .5) * 8); } if (p.kulube && r() < .7) koy(r() < .8 ? 'zombi' : 'kosan', p.kulube[0] + 4, p.kulube[1] * .75);
  }
  siginakKur(p, g, s) {
    const no = s / KM, B = this.yapi(p, g, s, y => { const B = {}; siginak(y, B, no, SIG_AD[no / 10 - 1]); return B; }); p.durak = s;
    // kapılar: iki kanat, kendi çarpışma kutusuyla
    for (const [ad, z] of [['giris', SIGINAK.on], ['cikis', SIGINAK.arka]]) {
      const q = { par: Math.floor((s - 50) / PAR), ad, s: s - z, a: 0, kanat: [], kol: [] };
      for (const i of [-1, 1]) { const y = new Yap(); kapiKanat(y, i); const m = ag(y), c = new THREE.Group(); c.applyMatrix4(B.M); const e = new THREE.Group(); e.position.set(i * 3.6, 0, z); e.add(m); c.add(e); g.add(c); q.kanat.push([e, i]); }
      const b = B.d([0, 2, z]), n = nokta(s), e = { x: b.x, y: b.y, z: b.z, hx: 3.6, hy: 3, hz: .25, c: Math.cos(n.yaw), s: Math.sin(n.yaw), yaw: n.yaw }; q.kol.push(e); p.kol.push(e); this.kapilar.set(ad + no, q);
    }
    // açılan kömür sandığı kapağı ve çıkış kolu
    const y = new Yap(); y.kutu(-.55, 0, 0, 1.12, .12, 1.72, R.koyuDemir, D.metal); y.kutu(-.55, .1, 0, .9, .06, 1.3, R.demir, D.metal); const k = ag(y), c = new THREE.Group(); c.applyMatrix4(B.M); k.position.set(B.sandik[0] + .55, B.sandik[1] + .78, B.sandik[2]); c.add(k); const y2 = new Yap(); y2.kutu(0, 0, 0, .09, 1, .09, R.demir, D.metal); y2.kutu(0, .92, 0, .14, .26, .14, R.kizil, D.duz); const l = ag(y2); l.position.set(B.kol[0], .85, B.kol[2]); c.add(l); g.add(c); p.kapak = k; p.cikisKol = l;
    p.sandikYer = [B.d([6.75, 1.74, -8.65]), B.d([6.75, 1.74, -7.75]), B.d([6.2, 1.74, -8.2])];
  }
  kulubeKur(p, g, k, r) { const s = k * PAR + 30 + r() * 40, d = dereAt(s); if (Math.abs(s - d.s) < d.w + 14) return; const yn = r() < .5 ? -1 : 1, u = yn * (13 + r() * 9), h = nokta(s).y + zemin(s, u) - .1; p.kulube = [s, u]; this.yapi(p, g, s, y => { const B = {}; kulube(y, B, tohum * 7 + k); y.kutu(0, -2.4, 0, 6.6, 2.42, 5.6, R.tas, D.tas, { k: 1 }); return B; }, 'kul' + k, u, -yn * Math.PI / 2 + (r() - .5) * .5, h + .05); }
  // çiftlik: ahır, sürülmüş tarla, mısır, korkuluk, rüzgâr değirmeni, araba, çit
  ciftlik(p, g, k, r) {
    const s = k * PAR + (k ? 50 : 62), yn = k ? (r() < .5 ? -1 : 1) : -1, u0 = yn * (k ? 34 : 33), d = dereAt(s); if (Math.abs(s - d.s) < d.w + 42) return; p.cift = [s, u0]; const Z = (q, u) => nokta(q).y + zemin(q, u), B0 = (q, u, f, ry, dy = 0) => this.yapi(p, g, q, f, 'cf', u, ry, Z(q, u) + dy);
    B0(s - 23, u0 + yn * 2, y => { y.kutu(0, -2.6, 0, 7.4, 2.62, 9.4, R.tas, D.tas, { k: 1 }); ahir(y); }, -yn * Math.PI / 2, .06); const B = B0(s + 24, u0 - yn * 3, y => { const B = {}; degirmen(y, B); return B; }, r() * 6); const yc = new Yap(); carkGeo(yc); const c = ag(yc), kap = new THREE.Group(); kap.applyMatrix4(B.M); c.position.set(...B.cark); kap.add(c); g.add(kap); (p.cark ??= []).push(c);
    B0(s - 12, u0 - yn * 11, y => araba(y, 0), .6 * yn); B0(s - 14, u0 - yn * 6, y => { saman(y, 0, 0, 0, .3); saman(y, .3, 0, 1.2, .1); saman(y, .1, .62, .6, .5); }, .4);
    // tarla: karık (kabarık toprak sırası) + mısır. arazi eğimine oturur
    const y = new Yap(), a = {}, b = {}, w = 15, L = 30, o = p.o; for (let i = 0; i <= w; i++) { const u = u0 + (i - w / 2) * 1.15; for (let q = 0; q < L; q += 3) { const A = s - 14 + q, F = A + 3; yer(A, u, a); yer(F, u, b); y.cubuk([a.x - o.x, a.ry + zemin(A, u) + .02, a.z - o.z], [b.x - o.x, b.ry + zemin(F, u) + .02, b.z - o.z], .34, 0x7a5236, D.toprak, { w: .8, dar: .3, darz: 1, alt: 0, ust: 0x8d6242 }); }
      for (let q = .4; q < L - 11 * (i % 3 === 0) - (i > w - 5 ? 12 : 0); q += .95) { if (r() < .13) continue; const A = s - 14 + q; yer(A, u + (r() - .5) * .2, a); p.doga.push(['misir', a.x, a.ry + zemin(A, u) + .12, a.z, r() * 6.28, .72 + r() * .36, [0xffffff, 0xf2e6b0, 0xd9d49a, 0xe8d08a][r() * 4 | 0]]); } }
    // çevre çiti
    const H = w * .575 + 1.3, P = (q, e) => { yer(q, e, a); return [a.x - o.x, a.ry + zemin(q, e), a.z - o.z]; }, dz = (q0, u0_, q1, u1) => { const n = Math.round(Math.hypot(q1 - q0, u1 - u0_) / 2.4); let on = null; for (let i = 0; i <= n; i++) { const f = i / n, v = P(lerp(q0, q1, f), lerp(u0_, u1, f)); y.kutu(v[0], v[1] - .3, v[2], .15, 1.45, .15, R.koyu, D.tahta); if (on && r() > .08) { const kir = r() < .12 ? -.45 : 0; for (const h of [.42, .88]) y.cubuk([on[0], on[1] + h, on[2]], [v[0], v[1] + h + (h > .5 ? kir : 0), v[2]], .1, h > .5 ? R.tahta : R.tahta2, D.tahta, { w: .05 }); } on = v; } }; dz(s - 15.5, u0 - H, s + 17.5, u0 - H); dz(s + 17.5, u0 - H, s + 17.5, u0 + H); dz(s + 17.5, u0 + H, s - 15.5, u0 + H); dz(s - 15.5, u0 + H, s - 15.5, u0 + 2); dz(s - 15.5, u0 - 2, s - 15.5, u0 - H);
    g.add(ag(y)); B0(s + 9, u0 + yn * 4.6, y => korkuluk(y), yn * -1.2, .1);
  }
  arazi(k, s0, org, p, y) {
    const n = PAR / DS, m = KOL.length, X = [], W = [], b = BOLGE[bolgeNo(s0 + 50)], q = {}, c1 = new THREE.Color(b.kum), c2 = new THREE.Color(b.kum2), c3 = new THREE.Color(b.kaya), c4 = new THREE.Color(b.kaya2), c = new THREE.Color();
    for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) { const s = s0 + i * DS; yer(s, KOL[j], q); X.push(new THREE.Vector3(q.x - org.x, q.ry + hamY(s, KOL[j]), q.z - org.z)); }
    const a = new THREE.Vector3(), e = new THREE.Vector3(), N = new THREE.Vector3(), mo = ((s0 % 500) + 500) % 500, d = dereAt(s0 + 50);
    for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) for (const T of [[0, 1, 3], [0, 3, 2]]) {
      const K = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]], L = (T[1] === 1 ? [0, 3, 1] : [0, 2, 3]).map(z => K[z]); const v = L.map(([i, j]) => X[i * m + j]); a.subVectors(v[1], v[0]); e.subVectors(v[2], v[0]); N.crossVectors(a, e).normalize();
      const s = s0 + (i + .5) * DS, u = (KOL[j] + KOL[j + 1]) / 2, t = gur(s / 21 + 7, u / 21), dik = yum((.86 - N.y) / .22); c.copy(c1).lerp(c2, t).lerp(gur(s / 5, u / 5) > .5 ? c3 : c4, Math.max(dik, Math.abs(u) > 120 ? .35 : 0)); const der = Math.abs(s - d.s) < d.w * .7 && Math.abs(u) < 200 ? .82 : 1, f = der * (.95 + .1 * gur(s * 3.1, u * 2.7));
      for (let z = 0; z < 3; z++) { y.p.push(v[z].x, v[z].y, v[z].z); y.n.push(N.x, N.y, N.z); y.c.push(c.r * f, c.g * f, c.b * f); y.d.push(mo + (L[z][0]) * DS, KOL[L[z][1]]); y.t.push(D.toprak); y.e.push(9, 9, 9, 9); }
    }
  }
  // balast, travers, ray, köprü ve kilometre tabelaları
  ray(k, s0, org, p, y) {
    const a = {}, b = {}, d = dereAt(s0 + 50), kop = s => Math.abs(s - d.s) < d.w + 1.5; if (s0 > SON) return;
    const par = (s, L, u, h, w, H, r, t, o) => { yer(s, u, a); yer(s + L, u, b); y.cubuk([a.x - org.x, a.ry + h, a.z - org.z], [b.x - org.x, b.ry + h, b.z - org.z], H, r, t, { w, alt: 0, ...o }); };
    for (let s = s0; s < s0 + PAR - .01; s += DS) {
      for (const u of [-.76, .76]) { par(s - .02, DS + .04, u, -.075, .09, .15, 0xa9b0b6, D.metal, { ust: 0xd7dce0 }); par(s - .02, DS + .04, u, -.16, .2, .04, 0x7a4a30, D.metal); }
      if (!kop(s + DS / 2)) par(s - .02, DS + .04, 0, -.45, 4.1, .4, 0x8f8375, D.komur, { dar: .72, darz: 1 });
    }
    for (let i = 0; i < PAR / .72; i++) { const s = s0 + (i + .5) * .72; if (s > s0 + PAR) break; nokta(s, a); y.kutu(a.x - org.x, a.y - .3, a.z - org.z, 2.5 + (i % 7 === 3 ? .3 : 0), .16, .26, i % 5 ? 0x6b4a35 : 0x7d583f, D.tahta, { ry: a.yaw + ((i * 37 % 11) - 5) * .006, alt: 0 }); }
    // zemin ray üstünde yürünsün: köprü tabliyesi çarpışması
    if (Math.floor(d.s / PAR) === k || (d.s - d.w - 4 < s0 + PAR && d.s + d.w + 4 > s0)) {
      const A = Math.max(s0, d.s - d.w - 4), Z = Math.min(s0 + PAR, d.s + d.w + 4); for (let s = A; s < Z; s += 4) { const L = Math.min(4, Z - s); nokta(s + L / 2, a); y.engel(a.x - org.x, a.y - .55, a.z - org.z, 3.7, .45, L + .1, a.yaw); for (const u of [-1.45, 1.45]) par(s, L, u, -.45, .34, .5, R.koyu, D.tahta); for (const u of [-1.85, 1.85]) { par(s, L, u, .75, .12, .14, R.tahta, D.tahta); yer(s, u, b); y.kutu(b.x - org.x, b.ry - .5, b.z - org.z, .14, 1.3, .14, R.tahta2, D.tahta, { ry: a.yaw }); } }
      for (let s = d.s - d.w + 1; s < d.s + d.w; s += 5.2) { if (s < s0 || s >= s0 + PAR) continue; nokta(s, a); const h = -.7 - hamY(s, 0) + 1; if (h < 1.4) continue; y.it(a.x - org.x, a.y - .7 - h, a.z - org.z, a.yaw); for (const i of [-1, 1]) { y.kutu(i * 1.35, 0, 0, .34, h, .34, R.koyu, D.tahta, { rz: i * .09, k: 1 }); y.kutu(i * .5, 0, 0, .3, h, .3, R.koyu, D.tahta); } y.kutu(0, h - .3, 0, 4, .32, .4, R.tahta2, D.tahta); for (let q = .8; q < h - 1.5; q += 2.6) y.kutu(0, q, .2, 3.6, .2, .14, R.tahta2, D.tahta, { rz: (q * 10 | 0) % 2 ? .5 : -.5 }); y.cek(); }
    }
    // km tabelası
    const km = Math.round(s0 / KM); if (km > 0 && km % 10 && km < 150) { yer(s0 + .5, 3.6, a); if (!kop(s0)) { y.it(a.x - org.x, a.ry + zemin(s0 + .5, 3.6), a.z - org.z, a.yaw + .25); y.kutu(0, -.3, 0, .14, 1.9, .14, R.tahta2, D.tahta); y.kutu(0, 1.15, .1, 1.05, .72, .08, R.krem, D.tahta); y.yazi('' + km, 0, 1.52, .145, .62, R.koyu); y.cek(); } }
    // sığınak yaklaşma levhası
    const S = Math.ceil((s0 + 1) / ARALIK) * ARALIK, u = S - 250; if (S < SON && u >= s0 && u < s0 + PAR) { yer(u, 5.4, a); y.it(a.x - org.x, a.ry + zemin(u, 5.4), a.z - org.z, a.yaw + .3); for (const i of [-1.3, 1.3]) y.kutu(i, -.4, 0, .18, 3.3, .18, R.tahta2, D.tahta, { k: 1 }); y.kutu(0, 1.5, .1, 3.3, 1.3, .1, R.kizil, D.tahta); y.yazi(SIG_AD[S / ARALIK - 1].toUpperCase(), 0, 2.46, .16, .52, R.beyaz, { en: 3 }); y.yazi('2.5 KM →', 0, 1.88, .16, .44, R.krem); y.cek(); }
  }
  direkler(p, s0, org, g) {
    if (s0 < -100 || s0 >= SON) return; const a = {}, y = new Yap(), u = -8.2; p.direk = [];
    for (let i = 0; i < 2; i++) { const s = s0 + 25 + i * 50, S = Math.round(s / ARALIK) * ARALIK, q = this.direkYer(s); p.direk.push(q); for (const k of this.direkKol) p.kol.push({ ...k, x: q.x, y: q.y + k.y, z: q.z, c: 1, s: 0, yaw: 0 }); const n = this.direkYer(s + 50), v = w => [w.x - org.x, w.y, w.z - org.z];
      for (const [tx, ty] of TEL) { const A = v(q), B = v(n), ca = Math.cos(q.yaw), sa = Math.sin(q.yaw), cb = Math.cos(n.yaw), sb = Math.sin(n.yaw); A[0] += tx * ca; A[2] -= tx * sa; B[0] += tx * cb; B[2] -= tx * sb; A[1] += ty; B[1] += ty; let e = A; for (let t = 1; t <= 6; t++) { const f = t / 6, z = [lerp(A[0], B[0], f), lerp(A[1], B[1], f) - 1.5 * 4 * f * (1 - f), lerp(A[2], B[2], f)]; y.cubuk(e, z, .035, 0x22252a, 0, { alt: 0 }); e = z; } } }
    const t = ag(y, false); g.add(t);
  }
  direkYer(s) { const S = Math.round(s / ARALIK) * ARALIK, d = Math.abs(s - S), u = S > 0 && d < 80 ? -27 - 1.5 : -8.6, a = yer(s, u); return { x: a.x, y: a.ry + zemin(s, u), z: a.z, yaw: a.yaw }; }
  dogaSec(p, k, s0, r) {
    const b = bolgeNo(s0), a = {}, B = BOLGE[b], kay = [B.kaya, B.kaya2], d = dereAt(s0 + 50), ekle = (t, s, u, o, rk) => { yer(s, u, a); p.doga.push([t, a.x, a.ry + zemin(s, u), a.z, r() * 6.28, o, rk]); if (this.doga[t].kol.length) for (const q of this.doga[t].kol) p.kol.push({ ...q, x: a.x, z: a.z, y: a.ry + zemin(s, u) + q.y * o, hx: q.hx * o * .85, hy: q.hy * o, hz: q.hz * o * .85, c: 1, s: 0, yaw: 0 }); };
    const bos = (s, u, m) => { if (Math.abs(u) < 5 + m) return false; const S = Math.round(s / ARALIK) * ARALIK; if (Math.abs(s - S) < 54 + m && Math.abs(u) < 27 + m) return false; if (Math.abs(u + 8.6) < 1.2 + m && Math.abs(u) < 12) return false; if (s > 0) { const K = koyAt(s), v = u * K.yn; if (Math.abs(s - K.s) < 60 + m && v > 6 - m && v < 60 + m) return false; } if (p.cift && Math.abs(s - p.cift[0]) < 31 + m && Math.abs(u - p.cift[1]) < 15 + m) return false; if (p.kulube && Math.hypot(s - p.kulube[0], u - p.kulube[1]) < 7.5 + m) return false; if (Math.abs(s - d.s) < d.w + m && Math.abs(u) < 60) return false; return true; };
    const at = (t, n, m, en, bo, rk, uz = 1.6) => { for (let i = 0; i < n; i++) { const s = s0 + r() * PAR, u = (r() < .5 ? -1 : 1) * (6 + Math.pow(r(), uz) * en); if (bos(s, u, m)) ekle(t, s, u, bo[0] + r() * (bo[1] - bo[0]), rk ? rk[r() * rk.length | 0] : 0xffffff); } };
    if (b === 0) { at('kaktus1', 9, .6, 100, [.75, 1.35]); at('kaktus2', 7, .4, 60, [.7, 1.3]); at('cali', 34, .4, 110, [.7, 1.5], [0x9c9a52, 0xa88a4a, 0x7f8a4c]); at('ot', 130, 0, 46, [.7, 1.4], [0xc7ab5a, 0xb59a4e, 0xd6bb6e]); at('agac', 1.6 * r() + .6, .8, 60, [.8, 1.3]); at('kemik', r() < .5 ? 1 : 0, .5, 26, [.8, 1.2]); }
    else { at('cali', 40, .4, 110, [.7, 1.5], b === 1 ? [0x7f8a4c, 0x94904e] : b === 3 ? [0x46603a, 0x3b5233] : [0x6b625a, 0x574d47]); at('ot', 90, 0, 60, [.8, 1.6], b === 1 ? [0xbda85c, 0xa89a52] : b === 3 ? [0x5b7040, 0x4c6038] : [0x8a7a6a, 0x6d5f55]); at('agac', 6, .8, 90, [.8, 1.6]); }
    at('kaya1', 6, 1.4, 120, [.6, 1.6], kay); at('kaya2', 20, .5, 100, [.5, 1.6], kay); { const n = r() < .55 ? 1 : 2; for (let i = 0; i < n; i++) { const s = s0 + r() * PAR, u = (r() < .5 ? -1 : 1) * (55 + r() * 110), K = s > 0 && koyAt(s); if (!K || Math.abs(s - K.s) > 74 || u * K.yn < 0 || Math.abs(u) > 84) ekle('kaya3', s, u, .9 + r() * 1.5, kay[0]); } }
  }
  dogaKur() { // yakın parçaların doğasını toplu çizim listelerine yaz
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Vector3(0, 1, 0), s = V(), t = V(), c = new THREE.Color(), n = {}; for (const k in this.doga) n[k] = 0;
    const sm = this._sonS ?? 0, UZ = { ot: 200, misir: 200, cali: 230, kaktus2: 230, kaya2: 230 }; for (const [pk, p] of this.P) { const du = Math.max(pk * PAR - sm, sm - (pk + 1) * PAR, 0); for (const [k, x, y, z, a, o, rk] of p.doga) { if (UZ[k] && du > UZ[k] - PAR) continue; const m = this.doga[k].m; if (n[k] >= m.instanceMatrix.count || (k === 'misir' && this.az && (o * 1e4 | 0) % 2)) continue; M.compose(t.set(x - this.mer.x, y, z - this.mer.z), q.setFromAxisAngle(e, a), s.set(o, o, o)); m.setMatrixAt(n[k], M); m.setColorAt(n[k]++, c.setHex(rk)); } for (const d of p.direk || []) { const m = this.doga.direk.m; if (n.direk < 40) { M.compose(t.set(d.x - this.mer.x, d.y, d.z - this.mer.z), q.setFromAxisAngle(e, d.yaw), s.set(1, 1, 1)); m.setMatrixAt(n.direk++, M); } } }
    for (const k in this.doga) { const m = this.doga[k].m; m.count = n[k]; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
  // kapı durumlarını göster: 0 kapalı, 1 açık
  kapiGoster(S) { for (const [n, q] of this.kapilar) { const a = S.kapi[n] || 0; if (q.a !== a) { q.a = a; for (const [e, i] of q.kanat) e.rotation.y = i * a * 1.75 * (q.ad === 'giris' ? 1 : -1); q.kol[0].kapali = a > .5; } } }
}
