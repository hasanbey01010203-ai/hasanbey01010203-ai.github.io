const { ac } = require('./ort.cjs'); (async () => {
  const p = await ac(); await p.addScriptTag({ path: __dirname + '/bot.js' }); await p.evaluate(() => { O.basla(5); });
  // 50 km golyat
  for (const [n, d] of [[50, 150], [100, 150]]) {
    await p.evaluate(([n, d]) => { const S = O.sim.S, T = S.tren; T.s = n * 100 - d; T.v = 0; T.gaz = 0; T.fren = 1; O.tren.guncelle(T, .016, 0); O.kare(.016); O.dunya.guncelle(T.s, true); const q = yer2(n * 100 - 88, 4); O.oy.koy(-1, q, 0); function yer2(s, u) { const a = O.yer(s, u); return O.oy.o.p.clone().set(a.x, a.ry + 1, a.z); } S.kisi.ben.can = 1e5; S.gun = .4; O.git(2.5); O.sim.S.canli.forEach(m => { const x = m.w.x - O.oy.goz.x, z = m.w.z - O.oy.goz.z; O.oy.o.yaw = Math.atan2(-x, -z); }); O.oy.pitch = .02; O.elGizle = 1; }, [n, d]);
    await p.cek('/tmp/claude-0/s/992365255659/scratchpad/sr/test/P' + n + 'a.png');
    console.log(n, JSON.stringify(await p.evaluate(() => ({ e: O.sim.S.edi, c: [...O.sim.S.canli.values()].map(m => [m.tip, m.can | 0, O.ters(m.w.x, m.w.z).s | 0, O.ters(m.w.x, m.w.z).u | 0]) }))));
    await p.evaluate(() => { O.git(6); const m = [...O.sim.S.canli.values()].find(m => ['golyat', 'makine'].includes(m.tip)); const x = m.w.x - O.oy.goz.x, z = m.w.z - O.oy.goz.z; O.oy.o.yaw = Math.atan2(-x, -z); O.oy.pitch = .1; });
    await p.cek('/tmp/claude-0/s/992365255659/scratchpad/sr/test/P' + n + 'b.png');
    await p.evaluate(() => { const m = [...O.sim.S.canli.values()].find(m => ['golyat', 'makine'].includes(m.tip)); O.sim.suru.hasar(m, 1e6, 'ben', m.w); O.git(4); });
    console.log(n, JSON.stringify(await p.evaluate(() => ({ e: O.sim.S.edi, d: O.sim.durak(O.sim.S.tren.s), es: [...O.sim.S.esya.values()].map(e => e.tip) }))));
  }
  console.log('hata', p.hata.length); await p.b.close(); })();
