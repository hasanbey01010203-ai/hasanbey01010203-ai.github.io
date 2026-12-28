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
import {store as abyssal} from '../abyssal/goods.js?v=2';
// Yalnız TL puanla alınan özel ürünler. d: 0 oyunda dengi var, 1 yalnız görünüş, 2 oyundaki her şeyden güçlü. g: kart renkleri, ik: kart resmi
const var_ = (k, id) => !!k.tlz?.[id], tlz = (id, ad, tl, d, ac, g, ik, ek) => k => ({ id, ad, tl, d, ac, g, ik, ozel: 1, yok: var_(k, id), al: q => { (q.tlz ||= {})[id] = 1; ek?.(q); } });
const PET = [['b_seker', 'Şeker Arı', 10, 0, 'Destansı bir yumurta arısı kadar güçlü.', ['#ffb3dc', '#d94f9a']], ['b_neon', 'Neon Arı', 40, 0, 'En güçlü normal arına hep denk kalır.', ['#5ff5ff', '#1670d8']], ['b_altin', 'Altın Kraliçe', 120, 2, 'En güçlü arından her zaman %40 güçlü. Tacı var.', ['#ffe58a', '#c98508']], ['b_kryze', 'Kryze Ejderi', 250, 2, 'Oyunun en iyi peti: en güçlü arının 2 katı.', ['#d59bff', '#5a1fb8']]];
const petVar = (k, id) => k.bees.some(b => b.id === id), petSay = (k, id) => k.bees.filter(b => b.id === id).length, petAl = (k, id, kac = 1) => { for (; kac > 0; kac--) petTek(k, id); }, petTek = (k, id) => { const n = k.bees.filter(b => b.a), b = { id, lv: 1, xp: 0, st: 0, a: 1 }; if (n.length >= say(k.slots, 3)) (n.find(x => !PET.some(p => p[0] === x.id)) || b).a = 0; k.bees.push(b); };
const KOVAN = 150; // honey: progress.js hatch() ile aynı depo sınırı
/** Adetli ürünlerde (cok) geçerli adet ve toplam fiyat */
export const adetli = (u, n) => (u.cok ? Math.max(1, Math.min(u.cok, Math.floor(+n) || 1)) : 1), fiyat = (u, n) => (n > 1 ? u.fiyat?.(n) ?? u.tl * n : u.tl);
const KGIY = ['ust_deri_mont_deri_kryze', 'goz_gozluk2_metal_kryze', 'boyun_zincir_metal_kryze'], arabaAl = id => k => { (k.arb ||= []).push({ id, mod: id === 'kserce' ? { motor: 2, neon: '#36f2ff', jant: 'c', egzoz: 2, spoiler: 1 } : { motor: 1, neon: '#a04bff', jant: 'c', egzoz: 2, cam: 1 }, kir: 0, yakit: 1, hasar: 0, yeni: 1 }); };
export const MAGAZA = {
  magnet: { ad: 'altın', anahtar: () => 'magnet-v1:'+(ls.getItem('kryze-uid')||'guest'), gecer: k => k.version === 1,
    oran(k) { return { n: 12 * 4 ** Math.min(19, Math.max(0, Math.floor(say(k.open)))), neden: 'Açtığın en ileri bölgeye göre altın. Oyun kaydı bu tarayıcıda saklanır.' }; },
    ver(k, n) { k.coins = Math.min(1e100, say(k.coins) + n); }
  },
  abyssal,
  honey: {
    ad: 'bal', anahtar: () => 'honey-legends-save', gecer: k => Array.isArray(k.bees),
    oran(k) {
      const l = say(k.lvl, 1), a = Math.max(1, boy(k.visited)), t = enUst(k.own?.tool) + 1, c = enUst(k.own?.bag) + 1, L = [...(t < 35 ? [ALET(t)] : []), ...(c < 32 ? [CANTA(c)] : [])];
      const adim = L.length ? Math.min(...L) * 2 : 2e18 * 1.2 ** say(k.altin); return { n: yuvarla(Math.max(100, say(k.gelir) * 20, adim / 7)), neden: `${l}. seviye, ${a} bölge açık, sıradaki alet ya da çanta ${yaz(adim / 2)} bal` };
    },
    ver(k, n) { k.honey = say(k.honey) + n; },
    liste: k => [{ id: 'paket', ad: 'Kryze Pet Paketi', tl: Math.round(PET.filter(p => !petVar(k, p[0])).reduce((t, p) => t + p[2], 0) * .8), d: 2, ac: 'Sende olmayan bütün özel petler, %20 indirimli. Dördü bir arada polen +%25.', g: ['#ffd75e', '#e0407f'], ik: 'paket', ozel: 1, yok: PET.every(p => petVar(k, p[0])), al: q => [...PET].reverse().forEach(p => petVar(q, p[0]) || petAl(q, p[0])) },
      tlz('canta', 'Sınırsız Çanta', 380, 2, 'Hiç dolmaz. Kovana dönmeden istediğin kadar polen topla.', ['#c98bff', '#ff9a2a'], 'canta')(k),
      ...PET.map(([id, ad, tl, d, ac, g]) => ({ id, ad, tl, d, ac, g, ik: 'pet', ozel: 1, sende: petSay(k, id), cok: Math.min(99, KOVAN - k.bees.length), yok: k.bees.length >= KOVAN, yokAd: 'Kovan deposu dolu', al: (q, n) => petAl(q, id, n) })),
      { id: 'jole', ad: 'Kraliyet Jölesi', tl: 5, cok: 999, sende: say(k.jelly), ac: 'Tanesi 5 TL, her 10 tanesi 40 TL.', fiyat: n => Math.floor(n / 10) * 40 + Math.min(40, n % 10 * 5), g: ['#ff9ad0', '#b8357e'], ik: 'jole', al: (k, n = 1) => { k.jelly = say(k.jelly) + n; k.tlz = { ...k.tlz, jole: say(k.tlz?.jole) + n }; } }, { id: 'kur', ad: '50 arı kurabiyesi', tl: 5, cok: 99, g: ['#f2c98a', '#a0622a'], ik: 'kur', al: (k, n = 1) => { k.treats = say(k.treats) + 50 * n; k.tlz = { ...k.tlz, kur: say(k.tlz?.kur) + 50 * n }; } }],
  },
  hirt: {
    ad: 'lira', anahtar: () => 'hirt-kayit-' + (ls.getItem('hirt-son') ?? 0), gecer: k => k.st && typeof k.para === 'number',
    oran(k) { const l = say(k.sv, 1), a = (k.arb || []).map(q => q?.id), f = sirada(ARABA, a); return { n: yuvarla(Math.max((60 + 25 * l + 4 * l * l) * (1 + .1 * a.length), f / 20)), neden: `${l}. seviye, sıradaki araba ${yaz(f)} lira` }; },
    ver(k, n) { k.para += n; },
    liste: k => [tlz('kserce', 'Neon Serçe', 60, 0, 'Neonlu, motoru güçlü Serçe. Aslan 92 ile başa baş.', ['#5ff5ff', '#8a5a10'], 'araba', arabaAl('kserce')),
      tlz('kryzegt', 'Kryze GT', 300, 2, '520 beygir. Galerideki bütün arabalardan hızlı.', ['#c07bff', '#2a0f55'], 'araba', arabaAl('kryzegt')),
      tlz('kgiy', 'Altın Racon Takımı', 80, 2, 'Altın mont, gözlük ve zincir. En yüksek karizma.', ['#ffe58a', '#7a4a05'], 'giysi', q => { q.gys = [...new Set([...(q.gys || []), ...KGIY])]; q.kom = { ...q.kom, ust: KGIY[0], goz: KGIY[1], boyun: KGIY[2] }; })].map(f => f(k)),
  },
  ucak: {
    ad: 'TL uçuş parası', anahtar: () => 'yanik-lastik-v1', gecer: k => k.planes && typeof k.money === 'number',
    oran(k) { const v = Object.keys(k.planes).filter(p => k.planes[p]), u = Math.max(1, v.length), l = 1 + Math.floor(Math.sqrt(say(k.fstat?.xp) / 200)), f = sirada(UCAK, v); return { n: yuvarla(Math.max(800 * (1 + .25 * (u - 1) + .2 * (l - 1)), f / 20)), neden: `${l}. seviye, sıradaki uçak ${yaz(f)} TL` }; },
    ver(k, n) { k.money += n; k.t = Date.now(); },
    liste: k => [tlz('duman', 'Gökkuşağı dumanı', 20, 1, 'Gösteri dumanın yedi renk çıkar.', ['#ff6a6a', '#4a7bff'], 'duman'), tlz('altin', 'Altın kaplama', 60, 1, 'Bütün uçaklarını altınla kaplayabilirsin.', ['#ffe58a', '#a86a05'], 'ucak'),
      tlz('guc', 'Kryze turbo', 200, 2, 'Bütün uçaklarında motor gücü %130 olur. Parayla alınmaz.', ['#c07bff', '#2a0f55'], 'motor')].map(f => f(k)),
  },
  moto: {
    ad: '₺', anahtar: () => 'cicek-moto-1', gecer: k => k.surum === 1,
    oran(k) { const g = k.gelis?.[k.motor] || {}, a = Math.min(GEL.length, Math.max(0, say(g.motor)), Math.max(0, say(g.lastik))), f = GEL[Math.min(a, GEL.length - 1)]; return { n: yuvarla(f / 10), neden: a < GEL.length ? `sıradaki geliştirme ${yaz(f)} ₺` : 'motorunun bütün geliştirmeleri tamam' }; },
    ver(k, n) { k.para = say(k.para) + n; },
    liste: k => [tlz('altin', 'Altın boya', 20, 1, 'Metal parlaklığında altın boya.', ['#ffe58a', '#a86a05'], 'moto'), tlz('neon', 'Neon jant', 30, 1, 'Tekerlerin mavi mavi parlar.', ['#5ff5ff', '#1348a8'], 'teker'),
      tlz('turbo', 'Kryze turbo', 200, 2, 'Bütün motorların %20 daha güçlü. Garajın en üstünden de hızlı.', ['#c07bff', '#2a0f55'], 'motor')].map(f => f(k)),
  },
  'blood-mirror': {
    anahtar: () => 'bloodmirror1', gecer: k => typeof k === 'object',
    liste(k) { const g = say(k.gece), n = Array.isArray(k.not) ? k.not : [], eksik = [...Array(12).keys()].filter(i => !n.includes(i)); return [tlz('ayna', 'Altın el aynası', 40, 1, 'Suret’i altın çerçeveden izle.', ['#ffe58a', '#6a3a05'], 'ayna')(k), tlz('fener', 'Kryze feneri', 120, 2, 'Oyundaki fenerden çok daha parlak ve uzun.', ['#d9c2ff', '#2a0f55'], 'fener')(k), tlz('can', 'Kalıcı ek can', 150, 2, 'Tek başına her geceye 1 fazla canla başlarsın.', ['#ff7a6b', '#5c0a14'], 'kalp')(k),
      { id: 'can3', ad: '3 gecelik ek can', tl: 10, d: 0, ac: `Sıradaki 3 gecede 1 fazla can.${say(k.ekcan) ? ` Kalan: ${say(k.ekcan)}` : ''}`, g: ['#ffb3a8', '#a02a2a'], ik: 'kalp', al: q => { q.ekcan = say(q.ekcan) + 3; } }, { id: 'gece', g: ['#7a86b8', '#141a33'], ik: 'gece', ad: g < 4 ? `${g + 2}. geceyi aç` : 'Bütün geceler açık', tl: 20 + 10 * g, yok: g >= 4, al: q => { q.gece = say(q.gece) + 1; } }, { id: 'not', g: ['#e8d9b0', '#6a5228'], ik: 'not', ad: eksik.length ? 'Kayıp bir not' : 'Bütün notlar sende', tl: 5, yok: !eksik.length, al: q => { q.not = [...(Array.isArray(q.not) ? q.not : []), eksik[0]]; } }]; },
  },
  satranc: {
    anahtar: () => 'cicek-satranc-1', gecer: k => k.v === 1,
    liste(k) { const v = Array.isArray(k.ozel) ? k.ozel : [], u = (id, ad, tl, g, ik = 'tas') => ({ id, ad: v.includes(id) ? ad + ' (sende)' : ad, tl, d: 1, ozel: 1, ac: ik === 'tas' ? 'Yalnız TL puanla alınan taş takımı.' : 'Yalnız TL puanla alınan tahta.', g, ik, yok: v.includes(id), al: q => { q.ozel = [...(Array.isArray(q.ozel) ? q.ozel : []), id]; q.t = Date.now(); } }); return [u('yakut', 'Yakut tahta', 15, ['#f6c9c4', '#a3203a'], 'tahta'), u('altin', 'Altın tahta', 25, ['#f7e6b0', '#b8892b'], 'tahta'), u('zumrut', 'Zümrüt tahta', 25, ['#d9efe0', '#1f7a5a'], 'tahta'), u('altintas', 'Altın ve gümüş taşlar', 50, ['#f5cf5a', '#5d6672']), u('elmas', 'Elmas ve ametist taşlar', 100, ['#c9f4ff', '#6a2fb8'])]; },
  },
};
export const durum = o => { const M = MAGAZA[o]; if (!M) return null; const k = oku(M.anahtar()); if (!k || typeof k !== 'object' || !M.gecer(k)) return { M, k: null }; return { M, k, oran: M.oran?.(k), liste: M.liste?.(k) || [] }; };
/** Satın alma: önce hesaptaki puan düşer (sunucu eksiye izin vermez), sonra kayda eklenir. */
export async function al(istek) {
  if (istek.canli && ['abyssal','magnet'].includes(istek.oyun)) {
    const buy = () => canliAl(istek);
    return navigator.locks ? navigator.locks.request('kryze-'+istek.oyun+'-satis', buy) : buy();
  }
  if (istek.canli) return canliAl(istek);
  if (['abyssal','magnet'].includes(istek.oyun) && navigator.locks) {
    return navigator.locks.request('kryze-'+istek.oyun+'-satis', () => satinAl(istek));
  }
  return satinAl(istek);
}
async function satinAl({ F, db, uid, oyun, tl, urun, adet }) {
  const B = await import('./bulut.js'); const c = await B.indir(oyun); if (c) throw { tr: 'Hesabındaki kayıt ile bu cihazdaki farklı. Önce oyuna bir kez gir, hangisiyle devam edeceğini seç.' };
  const d = durum(oyun); if (!d?.k) throw { tr: 'Önce oyuna bir kez gir.' }; const u = urun && d.liste.find(q => q.id === urun); if (urun && (!u || u.yok)) throw { tr: 'Bunu artık alamazsın.' }; const kac = u ? adetli(u, adet) : 1; if (u) tl = fiyat(u, kac); if (!Number.isInteger(tl) || tl < 1) throw { tr: 'Tam sayı yaz.' };
  if (oyun === 'abyssal' || oyun === 'magnet') {
    // Depolama engelliyse veya doluysa puan düşmeden dur.
    const probe = 'kryze-satis-kontrol:' + oyun;
    try { ls.setItem(probe, JSON.stringify(d.k) + ' '.repeat(256)); ls.removeItem(probe); }
    catch { throw { tr: 'Bu cihazda kayıt için yeterli alan yok. Puan harcanmadı.' }; }
  }
  await ode(F, db, uid, tl);
  // Sunucunun yanıtını beklerken başka sekmede kaydedilen ilerlemeyi koru.
  if (oyun === 'abyssal' || oyun === 'magnet') { const son = oku(d.M.anahtar()); if (son && d.M.gecer(son)) d.k = son; }
  let n = 0; if (u) u.al(d.k, kac); else { n = d.oran.n * tl; d.M.ver(d.k, n); }
  try { ls.setItem(d.M.anahtar(), JSON.stringify(d.k)); } catch (e) { console.warn(e); throw { tr: 'Tarayıcı kaydetmeye izin vermedi. Yönetime yaz, puanın geri verilsin.' }; }
  await B.yukle(oyun).catch(e => console.warn('kayıt sonra yüklenecek', e)); return u ? (kac > 1 ? `${kac} × ${u.ad}` : u.ad) : `${yaz(n)} ${d.M.ad}`;
}
async function ode(F, db, uid, tl) { const r = F.doc(db, 'kullanici', uid); await F.runTransaction(db, async t => { const v = (await t.get(r)).data()?.tl || 0; if (v < tl) throw { tr: `Puanın yetmiyor. Sende ${v} TL puan var.` }; t.update(r, { tl: v - tl }); }); }
/** Oyun açıkken satın alma: canlı kayda eklenir. canli: { kayit(), bitti(urunId) } */
export const canliDurum = (oyun, k) => { const M = MAGAZA[oyun]; return { M, k, oran: M.oran?.(k), liste: M.liste?.(k) || [] }; };
async function canliAl({ F, db, uid, oyun, tl, urun, adet, canli }) {
  const M = MAGAZA[oyun], bul = () => M.liste?.(canli.kayit()).find(q => q.id === urun), u = urun && bul(); if (urun && (!u || u.yok)) throw { tr: u?.yokAd ? 'Kovan deposunda yer kalmadı.' : 'Bu zaten sende.' }; const kac = u ? adetli(u, adet) : 1; if (u) tl = fiyat(u, kac); if (!Number.isInteger(tl) || tl < 1) throw { tr: 'Tam sayı yaz.' };
  if (oyun === 'abyssal' || oyun === 'magnet') {
    const live = canli.kayit(), meta = oku('kryze-ks:'+oyun);
    if (!uid || (meta?.u && meta.u !== uid) || (ls.getItem('kryze-uid') && ls.getItem('kryze-uid') !== uid))
      throw { tr: 'Hesap değişti. Oyunu ana sayfadan tekrar aç.' };
    if (oyun === 'magnet') canli.once?.();
    if (!M.gecer(live) || ls.getItem(M.anahtar()) !== JSON.stringify(live))
      throw { tr: 'Oyun kaydı değişti. Oyunu yeniden aç. Puan harcanmadı.' };
    const probe = 'kryze-satis-kontrol:'+oyun;
    try { ls.setItem(probe, JSON.stringify(live) + ' '.repeat(256)); ls.removeItem(probe); }
    catch { throw { tr: 'Cihazda kayıt alanı yok. Puan harcanmadı.' }; }
  }
  const n = u ? 0 : M.oran(canli.kayit()).n * tl; await ode(F, db, uid, tl);
  if (u) u.al(canli.kayit(), kac); else M.ver(canli.kayit(), n); canli.bitti(urun || 'para');
  const B = await import('./bulut.js'); B.yenile(); B.yukle(oyun).catch(e => console.warn('kayıt sonra yüklenecek', e)); return u ? (kac > 1 ? `${kac} × ${u.ad}` : u.ad) : `${yaz(n)} ${M.ad}`;
}
