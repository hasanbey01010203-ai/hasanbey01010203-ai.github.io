// Oyun kuralları ve Suret'in aklı. Tek kişilikte burada, online'da odayı kuranda çalışır.
import { D, gorus, yol as evYol, oda, carpis, bosYer } from './dunya.js';
import { GECE, KURAL, YER_YAZI, YAZI, ESYA, RADYO } from './veri.js';
import { ARABA, KAPIDIS } from './dis.js';
// evin içi ızgaradan, bahçe düz çizgi; ikisi arasında ön kapıdan geçilir
const DIS = 7.9, IC = [0, 6.2];
const bahce = (ax, az, bx, bz) => { const L = []; for (const [w, h] of [[1.35, 2.6]]) { const kes = t => Math.abs(ax + (bx - ax) * t - ARABA.x) < w && Math.abs(az + (bz - az) * t - ARABA.z) < h; let k = 0; for (let t = .05; t < .95; t += .05) k ||= kes(t); if (k) { const s = ax + bx > ARABA.x * 2 ? 1 : -1; for (const z of az < bz ? [ARABA.z - h, ARABA.z + h] : [ARABA.z + h, ARABA.z - h]) if ((z - az) * (z - bz) < 0) L.push([ARABA.x + s * w, z]); } } return [...L, [bx, bz]]; };
const yol = (ax, az, bx, bz) => { const a = az > DIS, b = bz > DIS; if (!a && !b) return evYol(ax, az, bx, bz); if (a && b) return bahce(ax, az, bx, bz); if (b) return [...(evYol(ax, az, ...IC) || []), IC, KAPIDIS, ...bahce(...KAPIDIS, bx, bz)]; return [...bahce(ax, az, ...KAPIDIS), IC, ...(evYol(...IC, bx, bz) || [])]; };
export const ST = ['uyku', 'gez', 'ses', 'kov', 'ara', 'don', 'kac', 'yok'];
export function rast(s) { let a = s >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const karistir = (L, r) => { for (let i = L.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
export const gunNo = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5); };
// gece ayarı; g=-1 günün gecesi
// g > 4: kâbus geceleri, sonu yok. kolay: üst üste kaybedene yardımlı gece
export const kabusAd = g => `Kâbus ${g - 4}`;
export function ayar(g, seed, kolay) {
  if (g >= 0) {
    const G = { can: 3, ...GECE[Math.min(g, 4)] }; if (g > 4) { const n = g - 4, r = rast(g * 977 + 5); G.ad = kabusAd(g); G.p = 6; G.hiz = Math.min(1.29, 1.2 + n * .01); G.duy = Math.min(1.9, 1.35 + n * .05); G.bos = Math.min(2, 1.4 + n * .05); const k = karistir(KURAL.filter(q => !/Aceleci|Kırık|Tek can/.test(q.ad)), r)[0]; k.f(G); if (n % 3 === 0) { G.p = 7; } G.ac = `${k.ad}: ${k.n}`; }
    if (kolay) { G.can = 5; G.hiz *= .84; G.duy *= .7; G.bos *= .7; G.ilk += 25; G.mum = Math.max(.6, G.mum); G.kolay = 1; } return G;
  } const r = rast(seed), G = { can: 3, ...GECE[1 + (r() * 3 | 0)], ad: 'Günün gecesi', kural: [] }; for (const k of karistir([...KURAL], r).slice(0, 2)) { k.f(G); G.kural.push(k); } return G; }
// her oyunda değişen yerleşim: aynı tohum herkeste aynı evi verir
export function dizi(seed, G) {
  const r = rast(seed ^ 0x51ab), K = D.p.kirik, odalar = {}, L = []; K.forEach((k, i) => { if (k[3] !== 'calisma') (odalar[k[3]] ||= []).push(i); });
  const O = karistir(Object.keys(odalar), r); for (let i = 0; L.length < G.p - 1; i++) { const o = odalar[O[i % O.length]]; L.push(o.splice(r() * o.length | 0, 1)[0]); }
  const kod = Array.from({ length: 4 }, () => r() * 10 | 0).join(''), yer = karistir(YER_YAZI.map((_, i) => i), r), ac = karistir([...YAZI], r);
  // görev eşyaları: anahtar bir masada, akü ile bidon odaların kuytusunda
  const r2 = rast(seed ^ 0x7e11), bos = K.map((k, i) => i).filter(i => !L.includes(i) && K[i][3] !== 'calisma' && K[i][2] < 6.9), an = K[bos[r2() * bos.length | 0]], kuytu = O => { const S = []; for (let i = 0; i < D.dol.length; i++) { if (D.dol[i]) continue; const N = D.NX, x = -13 + (i % N + .5) * .25, z = -12.5 + ((i / N | 0) + .5) * .25; if (!D.dol[i - 1] && !D.dol[i + 1] && !D.dol[i - N] && !D.dol[i + N] || !O.includes(oda(x, z)) || D.kapi.some(k => Math.hypot(k.x - x, k.z - z) < 1.5)) continue; S.push([x, z]); } const [x, z] = S[r2() * S.length | 0]; return { p: [x, 0, z], oda: oda(x, z) }; };
  const esya = [{ p: an.slice(0, 3), oda: an[3] }, kuytu([['mutfak'], ['banyo'], ['calisma'], ['cocuk']][r2() * 4 | 0]), kuytu([['yemek'], ['kutuphane'], ['ayna'], ['yatak']][r2() * 4 | 0])];
  return { esya, kirik: [...L.map(i => ({ p: K[i].slice(0, 3), oda: K[i][3] })), { p: [D.p.kasa[0], .56, D.p.kasa[2] + .1], oda: 'calisma', kasa: 1 }], kod, yazi: yer.map((y, i) => i < 4 ? { y, sira: i, m: kod[i] } : { y, m: ac[i - 4] }), kapi: D.kapi.map(() => r() < .28 ? 1 : 0), notSira: karistir(D.p.not.map((_, i) => i), r) };
}
const ILERI = o => [-Math.sin(o.yaw), -Math.cos(o.yaw)];
// oyuncu (x,z) noktasını bir aynada görüyor mu? 'el', ayna sırası ya da null
export function aynada(o, x, z, y = 1.4, uzak = 9) {
  const [fx, fz] = ILERI(o), dx = x - o.x, dz = z - o.z, L = Math.hypot(dx, dz) || .01;
  if (o.ayna && L < uzak && -(dx * fx + dz * fz) / L > .9 && gorus(o.x, o.z, x, z, y)) return 'el';
  for (const a of D.ayna) {
    const d = (o.x - a.p.x) * a.n.x + (o.z - a.p.z) * a.n.z, e = (x - a.p.x) * a.n.x + (z - a.p.z) * a.n.z; if (d < .1 || e < .1 || d > (a.b ? 10 : 7) || L > 12) continue;
    const k = d / (d + e), hx = o.x + (x - 2 * e * a.n.x - o.x) * k, hz = o.z + (z - 2 * e * a.n.z - o.z) * k; if (Math.hypot(hx - a.p.x, hz - a.p.z) > a.w / 2) continue;
    const hy = 1.6 + (y - 1.6) * k; if (Math.abs(hy - a.p.y) > a.h / 2) continue; const vx = hx - o.x, vz = hz - o.z, V = Math.hypot(vx, vz); if ((vx * fx + vz * fz) / V < .72) continue;
    const ox = hx + a.n.x * .12, oz = hz + a.n.z * .12; if (gorus(o.x, o.z, ox, oz, 1.75) && gorus(ox, oz, x, z, Math.max(1.75, y))) return a.i;
  }
  return null;
}
const DUR = { x: 0, z: 0, yaw: 0, pit: 0, hiz: 0, com: 0, fen: 1, ayna: 0, sak: -1, hap: -1, ses: 0 };
export class Oyun {
  constructor({ seed, G, olay, tek }) { Object.assign(this, { seed, G, olay, tek, t: 0, dz: dizi(seed, G), oy: new Map(), al: new Set(), es: new Set(), rad: [0, 0, 0, 0], arac: 0, tak: 0, kasa: 0, final: 0, acik: 0, bitti: 0, yak: 0, huzur: 0, muzB: 0, r: rast(seed ^ 0x99) }); this.s = { x: 9, z: -9, yaw: 0, st: 'uyku', hiz: 0, yol: null, pi: 0, dur: 0, far: 0, gorT: 99, donT: 0, uz: 0 }; this.uzak(1); }
  ekle(id, ad) { const i = this.oy.size, o = { id, ad, ...DUR, x: [0, .8, -.8, 0][i], z: [5.6, 5.9, 5.9, 6.2][i], can: this.G.can }; this.oy.set(id, o); return o; }
  cikar(id) { this.oy.delete(id); this.hepsiMi(); }
  girdi(id, m) { const o = this.oy.get(id); if (!o || o.hap >= 0 || o.olu || o.bin) return; const [x, z, yaw, pit, hiz, com, fen, ayna, sak, mik] = m; if (![x, z, yaw, pit, hiz].every(Number.isFinite)) return; const es = o.sak; Object.assign(o, { x, z, yaw, pit, hiz, com, fen, ayna, sak, mik: Math.max(0, Math.min(1, +mik || 0)) }); if (z > DIS && !this.disari) { this.disari = 1; this.huzur = Math.max(this.huzur, 5.5); this.olay({ e: 'disari', id }); } if (sak >= 0 && es < 0) { o.sakGor = this.s.st === 'kov' && this.s.hed === id && this.s.gorT < .9; o.sakT = this.t; o.aran = this.s.st === 'kov' || this.s.st === 'ara'; } }
  canli() { return [...this.oy.values()].filter(o => o.hap < 0 && !o.olu && !o.bin); }
  hepsiMi() { const L = [...this.oy.values()]; if (!this.bitti && L.length && L.every(o => o.hap >= 0 || o.bin)) this.bit(L.some(o => o.bin) ? 'kac' : 'kayip'); }
  bit(k) { if (this.bitti) return; this.bitti = 1; this.olay({ e: 'bitti', k, t: this.t, yak: this.yak }); }
  yakin(o, x, z, u) { return Math.hypot(o.x - x, o.z - z) < u; }
  komut(id, c) {
    const o = this.oy.get(id); if (!o || this.bitti || o.olu || (o.hap >= 0 && c.k !== 'rep') || o.bin) return;
    if (c.k === 'kapi') { const k = D.kapi[c.i]; if (!k || !this.yakin(o, k.x, k.z, 2.6)) return; if (k.h && [...this.canli(), this.s].some(q => Math.abs(q.x - k.x) < (k.ax === 'x' ? .75 : .32) && Math.abs(q.z - k.z) < (k.ax === 'x' ? .32 : .75))) return; this.olay({ e: 'kapi', i: c.i, ac: k.h ? 0 : 1, x: o.x, z: o.z }); this.duyur(k.x, k.z, o.com ? 2 : 5); }
    else if (c.k === 'kirik') { const k = this.dz.kirik[c.i]; if (!k || this.al.has(c.i) || (k.kasa && !this.kasa) || !this.yakin(o, k.p[0], k.p[2], 2.6)) return; this.al.add(c.i); this.olay({ e: 'kirik', i: c.i, id, n: this.al.size }); this.duyur(k.p[0], k.p[2], 6); }
    else if (c.k === 'kasa') { if (this.kasa || !this.yakin(o, D.p.kasa[0], D.p.kasa[2], 2.8)) return; if (String(c.kod) === this.dz.kod) { this.kasa = 1; this.olay({ e: 'kasa', id }); this.duyur(o.x, o.z, 8); } else { this.olay({ e: 'kasaY', id }); this.duyur(o.x, o.z, 5); } }
    else if (c.k === 'esya') { const k = this.dz.esya[c.i]; if (!k || this.es.has(c.i) || !this.yakin(o, k.p[0], k.p[2], 2.6)) return; this.es.add(c.i); this.olay({ e: 'esya', i: c.i, id }); this.duyur(k.p[0], k.p[2], c.i ? 7 : 4); }
    else if (c.k === 'radyo') { const q = RADYO[c.i]; if (!q || this.rad[c.i] > this.t || !this.yakin(o, q[0], q[2], 2.6)) return; this.rad[c.i] = this.t + 20; const e = ESYA.findIndex((_, i) => !this.es.has(i)), k = this.dz.kirik.findIndex((k, i) => !k.kasa && !this.al.has(i)), s = this.s; this.olay({ e: 'radyo', i: c.i, id, m: e >= 0 ? ['e', e, this.dz.esya[e].oda] : k >= 0 ? ['k', k, this.dz.kirik[k].oda] : ['x'] }); if (!this.final && this.huzur <= 0 && /gez|ara|ses/.test(s.st) && Math.hypot(s.x - q[0], s.z - q[2]) < 17) Object.assign(s, { st: 'ses', hd: [q[0], q[2]], yol: null, dur: 0, cek: this.t + 13 }); }
    else if (c.k === 'araba') { if (!this.acik || c.n !== this.arac || !this.yakin(o, ARABA.x, ARABA.z, 3.8)) return; if (this.arac < 2) { this.arac++; this.olay({ e: 'araba', n: this.arac, id }); } else { o.bin = 1; this.olay({ e: 'bindi', id }); this.hepsiMi(); } }
    else if (c.k === 'tak') { if (this.al.size <= this.tak || !this.yakin(o, 0, -3.4, 3.4)) return; if (this.al.size >= this.G.p && this.es.size < ESYA.length) return this.olay({ e: 'eksik', id }); this.tak = this.al.size; this.olay({ e: 'tak', n: this.tak, id }); if (this.tak >= this.G.p) this.finalBasla(); }
    else if (c.k === 'sec') { if (this.acik && this.yakin(o, 0, -3.4, 3.4)) this.bit(c.s === 'kir' ? 'kir' : 'gec'); }
    else if (c.k === 'muz') { const m = D.p.muzik; if (this.t < this.muzB || !this.yakin(o, m[0], m[2], 2.6)) return; this.muzB = this.t + 45; this.olay({ e: 'muz' }); if (!this.final && this.s.st !== 'uyku' && this.s.st !== 'yok') { Object.assign(this.s, { st: 'ses', hd: [m[0] + .5, m[2] + .8], yol: null, dur: 0, cek: this.t + 12 }); this.olay({ e: 'cek', id }); } }
    else if (c.k === 'kurtar') { const q = this.oy.get(c.i); if (!q || q.hap < 0) return; const a = D.ayna[q.hap]; if (!this.yakin(o, a.p.x, a.p.z, 3)) return; const p = { x: a.p.x + a.n.x * .8, z: a.p.z + a.n.z * .8 }; carpis(p, .28); q.hap = -1; Object.assign(q, p); this.olay({ e: 'kurtul', id: c.i, kim: id, x: p.x, z: p.z }); this.huzur = Math.max(this.huzur, 5); }
    else if (c.k === 'rep') this.olay({ e: 'rep', id, i: c.i & 3 });
  }
  duyur(x, z, u) { const s = this.s; if (this.final || this.huzur > 0 || !/gez|ara|ses/.test(s.st) || (s.cek || 0) > this.t) return; if (Math.hypot(s.x - x, s.z - z) < u * this.G.duy) Object.assign(s, { st: 'ses', hd: [x, z], yol: null, dur: 0 }); }
  finalBasla() { this.final = 30; this.olay({ e: 'final' }); this.uzak(1); this.s.st = 'kov'; this.huzur = 4; this.s.yol = null; }
  uzak(hepten) { let en = -1, b = null; for (let i = 0; i < 30; i++) { const [x, z] = bosYer(this.r); let d = 99; for (const o of this.oy.values()) d = Math.min(d, Math.hypot(o.x - x, o.z - z)); if (!this.oy.size) d = Math.hypot(x, z - 5); if (d > en) { en = d; b = [x, z]; } } if (hepten) { this.s.x = b[0]; this.s.z = b[1]; this.s.yol = null; } return b; }
  kac() { const s = this.s; s.st = 'kac'; s.kacT = this.final ? 3 : 7; s.yol = null; s.hd = this.uzak(); this.olay({ e: 'ciglik', x: s.x, z: s.z }); }
  bakan() { const s = this.s; for (const o of this.canli()) if (o.sak < 0 && !(o.com && !o.ayna && false)) { const a = aynada(o, s.x, s.z, 1.45, 8); if (a !== null) return [o, a]; } return null; }
  adim(dt) {
    if (this.bitti) return; this.t += dt; this.huzur -= dt; const s = this.s;
    if (this.final) { this.final = Math.max(.001, this.final - dt); if (this.final <= .001 && !this.acik) { this.acik = 1; this.olay({ e: 'acik' }); } }
    for (const o of this.oy.values()) { o.ses = o.hiz < .3 ? 0 : o.com ? 1 : o.hiz > 2.7 ? 9 : 4.5; o.kon = o.mik > .12 ? 3 + o.mik * 11 : 0; if (o.olu && this.t > o.olu) { o.olu = 0; o.x = 0; o.z = 5.6; o.sak = -1; this.olay({ e: 'dog', id: o.id, x: 0, z: 5.6 }); this.uzak(1); this.huzur = 12; s.st = this.final ? 'kov' : 'gez'; } }
    if (s.st === 'yok') { s.hiz = 0; return; } if (s.st === 'uyku') { if (this.t > this.G.ilk) { s.st = 'gez'; this.olay({ e: 'uyandi' }); } return; }
    // aynada kendini görürse donar
    if (s.st !== 'kac') {
      const b = this.bakan(); if (b) { if (s.st !== 'don') { s.once = s.st; s.st = 'don'; if (this.t - (s.sonDon || -9) > 2.5) s.donT = 0; this.olay({ e: 'don', id: b[0].id, a: b[1] }); } s.sonDon = this.t; s.donT += dt; s.hiz = 0; s.gorT = 0; s.hed = b[0].id; s.son = [b[0].x, b[0].z]; s.uz = 0; if (s.donT > (this.final ? 1.8 : 3)) { s.donT = 0; this.kac(); this.olay({ e: 'kacti', id: b[0].id }); } return; }
      if (s.st === 'don') { if (this.t - s.sonDon < .45) { s.hiz = 0; return; } s.st = 'kov'; s.yol = null; }
    }
    const G = this.G, C = this.canli(); let gor = null, gd = 99, duy = null; s.gorT += dt; s.uz += dt;
    for (const o of C) { const dx = o.x - s.x, dz = o.z - s.z, d = Math.hypot(dx, dz); if (this.huzur > 0 && !this.final) continue; const on = (dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw)) / (d || 1), sak = o.sak >= 0 && !o.sakGor;
      if (!sak && d < (o.com ? 4.5 : 8.5) * (o.fen ? 1 : .7) * (this.final ? 3 : 1) && (on > .25 || d < 1.6 || s.st === 'kov') && gorus(s.x, s.z, o.x, o.z, o.com ? 1 : 1.45)) { if (d < gd) { gd = d; gor = o; } } else if (!sak && d < o.ses * G.duy) duy = o; else if (d < o.kon * G.duy) { duy = o; o.sesli = 1; } }
    for (const o of C) if (o !== duy) o.sesli = 0; let hiz = 0;
    if (gor) { s.far += dt * (gd < 3 ? 4 : 1.7); if ((s.far > .7 || s.st === 'kov') && s.st !== 'kac') { if (s.st !== 'kov') { s.st = 'kov'; s.yol = null; this.olay({ e: 'kov', id: gor.id }); } s.hed = gor.id; s.gorT = 0; s.son = [gor.x, gor.z]; s.uz = 0; } } else s.far = Math.max(0, s.far - dt * .5);
    if (this.final && s.st !== 'kac') { s.st = 'kov'; let en = null, m = 99; for (const o of C) { const d = Math.hypot(o.x - s.x, o.z - s.z); if (d < m) { m = d; en = o; } } if (en) { s.hed = en.id; s.son = [en.x, en.z]; s.gorT = 0; } }
    if (duy && /gez|ara/.test(s.st) && (s.cek || 0) < this.t) { if (duy.sesli) this.olay({ e: 'duydu', id: duy.id }); s.st = 'ses'; s.hd = [duy.x, duy.z]; s.yol = null; s.dur = 0; s.uz = 0; duy.sesli = 0; }
    if (s.st === 'kov') {
      hiz = (this.final ? 2.75 : 2.72) * G.hiz; if (s.gorT < 1.4) { const o = this.oy.get(s.hed); if (o && o.hap < 0 && (o.sak < 0 || o.sakGor)) s.son = [o.x, o.z]; } if (this.huzur > 0 && this.final) hiz = 0;
      s.yt = (s.yt || 0) - dt; if (s.yt <= 0 || !s.yol) { s.yt = .3; s.yol = yol(s.x, s.z, ...s.son); s.pi = 0; } if (s.gorT > 1.4 && (!s.yol || s.pi >= s.yol.length || Math.hypot(s.x - s.son[0], s.z - s.son[1]) < .6)) { s.st = 'ara'; s.araT = 9; s.yol = null; s.dur = 1.2; }
    } else if (s.st === 'kac') { hiz = 4.6; s.kacT -= dt; if (!s.yol) { s.yol = yol(s.x, s.z, ...s.hd); s.pi = 0; } if (s.kacT <= 0 || !s.yol || s.pi >= s.yol.length) { s.st = this.final ? 'kov' : 'gez'; s.yol = null; s.dur = this.final ? 0 : 3; this.huzur = this.final ? 0 : 9; } }
    else if (s.dur > 0) { s.dur -= dt; s.yaw += Math.sin(this.t * .9) * dt * .7; }
    else if (s.st === 'ses') { hiz = 1.75 * G.hiz; if (!s.yol) { s.yol = yol(s.x, s.z, ...s.hd); s.pi = 0; } if (!s.yol || s.pi >= s.yol.length) { s.st = 'ara'; s.araT = 7; s.yol = null; s.dur = (s.cek || 0) > this.t ? 7 : 1.6; } }
    else if (s.st === 'ara') { hiz = 1.45 * G.hiz; s.araT -= dt; if (!s.yol || s.pi >= s.yol.length) { if (s.yol) s.dur = .8 + this.r() * 1.2; const [x, z] = s.son || [s.x, s.z]; let b = null; for (let i = 0; i < 12; i++) { const q = bosYer(this.r); if (Math.hypot(q[0] - x, q[1] - z) < 5) { b = q; break; } } s.yol = yol(s.x, s.z, ...(b || bosYer(this.r))); s.pi = 0; } if (s.araT < 0) { s.st = 'gez'; s.yol = null; for (const o of C) if (o.sak >= 0 && o.aran) { o.aran = 0; this.olay({ e: 'atlatti', id: o.id }); } } }
    else if (s.st === 'gez') { hiz = 1.12 * G.hiz; if (!s.yol || s.pi >= s.yol.length) { if (s.yol) s.dur = .6 + this.r() * 2.4; let h = bosYer(this.r); const o = C[this.r() * C.length | 0]; if (o && this.huzur <= 0 && (s.uz > 38 || this.r() < .4)) for (let i = 0; i < 30; i++) { const q = bosYer(this.r); if (Math.hypot(q[0] - o.x, q[1] - o.z) < (s.uz > 38 ? 3.5 : 6.5)) { h = q; break; } } s.yol = yol(s.x, s.z, ...h); s.pi = 0; } }
    // yürü, yolundaki kapıyı aç
    const bas = [s.x, s.z]; if (hiz && s.yol) { let k = hiz * dt; while (k > 0 && s.pi < s.yol.length) { const [x, z] = s.yol[s.pi], dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz); const kp = D.kapi.find(q => q.a < .6 && Math.abs(q.x - (s.x + dx / (d || 1) * .45)) < (q.ax === 'x' ? .6 : .4) && Math.abs(q.z - (s.z + dz / (d || 1) * .45)) < (q.ax === 'x' ? .4 : .6)); if (kp) { s.kt = (s.kt || 0) + dt; if (!kp.h && s.kt > (s.st === 'gez' ? .9 : .3)) { this.olay({ e: 'kapi', i: kp.i, ac: 1, x: s.x, z: s.z, h: s.st === 'kov' || s.st === 'kac' ? 1 : 0 }); s.kt = 0; } break; } s.kt = 0; if (d < .02 || d <= k) { s.x = x; s.z = z; s.pi++; k -= d; } else { s.x += dx / d * k; s.z += dz / d * k; k = 0; } } }
    const vx = s.x - bas[0], vz = s.z - bas[1]; s.hiz = Math.hypot(vx, vz) / dt; if (s.hiz > .1) { const h = Math.atan2(vx, vz); let e = h - s.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); s.yaw += e * Math.min(1, dt * 7); }
    if (s.st !== 'kac' && !(this.huzur > 0)) for (const o of C) { const sak = o.sak >= 0; if (sak && !o.sakGor) continue; const d = Math.hypot(o.x - s.x, o.z - s.z); if (d < (sak ? 1.5 : .82) && (sak || gorus(s.x, s.z, o.x, o.z, 1)) && /kov|ses|ara|gez/.test(s.st)) { this.yakala(o); break; } }
  }
  yakala(o) {
    this.yak++; const s = this.s; if (this.oy.size === 1) { o.can--; o.olu = this.t + 3.4; s.st = 'yok'; this.olay({ e: 'yak', id: o.id, can: o.can }); if (o.can <= 0) { o.olu = 1e9; this.bekle = 1; this.bitti = 0; this.kayT = this.t + 3; } }
    else { const L = D.ayna.filter(a => !a.b && ![...this.oy.values()].some(q => q.hap === a.i)); const a = L[this.r() * L.length | 0]; o.hap = a.i; o.sak = -1; o.x = a.p.x + a.n.x * .5; o.z = a.p.z + a.n.z * .5; this.olay({ e: 'yak', id: o.id, hap: a.i }); this.uzak(1); this.huzur = this.final ? 3 : 10; s.st = this.final ? 'kov' : 'gez'; this.hepsiMi(); }
  }
  son(dt) { if (this.kayT && this.t > this.kayT) { this.kayT = 0; this.bit('kayip'); } }
  goruntu() { const s = this.s, k = v => Math.round(v * 100) / 100; return { t: 'd', s: [k(s.x), k(s.z), k(s.yaw), ST.indexOf(s.st), k(s.hiz)], f: k(this.final), z: k(this.t), o: [...this.oy.values()].map(o => [o.id, k(o.x), k(o.z), k(o.yaw), k(o.pit), k(o.hiz), o.com, o.fen, o.ayna, o.sak, o.hap, o.bin || 0]) }; }
}
