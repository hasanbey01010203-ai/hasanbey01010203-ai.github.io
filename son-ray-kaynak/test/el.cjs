const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 960, h: 540 }); await p.evaluate(async () => { const { yer } = await import('/src/yol.js'); O.kaliteSec('2'); O.is = 'werewolf'; O.basla(3); O.G.kilit = true; O.git(.5); O.at = (s, u, y, yaw, pitch = 0) => { const n = yer(s, u); O.oy.koy(-1, O.oy.o.p.clone().set(n.x, n.ry + y, n.z), yaw + n.yaw); O.oy.pitch = pitch; O.git(.8); }; });
  const S = async (ad, f) => { await p.evaluate(f); await p.cek(ad); };
  await S('e0.png', () => { O.oy.koy(0, O.tren.V[0].B.surucu.clone().add({ x: -1, y: 0, z: .8 }), 0); O.oy.pitch = -.25; O.git(.3); });
  await S('e1.png', () => { O.sim.kisi('ben').kurek = 1; O.git(.1); });
  await p.evaluate(() => { O.eller.oynat('at', .5); O.cizme = 0; for (let i = 0; i < 9; i++) O.eller.guncelle(.03, O._d); O.elle = 1; O.ciz(); }); await p.screenshot({ path: 'e2.png' });
  await S('e3.png', () => { O.sim.kisi('ben').kurek = 0; O.sur = 1; O.istek('sur', { v: 1 }); O.oy.pitch = -.35; O.oy.o.yaw = .2; O.git(.6); });
  await S('e4.png', () => { O.surBirak(); O.oy.pitch = -.1; const e = O.sim.esyaKoy('cuval', 0, O.oy.o.p.clone().add({ x: 0, y: 0, z: -.5 })); O.git(.1); O.istek('al', { id: e.id }); O.git(.2); });
  await S('e5.png', () => { O.istek('birak', { f: 0, p: O.oy.o.p.clone().add({ x: .2, y: .3, z: 1.4 }), v: { x: 0, y: 0, z: 0 }, yaw: 0 }); O.oy.o.yaw = Math.PI; O.oy.pitch = -.7; O.git(.8); });
  await S('e6.png', () => { O.yuva(0); O.sim.S.gun = .88; O.at(40, 9, 1.6, 0, .35); O.git(6); const m = O.gok.u.ay.value; O.oy.o.yaw = Math.atan2(-m.x, -m.z); O.oy.pitch = Math.asin(m.y) - .25; document.querySelector('#haber').replaceChildren(); });
  await S('e7.png', () => { O.at(40, 9, 1.6, 0, 0); O.git(.5); });
  console.log(await p.evaluate(() => JSON.stringify({ u: O.R.info.render.triangles, kat: O.oy.kat })));
  await p.b.close();
})();
