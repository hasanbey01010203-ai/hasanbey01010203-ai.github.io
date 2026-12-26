// Birlikte oynama: site kökündeki /online.js oda sistemi, diğer sürücülerin çizimi.
import * as THREE from 'three';
import { MOTORLAR, motorHazirla } from './motorlar.js';
import { AKSESUARLAR } from './aksesuar.js';
import { Motor3D } from './motor3d.js';
import { Surucu } from './surucu.js';
import { kazaKur, kazaAdim, surucuTak } from './kaza.js';

const n2 = (x) => Math.round(x * 100) / 100, n3 = (x) => Math.round(x * 1000) / 1000, kis = (v, a, b) => Math.max(a, Math.min(b, v));
const yak = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), acYak = (a, b, k, dt) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * (1 - Math.exp(-k * dt));
// Durum dizisi: 0-2 yer, 3 yön, 4 eğim, 5 yatış, 6-8 hız, 9 direksiyon, 10 devir oranı, 11 yük, 12 bayrak, 13-14 yaylar, 15 gövde, 16 yarış no, 17 yarış ilerlemesi, 18 ön teker havada (sn)
export const BAYRAK = { dustu: 1, havada: 2, korna: 4, menu: 8 };
export const YARIS_NO = 16, ILERLEME = 17;

