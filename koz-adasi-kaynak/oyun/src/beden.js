// Beden katmanı: ayak kilidi, yöne göre adım, ivme eğimi, darbe dalgası, geri tepme, tutuş. Tek iskelet ve tek yay kullanılır;
// burası yalnız hedef kanallara ekler ya da çizimden hemen önce ayak/el yerini düzeltir. Oynanışa (yer, hız, hasar) hiç dokunmaz.
import { T, V, cl, lp, sm, acFark, yak } from './mat.js'; import { P, NOTR_ } from './klip.js'; import { K, KN } from './iskelet.js';
const a1 = V(), a2 = V(), a3 = V(), YUK = V(0, 1, 0), qa = new T.Quaternion();
const E = (t, s = .045) => t <= 0 ? 0 : t / s * Math.exp(1 - t / s); // hızlı kalkan, yavaş sönen dalga
export const bedenKur = F => { F.b = { gy: F.yon, px: F.p.x, pz: F.p.z, py: F.p.y, vx: 0, vz: 0, ax: 0, az: 0, hz: 0, L: [], pv: 9, pvs: 1, ms: 0, iniH: 0, of: V(), t0: V(), vp: F.p.clone(), vy: F.yon, ty: 0, ay: [0, 1].map(() => ({ kil: 0, x: 0, z: 0, y: 0, ox: 0, oz: 0, gy: 0, ya: 0, oy: 0, ad: 9, adS: .13, x0: 0, z0: 0, y0: 0, yk: 0, kal: 0, nx: 0, ny: 1, nz: 0 })) }; };
// ışınlanma, doğma, kişi değişimi: eski yay hızları, ayak kilitleri ve iz noktaları silinir
export function temizle(F, yay = 1) { const b = F.b; if (!b) return; b.px = F.p.x; b.pz = F.p.z; b.py = F.p.y; b.vx = b.vz = b.ax = b.az = 0; b.gy = F.yon; b.L.length = 0; b.pv = 9; for (const f of b.ay) { f.kil = 0; f.ox = f.oz = f.ya = 0; f.ad = 9; f.kal = 0; } if (F.is && yay) { F.is.ilk = 1; F.is.h.fill(0); } for (const z of F.iz || []) { z.ilk = 1; z.a.value = 0; z.m.visible = false; } }
// ── gerçek yer değiştirmeden hız ve ivme; görünen yön rakibe ya da gidişe döner
export function olcum(F, dt) {
  const b = F.b; if (dt < 1e-5) return; const dx = F.p.x - b.px, dz = F.p.z - b.pz, u = Math.hypot(dx, dz); if (u > 2.6 + 46 * dt || Math.abs(F.p.y - b.py) > 7) { temizle(F); return; }
  b.px = F.p.x; b.pz = F.p.z; b.py = F.p.y; const k = 1 - Math.exp(-34 * dt), ox = b.vx, oz = b.vz; b.vx += (dx / dt - b.vx) * k; b.vz += (dz / dt - b.vz) * k; const k2 = 1 - Math.exp(-16 * dt); b.ax += ((b.vx - ox) / dt - b.ax) * k2; b.az += ((b.vz - oz) / dt - b.az) * k2; b.hz = Math.hypot(b.vx, b.vz);
  const st = F.st; let h = F.yon, r = 46; const q = F.kilit || F.hdf2; b.yan = 0;
  if (st === 'serbest' && !F.har && F.yer && !F.suda && q && q.canli && !q.gitti && !q.gizli) { const x = q.p.x - F.p.x, z = q.p.z - F.p.z, m = Math.hypot(x, z); if (m > .5 && m < (F.kilit ? 30 : 9)) { h = Math.atan2(x, z); r = 13; b.yan = 1; } }
  if (st === 'vurus' || st === 'yetenek' || st === 'atil' || st === 'blok') r = 30; if (st === 'tut' || st === 'savrul' || st === 'olu' || F.t_don) r = 200; const f = acFark(b.gy, h); b.gy += f * (1 - Math.exp(-r * dt));
}
// ── adım çevrimini gidiş yönüne çevirir: öne, yana, geriye. h: çevrim duruşu, d: bekleme duruşu, f: gidiş yönü (gövdeye göre)
export function yonlen(h, d, f, W) {
  const c = Math.cos(f), s = Math.sin(f); if (c > .985) return; const as = Math.abs(s), tw = .5 * Math.sin(2 * f) * W;
  for (let i = 0; i < 2; i++) { const q = i ? 37 : 31, t = i ? 1 : -1, z = h[q + 2], x0 = h[q]; h[q] = x0 * (1 + .25 * as) + z * s * .62; h[q + 2] = z * c * (c < 0 ? .78 : 1) - t * .07 * as * (s * t > 0 ? 1 : -1) * W; h[q + 4] *= c > 0 ? c : c * .45; h[q + 5] += tw * .85; }
  const e = h[3]; h[3] = lp(d[3] * .6, e, Math.max(0, c)) - Math.max(0, -c) * .1 * W; h[5] -= e * s * .55; h[11] += e * s * .25; const k = (1 - Math.max(0, c)) * .8; for (let i = 15; i < 31; i++) h[i] = lp(h[i], d[i], k); for (const i of [4, 7, 10, 13]) h[i] = lp(h[i], d[i], k * .9); h[4] += tw; h[7] -= tw * .5; h[10] -= tw * .5;
}
// ── ivmeden eğim, ani dönüş, darbe dalgaları: hepsi hedef kanallara eklenir
export function katman(F, h, dt, W) {
  const b = F.b, S = Math.sin(b.gy), C = Math.cos(b.gy), L = b.L;
  if (F.yer && !F.suda) { const on = cl((b.ax * S + b.az * C) * .0042, -.3, .2), ya = cl((b.ax * C - b.az * S) * .0042, -.24, .24), st = F.st, g = st === 'serbest' ? 1 : st === 'vurus' || st === 'yetenek' || st === 'blok' ? .62 : 0; if (g) { h[3] += on * g; h[2] += on * .22 * g; h[12] -= on * .5 * g; h[5] -= ya * g; h[14] += ya * .5 * g; if (on < 0) h[1] += on * .3 * g; } }
  // ani dönüş: önce dış ayağa yük, sonra kalça, en son göğüs
  if (b.pv < .3) { b.pv += dt; const t = b.pv, s = b.pvs; h[1] -= .11 * E(t, .07); h[0] -= s * .075 * E(t, .06); h[5] += s * .16 * E(t, .06); h[4] += s * .3 * E(t - .03, .06); h[7] += s * .1 * (E(t - .07, .06) - E(t, .05)); h[10] += s * .2 * (E(t - .09, .07) - E(t, .05) * .8); h[13] += s * .4 * E(t, .07); }
  for (let i = L.length - 1; i >= 0; i--) { const d = L[i]; d.t += dt; if (d.t > d.s) { L.splice(i, 1); continue; } DALGA[d.n](h, d.t, d); }
}
const DALGA = {
  // darbe: temas omzu → göğüs → bel → kalça; baş ters yöne kırbaç gibi gider. y: temas yanı (-1 sağ, 1 sol), o: önden gelen (1) arkadan (-1)
  vur(h, t, { g, y, o }) { h[10] += y * .46 * g * E(t); h[9] -= o * .3 * g * E(t); h[y < 0 ? 57 : 58] += 1.1 * g * E(t, .03); h[7] += y * .24 * g * E(t - .03); h[6] -= o * .2 * g * E(t - .03); h[4] += y * .2 * g * E(t - .065, .06); h[3] -= o * .16 * g * E(t - .065, .06); h[2] -= o * .12 * g * E(t - .07, .07); h[0] += y * .05 * g * E(t - .07, .07); h[13] += y * (.6 * E(t - .012, .04) - .34 * E(t - .1, .07)) * g; h[12] -= o * (.5 * E(t - .012, .04) - .36 * E(t - .1, .07)) * g; h[14] -= y * .3 * g * E(t - .02, .05); h[1] -= .05 * g * E(t - .09, .07); },
  // alttan kalkan vuruş: çene önce
  kaldir(h, t, { g }) { h[12] -= .9 * g * E(t, .04); h[9] -= .3 * g * E(t - .03); h[6] -= .22 * g * E(t - .05); h[1] += .08 * g * E(t - .05, .06); },
  // karna: gövde içine katlanır, baş öne düşer
  karin(h, t, { g }) { h[6] += .34 * g * E(t); h[9] += .24 * g * E(t - .02); h[2] -= .15 * g * E(t - .03, .06); h[12] += .5 * g * E(t - .05, .06); h[1] -= .07 * g * E(t - .06, .07); },
  // blok: bilek → dirsek → omuz → gövde → diz
  blok(h, t, { g, y }) { const w = E(t, .028), d = E(t - .018, .034), o = E(t - .04, .05), k = E(t - .07, .07); h[20] += .8 * g * w; h[28] += .8 * g * w; h[21] += y * .3 * g * w; h[29] += y * .3 * g * w; h[18] -= .17 * g * d; h[26] -= .17 * g * d; h[16] -= .16 * g * d; h[24] -= .16 * g * d; h[57] += .9 * g * o; h[58] += .9 * g * o; h[9] -= .2 * g * o; h[10] += y * .2 * g * o; h[2] -= .12 * g * k; h[1] -= .09 * g * k; h[3] -= .08 * g * k; },
  // ağır temas: dizler yükü alır, gövde kısa süre sıkışır, baş öne iner
  yuk(h, t, { g }) { h[1] -= .13 * g * E(t, .055); h[6] += .12 * g * E(t, .05); h[9] += .1 * g * E(t - .015, .05); h[12] += .2 * g * E(t - .03, .05); h[57] += .8 * g * E(t, .04); h[58] += .8 * g * E(t, .04); },
  // ıska: ağırlık öne geçer, gövde savuruşu tamamlar
  iska(h, t, { g, y }) { const k = E(t, .11); h[2] += .13 * g * k; h[3] += .15 * g * k; h[1] -= .05 * g * k; h[10] += y * .34 * g * k; h[7] += y * .16 * g * k; h[12] -= .1 * g * k; },
  // titreşim: yüzey vuruşundan kollara dönen yankı
  titre(h, t, { g, s }) { const k = Math.sin(t * 62) * Math.exp(-t * 9) * g * cl((s - t) * 8); h[20] += .3 * k; h[28] += .3 * k; h[49] += .22 * k; h[53] += .22 * k; h[9] += .035 * k; h[1] += .012 * k; },
};
export const dalga = (F, n, g = 1, o = {}) => { const L = F.b?.L; if (!L) return; if (L.length > 5) L.shift(); L.push({ n, t: 0, s: .5, g, y: 1, o: 1, ...o }); };
// vuruşun gövdeye göre yönü: {y: temas yanı, o: önden mi}
export const yonu = (F, fx, fz, yan) => { const S = Math.sin(F.yon), C = Math.cos(F.yon), o = -(fx * S + fz * C), x = -(fx * C - fz * S); return { o: cl(o * 1.2, -1, 1), y: yan === 'sag' ? -1 : yan === 'sol' ? 1 : Math.abs(x) > .25 ? Math.sign(x) : 1 }; };
// geri tepme: uçların o anki hızı ters döner; e ne kadarının döndüğü. Yalnız temas olunca çağrılır
const SAG = [15, 16, 17, 18, 20, 21, 22, 49, 50, 51], SOL = [23, 24, 25, 26, 28, 29, 30, 53, 54, 55];
export function tep(F, e = .35, yan = 'iki', yuk = .6) { const is = F.is; if (!is) return; if (yan !== 'sol') for (const c of SAG) is.h[c] *= -e; if (yan !== 'sag') for (const c of SOL) is.h[c] *= -e; is.h[1] = Math.min(is.h[1], 0) * .4; if (yuk) dalga(F, 'yuk', yuk); }
// ıska mı: uzaktaki oyuncuda da aynı sonucu vermesi için yalnız görünen yerlerden bakılır
export const yakinda = (F, m, r) => { const q = F.on(m, 1); for (const d of F.oy.dl) { if (d === F || d.takim === F.takim || !d.canli) continue; if (Math.hypot(d.p.x - q.x, d.p.z - q.z) < r + .4 * d.olc && Math.abs(d.p.y + .9 - q.y) < 2.4) return d; } return null; };
// ───── ayaklar: basan ayak dünyada sabit kalır, kalkınca kilit kademeli çözülür, gövde uzaklaşırsa adım atar
const TILT = .56;
export function ayakla(F, dt, ol, yakin, kay) {
  const b = F.b, is = F.is, x = is.x, d = F.oy.dunya, acik = F.yer && !F.suda && yakin && !kay && Math.abs(x[43]) < .3 && Math.abs(x[45]) < .3 && !(F.dsY > 0) && F.st !== 'tut' && F.st !== 'yerde' && F.st !== 'olu', yw = b.gy + x[44], S = Math.sin(yw), C = Math.cos(yw), st = F.st, kos = st === 'serbest' && !F.kl && b.hz > 1.2, hizli = b.hz > (kos ? 14 : 8.5); is.ay2 = b.ay;
  for (let i = 0; i < 2; i++) {
    const f = b.ay[i], o = b.ay[1 - i], q = i ? 37 : 31, nx = F.p.x + (x[q] * C + x[q + 2] * S) * ol, nz = F.p.z + (x[q + 2] * C - x[q] * S) * ol, nh = x[q + 1], ny = yw + x[q + 5];
    if (!acik || hizli) { f.kil = 0; } else if (f.kil) {
      const ex = f.x - nx, ez = f.z - nz, e = Math.hypot(ex, ez), ey = acFark(ny, f.gy), lim = kos ? .42 : st === 'serbest' ? .15 : .34, don = Math.abs(ey) > (kos ? .9 : .5);
      if (nh > .085) f.kil = 0; // klip ayağı kaldırdı
      else if (e > lim * ol || don) { if (kos) f.kil = 0; else if (o.ad >= o.adS * .75 || e > lim * 1.9 * ol) { f.kil = 0; f.ad = 0; f.x0 = f.ox; f.z0 = f.oz; f.y0 = f.ya; f.adS = cl(.1 + e * .12, .1, .17); f.yk = cl(.05 + e * .22, .06, .17); } }
    }
    if (f.ad < f.adS) { f.ad += dt; const u = cl(f.ad / f.adS), k = sm(.08, .95, u), lx = cl(b.vx * .07, -.3, .3), lz = cl(b.vz * .07, -.3, .3); f.ox = lp(f.x0, lx, k); f.oz = lp(f.z0, lz, k); f.ya = lp(f.y0, 0, k); f.kal = Math.sin(Math.sqrt(u) * Math.PI) * f.yk; if (u >= 1) f.kal = 0; }
    else if (f.kil) { f.ox = f.x - nx; f.oz = f.z - nz; f.ya = acFark(ny, f.gy); f.kal = 0; }
    else { const k = Math.exp(-dt * (kos ? 15 : 13)); f.ox *= k; f.oz *= k; f.ya *= k; if (acik && hizli && !kos) f.kal = yak(f.kal, .075, 30, dt); else f.kal *= k; if (acik && !hizli && nh < .05 && f.kal < .02) { f.kil = 1; f.x = nx + f.ox; f.z = nz + f.oz; f.gy = ny + f.ya; } }
    // zemin: ayağın altındaki gerçek yükseklik ve eğim
    if (yakin && F.yer && !F.suda && F.yh !== undefined) { const wx = nx + f.ox, wz = nz + f.oz, y = cl(d.yer(wx, wz, F.p.y + .45) - F.p.y, -.5, .45), ho = Math.max(0, 1 - Math.abs(x[43]) * 3); f.oy = yak(f.oy, y * ho, f.kil ? 60 : 24, dt); if (Math.abs(y + F.p.y - d.h(wx, wz)) < .03) { const n = d.ar.nor(wx, wz, a1), m = n.y < TILT ? TILT : n.y, k = 1 - Math.exp(-20 * dt); f.nx += (n.x - f.nx) * k; f.ny += (m - f.ny) * k; f.nz += (n.z - f.nz) * k; } else { const k = 1 - Math.exp(-20 * dt); f.nx -= f.nx * k; f.ny += (1 - f.ny) * k; f.nz -= f.nz * k; } f.bas = cl(1 - (nh + f.kal - .02) * 9); } else { f.oy = yak(f.oy, 0, 20, dt); f.nx = f.nz = 0; f.ny = 1; f.bas = 0; }
  }
}
// ───── tutuş: iki gövde tek noktadan çözülür. Tutan önce kendi klibinden gelir, sonra elleri rakibin gövdesine oturur
const TN = { bas: [[2, 0, .05, -.13], [0, 0, -.3, -.1]], el: [[3, 0, 0, .05], null], yakin: [[13, 0, .12, 0], [16, 0, .12, 0]], ip: null };
export function tutusCoz(F) { const d = F.tt; if (!d || !d.is || !F.is || !d.hazir || d.st !== 'tut') { if (F.is?.elH) F.is.elH = null; return; } const t = TN[d.tb]; if (!t) return; const is = F.is, H = is.elH2 ||= [{ p: V(), w: 0 }, { p: V(), w: 0 }]; is.elH = H; const w = cl(d.stT / .12); for (let i = 0; i < 2; i++) { const n = t[i]; if (!n) { H[i].w = 0; continue; } d.is.nok(n[0], n[1], n[2], n[3], H[i].p); H[i].w = w; } is.kur(is.sonP, is.sonY, is.sonO); }
// tutulanın görünen yeri: kalça ellerin üstüne oturur (bas) ya da bilekler ellerde, gövde dışa savrulur (yakin). Oynanıştaki yer değişmez, fark b.of'ta tutulur
export const TASIN = P({ k: [0, 0, 0], kr: [0, 0, 0], b: [-14, 0, 6], g: [-16, 6, 4], h: [-30, 14, 0], R: [-.72, .3, -.62, .95], L: [.66, .5, -.5, .9], fR: [-.12, .2, -.42], Ra: [44, 0], fL: [.14, .08, -.26], La: [36, 0], yR: 0, yL: 0 }, NOTR_), SAVUR = P({ k: [0, 0, 0], kr: [0, 0, 0], b: [-6, 0, 0], g: [-8, 0, 0], h: [-24, 0, 0], R: [-.5, .84, -.2, 1], L: [.5, .84, -.1, 1], fR: [-.1, .02, .04], Ra: [40, 0], fL: [.1, .04, .0], La: [40, 0], yR: 0, yL: 0 }, NOTR_);
export function tutPoz(F, h, ol) {
  const t = F.tutan, b = F.b, is = F.is; if (!t?.is || (F.tb !== 'bas' && F.tb !== 'yakin')) return false; if (!b.tk) { b.tk = 1; b.t0.copy(b.vp); b.ty = b.vy; } const bas = F.tb === 'bas', w = bas ? sm(.03, .4, F.stT) : sm(0, .2, F.stT), A = (bas ? TASIN : SAVUR).v, H = is.r[0].y * ol, N = t.is.elN; for (let i = 0; i < KN; i++) h[i] = lp(h[i], A[i], w); h[43] = -1.52 * w; const n = Math.sin(is.t * 11); h[33] += n * .14 * w; h[39] -= n * .12 * w; h[15] += n * .1 * w; h[23] += Math.cos(is.t * 9) * .12 * w;
  a1.copy(N[0]).add(N[1]).multiplyScalar(.5); let y; if (bas) { y = t.b.gy + Math.PI / 2; a1.y += .17 * ol - H; } else { y = t.b.gy + t.is.x[44]; a1.x += Math.sin(y) * H * .96; a1.z += Math.cos(y) * H * .96; a1.y += .06 - H; y += Math.PI; } a2.copy(b.t0).lerp(a1, w); if (bas) a2.y = lp(b.t0.y, a1.y, w * w); b.gy = b.ty + acFark(b.ty, y) * w; b.of.copy(a2).sub(F.p); return true;
}
// yürümeye başlarken çevrimin, ayakların şu anki yerine en yakın anı seçilir
const FH = new Float32Array(KN); export function fazSec(F) { const x = F.is.x; let en = F.fz, m = 1e9; for (let i = 0; i < 16; i++) { F.kos.oku(i / 16, FH); const c = (FH[33] - x[33]) ** 2 + (FH[39] - x[39]) ** 2 + ((FH[32] - x[32]) ** 2 + (FH[38] - x[38]) ** 2) * .5; if (c < m) { m = c; en = i / 16; } } F.fz = en; }
// havada: kalkış (uzanma) → zirve (ağırlıksız) → düşüş → yere yaklaşınca ayakları aç
export const ZIRVE = P({ k: [0, .03, 0], kr: [4, -8, 0], b: [8, 0, 0], g: [2, 4, 0], h: [0, 4, 0], R: [-.86, .1, .34, .8], L: [.86, .2, .3, .8], Re: 14, Le: -14, fR: [-.13, .3, -.1], Ra: [30, 0], fL: [.12, .44, .2], La: [16, 0] }, NOTR_), UZAN = P({ k: [0, .0, 0], kr: [14, -8, 0], b: [10, 0, 0], g: [4, 0, 0], h: [14, 6, 0], R: [-.84, .16, .24, .92], L: [.84, .22, .2, .92], fR: [-.2, .0, -.1], Ra: [-6, -8], fL: [.18, .02, .2], La: [-16, 8] }, NOTR_);
export function hava(F, h, A, B) { const v = F.v.y, y = F.p.y - (F.yh ?? -99), tg = v < -1 ? y / -v : 9, a = A.v, z = ZIRVE.v, u = UZAN.v, d = B.v, k = sm(7.5, 2.4, v), m = sm(-1.5, -9, v), g = F.st === 'serbest' && tg < .2 ? sm(.2, .05, tg) : 0; for (let i = 0; i < KN; i++) { let x = lp(a[i], z[i], k); x = lp(x, d[i], m); h[i] = lp(x, u[i], g); } }
export { a1, a2, a3, YUK, qa, E };

