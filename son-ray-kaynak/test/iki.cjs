// ortak: n cihaz aynı odada. ilk cihaz kurucu. tel: hangi harfler telefon
const { chromium } = require('playwright'), fs = require('fs'), SITE = process.env.SITE || '/home/user/hasanbey01010203-ai.github.io/';
exports.oda = async (adlar, o = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] }), P = {}, H = [];
  const mk = async (n, i) => {
    const tel = (o.tel || '').includes(n), c = await b.newContext(tel ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } : { viewport: { width: o.w || 960, height: o.h || 540 } }), p = await c.newPage(); P[n] = p; p.ad = n;
    p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver|software|WebGL-0x/.test(m.text())) { H.push(n + ' ' + m.text()); console.log(n + '[' + m.type() + ']', m.text().slice(0, 400)); } }); p.on('pageerror', e => { H.push(n + ' ' + e.message); console.log(n + '[HATA]', e.message, (e.stack || '').split('\n').slice(0, 4).join(' | ').slice(0, 600)); });
    await p.route(/\/(online|site\/peer)\.js/, r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(SITE + new URL(r.request().url()).pathname.slice(1)) }));
    await p.addInitScript(`try{if(!localStorage.getItem('sonray-ad')){localStorage.setItem('sonray-ad','${n}');localStorage.setItem('sonray-is','${(o.is || {})[n] || 'engineer'}')}}catch{}`);
    await p.goto((o.url || 'http://127.0.0.1:8350/') + '?test=1&ag=localhost:' + (o.port || 9000), { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.hazir', null, { timeout: 60000 }); await p.evaluate(() => { O.cizme = 1; O.kaliteSec('0'); window.bek = s => new Promise(r => setTimeout(r, s * 1000)); window.S = () => O.sim.S; window.K = () => O.sim.kisi(O.ben); });
    p.kur = async f => p.evaluate(f).catch(e => 'HATA ' + e.message.slice(0, 500)); p.cek = async ad => { await p.evaluate(async () => { O.cizme = 0; for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(r)); }); await p.screenshot({ path: ad }); await p.evaluate(() => { O.cizme = 1; }); };
  };
  await Promise.all(adlar.map(mk)); P.b = b; P.H = H; return P;
};
exports.baslat = async (P, k, digerleri, tohum) => { const kod = await P[k].evaluate(async t => { await O.odaKur(O.adOku()); O.basla(t); O.G.kilit = true; return O.ag.kod; }, tohum || 33); for (const n of digerleri) console.log(n, 'katıldı', await P[n].evaluate(async kod => { const t = performance.now(); await O.odaKatil(kod, O.adOku()); while (O.hal !== 'oyun' && performance.now() - t < 25000) await bek(.05); O.G.kilit = true; return O.hal + ' ' + O.ben + ' ' + Math.round(performance.now() - t) + ' ms'; }, kod)); return kod; };
