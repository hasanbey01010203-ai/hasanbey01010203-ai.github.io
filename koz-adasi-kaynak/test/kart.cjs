// Vite açıkken seçim kartlarının iki hâlini aynı poz ve ışıkla yeniden üret.
const { chromium } = require('playwright');
const fs = require('node:fs'), path = require('node:path');
const D = path.resolve(__dirname, '../oyun/public/kart');
fs.mkdirSync(D, {recursive:true});
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  try {
    const s = await b.newPage({viewport:{width:1060,height:980}});
    const errors=[];
    s.on('pageerror', e => errors.push(e));
    await s.goto('http://127.0.0.1:8360/kart.html');
    await s.waitForFunction(()=>window.hazir);
    const adlar = await s.evaluate(async () => Object.keys((await import('/src/donusum.js')).DONUSUM));
    for (const ad of adlar) for (const k of [0,1]) {
      const uri = await s.evaluate(([ad,k])=>kart(ad,{k}),[ad,k]);
      if (!uri.startsWith('data:image/webp;base64,')) throw Error(ad+' WebP yazılamadı');
      fs.writeFileSync(path.join(D,ad+(k?'_k':'')+'.webp'),Buffer.from(uri.split(',')[1],'base64'));
    }
    if (errors.length) throw errors[0];
    console.log(2*adlar.length+' kart oluşturuldu');
  } finally { await b.close(); }
})();
