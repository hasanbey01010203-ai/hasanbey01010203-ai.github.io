// yeni silahlar elde ve yerde
const { ac } = require('./ort.cjs'); const fs = require('fs');
(async () => { const p = await ac({ w: 640, h: 400 }); await p.addScriptTag({ content: fs.readFileSync(__dirname + '/bot.js', 'utf8') });
  await p.evaluate(() => { O.kaliteSec('2'); O.basla(7); O.git(.5); O.G.kilit = true; const k = O.sim.kisi('ben'); k.canta = ['bicak', 'kilic', 'cekic', 'durbunlu', 'makineli', 'dinamit']; k.adet = { dinamit: 3, molotof: 2 }; k.sarj = { durbunlu: 5, makineli: 40 }; O.sim.S.gun = .4; O.sim.S.canli.clear(); B.koy(230, 7); O.oy.o.yaw = 1.2; O.git(.4); });
  for (let i = 0; i < 6; i++) { await p.evaluate(i => { O.secili = i; O.git(.5); }, i); await p.cek('b/d1_' + i + '.png'); }
  await p.evaluate(() => { O.G.b.add('nisan'); O.secili = 4; O.git(1); }); await p.cek('b/d1_6.png'); await p.evaluate(() => { O.secili = 3; O.git(1); O.hudT = 0; O.git(.2); }); await p.cek('b/d1_7.png');
  await p.evaluate(() => { O.G.b.delete('nisan'); const k = O.sim.kisi('ben'); k.canta[5] = 'molotof'; O.secili = 5; O.git(.6); }); await p.cek('b/d1_8.png');
  await p.evaluate(() => { O.secili = 1; O.eller.oynat('vur', .5); for (let i = 0; i < 9; i++) O.kare(1 / 60); }); await p.screenshot({ path: 'b/d1_9.png' });
  await p.evaluate(() => { const V = B.V, g = O.oy.dunyaYer, y = O.oy.o.yaw, T = ['bicak', 'kilic', 'cekic', 'durbunlu', 'makineli', 'dinamit', 'molotof', 'hurda']; T.forEach((t, i) => { const a = (i % 4 - 1.5) * .8, d = 1.8 + (i > 3 ? .8 : 0), x = g.x - Math.sin(y) * d + Math.cos(y) * a, z = g.z - Math.cos(y) * d - Math.sin(y) * a; const e = O.sim.esyaKoy(t, -1, new V(x, O.zeminDunya(x, z) + .2, z)); e.yaw = y + 1; }); O.elGizle = 1; O.oy.pitch = -.6; O.git(1); }); await p.cek('b/d1_10.png');
  console.log('hata', p.hata.length); await p.b.close(); })();
