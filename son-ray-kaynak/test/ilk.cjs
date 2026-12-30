const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log('[' + m.type() + ']', m.text().slice(0, 700)); });
  p.on('pageerror', e => console.log('[HATA]', e.message, (e.stack || '').split('\n').slice(0, 4).join(' | ')));
  await p.goto('http://127.0.0.1:8350/?test=1', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction('window.hazir', null, { timeout: 60000 }).catch(e => console.log('acilmadi', e.message.slice(0, 100)));
  await p.screenshot({ path: 'i1.png' });
  console.log(JSON.stringify(await p.evaluate(() => ({ hal: window.O?.hal, ui: document.querySelector('#ui')?.innerText.slice(0, 200), ucgen: O?.R?.info.render.triangles, cagri: O?.R?.info.render.calls }))));
  await b.close();
})();
