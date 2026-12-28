export const areas = [
  'Başlangıç Parkı|Starter Park',
  'Mahalle|Suburb',
  'Hurdalık|Scrapyard',
  'AVM|Mall',
  'Fabrika|Factory',
  'Büyük Şehir|Metropolis',
  'Liman|Harbor',
  'Havalimanı|Airport',
  'Askerî Üs|Base',
  'Piramitler|Pyramids',
  'Buzullar|Glaciers',
  'Volkan|Volcano',
  'Altın Ada|Gold Island',
  'Neon Şehir|Neon City',
  'Gizli Lab|Secret Lab',
  'Ay|Moon',
  'Mars',
  'Uzay Üssü|Space Station',
  'Galaksi|Galaxy',
  'Kara Delik|Black Hole',
];
export const families =
  'Maple Iron Gold Diamond Volt Lava Toxic Plasma Cyber Quantum Void Galaxy Infinity Divine Prism'.split(' ');
export const ranks = 'Common Uncommon Rare Epic Legendary Mythic Divine Celestial Secret'.split(' ');
export const odds = [45, 26, 15, 8, 3.6, 1.6, 0.6, 0.17, 0.03];
export const petName = (id) =>
  'Clover Biscuit Bolt Mochi Spark Nova Sail Jet Scout Ra Snow Ember Midas Pixel Atom Luna Rover Orbit Astra Eclipse'.split(
    ' ',
  )[Math.floor(id / 9)] +
  ' ' +
  'Kit Bunny Cub Pup Bee Owl Fox Drake Axolotl'.split(' ')[id % 9];
export const mag = (i) => families[i % 15] + ' ' + ['I', 'II', 'III', 'IV'][Math.floor(i / 15)];
export const bag = (i) =>
  'Scout Trek Cargo Reactor Comet Atlas Jet Rift Solar Titan'.split(' ')[i % 10] + ' ' + (1 + Math.floor(i / 10));
export const events = [
  'Altın yağmuru|Gold rush',
  'Dev robot|Giant robot',
  'Meteorlar|Meteors',
  'Hazine kamyonu|Treasure truck',
  'Manyetik fırtına|Magnetic storm',
  'Uzaylı istilası|Alien invasion',
  '60 saniye yarışı|60s sprint',
];
export const plants = [
  'Parçalayıcı|Crusher',
  'Konveyör|Conveyor',
  'Otomatik üretim|Assembly',
  'Depo|Warehouse',
  'Robot işçi|Robot worker',
  'Geri dönüşüm|Recycling',
  'Dökümhane|Foundry',
  'Araç tesisi|Car plant',
  'Otel|Hotel',
  'Ticaret merkezi|Trade center',
];
export const automations = [
  'Topla|Collect',
  'Sat|Sell',
  'Yumurta aç|Hatch',
  'Mıknatıs al|Buy magnet',
  'En iyileri tak|Equip best',
  'Birleştir|Merge',
  'Sıradanları sil|Delete common',
  'Görev ödülü al|Claim quests',
];
export const skillNames = ['Alan|Radius', 'Kazanç|Income', 'Şans|Luck', 'Üretim|Production'];
export const typical = [0, 2, 7, 1, 7, 6, 4, 3, 2, 0, 1, 7, 0, 6, 1, 5, 2, 3, 5, 5];
export const scale = (i) => 4 ** i;
export const cost = (i) => Math.round((i < 3 ? 28 : 65 + i * 9) * 4 ** (i / 3));
export const packCost = (i) => Math.round((36 + i * 7) * 4 ** (i * 0.4));
export const unlock = (i) => Math.round((120 + i * 65) * scale(i - 1));
export const eggCost = (i) => Math.floor((55 + i * 11) * scale(i));
export const fmt = (n) =>
  n < 1000
    ? String(Math.floor(n))
    : n >= 1e21
      ? n.toExponential(2)
      : +(n / 1000 ** Math.floor(Math.log10(n) / 3)).toFixed(2) +
        ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi'][Math.floor(Math.log10(n) / 3)];
