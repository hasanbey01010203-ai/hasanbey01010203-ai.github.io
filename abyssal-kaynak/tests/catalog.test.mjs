import test from "node:test";
import assert from "node:assert/strict";
import {
  init,
  fish,
  islands,
  spawn,
  tasks,
  shelves,
  rand,
  level,
} from "../src/data.ts";
import { store, key, goods } from "../public/goods.js";
test("Each nonstarter upgrade has a VIP price and can also be earned for gold", () => {
  const s = init();
  assert.equal(new Set(goods.map((q) => q.id)).size, goods.length);
  assert.deepEqual(
    shelves.map((g) => g.length),
    [100, 35, 50, 30, 25, 40, 4, 7, 4],
  );
  const list = store.liste(s);
  assert.equal(list.length, goods.length - s.owned.length);
  for (const item of list) {
    const q = goods.find((q) => q.id === item.id);
    assert.ok(q.price > 0 && item.tl > 0 && Number.isInteger(item.tl));
    item.al(s);
    item.al(s);
    assert.equal(s.owned.filter((x) => x === q.id).length, 1);
  }
  assert.equal(
    store.liste(s).every((q) => q.yok),
    true,
  );
  assert.equal(store.anahtar(), key);
  const amount = store.oran(s).n;
  s.xp = 5000;
  assert.ok(store.oran(s).n > amount);
  store.ver(s, amount);
  assert.equal(s.gold, 120 + amount);
  assert.equal(level(1e12), 1000);
});
test("Distinct species, non-overlapping shores and attainable local collections", () => {
  const s = init(),
    r = rand(11);
  assert.equal(islands.length, 60);
  assert.equal(new Set(fish.map((f) => f.name)).size, 500);
  assert.equal(
    new Set(islands.flatMap((o) => tasks(s, o.i).map((q) => q.id))).size,
    360,
  );
  for (const a of islands) {
    for (const b of islands)
      if (a.i !== b.i)
        assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > a.r + b.r + 15, a.name);
    for (let j = 0; j < 90; j++) {
      const c = spawn(s, a.i % 50, j % 2 === 1, j % 5, j % 4, r(), r);
      assert.equal(fish[c.id].i, a.i % 50);
      assert.ok(c.value > 0 && c.kg > 0);
    }
  }
});
test("Every regional boss can be called by a skilled cast without a purchase", () => {
  const s = init();
  for (let r = 0; r < 10; r++) {
    const i = r * 5 + 4;
    s.relics.push(i);
    for (let k = 0; k < 3; k++) s.records[50 * r + k] = 0.5;
    const c = spawn(s, i, false, 0, 0, 0.92, () => 0.15);
    assert.equal(c.id, r * 50 + 49);
    assert.ok(fish[c.id].boss);
  }
});
