// Online: sitedeki ortak oda sistemi (/online.js) üzerinden. Odayı kuran cihaz oyunu yönetir; bağ koparsa kendiliğinden geri gelir.
const H = 'ABCDEFGHJKMNPRSTUVYZ23456789', bekle = n => new Promise(r => setTimeout(r, n));
export class Ag {
  constructor(olay) { this.o = olay; this.K = new Map(); this.bitti = 0; addEventListener('pagehide', () => { if (!this.bitti) this.r?.send({ t: 'gitti' }); }); }
  async gir(k) { if (!window.KryzeOnline) throw new Error('Online açılamadı. Sayfayı yenile.'); this.oda = k; const r = await window.KryzeOnline.Oda.gir('blood-mirror-' + k, 4); if (this.bitti) { r.leave(); throw new Error('Vazgeçildi.'); } this.r = r; return r; }
  async kur(ad) {
    const r = await this.gir([...crypto.getRandomValues(new Uint8Array(5))].map(x => H[x % H.length]).join('')); this.yon = 1; await r.presence({ ad, yon: 1 });
    r.onMsg((f, m) => { if (!m || typeof m !== 'object') return; let q = this.K.get(f);
      if (m.t === 'katil') { if (!q) { if (this.kilit || this.K.size >= 3) return r.send({ t: 'dolu', kime: f, n: this.kilit ? 'Oyun başlamış.' : 'Oda dolu.' }); let i = 1; while ([...this.K.values()].some(x => x.i === i)) i++; this.K.set(f, (q = { i, yok: 0 })); r.send({ t: 'hos', kime: f, id: i }); this.o('giris', i, String(m.ad || 'Misafir').slice(0, 14)); } else r.send({ t: 'hos', kime: f, id: q.i }); return; }
      if (q && m.t === 'gitti') { this.K.delete(f); return this.o('cikis', q.i); } if (q) this.o('veri', q.i, m); });
    // bağı kopan on beş saniye beklenir, dönmezse çıkmış sayılır
    this.z = setInterval(() => { const L = new Set(r.peers().map(p => p.id)); for (const [f, q] of [...this.K]) { q.yok = L.has(f) ? 0 : q.yok + 1; if (q.yok > 10) { this.K.delete(f); this.o('cikis', q.i); } } }, 1000); r.onPeers(() => 0, () => this.kop()); return this.oda;
  }
  async katil(k, ad) {
    const r = await this.gir(k.toUpperCase().trim()); await r.presence({ ad }); const yon = () => r.peers().find(p => p.presence?.yon)?.id; for (let i = 0; i < 12 && !yon(); i++) await bekle(250); this.ev = yon(); if (!this.ev) { this.kapat(); throw new Error('Bu kodla açık oda yok. Kodu kontrol et; arkadaşının oyunu da ekranda açık olsun.'); }
    return new Promise((ok, no) => { let a = 0, n = 0; const son = e => { a = 1; clearInterval(s); this.kapat(); no(e); }, s = setInterval(() => { if (n++ > 9) son(new Error('Oda yanıt vermedi. İkiniz de oyunu açık tutup yeniden deneyin.')); else r.send({ t: 'katil', ad }); }, 900); r.send({ t: 'katil', ad });
      r.onMsg((f, m) => { if (f !== this.ev || !m || typeof m !== 'object') return; if (m.kime && m.kime !== r.ben) return; if (m.t === 'gitti') return this.kop(); if (m.t === 'dolu') return a ? 0 : son(new Error(m.n)); if (m.t === 'hos') { if (!a) { a = 1; clearInterval(s); this.id = m.id; let yok = 0; this.z = setInterval(() => { yok = r.peers().some(p => p.id === this.ev) ? 0 : yok + 1; if (yok > 12) this.kop(); }, 1000); r.onPeers(() => 0, () => this.kop()); ok(m.id); } return; } if (a) this.o('veri', 0, m); }); });
  }
  kop() { if (this.bitti) return; this.kapat(); this.o('koptu'); }
  yay(m) { this.r?.send(m); }
  yolla(m) { this.r?.send(m); }
  kapat() { if (this.bitti) return; this.bitti = 1; clearInterval(this.z); this.r?.send({ t: 'gitti' }); setTimeout(() => this.r?.leave(), 250); }
}
