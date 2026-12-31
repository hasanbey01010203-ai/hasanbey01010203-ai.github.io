// BÜTÜN DENGE DEĞERLERİ BURADA. Oynayışı değiştirmek için yalnız bu dosyaya bak.
export const TREN = {
  hiz: 10.4,        // en yüksek hız m/sn → 150 km duraksız ≈ 25 dk
  geri: 3.2, ivme: .85, surtun: .16, sonuk: .42, fren: 2.6,
  ocakMax: 10,      // ocağın aldığı kömür
  yakit: .1,        // tam gazda saniyede yanan kömür → 10 km ≈ 10 kürek
  komurMax: 40, can: 100, bosFren: 2.5 // trende kimse yokken fren kaç sn sonra tutar
};
export const KOMUR = { baslangicOcak: 3, baslangicVagon: 9, cuval: 3, odun: 1, sandikCuval: 2 }; // sandık: 2 çuval = 6 kürek ≈ yolun %60'ı
export const OYUNCU = { yuru: 4.6, kos: 7.4, zipla: 6.1, ivme: 46, havaIvme: 11, r: .34, h: 1.75, goz: 1.6, basamak: .5, tirman: 3.1, can: 100, erisim: 2.7 };
export const GUN = { sure: 600, basla: .31 }; // bir gün + gece = 10 dakika
export const YERCEKIMI = 17;
export const ESYA = { // taşınabilir nesneler. deger: satış $, komur: vagona da olur, yakit: yalnız ocağa, cep: heybeye girer
  cuval: { ad: 'Kömür çuvalı', r: .3, h: .52, komur: 3, deger: 8 }, odun: { ad: 'Odun', r: .3, h: .26, komur: 1, deger: 2 },
  fici: { ad: 'Fıçı', r: .34, h: .86, yakit: 1, deger: 4 }, sandik: { ad: 'Tahta sandık', r: .38, h: .66, yakit: 1, deger: 4 }, fener: { ad: 'Gaz lambası', r: .16, h: .42, deger: 6 },
  altin: { ad: 'Altın külçe', r: .16, h: .12, cep: 1, deger: 50 }, gumus: { ad: 'Gümüş külçe', r: .16, h: .12, cep: 1, deger: 25 }, heykel: { ad: 'Altın at heykeli', r: .16, h: .36, cep: 1, deger: 45 }, tablo: { ad: 'Yağlı boya tablo', r: .3, h: .1, cep: 1, deger: 30, yakit: .5 },
  saat: { ad: 'Köstekli saat', r: .12, h: .08, cep: 1, deger: 20 }, samdan: { ad: 'Gümüş şamdan', r: .13, h: .4, cep: 1, deger: 15 }, vazo: { ad: 'Çin vazosu', r: .14, h: .34, cep: 1, deger: 12 }, kitap: { ad: 'Eski kitap', r: .15, h: .1, cep: 1, deger: 4, yakit: .5 },
  mermi: { ad: 'Tabanca mermisi', r: .13, h: .12, mermi: 'tabanca', n: 12 }, fisek: { ad: 'Pompalı fişeği', r: .13, h: .12, mermi: 'pompali', n: 6 }, tufekM: { ad: 'Tüfek mermisi', r: .13, h: .12, mermi: 'tufek', n: 8 },
  sargi: { ad: 'Sargı bezi', r: .13, h: .16, iyi: 1 }, tonik: { ad: 'Red Elk toniği', r: .1, h: .26, iyi: 1 },
  tabanca: { ad: 'Coyote altıpatlar', r: .2, h: .1, silah: 1 }, pompali: { ad: 'Thunderclap pompalı', r: .3, h: .12, silah: 1 }, tufek: { ad: 'Longhorn tüfek', r: .3, h: .12, silah: 1 }, balta: { ad: 'Balta', r: .25, h: .1, silah: 1 },
  kagit: { ad: 'Kanlı kâğıt', r: .14, h: .05, oku: 1 },
  les_zombi: { ad: 'Zombi leşi', r: .4, h: .34, deger: 5, yakit: 1, agir: .92 }, les_iri: { ad: 'Dev zombi leşi', r: .5, h: .46, deger: 18, yakit: 2, agir: .75 }, les_haydut: { ad: 'Haydut, ödüllü', r: .4, h: .34, deger: 35, yakit: 1, agir: .92 }, les_banker: { ad: 'Banka görevlisi, ödüllü', r: .4, h: .34, deger: 60, yakit: 1, agir: .92 },
  les_at: { ad: 'Yaban atı', r: .6, h: .6, deger: 20, yakit: 2, agir: .75 }, les_ozel: { ad: 'Lanetli at', r: .6, h: .6, deger: 100, yakit: 3, agir: .75 }, les_tek: { ad: 'Tek boynuzlu at', r: .6, h: .6, deger: 200, yakit: 3, agir: .75 }
};
// ---- SİLAHLAR ---- hasar can cinsinden, kafa: kafadan çarpan, ara: iki atış arası sn, sac: saçılma, dolum sn
export const SILAH = {
  bos: { ad: 'Yumruk', hasar: 9, ara: .42, menzil: 1.9 }, kurek: { ad: 'Kürek', hasar: 24, ara: .55, menzil: 2.5 }, balta: { ad: 'Balta', hasar: 42, ara: .55, menzil: 2.4 }, pence: { ad: 'Pençe', hasar: 46, ara: .34, menzil: 2.6 },
  tabanca: { ad: 'Coyote', hasar: 34, kafa: 2.2, ara: .3, sarjor: 6, dolum: 1.6, menzil: 70, sac: .012, tepme: .03, zum: .82 },
  pompali: { ad: 'Thunderclap', hasar: 15, kafa: 1.5, tane: 8, ara: .8, sarjor: 5, dolum: 2.3, menzil: 32, sac: .055, tepme: .075, zum: .85 },
  tufek: { ad: 'Longhorn', hasar: 78, kafa: 2.2, ara: .75, sarjor: 8, dolum: 2.2, menzil: 150, sac: .006, tepme: .05, zum: .5 }
};
export const BASLA = { canta: ['kurek', 'tabanca', null, null, null, null], sarj: { tabanca: 6 }, mermi: { tabanca: 24, pompali: 0, tufek: 0 }, heybe: 10 };
export const IYI = { sargi: 40, tonik: 100, sure: 1.1 };
// ---- DÜŞMAN VE HAYVANLAR ---- gor: seni fark etme uzaklığı, les: ölünce kalan
export const CANLI = {
  zombi: { can: 68, hiz: 2.1, hasar: 9, ara: 1.15, menzil: 1.45, r: .34, h: 1.75, gor: 21, les: 'les_zombi', insan: 1, dus: 1 },
  kosan: { can: 46, hiz: 5.3, hasar: 7, ara: .85, menzil: 1.4, r: .32, h: 1.72, gor: 27, les: 'les_zombi', insan: 1, dus: 1 },
  iri: { can: 300, hiz: 1.7, hasar: 24, ara: 1.7, menzil: 1.9, r: .5, h: 2.25, gor: 24, les: 'les_iri', insan: 1, olcek: 1.32, dus: 1 },
  haydut: { can: 80, hiz: 3.6, hasar: 9, ara: 2.1, menzil: 30, r: .34, h: 1.8, gor: 32, les: 'les_haydut', insan: 1, dus: 1, ates: 1 },
  banker: { can: 260, hiz: 3.3, hasar: 16, ara: 1, menzil: 1.5, r: .36, h: 1.85, gor: 13, les: 'les_banker', insan: 1, dus: 1 },
  at: { can: 70, hiz: 9, r: .5, h: 1.6, gor: 24, les: 'les_at', kacar: 1 },
  tek: { can: 240, hiz: 10, r: .5, h: 1.6, gor: 30, les: 'les_tek', kacar: 1 },
  ozel: { can: 230, hiz: 8.8, hasar: 17, ara: 1.2, menzil: 1.9, r: .52, h: 1.65, gor: 34, les: 'les_ozel', dus: 1, hucum: 1 }
};
// ---- ONLINE ---- yerde: arkadaşı kaldırmazsa kaç sn sonra trende uyanır; kaldir: kaç sn basılı tutulur; art: kişi başına zombi artışı
export const COK = { enCok: 4, yerde: 40, kaldir: 2.4, can: 40, canDoktor: 75, uyan: 50, art: .4, hepsi: 3.4 };
export const SOZ = ['Kömür lazım', 'Yardım et', 'Treni durdur', 'Gidelim'];
CANLI.oyuncu = { can: 100, r: .3, h: 1.75, insan: 1 };
export const OZELAT = ['Emberhoof', 'Thornmane', 'Frostmane', 'Bogstrider', 'Hellmare']; // her bölgenin lanetli atı
export const SURU = { enCok: 30, gunduz: 3, gece: 9, kizil: 16, koy: 7, koyArt: 1, koyEnCok: 15, ray: 5 }; // koy: ilk köydeki zombi, her 10 km'de artan; ray: tren bu hızın üstünde ezer
// ---- DÜKKÂN ---- [ürün, fiyat, adet, ilk çıktığı sığınak]
export const DUKKAN = [['mermi', 12, 12, 1], ['sargi', 15, 1, 1], ['cuval', 14, 1, 1], ['tonik', 40, 1, 1], ['balta', 45, 1, 1], ['pompali', 110, 1, 1], ['fisek', 18, 6, 1], ['tufek', 180, 1, 2], ['tufekM', 22, 8, 2], ['heybe', 60, 6, 1]];

