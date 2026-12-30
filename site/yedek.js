// Her oyun ve kullanıcı için tek atomik IndexedDB işlemi.
let opening;
function database() {
  return (opening ||= new Promise((ok, no) => {
    const r = indexedDB.open('kryze-yedek', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kopya');
    r.onerror = () => {
      opening = null;
      no(r.error);
    };
    r.onsuccess = () => ok(r.result);
  }));
}
export async function historyFor(uid, game, entry) {
  const db = await database();
  return new Promise((ok, no) => {
    const t = db.transaction('kopya', entry ? 'readwrite' : 'readonly'),
      store = t.objectStore('kopya'),
      key = [uid, game];
    const r = store.get(key);
    let list;
    r.onsuccess = () => {
      list = r.result || [];
      if (entry && list[0]?.v !== entry.v) {
        list = [entry, ...list.filter((x) => x.v !== entry.v)].slice(0, 3);
        store.put(list, key);
      }
    };
    t.oncomplete = () => ok(list);
    t.onabort = () => no(t.error);
  });
}
