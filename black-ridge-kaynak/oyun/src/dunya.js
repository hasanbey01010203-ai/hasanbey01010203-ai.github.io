import {zirveYapi} from './zirve.js';
// Dünya: yerleşim yerleri, binalar, açık alan eşyaları
import * as THREE from 'three/webgpu';
import { Malzemeler } from './malzeme.js'; import { Depo } from './depo.js'; import { Bina, binaOku, kapilar } from './bina.js';
const C = (r, g, b) => new THREE.Color(r, g, b), PI = Math.PI;
// ad: [dosya, ek dönüş, malzemeler, renkler]
export const BINALAR = {
  ev1: ['evB1', 0, { DIS: 'kaplama4', IC1: 'siva', IC2: 'kagit', CATI: 'padavra' }, { DIS: C(.62, .66, .7) }],
  ev2: ['evA2', PI, { DIS: 'kaplama', IC1: 'boya', IC2: 'siva2', CATI: 'padavra' }, { DIS: C(1.1, 1, .9) }],
  ev3: ['evC1', PI, { DIS: 'kaplama5', IC1: 'siva2', IC2: 'siva', CATI: 'kiremit' }, { DIS: C(.62, .66, .6) }],
  ev4: ['evB2', PI, { DIS: 'kaplama2', IC1: 'kagit', IC2: 'boya', CATI: 'padavra' }, { DIS: C(1, .95, .9) }],
  ev5: ['evA1', PI, { DIS: 'kaplama3', IC1: 'siva', IC2: 'kagit', CATI: 'padavra' }, { DIS: C(.8, .78, .7) }],
  ev6: ['evC2', 0, { DIS: 'kaplama4', IC1: 'boya', IC2: 'siva', CATI: 'padavra' }, { DIS: C(.8, .72, .62) }],
  ev7: ['evB1', 0, { DIS: 'kaplama', IC1: 'siva2', IC2: 'siva', CATI: 'kiremit' }, { DIS: C(.9, .85, .8) }],
  ev8: ['evA2', 0, { DIS: 'kaplama5', IC1: 'siva', IC2: 'siva2', CATI: 'padavra' }, { DIS: C(.7, .6, .5) }],
  ev9: ['evC1', PI, { DIS: 'kaplama2', IC1: 'siva', IC2: 'boya', CATI: 'padavra' }, { DIS: C(.8, .85, .9) }],
  ev10: ['evB2', PI, { DIS: 'kaplama3', IC1: 'siva2', IC2: 'kagit', CATI: 'kiremit' }, { DIS: C(.6, .62, .6) }],
  ev11: ['evA1', 0, { DIS: 'kaplama4', IC1: 'kagit', IC2: 'siva', CATI: 'padavra' }, { DIS: C(.7, .7, .66) }],
  ev12: ['evC2', PI, { DIS: 'kaplama', IC1: 'siva2', IC2: 'kagit', CATI: 'padavra' }, { DIS: C(.85, .85, .85) }],
  dukkan: ['dukkan', PI, { IC1: 'siva' }, { IC1: C(.8, .85, .8) }],
  karakol: ['karakol', 0, { IC1: 'boya' }, { IC1: C(.9, 1, 1.05) }],
  benzin: ['benzin', PI, { IC1: 'siva2', POMPA: 'pasboya' }, { POMPA: C(1.1, .42, .34), kaplama3: C(1, .97, .88) }],
  hastane: ['hastane', PI, { IC1: 'boya', IC2: 'siva2' }, { IC1: C(.85, 1, .95), IC2: C(.85, .95, .9) }],
  kulubeA: ['kulube1', 0, { CATI: 'padavra' }, {}],
  kulubeB: ['kulube2', PI / 2, { CATI: 'padavra' }, {}],
  kulubeC: ['kulube3', 0, { CATI: 'padavra' }, {}],
  kulubeD: ['kulube4', 0, { CATI: 'padavra' }, {}],
  kule: ['kule', 0, {}, {}],
  kontrol: ['kontrol', 0, { CADIR: 'keten' }, { CADIR: C(.42, .5, .34) }],
  okulpark: ['okulpark', 0, {}, { pasboya: C(1, .75, .6) }],
  siginakA: ['siginakA', 0, {}, {}],
  siginakB: ['tesis', 0, {}, {}],
};
export class Dunya {
  constructor(G, A, Y, kal) { this.G = G; this.A = A; this.Y = Y; this.kal = kal; this.mal = new Malzemeler(Y, kal); this.depo = new Depo(Y, this.mal, kal); this.binalar = []; this.B = {}; this.fr = new THREE.Frustum(); this._m = new THREE.Matrix4(); G.S.add(this.depo.grup); }
  async kur(sec) {
    const L = Object.entries(BINALAR).filter(([k]) => !sec || sec.includes(k)), D = [...new Set(L.map(l => l[1][0]))]; this.mal.haritalar(D.length); await this.depo.liste('./esya/liste.json');
    const H = {}; const ad = new Set(['cam', 'kaplama3', 'ahsap', 'yesilmetal', 'pasboya', 'mavimetal', 'pas', 'kapi']); await Promise.all(D.map(async (d, k) => { const [h, im] = await Promise.all([binaOku('./bina/' + d + '.bin'), fetch('./bina/' + d + '.webp').then(r => r.blob()).then(createImageBitmap)]); H[d] = { h, k, o: this.mal.haritaYaz(k, im) }; for (const g of h.gr) ad.add(g[0]); }));
    for (const [, b] of L) for (const v of Object.values(b[2])) ad.add(v); await Promise.all([...ad].filter(a => !/^(DIS|IC\d|CATI|FAY|AYNA|POMPA|CADIR|cam)$/.test(a)).map(a => this.mal.hazirla(a))); kapilar(this.depo, this.mal);
    this.A.maskele(L.filter(([k]) => !/siginak|okulpark/.test(k)).map(([k]) => { const y = this.A.M.yer[k], b = H[BINALAR[k][0]].h.kut, r = y[5] + BINALAR[k][1], cx = (b[0] + b[3]) / 2, cz = (b[2] + b[5]) / 2, c = Math.cos(r), s = Math.sin(r); return [y[0] + cx * c + cz * s, y[2] - cx * s + cz * c, (b[3] - b[0]) / 2 + .3, (b[5] - b[2]) / 2 + .3, r]; }));
    for (const [k, [d, r, m, t]] of L) { const y = this.A.M.yer[k], b = new Bina(this, H[d].h, H[d].k, H[d].o, [y[0], y[1], y[2], y[5] + r], { mal: m, ton: t }); b.ad = k; zirveYapi(this.Y,b,d); this.binalar.push(b); this.B[k] = b; this.G.S.add(b.g); if (/siginak/.test(k)) this.A.delik.push({ x: y[0], z: y[2], r: y[5] + r, x0: -1.7, x1: 1.7, z0: -2.7, z1: .25 }); } this.A.delikYaz();
  }
  // gözün alıştığı ışık: içeride pozlama açılır
  goz(p) { for (const b of this.binalar) if (b.icinde(p, .3)) { const [g, l] = b.gok(p); return { b, g, l: l * Math.max(b.lam.r, b.lam.g, b.lam.b) }; } return { b: null, g: 1, l: 0 }; }
  guncelle(K) { this.fr.setFromProjectionMatrix(this._m.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse)); for (const b of this.binalar) b.guncelle(K, this.fr); this.depo.guncelle(K); }
}
