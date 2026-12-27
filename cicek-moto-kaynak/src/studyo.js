import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { yaziTuvali } from './govde/yapi.js';

// Garajın statik parçalarını yüzey tipine göre tek çizimde birleştir.
export class Studyo {
  constructor(renderer, canvas) {
    const scene = (this.scene = new T.Scene()),
      cam = (this.cam = new T.PerspectiveCamera(32, 1, 0.03, 32));
    scene.background = new T.Color(0x16202d);
    const groups = new Map();
    const part = (g, c, x, h, z, ax = 0, ay = 0, az = 0) => {
      g.rotateX(ax);
      g.rotateY(ay);
      g.rotateZ(az);
      g.translate(x, h, z);
      if (!groups.has(c)) groups.set(c, []);
      groups.get(c).push(g);
    };
    const box = (c, x, h, z, w, d, l, ay = 0) => part(new T.BoxGeometry(w, d, l), c, x, h, z, 0, ay);
    const black = 0x10151d,
      steel = 0x475365,
      dark = 0x252e39,
      orange = 0xff641d,
      lamp = 0xbfdaff;
    box(black, 0, -0.11, 0, 20, 0.1, 20);
    box(dark, 0, 2, -4, 15, 6, 0.16);
    box(dark, 5, 2, 0, 0.2, 7, 12);
    for (let i = 0; i < 23; i++) box(black, 4.885, 2.95 - i * 0.128, 0, 0.03, 0.015, 9);
    for (let i = -1; i < 3; i++) {
      box(black, 4.73, 2, i * 2.44 - 0.4, 0.3, 4.16, 0.176);
      box(steel, 4.55, 2, i * 2.44 - 0.42, 0.017, 3.82, 0.072);
      box(lamp, 4.54, 1.79, i * 2.44 - 0.43, 0.02, 1.85, 0.039);
      box(orange, 4.59, 0.46, i * 2.44 - 0.4, 0.24, 0.81, 0.22);
    }
    for (let i = -8; i <= 7; i++) {
      box(black, i * 0.65, 1.86, -3.88, 0.04, 3.81, 0.11);
      box(0x586c83, i * 0.65 + 0.326, 2.036, -3.9, 0.612, 1.2, 0.07);
    }
    box(steel, 0, 1.418, -3.8, 10, 0.064, 0.14);
    box(lamp, 0, 1.31, -3.773, 10, 0.022, 0.024);
    box(orange, 0, 0.302, -3.81, 10, 0.165, 0.025);
    box(black, 0, 1.98, -3.81, 10, 0.04, 0.03);
    for (let i = 0; i < 4; i++) {
      box(lamp, i * 2 - 2, 3, -0.6, 1.5, 0.05, 4, 0.08);
      box(black, i * 2 - 2, 3.08, -0.6, 1.6, 0.06, 4.1, 0.08);
    }
    // Servis dolapları, takım arabası, istif lastikler.
    for (const x of [-2.4, -1.34, -0.28, 0.78]) {
      box(black, x, 0.49, -3.28, 1.04, 1, 0.72);
      box(steel, x, 0.992, -3.28, 1.04, 0.04, 0.81);
      for (let i = 0; i < 6; i++) {
        box(x === 0.78 ? 0xbc2820 : dark, x, 0.14 + i * 0.145, -2.903, 0.99, 0.141, 0.05);
        box(steel, x, 0.18 + i * 0.145, -2.869, 0.85, 0.014, 0.025);
      }
      for (let i = 0; i < 3; i++) box(i === 1 ? orange : steel, x + i * 0.132, 1.096, -3.29, 0.096, 0.174, 0.15);
    }
    for (const [x, z, count] of [
      [1.98, -3.28, 4],
      [2.5, -2.94, 3],
      [4.1, 0.99, 3],
      [4.01, 1.65, 2],
    ]) {
      for (let i = 0; i < count; i++) {
        part(new T.CylinderGeometry(0.322, 0.322, 0.202, 32), black, x, 0.11 + i * 0.21, z);
        part(new T.TorusGeometry(0.284, 0.035, 8, 32), dark, x, 0.181 + i * 0.21, z, Math.PI / 2);
      }
    }
    // Platform ve iç içe yönlendirme çizgileri.
    part(new T.CylinderGeometry(1.84, 1.87, 0.08, 112), steel, 0, -0.031, 0);
    part(new T.CylinderGeometry(1.8, 1.8, 0.034, 112), dark, 0, 0.009, 0);
    for (const [r, w, c] of [
      [1.72, 0.019, orange],
      [1.68, 0.007, steel],
      [1.53, 0.004, black],
      [1.16, 0.002, steel],
    ]) {
      part(new T.RingGeometry(r - w, r, 144), c, 0, 0.027, 0, -Math.PI / 2);
    }
    for (let i = 0; i < 96; i++) {
      const a = (i * Math.PI) / 48;
      box(
        i % 8 === 0 ? orange : steel,
        Math.sin(a) * 1.615,
        0.027,
        Math.cos(a) * 1.615,
        0.013,
        0.002,
        i % 8 === 0 ? 0.091 : 0.043,
        a,
      );
    }
    for (const [c, list] of groups) {
      const material =
        c === lamp || c === orange
          ? new T.MeshBasicMaterial({ color: c, toneMapped: false })
          : new T.MeshStandardMaterial({ color: c, metalness: c === steel ? 0.46 : 0.22, roughness: c === dark ? 0.42 : 0.62 });
      scene.add(new T.Mesh(mergeGeometries(list), material));
      for (const g of list) g.dispose();
    }
    const mural = new T.CanvasTexture(
      yaziTuvali(1024, 512, (ctx) => {
        ctx.fillStyle = '#151d27';
        ctx.fillRect(0, 0, 1024, 512);
        ctx.transform(1, 0, -0.22, 1, 140, 0);
        ctx.fillStyle = '#ff621b';
        for (let i = 0; i < 3; i++) ctx.fillRect(30 + i * 82, 74, 53, 364);
        ctx.font = '1000 489px sans-serif';
        ctx.fillStyle = '#c7d3dd';
        ctx.fillText('01', 292, 434);
      }),
    );
    mural.colorSpace = T.SRGBColorSpace;
    const sign = new T.Mesh(new T.PlaneGeometry(2.19, 1.095), new T.MeshBasicMaterial({ map: mural }));
    sign.rotation.y = -Math.PI / 2;
    sign.position.set(4.842, 1.4, 0.8);
    scene.add(sign);
    // Gerçek sahne yansımaları. Işık şeritlerini boyanın verniğinde de gör.
    const light = (x, y, z, c, k) => {
      const d = new T.DirectionalLight(c, k);
      d.position.set(x, y, z);
      scene.add(d);
    };
    scene.add(new T.HemisphereLight(0xd2e4ff, 0xafb9cf, 1.04));
    light(-2, 4, 3, 0xfff2de, 3.35);
    light(4, 2, -2, 0x9bcbff, 4);
    light(-2, 1, -3, 0xffb485, 1.72);
    const pm = new T.PMREMGenerator(renderer);
    this.probe = pm.fromScene(scene, 0.015, 0.09, 22, { size: 128, position: new T.Vector3(0, 0.84, 0) });
    scene.environment = this.probe.texture;
    pm.dispose();
    this.turn = new T.Group();
    scene.add(this.turn);
    const map = new T.CanvasTexture(
      yaziTuvali(128, 128, (g) => {
        const q = g.createRadialGradient(64, 64, 1, 64, 64, 64);
        q.addColorStop(0, '#000f');
        q.addColorStop(0.47, '#0008');
        q.addColorStop(1, '#0000');
        g.fillStyle = q;
        g.fillRect(0, 0, 128, 128);
      }),
    );
    const shadow = (z, w, l, h) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, l), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
      m.position.set(0, h, z);
      m.rotation.x = -Math.PI / 2;
      this.turn.add(m);
      return m;
    };
    this.rear = shadow(-0.7, 0.4, 0.6, 0.03);
    this.front = shadow(0.7, 0.32, 0.6, 0.03);
    this.base = shadow(0, 1.37, 2.72, 0.029);
    this.angle = -0.088;
    this.tilt = 0;
    this.zoom = 1;
    const menu = () => document.body.dataset.durum === 'menu';
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (!menu()) return;
      canvas.setPointerCapture(e.pointerId);
      drag = [e.clientX, e.clientY, this.angle, this.tilt, e.pointerId];
    });
    canvas.addEventListener('pointermove', (e) => {
      if (drag && drag[4] === e.pointerId && menu()) {
        this.angle = drag[2] + (e.clientX - drag[0]) * 0.009;
        this.tilt = T.MathUtils.clamp(drag[3] + (e.clientY - drag[1]) * 0.006, -0.15, 0.79);
      }
    });
    canvas.addEventListener('lostpointercapture', () => (drag = null));
    canvas.addEventListener('wheel', (e) => {
      if (menu()) this.zoom = T.MathUtils.clamp(this.zoom + e.deltaY * 0.00055, 0.64, 1.22);
    });
    document.getElementById('bakis').onclick = () => {
      this.angle = -0.088;
      this.tilt = 0;
      this.zoom = 1;
    };
  }
  render(r, bike, m, driver, preview) {
    const c = this.cam,
      w = innerWidth,
      h = innerHeight,
      aspect = w / h,
      tall = aspect < 1.04,
      half = m.dingil / 2;
    // Sabit ürün görünümünde aynı kareyi tekrar tekrar çizme.
    const key = [m.id, w, h, preview, this.angle, this.zoom, this.tilt, r.getPixelRatio()].join('/');
    if (
      !preview &&
      bike.parent === this.turn &&
      this.lastKey === key &&
      this.lastDriver === driver &&
      this.lastModel === driver.kok.parent
    )
      return;
    this.lastKey = key;
    this.lastDriver = driver;
    this.lastModel = driver.kok.parent;
    if (bike.parent !== this.turn) this.turn.add(bike);
    driver.kok.visible = preview;
    bike.position.set(0, m.agirlikY + 0.03, m.agirlikZ - half);
    bike.rotation.set(0, 0, 0);
    this.front.position.z = half;
    this.rear.position.z = -half;
    this.front.scale.x = this.rear.scale.x = m.dort ? 4 : 1;
    this.turn.rotation.y = this.angle;
    const size = (preview ? 1.22 : 1) * (m.arazi ? 1.055 : 1) * this.zoom;
    const d = size * (tall ? Math.max(3.8, 4.45 / aspect) : Math.max(3.75, 6.59 / aspect));
    const height = preview ? 0.8 : 0.59,
      pitch = 0.194 + this.tilt;
    c.position.set(-0.862 * d * Math.cos(pitch), height + d * Math.sin(pitch), 0.507 * d * Math.cos(pitch));
    c.lookAt(0, height, 0);
    c.setViewOffset(w, h, tall ? 0 : -w * 0.174, tall ? h * 0.198 : 0.008 * h, w, h);
    r.render(this.scene, c);
  }
}
