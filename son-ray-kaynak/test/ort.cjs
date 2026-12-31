const { chromium, devices } = require('playwright');
exports.ac = async (o = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext(o.tel ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: o.dpr || 1 } : { viewport: { width: o.w || 1280, height: o.h || 720 } });
  const p = await c.newPage(); p.hata = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver|software/.test(m.text())) { p.hata.push(m.text()); console.log('[' + m.type() + ']', m.text().slice(0, 600)); } });
  p.on('pageerror', e => { p.hata.push(e.message); console.log('[HATA]', e.message, (e.stack || '').split('\n').slice(0, 4).join(' | ')); });
  await p.goto((o.url || 'http://127.0.0.1:8350/') + '?test=1', { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.hazir', null, { timeout: 20000 });
  // elle adım: gerçek zamandan bağımsız
  await p.evaluate(() => { O.elle = 1; O.git = (sn, dt = 1 / 60) => { O.cizme = 1; for (let i = 0; i < sn / dt; i++) O.kare(dt); O.cizme = 0; }; O.ciz = () => O.kare(1 / 240); });
  p.cek = async ad => { await p.evaluate(() => { O._d ??= {bx:0,by:0}; }); await p.evaluate(() => { O.ciz(); if (O.hal === 'oyun' && !O.elGizle) for (let i = 0; i < 20; i++) O.eller.guncelle(.03, O._d); O.ciz(); }); await p.screenshot({ path: ad }); }; p.b = b; return p;
};
