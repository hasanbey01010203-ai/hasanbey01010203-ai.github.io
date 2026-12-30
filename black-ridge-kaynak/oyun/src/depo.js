// Eşya deposu: aynı eşyanın bütün kopyaları tek seferde çizilir; uzak olanlar sadeleşir ya da gizlenir
import * as THREE from 'three/webgpu';
const M4 = THREE.Matrix4, V3 = THREE.Vector3, _m = new M4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new V3(), _v = new V3(), _k = new THREE.Sphere();
class Kopya {
  constructor(D, T, o) { this.D = D; this.T = T; this.M = new M4(); this.p = new V3(); this.isg = o.isg || [1, 0, 0, 0]; this.gor = true; this.parca = {}; this.ic = o.ic || 0; this.R = 1; this.o = o; this.yer(o); }
  yer({ p, r = 0, s = 1, e, q }) { _q.setFromEuler(e ? _e.set(e[0], r + e[1], e[2], 'YXZ') : _e.set(0, r, 0, 'YXZ')); if (q) _q.copy(q); this.M.compose(this.p.set(...(p.isVector3 ? [p.x, p.y, p.z] : p)), _q, Array.isArray(s) ? _s.set(...s) : _s.setScalar(s)); this.s = Array.isArray(s) ? Math.max(...s) : s; this.D.kirli = true; return this; }
  mat(M) { this.M.copy(M); this.p.setFromMatrixPosition(M); this.D.kirli = true; return this; }
  hareket(ad, m) { this.parca[ad] = m; this.D.kirli = true; }
  sil() { const L = this.T.L, i = L.indexOf(this); if (i >= 0) { L[i] = L[L.length - 1]; L.pop(); } this.D.kirli = true; this.silindi = true; }
}
export class Depo {
  constructor(Y, mal, kal) { this.Y = Y; this.mal = mal; this.kal = kal; this.T = {}; this.grup = new THREE.Group(); this.kirli = true; this.sp = new V3(1e9); this.sq = new THREE.Quaternion(); this.fr = new THREE.Frustum(); this.B = {}; this.bekle = new Set(); }
  async liste(u) { this.B = await fetch(u).then(r => r.json()); }
  tur(ad) { return this.T[ad] ??= { ad, L: [], N: null, durum: 0, boy: 1, merY: .5, u: 0 }; }
  ekle(ad, o) { const T = this.tur(ad), k = new Kopya(this, T, o); T.L.push(k); const b = this.B[ad]; if (b) { T.boy = Math.hypot(b.b[3] - b.b[0], b.b[4] - b.b[1], b.b[5] - b.b[2]); T.merY = (b.b[1] + b.b[4]) / 2; } return k; }
  // elle yapılmış model: parçalar [{geo, mat, ad, uzak}]
  elle(ad, parca, boy, merY = .5) { const T = this.tur(ad); T.boy = boy; T.merY = merY; T.durum = 2; T.N = parca.map(p => this.dugum(p.geo, p.mat, p.ad || 'govde', new M4(), p)); return T; }
  dugum(geo, mat, ad, mx, o = {}) { const g = new THREE.BufferGeometry(); g.index = geo.index; for (const a of ['position', 'normal', 'uv', 'uv1', 'color']) if (geo.attributes[a]) g.setAttribute(a, geo.attributes[a]); return { g, mat, ad, mx: mx.clone(), n: 0, cap: 0, me: null, golge: o.golge ?? true }; }
  kap(N, n) { // kapasite büyüt
    if (N.cap >= n) return; N.cap = Math.max(4, Math.ceil(n * 1.6)); if (N.me) { this.grup.remove(N.me); N.me.dispose(); } const g = N.g.clone(); N.isg = new THREE.InstancedBufferAttribute(new Float32Array(N.cap * 4), 4); N.isg.setUsage(THREE.DynamicDrawUsage); g.setAttribute('isg', N.isg); const m = N.me = new THREE.InstancedMesh(g, N.mat, N.cap); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = N.golge; m.receiveShadow = true; m.matrixAutoUpdate = false; m.count = 0; if (N.mat.transparent) { m.castShadow = false; m.renderOrder = 6; } this.grup.add(m);
  }
  async yukle(ad) {
    const T = this.tur(ad); if (T.durum) return T.soz; T.durum = 1; return T.soz = this.Y.model('esya/' + ad + '.glb').then(g => {
      T.N = []; g.scene.updateMatrixWorld(true); const mm = new Map(); g.scene.traverse(o => { if (!o.isMesh) return; let m = mm.get(o.material); if (!m) mm.set(o.material, m = this.mal.esya(ad, o.material)); let k = o; while (k.parent && k.parent !== g.scene && !/^(govde|uzak|h_)/.test(k.name)) k = k.parent; T.N.push(this.dugum(o.geometry, m, k.name.split('.')[0] || 'govde', o.matrixWorld, { golge: T.boy > .35 })); });
      T.uz = T.N.some(n => n.ad === 'uzak'); T.durum = 2; this.kirli = true; return T;
    }).catch(e => { console.warn('eşya', ad, e.message); T.durum = 3; });
  }
  // elde ya da araçta tek başına duran kopya (kendi ağı ve hareket hızı olur)
  async tekil(ad, hiz) { const T = this.tur(ad); if (T.durum !== 2) await this.yukle(ad); const g = new THREE.Group(); g.userData.parca = {}; for (const N of T.N || []) { if (N.ad === 'uzak') continue; const ge = N.g.clone(), n = ge.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a[i * 4] = 1; ge.setAttribute('isg', new THREE.BufferAttribute(a, 4)); const m = N.mat.clone(); for (const k of ['colorNode', 'roughnessNode', 'metalnessNode', 'normalNode', 'aoNode', 'emissiveNode', 'opacityNode', 'maskNode']) m[k] = N.mat[k]; if (hiz) m.mrtNode = hiz(); const me = new THREE.Mesh(ge, m), p = g.userData.parca[N.ad] ??= (() => { const q = new THREE.Group(); g.add(q); return q; })(); me.applyMatrix4(N.mx); me.castShadow = me.receiveShadow = true; me.frustumCulled = false; p.add(me); } return g; }
  // bir parçanın model uzayındaki kutusu
  kutu(ad, parca = 'govde') { const T = this.T[ad]; T.K ??= {}; if (T.K[parca]) return T.K[parca]; const b = new THREE.Box3(), c = new THREE.Box3(); for (const N of T.N || []) if (parca === '*' ? N.ad !== 'uzak' : N.ad === parca) { N.g.computeBoundingBox(); b.union(c.copy(N.g.boundingBox).applyMatrix4(N.mx)); } return T.K[parca] = b; }
  hazir(ad) { return this.T[ad]?.durum === 2; }
  guncelle(K, zorla) {
    const p = K.position; if (!this.kirli && !zorla && p.distanceToSquared(this.sp) < .16 && Math.abs(K.quaternion.dot(this.sq)) > .9985) return; this.kirli = false; this.sp.copy(p); this.sq.copy(K.quaternion); _m.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse); this.fr.setFromProjectionMatrix(_m); const q = this.kal.esya; this.say = 0;
    for (const ad in this.T) {
      const T = this.T[ad]; if (!T.L.length) { if (T.N && !T.bos) { T.bos = 1; for (const N of T.N) if (N.me) { N.me.count = 0; N.me.visible = false; } } continue; } T.bos = 0; const boy = T.boy, R = Math.min(boy > 2.5 ? 420 : 190, Math.max(11, boy * 62)) * q, RI = Math.min(R, 34 * q), U = Math.max(3.5, boy * 9) * q, yk = R + 25;
      if (T.durum < 2) { if (T.durum === 0) for (const k of T.L) if (k.gor && k.p.distanceToSquared(p) < yk * yk) { this.yukle(ad); break; } continue; } if (!T.N) continue;
      const g = T.gor ??= []; let n = 0; for (const k of T.L) { if (!k.gor) continue; const d2 = k.p.distanceToSquared(p), r = k.ic ? RI : R, rs = r * k.s; if (d2 > rs * rs) continue; if (d2 > 64) { _k.center.copy(k.p); _k.center.y += T.merY * k.s; _k.radius = boy * k.s * .6 + 1.2; if (!this.fr.intersectsSphere(_k)) continue; } k.uz = T.uz && d2 > U * U * k.s * k.s; g[n++] = k; } g.length = n; this.say += n;
      for (const N of T.N) {
        const uzN = N.ad === 'uzak'; let c = 0; if (n) this.kap(N, n); if (!N.me) continue; const A = N.me.instanceMatrix.array, I = N.isg.array;
        for (let i = 0; i < n; i++) { const k = g[i]; if (T.uz && N.ad === 'govde' && k.uz || uzN && !k.uz) continue; const h = k.parca[N.ad]; if (h === 0) continue; if (h) _m.multiplyMatrices(k.M, h).multiply(N.mx); else _m.multiplyMatrices(k.M, N.mx); _m.toArray(A, c * 16); I[c * 4] = k.isg[0]; I[c * 4 + 1] = k.isg[1]; I[c * 4 + 2] = k.isg[2]; I[c * 4 + 3] = k.isg[3]; c++; }
        if (N.me.count !== c || c) { N.me.count = c; N.me.visible = c > 0; N.me.instanceMatrix.needsUpdate = true; N.isg.needsUpdate = true; }
      }
    }
  }
}
