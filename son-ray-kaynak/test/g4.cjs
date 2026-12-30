const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 960, h: 540 }); await p.evaluate(async () => { const { yer, dereler } = await import('/src/yol.js'); O.der = dereler(); O.kaliteSec('2'); O.is = 'miner'; O.basla(3); O.G.kilit = true; const T = O.sim.S.tren; T.s = 1000; O.tren.guncelle(T, .016, 0); O.sim.S.gun = .45; O.dunya.guncelle(1000, true); O.git(1); O.at = (s, u, y, yaw, pitch = 0) => { const n = yer(s, u); O.dunya.guncelle(s, true); O.oy.koy(-1, O.oy.o.p.clone().set(n.x, n.ry + y, n.z), yaw + n.yaw); O.oy.pitch = pitch; O.git(.8); O.dunya.guncelle(s, true); document.querySelector('#haber').replaceChildren(); }; });
  const S = async (ad, f) => { await p.evaluate(f); await p.cek(ad); };
  await S('f0.png', () => { O.yuva(0); O.at(920, 2, 1.4, 0); }); await S('f1.png', () => O.at(985, 7, 2.4, .5)); await S('f2.png', () => O.at(1005, 3.5, 2.4, -1.1)); await S('f3.png', () => O.at(1000, -7, 1.4, 1.2)); 
  await S('f4.png', () => { const d = O.der[0]; O.at(d.s - 26, 14, 1.5, .55, -.12); }); await S('f5.png', () => { const k = [...O.dunya.P.values()].find(p => p.kulube).kulube; O.at(k[0] - 9, k[1] + (k[1] > 0 ? -7 : 7), 1.6, k[1] > 0 ? -.8 : .8); });
  await S('f6.png', () => { O.sim.S.gun = .9; O.at(972, -6, 1.4, .1); O.git(3); O.dunya.guncelle(985, true); document.querySelector('#haber').replaceChildren(); }); await S('f7.png', () => { const T = O.sim.S.tren; T.s = 1230; O.tren.guncelle(T, .016, 0); O.dunya.guncelle(1230, true); O.oy.koy(0, O.tren.V[0].B.surucu.clone(), -.1); O.sim.S.gun = .9; O.git(1); });
  console.log(await p.evaluate(() => JSON.stringify({ u: O.R.info.render.triangles, c: O.R.info.render.calls })));
  await p.b.close();
})();
