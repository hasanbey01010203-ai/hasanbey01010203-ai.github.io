const cloudGames=new Set(['moto','honey','hirt','ucak','satranc','blood-mirror','abyssal']);
let F;
import { historyFor } from './yedek.js';

const S = window.KryzeSave,
  ls = localStorage;
export const OYUN = S.OYUN;
const fail = (tr) => {
  throw Object.assign(Error(tr), { tr });
};
const validObject = (x) => x && typeof x === 'object' && !Array.isArray(x);
export function parse(o, s) {
  const v = JSON.parse(s);
  if (!validObject(v) || !Object.keys(v).length) fail('Boş kayıt');
  for (const [k, raw] of Object.entries(v)) {
    if (!S.owns(o, k) || typeof raw !== 'string') fail('Kayıt anahtarı hatalı');
    const x = JSON.parse(raw);
    let valid = validObject(x);
    switch (o) {
      case 'yilan':
      case 'yildiz-avcisi':
        valid = Number.isSafeInteger(x) && x >= 0;
        break;
      case 'hirt':
        valid = k === 'hirt-son' ? Number.isInteger(x) && x >= 0 : valid && !!x.st && Number.isFinite(x.para);
        break;
      case 'ulke':
        if (k.endsWith('-stil')) valid = Array.isArray(x) && x.every(Number.isInteger);
        else if (k.endsWith('-edge')) valid = Number.isInteger(x);
        else if (k.endsWith('-profil')) valid = valid && Array.isArray(x.medals);
        else {
          const [a, b] = JSON.parse(x);
          valid =
            Array.isArray(a.ns) &&
            a.ns.length <= 40 &&
            Array.isArray(b) &&
            a.ns.length === b.length &&
            Array.isArray(a.log);
        }
        break;
      case 'kripto-garaj':
        valid = valid && x.v === 1 && Number.isFinite(x.money) && Array.isArray(x.history);
        break;
      case 'abyssal':
        valid =
          valid && x.v === 1 && Array.isArray(x.owned) && Number.isFinite(x.gold) && Number.isFinite(x.xp);
        break;
      case 'honey':
        valid = valid && Array.isArray(x.bees);
        break;
      case 'moto':
        valid = valid && x.surum === 1;
        break;
      case 'ucak':
        valid = valid && !!x.planes && Number.isFinite(x.money);
        break;
      case 'black-ridge':
        valid = k === 'blackridge-sonlar' ? Array.isArray(x) : valid;
        break;
      case 'blood-mirror':
        valid = valid && Number.isFinite(x.gece);
        break;
      case 'satranc':
        valid = valid && x.v === 1;
        break;
    }
    if (!valid) fail('Kayıt bozuk veya sürümü farklı');
  }
  return v;
}
const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return s.length + '.' + h;
};
const read = (o) => {
  const s = JSON.stringify(S.snapshot(o));
  return s === '{}' ? '' : s;
};
function guard(o, u, signal) {
  signal?.throwIfAborted();
  if (!o || u !== S.uid() || S.state(o).u !== u) fail('Hesap değişti. Oyunu yeniden aç.');
}
export function size(s) {
  if (!s || s.length > 880000 || new TextEncoder().encode(s).length > 880000)
    fail('Kayıt boş veya bulut sınırından büyük.');
}
async function account(o, u, signal) {
  F ||= await import('./fb.js');
  if (!window.KRYZE) await import('/ayar.js');
  signal?.throwIfAborted();
  const app = F.getApps()[0] || F.initializeApp(window.KRYZE.firebase),
    au = F.getAuth(app),
    db = F.getFirestore(app);
  if (
    /^(localhost|127\.)/.test(location.hostname) &&
    !window.KRYZE_FB &&
    new URLSearchParams(location.search).has('deneme')
  ) {
    window.KRYZE_FB = 1;
    F.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true });
    F.connectFirestoreEmulator(db, '127.0.0.1', 8088);
  }
  await au.authStateReady();
  guard(o, u, signal);
  if (au.currentUser?.uid !== u) fail('Oturum doğrulanamadı.');
  return { db, au, ref: F.doc(db, 'kullanici', u, 'kayit', o) };
}
const backup = (u, o, v, n) => historyFor(u, o, { v, n, t: Date.now() });
const mark = (o, u, n, s, t = Date.now()) => ls.setItem(S.meta(o), JSON.stringify({ u, n, h: hash(s), t }));
function describe(o, v, t) {
  const label = t ? new Date(t).toLocaleString('tr-TR') : 'Tarih bilinmiyor';
  const data = Object.values(parse(o, v)).map((x) => JSON.parse(x));
  const p = data.find(validObject) ?? data[0];
  const stats = Object.entries({
    XP: p.xp,
    Altın: p.gold,
    Para: p.money ?? p.para,
    Bal: p.honey,
    Gece: p.gece,
    Rekor: typeof p === 'number' ? p : p.best,
    Arı: p.bees?.length,
  }).filter(([, n]) => Number.isFinite(n));
  return (
    label + ' · ' + (stats.map(([key, n]) => key + ' ' + Math.floor(n)).join(', ') || v.length + ' karakter')
  );
}
export async function indir(o, signal) {
  signal?.throwIfAborted();
  const u = S.uid();
  S.activate(o);
  let local = read(o),
    d = S.state(o);
  if (local) {
    try {
      parse(o, local);
    } catch {
      const list = await historyFor(u, o);
      const copy = list.find((c) => {
        try {
          return !!parse(o, c.v);
        } catch {
          return false;
        }
      });
      guard(o, u, signal);
      if (!copy || read(o) !== local) fail('Kayıt bozuk. Üzerine yazılmadı.');
      ls.setItem('kryze-hasar:' + u + ':' + o + ':' + Date.now(), local);
      S.replace(o, parse(o, copy.v), { ...d, h: '' });
      local = read(o);
      d = S.state(o);
      window.dispatchEvent(new Event('kryze-kurtarildi'));
    }
    await backup(u, o, local, d.n || 0);
  }
  if (u === 'konuk' || !cloudGames.has(o)) return;
  const { ref, au } = await account(o, u, signal);
  const doc = await F.getDoc(ref);
  function check() {
    guard(o, u, signal);
    if (au.currentUser?.uid !== u || read(o) !== local || S.state(o).n !== d.n)
      fail('Kayıt değişti, yeniden dene.');
  }
  check();
  if (doc.metadata.fromCache || doc.metadata.hasPendingWrites)
    throw { tr: 'Bulut doğrulanamadı.', code: 'unavailable' };
  if (!doc.exists()) {
    if (d.n) fail('Sunucu kaydı bulunamadı.');
    return;
  }
  const { v, n, t } = doc.data(),
    when = t?.toMillis?.();
  size(v);
  const values = parse(o, v);
  if (!Number.isSafeInteger(n) || n < 1 || n < (d.n || 0)) fail('Kayıt sürümü hatalı.');
  if (local === v) {
    mark(o, u, n, v, when);
    return;
  }
  if (local && d.n === n && (!d.h || d.h === hash(v))) return;
  const hesap = () => {
    check();
    S.replace(o, values, { u, n, h: hash(v), t: when });
  };
  if (!local || d.h === hash(local)) {
    await backup(u, o, v, n);
    hesap();
    return;
  }
  const list = await historyFor(u, o);
  check();
  return {
    hesap,
    cihaz: async () => {
      await backup(u, o, v, n);
      check();
      ls.setItem(S.meta(o), JSON.stringify({ u, n, h: '' }));
    },
    cloud: describe(o, v, when),
    local: describe(o, local, d.t && d.h === hash(local) ? d.t : list[0]?.t),
  };
}
export const locked = (o, f) => (navigator.locks ? navigator.locks.request('kryze-kayit:' + o, f) : f());
export async function yukle(o, user = S.uid()) {
  return locked(o, async () => {
    guard(o, user);
    const v = read(o),
      d = S.state(o);
    if (!v) return 'empty';
    parse(o, v);
    if (d.h === hash(v)) return 'unchanged';
    await backup(user, o, v, d.n || 0);
    guard(o, user);
    if (user !== 'konuk' && !cloudGames.has(o)) return 'device';
    if (user === 'konuk' || !navigator.onLine) return 'local';
    size(v);
    const { db, ref } = await account(o, user);
    const n = await F.runTransaction(db, async (tx) => {
      const prev = (await tx.get(ref)).data();
      guard(o, user);
      if (prev?.v === v) return prev.n;
      if ((prev?.n ?? 0) !== (d.n ?? 0)) fail('Başka cihazda ilerleme var. Ana sayfadan yeniden gir.');
      const next = (d.n || 0) + 1;
      tx.set(ref, { v, n: next, t: F.serverTimestamp() });
      return next;
    });
    guard(o, user);
    if (S.state(o).n === d.n) mark(o, user, n, v);
    return 'cloud';
  });
}

