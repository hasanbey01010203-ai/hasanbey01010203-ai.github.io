// Görüntü: çizici (WebGPU, olmazsa WebGL2), gökyüzü, ışıklar, yağmur-kar, ekran efektleri
import * as THREE from 'three/webgpu';
import { Fn, vec2, vec3, vec4, float, int, uniform, texture, positionWorld, positionLocal, cameraPosition, mix, smoothstep, saturate, max, min, dot, normalize, pow, exp, abs, fract, floor, length, attribute, uv, step, sin, cos, pass, mrt, output, velocity, renderOutput, screenUV, screenCoordinate, interleavedGradientNoise, rtt, Loop, If, uniformArray, getViewPosition, cameraProjectionMatrixInverse, instanceIndex, fog, hash, acos, cross, perspectiveDepthToViewZ, convertToTexture, time, texture3D, vibrance, screenSize, normalView, packNormalToRGB, unpackRGBToNormal, sample } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { taau } from 'three/addons/tsl/display/TAAUNode.js';
import { fxaa } from 'three/addons/tsl/display/FXAANode.js';
import { U, gur, gokRenk, sisDugum, sisRenk, statikHiz, KARE } from './ortak.js';

export const KAL = {
  dusuk: { ad: 'Düşük', olcek: .7, px: 1, golge: 1024, golgeF: 512, taau: 0, ao: 0, vol: 0, cimen: .5, agac1: 16, agac2: 60, zemin: 1.5, yansima: 0, birikinti: 1, isik: 2, parilti: 1, esya: .7 },
  orta: { ad: 'Orta', olcek: .62, px: 1, golge: 1536, golgeF: 1024, taau: 1, ao: 0, vol: 8, cimen: .75, agac1: 24, agac2: 90, zemin: 2, yansima: 10, birikinti: 1, isik: 3, parilti: 1, esya: .85 },
  yuksek: { ad: 'Yüksek', olcek: .72, px: 1.25, golge: 2048, golgeF: 1024, taau: 1, ao: 1, vol: 12, cimen: 1, agac1: 34, agac2: 120, zemin: 2.4, yansima: 16, birikinti: 1, isik: 3, parilti: 1, esya: 1 },
  ultra: { ad: 'Ultra', olcek: .9, px: 1.5, golge: 4096, golgeF: 2048, taau: 1, ao: 1, vol: 18, cimen: 1.25, agac1: 48, agac2: 150, zemin: 3, yansima: 24, birikinti: 1, isik: 4, parilti: 1, esya: 1.3 },
};
const R3 = (r, g, b) => new THREE.Color(r, g, b);
// güneş yüksekliğine göre renkler: [yükseklik, tepe, ufuk, ışık, parlama, pozlama]
const PAL = [[-1, [.0035, .0062, .0135], [.0095, .0135, .0215], [.085, .115, .185], [.01, .014, .022], 6.6], [-.16, [.0045, .008, .018], [.014, .018, .03], [.06, .08, .13], [.012, .015, .024], 6.2], [-.06, [.022, .038, .085], [.16, .11, .1], [.03, .03, .04], [.22, .1, .05], 3.6], [.04, [.10, .17, .33], [.62, .40, .27], [2.0, 1.0, .48], [1.2, .55, .2], 1.25], [.22, [.12, .23, .47], [.50, .52, .56], [4.0, 3.0, 2.0], [.7, .5, .3], .74], [1, [.12, .26, .58], [.46, .58, .73], [4.7, 4.2, 3.5], [.5, .45, .35], .68]].map(p => [p[0], R3(...p[1]), R3(...p[2]), R3(...p[3]), R3(...p[4]), p[5]]);

