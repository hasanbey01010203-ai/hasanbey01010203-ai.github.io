// Bina ve eşya malzemeleri
import * as THREE from 'three/webgpu';
import { vec2, vec3, vec4, float, uniform, texture, positionWorld, positionView, normalWorld, mix, smoothstep, saturate, max, dot, normalize, cross, attribute, uv, dFdx, dFdy, sign, faceDirection, reflect, pow, abs, fract } from 'three/tsl';
import { U, gur, tx, yuzey, nxy } from './ortak.js';
// dokunun bir karesi kaç metre
export const OL = { asfalt: 3, beton: 2.6, beton2: 2.4, betonyer: 3, betonyer2: 3, islakbeton: 2.6, siva: 2.4, siva2: 2.6, kagit: 2.2, boya: 2.4, tavan: 1.6, kaplama: 1.9, kaplama2: 1.6, kaplama3: 1.7, kaplama4: 1.25, kaplama5: 1, parke: 1.8, parke2: 2, tahta: 1.5, kaba: 1.1, kutuk: 1.6, cita: 1.5, ahsap: 1.2, garaj: 2, kapi: 2, kiremit: 1.7, oluklu: 1.6, oluklu2: 1.6, padavra: 2, pas: 1.8, yesilmetal: 1.5, mavimetal: 1.5, sactaban: 1, izgara: 1, pasboya: 1.8, karo: 1.3, karo2: 1.5, musamba: 1.2, fayans: 1.3, hali: 1.6, tugla: 1.7, tugla2: 1.7, tas: 2.2, kaya: 3, magara: 3, keten: .6, moloz: 2, polar: .6, deri: .7 };
// [doku, renk çarpanı, metal, pürüz çarpanı, doygunluk]
const OZ = { cerc: ['kaplama3', [.62, .6, .56], 0, 1, .4], DOLAP: ['ahsap', [1.5, 1.35, 1.15], 0, .8, .6], FAY: [null, [.62, .62, .58], 0, .18], AYNA: [null, [.75, .78, .8], 1, .04], parke: ['parke', [.75, .72, .7], 0, .8, .62], parke2: ['parke2', [.55, .5, .46], 0, .8, .55], musamba: ['musamba', [.5, .48, .45], 0, .75, .5], hali: ['hali', [1.1, 1, 1], 0, 1, .8], karo: ['karo', [.6, .6, .6], 0, .6, .4], fayans: ['fayans', [.7, .72, .7], 0, .7, .8], tavan: ['siva', [.62, .6, .55], 0, 1, .7], kaba: ['kaba', [.8, .8, .8], 0, 1, .7], mavimetal: ['mavimetal', [.7, .75, .8], .6, .8, .3], sactaban: ['sactaban', [.8, .8, .8], .85, .8, .25], izgara: ['izgara', [.6, .55, .5], .8, 1, .4], pas: ['pas', [.6, .6, .6], .5, 1, .75], yesilmetal: ['yesilmetal', [.7, .75, .7], .3, 1, .6], pasboya: ['pasboya', [.7, .7, .7], .3, 1, .5], oluklu: ['oluklu', [.8, .8, .8], .5, .9, .6], oluklu2: ['oluklu2', [.55, .55, .55], .5, 1, .6], tugla: ['tugla', [.62, .6, .6], 0, 1, .7], tugla2: ['tugla2', [.9, .85, .85], 0, 1, .7], keten: ['keten', [.55, .5, .42], 0, 1, .12], kagit: ['kagit', [.95, .95, .9], 0, 1, .8], boya: ['boya', [.7, .8, .78], 0, 1, .25], kaplama3: ['kaplama3', [.75, .75, .72], 0, 1, .4], padavra: ['padavra', [.42, .4, .38], 0, 1, .5], kiremit: ['kiremit', [.6, .6, .6], 0, 1, .5], siva: ['siva', [.8, .8, .78], 0, 1, .8] };
export const lumi = c => dot(c, vec3(.3, .59, .11));
// uv türevlerinden teğet: normal haritasını dünya normaline uygular
export const uvNormal = (tn, u, N, kuv = 1) => { const p = positionView, a = dFdx(p), b = dFdy(p), c = dFdx(u), d = dFdy(u), det = c.x.mul(d.y).sub(d.x.mul(c.y)), s = sign(det), T = a.mul(d.y).sub(b.mul(c.y)).mul(s), B = b.mul(c.x).sub(a.mul(d.x)).mul(s); return { T, B, tn, kuv }; };
import { cameraWorldMatrix, cameraViewMatrix } from 'three/tsl';
export const normalUygula = (tn, u, N, kuv = 1) => { const { T, B } = uvNormal(tn, u, N), W = v => cameraWorldMatrix.mul(vec4(v, 0)).xyz, t = W(T), b = W(B), uz = max(dot(t, t), dot(b, b)).max(1e-12).inverseSqrt(); return normalize(N.mul(tn.z).add(t.mul(uz).mul(tn.x.mul(kuv))).add(b.mul(uz).mul(tn.y.mul(kuv)))); };

