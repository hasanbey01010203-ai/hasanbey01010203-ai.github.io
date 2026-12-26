export const NOTLAR = [
  ['Mektup', 'Deniz,\n\nAynayı kırdılar ama ben içinde kaldım. Parçaları bul, yerine tak; ön kapı açılır. Sonra arabana bin ve kaç.\n\nArkana bakma. Aynaya bak.\n\nEla'],
  ['Usta defteri, 3 Mart', 'Sırın içine cıva yetmedi. Nur bir an göründü, sonra silindi. Yarın kendi kanımı katacağım. Az bir şey, bir yüksük kadar.'],
  ['Usta defteri, 11 Mart', 'Geldi. Saçı onun saçı. Elbisesi gömüldüğü elbise. Sırtı dönük duruyor. Adını söyledim, omzu kıpırdadı.'],
  ['Usta defteri, 2 Nisan', 'Sonunda döndü. Keşke dönmeseydi. Yüz yoktu. Kulaktan kulağa yırtılmış bir ağız vardı, içi diş doluydu. Bu Nur değil. Hiç Nur olmadı.'],
  ['Usta defteri, 19 Nisan', 'Ona Suret dedim. Kendini görmeye dayanamıyor. Karşısına ayna tutunca taş kesiliyor. Uzun tutarsan çığlık atıp kaçıyor. Ama ayna da yoruluyor.'],
  ['Hizmetçinin notu', 'Cemil Bey, ben gidiyorum. Mutfakta ayak sesi var, kimse yok. Bakır tencerede yansımasını gördüm. Arkamdaydı.\n\nÇocukları da götürün buradan.'],
  ['Çocuk yazısı', 'Bugün aynadaki abla bizimle saklambaç oynadı. Hep o ebe oluyor. Ela korkuyor ama ben korkmuyorum.\n\nBana yüzümü sordu.'],
  ['Ela, 9 yaş', 'Deniz aynaya girdi. Babama söyledim, bana vurdu. Yalan söylüyormuşum. Deniz orada, el sallıyor. Kimse görmüyor.'],
  ['Usta defteri, son sayfa', 'Tek çocuk kaldı. Aynayı kırdım, parçaları sakladım. Kasanın şifresini duvarlara yazdım, yalnız aynadan okunur. Unutursam o hatırlatır.'],
  ['Yırtık fotoğrafın arkası', 'İkizler, 9. yaş günü. Soldaki Ela, sağdaki Deniz.\n\n(Fotoğrafta yazılar ters. Sanki aynadan çekilmiş.)'],
  ['Gazete kupürü, 1994', '...yirmi yıl önce kaybolan çocuğun ikizi Ela K., her sonbahar konağa gelip boş çerçevenin önünde saatlerce oturuyor. "Kardeşim içeride" diyor. "Bir gün parçaları bulacak."'],
  ['Kendi el yazın', 'Bunu ne zaman yazdığımı hatırlamıyorum.\n\nSaatler neden ters dönüyor?\nKapının dışında neden hiç ses yok?\nMektubu bana kim getirdi?'],
];
// gece: parça, hız çarpanı, duyma, mum ışığı, el aynası boşalma, ilk ortaya çıkış (sn)
export const GECE = [
  { ad: 'Birinci gece', p: 4, hiz: .82, duy: .75, mum: 1, bos: .8, ilk: 40, ac: 'Evi tanı. Suret henüz uykulu.' },
  { ad: 'İkinci gece', p: 4, hiz: .93, duy: .9, mum: .75, bos: .95, ilk: 25, ac: 'Mumların bir kısmı sönmüş.' },
  { ad: 'Üçüncü gece', p: 5, hiz: 1, duy: 1, mum: .5, bos: 1.1, ilk: 15, ac: 'Artık adımlarını tanıyor.' },
  { ad: 'Dördüncü gece', p: 5, hiz: 1.1, duy: 1.2, mum: .25, bos: 1.25, ilk: 8, ac: 'Neredeyse karanlık.' },
  { ad: 'Beşinci gece', p: 6, hiz: 1.2, duy: 1.35, mum: .06, bos: 1.4, ilk: 4, ac: 'Mum yok. Uyku yok.' },
];
export const YAZI = ['ARKANDA', 'YÜZÜNÜ VER', 'BURADAYIM', 'DENİZ', 'BANA BAK', 'HANGİMİZ GERÇEK', 'ÇIKMA'];
export const YER_YAZI = [[1.72, 1.95, 6.88, Math.PI, 'hol'], [-2.4, 1.75, -6.38, 0, 'koridor'], [11.2, 1.95, 6.88, Math.PI, 'yemek'], [-12.88, 1.95, -9.95, Math.PI / 2, 'yatak'], [-5.88, 2.05, -8.4, Math.PI / 2, 'banyo'], [12.88, 1.95, -9.8, -Math.PI / 2, 'ayna'], [-5.12, 1.95, 5.75, -Math.PI / 2, 'kutuphane'], [-1.88, 1.95, -9.9, Math.PI / 2, 'cocuk']];
export const ODA_AD = { hol: 'Büyük hol', kutuphane: 'Kütüphane', calisma: 'Çalışma odası', yemek: 'Yemek odası', mutfak: 'Mutfak', koridor: 'Aynalı koridor', yatak: 'Yatak odası', banyo: 'Banyo', cocuk: 'Çocuk odası', ayna: 'Dikiş odası' };
export const IPUCU = ['Radyoyu açarsan eksik parçanın odasını söyler. Ama Suret de duyar.', 'Eğilerek yürürsen Suret seni çok daha geç duyar.', 'Radyoyu tuzak yap: aç, başka odaya geç.', 'Suret aynada kendini görürse donar. Ona sırtını dön, el aynanı kaldır.', 'Aynayı üç saniye üstünde tutabilirsen çığlık atıp kaçar.', 'Koşmak seni duyurur. Çömelince neredeyse hiç ses çıkmaz.', 'Fenerin titriyorsa yakınındadır.', 'Kırıklar aynada kırmızı parlar.', 'Kasanın rakamları duvarlarda. Çıplak gözle göremezsin.', 'Dolaba saklanabilirsin. Ama seni girerken görmesin.', 'Duvardaki aynalar bedava. El aynan ise yorulur.'];
export const REPLIK = ['Buradayım!', 'Arkanda!', 'Kırık buldum', 'Yardım et!'];
// saklanma yerleri: ad, göz [x,y,z], bakış, çıkış [x,z], tutulan nokta
export const SAKLAN = [
  { ad: 'Dolaba saklan', g: [6, 1.42, 6.5], yaw: 0, c: [6, 5.75], tur: 'dolap' },
  { ad: 'Dolaba saklan', g: [-12.35, 1.45, -6.95], yaw: 0, c: [-12.2, -7.75], tur: 'dolap' },
  { ad: 'Yatağın altına gir', g: [-10.6, .3, -10.7], yaw: Math.PI, c: [-10.6, -9.7], tur: 'yatak' },
  { ad: 'Masanın altına gir', g: [9.3, .42, 4.6], yaw: Math.PI / 2, c: [7.0, 4.6], tur: 'yatak' },
  { ad: 'Yatağın altına gir', g: [.5, .28, -11], yaw: Math.PI, c: [.5, -10.2], tur: 'yatak' },
];
// günün gecesinde çıkabilecek kurallar
export const KURAL = [
  { ad: 'Aceleci', n: 'Suret daha hızlı.', f: g => { g.hiz *= 1.15; } },
  { ad: 'Zifiri', n: 'Bütün mumlar sönmüş.', f: g => { g.mum = .04; } },
  { ad: 'Yorgun ayna', n: 'El aynası çabuk kararır.', f: g => { g.bos *= 1.5; } },
  { ad: 'Tek can', n: 'Yakalanırsan biter.', f: g => { g.can = 1; } },
  { ad: 'Keskin kulak', n: 'Suret çok uzaktan duyar.', f: g => { g.duy *= 1.5; } },
  { ad: 'Kırık yağmuru', n: 'Yedi kırık var.', f: g => { g.p = 7; } },
];
export const BASARI = [
  ['don', 'Göz göze', 'Suret\'i aynada dondur.'],
  ['kacir', 'Çığlık', 'Suret\'i aynayla kaçır.'],
  ['sakla', 'Nefesini tut', 'Suret seni ararken saklanarak kurtul.'],
  ['muzik', 'Ninni', 'Müzik kutusuyla Suret\'i kendine çek.'],
  ['kasa', 'Ustanın sırrı', 'Kasayı aç.'],
  ['temiz', 'Dokunulmamış', 'Bir geceyi hiç yakalanmadan bitir.'],
  ['s', 'Aynanın efendisi', 'Bir geceden S al.'],
  ['kac', 'Dikiz aynası', 'Arabaya binip kaç.'],
  ['radyo', 'Yayındasın', 'Radyodaki sesi dinle.'],
  ['kir', 'Camın sesi', 'Aynayı kırarak bitir.'],
  ['gec', 'Öbür taraf', 'Aynadan geçerek bitir.'],
  ['kurtar', 'Elini ver', 'Bir arkadaşını aynadan çıkar.'],
  ['gun', 'Her gece başka', 'Günün gecesini bitir.'],
  ['not', 'Bütün hikâye', 'On iki notun hepsini bul.'],
];
export const SON = {
  kac: ['Gözünü açtığında direksiyondaydın. Motor susmuştu.', 'Arka koltuk boştu. Döşemede beş uzun yırtık vardı.', 'Farlar bir tabelayı aydınlattı: KARACA KONAĞI.', 'Yazı tersti. Plakan da tersti.', '"Aynadan çıkmadın ki" dedi radyo, Ela\'nın sesiyle. "Yalnızca evden çıktın."'],
  kir: ['Fenerin sapını kaldırdın.', 'İlk vuruşta Suret bağırdı. İkincide sustu.', 'Cam dökülürken karşında bir kadın gördün. Yaşlanmıştı. Ağlıyordu.', '"Deniz" dedi. Dudaklarını okudun, sesi gelmedi.', 'O gece aynada kalan Ela değildi. Sendin.', 'Saatler hâlâ ters dönüyor. Ama artık kimse kapıyı aramıyor.'],
  gec: ['Cam su gibi açıldı. Soğuktu.', 'Öbür yanda bir kadın elini uzatmıştı. Saçına ak düşmüştü.', '"Yirmi yıl" dedi Ela. "Yirmi yıl her sonbahar geldim."', 'O gece aynada kalan o değildi. Sendin.', 'Sarıldınız. Omzunun üstünden aynaya baktın.', 'Ayna boştu. Suret artık içeride değildi.'],
  kayip: ['Yüzünü istedi.', 'Verdin.'],
};
// arabayı çalıştırmak için gerekenler ve radyoların yeri [x, y, z, yön]
export const ESYA = [{ k: 'anahtar', ad: 'Araba anahtarı', al: 'Anahtarı al' }, { k: 'aku', ad: 'Akü', al: 'Aküyü al' }, { k: 'bidon', ad: 'Benzin bidonu', al: 'Bidonu al' }];
export const RADYO = [[4.68, .85, 1.52, -Math.PI / 2], [11.6, .9, .62, Math.PI], [-7.2, 1.35, -3.78, 0], [-6.36, .76, -8.84, -Math.PI / 2]];
export const ODA_DE = { hol: 'büyük holde', kutuphane: 'kütüphanede', calisma: 'çalışma odasında', yemek: 'yemek odasında', mutfak: 'mutfakta', koridor: 'aynalı koridorda', yatak: 'yatak odasında', banyo: 'banyoda', cocuk: 'çocuk odasında', ayna: 'dikiş odasında' };
