// Tren: model, vagon çerçeveleri (fizik.C) ve görünüş. Hareket hesabı sim.js'te; burada yalnız s'ye göre yerleşir.
// Vagon yereli: x sağ, -z ileri, y = 0 ray üstü. Döşeme y = 1.25
import * as THREE from 'three';
import { Yap, D } from './yap.js';
import { ag, mal } from './malzeme.js';
import { nokta, cl, lerp } from './yol.js';
import { R, fener } from './yapilar.js';
import { C } from './fizik.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), GOV = 0x2e3f47, KAB = 0xa3372a, PIR = 0xe0a83a, KRE = 0xecdcb2, YUK = 0x3f7060, YUK2 = 0x376353;
export const DOSEME = 1.25;
const VAGON = {
  lok: { boy: 11, b: 3.4, kur: lokomotif }, komur: { boy: 6.4, b: 1.9, kur: komurluk }, yuk: { boy: 11.4, b: 3.9, kur: yukVagon }
};
const BOSLUK = .5;
const mer = (y, x, a, z, w, h, d, n) => y.engel(x, a, z, w, h, d, 0, { mer: n });
function sase(y, L, r = R.koyuDemir) { y.kutu(0, .78, 0, 1.5, .34, L - .3, r, D.metal); y.kutu(0, 1.1, 0, 3.2, .15, L, R.tahta2, D.tahta, { k: 1, yon: 'x' }); for (const i of [-1, 1]) { y.kutu(i * 1.56, .96, 0, .12, .2, L, PIR, D.metal); } }
function koprucuk(y, z, i) { y.kutu(0, 1.12, z + i * .24, 1.5, .1, .56, R.demir, D.metal, { k: 1 }); }
function basamak(y, x, z, w = 1) { const i = Math.sign(x); for (const [h, e] of [[.02, .2], [.42, .14], [.82, .06]]) y.kutu(x + i * e, h, z, .3, .07, w, R.demir, D.metal); for (const q of [-1, 1]) y.kutu(x + i * .12, 0, z + q * w / 2, .07, 1.15, .07, R.demir, D.metal, { rz: -i * -.1 }); mer(y, x + i * .16, -.7, z, .5, 2.1, w + .1, [-i, 0]); }

