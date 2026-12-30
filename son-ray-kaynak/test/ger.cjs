const { ac } = require('./ort.cjs');
(async () => {
  const p = await ac({ w: 800, h: 450 }); await p.evaluate(() => { O.elle = 0; O.test = 0; O.kaliteSec('0'); }); 
  await p.click('text=Oyna'); await p.click('.isl button[data-id=werewolf]'); await p.click('text=Yola çık'); await p.waitForTimeout(900); await p.screenshot({ path: 'r0.png' });
  await p.waitForTimeout(7500); console.log('hal', await p.evaluate(() => [O.hal, O.is, O.giris, O.G.kilit, O.ses.c?.state])); await p.keyboard.down('KeyW'); await p.waitForTimeout(1200); await p.keyboard.up('KeyW'); console.log('W', await p.evaluate(() => O.oy.dunyaYer.toArray().map(x => +x.toFixed(2))));
  await p.mouse.move(400, 200); await p.mouse.move(470, 220, { steps: 5 }); await p.waitForTimeout(200); console.log('fare yaw', await p.evaluate(() => O.oy.o.yaw)); await p.screenshot({ path: 'r1.png' });
  await p.evaluate(() => { O.G.cikti = () => O.duraklat(); O.duraklat(); }); await p.waitForTimeout(400); await p.screenshot({ path: 'r2.png' }); await p.click('text=Ayarlar'); await p.waitForTimeout(300); await p.screenshot({ path: 'r3.png' }); await p.click('text=Tamam'); await p.click('text=Kontroller'); await p.waitForTimeout(300); await p.screenshot({ path: 'r4.png' }); await p.click('text=Tamam'); await p.click('text=Devam et'); await p.waitForTimeout(300);
  await p.evaluate(() => O.belge(0)); await p.waitForTimeout(500); await p.screenshot({ path: 'r5.png' }); await p.keyboard.press('KeyE'); await p.waitForTimeout(400); console.log('belge kapandı', await p.evaluate(() => [O.ay.pen?.ad, O.okuyor]));
  await p.evaluate(() => { O.sim.S.gun = .77; }); await p.waitForTimeout(6000); console.log('gece', await p.evaluate(() => [O.sim.S.gun, O.sim.S.kizil, O.kurt, O.oy.kat.kos, document.querySelector('#is').innerText])); await p.screenshot({ path: 'r6.png' });
  await p.evaluate(() => O.menu()); await p.waitForTimeout(1500); console.log('menü', await p.evaluate(() => O.hal)); await p.screenshot({ path: 'r7.png' }); console.log('hata', p.hata.length); await p.b.close();
})();
