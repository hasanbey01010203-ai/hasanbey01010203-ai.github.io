// BÜTÜN DENGE DEĞERLERİ BURADA. Oynayışı değiştirmek için yalnız bu dosyaya bak.
export const TREN = {
  hiz: 10.4,        // en yüksek hız m/sn → 150 km duraksız ≈ 25 dk
  geri: 3.2, ivme: .85, surtun: .16, sonuk: .42, fren: 2.6,
  ocakMax: 10,      // ocağın aldığı kömür
  yakit: .1,        // tam gazda saniyede yanan kömür → 10 km ≈ 10 kömür
  komurMax: 20, can: 100, bosFren: 2.5, // trende kimse yokken fren kaç sn sonra tutar
  calis: .25,       // bozulan tren canının bu kadarı dolunca yeniden çalışır
  elOnar: 4, elSinir: .35, hurda: 40, onarDolar: .4 // elle onarım: yarım saniyede can ve üst sınır; hurda başına can; atölyede can başına $
};
// ---- TREN PARÇALARI ---- atölyede takılır. fiyat dizisi kaç kez alınabildiğini de söyler
export const PARCA = {
  kazan: { ad: 'Boiler Plating', tr: 'Tren canı 40 artar', fiyat: [70, 130, 210], can: 40 }, motor: { ad: 'Piston Upgrade', tr: 'Tren %8 hızlanır', fiyat: [80, 150, 240], hiz: .08 },
  zirh: { ad: 'Iron Plow', tr: 'Barikatı kırıp geçer', fiyat: [120], hasar: .12 }, ocak: { ad: 'Big Firebox', tr: 'Ocak 16 kömür alır, dörtte bir az yakar', fiyat: [140], max: 16, yakit: .75 },
  projektor: { ad: 'Searchlight', tr: 'Yolu aydınlatır, ışıkta kalan yavaşlar', fiyat: [90], yavas: .55, uz: 46 }, kapi: { ad: 'Steel Doors', tr: 'Yük vagonuna canavar giremez', fiyat: [150] },
  kule: { ad: 'Gatling Turret', tr: 'Damda makineli kule, mermi istemez', fiyat: [260] }, saglik: { ad: 'Medicine Cabinet', tr: 'Vagonda ilaç dolabı, 3 kez iyileştirir', fiyat: [110], can: 60, kez: 3 }, vagon: { ad: 'Crew Car', tr: 'Dördüncü vagon. İçinde canın dolar', fiyat: [200], sifa: 2.2 }
};
// ---- RAYDAKİ ENGELLER ---- can: elle kırmak için, hasar: tam hızla çarpınca trene
export const RAYDA = { agac: { ad: 'Devrik ağaç', can: 90, hasar: 18 }, barikat: { ad: 'Haydut barikatı', can: 130, hasar: 28 }, kaya: { ad: 'Kaya yığını', can: 170, hasar: 36 } }, EL_KIR = 16; // elle yarım saniyede kırılan
export const KOMUR = { baslangicOcak: 3, baslangicVagon: 2, sandik: 4 }; // vagonda 2 tek kömürle başlanır; sandıktan 4 çıkar, gerisi yoldaki damarlardan ve kulübelerden
// ---- MADEN ---- yol kenarında parlar. can: kırmak için, ver: çıkan, n: kaç tane. KAZ: aletin bir vuruşta kırdığı
export const MADEN = { komur: { ad: 'Kömür damarı', can: 88, ver: 'komur', n: 3, renk: [0xffffff, 0xaebccb] }, demir: { ad: 'Demir madeni', can: 132, ver: 'demirc', n: 2, renk: [0xffb27a, 0xffe0c4] }, altin: { ad: 'Altın madeni', can: 198, ver: 'altinc', n: 2, renk: [0xffd23c, 0xfff2a8] }, elmas: { ad: 'Elmas madeni', can: 300, ver: 'elmas', n: 1, renk: [0x6ff0ff, 0xe8ffff] } };
export const KAZ = { kurek: 22, kazma: 60, cekic: 30, balta: 22, bos: 7 };
export const OYUNCU = { yuru: 4.6, kos: 7.4, zipla: 6.1, ivme: 46, havaIvme: 11, r: .34, h: 1.75, goz: 1.6, basamak: .5, tirman: 3.1, can: 100, erisim: 2.7 };
export const GUN = { sure: 600, basla: .31 }; // bir gün + gece = 10 dakika
export const YERCEKIMI = 17;
export const ESYA = { // taşınabilir nesneler. deger: satış $, komur: vagona da olur, yakit: yalnız ocağa, cep: heybeye girer
  komur: { ad: 'Kömür', r: .17, h: .24, komur: 1, cep: 1, deger: 2 }, demirc: { ad: 'Demir cevheri', r: .18, h: .22, cep: 1, deger: 10 }, altinc: { ad: 'Altın cevheri', r: .18, h: .22, cep: 1, deger: 24 }, elmas: { ad: 'Elmas', r: .14, h: .2, cep: 1, deger: 90 }, kazma: { ad: 'Kazma', r: .3, h: .1, silah: 1 },
  cuval: { ad: 'Kömür çuvalı', r: .3, h: .52, komur: 3, deger: 8 }, odun: { ad: 'Odun', r: .3, h: .26, komur: 1, deger: 2 },
  fici: { ad: 'Fıçı', r: .34, h: .86, yakit: 1, deger: 4 }, sandik: { ad: 'Tahta sandık', r: .38, h: .66, yakit: 1, deger: 4 }, fener: { ad: 'Gaz lambası', r: .16, h: .42, deger: 6 },
  altin: { ad: 'Altın külçe', r: .16, h: .12, cep: 1, deger: 50 }, gumus: { ad: 'Gümüş külçe', r: .16, h: .12, cep: 1, deger: 25 }, heykel: { ad: 'Altın at heykeli', r: .16, h: .36, cep: 1, deger: 45 }, tablo: { ad: 'Yağlı boya tablo', r: .3, h: .1, cep: 1, deger: 30, yakit: .5 },
  saat: { ad: 'Köstekli saat', r: .12, h: .08, cep: 1, deger: 20 }, samdan: { ad: 'Gümüş şamdan', r: .13, h: .4, cep: 1, deger: 15 }, vazo: { ad: 'Çin vazosu', r: .14, h: .34, cep: 1, deger: 12 }, kitap: { ad: 'Eski kitap', r: .15, h: .1, cep: 1, deger: 4, yakit: .5 },
  mermi: { ad: 'Tabanca mermisi', r: .13, h: .12, mermi: 'tabanca', n: 12 }, fisek: { ad: 'Pompalı fişeği', r: .13, h: .12, mermi: 'pompali', n: 6 }, tufekM: { ad: 'Tüfek mermisi', r: .13, h: .12, mermi: 'tufek', n: 8 },
  sargi: { ad: 'Sargı bezi', r: .13, h: .16, iyi: 1 }, tonik: { ad: 'Red Elk toniği', r: .1, h: .26, iyi: 1 },
  tabanca: { ad: 'Coyote altıpatlar', r: .2, h: .1, silah: 1 }, pompali: { ad: 'Thunderclap pompalı', r: .3, h: .12, silah: 1 }, tufek: { ad: 'Longhorn tüfek', r: .3, h: .12, silah: 1 }, balta: { ad: 'Balta', r: .25, h: .1, silah: 1 },
  bicak: { ad: 'Bowie bıçağı', r: .18, h: .08, silah: 1 }, kilic: { ad: 'Saber kılıcı', r: .3, h: .08, silah: 1 }, cekic: { ad: 'Demirci çekici', r: .22, h: .1, silah: 1 }, durbunlu: { ad: 'Eagle Eye dürbünlü', r: .3, h: .14, silah: 1 }, makineli: { ad: 'Buzzsaw makineli', r: .3, h: .16, silah: 1 }, yildirim: { ad: 'Stormcaller elektrikli tüfek', r: .32, h: .18, silah: 1 }, plaka: { ad: '“T.E.” yazılı plaka', r: .2, h: .1, cep: 1, deger: 60 },
  dinamit: { ad: 'Dinamit', r: .12, h: .1, iyi: 1, at: 1 }, molotof: { ad: 'Molotof', r: .1, h: .26, iyi: 1, at: 1 }, hurda: { ad: 'Hurda demir', r: .26, h: .24, onar: 1, deger: 6 },
  kagit: { ad: 'Kanlı kâğıt', r: .14, h: .05, oku: 1 },
  les_zombi: { ad: 'Zombi leşi', r: .4, h: .34, deger: 5, yakit: 1, agir: .92 }, les_iri: { ad: 'Dev zombi leşi', r: .5, h: .46, deger: 18, yakit: 2, agir: .75 }, les_haydut: { ad: 'Haydut, ödüllü', r: .4, h: .34, deger: 35, yakit: 1, agir: .92 }, les_zehirli: { ad: 'Zehirli leş', r: .42, h: .36, deger: 14, yakit: 1, agir: .9 }, les_elektrikli: { ad: 'Elektrikli leş', r: .4, h: .34, deger: 24, yakit: 1, agir: .9 }, les_kurt: { ad: 'Kurt adam postu', r: .46, h: .4, deger: 45, yakit: 1, agir: .85 }, les_vampir: { ad: 'Vampir, ödüllü', r: .4, h: .34, deger: 60, yakit: 1, agir: .92 },
  les_banker: { ad: 'Banka görevlisi, ödüllü', r: .4, h: .34, deger: 60, yakit: 1, agir: .92 },
  les_at: { ad: 'Yaban atı', r: .6, h: .6, deger: 20, yakit: 2, agir: .75 }, les_ozel: { ad: 'Lanetli at', r: .6, h: .6, deger: 100, yakit: 3, agir: .75 }, les_tek: { ad: 'Tek boynuzlu at', r: .6, h: .6, deger: 200, yakit: 3, agir: .75 }
};
export const SIGAR = t => ESYA[t].r < .5 && !ESYA[t].oku && !ESYA[t].mermi; // çuvala girer: atlar ve dev zombi sığmaz
export const SATMA = ['komur', 'cuval', 'hurda']; // çuval satılırken bunlar kalır: ocak ve onarım için
// ---- SİLAHLAR ---- hasar can cinsinden, kafa: kafadan çarpan, ara: iki atış arası sn, sac: saçılma, dolum sn
export const SILAH = {
  bos: { ad: 'Yumruk', hasar: 9, ara: .42, menzil: 1.9 }, kurek: { ad: 'Kürek', hasar: 24, ara: .55, menzil: 2.5, yk: 1 }, kazma: { ad: 'Kazma', hasar: 34, ara: .55, menzil: 2.5, yk: 1 }, bicak: { ad: 'Bowie', hasar: 30, ara: .28, menzil: 2.1, yk: 1 }, cekic: { ad: 'Çekiç', hasar: 36, ara: .5, menzil: 2.3, yk: 1 }, balta: { ad: 'Balta', hasar: 42, ara: .55, menzil: 2.4, yk: 1 }, kilic: { ad: 'Saber', hasar: 66, ara: .55, menzil: 2.9, yk: 1 }, pence: { ad: 'Pençe', hasar: 46, ara: .34, menzil: 2.6 },
  tabanca: { ad: 'Coyote', hasar: 34, kafa: 2.2, ara: .3, sarjor: 6, dolum: 1.6, menzil: 70, sac: .012, tepme: .03, zum: .82 },
  pompali: { ad: 'Thunderclap', hasar: 15, kafa: 1.5, tane: 8, ara: .8, sarjor: 5, dolum: 2.3, menzil: 32, sac: .055, tepme: .075, zum: .85 },
  tufek: { ad: 'Longhorn', hasar: 78, kafa: 2.2, ara: .75, sarjor: 8, dolum: 2.2, menzil: 150, sac: .006, tepme: .05, zum: .5 },
  durbunlu: { ad: 'Eagle Eye', hasar: 190, kafa: 2.5, ara: 1.45, sarjor: 5, dolum: 2.8, menzil: 260, sac: .03, tepme: .085, zum: .2, m: 'tufek', durbun: 1 }, makineli: { ad: 'Buzzsaw', hasar: 21, kafa: 1.8, ara: .1, sarjor: 40, dolum: 2.9, menzil: 65, sac: .026, tepme: .011, zum: .8, m: 'tabanca', oto: 1 },
  yildirim: { ad: 'Stormcaller', hasar: 88, kafa: 1.8, ara: .6, sarjor: 10, dolum: 2, menzil: 80, sac: .008, tepme: .035, zum: .65, m: 'tufek', zincir: 3, zinUz: 8 }, // vuruşu 3 düşmana daha atlar
  kule: { ad: 'Gatling', hasar: 24, kafa: 1.6, ara: .09, menzil: 95, sac: .016, tepme: .003, oto: 1, isi: .05, sogu: .38 } // m: kullandığı mermi; isi: atış başına ısınma, sogu: saniyede soğuma
};
export const mermiAd = s => SILAH[s].m || s;
export const ATIK = { dinamit: { fitil: 2.4, r: 6.2, hasar: 330, hiz: 13 }, molotof: { r: 2.9, sure: 7, hasar: 34, hiz: 14 } }; // dinamit: patlama; molotof: yerde yanan alan, hasar saniyede
export const BASLA = { canta: ['kurek', 'tabanca', null, null, null, null], sarj: { tabanca: 6 }, mermi: { tabanca: 24, pompali: 0, tufek: 0 }, heybe: 15 }; // heybe: çuvala kaç eşya sığar
export const IYI = { sargi: 40, tonik: 100, sure: 1.1 }, ZEHIR = { can: 3, sure: 5, bulut: 4.5, r: 3.2 }, SOK = { sure: 2.4, yavas: .5, direk: 9, direkUz: 2.3 };
// ---- DÜŞMAN VE HAYVANLAR ---- gor: seni fark etme uzaklığı, les: ölünce kalan
export const CANLI = {
  zombi: { can: 68, hiz: 2.1, hasar: 9, ara: 1.15, menzil: 1.45, r: .34, h: 1.75, gor: 21, les: 'les_zombi', insan: 1, dus: 1, tren: 1 },
  kosan: { can: 46, hiz: 5.3, hasar: 7, ara: .85, menzil: 1.4, r: .32, h: 1.72, gor: 27, les: 'les_zombi', insan: 1, dus: 1, tren: 1 },
  iri: { can: 300, hiz: 1.7, hasar: 24, ara: 1.7, menzil: 1.9, r: .5, h: 2.25, gor: 24, les: 'les_iri', insan: 1, olcek: 1.32, dus: 1, tren: 4 },
  haydut: { can: 80, hiz: 3.6, hasar: 9, ara: 2.1, menzil: 30, r: .34, h: 1.8, gor: 32, les: 'les_haydut', insan: 1, dus: 1, ates: 1, dik: 1 },
  banker: { can: 260, hiz: 3.3, hasar: 16, ara: 1, menzil: 1.5, r: .36, h: 1.85, gor: 13, les: 'les_banker', insan: 1, dus: 1, dik: 1 },
  zehirli: { can: 95, hiz: 1.9, hasar: 8, ara: 1.3, menzil: 1.5, r: .38, h: 1.75, gor: 22, les: 'les_zehirli', insan: 1, dus: 1, tren: 1, zehir: 1, patlar: 1 },
  elektrikli: { can: 115, hiz: 2.7, hasar: 12, ara: 1.2, menzil: 1.7, r: .36, h: 1.8, gor: 25, les: 'les_elektrikli', insan: 1, dus: 1, tren: 3, sok: 1 },
  kurt: { can: 170, hiz: 6.1, hasar: 16, ara: .8, menzil: 1.7, r: .4, h: 1.85, gor: 34, les: 'les_kurt', insan: 1, dus: 1, tren: 3, sicrar: 1, dik: 1 },
  vampir: { can: 150, hiz: 4.3, hasar: 14, ara: .95, menzil: 1.5, r: .34, h: 1.85, gor: 32, les: 'les_vampir', insan: 1, dus: 1, emer: 22, dik: 1 },
  atli: { can: 125, hiz: 12.6, hasar: 8, ara: 1.9, menzil: 36, r: .5, h: 2.6, gor: 70, les: 'les_haydut', dus: 1, ates: 1, dik: 1, binek: 1 },
  at: { can: 70, hiz: 9, r: .5, h: 1.6, gor: 24, les: 'les_at', kacar: 1 },
  tek: { can: 240, hiz: 10, r: .5, h: 1.6, gor: 30, les: 'les_tek', kacar: 1 },
  ozel: { can: 230, hiz: 8.8, hasar: 17, ara: 1.2, menzil: 1.9, r: .52, h: 1.65, gor: 34, les: 'les_ozel', dus: 1, hucum: 1 },
  // ---- bölüm sonu canavarları ---- davranışları patron.js'te
  golyat: { can: 3000, hiz: 2.5, hasar: 34, ara: 2.5, menzil: 6, r: .95, h: 3.9, gor: 200, insan: 1, patron: 1, olcek: 2.4, sarsR: 9.5 },
  makine: { can: 3700, hiz: 2.8, hasar: 30, ara: 3.1, menzil: 60, r: 1.5, h: 4, gor: 200, patron: 1, sarsR: 9 },
  jenerator: { can: 1100, hiz: 0, hasar: 0, ara: 9, menzil: 0, r: 1.2, h: 2.4, gor: 200, patron: 1 },
  edison: { can: 1700, hiz: 3.4, hasar: 20, ara: 3.6, menzil: 60, r: .36, h: 1.85, gor: 200, insan: 1, dik: 1, patron: 1, olcek: 1.12 },
  zirhli: { can: 4400, hiz: 3, hasar: 34, ara: 2.1, menzil: 6, r: 1.25, h: 4.4, gor: 200, patron: 1, sarsR: 8.5, trenVur: 8, don: 1.05 }
};
// ---- BÖLÜM SONU SAVAŞLARI ---- kisi: oyuncu başına can artışı; dur: tren kapıdan kaç m önce bekler; sim*: gökten inen yıldırım; dalga: faz başına kaç sn'de zombi gelir
export const PATRON = { kisi: .55, dur: 96, dogUz: 210, sonUz: 100, karanlik: 26, trenSimsek: 3, trenSars: 7, dalgaEnCok: 14, simAra: 3.4, simUyar: 1.35, simR: 2.6, simHasar: 20, dalga: [0, 17, 14, 16], bagisik: 5, isikAci: .985, sersem: 6, sersemEk: 2, yerde: 60, cephane: 38 }; // cephane: son savaşta kaç sn'de bir mermi sandığı iner
// ---- ONLINE ---- yerde: arkadaşı kaldırmazsa kaç sn sonra trende uyanır; kaldir: kaç sn basılı tutulur; art: kişi başına zombi artışı
export const COK = { enCok: 4, yerde: 40, kaldir: 2.4, can: 40, canDoktor: 75, uyan: 50, art: .4, hepsi: 3.4 };
export const SOZ = ['Kömür lazım', 'Yardım et', 'Treni durdur', 'Gidelim'];
CANLI.oyuncu = { can: 100, r: .3, h: 1.75, insan: 1 };
export const OZELAT = ['Emberhoof', 'Thornmane', 'Frostmane', 'Bogstrider', 'Hellmare']; // her bölgenin lanetli atı
// hangi bölgede hangi canavar: [gündüz, gece] payları
export const TUR = [
  [{ zombi: 91, kosan: 6, iri: 3 }, { zombi: 80, kosan: 15, iri: 5 }], [{ zombi: 66, kosan: 28, iri: 6 }, { zombi: 54, kosan: 38, iri: 8 }], [{ zombi: 52, kosan: 20, iri: 8, elektrikli: 17, kurt: 3 }, { zombi: 38, kosan: 20, iri: 8, elektrikli: 17, kurt: 17 }],
  [{ zombi: 44, kosan: 18, iri: 8, elektrikli: 8, zehirli: 22 }, { zombi: 32, kosan: 18, iri: 8, elektrikli: 8, zehirli: 20, vampir: 14 }], [{ zombi: 34, kosan: 26, iri: 11, elektrikli: 16, zehirli: 13 }, { zombi: 24, kosan: 24, iri: 11, elektrikli: 14, zehirli: 11, kurt: 9, vampir: 7 }]
], CAN_ART = .025; // her 10 km'de canavar canı artışı
export const SURU = { enCok: 30, gunduz: 3, gece: 9, kizil: 16, bolge: [0, 1, 2, 2, 4], trenAra: 2.3, atli: [70, 60], buyuk: [95, 9],  koy: 7, koyArt: 1, koyEnCok: 15, ray: 5 }; // bolge: bölge başına ek zombi, trenAra: trene vuruş arası sn, atli: atlı haydutların en az arası ve oynaması, buyuk: büyük sürünün arası sn ve sayısı. koy: ilk köydeki zombi, her 10 km'de artan; ray: tren bu hızın üstünde ezer
// ---- DÜKKÂN ---- [ürün, fiyat, adet, ilk çıktığı sığınak]
export const DUKKAN = [['mermi', 12, 12, 1], ['sargi', 15, 1, 1], ['komur', 5, 1, 1], ['kazma', 60, 1, 1], ['tonik', 40, 1, 1], ['balta', 45, 1, 1], ['pompali', 110, 1, 1], ['fisek', 18, 6, 1], ['tufek', 180, 1, 2], ['tufekM', 22, 8, 2], ['heybe', 60, 6, 1], ['hurda', 16, 1, 1], ['bicak', 30, 1, 1], ['dinamit', 34, 1, 2], ['molotof', 26, 1, 2], ['kilic', 150, 1, 4], ['durbunlu', 320, 1, 5], ['makineli', 440, 1, 7]];

