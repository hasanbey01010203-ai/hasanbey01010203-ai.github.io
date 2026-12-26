import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
  ],
});
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript(() => sessionStorage.setItem('kryze-onay:abyssal', '1')); // telif onayı verilmiş say
  p.on("console", (c) => console.log(c.type(), c.text().slice(0, 1300)));
  p.on("pageerror", (e) => console.log(e));
  await p.goto("http://127.0.0.1:4111/abyssal/?cihaz=pc&mod=tek");
  await p.waitForSelector("#play:enabled", { timeout: 18000 });
  const snap = async (name) => {
    await p.waitForTimeout(600);
    await p.screenshot({
      path: "../../" + name + ".jpg",
      quality: 93,
      timeout: 30000,
    });
  };
  await snap("menu");
  await p.setViewportSize({ width: 393, height: 851 });
  await snap("portrait");
  await p.click("#play");
  await p.waitForTimeout(1600);
  await snap("phone");
  await p.setViewportSize({ width: 1280, height: 720 });
  await snap("world");
  await p.keyboard.press("e");
  await snap("store");
} finally {
  await b.close();
}
