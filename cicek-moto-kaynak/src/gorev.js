// Tek kişilik ilerleme: görev zinciri, toplanan çiçekler, garaj geliştirmeleri, hayalet rakip.
import * as THREE from 'three';
import { Motor3D } from './motor3d.js';
import { Surucu } from './surucu.js';

// [yazı, tür, hedef, ödül]
const LISTE = [
  ['40 km/sa hıza çık', 'hiz', 40, 100], ['3 sarı çiçek topla', 'cicek', 3, 150], ['Ön tekeri 1 saniye havada tut', 'kaldir', 1, 200], ['Rampadan 6 metre atla', 'atla', 6, 250],
  ['Asfalt yolda yarış (bayrak düğmesi)', 'yaris', 'yol', 300], ['Garajdan bir geliştirme al', 'gelistir', 1, 300], ['70 km/sa hıza çık', 'hiz', 70, 250], ['Motokros pistinde yarış', 'yaris', 'pist', 400],
  ['10 çiçek topla', 'cicek', 10, 500], ['Ön tekeri 3 saniye havada tut', 'kaldir', 3, 400], ['1 saniye havada kal', 'hava', 1, 400], ['12 metre atla', 'atla', 12, 500],
  ['Asfalt yolda bronz madalya al', 'madalya', ['yol', 1], 600], ['90 km/sa hıza çık', 'hiz', 90, 500], ['Pistte bronz madalya al', 'madalya', ['pist', 1], 700], ['20 çiçek topla', 'cicek', 20, 900],
  ['Ön tekeri 6 saniye havada tut', 'kaldir', 6, 800], ['16 metre atla', 'atla', 16, 800], ['Asfalt yolda gümüş madalya al', 'madalya', ['yol', 2], 1000], ['Pistte gümüş madalya al', 'madalya', ['pist', 2], 1200],
  ['Bütün çiçekleri topla (30)', 'cicek', 30, 2000], ['Ön tekeri 10 saniye havada tut', 'kaldir', 10, 1500], ['Asfalt yolda altın madalya al', 'madalya', ['yol', 3], 2000], ['Pistte altın madalya al', 'madalya', ['pist', 3], 2500],
];
export const GOREV_SAYI = LISTE.length;
/** Liste bitince görevler hiç bitmez: sırayla değişen, yavaş yavaş zorlaşan hedefler. */
export function gorevAl(n) {
  if (n < LISTE.length) return LISTE[n]; const k = n - LISTE.length, z = Math.min(8, Math.floor(k / 4)), p = 600 + z * 150;
  return [['Bir tur daha: asfalt yolda yarış', 'yaris', 'yol', p], [`Ön tekeri ${4 + z} saniye havada tut`, 'kaldir', 4 + z, p], ['Bir tur daha: motokros pistinde yarış', 'yaris', 'pist', p + 100], [`${10 + z} metre atla`, 'atla', 10 + z, p]][k % 4];
}

// --- Garaj ---
export const FIYAT = [500, 1500, 3500, 7000, 12000], GELISTIRME = [{ id: 'motor', ad: 'Motor gücü', etki: (n) => `+%${n * 6} güç` }, { id: 'lastik', ad: 'Lastik', etki: (n) => `+%${n * 3} tutuş` }];
export const BOYALAR = ['#a5120f', '#1240a8', '#f2b705', '#1f8a4c', '#e8590c', '#7b2cbf', '#ff4f9a', '#15181b', '#e9ecee'], BOYA_FIYAT = 400, ALTIN = '#e0a422'; // altın boya ve turbo yalnız TL puanla
const sev = (g, k) => Math.max(0, Math.min(FIYAT.length, Math.floor(+(g || {})[k]) || 0));
export function gelistir(s, g, renk, z = {}) {
  const a = sev(g, 'motor'), b = sev(g, 'lastik'), t = z.turbo ? 1 : 0, y = { ...s, bg: s.bg * (1 + a * .06) * (1 + t * .2), hiz: s.hiz * (1 + a * .02) * (1 + t * .07) }; if (BOYALAR.includes(renk) || (renk === ALTIN && z.altin)) y.renk = renk; y.tutusK = 1 + b * .03; return y;
}
export const seviye = sev;

