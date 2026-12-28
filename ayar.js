// Sitenin ayarları. Hesaplar ve ödeme hazır olunca yalnız bu dosya değişir.
window.KRYZE = {
  // Firebase > Proje ayarları > Web uygulaması bölümündeki bilgiler. null iken giriş ve yorum "yakında" görünür.
  firebase: { apiKey: 'AIzaSyCRHAILIYv4zJdU2tfLpiyNGFw89UmQxXE', authDomain: 'kryze-f1ce2.firebaseapp.com', projectId: 'kryze-f1ce2', storageBucket: 'kryze-f1ce2.firebasestorage.app', messagingSenderId: '206385716867', appId: '1:206385716867:web:74d3847f680eea91e605b6' },
  // VIP okulda elden ödenir, karşılığında tek kullanımlık kod verilir. Kodlar sitedeki Yönetim bölümünde üretilir.
  // Sıra önemlidir: 1. VIP, 2. VIP+ ... Oy, istek sayısı ya da fiyat değişirse site-kaynak/firestore.rules içindeki deger(), kota() ve TL puan listesi de değişmeli.
  vipler: [
    { ad: 'VIP', fiyat: '100 lira', oy: 5, istek: 0, renk: '#c9ced8', ozel: ['Yorumların öne çıkar', 'Adının yanında VIP yazar'] },
    { ad: 'VIP+', fiyat: '250 lira', oy: 15, istek: 3, renk: '#f0c33c', ozel: ['İsteğine cevap alırsın', 'Yorumların VIP\'lerin üstünde çıkar'] },
    { ad: 'VIP++', fiyat: '300 lira', oy: 25, istek: 5, renk: '#6fd3c7', ozel: ['İsteğine cevap alırsın', 'Adın yorumlarda turkuaz yazılır'] },
    { ad: 'SüperVIP', fiyat: '450 lira', oy: 45, istek: 8, renk: '#b9a3ff', ozel: ['İsteğine cevap alırsın', 'Adın yorumlarda mor yazılır', 'Yorumların renkli çizgiyle ayrılır'] },
    { ad: 'KryzeVIP', fiyat: '800 lira', oy: 100, istek: 15, renk: '#ff7a6b', ozel: ['İsteğine cevap alırsın', 'Adın VIP sayfasındaki Kryze efsaneleri listesinde kalır', 'Yorumların herkesin üstünde, renkli çizgili çıkar'] },
  ],
  // En üstte en yeni ÇIKAN oyun durur: cikis = oyunun siteye ilk konduğu gün, güncellemede değişmez.
  // Güncelleme yapınca tarihi ve "yeni" yazısını değiştir. Yeni oyunu listenin en başına, bugünün cikis tarihiyle ekle.
  oyunlar: [
    { id: 'magnet', yapimci: 'Hasan Çiçek', ad: 'Magnet Madness', url: '/magnet/', img: 'magnet', tarih: '2026-12-28', cikis: '2026-12-28', yazi: 'Mıknatısını güçlendir, hurdaları paraya çevir. Pet ekibinle parktan kara deliğe kadar 20 bölgeyi keşfet.', yeni: 'Enerji halkaları, keşif bonusları ve yeni geçit hedefleri', tur: 'Simülasyon · 1–8 kişi' },
    { id: 'ulke', yapimci: 'Hasan Çiçek', ad: 'Kendi Ülkeni Kur', url: '/ulke.html', img: 'ulke', tarih: '2026-12-28', cikis: '2026-12-28', yazi: 'Dünya haritasına bayrağını dik. Şehirler kur, ticaret yolları aç ve sınırlarını genişlet. Ekonomi, diplomasi ya da orduyla zafere ulaş.', yeni: '3 zafer yolu · Özel odalar', tur: 'Strateji · 1–8 kişi' },
    { id: 'anime-dle', yapimci: 'Can Karabıyık', ad: 'Anime Karakter-DLE', url: '/anime-dle.html', img: 'anime-dle', tarih: '2026-12-27', cikis: '2026-12-27', yazi: '200 karakterden hangisi gizli? İlk tahminini yaz, renkli ipuçlarını takip et. Her gün yeni bir karakter çöz veya sınırsız oyna.', yeni: '200 karakter · 500 başarım', tur: 'Tahmin · 1–2 kişi' },
    { id: 'yildiz-avcisi', yapimci: 'Can Karabıyık', ad: 'Yıldız Avcısı', url: '/yildiz-avcisi.html', img: 'yildiz-avcisi', tarih: '2026-12-27', cikis: '2026-12-27', yazi: 'Uzay geminle yıldızları yakala, mücevherleri topla ve meteorlardan kaç. Üç canla kaç puan yapabilirsin?', yeni: 'Yapımcı · Can Karabıyık', tur: 'Refleks · 1–2 kişi' },
    { id: 'yilan', yapimci: 'Can Karabıyık', ad: 'Yılan Oyunu', url: '/yilan.html', img: 'yilan', tarih: '2026-12-27', cikis: '2026-12-27', yazi: 'Elmaları topla, uzadıkça hızlan. Duvara ve kendi kuyruğuna dikkat!', yeni: 'Yapımcı · Can Karabıyık', tur: 'Klasik · 1–2 kişi' },
    { id: 'kripto-garaj', yapimci: 'Hasan Çiçek', ad: 'Kripto Garaj', url: '/kripto-garaj.html', img: 'kripto-garaj', tarih: '2026-12-27', cikis: '2026-12-27', yazi: 'Meydanda altın topla, kartlarını tak ve eski laptopunu süper bilgisayara dönüştür. Kazım ve satış tamamen oyun içi.', yeni: '3 paket parkuru, turbo testi, 9 kart ve 13 görev', tur: 'Simülasyon · tek kişi veya 2-8 arkadaş' },
    { id: 'abyssal', yapimci: 'Hasan Çiçek', ad: 'ABYSSAL', url: '/abyssal/', img: 'abyssal', tarih: '2026-12-27', cikis: '2026-12-26', yazi: 'İlk balığınla Çakıl’ı yanına al. Arkadaşlarınla yelken aç, deniz yıldızlarını topla ve altın desenli balıkları keşfet.', yeni: 'Üç deniz dostu, İnci Dalgası ve yıldız rotaları', tur: 'Balıkçılık ve keşif · tek kişi ya da 2-8 arkadaş' },
    { id: 'moto', yapimci: 'Hasan Çiçek', ad: 'Çiçek Moto', url: '/cicek-moto/', img: 'moto', tarih: '2026-12-27', cikis: '2026-12-26', yazi: 'Beş araçtan birini seç, rampadan uç veya arkadaşlarınla yarış.', yeni: 'İki yeni spor motor, 3B garaj ve 250 metre sprint', tur: 'Motosiklet · tek kişi ya da 2-8 arkadaş' },
    { id: 'blood-mirror', yapimci: 'Hasan Çiçek', ad: 'Blood Mirror', url: '/blood-mirror/', img: 'blood-mirror', tarih: '2026-12-27', cikis: '2026-12-26', yazi: 'Evde yalnız değilsin ve onu yalnız aynada görebiliyorsun. Eşyaları topla, arabana binip kaç.', yeni: 'TL Mağaza: altın ayna, Kryze feneri, ek can', tur: 'Korku · tek kişi ya da 2-4 arkadaş' },
    { id: 'ucak', yapimci: 'Hasan Çiçek', ad: 'Çiçek Simulator', url: '/ucak-atolyesi/', img: 'ucak', tarih: '2026-12-27', cikis: '2026-12-22', yazi: 'Uçağını seç, havalan, kariyer yap ya da hava savaşına gir.', yeni: '25 uçak ve 3 helikoptere yeni gövde ayrıntıları', tur: 'Uçuş ve hava savaşı' },
    { id: 'honey', yapimci: 'Hasan Çiçek', ad: 'Honey Legends', url: '/honey-legends-simulator/', img: 'honey', tarih: '2026-12-27', cikis: '2026-12-25', yazi: 'Polen topla, arılarını büyüt, adaları tek tek aç.', yeni: 'Büyük harita: çöl, mercan sahili ve sonbahar ormanı', tur: 'Macera ve biriktirme' },
    { id: 'hirt', yapimci: 'Hasan Çiçek', ad: 'Hırt Simülatör', url: '/hirt-simulator/', img: 'hirt', tarih: '2026-12-27', cikis: '2026-12-23', yazi: 'Mahallenin efsanesi ol: al sat, araba modifiye et, yarış.', yeni: 'Yeni lastik, spoiler ve egzoz modelleri', tur: 'Açık dünya' },
    { id: 'satranc', yapimci: 'Hasan Çiçek', ad: 'Hasan Çiçek\'in Satrancı', url: '/hasan-cicek-satranc/', img: 'satranc', tarih: '2026-12-27', cikis: '2026-12-22', yazi: '21 zorlukta bot, turnuvalar ve 219 bulmaca. Tahta iki ya da üç boyutlu.', yeni: 'TL Mağaza: yakut tahta, elmas taşlar', tur: 'Zekâ' },
  ],
  yakinda: [
  ],
};