export const fresh = () => ({
  version: 1,
  coins: 0,
  gems: 0,
  m: 0,
  b: 0,
  count: 0,
  value: 0,
  zone: 0,
  open: 0,
  gear: [0, 0, 0],
  coat: '#ff5345',
  ride: false,
  car: false,
  team: [],
  pets: {},
  slots: 2,
  space: 24,
  pity: 0,
  hatches: 0,
  sales: 0,
  total: 0,
  seen: {},
  auto: {},
  factory: plants.map(() => 0),
  tokens: 0,
  stars: 0,
  rb: 0,
  super: 0,
  prestige: 0,
  skills: [0, 0, 0, 0],
  treasure: {},
  progress: areas.map(() => 0),
  quests: {},
  records: {},
  codes: {},
  best: 0,
  play: 0,
  time: Date.now(),
  lang: 0,
  quality: 5,
  volume: [0.26, 0.5, 0.16],
  season: 0,
  score: 0,
});
export const key = 'magnet-v1:' + (localStorage.getItem('kryze-uid') || 'guest');
const backupKey = key;
const store = new Promise((resolve) => {
  try {
    const db = indexedDB.open('magnet-save', 1);
    db.onupgradeneeded = () => db.result.createObjectStore('snapshots');
    db.onsuccess = () => resolve(db.result);
    db.onerror = () => resolve(null);
  } catch {
    resolve(null);
  }
});
export const valid = (p) =>
  p?.version === 1 &&
  ['coins', 'value', 'total', 'gems', 'count', 'b', 'm', 'open', 'zone', 'time'].every(
    (k) => Number.isFinite(p[k]) && p[k] >= 0,
  ) &&
  [p.m, p.b, p.open, p.zone, p.count].every(Number.isInteger) &&
  Array.isArray(p.factory) &&
  p.factory.length === 10 &&
  p.factory.every((x) => Number.isInteger(x) && x >= 0 && x <= 10) &&
  ['slots', 'space', 'tokens', 'rb', 'super', 'prestige', 'sales', 'hatches', 'play', 'stars', 'best', 'pity'].every(
    (k) => Number.isFinite(p[k]) && p[k] >= 0,
  ) &&
  p.slots >= 2 &&
  p.slots <= 8 &&
  p.space <= 180 &&
  p.pity < 20 &&
  p.count <= p.total &&
  [p.charge ?? 0, p.beacons ?? 0].every((n) => Number.isInteger(n) && n >= 0) &&
  p.pets &&
  Object.entries(p.pets).every(
    ([id, v]) =>
      /^(0|[1-9]\d*)$/.test(id) &&
      +id < 180 &&
      v &&
      Number.isInteger(v.n) &&
      v.n >= 1 &&
      Number.isInteger(v.tier) &&
      v.tier >= 0 &&
      v.tier <= 4 &&
      Number.isFinite(v.xp) &&
      v.xp >= 0,
  ) &&
  ['records', 'auto', 'seen', 'quests', 'codes', 'treasure'].every((k) => p[k] && typeof p[k] === 'object') &&
  Array.isArray(p.progress) &&
  p.progress.length === 20 &&
  [p.progress, p.skills, p.volume, p.relics || [], p.masters || []].every(
    (a) => Array.isArray(a) && a.every((n) => Number.isFinite(n) && n >= 0),
  ) &&
  p.volume.length === 3 &&
  p.volume.every((n) => n <= 1) &&
  p.skills.length === 4 &&
  Number.isInteger(p.quality) &&
  p.quality >= 0 &&
  p.quality <= 5 &&
  Array.isArray(p.gear) &&
  p.m < 60 &&
  p.b < 50 &&
  p.zone <= p.open &&
  p.open < 20 &&
  Array.isArray(p.team) &&
  new Set(p.team).size === p.team.length &&
  p.team.length <= p.slots &&
  p.team.every((k) => Number.isInteger(k) && p.pets[k]);
export async function restore() {
  let raw = localStorage.getItem(key);
  try {
    const o = JSON.parse(raw);
    if (valid(o)) return o;
  } catch {}
  const db = await store;
  if (db)
    for (let k of [backupKey, backupKey + '-old']) {
      let result = await new Promise((res) => {
        const req = db.transaction('snapshots').objectStore('snapshots').get(k);
        req.onsuccess = () => res(req.result);
        req.onerror = () => res(null);
      });
      if (valid(result)) return result;
    }
  return fresh();
}
let last = 0;
export function persist(p) {
  if (!valid(p)) throw Error('Save');
  p.time = Date.now();
  localStorage.setItem(key, JSON.stringify(p));
  if (p.time - last > 4000) {
    last = p.time;
    store.then((db) => {
      if (!db) return;
      const os = db.transaction('snapshots', 'readwrite').objectStore('snapshots'),
        req = os.get(backupKey);
      req.onsuccess = () => {
        if (valid(req.result)) os.put(req.result, backupKey + '-old');
        os.put(p, backupKey);
      };
    });
  }
}
