// Tek kişilik: "şunu yen" görevleri, sonra bitmeyen meydan okuma
import { V, cl, rs, PI2, sec } from './mat.js'; import { KISI } from './dovus.js'; import { Zeka } from './zeka.js'; import { Rota } from './rota.js';
const B = (ad, o = {}) => ({ ad, ...o });
// yer: [x, z] ; L: [karakter, sayı, seçenek]
export const GOREV = [
  { y: 'Meydan', k: [0, 9], s: '3 tahta kuklayı yen', L: [['kukla', 3, { sev: .05 }]] },
  { y: 'Meydan yolu', k: [34, 34], s: '3 haydutu yen', L: [['haydut', 3, { sev: .15 }]] },
  { y: 'Değirmen', k: [82, 96], s: '5 haydutu yen', L: [['haydut', 5, { sev: .2 }]] },
  { y: 'Değirmen', k: [92, 100], s: 'Haydutbaşı Sülo’yu yen', p: 'Bu tepenin buğdayı da benim, yolu da!', L: [['haydut', 1, { isim: 'Haydutbaşı Sülo', olc: 1.28, can: 190, sev: .45, dev: 14, reis: 1, ton: 0x9a3a2a }], ['haydut', 2, { sev: .2 }]] },
  { y: 'Liman', k: [2, 112], s: '4 korsanı yen', L: [['korsan', 4, { sev: .3 }]] },
  { y: 'Liman', k: [4, 120], s: 'Mercan’ı yen', p: 'Limana izinsiz giren, dalgayı yer.', L: [['mercan', 1, { sev: .45, reis: 1, can: 170 }]] },
  { y: 'Harabe', k: [44, -44], s: '4 kukla ve 2 haydutu yen', L: [['kukla', 4, { sev: .3 }], ['haydut', 2, { sev: .3 }]] },
  { y: 'Harabe', k: [46, -50], s: 'Taş Bekçi’yi yen', p: 'Bin yıldır uyuyordum...', L: [['bekci', 1, { sev: .4, reis: 1, can: 260 }]] },
  { y: 'Orman', k: [-96, -44], s: '6 haydutu yen', L: [['haydut', 6, { sev: .35 }]] },
  { y: 'Orman', k: [-104, -48], s: 'Hurda’yı yen', p: 'Yeni eldivenimi denemek için gönüllü geldi!', L: [['hurda', 1, { sev: .5, reis: 1, can: 185 }]] },
  { y: 'Göl', k: [-84, 20], s: '5 kuklayı yen', L: [['kukla', 5, { sev: .45, can: 50 }]] },
  { y: 'Göl', k: [-82, 28], s: 'Poyraz’ı yen', p: 'Rüzgâr kimseyi beklemez.', L: [['poyraz', 1, { sev: .55, reis: 1, can: 180 }]] },
  { y: 'Kumsal', k: [-96, 104], s: '5 korsanı yen', L: [['korsan', 5, { sev: .45 }]] },
  { y: 'Kumsal', k: [-98, 108], s: 'Zerre’yi yen', p: 'Saatin doldu.', L: [['zerre', 1, { sev: .55, reis: 1, can: 190 }]] },
  { y: 'Peri Bacaları', k: [122, 24], s: '2 Taş Bekçi’yi yen', L: [['bekci', 2, { sev: .4, can: 170 }]] },
  { y: 'Peri Bacaları', k: [124, 30], s: 'Perde’yi yen', p: 'Işıklar sönsün, oyun başlasın.', L: [['perde', 1, { sev: .6, reis: 1, can: 195 }]] },
  { y: 'Liman', k: [0, 108], s: 'Gümbür’ü yen', p: 'Davulu duyan kaçar, kaçmayan oynar!', L: [['gumbur', 1, { sev: .6, reis: 1, can: 220 }]] },
  { y: 'Dağ yolu', k: [-36, -94], s: '4 haydut ve 3 korsanı yen', L: [['haydut', 4, { sev: .5 }], ['korsan', 3, { sev: .5 }]] },
  { y: 'Zirve', k: [-27, -148], s: 'Ayaz’ı yen', p: 'Buraya kadar çıktın ha? Kaymaya hazır ol!', L: [['ayaz', 1, { sev: .68, reis: 1, can: 200 }]] },
  { y: 'Değirmen', k: [84, 98], s: 'Süreyya’yı yen', p: 'Yıldızlar bu dövüşü çoktan yazdı.', L: [['sureyya', 1, { sev: .68, reis: 1, can: 195 }]] },
  { y: 'Yanardağ', k: [92, -78], s: '3 Taş Bekçi’yi yen', L: [['bekci', 3, { sev: .5, can: 170 }]] },
  { y: 'Yanardağ', k: [94, -80], s: 'Köz’ü yen', p: 'Demir tavında dövülür. Sen de öyle.', L: [['koz', 1, { sev: .72, reis: 1, can: 240 }]] },
  { y: 'Meydan', k: [0, 0], s: 'Ada şampiyonu Boğaç’ı yen', p: 'Er meydanına hoş geldin!', L: [['bogac', 1, { sev: .82, reis: 1, can: 290, kozlu: 1 }]] },
];
export const HEPSI = ['bogac', 'poyraz', 'koz', 'ayaz', 'gumbur', 'mercan', 'hurda', 'perde', 'zerre', 'sureyya', 'yanki', 'lal'], YK = [['Meydan', 0, 6], ['Liman', 2, 112], ['Harabe', 44, -46], ['Orman', -98, -44], ['Göl', -84, 22], ['Kumsal', -96, 104], ['Peri Bacaları', 122, 26], ['Değirmen', 84, 98]];
export const sonsuz = n => { const [y, x, z] = YK[(n * 3 + (n >> 3)) % YK.length], s = Math.min(.9, .5 + n * .03); if (n % 2 === 1) { const a = HEPSI[((n >> 1) * 7 + 10) % HEPSI.length], c = 180 + n * 12; return { y, k: [x, z], s: `${KISI[a].isim} rövanş istiyor, yen`, L: [[a, 1, { sev: s, reis: 1, can: c, kozlu: n > 4 }]], sz: n }; } const t = [['haydut', 'haydut'], ['korsan', 'korsan'], ['kukla', 'kukla'], ['bekci', 'Taş Bekçi']][(n >> 1) % 4], k = t[0] === 'bekci' ? Math.min(4, 2 + (n >> 3)) : Math.min(9, 5 + (n >> 2)); return { y, k: [x, z], s: `${k} ${t[1]} yen`, L: [[t[0], k, { sev: s, can: KISI[t[0]].can * (1 + n * .05) }]], sz: n }; };
export class Gorev {
  constructor(oy, kayit) { this.oy = oy; this.ky = kayit; this.z = new Zeka(oy); this.D = []; this.no = 0; this.bek = 1.2; this.ro = new Rota(oy.dunya); }
  get n() { return this.ky.g || 0; }
  get g() { return this.n < GOREV.length ? GOREV[this.n] : sonsuz(this.n - GOREV.length); }
  kuv() { return 1 + Math.min(.45, this.n * .018); } // ilerledikçe güçlen
  basla() { this.temizle(); this.kur = 0; const g = this.g; this.ro.hedef(g.k[0], g.k[1]); this.kalan = g.L.reduce((a, l) => a + l[1], 0); this.top = this.kalan; this.oy.ui?.gorev?.(g, this.n, this.kalan, this.top); }
  // yol oku: yakında düşman, uzakta yürünebilir yolun ilerisi
  ok(b) { const g = this.g; if (this.bek > 0) return null; if (this.kur) { let en = null, m = 1e9; for (const d of this.D) if (d.canli && !d.gitti) { const u = d.p.distanceTo(b.p); if (u < m) { m = u; en = d; } } if (!en) return null; if (m < 18 && Math.abs(en.p.y - b.p.y) < 5 || Math.hypot(b.p.x - g.k[0], b.p.z - g.k[1]) < 14) return { p: en.p, u: m, d: en }; } const p = this.ro.sonraki(b.p.x, b.p.z, 7) || V(g.k[0], 0, g.k[1]); p.y = this.oy.dunya.yer(p.x, p.z, 999); const q = V(g.k[0], 0, g.k[1]); q.y = this.oy.dunya.h(q.x, q.z); return { p, son: q, u: Math.hypot(b.p.x - q.x, b.p.z - q.z) }; }
  temizle() { for (const d of this.D) if (!d.gitti) this.oy.cikar(d); this.D = []; }
  yerBul(x, z, R) { const dn = this.oy.dunya; for (let i = 0; i < 30; i++) { const a = rs(PI2), r = R * Math.sqrt(rs(.1, 1)), X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, y = dn.h(X, Z); if (y < .2 || dn.ar.nor(X, Z, V()).y < .8) continue; const p = V(X, dn.yer(X, Z, y + 2), Z), q = p.clone(); if (dn.it(q, .7, 1.7) || p.distanceTo(q) > .01 || p.y > y + 1.5) continue; return p; } const p = V(x, 0, z); p.y = dn.h(x, z); return p; }
  dogur() { const g = this.g, oy = this.oy; this.kur = 1; let i = 0; const yum = Math.max(.7, 1 - (this.ky.dus || 0) * .1); for (const [ad, n, o] of g.L) for (let j = 0; j < n; j++) { const p = this.yerBul(g.k[0], g.k[1], o.reis ? 2 : 4 + n), id = 'd' + (++this.no), k = KISI[ad]; const d = oy.ekle(id, ad, { x: p.x, z: p.z, y: p.y, yon: oy.ben ? Math.atan2(oy.ben.p.x - p.x, oy.ben.p.z - p.z) : 0, takim: 'dusman', isim: o.isim, olc: o.olc || k.olc || 1, can: Math.round((o.can || k.can) * yum), guc: (k.dus ? .62 : .72) * yum * (1 + this.n * .006), bot: { sev: o.sev, ev: p.clone(), gor: 34, uyu: 1, kac: o.reis ? 1 : 2 } }); d.reis = o.reis; d.dev = o.dev || k.dev; d.gorv = 1; if (o.ton) d.tonA = o.ton; if (o.kozlu) d.koz = 70; d.dmz = 1; this.D.push(d); i++; } if (g.p) { const r = this.D.find(d => d.reis); oy.ui?.konus?.(r, g.p); r.bot.poz = 1.1; } oy.ses('zil', oy.ben?.p, 1); }
  guncelle(dt) { const oy = this.oy, b = oy.ben, g = this.g; for (const d of oy.dl) if (d.bot) { if (this.ara) { d.gd.mx = d.gd.mz = d.gd.blok = 0; } else this.z.guncelle(d, dt); } if (!b) return; if (this.bek > 0) { this.bek -= dt; if (this.bek <= 0) this.basla(); return; }
    const u = Math.hypot(b.p.x - g.k[0], b.p.z - g.k[1]); if (!this.kur) { if (u < 30 && b.canli && Math.abs(b.p.y - this.oy.dunya.h(g.k[0], g.k[1])) < 9) this.dogur(); } this.uz = u; const hy = oy.dunya.h(g.k[0], g.k[1]); for (const d of this.D) if (d.canli && !d.gitti && d.st === 'serbest') { const X = Math.hypot(d.p.x - g.k[0], d.p.z - g.k[1]); d.kay_ = (X > 30 || d.p.y < hy - 9) && d.p.distanceTo(b.p) > 9 ? (d.kay_ || 0) + dt : 0; if (d.kay_ > 1.6) { d.kay_ = 0; oy.fx.duman(d.p.clone().setY(d.p.y + .8), 12, .9, 0xffffff, 3); const p = this.yerBul(g.k[0], g.k[1], 5); d.p.copy(p); d.v.set(0, 0, 0); oy.fx.duman(p.clone().setY(p.y + .8), 12, .9, 0xffffff, 3); } }
    if (!b.canli) { this.ol = (this.ol || 0) + dt; if (this.ol > 3.2) { this.ol = 0; this.ky.dus = (this.ky.dus || 0) + 1; this.canlan(); } } else { this.ol = 0; if (oy.t - (b.sonVurT || -9) > 5 && oy.t - (b.sonv || -9) > 3 && b.can < b.tam) b.can = Math.min(b.tam, b.can + b.tam * .09 * dt); } }
  canlan() { const oy = this.oy, g = this.g, a = rs(PI2); const p = this.yerBul(g.k[0] + Math.cos(a) * 19, g.k[1] + Math.sin(a) * 19, 4); for (const d of this.D) if (d.canli) { d.can = Math.min(d.tam, d.can + d.tam * .35); d.kozA && d.kozBit(); } oy.ben.dogur(p.x, p.z, p.y); oy.ben.bak(V(g.k[0], 0, g.k[1])); oy.bakis = oy.ben.yon; oy.karart = 0; oy.ui?.yenik?.(0); }
  yenildi(d, k) { const oy = this.oy, g = this.g; if (d === oy.ben) { if (k?.bot) k.bot.sev_ = 1; oy.karart = .55; oy.ui?.yenik?.(1, k); return; } if (!d.gorv) return; this.kalan--; oy.ui?.sayac?.(this.kalan, this.top); this.ky.y = (this.ky.y || 0) + 1; oy.sonra(2.4, () => { if (!d.gitti) { oy.fx.duman(d.p.clone().setY(d.p.y + .5), 14, .9, 0xffffff, 3); oy.fx.sac(8, d.p, { tip: 2, h: 4, yu: 3, s: .16, t: .7, r: [0xffe27a, 0xffffff], g: 0 }); oy.cikar(d); } }); if (this.kalan <= 0) { const eski = this.n; const yk = g.L.map(l => l[0]).find(a => HEPSI.includes(a) && !this.ky.kyf[a]); if (yk) this.ky.kyf[yk] = 1; this.ky.g = eski + 1; this.ky.dus = 0; this.ky.kaydet?.(); this.guclendir(); oy.ses('zafer', oy.ben.p, 1); oy.ui?.bitti?.(eski, GOREV.length, yk); this.bek = 3.4; this.kur = 1; } else this.ky.kaydet?.(); }
  guclendir() { const b = this.oy.ben; if (!b) return; const k = this.kuv(), t = Math.round(b.k.can * k), o = b.can / b.tam; b.tam = t; b.can = Math.min(t, t * o + t * .3); b.guc = k; }
}
