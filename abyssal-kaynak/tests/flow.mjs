import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
    "--disable-features=WebRtcHideLocalIpsWithMdns",
  ],
});
const host = "http://127.0.0.1:4111",
  err = [];
async function page(touch = false) {
  const p = await b.newPage({
    viewport: { width: 390, height: 820 },
    hasTouch: touch,
  });
  await p.route("**/*", (r) =>
    r.request().url().startsWith(host) ||
    r.request().url().startsWith("http://127.0.0.1:9101")
      ? r.continue()
      : r.abort(),
  );
  p.on("pageerror", (e) => {
    err.push(e.message);
    console.log(e);
  });
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("resource"))
      console.log(m.text().slice(0, 300));
  });
  // Advance the simulation deterministically. Render selected frames on the software GPU.
  await p.addInitScript(() => {
    const raf = requestAnimationFrame,
      load = HTMLCanvasElement.prototype.getContext;
    let step,
      now,
      render = false;
    window.requestAnimationFrame = (f) => {
      if (
        f.name &&
        f.toString().includes("requestAnimationFrame(") &&
        f.toString().includes(".render(")
      ) {
        step = f;
        return 1;
      }
      return raf(f);
    };
    window.tick = (n, draw = false) => {
      now = now || performance.now();
      for (let i = 0; i < n; i++) {
        render = draw && i === n - 1;
        step((now += 55));
      }
      render = false;
    };
    HTMLCanvasElement.prototype.getContext = function (t, o) {
      const gl = load.call(this, t, o);
      if (t === "webgl2" && gl && !gl.fast) {
        gl.fast = 1;
        for (let fn of [
          "drawElements",
          "drawArrays",
          "drawArraysInstanced",
          "drawElementsInstanced",
          "clear",
        ]) {
          const orig = gl[fn].bind(gl);
          gl[fn] = (...args) => {
            if (render) orig(...args);
          };
        }
      }
      return gl;
    };
  });
  return p;
}
const click = (p, q) => p.evaluate((s) => document.querySelector(s).click(), q);
const ready = (p) =>
  p.waitForFunction(() => document.querySelector("#play:enabled"), undefined, {
    polling: 150,
    timeout: 60000,
  });
const tick = (p, n = 4, r = false) =>
  p.evaluate(([a, b]) => window.tick(a, b), [n, r]);
const key = (p, code, down) =>
  p.evaluate(
    ([code, down]) =>
      window.dispatchEvent(
        new KeyboardEvent(down ? "keydown" : "keyup", { code }),
      ),
    [code, down],
  );
const text = (p, s) =>
  p.evaluate((s) => document.querySelector(s)?.textContent || "", s);
const save = (p) =>
  p.evaluate(() => JSON.parse(localStorage.getItem("abyssal-v1")));
const snap = async (p, id) => {
  await tick(p, 6, true);
  await p.waitForTimeout(550);
  await p.screenshot({ path: "../../" + id + ".jpg", quality: 90 });
};
try {
  if (!process.argv.includes("multi")) {
    const p = await page(true);
    await p.goto(host + "/");
    await p.waitForSelector("[data-oyun=abyssal]");
    assert.equal(await p.locator("[data-oyun]").count(), 7);
    await click(p, "[data-oyun=abyssal]");
    await click(p, "[data-c=mobil]");
    await click(p, "[data-m=tek]");
    await p.waitForURL("**/abyssal/?cihaz=mobil&mod=tek");
    await ready(p);
    console.log("Mobile and solo from site");
    await snap(p, "portrait2");
    await click(p, "#play");
    await key(p, "Space", true);
    await tick(p, 10);
    await key(p, "Space", false);
    await tick(p, 20);
    console.log("cast", await text(p, "#action"));
    for (let i = 0; i < 34 && !/Çek!/.test(await text(p, "#action")); i++)
      await tick(p, 3);
    assert.match(await text(p, "#action"), /Çek!/);
    const action = (down) =>
      p.evaluate((d) => {
        const btn = document.querySelector("#action");
        if (d) btn.setPointerCapture = () => {};
        btn.dispatchEvent(
          new PointerEvent(d ? "pointerdown" : "pointerup", { pointerId: 4 }),
        );
      }, down);
    await action(true);
    for (let i = 0; i < 45; i++) {
      await tick(p, 5);
      if (await text(p, "#panel")) break;
      const width = await p.evaluate(() =>
        parseFloat(document.querySelector("#gauge b")?.style.width || 0),
      );
      if (width > 69) await action(false);
      if (width < 36) await action(true);
    }
    await action(false);
    console.log("catch", await text(p, "#panel"));
    assert.equal((await save(p)).total, 1);
    await snap(p, "catch");
    await click(p, "[data-do^=keep-]");
    assert.equal((await save(p)).tank.length, 1);
    await click(p, "[data-do=boat]");
    await key(p, "KeyW", true);
    await tick(p, 30);
    await key(p, "KeyW", false);
    await snap(p, "boat");
    await click(p, "[data-do=dive]");
    await tick(p, 62);
    await snap(p, "dive");
    assert.match(await text(p, "#gauge"), /Oksijen/);
    await click(p, "[data-do=map]");
    await click(p, "[data-do=travel]");
    await click(p, "[data-do=shop]");
    await click(p, "[data-do=tab-5]");
    await click(p, "[data-do=item-1]");
    await click(p, "[data-do=buy]");
    assert.equal((await save(p)).gear[5], 1);
    await snap(p, "market");
    await click(p, "[data-do=close]");
    await p.goto(host + "/abyssal/", { waitUntil: "commit" }).catch(() => {});
    await p.waitForSelector("[data-c=pc]");
    await click(p, "[data-c=pc]");
    await click(p, "[data-m=tek]");
    await p.waitForURL("**/abyssal/?cihaz=pc&mod=tek");
    await ready(p);
    await click(p, "#play");
    assert.equal((await save(p)).gear[5], 1);
    console.log("Direct entry, PC and shared save OK");
    await p.close();
  }
  if (!process.argv.includes("solo")) {
    const a = await page(),
      p = await page();
    for (const [j, v] of [a, p].entries()) {
      await v.goto(
        host +
          "/abyssal/?cihaz=" +
          (j ? "mobil" : "pc") +
          "&mod=cok&ag=127.0.0.1:9101",
      );
      await ready(v);
      await click(v, "#play");
      await v.waitForSelector("#kop[open]");
      if (j === 0) await v.getByText("Oda kur", { exact: true }).click();
      else {
        const code = await text(a, "#kop .kd");
        await v.locator("#kop input").fill(code);
        await v.getByText("Gir", { exact: true }).click();
      }
      await v.waitForSelector("#kop .kd", { timeout: 30000 });
      console.log("room", await text(v, "#kop .kd"));
    }
    await p.waitForFunction(
      () => document.querySelector(".ko-d")?.textContent === "Online 2",
    );
    for (const v of [a, p]) await v.getByText("Kapat", { exact: true }).click();
    for (let j = 0; j < 6; j++) {
      for (const v of [a, p]) await tick(v, 3);
      await a.waitForTimeout(150);
    }
    for (const v of [a, p])
      assert.equal(await v.locator(".ko-e:not([hidden])").count(), 1);
    console.log("Two clients, visible remote avatars OK");
  }
  assert.deepEqual(err, []);
} finally {
  await b.close();
}
