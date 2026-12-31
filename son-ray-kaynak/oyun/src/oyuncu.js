// Oyuncu: birinci şahıs hareket, bakış, sürücü duruşu. Kamera her zaman gözdedir.
import * as THREE from 'three';
import { OYUNCU as O_ } from './deger.js';
import { adim, C, dunyaya, donYon, cerceveDegis, kesisir, toprak } from './fizik.js';
import { cl, lerp } from './yol.js';
const V = () => new THREE.Vector3(), _a = V(), _q = new THREE.Quaternion(), _y = new THREE.Quaternion(), _e = new THREE.Euler(), Y = new THREE.Vector3(0, 1, 0);
export class Oyuncu {
  constructor(kam) { this.K = kam; this.o = { f: -1, p: V(), v: V(), yaw: 0, yer: 0, bas: 0 }; this.pitch = 0; this.can = O_.can; this.egik = new THREE.Quaternion(); this.sal = 0; this.salF = 0; this.dal = 0; this.sars = 0; this.ic = 0; this.goz = V(); this.sur = 0; this.gorus = 75; this.kat = { kos: 1, zipla: 1 }; this.adimS = 0; this.asagi = 0; }
  koy(f, p, yaw = 0) { const o = this.o; o.f = f; o.p.copy(p); o.v.set(0, 0, 0); o.yaw = yaw; o.yer = 0; o.bas = 0; this.pitch = 0; }
  get dunyaYer() { return dunyaya(this.o.f, this.o.p, _a.clone()); }
  bak(G) { const z = this.zum ?? 1; this.o.yaw -= G.bx * z; this.pitch = cl(this.pitch - G.by * z * (G.ayar.ters ? -1 : 1), -1.5, 1.5); }
  // surucu: {p: vagon 0 yereli} ise orada durur
  guncelle(dt, G, serbest, surucu, cf = 0) {
    const o = this.o; if (serbest || this.yat && G.acik) this.bak(G); this.egil = lerp(this.egil ?? 1, this.yat ? .2 : 1, 1 - Math.exp(-dt * 6)); const y = serbest ? G.yon() : { x: 0, y: 0, kos: false }; let hx = 0, hz = 0;
    if (surucu) { if (o.f !== cf) cerceveDegis(o, cf); o.v.set(0, 0, 0); o.p.lerp(surucu, 1 - Math.exp(-dt * 14)); o.yer = 1; o.bas = 0; this.hizi = 0; }
    else {
      const c = Math.cos(o.yaw), s = Math.sin(o.yaw), hiz = (y.kos && y.y > .1 ? O_.kos : O_.yuru * .5 + O_.yuru * .5 / this.kat.kos) * this.kat.kos; hx = (y.x * c - y.y * s) * hiz; hz = (-y.x * s - y.y * c) * hiz; this.kosuyor = y.kos && y.y > .1;
      const k = (o.yer ? O_.ivme : O_.havaIvme) * dt, dx = hx - o.v.x, dz = hz - o.v.z, L = Math.hypot(dx, dz); if (o.yer || Math.hypot(hx, hz) > .1) { const m = L > k ? k / L : 1; o.v.x += dx * m; o.v.z += dz * m; }
      if (serbest && G.yeni('zip')) this.zipT = .14; if (this.zipT > 0) { this.zipT -= dt; if (o.yer || this.yerT > 0) { o.v.y = O_.zipla * this.kat.zipla; o.yer = 0; this.zipT = 0; this.yerT = 0; this.zipladi = 1; } } this.yerT = o.yer ? .1 : this.yerT - dt;
      const L2 = Math.hypot(hx, hz) || 1; adim(o, dt, { r: O_.r, h: O_.h, basamak: O_.basamak, istek: { x: hx / L2 * Math.min(1, L2), z: hz / L2 * Math.min(1, L2) }, tirman: O_.tirman });
      this.hizi = Math.hypot(o.v.x, o.v.z); if (o.dustu) { this.dal = -Math.min(.32, o.dustu * .028); this.inis = o.dustu; o.dustu = 0; }
    }
    // ---- kamera ----
    o.bas *= Math.exp(-dt * 13); if (Math.abs(o.bas) > .9) o.bas = 0; this.dal *= Math.exp(-dt * 8); const yur = o.yer && this.hizi > .5 && !surucu; if (yur) { this.sal += dt * (this.hizi * 1.05 + 2.6); this.adimS += this.hizi * dt; } this.salF = lerp(this.salF, yur ? cl(this.hizi / 7) : 0, 1 - Math.exp(-dt * 9)); this.sars *= Math.exp(-dt * 5);
    const ek = o.f >= 0 ? _q.setFromRotationMatrix(C[o.f].M) : _q.identity(), yaw = o.f >= 0 ? C[o.f].yaw : 0; _y.setFromAxisAngle(Y, -yaw); const eg = ek.multiply(_y); this.egik.slerp(eg, 1 - Math.exp(-dt * 12)); // vagonun eğimi yumuşak gelir
    const p = dunyaya(o.f, o.p, this.goz); p.y += O_.goz * this.egil - o.bas + this.dal + Math.abs(Math.sin(this.sal)) * .045 * this.salF; const r = this.sars; this.K.quaternion.copy(this.egik).multiply(_y.setFromEuler(_e.set(this.pitch + (Math.random() - .5) * r * .03, o.yaw + yaw + (Math.random() - .5) * r * .03, Math.cos(this.sal) * .0045 * this.salF - (y.x || 0) * .008 + (1 - this.egil) * .55, 'YXZ'))); this.K.position.copy(p); // çizimde merkez çıkarılır
    this.icT = (this.icT || 0) - dt; if (this.icT < 0) { this.icT = .18; this.kapali = kesisir(p, _a.copy(p).setY(p.y + 7)) ? 1 : 0; } this.ic = lerp(this.ic, this.kapali || 0, 1 - Math.exp(-dt * 5));
    const f = this.gorus * (this.zum ?? 1) + (this.kosuyor && this.hizi > 5 ? 5 : 0); if (Math.abs(this.K.fov - f) > .05) { this.K.fov = lerp(this.K.fov, f, 1 - Math.exp(-dt * 14)); this.K.updateProjectionMatrix(); }
  }
}
