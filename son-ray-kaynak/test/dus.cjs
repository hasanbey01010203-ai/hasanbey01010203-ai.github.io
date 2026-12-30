const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 640, h: 360 });
  console.log((await p.evaluate(async () => {
    const L = []; O.kaliteSec('0'); O.is = 'engineer'; O.basla(7); O.G.kilit = true; const T = O.sim.S.tren, V = O.oy.goz.clone().constructor, o = O.oy.o; T.s = 200; T.v = 10; T.gaz = 1; T.fren = 0; T.ocak = 1e5; O.tren.guncelle(T, .016, 0);
    O.oy.koy(1, new V(0, 1.4, -2.6), .4); let f = -9; for (let i = 0; i < 1500; i++) { O.cizme = 1; O.kare(1 / 60); if (o.f !== f || i % 300 === 0) { L.push(`${i} f${f}→${o.f} p ${o.p.x.toFixed(2)},${o.p.y.toFixed(2)},${o.p.z.toFixed(2)} s ${T.s.toFixed(0)} v ${T.v.toFixed(1)}`); f = o.f; } }
    for (const x of [1, 1.2]) { O.oy.koy(2, new V(x, 1.3, -4), 0); if (T.v < 1) { T.s = 1200; T.v = 10; T.gaz = 1; T.fren = 0; O.tren.guncelle(T, .016, 0); } O.git(.2); O.G.b.add('ileri'); let y = []; for (let i = 0; i < 9; i++) { O.git(.4); y.push(o.f + ':' + o.p.x.toFixed(1) + ',' + o.p.y.toFixed(1) + ',' + o.p.z.toFixed(1)); } O.G.b.delete('ileri'); L.push('x=' + x + ' ' + y.join(' | ')); } return L;
  })).join('\n')); await p.b.close();
})();
