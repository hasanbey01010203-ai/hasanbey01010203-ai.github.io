// Suret ve oyuncu modelleri + canlandırma
import { T, kopya, tuval } from './mal.js';
import { yerIsik } from './dunya.js';
const kat = (o, n) => o.traverse(m => m.layers.set(n));
// yüzün önüne düşen saçı arala: boş yüz tutamların arasından görünsün
function yuzAc(m) { const esk = m.material.onBeforeCompile, q = (m.material = m.material.clone()); q.defines = { STANDARD: '', USE_PACKED_NORMALMAP: '' }; const y = { value: m.scale.x }, p = { value: m.position.clone() }; q.onBeforeCompile = s => { esk(s); s.uniforms.uSs = y; s.uniforms.uSp = p; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSs; uniform vec3 uSp;').replace('#include <map_fragment>', '{ vec3 k=vOb*uSs+uSp; float a=abs(k.x+.006*sin(k.y*70.)); if(k.z>.03&&k.y<.075&&k.y>-.13&&a<.052-.02*smoothstep(-.05,-.13,k.y)) discard; }\n#include <map_fragment>'); }; q.customProgramCacheKey = () => 'sacyuz'; }
export class SuretM {
  constructor(s) {
    const y = this.yer = { value: new T.Vector3(.05, .05, .9) }, b = { yer: y }; this.g = new T.Group(); this.k = new T.Group(); this.k.scale.setScalar(1.07); this.g.add(this.k); this.gov = kopya('suret_govde', b); this.k.add(this.gov); this.bas = kopya('suret_bas', b); this.bas.position.set(0, 1.7, .01); this.k.add(this.bas); this.bas.traverse(m => { if (m.isMesh && m.material.name === 'sac') yuzAc(m); });
    this.kol = [-1, 1].map((q, i) => { const u = kopya('suret_ust_' + (i ? 'sag' : 'sol'), b), a = kopya('suret_alt_' + (i ? 'sag' : 'sol'), b); u.position.set(q * .165, 1.475, -.01); a.position.y = -.36; u.add(a); this.k.add(u); return { u, a, q }; }); this.t = Math.random() * 9; this.sv = 0; this.kizgin = 0; this.don = 0; kat(this.g, 1); s.add(this.g); this.gor = 0; this.sars = 0;
    this.g.traverse(m => { m.castShadow = false; m.frustumCulled = false; });
  }
  gorunur(v) { if (this.gor === v) return; this.gor = v; this.g.traverse(m => { m.layers.set(v ? 0 : 1); m.castShadow = !!v; m.receiveShadow = false; }); }
  gunc(dt, hiz, av, don) {
    if (!don) this.t += dt; const t = this.t; this.sv += (Math.min(1, hiz / 2) - this.sv) * Math.min(1, dt * 4); this.kizgin += ((av ? 1 : 0) - this.kizgin) * Math.min(1, dt * 2.5); const k = this.kizgin, tw = Math.max(0, Math.sin(t * 1.3) * Math.sin(t * 2.9) - .55) * 2.2; yerIsik(this.g.position.x, this.g.position.z, this.yer.value);
    this.gov.rotation.x = .05 + .16 * this.sv + .06 * k; this.gov.rotation.z = Math.sin(t * 1.1) * .025; this.k.position.y = Math.sin(t * 1.7) * .018 * (1 - k * .5); const by = this.gov.rotation.x; this.bas.position.set(Math.sin(t * 1.1) * -.04, 1.7 - by * .1, .01 + Math.sin(by) * 1.62);
    this.bas.rotation.set(.32 - .3 * k + Math.sin(t * .8) * .06, Math.sin(t * .45) * .2 * (1 - k) + tw * (Math.sin(t * 47) * .25), .28 * Math.sin(t * .31) + tw * .5 + k * .22 * Math.sin(t * 1.9));
    for (const { u, a, q } of this.kol) { u.position.z = -.01 + Math.sin(by) * 1.45; u.rotation.set(-.08 - 1.32 * k + Math.sin(t * 1.2 + q) * .06, 0, q * (.1 + .1 * k) + Math.sin(t * .9 + q * 2) * .03); a.rotation.set(-.22 - .35 * k * (1 + .4 * Math.sin(t * 3 + q * 2)), 0, 0); if (tw && !k) a.rotation.x -= tw * .5 * (Math.sin(t * 61 + q) * .5 + .5); }
    if (this.sars) { this.g.position.x += (Math.random() - .5) * this.sars; this.g.position.z += (Math.random() - .5) * this.sars; }
  }
}
export class InsanM {
  constructor(s, ben, ad, renk = 0) {
    const y = this.yer = { value: new T.Vector3(.05, .05, .9) }, b = { yer: y }; this.g = new T.Group(); this.gov = new T.Group(); this.g.add(this.gov); this.gov.add(kopya('insan_govde', b)); this.bas = kopya('insan_bas', b); this.bas.position.set(0, 1.66, .01); this.gov.add(this.bas);
    this.kol = [-1, 1].map((q, i) => { const n = i ? 'sag' : 'sol', u = kopya('insan_ust_' + n, b), a = kopya('insan_alt_' + n, b); u.position.set(q * .235, 1.42, 0); a.position.y = -.29; u.add(a); this.gov.add(u); return { u, a, q }; });
    this.bac = [-1, 1].map((q, i) => { const n = i ? 'sag' : 'sol', u = kopya('insan_but_' + n, b), a = kopya('insan_bacak_' + n, b); u.position.set(q * .095, .86, 0); a.position.y = -.42; u.add(a); this.g.add(u); return { u, a, q }; });
    this.fen = new T.Group(); this.fen.add(kopya('fener', b), kopya('fener_cam')); this.fen.position.set(0, -.33, .02); this.fen.rotation.x = Math.PI / 2; this.kol[1].a.add(this.fen); this.ay = new T.Group(); this.ay.add(kopya('elaynasi', b), kopya('elaynasi_cam')); this.ay.position.set(0, -.36, .1); this.ay.rotation.set(1.4, Math.PI, 0); this.kol[0].a.add(this.ay);
    if (b.mont && renk) b.mont.color.set([, '#4a2326', '#22344a', '#4a4322'][renk] || '#33402f'); this.t = 0; this.yur = 0; this.com = 0; this.bakP = 0; s.add(this.g);
    if (ben) { kat(this.g, 1); this.g.traverse(m => m.castShadow = false); } else { const t = tuval(256, 64, x => { x.font = '34px Alegreya'; x.textAlign = 'center'; x.fillStyle = '#e8dcc4'; x.shadowColor = '#000'; x.shadowBlur = 8; x.fillText(ad, 128, 42); }); const e = this.et = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: .55 })); e.scale.set(.8, .2, 1); e.position.y = 2.02; this.g.add(e); }
  }
  gunc(dt, { x, z, yaw, pit, hiz, com, fen, ayna }) {
    this.yur += (Math.min(1.6, hiz / 2.1) - this.yur) * Math.min(1, dt * 9); this.t += dt * (3 + hiz * 2.6); this.com += ((com ? 1 : 0) - this.com) * Math.min(1, dt * 8); this.ayk = (this.ayk || 0) + ((ayna ? 1 : 0) - (this.ayk || 0)) * Math.min(1, dt * 8); const w = this.yur, s = Math.sin(this.t), c = this.com; this.g.position.set(x, 0, z); this.g.rotation.y = yaw + Math.PI; yerIsik(x, z, this.yer.value);
    this.gov.position.y = -.34 * c + Math.abs(Math.cos(this.t)) * .025 * w; this.gov.rotation.x = .04 + .34 * c + .05 * w; this.gov.position.z = -.12 * c; this.bas.rotation.x = -pit * .8 - .3 * c; for (const { u, a, q } of this.bac) { u.position.y = .86 - .34 * c; const k = s * q; u.rotation.x = -k * .5 * w - 1.15 * c; a.rotation.x = Math.max(0, -Math.cos(this.t) * q) * .8 * w + 1.75 * c; }
    const A = this.ayk; this.kol[0].u.rotation.set(s * .45 * w * (1 - A) - 1.15 * A, 0, -.1 + .2 * A); this.kol[0].a.rotation.x = -.25 - 1.0 * A; this.kol[1].u.rotation.set((fen ? -.75 - pit * .8 : -s * .45 * w), 0, .08); this.kol[1].a.rotation.x = fen ? -.75 : -.25; this.ay.visible = A > .1;
  }
}
