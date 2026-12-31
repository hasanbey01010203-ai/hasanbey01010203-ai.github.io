// Klavyeyle 0 → 10 km → çıkış: gerçek tuş girdileriyle oynanır
const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 640, h: 360 }); 
  const r = await p.evaluate(async () => {
    const L = [], G = O.G, not = (...a) => L.push(a.map(x => typeof x === 'number' ? +x.toFixed(2) : x).join(' ')); O.kaliteSec('0'); O.is = 'engineer'; O.basla(5); G.kilit = true; const V = O.oy.goz.clone().constructor; const S = O.sim.S, T = S.tren, o = O.oy.o;
    const bak = p => { const d = p.clone().sub(O.oy.goz), C = O.tren.V, yw = o.f >= 0 ? C[o.f].C.yaw : 0; o.yaw = Math.atan2(-d.x, -d.z) - yw; O.oy.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); };
    const adim = sn => O.git(sn), dun = (i, v) => v.clone().applyMatrix4(O.tren.V[i].C.M);
    // f: hedef çerçeve yeri (vagon i yereli) — oraya doğru yürü
    const yuru = (hed, en = 12, m = .45) => { let t = 0; while (t < en) { const p = hed(), d = p.clone().sub(O.oy.dunyaYer); d.y = 0; if (d.length() < m) break; const q = O.oy.goz.clone().add(d); bak(q); G.b.add('ileri'); adim(1 / 30); t += 1 / 30; } G.b.delete('ileri'); adim(.15); return t < en; };
    const bas = (k, sn = .05) => { G.don(k); adim(1 / 60); G.birak(k); adim(sn); };
    // perondan kabine
    adim(1); not('basla', o.f, o.p.y); not('kabine yakin', yuru(() => dun(0, new V(3.2, 1.25, 4.6)))); not('kabinde', yuru(() => dun(0, new V(.2, 1.25, 4.2))), 'f', o.f);
    const kurekle = () => { yuru(() => dun(0, new V(-.1, 1.25, 5.0)), 5, .3); yuru(() => dun(1, new V(0, 1.25, -2.4)), 6, .4); bak(dun(1, O.tren.V[1].B.al)); adim(.1); bas('kul', .45); const a = O.sim.kisi('ben').tasi; yuru(() => dun(0, new V(0, 1.25, 3.4)), 6, .3); bak(dun(0, O.tren.V[0].B.ocak)); adim(.1); bas('kul', .5); return a; };
    for (let i = 0; i < 2; i++) { const k = kurekle(); if (i < 1 || !k) not('kürek', k, 'ocak', T.ocak, 'vagon', T.komur, 'f', o.f); }
    not('ocak', T.ocak, 'vagon', T.komur); const kol = dun(0, O.tren.V[0].B.gaz.clone().add(new V(0, .42, .1))); yuru(() => dun(0, new V(.85, 1.25, 3.1)), 5, .25); bak(kol); adim(.1); bas('kul', .1); not('kol tutuldu', O.sur); G.b.add('ileri'); adim(1.6); G.b.delete('ileri'); not('gaz', T.gaz, 'fren', T.fren);
    let t = 0, mx = 0; const y0 = T.ocak; while (T.s < 940 && t < 260) { adim(1); t++; mx = Math.max(mx, T.v); if (t === 20) not('20sn hız', T.v, 's', T.s); if (T.ocak < .05 && T.v < .3) { not('KÖMÜR BİTTİ', T.s); break; } if (T.ocak < 2 && !T.komur) { T.komur += 3; not('damar (elle eklendi)', T.s); } if (T.ocak < 2 && T.komur >= 1) { bas('kul', .1); kurekle(); if (T.komur) kurekle(); t += 12; yuru(() => dun(0, new V(.85, 1.25, 3.1)), 5, .25); bak(dun(0, O.tren.V[0].B.gaz.clone().add(new V(0, .42, .1)))); adim(.1); bas('kul', .1); if (!O.sur) { not('kolu tutamadı'); break; } } }
    not('940 m', T.s, 'süre', t, 'en hızlı', mx, 'ocak', T.ocak, 'vagon', T.komur); t = 0; while (T.v > .02 && t < 60) { adim(.5); t += .5; } not('durdu', T.s, 'gaz', T.gaz, 'sığınak', S.sonSiginak, 'kapı', JSON.stringify(S.kapi));
    if (O.sur) bas('kul', .1); const P = [...O.dunya.P.values()].find(p => p.durak === 1000), et = O.dunya.etk.find(e => e.tip === 'sandik');
    yuru(() => dun(0, new V(0, 1.25, 4.6)), 5, .3); yuru(() => dun(0, new V(4, 1.25, 4.6)), 6); not('perona indi f', o.f, 'yer', o.yer); const n = O.dunya.etk.find(e => e.id === 'sandik1000'); 
    yuru(() => n.p.clone(), 14, 1.5); bak(n.p); adim(.1); bas('kul', .8); not('sandık', S.sandik[1000], 'kömür', [...S.esya.values()].filter(e => e.tip === 'komur').length);
    for (let i = 0; i < 2; i++) { const c = [...S.esya.values()].filter(e => e.tip === 'komur' && e.p.distanceTo(n.p) < 5)[0]; if (!c) { not('kömür yok'); break; } yuru(() => c.p.clone(), 8, 1.1); bak(c.p.clone().setY(c.p.y + .25)); adim(.1); bas('tasi', .3); const al = O.sim.kisi('ben').tasi; yuru(() => dun(1, new V(3.4, 1.25, -2.6)), 14); yuru(() => dun(1, new V(.4, 1.25, -2.5)), 8, .4); bak(dun(1, O.tren.V[1].B.al)); adim(.1); const once = T.komur; bas('kul', .3); not('kömür', al > 0, 'vagon', once, '→', T.komur); yuru(() => dun(1, new V(3.4, 1.25, -2.6)), 6); }
    const kk = O.dunya.etk.find(e => e.tip === 'kapikol' && e.s === 1000); yuru(() => kk.p.clone(), 25, 1.6); bak(kk.p); adim(.1); bas('kul', 2.5); not('çıkış', S.kapi.cikis10, 'uzaklık', kk.p.distanceTo(O.oy.goz)); not('kare', o.f, o.p.y);
    yuru(() => dun(0, new V(4, 1.25, 4.6)), 25); yuru(() => dun(0, new V(.2, 1.25, 4.2)), 6, .4); yuru(() => dun(0, new V(.85, 1.25, 3.1)), 5, .25); bak(dun(0, O.tren.V[0].B.gaz.clone().add(new V(0, .42, .1)))); adim(.1); bas('kul', .1); G.b.add('ileri'); adim(1.6); G.b.delete('ileri'); adim(25); not('yola çıktı s', T.s, 'v', T.v, 'çıkış kapısı', S.kapi.cikis10, 'sur', O.sur, 'ocak', T.ocak); return L;
  }).catch(e => [e.message + e.stack]); console.log(r.join('\n')); await p.cek('oy2.png'); await p.b.close();
})();