// ---- MESLEKLER: her birinin kendine özel gücü. acik: 0 olanlar silah/can/atölye gelince açılır ----
export const MESLEK = {
  engineer: { ad: 'Engineer', tr: 'Makinist', guc: 'Kolu tutarken tren %15 hızlı gider, fren iki kat güçlü tutar.', acik: 1, hiz: 1.15, fren: 2 },
  fireman: { ad: 'Fireman', tr: 'Ateşçi', guc: 'Ocağa attığı her kömür bir buçuk kömür sayılır.', acik: 1, kurek: 1.5 },
  miner: { ad: 'Miner', tr: 'Madenci', guc: 'Gece alnındaki lamba yanar. Madeni iki kat hızlı kırar, kömür sandığından 2 kömür fazla çıkarır.', acik: 1, sandik: 2, kaz: 2 },
  scout: { ad: 'Scout', tr: 'İzci', guc: 'Hızlı koşar, yüksek zıplar. Uzaktaki eşyaların üstünde ışık görür.', acik: 1, kos: 1.22, zipla: 1.15, goz: 45 },
  werewolf: { ad: 'Werewolf', tr: 'Kurt adam', guc: 'Gece pençeleri çıkar: çok hızlı koşar, yükseğe zıplar, pençesi baltadan güçlüdür. Kızıl Ay çıkınca hepsi ikiye katlanır.', acik: 1, gece: { kos: 1.35, zipla: 1.25, pence: 1 }, kizil: { kos: 1.75, zipla: 1.55, pence: 2 } },
  gunslinger: { ad: 'Gunslinger', tr: 'Silahşor', guc: 'Silahını iki kat hızlı doldurur, altıpatları %30 sert vurur. 18 fazla mermiyle başlar.', acik: 1, dolum: .5, tabanca: 1.3, mermi: 18 },
  doctor: { ad: 'Doctor', tr: 'Doktor', guc: 'Canı kendiliğinden dolar, sargısı iki kat iyileştirir. 2 sargı beziyle başlar.', acik: 1, sifa: 1.2, sargi: 2 },
  blacksmith: { ad: 'Blacksmith', tr: 'Demirci', guc: 'Treni yolda sonuna kadar ve iki kat hızlı onarır. Atölyede her şeyi üçte bir ucuza alır. Çekiçle başlar.', acik: 1, onar: 2, indirim: .67 }
};
export const KIZIL = { ilk: 2, ara: 3 }; // ilk kaçıncı gece, sonra kaç gecede bir Kızıl Ay
