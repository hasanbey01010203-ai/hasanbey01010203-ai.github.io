# DEVAM: Kryze oyun sitesi ve Blood Mirror

Bu dosya, işi Claude Code'da sürdürmek için yazıldı. Kullanıcı Türkçe konuşur, teknik terim bilmez; kısa ve sade yaz.
`main` dalına giren değişiklik siteye çıkar.

## Hesap ve depolar (GitHub: hasanbey01010203-ai)
| Depo | Ne | Yayın |
|---|---|---|
| `hasanbey01010203-ai.github.io` | Ana sayfa (tek `index.html`), adres https://hasanbey01010203-ai.github.io | main / kök |
| `ucak-atolyesi` | Çiçek Simulator, 3D uçak oyunu. `src/` düzenlenir, `sh build.sh` `index.html` üretir | main / kök |
| `honey-legends-simulator` | Three.js + Vite. `main` kaynak, yayın `gh-pages` dalındaki `dist` | gh-pages |
| `hirt-simulator`, `hasan-cicek-satranc` | Diğer oyunlar | main / kök |
| `pet-similator99orj` | Pet Similator. `.github/workflows/pages.yml`, `claude/determined-goldberg-a739tb` dalını derler | Actions |
| `bee-similator`, `pet-similator99` | Gizli depolar: kullanıcı söylemeden açma, yayınlama | yok |

## Bekleyen dallar
1. `ucak-atolyesi` → `savas-guncellemesi`: denendi, kullanıcının yayın onayını bekliyor. Yayın: main'e birleştir.
2. `honey-legends-simulator` → `kopru-grafik`: 10 köprü iki yönde yüründü. Onay bekliyor. Yayın: main'e birleştir, `npx vite build`, `dist` → `gh-pages`.
3. `hasanbey01010203-ai.github.io` → `blood-mirror`: Blood Mirror + yeni ana sayfa. Onay bekliyor. Yayın: main'e birleştir.
Pet Similator ana sayfadan çıkarıldı. Kendi deposunun yayını (Pages) ayrıca kapatılmadı.

## Site
- `ayar.js`: oyun listesi (tarihe göre kendisi sıralar), yakında listesi, Firebase bilgisi, ödeme adresleri, fiyatlar. `firebase: null` iken giriş/yorum/VIP "Yakında" görünür.
- `site/site.js`, `site/stil.css`; `site/fb.js` paketlenmiş Firebase: `site-kaynak/fb.js` dosyasını `npm i firebase rolldown` olan bir klasörde `npx rolldown fb.js -f esm -m -o fb.js`.
- `site-kaynak/firestore.rules`: Firebase'e yapıştırılacak kurallar. Yerel öykünücüde 56 adım denendi (hesap, yorum, kod, oy, kayıt, silme, hile girişimleri). Gerçek projede (kryze-f1ce2) hesap açma, giriş ve silme denendi.
- Yönetici: Cloud Shell'de `site-kaynak/kur.sh` kuralları yükler ve adı verilen üyeyi `yonetici/{uid}` yapar. Kurallar değişince yeniden çalıştırılmalı. Yönetici sitede oyunu ana sayfadan kaldırır (`site/ayar`), duyuru yazar, üyeleri görür ve yasaklar, VIP ve kod verir, yorum siler, isteklere cevap yazar.
- Ödeme okulda elden: VIP 100, VIP+ 250, VIP++ 300, SüperVIP 450, KryzeVIP 800 lira (ayar.js `vipler`; oy/istek sayıları firestore.rules `deger()`/`kota()` ile aynı olmalı). Yönetici sitedeki Yönetim bölümünde tek kullanımlık kod üretir, alıcı kodu girer. Kod süresiz ya da 1 aylık olur; ana sayfadaki kutuya yazılır.
- Oy: herkese günde 1 oy. Normal hesap 1, VIP 5, VIP+ 15, VIP++ 25, SüperVIP 45, KryzeVIP 100 sayılır, misafir oy veremez. İsteği VIP+ ve üstü yazar. KryzeVIP adı `efsane` listesine girer.
- `site/bulut.js`: oyun kaydını hesaba yükler ve indirir. Tek kişilik ve online aynı kaydı kullanır.
- `site/film/*.mp4`: ana sayfadaki oyun içi görüntüler. `site-kaynak/film/`: `film.cjs` kareleri çeker, `sahne.cjs` sahneleri kurar, `kod.sh` filme çevirir. Uçak ve Hırt için `DEBUG` derlemesi gerekir.
- Satrancın "Hasan Taha mı tavuk mu?" yazısı kaldırıldı.

## Blood Mirror
Three.js + Vite, birinci şahıs korku. Hikâye `HIKAYE.md` (sonu da yazar). Ana fikir: **Suret yalnızca aynada görünür.** El aynası arkanı gösterir; Suret aynada kendini görürse donar, 3 saniye tutulursa kaçar. 4–7 kırık toplanır, büyük aynaya takılır, iki son var.

### Durum: oynanıyor
Kaynak `blood-mirror-kaynak/`, derlenmiş oyun `blood-mirror/` (`npx vite build --outDir ../blood-mirror --emptyOutDir`).
| Dosya | İş |
|---|---|
| `src/main.js` | Sahne, oyuncu, el aynası, etkileşim, olaylar, menü, online, her kare |
| `src/oyun.js` | Oyunun kuralları ve Suret'in yapay zekâsı; yalnız odayı kuranda çalışır |
| `src/ui.js`, `stil.css` | Menü pencereleri, kayıt (`localStorage` `bloodmirror1`), göstergeler |
| `src/veri.js` | Notlar, geceler, saklanma yerleri, günlük kurallar, başarılar, sonlar |
| `src/mal.js`, `gor.js`, `dunya.js`, `kisi.js`, `ses.js`, `ag.js` | Malzeme, görüntü ve aynalar, çarpışma ve yol, modeller, ses, ağ |
| `blender/` | Modelleri ve pişmiş ışığı üretir |