function lokomotif(y, B) {
  sase(y, 11); y.kutu(0, .95, -.6, 1.9, .5, 8.6, R.koyuDemir, D.metal);
  // kazan
  y.sil(0, 2.2, -4.75, .82, 6.5, GOV, D.metal, { eks: 'z', n: 14 }); for (const z of [-4.2, -2.6, -1, .6]) y.sil(0, 2.2, z, .85, .14, PIR, D.metal, { eks: 'z', n: 14, kapak: 0 }); y.engel(0, 1.25, -1.55, 1.64, 1.8, 6.6);
  y.sil(0, 2.2, -5.35, .88, .62, 0x20282c, D.metal, { eks: 'z', n: 14 }); y.sil(0, 2.2, -5.43, .62, .1, 0x2b353a, D.metal, { eks: 'z', n: 14 }); y.sil(0, 2.2, -5.5, .14, .1, PIR, D.metal, { eks: 'z', n: 8 });
  y.sil(0, 2.95, -4.95, .25, .8, 0x20282c, D.metal, { n: 10 }); y.sil(0, 3.7, -4.95, .27, .55, 0x20282c, D.metal, { n: 10, r2: .52 }); y.sil(0, 4.25, -4.95, .55, .1, PIR, D.metal, { n: 10 }); B.baca = V(0, 4.45, -4.95);
  y.sil(0, 2.95, -2.9, .34, .42, PIR, D.metal, { n: 10 }); y.sil(0, 3.37, -2.9, .34, .2, PIR, D.metal, { n: 10, r2: .1 }); y.sil(0, 2.95, -.9, .38, .36, GOV, D.metal, { n: 10 }); y.sil(0, 3.31, -.9, .38, .2, PIR, D.metal, { n: 10, r2: .14 });
  y.kutu(0, 3, -1.85, .36, .12, .3, PIR, D.metal); y.kutu(0, 3.12, -1.85, .06, .34, .3, PIR, D.metal); y.sil(0, 3.12, -1.85, .15, .22, PIR, D.metal, { n: 8, r2: .07 }); y.sil(.25, 2.95, .35, .05, .42, PIR, D.metal, { n: 6 }); B.duduk = V(.25, 3.45, .35);
  // ön: ızgara, tampon, fener
  y.kutu(0, .74, -5.55, 2.9, .5, .22, KAB, D.duz); for (let i = -4; i <= 4; i++) y.cubuk([i * .14, .84, -5.6], [i * .34, .1, -6.35 + Math.abs(i) * .11], .1, KAB, D.duz); y.cubuk([-1.36, .1, -5.9], [0, .08, -6.38], .12, KAB); y.cubuk([1.36, .1, -5.9], [0, .08, -6.38], .12, KAB); y.engel(0, .1, -5.9, 2.7, 1, .7);
  y.kutu(0, 3.02, -5.4, .5, .12, .4, R.koyuDemir, D.metal); y.kutu(0, 3.12, -5.42, .52, .52, .5, PIR, D.metal); y.kutu(0, 3.18, -5.69, .4, .4, .05, 0xfff2c4, D.isik); B.far = V(0, 3.38, -5.75);
  // yan yürüyüş, silindir, borular
  for (const i of [-1, 1]) { y.kutu(i * 1.28, 1.25, -1.6, .62, .06, 7.2, R.demir, D.metal, { k: 1 }); y.kutu(i * 1.22, .55, -4.35, .5, .56, 1.1, GOV, D.metal); y.kutu(i * 1.22, .53, -4.35, .54, .6, .12, PIR, D.metal); y.cubuk([i * .86, 2.75, -4.6], [i * .86, 2.75, 1.6], .06, PIR, D.metal); y.kutu(i * 1.3, .62, 1.4, .42, .5, .9, KAB, D.duz); }
  // kabin
  const k0 = 1.85, k1 = 5.3, W = 1.62; for (const i of [-1, 1]) {
    y.kutu(i * W, 1.25, 2.95, .12, .98, 2.2, KAB, D.duz, { k: 1 }); y.kutu(i * W, 2.18, 2.95, .2, .08, 2.2, KRE, D.tahta); y.kutu(i * W, 3.3, 3.55, .12, .5, 3.4, KAB, D.duz, { k: 1 }); for (const z of [1.92, 4.05]) y.kutu(i * W, 2.2, z, .12, 1.12, .14, KAB, D.duz, { k: 1 }); y.kutu(i * W, 1.25, 5.18, .12, 2.1, .14, KAB, D.duz, { k: 1 });
    y.kutu(i * (W + .065), 1.42, 2.95, .02, .62, 1.7, PIR, D.duz); y.kutu(i * (W + .075), 1.48, 2.95, .02, .5, 1.58, KAB, D.duz); y.yazi('NIGHTHAWK', i * (W + .09), 1.73, 2.95, .4, KRE, { ry: i * Math.PI / 2, en: 1.45 }); y.kutu(i * (W + .06), 1.6, 4.1, .05, 1.5, .05, PIR, D.metal);
    basamak(y, i * 1.62, 4.62, .95);
  }
  // ön duvar: iki pencere boşluğu
  { const T = 0x9a6b42, z = k0 + .07; y.kutu(0, 1.25, z, 3.12, 1.13, .02, T, D.tahta); y.kutu(0, 3.38, z, 3.12, .4, .02, T, D.tahta); y.kutu(0, 2.41, z, 1.52, .95, .02, T, D.tahta); for (const i of [-1, 1]) { y.kutu(i * (W - .07), 1.25, 2.95, .02, .92, 2.16, T, D.tahta); y.kutu(i * (W - .07), 3.32, 3.55, .02, .46, 3.36, T, D.tahta); } y.kutu(0, 3.74, 3.55, 3.1, .05, 3.7, 0x7d5636, D.tahta, { yon: 'z' }); }
  y.kutu(0, 1.25, k0, 3.3, 1.16, .12, KAB, D.duz, { k: 1 }); y.kutu(0, 3.36, k0, 3.3, .44, .12, KAB, D.duz, { k: 1 }); y.kutu(0, 2.41, k0, 1.56, .95, .12, KAB, D.duz, { k: 1 }); for (const i of [-1, 1]) { y.kutu(i * 1.56, 2.41, k0, .12, .95, .12, KAB, D.duz); y.engel(i * 1.2, 2.41, k0, .8, .95, .08); }
  y.kutu(0, 3.8, 3.55, 3.66, .1, 3.9, GOV, D.oluk, { k: 1, yon: 'z' }); y.kutu(0, 3.9, 3.55, 2.3, .1, 3.9, GOV, D.oluk, { yon: 'z' }); y.kutu(0, 3.74, 5.45, 3.66, .12, .1, PIR, D.metal);
  // ocak ve göstergeler
  y.sil(0, 2.2, 1.9, .8, .1, 0x20282c, D.metal, { eks: 'z', n: 14 }); y.kutu(0, 1.34, 2, 1.16, .92, .2, 0x272f34, D.metal); y.kutu(0, 1.52, 2.1, .72, .52, .02, 0xff7a2a, D.isik); y.kutu(0, 1.46, 2.12, .84, .07, .08, R.demir, D.metal); y.kutu(0, 2.04, 2.12, .84, .07, .08, R.demir, D.metal); for (const i of [-1, 1]) y.kutu(i * .4, 1.5, 2.12, .07, .56, .08, R.demir, D.metal); B.ocak = V(0, 1.78, 2.12);
  for (const [x, a, r] of [[-.36, 2.72, .17], [.05, 2.8, .2], [-.36, 3.12, .13]]) { y.sil(x, a, 1.98, r + .03, .08, PIR, D.metal, { eks: 'z', n: 12 }); y.sil(x, a, 2.06, r, .015, R.beyaz, 0, { eks: 'z', n: 12 }); } for (const [x, q, r] of [[-.36, 2.72, .17], [.05, 2.8, .2], [-.36, 3.12, .13]]) { for (let i = 0; i <= 8; i++) { const e = 2.2 - i * .55, u = i % 2 ? .82 : .76; y.kutu(x - Math.sin(e) * r * u, q + Math.cos(e) * r * u - .012, 2.078, i % 2 ? .008 : .014, i % 2 ? .024 : .036, .004, i > 6 ? R.kizil : 0x2a2f33, 0, { rz: e }); } y.sil(x, q, 2.07, r * .1, .035, 0x2a2f33, 0, { eks: 'z', n: 8 }); } y.yazi('COAL', -.36, 2.655, 2.081, .036, 0x2a2f33); y.yazi('SPEED', .05, 2.72, 2.081, .04, 0x2a2f33); y.yazi('STEAM', -.36, 3.07, 2.081, .028, 0x2a2f33); for (let i = 0; i < 6; i++) y.kutu(-.3 + i * .12, 1.52, 2.115, .028, .5, .028, R.koyuDemir, D.metal); for (let i = 0; i < 9; i++) y.tas(-.3 + i * .075, 1.555, 2.112, .11, .1, .04, i % 3 ? 0x3a2a26 : 0xc2481f, D.komur, { t: i, dip: 1, det: 0 }); for (const [q, w] of [[-.18, .16], [.02, .2], [.2, .14]]) y.kutu(q, 1.6, 2.106, w, .3, .006, 0xffd25e, D.isik, { dar: .1, darz: 1 }); B.ibre = [V(-.36, 2.72, 2.09), V(.05, 2.8, 2.09)];
  y.cubuk([-.7, 2.4, 2], [-.7, 3.3, 2], .05, PIR, D.metal); y.cubuk([.36, 2.4, 2], [.36, 3.1, 2], .05, PIR, D.metal); y.kutu(-.62, 2.38, 2.04, .16, .06, .1, R.kizil); y.kutu(.36, 2.36, 2.04, .16, .06, .1, R.kizil);
  // sürücü yanı: kol yatakları, tabure, düdük ipi
  y.kutu(1.06, 1.25, 2.2, .3, .72, .34, R.demir, D.metal, { k: 1 }); y.kutu(1.06, 1.97, 2.2, .34, .06, .4, PIR, D.metal); y.kutu(.62, 1.25, 2.1, .2, .66, .24, R.demir, D.metal); y.kutu(1.22, 1.25, 3.5, .42, .5, .42, R.tahta2, D.tahta, { k: 1 }); y.kutu(1.22, 1.75, 3.5, .5, .08, .5, KAB, D.bez);
  y.kutu(.5, 3.12, 2.35, .025, .68, .025, R.ip, D.bez); y.kutu(.5, 3, 2.35, .07, .14, .07, R.kizil, D.duz); B.ip = V(.5, 3.08, 2.35); B.gaz = V(1.06, 2, 2.2); B.frenK = V(.62, 1.9, 2.1); B.surucu = V(1.02, 1.25, 2.98);
  fener(y, -1.15, 3.24, 3.2); B.isik = V(-1.1, 3.2, 3.2); B.fenerler = [V(-1.15, 3.4, 3.2)]; koprucuk(y, 5.5, 1);
  B.teker = [[-3.9, .4], [-1.75, .7], [-.1, .7], [1.55, .7], [4.1, .42]]; B.kol = [-1.75, -.1, 1.55];
}
function komurluk(y, B) {
  sase(y, 6.4); koprucuk(y, -3.2, -1); koprucuk(y, 3.2, 1); const r = KAB;
  // kömürlük: solda sandık, sağda geçit
  y.kutu(-1.55, 1.25, -.2, .1, 1.5, 5, r, D.duz, { k: 1 }); y.kutu(.5, 1.25, .05, .1, 1.5, 4.5, r, D.duz, { k: 1 }); y.kutu(-.52, 1.25, 2.3, 2.16, 1.5, .1, r, D.duz, { k: 1 }); y.kutu(-1.55, 2.75, -.2, .16, .08, 5.05, PIR, D.metal); y.kutu(.5, 2.75, .05, .16, .08, 4.55, PIR, D.metal); y.kutu(-.52, 2.75, 2.3, 2.2, .08, .16, PIR, D.metal);
  for (const i of [-1, 1]) y.kutu(-.52 + i * .78, 1.25, -2.2, .56, 1.1, .1, r, D.duz, { k: 1 }); y.kutu(-.52, 1.25, -2.2, 1.1, .3, .1, r, D.duz, { k: 1 }); y.yazi('9', -1.61, 2, -.2, 1.05, KRE, { ry: -Math.PI / 2 }); y.yazi('9', .56, 2, .3, .9, KRE, { ry: Math.PI / 2 });
  // geçidin korkuluğu
  y.kutu(1.58, 2.15, 0, .07, .07, 5.2, PIR, D.metal); y.kutu(1.58, 1.7, 0, .05, .05, 5.2, R.demir, D.metal); for (let i = -2; i <= 2; i++) y.kutu(1.58, 1.25, i * 1.29, .07, .95, .07, R.demir, D.metal); y.engel(1.6, 1.25, 0, .08, 1, 5.2); y.kutu(-1.58, 1.25, -2.95, .06, .9, .06, R.demir, D.metal);
  B.yigin = V(-.52, 1.27, .05); B.al = V(-.52, 1.85, -2.1); B.teker = [[-2.45, .42], [-1.25, .42], [1.25, .42], [2.45, .42]];
}
function yukVagon(y, B) {
  sase(y, 11.4); koprucuk(y, -5.7, -1); koprucuk(y, 5.7, 1); const h = 2.55, a = 1.25;
  for (const i of [-1, 1]) {
    for (const j of [-1, 1]) { y.kutu(i * 1.56, a, j * 4.7, .1, h, 1.8, YUK, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.56, a, j * 2.9, .1, 1.1, 1.8, YUK, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.56, a + 1.9, j * 2.9, .1, .65, 1.8, YUK, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.56, a + 1.1, j * 2.9, .18, .07, 1.8, KRE, D.tahta); y.engel(i * 1.56, a + 1.1, j * 2.9, .06, .8, 1.8); y.kutu(i * 1.56, a, j * 1.75, .12, h, .5, YUK, D.tahta, { k: 1, yon: 'y' }); for (const z of [1.55, 3.78, 5.55]) y.kutu(i * 1.63, a, j * z, .07, h, .14, YUK2, D.tahta, { yon: 'y' }); }
    y.kutu(i * 1.56, a + 2.2, 0, .1, .35, 3.1, YUK, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.68, a + 2.28, .9, .06, .1, 5.2, R.koyuDemir, D.metal); // sürgü kapı: açık duruyor
    y.it(i * 1.7, a + .02, 2.62); y.kutu(0, 0, 0, .07, 2.3, 2.2, 0x4c8472, D.tahta, { yon: 'y' }); y.kutu(i * .04, .2, 0, .05, .16, 2.1, KRE, D.tahta); y.kutu(i * .04, 1.95, 0, .05, .16, 2.1, KRE, D.tahta); y.cubuk([i * .045, .3, -1], [i * .045, 2, 1], .14, KRE, D.tahta, { w: .04 }); y.cek();
    basamak(y, i * 1.6, 0, 1.3); y.yazi('SAN ESPERANZA', i * 1.62, a + 1.55, -4.7, .26, KRE, { ry: i * Math.PI / 2, en: 1.6 }); y.yazi('LINE', i * 1.62, a + 1.2, -4.7, .26, KRE, { ry: i * Math.PI / 2 });
    // uç duvarlar
    y.kutu(-1.08, a, i * 5.62, .95, h, .1, YUK, D.tahta, { k: 1, yon: 'y' }); y.kutu(1.08, a, i * 5.62, .95, h, .1, YUK, D.tahta, { k: 1, yon: 'y' }); y.kutu(0, a + 2.2, i * 5.62, 1.3, .35, .1, YUK, D.tahta, { k: 1 }); for (const q of [-.66, .66]) y.kutu(q, a, i * 5.66, .1, 2.2, .14, KRE, D.tahta);
    // tavan: iki eğim, ortası yürüyüş tahtası
    y.kutu(i * .84, a + h - .02, 0, 1.76, .1, 11.8, 0x7e4a35, D.oluk, { rz: -i * .1, yon: 'z' });
    // çatı merdiveni (uçlarda)
    const x = -i * 1.18; for (let q = .5; q < 4.1; q += .36) y.kutu(x, q, i * 5.86, .5, .05, .05, R.demir, D.metal); for (const e of [-.27, .27]) y.kutu(x + e, .35, i * 5.86, .05, 3.95, .05, R.demir, D.metal); mer(y, x, .1, i * 5.95, .7, 4.35, .5, [0, -i]);
  }
  y.kutu(0, a + h + .1, 0, .7, .06, 11.6, R.acik, D.tahta, { yon: 'z' }); y.engel(0, a + h - .06, 0, 3.2, .2, 11.7);
  // içi: raflar, sıra, kancalar, fener, harita
  for (const q of [.55, 1.25]) { y.kutu(-1.24, a + q, -4.45, .52, .06, 2.1, R.acik, D.tahta, { k: 1 }); } for (const z of [-5.4, -3.45]) y.kutu(-1.24, a, z, .5, 1.5, .08, R.tahta2, D.tahta); y.kutu(1.22, a, -4.45, .5, .46, 2.1, R.tahta2, D.tahta, { k: 1 }); y.kutu(1.22, a + .46, -4.45, .54, .06, 2.14, R.acik, D.tahta); y.kutu(1.48, a + .95, -4.5, .03, .7, 1, R.krem, 0); y.kutu(1.46, a + 1.25, -4.5, .03, .04, .7, R.kizil, 0, { rx: .3 });
  fener(y, 0, a + 1.93, -2.4); fener(y, 0, a + 1.93, 2.4); B.fenerler = [V(0, a + 2.1, -2.4), V(0, a + 2.1, 2.4)]; B.isik = V(0, a + 1.75, 0); B.teker = [[-4.6, .42], [-3.2, .42], [3.2, .42], [4.6, .42]];
}

