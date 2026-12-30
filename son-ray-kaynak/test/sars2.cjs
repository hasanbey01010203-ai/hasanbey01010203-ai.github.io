// Giden trende titreme/kayma ölçümü
const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 640, h: 360 });
  console.log((await p.evaluate(async () => {
    const L = []; O.kaliteSec('0'); O.is = 'engineer'; O.basla(7); O.G.kilit = true; const T = O.sim.S.tren, V = O.oy.goz.clone().constructor, o = O.oy.o; T.s = 200; T.v = 10; T.gaz = 1; T.fren = 0; T.ocak = 1e5; O.sim.kisi('ben').trende = 1; O.tren.guncelle(T, .016, 0);
    for (const [ad, f, p] of [['yük vagonu', 2, new V(.5, 1.3, 1)], ['dam', 2, new V(0, 4.6, 1)], ['kömür kenarı', 1, new V(0, 1.4, -2.6)], ['kabin', 0, new V(-.6, 1.3, 4)]]) {
      O.oy.koy(f, p, .4); O.git(2); const b = o.p.clone(), son = []; let mx = 0, mk = 0, on = null, onn = null, fc = 0, f0 = o.f; for (let i = 0; i < 1200; i++) { const dt = [1 / 60, 1 / 58, 1 / 63, 1 / 30][i % 4]; O.cizme = 1; O._o = o.p.toArray().map(x => x.toFixed(2)); O.kare(dt); mx = Math.max(mx, Math.hypot(o.p.x - b.x, o.p.z - b.z)); if (o.f !== f0) { L.push('  > ' + i + ' ' + f0 + '→' + o.f + ' p ' + o.p.toArray().map(x => x.toFixed(2)) + ' s ' + T.s.toFixed(1) + ' v ' + T.v.toFixed(2) + ' onceki ' + (O._o || []) + ' yer ' + o.yer); fc++; f0 = o.f; } const M = O.tren.V[f].C, l = O.oy.goz.clone().applyMatrix4(M.Mi); if (on) mk = Math.max(mk, l.distanceTo(on)); on = l; }
      L.push(`${ad}: kayma ${mx.toFixed(4)} m, kare başı göz oynaması ${(mk * 1000).toFixed(2)} mm, çerçeve ${o.f} (${fc} değişim), yer ${o.yer}, y ${b.y.toFixed(2)}→${o.p.y.toFixed(2)}, v ${T.v.toFixed(1)} s ${T.s.toFixed(0)}`);
    }
    // vagondan vagona yürüyüş + zıplama
    O.oy.koy(2, new V(0, 1.3, 4), 0); O.git(.3); O.G.b.add('ileri'); let yol = []; for (let i = 0; i < 12; i++) { O.git(.35); yol.push(o.f + ':' + o.p.z.toFixed(1)); } O.G.b.delete('ileri'); L.push('ileri yürüyüş ' + yol.join(' '));
    O.oy.koy(2, new V(0, 1.3, 1), 0); O.git(.3); const z = o.p.z; O.G.don('zip'); O.git(1.5); L.push('zıpla: z farkı ' + (o.p.z - z).toFixed(3) + ' f ' + o.f + ' yer ' + o.yer);
    O.oy.koy(2, new V(0, 1.3, 0), -Math.PI / 2); O.git(.2); O.G.b.add('ileri'); O.git(1.2); O.G.b.delete('ileri'); O.git(1); L.push('yandan atladı f ' + o.f + ' yer ' + o.yer + ' s farkı ' + T.s.toFixed(0)); return L;
  })).join('\n')); await p.b.close();
})();
