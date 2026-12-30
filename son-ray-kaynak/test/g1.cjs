const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac(); await p.evaluate(() => { O.kaliteSec('2'); O.basla(3); O.G.kilit = true; O.git(.5); }); await p.cek('a1.png'); await p.evaluate(()=>{ O.oy.o.yaw=-.35; O.oy.pitch=-.1; }); await p.cek('a6.png');
  const S = async (ad, f) => { await p.evaluate(f); await p.cek(ad); };
  await S('a2.png', () => { O.oy.o.yaw = -1.1; O.oy.pitch = -.05; O.git(.3); });
  await S('a3.png', () => { const B = O.tren.V[0].B.surucu; O.oy.koy(0, B.clone(), 0); O.git(.5); });
  await S('a4.png', () => { O.oy.o.yaw = Math.PI; O.oy.pitch = -.35; O.git(.3); });
  await S('a5.png', () => { const B = O.tren.V[2].B; O.oy.koy(2, O.oy.o.p.clone().set(0, 1.3, 4), 0); O.git(.5); });
  console.log(await p.evaluate(() => JSON.stringify({ o: O.oy.o.p, f: O.oy.o.f, ucgen: O.R.info.render.triangles, cagri: O.R.info.render.calls, z: O.tren.boy })));
  await p.b.close();
})();
