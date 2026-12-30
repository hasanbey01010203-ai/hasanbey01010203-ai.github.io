// Bütün eşyalar, bulunma olasılıkları ve yapım tarifleri
// ad, m: model, kg, tur, y: üst üste, ye:{ac,su,isi,kan}, el: elde tutuş türü
const e = (ad, m, kg, tur, o = {}) => ({ ad, m, kg, tur, ...o });
export const E = {
  // yiyecek ve içecek
  domates: e('Domates konservesi', 'domates', .42, 'yemek', { ye: { ac: 20, su: 9 }, kutu: 1, y: 3, ac: 'Teneke kutu. Bıçakla açılır, taşla da ezilir.' }),
  fasulye: e('Fasulye konservesi', 'fasulye', .45, 'yemek', { ye: { ac: 32, su: 3 }, kutu: 1, y: 3, pis: 1, ac: 'Isıtılırsa daha çok doyurur.' }),
  konserve: e('Et konservesi', 'konserve', .4, 'yemek', { ye: { ac: 38 }, kutu: 1, y: 3, pis: 1, ac: 'Askeri kumanya.' }),
  sardalya: e('Sardalya', 'sardalya', .2, 'yemek', { ye: { ac: 18, su: -3 }, y: 4, ac: 'Halkalı kapak. Bıçak istemez.' }),
  balikkon: e('Balık konservesi', 'balikkon', .25, 'yemek', { ye: { ac: 22, su: -3 }, y: 4 }),
  paskonserve: e('Paslı konserve', 'paskonserve', .4, 'yemek', { ye: { ac: 14 }, kutu: 1, hasta: .45, y: 3, ac: 'Kapağı şişmiş. Pişirmeden yemek riskli.', pis: 1 }),
  elma: e('Elma', 'elma', .15, 'yemek', { ye: { ac: 9, su: 6 }, y: 5 }),
  sut: e('Kutu süt', 'sut', .5, 'icecek', { ye: { ac: 8, su: 22 }, y: 2 }),
  cigeteti: e('Çiğ et', 'et', .5, 'yemek', { ye: { ac: 16 }, hasta: .6, pis: 'pismiset', y: 4, ac: 'Ateşte pişir.' }),
  pismiset: e('Pişmiş et', 'etp', .4, 'yemek', { ye: { ac: 48, isi: .4 }, y: 4 }),
  cigbalik: e('Alabalık', 'balikesya', .4, 'yemek', { ye: { ac: 12 }, hasta: .4, pis: 'pismisbalik', y: 4, ac: 'Ateşte pişir.' }),
  pismisbalik: e('Pişmiş balık', 'balikp', .3, 'yemek', { ye: { ac: 38, isi: .3 }, y: 4 }),
  termos: e('Termos', 'termos', .4, 'su', { kap: 1, yut: 4, ac: 'Musluktan, dereden ve gölden doldurulur. Göl suyunu kaynat.' }),
  tuz: e('Tuz', 'tuz', .3, 'malzeme', { y: 2 }),
  // sağlık
  sargi: e('Sargı bezi', 'bant', .05, 'saglik', { kanama: 1, y: 5, ac: 'Kanamayı durdurur.' }),
  ilkyardim: e('İlk yardım çantası', 'ilkyardim', 1.1, 'saglik', { kanama: 3, kan: 60, ac: 'Kanamayı durdurur, yarayı iyileştirir.' }),
  hap: e('Ağrı kesici', 'hap', .04, 'saglik', { kan: 14, sakin: 25, y: 4, ac: 'Ağrıyı ve titremeyi azaltır.' }),
  antibiyotik: e('Antibiyotik', 'hap2', .04, 'saglik', { iyi: 1, y: 4, ac: 'Mide bozulması ve enfeksiyon için.' }),
  // aletler
  fener: e('El feneri', 'fener', .7, 'alet', { el: 'fener', ac: 'F ile yak. Pil ister. Işığı uzaktan görülür.' }),
  pil: e('Pil', 'pil', .1, 'pil', { y: 8, ac: 'Fener ve telsiz için.' }),
  telsiz: e('El telsizi', 'telsiz', .35, 'alet', { ac: 'T ile konuş. Sırtlarda daha iyi çeker.' }),
  cakmak: e('Çakmak', 'cakmak', .06, 'alet', { el: 'cakmak', ac: 'Ateş yakar, yakını aydınlatır.' }),
  pusula: e('Pusula', 'pusula', .1, 'alet', { el: 'pusula', ac: 'Sığınakların yakınında ibresi şaşar.' }),
  harita: e('Bölge haritası', 'harita', .05, 'alet', { ac: 'M ile aç. Üstünde yerini göstermez, işaretleri sen okursun.' }),
  durbun: e('Dürbün', 'durbun', .8, 'alet', { el: 'durbun', ac: 'Sağ tıkla bak.' }),
  levye: e('Levye', 'levye', 1.6, 'yakin', { el: 'levye', hasar: 32, menzil: 1.7, sure: .62, ac: 'Çivili tahtaları ve sıkışmış kapıları açar.' }),
  balta: e('Balta', 'balta', 1.4, 'yakin', { el: 'balta', hasar: 42, menzil: 1.6, sure: .72, ac: 'Odun keser.' }),
  bicak: e('Bıçak', 'bicak', .2, 'yakin', { el: 'bicak', hasar: 24, menzil: 1.3, sure: .42, ac: 'Konserve açar, av yüzer.' }),
  kesici: e('Demir makası', 'kesici', 2.4, 'yakin', { el: 'levye', hasar: 28, menzil: 1.6, sure: .8, ac: 'Zincir ve asma kilit keser.' }),
  borianahtar: e('Boru anahtarı', 'borianahtar', 1.5, 'yakin', { el: 'levye', hasar: 30, menzil: 1.5, sure: .65, ac: 'Araç ve jeneratör tamirinde kullanılır.' }),
  tabanca: e('Tabanca', 'tabanca', .95, 'silah', { el: 'tabanca', hasar: 38, sarjor: 8, mermi: 'mermi9', tepme: 1, ses: 70, ara: .17, doldur: 1.9, ac: '9 mm. Sesi çok uzaktan duyulur.' }),
  tufek: e('Av tüfeği', 'tufek', 3.6, 'silah', { el: 'tufek', hasar: 105, sarjor: 5, mermi: 'mermi7', tepme: 2.6, ses: 120, ara: 1.25, doldur: .62, tek: 1, ac: '7.62 mm, sürgülü. Her atıştan sonra sürgü çekilir.' }),
  mermi9: e('9 mm mermi', 'mermikutu', .012, 'mermi', { y: 60 }), mermi7: e('7.62 mermi', 'mermi762', .025, 'mermi', { y: 40 }),
  olta: e('Olta', 'olta', .6, 'alet', { el: 'olta', ac: 'Göl kıyısında kullan.' }),
  // malzeme
  dal: e('Kuru dal', 'daldemet', .35, 'malzeme', { y: 12, yakit: 70 }), odun: e('Odun', 'odunp', 1.6, 'malzeme', { y: 6, yakit: 240, el: 'odun' }), bez: e('Bez parçası', 'bez', .06, 'malzeme', { y: 10 }), ip: e('İp', 'ip', .2, 'malzeme', { y: 4 }), bant: e('Koli bandı', 'bantk', .15, 'malzeme', { y: 3 }), kagit: e('Eski gazete', 'kagitsari', .05, 'malzeme', { y: 6, yakit: 12 }), post: e('Hayvan postu', 'postk', .9, 'malzeme', { y: 4 }),
  mat: e('Uyku tulumu', 'mat', 1.4, 'kamp', { ac: 'Yere ser, uyu. Yanında ateş yoksa üşürsün.' }), mesale: e('Meşale', 'mesale', .7, 'alet', { el: 'mesale', omur: 240, ac: 'Onlar ateşten uzak durur.' }),
  post2: e('Post yelek', 'postk', 1.6, 'giysi', { giy: 'yelek', isi: 5, ac: 'Kalın ve sıcak.' }), atki: e('Yün atkı', 'bez', .2, 'giysi', { giy: 'atki', isi: 2.5, ac: 'Rüzgârı keser.' }), maske: e('Gaz maskesi', 'gazmaske', .7, 'giysi', { giy: 'maske', ac: 'Tesisteki havayı süzer.' }),
  isaretfisek: e('İşaret fişeği', 'fisek', .2, 'alet', { y: 3, ac: 'Kırmızı ışıkla yanar. Onları uzak tutar.', el: 'fisek', omur: 70 }),
  // araç
  aku: e('Akü', 'aku', 6.5, 'arac', { ac: 'Kaputun altına takılır.' }), buji: e('Buji takımı', 'buji', .2, 'arac', {}), kayis: e('Vantilatör kayışı', 'kayis', .2, 'arac', {}), benzinbidon: e('Benzin bidonu', 'benzinbidon', 1.2, 'arac', { lt: 1, ac: 'Pompadan ya da başka depolardan doldurulur.' }), yag: e('Motor yağı', 'yagtenekesi', .9, 'arac', { y: 2 }), stepne: e('Yedek lastik', 'lastik', 9, 'arac', { agir: 1, ac: 'Çantaya sığmaz, elde taşınır.' }),
  // anahtarlar
  kart: e('Yetki kartı', 'kart', .01, 'anahtar', { ac: 'PROJE YANKI — Dr. S. Aksoy' }), cephaneanahtar: e('Cephane anahtarı', 'anahtark', .03, 'anahtar', {}), eczaneanahtar: e('Eczane anahtarı', 'anahtark', .03, 'anahtar', {}), kuleanahtar: e('Verici anahtarı', 'anahtark', .03, 'anahtar', {}), komutananahtar: e('Komutan odası anahtarı', 'anahtark', .03, 'anahtar', {}), arsivanahtar: e('Arşiv anahtarı', 'anahtark', .03, 'anahtar', {}), sigortap: e('Büyük sigorta', 'sigortap', .15, 'anahtar', { y: 3, ac: 'Jeneratör panoları için.' }),
};
// bulunma tabloları: [eşya, ağırlık, en az, en çok]
export const GANIMET = {
  salon: [['kagit', 5, 1, 2], ['pil', 4, 1, 2], ['bez', 3, 1, 2], ['sardalya', 1], ['cakmak', 1], ['elma', 1], ['hap', 1], ['', 5]],
  mutfak: [['domates', 4], ['fasulye', 4], ['sardalya', 3], ['balikkon', 3], ['tuz', 2], ['bicak', 1.4], ['paskonserve', 3], ['sut', 1.5], ['elma', 2, 1, 2], ['', 5]],
  yatak: [['bez', 5, 1, 2], ['hap', 3], ['pil', 3, 1, 2], ['atki', 1.2], ['mermi9', 1.2, 2, 5], ['sargi', 2], ['', 5]],
  ilac: [['sargi', 6, 1, 2], ['hap', 5], ['antibiyotik', 3], ['ilkyardim', .8], ['bez', 3, 1, 2], ['', 8]],
  market: [['domates', 3], ['fasulye', 3], ['konserve', 1.5], ['sardalya', 3], ['balikkon', 2], ['paskonserve', 3], ['pil', 2.5, 1, 2], ['kagit', 2], ['tuz', 1], ['cakmak', .8], ['sut', 1], ['bant', 1], ['ip', 1], ['', 10]],
  av: [['mermi7', 4, 2, 5], ['ip', 3], ['bicak', 1.2], ['isaretfisek', 2], ['pusula', .7], ['', 3]],
  alet: [['bant', 3], ['ip', 3], ['borianahtar', 1.2], ['balta', .8], ['levye', .8], ['yag', 1.4], ['pil', 2], ['bez', 2, 1, 2], ['', 4]],
  araba: [['yag', 3], ['bant', 2], ['bez', 3, 1, 2], ['isaretfisek', 1.5], ['kayis', 1], ['buji', 1], ['', 4]],
  ofis: [['kagit', 5, 1, 2], ['pil', 3, 1, 2], ['hap', 2], ['cakmak', 1], ['', 5]], karakol: [['mermi9', 4, 3, 6], ['pil', 3, 1, 2], ['isaretfisek', 2], ['kagit', 2], ['', 3]],
  kulube: [['konserve', 2], ['fasulye', 2], ['bez', 3, 1, 2], ['ip', 2], ['mermi7', 2, 1, 4], ['cakmak', .8], ['kagit', 2], ['isaretfisek', 1], ['', 3]], asker: [['konserve', 3], ['sargi', 3], ['pil', 3, 1, 2], ['mermi9', 2, 3, 6], ['isaretfisek', 1.5], ['', 3]],
  silah: [['mermi9', 4, 4, 9], ['mermi7', 4, 3, 7], ['isaretfisek', 2, 1, 2]], silah2: [['mermi9', 4, 4, 8], ['isaretfisek', 2], ['sargi', 2]], mermi: [['mermi9', 5, 4, 10], ['mermi7', 4, 3, 7]], pil: [['pil', 6, 1, 3], ['bant', 1], ['', 1]],
  konserve: [['konserve', 6], ['fasulye', 3], ['sardalya', 2]], para: [['kagit', 1], ['pil', 1]], firin: [['paskonserve', 1], ['', 4]],
};
// tarifler: [sonuç, adet, {gereken}, araç, süre, açıklama]
export const TARIF = [
  ['sargi', 1, { bez: 2 }, null, 3, 'Temiz bezden sargı'], ['mesale', 1, { dal: 1, bez: 2, yag: 1 }, null, 4, 'Yağlı bez sarılmış dal'], ['olta', 1, { dal: 2, ip: 1 }, 'bicak', 6, 'Dal, ip ve bükülmüş tel'], ['post2', 1, { post: 2, ip: 1 }, 'bicak', 9, 'İki posttan yelek'], ['mat', 1, { bez: 4, post: 1, ip: 1 }, 'bicak', 9, 'Yere serilen kalın yatak'], ['dal', 3, { odun: 1 }, 'balta', 3, 'Odunu ince yar'], ['ip', 1, { bez: 3 }, null, 4, 'Bezi büküp ip yap'],
];
export const kilo = c => Object.entries(c).reduce((s, [k, n]) => s + (E[k]?.kg || 0) * n, 0);
