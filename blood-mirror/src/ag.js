// Online: tarayıcıdan tarayıcıya (PeerJS). Odayı kuran bilgisayar oyunu yönetir.
import { Peer } from 'peerjs';
const ON = 'bloodmirror-v1-', H = 'ABCDEFGHJKMNPRSTUVYZ23456789';
const ayar = () => { const q = new URLSearchParams(location.search).get('ag'); if (q) { const [host, port] = q.split(':'); return { host, port: +port, path: '/', secure: false, config: { iceServers: [] } }; } return { config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }] } }; };
const HATA = { 'peer-unavailable': 'Bu kodla açık oda yok. Kodu kontrol et.', network: 'Sunucuya ulaşılamadı. İnternetini kontrol et.', 'server-error': 'Eşleştirme sunucusu yanıt vermiyor. Biraz sonra dene.', 'browser-incompatible': 'Tarayıcın online oyunu desteklemiyor.', webrtc: 'Bağlantı kurulamadı.' };
export class Ag {
  constructor(olay) { this.o = olay; this.b = new Map(); this.host = false; }
  kod() { return [...crypto.getRandomValues(new Uint8Array(5))].map(x => H[x % H.length]).join(''); }
  kur(ad) { return new Promise((ok, no) => { let n = 0; const dene = () => { const k = this.kod(), p = this.p = new Peer(ON + k, ayar()); let a = 0; p.on('open', () => { a = 1; this.host = true; this.oda = k; this.id = 0; ok(k); }); p.on('error', e => { if (e.type === 'unavailable-id' && n++ < 4) { p.destroy(); dene(); } else if (!a) no(new Error(HATA[e.type] || 'Oda kurulamadı (' + e.type + ').')); }); p.on('disconnected', () => { if (!this.bitti) try { p.reconnect(); } catch {} }); p.on('connection', c => this.gelen(c)); }; dene(); }); }
  gelen(c) {
    c.on('data', m => { if (!m || typeof m !== 'object') return; if (m.t === 'katil') { if (c.oid) return; if (this.b.size >= 3 || this.kilit) { c.send({ t: 'dolu', n: this.kilit ? 'Oyun başlamış.' : 'Oda dolu.' }); setTimeout(() => c.close(), 400); return; } let i = 1; while ([...this.b.values()].some(q => q.oid === i)) i++; c.oid = i; c.ad = String(m.ad || 'Misafir').slice(0, 14); this.b.set(i, c); c.send({ t: 'hos', id: i }); this.o('giris', i, c.ad); return; } if (c.oid) this.o('veri', c.oid, m); });
    const k = () => { if (c.oid && this.b.get(c.oid) === c) { this.b.delete(c.oid); this.o('cikis', c.oid); } }; c.on('close', k); c.on('error', k); c.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') k(); });
  }
  katil(k, ad) { return new Promise((ok, no) => { const p = this.p = new Peer(ayar()); let a = 0; const z = setTimeout(() => { if (!a) { no(new Error('Odaya bağlanılamadı. İki taraftan birinin ağı buna izin vermiyor olabilir.')); this.kapat(); } }, 15000); p.on('error', e => { if (!a) { clearTimeout(z); no(new Error(HATA[e.type] || 'Bağlanılamadı (' + e.type + ').')); } }); p.on('open', () => { const c = this.h = p.connect(ON + k.toUpperCase().trim(), { reliable: true, serialization: 'json' }); c.on('open', () => c.send({ t: 'katil', ad })); c.on('data', m => { if (m.t === 'hos') { a = 1; clearTimeout(z); this.id = m.id; this.oda = k.toUpperCase().trim(); ok(m.id); } else if (m.t === 'dolu') { clearTimeout(z); no(new Error(m.n)); } else this.o('veri', 0, m); }); const f = () => { if (a && !this.bitti) this.o('koptu'); }; c.on('close', f); c.on('iceStateChanged', s => { if (s === 'failed') f(); }); }); }); }
  yay(m, haric) { for (const [i, c] of this.b) if (i !== haric && c.open) c.send(m); }
  yolla(m) { this.h?.open && this.h.send(m); }
  kapat() { this.bitti = 1; try { this.p?.destroy(); } catch {} this.b.clear(); }
}