// ───── temas: vuran uç, isabet anında rakibin gövdesine gerçekten değer. Yalnız görüntü; hasar ve menzil hesabına karışmaz
const KAP = [[4, 2, .15], [2, 1, .19], [1, 0, .18], [0, 12, .12], [12, 13, .09], [0, 15, .12], [15, 16, .09]], w1 = V(), w2 = V(), w3 = V(), w4 = V(), w5 = V(), w6 = V();
// c–d (vuran uzuv) ile gövde kapsülleri arasındaki en kısa boşluk: n içine uçtan yüzeye giden vektör yazılır
const bosluk = (c, d, P_, s, n) => { let en = 1e9; for (let j = 0; j < 4; j++) { w3.copy(c).lerp(d, j / 3); for (const [a, b, r] of KAP) { w1.copy(P_[b]).sub(P_[a]); w2.copy(w3).sub(P_[a]); const u = cl(w2.dot(w1) / (w1.lengthSq() || 1)); w2.copy(P_[a]).addScaledVector(w1, u).sub(w3); const m = w2.length(), q = m - r * s + j * .05; if (q < en) { en = q; n.copy(w2).multiplyScalar(m > 1e-4 ? Math.max(0, m - r * s * .8) / m : 0); } } } return en; };
const AGIR = { koz: .09, mercan: .04 }, UZV = { elSag: [0], esyaSag: [0], elSol: [1], esyaSol: [1], ayakSag: [2], ayakSol: [3], bas: [4], iki: [0, 1], hepsi: [0, 1] };
export function degdir(F, dt, pp, ko) {
  const is = F.is, b = F.b, V_ = F.st === 'vurus' ? F.vk : null; let T_ = b.tm; if (!T_) { if (!V_) return; T_ = b.tm = { k: V(), o: [V(), V(), V(), V()], h: [V(), V(), V(), V(), V()], m: 0, ac: 0, eh: [{ p: V(), w: 0, uz: 1 }, { p: V(), w: 0, uz: 1 }] }; }
  if (V_ !== T_.v) { T_.v = V_; T_.bit = 0; }
  const t = F.kt, son = Math.exp(-dt * 15); let w = 0;
  if (V_ && !T_.bit) { const d = F.vh?.canli && !F.vh.gitti ? F.vh : yakinda(F, 1.35, 1.5), ol = ko.olc || 1;
    if (d?.is && d.hazir && Math.hypot(d.p.x - F.p.x, d.p.z - F.p.z) < (V_.cevre ? 2.6 : 2.3) * Math.max(1, ol)) { w = sm(V_.v - .085, V_.v - .006, t); const P_ = is.P, L = UZV[V_.iz] || [5]; if (w > 0) { T_.l = L; for (const i of L) { const n = T_.h[Math.min(i, 4)]; if (i < 2 && AGIR[F.ad] && V_.iz === 'esyaSag') { /* ağır başlı silah: sap değil, başı gövdenin ön yüzüne oturur */ const u = F.uc(i), Q_ = d.is.P, y = cl(u.y, Q_[12].y, Q_[4].y); w4.copy(Q_[y > Q_[1].y ? 2 : 0]); const m = Math.hypot(w4.x - F.p.x, w4.z - F.p.z) || 1, r = (.2 * d.olc + AGIR[F.ad] * ol) / m; n.set(w4.x + (F.p.x - w4.x) * r - u.x, y - u.y, w4.z + (F.p.z - w4.z) * r - u.z); } else if (i < 2) bosluk(F.uc(i), P_[i ? 10 : 7], d.is.P, d.olc, n); else if (i < 4) bosluk(P_[i === 2 ? 13 : 16], P_[i === 2 ? 12 : 15], d.is.P, d.olc, n); else { w4.copy(P_[i === 4 ? 4 : 1]); w5.set(Math.sin(F.yon), 0, Math.cos(F.yon)); w4.addScaledVector(w5, .17 * ol); bosluk(w4, w4, d.is.P, d.olc, n); } n.clampLength(0, 1.3); } } }
    if (t >= V_.v) T_.bit = 1; }
  for (let i = 0; i < 4; i++) T_.o[i].multiplyScalar(son); T_.k.multiplyScalar(son);
  if (w > 0) { w6.set(0, 0, 0); for (const i of T_.l) { const n = T_.h[Math.min(i, 4)]; if (i < 4) T_.o[i].lerp(n, w); w6.addScaledVector(n, (i < 2 ? .6 : i < 4 ? .55 : 1) / T_.l.length); } w6.y *= .35; w6.clampLength(0, T_.l[0] > 3 ? .55 : .46); T_.k.lerp(w6, w); }
  let m = T_.k.lengthSq(); for (const o of T_.o) m += o.lengthSq(); if (m < 2e-5) { if (T_.ac) { T_.ac = 0; is.ekK = is.ekA = null; if (is.elH === T_.eh) is.elH = null; } return; }
  T_.ac = 1; if (F.tt || F.st === 'tut') return; for (let i = 0; i < 2; i++) { const e = T_.eh[i]; e.w = T_.o[i].lengthSq() > 1e-5 ? 1 : 0; e.p.copy(is.elN[i]).add(T_.o[i]); } is.elH = T_.eh; is.ekK = T_.k; is.ekA = T_.ea ||= [T_.o[2], T_.o[3]]; is.kur(pp, b.gy, ko); is.elH = is.ekK = is.ekA = null;
}