export const LAMBA = Array.from({ length: 24 }, () => 0); // bina başına lamba gücü
export class Malzemeler {
  constructor(Y, kal) { this.Y = Y; this.kal = kal; this.M = {}; this.kat = uniform(0).onObjectUpdate(({ object }) => object.userData.kat ?? 0); this.olc = uniform(1).onObjectUpdate(({ object }) => object.userData.olc ?? 1); this.ton = uniform(new THREE.Color()).onObjectUpdate(({ object }) => object.userData.ton || BEYAZ); this.lam = uniform(new THREE.Color()).onObjectUpdate(({ object }) => object.userData.lam || SIYAH); }
  haritalar(n, boy = 1024) { this.lm = new THREE.DataArrayTexture(new Uint8Array(boy * boy * 2 * n), boy, boy, n); this.lm.format = THREE.RGFormat; this.lm.minFilter = this.lm.magFilter = THREE.LinearFilter; this.lm.generateMipmaps = false; this.lm.needsUpdate = true; this.lmB = boy; }
  haritaYaz(k, img) { const b = this.lmB, c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, img.width, img.height).data, D = this.lm.image.data, w = img.width; for (let y = 0; y < img.height; y++) for (let i = 0; i < w; i++) { const q = (k * b * b + y * b + i) * 2, s = (y * w + i) * 4; D[q] = d[s]; D[q + 1] = d[s + 1]; } this.lm.needsUpdate = true; return w / b; }
  async hazirla(ad) { const d = OZ[ad] ? OZ[ad][0] : ad; if (d) await Promise.all([this.Y.doku(d + '_d'), this.Y.doku(d + '_n')]); }
  // bina yüzeyi: ışık haritalı
  yuzey(ad) {
    if (this.M[ad]) return this.M[ad]; const o = OZ[ad] || [ad, [.8, .8, .8], 0, 1, .7], m = new THREE.MeshStandardNodeMaterial(), T = this.Y.T, u0 = uv(), u = u0.div(OL[o[0]] || 1), l = texture(this.lm, attribute('uv1', 'vec2').mul(this.olc)).depth(this.kat), gok = l.r.mul(l.r), lam = l.g.mul(l.g).mul(4); let c = vec3(...o[1]), r = float(o[3]), n = normalWorld;
    const p = positionWorld, g = gur(vec2(p.x.add(p.y.mul(.37)), p.z.sub(p.y.mul(.61))).mul(.19)), g2 = gur(vec2(p.x.add(p.z), p.y).mul(.07));
    if (o[0]) { const d = tx(T[o[0] + '_d'], u); c = mix(vec3(lumi(d.rgb)), d.rgb, o[4] ?? .7).mul(c); r = d.a.mul(o[3]).clamp(.06, 1); n = normalUygula(nxy(tx(T[o[0] + '_n'], u)), u, normalWorld, 1); }
    c = c.mul(this.ton).mul(g.r.mul(.35).add(g2.g.mul(.4)).add(.6)); // kir ve ton farkı
    if (ad === 'FAY') c = mix(c, vec3(.2, .15, .09), smoothstep(.6, .95, g.r).mul(.5));
    yuzey(m, { renk: c, puruz: r, metal: o[2], n, gok, emer: .55, isik: c.mul(lam).mul(this.lam) }); return this.M[ad] = m;
  }
  cam() {
    if (this.M.cam) return this.M.cam; const m = new THREE.MeshStandardNodeMaterial(), g = gur(positionWorld.xy.add(positionWorld.zz).mul(.45)), g2 = gur(positionWorld.zy.add(positionWorld.xx).mul(1.7)); m.transparent = true; m.depthWrite = false; m.side = THREE.DoubleSide; const kir = smoothstep(.35, .9, g.r.mul(.7).add(g2.a.mul(.4)));
    m.colorNode = vec3(.05, .055, .05).add(kir.mul(.07)); m.roughnessNode = kir.mul(.45).add(.05); m.metalnessNode = float(0); m.opacityNode = kir.mul(.42).add(.16); return this.M.cam = m;
  }
  // eşya: her kopyanın kendi gök/lamba değeri var
  esya(ad, src) {
    const m = new THREE.MeshStandardNodeMaterial(), i = attribute('isg', 'vec4'), u = uv(), D = src.map, N = src.normalMap, X = src.aoMap, sef = src.transparent || src.alphaTest > 0; for (const t of [D, N, X]) if (t) { t.anisotropy = 2; t.wrapS = t.wrapT = THREE.RepeatWrapping; } if (D) D.colorSpace = THREE.SRGBColorSpace; if (N) N.colorSpace = THREE.NoColorSpace; if (X) X.colorSpace = THREE.NoColorSpace;
    const d = D ? tx(D, u) : vec4(src.color.r, src.color.g, src.color.b, .7), n = N ? normalUygula(nxy(tx(N, u)), u, normalWorld) : normalWorld, me = X ? tx(X, u).r.mul(src.metalness) : float(src.metalness ?? 0), isi = src.userData?.isi; if (sef) { m.transparent = true; m.opacityNode = D ? d.a.max(.18) : float(src.opacity ?? .3); m.depthWrite = false; m.side = THREE.DoubleSide; }
    const c = mix(vec3(lumi(d.rgb)), d.rgb, ad === 'tabanca' ? .15 : .74).mul(ad === 'tabanca' ? .34 : 1).mul(vec3(.9, .89, .86)); yuzey(m, { renk: c, puruz: sef ? float(.12) : d.a.clamp(.08, 1), metal: 0, n, gok: i.x, emer: .35, isik: c.mul(i.yzw).mul(float(1).sub(me.mul(.6))) }); m.metalnessNode = me.mul(.92); if (/^cit(kapi)?$/.test(ad)) { m.maskNode = lumi(d.rgb).greaterThan(.012); m.side = THREE.DoubleSide; } return m;
  }
}
const BEYAZ = new THREE.Color(1, 1, 1), SIYAH = new THREE.Color(0, 0, 0);
