import { create, palette } from './scene.js?v=2';
import {
  areas,
  families,
  ranks,
  odds,
  petName,
  mag,
  bag,
  events,
  plants,
  automations,
  skillNames,
  typical,
  scale,
  cost,
  packCost,
  unlock,
  eggCost,
  fmt,
  restore,
  persist,
  key,
} from './data.js?v=2';
const $ = (s) => document.querySelector(s),
  cfg = window.KRYZE_C,
  mobile = cfg.cihaz === 'mobil',
  canvas = $('#world'),
  dlg = $('#panel'),
  main = $('main'),
  notice = $('#notice');
document.body.classList.toggle('mobile', mobile);
const p = await restore(),
  tr = (s) => s.split('|')[p.lang] || s.split('|')[0],
  min = Math.min,
  max = Math.max,
  rand = Math.random,
  dist = (x, z) => Math.hypot(g.x - x, g.z - z);
let frozen = false,
  page = '',
  timer,
  online,
  combo = 0,
  comboTime = 0,
  shown = p.coins,
  run = 0,
  ability = 0,
  race = 0,
  current = -1,
  autoTime = 0,
  gate = true,
  high = 0,
  boost = 0,
  pressed = {},
  flying = 0;
const relics = [
  'Park jetonu|Park token',
  'Jant|Wheel',
  'Çark|Gear',
  'Kristal|Crystal',
  'Dişli|Cog',
  'Gökdelen|Tower',
  'Gemi|Ship',
  'Uçak|Plane',
  'Zırhlı|Armor',
  'Sikke|Doubloon',
  'Buz taşı|Ice shard',
  'Çekirdek|Core',
  'Külçe|Ingot',
  'Neon kule|Neon spire',
  'Plazma|Plasma',
  'Uydu|Satellite',
  'Gezgin|Rover',
  'Mekik|Shuttle',
  'Gezegen|Planet',
  'Tekillik|Singularity',
];
p.relics ??= areas.map(() => 0);
p.masters ??= areas.map(() => 0);
p.rooms ??= {};
p.scrap ??= 0;
p.charge ??= 0;
p.beacons ??= 0;
const required = () =>
  Math.round(
    (40 + p.open * 28 + p.open ** 2 * 5) / (1 + Math.min(2, p.rb * 0.12 + p.super * 0.25 + p.prestige * 0.45)),
  );
function charge(n) {
  if (p.zone !== p.open || p.charge >= required()) return;
  p.charge = min(required(), p.charge + n);
  if (p.charge === required()) {
    beep(1210, 0.35);
    toast(guide());
  }
}
function beacons() {
  g.beacons = [];
  if (p.zone !== p.open) return;
  for (let k = 0; k < 3; k++) {
    if (p.beacons & (1 << k)) continue;
    const a = k * 2.094 + p.zone * 1.61,
      x = 19 * Math.cos(a),
      z = 19 * Math.sin(a);
    if (dist(x, z) < 2.1) {
      p.beacons |= 1 << k;
      charge(Math.ceil(required() * 0.15));
      p.gems += 3;
      burst(x, z, '#57ffff');
      beep(860, 0.32);
      toast(tr('Enerji halkası|Power ring') + '  +15%  +3 ◆');
      save();
    } else g.beacons.push({ x, z });
  }
}
function guide() {
  if (p.zone !== p.open) return tr('Harita → |Map → ') + tr(areas[p.open]);
  const next = p.open + 1;
  if (p.charge < required())
    return (
      tr('Enerji|Energy') +
      ' ' +
      p.charge +
      '/' +
      required() +
      ' · ' +
      (g.beacons?.length ? tr('Mavi halkalar +15%|Blue rings +15%') : tr('Metal topla|Collect metal'))
    );
  if (next === 20) return 'Prestige →';
  if (p.m < 3 * next - 1) return tr('Mağaza → |Shop → ') + mag(p.m + 1) + ' · ' + fmt(cost(p.m)) + ' ●';
  return tr('Harita → |Map → ') + tr(areas[next]) + ' · ' + fmt(unlock(next)) + ' ●';
}

p.hotel ??= 0;
const season = Math.floor(dayNumber() / 28);
function dayNumber() {
  return Math.floor(Date.now() / 86400000);
}
if (p.season !== season) {
  p.season = season;
  p.score = 0;
  p.pass = 0;
}
const g = {
  state: p,
  x: 0,
  y: 0,
  z: 6,
  a: 0,
  yaw: 0,
  zoom: 10,
  pitch: 0.42,
  t: 0,
  walk: 0,
  range: 3.8,
  particles: [],
  items: [],
  peers: new Map(),
  q: mobile ? 1 : cfg.guc + 1,
  crush: 0,
};
const game = create(canvas, mobile || !cfg.guc);
const live = document.createElement('button');
live.id = 'live';
live.onclick = () => show('event');
$('#hud').append(live);
function toast(s, d = 2350) {
  (dlg.open ? dlg : $('#hud')).append(notice);
  notice.textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => (notice.textContent = ''), d);
}
function save() {
  if (frozen) return;
  try {
    persist(p);
  } catch {
    toast(tr('Kayıt başarısız|Save failed'));
  }
}
window.addEventListener('storage', (e) => {
  if (e.key === key || e.key === 'kryze-uid') {
    frozen = true;
    online?.cik();
    document.body.replaceChildren();
    let msg = el(
      'a',
      tr('Kayıt başka sekmede değişti. Kryze’ye dön.|Save changed in another tab. Return to Kryze.'),
      document.body,
    );
    msg.href = '/';
  }
});
let audio, wind;
const music = new Audio();
music.loop = true;
function soundtrack() {
  let n = p.zone < 4 ? 0 : p.zone < 14 ? 1 : 2;
  if (music.dataset.n != n) {
    music.src = './' + n + '.mp3';
    music.dataset.n = n;
  }
  music.volume = p.volume[0];
  music.playbackRate = 0.93 + (p.zone % 5) * 0.038;
  if (audio) music.play().catch(() => {});
}
function start() {
  if (!audio) {
    audio = new AudioContext();
    const buf = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate),
      samples = buf.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = rand() - 0.5;
    const src = audio.createBufferSource(),
      filter = audio.createBiquadFilter();
    src.buffer = buf;
    src.loop = true;
    filter.frequency.value = 480;
    wind = audio.createGain();
    wind.gain.value = p.volume[2] * 0.18;
    src.connect(filter).connect(wind).connect(audio.destination);
    src.start();
    soundtrack();
  }
  if (audio.state === 'suspended') audio.resume();
}
addEventListener('pointerdown', start);
addEventListener('keydown', start);
let lastSound = -1;
function beep(f = 720, d = 0.11) {
  if (!audio || !p.volume[1] || (d < 0.15 && g.t - lastSound < 0.06)) return;
  lastSound = g.t;
  const o = audio.createOscillator(),
    a = audio.createGain(),
    t = audio.currentTime;
  o.type = f < 180 ? 'triangle' : 'sine';
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * (f < 180 ? 0.45 : 1.52), t + d);
  a.gain.setValueAtTime(p.volume[1] * 0.15, t);
  a.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(a).connect(audio.destination);
  o.start();
  o.stop(t + d);
}
const cap = () => 10 + p.b * 5 + Math.floor(p.b * p.b * 0.09) + p.factory[3] * 5,
  quality = () => (p.quality === 5 ? g.q : p.quality);
