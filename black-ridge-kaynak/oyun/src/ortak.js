// Bütün parçaların paylaştığı ışık, hava ve yüzey ayarları (gölgelendirici tarafı)
import * as THREE from 'three/webgpu';
import { Fn, vec2, vec3, vec4, float, uniform, texture, positionWorld, normalWorld, cameraPosition, mix, smoothstep, saturate, max, min, dot, normalize, pow, exp, abs, sin, cos, fract, floor, length, step, mat3, normalMap, attribute, normalView, cameraViewMatrix, uv, positionView, dFdx, dFdy, cross, sign, vertexColor, uniformArray, Loop, clamp, reflect, time, interleavedGradientNoise, screenCoordinate } from 'three/tsl';

export const U = {
  gunes: uniform(new THREE.Vector3(0, 1, 0)), ay: uniform(new THREE.Vector3(.3, .7, -.4)), isikYon: uniform(new THREE.Vector3(0, 1, 0)),
  gunRenk: uniform(new THREE.Color(0, 0, 0)), ust: uniform(new THREE.Color()), ufuk: uniform(new THREE.Color()), parlama: uniform(new THREE.Color()),
  yildiz: uniform(1), bulut: uniform(.5), sis: uniform(.006), sisAlt: uniform(.02), sisTaban: uniform(45), islak: uniform(.4), kar: uniform(0), yagmur: uniform(0), ruzgar: uniform(.4), ruzgarYon: uniform(new THREE.Vector2(.8, .6)),
  simsek: uniform(0), yeralti: uniform(0), gunduz: uniform(0), ic: uniform(0), t: uniform(0), oncekiVP: uniform(new THREE.Matrix4()), simdiVP: uniform(new THREE.Matrix4()), oyuncu: uniform(new THREE.Vector3()), kisik: uniform(1), arac: uniform(new THREE.Matrix4().makeTranslation(0, 1e5, 0)),
};
// gürültü dokusu: R,G,B,A = farklı ölçekte yumuşak gürültüler, kendini tekrar eder
function gurultuDoku() {
  const N = 256, d = new Uint8Array(N * N * 4); let s = 12345; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 4; k++) {
    const f = new Float32Array(N * N); let a = 1;
    for (let o = k === 3 ? 5 : 2 + (k === 2), i = 0; i < 5 && o < 9; o++, i++) {
      const G = 1 << o, g = Float32Array.from({ length: G * G }, r);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * G, v = y / N * G, xi = u | 0, yi = v | 0; let fx = u - xi, fy = v - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const A = g[yi * G + xi], B = g[yi * G + (xi + 1) % G], C = g[((yi + 1) % G) * G + xi], D = g[((yi + 1) % G) * G + (xi + 1) % G]; f[y * N + x] += a * (A + (B - A) * fx + (C - A) * fy + (A - B - C + D) * fx * fy); }
      a *= .55;
    }
    let mn = 1e9, mx = -1e9; for (const v of f) { mn = Math.min(mn, v); mx = Math.max(mx, v); } for (let i = 0; i < f.length; i++) d[i * 4 + k] = (f[i] - mn) / (mx - mn) * 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
