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
export const ESYA = { // yer: taşınabilir nesneler
  cuval: { ad: 'Kömür çuvalı', r: .3, h: .52, komur: 3 }, odun: { ad: 'Odun', r: .3, h: .26, komur: 1 },
  fici: { ad: 'Fıçı', r: .34, h: .86 }, sandik: { ad: 'Tahta sandık', r: .38, h: .66 }, fener: { ad: 'Gaz lambası', r: .16, h: .42 }
};

// ---- MESLEKLER: her birinin kendine özel gücü. acik: 0 olanlar silah/can/atölye gelince açılır ----
export const MESLEK = {
  engineer: { ad: 'Engineer', tr: 'Makinist', guc: 'Kolu tutarken tren %15 hızlı gider, fren iki kat güçlü tutar.', acik: 1, hiz: 1.15, fren: 2 },
  fireman: { ad: 'Fireman', tr: 'Ateşçi', guc: 'Attığı her kürek bir buçuk kürek sayılır.', acik: 1, kurek: 1.5 },
  miner: { ad: 'Miner', tr: 'Madenci', guc: 'Gece alnındaki lamba yanar. Kömür sandığından 1 çuval fazla çıkarır.', acik: 1, cuval: 1 },
  scout: { ad: 'Scout', tr: 'İzci', guc: 'Hızlı koşar, yüksek zıplar. Uzaktaki eşyaların üstünde ışık görür.', acik: 1, kos: 1.22, zipla: 1.15, goz: 45 },
  werewolf: { ad: 'Werewolf', tr: 'Kurt adam', guc: 'Gece pençeleri çıkar: çok hızlı koşar, çok yükseğe zıplar, karanlıkta görür. Kızıl Ay çıkınca gücü ikiye katlanır.', acik: 1, gece: { kos: 1.35, zipla: 1.25 }, kizil: { kos: 1.75, zipla: 1.55 } },
  gunslinger: { ad: 'Gunslinger', tr: 'Silahşor', guc: 'Çift tabanca, çok hızlı şarjör. Silahlarla birlikte gelecek.', acik: 0 },
  doctor: { ad: 'Doctor', tr: 'Doktor', guc: 'Düşeni iki kat hızlı kaldırır. Can sistemiyle birlikte gelecek.', acik: 0 },
  blacksmith: { ad: 'Blacksmith', tr: 'Demirci', guc: 'Treni yolda onarır. Atölyeyle birlikte gelecek.', acik: 0 }
};
export const KIZIL = { ilk: 1, ara: 3 }; // ilk kaçıncı gece, sonra kaç gecede bir Kızıl Ay
