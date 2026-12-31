// Tren: model, vagon çerçeveleri (fizik.C) ve görünüş. Hareket hesabı sim.js'te; burada yalnız s'ye göre yerleşir.
// Vagon yereli: x sağ, -z ileri, y = 0 ray üstü. Döşeme y = 1.25
import * as THREE from 'three';
import { Yap, D } from './yap.js';
import { ag, mal } from './malzeme.js';
import { nokta, cl, lerp } from './yol.js';
import { PARCA } from './deger.js';
import { R, fener } from './yapilar.js';
import { C } from './fizik.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), GOV = 0x2e3f47, KAB = 0xa3372a, PIR = 0xe0a83a, KRE = 0xecdcb2, OD_ = 0x7a4a2c, YUK = 0x3f7060, YUK2 = 0x376353;
export const DOSEME = 1.25;
const VAGON = {
  lok: { boy: 11, b: 3.4, kur: lokomotif }, komur: { boy: 6.4, b: 1.9, kur: komurluk }, yuk: { boy: 11.4, b: 3.9, kur: yukVagon }, ekip: { boy: 10.6, b: 3.6, kur: ekipVagon }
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
  // alet kutusu: onarım burada yapılır
  y.kutu(-1.24, 1.25, 2.34, .52, .56, .34, R.tahta2, D.tahta, { k: 1 }); y.kutu(-1.24, 1.81, 2.34, .5, .2, .27, 0xc8322a, D.metal, { k: 1 }); y.kutu(-1.24, 2.01, 2.34, .52, .05, .29, 0xa3261f, D.metal); y.kutu(-1.24, 1.94, 2.485, .09, .07, .02, PIR, D.metal); for (const i of [-1, 1]) y.kutu(-1.24 + i * .12, 2.06, 2.34, .025, .06, .025, R.demir, D.metal); y.kutu(-1.24, 2.11, 2.34, .27, .025, .03, R.demir, D.metal); y.cubuk([-1.42, 2.08, 2.3], [-1.06, 2.09, 2.42], .035, 0xb8c0c6, D.metal, { w: .02 }); y.yazi('TOOLS', -1.24, 1.875, 2.478, .055, KRE); B.alet = V(-1.24, 1.95, 2.36);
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

const EKP = 0x8c2f39, EKP2 = 0x74262f;
// dördüncü vagon: ranzalı, sobalı, pencereli ekip vagonu
function ekipVagon(y, B) {
  sase(y, 10.6); koprucuk(y, -5.3, -1); koprucuk(y, 5.3, 1); const a = 1.25, h = 2.5;
  for (const i of [-1, 1]) {
    y.kutu(i * 1.56, a, 0, .1, .95, 8.8, EKP, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.56, a + 1.95, 0, .1, .6, 8.8, EKP, D.tahta, { k: 1, yon: 'z' }); y.kutu(i * 1.63, a + .84, 0, .08, .1, 8.9, KRE, D.tahta); y.kutu(i * 1.63, a + 1.95, 0, .08, .1, 8.9, KRE, D.tahta); y.kutu(i * 1.62, a + .12, 0, .04, .07, 8.6, PIR, D.metal);
    for (let j = 0; j < 6; j++) { const z = -4.05 + j * 1.62; y.kutu(i * 1.56, a + .95, z, .12, 1, j % 5 ? .42 : .7, EKP2, D.tahta, { k: 1, yon: 'y' }); } for (let j = 0; j < 5; j++) { const z = -3.24 + j * 1.62; y.kutu(i * 1.56, a + 1.42, z, .05, .05, 1.2, KRE, D.tahta); y.engel(i * 1.56, a + .95, z, .06, 1, 1.25); if (j % 2 === 0) y.kutu(i * 1.48, a + 1.72, z, .05, .26, 1.2, 0xe5b23c, D.bez, { dar: 1 }); }
    y.yazi('CREW CAR', i * 1.625, a + 2.27, 0, .3, KRE, { ry: i * Math.PI / 2, en: 2.4 });
    // uçlar: açık sahanlık, kapı boşluğu, korkuluk
    y.kutu(-1.08, a, i * 4.4, .95, h, .1, EKP, D.tahta, { k: 1, yon: 'y' }); y.kutu(1.08, a, i * 4.4, .95, h, .1, EKP, D.tahta, { k: 1, yon: 'y' }); y.kutu(0, a + 2.15, i * 4.4, 1.3, .4, .1, EKP, D.tahta, { k: 1 }); for (const q of [-.66, .66]) y.kutu(q, a, i * 4.46, .1, 2.15, .12, KRE, D.tahta); for (const q of [-1, 1]) { y.kutu(q * 1.1, a + .95, i * 5.2, .9, .07, .07, PIR, D.metal); y.kutu(q * 1.1, a + .5, i * 5.2, .9, .05, .05, R.demir, D.metal); y.kutu(q * .68, a, i * 5.2, .07, 1, .07, R.demir, D.metal); y.kutu(q * 1.52, a, i * 5.2, .07, h + .05, .07, R.demir, D.metal); y.engel(q * 1.1, a, i * 5.2, .9, 1, .08); }
    basamak(y, i * 1.62, 4.8, .7); basamak(y, i * 1.62, -4.8, .7); y.kutu(i * .84, a + h, 0, 1.76, .1, 11, 0x33424a, D.oluk, { rz: -i * .1, yon: 'z' });
    // ranzalar
    for (const z of [-2.9, .1]) for (const q of [.28, 1.32]) { if (i > 0 && z > 0) continue; y.kutu(i * 1.12, a + q, z, .78, .1, 2, R.tahta2, D.tahta, { k: 1 }); y.kutu(i * 1.12, a + q + .1, z, .74, .13, 1.92, q > 1 ? R.mavi : R.kizil, D.bez); y.kutu(i * 1.12, a + q + .2, z - .72, .6, .12, .36, R.beyaz, D.bez); for (const e of [-1, 1]) y.kutu(i * .75, a, z + e, .07, 1.75, .07, R.koyu, D.tahta); }
  }
  y.kutu(0, a + h + .12, 0, .7, .06, 10.8, R.acik, D.tahta, { yon: 'z' }); y.engel(0, a + h - .04, 0, 3.2, .2, 10.9); y.kutu(0, a + .005, 0, 1, .02, 8, 0x7c3f35, D.bez);
  // soba, masa, radyo köşesi
  y.sil(1.02, a, 1, .3, .62, R.koyuDemir, D.metal, { n: 10, k: 1 }); y.kutu(.74, a + .2, 1, .04, .2, .26, 0xff8a32, D.isik); y.sil(1.02, a + .62, 1, .09, 2.5, R.koyuDemir, D.metal, { n: 8 }); y.sil(1.02, a + 3, 1, .17, .14, R.koyuDemir, D.metal, { n: 8 }); B.soba = V(1.02, a + 3.3, 1); y.sil(1.02, a + .64, 1, .12, .16, R.mavi, D.metal, { n: 10, r2: .09 });
  y.kutu(1.12, a + .72, 3, .76, .07, 1.5, R.acik, D.tahta, { k: 1 }); for (const e of [-.6, .6]) y.kutu(1.12, a, 3 + e, .5, .72, .08, R.tahta2, D.tahta); y.sil(1.2, a + .79, 3.2, .05, .1, R.beyaz, 0, { n: 8 }); y.kutu(1.1, a + .79, 2.8, .34, .015, .26, R.krem, 0, { ry: .3 }); y.kutu(.55, a, 3, .34, .42, .34, R.tahta2, D.tahta, { k: 1 }); y.kutu(-1.14, a, 3, .74, .5, 1.7, R.tahta2, D.tahta, { k: 1 }); y.kutu(-1.14, a + .5, 3, .72, .12, 1.7, R.yesil, D.bez);
  fener(y, 0, a + 1.9, -1.6); fener(y, 0, a + 1.9, 1.8); B.fenerler = [V(0, a + 2, -1.6), V(0, a + 2, 1.8)]; B.isik = V(0, a + 1.7, 0); B.teker = [[-3.9, .42], [-2.6, .42], [2.6, .42], [3.9, .42]];
}
// ---- atölyede takılan parçalar ---- [vagon, çizim]; kutu çarpışması da buradan gelir
const TAK = {
  zirh: [0, y => { const c = 0x4b555e; for (const i of [-1, 1]) { y.yuz3([0, .05, -7.35], [i * 1.75, .05, -5.9], [i * 1.75, 1.45, -5.8], c, D.metal); y.yuz3([0, .05, -7.35], [i * 1.75, 1.45, -5.8], [i * 1.75, .05, -5.9], c, D.metal); y.yuz3([0, .05, -7.35], [0, 1.75, -6.5], [i * 1.75, 1.45, -5.8], 0x5d6872, D.metal); y.yuz3([0, .05, -7.35], [i * 1.75, 1.45, -5.8], [0, 1.75, -6.5], 0x5d6872, D.metal); y.cubuk([i * 1.75, 1.45, -5.82], [0, 1.77, -6.52], .1, R.kizil, D.metal); for (const f of [.3, .6, .85]) y.kutu(i * 1.75 * f, .5 + f * .4, lerp(-7, -5.92, f) - .02, .09, .09, .09, R.sari, D.metal); y.cubuk([i * .9, .8, -6.1], [i * .9, .9, -5.4], .14, R.koyuDemir, D.metal); } y.cubuk([0, .06, -7.38], [0, 1.78, -6.52], .1, R.demir, D.metal); y.engel(0, .1, -6.4, 3, 1.3, 1.2); }],
  projektor: [0, y => { y.kutu(0, 3.66, -5.36, .16, .2, .16, R.koyuDemir, D.metal); for (const i of [-1, 1]) y.kutu(i * .42, 3.86, -5.36, .07, .5, .14, R.koyuDemir, D.metal); y.kutu(0, 3.84, -5.36, .9, .07, .14, R.koyuDemir, D.metal); y.sil(0, 4.22, -5.75, .36, .62, 0x2d3a42, D.metal, { eks: 'z', n: 14, r2: .27 }); y.sil(0, 4.22, -5.78, .39, .08, PIR, D.metal, { eks: 'z', n: 14 }); y.sil(0, 4.22, -5.8, .33, .03, 0xfffbe0, D.isik, { eks: 'z', n: 14 }); }],
  kapi: [2, () => { }],
  kule: [2, y => { const h = 3.86; y.sil(0, h, 0, .72, .1, R.koyuDemir, D.metal, { n: 16 }); y.sil(0, h + .1, 0, .16, .62, 0x3d474f, D.metal, { n: 10 }); y.engel(0, h, -.35, .5, .9, .3); }],
  ocak: [0, y => { const c = 0x3a2320; y.kutu(0, 1.25, 1.94, 1.5, .1, .5, c, D.metal); for (const i of [-1, 1]) { y.kutu(i * .71, 1.32, 2.06, .12, 1, .16, c, D.metal); y.kutu(i * .71, 1.5, 2.15, .08, .08, .04, PIR, D.metal); y.kutu(i * .71, 2.05, 2.15, .08, .08, .04, PIR, D.metal); } y.kutu(0, 2.27, 2.06, 1.54, .13, .18, c, D.metal); y.yazi('BIG FIREBOX', 0, 2.375, 2.155, .085, PIR); }],
  saglik: [2, y => { y.it(-1.44, 2.35, 4.6, Math.PI / 2); y.kutu(0, 0, 0, .72, .8, .26, 0xf2efe6, D.tahta); y.kutu(0, .03, .135, .64, .74, .02, 0xffffff, 0); y.kutu(0, .31, .15, .34, .11, .015, 0xc8322a, 0); y.kutu(0, .195, .15, .11, .34, .015, 0xc8322a, 0); y.kutu(.26, .35, .155, .03, .12, .03, PIR, D.metal); y.cek(); }],
  kazan: [0, y => { for (const i of [-1, 1]) for (const z of [-3.9, -2.2, -.5, 1]) { y.kutu(i * .92, 1.72, z, .1, 1, 1.5, 0x66717a, D.metal, { rz: i * -.06 }); for (const [e, q] of [[-.6, .12], [.6, .12], [-.6, .84], [.6, .84]]) y.kutu(i * .985, 1.72 + q, z + e, .05, .08, .08, PIR, D.metal); } }]
};

export class Tren {
  constructor(dunya) {
    this.D = dunya; this.V = []; this.aci = 0; const T = { };
    for (const r of [.4, .42, .7]) { const y = new Yap(); for (const i of [-1, 1]) { y.sil(i * .76 - .07, 0, 0, r, .14, r > .6 ? KAB : R.koyuDemir, D.metal, { eks: 'x', n: 14 }); y.sil(i * .76 + (i > 0 ? -.12 : .06), 0, 0, r + .06, .06, R.demir, D.metal, { eks: 'x', n: 14 }); y.sil(i * .84 - .04, 0, 0, r * .3, .08, r > .6 ? PIR : R.demir, D.metal, { eks: 'x', n: 8 }); if (r > .6) for (let q = 0; q < 3; q++) y.kutu(i * .84, -r * .84, 0, .03, r * 1.68, .1, 0xc75746, 0, { rx: q * Math.PI / 3 }); } y.sil(-.7, 0, 0, .07, 1.4, R.koyuDemir, D.metal, { eks: 'x', n: 6 }); T[r] = y.geo(); } this.tekG = T; this.takili = {}; this.takM = {};
    for (const t of ['lok', 'komur', 'yuk']) this.ekle(t, T);
    const kolY = new Yap(); kolY.kutu(0, -.07, -.1, .06, .14, 3.6, 0xc9ced2, D.metal); const kg = kolY.geo(); this.kol = [-1, 1].map(i => { const m = new THREE.Mesh(kg, mal); m.castShadow = true; this.V[0].g.add(m); m.userData.i = i; return m; });
    // hareketli kollar ve ibreler
    const cubuk = (h, k) => { const y = new Yap(); y.kutu(0, 0, 0, .05, h, .05, R.demir, D.metal); y.kutu(0, h - .02, 0, .1, .16, .1, k, 0); return ag(y); }; const B = this.V[0].B; this.gazM = cubuk(.46, R.kizil); this.gazM.position.copy(B.gaz); this.frenM = cubuk(.42, PIR); this.frenM.position.copy(B.frenK); this.V[0].g.add(this.gazM, this.frenM);
    this.ibre = B.ibre.map((p, i) => { const y = new Yap(); y.kutu(0, -.02, 0, .018, i ? .18 : .15, .01, R.kizil); const m = new THREE.Mesh(y.geo(), mal); m.position.copy(p); this.V[0].g.add(m); return m; });
    { const y = new Yap(), k = this.V[1].B; y.kutu(0, 0, 0, 1.96, 1.2, 4.3, R.komur, D.komur, { dar: .7, darz: .82, alt: 0 }); for (let i = 0; i < 14; i++) y.kutu(-.7 + (i * 37 % 14) / 10, 1.1, -1.6 + (i * 53 % 32) / 10, .3, .22, .3, 0x33343c, D.komur, { ry: i, rx: i * .7 }); this.yigin = new THREE.Mesh(y.geo(), mal); this.yigin.position.copy(k.yigin); this.V[1].g.add(this.yigin); this.yiginK = { x: -.52, y: 1.3, z: .05, hx: .95, hy: .05, hz: 2.1, c: 1, s: 0, yaw: 0 }; this.V[1].C.kol.push(this.yiginK); }
    // makineli kule: gövdesi döner, namlusu kalkar
    { const y = new Yap(), h = new THREE.Group(), n = new THREE.Group(); y.kutu(0, 0, 0, .5, .1, .5, 0x3d474f, D.metal); for (const i of [-1, 1]) y.kutu(i * .22, .08, 0, .07, .42, .2, 0x3d474f, D.metal); y.kutu(0, .1, .52, .1, .1, .7, R.koyuDemir, D.metal); y.sil(0, .06, .95, .2, .1, KAB, D.bez, { n: 10 }); y.yuz3([-.62, .1, -.3], [.62, .1, -.3], [.62, .82, -.36], 0x59656e, D.metal); y.kutu(-.44, .05, -.32, .46, .85, .05, 0x59656e, D.metal); y.kutu(.44, .05, -.32, .46, .85, .05, 0x59656e, D.metal); const g = ag(y); h.add(g); h.position.set(0, 4.58, 0);
      const z = new Yap(); for (let i = 0; i < 6; i++) { const e = i * 1.047; z.sil(Math.cos(e) * .055, Math.sin(e) * .055, -1.25, .022, 1.05, 0x6d767e, D.metal, { eks: 'z', n: 8 }); } for (const q of [-1.2, -.75, -.3]) z.sil(0, 0, q, .095, .05, PIR, D.metal, { eks: 'z', n: 12 }); z.sil(0, 0, -.24, .13, .5, 0x8f6a2c, D.metal, { eks: 'z', n: 12 }); z.kutu(0, .12, -.02, .1, .2, .2, 0x8f6a2c, D.metal); z.kutu(.2, -.03, .1, .16, .05, .05, R.demir, D.metal); z.kutu(.28, -.1, .1, .05, .14, .05, OD_, D.tahta); for (const i of [-1, 1]) z.cubuk([i * .07, -.02, .24], [i * .14, -.06, .46], .05, OD_, D.tahta); n.add(ag(z)); n.position.set(0, .42, 0); h.add(n); this.kule = h; this.namlu = n; h.visible = false; this.V[2].g.add(h); this.V[2].B.koltuk = V(0, 3.95, 1.02); this.V[2].B.kule = V(0, 4.95, .2); }
    // çelik kapılar: yolcu yaklaşınca kayarak açılır
    this.kapilar = []; for (const [x, z, w, r] of [[1.52, 0, 3, 0], [-1.52, 0, 3, 0], [0, 5.55, 1.24, 1], [0, -5.55, 1.24, 1]]) { const y = new Yap(), c = 0x6d7982; if (r) y.kutu(0, 0, 0, w, 2.16, .07, c, D.metal); else y.kutu(0, 0, 0, .07, 2.18, w, c, D.metal); for (const q of [.12, 1, 1.9]) if (r) y.kutu(0, q, 0, w - .04, .12, .11, 0x4b555e, D.metal); else y.kutu(0, q, 0, .11, .12, w - .04, 0x4b555e, D.metal); for (const e of [-1, 1]) for (const q of [.15, 1.03, 1.93]) if (r) y.kutu(e * w * .42, q, 0, .06, .06, .14, PIR, D.metal); else y.kutu(0, q, e * w * .44, .14, .06, .06, PIR, D.metal); const m = new THREE.Mesh(y.geo(), mal); m.castShadow = m.receiveShadow = true; m.position.set(x, 1.27, z); m.visible = false; this.V[2].g.add(m); this.kapilar.push({ m, x, z, w, r, a: 0 }); }
    // ışıklar
    this.far = new THREE.SpotLight(0xffe2ae, 0, 95, .5, .7, 1.1); this.far.position.copy(B.far); this.far.target.position.set(0, .4, -40); this.V[0].g.add(this.far, this.far.target); this.ates = new THREE.PointLight(0xff7a30, 4, 7, 1.6); this.ates.position.copy(B.ocak).add(V(0, .2, .6)); this.V[0].g.add(this.ates);
  }
  ekle(t, T) { const v = VAGON[t], y = new Yap(), B = {}; v.kur(y, B); const g = ag(y), i = this.V.length; this.D.g.add(g); const c = { M: new THREE.Matrix4(), Mi: new THREE.Matrix4(), yaw: 0, v: V(), kol: y.kol, boy: v.boy, x: 0, y: 0, z: 0 }; C[i] = c; const on = this.V.length ? this.V[i - 1].on + this.V[i - 1].t.boy / 2 + BOSLUK + v.boy / 2 : v.boy / 2 + .8; this.V.push({ t: v, ad: t, g, B, C: c, on, tk: B.teker.map(([z, r]) => { const m = new THREE.Mesh(T[r], mal); m.castShadow = true; m.position.set(0, r, z); g.add(m); m.userData.r = r; return m; }) }); this.boy = on + v.boy / 2; }
  // takılan ya da (yeni yolculukta) sökülen parçaları görünür yap
  tak(P) {
    const im = JSON.stringify(P || {}); if (this.takIm === im) return; this.takIm = im; for (const ad in TAK) { const var_ = !!P?.[ad], q = this.takM[ad]; if (var_ && !q) { const [v, f] = TAK[ad], y = new Yap(); f(y); const r = { v, kol: y.kol, m: y.p.length ? ag(y) : null }; if (r.m) this.V[v].g.add(r.m); this.V[v].C.kol.push(...y.kol); this.takM[ad] = r; } else if (!var_ && q) { q.m?.removeFromParent(); q.m?.traverse?.(o => o.geometry?.dispose()); const k = this.V[q.v].C.kol; for (const e of q.kol) k.splice(k.indexOf(e), 1); delete this.takM[ad]; } }
    this.kule.visible = !!P?.kule; for (const k of this.kapilar) k.m.visible = !!P?.kapi; this.tk = P || {};
    if (P?.vagon && this.V.length < 4) { this.ekle('ekip', this.tekG); this.V[3].g.position.copy(this.V[2].g.position); } else if (!P?.vagon && this.V.length > 3) { const v = this.V.pop(); C.length = 3; v.g.removeFromParent(); v.g.traverse(o => { if (o.geometry && !Object.values(this.tekG).includes(o.geometry)) o.geometry.dispose(); }); this.boy = this.V[2].on + this.V[2].t.boy / 2; }
  }
  // kapılar: kisiler dünya yerleri
  kuleBak(yaw, pi) { this.kule.rotation.y = yaw; this.namlu.rotation.x = cl(pi, -.6, .9); }
  kapiOynat(L, dt) { if (!this.tk?.kapi) return; const c = C[2], o = V(); for (const k of this.kapilar) { let ac = 0; for (const w of L) { o.copy(w).applyMatrix4(c.Mi); if (Math.hypot(o.x - k.x, o.z - k.z) < (k.r ? 1.5 : 2.1) && o.y > .2 && o.y < 3.6) ac = 1; } k.a = lerp(k.a, ac, 1 - Math.exp(-dt * 9)); if (k.r) k.m.position.x = k.x + k.a * 1.2; else k.m.position.z = k.z + k.a * -2.9; } }
  // T: sim durumu. trenin önü s
  guncelle(T, dt, t) {
    this.tak(T.parca);
    const a = {}, b = {}, e = new THREE.Euler(), q = new THREE.Quaternion(), p = V(), bir = V(1, 1, 1), hz = cl(Math.abs(T.v) / 8);
    for (let i = 0; i < this.V.length; i++) { const v = this.V[i], c = v.C, s = T.s - v.on; nokta(s + v.t.b, a); nokta(s - v.t.b, b); const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z, L = Math.hypot(dx, dz), yaw = Math.atan2(-dx, -dz), sal = Math.sin(s * .42 + i) * .0035 * hz + Math.sin(s * .17 + i * 2) * .003 * hz; p.set((a.x + b.x) / 2, (a.y + b.y) / 2 + Math.abs(Math.sin(s * .26 + i)) * .008 * hz, (a.z + b.z) / 2); e.set(Math.atan2(dy, L), yaw, sal, 'YXZ'); c.M.compose(p, q.setFromEuler(e), bir); c.Mi.copy(c.M).invert(); c.yaw = yaw; c.x = p.x; c.y = p.y; c.z = p.z; c.v.set(-Math.sin(yaw) * T.v, dy / L * T.v, -Math.cos(yaw) * T.v); v.g.position.copy(p).sub(this.D.mer); v.g.quaternion.copy(q); for (const m of v.tk) m.rotation.x = -T.s / m.userData.r; }
    const u = -T.s / .7; for (const m of this.kol) m.position.set(m.userData.i * .99, .7 + Math.cos(u + (m.userData.i > 0 ? 1.57 : 0)) * .36, -.1 + Math.sin(u + (m.userData.i > 0 ? 1.57 : 0)) * .36);
    this.gazM.rotation.x = lerp(this.gazM.rotation.x, .45 - T.gaz * 1.1, 1 - Math.exp(-dt * 14)); this.frenM.rotation.x = lerp(this.frenM.rotation.x, T.fren ? .5 : -.4, 1 - Math.exp(-dt * 12)); this.ibre[0].rotation.z = lerp(2.2, -2.2, cl(T.ocak / (T.parca?.ocak ? PARCA.ocak.max : 10))); this.ibre[1].rotation.z = lerp(2.2, -2.2, cl(Math.abs(T.v) / 12)) + Math.sin(t * 31) * .015 * hz;
    const k = cl(T.komur / 40), h = T.komur > 0 ? .16 + k * .95 : .01; this.yigin.visible = T.komur > .01; this.yigin.scale.y = lerp(this.yigin.scale.y, h, 1 - Math.exp(-dt * 6)); this.yiginK.hy = h * .6; this.yiginK.y = 1.27 + h * .6;
    this.ates.intensity = T.ocak > .02 ? (1.6 + 3 * cl(T.ocak / 5)) * (.85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3)) : .2;
  }
}
