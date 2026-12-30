if (window.KRYZE_C) {
  const $ = (x) => document.querySelector(x),
    snake = location.pathname.endsWith('/yilan.html'),
    two = KRYZE_C.mod === 'cok',
    mobile = KRYZE_C.cihaz === 'mobil',
    canvas = $('canvas'),
    c = canvas.getContext('2d'),
    key = 'kryze-rekor-' + location.pathname;
  document.body.hidden = false;
  document.body.classList.toggle('green', snake);
  $('#pad').hidden = !snake || !mobile;
  if (!mobile) document.body.style.setProperty('--extra', '154px');
  $('#sound').hidden = snake;
  let best = 0;
  try {
    best = Number(localStorage.getItem(key)) || 0;
  } catch {}
  let state,
    pts,
    hp,
    t,
    player,
    first,
    seed,
    match,
    ship,
    items,
    target,
    spawn,
    immune,
    flash,
    body,
    dir,
    q,
    food,
    step,
    muted = false,
    audio,
    keys = {};
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function beep(n) {
    if (muted || !audio) return;
    let o = audio.createOscillator(),
      g = audio.createGain();
    o.frequency.value = n;
    g.gain.value = 0.06;
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.14);
    o.connect(g);
    g.connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.15);
  }
  function hud() {
    $('#score').textContent = pts;
    $('#best').textContent = best;
    $('#life').textContent = snake ? body.length + ' kare' : '♥'.repeat(hp);
    $('#turn').textContent = two ? player + '. oyuncu' : 'Tek kişi';
  }
  function panel(mode, title, msg, button) {
    state = mode;
    keys = {};
    $('article').hidden = false;
    $('h1').textContent = title;
    $('p').textContent = msg;
    $('#go').textContent = button;
    $('#tag').textContent = two
      ? 'SIRALI DÜELLO · ' + player + '. OYUNCU'
      : snake
        ? 'KLASİK • YILAN'
        : 'UZAY • REFLEKS';
    $('#pause').disabled = true;
  }
  function setup() {
    sparks = [];
    seed = match;
    t = pts = step = immune = flash = 0;
    hp = 3;
    ship = target = 400;
    spawn = 0.16;
    items = [];
    body = [
      [9, 10],
      [8, 10],
      [7, 10],
      [6, 10],
      [6, 11],
      [6, 12],
      [5, 12],
    ];
    dir = 3;
    q = [];
    food = [13, 10];
    hud();
    draw();
  }
  function start() {
    match = Math.floor(Math.random() * 2147483645) + 1;
    player = 1;
    first = 0;
    setup();
    panel(
      'ready',
      snake ? 'Yılan Oyunu' : 'Yıldız Avcısı',
      snake
        ? 'Elmaları topla. Duvarlara ve kuyruğuna çarpma. ' +
            (mobile
              ? 'Kaydır veya yön düğmelerini kullan.'
              : binding.join('').toUpperCase() + ' veya oklarla dön. Boşlukla duraklat.')
        : 'Yıldız +10, elmas +30, meteor −1 can. ' +
            (mobile
              ? 'Gemiyi sürükle.'
              : 'Fare, ' +
                binding[1].toUpperCase() +
                '/' +
                binding[3].toUpperCase() +
                ' veya oklarla hareket et.'),
      'Oyuna başla',
    );
  }
  function play() {
    if (!snake && !audio && window.AudioContext) audio = new AudioContext();
    audio?.resume();
    if (state === 'end') {
      start();
    } else if (state === 'pass') {
      player = 2;
      setup();
    }
    state = 'play';
    $('article').hidden = true;
    $('#pause').disabled = false;
  }
  function stop() {
    if (state === 'play') panel('paused', 'Duraklatıldı', 'Skorun • ' + pts, 'Devam et');
    else if (state === 'paused') play();
  }
  function finish() {
    if (two && player === 1) {
      first = pts;
      panel(
        'pass',
        'Sıra 2. oyuncuda',
        'İlk oyuncu ' + pts + ' puan aldı. Cihazı arkadaşına ver.',
        '2. oyuncu başla',
      );
    } else
      panel(
        'end',
        two ? (pts === first ? 'Berabere!' : (pts > first ? '2' : '1') + '. oyuncu kazandı!') : 'Tur bitti',
        two ? '1. oyuncu · ' + first + '   /   2. oyuncu · ' + pts : 'Skorun ' + pts + '  •  Rekor ' + best,
        'Tekrar oyna',
      );
  }
  function add(n) {
    pulse(snake ? food[0] * 40 + 20 : ship, snake ? food[1] * 40 + 20 : 650, n);
    pts += n;
    if (pts > best) {
      best = pts;
      try {
        localStorage.setItem(key, best);
      } catch {}
    }
    hud();
  }
  const dirs = [
    [0, -1],
    [-1, 0],
    [0, 1],
    [1, 0],
  ];
  function turn(d) {
    let prev = q.at(-1) ?? dir;
    if (state === 'play' && q.length < 2 && prev % 2 !== d % 2) q.push(d);
  }
  function advance(dt) {
    t += dt;
    if (snake) {
      step += dt;
      let speed = Math.max(0.072, 0.205 - 0.004 * (body.length - 7));
      if (step < speed) return;
      step -= speed;
      dir = q.shift() ?? dir;
      let x = body[0][0] + dirs[dir][0],
        y = body[0][1] + dirs[dir][1],
        eat = x === food[0] && y === food[1];
      if (
        x < 0 ||
        y < 0 ||
        x >= 20 ||
        y >= 20 ||
        body.slice(0, eat ? body.length : -1).some(([a, b]) => a === x && b === y)
      )
        return finish();
      body.unshift([x, y]);
      if (!eat) body.pop();
      else {
        add(10);
        if (body.length === 400) return finish();
        do food = [Math.floor(random() * 20), Math.floor(random() * 20)];
        while (body.some(([a, b]) => a === food[0] && b === food[1]));
      }
    } else {
      let d = Number(!!(keys.d || keys.arrowright)) - Number(!!(keys.a || keys.arrowleft));
      if (d) target = Math.max(46, Math.min(754, ship + d * dt * 740));
      ship += Math.max(-dt * 1600, Math.min(dt * 1600, target - ship));
      spawn -= dt;
      immune -= dt;
      flash -= dt;
      if (spawn <= 0) {
        let r = random();
        items.push({
          x: 44 + random() * 712,
          y: -36,
          k: t < 2 ? 0 : r < 0.3 ? 2 : r < 0.43 ? 1 : 0,
          v: 195 + random() * 85 + Math.min(t * 4, 320),
        });
        spawn = Math.max(0.18, 0.43 - t * 0.004);
      }
      items = items.filter((a) => {
        a.y += dt * a.v;
        if (Math.abs(a.x - ship) < 55 && Math.abs(a.y - 699) < 50) {
          if (a.k === 2) {
            if (immune <= 0) {
              hp--;
              immune = 1.1;
              flash = 0.18;
              beep(100);
              hud();
              if (!hp) finish();
            }
          } else {
            add(a.k ? 30 : 10);
            beep(a.k ? 990 : 650);
          }
          return false;
        }
        return a.y < 860;
      });
    }
  }
  function rect(x, y, w, h, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function circle(x, y, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  function poly(points, col) {
    c.beginPath();
    for (let p of points) c.lineTo(...p);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  let bg = c.createLinearGradient(0, 0, 730, 800);
  bg.addColorStop(0, '#060e28');
  bg.addColorStop(0.6, '#20255c');
  bg.addColorStop(1, '#451c58');
  function draw() {
    if (snake) {
      if (!draw.board) {
        const board = (draw.board = document.createElement('canvas'));
        board.width = board.height = 800;
        const g = board.getContext('2d');
        g.fillStyle = '#0e2732';
        g.fillRect(0, 0, 800, 800);
        for (let i = 0; i < 400; i++) {
          g.fillStyle = i % 2 === Math.floor(i / 20) % 2 ? '#164048' : '#13383f';
          g.beginPath();
          g.roundRect((i % 20) * 40 + 1, Math.floor(i / 20) * 40 + 1, 38, 38, 7);
          g.fill();
        }
      }
      c.drawImage(draw.board, 0, 0);
      let [x, y] = food.map((a) => a * 40 + 20);
      c.shadowColor = '#ff4545';
      c.shadowBlur = 25;
      circle(x, y, 17, '#ff5354');
      c.shadowBlur = 0;
      circle(x - 6, y - 6, 4, '#ffbda1');
      poly(
        [
          [x, y - 14],
          [x + 3, y - 23],
          [x + 16, y - 23],
          [x + 11, y - 16],
        ],
        '#96f776',
      );
      body.forEach(([a, b], i) => {
        rect(
          a * 40 + 1,
          b * 40 + 1,
          38,
          38,
          11,
          i ? 'hsl(' + (100 + Math.min(i * 4, 75)) + ' 75% 58%)' : '#d5ff63',
        );
        rect(a * 40 + 7, b * 40 + 5, 26, 5, 3, '#ffffff52');
        if (!i)
          for (let s of [-1, 1])
            circle(
              a * 40 + 20 + dirs[dir][0] * 7 + dirs[dir][1] * s * 9,
              b * 40 + 20 + dirs[dir][1] * 7 + dirs[dir][0] * s * 9,
              4,
              '#073734',
            );
      });
    } else {
      rect(0, 0, 800, 800, 0, bg);
      for (let i = 1; i < 230; i++)
        circle(
          (i * 277) % 800,
          (i * i * 13 + t * (12 + (i % 45))) % 800,
          (i % 5) * 0.46 + 0.4,
          i % 4 ? '#adc3ff91' : 'white',
        );
      c.save();
      c.translate(617, 146);
      c.rotate(-0.35);
      c.strokeStyle = '#f1a6ff72';
      c.lineWidth = 8;
      c.beginPath();
      c.ellipse(0, 0, 118, 21, 0, 0, 7);
      c.stroke();
      let planet = c.createLinearGradient(0, -72, 0, 68);
      planet.addColorStop(0, '#b690fc');
      planet.addColorStop(1, '#35216a');
      circle(0, 0, 68, planet);
      c.beginPath();
      c.ellipse(0, 0, 118, 21, 0, 0, Math.PI);
      c.stroke();
      c.restore();
      for (let { x, y, k } of items) {
        c.save();
        c.translate(x, y);
        c.shadowBlur = 23;
        c.shadowColor = ['#ffe138', '#5cfaff', '#ff5521'][k];
        if (k === 0) {
          c.rotate(t);
          poly(
            Array.from({ length: 10 }, (_, i) => [
              Math.cos(i * 0.628) * (i % 2 ? 14 : 30),
              Math.sin(i * 0.628) * (i % 2 ? 14 : 30),
            ]),
            '#ffce39',
          );
          circle(0, 0, 9, '#fff4a5');
        } else if (k === 1) {
          poly(
            [
              [-28, -9],
              [-15, -24],
              [15, -24],
              [28, -9],
              [0, 28],
            ],
            '#34dbff',
          );
          poly(
            [
              [-12, -10],
              [12, -10],
              [0, 28],
            ],
            '#b7ffff',
          );
          poly(
            [
              [-28, -9],
              [0, -22],
              [28, -9],
            ],
            '#fff',
          );
        } else {
          poly(
            [
              [-25, 0],
              [-13, -64],
              [0, -41],
              [10, -82],
              [25, 0],
            ],
            '#ff6838',
          );
          circle(0, 0, 28, '#ff9854');
          circle(0, 1, 23, '#90383d');
          circle(-8, -6, 8, '#532438');
          circle(9, 7, 6, '#652236');
        }
        c.restore();
      }
      c.save();
      c.translate(ship, 699);
      if (immune > 0) c.globalAlpha = 0.65 + 0.35 * Math.sin(t * 30);
      c.shadowColor = '#5aeaff';
      c.shadowBlur = 20;
      for (const side of [-1, 1]) {
        c.save();
        c.scale(side, 1);
        c.fillStyle = '#354986';
        poly(
          [
            [9, -19],
            [44, 14],
            [53, 12],
            [58, 38],
            [23, 31],
          ],
          '#3455bc',
        );
        poly(
          [
            [19, -7],
            [47, 18],
            [50, 26],
            [27, 17],
          ],
          '#a2deff',
        );
        rect(28, 23, 13, 16, 4, '#22407f');
        rect(30, 35, 9, 17 + 6 * Math.sin(t * 30), 4, '#86faff');
        c.restore();
      }
      poly(
        [
          [-14, 28],
          [0, 80 + 10 * Math.sin(t * 26)],
          [14, 28],
        ],
        '#54efff',
      );
      poly(
        [
          [0, -42],
          [54, 38],
          [0, 20],
          [-54, 38],
        ],
        '#669cff',
      );
      poly(
        [
          [0, -55],
          [22, 31],
          [-22, 31],
        ],
        '#fff',
      );
      circle(0, 0, 13, '#143779');
      circle(0, -2, 9, '#4decfd');
      c.restore();
      if (flash > 0) rect(0, 0, 800, 800, 0, '#ff336636');
    }
  }
  let last = 0;
  function frame(now) {
    let dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    if (state === 'play') {
      advance(dt);
      draw();
      paintSparks(dt);
    }
    requestAnimationFrame(frame);
  }
  $('#go').onclick = play;
  $('#pause').onclick = stop;
  $('#reset').onclick = () => {
    const running = state === 'play';
    if (running) stop();
    if (state === 'ready' || state === 'end' ||
        confirm('Yeni tur başlasın mı? Bu turun skoru sıfırlanacak.')) start();
    else if (running) play();
  };
  $('#sound').onclick = () => {
    $('#sound').textContent = (muted = !muted) ? 'Sessiz' : 'Ses';
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'play') stop();
  });
  const defaults = ['w', 'a', 's', 'd'],
    mapKey = key + '-tuslar';
  let binding = defaults;
  try {
    const saved = JSON.parse(localStorage.getItem(mapKey));
    if (
      Array.isArray(saved) &&
      saved.length === 4 &&
      new Set(saved).size === 4 &&
      saved.every((k) => /^[a-z0-9]$/.test(k))
    )
      binding = saved;
  } catch {}
  const translate = (k) => {
    const i = binding.indexOf(k);
    return i < 0 ? k : defaults[i];
  };
  const bind = $('#bind');
  bind.hidden = mobile;
  bind.onclick = () => {
    if (state === 'play') stop();
    const value = prompt(
      'Yukarı, sol, aşağı, sağ için dört farklı harf veya rakam gir. Ok tuşları da çalışır.',
      binding.join(''),
    );
    if (value === null) return;
    const v = value.trim().toLowerCase();
    if (!/^[a-z0-9]{4}$/.test(v) || new Set(v).size !== 4) return alert('Dört farklı harf veya rakam seç.');
    binding = [...v];
    try {
      localStorage.setItem(mapKey, v);
    } catch {}
    if (state === 'ready') start();
  };
  let sparks = [],
    reward = 0;
  function pulse(x, y, n) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    reward = n;
    sparks = Array.from({ length: 12 }, (_, i) => ({ x, y, angle: (i * Math.PI) / 6, life: 0.38 }));
  }
  function paintSparks(dt) {
    if (!sparks.length) return;
    c.save();
    for (const p of sparks) {
      p.life -= dt;
      const distance = 26 + (0.38 - p.life) * 130;
      c.globalAlpha = Math.max(0, p.life / 0.38);
      circle(p.x + Math.cos(p.angle) * distance, p.y + Math.sin(p.angle) * distance, 4, '#fff5a9');
    }
    const p = sparks[0];
    c.font = 'bold 29px system-ui';
    c.textAlign = 'center';
    c.fillStyle = '#fff';
    c.fillText('+' + reward, Math.min(755, Math.max(45, p.x)), Math.max(35, p.y - 65 + p.life * 80));
    if (p.life <= 0) sparks.length = 0;
    c.restore();
  }
  onkeydown = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    let k = translate(e.key.toLowerCase());
    if (mobile && k !== 'escape') return;
    if (k === ' ' || k === 'escape') {
      if (k === ' ' && e.target.matches('button:focus-visible') && state !== 'play') return;
      e.preventDefault();
      if (!e.repeat) stop();
      return;
    }
    let i = ['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright'].indexOf(k);
    if (i < 0) return;
    e.preventDefault();
    keys[k] = true;
    if (snake && !e.repeat) turn(i % 4);
  };
  onkeyup = (e) => delete keys[translate(e.key.toLowerCase())];
  document.querySelectorAll('#pad button').forEach((b, i) => (b.onclick = () => turn(i)));
  let origin;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    origin = [e.clientX, e.clientY];
    canvas.onpointermove(e);
  };
  canvas.onpointermove = (e) => {
    if (state !== 'play') return;
    let r = canvas.getBoundingClientRect();
    if (!snake) {
      target = Math.max(46, Math.min(754, ((e.clientX - r.left) * 800) / r.width));
      return;
    }
    if (!origin) return;
    let x = e.clientX - origin[0],
      y = e.clientY - origin[1];
    if (Math.max(Math.abs(x), Math.abs(y)) > 16) {
      turn(Math.abs(x) > Math.abs(y) ? (x > 0 ? 3 : 1) : y > 0 ? 2 : 0);
      origin = [e.clientX, e.clientY];
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => (origin = null);
  const full = $('#full');
  full.hidden = !document.fullscreenEnabled;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      full.hidden = true;
    }
  };
  document.onfullscreenchange = () =>
    (full.textContent = document.fullscreenElement ? 'Küçült' : 'Tam ekran');
  start();
  requestAnimationFrame(frame);
}
