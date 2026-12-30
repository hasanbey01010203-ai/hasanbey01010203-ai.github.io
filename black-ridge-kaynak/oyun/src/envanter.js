// Çanta: eşyalar, giyilenler, hızlı yuvalar, yapım
import { E, TARIF } from './esyalar.js';
export class Envanter {
  constructor(O) { this.O = O; this.L = []; this.hizli = [null, null, null, null, null]; this.giy = {}; this.enCok = 28; }
  // L: [{id, n, ...durum (dolu, pil, mermi, sicak)}]
  kilo() { let s = 0; for (const x of this.L) s += E[x.id].kg * x.n + (x.lt || 0) * .75 + (x.yut || 0) * .22; return s; }
  sicaklik() { let s = 7; for (const k of Object.values(this.giy)) s += E[k].isi || 0; return s; }
  say(id) { let s = 0; for (const x of this.L) if (x.id === id) s += x.n; return s; } var(id) { return this.L.some(x => x.id === id); } bul(id) { return this.L.find(x => x.id === id); }
  ekle(id, n = 1, ek = null, sessiz) {
    const e = E[id]; if (!e) return 0; if (this.kilo() + e.kg * n > this.enCok && !['anahtar'].includes(e.tur)) { const s = Math.floor((this.enCok - this.kilo()) / e.kg); if (s < 1) { this.O.ay.not('Çanta çok ağır'); return 0; } n = Math.min(n, s); } let kal = n; const y = e.y || 1; if (!ek) for (const x of this.L) if (x.id === id && x.n < y && !x.sicak) { const k = Math.min(kal, y - x.n); x.n += k; kal -= k; if (!kal) break; }
    while (kal > 0) { const k = Math.min(kal, y), x = { id, n: k, ...(ek || {}) }; if (id === 'fener' && x.pil === undefined) x.pil = 1; if (id === 'termos' && x.yut === undefined) x.yut = 0; if (e.sarjor && x.mermi === undefined) x.mermi = 0; if (e.omur && x.omur === undefined) x.omur = e.omur; this.L.push(x); kal -= k; if (e.el && this.hizli.includes(null) && !this.hizli.some(h => h === id) && id !== 'odun') this.hizli[this.hizli.indexOf(null)] = id; }
    if (!sessiz) this.O.ay.aldi(id, n); this.O.hikaye?.aldi(id); return n;
  }
  sil(id, n = 1) { for (let i = this.L.length - 1; i >= 0 && n > 0; i--) { const x = this.L[i]; if (x.id !== id) continue; const k = Math.min(n, x.n); x.n -= k; n -= k; if (!x.n) this.L.splice(i, 1); } if (!this.var(id)) { const h = this.hizli.indexOf(id); if (h >= 0) this.hizli[h] = null; if (this.O.el?.id === id) this.O.el.birak(); for (const g in this.giy) if (this.giy[g] === id) delete this.giy[g]; } return n <= 0; }
  cikar(x) { const i = this.L.indexOf(x); if (i >= 0) this.L.splice(i, 1); if (!this.var(x.id)) { const h = this.hizli.indexOf(x.id); if (h >= 0) this.hizli[h] = null; if (this.O.el?.id === x.id) this.O.el.birak(); for (const g in this.giy) if (this.giy[g] === x.id) delete this.giy[g]; } }
  // kullan: yiyecek, sağlık, giysi...
  kullan(x) {
    const O = this.O, D = O.P.D, e = E[x.id]; if (O.mesgul) return;
    if (e.ye) { if (e.kutu && !this.var('bicak') && !this.var('levye') && !this.var('balta') && !this.var('kesici')) return O.ay.not('Bunu açacak bir şey lazım'); return O.isYap(e.tur === 'icecek' ? 2 : 2.8, e.tur === 'icecek' ? 'İçiyorsun' : 'Yiyorsun', e.tur === 'icecek' ? 'ic' : 'ye', () => { const k = x.sicak ? 1.25 : 1; D.ac = Math.min(100, D.ac + (e.ye.ac || 0) * k); D.su = Math.max(0, Math.min(100, D.su + (e.ye.su || 0))); D.isi += (e.ye.isi || 0) + (x.sicak ? .3 : 0); if (e.hasta && !x.sicak && Math.random() < e.hasta) { D.hasta = 260; O.ay.not('Miden bulanıyor…'); } this.azalt(x); }, 'ic'); }
    if (x.id === 'termos') { if (!x.yut) return O.ay.not('Termos boş'); return O.isYap(1.8, 'İçiyorsun', 'ic', () => { x.yut--; D.su = Math.min(100, D.su + 24); if (x.sicak) { D.isi += .35; } if (x.kirli && Math.random() < .5) { D.hasta = 200; O.ay.not('Suyun tadı kötüydü…'); } if (!x.yut) x.sicak = x.kirli = 0; }, 'ic'); }
    if (e.tur === 'saglik') { if (e.kanama && D.kanama <= 0 && !e.kan) return O.ay.not('Kanaman yok'); if (e.kan && !e.kanama && D.can > 96 && D.stres < 25) return O.ay.not('Şu an gerek yok'); if (e.iyi && D.hasta <= 0) return O.ay.not('Şu an gerek yok'); return O.isYap(e.kanama ? 3.4 : 1.6, e.kanama ? 'Yarayı sarıyorsun' : 'Yutuyorsun', e.kanama ? 'sar' : 'hap', () => { if (e.kanama) D.kanama = Math.max(0, D.kanama - e.kanama); if (e.kan) D.can = Math.min(100, D.can + e.kan); if (e.sakin) { D.stres = Math.max(0, D.stres - e.sakin); D.sakin = 90; } if (e.iyi) D.hasta = 0; this.azalt(x); }, 'sar'); }
    if (e.giy) { if (this.giy[e.giy] === x.id) { delete this.giy[e.giy]; O.ay.not('Çıkardın: ' + e.ad); } else { this.giy[e.giy] = x.id; O.ses?.cal('kumas', { g: .7 }); O.ay.not('Giydin: ' + e.ad); } O.maskeTak?.(this.giy.maske); return O.ay.tazele(); }
    if (x.id === 'harita') return O.ay.harita(); if (x.id === 'telsiz') { O.ay.kapat(); return O.hikaye.telsiz(); } if (x.id === 'pil') return this.pilTak(); if (x.id === 'mat') { O.ay.kapat(); return O.kamp.matSer(x); }
    if (['dal', 'odun', 'kagit'].includes(x.id)) { O.ay.kapat(); return O.kamp.yerlestir(); } if (x.id === 'benzinbidon') return O.ay.not('Aracın deposuna ya da jeneratöre yaklaş'); if (e.tur === 'arac') return O.ay.not('Aracın yanında kullanılır'); if (e.tur === 'anahtar') return O.ay.not('Doğru kapıda kendiliğinden kullanılır'); if (e.el) { O.ay.kapat(); return O.el.al(x.id); }
  }
  azalt(x) { x.n--; if (x.n <= 0) this.cikar(x); this.O.ay.tazele(); }
  pilTak() { const f = this.bul('fener'), O = this.O; if (!f) return O.ay.not('Fenerin yok'); if (f.pil > .92) return O.ay.not('Fenerin pili dolu'); if (!this.sil('pil', 1)) return O.ay.not('Pil yok'); O.isYap(1.4, 'Pil değiştiriyorsun', 'pil', () => { f.pil = 1; O.ay.tazele(); }); }
  yapabilir(t) { return Object.entries(t[2]).every(([k, n]) => this.say(k) >= n) && (!t[3] || this.var(t[3])); }
  yap(t) { const O = this.O; if (!this.yapabilir(t) || O.mesgul) return; O.isYap(t[4], 'Yapıyorsun: ' + E[t[0]].ad, 'yap', () => { if (!this.yapabilir(t)) return; for (const [k, n] of Object.entries(t[2])) this.sil(k, n); this.ekle(t[0], t[1]); O.ay.tazele(); }); }
  birak(x, n = 1) { const O = this.O, e = E[x.id]; if (e.tur === 'anahtar') return O.ay.not('Bunu bırakmak istemezsin'); const ek = { ...x, n: Math.min(n, x.n) }; O.yerde.birak(ek); x.n -= ek.n; if (x.n <= 0) this.cikar(x); O.ay.tazele(); }
  kaydet() { return { L: this.L, h: this.hizli, g: this.giy }; } yukle(d) { this.L = d.L || []; this.hizli = d.h || this.hizli; this.giy = d.g || {}; }
}
