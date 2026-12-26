// Suret: kemikli canavar modeli ve canlandırması
import { T, bagimsizMal, parca } from './mal.js';
import { yerIsik } from './dunya.js';
export function canavarOku(b) {
  const n = new Uint32Array(b, 0, 1)[0], j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), g = new T.BufferGeometry(), N = j.nv; let o = 4 + n;
  const q = new Uint16Array(b, o, N * 3), v = new Float32Array(N * 3), uv = new Float32Array(N * 2); for (let i = 0; i < N * 3; i++) v[i] = j.lo[i % 3] + q[i] / 65535 * (j.hi[i % 3] - j.lo[i % 3]); o += N * 6; o += N * 6 % 4; for (let i = 0; i < N; i++) { uv[i * 2] = (v[i * 3] + v[i * 3 + 2] * .8) * 1.3; uv[i * 2 + 1] = v[i * 3 + 1] * 1.3; }
  g.setAttribute('position', new T.BufferAttribute(v, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(b, o, N * 4), 4), 3, 0, true)); o += N * 4; g.setAttribute('aO', new T.BufferAttribute(new Uint8Array(b, o, N * 4), 4, true)); o += N * 4; g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(b, o, N * 4), 4)); o += N * 4; g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(b, o, N * 4), 4, true)); o += N * 4; g.setIndex(new T.BufferAttribute(new Uint16Array(b, o, j.nf * 3), 1)); return { g, k: j.k };
}
function et(yer, goz) { // et, diş, göz ve ağız içi tek malzemede
  const m = bagimsizMal('ten', yer), esk = m.onBeforeCompile; m.color.set('#ffffff'); m.roughness = 1; m.normalScale.set(1.1, 1.1);
  m.onBeforeCompile = s => { esk(s); s.uniforms.uGoz = goz; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aO; varying vec2 vS; flat varying float fS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=vec2(aO.x,aO.y*4.25); fS=vS.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vS; flat varying float fS; uniform float uGoz; float bS;').replace('#include <map_fragment>', `
      vec2 lu=vec2(vOb.x+vOb.z*.7,vOb.y); vec3 n1=texture2D(uGur,lu*1.1).rgb,n2=texture2D(uGur,lu*4.3).rgb; bS=vS.y; bool gz=fS>1.5&&fS<2.5; if(gz) bS=2.; else if(bS>1.5) bS=3.; float ck=1.-vS.x;
      vec3 d=mix(vec3(.115,.098,.088),vec3(.05,.036,.036),smoothstep(.3,.7,n1.r)); d=mix(d,vec3(.075,.018,.016),smoothstep(.42,.78,n1.g*.7+ck*.6)); float dm=abs(n2.r-.5); d=mix(d,vec3(.03,.012,.026),smoothstep(.05,.0,dm)*.55*smoothstep(.4,.6,n1.b)); d*=mix(1.,.28,ck*ck);
      float kan=smoothstep(.52,.6,n1.b*.55+n2.g*.35+.35*smoothstep(1.72,1.84,vOb.y)*smoothstep(.02,.12,vOb.z)+.33*smoothstep(.72,.5,vOb.y)*step(.36,abs(vOb.x))); d=mix(d,vec3(.045,.002,.002),kan*.85);
      if(bS>2.5) d=mix(vec3(.10,.007,.009),vec3(.03,.002,.003),n2.r); else if(bS>1.5) d=vec3(.02); else if(bS>.5) d=mix(vec3(.10,.02,.012),vec3(.33,.26,.15),smoothstep(.45,.9,vS.x))*(.75+.5*n2.r);
      diffuseColor.rgb=d;`).replace('float roughnessFactor=', 'float bmIs=bS>2.5?.32:bS>.5?.6:mix(1.25,.7,smoothstep(.45,.62,n1.g)); float roughnessFactor=bmIs*').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(bS>1.5&&bS<2.5) totalEmissiveRadiance+=vec3(1.,.72,.42)*uGoz;').replace('#include <opaque_fragment>', '{ float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)); outgoingLight/=1.+mx*(bS>1.5&&bS<2.5?.45:1.15); }\n#include <opaque_fragment>').replace('irradiance+=bmL*3.1416', 'bmAo*=mix(.25,1.,vS.x); bmL*=mix(.35,1.,vS.x); irradiance+=bmL*3.1416'); };
  m.customProgramCacheKey = () => 'canavar'; return m;
}
const yum = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export class SuretM {
  constructor(s) {
    const { g, k } = (parca.canavar ||= canavarOku(parca.canavarB)); this.yer = { value: new T.Vector3(.05, .05, .9) }; this.goz = { value: 1 }; this.g = new T.Group(); const L = k.map(([, b, p]) => { const o = new T.Bone(), q = b < 0 ? [0, 0, 0] : k[b][2]; o.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return o; }); this.b = {}; k.forEach(([ad, b], i) => { this.b[ad] = L[i]; if (b >= 0) L[b].add(L[i]); });
    const m = this.m = new T.SkinnedMesh(g, et(this.yer, this.goz)); m.add(L[0]); this.g.add(m); this.g.updateMatrixWorld(true); m.bind(new T.Skeleton(L)); m.frustumCulled = false;
    // Nur'dan kalan ıslak saç
    { const h = this.sac = parca.suret_bas.clone(true); h.position.set(0, .05, .015); h.rotation.set(0, 0, 0); this.b.bas.add(h); const at = []; h.updateMatrixWorld(true); const ters = h.matrixWorld.clone().invert(); h.traverse(o => { if (!o.isMesh) return; if (o.material.name !== 'sac') return at.push(o); const q = bagimsizMal('sac', this.yer), e = q.onBeforeCompile, M = { value: new T.Matrix4().multiplyMatrices(ters, o.matrixWorld) }; o.frustumCulled = false; o.material = q; q.onBeforeCompile = z => { e(z); z.uniforms.uSm = M; z.fragmentShader = z.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat4 uSm;').replace('#include <map_fragment>', '{ vec3 k=(uSm*vec4(vOb,1.)).xyz; float a=atan(k.x,k.z); if(abs(a)<1.2+.25*sin(k.y*31.)||fract(sin(floor(a*23.)*12.9)*437.5)<.45) discard; }\n#include <map_fragment>'); }; q.customProgramCacheKey = () => 'sacc'; }); at.forEach(o => o.removeFromParent()); }
    this.g.scale.setScalar(1.09); this.t = Math.random() * 9; this.f = 0; this.sv = this.kizgin = this.sal = this.ag = this.dn = 0; this.tk = 1; this.tw = 0; this.twr = [0, 0, 0]; this.gor = -1; this.sars = 0; s.add(this.g); this.gorunur(0);
  }
  gorunur(v) { v = v ? 1 : 0; if (this.gor === v) return; this.gor = v; this.g.traverse(m => { m.layers.set(v ? 0 : 1); if (m.isMesh) { m.castShadow = !!v; m.receiveShadow = false; } }); }
  // hiz m/sn, av: kovalıyor, don: aynada donmuş, sal: yüze atılma 0..1
  gunc(dt, hiz, av, don, sal = 0) {
    if (!don) { this.t += dt; this.f += hiz * dt * 2.75; } const t = this.t, b = this.b, S = Math.sin; this.sv = yum(this.sv, Math.min(1.25, hiz / 2), 5, dt); this.kizgin = yum(this.kizgin, av ? 1 : 0, 3.5, dt); this.sal = sal > this.sal ? sal : yum(this.sal, sal, 9, dt); this.dn = yum(this.dn, don ? 1 : 0, 10, dt); const k = this.kizgin, w = this.sv, A = this.sal; yerIsik(this.g.position.x, this.g.position.z, this.yer.value);
    // baş aniden seğirir
    if (!don && (this.tk -= dt) < 0) { this.tk = this.tw ? .9 + Math.random() * 2.6 : .07 + Math.random() * .16; this.tw = this.tw ? 0 : 1; this.twr = [(Math.random() - .5) * .5, (Math.random() - .5) * 1.1, (Math.random() - .5) * 1.2]; } const tw = this.tw * (1 - A) * (don ? .3 : 1), tr = don ? (Math.random() - .5) * .06 : 0;
    const L1 = .16 + .12 * w + .2 * k - .1 * A, L2 = .16 + .13 * k, L3 = .24 + .12 * k + .1 * A, top = L1 + L2 + L3, s1 = S(this.f), c1 = Math.cos(this.f), ge = Math.min(1, w);
    b.kok.rotation.set(L1, s1 * .13 * ge, c1 * .05 * ge); b.bel.rotation.set(L2 + S(t * 1.6) * .02, -s1 * .1 * ge, S(t * .7) * .04); b.gogus.rotation.set(L3 + S(t * 1.6 + .6) * .035, -s1 * .16 * ge, tr); b.boyun.rotation.set(-top * .45 - .1 * A, tw * this.twr[1] * .5, S(t * .53) * .1 * (1 - k) + tr);
    b.bas.rotation.set(-top * .42 + .12 * (1 - k) + tw * this.twr[0] + tr, S(t * .41) * .28 * (1 - k) * (1 - A) + tw * this.twr[1], .2 * S(t * .37) * (1 - A) + tw * this.twr[2] + .2 * A * S(t * 31)); this.ag = yum(this.ag, Math.max(A * 1.05, don ? .75 : k * (.42 + .22 * S(t * 5.1)), .1 + .08 * S(t * 1.6)), 12, dt); b.cene.rotation.x = this.ag; b.cene.position.z = .035 - .03 - A * .01;
    let dus = 0; for (const [n, q] of [['l', -1], ['r', 1]]) {
      const f = this.f + (q > 0 ? Math.PI : 0), sw = S(f), kl = Math.max(0, Math.cos(f)), th = -(.2 + .22 * k) + sw * .52 * ge, kn = .34 + .34 * k + kl * .85 * ge, wt = th, ws = th + kn; b['kalca_' + n].rotation.set(wt - L1, 0, q * .03); b['diz_' + n].rotation.x = kn; b['ayak_' + n].rotation.x = -ws + kl * .35 * ge; const y = .455 * Math.cos(wt) + .452 * Math.cos(ws) + .1; dus = Math.max(dus, y);
      const kr = S(t * 3.1 + q * 1.7), v = q > 0 ? 1 : .8; b['omuz_' + n].rotation.set(-top + .12 - sw * .3 * ge * (1 - k) - k * (.95 * v + .3 * kr) - A * (1.0 + .12 * q) + tr, q * (.25 * k), q * (.03 + .16 * k + .42 * A) + S(t * .9 + q) * .03); b['dirsek_' + n].rotation.set(-.28 - .75 * k - .1 * k * kr - .55 * A * (1 - k * .5) - tw * .2, 0, -q * .22 * A); b['el_' + n].rotation.set(.1 + .5 * k + .5 * A, 0, q * S(t * 2.3 + q) * .1); b['parmak_' + n].rotation.set(-.18 - .3 * (.5 + .5 * S(t * 2.7 + q * 2)) + .35 * k + .4 * A, 0, 0);
    }
    b.kok.position.y = dus + .015 * S(t * 1.6); b.kok.position.z = -.12 * (k + A * .5); this.goz.value = don ? 2.4 : .9 + .9 * k + .5 * A; if (this.sars) { this.g.position.x += (Math.random() - .5) * this.sars; this.g.position.z += (Math.random() - .5) * this.sars; }
  }
  basYer(v) { this.g.updateMatrixWorld(true); return this.b.bas.localToWorld(v.set(0, .06, .13)); }
}
