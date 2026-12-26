import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { colors } from "../public/goods.js";
import { fish, rand } from "./data";
export const V = T.Vector3,
  PI = Math.PI;
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  let o = new T.Group();
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
const geos = [
  new T.BoxGeometry(),
  new T.CylinderGeometry(0.5, 0.5, 1, 12),
  new T.ConeGeometry(0.5, 1, 9),
  new T.DodecahedronGeometry(0.5),
  new T.SphereGeometry(0.5, 14, 9),
  new T.CylinderGeometry(0.36, 0.5, 1, 12),
  new T.TorusGeometry(0.46, 0.04, 5, 24),
  new T.OctahedronGeometry(0.5),
];
const mats = new Map<string, T.Material>();
export function shape(
  p: T.Object3D,
  type: number,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rz = 0,
  rx = 0,
  ry = 0,
) {
  if (!mats.has(c))
    mats.set(
      c,
      c.startsWith("!")
        ? new T.MeshBasicMaterial({ color: c.slice(1) })
        : new T.MeshStandardMaterial({
            color: c,
            roughness: 0.78,
            metalness: c === "#ffb44a" ? 0.48 : 0.03,
          }),
    );
  const m = new T.Mesh(geos[type], mats.get(c));
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.rotation.set(rx, ry, rz, "YXZ");
  m.castShadow = m.receiveShadow = true;
  p.add(m);
  return m;
}
// Batch static parts by geometry and shading, keeping one instance color per piece.
export function batch(p: T.Group) {
  const parts = new Map<string, T.Mesh[]>();
  p.updateWorldMatrix(true, true);
  const inv = p.matrixWorld.clone().invert();
  p.traverse((m: T.Mesh) => {
    if (!m.isMesh) return;
    const k = m.geometry.uuid + (m.material as T.Material).type;
    if (!parts.has(k)) parts.set(k, []);
    parts.get(k).push(m);
  });
  p.clear();
  for (const ms of parts.values()) {
    const m0 = ms[0],
      b = new T.InstancedMesh(
        m0.geometry,
        (m0.material as T.Material).type === "MeshBasicMaterial" ? flat : solid,
        ms.length,
      );
    ms.forEach((m, j) => {
      b.setMatrixAt(j, new T.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      b.setColorAt(j, (m.material as T.MeshStandardMaterial).color);
    });
    b.castShadow = b.receiveShadow = true;
    p.add(b);
  }
  return p;
}
const solid = new T.MeshStandardMaterial({ roughness: 0.86 }),
  flat = new T.MeshBasicMaterial();
export const drop = (g: T.Group) => {
  g.removeFromParent();
  g.traverse((m: T.InstancedMesh) => {
    if (m.isInstancedMesh) m.dispose();
  });
};
let base: T.Group;
export async function load() {
  base = (await new GLTFLoader().loadAsync("./sailor.glb")).scene;
  base.traverse((o: T.Mesh) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
}
const wood = "#974622",
  edge = "#442735",
  gold = "#ffb44a",
  ivory = "#ffefba",
  cyan = "#15949b";
export function actor(parent: T.Object3D, coat = 0) {
  const root = group(parent),
    body = base.clone();
  body.rotation.y = PI;
  root.add(body);
  const node = (n: string) => body.getObjectByName(n)!;
  const dye = new T.MeshStandardMaterial({ color: colors[coat] || cyan });
  body.traverse((o: T.Mesh) => {
    if ((o.material as T.Material)?.name === "147785") o.material = dye;
  });
  const hand = node("Right"),
    rod = group(hand, 0, -0.56, 0);
  rod.rotation.z = -0.48;
  rod.rotation.x = 0.49;
  shape(rod, 1, wood, 0, 0.03, 0, 0.064, 0.65, 0.064);
  const joints: T.Group[] = [];
  let tip = group(rod, 0, 0.27);
  for (let i = 0; i < 9; i++) {
    const l = 0.31,
      d = 0.046 - i * 0.003;
    joints.push(tip);
    shape(tip, 5, i % 2 ? "#0b3441" : "#2b3740", 0, l / 2, 0, d, l, d);
    shape(tip, 1, gold, 0, 0.012, 0, d + 0.006, 0.042, d + 0.006);
    shape(tip, 6, gold, 0, 0.027, 0.038, 0.052, 0.052, 0.052, 0, PI / 2);
    tip = group(tip, 0, l);
  }
  shape(rod, 1, edge, 0, 0.12, 0.082, 0.177, 0.1, 0.177, PI / 2);
  shape(rod, 1, gold, 0, 0.12, 0.082, 0.13, 0.119, 0.13, PI / 2);
  shape(rod, 4, gold, 0.09, 0.12, 0.086, 0.07, 0.045, 0.045);
  const tail = new T.Line(
    new T.BufferGeometry().setFromPoints([new V(), new V(0, -1.22, 0)]),
    new T.LineBasicMaterial({
      color: "#ffe8b2",
      transparent: true,
      opacity: 0.76,
    }),
  );
  root.add(tail);
  const bob = group(tail, 0, -1.22);
  shape(bob, 4, "#ed402e", 0, 0, 0, 0.093, 0.153, 0.093);
  shape(bob, 1, ivory, 0, 0, 0, 0.097, 0.042, 0.097);
  shape(bob, 1, edge, 0, 0.08, 0, 0.014, 0.105, 0.014);
  const left = node("Left"),
    ll = node("LegL"),
    lr = node("LegR"),
    head = node("Head");
  return {
    root,
    tip,
    rod,
    dye,
    animate(
      t: number,
      speed = 0,
      bend = 0,
      swim = false,
      cast = false,
      prize = false,
    ) {
      let stride = Math.sin(t * 10) * speed;
      body.position.y = Math.sin(t * 2) * 0.012 + Math.abs(stride) * 0.052;
      head.rotation.y = 0.18 * Math.sin(t * 0.72);
      ll.rotation.x = stride * 0.65;
      lr.rotation.x = -stride * 0.65;
      left.rotation.x = prize ? 1.86 : swim ? 1.4 + stride : stride * 0.56;
      hand.rotation.x = swim
        ? 1.4 - stride
        : 0.46 + 0.043 * Math.cos(t * 2) + bend * 0.68 - stride * 0.16;
      hand.rotation.z = -0.12;
      rod.visible = !swim;
      tail.visible = !cast && !swim;
      joints.forEach((j, i) => (j.rotation.x = -(i + 1) * bend * 0.018));
      tail.position.copy(root.worldToLocal(tip.getWorldPosition(new V())));
      tail.rotation.z = Math.cos(t * 1.6) * 0.08;
    },
  };
}
const fishColors = [
  "#46cfbf",
  "#ff8343",
  "#478cff",
  "#e484ab",
  "#a77cf6",
  "#efba37",
  "#ee4f4c",
  "#57a9bd",
  "#39baba",
  "#5370ad",
];
export function marine(p: T.Object3D, id: number, variant = -1) {
  const f = fish[id],
    k = f.k,
    r = rand(id + 973);
  const root = group(p),
    h = k === 3 ? 0.23 : k === 6 ? 0.2 : 0.32 + r() * 0.37,
    w = k === 3 ? 0.68 : 0.18 + r() * 0.19;
  const c =
    variant < 0
      ? fishColors[(f.i + k) % 10]
      : [
          "#ffb623",
          "#83defa",
          "#fff0e0",
          "#f385ff",
          "#281448",
          "#a6fafa",
          "#ff5511",
          "#ceff40",
          "#79efff",
          "#8350ff",
          "#c8cfff",
          "#ba8368",
          "#ca30ca",
          "#ffc3f1",
          "#56b795",
          "#ffba86",
          "!#63ffff",
        ][variant];
  const trim = fishColors[(id * 7 + 3) % 10];
  shape(root, 4, c, 0, 0, 0, 1, h, w);
  shape(root, 4, "#ffebbd", 0.013, -h * 0.163, 0, 0.89, h * 0.68, w * 0.93);
  const tail = group(root, -0.4);
  if (k === 7) {
    shape(root, 1, "#286682", 0.23, h * 0.6, 0, 0.019, 0.49, 0.019, -0.55);
    shape(root, 4, "!#fff694", 0.36, h * 0.6 + 0.19, 0, 0.117, 0.117, 0.117);
  }
  if (k === 1 || k === 5)
    for (let i = 0; i < 7; i++)
      shape(
        root,
        7,
        trim,
        -0.31 + i * 0.066,
        h * 0.44,
        0,
        0.072,
        0.11 + 0.13 * Math.sin(i * 0.5),
        0.073,
        0.58,
      );
  if (k === 3) shape(tail, 2, trim, -0.46, 0, 0, 0.075, 1.04, 0.075, PI / 2);
  if (k === 8)
    for (const d of [-1, 1])
      shape(root, 7, gold, 0.29, h * 0.31, 0.13 * d, 0.37, 0.064, 0.056, -0.72);

  for (const i of [-1, 1]) {
    shape(tail, 7, trim, -0.145, i * 0.112, 0, 0.18, 0.54, 0.105, -i * 0.91);
    shape(
      root,
      4,
      "#102537",
      0.321,
      h * 0.1,
      i * w * 0.383,
      0.089,
      0.097,
      0.045,
    );
    shape(
      root,
      4,
      "!#ffffff",
      0.333,
      h * 0.14,
      i * w * 0.445,
      0.03,
      0.03,
      0.02,
    );
    shape(
      root,
      7,
      trim,
      -0.062,
      -0.062,
      w * 0.53 * i,
      0.29,
      0.086,
      k === 3 ? 0.81 : 0.177,
      0,
      -i * 0.53,
      0.6 * i,
    );
  }
  for (let j = 0; j < 2 + (k % 4); j++)
    shape(
      root,
      4,
      trim,
      0.113 - j * 0.098,
      h * 0.12,
      0,
      0.048,
      h * 0.69,
      w * (1.01 - j * 0.043),
      0.18,
    );
  shape(
    root,
    7,
    trim,
    -0.1,
    h * 0.493,
    0,
    0.334,
    k === 4 ? 0.56 : 0.24,
    0.075,
    0.48,
  );
  if (k === 9 || k === 6)
    shape(root, 2, c, 0.584, 0, 0, 0.068, 0.54, 0.068, -PI / 2);
  if (variant >= 0 || f.boss)
    for (let i = 0; i < 6; i++)
      shape(
        root,
        7,
        "!#ffed94",
        0.21 - i * 0.1,
        h * 0.45,
        0,
        0.071,
        0.125 + 0.35 * r(),
        0.07,
        0.4,
      );
  if (f.boss) {
    const b = Math.floor(id / 50);
    for (let j = 0; j < 8; j++) {
      let a = j * 0.785;
      if (b === 3 || b === 9)
        shape(
          root,
          5,
          c,
          -0.23,
          Math.sin(a) * h * 0.8,
          Math.cos(a) * w * 0.9,
          0.143,
          1.02 + r() * 0.52,
          0.143,
          1.18,
          0,
          j * 0.32,
        );
      else if (b === 8 || b === 4)
        shape(
          root,
          7,
          c,
          -0.19 + j * 0.051,
          0,
          (j % 2 ? 1 : -1) * 0.58,
          0.6 - j * 0.05,
          0.18,
          1.47,
          0,
          0.23,
          0,
        );
      else if (b === 0 || b === 1 || b === 6)
        shape(
          root,
          4,
          c,
          -0.49 - j * 0.151,
          Math.sin(j * 0.6) * 0.19,
          0,
          0.39,
          0.33 - 0.021 * j,
          0.24,
        );
      else
        shape(
          root,
          7,
          c,
          -0.32,
          Math.sin(a) * h * 0.63,
          Math.cos(a) * w * 0.96,
          0.17,
          0.69 + r(),
          0.15,
          1.2,
          0,
          j * 0.24,
        );
    }
    shape(root, 6, "!#76fff8", 0, h * 0.97, 0, 0.56, 0.56, 0.56, 0, PI / 2);
  }
  return { root, tail };
}
export function vessel(parent: T.Object3D, id: number) {
  const o = group(parent),
    k = id % 7,
    paint = colors[Math.floor(id / 7) + 1],
    hull = k === 2 ? "#f7eee0" : wood;
  shape(o, 5, hull, 0, 0.13, 0, 2.36, 0.87, 4.85, 0, PI);
  shape(o, 1, edge, 0, 0.55, 0, 2.39, 0.145, 4.93);
  shape(o, 1, "#d28a49", 0, 0.64, 0, 2.21, 0.07, 4.7);
  for (const i of [-1, 1]) {
    shape(o, 0, paint, 0.92 * i, 0.73, 0, 0.19, 0.21, 2.3);
    shape(o, 0, wood, 0, 0.83, i * 1.17, 1.68, 0.15, 0.45);
    shape(o, 4, "!#fff4bb", i * 0.84, 0.93, -0.81, 0.13, 0.19, 0.13);
  }
  if ([1, 3, 4, 6].includes(k)) {
    shape(o, 1, wood, 0.45, 2.48, -0.95, 0.096, 4.61, 0.096);
    shape(o, 0, edge, 0.45, 3.79, -0.95, 2.91, 0.08, 0.08);
    for (let i = 0; i < 9; i++)
      shape(
        o,
        0,
        k === 6 ? edge : i % 3 ? ivory : paint,
        0.45,
        3.67 - i * 0.267,
        -0.95 - 0.45 * Math.sin((PI * i) / 8),
        2.65 - i * 0.08,
        0.286,
        0.07,
        0,
        0.54 * Math.cos((PI * i) / 8),
      );
    shape(o, 0, "#ef4735", 0.91, 4.5, -0.95, 0.85, 0.36, 0.054);
  }
  if (k === 2 || k === 5)
    shape(o, 0, "#2d4159", 0, 0.44, 2.31, 0.72, 1.17, 0.47);
  if (k === 3)
    for (const i of [-1, 1])
      shape(o, 4, ivory, i * 1.24, 0.04, 0, 0.52, 0.62, 4.86);
  if (k === 5 || k === 4) {
    shape(o, 0, ivory, 0, 1.24, -1.22, 1.68, 1.24, 1.3);
    shape(o, 0, "#20678a", 0, 1.51, -1.22, 1.72, 0.41, 1.34);
  }
  o.scale.setScalar(1 + 0.006 * id);
  return batch(o);
}
