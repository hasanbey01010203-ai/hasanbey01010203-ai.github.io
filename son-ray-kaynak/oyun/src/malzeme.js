// Tek malzeme: renk köşede, desen (tahta, metal, tuğla, kum…) gölgelendiricide üretilir. Resim dosyası yok.
import * as THREE from 'three';
export const U = { t: { value: 0 }, isik: { value: 1 }, desen: { value: 1 } };
const PARCA = `
flat varying float vTip; varying vec4 vKn; varying vec2 vDk; varying float vUz; uniform float uIsik, uT;
float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float cizgi(float f, float k, float w){ return smoothstep(0., k + w, f) * smoothstep(0., k + w, 1. - f); }
float desen(float t, vec2 p, float uz){
  float w = smoothstep(70., 12., uz);
  if (t < .5 || (t > 5.5 && t < 6.5)) return 1.;
  if (t < 1.5) { float s = p.y / .25, i = floor(s); return mix(.97, (.86 + .22 * hs(vec2(i, 3.7))) * (.7 + .3 * cizgi(fract(s), .05, fwidth(s))) * (.94 + .1 * vn(vec2(p.x * 1.6 + i * 7., p.y * 26.))), max(w, .25)); }
  if (t < 2.5) return .95 + .09 * vn(p * vec2(1.4, 5.)) * w;
  if (t < 3.5) { float r = floor(p.y / .2), x = p.x / .44 + .5 * mod(r, 2.); return mix(.94, (.86 + .22 * hs(vec2(floor(x), r))) * (.72 + .28 * min(cizgi(fract(x), .05, fwidth(x)), cizgi(fract(p.y / .2), .1, fwidth(p.y / .2)))), w); }
  if (t < 4.5) { float dg = p.x * 1.1 + p.y * .5 + 2.6 * vn(p * .35); return (.93 + .07 * sin(dg * 7.) * smoothstep(26., 6., uz)) * (.9 + .1 * vn(p * .55) + .07 * vn(p * 2.3) * w + .05 * hs(floor(p * 9.)) * smoothstep(22., 4., uz)); }
  if (t < 5.5) { float r = floor(p.y / .5), x = p.x / .8 + .37 * r; return mix(.95, (.84 + .24 * hs(vec2(floor(x), r + 5.))) * (.78 + .22 * min(cizgi(fract(x), .05, fwidth(x)), cizgi(fract(p.y / .5), .07, fwidth(p.y / .5)))), w); }
  if (t < 7.5) return mix(.92, .82 + .2 * sin(p.x * 34.), smoothstep(34., 8., uz));
  if (t < 8.5) return .93 + .1 * vn(p * 9.) * w;
  if (t < 9.5) return .93 + .08 * vn(p * 1.7) + .03 * hs(floor(p * 14.)) * w;
  if (t < 10.5) return .7 + .7 * hs(floor(p * 7.) + floor(p.yx * 3.));
  if (t < 11.5) { float k = p.y * .9 + vn(p * .5) * .9; return (.84 + .24 * hs(vec2(floor(k * 1.7), 3.))) * (.86 + .16 * vn(p * vec2(2.2, .5))) * (.93 + .08 * vn(p * 5.) * w); }
  if (t < 12.5) return .74 + .4 * hs(floor(p * 11.)) * w + .16 * (1. - w);
  if (t < 13.5) { float a = vn(p * .5 + vec2(uT * .22, uT * .1)), b = vn(p * 1.3 - vec2(uT * .16, uT * .3)); return .78 + .3 * a + .5 * smoothstep(.66, .8, a * .5 + b * .55) * w; }
  float q = vn(p * .42 + vec2(uT * .12, -uT * .06)) + .5 * vn(p * 1.5 + vec2(0., uT * .1)); return .22 + 1.15 * smoothstep(.55, 1.05, q);
}
float kenarla(vec4 k, float uz){ float m = min(min(k.x, k.y), min(k.z, k.w)), f = max(fwidth(m), .0005), a = 1. - smoothstep(.014, .014 + f * 1.5, m), g = 1. - smoothstep(.03, .16, m); return 1. + (a * .3 - g * .1) * smoothstep(34., 9., uz); }`;
export function malzeme(o = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  m.onBeforeCompile = s => {
    s.uniforms.uIsik = U.isik; s.uniforms.uT = U.t;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float tip; attribute vec2 doku; attribute vec4 kenar; flat varying float vTip; varying vec4 vKn; varying vec2 vDk; varying float vUz;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvTip = tip; vKn = kenar; vDk = doku; vUz = -mvPosition.z;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PARCA).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= desen(vTip, vDk, vUz) * kenarla(vKn, vUz);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (vTip > 5.5 && vTip < 6.5) totalEmissiveRadiance += diffuseColor.rgb * uIsik; else if (vTip > 13.5) totalEmissiveRadiance += diffuseColor.rgb * 1.6;');
  };
  m.customProgramCacheKey = () => 'sr3'; return m;
}
export const mal = malzeme();
// ---- yazı atlası: tabelalar için ----
let AT = null; const HARF = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWXabcçdefgğhıijklmnoöprsştuüvyz0123456789.,:;!?-+/&%()→←★\'" ';
export async function yaziKur() {
  await Promise.all(['500 40px "Zilla"', '700 40px "Zilla"', '400 40px "Tozluca"'].map(f => document.fonts.load(f, 'SığİşŞ0'))).catch(() => { });
  const k = document.createElement('canvas'), c = k.getContext('2d'), B = 64; k.width = 1024; k.height = 512; c.font = '400 ' + B * .74 + 'px Tozluca, Zilla, serif'; c.fillStyle = '#fff'; c.textBaseline = 'middle'; let x = 2, y = 0; const G = {};
  for (const h of HARF) { const w = Math.ceil(c.measureText(h).width) + 4; if (x + w > 1022) { x = 2; y += B; } c.fillText(h, x + 2, y + B * .54); G[h] = [x / 1024, 1 - (y + B) / 512, (x + w) / 1024, 1 - y / 512, w / B]; x += w; }
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; AT = { G, t }; yaziMal.map = t; yaziMal.needsUpdate = true;
}
export const yaziMal = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, alphaTest: .25, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.FrontSide });
export function yaziGeo(L) {
  const p = [], n = [], c = [], u = [], v = new THREE.Vector3(), N = new THREE.Vector3();
  for (const { m, boy, r, K, en } of L) { let top = 0; for (const h of m) top += (AT.G[h] || AT.G[' '])[4]; let b = boy; if (en && top * b > en) b = en / top; let x = -top * b / 2; N.set(0, 0, 1).transformDirection(K); for (const h of m) { const g = AT.G[h] || AT.G[' '], w = g[4] * b, q = [[x, -b / 2, g[0], g[1]], [x + w, -b / 2, g[2], g[1]], [x + w, b / 2, g[2], g[3]], [x, b / 2, g[0], g[3]]]; x += w; if (h === ' ') continue; for (const i of [0, 1, 2, 0, 2, 3]) { v.set(q[i][0], q[i][1], 0).applyMatrix4(K); p.push(v.x, v.y, v.z); n.push(N.x, N.y, N.z); c.push(...r); u.push(q[i][2], q[i][3]); } } }
  const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.BufferAttribute(new Float32Array(a), k); g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(n, 3)); g.setAttribute('color', F(c, 3)); g.setAttribute('uv', F(u, 2)); return g;
}
// Yap → grup (gövde + yazılar)
export function ag(y, golge = true) { const g = new THREE.Group(), m = new THREE.Mesh(y.geo(), mal); m.castShadow = m.receiveShadow = golge; g.add(m); g.govde = m; if (y.yz.length) { const t = new THREE.Mesh(yaziGeo(y.yz), yaziMal); g.add(t); } return g; }
