# DEVAM: Kryze oyun sitesi ve Blood Mirror

Bu dosya, işi Claude Code'da sürdürmek için yazıldı. Kullanıcı Türkçe konuşur, teknik terim bilmez; kısa ve sade yaz.
Hiçbir şey yayınlanmadı: aşağıdaki her şey ayrı dallarda bekliyor. `main` dalına giren değişiklik siteye çıkar.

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
1. **`ucak-atolyesi` → `savas-guncellemesi`** (bitti, birleştirilmedi)
   G tuşu ile kilitlenme, kolay düşürme, bilgisayarda büyük tuşlar. Hızlandırılmış simülasyonda 2 dakikada P-51 ile 8–11, F-16 ile 4–6 düşürme. Gerçek ekran kartında elle denenmedi.
2. **`honey-legends-simulator` → `kopru-grafik`** (bitti, birleştirilmedi)
   Köprü boşlukları kapandı; güneş ışınları, çevre ışığı, yüzey dokusu, yüksek ayarda 4096 gölge. Köprüler oyuncu fiziğiyle iki yönde yüründü; kırmızı köprünün gidiş yönü, arı sayısıyla açılan bölge kapısında durdu (oyun kuralı). Son düzeltmeden sonra (bir tabela yerinden oynadı) yeniden denenmedi. Gerçek ekran kartında hız ölçülmedi. Yayın için: `npx vite build`, çıkan `dist` `gh-pages` dalına.
3. **`hasanbey01010203-ai.github.io` → `blood-mirror`** (yarım): `blood-mirror/` klasörü, aşağıda.

## Kullanıcının istekleri, yapılacaklar
- [ ] Blood Mirror'ı bitir (tek kişilik + online, grafikler çok iyi, insanları oyunda tutsun)
- [ ] Pet Similator'ı siteden kaldır ("kapatıyoruz" dedi)
- [ ] Ana sayfa: her oyuna oyundan gerçek, iyi bir kare; emoji yok; en son güncellenen en üstte; oyun sitesi gibi görünsün; genel tarz zarif ve koyu
- [ ] Siteye hesap açma ve yorum yazma
- [ ] "Yakında gelecek güncellemeler" bölümü
- [ ] VIP ve VIP+ satın alma; VIP'lere bazı şeylerde öncelik veya istek oyun yazma hakkı
- Hesap, yorum ve ödeme GitHub Pages'te tek başına çalışmaz. Kullanıcıya ücretsiz Firebase projesi ve bir ödeme hizmeti hesabı (ör. Shopier) gerektiği söylendi; ikisi de henüz yok. 18 yaşından küçükse ödeme hesabını velisi açmalı. Ödeme gelene kadar düğmede "yakında" yazması planlandı.
- Satrancın açılışındaki "Hasan Taha mı tavuk mu?" yazısı herkese görünüyor; kullanıcıya söylendi, karar vermedi.

## Blood Mirror
Three.js + Vite, birinci şahıs korku. Hikâye `HIKAYE.md` (sonu da yazar). Ana fikir: **Suret yalnızca aynada görünür.** El aynası arkanı gösterir; Suret aynada kendini görürse donar, 3 saniye tutulursa kaçar. 4–7 kırık toplanır, büyük aynaya takılır, iki son var.

### Durum: oynanmıyor, hiç çalıştırılmadı
| Dosya | Durum |
|---|---|
| `blender/tex.py` | Çalıştı; dokular `public/a/*.webp`, gözle bakıldı |
| `blender/lib.py`, `esya.py`, `konak.py` | Çalıştı; 10 odalı konak, ışık pişti. **Hızlı ayarla** (1024 px, 24 örnek). Oyunda hiç bakılmadı |
| `blender/varlik.py` | Çalıştı; Suret, oyuncu, el aynası, fener, kırık, müzik kutusu. Görüntüsüne hiç bakılmadı |
| `src/mal.js` | Yükleme, malzemeler, pişmiş ışık gölgelendiricisi |
| `src/gor.js` | Düzlemsel aynalar, el aynası, SSAO, bloom, fener hüzmesi, korku efekti |
| `src/dunya.js` | Çarpışma, kapılar, görüş hattı, A* yol bulma, mum alevleri, ay hüzmeleri |
| `src/kisi.js` | Suret ve oyuncu modelleri, canlandırma |
| `src/ses.js` | Kodla üretilen bütün sesler |
| `src/ag.js` | PeerJS, 5 harfli oda kodu, en çok 4 kişi, odayı kuran yönetir. `?ag=host:port` yerel test sunucusu içindir |
| `src/veri.js` | 12 not, 5 gece ayarı, duvar yazıları, ipuçları |
| **yok** | `index.html`, `vite.config.js`, `src/main.js`, stil/menüler, oyuncu denetimi, Suret yapay zekâsı |