export class Goruntu {
  async kur(tuval, kal, webgl) {
    this.kal = kal; const R = this.R = new THREE.WebGPURenderer({ canvas: tuval, antialias: false, forceWebGL: webgl, powerPreference: 'high-performance', alpha: false }); let hN = 0; const eK = R.onDeviceLost, eH = R.onError; R.onDeviceLost = i => { eK.call(R, i); this.koptu?.(); }; R.onError = i => { eH.call(R, i); if (++hN === 3 && this.webgpu) this.koptu?.(); }; await R.init();
    this.webgpu = !!R.backend.isWebGPUBackend; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping; R.setClearColor(0, 1); R.info.autoReset = false;
    const S = this.S = new THREE.Scene(), K = this.K = new THREE.PerspectiveCamera(72, 1, .06, 2600); S.add(K); S.fogNode = fog(sisRenk(), sisDugum()); this.isiklar(); this.gok(); this.yagis(); this.boyut(); return this;
  }
  boyut() { const w = innerWidth, h = innerHeight; this.R.setPixelRatio(Math.min(devicePixelRatio, this.kal.px)); this.R.setSize(w, h); this.K.aspect = w / h; this.K.updateProjectionMatrix(); }
  isiklar() {
    const S = this.S, k = this.kal, g = this.gunes = new THREE.DirectionalLight(0xffffff, 1); g.castShadow = true; const c = g.shadow.camera; this.gR = k.golge > 2000 ? 58 : 44; c.left = c.bottom = -this.gR; c.right = c.top = this.gR; c.near = 1; c.far = 340; g.shadow.mapSize.setScalar(k.golge); g.shadow.bias = -.0006; g.shadow.normalBias = .05; g.shadow.radius = 2.2; g.shadow.autoUpdate = false; g.shadow.camera.layers.enable(1); S.add(g, g.target);
    const f = this.fener = new THREE.SpotLight(0xfff1d6, 0, 46, .36, .75, 1.7); f.castShadow = true; f.shadow.mapSize.setScalar(k.golgeF); f.shadow.camera.near = .12; f.shadow.camera.far = 46; f.shadow.bias = -.0012; f.shadow.normalBias = .02; f.shadow.radius = 2; f.shadow.camera.layers.enable(1); S.add(f, f.target); const y = this.fenerYay = new THREE.SpotLight(0xffe9c4, 0, 20, .85, 1, 1.8); S.add(y, y.target);
    const a = this.farlar = new THREE.SpotLight(0xffefd0, 0, 95, .56, .8, 1.35); if (k.isik > 2) { a.castShadow = true; a.shadow.mapSize.setScalar(k.golgeF); a.shadow.camera.near = .4; a.shadow.camera.far = 90; a.shadow.bias = -.0015; a.shadow.normalBias = .04; a.shadow.camera.layers.enable(1); } S.add(a, a.target);
    if (k.cok) { const d = this.dost = new THREE.SpotLight(0xfff1d6, 0, 40, .38, .8, 1.7); if (k.isik > 3) { d.castShadow = true; d.shadow.mapSize.setScalar(512); d.shadow.camera.near = .5; d.shadow.camera.far = 40; d.shadow.bias = -.0015; d.shadow.normalBias = .03; } S.add(d, d.target); }
    this.nokta = Array.from({ length: k.isik + 1 }, () => { const p = new THREE.PointLight(0xff8a3a, 0, 16, 1.8); S.add(p); return p; }); // 0: sekme/çakmak/namlu, diğerleri yakındaki ateş ve lambalar
  }
  gok() {
    const m = new THREE.MeshBasicNodeMaterial(); m.side = THREE.BackSide; m.depthWrite = false; m.fog = false;
    m.colorNode = Fn(() => {
      const d = normalize(positionWorld.sub(cameraPosition)).toVar(), c = gokRenk(d).toVar(), y = max(d.y, .001);
      // yıldızlar
      const q = d.mul(170), id = floor(q), f = fract(q).sub(.5), h = fract(sin(dot(id, vec3(12.9898, 78.233, 37.719))).mul(43758.5453)), h2 = fract(h.mul(91.7)), yl = step(.9915, h).mul(smoothstep(.32, .02, length(f))).mul(h2.mul(h2).mul(.9).add(.08)).mul(sin(U.t.mul(h2.mul(5).add(1)).add(h.mul(60))).mul(.25).add(.8));
      const sam = smoothstep(.45, .0, abs(dot(d, normalize(vec3(.5, .35, -.75))))).mul(gur(vec2(d.x.mul(.8), d.z.mul(.8))).a.mul(gur(d.zx.mul(1.7)).r)).mul(.022); c.addAssign(vec3(.75, .85, 1).mul(yl).mul(.32).add(vec3(.5, .6, .9).mul(sam)).mul(U.yildiz).mul(smoothstep(0, .2, y)));
      // ay
      const md = dot(d, U.ay), yan = normalize(cross(U.ay, vec3(0, 1, 0))), ust = cross(yan, U.ay), mu = vec2(dot(d, yan), dot(d, ust)).div(.021), r = length(mu), dis = smoothstep(1, .94, r).mul(step(0, md)), kre = gur(mu.mul(.09).add(.4)).b.mul(.55).add(gur(mu.mul(.27)).a.mul(.35)).add(.25); c.addAssign(vec3(1, .96, .88).mul(kre).mul(dis).mul(.5).mul(U.yildiz.max(.1))); c.addAssign(vec3(.4, .5, .7).mul(pow(max(md, 0), 700).mul(.05).add(pow(max(md, 0), 60).mul(.011))).mul(U.yildiz));
      // güneş
      const gd = dot(d, U.gunes); c.addAssign(vec3(1, .82, .6).mul(smoothstep(.99985, .99995, gd)).mul(9).mul(smoothstep(-.05, .02, U.gunes.y)));
      // bulutlar
      const bp = d.xz.div(y.add(.16)).mul(.075).add(U.ruzgarYon.mul(U.t.mul(.0012))), n = gur(bp).r.mul(.55).add(gur(bp.mul(2.7).add(.3)).g.mul(.28)).add(gur(bp.mul(7)).a.mul(.2)), n2 = gur(bp.add(U.isikYon.xz.mul(.02))).r.mul(.55).add(gur(bp.mul(2.7).add(.3).add(U.isikYon.xz.mul(.05))).g.mul(.28)).add(.1), ko = smoothstep(float(.80).sub(U.bulut.mul(.62)), float(1.02).sub(U.bulut.mul(.56)), n).mul(smoothstep(-.02, .14, d.y)), ayd = saturate(n.sub(n2).mul(3.4).add(.55));
      const br = mix(U.ust, U.ufuk, .55).mul(float(.55).add(ayd.mul(.6))).add(U.gunRenk.mul(ayd.mul(ayd)).mul(float(.055).add(pow(max(dot(d, U.isikYon), 0), 10).mul(.16)))).add(vec3(.6, .7, 1).mul(U.simsek).mul(gur(bp.mul(.5)).b.mul(1.4))); c.assign(mix(c, br, ko.mul(.96))); return c.mul(U.kisik);
    })(); const g = this.gokM = new THREE.Mesh(new THREE.IcosahedronGeometry(2200, 4), m); g.frustumCulled = false; g.renderOrder = -10; this.S.add(g);
    // yansımalar için küçük gökyüzü
    const es = this.envS = new THREE.Scene(), em = new THREE.MeshBasicNodeMaterial(); em.side = THREE.BackSide; em.fog = false; em.colorNode = Fn(() => { const d = normalize(positionLocal), c = gokRenk(normalize(vec3(d.x, d.y.max(0), d.z))); return mix(c.mul(mix(float(1), float(.8), U.bulut)), U.ufuk.mul(vec3(.13, .14, .11)), smoothstep(.06, -.12, d.y)).add(vec3(.6, .7, 1).mul(U.simsek.mul(.4))); })(); es.add(new THREE.Mesh(new THREE.IcosahedronGeometry(10, 3), em)); this.pm = new THREE.PMREMGenerator(this.R);
  }
  cevre() { const t = this.pm.fromScene(this.envS, 0, .1, 100, { size: 64, renderTarget: this.envR }); this.envR = t; if (this.S.environment !== t.texture) this.S.environment = t.texture; }
  saat(h, hava, ic = 0) { // h: 0-24
    const a = (h - 6) / 24 * Math.PI * 2, gy = Math.sin(a) * .92 - .02; U.gunes.value.set(Math.cos(a), gy, .38).normalize(); const b = a * .97 + Math.PI + .55; U.ay.value.set(Math.cos(b) * .8, Math.abs(Math.sin(b)) * .7 + .28, -.45).normalize();
    let i = 0; while (i < PAL.length - 2 && gy > PAL[i + 1][0]) i++; const A = PAL[i], B = PAL[i + 1], k = THREE.MathUtils.clamp((gy - A[0]) / (B[0] - A[0]), 0, 1), L = (n, o) => o.copy(A[n]).lerp(B[n], k), bl = hava.bulut; const gri = c => { const l = (c.r + c.g + c.b) / 3; return c.lerp(R3(l * .92, l * .97, l * 1.05), bl * .8); };
    gri(L(1, U.ust.value)).multiplyScalar(1 - bl * .1); gri(L(2, U.ufuk.value)).multiplyScalar(1 - bl * .25); L(4, U.parlama.value).multiplyScalar(1 - bl * .85); const s = L(3, U.gunRenk.value); s.multiplyScalar(1 - bl * .9);
    const gun = gy > -.07; const ge = Math.min(1, Math.abs(gy + .07) / .05); s.multiplyScalar(ge); U.isikYon.value.copy(gun ? U.gunes.value : U.ay.value); if (U.isikYon.value.y < .12) { U.isikYon.value.y = .12; U.isikYon.value.normalize(); }
    this.gunes.color.copy(s); this.gunes.intensity = Math.PI * .9 * U.kisik.value; U.yildiz.value = THREE.MathUtils.smoothstep(-gy, .02, .2) * (1 - bl * .85); this.gunduz = U.gunduz.value = THREE.MathUtils.smoothstep(gy, -.12, .1); this.poz = (A[5] + (B[5] - A[5]) * k) * (1 + bl * this.gunduz * .75) * (1 - U.kar.value * this.gunduz * .32);
  }
  yagis() {
    const n = 5200, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2)); g.setIndex([0, 1, 2, 2, 1, 3]); g.instanceCount = n; const m = new THREE.MeshBasicNodeMaterial(); m.transparent = true; m.depthWrite = false; m.fog = false; m.side = THREE.DoubleSide; this.catiU = uniformArray(Array.from({ length: 8 }, () => new THREE.Vector4(1e6, 1e6, 0, 1)), 'vec4'); this.catiV = uniformArray(Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -1e5, 0)), 'vec4'); this.yag = uniform(0); this.kr = uniform(0); this.isKon = uniform(new THREE.Vector3()); this.isYon = uniform(new THREE.Vector3(0, 0, -1)); this.isGuc = uniform(0);
    const i = float(instanceIndex), h = q => fract(sin(i.mul(q).add(q * 3.1)).mul(43758.5453)), a = vec3(h(1.13), h(2.71), h(3.97)), B = vec3(26, 14, 26), kar = this.kr, hz = mix(float(11), float(1.5), kar), sal = vec3(sin(U.t.mul(1.3).add(a.x.mul(40))), 0, cos(U.t.mul(1.1).add(a.z.mul(40)))).mul(kar.mul(.5)), ru = vec3(U.ruzgarYon.x, 0, U.ruzgarYon.y).mul(U.ruzgar).mul(mix(float(2.4), float(1.6), kar));
    const p0 = a.mul(B).add(ru.mul(U.t)).add(sal).sub(vec3(0, U.t.mul(hz).mul(a.x.mul(.35).add(.8)), 0)), c = cameraPosition, r = fract(p0.sub(c).div(B)).sub(.5).mul(B).add(c); const gosT = Fn(() => { const g = float(1).toVar(); Loop(8, ({ i }) => { const u = this.catiU.element(i), v = this.catiV.element(i), q = r.xz.sub(u.xy), x = q.x.mul(u.w).sub(q.y.mul(u.z)).abs(), z = q.x.mul(u.z).add(q.y.mul(u.w)).abs(); g.mulAssign(step(v.x, x).add(step(v.y, z)).add(step(v.z, r.y)).min(1)); }); return g; })();
    const va = step(h(5.3), max(this.yag, 0)).mul(gosT), yo = normalize(vec3(ru.x.negate(), hz, ru.z.negate())), v = normalize(c.sub(r)), sa = normalize(cross(yo, v)), us = mix(yo, cross(v, sa), kar), en = mix(float(.0042), float(.02), kar), bo = mix(float(.42), float(.02), kar); m.positionNode = r.add(sa.mul(positionLocal.x.mul(en).mul(va))).add(us.mul(positionLocal.y.mul(bo).mul(va)));
    const L = r.sub(this.isKon), Ld = length(L), ko = smoothstep(.86, .97, dot(L.div(Ld), this.isYon)).mul(this.isGuc).div(Ld.mul(Ld).mul(.06).add(1)), u = uv(), rn = mix(U.ust, U.ufuk, .7).mul(1.6).add(U.gunRenk.mul(.10)).mul(U.kisik).add(vec3(1, .95, .85).mul(ko)); m.colorNode = rn; m.opacityNode = mix(sin(u.x.mul(3.14)).mul(sin(u.y.mul(3.14))).mul(.34), smoothstep(.5, .1, length(u.sub(.5))).mul(.85), kar).mul(smoothstep(.4, 1.2, length(r.sub(c)))); const me = this.yagM = new THREE.Mesh(g, m); me.frustumCulled = false; me.matrixAutoUpdate = false; me.renderOrder = 8; this.S.add(me);
  }
  // ekran efektleri zinciri
  efekt() {
    const k = this.kal, R = this.R, S = this.S, K = this.K, u = this.e = { poz: uniform(8), kan: uniform(0), don: uniform(0), goz: uniform(0), bul: uniform(0), kara: uniform(0), renk: uniform(1), kon: Array.from({ length: 3 }, () => uniform(new THREE.Vector3())), yon: Array.from({ length: 3 }, () => uniform(new THREE.Vector3(0, 0, -1))), guc: Array.from({ length: 3 }, () => uniform(0)), aci: [uniform(.93), uniform(.85), uniform(.93)], rnk: [uniform(new THREE.Color(1, .93, .8)), uniform(new THREE.Color(1, .92, .78)), uniform(new THREE.Color(1, .93, .8))], kmat: uniform(new THREE.Matrix4()), dunya: uniform(new THREE.Matrix4()), ter: uniform(new THREE.Matrix4()), kar: uniform(0) };
    const P = this.P = new THREE.RenderPipeline(R); P.outputColorTransform = false; const sp = this.sp = pass(S, K, { type: THREE.HalfFloatType }); sp.setResolutionScale(k.olcek); sp.setMRT(k.taau ? mrt({ output, velocity: statikHiz() }) : null);
    let c = sp.getTextureNode('output'); const z = sp.getTextureNode('depth'); let r = c.rgb;
    if (k.ao) { const a = this.aoP = ao(z, null, K); a.resolutionScale = .5; a.radius.value = .55; a.thickness.value = 1; a.samples.value = 8; r = r.mul(mix(float(1), a.getTextureNode().r, .8)); }
    if (k.vol) { // fener ve far huzmesi: sis içinde ışık izleme
      const vol = Fn(() => { const uvv = uv(), d = z.sample(uvv).r, vp = getViewPosition(uvv, d, u.ter), wp = u.dunya.mul(vec4(vp, 1)).xyz, o = u.kmat.mul(vec4(0, 0, 0, 1)).xyz, v = wp.sub(o), L = min(length(v), 38), dir = normalize(v), n = k.vol, st = L.div(n), j = interleavedGradientNoise(screenCoordinate.xy.add(u.kar.mul(5.588))), t = st.mul(j).toVar(), top = vec3(0).toVar();
        Loop(n, () => { const p = o.add(dir.mul(t)), yo = exp(p.y.sub(U.sisTaban).mul(-.05)).mul(U.sisAlt).mul(.9).add(U.sis.mul(1.6)).add(U.yeralti.mul(.011)).add(.0025).mul(gur(p.xz.mul(.09).add(vec2(U.t.mul(.02), p.y.mul(.07)))).r.mul(1.5).add(.25)); for (let i = 0; i < (k.cok ? 3 : 2); i++) { const q = p.sub(u.kon[i]), l = length(q), co = dot(q.div(l), u.yon[i]), ka = pow(saturate(co.sub(u.aci[i]).div(float(1).sub(u.aci[i]))), 1.6); top.addAssign(u.rnk[i].mul(ka.mul(u.guc[i]).div(l.mul(l).mul(.10).add(.5)).mul(yo).mul(float(1).sub(U.ic.mul(.75))).mul(st).mul(smoothstep(.15, .9, l)))); } t.addAssign(st); }); return vec4(top, 1); });
      const vt = this.volR = rtt(vol(), null, null, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); vt.pixelRatio = .5; r = r.add(vt.rgb.mul(.014)); }
    let s = vec4(r, 1); if (k.taau) { velocity.setProjectionMatrix?.(null); s = taau(s, z, sp.getTextureNode('velocity'), K); this.ta = s; s.currentFrameWeight = .06; }
    const st = convertToTexture(s), ort = uv().sub(.5), uz = dot(ort, ort); let rn = vec3(0); const kay = ort.mul(uz).mul(.006).mul(u.bul.mul(6).add(1)); rn = vec3(st.sample(uv().sub(kay)).r, st.sample(uv()).g, st.sample(uv().add(kay)).b);
    // keskinleştirme
    const px = vec2(1).div(screenSize), kes = st.sample(uv().add(vec2(px.x, 0))).rgb.add(st.sample(uv().sub(vec2(px.x, 0))).rgb).add(st.sample(uv().add(vec2(0, px.y))).rgb).add(st.sample(uv().sub(vec2(0, px.y))).rgb).mul(.25); rn = max(rn.add(rn.sub(kes).clamp(-.4, .4).mul(k.taau ? .22 : .1)), 0);
    if (k.parilti) { const b = this.bl = bloom(st, .16, .55, .0); b.setResolutionScale?.(.4); rn = rn.add(b.rgb.mul(mix(float(.55), float(.16), U.gunduz))); }
    let q = renderOutput(vec4(rn.mul(u.poz), 1), THREE.AgXToneMapping, THREE.SRGBColorSpace).rgb;
    // renk düzeni: hafif kontrast, gölgeler soğuk
    const l = dot(q, vec3(.3, .59, .11)); q = mix(vec3(l), q, u.renk.mul(1.12)); const gz = U.gunduz.mul(U.yeralti.oneMinus()); q = saturate(q.sub(gz.mul(.055)).div(float(1).sub(gz.mul(.055)))); q = mix(q, q.mul(q).mul(vec3(3).sub(q.mul(2))), gz.mul(.40).add(.42)); q = pow(q, vec3(float(1).sub(gz.mul(.16)))); q = mix(vec3(dot(q, vec3(.3, .59, .11))), q, gz.mul(.10).add(1)).max(0); q = q.add(vec3(-.006, .0, .009).mul(float(1).sub(l)));
    const vi = smoothstep(.2, .95, uz.mul(1.5)); q = q.mul(float(1).sub(vi.mul(.5))); const gn = gur(uv().mul(vec2(1.7, 1)).add(.13)), gn2 = gur(uv().mul(vec2(5.1, 3)));
    q = mix(q, vec3(.72, .82, .92).mul(gn2.a.mul(.5).add(.5)), smoothstep(.55, 1.1, uz.mul(2.2).add(gn.r.mul(.5)).add(gn2.a.mul(.25)).mul(u.don).add(u.don.mul(.12))).mul(.75)); q = mix(q, vec3(.16, .008, .006), smoothstep(.45, 1, uz.mul(2.1).add(gn.g.mul(.35)).mul(u.kan)).mul(.85));
    q = q.mul(smoothstep(0, .12, float(.5).sub(abs(uv().y.sub(.5))).sub(u.goz.mul(.55)).add(.02)).max(step(u.goz, .001))); const ti = fract(sin(dot(screenCoordinate.xy.add(u.kar.mul(1.37)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(.5); q = q.add(ti.mul(.028).mul(float(1).sub(l.mul(.6)))); q = q.mul(float(1).sub(u.kara));
    P.outputNode = k.taau ? vec4(q, 1) : fxaa(vec4(q, 1)); this.kn = 0;
  }
  olcek(s) { this.sp.setResolutionScale(s); this.olc = s; }
  ciz() {
    const K = this.K, u = this.e; K.updateMatrixWorld(); U.oncekiVP.value.copy(U.simdiVP.value); U.simdiVP.value.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse); if (!this.kn) U.oncekiVP.value.copy(U.simdiVP.value);
    u.kmat.value.copy(K.matrixWorld); u.dunya.value.copy(K.matrixWorld); u.ter.value.copy(K.projectionMatrixInverse); u.kar.value = KARE.value = this.kn % 64; this.gokM.position.copy(K.position); this.kn++; this.R.info.reset(); this.P.render();
  }
}