// --- Madalyalar: saniye, [altın, gümüş, bronz] ---
export const MADALYA = { cg125: { yol: [77, 92, 125], pist: [108, 130, 170] }, oteki: { yol: [66, 82, 115], pist: [80, 102, 145] } };
export const madalyaSure = (id, yer) => (MADALYA[id] || MADALYA.oteki)[yer];
export const madalya = (id, yer, t) => 3 - Math.min(3, madalyaSure(id, yer).filter(q => t > q).length);
export const M_AD = ['', 'Bronz', 'Gümüş', 'Altın'], M_ODUL = [0, 300, 600, 1200];

// --- Çiçekler ---
export function cicekYerleri(A) {
  const L = [], yer = (x, z, y = 1.1) => L.push([x, A.yukseklik(x, z) + y, z]), kenar = (e, o, l, y) => { const p = e[Math.floor(e.length * o) % e.length]; yer(p.x + p.lx * l, p.z + p.lz * l, y); };
  const P = A.basla, s = Math.sin(P.yon), c = Math.cos(P.yon); yer(P.x + s * 30, P.z + c * 30); yer(P.x + s * 55 + c * 1.5, P.z + c * 55 - s * 1.5); yer(P.x + s * 80, P.z + c * 80); // ilk üçü hemen yolun üstünde
  for (const [o, l] of [[.22, 2], [.34, -2], [.46, 0], [.58, 2], [.7, -2], [.85, 0]]) kenar(A.yol, o, l);
  for (const [o, l, y] of [[.05, 0, 1.1], [.17, 2, 1.1], [.3, -2, 1.1], [.42, 0, 1.6], [.55, 2, 1.1], [.67, 0, 1.6], [.79, -2, 1.1], [.92, 0, 1.1]]) kenar(A.pist, o, l, y);
  yer(-5, -84, 2.6); yer(40, -74); yer(-30, -69); yer(50, -104); // meydan: ilki iki rampanın arasında, havada
  for (const [x, z] of [[-238, 60], [236, 40], [-236, -140], [238, -130], [-30, 168], [150, 158], [-180, 158], [130, -60], [-170, -70]]) yer(x, z); // uzak köşeler
  return L;
}
function cicekGeo() {
  const parca = []; const ekle = (g, r) => { g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(r), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); parca.push([g, a]); };
  for (let i = 0; i < 6; i++) { const g = new THREE.SphereGeometry(.24, 10, 7); g.scale(1, 1.25, .35); g.translate(0, .42, 0); g.rotateZ(i * Math.PI / 3); ekle(g, '#ffc21a'); }
  const o = new THREE.SphereGeometry(.24, 12, 8); o.scale(1, 1, .6); ekle(o, '#c81a50');
  const n = parca.reduce((a, [g]) => a + g.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let k = 0;
  for (const [g, a] of parca) { P.set(g.attributes.position.array, k); N.set(g.attributes.normal.array, k); C.set(a, k); k += a.length; }
  const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(P, 3)); b.setAttribute('normal', new THREE.BufferAttribute(N, 3)); b.setAttribute('color', new THREE.BufferAttribute(C, 3)); return b;
}

