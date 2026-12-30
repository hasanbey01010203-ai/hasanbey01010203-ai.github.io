import * as T from 'three';
import { ADIM, Fizik } from './fizik.js';
import { MOTORLAR, motorHazirla } from './motorlar.js';
import { Surucu } from './surucu.js';
import { Motor3D } from './motor3d.js';
import { Yapi, birlestir, yaziTuvali } from './govde/yapi.js';
import { kaydet } from './kayit.js';

const start = -150,
  finish = 100,
  lane = -127.45;
const el = (id) => document.getElementById(id);
const sec = (time) => time.toFixed(3).replace('.', ',') + ' sn';

// Rakip de oyuncuyla aynı 120 Hz tekerlek, debriyaj ve süspansiyon modelini kullanır.
export class Sprint {
  constructor(o) {
    this.o = o;
    this.track = new T.Group();
    o.sahne.add(this.track);
    this.track.visible = false;
    const y = new Yapi(),
      white = ['#fafbfe', 0.5, 0.24, 0.27],
      orange = ['#ff4d10', 0.28, 0.32, 0.25];
    const box = (p, size, m) => y.ekle('set', new T.BoxGeometry(...size).translate(...p), m);
    for (const x of [start, finish]) {
      for (let i = 0; i < 18; i++) {
        const z = -132.75 + i * 0.48;
        const h = o.A.yukseklik(x, z);
        for (let j = 0; j < 2; j++) box([x + j * 0.46, h + 0.014, z], [0.46, 0.012, 0.48], (i + j) % 2 ? white : 'siyah');
      }
      for (const z of [-133.72, -123.78]) {
        box([x, 2.1, z], [0.26, 4.8, 0.28], carbon);
        for (let j = 0; j < 6; j++) box([x, 0.32 + j * 0.58, z], [0.28, 0.28, 0.309], j % 2 ? white : orange);
      }
      box([x, 4.54, -128.75], [0.32, 0.98, 10.25], carbon);
      const map = new T.CanvasTexture(
        yaziTuvali(1024, 96, (g) => {
          g.fillStyle = '#171c25';
          g.fillRect(0, 0, 1024, 96);
          g.fillStyle = 'white';
          g.font = 'italic 1000 72px sans-serif';
          g.textAlign = 'center';
          g.fillText(x === start ? 'KRYZE    /    SPRINT' : 'FINISH    /    250 M', 512, 75);
          g.fillStyle = '#ff6029';
          for (let j = 0; j < 3; j++) {
            g.fillRect(12 + j * 34, 10, 22, 76);
            g.fillRect(918 + j * 34, 10, 22, 76);
          }
        }),
      );
      map.colorSpace = T.SRGBColorSpace;
      const label = new T.Mesh(new T.PlaneGeometry(10, 0.94), new T.MeshBasicMaterial({ map, side: T.DoubleSide }));
      label.rotation.y = -Math.PI / 2;
      label.position.set(x - 0.167, 4.54, -128.75);
      this.track.add(label);
    }
    for (let j = 0; j < 51; j++) {
      const x = start + j * 5;
      for (const z of [-132.85, -124.67]) {
        const h = o.A.yukseklik(x, z);
        box([x, h + 0.14, z], [4.84, 0.34, 0.32], j % 2 ? white : orange);
      }
    }
    const banners = new T.Mesh(birlestir(y.dugum.set), new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }));
    banners.receiveShadow = true;
    this.track.add(banners);
    this.group = new T.Group();
    this.track.add(this.group);
    el('again').onclick = () => {
      this.clear();
      o.sur();
    };
    el('exitSprint').onclick = () => {
      this.clear();
      o.menu();
    };
    el('dragSon').oncancel = (e) => {
      e.preventDefault();
      el('exitSprint').click();
    };
  }
  begin() {
    this.clear();
    const o = this.o,
      id = o.f().m.id;
    const m = motorHazirla({ ...MOTORLAR.find((b) => b.id === id), renk: '#357aff' });
    this.bot = new Fizik(m, o.A);
    this.bot.koy(start, -130.15, Math.PI / 2);
    this.model = new Motor3D(m, 2);
    this.driver = new Surucu(this.model.olcu.kask);
    this.model.kok.position.set(0, -m.agirlikY, -m.agirlikZ);
    this.model.kok.add(this.driver.kok);
    this.group.add(this.model.kok);
    this.clock = -2.5;
    this.active = true;
    this.track.visible = true;
    this.botTime = 0;
    this.last = start;
    this.prevBot = start;
    this.hundred = 0;
    this.phase = '';
    o.koy({ x: start, z: lane, yon: Math.PI / 2 });
    document.body.dataset.sprint = '1';
    this.draw(0.016);
  }
  clear() {
    this.active = false;
    this.track.visible = false;
    delete document.body.dataset.sprint;
    if (el('dragSon').open) el('dragSon').close();
    this.driver?.sil();
    this.model?.sil();
    this.driver = this.model = this.bot = null;
  }
  // Yüksek ilk torkta ön lastik havada kalırsa doğrultu düzeltilemez.
  // İki sürücüde de aynı gaz sınırı. Yardım kapalıysa oyuncu gazı yönetir.
  launch(b) {
    if (b.m.tip !== 'elektrik' || b.yardim <= 0 || b.girdi.govde < -0.3) return;
    const limit = Math.min(1, 0.59 + Math.max(0, b.hiz - 7) * 0.015);
    b.girdi.gaz = Math.min(b.girdi.gaz, 1 - (1 - limit) * b.yardim);
  }
  before() {
    this.launch(this.o.f());
    if (this.clock < 0)
      Object.assign(this.o.f().girdi, { gaz: 0, onFren: 0.85, arkaFren: 1, yon: 0, govde: 0, kilit: true, geri: false });
  }
  step() {
    if (!this.active) return;
    const f = this.o.f(),
      b = this.bot;
    this.clock += ADIM;
    const t = this.clock;
    b.girdi.gaz = t > 0.29 && !this.botTime ? Math.min(1, (t - 0.29) * 5) : 0;
    b.girdi.onFren = t < 0 || this.botTime ? 0.72 : 0;
    this.launch(b);
    b.adim();
    b.olaylar.length = 0;
    if (!this.botTime && b.x >= finish) this.botTime = t - (ADIM * (b.x - finish)) / (b.x - this.prevBot);
    this.prevBot = b.x;
    if (!this.hundred && f.hiz * 3.6 >= 100) this.hundred = t;
    if (f.dustu || f.x < start - 3 || f.z > -124.77 || f.z < -128.92 || t > 38 || Math.abs(f.x - this.last) > 1.6) {
      this.result(false, 0);
      return;
    }
    if (f.x >= finish) {
      this.result(true, t - (ADIM * (f.x - finish)) / (f.x - this.last));
      return;
    }
    this.last = f.x;
  }
  draw(dt) {
    if (!this.active) return;
    const b = this.bot,
      f = this.o.f(),
      t = this.clock;
    this.group.position.set(b.x, b.y, b.z);
    this.group.rotation.set(-b.egim, b.yon, -b.yatis, 'YXZ');
    this.model.guncelle(b.c, (b.x - start) / b.m.onR, (b.x - start) / b.m.arkaR, 0);
    this.driver.guncelle(this.model, dt, { ayakta: 0, on: 0.14, yan: 0, egil: Math.min(1, b.hiz / 25), bacak: [0, 0], yatis: 0 });
    const phase =
      t < 0
        ? 'Hazır  ·  ' + Math.ceil(-t)
        : t < 0.78
          ? 'GAZ!'
          : (f.x >= b.x ? 'Öndesin' : 'Geridesin') + '  ·  ' + Math.round(Math.abs(f.x - b.x)) + ' m';
    if (this.phase !== phase) {
      el('order').textContent = this.phase = phase;
    }
    el('meters').textContent = t < 0 ? 'Gazı basılı tut' : Math.max(0, Math.ceil(finish - f.x)) + ' m   /   ' + sec(t);
    el('meters').style.setProperty('--pct', Math.max(0, (f.x - start) / 2.5) + '%');
  }
  result(ok, t) {
    this.active = false;
    const o = this.o,
      f = o.f(),
      win = ok && (!this.botTime || t < this.botTime);
    const key = 'sprint-' + f.m.id,
      best = o.kayit.sure[key],
      record = ok && (!best || t < best);
    const reward = ok ? (win ? 175 : 70) + (record ? 50 : 0) : 0;
    if (record) {
      o.kayit.sure[key] = t;
      kaydet(o.kayit);
    }
    if (reward) o.para(reward);
    el('dragTitle').textContent = !ok ? 'Yarış tamamlanmadı' : win ? 'Birinci oldun!' : 'İkinci oldun';
    el('dragTime').textContent = ok ? sec(t) : 'Şeridinde kal';
    el('dragStats').textContent = ok
      ? [
          this.hundred ? '0–100  ·  ' + sec(this.hundred) : null,
          'Bitiş hızı  ·  ' + Math.round(f.hiz * 3.6) + ' km/sa',
          record ? 'Yeni rekor' : 'Rekor  ·  ' + sec(best),
          '+' + reward + ' ₺',
        ]
          .filter(Boolean)
          .join('\n')
      : 'Düşmeden 250 metreyi geç. Kendi şeridinden ayrılma.';
    o.pause();
    el('dragSon').showModal();
  }
}
const carbon = ['#151c25', 0.43, 0.42];