export const GUR = gurultuDoku();
export const MIP = uniform(-.7);
export const tx = (t, u) => texture(t, u).bias(MIP); // düşük çözünürlükte çizilirken dokular bulanmasın
export const KARE = uniform(0);
export const esik = () => interleavedGradientNoise(screenCoordinate.xy.add(KARE.mul(5.588))).mul(.36).add(mix(float(.34), float(.14), smoothstep(5, 45, length(positionWorld.sub(cameraPosition))))); // yaprak kenarı: zamanla yumuşayan nokta deseni
export const gur = p => texture(GUR, p);
// gökyüzü rengi (sis de aynı rengi kullanır, böylece ufuk ile orman birbirine karışır)
export const gokRenk = Fn(([d]) => {
  const y = d.y.max(-.05), k = pow(saturate(float(1).sub(y)), 4.5), c = mix(U.ust, U.ufuk, k).toVar();
  const g = max(dot(d, U.isikYon), 0); c.addAssign(U.parlama.mul(pow(g, 6).mul(.35).add(pow(g, 48).mul(.8)).mul(float(1).sub(U.bulut.mul(.75))))); return c;
});
export const sisDugum = Fn(() => { // x: sis miktarı
  const p = positionWorld, v = p.sub(cameraPosition), D = max(length(v).sub(U.ic.mul(9)), 0), dy = v.y, h0 = max(cameraPosition.y.sub(U.sisTaban), -20);
  const b = float(.045), e = exp(h0.mul(b).negate()), q = dy.mul(b), tam = q.abs().lessThan(.01).select(float(1), float(1).sub(exp(q.negate())).div(q));
  const n = gur(p.xz.mul(.0042).add(vec2(U.t.mul(.0035), U.t.mul(.002)))).r.mul(.9).add(.55);
  return float(1).sub(exp(U.sis.mul(D).add(U.sisAlt.mul(D).mul(e).mul(tam).mul(n)).negate())).mul(float(1).sub(U.yeralti));
});
export const sisRenk = Fn(() => { const d = normalize(positionWorld.sub(cameraPosition)); return gokRenk(normalize(vec3(d.x, d.y.abs().mul(.35).add(.02), d.z))).mul(U.kisik); });
// durağan dünyanın ekrandaki hareketi (zamansal yumuşatma için)
export const statikHiz = Fn(() => { const p = vec4(positionWorld, 1), a = U.simdiVP.mul(p), b = U.oncekiVP.mul(p); return a.xy.div(a.w).sub(b.xy.div(b.w)); });
// arabanın içine giren yaprak ve otlar çizilmez
export const aracDisi = Fn(() => { const q = U.arac.mul(vec4(positionWorld, 1)).xyz, d = abs(q.sub(vec3(0, .92, -.1))).sub(vec3(.86, .72, 2.15)); return step(0, max(d.x, max(d.y, d.z))); });
// normal haritası: X rgb'de, Y alfada
export const nxy = t => { const x = t.r.mul(2).sub(1), y = t.a.mul(2).sub(1); return vec3(x, y, float(1).sub(x.mul(x)).sub(y.mul(y)).max(.04).sqrt()); };
// dünya düzleminden (teğetsiz) normal eğme
export const egNormal = (n, tn, eksen) => { // eksen: 'x','y','z' izdüşümü
  if (eksen === 'y') return normalize(vec3(n.x.add(tn.x.mul(n.y.abs())), n.y.mul(tn.z), n.z.sub(tn.y.mul(n.y.abs()))));
  if (eksen === 'x') return normalize(vec3(n.x.mul(tn.z), n.y.add(tn.y), n.z.add(tn.x)));
  return normalize(vec3(n.x.add(tn.x), n.y.add(tn.y), n.z.mul(tn.z)));
};
export const gorusN = n => normalize(cameraViewMatrix.mul(vec4(n, 0)).xyz);
// yağmur halkaları
export const halka = Fn(([p]) => {
  const t = vec2(0).toVar(); for (let i = 0; i < 2; i++) { const q = p.mul(3.1 + i * 1.7).add(i * 7.3), id = floor(q), f = fract(q).sub(.5), h = fract(sin(dot(id, vec2(12.9898, 78.233))).mul(43758.5453)), z = fract(U.t.mul(1.1 + i * .3).add(h)), o = vec2(h.sub(.5), fract(h.mul(17.3)).sub(.5)).mul(.5), r = length(f.sub(o)), w = sin(r.sub(z.mul(.45)).mul(46)).mul(smoothstep(.09, 0, r.sub(z.mul(.45)).abs())).mul(float(1).sub(z)); t.addAssign(f.sub(o).div(r.max(.02)).mul(w)); } return t.mul(U.yagmur);
});
// ortak yüzey: ıslaklık + kar. girdi: renk, pürüz, normal(dünya), gök görünürlüğü
export function yuzey(m, { renk, puruz, metal = 0, n = normalWorld, gok = float(1), emer = .5, karli = 1, birikinti = null, statik = true, isik = null, parla = .42 }) {
  const up = saturate(n.y), a = gok.mul(U.islak).mul(smoothstep(-.3, .5, n.y).mul(.6).add(.4)), g = gur(positionWorld.xz.mul(.11)).b, g2 = gur(positionWorld.xz.mul(.73)).a;
  const kr = karli ? smoothstep(.42, .62, U.kar.mul(1.35).sub(g.mul(.55)).sub(g2.mul(.18)).add(up.mul(.32)).sub(.3)).mul(smoothstep(.45, .75, n.y)).mul(smoothstep(.35, .7, gok)) : float(0);
  let c = renk.mul(mix(float(1), float(1 - emer * .62), a)), r = mix(puruz, puruz.mul(parla).max(.1), a), nn = n;
  if (birikinti) { const b = birikinti; c = mix(c, c.mul(.42), b); r = mix(r, float(.035), b); const hl = halka(positionWorld.xz); nn = normalize(mix(nn, vec3(hl.x.mul(.32), 1, hl.y.mul(.32)), b)); }
  c = mix(c, vec3(.78, .83, .9).mul(g2.mul(.12).add(.9)), kr); r = mix(r, float(.62), kr); nn = normalize(mix(nn, vec3(0, 1, 0), kr.mul(.65)));
  m.colorNode = c; m.roughnessNode = r; m.metalnessNode = float(metal).mul(float(1).sub(kr)); m.normalNode = gorusN(nn); m.aoNode = gok; if (isik) m.emissiveNode = isik; return m;
}
