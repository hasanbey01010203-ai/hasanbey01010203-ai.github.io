// Shared with Kryze storefront. IDs and order are permanent save data.
export const key = "abyssal-v1";
export const groups = [
  "Olta",
  "Tekne",
  "Yem",
  "Makara",
  "Misina",
  "Şamandıra",
  "Dalış seti",
  "Ceket",
  "Ev",
];
const prefix =
  "Mercan,Kehribar,Gece,Ayaz,Şafak,Zümrüt,Volkan,Yıldız,Fırtına,Sonsuz".split(
    ",",
  );
const types = [
  "Bambu,Söğüt,Kestane,Çelik,Karbon,Obsidyen,Fildişi,Kristal,Safir,Ejder",
  "Sandal,Yelkenli,Sürat teknesi,Katamaran,Gulet,Araştırma gemisi,Korsan gemisi",
  "Solucan,Karides,Kalamar,Sinek,Midye",
  "Çıkrık,Dişli,Volan",
  "İpek,Naylon,Örgü,Flor,Çelik",
  "Tıpa,Damla,Küre,Fener",
  "Maske,Palet,Tüp,Basınç giysisi",
  "Deniz,Kiraz,Kum,Orman,İris,Gece,Buz",
  "İskele,Kulübe,Akvaryum,Mercan bahçesi",
].map((s) => s.split(","));
export const colors = [
  "#147785",
  "#c52d37",
  "#ffa73c",
  "#1ca663",
  "#955bcb",
  "#274077",
  "#70e9ed",
];
export const goods = [100, 35, 50, 30, 25, 40, 4, 7, 4].flatMap((n, g) =>
  Array.from({ length: n }, (_, i) => {
    const a = types[g],
      p = i / (n - 1),
      name =
        (g < 6 ? prefix[Math.floor(i / a.length)] + " " : "") + a[i % a.length];
    const price = i
      ? Math.round(
          ([140, 350, 45, 80, 60, 50, 220, 100, 250][g] *
            (1 + p * 6 + p * p * 65)) /
            5,
        ) * 5
      : 0;
    return {
      g,
      i,
      id: g + "-" + i,
      name,
      price,
      tl: i ? Math.max(1, Math.round(price / 115)) : 0,
      p,
    };
  }),
);
// Never renumber the original equipment. Special items also use the site wallet.
export const special = [
  {g:0, i:100, name:"Kutup Işığı", tl:110, power:110, gpair:["#5dffdf","#125dad"],
    ac:"29,2 m atış · Turkuaz ışıklı gövde · Kontrol +%39"},
  {g:0, i:101, name:"Güneş Mızrağı", tl:165, power:125, gpair:["#ffd767","#bf441b"],
    ac:"31 m atış · Altın yıldız uç · Kontrol +%44"},
  {g:1, i:35, name:"Mavi Şimşek", tl:245, power:40, gpair:["#37e8ff","#1951bc"],
    ac:"32 m/sn · İkiz motorlu neon katamaran"},
  {g:1, i:36, name:"Kral Orka", tl:350, power:50, gpair:["#ffcc51","#612e98"],
    ac:"37,5 m/sn · Altın yüzgeçler ve çift jet"}
].map(item=>({...item, id:item.g+"-"+item.i, p:item.power/99, exclusive:true}));
goods.push(...special);
export const shelves = groups.map((_, g) => goods.filter((q) => q.g === g));
export const powerOf = (group,i) => shelves[group][i]?.power ?? i;
export const level = (xp) => Math.min(1000, 1 + Math.floor(Math.sqrt(xp / 55)));
export const store = {
  ad: "deniz altını",
  anahtar: () => key,
  gecer: (k) =>
    k.v === 1 &&
    Array.isArray(k.owned) &&
    Number.isFinite(k.gold) &&
    Number.isFinite(k.xp),
  oran(k) {
    const l = level(k.xp);
    const rod = shelves[0].find((q) => q.i && !q.exclusive && !k.owned.includes(q.id));
    const step = (rod || shelves[0][99]).price;
    return {
      n:
        Math.max(100, Math.floor(step / 20)) +
        10 * l +
        5 * (k.visited?.length || 1),
      neden:
        l +
        ". seviye" +
        (rod ? ", sıradaki olta " + step + " altın" : ", tüm oltalar açık"),
    };
  },
  ver(k, n) {
    k.gold += n;
  },
  liste(k) {
    return goods
      .filter((q) => q.i)
      .map(({ g, id, name, tl, exclusive, ac, gpair }) => ({
        id,
        group: exclusive ? "TL Özel" : groups[g],
        ...(exclusive ? {ozel:1, ac, g:gpair, ik:g===1?'motor':'olta'} : {}),
        ad: groups[g] + " · " + name,
        tl,
        yok: k.owned.includes(id),
        al(s) {
          if (!s.owned.includes(id)) s.owned.push(id);
          if (exclusive && Array.isArray(s.gear)) s.gear[g]=Number(id.split('-')[1]);
        },
      }));
  },
};
