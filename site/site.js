import * as MG from './magaza.js';
import { banli, cihazBan, isle, sureYaz } from './ban.js';
const K = window.KRYZE, $ = q => document.querySelector(q), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const YEREL = /^(localhost|127\.)/.test(location.hostname) && new URLSearchParams(location.search).has('deneme');
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], gun = d => { d = d instanceof Date ? d : new Date(d + 'T12:00'); return `${d.getDate()} ${AY[d.getMonth()]}`; };
const mes = t => { const m = $('#mes'); m.textContent = t; m.classList.add('a'); clearTimeout(mes.t); mes.t = setTimeout(() => m.classList.remove('a'), 3400); };
let F, db, au, ben = null, yonetici = false, sec = '', kapat = [];
// ---------- oyunlar
// oyundan çekilmiş sessiz film; ekrana girince oynar. Hareket istemeyen cihazda kare durur.
const HR = !matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData, goz = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { if (e.target.preload === 'none') e.target.preload = 'auto'; e.target.play().catch(() => {}); } else e.target.pause(); }), { rootMargin: '120px' });
const kare = o => { const p = `/site/img/${o.img}.webp`; if (!HR) { const i = el('img'); i.src = p; i.alt = `${o.ad} oyunundan bir kare`; return i; } const v = el('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'none'; v.poster = p; v.ariaLabel = `${o.ad} oyunundan görüntü`; v.src = `/site/film/${o.img}.mp4`; goz.observe(v); return v; };
// en yeni çıkan oyun en üstte; aynı gün çıkanlarda ayar.js sırası geçerli
const cik = o => o.cikis || o.tarih, OY = [...K.oyunlar].sort((a, b) => cik(b).localeCompare(cik(a)));
const SON = 'kryze-son-oyun', sonOyun = () => { try { return localStorage.getItem(SON); } catch { return ''; } };
addEventListener('click', e => { const a = e.target.closest?.('[data-oyun]'); if (a) try { localStorage.setItem(SON, a.dataset.oyun); } catch { /* kapalı */ } }, true);
// yönetici bir oyunu siteden kaldırabilir; seçim tarayıcıda da durur ki sayfa açılırken görünüp kaybolmasın
let SA = { gizli: [], duyuru: '' }; try { SA = { ...SA, ...JSON.parse(localStorage.getItem('kryze-site') || '{}') }; } catch { /* yok */ }
function oyCiz() {
  const L = OY.filter(o => !SA.gizli.includes(o.id)); goz.disconnect(); $('#bas').replaceChildren(); $('#liste').replaceChildren(); $('#bas').hidden = !L.length; $('#liste-b').hidden = L.length < 2; $('#duy').textContent = SA.duyuru; $('#duy').hidden = !SA.duyuru; if (!L.length) return;
  const bag = o => { const a = el('a'); a.href = o.url; a.dataset.oyun = o.id; return a; };
  { const o = L[0], a = bag(o), i = kare(o), m = el('div', 'm'), r = el('span', 'r'); i.fetchPriority = 'high'; r.append(i); m.append(el('span', 'ye', `En yeni oyun · ${gun(cik(o))}`), el('h1', '', o.ad), el('p', '', o.yazi), el('span', 's', o.tur), el('span', 'dg an', 'Hemen oyna')); a.append(m, r); $('#bas').append(a); }
  // satırlar hep dolu bitsin: dörde bölünmeyen sayıda baştakiler üçerli (gerekirse ikili) büyük durur
  const G = L.slice(1), n = G.length, uc = [0, 9, 6, 3][n % 4]; G.forEach((o, i) => { const a = bag(o), r = el('span', 'r'); a.className = 'oy ' + (n < uc ? (n === 2 || (n === 5 && i < 2) ? 'b2' : n === 1 ? 'b1' : 'b3') : i < uc ? 'b3' : ''); r.append(kare(o)); a.append(r, el('h3', '', o.ad), el('span', 's', o.tur), el('span', 'ye', o.yeni)); $('#liste').append(a); });
  const o = L.find(q => q.id === sonOyun()), d = $('#dev'); d.hidden = !o; if (o) { d.href = o.url; d.dataset.oyun = o.id; const i = el('img'); i.src = `/site/img/${o.img}.webp`; i.alt = ''; d.replaceChildren(i, el('span', '', `${o.ad}: devam et`)); }
}
oyCiz();
const yakCiz = L => { $('#yakinda').hidden = !L.length; $('#yl').replaceChildren(...L.map(q => { const l = el('li'); l.append(el('h3', '', q.ad), el('span', 's', q.y), el('span', 's', q.oyun)); if (yonetici && q.id) { const s = el('button', 'sil', 'Sil'); s.onclick = () => F.deleteDoc(F.doc(db, 'yakinda', q.id)); l.append(s); } return l; })); }; yakCiz(K.yakinda);
// üst menüde açık bölüm; bölümü index.html içindeki kısa kod seçer
const bolum = () => { for (const a of document.querySelectorAll('nav [data-b]')) if (a.dataset.b === document.documentElement.dataset.s) { a.setAttribute('aria-current', 'page'); document.title = a.dataset.b === 'oyunlar' ? 'Kryze: tarayıcıda oyunlar' : a.textContent + ' | Kryze'; } else a.removeAttribute('aria-current'); }; addEventListener('bolum', bolum); bolum();
// VIP türleri ayar.js içinden gelir; 0 üyeliksiz
const VT = [{ ad: '', oy: 1, istek: 0 }, ...K.vipler];
K.vipler.forEach((t, i) => { const a = el('article'), u = el('ul'), b = el('button', 'dg an', 'Satın al'); a.style.setProperty('--r', t.renk); for (const x of [`Günlük oyun ${t.oy} oy sayılır`, `${parseInt(t.fiyat)} TL puan gelir, oyunlarda harcarsın`, ...(t.istek ? [`Kendi oyun isteğini yaz, ayda ${t.istek} tane`] : []), ...t.ozel]) u.append(el('li', '', x)); b.dataset.al = i + 1; b.setAttribute('aria-label', t.ad + ' satın al'); a.append(el('h3', '', t.ad), el('p', 'fi', t.fiyat), u, b); $('#vk5').append(a); });
// ---------- pencere
const pen = $('#pen'); pen.addEventListener('click', e => { if (e.target === pen) pen.close(); });
function pencere(b, ...ic) { const d = el('div', 'dz'), k = el('button', 'dg', 'Kapat'); k.onclick = () => pen.close(); pen.replaceChildren(el('h2', '', b), ...ic, d); d.append(k); if (!pen.open) pen.showModal(); return d; }
const HATA = { 'auth/email-already-in-use': 'Bu ad alınmış, başka bir ad dene.', 'auth/invalid-credential': 'Kullanıcı adı ya da şifre yanlış.', 'auth/wrong-password': 'Kullanıcı adı ya da şifre yanlış.', 'auth/user-not-found': 'Kullanıcı adı ya da şifre yanlış.', 'auth/weak-password': 'Şifre en az 6 karakter olmalı.', 'auth/invalid-email': 'Kullanıcı adı doğru değil.', 'auth/too-many-requests': 'Çok fazla deneme oldu. Biraz sonra dene.', 'auth/network-request-failed': 'İnternet bağlantısı yok.', 'auth/requires-recent-login': 'Önce çıkıp yeniden giriş yap, sonra sil.', 'permission-denied': 'Buna iznin yok ya da çok hızlı yazıyorsun. Yirmi saniye bekle.' }, hata = e => { console.warn(e.code || e); return HATA[e.code] || e.tr || 'Olmadı, biraz sonra yeniden dene.'; };
const AD = /^[A-Za-z0-9_]{3,16}$/;
// Hesap yalnız kullanıcı adı ve şifreyle açılır. Giriş sistemi posta biçimi istediği için ad, posta almayan bir adrese çevrilir.
// Eskiden gerçek postayla açılmış hesap bir kez postasıyla girer; sonra bu cihaz adı tanır.
const ESKI = 'kryze-eski-giris', eskiler = () => { try { return JSON.parse(localStorage.getItem(ESKI)) || {}; } catch { return {}; } }, yeniAdres = ad => ad.toLowerCase() + '@hasanbey01010203-ai.github.io';
const adres = x => (x.includes('@') ? x : (Object.hasOwn(eskiler(), x.toLowerCase()) && eskiler()[x.toLowerCase()]) || yeniAdres(x));
const eskiYaz = (ad, posta) => { if (!ad || !posta || posta === yeniAdres(ad)) return; try { localStorage.setItem(ESKI, JSON.stringify({ ...eskiler(), [ad.toLowerCase()]: posta })); } catch { /* kapalı */ } };
const TR = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'C', Ğ: 'G', İ: 'I', Ö: 'O', Ş: 'S', Ü: 'U' }, duzAd = x => x.replace(/[çğıöşüÇĞİÖŞÜ]/g, h => TR[h]).replace(/^\s+/, '').replace(/[\s.-]+/g, '_').replace(/[^A-Za-z0-9_]/g, '').slice(0, 16);
const sonAd = () => { try { return localStorage.getItem('kryze-son') || ''; } catch { return ''; } };
function girisPen(yeni, tasi) {
  if (acikAd()) return mes('Hesabın açık, bilgilerin geliyor. Birkaç saniye sonra yeniden dene.');
  if (!K.firebase) return pencere('Hesaplar yakında', el('p', 's', 'Hesap açma ve yorum yazma çok yakında burada olacak. Oyunların hepsini hesap açmadan oynayabilirsin.'));
  const g = (ad, tip, id, ac) => { const l = el('label', '', ad); l.htmlFor = id; const i = el('input'); i.type = tip; i.id = id; i.autocomplete = ac; return [l, i]; }, ht = el('p', 'ht'), [ls, s] = g('Şifre', 'password', 'fs', yeni ? 'new-password' : 'current-password'), [la, a] = g('Kullanıcı adı', 'text', 'fa', 'username'); a.autocapitalize = 'none'; a.spellcheck = false; ht.setAttribute('role', 'alert'); a.value = tasi ?? (yeni ? '' : sonAd());
  const sek = el('div', 'gs'); for (const [y, v] of [['Hesap aç', true], ['Giriş yap', false]]) { const q = el('button', '', y); q.type = 'button'; q.setAttribute('aria-pressed', String(v === !!yeni)); q.onclick = () => v !== !!yeni && girisPen(v, a.value); sek.append(q); }
  const gz = el('button', 'gz', 'Göster'), sk = el('div', 'sk'), du = el('p', 'du1'), on = el('div', 'on'), si = el('p', 's', 'En az 6 karakter. Bir yere yaz: unutursan geri alınamaz.'); gz.type = 'button'; gz.setAttribute('aria-label', 'Şifreyi göster'); gz.onclick = () => { const k = s.type === 'password'; s.type = k ? 'text' : 'password'; gz.textContent = k ? 'Gizle' : 'Göster'; gz.setAttribute('aria-label', k ? 'Şifreyi gizle' : 'Şifreyi göster'); }; sk.append(s, gz); du.setAttribute('role', 'status');
  // yazarken ad düzeltilir (Türkçe harf ve boşluk) ve boş olup olmadığına bakılır
  let zam, no = 0; const yaz = (y, c = '') => { du.textContent = y; du.className = 'du1 ' + c; }, dolu = async ad => (await F.getDoc(F.doc(db, 'adlar', ad.toLowerCase()))).exists();
  const alinmis = async (ad, n) => { yaz('Bu ad alınmış.', 'k'); const L = [], b = el('button', '', 'Bu benim, giriş yap'); b.type = 'button'; b.onclick = () => girisPen(false, ad); for (let t = 0; t < 6 && L.length < 3; t++) { const q = `${ad.slice(0, 13).replace(/_+$/, '')}${10 + Math.random() * 90 | 0}`; if (!L.includes(q) && !await dolu(q).catch(() => true)) L.push(q); if (n !== no) return; } on.replaceChildren(...L.map(q => { const k = el('button', '', q); k.type = 'button'; k.setAttribute('aria-label', `${q} adını seç`); k.onclick = () => { a.value = q; bak(); s.focus(); }; return k; }), b); };
  const bak = () => { clearTimeout(zam); const n = ++no, ad = a.value; on.replaceChildren(); if (!ad) return yaz(''); if (ad.length < 3) return yaz('En az 3 harf yaz.'); yaz('Bakılıyor…'); zam = setTimeout(async () => { try { const d = await dolu(ad); if (n !== no) return; if (d) await alinmis(ad, n); else yaz('Bu ad boş, alabilirsin.', 'i'); } catch { if (n === no) yaz(''); } }, 350); };
  a.oninput = q => { if (q.isComposing || (!yeni && a.value.includes('@'))) return; const y = duzAd(a.value); if (y !== a.value) { const k = duzAd(a.value.slice(0, a.selectionStart)).length; a.value = y; a.setSelectionRange(k, k); } if (yeni) bak(); }; a.addEventListener('compositionend', () => a.oninput({}));
  const d = pencere(yeni ? 'Hesap aç' : 'Giriş yap', sek, la, a, ...(yeni ? [du, on] : []), ls, sk, ...(yeni ? [si] : []), ht), b = el('button', 'dg an', yeni ? 'Hesabımı aç' : 'Giriş yap'); d.prepend(b); (a.value ? s : a).focus(); if (yeni && a.value) a.oninput({});
  b.onclick = async () => { ht.textContent = ''; b.disabled = true; try { const ad = a.value.trim(); if (yeni) { if (cihazBan()) throw { tr: 'Bu cihazdaki hesap banlı. Ban bitmeden yeni hesap açılamaz.' }; if (!AD.test(ad)) throw { tr: 'Adın en az 3 harf olsun.' }; if (s.value.length < 6) throw { tr: 'Şifren en az 6 karakter olsun.' }; if (await dolu(ad)) { alinmis(ad, ++no); throw { tr: 'Bu ad alınmış, başka bir ad seç.' }; } kurAd = ad; await F.createUserWithEmailAndPassword(au, yeniAdres(ad), s.value); } else {
    if (!ad.includes('@') && !AD.test(ad)) throw { tr: 'Kullanıcı adını yaz.' };
    const gir = q => F.signInWithEmailAndPassword(au, q, s.value);
    try { await gir(adres(ad)); } catch (q) { if (adres(ad) === yeniAdres(ad) || ad.includes('@') || !/invalid-credential|user-not-found|wrong-password/.test(q.code)) throw q; await gir(yeniAdres(ad)); }
  } pen.close(); if (yeni) mes(`Hoş geldin ${ad}! Hesabın hazır.`); } catch (q) { kurAd = ''; ht.textContent = hata(q); if (q.code === 'auth/email-already-in-use') alinmis(a.value, ++no); } b.disabled = false; };
  pen.onkeydown = q => { if (q.key === 'Enter' && q.target.tagName === 'INPUT' && b.isConnected && !b.disabled) { q.preventDefault(); if (q.target === a && !s.value) s.focus(); else b.click(); } };
}
let kurAd = '';
const adKaydet = async (uid, ad) => { const w = F.writeBatch(db); w.set(F.doc(db, 'adlar', ad.toLowerCase()), { uid }); w.set(F.doc(db, 'kullanici', uid), { ad, vip: 0, vipBit: F.Timestamp.fromMillis(0), sy: F.Timestamp.fromMillis(0), t: F.serverTimestamp() }); await w.commit(); };
function adPen(uid) { const i = el('input'), ht = el('p', 'ht'), b = el('button', 'dg an', 'Kaydet'); i.setAttribute('aria-label', 'Adın'); pencere('Bir ad seç', el('p', 's', 'Yorumlarında bu ad görünür. 3-16 harf, rakam ya da alt çizgi.'), i, ht).prepend(b); b.onclick = async () => { try { if (!AD.test(i.value.trim())) throw { tr: 'Bu ad olmaz.' }; await adKaydet(uid, i.value.trim()); pen.close(); } catch (e) { ht.textContent = e.code === 'permission-denied' ? 'Bu ad alınmış, başka bir ad dene.' : hata(e); } }; }
const duzey = k => (k && k.vip > 0 && k.vipBit?.toMillis() > Date.now() ? Math.min(k.vip, K.vipler.length) : 0), rozet = v => { if (!VT[v]?.ad) return ''; const r = el('span', 'rz', VT[v].ad); r.style.background = VT[v].renk; return r; };
function hesapPen() {
  const v = duzey(ben), p = el('p', 's', v ? `${VT[v].ad} üyesin.${ben.vipBit.toDate().getFullYear() > 2090 ? '' : ' Bitiş: ' + gun(ben.vipBit.toDate())}` : 'VIP üyeliğin yok.'), p2 = el('p', 's', `${tlp().toLocaleString('tr-TR')} TL puanın var.`), d = pencere(ben.ad, p, p2), c = el('button', 'dg an', 'Çıkış yap'), s = el('button', 'lnk', 'Hesabımı sil'); c.onclick = () => { F.signOut(au); pen.close(); }; d.prepend(c); pen.append(s);
  s.onclick = async () => { if (banli(ben)) return mes('Hesabın banlıyken silinemez.'); if (!s.d) { s.d = 1; s.textContent = 'Eminsen bir daha bas: yorumların, adın ve kayıtların da silinir'; return; } try { const u = au.currentUser; { const q = await F.getDocs(F.collection(db, 'kullanici', u.uid, 'kayit')); for (const x of q.docs) await F.deleteDoc(x.ref); } await F.deleteDoc(F.doc(db, 'efsane', u.uid)); for (const t of ['yorum', 'istek']) { const q = await F.getDocs(F.query(F.collection(db, t), F.where('uid', '==', u.uid))); for (const x of q.docs) await F.deleteDoc(x.ref); } const w = F.writeBatch(db); w.delete(F.doc(db, 'adlar', ben.ad.toLowerCase())); w.delete(F.doc(db, 'kullanici', u.uid)); await w.commit(); await F.deleteUser(u); pen.close(); mes('Hesabın silindi.'); } catch (e) { mes(hata(e)); } };
}
if (new URLSearchParams(location.search).has('giris')) setTimeout(() => { if (!ben) girisPen(!sonAd()); }, 2500);
$('#giris').onclick = () => (ben ? hesapPen() : girisPen(!sonAd()));
// ---------- mağaza: VIP alınca fiyatı kadar TL puan gelir, oyunlarda harcanır
const FIYAT = v => parseInt(VT[v]?.fiyat) || 0, tlp = () => ben?.tl || 0;
function magazaCiz() {
  $('#pu').hidden = !ben; $('#pu').textContent = `${tlp().toLocaleString('tr-TR')} TL`; $('#pu').setAttribute('aria-label', `${tlp()} TL puanın var, mağazaya git`); $('#mgp').className = ben ? '' : 'bos'; $('#mgp').textContent = ben ? `${tlp().toLocaleString('tr-TR')} TL puan` : 'Giriş yapınca puanın burada görünür'; $('#mgl').replaceChildren(...OY.filter(o => MG.MAGAZA[o.id] && !SA.gizli.includes(o.id)).map(o => {
    const q = MG.durum(o.id), l = el('li'), i = el('img'), a = el('div'), b = el('button', 'dg', q.k ? 'Mağazayı aç' : 'Önce oyna'); i.src = `/site/img/${o.img}.webp`; i.alt = ''; i.loading = 'lazy'; a.append(el('h3', '', o.ad));
    if (q.oran) a.append(el('p', 'or', `1 TL = ${MG.yaz(q.oran.n)} ${q.M.ad}`), el('p', 's', q.oran.neden + '. Geliştikçe artar.')); else a.append(el('p', 's', q.k ? q.liste.map(u => u.ad).join(', ') : 'Bu cihazda kaydın yok. Oyuna bir kez gir, sonra buraya dön.'));
    b.setAttribute('aria-label', `${o.ad}: ${b.textContent}`); b.onclick = () => (q.k ? magazaPen(o) : oynaMagaza(o)); l.append(i, a, b); return l;
  }));
}
function oynaMagaza(o) {
  const a = document.createElement('a');
  a.href = o.url; a.dataset.oyun = o.id;
  document.body.append(a); a.click(); a.remove();
}
function magazaPen(o) {
  if (!ben) return girisPen(!sonAd()); if (banli(ben)) return mes('Hesabın banlı, alışveriş yapamazsın.'); const q = MG.durum(o.id); if (!q.k) return magazaCiz(); const ht = el('p', 'ht'), ic = [el('p', 's', `${tlp().toLocaleString('tr-TR')} TL puanın var. Oyun başka sekmede açıksa önce kapat.`)]; let mesgul = 0;
  const sat = async (x, b) => { if (mesgul) return;
    if (o.id === 'abyssal') {
      const item = q.liste.find(u => u.id === x.urun);
      const label = item ? item.ad : MG.yaz(q.oran.n * x.tl) + ' ' + q.M.ad;
      if (!confirm(label + ' için ' + (item?.tl ?? x.tl) + ' TL puan harcansın mı? Ürün bu tarayıcıdaki oyun kaydına eklenir.')) return;
    }
    mesgul = 1; b.disabled = true; ht.textContent = ''; try { const n = await MG.al({ F, db, uid: au.currentUser.uid, oyun: o.id, ...x }); pen.close(); mes(`${o.ad}: ${n} eklendi.`); magazaCiz(); } catch (e) { ht.textContent = hata(e); b.disabled = false; } mesgul = 0; };
  if (q.oran) { const f = el('form', 'mgf'), i = el('input'), c = el('p', 'or'), s = el('div', 'sek'), b = el('button', 'dg an', 'Satın al'), g = () => { const n = Math.floor(+i.value) || 0; c.textContent = n > 0 ? `${n} TL = ${MG.yaz(n * q.oran.n)} ${q.M.ad}` : ''; b.disabled = n < 1 || n > tlp(); }; i.type = 'number'; i.min = 1; i.max = tlp(); i.step = 1; i.inputMode = 'numeric'; i.value = Math.min(10, tlp()); i.setAttribute('aria-label', 'Kaç TL puan'); i.oninput = g; for (const n of [1, 10, 50, 100].filter(n => n < tlp()).concat(tlp() ? [tlp()] : [])) { const k = el('button', '', n === tlp() ? `Hepsi (${n})` : n + ' TL'); k.type = 'button'; k.onclick = () => { i.value = n; g(); }; s.append(k); } g(); f.onsubmit = e => { e.preventDefault(); sat({ tl: Math.floor(+i.value) }, b); }; f.append(i, s, c, b); ic.push(f); }
  const filtre = q.liste.some(u => u.group) ? el('div','sek') : null;
  const urunler = [];
  if (filtre) {
    const basliklar = [...new Set(q.liste.map(u => u.group))];
    for (const ad of basliklar) {
      const b = el('button', '', ad);
      b.onclick = () => {
        for (const v of filtre.children) v.setAttribute('aria-selected', String(v === b));
        for (const [g,l] of urunler) l.style.display = g === ad ? '' : 'none';
      };
      filtre.append(b);
    }
    ic.push(el('p', 's', 'Oyundaki her ürün altınla da açılır. TL puanla aldıkların bu tarayıcıdaki kayda eklenir.'), filtre);
  }
  for (const u of q.liste) { const l = el('div', 'mgu'), b = el('button', 'dg', u.yok ? 'Alındı' : `${u.tl} TL`); b.disabled = u.yok || u.tl > tlp(); b.setAttribute('aria-label', `${u.ad}, ${u.tl} TL puan`); const kac = u.cok && !u.yok ? el('input') : null; if (u.yok && u.yokAd) b.textContent = u.yokAd; b.onclick = () => sat({ urun: u.id, ...(kac ? { adet: MG.adetli(u, kac.value) } : {}) }, b); if (kac) { kac.type = 'number'; kac.min = 1; kac.max = u.cok; kac.value = 1; kac.inputMode = 'numeric'; kac.style.cssText = 'width:4.6em;flex:none;margin-left:auto'; kac.setAttribute('aria-label', `${u.ad}: kaç tane`); kac.oninput = () => { const t = MG.fiyat(u, MG.adetli(u, kac.value)); b.textContent = `${t} TL`; b.disabled = t > tlp(); }; kac.onchange = () => { kac.value = MG.adetli(u, kac.value); }; } l.append(el('span', '', u.ad), ...(kac ? [kac] : []), b); ic.push(l); urunler.push([u.group,l]); }
  if (filtre) {
    const secilen = new URLSearchParams(location.search).get('abyssal');
    const hedef = urunler.find((_, j) => q.liste[j].id === secilen);
    const dugme = [...filtre.children].find(b => b.textContent === hedef?.[0]);
    (dugme || filtre.firstChild).click();
    if (hedef) {
      hedef[1].style.color = 'var(--v)';
      requestAnimationFrame(() => hedef[1].scrollIntoView({ block: 'center' }));
    }
  }
  if (!tlp()) ic.push(el('p', '', 'Puanın yok. VIP alınca fiyatı kadar TL puan hesabına gelir.')); pencere(o.ad + ' mağazası', ...ic, ht);
}
// ---------- VIP düğmeleri
// kodu hesaba işler; 30 günlük kod, aynı üyeliğin kalan süresine eklenir
async function kodKullan(i, ht, b) {
  if (banli(ben)) { ht.textContent = 'Hesabın banlı, kod kullanamazsın.'; return; }
  ht.textContent = ''; const c = i.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 8) { ht.textContent = 'Kod 8 harf ve rakam olmalı.'; return; } if (!K.firebase) { ht.textContent = 'Hesaplar daha açılmadı. Açılınca kodunu buraya yazabileceksin, kodunu sakla.'; return; } if (!ben) return girisPen(!sonAd()); b.disabled = true;
  try { const q = await F.getDoc(F.doc(db, 'kod', c)); if (!q.exists() || q.data().uid) throw { tr: q.exists() ? 'Bu kod kullanılmış.' : 'Böyle bir kod yok. Yazımı kontrol et.' }; const { vip: v, gun: g } = q.data(), es = duzey(ben); if (v < es) throw { tr: `Zaten ${VT[es].ad} üyesin. Kodu bir arkadaşına verebilirsin.` }; const son = v === es ? ben.vipBit.toMillis() : 0; if (g && son > Date.UTC(2090, 0, 1)) throw { tr: 'Üyeliğin zaten süresiz. Kodu bir arkadaşına verebilirsin.' };
    if (g && es && v > es && ben.vipBit.toMillis() > Date.UTC(2090, 0, 1) && ht.dataset.emin !== c) { ht.dataset.emin = c; throw { tr: `Süresiz ${VT[es].ad} üyeliğin var. Bu kod onu 1 aylık ${VT[v].ad} yapar, sonra ikisi de biter. Eminsen bir daha bas.` }; }
    const bit = g ? Math.max(Date.now(), son) + g * 864e5 : Date.UTC(2100, 0, 1), u = au.currentUser.uid, w = F.writeBatch(db); w.update(F.doc(db, 'kod', c), { uid: u }); w.update(F.doc(db, 'kullanici', u), { vip: v, vipBit: F.Timestamp.fromMillis(bit), kod: c, tl: tlp() + FIYAT(v) }); await w.commit(); i.value = ''; if (pen.open) pen.close(); mes(`${VT[v].ad} oldun, ${FIYAT(v)} TL puan geldi!${g ? ' Bitiş: ' + gun(new Date(bit)) : ''}`); } catch (e) { ht.textContent = hata(e); } b.disabled = false;
}
$('#kf').onsubmit = e => { e.preventDefault(); kodKullan($('#kk'), $('#kh'), $('#kf button')); };
const vipPen = k => {
  const { ad, fiyat } = VT[k], i = el('input'), ht = el('p', 'ht'), l = el('label', '', 'Kodun varsa yaz'), b = el('button', 'dg an', 'Kodu kullan'); i.id = 'vk'; l.htmlFor = 'vk'; i.maxLength = 12; i.autocomplete = 'off'; i.placeholder = 'XXXX-XXXX'; i.style.textTransform = 'uppercase';
  pencere(`${ad}, ${fiyat}`, el('p', '', `Okulda Hasan'a ${fiyat} öde, o da sana özel kodunu versin.`), el('p', 's', 'Her kod bir kez kullanılır. Ödemeden önce ailene haber ver.'), l, i, ht).prepend(b);
  b.onclick = () => kodKullan(i, ht, b);
};
for (const b of document.querySelectorAll('[data-al]')) b.onclick = () => vipPen(b.dataset.al);
// KryzeVIP olanların adı bir kez yazılır ve kalır
let EF = null; const efsCiz = () => { if (!EF) return; $('#efs').hidden = !EF.length; $('#ef').replaceChildren(...EF.map(q => { const s = el('span', '', q.ad); if (yonetici) { s.title = 'Listeden sil'; s.onclick = () => confirm(q.ad + ' listeden silinsin mi?') && F.deleteDoc(F.doc(db, 'efsane', q.id)); } return s; })); };
const efsYaz = async (son) => { const u = au?.currentUser; if (u && ben && duzey(ben) === 5) try { const r = F.doc(db, 'efsane', u.uid); if (!(await F.getDoc(r)).exists()) await F.setDoc(r, { ad: ben.ad, t: F.serverTimestamp() }); } catch (e) { if (son === 1) console.warn(e.code); else setTimeout(efsYaz, 4000, 1); /* kod daha sunucuya işlenmemiş olabilir */ } };
// ---------- yorumlar
let YO = [], IS = [], YK = [], hz = 0, oyum = '', oyU = '';
const satir = (q, t) => { const l = el('li'); if (ben && (yonetici || q.uid === au.currentUser?.uid)) { const s = el('button', 'sil', 'Sil'); s.onclick = () => F.deleteDoc(F.doc(db, t, q.id)).catch(e => mes(hata(e))); l.append(s); if (yonetici && q.uid !== au.currentUser?.uid) { const b = el('button', 'sil', 'Banla'); b.setAttribute('aria-label', `${q.ad} adlı üyeyi banla`); b.onclick = () => banSec(q.ad); l.append(b); } } const u = el('div'), n = el('b', '', q.ad); if (q.vip > 2 && VT[q.vip]) n.style.color = VT[q.vip].renk; if (q.vip > 3 && t === 'yorum') { l.className = 'cz'; l.style.setProperty('--r', VT[q.vip]?.renk); } u.append(n, rozet(q.vip), el('span', 's', (t === 'yorum' && !sec ? (OY.find(o => o.id === q.oyun)?.ad || 'Genel') + ', ' : '') + (q.t ? gun(q.t.toDate()) : 'şimdi'))); l.append(u, el('p', '', q.y)); if (t === 'yorum') { if (q.durum) u.append(el('b', 'du d' + q.durum, q.durum > 1 ? 'Yapıldı' : 'Sırada')); if (yonetici) for (const [n, y] of [[1, 'Sıraya al'], [2, 'Yapıldı'], [0, 'İşareti kaldır']]) if ((q.durum || 0) !== n) { const b = el('button', 'lnk', y); b.style.marginRight = '14px'; b.onclick = () => F.updateDoc(F.doc(db, 'yorum', q.id), { durum: n }).catch(e => mes(hata(e))); l.append(b); } } return l; };
const zaman = q => q.t?.toMillis() ?? Date.now(), yeniB = q => +(q.uid === au?.currentUser?.uid && Date.now() - zaman(q) < 36e5); // yazan kendi yeni yorumunu en üstte görür
function yorumCiz() {
  $('#ys').replaceChildren(...[{ id: '', ad: 'Hepsi' }, ...OY].map(o => { const b = el('button', '', o.ad); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(o.id === sec)); b.onclick = () => { sec = o.id; yorumCiz(); }; return b; }));
  const ta = $('#yf textarea'), b = $('#yf button'); ta.disabled = !ben || banli(ben); b.disabled = false; b.textContent = !K.firebase ? 'Yakında' : ben ? 'Gönder' : 'Giriş yap'; if (!K.firebase) b.disabled = true; ta.placeholder = !K.firebase ? 'Yorum yazma yakında açılıyor.' : banli(ben) ? 'Hesabın banlı, yorum yazamazsın.' : !ben ? 'Yorum yazmak için giriş yap.' : sec ? `${OY.find(o => o.id === sec).ad} için ne gerekiyor?` : 'Ne gerekiyor, ne eklensin?';
  const L = YO.filter(q => !sec || q.oyun === sec).sort((a, b) => yeniB(b) - yeniB(a) || b.vip - a.vip || zaman(b) - zaman(a)); $('#yo').replaceChildren(...L.map(q => satir(q, 'yorum'))); if (K.firebase && !L.length) $('#yo').append(el('li', 's', 'Henüz yorum yok. İlkini sen yaz.'));
}
$('#yf').onsubmit = async e => { e.preventDefault(); if (!ben) return girisPen(!sonAd()); if (banli(ben)) return mes('Hesabın banlı, yorum yazamazsın.'); const ta = $('#yf textarea'), y = ta.value.trim(); if (!y) return; const b = $('#yf button'); b.disabled = true; try { const u = au.currentUser.uid, w = F.writeBatch(db); w.set(F.doc(F.collection(db, 'yorum')), { uid: u, ad: ben.ad, vip: duzey(ben), oyun: sec || 'genel', y, t: F.serverTimestamp() }); w.update(F.doc(db, 'kullanici', u), { sy: F.serverTimestamp() }); await w.commit(); ta.value = ''; } catch (q) { mes(hata(q)); } b.disabled = false; };
// ---------- istekler
const ayNo = () => { const d = new Date(); return d.getUTCFullYear() * 100 + d.getUTCMonth() + 1; };
function istekCiz() {
  const v = duzey(ben), f = $('#if'); f.hidden = !VT[v].istek || banli(ben); $('#iv').hidden = !!VT[v].istek; const L = [...IS].sort((a, b) => (b.oy || 0) - (a.oy || 0) || zaman(b) - zaman(a)), dg = VT[v].oy;
  $('#oh').textContent = !ben ? 'En çok oy alan üstte. Oy vermek için giriş yap: herkesin günde 1 oyu var.' : oyum ? `Bugünkü oyunu verdin (${dg} oy). Yarın yine oy verebilirsin.` : `Bugün 1 oyun var, ${dg} oy sayılır.`;
  if (VT[v].istek) { const n = IS.filter(q => q.id.startsWith(`${au.currentUser.uid}_${ayNo()}_`)).length, h = VT[v].istek; $('#ih').textContent = `Bu ay ${Math.max(0, h - n)} istek hakkın var.`; f.querySelector('button').disabled = n >= h; }
  $('#il').replaceChildren(...L.map(q => { const l = satir(q, 'istek'), o = el('button', 'oyb' + (oyum === q.id ? ' v' : '')); o.type = 'button'; o.append(el('b', '', String(q.oy || 0)), el('span', '', oyum === q.id ? 'Oyun burada' : 'Oy ver')); o.disabled = !!oyum; o.onclick = () => oyVer(q.id, o); l.append(o); if (q.cevap) l.append(el('p', 'cv', q.cevap)); if (yonetici) { const b = el('button', 'lnk', 'Cevap yaz'); b.onclick = () => { const i = el('input'), k = el('button', 'dg an', 'Kaydet'); i.value = q.cevap || ''; i.maxLength = 200; i.setAttribute('aria-label', 'Cevap'); pencere('Cevap', el('p', 's', q.y), i).prepend(k); k.onclick = () => F.updateDoc(F.doc(db, 'istek', q.id), { cevap: i.value.trim() }).then(() => pen.close(), e => mes(hata(e))); }; l.append(b); } return l; })); if (!L.length) $('#il').append(el('li', 's', 'Henüz istek yok. VIP+ ve üstü üyelerin istekleri burada görünecek.'));
}
// günde bir oy; değeri üyeliğe göre (ayar.js)
const oyNo = () => Math.floor((Date.now() + 108e5) / 864e5);
async function oyVer(id, b) { if (!ben) return girisPen(!sonAd()); if (banli(ben)) return mes('Hesabın banlı, oy veremezsin.'); b.disabled = true; try { const w = F.writeBatch(db); w.set(F.doc(db, 'oy', `${au.currentUser.uid}_${oyNo()}`), { istek: id, t: F.serverTimestamp() }); w.update(F.doc(db, 'istek', id), { oy: F.increment(VT[duzey(ben)].oy) }); await w.commit(); oyum = id; mes('Oyun sayıldı.'); } catch (e) { mes(e.code === 'permission-denied' ? 'Bugünkü oyunu zaten verdin.' : hata(e)); } istekCiz(); }
const oyBak = async () => { const u = au?.currentUser; oyum = ''; if (u && ben) try { oyum = (await F.getDoc(F.doc(db, 'oy', `${u.uid}_${oyNo()}`))).data()?.istek || ''; } catch { /* sonra */ } oyU = u?.uid + oyNo(); istekCiz(); };
$('#if').onsubmit = async e => { e.preventDefault(); const ta = $('#if textarea'), y = ta.value.trim(); if (!y) return; const u = au.currentUser.uid, v = duzey(ben), dolu = new Set(IS.map(q => q.id)); const n = [...Array(VT[v].istek).keys()].find(n => !dolu.has(`${u}_${ayNo()}_${n}`)); if (n === undefined) return mes('Bu ayki isteklerin bitti.'); try { await F.setDoc(F.doc(db, 'istek', `${u}_${ayNo()}_${n}`), { uid: u, ad: ben.ad, vip: v, y, oy: 0, t: F.serverTimestamp() }); ta.value = ''; mes('İsteğin gönderildi.'); } catch (q) { mes(hata(q)); } };
// ---------- yönetim (yalnız site sahibi görür)
// yorumdaki ya da üye listesindeki "Banla": Yönetim bölümünü açar, adı ban kutusuna yazar
const banSec = ad => { location.hash = '#yonetim'; setTimeout(() => { const i = $('#ba'); if (!i) return; i.value = ad; $('#bf').scrollIntoView({ block: 'center' }); $('#bn').focus({ preventScroll: true }); }, 60); };
const banCiz = () => { const b = cihazBan(), d = $('#ban'); d.hidden = !b; if (b) d.replaceChildren(el('b', '', `${b.ad} hesabı banlandı`), el('span', '', [sureYaz(b.bit), b.neden && 'Neden: ' + b.neden].filter(Boolean).join(' · ')), el('span', 's', 'Ban sürerken oyun oynayamaz, yorum yazamaz ve oy veremezsin.')); };
// Yönetim'deki ban bölümü: üye adı, süre, neden; altta banlı üyeler
function banBolum() {
  const f = el('form'), a = el('input'), s = el('select'), n = el('input'), lb = el('label', 'tik'), t = el('input'), b = el('button', 'dg an', 'Banla'), ul = el('ul', 'ylist'); f.id = 'bf'; a.id = 'ba'; n.id = 'bn'; a.placeholder = a.ariaLabel = 'Üyenin adı'; a.maxLength = 16; a.autocapitalize = 'none'; s.ariaLabel = 'Ban süresi'; n.placeholder = n.ariaLabel = 'Neden (üye bunu görür)'; n.maxLength = 120; t.type = 'checkbox'; lb.append(t, 'Yorumlarını ve isteklerini de sil');
  for (const [g, y] of [[1, '1 gün'], [3, '3 gün'], [7, '1 hafta'], [30, '1 ay'], [0, 'Süresiz']]) { const o = el('option', '', y); o.value = g; s.append(o); } s.value = 7;
  const ls = async () => { const q = await F.getDocs(F.query(F.collection(db, 'kullanici'), F.where('yasak', '==', true))), L = q.docs.filter(x => banli(x.data())); ul.replaceChildren(...L.map(x => { const u = x.data(), l = el('li'), p = el('span'), k = el('button', 'dg', 'Banı kaldır'); p.append(el('b', '', u.ad), el('span', 's', ` ${sureYaz(u.yasakBit?.toMillis())}${u.yasakNeden ? ' · ' + u.yasakNeden : ''}`)); k.type = 'button'; k.setAttribute('aria-label', `${u.ad}: banı kaldır`); k.onclick = () => F.updateDoc(x.ref, { yasak: false }).then(() => { mes(`${u.ad} artık serbest.`); return ls(); }).catch(e => mes(hata(e))); l.append(p, k); return l; })); if (!L.length) ul.append(el('li', 's', 'Şu an banlı kimse yok.')); };
  const sil = () => { b.d = ''; b.textContent = 'Banla'; }; f.oninput = sil;
  f.onsubmit = async e => { e.preventDefault(); const ad = a.value.trim(); if (!ad) return; if (b.d !== ad) { b.d = ad; b.textContent = `${ad} banlansın mı? Bir daha bas`; return; } b.disabled = true;
    try { const q = await F.getDoc(F.doc(db, 'adlar', ad.toLowerCase())); if (!q.exists()) throw { tr: 'Bu adda üye yok.' }; const uid = q.data().uid; if (uid === au.currentUser.uid) throw { tr: 'Kendini banlayamazsın.' }; const g = +s.value, r = F.doc(db, 'kullanici', uid); let y = '';
      try { await F.updateDoc(r, { yasak: true, yasakBit: F.Timestamp.fromMillis(g ? Date.now() + g * 864e5 : Date.UTC(2100, 0, 1)), yasakNeden: n.value.trim() }); }
      catch (z) { if (z.code !== 'permission-denied') throw z; if (g) throw { tr: 'Süreli ban için site kuralları yenilenmeli. Şimdilik "Süresiz" seçip banla, sonra kaldırırsın.' }; await F.updateDoc(r, { yasak: true }); y = ' Neden yazısı için site kuralları yenilenmeli.'; }
      let k = 0; if (t.checked) for (const c of ['yorum', 'istek']) for (const x of (await F.getDocs(F.query(F.collection(db, c), F.where('uid', '==', uid)))).docs) { await F.deleteDoc(x.ref); k++; }
      f.reset(); s.value = 7; mes(`${ad} banlandı.${k ? ` ${k} yazısı silindi.` : ''}${y}`); await ls(); } catch (z) { mes(hata(z)); } sil(); b.disabled = false; };
  f.append(a, s, n, lb, b); ls().catch(e => mes(hata(e))); return [el('h3', '', 'Üye banla'), f, el('p', 's', 'Banlanan üye oyunlara giremez, yorum yazamaz, istek ve oy gönderemez. Süre dolunca ban kendiliğinden kalkar.'), el('h3', '', 'Banlı üyeler'), ul];
}
let yolCiz = () => {};
let KL = null, kodCiz = () => {}, otoMesgul = 0;
const kodUret = () => { const H = 'ABCDEFGHJKMNPRSTUVYZ23456789'; return [...crypto.getRandomValues(new Uint8Array(8))].map(x => H[x % H.length]).join(''); };
const otoAyar = () => { let a; try { a = JSON.parse(localStorage.getItem('kryze-oto-kod')); } catch { /* bozuk */ } return { n: [0, 1, 3, 5].includes(a?.n) ? a.n : 1, gun: a?.gun === 0 ? 0 : 30 }; };
// Otomatik kod: her VIP türünden seçilen sayıda kullanılmamış kod hazır durur, eksilen tamamlanır
async function otoKod() {
  if (otoMesgul || !yonetici || !KL) return; const { n, gun: g } = otoAyar(), w = F.writeBatch(db); let e = 0;
  K.vipler.forEach((_, i) => { for (let v = KL.filter(x => x.vip === i + 1 && x.gun === g).length; v < n; v++, e++) w.set(F.doc(db, 'kod', kodUret()), { vip: i + 1, gun: g, uid: '', t: F.serverTimestamp() }); });
  if (!e) return; otoMesgul = 1; try { await w.commit(); mes(`${e} yeni kod hazır.`); otoMesgul = 0; otoKod(); } catch (q) { otoMesgul = 0; mes(hata(q)); }
}
function kodDinle() { return F.onSnapshot(F.query(F.collection(db, 'kod'), F.where('uid', '==', '')), s => { KL = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => a.vip - b.vip); kodCiz(); if (!s.metadata.fromCache && !s.metadata.hasPendingWrites) otoKod(); }, e => mes(hata(e))); }
function yonetimCiz() {
  const Y = $('#yonetim'); Y.hidden = $('#yt').hidden = !yonetici; if (!yonetici) return; Y.replaceChildren(el('h1', '', 'Yönetim')); const g = (p, n) => { const i = el('input'); i.placeholder = i.ariaLabel = p; i.maxLength = n; return i; }, b = y => el('button', 'dg an', y);
  const f = el('form'), ad = g('Üyenin adı', 16), s = el('select'), a = g('Kaç ay', 2); a.type = 'number'; a.value = 1; a.min = 0; s.ariaLabel = 'Üyelik'; for (const [v, y] of [...K.vipler.map((t, i) => [i + 1, t.ad]), [0, 'VIP kaldır']]) { const o = el('option', '', y); o.value = v; s.append(o); } f.append(ad, s, a, b('Uygula'));
  f.onsubmit = async e => { e.preventDefault(); try { const q = await F.getDoc(F.doc(db, 'adlar', ad.value.trim().toLowerCase())); if (!q.exists()) return mes('Bu adda üye yok.'); await F.updateDoc(F.doc(db, 'kullanici', q.data().uid), { vip: +s.value, vipBit: F.Timestamp.fromMillis(+s.value ? Date.now() + a.value * 31 * 864e5 : 0), ...(+s.value ? { tl: F.increment(FIYAT(+s.value) * Math.max(1, Math.floor(+a.value) || 1)) } : {}) }); mes(`${ad.value} güncellendi.`); } catch (q) { mes(hata(q)); } };
  const f5 = el('form'), a5 = g('Puan verilecek üye', 16), n5 = g('TL puan (eksi yazarsan alır)', 6); n5.type = 'number'; f5.append(a5, n5, b('Puan ver')); f5.onsubmit = async e => { e.preventDefault(); const n = Math.trunc(+n5.value); if (!n) return; try { const q = await F.getDoc(F.doc(db, 'adlar', a5.value.trim().toLowerCase())); if (!q.exists()) return mes('Bu adda üye yok.'); await F.updateDoc(F.doc(db, 'kullanici', q.data().uid), { tl: F.increment(n) }); mes(`${a5.value}: ${n > 0 ? '+' : ''}${n} TL puan.`); n5.value = ''; } catch (q) { mes(hata(q)); } };
  const f2 = el('form'), x = g('Başlık', 60), y = g('Açıklama', 160), o = g('Hangi oyun', 30); f2.append(x, y, o, b('Ekle')); f2.onsubmit = async e => { e.preventDefault(); if (!x.value.trim()) return; try { await F.setDoc(F.doc(F.collection(db, 'yakinda')), { ad: x.value.trim(), y: y.value.trim(), oyun: o.value.trim(), t: F.serverTimestamp() }); f2.reset(); } catch (q) { mes(hata(q)); } }; const f3 = el('form'), s3 = el('select'), kl = el('ul', 'kodl'); s3.ariaLabel = 'Kod türü'; for (const [v, y] of K.vipler.map((t, i) => [i + 1, `${t.ad}, ${t.fiyat}`])) { const o = el('option', '', y); o.value = v; s3.append(o); } const s4 = el('select'); s4.ariaLabel = 'Kod süresi'; for (const [v, y] of [[0, 'Süresiz'], [30, '1 aylık']]) { const o = el('option', '', y); o.value = v; s4.append(o); } const k3 = g('Kendi kodun (boşsa rastgele)', 9); k3.autocomplete = 'off'; f3.append(s3, s4, k3, b('Kod üret')); kodCiz = () => { kl.replaceChildren(...(KL || []).map(x => { const l = el('li'), s = el('button', 'sil', 'Sil'), k = el('button', 'sil', 'Kopyala'), y = x.id.slice(0, 4) + '-' + x.id.slice(4); s.type = k.type = 'button'; s.onclick = () => F.deleteDoc(F.doc(db, 'kod', x.id)).catch(e => mes(hata(e))); k.onclick = () => navigator.clipboard.writeText(y).then(() => mes('Kopyalandı: ' + y), () => mes('Kodun: ' + y)); l.append(s, k, el('b', 'kod', y), el('span', 's', ' ' + VT[x.vip].ad + (x.gun ? ', 1 aylık' : ', süresiz'))); return l; })); }; kodCiz();
  const fo = el('form'), oa = el('select'), os = el('select'); fo.id = 'oto'; oa.ariaLabel = 'Otomatik kod sayısı'; os.ariaLabel = 'Otomatik kod süresi';
  for (const [n, y] of [[0, 'Otomatik üretme kapalı'], [1, 'Her türden 1 kod hazır'], [3, 'Her türden 3 kod hazır'], [5, 'Her türden 5 kod hazır']]) { const o = el('option', '', y); o.value = n; oa.append(o); } for (const [n, y] of [[30, '1 aylık'], [0, 'Süresiz']]) { const o = el('option', '', y); o.value = n; os.append(o); }
  const oz0 = otoAyar(); oa.value = oz0.n; os.value = oz0.gun; fo.append(oa, os); fo.onsubmit = e => e.preventDefault(); fo.onchange = () => { try { localStorage.setItem('kryze-oto-kod', JSON.stringify({ n: +oa.value, gun: +os.value })); } catch { /* kapalı */ } otoKod(); };
  f3.onsubmit = async e => { e.preventDefault(); const oz = k3.value.toUpperCase().replace(/İ/g, 'I').replace(/[\s-]/g, ''), c = oz || kodUret(); if (!/^[A-Z0-9]{8}$/.test(c)) return mes('Kod 8 harf ya da rakam olmalı. Türkçe harf kullanma.'); try { if (oz && (await F.getDoc(F.doc(db, 'kod', c))).exists()) return mes('Bu kod daha önce açılmış, başka bir kod yaz.'); await F.setDoc(F.doc(db, 'kod', c), { vip: +s3.value, gun: +s4.value, uid: '', t: F.serverTimestamp() }); k3.value = ''; mes('Kod hazır: ' + c.slice(0, 4) + '-' + c.slice(4)); } catch (q) { mes(hata(q)); } };
  // oyunlar, duyuru, üyeler
  const ayarYaz = v => F.setDoc(F.doc(db, 'site', 'ayar'), { gizli: SA.gizli, duyuru: SA.duyuru, ...v }), ol = el('ul', 'ylist'); ol.id = 'yol'; const fd = el('form'), di = g('Herkese görünecek duyuru (boşsa kalkar)', 200); di.value = SA.duyuru; fd.append(di, b('Duyuruyu kaydet')); fd.onsubmit = e => { e.preventDefault(); ayarYaz({ duyuru: di.value.trim() }).then(() => mes(di.value.trim() ? 'Duyuru yayında.' : 'Duyuru kaldırıldı.'), q => mes(hata(q))); };
  yolCiz = () => ol.replaceChildren(...OY.map(o => { const k = SA.gizli.includes(o.id), l = el('li'), n = el('button', 'dg', k ? 'Geri koy' : 'Siteden kaldır'); n.type = 'button'; n.setAttribute('aria-label', `${o.ad}: ${n.textContent}`); n.onclick = () => { if (!k && !n.d) { n.d = 1; n.textContent = 'Eminsen bir daha bas'; return; } n.disabled = true; ayarYaz({ gizli: k ? SA.gizli.filter(x => x !== o.id) : [...SA.gizli, o.id] }).then(() => mes(k ? `${o.ad} geri geldi.` : `${o.ad} siteden kaldırıldı.`), q => { n.disabled = false; mes(hata(q)); }); }; l.append(el('span', k ? 'kp' : '', o.ad + (k ? ' (kaldırıldı)' : '')), n); return l; })); yolCiz();
  const ul = el('ul', 'ylist'), ub = el('button', 'dg', 'Üyeleri göster'); ub.type = 'button'; const uyeL = async () => { const q = await F.getDocs(F.query(F.collection(db, 'kullanici'), F.orderBy('t', 'desc'), F.limit(200))); ub.textContent = `Yenile (${q.size} üye)`; ul.replaceChildren(...q.docs.map(x => { const u = x.data(), l = el('li'), n = el('button', 'dg', banli(u) ? 'Banlı' : 'Banla'), a = el('span', banli(u) ? 'kp' : '', u.ad + ' '); a.append(rozet(duzey(u)), el('span', 's', `${u.tl || 0} TL puan`)); n.type = 'button'; n.disabled = banli(u); n.onclick = () => banSec(u.ad); l.append(a); if (x.id !== au.currentUser.uid) l.append(n); return l; })); }; ub.onclick = () => uyeL().catch(e => mes(hata(e)));
  Y.append(el('h3', '', 'Oyunlar'), ol, el('h3', '', 'Duyuru'), fd, ...banBolum(), el('h3', '', 'Üyeler'), ub, ul);
  Y.append(el('h3', '', 'Parayı verene kod ver'), f3, el('h3', '', 'Otomatik kod'), fo, el('p', 's', 'Kod kullanılınca ya da silinince yerine kendiliğinden yenisi gelir. Bu sayfa açıkken çalışır.'), el('p', 's', 'Kullanılmamış kodlar. Kullanılınca listeden düşer.'), kl, el('h3', '', 'VIP ver ya da kaldır'), f, el('h3', '', 'TL puan ver'), f5, el('h3', '', '"Yakında gelecekler" listesine ekle'), f2);
}
const oyunlara = () => { try { const u = au?.currentUser; if (ben && u) { localStorage.setItem('kryze-ad', ben.ad); localStorage.setItem('kryze-uid', u.uid); } else if (F && !u) { localStorage.removeItem('kryze-ad'); localStorage.removeItem('kryze-uid'); } } catch { /* gizli pencere */ } };
// Hesap bilgisi gelene kadar (yavaş internet) kayıtlı ad görünür: giriş gitmiş sanılmasın. hz 1 olunca giriş durumu bellidir.
const acikAd = () => { if (hz && !au?.currentUser) return ''; try { return localStorage.getItem('kryze-ad') || ''; } catch { return ''; } };
const hepsi = () => { if (hz) { oyunlara(); if (oyU !== (ben ? au.currentUser.uid : undefined) + oyNo()) { oyU = (ben ? au.currentUser.uid : undefined) + oyNo(); oyBak(); } } $('#giris').textContent = ben ? ben.ad : acikAd() || 'Giriş yap'; yorumCiz(); istekCiz(); magazaCiz(); yonetimCiz(); yakCiz([...YK, ...K.yakinda]); banCiz(); }; hepsi();
if (K.firebase) (async () => {
  F = await import('./fb.js'); const app = F.initializeApp(K.firebase); au = F.getAuth(app); au.languageCode = 'tr'; db = F.getFirestore(app); if (YEREL) { window.KRYZE_FB = 1; F.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8088); }
  const din = (t, n, f, s = 't') => F.onSnapshot(F.query(F.collection(db, t), F.orderBy(s, 'desc'), F.limit(n)), s => { f(s.docs.map(d => ({ id: d.id, ...d.data() }))); hepsiListe(); }, e => console.warn(t, e.code)), hepsiListe = () => { yorumCiz(); istekCiz(); yakCiz([...YK, ...K.yakinda]); };
  din('yorum', 200, L => { YO = L; }); din('istek', 100, L => { IS = L; }, 'oy'); din('yakinda', 30, L => { YK = L; }); din('efsane', 60, L => { EF = L; efsCiz(); });
  F.onSnapshot(F.doc(db, 'site', 'ayar'), s => { SA = { gizli: [], duyuru: '', ...s.data() }; try { localStorage.setItem('kryze-site', JSON.stringify(SA)); } catch { /* gizli pencere */ } oyCiz(); yolCiz(); magazaCiz(); }, e => console.warn('site', e.code));
  F.onAuthStateChanged(au, async u => {
    hz = 1; kapat.forEach(f => f()); kapat = []; ben = null; yonetici = false; KL = null; hepsi(); if (!u) return; navigator.storage?.persist?.().catch(() => {});
    try { if (kurAd) { const a = kurAd; kurAd = ''; await adKaydet(u.uid, a); } } catch (e) { console.warn(e.code); }
    F.getDoc(F.doc(db, 'yonetici', u.uid)).then(q => { if (au.currentUser?.uid !== u.uid) return; yonetici = q.exists(); hepsi(); if (yonetici) kapat.push(kodDinle()); }).catch(() => {});
    kapat.push(F.onSnapshot(F.doc(db, 'kullanici', u.uid), s => { const once = ben; ben = s.exists() ? s.data({ serverTimestamps: 'estimate' }) : null; if (ben) { isle(ben, u.uid); banCiz(); } if (ben) { eskiYaz(ben.ad, u.email); try { localStorage.setItem('kryze-son', ben.ad); } catch { /* kapalı */ } } if (!ben) { if (!once && !s.metadata.fromCache) adPen(u.uid); return hepsi(); } if (!once || once.vip !== ben.vip || once.yasak !== ben.yasak || once.yasakBit?.toMillis() !== ben.yasakBit?.toMillis() || once.ad !== ben.ad || duzey(once) !== duzey(ben)) { hepsi(); efsYaz(); } else if (once.tl !== ben.tl) magazaCiz(); }));
  });
})().catch(e => { console.error(e); mes('Hesap sistemi açılamadı.'); });