export class Gorevler {
  /** o: { sahne, A, kayit, kaydet, para(n), bildir, ses, durum(), f() } */
  constructor(o) {
    this.o = o; this.kutu = document.querySelector('#gorev'); this.L = cicekYerleri(o.A); this.t = 0; this.bek = 0; this.enHiz = 0; this.M = new THREE.Matrix4(); this.yz = '';
    const mal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, emissive: '#7a5200', emissiveIntensity: .7 }); this.g = new THREE.InstancedMesh(cicekGeo(), mal, this.L.length); this.g.frustumCulled = false; this.g.castShadow = true; o.sahne.add(this.g); this.yaz();
  }
  get simdi() { return gorevAl(this.o.kayit.gorev); }
  cicekVar(i) { return !this.o.kayit.cicek.includes(i); }
  enYakin() { const f = this.o.f(); let en = 1e9, s = null; this.L.forEach((p, i) => { if (!this.cicekVar(i)) return; const u = Math.hypot(p[0] - f.x, p[2] - f.z); if (u < en) { en = u; s = p; } }); return s && [s[0], s[2], en]; }
  /** Bir şey oldu: tür ve değer. Sıradaki göreve uyuyorsa bitirir. */
  olay(tur, d) {
    const [, t, h] = this.simdi; if (t !== tur || this.bek > 0) return; const ok = t === 'yaris' ? d === h : t === 'madalya' ? d[0] === h[0] && d[1] >= h[1] : d >= h; if (ok) this.bitir();
  }
  bitir() { const { kayit, kaydet, para, bildir } = this.o, [ad, , , p] = this.simdi; kayit.gorev++; this.bek = 1.6; para(p); kaydet(kayit); bildir(`Görev tamam: ${ad.replace(/ \(.*/, '')} · +${p} ₺`, 3200); this.kutu.classList.add('tamam'); setTimeout(() => this.kutu.classList.remove('tamam'), 1500); }
  yaz() {
    const [ad, t, h, p] = this.simdi, k = this.o.kayit, n = k.gorev, on = t === 'cicek' ? ` ${Math.min(h, k.cicek.length)}/${h}` : ''; let ok = '', aci = null; const f = this.o.f();
    let hd = null; if (f) { if (t === 'cicek') hd = this.enYakin(); else if (t === 'atla' || t === 'hava') { const r = [-22, -69], u = Math.hypot(r[0] - f.x, r[1] - f.z); if (u > 25) hd = [...r, u]; } }
    if (hd) { ok = `${Math.round(hd[2])} m`; aci = Math.round((Math.atan2(hd[0] - f.x, hd[1] - f.z) - f.yon) * -57.3 / 5) * 5; }
    const y = `${ad}${on}|${p}|${ok}|${aci}|${n}`; if (y === this.yz) return; this.yz = y; const K = this.kutu; K.querySelector('small').textContent = n < LISTE.length ? `Görev ${n + 1}/${LISTE.length}` : `Usta görevi ${n - LISTE.length + 1}`; K.querySelector('b').textContent = ad + on; K.querySelector('span').textContent = `+${p} ₺`; const o = K.querySelector('i'), m = K.querySelector('em'); o.hidden = aci === null; m.textContent = ok; if (aci !== null) o.style.transform = `rotate(${aci}deg)`;
  }
  adim(dt) {
    const f = this.o.f(), k = this.o.kayit; this.t += dt; if (this.bek > 0) this.bek -= dt;
    this.L.forEach((p, i) => {
      const v = this.cicekVar(i); if (v && !f.dustu && Math.hypot(p[0] - f.x, p[2] - f.z) < 2.1 && Math.abs(p[1] - f.y) < 2.4) {
        k.cicek.push(i); this.o.para(50); this.o.kaydet(k); this.o.ses.bip(880); if (k.cicek.length === this.L.length) { this.o.para(3000); this.o.bildir('30 çiçeğin hepsi sende! +3.000 ₺', 4000); } else this.o.bildir(`Çiçek ${k.cicek.length}/${this.L.length} · +50 ₺`, 1500);
      }
      this.M.makeRotationY(this.t * 1.8 + i); const b = this.cicekVar(i) ? 1 : 0; this.M.scale(new THREE.Vector3(b, b, b)); this.M.setPosition(p[0], p[1] + Math.sin(this.t * 2 + i) * .12, p[2]); this.g.setMatrixAt(i, this.M);
    });
    this.g.instanceMatrix.needsUpdate = true; if (this.bek <= 0) { this.olay('cicek', k.cicek.length); this.olay('hiz', f.dustu ? 0 : f.hiz * 3.6); if (f.kaldirma > 0) this.olay('kaldir', f.kaldirma); this.olay('gelistir', Object.values(k.gelis).reduce((a, g) => a + sev(g, 'motor') + sev(g, 'lastik'), 0)); if (this.simdi[1] === 'madalya') { const [y, n] = this.simdi[2]; if ((k.madalya[y] || 0) >= n) this.olay('madalya', [y, k.madalya[y]]); } }
    if ((this.yT = (this.yT || 0) - dt) <= 0) { this.yT = .12; this.yaz(); }
  }
}

