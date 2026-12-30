import * as T from 'three';
import { yaziTuvali } from './govde/yapi.js';

// Yalnız başlangıç düzlüğündeki sabit parçalar. Tüm koltuklar, korkuluklar,
// aydınlatma direkleri ve binalar aynı instanced mesh'i kullanır.
export function pitLane(scene, A) {
  const blocks = [],
    o = new T.Object3D();
  const box = (x, y, z, w, h, d, color, pitch = 0, yaw = 0) => {
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.set(pitch, yaw, 0);
    o.updateMatrix();
    blocks.push([o.matrix.clone(), new T.Color(color)]);
  };
  const trim = 0x292e37,
    red = 0xdc2b1b,
    ice = 0xe9eef3,
    iron = 0x6e7981;
  const barrier = (x, z, n, w, h) => {
    for (let j = 0; j < n; j++) A.engelEkle({ x: x + j * w, z, h, r: w / 2 });
  };
  // Çıkışlı tribünler. İki boş merdiven hattı.
  for (let k = 0; k < 5; k++) {
    const x = -124 + 24 * k,
      z = -146,
      y = A.zeminYuk(x, z);
    barrier(x - 9, z + 2, 7, 3, 6);
    barrier(x - 9, z - 2, 7, 3, 6);
    for (let i = -1; i <= 1; i++) {
      box(x + 10 * i, y + 3, z - 3, 0.24, 7, 0.25, iron);
      box(x + 10 * i, y + 6, z + 1, 0.19, 0.23, 9, trim, -0.15);
      box(x + 10 * i, y + 1.1, z + 3, 0.1, 2, 0.1, iron);
    }
    box(x, y + 5.98, z + 0.87, 22.88, 0.22, 9.33, ice, -0.15);
    box(x, y + 6.67, z + 5.45, 22.85, 0.57, 0.21, k % 2 ? trim : red);
    box(x, y + 0.62, z + 3.15, 22.78, 1.75, 0.23, k % 2 ? red : ice);
    box(x, y + 1.85, z + 3.15, 22.78, 0.08, 0.1, iron);
    for (let i = 0; i < 6; i++) {
      const h = i * 0.46 + 1.33;
      box(x, y + h * 0.5, z + 2 - i, 22.6, h, 1.09, trim);
      for (let j = 0; j < 26; j++) {
        if (j === 9 || j === 19) continue;
        const xc = x + j * 0.85 - 10.7;
        box(xc, y + h + 0.24, z + 1.72 - i, 0.73, 0.5, 0.16, (i + j + 2 * k) % 6 < 2 ? ice : red, 0.1);
        if ((i * 31 + j * 17 + k) % 5 > 1) {
          box(xc, y + h + 0.42, z + 2 - i, 0.47, 0.66, 0.29, [0x256699, ice, trim, 0xe99c24, 0xaa3239][(i + 2 * j + k) % 5]);
          box(xc, y + h + 0.86, z + 2 - i, 0.239, 0.253, 0.242, (j + i) % 3 ? 0xb88768 : 0x593a26);
        }
      }
    }
  }
  // Pit binası, ayrı kepenkler, renkli takım şeritleri ve üst kat camları.
  for (let j = 0; j < 12; j++) {
    const x = -122 + j * 7,
      z = -110,
      y = A.zeminYuk(x, z),
      c = [red, 0x2775aa, 0xf99c1b, trim][Math.floor(j / 3)];
    barrier(x - 1.75, z - 2.66, 2, 3.5, 6);
    barrier(x - 1.75, z + 0.79, 2, 3.5, 6);
    box(x, y + 2.64, z, 7, 6.36, 7, ice);
    box(x, y + 1.51, z - 3.55, 6.52, 3.15, 0.12, trim);
    box(x, y + 3.41, z - 3.6, 6.98, 0.59, 0.51, c);
    box(x, y + 4.78, z - 3.61, 6.78, 1.8, 0.35, 0x273744);
    box(x, y + 5.97, z - 3.44, 7, 0.19, 1.86, trim);
    for (let n = 0; n < 6; n++) box(x + n * 1.15 - 3.35, y + 4.87, z - 3.81, 0.07, 2, 0.14, iron);
    for (let n = 0; n < 9; n++) box(x, y + 0.2 + n * 0.29, z - 3.68, 6.2, 0.261, 0.16, iron);
    box(x, y + 0.32, z - 6.33, 6.98, 0.88, 0.37, ice);
    box(x, y + 0.72, z - 6.33, 6.98, 0.21, 0.45, c);
    barrier(x - 2.8, z - 6.33, 5, 1.4, 0.93);
  }
  // Pit cephesi ve takım bölmeleri.
  const base = A.zeminYuk(-122, -110);
  for (let j = 0; j < 9; j++) box(-125.53, base + 2.7, -113.32 + j * 0.8, 0.12, 5.9, 0.12, iron);
  box(-125.65, base + 3.4, -110, 0.18, 0.62, 7.2, red);
  box(-125.65, base + 4.8, -110, 0.2, 1.8, 6.87, 0x263548);
  box(-125.65, base + 0.4, -110, 0.18, 1.17, 7.1, trim);
  // Frenaj tabelaları ve yön okları. Virajlarda kırmızı-beyaz kerbler.
  const road = A.yol;
  for (let i = 0; i < road.length; i += 3) {
    const p = road[i];
    if (Math.abs(p.fz) < 0.32 || Math.abs(p.k || 0) < 0.002) continue;
    for (const s of [-1, 1]) {
      const x = p.x + s * p.lx * 4.32,
        z = p.z + s * p.lz * 4.32;
      box(x, A.zeminYuk(x, z) + 0.042, z, 0.53, 0.022, 3.01, i % 2 ? red : ice, 0, Math.atan2(p.fx, p.fz));
    }
  }
  for (let j = 0; j < 13; j++) {
    const x = -145 + j * 24,
      z = j % 2 ? -137.2 : -118.8,
      y = A.zeminYuk(x, z);
    A.engelEkle({ x, z, r: 0.16, h: 11 });
    box(x, y + 4.6, z, 0.154, 9.36, 0.15, iron);
    box(x, y + 8.99, z, 2.66, 1.45, 0.21, trim, 0, 0.4);
    for (let v = 0; v < 8; v++)
      box(
        x + ((v % 4) - 1.5) * 0.573,
        y + 8.67 + (v >> 2) * 0.62,
        z + (j % 2 ? 0.23 : -0.23) - ((v % 4) - 1.5) * 0.242,
        0.51,
        0.47,
        0.075,
        ice,
        0,
        0.4,
      );
  }
  for (let i = 0; i < 3; i++) {
    const x = 148 - 40 * i,
      z = -137.2,
      h = A.zeminYuk(x, z);
    const map = new T.CanvasTexture(
      yaziTuvali(256, 128, (g) => {
        g.fillStyle = '#1b1b20';
        g.fillRect(0, 0, 256, 128);
        g.fillStyle = '#fff';
        g.font = 'italic bold 96px sans-serif';
        g.textAlign = 'center';
        g.fillText(String(50 + i * 50), 128, 100);
      }),
    );
    map.colorSpace = T.SRGBColorSpace;
    const sign = new T.Mesh(new T.PlaneGeometry(2.4, 1.2), new T.MeshBasicMaterial({ map, side: T.DoubleSide }));
    sign.rotation.y = -Math.PI / 2;
    sign.position.set(x, h + 1.28, z);
    scene.add(sign);
    box(x + 0.08, h + 0.45, z, 0.11, 0.93, 0.096, iron);
    A.engelEkle({ x, z, r: 0.23, h: 1.9 });
  }
  const batch = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshStandardMaterial({ roughness: 0.68 }), blocks.length);
  blocks.forEach(([matrix, color], i) => {
    batch.setMatrixAt(i, matrix);
    batch.setColorAt(i, color);
  });
  batch.receiveShadow = true;
  scene.add(batch);
}