Denemek için `?test` ( `window.BM` açılır), `?elle` (kare elle ilerler), `?k=dusuk|orta|yuksek|ultra`, `?ag=localhost:9000` (yerel eşleştirme sunucusu).
Denendi: beş gece ve günün gecesi test oyuncusuyla baştan sona, klavye, fare, dokunmatik, üç tarayıcıyla online (kopma dahil).
Denenmedi: gerçek ekran kartında hız, gerçek telefon.

### Büyük güncelleme (26 Aralık 2026)
- Canavar: `blender/canavar.py` modeli üretir (`public/a/canavar.bin`), `src/canavar.js` canlandırır. Yakından kovalarken, aynada donunca ve finalde çıplak gözle de görünür.
- Mikrofon: `SES.mikAc/mikOku`. Yalnız ses yüksekliği ölçülür, sunucuya 0..1 arası sayı gider. Kural `oyun.js` içinde `o.kon`.
- Görevler: anahtar, akü, bidon (`ESYA`), dört radyo (`RADYO`), liste `gorev()` içinde. Eşyalar tamamlanmadan son kırık takılmaz.
- Dışarısı: `src/dis.js`. z > 7.9 bahçedir, evle arası `gec()` ile kararıp açılır. Canavar oraya `yol` sarmalayıcısıyla gelir. Kaçış sahnesi `kacisCiz()`, x=300'de kurulu.
- Pencere camları `D.cam`: aynalarla aynı yansıma sistemi, önceliği düşük, canavarı dondurmaz.
- Online artık `/online.js` üzerinden (`src/ag.js` ara katman, üst sınır 4 kişi).
- Denendi: beş gece test oyuncusuyla, üç tarayıcıyla online kaçış ve kopma, sahte mikrofon. Denenmedi: gerçek mikrofon, gerçek telefon, gerçek ekran kartında hız.

### Kurallar
- Katmanlar: 0 herkes görür, 1 yalnız aynalar görür (Suret, kan yazıları, kendi bedenin). Kendi bedenin gölge düşürmesin, feneri keser.
- Pişmiş ışık: r=ay, g=mum, b=köşe karartması; karekök kodlu, ölçek `konak.json` içindeki `mx`. Mimaride `uv1` + `isik.webp`, eşyada köşe rengi, hareketli cisimde `yerIsik()`.
- Doku `_n.webp`: RG normal, B pürüz.
- `konak.json`: odalar, duvar ve eşya kutuları, kapılar, aynalar, kırık ve not yerleri, kasa, müzik kutusu, zemin ışık ızgarası.
- Koordinat: x sağ, y yukarı, z ileri, metre. Ana kapı z=7, büyük ayna z=-3.86.

### Işığı yeniden pişirme
`pip install bpy opencv-python-headless`, `cd blender && python3 konak.py`. Çıktı `/tmp/konak.glb`; `npx gltf-transform meshopt /tmp/konak.glb public/a/konak.glb`. `isik.png` depoya konmaz.

## Telefon mu, bilgisayar mı? (`/cihaz.js`)
- Ana sayfa ve beş oyun aynı dosyayı yükler. Oyunlar seçimi `window.KRYZE_C` içinden okur (`cihaz`, `yeni`, `guc`).
- Bilgisayar: her oyunun en iyi görüntüsü (ekran kartı zayıfsa bir alt basamak). Telefon: normal görüntü. Klavye ve ekran tuşları ikisinde de açık.
- Yayın sırası: önce bu depo (cihaz.js burada), sonra oyunlar. Hırt ve Satranç değişiklikleri `cihaz-sorusu` dalında.
- Oyunlarda çözünürlük, çizimden hemen önce değişmeli; sonra değişirse ekran bir kare boş kalır.
- Denenmedi: gerçek ekran kartı ve telefon, gerçek çevrimiçi sunucu, gerçek Firebase.

## Online (`/online.js`)
- Uçak, Honey ve Hırt aynı oda sistemini kullanır (`KryzeOnline.kur`), Satranç yalnız lobisini. Oda adı oyunun adıyla başlar, oyunlar birbirine karışmaz. Oda kuran çıkarsa sıradaki devralır.
- Oyuna girerken `cihaz.js` önce cihazı, sonra tek kişilik mi çok oyunculu mu sorar (`KRYZE_C.mod`). Davet bağlantısı `?oda=` doğrudan çok oyunculu açar.
- Denenmedi: gerçek eşleştirme sunucusu, gerçek internet, okul ağı.

## Çiçek Moto (`/cicek-moto/`)
- Kaynak `cicek-moto-kaynak/` (pet-similator99orj deposunun `claude/ecstatic-newton-8z0cli` dalından alındı). `npm run build` oyunu `/cicek-moto/` içine yazar, `npm test` fizik ve pilot testi.
- Online: `src/uzak.js` (diğer sürücüler), `src/yaris.js` (yarış; herkes kendi ilerlemesini durumunda yayınlar, sunucu yok). Motorlar birbirine çarpmaz.
- Denenmedi: gerçek telefon, farklı ağlar.
