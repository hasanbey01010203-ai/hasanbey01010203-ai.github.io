import { groups, key, level, shelves, store } from "../public/goods.js";
export { groups, key, level, shelves };
export const sea =
  "Turkuaz Kıyı,Ay Takımadaları,Kuzey Buzulu,Ateş Çemberi,Batık Krallık,Sis Denizi,Gök Akıntısı,Yeşim Vadisi,Gece Çukuru,Sonsuz Mavi".split(
    ",",
  );
export const names =
  "Sunrise Harbor,Emerald Cove,Coconut Paradise,Crystal Bay,Forgotten Jungle,Coral Kingdom,Pirate's Refuge,Moonlight Island,Golden Sands,Whispering Woods,Frozen Crown,Snowfall Village,Glacier Heart,Aurora Peaks,Frostbite Cavern,Inferno Island,Magma Fortress,Ashen Coast,Dragon's Nest,Obsidian Valley,Sunken Empire,Ancient Reef,Sapphire Temple,Lost Civilization,Ocean Cathedral,Haunted Shores,Phantom Harbor,Skeleton Island,Bloodmoon Bay,Cursed Lighthouse,Floating Gardens,Sky Kingdom,Cloud Sanctuary,Celestial Falls,Thunder Peaks,Mushroom Paradise,Fairy Lagoon,Blossom Island,Bamboo Village,Jade Mountains,Abyssal Gate,Void Island,Eternal Darkness,Leviathan Graveyard,Midnight Trench,Mechanical Haven,Neon Harbor,Desert Oasis,Time Forgotten,Origin of Oceans,İnci Burnu,Gümüş Sis,Beyaz Kemik,Kül Tahtı,Uyuyan Şehir,Kayıp Sancak,Rüzgâr Yuvası,Leylak Koyu,Son Işık,Zaman Kumu".split(
    ",",
  );
