// TL puan mağazası. Oyun kayıtları aynı tarayıcıda durduğu için satın alınan şey doğrudan kayda eklenir.
// Her oyun: anahtar(ls) kayıt anahtarı, oran(k) 1 TL'nin karşılığı ve nedeni, ver(k, tl) kayda ekler; ya da liste(k) sabit fiyatlı ürünler.
const ls = localStorage, oku = k => { try { return JSON.parse(ls.getItem(k)); } catch { return null; } }, say = (n, t = 0) => (Number.isFinite(+n) ? +n : t), boy = o => Object.keys(o || {}).length;
const KIS = ['', ' bin', ' milyon', ' milyar', ' trilyon', ' katrilyon', ' kentilyon', ' sekstilyon', ' septilyon', ' oktilyon'];
export const yaz = n => { n = Math.floor(n); if (n < 1e6) return n.toLocaleString('tr-TR'); const e = Math.min(KIS.length - 1, Math.floor(Math.log10(n) / 3)), v = n / 10 ** (e * 3); return v.toLocaleString('tr-TR', { maximumFractionDigits: v < 10 ? 2 : v < 100 ? 1 : 0 }) + KIS[e]; };
const yuvarla = n => { if (n < 100) return Math.max(1, Math.round(n)); const b = 10 ** (Math.floor(Math.log10(n)) - 1); return Math.floor(n / b) * b; };
// Denge: 1 TL'nin karşılığı oyuncunun bir sonraki adımının fiyatına bağlıdır. 100 TL her seviyede birkaç adım eder, oyunu bitirmez.
// Fiyatlar oyunların kendi listeleri: honey src/data/equipment.js, hirt src/45-araba.js, uçak src/7a-gok.js, moto src/gorev.js. Orada değişirse burada da değişmeli.
const ALET = i => (i < 24 ? 38.25 * 2.62 ** (i - 1) * 1.028 ** ((i - 1) ** 2 * .26) : ALET(23) * 2.6 ** (i - 23)), CANTA = i => (i < 19 ? 46.75 * 3.35 ** (i - 1) * 1.045 ** ((i - 1) ** 2 * .26) : CANTA(18) * 3.4 ** (i - 18));
const ARABA = { serce: 14000, poyraz: 22000, simsek: 31000, kartopu: 36000, aslan: 48000, karinca: 34000, toraman: 52000, cinar: 78000, kaplan: 96000, anadolu: 125000, dolmus: 88000, dutdut: 60000, firtina: 185000, yildirim: 260000, reis: 390000 }, UCAK = { r44: 12000, hurkus: 20000, b350: 35000, gokbey: 45000, hurjet: 55000, g650: 60000, atak: 70000, f16: 90000, b738: 110000, kaan: 130000, b744: 160000, a380: 220000 }, GEL = [500, 1500, 3500, 7000, 12000];
const sirada = (f, sende) => { const L = Object.keys(f).filter(k => !sende.includes(k)).map(k => f[k]); return L.length ? Math.min(...L) : Math.max(...Object.values(f)); };
const enUst = L => Math.max(0, ...(Array.isArray(L) ? L.map(Number).filter(Number.isFinite) : []));
import {store as abyssal} from '../abyssal/goods.js';
export const MAGAZA = {
  abyssal,
  honey: {
    ad: 'bal', anahtar: () => 'honey-legends-save', gecer: k => Array.isArray(k.bees),
    oran(k) {
      const l = say(k.lvl, 1), a = Math.max(1, boy(k.visited)), t = enUst(k.own?.tool) + 1, c = enUst(k.own?.bag) + 1, L = [...(t < 35 ? [ALET(t)] : []), ...(c < 32 ? [CANTA(c)] : [])];
      const adim = L.length ? Math.min(...L) * 2 : 2e18 * 1.2 ** say(k.altin); return { n: yuvarla(Math.max(100, say(k.gelir) * 20, adim / 7)), neden: `${l}. seviye, ${a} bölge açık, sıradaki alet ya da çanta ${yaz(adim / 2)} bal` };
    },
    ver(k, n) { k.honey = say(k.honey) + n; },
    liste: () => [{ id: 'jole', ad: '1 Kraliyet Jölesi', tl: 5, al: k => { k.jelly = say(k.jelly) + 1; } }, { id: 'jole10', ad: '10 Kraliyet Jölesi', tl: 40, al: k => { k.jelly = say(k.jelly) + 10; } }, { id: 'kur', ad: '50 arı kurabiyesi', tl: 5, al: k => { k.treats = say(k.treats) + 50; } }],
  },
  hirt: {
    ad: 'lira', anahtar: () => 'hirt-kayit-' + (ls.getItem('hirt-son') ?? 0), gecer: k => k.st && typeof k.para === 'number',
    oran(k) { const l = say(k.sv, 1), a = (k.arb || []).map(q => q?.id), f = sirada(ARABA, a); return { n: yuvarla(Math.max((60 + 25 * l + 4 * l * l) * (1 + .1 * a.length), f / 20)), neden: `${l}. seviye, sıradaki araba ${yaz(f)} lira` }; },
    ver(k, n) { k.para += n; },
  },
  ucak: {
    ad: 'TL uçuş parası', anahtar: () => 'yanik-lastik-v1', gecer: k => k.planes && typeof k.money === 'number',
    oran(k) { const v = Object.keys(k.planes).filter(p => k.planes[p]), u = Math.max(1, v.length), l = 1 + Math.floor(Math.sqrt(say(k.fstat?.xp) / 200)), f = sirada(UCAK, v); return { n: yuvarla(Math.max(800 * (1 + .25 * (u - 1) + .2 * (l - 1)), f / 20)), neden: `${l}. seviye, sıradaki uçak ${yaz(f)} TL` }; },
    ver(k, n) { k.money += n; k.t = Date.now(); },
  },
  moto: {
    ad: '₺', anahtar: () => 'cicek-moto-1', gecer: k => k.surum === 1,
    oran(k) { const g = k.gelis?.[k.motor] || {}, a = Math.min(GEL.length, Math.max(0, say(g.motor)), Math.max(0, say(g.lastik))), f = GEL[Math.min(a, GEL.length - 1)]; return { n: yuvarla(f / 10), neden: a < GEL.length ? `sıradaki geliştirme ${yaz(f)} ₺` : 'motorunun bütün geliştirmeleri tamam' }; },
    ver(k, n) { k.para = say(k.para) + n; },
  },
  'blood-mirror': {
    anahtar: () => 'bloodmirror1', gecer: k => typeof k === 'object',
    liste(k) { const g = say(k.gece), n = Array.isArray(k.not) ? k.not : [], eksik = [...Array(12).keys()].filter(i => !n.includes(i)); return [{ id: 'gece', ad: g < 4 ? `${g + 2}. geceyi aç` : 'Bütün geceler açık', tl: 20 + 10 * g, yok: g >= 4, al: q => { q.gece = say(q.gece) + 1; } }, { id: 'not', ad: eksik.length ? 'Kayıp bir not' : 'Bütün notlar sende', tl: 5, yok: !eksik.length, al: q => { q.not = [...(Array.isArray(q.not) ? q.not : []), eksik[0]]; } }]; },
  },
  satranc: {
    anahtar: () => 'cicek-satranc-1', gecer: k => k.v === 1,
    liste(k) { const v = Array.isArray(k.ozel) ? k.ozel : [], u = (id, ad, tl) => ({ id, ad: v.includes(id) ? ad + ' (sende)' : ad, tl, yok: v.includes(id), al: q => { q.ozel = [...(Array.isArray(q.ozel) ? q.ozel : []), id]; q.t = Date.now(); } }); return [u('altin', 'Altın tahta', 25), u('zumrut', 'Zümrüt tahta', 25), u('altintas', 'Altın ve gümüş taşlar', 50)]; },
  },
};
export const durum = o => { const M = MAGAZA[o]; if (!M) return null; const k = oku(M.anahtar()); if (!k || typeof k !== 'object' || !M.gecer(k)) return { M, k: null }; return { M, k, oran: M.oran?.(k), liste: M.liste?.(k) || [] }; };
/** Satın alma: önce hesaptaki puan düşer (sunucu eksiye izin vermez), sonra kayda eklenir. */
export async function al(istek) {
  if (istek.oyun === 'abyssal' && navigator.locks) {
    return navigator.locks.request('kryze-abyssal-satis', () => satinAl(istek));
  }
  return satinAl(istek);
}
async function satinAl({ F, db, uid, oyun, tl, urun }) {
  const B = await import('./bulut.js'); const c = await B.indir(oyun); if (c) throw { tr: 'Hesabındaki kayıt ile bu cihazdaki farklı. Önce oyuna bir kez gir, hangisiyle devam edeceğini seç.' };
  const d = durum(oyun); if (!d?.k) throw { tr: 'Önce oyuna bir kez gir.' }; const u = urun && d.liste.find(q => q.id === urun); if (urun && (!u || u.yok)) throw { tr: 'Bunu artık alamazsın.' }; if (u) tl = u.tl; if (!Number.isInteger(tl) || tl < 1) throw { tr: 'Tam sayı yaz.' };
  if (oyun === 'abyssal') {
    // Depolama engelliyse veya doluysa puan düşmeden dur.
    const probe = 'kryze-satis-kontrol:' + oyun;
    try { ls.setItem(probe, JSON.stringify(d.k) + ' '.repeat(256)); ls.removeItem(probe); }
    catch { throw { tr: 'Bu cihazda kayıt için yeterli alan yok. Puan harcanmadı.' }; }
  }
  const r = F.doc(db, 'kullanici', uid); await F.runTransaction(db, async t => { const v = (await t.get(r)).data().tl || 0; if (v < tl) throw { tr: `Puanın yetmiyor. Sende ${v} TL puan var.` }; t.update(r, { tl: v - tl }); });
  // Sunucunun yanıtını beklerken başka sekmede kaydedilen ilerlemeyi koru.
  if (oyun === 'abyssal') { const son = oku(d.M.anahtar()); if (son && d.M.gecer(son)) d.k = son; }
  let n = 0; if (u) u.al(d.k); else { n = d.oran.n * tl; d.M.ver(d.k, n); }
  try { ls.setItem(d.M.anahtar(), JSON.stringify(d.k)); } catch (e) { console.warn(e); throw { tr: 'Tarayıcı kaydetmeye izin vermedi. Yönetime yaz, puanın geri verilsin.' }; }
  await B.yukle(oyun).catch(e => console.warn('kayıt sonra yüklenecek', e)); return u ? u.ad : `${yaz(n)} ${d.M.ad}`;
}
