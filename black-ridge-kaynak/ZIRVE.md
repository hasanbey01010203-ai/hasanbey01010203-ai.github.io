# Black Ridge · Zirve modeli

`yapim/zirve.py` aracı ve GLB yazıcısını, `yapim/saha.py` karakter ekipmanını ve hayvanları, `yapim/kasaba.py` dış cepheleri içerir. Blender mevcut kapı, pencere ve tabela ölçülerini `../black-ridge/bina/` altından okur. Kaynak ölçüler metredir. Y yukarı, Z ileri yönüdür.

## Yeniden üretme

Black Ridge kaynak klasöründen Blender 4.3.2 ve Node.js 24 ile çalıştırın. Three.js, Vite ve Rapier üst klasörde zaten kuruluysa kurulum satırını atlayın.

```sh
npm install --no-save --package-lock=false three@0.188.0 vite@8.4.6 @dimforge/rapier3d-compat@0.21.0
blender -b -t 2 --factory-startup --python-exit-code 1 -P yapim/zirve.py
node test/zirve.mjs
cd oyun
npx --no-install vite build
```

Üretilen `../black-ridge/canli/zirve.bin` gzip ile sıkıştırılmış tek bir GLB dosyasıdır. Her parça, kendi dönme noktasına göre bir ağdır. RGB kanalları yüzey rengini, UV kanalları metal ve ışık katsayılarını taşır. `oyun/src/zirve.js` bunları oyun içindeki malzemelere, hareketli araç parçalarına ve kemiklere bağlar. Bina parçaları 95 metreden sonra gizlenir.

Sitede güncelleme yaparken `oyun/dist/assets/` dosyalarını `black-ridge/assets/` klasörüne kopyalayın. Mevcut `black-ridge/index.html` içinde yalnızca derlenmiş JS ve CSS adlarını değiştirin. Bu giriş sayfasında cihaza göre açılış, çevrim içi oyun ve bağlantı önizleme etiketleri bulunur. Model verisi değiştiğinde `zirve.js` içindeki sürüm parametresini yükseltin.
