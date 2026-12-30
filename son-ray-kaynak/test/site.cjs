const { chromium } = require('playwright'); const U = process.argv[2] || 'http://127.0.0.1:8340';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'], ...(process.argv[3] ? { proxy: { server: process.env.HTTPS_PROXY } } : {}) });
  await Promise.all([['pc', { viewport: { width: 800, height: 450 } }], ['tel', { viewport: { width: 780, height: 360 }, hasTouch: true, isMobile: true }]].map(async ([ad, o]) => {
    const c = await b.newContext({ ...o, ignoreHTTPSErrors: !!process.argv[3] }), p = await c.newPage(), H = []; p.on('pageerror', e => H.push(e.message)); p.on('response', r => r.status() >= 400 && H.push(r.status() + ' ' + r.url().slice(0, 90))); p.on('console', m => m.type() === 'error' && H.push(m.text().slice(0, 200)));
    await p.goto(U + '/son-ray/', { waitUntil: 'commit' }); await p.waitForSelector('#kc'); const m = await p.evaluate(() => document.querySelector('#kc')?.innerText.slice(0, 120)); await p.screenshot({ path: `s-${ad}0.png` }); const bas = t => ad === 'pc' ? p.click(t) : p.tap(t); await bas('text=Okudum, onaylıyorum'); await p.waitForFunction('window.hazir', null, { timeout: 50000 }); await p.waitForTimeout(800); await p.screenshot({ path: `s-${ad}1.png` });
    await bas('text=Oyna'); await p.waitForTimeout(400); await bas('.isl button[data-id=miner]'); await bas('text=Yola çık'); await p.waitForTimeout(6500); await p.screenshot({ path: `s-${ad}2.png` });
    console.log(ad, JSON.stringify({ m, d: await p.evaluate(() => [O.hal, O.is, O.G.mob, O.kal.n, O.giris, document.documentElement.className, location.search]), H }));
  })); await b.close();
})();
