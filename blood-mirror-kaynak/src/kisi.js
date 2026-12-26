// Oyuncu modeli + canlandırma
import { T, kopya, tuval } from './mal.js';
import { yerIsik } from './dunya.js';
const kat = (o, n) => o.traverse(m => m.layers.set(n));
export class InsanM {
  constructor(s, ben, ad, renk = 0) {
    const y = this.yer = { value: new T.Vector3(.05, .05, .9) }, b = { yer: y }; this.g = new T.Group(); this.gov = new T.Group(); this.g.add(this.gov); this.gov.add(kopya('insan_govde', b)); this.bas = kopya('insan_bas', b); this.bas.position.set(0, 1.66, .01); this.gov.add(this.bas);
    this.kol = [-1, 1].map((q, i) => { const n = i ? 'sag' : 'sol', u = kopya('insan_ust_' + n, b), a = kopya('insan_alt_' + n, b); u.position.set(q * .235, 1.42, 0); a.position.y = -.29; u.add(a); this.gov.add(u); return { u, a, q }; });
    this.bac = [-1, 1].map((q, i) => { const n = i ? 'sag' : 'sol', u = kopya('insan_but_' + n, b), a = kopya('insan_bacak_' + n, b); u.position.set(q * .095, .86, 0); a.position.y = -.42; u.add(a); this.g.add(u); return { u, a, q }; });
    this.fen = new T.Group(); this.fen.add(kopya('fener', b), kopya('fener_cam')); this.fen.position.set(0, -.33, .02); this.fen.rotation.x = Math.PI / 2; this.kol[1].a.add(this.fen); this.ay = new T.Group(); this.ay.add(kopya('elaynasi', b), kopya('elaynasi_cam')); this.ay.position.set(0, -.36, .1); this.ay.rotation.set(1.4, Math.PI, 0); this.kol[0].a.add(this.ay);
    if (b.goz_i) { b.goz_i.color.set('#6f6a62'); b.goz_i.roughness = .7; } if (b.bere) b.bere.roughness = 1.6; if (b.ten_i) { b.ten_i.roughness = 1.3; if (ben) b.ten_i.emissive.set('#2b1c13'); }
    if (b.mont && renk) b.mont.color.set([, '#4a2326', '#22344a', '#4a4322'][renk] || '#33402f'); this.t = 0; this.yur = 0; this.com = 0; this.bakP = 0; s.add(this.g);
    if (ben) { kat(this.g, 1); this.g.traverse(m => m.castShadow = false); } else { const t = tuval(256, 64, x => { x.font = '34px Alegreya'; x.textAlign = 'center'; x.fillStyle = '#e8dcc4'; x.shadowColor = '#000'; x.shadowBlur = 8; x.fillText(ad, 128, 42); }); const e = this.et = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: .55 })); e.scale.set(.8, .2, 1); e.position.y = 2.02; this.g.add(e); }
  }
  gunc(dt, { x, z, yaw, pit, hiz, com, fen, ayna }) {
    this.yur += (Math.min(1.6, hiz / 2.1) - this.yur) * Math.min(1, dt * 9); this.t += dt * (3 + hiz * 2.6); this.com += ((com ? 1 : 0) - this.com) * Math.min(1, dt * 8); this.ayk = (this.ayk || 0) + ((ayna ? 1 : 0) - (this.ayk || 0)) * Math.min(1, dt * 8); const w = this.yur, s = Math.sin(this.t), c = this.com; this.g.position.set(x, 0, z); this.g.rotation.y = yaw + Math.PI; yerIsik(x, z, this.yer.value);
    this.gov.position.y = -.34 * c + Math.abs(Math.cos(this.t)) * .025 * w; this.gov.rotation.x = .04 + .34 * c + .05 * w; this.gov.position.z = -.12 * c; this.bas.rotation.x = -pit * .8 - .3 * c; for (const { u, a, q } of this.bac) { u.position.y = .86 - .34 * c; const k = s * q; u.rotation.x = -k * .5 * w - 1.15 * c; a.rotation.x = Math.max(0, -Math.cos(this.t) * q) * .8 * w + 1.75 * c; }
    const A = this.ayk; this.kol[0].u.rotation.set(s * .45 * w * (1 - A) - 1.15 * A, 0, -.1 + .2 * A); this.kol[0].a.rotation.x = -.25 - 1.0 * A; this.kol[1].u.rotation.set((fen ? -.75 - pit * .8 : -s * .45 * w), 0, .08); this.kol[1].a.rotation.x = fen ? -.75 : -.25; this.ay.visible = A > .1;
  }
}
