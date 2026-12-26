export const NOTLAR = [
  ['Mektup', 'Deniz,\n\nAynayı kırdılar ama ben içinde kaldım. Parçaları bul, yerine tak. Kapı açık olacak.\n\nArkana bakma. Aynaya bak.\n\nEla'],
  ['Usta defteri, 3 Mart', 'Sırın içine cıva yetmedi. Nur bir an göründü, sonra silindi. Yarın kendi kanımı katacağım. Az bir şey, bir yüksük kadar.'],
  ['Usta defteri, 11 Mart', 'Geldi. Saçı onun saçı. Elbisesi gömüldüğü elbise. Sırtı dönük duruyor. Adını söyledim, omzu kıpırdadı.'],
  ['Usta defteri, 2 Nisan', 'Sonunda döndü. Keşke dönmeseydi. Yüzünün olması gereken yerde aynanın kendisi vardı ve ben orada kendimi gördüm.'],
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
  { ad: 'İkinci gece', p: 5, hiz: .93, duy: .9, mum: .75, bos: .95, ilk: 25, ac: 'Mumların bir kısmı sönmüş.' },
  { ad: 'Üçüncü gece', p: 6, hiz: 1, duy: 1, mum: .5, bos: 1.1, ilk: 15, ac: 'Artık adımlarını tanıyor.' },
  { ad: 'Dördüncü gece', p: 6, hiz: 1.1, duy: 1.2, mum: .25, bos: 1.25, ilk: 8, ac: 'Neredeyse karanlık.' },
  { ad: 'Beşinci gece', p: 7, hiz: 1.2, duy: 1.35, mum: .06, bos: 1.4, ilk: 4, ac: 'Mum yok. Uyku yok.' },
];
export const YAZI = ['ARKANDA', 'YÜZÜNÜ VER', 'BURADAYIM', 'DENİZ', 'BANA BAK', 'HANGİMİZ GERÇEK', 'ÇIKMA'];
export const YER_YAZI = [[1.72, 1.95, 6.88, Math.PI, 'hol'], [-2.4, 1.75, -6.38, 0, 'koridor'], [11.2, 1.95, 6.88, Math.PI, 'yemek'], [-12.88, 1.95, -9.95, Math.PI / 2, 'yatak'], [-5.88, 2.05, -8.4, Math.PI / 2, 'banyo'], [12.88, 1.95, -9.8, -Math.PI / 2, 'ayna'], [-5.12, 1.95, 5.75, -Math.PI / 2, 'kutuphane'], [-1.88, 1.95, -9.9, Math.PI / 2, 'cocuk']];
export const ODA_AD = { hol: 'Büyük hol', kutuphane: 'Kütüphane', calisma: 'Çalışma odası', yemek: 'Yemek odası', mutfak: 'Mutfak', koridor: 'Aynalı koridor', yatak: 'Yatak odası', banyo: 'Banyo', cocuk: 'Çocuk odası', ayna: 'Dikiş odası' };
export const IPUCU = ['Suret aynada kendini görürse donar. Ona sırtını dön, el aynanı kaldır.', 'Aynayı üç saniye üstünde tutabilirsen çığlık atıp kaçar.', 'Koşmak seni duyurur. Çömelince neredeyse hiç ses çıkmaz.', 'Fenerin titriyorsa yakınındadır.', 'Kırıklar aynada kırmızı parlar.', 'Kasanın rakamları duvarlarda. Çıplak gözle göremezsin.', 'Dolaba saklanabilirsin. Ama seni girerken görmesin.', 'Duvardaki aynalar bedava. El aynan ise yorulur.'];
export const REPLIK = ['Buradayım!', 'Arkanda!', 'Kırık buldum', 'Yardım et!'];
