// Düşen sürücünün savrulması. Hem oyuncu hem uzaktaki sürücüler kullanır.
import * as THREE from 'three';
const q = new THREE.Quaternion(), p = new THREE.Vector3();
export function kazaKur(surucu, sahne, vx, vy, vz, yon) {
  surucu.kok.updateWorldMatrix(true, false); surucu.kalca.getWorldPosition(p); surucu.kok.getWorldQuaternion(q);
  sahne.add(surucu.kok); surucu.kok.position.copy(p); surucu.kok.quaternion.copy(q); const v = Math.hypot(vx, vz);
  return { t: 0, x: p.x, y: p.y, z: p.z, vx: vx * .95, vy: Math.max(1.4, vy) + v * .05, vz: vz * .95, a: 0, w: Math.min(8, 1.5 + v * .28), yon: v > 1 ? Math.atan2(vx, vz) : yon };
}
export function kazaAdim(k, surucu, A, dt) {
  k.t += dt; k.vy -= 9.81 * dt; k.x += k.vx * dt; k.y += k.vy * dt; k.z += k.vz * dt; k.a += k.w * dt; const h = A.yukseklik(k.x, k.z) + .19;
  if (k.y < h) { k.y = h; if (k.vy < -2) k.vy *= -.22; else k.vy = 0; const v = Math.hypot(k.vx, k.vz), s = v > 0 ? Math.max(0, v - 8 * dt) / v : 0; k.vx *= s; k.vz *= s; if (v < 3.2) { const hed = Math.round((k.a - 1.57) / Math.PI) * Math.PI + 1.57; k.a += (hed - k.a) * Math.min(1, dt * 7); k.w = 0; } else k.w = v * .75; }
  surucu.kok.position.set(k.x, k.y, k.z); surucu.kok.rotation.set(k.a, k.yon, 0, 'YXZ'); surucu.savrul(k.t);
}
export function surucuTak(surucu, m3) { if (surucu.kok.parent !== m3.kok) { m3.kok.add(surucu.kok); surucu.kok.position.set(0, 0, 0); surucu.kok.rotation.set(0, 0, 0); } }
