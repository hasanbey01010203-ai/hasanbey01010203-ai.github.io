const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac(); await p.evaluate(() => { O.kaliteSec('2'); O.basla(3); O.G.kilit = true; const T = O.sim.S.tren; T.s = 1000; O.sim.S.gun = .5; O.git(1); });
  const S = async (ad, f) => { await p.evaluate(f); await p.cek(ad); };
  const yer = `const {yer}=await import('/src/yol.js');`;
  await p.evaluate(async () => { const { yer } = await import('/src/yol.js'); O.at = (s, u, y, yaw, pitch = 0) => { const n = yer(s, u); O.oy.koy(-1, O.oy.o.p.clone().set(n.x, n.ry + y, n.z), yaw + n.yaw); O.oy.pitch = pitch; O.git(.6); }; });
  await S('b1.png', () => O.at(935, 0, 1, 0)); await S('b2.png', () => O.at(985, 6, 1.2, .5)); await S('b3.png', () => O.at(1015, 6, 1.2, 2.6)); await S('b4.png', () => { O.sim.S.gun = .92; O.at(975, 5, 1.2, .2); });
  await S('b5.png', () => { O.sim.S.gun = .92; const T = O.sim.S.tren; T.s = 1300; O.git(.3); O.oy.koy(0, O.tren.V[0].B.surucu.clone(), 0); O.git(.5); });
  console.log(await p.evaluate(async () => { const { dereler } = await import('/src/yol.js'); return JSON.stringify({ d: dereler().slice?.(0, 2), ucgen: O.R.info.render.triangles, cagri: O.R.info.render.calls }); }));
  await p.b.close();
})();
