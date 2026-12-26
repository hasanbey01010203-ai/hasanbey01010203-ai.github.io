# ABYSSAL · Legends of the Ocean

Kryze için tarayıcıda çalışan Türkçe, üçüncü şahıs balıkçılık oyunu. GitHub Pages, ana dalın kökündeki `/abyssal/` klasörünü sunar. Bu klasör ilk TypeScript sürümünü ve testleri içerir. Ana sayfa ve oyun, aynı alan adındaki kayıt ve oda dosyalarını kullanır.

## Canlı liman sürümü

GitHub Pages üzerindeki güncel oyun doğrudan `abyssal/index.html`, `abyssal/assets/tide-v2.js` ve `abyssal/` altındaki modülleri kullanır. Olta, sal, kasaba, NPC ve kıyı hazinesi değişiklikleri `abyssal/harbor.js` ve `abyssal/harbor.css` içindedir. Sitedeki ekipman tanımları `abyssal/goods.js` dosyasındadır.

Bu klasördeki eski `publish.sh` canlı giriş sayfasını ve ürünleri eski sürümle değiştirir. Liman sürümünü denerken depo kökünden `node --test abyssal-kaynak/tests/liman.test.mjs` ve ardından `python3 -m http.server 4111 --bind 127.0.0.1` çalıştırın. Adres `http://127.0.0.1:4111/abyssal/`.

## İlk TypeScript sürümünü çalıştırma

Node 24 ile bu klasörde `npm ci`, `npm test` ve `sh publish.sh` çalıştırın. Son komut TypeScript denetimi ve Vite derlemesinden sonra `dist` içeriğini `../abyssal` altına kopyalar. Üst dizinde `python3 -m http.server 4111 --bind 127.0.0.1` ile siteyi açın. `/abyssal/` doğrudan açıldığında ortak seçici gelir. Hızlı deneme adresi `/abyssal/?cihaz=pc&mod=tek`. Mobilde `cihaz=mobil`, çok oyunculuda `mod=cok` kullanılır. Tek başına dist, Kryze'nin ortak dosyalarını içermez.

## Oyun

Sol tık, boşluk veya olta simgesi ile güç topla ve bırak. Şamandıra batınca yeniden bas, kırmızıya yaklaşınca bırakıp sonra tekrar sar. Fare sağ tuşu ya da ekranda kaydırma ile bak. WASD veya sol çubukla hareket et. B tekneye bindirir, Q daldırır, R yüzeye çıkarır. Liman görevlileri iskelenin kara tarafındadır. Haritadan rota çizilebilir. Üç bölgesel tür, son adanın sandığı ve güçlü atış o bölgenin devini çağırır. Aynı odadaki yakın oyuncular oltalarını atarak gerginliği azaltır.

## Entegrasyon

- `ayar.js` oyun listesi, `cihaz.js` mod ve grafik seçimi, `online.js` sekiz kişilik Kryze odaları, hazır mesajlar ve bağlantı kesintisi yönetimi. İstemciler av ödülleri veya para aktaramaz. Balık ve ilerleme istemcide hesaplanır. Odalar bağımsız, sunucu denetimli bir ekonomi sağlamaz.
- `public/goods.js` hem site hem de oyun için fiyat ve ürün kimliklerinin tek kaynağıdır. Yeni ürünleri mevcut kimlikleri değiştirmeden ekleyin. Başlangıç eşyaları ücretsizdir. Tüm ücretli ürünler oyun altını ve VIP TL puanıyla alınabilir. Bakiyeyi sadece ana sitenin `site/magaza.js` işlemi düşürür. Satışlar tarayıcıdaki `abyssal-v1` kaydına teslim edilir. Siteye geri dönüp Mağaza bölümünden satın alınır. Hesap değiştirirken ve alışverişte diğer oyun sekmelerini kapatın.
- `site/bulut.js` ve `site-kaynak/firestore.rules` içine oyun eklendi. GitHub Pages Firebase kurallarını yayınlamaz. Proje yöneticisi güncel kuralları Firebase Console'da yayınlamadan yeni kayıtların cihazlar arasında eşitlenmesi beklenmemeli. Kayıt tarayıcıdan silinirse eşitlenmemiş öğeler kaybolabilir.
- Modeli yeniden üretmek için bu klasörde Blender 4.3 ile `blender -b -P art/sailor.py` çalıştırın. Ada, tekne, olta ve balıklar kesit, renk ve davranış tanımlarından oluşturulur. Müzik OpenAI Sound ile bu oyun için üretilmiştir. Yazı tiplerinin ve Three.js'in lisansları public klasöründedir. Rapier Apache 2.0 lisanslıdır.

## Kontrol

`npm test` katalog, adalar ve dev karşılaşmalarını denetler. Yerel site çalışırken `node tests/shop.mjs` hesap harcamadan bir test bakiyesiyle satın almayı denetler. `node tests/flow.mjs solo` mobil giriş, olta, av, akvaryum, tekne, dalış, mağaza ve PC kayıt geçişini dener. `node tests/flow.mjs multi` iki farklı Chromium oturumu için 127.0.0.1 üzerinde 9101 portunda PeerJS, yedek olarak 9100 portunda WebSocket MQTT sunucusu kullanır. Bu iki yerel sunucu üretim için gerekmez. Otomasyon /usr/bin/chromium kullanır ve yazılımsal GPU'da bazı kareleri atlar. `tests/visual.mjs` tüm karelerle görsel denetim, `tests/film.mjs` kapak görüntüsü üretimi içindir.
