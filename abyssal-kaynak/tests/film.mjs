import { chromium } from "playwright-core";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  await p.addInitScript(() => sessionStorage.setItem('kryze-onay:abyssal', '1')); // telif onayı verilmiş say
  p.on("pageerror", console.error);
  await p.addInitScript(() => {
    let f,
      t = 0;
    window.requestAnimationFrame = (cb) => {
      f = cb;
      return 2;
    };
    window.step = () => {
      if (!t) t = performance.now();
      f((t += 50));
      return document
        .querySelector("#view")
        .toDataURL("image/jpeg", 0.96)
        .split(",")[1];
    };
  });
  await p.goto("http://127.0.0.1:4111/abyssal/?cihaz=pc&mod=tek");
  await p.waitForFunction(
    () => document.querySelector("#play")?.disabled === false,
    undefined,
    { polling: 250, timeout: 60000 },
  );
  fs.mkdirSync("../../frames", { recursive: true });
  for (let i = 0; i < 110; i++) {
    const data = await p.evaluate(() => window.step());
    fs.writeFileSync(
      "../../frames/" + String(i).padStart(3, "0") + ".jpg",
      Buffer.from(data, "base64"),
    );
    if (i % 20 === 0) console.log(i);
  }
} finally {
  await b.close();
}
