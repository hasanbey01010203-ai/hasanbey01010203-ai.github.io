// Yükleme ve malzemeler. Pişmiş ışık: r=ay ışığı, g=mum ışığı, b=köşe karartması (karekök kodlu)
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
export const T = THREE, B = import.meta.env.BASE_URL + 'a/';
export const U = { ay: { value: 1 }, mum: { value: 1 }, ayR: { value: new T.Color('#7f9fd8') }, mumR: { value: new T.Color('#ff9142') }, mx: { value: new T.Vector3(1.2, 2.4, 1) }, t: { value: 0 }, lm: { value: null }, kan: { value: 0 }, gur: { value: null } };
export const doku = {}, mal = {}, parca = {};
const TL = new T.TextureLoader();
export const tex = (n, srgb, rep = true) => new Promise((ok, no) => TL.load(B + n, t => { if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; ok(t); }, 0, () => no(new Error(n + ' yüklenemedi'))));
// ad: [doku, renk, pürüz çarpanı, metal, normal gücü, uv ölçeği, ek]
const L = {
  parke: ['parke', '#ffffff', .95, 0, 1], lambri: ['lambri', '#ffffff', 1, 0, 1], lambri_a: ['lambri', '#ffffff', 1.2, 0, 1, 1, { acik: 1 }], siva: ['siva', '#b9b2a6', 1, 0, 1], siva_d: ['siva', '#b7b09f', 1, 0, 1], siva_k: ['siva', '#c9c1b2', 1, 0, .4], siva_e: ['siva', '#b0a898', 1, 0, 1], karo: ['karo', '#ffffff', 1, 0, 1], fayans: ['fayans', '#ffffff', 1, 0, 1], fayans_k: ['mermer', '#6b8078', 1, 0, .3],
  kagit_kirmizi: ['kagit', '#80342c', 1, 0, .8], kagit_yesil: ['kagit', '#4c6547', 1, 0, .8], kagit_altin: ['kagit', '#a5803f', 1, 0, .8], kagit_mavi: ['kagit', '#4a627f', 1, 0, .8], kagit_cocuk: ['kagit', '#c39c86', 1, 0, .8], kagit_mor: ['kagit', '#6e4564', 1, 0, .8],
  ahsap: ['ahsap', '#e6d8cc', .95, 0, .8, 1.5], pirinc: ['metal', '#a37a36', .95, 1, .5], altin: ['metal', '#9c7431', 1.05, 1, .8, 2], gumus: ['metal', '#a9a9ad', .75, 1, .4, 6], demir: ['metal', '#2b2c30', 1.4, .85, 1], metal_k: ['metal', '#777777', 1, 1, .5], mermer: ['mermer', '#cfc8bb', 1, 0, .5], tugla: ['siva', '#3b2620', 1, 0, 1.6, 2], kristal: ['metal', '#c8d4e0', .25, .4, 0], cam_k: ['metal', '#0b0d10', .2, .6, 0], sise: ['metal', '#16301f', .22, .2, 0], sise_k: ['metal', '#36200d', .22, .2, 0], cam: ['metal', '#6d7a80', .2, .3, 0],
  porselen: ['mermer', '#e8e2d6', .7, 0, .1], emaye: ['mermer', '#ddd8cb', .75, 0, .2], fildis: ['mermer', '#d9cfb4', .9, 0, .1], leke: ['kumas', '#2b0d0a', .5, 0, .2], kansu: ['metal', '#2c0405', .06, .1, .1], deri_k: ['deri', '#5a1d17', 1, 0, 1, 1.6], kumas_k: ['kumas', '#74211f', 1, 0, 1, 3], kumas_b: ['kumas', '#c9bfa9', 1, 0, 1, 3], carsaf: ['kumas', '#cfc5b0', 1, 0, 1, 1.4], battaniye: ['kumas', '#4b2d33', 1, 0, 1.4, 1.4], ortu: ['kumas', '#c6bfb0', 1, 0, .8, 1.2], tul: ['kumas', '#b8b2a2', 1, 0, .6, 1], perde: ['kumas', '#5c1518', 1, 0, .8, 1.5], puskul: ['kumas', '#a08c66', 1, 0, 1], manken: ['kumas', '#a48d6b', 1, 0, 1, 3], elbise_k: ['kumas', '#5e1016', .9, 0, .8, 2], elbise_b: ['kumas', '#cfc4ae', 1, 0, .6, 6],
  mum: ['mermer', '#d9c79c', 1.6, 0, .1, 1, { isi: '#4a2408' }], siyah: ['metal', '#0a0a0b', .8, 0, .2], kuru: ['kumas', '#3b2c1a', 1, 0, .5], kurugul: ['kumas', '#4a1417', 1, 0, .5], sac: ['kumas', '#0c0908', .5, 0, .3], boya_k: ['ahsap', '#ff6d5a', 1, 0, .6], boya_b: ['siva', '#d8d0c0', .8, 0, .4, 2], boya_m: ['siva', '#6f8a8c', .75, 0, .5, 1.6], kagitk: ['siva', '#d9cba6', 1, 0, .2], komur: ['siva', '#1c1816', 1, 0, 1, 6], kor: ['siva', '#2a100a', 1, 0, 1, 6, { isi: '#ff3a08' }],
  kumas: ['kumas', '#ffffff', 1, 0, .7, 1], metal: ['metal', '#ffffff', 1, 1, .4, 2],
  kitap0: ['deri', '#5b1f1a', 1, 0, .8, 4], kitap1: ['deri', '#23382a', 1, 0, .8, 4], kitap2: ['deri', '#22304a', 1, 0, .8, 4], kitap3: ['deri', '#6b4d28', 1, 0, .8, 4], kitap4: ['deri', '#2e221d', 1, 0, .8, 4],
  ten: ['mermer', '#b3aaa0', 1.9, 0, .5, 3], goz: ['metal', '#d8d4c8', .15, 0, 0], agiz: ['kumas', '#050303', 1, 0, 0], gelinlik: ['kumas', '#a59c88', 1, 0, 1, 1.4, { leke: 1 }], mont: ['kumas', '#33402f', 1, 0, 1, 3], canta: ['kumas', '#3a2a1c', 1, 0, 1, 3], ten_i: ['mermer', '#c08a68', 2.2, 0, .1], goz_i: ['metal', '#d8d4c8', .15, 0, 0], dudak: ['mermer', '#8a4f42', 1.4, 0, 0], bere: ['kumas', '#2b2b33', 1, 0, 1.4, 5], kot: ['kumas', '#26303f', 1, 0, 1, 4], bot: ['deri', '#251a13', 1, 0, .8, 4], fener: ['metal', '#1b1c1f', 1, .8, .5, 4], kan_tas: ['metal', '#5a0308', .15, .2, 0],
};
const PAYLAS = `uniform float uAy,uMum,uKan; uniform vec3 uAyR,uMumR,uMx;
vec3 bmIsik(vec3 p){ vec3 q=p*p*uMx; float n1=clamp(dot(normalize(normal),normalize(nonPerturbedNormal)),0.,1.); return (q.r*uAyR*uAy*2.6+q.g*uMumR*uMum*2.2)*mix(.35,1.,n1*n1*n1); }`;
function yama(m, tip, ek = {}) { // tip: 'lm' ışık haritası, 'vc' köşe rengi, 'dn' hareketli (uYer)
  m.userData.yer = { value: new T.Vector3(.02, .02, .9) };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uAy: U.ay, uMum: U.mum, uAyR: U.ayR, uMumR: U.mumR, uMx: U.mx, uLm: U.lm, uT: U.t, uKan: U.kan, uGur: U.gur, uYer: m.userData.yer });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vIs,vWp,vOb; ${tip === 'lm' ? 'attribute vec2 uv1; varying vec2 vLm;' : tip === 'vc' ? 'attribute vec4 color;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${tip === 'lm' ? 'vLm=uv1;' : tip === 'vc' ? 'vIs=color.rgb;' : ''} vOb=position; vWp=(modelMatrix*vec4(position,1.)).xyz;`);
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vIs,vWp,vOb; varying vec2 vLm; uniform sampler2D uLm,uGur; uniform vec3 uYer; uniform float uT;'.replace('varying vec2 vLm;', tip === 'lm' ? 'varying vec2 vLm;' : ''))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(roughness*texture2D(normalMap,vNormalMapUv).b,.05,1.);')
      .replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + PAYLAS.split('\n')[0])
      .replace('#include <lights_fragment_maps>', `
        vec3 bmP=${tip === 'lm' ? 'texture2D(uLm,vLm).rgb' : tip === 'vc' ? 'vIs' : 'uYer'}; vec3 bmQ=bmP*bmP*uMx; float bmN=clamp(dot(normal,nonPerturbedNormal),0.,1.);
        vec3 bmL=(bmQ.r*uAyR*uAy*2.6+bmQ.g*uMumR*uMum*2.2)*mix(.3,1.,bmN*bmN*bmN)${tip === 'dn' ? '*(.55+.45*normalize((vec4(normal,0.)*viewMatrix).xyz).y)' : ''}; float bmAo=bmP.b*bmP.b;
        irradiance+=bmL*3.1416+vec3(.017,.019,.027)*bmAo;
        #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
          radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*(bmL*5.+vec3(.004))*bmAo;
        #endif`);
    if (ek.acik) f = f.replace('#include <map_fragment>', '#include <map_fragment>\n{float g=dot(diffuseColor.rgb,vec3(.4,.5,.1)); diffuseColor.rgb=mix(vec3(.12,.1,.08),vec3(.5,.47,.4),smoothstep(.0,.09,g));}');
    if (ek.leke) f = f.replace('#include <map_fragment>', `#include <map_fragment>\n{vec2 lu=vec2(vOb.x+vOb.z*.7,vOb.y); float n=texture2D(uGur,lu*.45).r+.4*texture2D(uGur,lu*1.7).g; float h=smoothstep(1.05,.0,vWp.y); diffuseColor.rgb*=mix(1.,.35,smoothstep(.55,1.05,n*.8+h*.35)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.004,.005),smoothstep(.86,.98,n*.7+h*.38));}`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => tip + JSON.stringify(ek);
}
export function malz(ad, tip) {
  const k = ad + '|' + tip; if (mal[k]) return mal[k]; let m;
  if (/^tablo/.test(ad)) { m = new T.MeshStandardMaterial({ map: tabloDoku(+ad[5]), normalMap: doku.kumas_n, roughness: .55 }); m.defines = { ...m.defines, USE_PACKED_NORMALMAP: '' }; yama(m, tip); }
  else if (ad === 'hali') { m = new T.MeshStandardMaterial({ map: doku.hali, normalMap: doku.kumas_n, roughness: 1.05, color: new T.Color(3.4, 3, 2.8) }); m.defines = { ...m.defines, USE_PACKED_NORMALMAP: '' }; yama(m, tip); }
  else if (ad === 'kadran') { m = new T.MeshStandardMaterial({ map: kadran(), normalMap: doku.mermer_n, roughness: 1 }); m.defines = { ...m.defines, USE_PACKED_NORMALMAP: '' }; yama(m, tip); }
  else if (ad === 'gece') m = new T.ShaderMaterial({ uniforms: { t: U.t, a: U.ay, g: U.gur }, vertexShader: 'varying vec2 v; varying vec3 w; void main(){v=uv; w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `varying vec2 v; varying vec3 w; uniform float t,a; uniform sampler2D g; void main(){ vec3 d=normalize(w-cameraPosition); float u=atan(d.z,d.x)*1.9,h=d.y; float bul=texture2D(g,vec2(u*.35+t*.004,h*.9)).r; vec3 c=mix(vec3(.03,.045,.085),vec3(.16,.22,.36),smoothstep(-.1,.7,h)*.4+bul*.55); float tr=texture2D(g,vec2(u*.9,.3)).g*.34+texture2D(g,vec2(u*5.,.6)).b*.13-.09; c=mix(vec3(.004,.006,.01),c,smoothstep(tr-.012,tr+.015,h)); float cam=texture2D(g,v*vec2(1.3,.9)).r; c=c*(.55+.5*cam)+vec3(.012,.016,.022)*cam; gl_FragColor=vec4(c*a*1.25,1.); }` });
  else if (ad === 'ayna_el' || ad === 'kirik' || ad === 'fener_isik') m = new T.MeshBasicMaterial({ color: ad === 'fener_isik' ? '#fff4d8' : '#889' });
  else {
    const d = L[ad] || (console.warn('malzeme yok', ad), L.ahsap), [t, c, r, mt, n, uv = 1, ek = {}] = d;
    m = new T.MeshStandardMaterial({ map: doku[t], normalMap: doku[t + '_n'], color: c, roughness: r, metalness: mt, normalScale: new T.Vector2(n, n) }); m.defines = { ...m.defines, USE_PACKED_NORMALMAP: '' };
    if (uv !== 1) { m.map = m.map.clone(); m.map.repeat.set(uv, uv); m.normalMap = m.normalMap.clone(); m.normalMap.repeat.set(uv, uv); }
    if (ek.isi) { m.emissive.set(ek.isi); m.emissiveIntensity = ad === 'kor' ? 5 : 1.1; m.userData.isi = m.emissiveIntensity; }
    if (/^(sac|tul)$/.test(ad)) m.side = T.DoubleSide;
    yama(m, tip, ek);
  }
  m.name = ad; return (mal[k] = m);
}
function tuval(w, h, f, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
export { tuval };
// Yağlıboya gibi tablolar: yüzleri silinmiş aile portreleri ve kasvetli manzaralar
function tabloDoku(k) {
  return tuval(512, 640, (x, w, h) => {
    let s = k * 97 + 13; const r = (a = 1, b = 0) => { s = (s * 16807) % 2147483647; return b + ((s % 9973) / 9973) * (a - b); };
    const g = x.createRadialGradient(w * .5, h * .4, 20, w * .5, h * .5, h * .75); g.addColorStop(0, ['#4a3a22', '#3a3a2a', '#3d2a20', '#33384a', '#4a3222', '#2e3a36'][k]); g.addColorStop(1, '#0a0705'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (k === 2 || k === 3) { x.fillStyle = '#0d0f12'; x.beginPath(); x.moveTo(0, h * .62); for (let i = 0; i <= 12; i++) x.lineTo(i * w / 12, h * (.56 + r(.1))); x.lineTo(w, h); x.lineTo(0, h); x.fill(); x.fillStyle = '#d9d0b0'; x.globalAlpha = .8; x.beginPath(); x.arc(w * .72, h * .22, 30, 0, 7); x.fill(); x.globalAlpha = 1; x.fillStyle = '#070606'; x.fillRect(w * .32, h * .4, w * .3, h * .22); x.beginPath(); x.moveTo(w * .28, h * .4); x.lineTo(w * .47, h * .27); x.lineTo(w * .66, h * .4); x.fill(); x.fillStyle = '#c0601c'; x.fillRect(w * .42, h * .46, 14, 22); }
    else { const n = k === 4 ? 2 : 1; for (let i = 0; i < n; i++) { const cx = w * (n > 1 ? .33 + .34 * i : .5), q = n > 1 ? .7 : 1, cy = h * (n > 1 ? .46 : .36);
      x.fillStyle = ['#14100e', '#1b1512', '', '', '#8d8370', '#15191a'][k] || '#15110f'; x.beginPath(); x.moveTo(cx - 175 * q, h); x.bezierCurveTo(cx - 170 * q, cy + 190 * q, cx - 60 * q, cy + 130 * q, cx, cy + 105 * q); x.bezierCurveTo(cx + 60 * q, cy + 130 * q, cx + 170 * q, cy + 190 * q, cx + 175 * q, h); x.fill();
      x.fillStyle = '#0c0807'; x.beginPath(); x.ellipse(cx, cy - 12 * q, 92 * q, 116 * q, 0, 0, 7); x.fill(); const f = x.createRadialGradient(cx - 20 * q, cy - 20 * q, 5, cx, cy, 95 * q); f.addColorStop(0, '#c4a583'); f.addColorStop(1, '#4b3423'); x.fillStyle = f; x.beginPath(); x.ellipse(cx, cy, 66 * q, 88 * q, 0, 0, 7); x.fill(); x.fillStyle = f; x.fillRect(cx - 24 * q, cy + 60 * q, 48 * q, 60 * q);
      for (let j = 0; j < 60; j++) { x.strokeStyle = `rgba(${20 + r(120)},${14 + r(70)},${8 + r(40)},.5)`; x.lineWidth = 4 + r(12); x.beginPath(); const a = cx + r(60, -60) * q, b = cy + r(60, -60) * q; x.moveTo(a, b); x.bezierCurveTo(a + r(60, -60), b + r(40), a + r(40, -40), b + r(80), a + r(30, -30), b + 40 + r(60)); x.stroke(); } } }
    for (let j = 0; j < 900; j++) { x.strokeStyle = `rgba(${r(90) | 0},${r(70) | 0},${r(50) | 0},.12)`; x.lineWidth = 1 + r(5); const a = r(w), b = r(h); x.beginPath(); x.moveTo(a, b); x.lineTo(a + r(40, -40), b + r(18, -18)); x.stroke(); }
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = .8; for (let j = 0; j < 160; j++) { let a = r(w), b = r(h); x.beginPath(); x.moveTo(a, b); for (let i = 0; i < 5; i++) x.lineTo(a += r(26, -26), b += r(26, -26)); x.stroke(); }
  });
}
// Ters işleyen saat kadranı (rakamlar ayna görüntüsü)
function kadran() { return tuval(256, 256, (x, w) => { x.fillStyle = '#cbbd98'; x.fillRect(0, 0, w, w); x.translate(128, 128); x.scale(-1, 1); x.fillStyle = '#1a120c'; x.font = '26px "IM Fell English"'; x.textAlign = 'center'; x.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { x.save(); x.rotate(i * Math.PI / 6); x.fillText(s, 0, -96); x.restore(); }); x.lineWidth = 2; x.strokeStyle = '#1a120c'; x.beginPath(); x.arc(0, 0, 118, 0, 7); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(-38, -32); x.stroke(); x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(14, -84); x.stroke(); }); }
export async function yukle(ilerle) {
  const D = ['ahsap', 'parke', 'kagit', 'lambri', 'siva', 'karo', 'fayans', 'kumas', 'deri', 'metal', 'mermer'], isl = []; let n = 0, top = D.length * 2 + 8;
  const p = (s, f) => isl.push(s.then(v => { f(v); ilerle(++n / top); }));
  for (const d of D) { p(tex(d + '.webp', true), t => doku[d] = t); p(tex(d + '_n.webp'), t => doku[d + '_n'] = t); }
  p(tex('hali.webp', true), t => { t.flipY = true; doku.hali = t; }); p(tex('gurultu.webp'), t => U.gur.value = doku.gur = t); p(tex('isik.webp', false, false), t => { t.flipY = false; t.needsUpdate = true; U.lm.value = t; t.anisotropy = 4; });
  const G = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), glb = u => new Promise((ok, no) => G.load(B + u, ok, 0, no));
  p(glb('konak.glb'), g => parca.konak = g.scene); p(glb('varlik.glb'), g => { for (const o of [...g.scene.children]) parca[o.name] = o; }); p(fetch(B + 'canavar.bin').then(r => { if (!r.ok) throw new Error('canavar.bin yüklenemedi'); return r.arrayBuffer(); }), b => { parca.canavarB = b; }); p(fetch(B + 'konak.json').then(r => r.json()), j => parca.plan = j);
  p(Promise.all(['26px "IM Fell English"', '40px "Caveat"', '700 40px "Cormorant SC"', '16px Alegreya'].map(f => document.fonts.load(f, 'ĞŞİığşAZ'))).catch(() => 0), () => 0);
  await Promise.all(isl);
}
export function bagimsizMal(k, yer) { const q = malz(k, 'dn'), c = q.clone(); c.name = k; c.defines = { ...q.defines }; if (q.userData.yer) { c.userData = { isi: q.userData.isi }; yama(c, 'dn', (L[k] || [])[6] || {}); if (yer) c.userData.yer = yer; } return c; }
// dn: hareketli parça kur (malzemeleri bağımsız uYer ile)
export function kopya(ad, bagimsiz) {
  const o = new T.Group(); o.add(parca[ad].clone(true)); o.traverse(m => { if (!m.isMesh) return; let q = malz(m.material.name, 'dn'); if (bagimsiz) { const k = q.name; bagimsiz[k] ||= bagimsizMal(k, bagimsiz.yer); q = bagimsiz[k]; } m.material = q; m.castShadow = m.receiveShadow = true; }); return o;
}