export function rand(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const rng = rand(134);
export const islands = names.map((name, i) => {
  const region = i < 50 ? Math.floor(i / 5) : i - 50,
    k = i < 50 ? i % 5 : 5;
  const x = (region % 5) * 305 + ((k % 3) - 1) * 108 + rng() * 22,
    z =
      Math.floor(region / 5) * 425 + (Math.floor(k / 3) - 1) * 159 + rng() * 32;
  return {
    i,
    name,
    region,
    x:
      [0, 39, -93, 122, -119, -275, -340, -198, -338, -194][i] ??
      (region === 1 ? -300 : x),
    z: [25, -68, -102, 52, 65, -51, -152, -158, 83, 126][i] ?? z,
    r: i === 0 ? 17 : i === 1 ? 18 : 12 + rng() * 10,
  };
});
islands[50].z = -22;
islands[51].x = -279;
islands[51].z = 48;
export function nearest(x: number, z: number) {
  return islands.reduce((a, b) =>
    Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a,
  );
}
export const rarity = [
  "Sıradan",
  "Sıra dışı",
  "Nadir",
  "Destansı",
  "Efsanevi",
  "Mitik",
  "İlahi",
  "Göksel",
  "Derinlik",
  "Gizli",
  "Ebedî",
];
export const hue = [
  "#9cdbdf",
  "#65eba4",
  "#50c7ff",
  "#cd91ff",
  "#ffc963",
  "#ff8298",
  "#fff6cc",
  "#87e6fe",
  "#b3a3ff",
  "#ff8adc",
  "#ffe06b",
];
export const weather = ["Açık", "Yağmur", "Sis", "Fırtına", "Kar"];
export const seasons = ["İlkbahar", "Yaz", "Sonbahar", "Kış"];
export const patterns = [
  "Altın",
  "Elmas",
  "Albino",
  "Gökkuşağı",
  "Gölge",
  "Donmuş",
  "Erimiş",
  "Elektrik",
  "Kristal",
  "Kozmik",
  "Hayalet",
  "Antik",
  "Bozulmuş",
  "Göksel",
  "Dev",
  "Minik",
  "Işıldayan",
];
const roots =
  "İnci,Mavi,Güneş,Yelken,Köpük,Sedef,Gümüş,Ay,Nil,Turna,Buz,Kırağı,Kutup,Kar,Kuzey,Alev,Köz,Lav,Yanardağ,Kızıl,Antik,Sütun,Safir,Kayıp,Tapınak,Sis,Hayalet,Kemik,Kanlı Ay,Lanetli,Bulut,Gök,Rüzgâr,Yıldırım,Gökkuşağı,Orman,Peri,Kiraz,Bambu,Yeşim,Gece,Gölge,Karanlık,Dev,Uçurum,Demir,Neon,Kum,Zaman,Okyanus".split(
    ",",
  );
const kinds =
  "İstavriti,Çipurası,Barbunu,Vatozu,Aslanı,Orkinosu,İğnesi,Feneri,Ejderi,Kılıcı".split(
    ",",
  );
const bosses =
  "Abyssal Leviathan,Storm Serpent,Ancient Megalodon,Crystal Kraken,Eternal Whale,Phantom Shark,Infernal Eel,Ocean Titan,Celestial Manta,Void Emperor".split(
    ",",
  );
export const fish = Array.from({ length: 500 }, (_, id) => {
  const i = Math.floor(id / 10),
    k = id % 10,
    boss = id % 50 === 49,
    rank = boss ? 10 : [0, 0, 1, 1, 2, 3, 4, 5, 6, 7 + (i % 3)][k];
  return {
    id,
    i,
    k,
    boss,
    name: boss ? bosses[Math.floor(i / 5)] : roots[i] + " " + kinds[k],
    rank,
    bait: (i * 7 + k * 3) % 50,
    season: (i + k) % 4,
    night: !!(id % 2),
    weather: (i + 3 * k) % 5,
    max:
      (1 + rank * rank * 0.65) * (1 + ((id * 13) % 9) * 0.16) * (boss ? 12 : 1),
    move: id % 4,
  };
});
export type Catch = {
  id: number;
  kg: number;
  cm: number;
  value: number;
  variant: number;
};
export function init() {
  return {
    v: 1,
    gold: 120,
    xp: 0,
    owned: groups.map((_, i) => i + "-0"),
    gear: groups.map(() => 0),
    visited: [0],
    bag: [] as Catch[],
    records: {} as Record<number, number>,
    tank: [] as Catch[],
    total: 0,
    quests: [] as number[],
    relics: [] as number[],
    home: [] as number[],
    day: 0,
    sold: 0,
    skills: [0, 0, 0],
    last: 0,
  };
}
export type Save = ReturnType<typeof init>;
export function read(): Save {
  const s = JSON.parse(localStorage.getItem(key) || "null");
  if (!s || !store.gecer(s)) return init();
  const v = { ...init(), ...s };
  v.gear = groups.map((_, g) => shelves[g][s.gear?.[g]]?.i ?? 0);
  return v;
}
export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
// Three different native species and a recovered relic unlock a deliberate boss cast.
export function hunt(s: Save, i: number) {
  const region = Math.floor(i / 5),
    id = region * 50 + 49;
  const available = i < 50 && i % 5 === 4 && !s.records[id];
  const count = Object.keys(s.records).filter(
    (f) => Math.floor(Number(f) / 50) === region,
  ).length;
  return {
    id,
    count,
    available,
    ready: available && count >= 3 && s.relics.includes(i),
  };
}
export function spawn(
  s: Save,
  i: number,
  night: boolean,
  w: number,
  season: number,
  power: number,
  random = Math.random,
) {
  const luck =
    (s.gear[0] / 99) * 0.9 +
    (s.gear[5] / 39) * 0.45 +
    s.skills[0] * 0.04 +
    power * 0.38;
  const options = fish
    .slice(i * 10, i * 10 + 10)
    .map((f) => ({
      f,
      w:
        (f.boss ? 0.4 : 1) *
        Math.pow(0.6 + luck * 0.11, f.rank) *
        (f.night === night ? 1.4 : 1) *
        (f.weather === w ? 1.6 : 1) *
        (f.season === season ? 1.3 : 1) *
        (f.bait === s.gear[2] ? 4 : 1),
    }));
  let x = random() * options.reduce((a, b) => a + b.w, 0);
  const f =
    hunt(s, i).ready && power > 0.87
      ? fish[hunt(s, i).id]
      : (options.find((o) => (x -= o.w) <= 0) ?? options[0]).f;
  const variant =
    random() < 0.08 + luck * 0.04 ? Math.floor(random() * 17) : -1;
  const kg = +(
    f.max *
    (0.22 + 0.78 * random()) *
    (variant === 14 ? 2 : variant === 15 ? 0.25 : 1)
  ).toFixed(2);
  return {
    id: f.id,
    kg,
    cm: Math.round(29 * Math.cbrt(kg) * (1 + f.k * 0.07)),
    variant,
    value: Math.round(
      (35 + f.rank ** 2 * 29 + kg * 7) * (variant >= 0 ? 2.4 : 1),
    ),
  };
}
export function tasks(s: Save, i: number) {
  const island = islands[i],
    zone = i % 50,
    unique = fish
      .slice(zone * 10, zone * 10 + 10)
      .filter((f) => s.records[f.id]).length;
  return [
    ["Kıyıda ilk av", unique, 1],
    ["Üç yerel tür kaydet", unique, 3],
    ["Dipteki emaneti bul", +s.relics.includes(i), 1],
    ["Yeni limanlar keşfet", s.visited.length, Math.min(60, 2 + zone)],
    ["Akvaryuma balık koy", s.tank.length, 1 + (zone % 6)],
    ["Kıyının ustası", unique, 6],
  ].map(([name, n, max], j) => ({
    id: i * 6 + j,
    name: island.name + " · " + name,
    n: +n,
    max: +max,
    reward: 100 + 125 * j,
  }));
}
