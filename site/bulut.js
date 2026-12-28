// Tek hesap: oyun kayıtları hesapla birlikte gezer. Ana sayfa oyuna girerken indirir, oyun oynanırken arada yükler.
import * as F from './fb.js';
await import('/ayar.js'); const K = window.KRYZE, ls = localStorage;
const AN = { magnet: {test:k=>k==='magnet-v1:'+(ls.getItem('kryze-uid')||'guest')}, abyssal: /^abyssal-v1$/, 'blood-mirror': /^bloodmirror1$/, honey: /^honey-legends-save$/, ucak: /^yanik-lastik-v1$/, hirt: /^hirt-(?!ayar)/, satranc: /^cicek-satranc-1$/, moto: /^cicek-moto-1$/ };
export const OYUN = { magnet: 'magnet', abyssal: 'abyssal', 'blood-mirror': 'blood-mirror', 'honey-legends-simulator': 'honey', 'ucak-atolyesi': 'ucak', 'hirt-simulator': 'hirt', 'hasan-cicek-satranc': 'satranc', 'cicek-moto': 'moto' };
let hz; const hazir = () => (hz ||= (async () => {
  if (!K.firebase) return null; const app = F.getApps()[0] || F.initializeApp(K.firebase), au = F.getAuth(app), db = F.getFirestore(app);
  if (/^(localhost|127\.)/.test(location.hostname) && !window.KRYZE_FB && new URLSearchParams(location.search).has('deneme')) { F.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8088); }
  await au.authStateReady(); return au.currentUser ? { u: au.currentUser.uid, db } : null;
})());
export const yenile = () => { hz = null; };
const anah = o => Object.keys(ls).filter(k => AN[o].test(k)).sort(), topla = o => { const k = anah(o); return k.length ? JSON.stringify(Object.fromEntries(k.map(x => [x, ls.getItem(x)]))) : ''; };
const ozet = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return s.length + '.' + h; };
const durum = o => { try { return JSON.parse(ls.getItem('kryze-ks:' + o)) || {}; } catch { return {}; } }, yazD = (o, u, n, s) => ls.setItem('kryze-ks:' + o, JSON.stringify({ u, n, h: ozet(s) }));
const koy = (o, s) => { const v = JSON.parse(s); for (const k of anah(o)) ls.removeItem(k); for (const k in v) if (AN[o].test(k) && typeof v[k] === 'string') ls.setItem(k, v[k]); };
const yer = (h, o) => F.doc(h.db, 'kullanici', h.u, 'kayit', o);
// '' tamam, ya da { hesap(), cihaz() }: iki farklı kayıt var, oyuncu seçer
export async function indir(o) {
  const h = await hazir(); if (!h) return ''; const q = await F.getDoc(yer(h, o)), d = durum(o), bu = topla(o), bas = d.u && d.u !== h.u;
  if (!q.exists()) { if (bas) { for (const k of anah(o)) ls.removeItem(k); ls.removeItem('kryze-ks:' + o); } return ''; }
  const { v, n } = q.data(), al = () => { koy(o, v); yazD(o, h.u, n, topla(o)); }; if (bas || !bu) { al(); return ''; } if (d.u && d.n === n) return ''; if (d.u && d.h === ozet(bu)) { al(); return ''; } if (bu === v) { yazD(o, h.u, n, bu); return ''; }
  return { hesap: al, cihaz: () => ls.setItem('kryze-ks:' + o, JSON.stringify({ u: h.u, n, h: '' })) };
}
export async function yukle(o) {
  const h = await hazir(); if (!h) return false; const s = topla(o), d = durum(o); if(o==='magnet' && (!s || s.length>880000 || h.u!==ls.getItem('kryze-uid') || (d.u && d.u!==h.u)))return false;
  if (!s || s.length > 880000 || (d.u === h.u && d.h === ozet(s)) || (d.u && d.u !== h.u)) return true;
  const n = (d.n || 0) + 1; try { await F.setDoc(yer(h, o), { v: s, n, t: F.serverTimestamp() }); yazD(o, h.u, n, s); return true; } catch (e) { if (e.code === 'permission-denied') return false; throw e; }
}