/** o: { sahne, A, kam, ses, aniso, f(), m(), kayit, durum(), yaris, korna(), golge(), uzaklik(), birak() } */
export function onlineKur(o) {
  if (!window.KryzeOnline) return null;
  const { sahne, A } = o, v = new THREE.Vector3(), sag = new THREE.Vector3();
  const sil = (k) => { const u = k.u; if (!u) return; k.u = null; u.s.sil(); u.m3.sil(); u.kok.removeFromParent(); o.ses.uzakSil(u); };
  const kurU = (k) => { // başkasından gelen görünüşe güvenilmez: yalnız bilinen motor ve aksesuar alınır
    sil(k); const g = k.g && typeof k.g === 'object' ? k.g : {}, m = motorHazirla(MOTORLAR.find(q => q.id === g.m) || MOTORLAR[0]), t = {};
    for (const a of AKSESUARLAR) if (Array.isArray(g.a) && g.a.includes(a.id)) t[a.id] = true;
    const u = k.u = { m, kok: new THREE.Group(), m3: new Motor3D(m, o.aniso, t), s: new Surucu(m.arazi ? 'mx' : 'yol'), d0: 0, d1: 0, ilk: true, kaza: null, golge: null };
    if (u.s.tur !== u.m3.olcu.kask) { u.s.sil(); u.s = new Surucu(u.m3.olcu.kask); }
    u.kok.rotation.order = 'YXZ'; u.kok.add(u.m3.kok); u.m3.kok.add(u.s.kok); u.m3.kok.position.set(0, -m.agirlikY, -m.agirlikZ); sahne.add(u.kok); return u;
  };
  const S = window.KryzeOnline.kur({
    oyun: 'cicek-moto', yer: 'left:calc(1rem + env(safe-area-inset-left));top:calc(3.7rem + env(safe-area-inset-top))',
    sozler: ['Selam!', 'Yarışalım mı?', 'Hadi gazla', 'Ön kaldırmaya bak', 'Bekle beni', 'Rampaya gel', 'Güzel motor', 'Bir daha!', 'Görüşürüz'],
    once: o.birak,
    gorunus: () => { const t = o.kayit.aks[o.m().id] || {}; return { m: o.m().id, a: Object.keys(t).filter(k => t[k]) }; },
    durum: () => {
      const f = o.f(), d = o.durum(); if (d === 'yukle') return null;
      return [n2(f.x), n2(f.y), n2(f.z), n3(Math.atan2(Math.sin(f.yon), Math.cos(f.yon))), n3(f.egim), n3(f.yatis), n2(f.vx), n2(f.vy), n2(f.vz), n3(f.direksiyon), n2(f.devir / o.m().kesici), n2(f.yuk), (f.dustu ? 1 : 0) | (f.havada > .06 ? 2 : 0) | (o.korna() ? 4 : 0) | (d === 'menu' ? 8 : 0), n3(f.c[0]), n3(f.c[1]), n2(f.girdi.govde), o.yaris.no, n2(o.yaris.puan), n2(f.kaldirma)];
    },
    olay: (k, x) => o.yaris.mesaj(k, x),
    bilgi: (k) => (k.u ? k.u.m.ad : ''),
    sil, ciz(k, dt, yas) {
      const s = k.s; if (s.length < 19 || s.some(q => !Number.isFinite(q))) return; let u = k.u; if (!u || k.yeni) u = kurU(k);
      const b = s[12] | 0, gizli = u.gizli = !!(b & 8), il = Math.min(yas, .3), dus = !!(b & 1), hava = !!(b & 2);
      if (gizli) { u.kok.visible = u.s.kok.visible = false; u.ilk = true; if (u.kaza) { u.kaza = null; surucuTak(u.s, u.m3); } o.ses.uzakSil(u); return; }
      const px = kis(s[0], -400, 400), pz = kis(s[2], -400, 400), vx = kis(s[6], -60, 60), vz = kis(s[8], -60, 60), tx = px + vx * il, tz = pz + vz * il;
      // yerdeyken yükseklik araziye göre, havadayken atış eğrisine göre ilerler
      const boy = kis(s[1] - A.yukseklik(px, pz), -1, 60), ty = hava ? Math.max(A.yukseklik(tx, tz) + .3, kis(s[1], -20, 90) + s[7] * il - 4.9 * il * il) : 0;
      if (u.ilk || Math.hypot(tx - u.x, tz - u.z) > 14) { u.ilk = false; u.x = tx; u.z = tz; u.boy = boy; u.y = hava ? ty : A.yukseklik(tx, tz) + boy; u.yon = s[3]; u.egim = s[4]; u.yatis = s[5]; u.dir = s[9]; u.c0 = s[13]; u.c1 = s[14]; }
      u.x += vx * dt; u.z += vz * dt; u.x = yak(u.x, tx, 9, dt); u.z = yak(u.z, tz, 9, dt);
      u.y = yak(u.y + (hava ? s[7] * dt : 0), hava ? ty : A.yukseklik(u.x, u.z) + boy, hava ? 10 : 22, dt);
      u.yon = acYak(u.yon, s[3], 12, dt); u.egim = acYak(u.egim, s[4], 12, dt); u.yatis = acYak(u.yatis, s[5], 12, dt); u.dir = yak(u.dir, kis(s[9], -1, 1), 12, dt); u.c0 = yak(u.c0, kis(s[13], -.1, .4), 14, dt); u.c1 = yak(u.c1, kis(s[14], -.1, .4), 14, dt);
      const hiz = vx * Math.sin(u.yon) + vz * Math.cos(u.yon), m = u.m, kp = o.kam.position, uz = u.uz = Math.hypot(u.x - kp.x, u.z - kp.z), gor = uz < o.uzaklik(); u.hiz = hiz; if (s[18] < .3) u.d0 += hiz / m.onR * dt; u.d1 += (hiz / m.arkaR + (hava ? s[11] * 12 : 0)) * dt;
      u.kok.visible = u.s.kok.visible = gor; u.kok.position.set(u.x, u.y, u.z); u.kok.rotation.set(-u.egim, u.yon, -u.yatis);
      const g = o.golge() && uz < 60; if (g !== u.golge) { u.golge = g; for (const kk of [u.kok, u.s.kok]) kk.traverse(q => { if (q.isMesh) q.castShadow = g; }); }
      if (gor) {
        u.m3.guncelle([u.c0, u.c1], u.d0, u.d1, u.dir);
        if (dus && !u.kaza) u.kaza = kazaKur(u.s, sahne, vx, s[7], vz, u.yon); else if (!dus && u.kaza) { u.kaza = null; surucuTak(u.s, u.m3); }
        if (u.kaza) kazaAdim(u.kaza, u.s, A, dt);
        else if (uz < 130) {
          const h = Math.abs(hiz), dur = !m.dort && h < 1.1 && !hava, kaba = A.yuzey(u.x, u.z) !== 'asfalt', gv = kis(s[15], -1, 1), ay = hava || (kaba && h > 5 && Math.abs(u.yatis) < .38) || Math.abs(gv) > .5 ? (m.arazi ? 1 : .55) : 0;
          u.s.guncelle(u.m3, dt, { ayakta: ay, on: gv * .9, yan: m.dort ? 0 : (m.arazi && kaba ? -.8 : .9) * kis(u.yatis * 1.3, -1, 1), egil: !m.arazi && h > 20 ? Math.min(1, (h - 20) / 9) : 0, bas: kis(u.dir * .5, -.5, .5), yatis: u.yatis, bacak: dur ? [1, 0] : [0, 0], dur, zipla: 0 });
        }
      }
      sag.setFromMatrixColumn(o.kam.matrixWorld, 0); v.set(u.x - kp.x, 0, u.z - kp.z).normalize(); o.ses.uzak(u, m, s[10], s[11], uz, v.dot(sag), !!(b & 4), o.durum() !== 'menu');
    },
    ekran(k) { const u = k.u; if (!u || u.gizli || u.uz > 140 || o.durum() === 'menu') return null; v.set(u.x, u.y + 1.55, u.z).project(o.kam); return v.z > 1 || Math.abs(v.x) > 1.05 ? null : [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
  });
  return S;
}
