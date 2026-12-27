// Motorların tek bilgi tablosu.
// Yeni motor = buraya bir satır + src/govde içinde bir gövde tarifi.
// Satırda yazmayan her değer SINIF'tan gelir; satırda yazılan değer sınıfı ezer.

export const SINIF = {
  spor: {
    dingil: 1.435, onR: .302, arkaR: .321, lastikEn: .087, catalAcisi: 24, gidonAcisi: 32,
    agirlikY: .615, agirlikZ: .715, stroke: [.122,.129], sag: .32, sonum: .59,
    yatis: 55, ceviklik: 6.9, tutus: { asfalt: 1.2, toprak: .58, cim: .4 },
    onFren: 1.12, arkaFren: .56, cda: .38, yaylanma: .92,
  },
  klasik: {
    dingil: 1.30, onR: 0.300, arkaR: 0.295, lastikEn: 0.04, catalAcisi: 26, gidonAcisi: 42,
    agirlikY: 0.66, agirlikZ: 0.60, stroke: [0.115, 0.075], sag: 0.33, sonum: 0.42,
    yatis: 44, ceviklik: 6.2, tutus: { asfalt: 0.98, toprak: 0.60, cim: 0.46 },
    onFren: 0.75, arkaFren: 0.45, cda: 0.50, yaylanma: 1.0,
  },
  atv: { // dört teker: yatmaz, gidonla döner
    dort: true, iz: 0.92, arazi: true, dingil: 1.28, onR: 0.280, arkaR: 0.254, lastikEn: 0.09, catalAcisi: 30, gidonAcisi: 40,
    agirlikY: 0.62, agirlikZ: 0.60, stroke: [0.23, 0.25], sag: 0.33, sonum: 0.55,
    yatis: 45, ceviklik: 9, tutus: { asfalt: 0.82, toprak: 0.86, cim: 0.72 },
    onFren: 0.80, arkaFren: 0.60, cda: 0.75, yaylanma: 1.0,
  },
  motokros: {
    arazi: true,
    dingil: 1.48, onR: 0.345, arkaR: 0.335, lastikEn: 0.05, catalAcisi: 26, gidonAcisi: 45,
    agirlikY: 0.84, agirlikZ: 0.70, stroke: [0.31, 0.30], sag: 0.32, sonum: 0.55,
    yatis: 50, ceviklik: 7.0, tutus: { asfalt: 0.88, toprak: 0.88, cim: 0.70 },
    onFren: 1.05, arkaFren: 0.70, cda: 0.62, yaylanma: 1.0,
  },
};

