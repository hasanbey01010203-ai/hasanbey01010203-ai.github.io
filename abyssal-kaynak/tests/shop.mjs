import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { init } from "../src/data.ts";
const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
try {
  const p = await b.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/*", (r) =>
    r.request().url().startsWith("http://127.0.0.1:4111/")
      ? r.continue()
      : r.abort(),
  );
  // Isolated browser, no actual accounts or payments.
  await p.route("**/site/bulut.js", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: 'export const indir=async()=>"",yukle=async()=>false',
    }),
  );
  await p.addInitScript(
    (s) => localStorage.setItem("abyssal-v1", JSON.stringify(s)),
    init(),
  );
  await p.goto("http://127.0.0.1:4111/?abyssal=1-2#magaza");
  await p.waitForSelector('[aria-label="ABYSSAL: Mağazayı aç"]');
  const state = await p.evaluate(async () => {
    const { al, durum } = await import("/site/magaza.js");
    const test = { tl: 250 },
      F = {
        doc() {
          return test;
        },
        async runTransaction(db, fn) {
          await fn({
            get: (r) => ({ data: () => r }),
            update: (r, v) => Object.assign(r, v),
          });
        },
      };
    const buy = (x) => al({ F, db: {}, uid: "test", oyun: "abyssal", ...x });
    const get = () => durum("abyssal");
    const q = get(),
      item = q.liste.find((x) => x.id === "1-2");
    await buy({ urun: item.id, tl: 1 });
    const after = test.tl;
    let duplicate = false,
      funds = false;
    try {
      await buy({ urun: item.id });
    } catch (e) {
      duplicate = !!e.tr;
    }
    try {
      await buy({ tl: 2000 });
    } catch (e) {
      funds = !!e.tr;
    }
    await buy({ tl: 3 });
    return {
      item: get().k.owned.includes(item.id),
      cost: 250 - after,
      price: item.tl,
      duplicate,
      funds,
      delta: after - test.tl,
      gold: get().k.gold - q.k.gold,
      rate: q.oran.n,
    };
  });
  console.log(state);
  assert.ok(state.duplicate && state.funds && state.item);
  assert.equal(state.price, state.cost);
  assert.equal(state.delta, 3);
  assert.equal(state.gold, state.rate * 3);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
