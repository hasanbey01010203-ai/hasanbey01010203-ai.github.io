// Taşınabilir nesnelerin modelleri ve dünyadaki görünüşleri
import * as THREE from 'three';
import { Yap, D } from './yap.js';
import { mal } from './malzeme.js';
import { R, fici, sandikKutu, fener } from './yapilar.js';
import { C } from './fizik.js';
const KUR = {
  cuval(y) { y.kutu(0, 0, 0, .56, .3, .44, 0xb9a071, D.bez, { dar: 1.06 }); y.kutu(0, .3, 0, .58, .16, .46, 0xc6ae7e, D.bez, { dar: .62 }); y.kutu(0, .44, 0, .2, .1, .16, 0xb9a071, D.bez, { dar: 1.5 }); y.kutu(0, .43, 0, .24, .04, .2, R.kizil, 0); y.kutu(.05, .1, .225, .26, .18, .01, R.komur, 0); y.kutu(.16, .36, .14, .14, .1, .12, R.komur, D.komur, { ry: .4 }); },
  odun(y) { for (const [x, a, r] of [[-.15, 0, .1], [.12, 0, .11], [-.02, .17, .1]]) { y.sil(x, a + r, -.42, r, .84, R.koyu, D.tahta, { eks: 'z', n: 7, ust: R.acik, boy: 1 }); } y.kutu(0, .0, -.2, .5, .36, .05, R.ip, D.bez); y.kutu(0, .0, .2, .5, .36, .05, R.ip, D.bez); },
  fici(y) { fici(y, 0, 0, 0, .34, .86, 0); }, sandik(y) { sandikKutu(y, 0, 0, 0, .74, .62, .62, 0, 0); }, fener(y) { fener(y, 0, 0, 0); }
};
const GEO = {}; export const esyaGeo = t => GEO[t] ??= (() => { const y = new Yap(); KUR[t](y); return y.geo(); })();
export class Esyalar {
  constructor(dunya) { this.D = dunya; this.M = new Map(); }
  guncelle(S, ben, dt) {
    for (const [id, m] of this.M) if (!S.esya.has(id)) { m.removeFromParent(); this.M.delete(id); }
    const q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3();
    for (const it of S.esya.values()) {
      let m = this.M.get(it.id); if (!m) { m = new THREE.Mesh(esyaGeo(it.tip), mal); m.castShadow = m.receiveShadow = true; this.D.g.add(m); this.M.set(it.id, m); }
      m.visible = it.kim !== ben; if (it.kim) { if (it.elde) { m.position.copy(it.elde.p).sub(this.D.mer); m.rotation.y = it.elde.yaw; } else m.visible = false; continue; }
      q.setFromEuler(e.set(0, it.yaw, 0)); if (it.f >= 0) { p.copy(it.p).applyMatrix4(C[it.f].M); q.premultiply(new THREE.Quaternion().setFromRotationMatrix(C[it.f].M)); } else p.copy(it.p); m.position.copy(p).sub(this.D.mer); m.quaternion.copy(q);
    }
  }
  temizle() { for (const m of this.M.values()) m.removeFromParent(); this.M.clear(); }
}