// bg: beygir, kg: sürüşe hazır ağırlık, hiz: son hız (km/sa)
// oran: krank -> arka teker toplam aktarma oranları (kısa vitesten uzuna)
// egri: [devir oranı 0..1, tork oranı 0..1]; tepe güç bg'ye göre ölçeklenir
export const MOTORLAR = [
  {
    id: 'rs900', kisa: 'RS 900', ad: 'Kryze RS 900', yil: 2026, sinif: 'spor', tip: 'benzin', govde: 'sport',
    bg: 148, kg: 193, hiz: 263, fiyat: 0, renk: '#eb1821',
    rolanti: 1500, kesici: 13500, gucDevri: 11900, kalkis: 5100, atalet: .012,
    oran: [13.7,10.7,8.76,7.32,6.28,5.72], vitesSuresi: .082, motorFreni: .35,
    egri: [[0,.34],[.15,.52],[.35,.72],[.57,.92],[.75,1],[.89,.96],[1,.77]],
    ses: { tur: 'dort', cc: 899, boru: .85, sertlik: .79, govdeHz: 165 },
    not: 'Dört silindirli pist motoru. Uzun düzlükler ve hızlı virajlar.',
  },
  {
    id: 's650', kisa: 'S 650', ad: 'Kryze S 650', yil: 2026, sinif: 'spor', tip: 'benzin', govde: 'sport',
    bg: 76, kg: 177, hiz: 202, fiyat: 0, renk: '#00b1a6', dingil: 1.408,
    agirlikY: .67, agirlikZ: .69, ceviklik: 8.2, gidonAcisi: 38, yatis: 50,
    rolanti: 1250, kesici: 10300, gucDevri: 9100, kalkis: 3800, atalet: .009,
    oran: [15.3,11.5,9.18,7.8,6.45,5.72], vitesSuresi: .123, motorFreni: .41,
    egri: [[0,.55],[.18,.72],[.4,.91],[.6,1],[.83,.96],[.9,.88],[1,.74]],
    ses: { tur: 'cift', cc: 649, boru: 1.02, sertlik: .61, govdeHz: 120 },
    not: 'Çift silindir, açık şasi ve yüksek gidon. Kıvrak sokak motoru.',
  },
  {
    id: 'cg125', kisa: 'CG 125', ad: 'Honda CG 125', yil: 1992, sinif: 'klasik', tip: 'benzin', govde: 'cg125',
    bg: 11, kg: 114, hiz: 105, fiyat: 0, renk: '#a5120f',
    rolanti: 1400, kesici: 9800, gucDevri: 8500, kalkis: 3600, atalet: 0.0042,
    oran: [33.5, 21.6, 16.0, 12.7, 10.3], vitesSuresi: 0.24, motorFreni: 0.30,
    egri: [[0, .55], [.15, .72], [.3, .86], [.5, .96], [.72, 1], [.87, .93], [1, .70]],
    ses: { tur: 'tek', cc: 125, boru: 1.05, sertlik: .45, govdeHz: 210 },
    not: '124 cc hava soğutmalı tek silindir, 5 vites. Yavaş ama inatçı.',
  },
  {
    id: 'varg', kisa: 'VARG', ad: 'Stark VARG MX', yil: 2026, sinif: 'motokros', tip: 'elektrik', govde: 'varg',
    bg: 80, kg: 118, hiz: 122, fiyat: 520000, renk: '#c3161c',
    tutus: { asfalt: 1.0, toprak: 0.96, cim: 0.76 },
    rolanti: 0, kesici: 14200, gucDevri: 9000, kalkis: 0, atalet: 0.0016,
    oran: [14.6], vitesSuresi: 0, motorFreni: 0.16,
    egri: [[0, 1], [.42, 1], [.56, .96], [.634, .88], [.8, .68], [1, .50]],
    ses: { tur: 'elektrik', kutup: 5, disli: 13 },
    not: 'Elektrikli motokros. Vites yok, debriyaj yok, tork anında gelir.',
  },
  {
    id: 'raptor', kisa: 'ATV', ad: 'Yamaha Raptor 700R', yil: 2024, sinif: 'atv', tip: 'benzin', govde: 'raptor',
    bg: 46, kg: 192, hiz: 122, fiyat: 390000, renk: '#1240a8',
    rolanti: 1500, kesici: 8200, gucDevri: 6800, kalkis: 3000, atalet: 0.0100,
    oran: [24.0, 15.8, 11.4, 8.5, 6.2], vitesSuresi: 0.18, motorFreni: 0.28,
    egri: [[0, .70], [.2, .82], [.4, .95], [.62, 1], [.83, .94], [1, .74]],
    ses: { tur: 'tek', cc: 686, boru: .95, sertlik: .7, govdeHz: 120 },
    not: 'Spor ATV. Yatmaz, gidonla döner; toprakta arkasını savurur.',
  },
];

const G = 9.81;
export const SURUCU_KG = 78;

/** Tablo satırını fiziğin ve gövdenin kullanacağı tam kayda çevirir. */
export function motorHazirla(satir) {
  const m = { ...SINIF[satir.sinif], ...satir };
  if (m.tutusK) m.tutus = Object.fromEntries(Object.entries(m.tutus).map(([k, v]) => [k, v * m.tutusK]));
  m.kutle = m.kg + SURUCU_KG;
  m.maxOmega = m.kesici * Math.PI / 30;
  // Tork eğrisini, gücün tepe noktası tam bg olacak şekilde ölçekle
  let enGuc = 0;
  for (let i = 1; i <= 100; i++) enGuc = Math.max(enGuc, egriOku(m.egri, i / 100) * (i / 100) * m.maxOmega);
  m.torkMax = m.bg * 745.7 / enGuc;
  // Hava direnci son hızdan hesaplanır: motor bu hızda gücünü tam harcasın
  const v = m.hiz / 3.6, son = m.oran[m.oran.length - 1];
  const w = Math.min(v / m.arkaR * son, m.maxOmega);
  const F = m.torkMax * egriOku(m.egri, w / m.maxOmega) * son * 0.9 / m.arkaR;
  const c = (F - 0.016 * m.kutle * G) / (0.5 * 1.2 * v * v);
  m.cda = c > 0.2 && c < 0.8 ? c : m.cda;
  // Yaylar: sürücülü ağırlıkta strokun "sag" kadarı çöksün
  const on = m.kutle * G * m.agirlikZ / m.dingil, arka = m.kutle * G - on;
  m.yay = [on, arka].map((N, i) => N / (m.sag * m.stroke[i]));
  m.sonumK = [on, arka].map((N, i) => 2 * m.sonum * Math.sqrt(m.yay[i] * N / G));
  return m;
}

export function egriOku(e, x) {
  if (x <= e[0][0]) return e[0][1];
  for (let i = 1; i < e.length; i++) {
    if (x <= e[i][0]) {
      const t = (x - e[i - 1][0]) / (e[i][0] - e[i - 1][0]);
      return e[i - 1][1] + (e[i][1] - e[i - 1][1]) * t;
    }
  }
  return e[e.length - 1][1];
}
