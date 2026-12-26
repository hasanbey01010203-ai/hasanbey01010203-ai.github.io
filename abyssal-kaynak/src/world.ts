import * as T from "three";
import { group, shape, batch, drop, V, PI, vessel, marine } from "./models";
import { islands, rand, nearest, clamp, Save } from "./data";
import { wave } from "./ocean";
const cream = "#ffe6ad",
  wood = "#92502c",
  roof = "#cb3c22",
  dark = "#4d3031",
  gold = "#ef9737",
  white = "#fff4dd",
  lit = "!#ffed89";
const biomes = [
  ["#ebc893", "#539845", "#29744a", "#575574"],
  ["#e7b885", "#786184", "#314c65", "#453751"],
  ["#dbf1ff", "#9edbec", "#376a87", "#587dac"],
  ["#53404f", "#c74524", "#913634", "#291f39"],
  ["#d4bc87", "#35ab97", "#217462", "#536c79"],
  ["#967877", "#996697", "#564362", "#393148"],
  ["#e8e5bb", "#b1be69", "#689172", "#75689a"],
  ["#ebbaa5", "#e67994", "#92b573", "#494763"],
  ["#51446f", "#2e8bbc", "#9441b2", "#2d2650"],
  ["#efb75e", "#c4884b", "#458273", "#785349"],
];
type Island = (typeof islands)[number];
export const dock = (o: Island) => o.z - o.r - 8;
export const beach = (o: Island, x: number, z: number) =>
  Math.hypot(x - o.x, z - o.z) - o.r;
