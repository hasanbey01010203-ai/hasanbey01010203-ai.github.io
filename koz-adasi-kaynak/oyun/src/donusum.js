import {zirve} from './zirve.js';
// Koz biçimleri: her dövüşçünün kendine özel dönüşümü. Boya + parça + boy + duruş + animasyon + efekt. Hepsi bu oyuna özgü tasarım.
import { T, V, lp, rs, PI2, P, Klip, DUR } from './yd.js'; import { Parca, hex, cevir } from './parca.js';
import { SAHNE, SURE, PAT } from './degisim.js'; export { SURE, PAT }; // değişim sahnesinin süresi, patlama anı
export const KALIS = 22, DOL = { ver: .34, al: .2 }; // değişmiş hâlde kalma süresi (sn); çubuğun vurunca ve vurulunca dolma hızı
// patlama çevresindeki noktalar: dönüşüm kamerasının önü boş kalır
export const cevre = (d, n, r) => cevir(n, (u, i) => { const a = d.yon + .3 + .85 + (i / (n - 1)) * (PI2 - 1.7), p = V(d.p.x + Math.sin(a) * r, 0, d.p.z + Math.cos(a) * r); p.y = d.oy.dunya.yer(p.x, p.z, d.p.y + 2); return p; });
const IKI = [-1, 1];
const gorev = (tz, dur, K) => new Klip(SURE, [[0, DUR[tz]], ...K, [SURE, dur]], { taban: DUR[tz] });
import { bicimler } from './yanki-lal.js';
export const DONUSUM = { ...bicimler,
  // ═══ Boğaç: ulu çınar. Deri kabuğa döner, damarlarında özsu parlar, başından dallar çıkar, boyu uzar
  bogac: {
    tz: 'pehlivan', olc: 1.24, desen: [1, 9, 0xb4f56a], sac: ['2f8a35', '86d84a', 2],
    boya: { d39a68: ['8a5a33', 1], d6a23f: ['c6f46a', 120], '2a2024': ['3a2516'], e9dcc4: ['5b3b22', 1], '3b2a24': ['4a301c', 1], b3262d: ['2f8a3a'], '5a2f22': ['b8f06a', 90], f0e6cf: ['d8ff9a', 120], '8f1d24': ['1f6a2c'], '1c1518': ['2a1a10'] },
    yuz: { iris: ['#3f7a12', '#8fe03a', '#f2ffb0'], kas: '#2a6a2c', ek(g) { g.strokeStyle = 'rgba(190,255,110,.95)'; g.lineWidth = .003; for (const s of IKI) { g.beginPath(); g.moveTo(s * .1, .13); g.lineTo(s * .072, .085); g.lineTo(s * .08, .05); g.moveTo(s * .072, .085); g.lineTo(s * .052, .066); g.stroke(); } } },
    dur: { k: [0, -.12, .02], kr: [6, 0, 0], b: [4, 0, 0], g: [-6, 0, 0], h: [-8, 0, 0], Rk: [-.8, -.02, .45, .74], Lk: [.8, -.02, .45, .74], Re: 30, Le: -30, yR: 0, yL: 0, fR: [-.33, 0, -.04], fL: [.33, 0, .06], Ra: [0, -18], La: [0, 18] },
    parca: zirve.bogac,
    her(d, dt, f) { if (Math.random() < dt * 9 * f.ek) f.toz.at(d.gogus().add(V(rs(-.8, .8), rs(.2, 1.1), rs(-.8, .8))), V(rs(-1, 1), rs(-.4, .8), rs(-1, 1)), { tip: 3, s: .12, t: 1.3, r: [0x86d64a, 0xf2b93a, 0x4fae3c][rs(3) | 0], g: -1.6, dr: 1, don: rs(-5, 5) }); },
    patla(d, f) { f.sac(46, d.gogus(), { tip: 3, h: 15, s: .2, t: 1.7, r: [0x86d64a, 0xf2b93a, 0xd2ea58], g: -5, dr: 1.9, yu: 6, don: 8 }); f.catlak(d.p, 5.4, 6, 0xb8f06a); for (const [i, p] of cevre(d, 7, 2.9).entries()) { const a = Math.atan2(p.z - d.p.z, p.x - d.p.x); p.y -= .2; f.nesne('kok', p, { t: 1.5, s: .4 + (i % 3) * .1, ry: -a + 1.57, gir: .16, cik: .35 }); } } },
  // ═══ Poyraz: altın yel. Sırtında altın tüylerden koca yelpaze açılır, yere basmaz
  poyraz: {
    tz: 'yelpaze', olc: 1.05, ucar: .3, desen: [3, 9, 0xfff6c8], sac: ['f4fffb', '5fe6d2', 60],
    boya: { f1eee8: ['fffdf2'], '2796ad': ['ffc531'], '26304e': ['1b8f92', 3], d9a84e: ['fff2a8', 120], '1f6682': ['ff9f1c'], '2b8ea6': ['ffd75a', 60], eef6f8: ['fff3c0', 40] },
    yuz: { iris: ['#b06a00', '#ffc52e', '#fff9d0'], kas: '#5fbfb8', ek(g) { g.fillStyle = 'rgba(255,196,48,.95)'; for (const s of IKI) { g.beginPath(); g.moveTo(s * .07, .088); g.quadraticCurveTo(s * .094, .1, s * .112, .13); g.quadraticCurveTo(s * .088, .112, s * .066, .094); g.fill(); } } },
    dur: { k: [0, .04, 0], kr: [-4, -24, 0], b: [0, -4, 3], g: [-4, -6, 4], h: [4, 32, -4], Rk: [-.92, .22, .1, .84], Lk: [.9, -.05, .34, .84], Rw: [0, 0, -20], Lw: [10, 0, 0], fR: [-.09, .26, -.16], Ra: [46, 0], Rd: .1, fL: [.07, .05, .05], La: [52, 0], eR: [20, 0, 40], eL: [-10, 0, 0] },
    kay: { k: [0, .02, .05], kr: [40, 0, 0], b: [6, 0, 0], g: [2, 0, 0], h: [-34, 0, 0], Rk: [-.85, .1, -.5, .9], Lk: [.85, .1, -.5, .9], fR: [-.1, .42, -.62], Ra: [60, 0], fL: [.08, .24, -.5], La: [56, 0] },
    parca: zirve.poyraz,
    her(d, dt, f) { if (Math.random() < dt * 12 * f.ek) { const a = rs(PI2); f.toz.at(V(d.p.x + Math.cos(a) * .7, d.p.y + rs(.1, .5), d.p.z + Math.sin(a) * .7), V(-Math.sin(a) * 3, rs(1, 3), Math.cos(a) * 3), { tip: 1, s: .24, t: .5, r: Math.random() < .5 ? 0xffd95a : 0x9ff5e6, dr: .6, uz: 2.2 }); } },
    patla(d, f) { f.dalga(d.p, 6, .9, 0xfff3b0, 0xffb52a, .6); f.sac(34, d.gogus(), { tip: 3, h: 17, s: .24, t: 1.4, r: [0xffd95a, 0xfff3b8, 0x5fe6d2], g: 1, dr: 2.4, don: 9 }); for (const e of [-.9, .9]) f.kesik(d.gogus().addScaledVector(d.ileri(), -.9), d.yon + Math.PI, e, 4.2, 0xfff3b0, 0xffb52a, { a: 3.6, t: .5 }); } },
  // ═══ Köz: yanardağ. Deri soğumuş lav gibi çatlar, saçı alev olur, omuzlarında iki krater
  koz: {
    tz: 'cekic', olc: 1.12, desen: [1, 8.5, 0xff7a1a], sac: ['ff4a10', 'ffc23a', 170],
    boya: { a8663f: ['2c2228', 1], '4b4350': ['221a22'], '5a3527': ['3a1a14'], '6d717d': ['45302f', 1], '2c262e': ['1a1418', 1], c4452c: ['ff8a1f', 120], '474a56': ['2a1f24'], '6f4633': ['2a1a18'], ff8a2a: ['fff0a0', 230], c98a4b: ['ffb03a', 120], e0ad4a: ['ffd24a', 150], '1a151a': ['120d12'] },
    yuz: { iris: ['#ff6a00', '#ffc02a', '#fffbd0'], kas: '#ff7a1a', ink: '#120a0c', ek(g) { g.strokeStyle = 'rgba(255,140,30,1)'; g.lineWidth = .0042; g.beginPath(); g.moveTo(.03, .175); g.lineTo(.045, .14); g.lineTo(.062, .068); g.lineTo(.05, .03); g.moveTo(.055, .1); g.lineTo(.09, .085); g.moveTo(-.1, .15); g.lineTo(-.075, .09); g.lineTo(-.085, .055); g.moveTo(-.075, .09); g.lineTo(-.05, .07); g.stroke(); g.strokeStyle = 'rgba(255,240,170,1)'; g.lineWidth = .0016; g.stroke(); } },
    dur: { k: [0, -.13, 0], kr: [12, -30, 0], b: [8, -6, 0], g: [6, -10, 0], h: [-18, 42, 0], Rk: [-.52, .1, -.1, .6], Lk: [.62, -.5, .5, .74], eR: [-70, 0, 20], fR: [-.26, 0, -.26], fL: [.24, 0, .26] },
    parca: zirve.koz,
    her(d, dt, f) { if (Math.random() < dt * 14 * f.ek) { const s = Math.random() < .5 ? 5 : 8; if (d.is) f.toz.at(d.is.P[s].clone().add(V(rs(-.1, .1), .3, rs(-.1, .1))), V(rs(-.7, .7), rs(1.5, 3.4), rs(-.7, .7)), { tip: 6, s: .12, t: .9, r: 0xff8a2a, g: -5, dr: .8 }); } },
    patla(d, f) { for (const [i, p] of cevre(d, 6, 2.8).entries()) d.oy.sonra(i * .04, () => f.sutun(p, .42, 6, 0xffd24a, 0xff4a10, .7)); f.sac(40, d.gogus(), { tip: 6, h: 17, yu: 9, s: .26, t: 1.5, r: [0xff8a2a, 0xffc24a, 0xff4a10], g: -15, dr: .8, kub: 1 }); f.moloz(d.p, 16, .4, 0x3a2a2e, 13); f.catlak(d.p, 5.4, 6, 0xff7a1a); } },
  // ═══ Ayaz: ak tipi. Kazağı buz desenine döner, başında buzdan taç, sırtında dönen kar tanesi
  ayaz: {
    tz: 'tekme', olc: 1.04, ucar: .05, desen: [4, 11, 0xffffff], sac: ['c4ecff', '5cb8f4', 2],
    boya: { f4f4f2: ['eef8ff'], cf3342: ['8a6cf0', 30], '24416f': ['4f9fe0', 1], f0c7ab: ['f4dcd8'], '3a4358': ['2b4f94', 1], '9fdcf5': ['ffffff', 200] },
    yuz: { iris: ['#2f9ae0', '#a8ecff', '#ffffff'], kas: '#9fd4ee', ek(g) { g.strokeStyle = 'rgba(120,214,255,1)'; g.lineWidth = .0026; for (const s of IKI) { g.save(); g.translate(s * .068, .062); for (let i = 0; i < 3; i++) { g.rotate(1.0472); g.beginPath(); g.moveTo(-.013, 0); g.lineTo(.013, 0); g.stroke(); } g.restore(); } } },
    dur: { k: [0, -.02, 0], kr: [-2, -40, 0], b: [0, -4, 0], g: [-4, -4, 0], h: [2, 46, 0], Rk: [-.85, -.25, -.1, .84], Lk: [.8, .05, .45, .84], yR: 0, yL: 0, fR: [-.1, .2, -.22], Ra: [30, 0], fL: [.05, 0, .1], La: [0, 6] },
    parca: zirve.ayaz,
    her(d, dt, f) { if (Math.random() < dt * 16 * f.ek) { const a = rs(PI2), r = rs(.6, 1.1); f.toz.at(V(d.p.x + Math.cos(a) * r, d.p.y + rs(.1, 2), d.p.z + Math.sin(a) * r), V(-Math.sin(a) * 2.4, rs(-.4, .5), Math.cos(a) * 2.4), { tip: 2, s: .09, t: 1, r: 0xffffff, dr: .4, don: 2 }); } },
    patla(d, f) { f.dalga(d.p, 6, 1, 0xf2fcff, 0x7fcdf2, .6); f.sac(36, d.gogus(), { tip: 4, h: 18, s: .28, t: 1, r: [0xffffff, 0xa8e4ff, 0x6ac4f4], g: -10, dr: 1.6, don: 9 }); f.taban(d.p, 5, 0xe8faff, 0x9fdcff, 2.4); for (const [i, p] of cevre(d, 8, 2.5).entries()) { p.y -= .1; f.nesne('kristal', p, { t: 1.2, s: .34 + (i % 2) * .16, ry: i * 1.3, gir: .14, cik: .3 }); } } },
  // ═══ Gümbür: baş davulcu. Sorguçlu koca sarık, altın apolet, çevresinde dönen davullar
  gumbur: {
    tz: 'davul', kam: 1.2, olc: 1.15, desen: [3, 7, 0xffe27a], sac: ['ffa51f', 'ffe27a', 70],
    boya: { e3b04a: ['ffdc5a', 70], efe2c4: ['fff6dc'], '6b2f7f': ['b3202c'], f3e8d2: ['fffbe8'], '2d5f73': ['43206a'], a83232: ['ffb52a'], c4572f: ['ff7a2a', 90], c9403c: ['ffd24a', 60], '7a4a2c': ['ffe27a', 60] },
    yuz: { iris: ['#c04a00', '#ffb020', '#fff6c0'], kas: '#ffa51f', ek(g) { for (const s of IKI) { g.fillStyle = 'rgba(214,60,40,.95)'; g.fillRect(s * .078 - .012, .078, .024, .007); g.fillStyle = 'rgba(255,216,90,1)'; g.fillRect(s * .078 - .012, .068, .024, .007); } } },
    dur: { k: [0, -.05, 0], kr: [-8, 0, 0], b: [-4, 0, 0], g: [-4, 0, 0], h: [6, 0, 0], Rk: [-.78, .5, .2, .8], Lk: [.78, .5, .2, .8], eR: [-40, 0, 30], eL: [-20, 0, -30], fR: [-.28, 0, .02], fL: [.28, 0, .06], Ra: [0, -14], La: [0, 14] },
    parca: zirve.gumbur,
    her(d, dt, f) { d.rt_ = (d.rt_ || 0) + dt; if (d.rt_ > .68) { d.rt_ = 0; f.halka(d.p, 1.9, 0xffe27a, 0xff8a3a, .4, .2); if (d.is) d.is.h[48] -= 2.2; } if (Math.random() < dt * 7 * f.ek) f.toz.at(d.gogus().add(V(rs(-.9, .9), rs(-.2, .8), rs(-.9, .9))), V(rs(-.6, .6), rs(1, 2), rs(-.6, .6)), { tip: 9, s: .18, t: 1, r: Math.random() < .5 ? 0xffc23a : 0xff6a3a, dr: .6, don: rs(-1, 1) }); },
    patla(d, f) { for (let i = 0; i < 4; i++) d.oy.sonra(i * .09, () => { f.dalga(d.p, 3 + i * 1.5, .9 - i * .1, 0xffe27a, 0xff6a2a, .5); f.sars(.5, d.p); }); f.sac(30, d.gogus(), { tip: 9, h: 13, s: .34, t: 1.3, r: [0xffc23a, 0xff6a3a, 0xfff0a0], g: -2, dr: 1.8, don: 2 }); d.oy.ses('davul', d.p, 1); } },
  // ═══ Mercan: derin akıntı. Başında mercan dallarından taç, çevresinde dolanan su
  mercan: {
    tz: 'capa', olc: 1.06, desen: [3, 8, 0xa8fbff], sac: ['12b8d8', 'b8fff2', 80],
    boya: { f2b632: ['1a63c4', 1], '21385c': ['0c2a58', 1], c7423a: ['ff6f7a'], f2efe6: ['dffcff'], '4a5a6b': ['2fa8d0', 50], d1861c: ['8ff5ff', 120], '2b1d22': ['c43a58'], e9eef0: ['ffffff', 120] },
    yuz: { iris: ['#0a8ab0', '#3ff0ff', '#f0ffff'], kas: '#128ca8', ek(g) { g.strokeStyle = 'rgba(90,240,255,.95)'; g.lineWidth = .0024; for (const s of IKI) for (const [x, y] of [[.055, .078], [.07, .078], [.085, .078], [.0625, .067], [.0775, .067]]) { g.beginPath(); g.arc(s * x, y, .0068, Math.PI, 0); g.stroke(); } } },
    dur: { k: [0, -.05, 0], kr: [0, -28, 0], b: [0, -4, 4], g: [-4, -6, 4], h: [4, 36, -6], Rk: [-.5, .6, -.12, .5], Lk: [.85, .1, .4, .84], eR: [120, 0, 0], yL: 0, fR: [-.22, 0, -.18], fL: [.2, 0, .2] },
    parca: zirve.mercan,
    her(d, dt, f) { if (Math.random() < dt * 13 * f.ek) { const a = rs(PI2); f.toz.at(V(d.p.x + Math.cos(a) * .7, d.p.y + rs(.3, 1.6), d.p.z + Math.sin(a) * .7), V(-Math.sin(a) * 2, rs(.5, 2.4), Math.cos(a) * 2), { tip: 5, s: .11, t: .7, r: 0x7fe8ff, g: -7, dr: .5 }); } },
    patla(d, f) { f.dalga(d.p, 6, 1.1, 0xe8ffff, 0x3fc0dc, .7, .3); for (const [i, p] of cevre(d, 5, 2.8).entries()) d.oy.sonra(i * .04, () => f.sutun(p, .5, 4.6, 0xe8ffff, 0x2fb0e0, .75)); f.sac(44, d.gogus(), { tip: 5, h: 16, yu: 9, s: .24, t: 1.3, r: [0xc8f8ff, 0x3fc0dc, 0xffffff], g: -18, dr: .7, kub: 1 }); f.taban(d.p, 5.4, 0xc8f8ff, 0x3fc0dc, 2.2); d.oy.ses('su', d.p, 1); } },
  // ═══ Hurda: tam gaz. Sırt çantasından iki makine kol daha çıkar, egzozları alev alır
  hurda: {
    tz: 'eldiven', olc: 1.08, desen: [4, 9, 0xffe27a], sac: ['7a4a2c', 'ff8a1f', 20],
    boya: { e8772e: ['c92a22'], f2c23e: ['ffd83a', 30], '3f4753': ['232a36'], '343a45': ['20262f'], e9ecef: ['c6ced8'], '5b6470': ['39414e'], aab3bd: ['e2e8ee'], d9483b: ['ff5a1f', 70], c9403c: ['ff5a1f', 70], '7fe0d0': ['eaffff', 230], b8541a: ['7a1a16'], '7a4a2c': ['39414e'] },
    yuz: { iris: ['#ff7a00', '#ffe02a', '#ffffff'], kas: '#3a2a22', ek(g) { g.strokeStyle = 'rgba(255,220,60,1)'; g.lineWidth = .0036; for (const s of IKI) { g.beginPath(); g.moveTo(s * .1, .088); g.lineTo(s * .074, .074); g.lineTo(s * .082, .068); g.lineTo(s * .056, .05); g.stroke(); } } },
    dur: { k: [0, -.1, 0], kr: [6, -22, 0], b: [4, -4, 0], g: [2, -6, 0], h: [-4, 30, 0], Rk: [-.56, -.3, .5, .62], Lk: [.5, -.2, .66, .62], fR: [-.25, 0, -.18], fL: [.23, 0, .2] },
    parca: zirve.hurda,
    her(d, dt, f) { if (d.is && Math.random() < dt * 16 * f.ek) { const p = d.gogus().addScaledVector(d.ileri(), -.45); p.y += .55; f.toz.at(p.add(V(rs(-.3, .3), 0, rs(-.1, .1))), V(rs(-.5, .5), rs(2, 4), rs(-.5, .5)), Math.random() < .5 ? { tip: 0, s: .1, s2: .34, t: .6, r: 0x6a6a74, dr: 1.5 } : { tip: 1, s: .16, t: .35, r: 0xffd83a, dr: 1, uz: 1.6 }); } },
    patla(d, f) { f.kiv(d.gogus(), 30, 0xffd83a, 22); f.duman(d.gogus().addScaledVector(d.ileri(), -2.4), 7, .7, 0x7a7a86, 4); for (const p of cevre(d, 6, 2.6)) f.sac(3, p, { tip: 10, h: 4, yu: 6, s: .5, s2: .05, t: .6, r: [0xff8a2a, 0xffd83a], dr: 2.5, g: 4 }); d.oy.ses('patla', d.p, .8); } },
  // ═══ Perde: son perde. Tepesinden iplerle asılı durur, arkasında kızıl perde ve iki dev gölge el
  perde: {
    tz: 'kukla', kam: 1.45, olc: 1.06, ucar: .14, desen: [4, 7, 0xff5ac8], sac: ['1a0f26', '8a3ac8', 20],
    boya: { '1d1a26': ['2b0f42', 1], f0b43a: ['ffd24a', 120], f3efe6: ['ffffff', 50], d8383a: ['ff2f5a', 70], '2d2740': ['1c0c30'], '6d2430': ['ff2f5a', 50], '3a2050': ['c04af0', 90], '9c6a3c': ['ffd24a', 90], '2aa36b': ['3affc0', 140], '1a1522': ['12081e'] },
    yuz: { iris: ['#ff2f6a', '#ff9ad0', '#ffffff'], kas: '#15131c', ink: '#1a0a24', ek(g) { g.strokeStyle = 'rgba(255,47,106,1)'; g.lineWidth = .0036; g.beginPath(); g.moveTo(.043, .078); g.lineTo(.043, .03); g.stroke(); g.fillStyle = 'rgba(255,47,106,1)'; g.beginPath(); g.moveTo(.043, .016); g.lineTo(.049, .028); g.lineTo(.037, .028); g.fill(); } },
    dur: { k: [0, .02, 0], kr: [-2, -14, 3], b: [-2, -2, 4], g: [0, -4, 5], h: [8, 18, -16], Rk: [-.7, .55, .3, .72], Lk: [.72, .42, .34, .72], Rw: [60, 0, 0], Lw: [60, 0, 0], yR: 0, yL: 0, eR: [30, 0, 0], eL: [30, 0, 0], fR: [-.07, .06, -.05], Ra: [56, 0], fL: [.07, .13, .05], La: [56, 0] },
    kay: { k: [0, .02, 0], kr: [24, 0, 0], b: [4, 0, 0], g: [2, 0, 0], h: [-20, 0, -8], Rk: [-.6, .6, -.3, .8], Lk: [.6, .5, -.3, .8], Rw: [60, 0, 0], Lw: [60, 0, 0], fR: [-.07, .16, -.34], Ra: [66, 0], fL: [.07, .24, -.26], La: [66, 0] },
    parca: zirve.perde,
    her(d, dt, f) { if (Math.random() < dt * 10 * f.ek) f.toz.at(d.gogus().add(V(rs(-.9, .9), rs(-.9, .7), rs(-.6, .6))), V(rs(-.5, .5), rs(.5, 1.6), rs(-.5, .5)), { tip: Math.random() < .5 ? 0 : 2, s: .14, t: .9, r: [0x8a2ad8, 0xff2f5a, 0x2b0f42][rs(3) | 0], dr: 1 }); },
    patla(d, f) { f.taban(d.p, 6, 0x8a2ad8, 0x2b0f42, 2.2); f.sac(16, d.gogus(), { tip: 0, h: 17, s: .4, t: .8, r: [0x2b0f42, 0x8a2ad8, 0xd81f42], dr: 2.2 }); f.sac(18, d.gogus(), { tip: 2, h: 15, s: .3, t: 1, r: [0xffd24a, 0xff2f5a], dr: 2 }); for (const e of [-1, 1]) f.kesik(d.gogus().addScaledVector(d.ileri(), -1), d.yon + Math.PI, e * 1.3, 4.4, 0xff5a7a, 0x8a0f2c, { a: 3.4, t: .55 }); } },
  // ═══ Zerre: son kum tanesi. Bağdaş kurup havada durur, arkasında dev bir saat döner
  zerre: {
    tz: 'kum', olc: 1.05, ucar: .3, desen: [3, 10, 0xfff3b8], sac: ['2a1c18', '3fe0c4', 20],
    boya: { b8763a: ['e0a22e', 1], e2c48f: ['14626a'], '1f8a86': ['2ff0d0', 90], caa56e: ['123f4a', 1], '5a3a2a': ['7a4a1a'], ffc861: ['fff6c0', 200], '59e0c8': ['bffff0', 230], d2ae77: ['1a7a80'], b98a4f: ['a8702a'] },
    yuz: { iris: ['#12c8a8', '#8ffff0', '#ffffff'], kas: '#2a1c18', ek(g) { g.strokeStyle = 'rgba(90,255,226,1)'; g.lineWidth = .003; g.beginPath(); g.moveTo(-.013, .186); g.lineTo(.013, .186); g.lineTo(-.013, .158); g.lineTo(.013, .158); g.closePath(); g.stroke(); for (const s of IKI) { g.beginPath(); g.moveTo(s * .045, .082); g.lineTo(s * .052, .056); g.stroke(); } } },
    dur: { k: [0, -.3, 0], kr: [0, 0, 0], b: [2, 0, 0], g: [2, 0, 0], h: [-2, 0, 0], Rk: [-.72, -.42, .5, .74], Lk: [.72, -.42, .5, .74], Rw: [-70, 0, 0], Lw: [-70, 0, 0], yR: 0, yL: 0, fR: [.16, .38, .3], Rd: -1.15, Ra: [0, 60], fL: [-.16, .44, .36], Ld: 1.15, La: [0, -60], eLb: 0 },
    kay: { k: [0, -.02, .05], kr: [36, 0, 0], b: [6, 0, 0], g: [2, 0, 0], h: [-32, 0, 0], Rk: [-.6, -.3, -.7, .9], Lk: [.6, -.3, -.7, .9], yR: 0, yL: 0, fR: [-.08, .34, -.6], Ra: [60, 0], fL: [.08, .24, -.52], La: [58, 0], eLb: 0 },
    parca: zirve.zerre,
    her(d, dt, f) { if (Math.random() < dt * 22 * f.ek) { const a = rs(PI2), r = rs(.3, .7); f.toz.at(V(d.p.x + Math.cos(a) * r, d.p.y + rs(.05, .5), d.p.z + Math.sin(a) * r), V(-Math.sin(a) * 2.6, rs(.3, 1.6), Math.cos(a) * 2.6), { tip: 8, s: .07, t: .8, r: Math.random() < .7 ? 0xffd88a : 0x35f0d4, dr: .8 }); } },
    patla(d, f) { f.dalga(d.p, 7, 1, 0xfff0c0, 0xe0b060, .8); f.sac(60, d.gogus(), { tip: 8, h: 17, s: .15, t: 1.5, r: [0xffe6a8, 0xe0b060, 0x35f0d4], g: -7, dr: 1.5 }); f.halka(d.p, 6, 0xbffff0, 0x2ff0d0, .9, .12); d.oy.ses('tik', d.p, .7); } },
  // ═══ Süreyya: gece tacı. Elbisesi yıldızlı gök olur, arkasında hilal, omuzlarında takımyıldız kanatlar
  sureyya: {
    tz: 'asa', olc: 1.04, ucar: .32, desen: [2, 17, 0xfff6d8], sac: ['b48aff', 'fff0ff', 80],
    boya: { f3f0fa: ['ffffff'], edc25a: ['fff2a0', 140], fff0b8: ['ffffff', 230], '2b2550': ['150d3a', 1], '1d2350': ['120f42', 1], '3d3a8c': ['f0e8ff', 60], '25295f': ['1a1452', 1], '2d2f6e': ['2a1a6a', 1] },
    yuz: { iris: ['#a04aff', '#f0b8ff', '#ffffff'], kas: '#a888e8', ek(g) { g.fillStyle = 'rgba(255,232,130,1)'; const y = (x, v, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * PI2, q = i % 2 ? r * .34 : r; g.lineTo(x + Math.sin(a) * q, v + Math.cos(a) * q); } g.fill(); }; y(0, .176, .0125); y(-.068, .064, .009); y(.068, .064, .009); y(.082, .078, .0055); y(-.082, .078, .0055); } },
    dur: { k: [0, .02, 0], kr: [-4, -18, 0], b: [-2, -4, 3], g: [-4, -4, 2], h: [6, 26, -4], Rk: [-.72, .1, .5, .8], Lk: [.9, -.1, .3, .84], yL: 0, eR: [-8, 0, 0], eLb: 0, fR: [-.05, .24, -.14], Ra: [56, 0], fL: [.05, .05, .03], La: [58, 0] },
    kay: { k: [0, .02, .05], kr: [36, 0, 0], b: [6, 0, 0], g: [0, 0, 0], h: [-32, 0, 0], Rk: [-.4, .1, .9, .9], Lk: [.8, -.1, -.5, .9], yL: 0, eR: [60, 0, 0], eLb: 0, fR: [-.06, .4, -.62], Ra: [62, 0], fL: [.06, .24, -.5], La: [60, 0] },
    parca: zirve.sureyya,
    her(d, dt, f) { if (Math.random() < dt * 12 * f.ek) f.toz.at(d.gogus().add(V(rs(-1, 1), rs(-1, 1), rs(-1, 1))), V(rs(-.4, .4), rs(.3, 1.2), rs(-.4, .4)), { tip: 2, s: .16, t: 1, r: Math.random() < .6 ? 0xfff2b0 : 0xd8b0ff, dr: .6, don: 1 }); },
    patla(d, f) { f.halka(d.p, 7, 0xffffff, 0xb07aff, .9, .12); f.sac(46, d.gogus(), { tip: 2, h: 16, s: .34, t: 1.5, r: [0xfff2b0, 0xffffff, 0xd8b0ff], dr: 1.9, g: -1, don: 2 }); f.taban(d.p, 5.6, 0xf0d8ff, 0x6a3ac8, 2.4); for (const [i, p] of cevre(d, 7, 2.9).entries()) d.oy.sonra(i * .04, () => f.sutun(p, .2, 7, 0xfff2b0, 0xb07aff, .6)); d.oy.ses('yildiz', d.p, 1); } },
};
for (const k in DONUSUM) { const D = DONUSUM[k]; D.dur = P(D.dur, DUR[D.tz]); if (D.kay) D.kay = P(D.kay, DUR[D.tz]); D.klip = gorev(D.tz, D.dur, SAHNE[k].K); D.an = SAHNE[k].an; }
const SADE = ad => ad.replace(/_d$/, ''), GP = new Map();
// gövdenin koz renkleri: her köşeye ikinci renk
export function boyaK(G, ad) { const D = DONUSUM[SADE(ad)]; if (!D || G.getAttribute('renkK')) return; const A = G.getAttribute('renk4').array, a = new Uint8Array(A.length), M = Object.entries(D.boya).map(([x, [y, k]]) => [hex(x), hex(y), k || 0]), s0 = hex(D.sac[0]), s1 = hex(D.sac[1]), L = i => A[i] * .3 + A[i + 1] * .59 + A[i + 2] * .11, C = new Map(); let l0 = 1e9, l1 = -1e9; for (let i = 0; i < A.length; i += 4) if (A[i + 3] === 2) { const l = L(i); if (l < l0) l0 = l; if (l > l1) l1 = l; } for (let i = 0; i < A.length; i += 4) { const k = `${A[i]},${A[i + 1]},${A[i + 2]},${A[i + 3]}`; let r = C.get(k); if (!r) { if (A[i + 3] === 2) { const t = l1 > l0 + 4 ? (L(i) - l0) / (l1 - l0) : .25; r = [...s0.map((x, j) => lp(x, s1[j], t)), D.sac[2]]; } else { let en = 1e9, q = 0; for (const m of M) { const u = Math.hypot(m[0][0] - A[i], m[0][1] - A[i + 1], m[0][2] - A[i + 2]); if (u < en) { en = u; q = m; } } r = en < 27 ? [...q[1], q[2]] : [A[i], A[i + 1], A[i + 2], A[i + 3]]; } C.set(k, r); } a[i] = r[0]; a[i + 1] = r[1]; a[i + 2] = r[2]; a[i + 3] = r[3]; } G.setAttribute('renkK', new T.BufferAttribute(a, 4, true)); }
export const parcaG = ad => { ad = SADE(ad); if (!GP.has(ad)) { const b = new Parca(11); DONUSUM[ad].parca(b); GP.set(ad, b.geo()); } return GP.get(ad); };