// Satış ve kayıt aynı işlemde. Sunucu reddederse yerel ödül de verilmez.
export async function purchase({ uid, game, item, amount, count, key, value, db }) {
  F ||= await import('./fb.js');
  if (!cloudGames.has(game)) fail('Bu oyun için hesap kaydı desteklenmiyor.');
  guard(game, uid);
  const d = S.state(game),
    old = read(game);
  const v = JSON.stringify({ ...S.snapshot(game), [key]: JSON.stringify(value) });
  parse(game, v);
  size(v);
  if (old) {
    parse(game, old);
    await backup(uid, game, old, d.n || 0);
  }
  const probe = 'kryze-probe:' + uid;
  try {
    ls.setItem(probe, v + ' '.repeat(512));
    ls.removeItem(probe);
  } catch {
    fail('Yeterli kayıt alanı yok. TL harcanmadı.');
  }
  const user = F.doc(db, 'kullanici', uid),
    save = F.doc(user, 'kayit', game);
  const n = (d.n || 0) + 1;
  const remaining = await F.runTransaction(db, async (tx) => {
    const profile = (await tx.get(user)).data(),
      prev = (await tx.get(save)).data();
    guard(game, uid);
    if (
      profile?.yasak ||
      !Number.isSafeInteger(profile?.tl) ||
      !Number.isSafeInteger(amount) ||
      amount <= 0 ||
      profile.tl < amount
    )
      fail('Hesabını ve TL bakiyeni kontrol et.');
    if ((prev?.n || 0) !== n - 1 || read(game) !== old)
      fail('Kayıt değişti. Oyundan tekrar gir, TL harcanmadı.');
    tx.update(user, { tl: profile.tl - amount });
    tx.set(save, { v, n, t: F.serverTimestamp() });
    return profile.tl - amount;
  });
  try {
    guard(game, uid);
    if (read(game) !== old || S.state(game).n !== d.n) throw Error();
    ls.setItem(key, JSON.stringify(value));
    mark(game, uid, n, read(game));
  } catch {
    fail('Ödeme ve ürün buluta kaydedildi. Tekrar satın alma. Ana sayfadan hesap kaydını aç.');
  }
  return remaining;
}

// Önbellekte kalan eski mağaza istemcileri için. Oturum her çağrıda denetlenir.
export function yenile() {}