// Yol, arazi ve mevcut konumu gösteren dönen mini harita.
export function radar(A) {
  const canvas = document.getElementById('map'),
    ctx = canvas.getContext('2d'),
    cache = document.createElement('canvas');
  cache.width = 1200;
  cache.height = 900;
  const g = cache.getContext('2d');
  g.translate(600, 450);
  g.scale(2, 2);
  for (const [road, c, w] of [
    [A.pist, '#ef9d67', 4],
    [A.yol, '#dee8ed', 6],
  ]) {
    g.beginPath();
    for (const p of road) g.lineTo(p.x, p.z);
    g.closePath();
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke();
  }
  g.fillStyle = '#8496a7';
  g.fillRect(-38, -110, 96, 52);
  let last = -1;
  return (f, t) => {
    if (t - last < 0.09 || canvas.offsetWidth === 0) return;
    last = t;
    ctx.clearRect(0, 0, 240, 240);
    ctx.save();
    ctx.translate(120, 120);
    ctx.rotate(f.yon + Math.PI);
    ctx.scale(-0.58, 0.58);
    ctx.drawImage(cache, -600 - f.x * 2, -450 - f.z * 2);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(120, 97);
    ctx.lineTo(135, 136);
    ctx.lineTo(120, 128);
    ctx.lineTo(105, 136);
    ctx.closePath();
    ctx.strokeStyle = '#10131e';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.fillStyle = '#ff6736';
    ctx.fill();
  };
}