`src/` dosyalarının yalnız yazımı (`node --check`) denetlendi; gölgelendiriciler derlenmedi.

### Kurallar
- Katmanlar: 0 herkes görür, 1 yalnız aynalar görür (Suret, kan yazıları, kendi bedenin). Kendi bedenin gölge düşürmesin, feneri keser.
- Pişmiş ışık: r=ay, g=mum, b=köşe karartması; karekök kodlu, ölçek `konak.json` içindeki `mx`. Mimaride `uv1` + `isik.webp`, eşyada köşe rengi, hareketli cisimde `yerIsik()`.
- Doku `_n.webp`: RG normal, B pürüz.
- `konak.json`: odalar, duvar ve eşya kutuları, kapılar, aynalar, kırık ve not yerleri, kasa, müzik kutusu, zemin ışık ızgarası.
- Koordinat: x sağ, y yukarı, z ileri, metre. Ana kapı z=7, büyük ayna z=-3.86.

### Planlanan oynanış (`main.js` için)
- WASD, Shift koş (dayanıklılık), Ctrl/C çömel, F fener, sağ tık el aynası, E etkileşim, 1–4 hazır replik. Serbest sohbet yok (bilinçli karar). Telefonda çubuk ve düğmeler.
- El aynası enerjisi: Suret'e bakarken hızlı, kaldırılmışken yavaş boşalır; biterse 6 sn kararır. Duvar aynası bedava dondurur.
- Suret: gez / sese git / kovala / don / kov / final. Koşma 9 m, yürüme 4,5 m, çömelme 1 m duyulur (gece çarpanıyla). Yakınken fener titrer, kalp hızlanır.
- Tek kişilikte 3 can. Online'da yakalanan aynaya hapsolur, arkadaşı o aynada E'yi 4 sn tutarak kurtarır; herkes hapsolursa kaybedilir.
- Kasa şifresi 4 rakam: `YER_YAZI` konumlarından 4'üne kan yazısı, aynada düz okunacak biçimde ters çizilir.
- Son kırık takılınca mumlar söner, Suret görünür olur, yaklaşık 40 sn hayatta kal, sonra "Aynadan geç" ya da "Aynayı kır".
- İnsanı tutan şeyler: geceler sırayla açılır, kalıcı notlar, süreye göre derece, her oyunda değişen kırık ve şifre yerleri, rastgele korku olayları.
- Ağ: yer bilgisi 12 Hz; olaylar yöneticiye gider, o doğrulayıp herkese yayar.

### Sıradaki adımlar
1. `npm install`; `index.html`, `vite.config.js` (`base: './'`), `src/main.js` yaz.
2. Önce yalnız sahneyi aç, ekran görüntüsüyle ışığı, aynaları, Suret'i düzelt.
3. Oynanış, menü, ses; baştan sona bir oyunu test et.
4. Online'ı iki tarayıcıyla dene (`npx peer --port 9000`, `?ag=localhost:9000`), sonra gerçek PeerJS sunucusuyla. TURN yok: bazı ağlarda bağlantı kurulamaz.
5. Son kalite ışık: `pip install bpy opencv-python-headless`, `cd blender && python3 konak.py` (2048 px, uzun sürer). Çıktı `/tmp/konak.glb`; `npx gltf-transform meshopt /tmp/konak.glb public/a/konak.glb`. `isik.png` depoya konmaz.
6. Derlenmiş oyunu site deposunda `/blood-mirror/` adresinden yayınla, kaynağı ayrı klasörde tut; ana sayfaya kartını ekle.
