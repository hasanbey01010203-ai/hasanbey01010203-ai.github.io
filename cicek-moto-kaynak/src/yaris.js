// Çok oyunculu yarış. Sunucu yok: başlatan herkese aynı mesajı yollar, her oyuncu kendi ilerlemesini durumuyla birlikte yayınlar.
import { YARIS_NO, ILERLEME } from './uzak.js';
import { madalyaSure, madalya, M_AD, M_ODUL } from './gorev.js';
const BITTI = 1e5; // bitirenin puanı: BITTI - süre. Böylece tek sayı hem yoldaki hem bitmiş sıralamayı verir
export const YERLER = { pist: { ad: 'Motokros pisti', tur: 1, kapi: 20, odul: [600, 400, 250, 150] }, yol: { ad: 'Asfalt yol', tur: 1, kapi: 70, odul: [600, 400, 250, 150] } };
const sureYaz = (t) => { const d = Math.floor(t / 60); return `${d}:${(t - d * 60).toFixed(1).padStart(4, '0').replace('.', ',')}`; };
const $ = (s) => document.querySelector(s);

export class Yaris {
  /** o: { A, f(), koy(b), online(), bildir, para(n), ses, durum(), sur() } */
  constructor(o) { this.o = o; this.no = 0; this.puan = 0; this.durum = ''; this.gorulen = new Map(); this.yazi = {}; $('#sonucKapat').onclick = () => { $('#sonuc').hidden = true; }; $('#sonucTekrar').onclick = () => this.baslat(this.yer); }
  get suruyor() { return this.durum === 'sayim' || this.durum === 'yaris'; }
  get kilit() { return this.durum === 'sayim'; }
  rakipler() { const s = this.o.online(); return s && s.acik ? [...s.kisiler.values()].filter(k => k.s && k.s.length > ILERLEME) : []; }
  baslat(yer) {
    const S = this.o.online(); if (this.suruyor) return; if (!S || !S.acik) { this.kur(1 + Math.floor(Math.random() * 1e8), yer, 0, true); return; }
    if (this.rakipler().some(k => k.s[YARIS_NO] && k.s[ILERLEME] < BITTI / 2 && !(k.s[12] & 8))) { this.o.bildir('Süren yarış bitsin, sonra başlat'); return; }
    const no = 1 + Math.floor(Math.random() * 1e8); S.olay({ y: [no, yer, this.rakipler().filter(k => !(k.s[12] & 8)).map(k => k.id)] }); this.kur(no, yer, 0);
  }
  mesaj(k, x) {
    const y = x && x.y; if (!Array.isArray(y) || !Number.isInteger(y[0]) || y[0] < 1 || !Object.hasOwn(YERLER, y[1]) || !Array.isArray(y[2])) return; const S = this.o.online(), i = y[2].indexOf(S.ben);
    if (i < 0 || i > 11 || this.o.durum() === 'menu') { S.de(k.ad + ' yarış başlattı'); return; }
    if (this.durum === 'yaris' || (this.durum === 'sayim' && y[0] < this.no)) return; // aynı anda iki kişi başlatırsa numarası büyük olan geçerli
    this.kur(y[0], y[1], i + 1); this.o.bildir(`${k.ad} yarış başlattı`, 2500);
  }
  kur(no, yer, sira, tek = false) {
    this.tek = tek; this.saat = -4;
    const Y = YERLER[yer], e = this.e = this.o.A[yer]; this.yer = yer; this.no = no; this.durum = 'sayim'; this.bas = performance.now() + 4000; this.sayi = 9; this.gorulen.clear(); $('#sonuc').hidden = true;
    const s0 = Y.kapi - 6 - Math.floor(sira / 2) * 4.2, i = ((Math.round(s0 / e.adim) % e.length) + e.length) % e.length, p = e[i], l = (sira % 2 ? -1 : 1) * 1.8; this.son = i; this.mesafe = 0; this.cizgi = Y.kapi - s0; this.hedef = this.cizgi + Y.tur * e.boy; this.puan = .01; this.disarida = 0;
    this.o.sur(); this.o.koy({ x: p.x + p.lx * l, z: p.z + p.lz * l, yon: Math.atan2(p.fx, p.fz) }); document.body.dataset.yaris = '1'; this.o.hayalet.sil(); if (tek) this.o.hayaletKur(yer);
  }
  birak() { this.o.hayalet.sil(); this.durum = ''; this.no = 0; this.puan = 0; delete document.body.dataset.yaris; $('#sayim').textContent = ''; $('#sonuc').hidden = true; }
  /** Pist dışında kalan oyuncu, çıktığı yere geri konur. */
  donusYeri() { if (this.durum !== 'yaris' || this.disarida < .5) return null; const p = this.e[this.son]; return { x: p.x, z: p.z, yon: Math.atan2(p.fx, p.fz) }; }
  adim(dt) {
    if (!this.no) return; if (!!this.o.online()?.acik === this.tek) { if (this.suruyor) this.birak(); return; } this.saat += dt;
    const t = this.tek ? this.saat : (performance.now() - this.bas) / 1000, Y = YERLER[this.yer];
    if (this.durum === 'sayim') { const n = Math.ceil(-t); if (n !== this.sayi) { this.sayi = n; $('#sayim').textContent = n > 3 ? '' : n > 0 ? n : ''; if (n <= 3) this.o.ses.bip(n > 0 ? 520 : 1040); } if (t >= 0) { this.durum = 'yaris'; $('#sayim').textContent = 'BAŞLA'; setTimeout(() => { if (this.durum !== 'sayim') $('#sayim').textContent = ''; }, 900); } }
    if (this.durum === 'yaris') {
      const f = this.o.f(), e = this.e; if (this.tek) this.o.hayalet.adim(t, f); const N = e.length, W = Math.ceil(22 / e.adim); let en = 1e9, k = 0; for (let d = -W; d <= W; d++) { const p = e[(this.son + d + N) % N], u = (p.x - f.x) ** 2 + (p.z - f.z) ** 2; if (u < en) { en = u; k = d; } }
      if (en < 11 * 11) { this.son = (this.son + k + N) % N; this.mesafe += k * e.adim; this.disarida = 0; } else this.disarida += dt;
      const p = e[this.son], ters = f.vx * p.fx + f.vz * p.fz < -4; this.ters = ters ? (this.ters || 0) + dt : 0; this.puan = Math.max(.01, this.mesafe);
      if (this.mesafe >= this.hedef) { // bitti
        this.durum = 'bitti'; this.puan = BITTI - t; delete document.body.dataset.yaris; if (this.tek) { this.tekBitti(t); return; } const s = this.siralama(), yer = s.findIndex(q => q.ben) + 1, para = s.length > 1 ? Y.odul[Math.min(yer, 4) - 1] : 100; this.o.para(para); this.o.gorev('yaris', this.yer); this.sonucT = 0; $('#sonucBaslik').textContent = s.length > 1 ? `${yer}. oldun, +${para} ₺` : `Bitirdin, +${para} ₺`; $('#sonuc').hidden = false;
      } else if (t > 600) { this.birak(); this.o.bildir('Yarış süresi doldu'); return; }
      const s = this.siralama(), tur = Math.min(Y.tur, Math.floor(Math.max(0, this.mesafe - this.cizgi) / e.boy) + 1), MS = madalyaSure(this.o.f().m.id, this.yer), mi = MS.findIndex(q => t <= q), y = this.tek ? (mi < 0 ? 'Bitir' : `${M_AD[3 - mi]} ${sureYaz(MS[mi])}`) : `${s.findIndex(q => q.ben) + 1} / ${s.length}`, z = (Y.tur > 1 ? `Tur ${tur}/${Y.tur} · ` : '') + sureYaz(t), u = this.disarida > 1.2 ? 'Yola dön ya da motoru kaldır' : this.ters > 1 ? 'Ters yön' : '';
      if (this.yazi.y !== y) $('#yarisSira').textContent = this.yazi.y = y; if (this.yazi.z !== z) $('#yarisTur').textContent = this.yazi.z = z; if (this.yazi.u !== u) $('#yarisUyari').textContent = this.yazi.u = u;
    }
    if (this.durum === 'bitti' && !this.tek && !$('#sonuc').hidden && (this.sonucT -= dt) <= 0) {
      this.sonucT = .5; $('#sonucListe').replaceChildren(...this.siralama().map((q) => { const l = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b'); a.textContent = q.ad; b.textContent = q.puan > BITTI / 2 ? sureYaz(BITTI - q.puan) : q.gitti ? 'çıktı' : 'yolda'; if (q.ben) l.className = 'ben'; l.append(a, b); return l; }));
    }
  }
  /** Tek başına yarış: madalya, kendi rekorun ve hayaletin. */
  tekBitti(t) {
    const k = this.o.kayit, id = this.o.f().m.id, ad = `${id}-${this.yer}`, eski = k.sure[ad], md = madalya(id, this.yer, t), em = k.madalya[this.yer] || 0, rekor = !eski || t < eski; let para = 150 + md * 50;
    for (let i = em + 1; i <= md; i++) para += M_ODUL[i]; if (md > em) k.madalya[this.yer] = md; if (rekor) { k.sure[ad] = +t.toFixed(2); if (eski) para += 200; this.o.hayalet.bitti(id); } this.o.hayalet.sil(); this.o.para(para); this.o.gorev('yaris', this.yer); if (md) this.o.gorev('madalya', [this.yer, md]);
    $('#sonucBaslik').textContent = `${md ? M_AD[md] + ' madalya' : 'Bitirdin'}, +${para.toLocaleString('tr-TR')} ₺`; const S = madalyaSure(id, this.yer), L = [['Senin süren' + (rekor && eski ? ' (yeni rekor)' : ''), t, 1], ...(eski ? [['En iyi süren', Math.min(eski, t)]] : []), ['Altın', S[0]], ['Gümüş', S[1]], ['Bronz', S[2]]].sort((a, b) => a[1] - b[1]);
    $('#sonucListe').replaceChildren(...L.map(([a, s, ben]) => { const l = document.createElement('li'), x = document.createElement('span'), y = document.createElement('b'); x.textContent = a; y.textContent = sureYaz(s); if (ben) l.className = 'ben'; l.append(x, y); return l; })); $('#sonuc').hidden = false;
  }
  siralama() {
    const G = this.gorulen; for (const g of G.values()) g.gitti = g.puan < BITTI / 2;
    for (const k of this.rakipler()) if (k.s[YARIS_NO] === this.no) G.set(k.id, { ad: k.ad, puan: k.s[ILERLEME] });
    return [...G.values(), { ad: 'Sen', puan: this.puan, ben: true }].sort((a, b) => b.puan - a.puan);
  }
}
