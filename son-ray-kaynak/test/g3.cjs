const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 960, h: 540 }); await p.evaluate(() => O.ay.meslek()); await p.waitForTimeout(500); await p.cek('c0.png');
  await p.evaluate(async () => { const { yer } = await import('/src/yol.js'); O.kaliteSec('2'); O.is = 'werewolf'; O.basla(3); O.G.kilit = true; O.git(.3); O.at = (s, u, y, yaw, pitch = 0) => { const n = yer(s, u); O.oy.koy(-1, O.oy.o.p.clone().set(n.x, n.ry + y, n.z), yaw + n.yaw); O.oy.pitch = pitch; O.git(.8); }; });
  const S = async (ad, f) => { await p.evaluate(f); await p.cek(ad); };
  await S('c1.png', () => O.at(36, -14, 1.5, .75)); await S('c2.png', () => O.at(72, -25, 1.5, 2.1)); await S('c3.png', () => O.at(150, 10, 1.5, -.7));
  await S('c4.png', () => { O.yuva(0); O.sim.S.gun = .9; O.at(72, -20, 1.5, 2.5, .15); O.git(5); document.querySelector('#haber').replaceChildren(); });
  await S('c5.png', () => { O.sim.S.gun = .45; O.at(18, 4.7, 2.6, 0, -.1); });
  console.log(await p.evaluate(() => JSON.stringify(Object.entries(O.dunya.doga).map(([k, d]) => [k, d.m.count, d.m.geometry.attributes.position.count / 3])))); console.log(await p.evaluate(() => JSON.stringify({ u: O.R.info.render.triangles, c: O.R.info.render.calls, kos: O.oy.kat, kizil: O.sim.S.kizil })));
  await p.b.close();
})();
