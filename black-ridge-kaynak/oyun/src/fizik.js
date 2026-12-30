// Fizik: binalar, arazi parçaları, ağaç gövdeleri, elde taşınan ve düşen eşyalar
import RAPIER from '@dimforge/rapier3d-compat'; import * as THREE from 'three/webgpu';
const Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), V = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), EK = { x: new THREE.Vector3(1, 0, 0), y: Y, z: new THREE.Vector3(0, 0, 1) };
// çarpışma grupları: 1 zemin/duvar, 2 oyuncu, 4 eşya, 8 araç, 16 canlı, 32 cam, 64 kapı
export const G = (uye, filtre) => (uye << 16) | filtre;
export const GR = { duvar: G(1, 0xffff), cam: G(32, 0xffff), kapi: G(64, 2 | 4 | 8 | 16), oyuncu: G(2, 1 | 4 | 8 | 32 | 64), esya: G(4, 1 | 2 | 4 | 8 | 32 | 64), arac: G(8, 1 | 4 | 16 | 32), canli: G(16, 1 | 8 | 32), isin: G(0xffff, 1 | 64 | 8), gorus: G(0xffff, 1 | 64), mermi: G(0xffff, 1 | 64 | 8 | 4 | 32) };
export class Fizik {
  async kur(A) { await RAPIER.init(); this.R = RAPIER; this.A = A; const w = this.w = new RAPIER.World({ x: 0, y: -9.81, z: 0 }); w.timestep = 1 / 60; this.parca = new Map(); this.B = 48; this.cis = new Set(); this.ray = new RAPIER.Ray({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }); this.sabit = w.createRigidBody(RAPIER.RigidBodyDesc.fixed()); this.engel = []; return this; }
  // binanın duvar ve eşya kutuları
  bina(b) {
    const R = this.R, w = this.w, r = b.yer[3], q0 = new THREE.Quaternion().setFromAxisAngle(Y, r); b.govde = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(b.yer[0], b.yer[1], b.yer[2]).setRotation(q0));
    for (const [cx, cy, cz, hx, hy, hz, ry, tip, eg, ek] of b.h.K) { Q.setFromAxisAngle(Y, ry || 0); if (eg) Q.multiply(Q2.setFromAxisAngle(EK[ek || 'x'], eg)); const c = R.ColliderDesc.cuboid(Math.max(hx, .01), Math.max(hy, .01), Math.max(hz, .01)).setTranslation(cx, cy, cz).setRotation(Q).setCollisionGroups(tip === 'cam' ? GR.cam : GR.duvar).setFriction(.8); w.createCollider(c, b.govde); }
    for (const k of b.kapi) { const d = k.d; k.kin = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased()); k.col = w.createCollider(R.ColliderDesc.cuboid(d.w / 2 - .02, d.h / 2 - .01, .03).setTranslation(d.w / 2, d.h / 2, 0).setCollisionGroups(GR.kapi), k.kin); this.kapiYer(k); }
  }
  kapiYer(k) { const d = k.d; Q.setFromAxisAngle(Y, k.r + (d.m === 'garaj' ? 0 : k.a * (d.ters ? -1 : 1))); const y = k.p.y + (d.m === 'garaj' ? k.a * d.h * .92 : 0); k.kin.setTranslation({ x: k.p.x, y, z: k.p.z }, true); k.kin.setRotation(Q, true); }
  // arazi + ağaç parçaları: oyuncu ve araç çevresinde kurulur, uzaklaşınca silinir
  cevre(noktalar, orman) {
    const B = this.B, iste = new Set(); for (const p of noktalar) { const i = Math.floor(p.x / B), j = Math.floor(p.z / B); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) iste.add((i + a) + ',' + (j + b)); }
    for (const [k, c] of this.parca) if (!iste.has(k)) { for (const q of c) this.w.removeCollider(q, false); this.parca.delete(k); }
    let yeni = 0; for (const k of iste) if (!this.parca.has(k)) { const [i, j] = k.split(',').map(Number); this.parca.set(k, this.parcaKur(i * B, j * B, orman)); if (++yeni >= (this.ilk ? 2 : 99)) break; } this.ilk = 1;
  }
  parcaKur(x0, z0, O) {
    const R = this.R, A = this.A, n = this.B / A.C, P = new Float32Array((n + 1) * (n + 1) * 3), I = [], L = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * A.C, z = z0 + j * A.C, k = (j * (n + 1) + i) * 3; P[k] = x; P[k + 1] = A.hy(x, z); P[k + 2] = z; }
    const del = A.delik.length && A.delik.some(d => Math.abs(d.x - x0 - 24) < 60 && Math.abs(d.z - z0 - 24) < 60); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, x = x0 + (i + .5) * A.C, z = z0 + (j + .5) * A.C; if (del && this.delikYakin(x, z)) continue; I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); }
    if (I.length) L.push(this.w.createCollider(R.ColliderDesc.trimesh(P, new Uint32Array(I)).setCollisionGroups(GR.duvar).setFriction(1), this.sabit));
    if (O) for (const o of O.yakin(x0 + 24, z0 + 24, 23.9)) { if (O.kesik.has(o[6]) || o[0] < x0 || o[0] >= x0 + this.B || o[2] < z0 || o[2] >= z0 + this.B) continue; const r = [.34, .27, .19, .30, .19, .08][o[5]] * o[3]; const c = this.w.createCollider(R.ColliderDesc.cylinder(3, r).setTranslation(o[0], o[1] + 2.8, o[2]).setCollisionGroups(GR.duvar), this.sabit); c.agac = o; L.push(c); }
    for (const e of this.engel) if (e.x >= x0 && e.x < x0 + this.B && e.z >= z0 && e.z < z0 + this.B) { Q.setFromAxisAngle(Y, e.r || 0); L.push(this.w.createCollider((e.kure ? R.ColliderDesc.ball(e.kure) : R.ColliderDesc.cuboid(e.hx, e.hy, e.hz)).setTranslation(e.x, e.y, e.z).setRotation(Q).setCollisionGroups(GR.duvar), this.sabit)); } return L;
  }
  delikYakin(x, z) { for (const d of this.A.delik) { const c = Math.cos(d.r), s = Math.sin(d.r), a = (x - d.x) * c - (z - d.z) * s, b = (x - d.x) * s + (z - d.z) * c; if (a > d.x0 - .9 && a < d.x1 + .9 && b > d.z0 - .9 && b < d.z1 + .9) return true; } return false; }
  tazele(x, z) { const k = Math.floor(x / this.B) + ',' + Math.floor(z / this.B), c = this.parca.get(k); if (c) { for (const q of c) this.w.removeCollider(q, false); this.parca.delete(k); } }
  isin(o, d, L, grup = GR.isin, haric = null) { const r = this.ray; r.origin = o; r.dir = d; const h = this.w.castRayAndGetNormal(r, L, true, undefined, grup, undefined, haric || undefined); return h ? { t: h.timeOfImpact ?? h.toi, n: h.normal, c: h.collider } : null; }
  goruyor(a, b) { V.copy(b).sub(a); const L = V.length(); if (L < .1) return true; V.divideScalar(L); return !this.isin(a, V, L - .15, GR.gorus); }
  // hareketli eşya: Kopya (depo) ile gövdeyi bağlar
  cisim(k, kutu, kg, hiz, o = {}) {
    const R = this.R, s = k.s, [x0, y0, z0, x1, y1, z1] = kutu.map(q => q * s), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); k.M.decompose(p, q, sc); const b = this.w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x, p.y, p.z).setRotation(q).setLinearDamping(.25).setAngularDamping(.6).setCcdEnabled(true)); if (hiz) b.setLinvel(hiz, true);
    const hx = Math.max((x1 - x0) / 2, .012), hy = Math.max((y1 - y0) / 2, .012), hz = Math.max((z1 - z0) / 2, .012), pay = Math.min(hx, hy, hz) * .25; this.w.createCollider(R.ColliderDesc.roundCuboid(hx - pay, hy - pay, hz - pay, pay).setTranslation((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).setCollisionGroups(GR.esya).setMass(kg).setFriction(.75).setRestitution(.12).setActiveEvents(0), b); const c = { b, k, kg, s: sc.clone(), ses: 0, vy: 0, ...o }; k.cis = c; b.userData = c; this.cis.add(c); return c;
  }
  cisimSil(c) { this.cis.delete(c); this.w.removeRigidBody(c.b); c.k.cis = null; }
  adim(dt, once, carp) {
    // altındaki zemin yüklü olmayan cisim donar, zemin gelince sürer
    for (const c of this.cis) { const p = c.b.translation(), v = this.parca.has(Math.floor(p.x / this.B) + ',' + Math.floor(p.z / this.B)); if (v === !!c.don) { c.don = !v; c.b.setEnabled(v); if (v) c.b.wakeUp(); } }
    this.bir = Math.min((this.bir || 0) + dt, .1); while (this.bir >= 1 / 60) { this.bir -= 1 / 60; once?.(1 / 60); this.w.step(); }
    for (const c of this.cis) { if (c.don) continue; if (c.b.isSleeping() && !c.tut) { if (!c.uyku) { c.uyku = 1; } continue; } c.uyku = 0; const p = c.b.translation(), q = c.b.rotation(), v = c.b.linvel(), h = Math.hypot(v.x, v.y, v.z); if (c.h0 > 1.4 && h < c.h0 * .55 && carp) carp(c, c.h0); c.h0 = h; c.k.M.compose(V.set(p.x, p.y, p.z), Q.set(q.x, q.y, q.z, q.w), c.s); c.k.p.set(p.x, p.y, p.z); c.k.D.kirli = true; if (p.y < -200) this.cisimSil(c); }
  }
}
