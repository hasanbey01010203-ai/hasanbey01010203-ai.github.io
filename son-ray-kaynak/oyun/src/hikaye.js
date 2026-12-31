// Belgeler, ses kayıtları ve kısa konuşmalar. 10-40. km arasında kötü adam yalnız "Mucit" diye geçer.
export const ACILIS = ['Bu hikaye kurgudur.', '1899. Kara Humma ölüleri ayağa kaldırdı. Telgraflar bir bir sustu.'];
// tur: 0 kâğıt, 1 ses silindiri (radyo cızırtısıyla)
export const BELGE = {
  0: { ad: 'Telgraf · Dusthaven İstasyonu', m: ['ÇARE VAR. TEKRAR EDİYORUM, ÇARE VAR.', 'San Esperanza ayakta. Doktorlar çalışıyor. Hattın sonuna, 150. kilometreye gelin.', 'Duraklar her 10 kilometrede bir. Işığı yanan kapı dosttur.', 'Gece direklere yaklaşmayın.'], im: 'San Esperanza Telgrafhanesi' },
  10: { ad: 'Telgraf · Lonesome Well', m: ['Direkleri dikenler geçen bahar geldi. Para verdiler, soru sormadık.', 'Başlarındaki adama herkes Mucit diyordu. Gece direkler uğuldamaya başladı, sabah mezarlık boştu.', 'Telleri kesmeye giden üç kişi dönmedi.'], im: 'Hat bekçisi' },
  20: { ad: 'Günlük sayfası · Copper Ridge', m: ['Madenden çıkan bütün bakırı Mucit aldı. Kilometrelerce tel çektirdi.', 'Ölen ağabeyim dün gece kapıma geldi. Yüzü direğe dönüktü, sanki biri onu çağırıyordu.', 'Direk sustu, o da durdu. Direk uğuldadı, yeniden yürüdü.'], im: 'Madenci Walt' },
  30: { ad: 'Telgraf · Scorpion Flats', m: ['BÜTÜN DURAKLARA.', 'Humma hastalık değil. Ölüleri yürüten şey tellerden geliyor.', 'Mucit atlı haydutlara para veriyor. Doğuya giden her treni durduruyorlar.'], im: 'Telgrafçı Rosa' },
  40: { ad: 'Günlük sayfası · Broken Spur', m: ['Irongate’in önüne dev bir ceset getirdiler. Üstüne demir plakalar perçinlediler, içine tel döşediler.', 'Mucit elini kaldırınca dev de elini kaldırdı.', 'Yere vurduğunda zıplayan kurtuluyor. Bunu bilen tek kişi benim.'], im: 'Nalbant Eli' },
  50: { ad: 'Sökülen plaka · Irongate', m: ['Devin göğsünden sökülen plakada iki harf var: T.E.', 'Altında küçük bir yazı: “Deneme 41. Başarılı. Seri üretime geçilsin.”', 'Mucit’in bir adı var. Baş harflerini artık biliyoruz.'], im: 'Irongate muhafızları' },
  60: { ad: 'Ses silindiri 1 · Timberline', tur: 1, m: ['“...kayıt başladı. Ölü bir kas, doğru akımı bulunca yaşayandan iyi dinliyor.”', '“Bir ordu düşünün. Yemez, uyumaz, itiraz etmez.”', '“Bana yalnızca daha uzun bir hat gerek.”'], im: 'Etiket: T.E., özel' },
  70: { ad: 'Ses silindiri 2 · Frostbite Pass', tur: 1, m: ['“Bugün ampulü bin kez denediğimi yazan gazeteyi okudum. Bininci deneme ampul değildi.”', '“Gözlerini açtı. Bana baktı. Sonra direğe döndü.”', '“Soğuk teli iyi koruyor. Dağ hattı kusursuz.”'], im: 'Etiket: T.E., özel' },
  80: { ad: 'Ses silindiri 3 · Silver Peak', tur: 1, m: ['“Dr. Marsh formülü bitirmiş. Akımı kandan silen bir şurup. Bütün ordumu söndürür.”', '“Formülü aldım, kasama koydum. Marsh San Esperanza’ya kaçtı.”', '“Köprüyü kaldırdım. Artık kimse girip çıkamaz.”'], im: 'Etiket: T.E., özel' },
  90: { ad: 'Ses silindiri 4 · Wolf Hollow', tur: 1, m: ['“Bataklıktaki laboratuvar hazır. Yürüyen makinem kapıyı bekliyor.”', '“Isınınca durup kapaklarını açması gerekiyor. O sırada çekirdeği açıkta. Bunu kimse duymamalı.”', '“...bu silindiri kırın.”'], im: 'Etiket: T.E., özel' },
  100: { ad: 'Laboratuvar defteri · Blackwater', m: ['Defterin ilk sayfasında imzanın tamamı var: Thomas Edison.', '“Direkler ordumu yönetir, kule direkleri yönetir, kuleyi ben yönetirim. Üç jeneratör durursa kule de durur.”', '“Güçlü ışık sırtımdaki makineyi şaşırtıyor. Bunu çözmem lazım.”'], im: 'Mucit artık bir isim' },
  110: { ad: 'Telgraf · Mistwood', m: ['HOPARLÖRLERDEN KONUŞUYOR. DİNLEMEYİN.', 'Dün gece bütün lambaları söndürdü. Karanlıkta geldiler.', 'Işıklar gidince trenden inmeyin.'], im: 'Mistwood nöbetçisi' },
  120: { ad: 'Günlük sayfası · Gallows Creek', m: ['Edison kuleyi köprünün dibine kurdu. Yıldırımı istediği yere indiriyor.', 'Yer mavi parlayınca kaç. Parlamadan düşmüyor.', 'Oraya gidenlerden yalnız ben döndüm.'], im: 'Kaçakçı June' },
  130: { ad: 'Telgraf · Ashfall', m: ['SON TREN MİSİNİZ?', 'Kulenin dibindeki kasada formül duruyor. Onu getirirseniz üç günde ilaç yaparım.', 'Zırhına kurşun işlemez. Pili sırtında, onu ben tasarladım.'], im: 'Dr. Marsh, San Esperanza' },
  140: { ad: 'Son mektup · Last Ember', m: ['Buradan sonra durak yok. Kömürünü, mermini, sargını tamamla.', 'Köprünün önünde bir ışıldak bıraktık. Edison yere inince ona çevir.', 'Şehir ışıklarını senin için yakacak.'], im: 'San Esperanza halkı' }
};
// kısa konuşmalar: [kim, yazı, saniye]. radyo sesiyle, altyazılı
export const KONUS = {
  dev: [['Irongate muhafızı', 'Kapıyı açamayız, dev dibimizde! Yere vurunca zıpla!', 5]],
  devo: [['Irongate muhafızı', 'Dev düştü! Göğsündeki plakayı al, kapıyı açıyoruz.', 5]],
  mak: [['Bilinmeyen ses', 'Laboratuvarım ziyaretçi kabul etmiyor.', 4], ['Bilinmeyen ses', 'Makinem ilgilensin.', 3]],
  mako: [['Bilinmeyen ses', 'Makinemi... Adımı da öğrendin demek.', 4], ['Edison', 'Memnun oldum. Ben Thomas Edison.', 4]],
  h110: [['Edison', 'Trenini duyuyorum. Rayların altında tellerim var.', 5], ['Edison', 'Bakalım karanlıkta da bu kadar cesur musun.', 4]],
  h120: [['Edison', 'Her durakta biri sana umut veriyor. Hepsini duyuyorum.', 5], ['Edison', 'Işık bir ayrıcalıktır. Geri alıyorum.', 4]],
  h130: [['Edison', 'Geri dönersen ordumda sana iyi bir yer veririm.', 5], ['Edison', 'Hayır mı? Öyleyse iyi geceler.', 4]],
  h140: [['Edison', 'Köprüyü ben kaldırdım. Şehir benim bekleme odam.', 5], ['Edison', 'Gel. Kulem hazır.', 3]],
  s1: [['Edison', 'Hattın sonuna hoş geldin. Burada her şey bana bağlı.', 5], ['Edison', 'Gökyüzü bile!', 3]],
  j1: [['Edison', 'Bir jeneratör. Yedeğim var.', 3]], j2: [['Edison', 'Dokunma onlara! Kaç yılımı verdim, biliyor musun?', 4]],
  s2: [['Edison', 'Kuleyi durdurdun. Beni durduramazsın!', 4], ['Edison', 'Işıklar sönsün. Çocuklarım, koşun!', 4]],
  sers: [['Edison', 'Gözlerim! Çek şu ışığı!', 3]],
  s3: [['Edison', 'Yeter! Son icadımı hiç denememiştim.', 4], ['Edison', 'Önce trenini, sonra seni.', 3]],
  son: [['Edison', 'Pilim... Hayır. Hepsi sönüyor...', 4], ['Dr. Marsh', 'Direkler sustu! Kasadan formülü al, köprüyü indiriyoruz!', 6]],
  tekrar: [['Edison', 'Yine mi sen? Deneyler tekrar ister.', 4]]
};
export const SON_YAZI = ['Dr. Marsh formülü eline aldı ve üç gün uyumadı.', 'Dördüncü gün ilk hasta gözlerini açtı.', 'Direkler bir daha uğuldamadı.', 'Nighthawk ertesi sabah geri döndü. Bu kez ilaç taşıyordu.'];
