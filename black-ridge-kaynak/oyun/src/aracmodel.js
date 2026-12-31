import {zirveArac} from './zirve.js';
// Arazi aracının görünüşü: boya, camlar, farlar, göstergeler, tekerlekler
import * as THREE from 'three/webgpu';
import { vec2, vec3, vec4, float, uniform, uv, texture, positionLocal, positionWorld, normalWorld, mix, smoothstep, saturate, mrt, fract, floor, sin, dot, length, abs, max, attribute, cameraPosition, normalize, pow, min } from 'three/tsl';
import { U, gur, tx, yuzey, nxy } from './ortak.js'; import { normalUygula, lumi } from './malzeme.js'; import { hareketHiz, isikU } from './canlilik.js';
export const AU = { far: uniform(0), stop: uniform(0), geri: uniform(0), sinyal: uniform(0), pano: uniform(0), catlak: uniform(1), camur: uniform(.6), hasar: uniform(.3) };
// iç: gece göstergesi, dış: çamur ve pas
const M = { boya: [[.046, .127, .118], .32, 0], alt: [[.018, .017, .016], .95, 0], metal: [[.10, .098, .095], .55, .8], plastik: [[.022, .022, .023], .62, 0], icplastik: [[.040, .036, .032], .66, 0], fitil: [[.014, .014, .015], .8, 0], krom: [[.62, .62, .60], .2, 1], kumas: [[.105, .085, .065], 1, 0, 'keten', .3], hali: [[.05, .045, .042], 1, 0, 'polar', .3], doseme: [[.20, .185, .16], 1, 0, 'keten', .22], pas: [[.16, .085, .05], .9, .3], yansitici: [[.8, .8, .78], .12, 1], turuncu: [[.42, .13, .01], .25, 0], stop: [[.22, .008, .006], .22, 0], plaka: [[.62, .62, .56], .5, 0], ayna: [[.8, .82, .84], .03, 1], radyo: [[.02, .02, .021], .5, 0], gostergezemin: [[.012, .012, .013], .5, 0], direksiyon: [[.03, .024, .02], .5, 0, 'deri', .2], kapakm: [[.35, .04, .02], .5, 0], kablo: [[.09, .012, .01], .6, 0] };
export function aracMalz(Y, ad, kal) {
  const m = new THREE.MeshStandardNodeMaterial(), p = positionLocal, son = () => { if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); m.name = ad; return m; };
  if (ad === 'cam' || ad === 'oncam') { // buğu, su damlaları, çatlak
    m.transparent = true; m.depthWrite = false; m.side = THREE.DoubleSide; const u = uv(), g = gur(u.mul(.8)), kir = smoothstep(.5, .95, g.r.mul(.6).add(g.b.mul(.4))).mul(.35), dq = u.mul(38), id = floor(dq), h = fract(sin(dot(id, vec2(12.98, 78.23))).mul(43758.5)), dr = smoothstep(.26, .1, length(fract(dq).sub(.5).sub(vec2(h, fract(h.mul(7.1))).sub(.5).mul(.5)))).mul(smoothstep(.4, .75, U.yagmur.mul(.9).add(U.islak.mul(.15)).add(h.mul(.3))));
    let ct = float(0); if (ad === 'oncam') { const q = u.sub(vec2(-.28, 1.36)), r = length(q), a = q.y.atan(q.x), n = gur(vec2(a.mul(.31), r.mul(.6))).b.sub(.5).mul(.5), kol = abs(fract(a.mul(2.7).add(n)).sub(.5)).mul(r).mul(.38), hal = abs(fract(r.mul(9).add(gur(vec2(a.mul(.5), .3)).a)).sub(.5)).mul(.10).add(smoothstep(.10, .36, r).mul(.2)); ct = smoothstep(.0022, .0006, min(kol, hal)).mul(smoothstep(.62, .15, r)).mul(AU.catlak); }
    m.colorNode = vec3(.03).add(kir.mul(.10)).add(ct.mul(.55)).add(dr.mul(.12)); m.roughnessNode = float(.05).add(kir); m.metalnessNode = float(0); m.opacityNode = saturate(kir.mul(.5).add(.10).add(ct.mul(.8)).add(dr.mul(.35))); return son();
  }
  if (ad === 'farcam') { m.transparent = true; m.depthWrite = false; m.colorNode = vec3(.25); m.roughnessNode = float(.08); m.opacityNode = float(.25); m.emissiveNode = vec3(1, .93, .8).mul(AU.far).mul(5); return son(); }
  const [r, pz, me, dk, ol] = M[ad] || M.plastik; let c = vec3(...r), pr = float(pz), n = normalWorld, gok = isikU.gok, isi = c.mul(isikU.lam); const ic = /icplastik|kumas|hali|doseme|goster|radyo|direksiyon/.test(ad);
  if (dk) { const u = uv().div(ol), t = tx(Y.T[dk + '_d'], u); c = c.mul(lumi(t.rgb).mul(2.2).add(.35)); n = normalUygula(nxy(tx(Y.T[dk + '_n'], u)), u, normalWorld, .8); gok = isikU.gok.mul(.55); }
  const g = gur(uv().mul(.7)), g2 = gur(uv().mul(3.1)), g3 = gur(uv().mul(vec2(9, 1.1)));
  if (ad === 'boya') { c = c.mul(g.r.mul(.3).add(.8)); const pasl = smoothstep(.66, .74, g2.a.mul(.55).add(g.b.mul(.5)).add(smoothstep(.55, .38, p.y).mul(.12)).add(AU.hasar.mul(.08))); c = mix(c, vec3(.13, .055, .025).mul(g2.r.add(.4)), pasl); pr = mix(pr.add(g3.a.mul(.12)), float(.9), pasl); c = c.add(smoothstep(.70, .74, g3.a).mul(smoothstep(.55, .8, g.g)).mul(.10)); }
  if (!ic) { const yt = positionWorld.y.mul(0).add(attribute('yuk', 'float')), cam = smoothstep(.9, .28, yt.add(g2.a.sub(.5).mul(.5))).mul(AU.camur); c = mix(c, vec3(.075, .056, .038).mul(g2.b.mul(.6).add(.6)), cam); pr = mix(pr, float(.92), cam); }
  if (ad === 'icplastik') { c = c.mul(g2.a.mul(.4).add(.75)); gok = isikU.gok.mul(.5); isi = isi.add(vec3(.12, .5, .35).mul(AU.pano).mul(.0006)); }
  if (ic) {
    gok = isikU.gok.mul(.5);
    isi=isi.add(c.mul(vec3(.065,.097,.081)).mul(AU.pano));
  } else {
    const kenar=pow(saturate(dot(normalWorld,normalize(cameraPosition.sub(positionWorld))).oneMinus()),3);
    isi=isi.add(c.mul(vec3(.018,.028,.047))).add(vec3(.0025,.004,.006).mul(kenar));
  }
  yuzey(m, { renk: c, puruz: pr, metal: me, n, gok, emer: ad === 'boya' ? .1 : .4, karli: ic ? 0 : 1, isik: isi });
  if (ad === 'stop') m.emissiveNode = vec3(1, .02, .01).mul(AU.stop.mul(1.6).add(AU.far.mul(.22))); if (ad === 'turuncu') m.emissiveNode = vec3(1, .32, .02).mul(AU.sinyal); if (ad === 'radyo') m.emissiveNode = vec3(.2, 1, .6).mul(AU.pano).mul(.02); return son();
}
// gösterge kadranları
function kadran() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const x = c.getContext('2d'); x.fillStyle = '#060707'; x.fillRect(0, 0, 1024, 384); x.strokeStyle = x.fillStyle = '#dfe8df'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const d = (cx, cy, r, n, f, a0 = 2.35, a1 = 7.07, yz = '', kir = 9) => { x.lineWidth = 3; for (let i = 0; i <= n * 5; i++) { const a = a0 + (a1 - a0) * i / (n * 5), b = i % 5 ? 10 : 22; x.strokeStyle = i / 5 >= kir ? '#d8432c' : '#dfe8df'; x.beginPath(); x.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); x.lineTo(cx + Math.cos(a) * (r - b), cy + Math.sin(a) * (r - b)); x.stroke(); if (i % 5 === 0) { x.font = `${r > 120 ? 26 : 20}px sans-serif`; x.fillText(f(i / 5), cx + Math.cos(a) * (r - 44), cy + Math.sin(a) * (r - 44)); } } x.font = '18px sans-serif'; x.fillText(yz, cx, cy + r * .45); };
  d(300, 192, 165, 8, i => i * 20, 2.35, 7.07, 'km/s'); d(724, 192, 165, 6, i => i, 2.35, 7.07, 'x1000 d/dk', 5); d(512, 110, 72, 2, i => ['B', '½', 'D'][i], 3.5, 5.92, 'yakıt'); d(512, 300, 72, 2, i => ['S', '', 'H'][i], 3.5, 5.92, 'ısı'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export async function aracModel(Y, mal, kal) {
  const g = (await Y.model('canli/arac.glb')).scene, kok = new THREE.Group(), D = {}, MT = {}; g.updateMatrixWorld(true);
  g.traverse(o => { if (!o.isMesh) return; const [d, m] = o.name.split('__'), k = D[d] ??= (() => { const n = new THREE.Group(); n.name = d; n.position.copy(o.position); kok.add(n); return n; })(); const ge = o.geometry, P = ge.attributes.position, y = new Float32Array(P.count); for (let i = 0; i < P.count; i++) y[i] = P.getY(i) + o.position.y; ge.setAttribute('yuk', new THREE.BufferAttribute(y, 1)); const me = new THREE.Mesh(ge, MT[m] ??= aracMalz(Y, m, kal)); me.name = m; me.castShadow = !/cam|ayna|krom|kablo|goster|kumas|direksiyon/.test(m); me.receiveShadow = true; if (/cam/.test(m)) me.renderOrder = 7; k.add(me); });
  zirveArac(Y,D,AU.pano);
  // kadranlar ve ibreler
  const kt = kadran(), km = new THREE.MeshStandardNodeMaterial(); km.colorNode = texture(kt, uv()).rgb.mul(.5); km.roughnessNode = float(.6); km.emissiveNode = texture(kt, uv()).rgb.mul(vec3(.45, 1, .7)).mul(AU.pano).mul(.135); if (kal.taau) km.mrtNode = mrt({ velocity: hareketHiz() });
  const pano = new THREE.Group(); pano.position.set(.37, 1.052, .497); pano.rotation.order = 'YXZ'; pano.rotation.set(0, Math.PI, 0); pano.rotateX(-.30); const kp = new THREE.Mesh(new THREE.PlaneGeometry(.33, .33 * 384 / 1024), km); pano.add(kp); D.govde.add(pano); const im = new THREE.MeshStandardNodeMaterial(); im.colorNode = vec3(.7, .1, .03); im.emissiveNode = vec3(1, .12, .03).mul(AU.pano).mul(.09); if (kal.taau) im.mrtNode = mrt({ velocity: hareketHiz() });
  const ibre = (px, py, L) => { const b = new THREE.Group(), q = new THREE.Mesh(new THREE.BoxGeometry(L, .0016, .001), im); q.position.x = L * .4; b.add(q); b.position.set((px / 1024 - .5) * .33, (.5 - py / 384) * .124, .002); pano.add(b); return b; }; const I = { hiz: ibre(300, 192, .046), devir: ibre(724, 192, .046), yakit: ibre(512, 110, .019), isi: ibre(512, 300, .019) };
  // tekerlekler
  const T = []; const [lg, jg] = await Promise.all([Y.model('esya/lastik.glb'), Y.model('esya/jant.glb')]); const pc = (s, ad) => { const L = []; s.scene.updateMatrixWorld(true); s.scene.traverse(o => { let k = o; while (k.parent && k.parent !== s.scene && !/^(govde|uzak)/.test(k.name)) k = k.parent; if (o.isMesh && !/^uzak/.test(k.name)) { const ge = o.geometry.clone(); const nn = ge.attributes.position.count, a = new Float32Array(nn * 4); for (let i = 0; i < nn; i++) a[i * 4] = .8; ge.setAttribute('isg', new THREE.BufferAttribute(a, 4)); const m = mal.esya(ad, o.material); if (kal.taau) m.mrtNode = mrt({ velocity: hareketHiz() }); L.push([ge, m, o.matrixWorld.clone()]); } }); return L; }, A = pc(lg, 'lastik'), B = pc(jg, 'jant');
  for (let i = 0; i < 4; i++) { const yon = new THREE.Group(), don = new THREE.Group(); yon.add(don); const s = i % 2 ? -1 : 1; for (const [L, oy, sx] of [[A, .30, 1.235], [B, .205, 1.02]]) for (const [ge, m, mx] of L) { const me = new THREE.Mesh(ge, m), o = new THREE.Group(); me.applyMatrix4(mx); me.castShadow = me.receiveShadow = true; o.add(me); me.position.y -= oy; o.scale.set(sx, sx, sx * 1.12); const w = new THREE.Group(); w.add(o); w.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; don.add(w); } yon.userData.don = don; kok.add(yon); T.push(yon); }
  [[.745, .36, 1.28], [-.745, .36, 1.28], [.745, .36, -1.32], [-.745, .36, -1.32]].forEach((p, i) => T[i].position.set(...p)); return { kok, D, T, I, MT };
}
