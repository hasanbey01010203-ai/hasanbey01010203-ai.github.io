// İskeletli modeller (oyuncu, Yankı, hayvanlar): yükleme, malzeme, hareketli nesne hızları
import * as THREE from 'three/webgpu';
import { vec2, vec3, vec4, float, uniform, uv, positionWorld, normalWorld, vertexColor, mix, smoothstep, saturate, mrt, dot, normalize, cameraPosition, positionLocal, normalLocal, attribute, fract, sin, instanceIndex, floor, step, pow } from 'three/tsl';
import { U, gur, tx, yuzey, nxy, esik } from './ortak.js'; import { normalUygula, lumi } from './malzeme.js';
const BIRIM = new THREE.Matrix4();
export const oncekiU = uniform(new THREE.Matrix4()).onObjectUpdate(({ object }) => { let o = object; while (o) { if (o.userData.P) return o.userData.P; o = o.parent; } return BIRIM; });
export const hareketHiz = () => { const p = vec4(positionWorld, 1), a = U.simdiVP.mul(p), b = U.oncekiVP.mul(oncekiU.mul(p)); return a.xy.div(a.w).sub(b.xy.div(b.w)); };
const _a = new THREE.Matrix4(); export function hizYaz(o) { o.updateWorldMatrix(true, false); const u = o.userData; u.E ??= o.matrixWorld.clone(); u.P ??= new THREE.Matrix4(); u.P.multiplyMatrices(u.E, _a.copy(o.matrixWorld).invert()); u.E.copy(o.matrixWorld); } // her karede bir kez: önceki yer
export const isikU = { gok: uniform(1).onObjectUpdate(({ object }) => { let o = object; while (o) { if (o.userData.gok !== undefined) return o.userData.gok; o = o.parent; } return 1; }), lam: uniform(new THREE.Color(0, 0, 0)).onObjectUpdate(({ object }) => { let o = object; while (o) { if (o.userData.lam) return o.userData.lam; o = o.parent; } return SIYAH; }) };
const SIYAH = new THREE.Color(0, 0, 0);
// [doku, kare(m), renk, pürüz, normal kuvveti, doygunluk]
export const KUMAS = {
  ceket: ['keten', .35, [.066, .075, .05], .95, .8, .1], pantolon: ['kot', .4, [.26, .28, .33], 1, .9, .45], bot: ['deri', .35, [.40, .30, .22], .75, 1, .6], eldiven: ['deri', .16, [.155, .125, .10], .95, 1.25, .35], orgu: ['polar', .25, [.16, .15, .14], 1, 1.4, .1], ten: ['deri', .3, [1, 1, 1], .8, .5, 0], bere: ['polar', .16, [.16, .15, .14], 1, 1.2, .1], boyunluk: ['polar', .22, [.075, .078, .085], 1, 1.1, .1], canta: ['keten', .22, [.098, .078, .046], .9, 1.1, .1], tulum: ['keten', .3, [.10, .115, .13], 1, 1, .1],
};
export function kumas(Y, ad, kal, o = {}) {
  if (ad === 'goz') { const m = new THREE.MeshStandardNodeMaterial(), c = vertexColor().rgb; yuzey(m, { renk: c, puruz: float(.09), n: normalWorld, gok: isikU.gok.mul(.6), emer: 0, karli: 0, parla: .4, isik: c.mul(isikU.lam).mul(.6) }); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); return m; }
  const [d, olc, renk, pz, nk, doy] = { ...KUMAS, ...o.tablo }[ad] || KUMAS.ceket, T = Y.T, m = new THREE.MeshStandardNodeMaterial(), u = uv().div(olc), t = tx(T[d + '_d'], u), n = normalUygula(nxy(tx(T[d + '_n'], u)), u, normalWorld, nk), vc = vertexColor(), g = gur(uv().mul(.9)), lu = lumi(t.rgb), islak = U.islak.mul(isikU.gok);
  let c = (ad === 'ten' ? vec3(...renk).mul(lu.mul(3).add(.34)).mul(o.yanki ? vec3(1) : vec3(1.42, 1.62, 1.75)) : mix(vec3(lu), t.rgb, doy).mul(vec3(...renk)).mul(1.9)).mul(g.r.mul(.35).add(.78)); c = c.mul(ad === 'tulum' ? vec3(vc.r).mul(mix(vec3(1), vec3(.55, .42, .3), smoothstep(.35, .8, g.b.add(vc.g.mul(.3))))) : vc.rgb); const ao = vc.a.mul(vc.a).mul(.85).add(.15);
  yuzey(m, { renk: c, puruz: t.a.mul(pz).clamp(.25, 1), n, gok: isikU.gok.mul(ao), emer: .5, karli: 0, parla: .86, isik: c.mul(isikU.lam).mul(ao) }); if (ad === 'ten' && o.yanki) { m.roughnessNode = m.roughnessNode.mul(.62); } m.side = ad === 'ceket' || ad === 'tulum' || ad === 'pantolon' ? THREE.DoubleSide : THREE.FrontSide; if (ad === 'tulum') m.maskNode = vc.g.mul(1.02).add(gur(uv().mul(1.35)).a.mul(.55)).add(gur(uv().mul(.31)).g.mul(.35)).lessThan(.98).and(gur(uv().mul(.55).add(.37)).b.mul(.62).add(gur(uv().mul(2.1)).a.mul(.4)).lessThan(.80)); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); return m;
}
export class Iskelet { // yüklenmiş modelden bir kopya
  constructor(kaynak, malz) {
    this.k = {}; const map = new Map(), kop = o => { const c = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, malz(o.material.name, o.name)) : o.isBone ? new THREE.Bone() : o.isMesh ? new THREE.Mesh(o.geometry, malz(o.material.name, o.name)) : new THREE.Object3D(); c.name = o.name; c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); map.set(o, c); for (const e of o.children) c.add(kop(e)); return c; };
    this.kok = kop(kaynak); kaynak.traverse(o => { const c = map.get(o); if (o.isBone) { this.k[o.name] = c; c.userData.o = c.position.clone(); } if (o.isSkinnedMesh) { c.bind(new THREE.Skeleton(o.skeleton.bones.map(b => map.get(b)), o.skeleton.boneInverses), o.bindMatrix); c.frustumCulled = false; c.castShadow = true; c.receiveShadow = true; } });
    this.ag = []; this.kok.traverse(o => o.isMesh && this.ag.push(o)); this.R = {}; for (const a in this.k) this.R[a] = this.dun(a); // dinlenme konumları (model uzayı)
  }
  dun(a) { const v = new THREE.Vector3(); let b = this.k[a]; while (b && b.isBone) { v.add(b.userData.o); b = b.parent; } return v; }
  ag_(ad) { return this.ag.find(m => m.name === ad); }
}
const X = new THREE.Vector3(), Y_ = new THREE.Vector3(), Z = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), v4 = new THREE.Vector3();
// iki kemikli uzuv (kol/bacak) hedefe uzanır. Her şey model uzayında; kök kemikten itibaren dünya dönüşleri birikir
export function ikiKemik(S, a, b, c, hedef, direk, us) { // us: a'nın ebeveyninin toplam dönüşü (model uzayı), A: a'nın model uzayı konumu
  const { A, Qp } = us, r = S.R, L1 = r[a].distanceTo(r[b]), L2 = r[b].distanceTo(r[c]), d = v1.copy(hedef).sub(A), D = Math.min(L1 + L2 - .002, Math.max(.06, d.length())); d.normalize(); const ca = Math.min(1, Math.max(-1, (L1 * L1 + D * D - L2 * L2) / (2 * L1 * D))), sa = Math.sqrt(1 - ca * ca); const dk = v2.copy(direk).addScaledVector(d, -direk.dot(d)).normalize(); const dir = v3.copy(d).multiplyScalar(ca).addScaledVector(dk, sa).normalize(), B = v4.copy(A).addScaledVector(dir, L1);
  // yöne ek olarak eklem ekseni de hizalansın (burulma): çerçeve = (uzuv yönü, dirsek yönü)
  cerceve(q1, X.copy(r[b]).sub(r[a]).normalize(), us.rd || dk); cerceve(q2, dir, dk); const Qa = us.Qa.copy(q2).multiply(q1.invert()); S.k[a].quaternion.copy(q3.copy(Qp).invert()).multiply(Qa);
  const d2 = Y_.copy(hedef).sub(B).normalize(); if (D < v1.copy(hedef).sub(A).length() - .001) d2.copy(dir); cerceve(q1, X.copy(r[c]).sub(r[b]).normalize(), us.rd || dk); cerceve(q2, d2, dk); const Qb = us.Qb.copy(q2).multiply(q1.invert()); S.k[b].quaternion.copy(q3.copy(Qa).invert()).multiply(Qb); us.B = (us.B || new THREE.Vector3()).copy(B); us.C = (us.C || new THREE.Vector3()).copy(B).addScaledVector(d2, L2); return us;
}
const _m = new THREE.Matrix4(), _y = new THREE.Vector3(), _z = new THREE.Vector3(); export function cerceve(q, x, y) { _z.crossVectors(x, y).normalize(); _y.crossVectors(_z, x); _m.makeBasis(x, _y, _z); return q.setFromRotationMatrix(_m); }
export const usYap = () => ({ A: new THREE.Vector3(), Qp: new THREE.Quaternion(), Qa: new THREE.Quaternion(), Qb: new THREE.Quaternion() });
// tüy: aynı yüzey üst üste birkaç kez, uçlara doğru seyrelen tellerle çizilir
import { screenCoordinate, If } from 'three/tsl';
export function post(Y, kal, boy = .03, n = 10, sik = 420) {
  const m = new THREE.MeshStandardNodeMaterial(), vc = vertexColor(), k = float(instanceIndex).div(n - 1).toVarying(), p = uv().mul(sik), id = floor(p), f = fract(p).sub(.5), h = fract(sin(id.x.mul(12.9898).add(id.y.mul(78.233))).mul(43758.5453)), h2 = fract(h.mul(57.3)), d = f.sub(vec2(h, h2).sub(.5).mul(.5)).length();
  m.positionNode = positionLocal.add(normalLocal.mul(k.mul(boy).mul(vc.a))).add(vec3(0, -1, 0).mul(k.mul(k).mul(boy).mul(vc.a).mul(.35)));
  m.maskNode = k.lessThan(.02).or(d.lessThan(float(.62).mul(float(1).sub(k.div(h.mul(.6).add(.45))))));
  const lu = gur(uv().mul(6)).a, c = vc.rgb.mul(k.mul(.85).add(.32)).mul(h2.mul(.5).add(.75)).mul(lu.mul(.4).add(.8)); yuzey(m, { renk: c, puruz: float(.78).sub(U.islak.mul(.2)), n: normalWorld, gok: isikU.gok.mul(k.mul(.6).add(.4)), emer: .3, karli: 0, isik: c.mul(isikU.lam) }); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); m.userData = { kat: n }; return m;
}
export const katla = (geo, n) => { const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const a in geo.attributes) g.setAttribute(a, geo.attributes[a]); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9); return g; };
export function duzMalz(renk, p = .3, me = 0, kal = {}) { const m = new THREE.MeshStandardNodeMaterial(); yuzey(m, { renk: vec3(...renk), puruz: float(p), metal: me, n: normalWorld, gok: isikU.gok, karli: 0, isik: vec3(...renk).mul(isikU.lam) }); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); return m; }
export function kemikMalz(kal = {}) { const m = new THREE.MeshStandardNodeMaterial(), vc = vertexColor(), g = gur(uv().mul(5)); yuzey(m, { renk: vc.rgb.mul(g.r.mul(.6).add(.6)), puruz: float(.55), n: normalWorld, gok: isikU.gok, karli: 0, isik: vc.rgb.mul(isikU.lam) }); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); return m; }
