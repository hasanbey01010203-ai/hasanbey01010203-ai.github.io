// TL puan mağazası. Oyun kayıtları aynı tarayıcıda durduğu için satın alınan şey doğrudan kayda eklenir.
// Her oyun: anahtar(ls) kayıt anahtarı, oran(k) 1 TL'nin karşılığı ve nedeni, ver(k, tl) kayda ekler; ya da liste(k) sabit fiyatlı ürünler.
const ls = localStorage, oku = k => { try { return JSON.parse(ls.getItem(k)); } catch { return null; } }, say = (n, t = 0) => (Number.isFinite(+n) ? +n : t), boy = o => Object.keys(o || {}).length;
const KIS = ['', ' bin', ' milyon', ' milyar', ' trilyon', ' katrilyon', ' kentilyon', ' sekstilyon', ' septilyon', ' oktilyon'];
export const yaz = n => { n = Math.floor(n); if (n < 1e6) return n.toLocaleString('tr-TR'); const e = Math.min(KIS.length - 1, Math.floor(Math.log10(n) / 3)), v = n / 10 ** (e * 3); return v.toLocaleString('tr-TR', { maximumFractionDigits: v < 10 ? 2 : v < 100 ? 1 : 0 }) + KIS[e]; };
const yuvarla = n => { if (n < 100) return Math.max(1, Math.round(n)); const b = 10 ** (Math.floor(Math.log10(n)) - 1); return Math.floor(n / b) * b; };
// 1 TL puanın oyun parası karşılığı bu kadar kat artırılır
const DEGER = 200;
export const MAGAZA = {
  honey: {
    ad: 'bal', anahtar: () => 'honey-legends-save', gecer: k => Array.isArray(k.bees),
    oran(k) { const l = say(k.lvl, 1), a = Math.max(1, boy(k.visited)); return { n: DEGER * yuvarla(Math.max(1000 * l * l * (.7 + .1 * a), say(k.gelir) * 90)), neden: `${l}. seviye, ${a} bölge açık` }; },
    ver(k, n) { k.honey = say(k.honey) + n; },
    liste: () => [{ id: 'jole', ad: '1 Kraliyet Jölesi', tl: 5, al: k => { k.jelly = say(k.jelly) + 1; } }, { id: 'jole10', ad: '10 Kraliyet Jölesi', tl: 40, al: k => { k.jelly = say(k.jelly) + 10; } }, { id: 'kur', ad: '50 arı kurabiyesi', tl: 5, al: k => { k.treats = say(k.treats) + 50; } }],
  },
  hirt: {
    ad: 'lira', anahtar: () => 'hirt-kayit-' + (ls.getItem('hirt-son') ?? 0), gecer: k => k.st && typeof k.para === 'number',
    oran(k) { const l = say(k.sv, 1), a = (k.arb || []).length; return { n: DEGER * yuvarla((60 + 25 * l + 4 * l * l) * (1 + .1 * a)), neden: `${l}. seviye, ${a} araç` }; },
    ver(k, n) { k.para += n; },
  },
  ucak: {
    ad: 'TL uçuş parası', anahtar: () => 'yanik-lastik-v1', gecer: k => k.planes && typeof k.money === 'number',
    oran(k) { const u = Math.max(1, Object.values(k.planes).filter(Boolean).length), l = 1 + Math.floor(Math.sqrt(say(k.fstat?.xp) / 200)); return { n: DEGER * yuvarla(800 * (1 + .25 * (u - 1) + .2 * (l - 1))), neden: `${l}. seviye, ${u} uçak` }; },
    ver(k, n) { k.money += n; k.t = Date.now(); },
  },
  moto: {
    ad: '₺', anahtar: () => 'cicek-moto-1', gecer: k => k.surum === 1,
    oran(k) { const a = Object.values(k.aks || {}).reduce((t, m) => t + boy(m), 0), r = Math.min(25, say(k.rekor?.kaldirma)); return { n: DEGER * yuvarla(10 * (1 + .2 * a + .1 * r)), neden: `ön kaldırma rekorun ${r.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} sn, ${a} aksesuar` }; },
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
export async function al({ F, db, uid, oyun, tl, urun }) {
  const B = await import('./bulut.js'); const c = await B.indir(oyun); if (c) throw { tr: 'Hesabındaki kayıt ile bu cihazdaki farklı. Önce oyuna bir kez gir, hangisiyle devam edeceğini seç.' };
  const d = durum(oyun); if (!d?.k) throw { tr: 'Önce oyuna bir kez gir.' }; const u = urun && d.liste.find(q => q.id === urun); if (urun && (!u || u.yok)) throw { tr: 'Bunu artık alamazsın.' }; if (u) tl = u.tl; if (!Number.isInteger(tl) || tl < 1) throw { tr: 'Tam sayı yaz.' };
  const r = F.doc(db, 'kullanici', uid); await F.runTransaction(db, async t => { const v = (await t.get(r)).data().tl || 0; if (v < tl) throw { tr: `Puanın yetmiyor. Sende ${v} TL puan var.` }; t.update(r, { tl: v - tl }); });
  let n = 0; if (u) u.al(d.k); else { n = d.oran.n * tl; d.M.ver(d.k, n); }
  try { ls.setItem(d.M.anahtar(), JSON.stringify(d.k)); } catch (e) { console.warn(e); throw { tr: 'Tarayıcı kaydetmeye izin vermedi. Yönetime yaz, puanın geri verilsin.' }; }
  await B.yukle(oyun).catch(e => console.warn('kayıt sonra yüklenecek', e)); return u ? u.ad : `${yaz(n)} ${d.M.ad}`;
}
