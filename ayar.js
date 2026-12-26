// Sitenin ayarları. Hesaplar ve ödeme hazır olunca yalnız bu dosya değişir.
window.KRYZE = {
  // Firebase > Proje ayarları > Web uygulaması bölümündeki bilgiler. null iken giriş ve yorum "yakında" görünür.
  firebase: null,
  // VIP okulda elden ödenir, karşılığında tek kullanımlık kod verilir. Kodlar sitedeki Yönetim bölümünde üretilir.
  fiyat: { vip: '100 lira', vipplus: '250 lira' },
  // En son güncellenen en üste kendisi çıkar: güncelleme yapınca tarihi ve "yeni" yazısını değiştir.
  oyunlar: [
    { id: 'blood-mirror', ad: 'Blood Mirror', url: '/blood-mirror/', img: 'blood-mirror', tarih: '2026-12-26', yazi: 'Evde yalnız değilsin ve onu yalnız aynada görebiliyorsun. Kırıkları topla, arkana aynayla bak.', yeni: 'Yeni oyun', tur: 'Korku · tek kişi ya da 2-4 arkadaş' },
    { id: 'ucak', ad: 'Çiçek Simulator', url: '/ucak-atolyesi/', img: 'ucak', tarih: '2026-12-26', yazi: 'Uçağını seç, havalan, kariyer yap ya da hava savaşına gir.', yeni: 'Birlikte uç, kolay kilitlen', tur: 'Uçuş ve hava savaşı' },
    { id: 'honey', ad: 'Honey Legends', url: '/honey-legends-simulator/', img: 'honey', tarih: '2026-12-26', yazi: 'Polen topla, arılarını büyüt, adaları tek tek aç.', yeni: '20 boss, 3 arena, 3 yeni ada, Kutsal Yumurta, online', tur: 'Macera ve biriktirme' },
    { id: 'hirt', ad: 'Hırt Simülatör', url: '/hirt-simulator/', img: 'hirt', tarih: '2026-12-26', yazi: 'Mahallenin efsanesi ol: al sat, araba modifiye et, yarış.', yeni: 'Online: birlikte gez, yarış', tur: 'Açık dünya' },
    { id: 'satranc', ad: 'Hasan Çiçek\'in Satrancı', url: '/hasan-cicek-satranc/', img: 'satranc', tarih: '2026-12-26', yazi: '21 zorlukta bot, turnuvalar ve 219 bulmaca. Tahta iki ya da üç boyutlu.', yeni: 'Online oda, 3D tahta', tur: 'Zekâ' },
  ],
  yakinda: [
    { ad: 'Hesaplar ve yorumlar', oyun: 'Kryze', y: 'Tek hesapla bütün oyunlar: adın, kaydın ve yorumların.' },
  ],
};