function power(id) {
  let o = p.pets[id];
  return o
    ? (1 + Math.floor(id / 9) * 0.35 + (id % 9) * 0.5) * (1 + o.tier * 0.5 + Math.floor(Math.sqrt(o.xp / 30)) * 0.025)
    : 0;
}
const petScore = () => p.team.reduce((s, i) => s + power(i), 0);
const mult = () =>
  (1 + p.m * 0.09) *
  (1 + 0.17 * petScore()) *
  (1 + p.rb * 0.45 + p.super + p.prestige * 3) *
  (1 + 0.14 * p.skills[1]) *
  (1 + p.factory[0] * 0.08) *
  (1 + p.masters.reduce((a, b) => a + b, 0) * 0.02);
function income() {
  return (
    p.factory.reduce((s, v, i) => s + v * (i + 1), 0) *
    scale(p.open) *
    0.055 *
    (1 + p.skills[3] * 0.2) *
    (1 + p.super) *
    (1 + p.hotel * 0.12)
  );
}
function mastery(i) {
  return 30 + 20 * (i + 1) * (1 + p.masters[i]) ** 2;
}
function roomCode(i) {
  return Array.from({ length: 4 }, (_, n) => (i * 7 + n * n + 3 * n + Math.floor(i / (n + 1))) % 3);
}
let puzzle = [];
function vault() {
  const z = p.zone,
    code = roomCode(z);
  card(
    tr('Manyetik kasa|Magnetic vault'),
    tr('Diziyi tekrarla|Repeat the pattern') + ' · ' + code.map((n) => ['▲', '◆', '●'][n]).join(' '),
  );
  const row = card(tr('Şifre|Code'), puzzle.map((n) => ['▲', '◆', '●'][n]).join(' ') || '—');
  for (let i = 0; i < 3; i++)
    button(
      ['▲', '◆', '●'][i],
      () => {
        if (i !== code[puzzle.length]) {
          puzzle = [];
          beep(100, 0.2);
          toast(tr('Tekrar dene|Try again'));
          return;
        }
        puzzle.push(i);
        if (puzzle.length === 4) {
          p.rooms[z] = 1;
          charge(Math.ceil(required() * 0.25));
          puzzle = [];
          close();
          burst(g.x, g.z);
          p.tokens += 2;
          p.gems += 20;
          toast('+20 ◆  +2 ⬡');
          beep(1260, 0.42);
        }
      },
      row,
    );
}

function add(n) {
  p.coins = min(1e100, p.coins + n);
}
function burst(x, z, cl = '#ffdf35', n = 16) {
  for (let i = 0; i < n && g.particles.length < 120; i++)
    g.particles.push({
      x,
      z,
      y: 1,
      cl,
      life: 0.5 + rand() * 0.65,
      dx: rand() * 6 - 3,
      dz: rand() * 6 - 3,
      v: rand() * 6 + 2,
    });
}
function pop(s) {
  let b = document.createElement('span');
  b.className = 'burst';
  b.textContent = s;
  b.style.left = 39 + rand() * 15 + '%';
  b.style.top = '42%';
  $('#hud').append(b);
  setTimeout(() => b.remove(), 860);
}
function salePrice() {
  return Math.round(p.value * (1 + p.factory[5] * 0.07 + p.factory[6] * 0.09));
}
function sell() {
  if (!p.count) {
    toast(tr('Metale yaklaş|Walk up to metal'));
    return;
  }
  const n = salePrice();
  add(n);
  p.scrap += Math.floor(p.count / 5);
  p.value = p.count = 0;
  p.sales++;
  p.records['d' + day()] = (p.records['d' + day()] || 0) + 1;
  p.gems += p.sales % 3 === 0 ? 3 : 1;
  g.crush = 1;
  burst(g.x, g.z, undefined, 32);
  burst(-7, -6);
  beep(124, 0.22);
  setTimeout(() => beep(920, 0.3), 130);
  pop('+' + fmt(n));
  save();
}
function spawn(o, j = -1) {
  let a = rand() * 6.28,
    d = 25 * Math.sqrt(rand());
  let k = rand() < 0.55 ? typical[p.zone] : rand() < 0.44 ? 1 : rand() < 0.5 ? 7 : 0;
  Object.assign(o, {
    active: true,
    fly: 0,
    y: null,
    x: Math.sin(a) * d,
    z: Math.cos(a) * d,
    k,
    rare: rand() < 0.03 + 0.001 * p.m + 0.009 * p.skills[2] + p.team.filter((i) => i % 9 === 4).length * 0.03,
  });
  if (j >= 0 && j < 10 && !p.sales)
    Object.assign(o, {
      x: Math.sin(j * 2.4) * (1.7 + j * 0.17),
      z: 6 + Math.cos(j * 2.4) * (1.7 + j * 0.17),
      k: j === 6 ? 1 : 0,
      rare: false,
    });
}
function rebuild() {
  game.build(p.zone, p.factory, [
    tr('SAT|SELL'),
    tr('YUMURTA|EGGS'),
    p.zone === 19 ? 'PRESTIGE' : tr('GEÇİT|PORTAL'),
    ...plants.map(tr),
  ]);
  $('#place').textContent = p.zone + 1 + ' · ' + tr(areas[p.zone]);
  soundtrack();
}
function travel(i) {
  if (!Number.isInteger(i) || i < 0 || i > p.open) return;
  if (i === p.zone && g.items.length && page === 'map') {
    close();
    return;
  }
  p.zone = i;
  g.locked = false;
  g.x = 0;
  g.z = 6;
  g.y = g.yaw = g.a = high = 0;
  g.zoom = p.zoom || 10;
  g.pitch = 0.42;
  g.boss = null;
  g.particles.length = 0;
  gate = true;
  flying = 0;
  g.items = Array.from({ length: 175 }, (_, j) => {
    const o = {};
    spawn(o, j);
    return o;
  });
  rebuild();
  close();
  burst(0, 6, '#79eaff', 32);
  beep(520, 0.4);
  save();
}
function best() {
  p.team = Object.keys(p.pets)
    .map(Number)
    .sort((a, b) => power(b) - power(a))
    .slice(0, p.slots);
}
function merge(id) {
  const v = p.pets[id];
  if (v && !v.lock && v.n >= 3 && v.tier < 4) {
    v.n -= 2;
    v.tier++;
    beep(1240, 0.3);
  }
}
function pay(currency, n) {
  if (!Number.isFinite(n) || n < 0 || p[currency] < n) {
    toast(tr('Eksik|Need') + ' ' + fmt(n - p[currency]) + ' ' + currency);
    return false;
  }
  p[currency] -= n;
  return true;
}
function hatch(n, automatic = false) {
  let names = [];
  for (let j = 0; j < n; j++) {
    if (p.coins < eggCost(p.zone)) break;
    let roll = rand() * 100,
      k = 0;
    while (k < 8 && roll >= odds[k]) roll -= odds[k++];
    if (p.pity >= 19) k = max(3, k);
    let id = p.zone * 9 + k,
      v = p.pets[id];
    if (!v && Object.keys(p.pets).length >= p.space) {
      toast(tr('Pet alanını genişlet|Expand pet storage'));
      break;
    }
    p.coins -= eggCost(p.zone);
    p.hatches++;
    p.pity = k >= 3 ? 0 : p.pity + 1;
    p.seen[id] = 1;
    if (k === 0 && p.auto[6] && !v?.lock) {
      p.gems++;
      names.push('+1 ◆');
      continue;
    }
    if (!v) v = p.pets[id] = { n: 0, tier: 0, xp: 0 };
    v.n++;
    if (p.auto[5]) merge(id);
    if (!p.team.includes(id) && p.team.length < p.slots) p.team.push(id);
    names.push(petName(id) + ' · ' + ranks[k]);
    if (k >= 3) burst(g.x, g.z, '#ff6ef4', 44);
  }
  if (!names.length) {
    if (!automatic) toast(tr('Yumurta bedeli|Egg cost') + ' ' + fmt(eggCost(p.zone)));
    return;
  }
  if (p.auto[4]) best();
  save();
  beep(380, 0.23);
  if (!automatic) {
    main.replaceChildren();
    let b = document.createElement('div');
    b.className = 'egg';
    main.append(b);
    setTimeout(() => {
      if (page === 'pets') {
        show('pets');
        toast(names.join(' / '), 3800);
        beep(1130, 0.42);
      }
    }, 650);
  }
}
const day = () => Math.floor(Date.now() / 86400000),
  period = () => Math.floor(day() / 7);