// --- Hayalet: kendi en iyi turun, yarı saydam ---
const HZ = 8, H_AD = (yer) => 'cicek-moto-hayalet-' + yer;
export class Hayalet {
  constructor(sahne, aniso) { this.sahne = sahne; this.aniso = aniso; this.iz = []; this.v = null; }
  basla(yer) { this.sil(); this.yer = yer; this.iz = []; this.v = null; try { const v = JSON.parse(localStorage.getItem(H_AD(yer))); if (v && Array.isArray(v.iz) && v.iz.length > 60 && v.iz.length % 6 === 0 && v.iz.every(Number.isFinite)) this.v = v; } catch { /* hayalet yok */ } }
  model(motorlar, hazirla) {
    if (!this.v || this.kok) return; const s = motorlar.find(q => q.id === this.v.m) || motorlar[0], m = hazirla(s), m3 = new Motor3D(m, this.aniso, {}), su = new Surucu(m3.olcu.kask); m3.kok.add(su.kok); m3.kok.position.set(0, -m.agirlikY, -m.agirlikZ); this.kok = new THREE.Group(); this.kok.rotation.order = 'YXZ'; this.kok.add(m3.kok); this.m3 = m3; this.su = su; this.dort = m.dort;
    su.guncelle(m3, .016, { ayakta: 0, on: 0, yan: 0, egil: .3, bas: 0, yatis: 0, bacak: [0, 0], dur: false, zipla: 0 }); const mal = new Map(); this.kok.traverse(q => { if (!q.isMesh) return; const e = q.material; if (!mal.has(e)) { const y = e.clone(); y.onBeforeCompile = e.onBeforeCompile; y.customProgramCacheKey = e.customProgramCacheKey; y.transparent = true; y.opacity = .32; y.depthWrite = false; mal.set(e, y); } q.material = mal.get(e); q.castShadow = false; }); this.mal = mal; this.sahne.add(this.kok);
  }
  adim(t, f) {
    while (this.iz.length / 6 <= t * HZ) this.iz.push(+f.x.toFixed(2), +f.y.toFixed(2), +f.z.toFixed(2), +f.yon.toFixed(3), +f.egim.toFixed(3), +f.yatis.toFixed(3));
    if (!this.kok) return; const I = this.v.iz, n = I.length / 6, u = Math.min(n - 1.001, t * HZ), i = Math.floor(u), k = u - i, a = i * 6, b = a + 6, L = (q) => I[a + q] + (I[b + q] - I[a + q]) * k, Y = I[a + 3] + Math.atan2(Math.sin(I[b + 3] - I[a + 3]), Math.cos(I[b + 3] - I[a + 3])) * k; this.kok.position.set(L(0), L(1), L(2)); this.kok.rotation.set(-L(4), Y, -L(5)); this.kok.visible = Math.hypot(L(0) - f.x, L(2) - f.z) > 1.6;
  }
  bitti(motor) { try { localStorage.setItem(H_AD(this.yer), JSON.stringify({ m: motor, iz: this.iz })); } catch { /* yer yok */ } }
  sil() { if (!this.kok) return; this.kok.removeFromParent(); for (const y of this.mal.values()) y.dispose(); this.m3.sil(); this.su.sil(); this.kok = null; }
}
