import assert from 'node:assert/strict';
import { MOTORLAR, motorHazirla } from '../src/motorlar.js';
import { Fizik, ADIM } from '../src/fizik.js';
import { Arazi } from '../src/arazi.js';
import { Sprint } from '../src/sprint.js';
import { yukle } from '../src/kayit.js';

const a = new Arazi();
const views = {};
globalThis.document = {
  getElementById(id) {
    return (views[id] ??= { showModal() {} });
  },
};
let saved;
globalThis.localStorage = {
  getItem: () => saved,
  setItem: (id, value) => {
    saved = value;
  },
};

function run(m, fail) {
  const bike = motorHazirla(m);
  const f = new Fizik(bike, a),
    bot = new Fizik(bike, a);
  const kayit = yukle(),
    initial = kayit.para;
  f.koy(-150, -127.45, Math.PI / 2);
  bot.koy(-150, -130.15, Math.PI / 2);
  let paid = 0;
  const game = Object.assign(Object.create(Sprint.prototype), {
    o: {
      f: () => f,
      kayit,
      para: (n) => {
        paid += n;
      },
      pause() {},
    },
    active: true,
    bot,
    botTime: 0,
    last: -150,
    prevBot: -150,
    clock: -2.5,
    hundred: 0,
  });
  // Tam gaz basılıyken bile starttan önce teker dönmemeli.
  for (let n = 0; n < 41 / ADIM && game.active; n++) {
    Object.assign(f.girdi, { gaz: 1, onFren: 0, arkaFren: 0, kilit: false });
    game.before();
    if (fail && n === 460) f.z = -129.8;
    f.adim();
    game.step();
    if (game.clock < 0) assert.ok(Math.abs(f.x + 150) < 0.12);
  }
  assert.ok(!game.active);
  if (fail) {
    assert.equal(paid, 0);
    return;
  }
  const best = yukle().sure['sprint-' + m.id];
  assert.ok(best > 5 && best < 26, m.id + ' ' + best);
  assert.equal(initial, kayit.para);
  assert.ok(paid >= 70);
  console.log(m.ad, best.toFixed(3) + ' sn', paid + ' ₺');
}

saved = JSON.stringify({ surum: 1, motor: 'cg125', para: 1700, gelis: { cg125: { motor: 2 } }, gorev: 3 });
for (const m of MOTORLAR) {
  run(m, false);
  run(m, true);
}
assert.equal(yukle().motor, 'cg125');
assert.equal(yukle().para, 1700);
assert.equal(yukle().gelis.cg125.motor, 2);
assert.equal(yukle().gorev, 3);