function quests() {
  let a = p.zone;
  return [
    ['d' + day(), tr('Günlük satış|Daily sales'), p.records['d' + day()] || 0, 6, 12],
    ['w' + period(), tr('Haftalık metal|Weekly metal'), p.records['w' + period()] || 0, 900, 80],
    ['z' + a, tr(areas[a]), p.progress[a], 40 + a * 18, 10 + a * 3],
    ...[10, 100, 500, 2500, 10000, 50000, 200000].map((v) => [
      't' + v,
      tr('Metal ustası|Metal master'),
      p.total,
      v,
      Math.ceil(Math.sqrt(v)),
    ]),
    ...[1, 9, 30, 90, 180].map((v) => ['c' + v, tr('Koleksiyon|Collection'), Object.keys(p.seen).length, v, 5 * v]),
    ...[1, 5, 10, 20].map((v) => ['m' + v, tr('Kâşif|Explorer'), p.open + 1, v, v * 4]),
  ];
}
function claim(q) {
  let [id, , v, t, reward] = q;
  if (!p.quests[id] && v >= t) {
    p.quests[id] = 1;
    p.gems += reward;
    beep(1210, 0.26);
  }
}
const labels = [
  'Mağaza|Shop',
  'Petler|Pets',
  'Harita|Map',
  'Menü|Menu',
  'Sat|Sell',
  'Darbe|Pulse',
  'Zıpla|Jump',
  'Fabrika|Factory',
  'Görevler|Quests',
  'Koleksiyon|Collection',
  'Yeniden doğ|Rebirth',
  'Otomasyon|Automation',
  'Ayarlar|Settings',
  'Sıralama|Leaderboard',
  'Etkinlik|Event',
  'Envanter|Inventory',
  'Gizli kasa|Secret vault',
];
const keys = [
  'shop',
  'pets',
  'map',
  'menu',
  'sell',
  'pulse',
  'jump',
  'plant',
  'quest',
  'book',
  'rb',
  'auto',
  'settings',
  'board',
  'event',
  'inv',
  'vault',
];
const paths = [
  'M3 10v11h18V10M2 10l3-7h14l3 7H2M9 21v-7h6v7',
  'M5 17Q12 4 19 17Q22 22 12 20Q2 22 5 17M5 8v1M10 4v2M15 4v2M20 8v1',
  'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15',
  'M4 5h16M4 12h16M4 19h16',
  'M4 7h16v13H4zM6 7l11-4 2 4M20 11h-6v5h6',
  'M14 2L4 14h7l-1 8 10-13h-7Z',
  'M4 12l8-8 8 8M12 4v17',
];
function controls() {
  for (const [selector, ids] of [
    ['aside', [0, 1, 2, 3]],
    ['#actions', [5, 4, 6]],
  ]) {
    $(selector).replaceChildren();
    for (let i of ids) {
      let el = document.createElement('button');
      el.id = keys[i];
      el.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + paths[i] + '"/></svg><span>' + tr(labels[i]) + '</span>';
      el.onclick = () => action(keys[i]);
      $(selector).append(el);
    }
  }
}
function close() {
  page = '';
  release();
  dlg.close();
  $('#hud').append(notice);
  notice.textContent = '';
}
$('#close').onclick = close;
dlg.oncancel = close;
function action(k) {
  if (k === 'sell') {
    sell();
    return;
  }
  if (k === 'jump') {
    if (g.y <= ground + 0.01) high = p.zone >= 15 ? 9 : 7;
    return;
  }
  if (k === 'pulse') {
    if (ability <= 0) {
      ability = 9;
      boost = 1.8;
      beep(182, 0.5);
      burst(g.x, g.z, '#74ffff', 35);
    }
    return;
  }
  show(k);
}
function el(tag, text, parent = main) {
  let b = document.createElement(tag);
  b.textContent = text;
  parent.append(b);
  return b;
}
function button(text, fn, parent = main, gold = false) {
  let b = el('button', text, parent);
  if (gold) b.className = 'gold';
  b.onclick = () => {
    beep(590);
    let old = page;
    fn();
    save();
    if (page && page === old && main.contains(b)) show(old, true);
  };
  return b;
}
function card(title, info = '') {
  let row = el('article', ''),
    s = el('span', title, row);
  if (info) el('small', info, s);
  return row;
}
function buy(title, info, price, fn, c = 'coins') {
  let row = card(title, info);
  button(
    fmt(price) + { coins: ' ●', stars: ' ★', tokens: ' ⬡', gems: ' ◆', scrap: ' ▤' }[c],
    () => {
      if (pay(c, price)) {
        fn();
        beep(1040, 0.22);
        burst(g.x, g.z);
      }
    },
    row,
    true,
  );
}
function show(k, retain = false) {
  if (!retain) notice.textContent = '';
  const scroll = retain ? main.scrollTop : 0;
  page = k;
  pressed = {};
  main.replaceChildren();
  $('h2').textContent = tr(labels[keys.indexOf(k)]) + '  ·  ' + fmt(p.coins) + ' ●  ' + fmt(p.gems) + ' ◆';
  if (!dlg.open) {
    release();
    dlg.showModal();
  }
  if (k === 'vault') vault();
  if (k === 'menu') {
    card(
      'Magnet Madness',
      mobile
        ? tr('Soldan yürü, sahneyi sürükleyerek etrafına bak.|Steer on the left, drag to look around.')
        : tr('WASD • Hareket · Fareyi sürükle • Kamera · B • Mağaza|WASD • Move · Drag • Orbit · B • Shop'),
    );
    for (const i of [8, 7, 14, 11, 10, 15, 9, 13, 12]) button(tr(labels[i]), () => show(keys[i]));
    el('a', 'Kryze').href = '/';
  }
  if (k === 'shop') {
    const hint = card(
      tr('Mıknatıs atölyesi|Magnet workshop'),
      tr('Güç arttıkça daha uzağa erişir ve daha hızlı toplarsın.|More power increases range and pull speed.'),
    );
    hint.style.borderLeft = '9px solid ' + palette[p.m % 15];
    card(
      mag(p.m) + '  ·  ' + bag(p.b),
      tr('Güç|Power') + ' ' + (p.m + 1) + ' · ' + mult().toFixed(2) + '× · ' + g.range.toFixed(1) + ' m',
    );
    if (p.m < 59)
      buy(mag(p.m + 1), tr('Mıknatıs|Magnet') + ' ' + (p.m + 2) + '/60 · +0.32 m · +9%', cost(p.m), () => {
        p.m++;
        if (p.m === 1) toast(tr('Yeni hedef: ilk yumurta|Next: first egg'));
      });
    if (p.b < 49) buy(bag(p.b + 1), tr('Çanta|Bag') + ' ' + (p.b + 2) + '/50 · +5', packCost(p.b), () => p.b++);
    ['Bot|Boots', 'Eldiven|Gloves', 'Hale|Halo'].forEach((name, i) => {
      if (!p.gear[i])
        buy(
          tr(name),
          ['+25% ' + tr('Hız|Speed'), '+10% ' + tr('Kritik|Critical'), '+1 m'][i],
          10 + i * 6,
          () => (p.gear[i] = 1),
          'gems',
        );
    });
    if (!p.car) buy('Hoverboard', '+55%', 500, () => (p.car = p.ride = true));
    button(tr(labels[15]), () => show('inv'));
    button(tr(labels[1]), () => show('pets'));
  }
  if (k === 'inv') {
    card(mag(p.m) + ' · ' + bag(p.b), p.count + '/' + cap() + ' · ' + fmt(p.value) + ' ●');
    if (p.car) button('Hoverboard ' + (p.ride ? '✓' : '—'), () => (p.ride = !p.ride));
    let row = card(tr('Kıyafet|Outfit'));
    for (let cl of palette.slice(0, 9)) {
      let b = button(p.coat === cl ? '✓' : '○', () => (p.coat = cl), row);
      b.style.background = cl;
    }
    for (let i = 0; i <= p.m; i++) card(mag(i), 'Lv ' + (i + 1));
  }
  if (k === 'pets') {
    let row = card(
      tr(areas[p.zone]) + ' · ' + fmt(eggCost(p.zone)) + ' ●',
      tr('Epik garanti|Epic guarantee') + ' ' + p.pity + '/20',
    );
    for (let n of [1, 3, 8]) button('×' + n, () => hatch(n), row, n === 1).disabled = p.coins < eggCost(p.zone) * n;
    card(tr('Olasılıklar|Chances'), odds.map((v, i) => ranks[i] + ' ' + v + '%').join(' · '));
    button(tr('En iyileri tak|Equip best') + ' ' + p.team.length + '/' + p.slots, best);
    const ids = Object.keys(p.pets)
      .map(Number)
      .sort((a, b) => power(b) - power(a));
    for (let i of ids) {
      let o = p.pets[i],
        row = card(
          (o.name || petName(i)) + ' ×' + o.n,
          [
            ranks[i % 9],
            ['', 'Golden', 'Rainbow', 'Shiny', 'Evolved'][o.tier],
            'Lv ' + (1 + Math.floor(Math.sqrt(o.xp / 30))),
            power(i).toFixed(2),
          ].join(' · '),
        );
      const badge = el('i', '', row);
      badge.className = 'petIcon';
      badge.style.background = palette[(i * 7 + Math.floor(i / 9)) % 15];
      row.prepend(badge);
      button(
        p.team.includes(i) ? '✓' : '+',
        () => {
          if (p.team.includes(i)) p.team = p.team.filter((v) => v !== i);
          else if (p.team.length < p.slots) p.team.push(i);
          else toast(tr('Önce bir pet çıkar|Unequip a pet first'));
        },
        row,
      );
      button(o.lock ? '◆' : '◇', () => (o.lock = !o.lock), row).title = tr('Kilitle|Lock');
      button(
        'Aa',
        () => {
          let n = prompt(tr('Ad|Name'), o.name || petName(i));
          if (n) o.name = n.slice(0, 20);
        },
        row,
      );
      if (!o.lock && o.n >= 3 && o.tier < 4) button(tr('Birleştir|Merge'), () => merge(i), row, true);
    }
    if (p.slots < 8) buy(tr('Takım|Team'), '+1', 15 * p.slots, () => p.slots++, 'gems');
    if (p.space < 180)
      buy(
        tr('Depo|Storage'),
        ids.length + '/' + p.space + ' → +24',
        16,
        () => (p.space = min(180, p.space + 24)),
        'gems',
      );
  }
  if (k === 'map') {
    card(
      tr('Geçit enerjisi|Portal power') + ' · ' + p.charge + '/' + required(),
      tr(
        'En son bölgede metal topla. Mavi halkalardan geç (+%15), kasayı çöz veya sandığı bul (+%25).|Collect metal in the latest area. Walk through blue rings (+15%), crack the vault or find a chest (+25%).',
      ),
    );
    areas.forEach((name, i) => {
      let row = card(
        i + 1 + '. ' + tr(name),
        tr('Metal|Metal') +
          ' ' +
          fmt(p.progress[i]) +
          ' · ' +
          tr('Kasa|Vault') +
          ' ' +
          (p.rooms[i] ? '✓' : '?') +
          ' · ' +
          tr('Sandık|Chest') +
          ' ' +
          (p.treasure[i] ? '✓' : '?'),
      );
      if (i <= p.open) button(i === p.zone ? '✓' : '→', () => travel(i), row);
      else if (i === p.open + 1) {
        let b = button(
          fmt(unlock(i)) + ' ●',
          () => {
            if (p.charge < required()) return toast(guide());
            if (p.m < 3 * i - 1) return toast(tr('Gerekli|Required') + ' · ' + mag(3 * i - 1));
            if (pay('coins', unlock(i))) {
              p.charge = p.beacons = 0;
              p.open = i;
              travel(i);
            }
          },
          row,
          true,
        );
        el(
          'small',
          mag(i * 3 - 1) + (p.m >= 3 * i - 1 ? ' ✓' : '') + ' · ' + Math.floor((100 * p.charge) / required()) + '%',
          row,
        );
      }
    });
  }
  if (k === 'book') {
    card(
      Object.keys(p.seen).length + '/180',
      tr('Her bölgenin kendine özgü yumurtası var.|Each region has its own egg.'),
    );
    areas.forEach((v, i) =>
      card(
        tr(v),
        ranks.map((_, j) => (p.seen[i * 9 + j] ? '✓ ' + petName(i * 9 + j) : '· ' + petName(i * 9 + j))).join(' '),
      ),
    );
  }
  if (k === 'auto')
    automations.forEach((n, i) => {
      if (i in p.auto) button(tr(n) + (p.auto[i] ? ' ✓' : ' —'), () => (p.auto[i] = !p.auto[i]), main, p.auto[i]);
      else
        buy(
          tr(n),
          i === 6 ? tr('Kilitliler korunur|Locked pets are kept') : '',
          6 + i * 4,
          () => (p.auto[i] = true),
          'gems',
        );
    });
  if (k === 'plant') {
    card(
      tr('Hurda|Scrap') + ' ' + p.scrap,
      tr('Her satışta metalin %20’si üretime ayrılır.|20% scrap recovered from each sale.'),
    );
    if (p.factory[6])
      button(tr('Erit • 25 hurda → 5 ◆|Smelt • 25 scrap → 5 ◆'), () => {
        if (pay('scrap', 25)) p.gems += 5;
      });
    if (p.factory[7])
      button(tr('Araç üret • 100 hurda → 12 ★|Build vehicle • 100 scrap → 12 ★'), () => {
        if (pay('scrap', 100)) p.stars += 12;
      });
    if (p.factory[8] && p.hotel < 20)
      buy(tr('Otel odaları|Hotel rooms') + ' ' + p.hotel, '+12%', 20 * (p.hotel + 1), () => p.hotel++, 'scrap');

    card(fmt(income()) + ' ● / s', tr('Çevrimdışı üretim %20, en fazla 4 saat|Offline 20%, up to 4 hours'));
    plants.forEach((n, i) => {
      let l = p.factory[i];
      if (l >= 10) return card(tr(n), 'MAX');
      buy(
        tr(n) + ' ' + l + '/10',
        tr('Üretim|Production') + ' +' + ((i + 1) * scale(p.open) * 0.055).toFixed(1) + '/s',
        Math.floor(135 * 2.5 ** i * 2 ** l),
        () => {
          p.factory[i]++;
          rebuild();
        },
      );
    });
  }
  if (k === 'quest') {
    const z = p.zone,
      m = p.masters[z];
    let r = card(
      tr(relics[z]) + ' · ' + tr('Ustalık|Mastery') + ' ' + m + '/10',
      fmt(p.relics[z]) +
        '/' +
        fmt(mastery(z)) +
        ' · ' +
        tr('Her seviye kalıcı +%2 kazanç|Each level adds 2% permanent income'),
    );
    if (m < 10)
      button(
        '+1 ⬡',
        () => {
          if (p.relics[z] >= mastery(z)) {
            p.relics[z] -= mastery(z);
            p.masters[z]++;
            p.tokens++;
          }
        },
        r,
        true,
      ).disabled = p.relics[z] < mastery(z);
  }
  if (k === 'quest')
    for (let q of quests()) {
      let [id, title, val, target, reward] = q,
        row = card(title, fmt(val) + '/' + fmt(target));
      if (p.quests[id]) el('b', '✓', row);
      else button('+' + reward + ' ◆', () => claim(q), row, true).disabled = val < target;
    }
  if (k === 'rb') {
    if (p.open === 19 && p.charge < required()) card('Prestige', guide());
    card(
      'Rebirth ' + p.rb + ' · ' + p.tokens + ' ⬡',
      tr(
        'Para, mıknatıs, çanta, fabrika ve harita sıfırlanır. Petler ve kalıcı bonuslar sende kalır.|Resets coins, magnet, bag, factory and map. Keep pets and permanent boosts.',
      ),
    );
    for (let [name, l, field, bonus] of [
      ['Rebirth', 5, 'rb', 4],
      ['Super Rebirth', 12, 'super', 14],
      ['Prestige', 19, 'prestige', 32],
    ])
      button(name + ' · ' + tr(areas[l]) + ' +' + bonus + ' ⬡', () => {
        if (confirm(name + '?')) {
          p[field]++;
          p.tokens += bonus;
          p.coins = p.count = p.value = p.m = p.b = p.open = 0;
          p.charge = p.beacons = 0;
          p.factory.fill(0);
          p.hotel = 0;
          travel(0);
        }
      }).disabled = p.open < l || (l === 19 && p.charge < required());
    skillNames.forEach((s, i) => buy(tr(s), String(p.skills[i]), p.skills[i] + 1, () => p.skills[i]++, 'tokens'));
  }
  if (k === 'event') {
    const threshold = 150 * (1 + (p.pass || 0));
    const row = card(
      tr('Sezon|Season') + ' ' + season + ' · ' + (p.pass || 0),
      p.score + '/' + threshold + ' · ' + (28 - (dayNumber() % 28)) + tr(' gün| days'),
    );
    button(
      '+15 ★',
      () => {
        if (p.score >= threshold) {
          p.pass = (p.pass || 0) + 1;
          p.score -= threshold;
          p.stars += 15;
        }
      },
      row,
      true,
    ).disabled = p.score < threshold;
    card(
      tr('Hız yarışı|Time trial'),
      tr('60 saniyede 60 metal topla. Ödül 10 yıldız.|Collect 60 items in 60s for 10 stars.'),
    );
    button(tr('Yarışı başlat|Start trial'), () => {
      g.trial = 60;
      g.goal = p.total + 60;
      close();
    }).disabled = !!g.trial;

    card(
      tr(events[current < 0 ? 0 : current]) + ' · ' + p.stars + ' ★',
      tr(
        'Her 2 dakikada bir değişir. Parkurun sonunda zıpla ve sandığı al.|Changes every 2 min. Jump at the end of the course for a chest.',
      ),
    );
    buy('50 ◆', '', 30, () => (p.gems += 50), 'stars');
    buy(tr('Altın ceket|Gold jacket'), '', 12, () => (p.coat = '#ffce26'), 'stars');
    button(tr('Kod gir|Redeem code'), () => {
      let v = prompt('MAGNET')?.trim().toUpperCase();
      if (v === 'MAGNET' && !p.codes[v]) {
        p.codes[v] = 1;
        p.gems += 15;
      } else toast(tr('Kod geçersiz|Invalid code'));
    });
  }
  if (k === 'board') {
    const root = el('div', '');
    el('b', tr('Dünya kupası · 30 sn|World Cup · 30s'), root);
    import('./league.js?v=2')
      .then((m) => m.league(root, tr, beep))
      .catch(() => el('small', tr('Bağlantı yok|Offline'), root));

    card(tr('Metal · Satış · Seri|Metal · Sales · Combo'), p.total + ' · ' + p.sales + ' · ' + p.best);
    card(tr('Oda sıralaması|Room ranking'), tr('Toplanan metal · doğrulanmamış|Metal collected · unverified'));
    let rows = [[cfg.ad || tr('Sen|You'), p.total]];
    for (const v of g.peers.values()) rows.push([v.name, v.score]);
    rows.sort((a, b) => b[1] - a[1]).forEach(([n, s], i) => card(i + 1 + '. ' + n, fmt(s)));
  }
  if (k === 'settings') {
    card('FPS', canvas.dataset.fps || '…');
    const backup = card(tr('Cihaz kaydı|Device save'), new Date(p.time).toLocaleString());
    if (localStorage.getItem('kryze-uid')) {
      const sync = el('button', tr('Buluta kaydet|Cloud save'), backup);
      sync.onclick = async () => {
        sync.disabled = true;
        try {
          save();
          const api = await import('/site/bulut.js');
          if (!(await api.yukle('magnet'))) throw Error();
          toast(tr('Buluta kaydedildi|Cloud saved'));
        } catch {
          toast(tr('Yalnız cihazda kayıtlı. Bulut bağlantısını kontrol et.|Saved locally. Check cloud access.'));
        } finally {
          sync.disabled = false;
        }
      };
    } else el('small', tr('Misafir kaydı bu tarayıcıda kalır.|Guest progress stays in this browser.'), backup);
    let zoom = el('input', '', card(tr('Kamera mesafesi|Camera distance')));
    zoom.type = 'range';
    zoom.min = 5;
    zoom.max = 22;
    zoom.value = g.zoom;
    zoom.oninput = () => (p.zoom = g.zoom = +zoom.value);

    button(p.lang ? 'Türkçe' : 'English', () => {
      p.lang = 1 - p.lang;
      controls();
      rebuild();
    });
    const row = card(tr('Görüntü|Graphics')),
      sel = el('select', '', row);
    for (const [i, n] of ['Potato', 'Low', 'Medium', 'High', 'Ultra', 'Auto'].entries())
      sel.add(new Option(n, i, false, p.quality === i));
    sel.onchange = () => {
      p.quality = +sel.value;
      g.q = p.quality === 5 ? 1 : p.quality;
      save();
    };
    ['Müzik|Music', 'Efekt|Effects', 'Ortam|Ambient'].forEach((name, i) => {
      let v = el('input', '', card(tr(name)));
      v.type = 'range';
      v.value = p.volume[i] * 100;
      v.oninput = () => {
        p.volume[i] = v.value / 100;
        music.volume = p.volume[0];
        if (wind) wind.gain.value = p.volume[2] * 0.18;
        save();
      };
    });
    card(
      'PC',
      'WASD · E ' +
        tr(labels[4]) +
        ' · F ' +
        tr(labels[5]) +
        ' · B ' +
        tr(labels[0]) +
        ' · M ' +
        tr(labels[2]) +
        ' · Space',
    );
    el('a', 'Kryze').href = '/';
  }
  if (k !== 'menu') button(tr(labels[3]), () => show('menu'));
  main.scrollTop = scroll;
  if (k === 'map' && !retain && p.open > 2) {
    const target = main.querySelector('article:has(.gold)') || main.querySelector('article:last-of-type');
    if (target) main.scrollTop = target.offsetTop - main.offsetTop - 110;
  }
}

