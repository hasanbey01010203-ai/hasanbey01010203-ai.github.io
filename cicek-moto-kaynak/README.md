# Çiçek Moto

Three.js ve WebGL 2 tabanlı sürüş oyunu. Mevcut üç araca Kryze RS 900 ve Kryze S 650 eklendi. Yeni oyuncu RS 900 ile başlar. Eski kayıtlar seçili aracı, parayı ve geliştirmeleri korur.

## Kullanım

- Garajda motoru sürükleyerek döndürün. Fare tekerleğiyle yakınlaşın. Sürücü düğmesiyle oturuşu inceleyin.
- Asfalt, arazi veya rampa başlangıcını seçip sürün. Bayrak düğmesiyle tur yarışı açılır.
- Sprint tek kişilik modda 250 metrelik kalkış yarışıdır. Gazı basılı tutun ve şeridi koruyun. Rakip aynı modelin fabrika sürümünü kullanır. Kişisel rekorlar araç başına kaydedilir. Ödül yerel oyun parasıdır.
- Bilgisayarda yön tuşları veya WASD, Q ve E ile ağırlık aktarımı, boşlukla arka fren, C ile kamera, R ile toparlanma, Esc ile duraklatma.
- Telefonda sol çubuk yönü ve ağırlık aktarımını belirler. Sağdaki gaz ve frenlere üst kısımdan dokunmak daha fazla güç uygular.

## Derleme ve test

Bu dizinde `npm ci`, `npm test` ve `npm run build` çalıştırın. Çıktı üst dizindeki `cicek-moto` klasörüne yazılır. Site kendi cihaz seçimi, oda sistemi ve mağaza betiklerini sağlar. Tek kişilik, bağımsız HTML sürümü için derlemeden sonra `npm run standalone` çalıştırın. Bu sürümün kaydı açıldığı tarayıcıya aittir.

## Modelleme

`src/govde` içindeki modeller metre cinsinden tanımlanır. Yerel +Z motorun ön yönüdür. Sürücünün elleri ve ayakları temas noktalarına ters kinematikle bağlanır. Ön takım, salıncak, tekerlek ve amortisör grupları ayrı hareket eder. Stüdyo ve pistte aynı modeller kullanılır. Statik pist ayrıntıları tek bir InstancedMesh üzerinden çizilir.
