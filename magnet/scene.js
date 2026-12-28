import * as T from './three.module.min.js';
const tau = 2 * Math.PI,
  { sin, cos } = Math;
export const palette = [
  '#fd484f',
  '#459fff',
  '#ffb51b',
  '#80e9ff',
  '#8d66ff',
  '#ff562b',
  '#94fd32',
  '#ff5bd0',
  '#00e7ce',
  '#68aaff',
  '#9148d6',
  '#f181ff',
  '#ffcf54',
  '#fff2b8',
  '#09ffc1',
];
const grounds = [
  '#72d764',
  '#71d78b',
  '#c79371',
  '#ffd897',
  '#848fa1',
  '#8196ac',
  '#55daca',
  '#72b997',
  '#b9b974',
  '#ffcd80',
  '#c4efff',
  '#604758',
  '#fdd047',
  '#38316b',
  '#60b8cb',
  '#adb1cc',
  '#e77354',
  '#455183',
  '#433177',
  '#241e48',
];
const ink = '#1a2541',
  white = '#fff6df',
  gold = '#ffbd09',
  teal = '#11beb2',
  red = '#ff3853',
  blue = '#3864f7';
export function create(canvas, low) {
  const r = new T.WebGLRenderer({ canvas, antialias: !low, powerPreference: 'high-performance' }),
    s = new T.Scene(),
    c = new T.PerspectiveCamera(53, 1, 0.08, 180);
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.01;
  const sky = new T.Color(),
    sun = new T.DirectionalLight(0xfff1d4, 2.25),
    amb = new T.HemisphereLight(0xfffaff, 0xb8a6ec, 1.6);
  s.add(sun, amb);
  s.background = sky;
  s.fog = new T.Fog(0xbdeaff, 43, 105);
  sun.position.set(20, 44, 24);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 0.5, far: 120 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.045;
  r.shadowMap.type = T.PCFSoftShadowMap;
  const geo = {
    box: new T.BoxGeometry(),
    ball: new T.SphereGeometry(0.5, low ? 7 : 12, low ? 5 : 8),
    gem: new T.IcosahedronGeometry(0.55, 0),
    cyl: new T.CylinderGeometry(0.5, 0.5, 1, low ? 10 : 16),
    cone: new T.CylinderGeometry(0.03, 0.5, 1, 9),
    ring: new T.TorusGeometry(0.41, 0.086, low ? 4 : 5, low ? 12 : 18),
    arc: new T.TorusGeometry(0.38, 0.12, 10, 24, Math.PI),
    coin: new T.CylinderGeometry(0.5, 0.5, 1, 10),
    wave: new T.RingGeometry(0.491, 0.5, 56),
    shade: new T.CircleGeometry(0.5, low ? 6 : 10),
  };
  const mat = new T.MeshLambertMaterial(),
    metal = low ? mat : new T.MeshStandardMaterial({ roughness: 0.24, metalness: 0.35 }),
    wave = new T.MeshBasicMaterial({ transparent: true, opacity: 0.7, depthWrite: false, side: T.DoubleSide }),
    shadow = new T.MeshBasicMaterial({ transparent: true, opacity: 0.19, depthWrite: false, color: 0x172337 });
  const obj = new T.Object3D(),
    parent = new T.Object3D(),
    color = new T.Color(),
    land = {},
    moving = {};
  let group = land,
    local = false;
  function at(x, y, z, a = 0, scale = 1) {
    parent.position.set(x, y, z);
    parent.rotation.set(0, a, 0);
    parent.scale.setScalar(scale);
    parent.updateMatrix();
    local = true;
  }
  function part(k, col, x, y, z, w, h = w, d = w, rx = 0, ry = 0, rz = 0) {
    let b = group[k];
    if (!b) {
      b = group[k] = new T.InstancedMesh(
        geo[k],
        k === 'shade' ? shadow : k === 'wave' ? wave : ['coin', 'ring', 'arc', 'gem'].includes(k) ? metal : mat,
        group === land ? 2300 : 1900,
      );
      b.count = 0;
      b.frustumCulled = false;
      b.castShadow = k !== 'shade';
      b.receiveShadow = true;
      s.add(b);
    }
    if (b.count >= b.instanceMatrix.count) return;
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.set(rx, ry, rz);
    obj.updateMatrix();
    if (local) obj.matrix.premultiply(parent.matrix);
    b.setMatrixAt(b.count, obj.matrix);
    b.setColorAt(b.count++, color.set(col));
  }
  const box = (...a) => part('box', ...a),
    ball = (...a) => part('ball', ...a),
    cyl = (...a) => part('cyl', ...a),
    ring = (...a) => part('ring', ...a),
    shade = (x, z, w) => part('shade', white, x, 0.021, z, w, w * 0.76, 1, -Math.PI / 2);
  function finish() {
    for (const m of Object.values(group)) {
      if (!m.count) continue;
      m.instanceMatrix.clearUpdateRanges();
      m.instanceMatrix.addUpdateRange(0, m.count * 16);
      if (m.instanceColor) {
        m.instanceColor.clearUpdateRanges();
        m.instanceColor.addUpdateRange(0, m.count * 3);
      }
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    local = false;
  }
  function tree(x, z, h, i) {
    at(x, 0, z, i, h);
    shade(0, 0, 3.2);
    cyl('#895238', 0, 1, 0, 0.45, 2, 0.45);
    const cl = i % 5 === 0 ? '#ff91a1' : i % 3 ? '#39bb68' : '#7bd737';
    if (i % 4 === 1)
      for (let j = 0; j < 3; j++)
        part('cone', j === 2 ? '#96e960' : cl, 0, 2 + j * 0.8, 0, 3 - j * 0.55, 2.6, 3 - j * 0.55);
    else {
      ball(cl, 0, 2.9, 0, 3.1, 3.4, 3);
      ball(cl, 1, 2.35, 0.2, 2);
      ball('#b4e94c', -0.86, 3, 0.15, 1.8);
    }
    local = false;
  }
  function structure(i, j) {
    const cl = palette[(i + j) % 15],
      h = 3 + ((j * 7) % 6);
    if (i === 9 || i === 10 || i === 11 || i === 12 || i >= 15) {
      if (i === 9) for (let k = 0; k < 7; k++) box('#ffc56a', 0, k + 0.5, 0, 8 - k, 1, 8 - k);
      else if (i === 11) {
        part('cone', '#482b44', 0, 3, 0, 8, 11, 8);
        ball('#ff6f12', 0, 7, 0, 2.3);
      } else {
        part('gem', i === 10 ? '#e7ffff' : i === 12 ? gold : cl, 0, 2, 0, 4, h, 4, 0.3, 0, 0.2);
        if (i >= 15) ring(white, 0, 3, 0, 6, 6, 6, 1.1);
      }
    } else if (i === 6) {
      for (let a = 0; a < 3; a++) box(palette[(a + j) % 10], 0, a * 1.6 + 0.8, 0, 4, 1.5, 2.4);
    } else if (i === 7) {
      cyl(white, 0, 3, 0, 2, 6, 2);
      cyl(ink, 0, 6, 0, 4, 1.6, 4);
      cyl(red, 0, 7, 0, 4.4, 0.35, 4.4);
    } else {
      let H = i === 5 || i === 13 ? h * 2 : h * 0.65;
      box(i === 13 ? ink : white, 0, H / 2, 0, 4, H, 3);
      box(cl, 0, H, 0, 4.4, 0.45, 3.4);
      for (let a = 0; a < H - 1; a += 1.45) box(i === 13 ? cl : '#457493', 0, 1 + a, 1.52, 3, 0.75, 0.05);
      if (i === 4 || i === 14) cyl(red, 1, H + 1, 0, 0.7, 3, 0.7);
      if (i === 1) part('cone', cl, 0, H + 1, 0, 5.3, 2, 5.3);
    }
  }
  const labels = [];
  function sign(text, x, y, z, cl) {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 112;
    let g = cv.getContext('2d');
    g.fillStyle = ink;
    g.beginPath();
    g.roundRect(3, 4, 506, 104, 40);
    g.fill();
    g.strokeStyle = cl;
    g.lineWidth = 6;
    g.stroke();
    g.fillStyle = white;
    g.font = '900 54px system-ui';
    g.textAlign = 'center';
    g.fillText(text, 256, 75, 458);
    const t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    const l = new T.Sprite(new T.SpriteMaterial({ map: t, toneMapped: false }));
    l.scale.set(6, 1.32, 1);
    l.position.set(x, y, z);
    s.add(l);
    labels.push(l);
  }
  const skySphere = new T.Mesh(
    new T.SphereGeometry(128, 24, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { sky: { value: sky } },
      vertexShader:
        'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform vec3 sky;varying vec3 d;void main(){
 vec3 ray=normalize(d);float a=pow(max(dot(ray,normalize(vec3(.4,.32,-1.))),0.),28.);
 gl_FragColor=vec4(sky*(1.15-.82*smoothstep(0.,.7,ray.y))+vec3(.82,.53,.24)*a,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  s.add(skySphere);
  let zone = 0,
    level = 0,
    lastQuality = -1;
  function build(i, f, names) {
    zone = i;
    level = f;
    group = land;
    local = false;
    for (const b of Object.values(group)) b.count = 0;
    for (const l of labels) {
      s.remove(l);
      l.material.map.dispose();
      l.material.dispose();
    }
    labels.length = 0;
    let seed = 482 + i,
      rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
    const grass = grounds[i];
    cyl('#4f86c0', 0, -2, 0, 160, 0.4, 160);
    cyl('#ac7150', 0, -1.15, 0, 64, 2, 64);
    cyl(grass, 0, -0.28, 0, 65, 0.56, 65);
    for (let j = 0; j < 34; j++) {
      let a = (j * tau) / 34,
        x = sin(a) * 29,
        z = cos(a) * 29;
      if (Math.abs(x) < 5 && z < 0) continue;
      if (i === 0 || (i === 1 && j % 2) || (i === 8 && j % 2)) tree(x, z, 0.85 + rand() * 0.85, j);
      else {
        at(x, 0, z, a + Math.PI, 0.75 + rand() * 0.52);
        structure(i, j);
        local = false;
      }
      const h = 4 + rand() * 16;
      if (i < 15) {
        part('cone', i === 10 ? '#ebfcff' : '#5ba7a6', x * 1.65, h / 2 - 3, z * 1.65, 18, h, 18);
        if (j % 2 === 0) ball(white, x * 1.6, 10 + rand() * 7, z * 1.6, 16, 4, 7);
      } else ball(palette[j % 15], x * 2, rand() * 25, z * 2, 2 + rand() * 6);
    }
    for (let j = 0; j < (low ? 110 : 255); j++) {
      let x = rand() * 52 - 26,
        z = rand() * 52 - 26;
      if (Math.hypot(x, z) > 26 || Math.abs(x) < 3 || Math.abs(z + 6) < 2) continue;
      if (i < 2 || i === 8) {
        for (let k = 0; k < 3; k++)
          part('cone', '#53b94e', x + 0.11 * k, 0.15, z, 0.14, 0.38, 0.12, 0, 0, 0.45 - k * 0.45);
        if (j % 4 === 0) ball(j % 8 ? white : '#ff8793', x, 0.34, z, 0.22);
      } else part('gem', grass, x, 0.01, z, 0.38, 0.3, 0.45);
    }
    for (let j = -6; j <= 6; j++) {
      box(i < 2 ? '#f7d189' : '#acc3d8', 0, 0.003, j * 3, 4, 0.018, 2.95);
      box(i < 2 ? '#f7d189' : '#acc3d8', j * 3, 0.005, -6, 2.94, 0.018, 3);
    }
    for (let k of [-1, 1])
      for (let j = 0; j < 6; j++) {
        box('#93553d', k * (6 + j * 2.4), 0.65, -22, 0.28, 1.5, 0.3);
        for (let y of [0.42, 1.05]) box(white, k * (6 + j * 2.4), y, -22, 2.42, 0.22, 0.2);
      }
    for (let j = 0; j < 12; j++) {
      const a = (j * tau) / 12;
      at(17 * cos(a), 0, 17 * sin(a), -a);
      if (j % 3) {
        box(ink, 0, 1.6, 0, 0.13, 3.2, 0.13);
        ball('#fff394', 0, 3.3, 0, 0.58);
      } else if (i < 2) tree(17 * cos(a), 17 * sin(a), 1, j);
      local = false;
    }
    // Crusher, hatchery, gateway
    for (const [x, cl] of [
      [-7, red],
      [7, teal],
      [0, '#8158ff'],
    ]) {
      let z = x ? -7 : -21;
      cyl(ink, x, 0.1, z, 5, 0.2, 5);
      cyl(cl, x, 0.23, z, 4.7, 0.1, 4.7);
      sign(names[x < 0 ? 0 : x > 0 ? 1 : 2], x, x ? 4.9 : 6, z, cl);
      if (x === 0) {
        ring('#783eff', 0, 2, -21, 7, 7, 7);
        ring('#6cffff', 0, 2, -20.9, 5.7, 5.7, 5.7);
      } else if (x < 0) {
        box(ink, x, 1.6, z, 3.9, 2.9, 2.4);
        for (let k of [-1, 1]) {
          box(cl, x + k * 1.8, 1.85, z, 0.65, 3.3, 3);
          for (let j = 0; j < 4; j++) box(gold, x + k * 1.8, 0.65 + j * 0.68, z + 1.52, 0.52, 0.26, 0.05, 0, 0, 0.38);
        }
        box(red, x, 3.45, z, 4.5, 0.7, 3.1);
      } else {
        cyl(white, x, 0.65, z, 2.7, 0.68, 2.7);
        ball('#ffd634', x, 2.2, z, 2.2, 2.8, 2.2);
        for (let k = 0; k < 7; k++)
          ball(white, x + cos(k * 2) * 0.92, 2.12 + sin(k * 5) * 0.66, z + sin(k * 2) * 0.93, 0.38);
      }
    }
    for (let j = 0; j < f.length; j++)
      if (f[j]) {
        at(-14 - (j % 3) * 3, 0, -9 + Math.floor(j / 3) * 4, 0, 0.68);
        for (let m = 0; m < 1 + Math.floor(f[j] / 3); m++) {
          box(palette[j], 0, 1 + m * 2, 0, 3, 2, 3);
          box(ink, 0, 1 + m * 2, 1.52, 2.6, 1, 0.1);
          for (let n = -1; n <= 1; n++) box('#fff99d', n, 1 + m * 2, 1.58, 0.5, 0.65, 0.09);
        }
        local = false;
        sign(names[3 + j], -14 - (j % 3) * 3, 2.25 + Math.floor(f[j] / 3) * 1.36, -9 + Math.floor(j / 3) * 4, gold);
      }
    for (let k of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        let x = k * (3.7 + j * 1.6),
          y = 3.21 - 0.45 * Math.sin(j * 0.98);
        box(ink, x, y, -13, 1.64, 0.048, 0.042, 0, 0, k * (j - 1.5) * 0.19);
        part('cone', palette[(j + i + 3) % 15], x, y - 0.28, -13, 0.67, 0.76, 0.21, Math.PI);
      }
      cyl(ink, k * 9.35, 1.72, -13, 0.13, 3.5, 0.13);
      for (let j = 0; j < 6; j++) {
        let x = k * (3.2 + j * 0.8);
        ball(j % 2 ? '#42bd6c' : '#3f9e69', x, 0.34, -10, 1.4, 0.85, 1.12);
        ball(j % 2 ? white : gold, x, 0.77, -9.95, 0.25);
      }
    }
    for (let j = 0; j < 5; j++) cyl('#f99648', 12 + j * 1.7, 0.25 + j * 0.21, 10 + j * 1.6, 1.9, 0.5 + j * 0.42, 1.9);
    finish();
    group = moving;
  }
  function hero(x, y, z, a, t, walk, m, b, coat, vehicle, gear) {
    at(x, y, z, a);
    shade(0, 0, 1.48);
    if (vehicle) {
      box(teal, 0, 0.2, 0, 1.6, 0.27, 2.1);
      for (let k of [-1, 1]) for (let l of [-1, 1]) ball(ink, k * 0.7, 0.24, l * 0.7, 0.51);
    }
    let lift = vehicle ? 0.4 : 0;
    for (let k of [-1, 1]) {
      let swing = vehicle ? 0 : sin(t * 12) * walk * k * 0.34;
      box(ink, k * 0.205, 0.46 + lift, swing, 0.36, 0.69, 0.41, swing);
      box(gear[0] ? gold : white, k * 0.205, 0.18 + lift, swing - 0.08, 0.39, 0.32, 0.57);
      box(coat, k * 0.56, 1.19 + lift, -swing, 0.32, 0.66, 0.43, 0.18 - swing);
      ball(gear[1] ? gold : '#ffa865', k * 0.57, 0.89 + lift, -swing - 0.08, 0.36);
    }
    box(coat, 0, 1.16 + lift, 0, 0.88, 0.84, 0.57);
    box('#ffc18a', 0, 1.98 + lift, 0, 0.9, 0.86, 0.83);
    for (let k of [-1, 1]) {
      box(ink, 0.215 * k, 1.99 + lift, -0.42, 0.09, 0.17, 0.04);
      box('#583036', 0.42 * k, 2.21 + lift, 0, 0.16, 0.35, 0.89);
    }
    box('#613837', 0, 2.22 + lift, 0.38, 0.92, 0.52, 0.28);
    cyl(coat, 0, 2.48 + lift, 0, 1.24, 0.32, 1.24);
    box(coat, 0, 2.36 + lift, -0.45, 1.03, 0.1, 0.75);
    ball(white, 0, 2.67 + lift, 0, 0.15);
    if (b >= 10)
      for (let k of [-1, 1])
        cyl(palette[b % 15], k * 0.43, 1.22 + lift, 0.56, 0.18, 0.5 + 0.1 * Math.floor(b / 10), 0.18);
    const bc = palette[b % 15];
    box(ink, 0, 1.25 + lift, 0.46, 0.8, 0.92, 0.45);
    box(bc, 0, 1.26 + lift, 0.53, 0.73, 0.82, 0.47);
    box(ink, 0, 1.12 + lift, 0.78, 0.54, 0.29, 0.06);
    box(gold, 0, 1.15 + lift, 0.83, 0.22, 0.12, 0.03);
    for (let k = 0; k < b % 5; k++) box(white, -0.24 + k * 0.15, 1.53 + lift, 0.78, 0.1, 0.08, 0.05);
    if (gear[2]) ring(gold, 0, 2.95 + lift, 0, 1, 1, 1, Math.PI / 2);
    at(x + cos(a) * 1.06, y + 1.23 + lift + sin(t * (3 + (m % 4))) * 0.08, z - sin(a) * 1.06, a, 1 + m * 0.009);
    const mc = palette[m % 15];
    part('arc', mc, 0, 0, 0, 1.25, 1.25, 1.25, 0, 0, Math.PI);
    for (let k of [-1, 1]) {
      box(mc, k * 0.475, 0.23, 0, 0.3, 0.49, 0.31);
      box(k === 1 ? white : '#4a98ff', k * 0.475, 0.57, 0, 0.31, 0.24, 0.32);
    }
    for (let j = 0; j < Math.floor(m / 15); j++)
      ring(mc, 0, -0.15, 0, 0.64 + j * 0.25, 0.64 + j * 0.25, 0.64 + j * 0.25, 1.2, t + j);
    local = false;
  }
  function pet(id, x, y, z, t, tier) {
    at(x, y, z, t * 0.5, 0.85 + tier * 0.11);
    const k = id % 9,
      cl =
        tier === 1 ? gold : tier === 2 ? palette[Math.floor(t * 4) % 15] : palette[(id * 7 + Math.floor(id / 9)) % 15];
    ball(cl, 0, 0, 0, 1.16, 1, 0.99);
    ball(white, 0, -0.13, 0.24, 0.9, 0.73, 0.59);
    for (let j of [-1, 1]) {
      ball(ink, j * 0.21, 0.01, 0.51, 0.14, 0.19, 0.09);
      ball(white, j * 0.21 + 0.02, 0.06, 0.55, 0.05);
      part(['cone', 'ball', 'cyl'][k % 3], cl, j * 0.32, 0.47, 0, 0.3, k === 1 ? 0.75 : 0.45, 0.27, 0, 0, -j * 0.24);
      if (k >= 3) ball('#99ecff', j * 0.65, 0.08, 0, 0.54, 0.22, 0.54, sin(t * 9) * 0.7);
      if (k >= 6) ball(gold, j * 0.29, 0.7, 0, 0.22);
    }
    ball('#fb6484', 0, -0.11, 0.54, 0.12);
    if (tier || k >= 5) ring(gold, 0, 0.94, 0, 0.74, 0.74, 0.74, 1.57);
    local = false;
  }
  function loot(o, t) {
    let { x, z, k, fly, rare } = o,
      y = o.y ?? 0.49 + 0.105 * sin(t * 2 + o.x),
      sc = (1 - fly * 0.86) * (rare ? 1.27 : 1);
    at(x, y, z, t * (fly ? 10 : 1.15) + o.z, sc);
    if (!fly && !rare && quality < 2 && (x - cameraX) ** 2 + (z - cameraZ) ** 2 > 100) {
      if (k === 0) part('coin', gold, 0, 0, 0, 0.69, 0.14, 0.69, 1.57);
      else if (k === 1 || k === 7) part('gem', k === 1 ? '#52e7ff' : ink, 0, 0, 0, 0.81, 0.86, 0.8);
      if (k === 0 || k === 1 || k === 7) {
        local = false;
        return;
      }
    }
    let cl = rare ? '#f765ec' : palette[zone % 15];
    if (k === 0) {
      part('coin', gold, 0, 0, 0, 0.69, 0.14, 0.69, 1.57);
      part('coin', '#ffe867', 0, 0, 0, 0.51, 0.155, 0.51, 1.57);
      box('#ffad00', 0, 0, 0, 0.09, 0.32, 0.17);
    }
    if (k === 1) {
      part('gem', rare ? '#ff5eae' : '#52e7ff', 0, 0, 0, 0.8, 0.88, 0.8);
      ring(white, 0, 0, 0, 0.91, 0.91, 0.91, 1.22);
    }
    if (k === 2) {
      if (zone === 8 || zone === 16) {
        cyl(ink, 0, 0.73, 0, 0.38, 0.61, 0.38);
        box(cl, 0.46, 0.92, 0, 1.22, 0.18, 0.19);
      }
      box(cl, 0, 0, 0, 1.6, 0.59, 0.88);
      box('#bceaff', 0, 0.43, 0, 0.89, 0.4, 0.79);
      for (let j of [-1, 1]) for (let l of [-1, 1]) ball(ink, j * 0.53, -0.24, l * 0.43, 0.39);
    }
    if (k === 3) {
      box(white, 0, 0.18, 0, 2.9, 0.18, 0.5);
      ball(cl, 0, 0.24, 0, 0.54, 0.53, 2.9);
      box(cl, 0, 0.62, 1, 0.12, 0.81, 0.6);
    }
    if (k === 4) {
      box(ink, 0, 0, 0, 1.24, 0.66, 2.45);
      box(white, 0, 0.55, 0, 0.91, 0.6, 1.23);
      box(red, 0, 1, 0, 0.35, 0.41, 0.44);
    }
    if (k === 5) {
      if (zone === 19) cl = '#181026';
      if (zone === 15) cl = '#f0eafa';
      ball(cl, 0, 0.5, 0, 2.1);
      ring(gold, 0, 0.5, 0, 3.25, 3.25, 3.25, 1.3, 0, 0.23);
    }
    if (k === 6) {
      box(cl, 0, 0.85, 0, 1.2, 2.5, 1.3);
      for (let j = 0; j < 4; j++) box(white, 0, j * 0.5, 0, 1.25, 0.21, 1.33);
    }
    if (k === 7) {
      ring(cl, 0, 0, 0, 0.85, 0.85, 0.85);
      for (let j = 0; j < 6; j++)
        box(ink, 0.42 * cos(j * 1.047), 0.42 * sin(j * 1.047), 0, 0.18, 0.2, 0.19, 0, 0, j * 1.047);
    }
    if (rare) ring('#fcff7d', 0, -0.16, 0, 1.4, 1.4, 1.4, 1.57);
    local = false;
    if (!fly) shade(x, z, 0.73);
  }
  let cameraX = 0,
    cameraZ = 0;
  let quality = 0,
    ratio = 1;
  function resize(q) {
    quality = q;
    ratio = [0.54, 0.72, 0.94, 1.18, 1.6][q];
    r.setPixelRatio(Math.min(devicePixelRatio, ratio));
    r.setSize(innerWidth, innerHeight, false);
    c.aspect = innerWidth / innerHeight;
    c.updateProjectionMatrix();
    r.shadowMap.enabled = q >= 3;
  }
  addEventListener('resize', () => resize(quality));
  function draw(g) {
    const { x, z, y, a, t, walk, yaw, zoom, pitch, state: p, items, peers, particles } = g;
    cameraX = x;
    cameraZ = z;
    if (lastQuality !== g.q) {
      resize(g.q);
      lastQuality = g.q;
    }
    const night = zone >= 15 ? 0.88 : Math.max(0, -cos(t * 0.025)) * 0.8;
    sky.set(zone > 14 ? '#3b306c' : zone === 11 ? '#ffae7c' : '#74d9ff').lerp(color.set('#171544'), night);
    s.fog.color.copy(sky);
    sun.intensity = 2.45 - night * 1.75;
    amb.intensity = 1.44 - night * 0.69;
    for (const b of Object.values(moving)) b.count = 0;
    hero(x, y, z, a, t, walk, p.m, p.b, p.coat, p.ride, p.gear);
    for (let v of peers.values()) if (v.zone === zone) hero(v.x, v.y, v.z, v.a, t, 1, 1, 2, teal, false, []);
    p.team.forEach((id, j) =>
      pet(
        id,
        x + cos(t + (j * tau) / p.team.length) * 1.98,
        1.2 + 0.3 * sin(t * 3 + j),
        z + sin(t + (j * tau) / p.team.length) * 1.98,
        t,
        p.pets[id].tier,
      ),
    );
    const fx = Math.sin(yaw),
      fz = Math.cos(yaw);
    for (const o of items)
      if (o.active) {
        const dx = o.x - x,
          dz = o.z - z,
          depth = zoom - dx * fx - dz * fz;
        if (
          o.fly ||
          (depth > 0 &&
            Math.abs(dx * fz - dz * fx) < 4 + depth * c.aspect * 0.62 &&
            dx * dx + dz * dz < (quality < 2 ? 480 : 1480))
        )
          loot(o, t);
      }
    for (let j = 0; j < Math.min(particles.length, quality < 2 ? 32 : 120); j++) {
      const o = particles[j];
      part('gem', o.cl, o.x, o.y, o.z, o.life * 0.28);
    }
    for (let j = 0; j < 2 + Math.floor(p.m / 20); j++) {
      let size = g.range * 2 * (0.68 + 0.32 * ((t * (0.55 + p.m * 0.006) + j * 0.5) % 1));
      part('wave', j ? '#fffacc' : palette[p.m % 15], x, 0.06, z, size, size, 1, -Math.PI / 2);
    }
    for (let j = 0; j < 10; j++) {
      let a = t * 1.2 + j * 0.628;
      ball('#fffba7', sin(a) * 2.6, 2.2 + cos(a) * 2.6, -20.9, 0.18);
    }
    if (g.crush > 0) {
      box(gold, -7, 0.67, -5.6, 1.7, 0.93 * (1 - g.crush) + 0.04, 0.54);
    }
    if (p.factory[4]) {
      const x0 = x + Math.cos(t) * 2.7,
        z0 = z + Math.sin(t) * 2.7;
      box(ink, x0, 0.6, z0, 1, 1, 1);
      ball('#00ffff', x0, 0.8, z0 + 0.5, 0.5, 0.17, 0.12);
      shade(x0, z0, 1);
    }
    box('#a0bbdb', -7, 2.45 - g.crush * 1.4, -5.61, 3, 0.58, 0.39);
    for (const b of g.beacons || []) {
      ring('#00dfff', b.x, 1.7, b.z, 3.8, 3.8, 3.8, 0, Math.atan2(b.x, b.z));
      part('gem', '#fff990', b.x, 1.65 + 0.28 * sin(t * 3), b.z, 0.82, 1.25, 0.82, 0, t);
      shade(b.x, b.z, 2.8);
    }
    if (g.vault) {
      at(-13, 0, 13, t * 0.15);
      box(ink, 0, 1, 0, 2, 2, 2);
      box('#774aff', 0, 1, 0, 2.13, 1.62, 2.13);
      ring(gold, 0, 1, 1.1, 1.2, 1.2, 1.2, 0, 0, t);
      part('gem', '#7affff', 0, 2.7 + 0.2 * sin(t * 3), 0, 0.89, 1.45, 0.89);
      local = false;
    }
    if (g.treasure) {
      box(gold, 18.8, 2, 16.4, 1.58, 1, 1);
      box(red, 18.8, 2.24, 16.4, 1.67, 0.21, 1.05);
      ring(white, 18.8, 3.35, 16.4, 1, 1, 1, 0, t);
    }
    if (g.boss && g.event === 3) loot({ ...g.boss, k: 2, fly: 0, rare: true }, t);
    else if (g.boss && g.event === 5) loot({ ...g.boss, k: 5, fly: 0, rare: true }, t);
    else if (g.boss) {
      at(g.boss.x, 1.7, g.boss.z, t * 0.4);
      box(ink, 0, 0, 0, 2, 2, 2);
      box(red, 0, 0.3, 1.05, 1.6, 0.4, 0.1);
      for (let k of [-1, 1]) ball(gold, k * 1.33, 0, 0, 0.86);
      local = false;
    }
    finish();
    let d = zoom * (c.aspect < 0.9 ? 1.41 : 1);
    c.position.set(
      x + sin(yaw) * d * cos(pitch),
      1.1 + y * 0.5 + d * sin(pitch) + g.crush * 0.14,
      z + cos(yaw) * d * cos(pitch),
    );
    c.lookAt(x, 1.22 + y * 0.55, z);
    skySphere.position.copy(c.position);
    r.render(s, c);
  }
  return {
    build,
    draw,
    project(v) {
      const p = new T.Vector3(v.x, v.y + 3, v.z).project(c);
      return p.z < 1 && p.z > 0 ? [((1 + p.x) * innerWidth) / 2, ((1 - p.y) * innerHeight) / 2] : null;
    },
  };
}
