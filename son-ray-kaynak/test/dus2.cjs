const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 640, h: 360 });
  console.log((await p.evaluate(async () => {
    const L = []; O.kaliteSec('0'); O.is = 'engineer'; O.basla(7); O.G.kilit = true; const T = O.sim.S.tren, V = O.oy.goz.clone().constructor, o = O.oy.o; T.s = 740; T.v = 10; T.gaz = 1; T.fren = 0; T.ocak = 1e5; O.tren.guncelle(T, .016, 0);
    O.oy.koy(1, new V(0, 1.4, -2.6), .4); let f = 1; for (let i = 0; i < 2100; i++) { O.cizme = 1; const q = o.p.clone(); O.kare([1 / 60, 1 / 58, 1 / 63, 1 / 30][i % 4]); if (o.f !== f) { L.push(`${i} f${f}→${o.f} once ${q.x.toFixed(2)},${q.y.toFixed(2)},${q.z.toFixed(2)} sonra ${o.p.x.toFixed(2)},${o.p.y.toFixed(2)},${o.p.z.toFixed(2)} s ${T.s.toFixed(1)} v ${T.v.toFixed(1)} yer ${o.yer} zemin ${JSON.stringify(o.zemin)}`); f = o.f; } }
    return L; })).join('\n')); await p.b.close();
})();