export function ground(o: Island, x: number, z: number) {
  if (Math.abs(o.x - x) < 1.66 && z > dock(o) - 1.25 && z < o.z - o.r + 4)
    return 1;
  return clamp(-beach(o, x, z) * 0.46, -14, 1.36);
}
export const chest = (o: Island) => new V(o.x + 7, -5.4, dock(o) - 4);
function pier(p: T.Object3D, span: number) {
  const d = group(p, 0, 0, -span - 8);
  for (let i = 0; i < 29; i++) {
    const z = -1 + i * 0.416;
    shape(
      d,
      0,
      [wood, "#ad6438", "#ba7141", "#a15a32"][i % 4],
      0,
      0.899,
      z,
      3.35 + Math.sin(i) * 0.065,
      0.2,
      0.399,
      0,
      0,
      0.007 * Math.sin(i),
    );
    for (const s of [-1, 1])
      shape(d, 1, dark, s * 1.36, 1, z, 0.049, 0.012, 0.049);
    for (let j = 0; j < 4; j++)
      shape(
        d,
        0,
        "#854424",
        Math.sin(i + 4 * j),
        1,
        z + 0.086 * (j - 1.5),
        0.52 + 0.27 * Math.sin(j * i),
        0.005,
        0.009,
      );
  }
  for (let i = 0; i <= 4; i++)
    for (const side of [-1, 1]) {
      const x = 1.56 * side,
        z = i * 2.64 - 0.79;
      shape(d, 1, wood, x, 0.28, z, 0.31, 3.14, 0.31);
      shape(d, 1, "#d89456", x, 1.855, z, 0.282, 0.014, 0.282);
      for (let a = 0; a < 4; a++)
        shape(d, 1, "#d5a574", x, 1.47 + a * 0.047, z, 0.346, 0.043, 0.346);
      if (i < 4)
        for (let j = 0; j < 8; j++)
          shape(
            d,
            1,
            "#bc874e",
            x,
            1.61 - 0.33 * Math.sin(((j + 0.5) * PI) / 8),
            z + 0.165 + j * 0.33,
            0.054,
            0.355,
            0.054,
            0,
            PI / 2 + 0.37 * Math.cos(((j + 0.5) * PI) / 8),
          );
      if (i === 0 || i === 3) {
        shape(d, 1, dark, x, 1.909, z, 0.325, 0.105, 0.325);
        shape(d, 1, lit, x, 2.139, z, 0.231, 0.406, 0.231);
        for (const dx of [-0.101, 0.101])
          for (const dz of [-0.076, 0.076])
            shape(d, 0, dark, x + dx, 2.14, z + dz, 0.024, 0.408, 0.024);
        shape(d, 2, dark, x, 2.415, z, 0.415, 0.191, 0.415);
        shape(d, 6, gold, x, 2.561, z, 0.107, 0.14, 0.107);
      }
    }
  for (let j = 0; j < 3; j++) {
    let x = 1.086,
      z = 3.4 + j * 0.84;
    shape(d, 1, wood, x, 1.51, z, 0.72, 1.05, 0.72);
    for (let y of [1.12, 1.86, 2.04])
      shape(d, 1, dark, x, y, z, 0.739, 0.074, 0.739);
  }
}
function house(p: T.Object3D, x: number, y: number, z: number, c: string) {
  shape(p, 0, cream, x, y + 1.42, z, 4.3, 2.85, 3.64);
  for (let a of [-1, 1]) {
    shape(p, 0, c, x + a * 1.22, y + 3.34, z, 3.16, 0.24, 4.44, -a * 0.58);
    shape(p, 0, wood, x + 1.99 * a, y + 1.36, z - 1.83, 0.18, 2.83, 0.18);
    shape(p, 0, lit, x + a * 1.34, y + 1.38, z - 1.84, 0.66, 1.01, 0.12);
    shape(p, 0, dark, x + a * 1.34, y + 1.38, z - 1.92, 0.072, 1.01, 0.04);
  }
  shape(p, 0, wood, x, y + 1, z - 1.844, 1.11, 2.11, 0.18);
  shape(p, 0, wood, x + 1.2, y + 3.73, z + 0.75, 0.58, 1.75, 0.57);
}
function beacon(p: T.Group, h: number) {
  let b = group(p, 0, h, 0);
  for (let j = 0; j < 5; j++) {
    let d = 5 - j * 0.41;
    shape(b, 1, j % 2 ? roof : white, 0, j * 2.26 + 1.12, 0, d, 2.27, d);
  }
  for (let j of [1, 5, 9])
    shape(b, 0, "#392f42", 0, j, 1.28 + (9 - j) * 0.12, 0.59, 1.18, 0.65);
  for (let y of [11.3, 13.85]) shape(b, 1, dark, 0, y, 0, 4.65, 0.37, 4.65);
  shape(b, 1, lit, 0, 12.58, 0, 3.12, 2.45, 3.12);
  for (let i = 0; i < 10; i++)
    shape(
      b,
      1,
      dark,
      1.62 * Math.sin(i * 0.628),
      12.6,
      1.62 * Math.cos(i * 0.628),
      0.16,
      2.5,
      0.16,
    );
  shape(b, 2, roof, 0, 15.02, 0, 5, 2.19, 5);
  shape(b, 1, dark, 0, 16.6, 0, 0.15, 2.08, 0.15);
  shape(b, 0, roof, 0.92, 17.12, 0, 1.79, 0.87, 0.09);
}
function land(p: T.Group, o: Island, detail: boolean) {
  const { r, i, region: b } = o,
    [sand, grass, leaf, rock] = biomes[b],
    random = rand(957 * i + 221);
  shape(p, 5, sand, 0, -1, 0, r * 2.36, 4.86, r * 2.36);
  shape(p, 1, grass, 0, 1, 0, r * 1.59, 0.84, r * 1.59);
  let h = i === 1 ? 7 : 4 + random() * 11;
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4,
      x = Math.sin(a) * r * 0.31,
      z = Math.cos(a) * r * 0.3;
    shape(p, 3, rock, x, 1, z, 7 + random() * 4, h * random() + 4, 7, 0.23);
    shape(p, 3, grass, x, 2.31, z, 8.4, 4.16, 7.35);
  }
  shape(p, 3, rock, 0, h * 0.41, 0, r * 0.89, h * 1.23, r * 0.86);
  shape(p, 3, grass, 0, h * 0.91, 0, r * 0.64, 2.72, r * 0.65);
  if (i === 0 || i === 1 || i === 29 || i % 13 === 0) beacon(p, h);
  else if (b === 3) {
    shape(p, 5, rock, 0, h, 0, 11, 12, 12);
    shape(p, 1, "!#ff7121", 0, h + 6, 0, 8.5, 0.65, 8.5);
  } else if (b === 4 || b === 9) {
    for (let k = -2; k <= 2; k++)
      shape(p, 5, cream, k * 2, h + 4, 0, 1.36, 8, 1.36);
    shape(p, 0, gold, 0, h + 8, 0, 11, 0.76, 3);
  } else if (b === 6) {
    for (let k = -1; k <= 1; k++) {
      shape(p, 3, grass, k * 6, h + 8 + k * 3, 0, 9, 5, 8);
      house(p, k * 6, h + 10 + k * 3, 0, roof);
    }
  } else
    for (let k = 0; k < 4 + (i % 5); k++)
      shape(
        p,
        7,
        b === 2 ? white : leaf,
        random() * 8 - 4,
        h,
        random() * 6 - 3,
        4,
        7 + random() * 18,
        3,
        random() - 0.5,
      );
  for (let j = 0; j < (detail ? 32 : 12); j++) {
    const a = j * 2.4,
      rad = r * (0.53 + random() * 0.25),
      x = Math.sin(a) * rad,
      z = Math.cos(a) * rad;
    if (Math.abs(x) < 3.2 && z < 0) continue;
    const t = group(p, x, 1.4, z),
      l = 2.6 + random() * 5;
    t.rotation.y = a;
    t.rotation.z = 0.3 * (random() - 0.5);
    shape(t, 5, wood, 0, l * 0.5, 0, 0.48, l, 0.48);
    if (b === 0 || b === 1 || b === 9)
      for (let k = 0; k < (detail ? 9 : 5); k++) {
        const g = group(t, 0, l, 0);
        g.rotation.y = k * 2.4;
        shape(
          g,
          7,
          k % 2 ? leaf : "#8eaf39",
          1.12,
          0.31,
          0,
          3,
          0.62,
          1.11,
          0.31,
        );
        if (detail)
          shape(
            g,
            7,
            k % 2 ? leaf : "#74972b",
            2.44,
            0.05,
            0,
            2.38,
            0.48,
            0.861,
            -0.62,
          );
      }
    else if (b === 7) {
      shape(t, 4, grass, 0, l, 0, 4, 2.5, 4);
      shape(t, 4, grass, 1, l - 1, 0, 3, 2, 3);
    } else
      for (let s = 0; s < 3; s++)
        shape(
          t,
          2,
          s === 2 && b === 2 ? white : leaf,
          0,
          l * 0.6 + s * 1.31,
          0,
          4 - s,
          4,
          4 - s,
        );
  }
  for (let k = 0; k < 3; k++) {
    const a = k * 1.71 + 0.8;
    house(
      p,
      Math.sin(a) * r * 0.65,
      1.4,
      Math.cos(a) * r * 0.65,
      k % 2 ? leaf : roof,
    );
  }
  if (!detail) return;
  pier(p, r);
  for (let i = 0; i < 56; i++) {
    const a = random() * PI * 2,
      x = Math.cos(a),
      z = Math.sin(a);
    if (Math.abs(x) < 0.2 && z < 0) continue;
    shape(p, 3, rock, x * r, -0.11, z * r, 2, random() * 2.75, 2, 0.37);
    shape(
      p,
      7,
      i % 2 ? "#fa7151" : "#ffdf6f",
      x * r * 0.78,
      1.49,
      z * r * 0.78,
      0.31,
      0.56,
      0.38,
      0.5,
    );
    const d = r + 8 + random() * 14;
    for (let k = -1; k <= 1; k++)
      shape(
        p,
        5,
        ["#e15667", "#c664bf", "#319696"][i % 3],
        x * d,
        -7.06,
        z * d,
        0.49,
        random() * 4.3,
        0.52,
        k * 0.41,
      );
  }
  shape(p, 1, "#417679", 0, -9, 0, 90, 1.34, 90);
  const g = group(p, 7, -5.84, -r - 12);
  shape(g, 0, wood, 0, 0, 0, 1.8, 1, 1);
  shape(g, 1, gold, 0, 0.393, 0, 1.07, 1.85, 1.07, PI / 2);
  shape(g, 0, lit, 0, 0.18, 0.53, 0.34, 0.41, 0.11);
  if (i < 30) {
    for (let k = 0; k < 9; k++) {
      let a = (k * PI) / 8;
      shape(
        g,
        3,
        rock,
        3.4 * Math.cos(a),
        3.71 * Math.sin(a) - 0.52,
        -1.36,
        2.36,
        2.75,
        6.83,
        -a,
      );
    }
  }
  if (i % 3 === 0) {
    const wreck = vessel(g, 6);
    wreck.position.set(-17, -2, -4);
    wreck.rotation.z = 0.87;
    wreck.scale.setScalar(2.7);
  }
  if (i % 4 === 0) {
    for (let x = -2; x <= 2; x++)
      shape(g, 1, cream, x * 2 + 9, 1.14, 2, 1, 6.43, 1);
    shape(g, 0, cream, 9, 4.25, 2, 11, 1, 3);
  }
}
export function world(scene: T.Scene, low: boolean, s: Save) {
  const chunks = new Map<number, { obj: T.Group; detail: boolean }>();
  const ship = vessel(scene, 6);
  ship.scale.setScalar(2.4);
  const birds = Array.from({ length: 11 }, () => {
    const g = group(scene);
    for (let i of [-1, 1])
      shape(g, 7, "#493948", i * 0.41, 0, 0, 1, 0.154, 0.33, i * 0.39);
    return g;
  });
  const shoal = Array.from({ length: low ? 6 : 12 }, (_, i) =>
    marine(scene, i),
  );
  const reef = group(scene);
  const coralRand = rand(384);
  for (let j = 0; j < 70; j++) {
    const x = coralRand() * 35 - 17,
      z = -coralRand() * 22 + 6;
    if (Math.hypot(x - 7, z + 4) < 4) continue;
    const c = ["#ff605b", "#f5ba36", "#8155af", "#08ac98", "#ef7a96"][j % 5];
    const base = group(reef, x, -8.42, z);
    shape(base, 3, "#294858", 0, 0.05, 0, 2.68, 1.43, 1.8);
    for (let k = -1; k <= 1; k++) {
      const l = coralRand() * 2 + 0.6;
      shape(base, 5, c, 0.36 * k, l * 0.53 + 0.42, 0, 0.24, l, 0.27, -k * 0.41);
      shape(base, 4, c, 0.36 * k + k * l * 0.18, l + 0.34, 0, 0.29, 0.3, 0.29);
    }
  }
  batch(reef);
  const npcs = [-1, 1].map((side, j) => {
    const n = group(scene);
    shape(n, 5, j ? roof : "#244667", 0, 0.78, 0, 0.86, 1.15, 0.73);
    shape(n, 4, "#ea9d73", 0, 1.55, 0, 0.79, 0.79, 0.79);
    shape(n, 1, cream, 0, 1.87, 0, 1.14, 0.14, 1.14);
    shape(n, 5, cream, 0, 2, 0, 0.77, 0.34, 0.77);
    for (let a of [-1, 1]) {
      shape(n, 0, dark, a * 0.19, 0.24, 0, 0.26, 0.47, 0.35);
      shape(n, 4, dark, a * 0.14, 1.59, 0.36, 0.065, 0.11, 0.065);
    }
    shape(n, 7, lit, 0, 2.68, 0, 0.34, 0.61, 0.34);
    return batch(n);
  });
  let clock = -1,
    home: T.Group;
  function buildHome() {
    if (home) drop(home);
    home = group(scene, -7, 1.4, 15);
    if (s.owned.includes("8-1")) house(home, 0, 0, 0, "#108691");
    if (s.owned.includes("8-2")) {
      shape(home, 0, "#21869e", 0, 0.91, -2, 3.9, 1.86, 0.22);
      for (let i of [-1, 1])
        shape(home, 0, wood, 2 * i, 1, -2.74, 0.18, 2, 1.64);
    }
    if (s.owned.includes("8-3"))
      for (let j = 0; j < 12; j++)
        shape(
          home,
          7,
          j % 2 ? roof : gold,
          j * 0.32 - 1.7,
          0.49,
          -3.38,
          0.36,
          1.33,
          0.41,
          0.39,
        );
  }
  buildHome();
  return {
    buildHome,
    step(t: number, pos: T.Vector3, amp: number) {
      if (t > clock) {
        clock = t + 0.44;
        for (const o of islands) {
          const d = Math.hypot(pos.x - o.x, pos.z - o.z),
            detail = d < (low ? 54 : 85),
            old = chunks.get(o.i);
          if (d > (low ? 165 : 256)) {
            if (old) {
              drop(old.obj);
              chunks.delete(o.i);
            }
            continue;
          }
          if (old?.detail === detail) continue;
          if (old) drop(old.obj);
          const obj = group(scene, o.x, 0, o.z);
          land(obj, o, detail);
          batch(obj);
          chunks.set(o.i, { obj, detail });
        }
      }
      ship.position.set(
        -26 + Math.sin(t * 0.043) * 10,
        wave(-14, -46, t, amp),
        -46,
      );
      ship.rotation.y = -1;
      ship.rotation.z = Math.sin(t) * 0.043;
      birds.forEach((b, i) => {
        b.position.set(
          Math.cos(i * 34 + t * 0.12) * 26,
          6 + (i % 4) + Math.sin(i + t * 0.65) * 1.5,
          -39 + Math.sin(i) * 13,
        );
        b.rotation.z = Math.sin(i + t * 0.9) * 0.29;
        b.scale.y = 0.65 + 0.45 * Math.sin(i + t * 4);
      });
      const o = nearest(pos.x, pos.z);
      reef.position.set(o.x, 0, dock(o));
      reef.visible = pos.y < -0.6;
      npcs.forEach((n, i) => {
        n.position.set(
          o.x + (i ? 1 : -1) * 1.02,
          1,
          dock(o) + 8.6 + i * 1.68 + Math.sin(t * 0.63 + i) * 0.35,
        );
        n.rotation.y = Math.atan2(pos.x - n.position.x, pos.z - n.position.z);
      });
      shoal.forEach(({ root, tail }, i) => {
        let a = t * 0.54 + i * 14;
        root.position.set(
          o.x + Math.sin(a) * (5 + i * 0.28),
          -1.67 + Math.cos(i + t) - (i % 2) * 3.74,
          dock(o) - 6 + Math.cos(a) * 3,
        );
        root.rotation.y = a;
        tail.rotation.y = Math.sin(i + t * 8) * 0.6;
      });
    },
  };
}