let joy = [0, 0],
  drag = null,
  joystick = null,
  carry = 0,
  ground = 0;
const stick = $('#stick');
function release() {
  joy = [0, 0];
  joystick = null;
  stick.firstChild.style.transform = '';
}
stick.onpointerdown = (e) => {
  joystick = e.pointerId;
  stick.setPointerCapture(joystick);
  stick.onpointermove(e);
};
stick.onpointermove = (e) => {
  if (e.pointerId !== joystick) return;
  let b = stick.getBoundingClientRect(),
    x = e.clientX - b.left - b.width / 2,
    z = e.clientY - b.top - b.height / 2,
    d = max(30, Math.hypot(x, z));
  joy = [x / d, z / d];
  stick.firstChild.style.transform = 'translate(' + joy[0] * 29 + 'px,' + joy[1] * 29 + 'px)';
};
stick.onlostpointercapture = release;
canvas.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY, e.pointerId];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (drag?.[2] !== e.pointerId) return;
  g.yaw -= (e.clientX - drag[0]) * 0.006;
  g.pitch = min(1.19, max(0.13, g.pitch + (e.clientY - drag[1]) * 0.005));
  drag = [e.clientX, e.clientY, e.pointerId];
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onwheel = (e) => (g.zoom = min(22, max(5, g.zoom + e.deltaY * 0.012)));
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  pressed[e.code] = 1;
  let k = { KeyE: 'sell', KeyF: 'pulse', KeyB: 'shop', KeyM: 'map', KeyP: 'pets', Space: 'jump', Escape: 'menu' }[
    e.code
  ];
  if (k && !e.repeat) {
    e.preventDefault();
    action(k);
  }
});
addEventListener('keyup', (e) => (pressed[e.code] = 0));
addEventListener('blur', () => {
  pressed = {};
  release();
  save();
});
function collect(o) {
  const critical = rand() < min(0.65, 0.045 + p.gear[1] * 0.1 + p.m * 0.002 + p.skills[2] * 0.012);
  let v = Math.round(
    (o.k === 0 ? 4 : o.k === 1 ? 8 : o.k === 7 ? 6 : 14) *
      scale(p.zone) *
      mult() *
      (critical ? 3 : 1) *
      (o.rare ? 5 : 1) *
      (1 + min(combo, 40) * 0.011) *
      (current === 0 ? 1.5 : 1),
  );
  p.count++;
  p.total++;
  charge(1 + (o.rare ? 4 : 0) + (o.k === typical[p.zone] ? 1 : 0));
  p.score++;
  if (o.k === typical[p.zone]) p.relics[p.zone]++;
  p.progress[p.zone]++;
  p.value += v;
  combo++;
  comboTime = 2.3;
  p.best = max(p.best, combo);
  let id = 'w' + period();
  p.records[id] = (p.records[id] || 0) + 1;
  for (let i of p.team) p.pets[i].xp++;
  if (o.rare || critical) {
    burst(g.x, g.z, o.rare ? '#ff7de4' : '#fedd40');
    if (!g.lastPop || g.t - g.lastPop > 0.2) {
      pop('+' + fmt(v));
      g.lastPop = g.t;
    }
    if (o.rare) {
      p.gems++;
      p.stars++;
    }
  }
  if (current === 6 && race < 60 && (race + 1) % 30 === 0) p.stars += 4;
  race++;
  if (combo % 25 === 0) p.stars++;
  beep(480 + (combo % 9) * 65);
  o.active = false;
  o.fly = 0;
  o.next = g.t + 2.3 + rand() * 2;
  flying--;
}
function tick(dt) {
  let vx = joy[0] + (pressed.KeyD || pressed.ArrowRight || 0) - (pressed.KeyA || pressed.ArrowLeft || 0),
    vz = joy[1] + (pressed.KeyS || pressed.ArrowDown || 0) - (pressed.KeyW || pressed.ArrowUp || 0);
  let d = max(1, Math.hypot(vx, vz)),
    speed = 6.3 * (1 + 0.25 * p.gear[0] + 0.55 * p.ride + 0.007 * p.m + 0.025 * p.team.length);
  g.walk = min(1, Math.hypot(vx, vz));
  if (g.walk) {
    g.a = g.yaw + Math.atan2(-vx, -vz);
    g.x += (dt * speed * (vx * Math.cos(g.yaw) + vz * Math.sin(g.yaw))) / d;
    g.z += (dt * speed * (vz * Math.cos(g.yaw) - vx * Math.sin(g.yaw))) / d;
  }
  let edge = Math.hypot(g.x, g.z);
  if (edge > 27) {
    g.x *= 27 / edge;
    g.z *= 27 / edge;
  }
  high -= dt * (p.zone >= 15 ? 13 : 19);
  ground = 0;
  for (let j = 0; j < 5; j++) {
    let h = 0.5 + j * 0.42;
    if (dist(12 + j * 1.7, 10 + j * 1.6) < 1.12 && g.y >= h - 0.18) ground = h;
  }
  g.y = max(ground, g.y + high * dt);
  if (g.y === ground) high = 0;
  if (g.treasure && dist(18.8, 16.4) < 1.75 && g.y > 1.4) {
    p.treasure[p.zone] = 1;
    charge(Math.ceil(required() * 0.25));
    p.gems += 20;
    p.stars += 12;
    toast('+20 ◆  +12 ★');
    burst(g.x, g.z);
    save();
  }
  if (dist(0, -21) < 2 && gate) {
    gate = false;
    show(p.zone === 19 ? 'rb' : 'map');
  } else if (dist(0, -21) > 4 && dist(7, -7) > 3) gate = true;
  if (dist(7, -7) < 2 && gate) {
    gate = false;
    show('pets');
  }
  if (dist(-7, -7) < 2 && p.count) sell();
}
function update(dt) {
  g.t += dt;
  p.play += dt;
  comboTime -= dt;
  if (comboTime <= 0) combo = 0;
  ability = max(0, ability - dt);
  boost = max(0, boost - dt);
  g.crush = max(0, g.crush - dt * 2.2);
  if (g.trial) {
    g.trial = max(0, g.trial - dt);
    if (p.total >= g.goal) {
      p.stars += 10;
      g.trial = 0;
      toast('+10 ★');
      burst(g.x, g.z);
      beep(990, 0.45);
    } else if (!g.trial) toast(tr('Süre bitti|Time up'));
  }
  g.vault = !p.rooms[p.zone];
  if (!dlg.open && g.vault && dist(-13, 13) < 2 && !g.locked) {
    g.locked = true;
    puzzle = [];
    show('vault');
  }
  if (dist(-13, 13) > 3) g.locked = false;
  const active = !document.querySelector('dialog[open]');
  const ev = (g.event = Math.floor(p.play / 120) % 7);
  if (current !== ev) {
    current = ev;
    race = 0;
    g.boss = null;
    if (p.play > 1) toast(tr(events[ev]));
  }
  g.treasure = !p.treasure[p.zone];
  if (active) {
    tick(dt);
    beacons();
  } else g.walk = 0;
  g.range = min(
    27,
    3.8 +
      p.m * 0.32 +
      0.35 * p.skills[0] +
      p.gear[2] +
      0.18 * p.team.length +
      0.35 * p.prestige +
      (boost ? 6 : 0) +
      (ev === 4 ? 4 : 0),
  );
  if ([1, 3, 5].includes(ev)) {
    const a = g.t * (ev === 3 ? 0.56 : 0.18);
    if (!g.boss) g.boss = { hp: ev === 1 ? 45 : 18 };
    let b = g.boss;
    b.x = Math.cos(a) * 10;
    b.z = Math.sin(a) * 10;
    if (dist(b.x, b.z) < g.range) b.hp -= dt * (boost ? 8 : 2);
    if (b.hp <= 0) {
      p.stars += 8;
      charge(Math.ceil(required() * 0.1));
      add(65 * scale(p.zone));
      burst(b.x, b.z);
      g.boss = null;
      toast('+8 ★');
    }
  }
  const limit = cap();
  const helper = p.team.some((i) => i % 9 === 5);
  for (const o of g.items) {
    if (!o.active) {
      if (g.t >= o.next) {
        spawn(o);
        if (ev === 2) {
          o.k = 1;
          o.y = 10;
          o.rare = rand() < 0.33;
        }
      }
      continue;
    }
    if (!o.fly && o.y != null) {
      o.y -= dt * 7;
      if (o.y < 0.5) o.y = null;
      continue;
    }
    if (!o.fly) {
      if (p.count + flying >= limit) continue;
      let near = (g.x - o.x) ** 2 + (g.z - o.z) ** 2 < g.range * g.range;
      if (!near && helper && g.t > carry) {
        near = true;
        carry = g.t + 1.5;
      }
      if (!near && p.auto[0] && g.t > carry) {
        near = true;
        carry = g.t + 0.55;
      }
      if (!near && p.factory[4] && g.t > run) {
        near = true;
        run = g.t + 1 / p.factory[4];
      }
      if (!near) continue;
      o.fly = 0.001;
      o.sx = o.x;
      o.sz = o.z;
      flying++;
    }
    let v = (o.fly = min(1, o.fly + dt * (1.55 + p.m * 0.04 + 0.15 * p.factory[1]))),
      f = v * v;
    o.x = o.sx + (g.x - o.sx) * f;
    o.z = o.sz + (g.z - o.sz) * f;
    o.y = 0.46 + v * (g.y + 1) + Math.sin(v * 3.142) * 1.6;
    if (v >= 1) collect(o);
  }
  if (p.count >= limit && p.auto[1]) sell();
  if (p.count >= limit && !p.auto[1] && p.total === 10 && !p.sales && !g.hint && !dlg.open) {
    g.hint = 1;
    toast(tr('Çanta dolu! Sarı Sat düğmesine dokun.|Full! Tap the yellow Sell button.'));
  }
  for (let i = g.particles.length - 1; i >= 0; i--) {
    let v = g.particles[i];
    v.life -= dt;
    v.x += v.dx * dt;
    v.z += v.dz * dt;
    v.y += v.v * dt;
    v.v -= dt * 11;
    if (v.life < 0) g.particles.splice(i, 1);
  }
  autoTime += dt;
  if (autoTime >= 1) {
    add(income() * autoTime);
    autoTime = 0;
    if (p.auto[7]) quests().forEach(claim);
    if (active && p.auto[3] && p.m < min(59, 3 * p.open + 2) && p.coins >= cost(p.m)) {
      p.coins -= cost(p.m);
      p.m++;
    }
    if (active && p.auto[2] && p.coins >= eggCost(p.zone) + (p.open === 19 ? 0 : unlock(p.open + 1))) hatch(1, true);
  }
  online?.kare(dt);
  if (g.nextHUD > g.t) return;
  g.nextHUD = g.t + 0.065;
  shown += (p.coins - shown) * 0.55;
  if (Math.abs(shown - p.coins) < 1) shown = p.coins;
  $('#cash').textContent = fmt(shown);
  $('#gems').textContent = fmt(p.gems);
  $('#bar').style.transform = 'scaleX(' + p.count / limit + ')';
  $('#load').textContent = tr('Çanta|Bag') + ' ' + p.count + '/' + limit + (combo > 1 ? '  ×' + combo : '');
  $('#sell span').textContent = tr(labels[4]) + (p.count ? ' ' + fmt(salePrice()) : '');
  $('#pulse span').textContent = ability > 0 ? Math.ceil(ability) + 's' : tr(labels[5]);
  $('#task').textContent = g.trial
    ? Math.ceil(g.trial) + 's · ' + (60 + p.total - g.goal) + '/60'
    : p.count === limit
      ? tr('Çanta dolu • Sat|Full bag • Sell')
      : !p.sales
        ? tr('Metal topla → Sat|Collect metal → Sell')
        : !p.m
          ? tr('Mağaza → Iron I • 28|Shop → Iron I • 28')
          : !p.hatches
            ? (p.coins >= eggCost(p.zone)
                ? tr('Petler → Yumurta|Pets → Egg')
                : tr('Darbe → Topla → Sat|Pulse → Collect → Sell')) +
              ' · ' +
              fmt(eggCost(p.zone))
            : guide();
  const task = $('#task');
  task.onclick = () => {
    if (g.trial) return show('event');
    if (p.count === cap()) sell();
    else if (!p.sales || (!p.hatches && p.m && p.coins < eggCost(p.zone))) {
      if (p.count) sell();
      else action('pulse');
    } else if (!p.hatches && p.m) show('pets');
    else if (!p.m || (p.charge >= required() && p.m < 3 * (p.open + 1) - 1 && p.open < 19)) show('shop');
    else show(p.open === 19 && p.charge >= required() ? 'rb' : 'map');
  };
  $('#live').textContent =
    tr(events[ev]) + ' · ' + (g.boss ? Math.ceil(g.boss.hp) + ' HP' : Math.ceil(120 - (p.play % 120)) + 's');
}
function connect() {
  online = window.KryzeOnline?.kur({
    oyun: 'magnet',
    yer: 'left:8px;top:34%',
    ad: () => cfg.ad || 'Pilot',
    durum: () => [g.x, g.y, g.z, g.a, p.zone, p.total],
    gorunus: () => p.m,
    sozler: ['Selam!', 'Geçide gel!', 'Birlikte toplayalım!', 'Tebrikler!'],
    ciz(k, dt) {
      let [x, y, z, a, zone, score] = k.s;
      if (k.s.length !== 6 || k.s.some((v) => !Number.isFinite(v)) || Math.hypot(x, z) > 30) return;
      let v = g.peers.get(k.id) || { x, z };
      v.x += (x - v.x) * min(1, dt * 12);
      v.z += (z - v.z) * min(1, dt * 12);
      Object.assign(v, { a, y, zone, score: max(0, score), name: k.ad });
      g.peers.set(k.id, v);
    },
    sil(k) {
      g.peers.delete(k.id);
    },
    ekran(k) {
      let v = g.peers.get(k.id);
      return v?.zone === p.zone ? game.project(v) : null;
    },
    bilgi: (k) => String(k.s?.[5] || 0),
  });
  online?.goster(true);
}
window.KRYZE_DUKKAN = {
  kayit: () => p,
  bitti: () => {
    save();
    beep(880, 0.44);
  },
  acik: () => page === '' && !document.querySelector('dialog[open]'),
  yer: 'left:8px;top:46%',
  once: save,
};
const bonus = Math.floor(min(14400, max(0, (Date.now() - p.time) / 1000)) * income() * 0.2);
if (bonus) add(bonus);
controls();
travel(p.zone);
connect();
if (bonus) toast(tr('Çevrimdışı üretim|Offline production') + ' +' + fmt(bonus));
setInterval(() => {
  if (!document.hidden) save();
}, 5500);
addEventListener('pagehide', save);
let previous = performance.now(),
  frames = 0,
  elapsed = 0;
function frame(now) {
  const raw = (now - previous) / 1000;
  previous = now;
  if (frozen) return;
  if (!document.hidden && raw > 0) {
    if (p.quality !== 5) g.q = p.quality;
    let rest = min(0.5, raw);
    while (rest > 0.0001) {
      let dt = min(0.075, rest);
      update(dt);
      rest -= dt;
    }
    if ((!dlg.open && !online?.pen?.open) || now - (g.lastRender || 0) > 550) {
      game.draw(g);
      g.lastRender = now;
    }
    elapsed += raw;
    frames++;
    if (elapsed > 3) {
      let fps = frames / elapsed;
      canvas.dataset.fps = fps.toFixed(1);
      if (p.quality === 5 && !dlg.open && !online?.pen?.open) {
        if (fps < 28) g.q = max(0, g.q - 1);
        else if (fps > 54) g.q = min(mobile ? 2 : 4, g.q + 1);
      }
      frames = elapsed = 0;
    }
  }
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    save();
    music.pause();
    audio?.suspend();
  } else {
    previous = performance.now();
    if (audio) {
      audio.resume();
      soundtrack();
    }
  }
});
requestAnimationFrame(frame);