// ---- MESLEKLER: her birinin kendine özel gücü. acik: 0 olanlar silah/can/atölye gelince açılır ----
export const MESLEK = {
  engineer: { ad: 'Engineer', tr: 'Makinist', guc: 'Kolu tutarken tren %15 hızlı gider, fren iki kat güçlü tutar.', acik: 1, hiz: 1.15, fren: 2 },
  fireman: { ad: 'Fireman', tr: 'Ateşçi', guc: 'Attığı her kürek bir buçuk kürek sayılır.', acik: 1, kurek: 1.5 },
  miner: { ad: 'Miner', tr: 'Madenci', guc: 'Gece alnındaki lamba yanar. Kömür sandığından 1 çuval fazla çıkarır.', acik: 1, cuval: 1 },
  scout: { ad: 'Scout', tr: 'İzci', guc: 'Hızlı koşar, yüksek zıplar. Uzaktaki eşyaların üstünde ışık görür.', acik: 1, kos: 1.22, zipla: 1.15, goz: 45 },
  werewolf: { ad: 'Werewolf', tr: 'Kurt adam', guc: 'Gece pençeleri çıkar: çok hızlı koşar, yükseğe zıplar, pençesi baltadan güçlüdür. Kızıl Ay çıkınca hepsi ikiye katlanır.', acik: 1, gece: { kos: 1.35, zipla: 1.25, pence: 1 }, kizil: { kos: 1.75, zipla: 1.55, pence: 2 } },
  gunslinger: { ad: 'Gunslinger', tr: 'Silahşor', guc: 'Silahını iki kat hızlı doldurur, altıpatları %30 sert vurur. 18 fazla mermiyle başlar.', acik: 1, dolum: .5, tabanca: 1.3, mermi: 18 },
  doctor: { ad: 'Doctor', tr: 'Doktor', guc: 'Canı kendiliğinden dolar, sargısı iki kat iyileştirir. 2 sargı beziyle başlar.', acik: 1, sifa: 1.2, sargi: 2 },
  blacksmith: { ad: 'Blacksmith', tr: 'Demirci', guc: 'Treni yolda onarır. Atölyeyle birlikte gelecek.', acik: 0 }
};
export const KIZIL = { ilk: 1, ara: 3 }; // ilk kaçıncı gece, sonra kaç gecede bir Kızıl Ay