export class Tren {
  constructor(dunya) {
    this.D = dunya; this.V = []; this.aci = 0; const T = { };
    for (const r of [.4, .42, .7]) { const y = new Yap(); for (const i of [-1, 1]) { y.sil(i * .76 - .07, 0, 0, r, .14, r > .6 ? KAB : R.koyuDemir, D.metal, { eks: 'x', n: 14 }); y.sil(i * .76 + (i > 0 ? -.12 : .06), 0, 0, r + .06, .06, R.demir, D.metal, { eks: 'x', n: 14 }); y.sil(i * .84 - .04, 0, 0, r * .3, .08, r > .6 ? PIR : R.demir, D.metal, { eks: 'x', n: 8 }); if (r > .6) for (let q = 0; q < 3; q++) y.kutu(i * .84, -r * .84, 0, .03, r * 1.68, .1, 0xc75746, 0, { rx: q * Math.PI / 3 }); } y.sil(-.7, 0, 0, .07, 1.4, R.koyuDemir, D.metal, { eks: 'x', n: 6 }); T[r] = y.geo(); }
    for (const t of ['lok', 'komur', 'yuk']) this.ekle(t, T);
    const kolY = new Yap(); kolY.kutu(0, -.07, -.1, .06, .14, 3.6, 0xc9ced2, D.metal); const kg = kolY.geo(); this.kol = [-1, 1].map(i => { const m = new THREE.Mesh(kg, mal); m.castShadow = true; this.V[0].g.add(m); m.userData.i = i; return m; });
    // hareketli kollar ve ibreler
    const cubuk = (h, k) => { const y = new Yap(); y.kutu(0, 0, 0, .05, h, .05, R.demir, D.metal); y.kutu(0, h - .02, 0, .1, .16, .1, k, 0); return ag(y); }; const B = this.V[0].B; this.gazM = cubuk(.46, R.kizil); this.gazM.position.copy(B.gaz); this.frenM = cubuk(.42, PIR); this.frenM.position.copy(B.frenK); this.V[0].g.add(this.gazM, this.frenM);
    this.ibre = B.ibre.map((p, i) => { const y = new Yap(); y.kutu(0, -.02, 0, .018, i ? .18 : .15, .01, R.kizil); const m = new THREE.Mesh(y.geo(), mal); m.position.copy(p); this.V[0].g.add(m); return m; });
    { const y = new Yap(), k = this.V[1].B; y.kutu(0, 0, 0, 1.96, 1.2, 4.3, R.komur, D.komur, { dar: .7, darz: .82, alt: 0 }); for (let i = 0; i < 14; i++) y.kutu(-.7 + (i * 37 % 14) / 10, 1.1, -1.6 + (i * 53 % 32) / 10, .3, .22, .3, 0x33343c, D.komur, { ry: i, rx: i * .7 }); this.yigin = new THREE.Mesh(y.geo(), mal); this.yigin.position.copy(k.yigin); this.V[1].g.add(this.yigin); this.yiginK = { x: -.52, y: 1.3, z: .05, hx: .95, hy: .05, hz: 2.1, c: 1, s: 0, yaw: 0 }; this.V[1].C.kol.push(this.yiginK); }
    // ışıklar
    this.far = new THREE.SpotLight(0xffe2ae, 0, 95, .5, .7, 1.1); this.far.position.copy(B.far); this.far.target.position.set(0, .4, -40); this.V[0].g.add(this.far, this.far.target); this.ates = new THREE.PointLight(0xff7a30, 4, 7, 1.6); this.ates.position.copy(B.ocak).add(V(0, .2, .6)); this.V[0].g.add(this.ates);
  }
  ekle(t, T) { const v = VAGON[t], y = new Yap(), B = {}; v.kur(y, B); const g = ag(y), i = this.V.length; this.D.g.add(g); const c = { M: new THREE.Matrix4(), Mi: new THREE.Matrix4(), yaw: 0, v: V(), kol: y.kol, boy: v.boy, x: 0, y: 0, z: 0 }; C[i] = c; const on = this.V.length ? this.V[i - 1].on + this.V[i - 1].t.boy / 2 + BOSLUK + v.boy / 2 : v.boy / 2 + .8; this.V.push({ t: v, ad: t, g, B, C: c, on, tk: B.teker.map(([z, r]) => { const m = new THREE.Mesh(T[r], mal); m.castShadow = true; m.position.set(0, r, z); g.add(m); m.userData.r = r; return m; }) }); this.boy = on + v.boy / 2; }
  // T: sim durumu. trenin önü s
  guncelle(T, dt, t) {
    const a = {}, b = {}, e = new THREE.Euler(), q = new THREE.Quaternion(), p = V(), bir = V(1, 1, 1), hz = cl(Math.abs(T.v) / 8);
    for (let i = 0; i < this.V.length; i++) { const v = this.V[i], c = v.C, s = T.s - v.on; nokta(s + v.t.b, a); nokta(s - v.t.b, b); const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z, L = Math.hypot(dx, dz), yaw = Math.atan2(-dx, -dz), sal = Math.sin(s * .42 + i) * .0035 * hz + Math.sin(s * .17 + i * 2) * .003 * hz; p.set((a.x + b.x) / 2, (a.y + b.y) / 2 + Math.abs(Math.sin(s * .26 + i)) * .008 * hz, (a.z + b.z) / 2); e.set(Math.atan2(dy, L), yaw, sal, 'YXZ'); c.M.compose(p, q.setFromEuler(e), bir); c.Mi.copy(c.M).invert(); c.yaw = yaw; c.x = p.x; c.y = p.y; c.z = p.z; c.v.set(-Math.sin(yaw) * T.v, dy / L * T.v, -Math.cos(yaw) * T.v); v.g.position.copy(p).sub(this.D.mer); v.g.quaternion.copy(q); for (const m of v.tk) m.rotation.x = -T.s / m.userData.r; }
    const u = -T.s / .7; for (const m of this.kol) m.position.set(m.userData.i * .99, .7 + Math.cos(u + (m.userData.i > 0 ? 1.57 : 0)) * .36, -.1 + Math.sin(u + (m.userData.i > 0 ? 1.57 : 0)) * .36);
    this.gazM.rotation.x = lerp(this.gazM.rotation.x, .45 - T.gaz * 1.1, 1 - Math.exp(-dt * 14)); this.frenM.rotation.x = lerp(this.frenM.rotation.x, T.fren ? .5 : -.4, 1 - Math.exp(-dt * 12)); this.ibre[0].rotation.z = lerp(2.2, -2.2, T.ocak / 10); this.ibre[1].rotation.z = lerp(2.2, -2.2, cl(Math.abs(T.v) / 12)) + Math.sin(t * 31) * .015 * hz;
    const k = cl(T.komur / 40), h = T.komur > 0 ? .16 + k * .95 : .01; this.yigin.visible = T.komur > .01; this.yigin.scale.y = lerp(this.yigin.scale.y, h, 1 - Math.exp(-dt * 6)); this.yiginK.hy = h * .6; this.yiginK.y = 1.27 + h * .6;
    this.ates.intensity = T.ocak > .02 ? (1.6 + 3 * cl(T.ocak / 5)) * (.85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3)) : .2;
  }
}
