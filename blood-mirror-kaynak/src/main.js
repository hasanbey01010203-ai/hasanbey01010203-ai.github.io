// Oyunun kalbi: sahne, oyuncu, etkileşim, olaylar, ağ
import '@fontsource/im-fell-english/400.css'; import '@fontsource/cormorant-sc/700.css'; import '@fontsource/alegreya/400.css'; import '@fontsource/alegreya/400-italic.css'; import '@fontsource/caveat/500.css';
import './stil.css';
import { T, U, yukle, kopya, parca, tuval, bagimsizMal } from './mal.js';
import { Gor, KAL } from './gor.js';
import { D, kur, carpis, gorus, isin, oda, zemin, kapiAc, kapiGunc, yerIsik, yol } from './dunya.js';
import { SuretM, InsanM } from './kisi.js';
import { SES } from './ses.js';
import { Ag } from './ag.js';
import { Oyun, ST, ayar, dizi, aynada, gunNo } from './oyun.js';
import { NOTLAR, YER_YAZI, SAKLAN, REPLIK, IPUCU, ODA_AD } from './veri.js';
import { $, el, K, yaz, kac, ipucu, altyazi, pencere, pKapat, acik, not, notlar, basarilar, nasil, ayarlar, geceSec, hudKirik, hudCan, son, basari, sure } from './ui.js';
const Q = new URLSearchParams(location.search), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), kis = (a, b, c) => Math.max(b, Math.min(c, a)), yum = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), aciY = (a, b, k, dt) => { const e = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + e * (1 - Math.exp(-k * dt)); };
const S = new T.Scene(), C = new T.PerspectiveCamera(72, 1, .04, 60); C.rotation.order = 'YXZ'; C.layers.enable(2); S.add(C); S.background = new T.Color('#020203');
const elYer = { value: new T.Vector3(.1, .1, .9) }; let R, suret, ben, fener, nok, el1, elAyna, camM, O = null, hal = 'yuk', dokun = false, ag = null, izler = [];
const B = {}; const sifirla = () => Object.assign(B, { x: 0, z: 5.6, yaw: 0, pit: 0, vx: 0, vz: 0, hiz: 0, com: 0, kos: 0, dayan: 1, yor: 0, fen: 1, ay: 0, ayk: 0, en: 1, kara: 0, sak: -1, hap: -1, y: 1.64, ad: 0, bob: 0, olu: 0, korku: 0, tit: 1, hy: 0, hp: 0 }); sifirla();
const tus = {}, joy = { x: 0, y: 0 }, fare = { x: 0, y: 0 };
// ---------- kurulum
(async () => {
  try {
    const b = $('#yuk i'); await yukle(n => { b.style.width = n * 92 + '%'; }); $('#yuk p').textContent = 'Aynalar siliniyor'; await new Promise(r => setTimeout(r, 30));
    R = new Gor($('#c'), S, C); kur(S); R.aynaKur(D.ayna); R.kur(kaliteSec()); suret = new SuretM(S); ben = new InsanM(S, true, ''); R.kendi = ben.g; isiklar(); elKur(); uygula('ses'); uygula('par');
    girisler(); b.style.width = '100%'; $('#yuk p').textContent = 'Kapı açılıyor'; menuSahne(); ciz(.016); await new Promise(r => setTimeout(r, 60)); $('#yuk').classList.add('bit'); setTimeout(() => { $('#yuk').hidden = true; }, 900); menu(); sonT = performance.now(); requestAnimationFrame(dongu);
    const o = Q.get('oda'); if (o) katilPen(o);
  } catch (e) { console.error(e); $('#yuk p').textContent = 'Oyun açılamadı: ' + (e?.message || e) + '. Sayfayı yenile; olmazsa tarayıcıda donanım hızlandırmasını aç.'; }
})();
const CIHAZ = window.KRYZE_C;
function kaliteSec() { if (Q.get('k') in KAL) return Q.get('k'); if (CIHAZ?.yeni) { K.ayar.elle = 0; yaz(); return (K.ayar.kal = CIHAZ.cihaz === 'mobil' ? 'orta' : CIHAZ.guc ? 'ultra' : 'yuksek'); } if (KAL[K.ayar.kal]) return K.ayar.kal; const gl = R.r.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), n = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; const k = /swiftshader|llvmpipe|basic render/i.test(n) ? 'dusuk' : matchMedia('(pointer:coarse)').matches ? 'dusuk' : /nvidia|geforce|rtx|gtx|radeon (rx|pro)|apple m/i.test(n) ? 'yuksek' : 'orta'; K.ayar.kal = k; return k; }
function isiklar() {
  fener = new T.SpotLight('#ffeed2', 0, 17, .43, .6, 1.15); fener.castShadow = true; fener.shadow.mapSize.set(R.k.golge, R.k.golge); Object.assign(fener.shadow.camera, { near: .12 }); fener.shadow.bias = -.002; fener.shadow.normalBias = .02; S.add(fener, fener.target);
  nok = new T.PointLight('#c3cde6', .8, 6.5, 1.5); S.add(nok);
}
function elKur() {
  const g = el1 = new T.Group(); C.add(g); const a = kopya('elaynasi'), h = kopya('el_sol'), c = parca.elaynasi_cam.clone(true); g.add(a, h, c); g.scale.setScalar(.82);
  camM = new T.ShaderMaterial({ uniforms: { t: { value: null }, g: U.gur, kr: { value: 0 }, kn: { value: 0 }, en: { value: 1 }, tm: U.t }, vertexShader: 'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D t,g; uniform float kr,kn,en,tm; varying vec2 v; void main(){ vec2 q=1.-v; vec3 n=texture2D(g,v*.9).rgb; q+=(n.rg-.5)*.006+kn*.006*vec2(sin(v.y*30.+tm*9.),cos(v.x*26.+tm*8.)); vec3 c=texture2D(t,q).rgb*vec3(.9,.95,.94)*1.25+.0015; float r=length((v-.5)*2.); float s=smoothstep(en*1.5-.25,en*1.5+.1,r+n.b*.25); c=mix(c,vec3(.004,.003,.004),clamp(s*.92+kr,0.,1.)); c=mix(c,c*vec3(1.9,.4,.36)+vec3(.02,0.,0.),kn*.22); c*=1.-.35*smoothstep(.7,1.,r); gl_FragColor=vec4(c,1.); }` });
  c.traverse(m => { if (m.isMesh) m.material = camM; }); a.traverse(m => { if (m.isMesh) { m.material = bagimsizMal(m.material.name, elYer); m.material.color.multiplyScalar(.16); } }); h.traverse(m => { if (m.isMesh) { m.material = bagimsizMal(m.material.name, elYer); m.material.color.multiplyScalar(.5); } }); g.traverse(m => { m.layers.set(2); m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; }); g.position.set(-.2, -.6, -.36); g.rotation.set(-.12, .16, .05);
}
export function uygula(k) { const A = K.ayar; if (k === 'ses') SES.ses(A.ses); if (k === 'par') R.son.uniforms.par.value = 2.05 * A.par; if (k === 'kal') { R.olc = 1; R.kur(A.kal); fener.shadow.mapSize.set(R.k.golge, R.k.golge); fener.shadow.map?.dispose(); fener.shadow.map = null; } }
// ---------- girişler
const oynuyor = () => hal === 'oyun' && !acik();
function kilitle() { if (!dokun && !Q.has('test')) $('#c').requestPointerLock?.()?.catch?.(() => {}); }
function girisler() {
  addEventListener('resize', () => R.boy());
  addEventListener('keydown', e => { if (/INPUT|SELECT/.test(e.target.tagName)) return; if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code) || (hal === 'oyun' && e.ctrlKey && !acik())) e.preventDefault(); if (e.repeat) return; if (acik() && /KeyE|Escape/.test(e.code) && $('#pencere .kagit')) { pKapat(); return; } tus[e.code] = 1; if (!oynuyor()) return; if (e.code === 'KeyE') bas(1); if (e.code === 'KeyF') fenerTus(); if (e.code === 'KeyR' && O?.ac) secenek('kir'); if (e.code === 'KeyP' || (e.code === 'Escape' && !document.pointerLockElement)) dur(); if (/^Digit[1-4]$/.test(e.code)) replik(+e.code[5] - 1); });
  addEventListener('keyup', e => { tus[e.code] = 0; if (e.code === 'KeyE') bas(0); });
  addEventListener('blur', () => { for (const k in tus) tus[k] = 0; bas(0); B.ay = 0; });
  $('#c').addEventListener('mousedown', e => { if (!oynuyor()) return; if (!document.pointerLockElement) { $('#c').requestPointerLock?.()?.catch?.(() => {}); if (!Q.has('test')) return; } if (e.button === 2) B.ay = 1; if (e.button === 0) bas(1); });
  addEventListener('mouseup', e => { if (e.button === 2) B.ay = 0; if (e.button === 0) bas(0); }); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('mousemove', e => { if (document.pointerLockElement && oynuyor()) { fare.x += kis(e.movementX, -200, 200); fare.y += kis(e.movementY, -200, 200); } });
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && oynuyor() && !dokun && !Q.has('test')) dur(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && oynuyor() && O.tek) dur(); });
  // dokunmatik
  const ac = () => { if (dokun) return; dokun = true; document.body.classList.add('dokun'); }; if (CIHAZ ? CIHAZ.cihaz === 'mobil' : matchMedia('(pointer:coarse)').matches) ac(); addEventListener('touchstart', ac, { passive: true, once: true });
  let ji = null, li = null, lx = 0, ly = 0; const J = $('#joy'), jt = t => { const r = J.getBoundingClientRect(), k = r.width / 2; let x = (t.clientX - r.left - k) / k, y = (t.clientY - r.top - k) / k; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy.x = x; joy.y = y; J.firstElementChild.style.transform = `translate(${x * k * .6}px,${y * k * .6}px)`; };
  J.addEventListener('touchstart', e => { e.preventDefault(); ji = e.changedTouches[0].identifier; jt(e.changedTouches[0]); }, { passive: false });
  $('#c').addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; if (li === null) { li = t.identifier; lx = t.clientX; ly = t.clientY; } }, { passive: false });
  addEventListener('touchmove', e => { for (const t of e.changedTouches) { if (t.identifier === ji) jt(t); if (t.identifier === li) { fare.x += (t.clientX - lx) * 2.1; fare.y += (t.clientY - ly) * 2.1; lx = t.clientX; ly = t.clientY; } } }, { passive: true });
  const bit = e => { for (const t of e.changedTouches) { if (t.identifier === ji) { ji = null; joy.x = joy.y = 0; J.firstElementChild.style.transform = ''; } if (t.identifier === li) li = null; } }; addEventListener('touchend', bit); addEventListener('touchcancel', bit);
  const d = (id, a, b) => { const n = $(id); n.addEventListener('touchstart', e => { e.preventDefault(); a(n); }, { passive: false }); if (b) for (const t of ['touchend', 'touchcancel']) n.addEventListener(t, () => b(n)); };
  d('#dE', () => bas(1), () => bas(0)); d('#dA', n => { B.ay = 1; n.classList.add('a'); }, n => { B.ay = 0; n.classList.remove('a'); }); d('#dF', () => (hedef?.ek ? secenek('kir') : fenerTus())); d('#dC', n => { B.comK = !B.comK; n.classList.toggle('a', B.comK); }); d('#dK', n => { B.kosK = !B.kosK; n.classList.toggle('a', B.kosK); }); d('#dP', dur);
}
function fenerTus() { if (B.olu || B.hap >= 0) return; B.fen = B.fen ? 0 : 1; SES.fener(); }
function replik(i) { if (O.tek) return; komut({ k: 'rep', i }); }
// ---------- menü
function menuSahne() { hal = 'menu'; U.mum.value = 1; U.kan.value = 0; suret.gorunur(0); suret.g.position.set(-.55, 0, 3.9); suret.g.rotation.y = Math.PI; suret.g.visible = true; ben.g.visible = false; $('#hud').hidden = true; for (const a of D.ayna) { a.m.material.uniforms.par.value = 0; a.m.material.uniforms.eks.value = 0; } D.kapi.forEach(k => { k.h = k.i % 5 === 0 ? 1 : 0; }); izler.forEach(i => { i.visible = false; }); }
function menu() {
  menuSahne(); const M = $('#menu'); M.hidden = false; M.innerHTML = ''; M.append(el('h1', '', 'Blood Mirror'), el('p', 'alt', 'Evde yalnız değilsin. Onu ancak aynada görebilirsin.')); const n = el('nav'); M.append(n);
  const b = (y, f, s) => { const q = el('button', '', y + (s ? `<small>${s}</small>` : '')); q.onclick = () => { SES.baslat(); SES.ses(K.ayar.ses); SES.tik(); f(); }; n.append(q); };
  b(K.ilk ? 'Eve gir' : 'Oyna', () => (K.ilk ? tekBasla(0) : geceSec(tekBasla)), K.ilk ? '' : ['Birinci', 'İkinci', 'Üçüncü', 'Dördüncü', 'Beşinci'][K.gece] + ' geceye kadar açık'); const g = gunNo(); b('Günün gecesi', gunun, K.gun === g ? 'Bitirdin' : 'Her gün değişir'); if (CIHAZ?.mod !== 'tek') b('Arkadaşlarınla oyna', online, '2-4 kişi'); b('Notlar', notlar, K.not.length + ' / 12'); b('Başarılar', basarilar); b('Nasıl oynanır', () => nasil(dokun)); b('Ayarlar', () => ayarlar(uygula)); n.append(Object.assign(el('a', '', 'Kryze oyunlarına dön'), { href: '../' })); if (CIHAZ?.mod === 'cok' && !menu.a) { menu.a = 1; online(); }
}
function gunun() { const s = gunNo() * 7919 + 17, G = ayar(-1, s); pencere(`<h2>Günün gecesi</h2><p class="s">Bugün herkes aynı eve giriyor: kırıklar ve şifre aynı yerde.</p>${G.kural.map(k => `<h3>${k.ad}</h3><p>${k.n}</p>`).join('')}`, [['Eve gir', () => { tekBasla(-1); }, 'an'], ['Geri']]); }
function tekBasla(g) { const seed = g < 0 ? gunNo() * 7919 + 17 : (Math.random() * 1e9) | 0; basla({ seed, g, oy: [[0, 'Deniz']], id: 0, tek: true }); }
function dur() { if (!oynuyor()) return; document.exitPointerLock?.(); for (const k in tus) tus[k] = 0; B.ay = 0; const G = O.G; pencere(`<h2>${O.tek ? 'Durdu' : 'Menü'}</h2><p class="s">${O.g < 0 ? 'Günün gecesi' : G.ad}. ${O.al.size} / ${G.p} kırık. ${O.tek ? '' : 'Oyun arkada sürüyor.'}</p>`, [['Devam et', () => { setTimeout(kilitle, 60); }, 'an'], ['Ayarlar', () => { setTimeout(() => ayarlar(uygula, dur), 0); }], ['Nasıl oynanır', () => { nasil(dokun); return false; }], ['Çık', () => cik()]]); }
function cik() { agKapat(); O = null; temizle(); menu(); }
function agKapat() { ag?.kapat(); ag = null; lobi = null; }
// ---------- online
let lobi = null;
function online() {
  const d = el('div'); d.innerHTML = '<h2>Arkadaşlarınla oyna</h2><p>Biri oda kurar, beş harfli kodu ötekilere verir. Yakalanan aynaya hapsolur; siz kurtarırsınız.</p><h3>Adın</h3><input type="text" id="ad" maxlength="14" autocomplete="off"><h3>Oda kodu</h3><input type="text" id="kd" maxlength="5" autocomplete="off" placeholder="Koda sahipsen yaz" style="text-transform:uppercase"><p id="dr" class="s" style="margin-top:12px;min-height:1.5em"></p>'; const ad = d.querySelector('#ad'), kd = d.querySelector('#kd'), dr = d.querySelector('#dr'); ad.value = (CIHAZ?.ad || K.ad || '').slice(0, 14);
  const isim = () => { const a = ad.value.trim().slice(0, 14); if (!a) { dr.textContent = 'Önce adını yaz.'; ad.focus(); return null; } K.ad = a; yaz(); return a; }; let mes = 0;
  const yap = async f => { const a = isim(); if (!a || mes) return false; mes = 1; dr.textContent = 'Bağlanıyor...'; try { ag = new Ag(agOlay); await f(a); } catch (e) { dr.textContent = e.message; ag?.kapat(); ag = null; } mes = 0; return false; };
  pencere(d, [['Oda kur', () => { yap(async a => { const k = await ag.kur(a); lobi = { host: 1, kod: k, oy: [[0, a]], g: Math.min(K.gece, 0) }; lobiCiz(); }); return false; }, 'an'], ['Odaya gir', () => { if (kd.value.trim().length !== 5) { dr.textContent = 'Kod beş harfli olmalı.'; return false; } yap(async a => { const i = await ag.katil(kd.value, a); lobi = { host: 0, kod: ag.oda, oy: [[i, a]], g: 0, id: i }; lobiCiz(); }); return false; }], ['Geri']]); return kd;
}
function katilPen(k) { SES.baslat(); online().value = k; }
function lobiCiz() {
  if (!lobi || hal === 'oyun') return; const h = lobi.host, d = el('div'); d.innerHTML = `<h2>Oda</h2><p class="s">Kodu arkadaşlarına ver.</p><p class="kod">${lobi.kod}</p><ul class="ol">${lobi.oy.map(o => `<li>${kac(o[1])}${o[0] === 0 ? ' <span class="s">(odayı kuran)</span>' : ''}</li>`).join('')}</ul>`;
  if (h) { const s = el('select'); ['Birinci gece', 'İkinci gece', 'Üçüncü gece', 'Dördüncü gece', 'Beşinci gece'].forEach((a, i) => { const o = el('option', '', a); o.value = i; o.disabled = i > K.gece; o.selected = i === lobi.g; s.append(o); }); s.onchange = () => { lobi.g = +s.value; lobiYay(); }; const w = el('div', 'ay'), l = el('label', '', '<span>Gece</span>'); l.append(s); w.append(l); d.append(w); } else d.append(el('p', 's', 'Odayı kuran kişi başlatacak.'));
  const L = `${location.origin}${location.pathname}?oda=${lobi.kod}`; pencere(d, [...(h ? [['Başlat', () => { ag.kilit = true; const seed = (Math.random() * 1e9) | 0, m = { t: 'basla', seed, g: lobi.g, oy: lobi.oy }; ag.yay(m); basla({ ...m, id: 0 }); }, 'an']] : []), ['Bağlantıyı kopyala', () => { navigator.clipboard?.writeText(L).then(() => ipucu('Kopyalandı.')).catch(() => {}); return false; }], ['Odadan çık', () => { agKapat(); }]]);
}
const lobiYay = () => { ag?.yay({ t: 'lobi', oy: lobi.oy, g: lobi.g }); lobiCiz(); };
function agOlay(tur, id, m) {
  if (tur === 'giris') { lobi.oy.push([id, m]); lobiYay(); }
  else if (tur === 'cikis') { const a = lobi?.oy.find(o => o[0] === id); if (lobi) lobi.oy = lobi.oy.filter(o => o[0] !== id); if (O?.oyun) { O.oyun.olay({ e: 'cikti', id }); O.oyun.cikar(id); } else if (a) lobiYay(); }
  else if (tur === 'koptu') { agKapat(); O = null; temizle(); menu(); pencere('<h2>Bağlantı koptu</h2><p>Odayı kuran kişi çıktı ya da internet gitti.</p>'); }
  else if (tur === 'veri') {
    if (lobi?.host) { if (!O?.oyun) return; if (m.t === 'y') O.oyun.girdi(id, m.v); else if (m.t === 'k') O.oyun.komut(id, m); }
    else if (m.t === 'lobi') { lobi.oy = m.oy; lobi.g = m.g; if (hal === 'menu') lobiCiz(); else if (hal === 'son') { O = null; temizle(); pKapat(); menu(); lobiCiz(); } }
    else if (m.t === 'basla') { pKapat(); basla({ ...m, id: lobi.id }); } else if (m.t === 'd') goruntuAl(m); else if (m.t === 'o') uygulaOlay(m.o);
  }
}
const komut = c => { if (!O) return; if (O.oyun) O.oyun.komut(O.id, c); else ag?.yolla({ t: 'k', ...c }); };
// ---------- oyunu kur
function temizle() { D.ek.clear(); izler = []; for (const q of oyuncular.values()) { S.remove(q.m.g); q.f && S.remove(q.f, q.f.target); } oyuncular.clear(); document.exitPointerLock?.(); $('#sak').hidden = $('#hapis').hidden = true; $('#sayac').textContent = $('#sifre').textContent = $('#ekip').innerHTML = $('#gorev').textContent = ''; $('#perde').style.opacity = 0; $('#el').classList.remove('a'); const s = R.son.uniforms; s.kizil.value = s.korku.value = s.kara.value = 0; }
const oyuncular = new Map();
function basla({ seed, g, oy, id, tek }) {
  temizle(); pKapat(); $('#menu').hidden = true; $('#hud').hidden = false; SES.baslat(); SES.ses(K.ayar.ses); sifirla(); const G = ayar(g, seed);
  O = { seed, g, G, id, tek, dz: dizi(seed, G), al: new Set(), tak: 0, kasa: 0, final: 0, ac: 0, t: 0, can: G.can, yak: 0, muzB: 0, s: { x: 9, z: -9, yaw: 0, st: 0, hiz: 0, X: 9, Z: -9, Y: 0 }, rakam: {}, kork: 35, ip: 0, not: [], adT: 0, izT: 0, elT: 0 };
  O.dz.kapi.forEach((a, i) => { const k = D.kapi[i]; k.h = k.a = a; k.ilk = 0; k.yon = 1; });
  if (tek || lobi?.host) { O.oyun = new Oyun({ seed, G, tek, olay: e => { if (ag) ag.yay({ t: 'o', o: e }); uygulaOlay(e); } }); for (const [i, a] of oy) O.oyun.ekle(i, a); }
  const ix = oy.findIndex(o => o[0] === id); B.x = [0, .8, -.8, 0][ix] || 0; B.z = [5.6, 5.9, 5.9, 6.2][ix] ?? 5.6;
  oy.forEach(([i, a], n) => { if (i === id) return; const m = new InsanM(S, false, a, n); const f = new T.SpotLight('#ffeed2', 0, 13, .42, .7, 1.2); S.add(f, f.target); oyuncular.set(i, { ad: a, m, f, x: 0, z: 5.6, yaw: 0, pit: 0, hiz: 0, X: 0, Z: 5.6, Y: 0, com: 0, fen: 1, ayna: 0, sak: -1, hap: -1, ad2: 0 }); });
  esyalar(); suret.gorunur(0); suret.g.visible = true; ben.g.visible = true; U.mum.value = G.mum; U.kan.value = 0; for (const a of D.ayna) { a.m.material.uniforms.par.value = 0; a.m.material.uniforms.eks.value = a.b ? 1 : 0; }
  hudKirik(G.p, 0, 0); hudCan(tek ? G.can : 0, tek ? G.can : 0); ekipYaz(); gorev(); hal = 'oyun'; kilitle(); perde(1, 0); setTimeout(() => perde(0, 1.6), 60);
  if (K.ilk && tek) setTimeout(() => O && not(0, () => { if (!K.not.includes(0)) K.not.push(0); K.ilk = 0; yaz(); kilitle(); if (O) O.ip = 1; }), 900); else { ipucu(g < 0 ? G.kural.map(k => k.ad).join(' ve ') : `${G.ad}. ${G.ac}`, 5); if (!K.not.includes(0)) K.not.push(0); }
}
const perde = (v, s) => { const p = $('#perde'); p.style.transitionDuration = s + 's'; p.style.opacity = v; };
let parlak; const parilti = (r, h) => { parlak ||= tuval(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }); const s = new T.Sprite(new T.SpriteMaterial({ map: parlak, color: r, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); s.scale.setScalar(h); return s; };
function esyalar() {
  O.dz.kirik.forEach(k => { const g = k.g = new T.Group(); g.position.fromArray(k.p); g.position.y += .035; const m = parca.kirik.clone(true); m.traverse(q => { if (q.isMesh) q.material = k.m = new T.MeshStandardMaterial({ color: '#dfe8f5', metalness: .6, roughness: .12, emissive: '#5f7aa8', emissiveIntensity: .12 }); }); const w = new T.Group(); w.add(m); w.rotation.set(-1.25, 0, k.p[0] * 3); w.scale.setScalar(1.25); g.add(w); k.pr = parilti('#bcd2ff', .16); k.pr.position.y = .05; g.add(k.pr); k.kz = parilti('#ff2418', .9); k.kz.layers.set(1); k.kz.material.opacity = .8; g.add(k.kz); if (k.kasa) g.visible = false; D.ek.add(g); });
  // notlar: önce bulunmamış olanlar
  const ek = NOTLAR.map((_, i) => i).filter(i => i && !K.not.includes(i)); O.dz.notSira.slice(0, O.tek ? 4 : 3).forEach((y, n) => { if (ek[n] === undefined) return; const [x, h, z, r] = D.p.not[y], g = kopya('kagit'); g.position.set(x, h + .004, z); g.rotation.y = r; g.traverse(m => { m.castShadow = false; }); D.ek.add(g); O.not.push({ g, i: ek[n], p: V(x, h, z) }); });
  // kan yazıları: ters çizilir, aynada düz okunur
  O.dz.yazi.forEach(q => { const [x, y, z, ry] = YER_YAZI[q.y], sayi = q.sira !== undefined, t = tuval(sayi ? 512 : 1024, 512, (c, w, h) => { c.translate(w, 0); c.scale(-1, 1); c.fillStyle = '#7d0308'; c.textAlign = 'center'; c.textBaseline = 'middle'; const yz = (s, X, Y, b) => { let f = b; do { c.font = `700 ${f}px "Cormorant SC"`; f -= 8; } while (c.measureText(s).width > w * .94); c.fillText(s, X, Y); const M = c.measureText(s).width; for (let i = 0; i < 9; i++) { const X2 = X + (Math.random() - .5) * M * .85, L = 30 + Math.random() * 130; const g = c.createLinearGradient(0, Y, 0, Y + b * .3 + L); g.addColorStop(0, 'rgba(125,3,8,.9)'); g.addColorStop(1, 'rgba(90,2,5,0)'); c.fillStyle = g; c.fillRect(X2, Y + b * .1, 2 + Math.random() * 4, b * .2 + L); c.fillStyle = '#7d0308'; } }; if (sayi) { yz(['I', 'II', 'III', 'IV'][q.sira], w / 2, 70, 90); yz(q.m, w / 2, 260, 330); } else yz(q.m, w / 2, 200, 230); });
    const m = new T.Mesh(new T.PlaneGeometry(sayi ? 1.05 : 1.9, sayi ? 1.05 : .95), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: new T.Color(4.2, 1.1, 1), polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x + Math.sin(ry) * .02, y, z + Math.cos(ry) * .02); m.rotation.y = ry; m.layers.set(1); D.ek.add(m); q.p = V(x, y, z); q.n = V(Math.sin(ry), 0, Math.cos(ry)); q.gT = 0; });
  const m = D.p.muzik, k = kopya('muzikkutusu'); k.position.set(...m); D.ek.add(k); O.muz = V(m[0], m[1] + .1, m[2]);
  const gt = tuval(64, 128, c => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(32, 42, 17, 30, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(34, 100, 12, 17, 0, 0, 7); c.fill(); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(16 + i * 8, 10 + Math.abs(i - 1.5) * 2, 4.5 - i * .4, 0, 7); c.fill(); } }, false); izler = Array.from({ length: 22 }, () => { const q = new T.Mesh(new T.PlaneGeometry(.12, .25), new T.MeshBasicMaterial({ alphaMap: gt, color: '#120304', transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); q.rotation.order = 'YXZ'; q.rotation.x = -Math.PI / 2; q.visible = false; q.om = 0; D.ek.add(q); return q; }); izler.n = 0;
}
function gorev() { if (!O) return; const G = O.G, n = O.al.size, d = Object.keys(O.rakam).length; let t; if (O.ac) t = 'Büyük aynaya git ve seç.'; else if (O.final) t = 'Mumlar geri yanana kadar dayan.'; else if (n > O.tak && n >= G.p) t = 'Kırıkları holdeki büyük aynaya tak.'; else if (n >= G.p - 1 && !O.dz.kirik.at(-1).al) t = O.kasa ? 'Son kırık kasada.' : d === 4 ? 'Son kırık çalışma odasındaki kasada. Şifreyi biliyorsun.' : 'Son kırık çalışma odasındaki kasada. Şifre duvarlarda, aynada okunur.'; else t = `${G.p - n} kırık daha bul.${n > O.tak ? ' Bulduklarını büyük aynaya takabilirsin.' : ''}`; $('#gorev').textContent = t; $('#sifre').textContent = d && !O.kasa ? [0, 1, 2, 3].map(i => O.rakam[i] ?? '?').join('') : ''; }
function ekipYaz() { $('#ekip').innerHTML = [...oyuncular.values()].map(q => `<div class="${q.hap >= 0 ? 'h' : ''}">${kac(q.ad)}${q.hap >= 0 ? ', aynada: ' + ODA_AD[D.ayna[q.hap].oda] : ''}</div>`).join(''); }
// ---------- olaylar (yöneticiden herkese)
const kisi = id => (id === O.id ? 'Sen' : oyuncular.get(id)?.ad || 'Biri');
function uygulaOlay(e) {
  if (!O) return; const benim = e.id === O.id, sp = () => ({ x: O.s.x, y: 1.4, z: O.s.z });
  switch (e.e) {
    case 'kapi': kapiAc(e.i, e.ac, e.x, e.z, e.h); break;
    case 'kirik': { const k = O.dz.kirik[e.i]; O.al.add(e.i); k.al = 1; k.g.visible = false; SES.al(); hudKirik(O.G.p, O.al.size, O.tak); altyazi(benim ? `Bir kırık daha. ${O.al.size} / ${O.G.p}` : `${kisi(e.id)} bir kırık buldu. ${O.al.size} / ${O.G.p}`); gorev(); if (O.al.size === 2) korkut('vurgu'); break; }
    case 'kasa': O.kasa = 1; O.dz.kirik.at(-1).g.visible = true; SES.kapan({ x: D.p.kasa[0], y: .5, z: D.p.kasa[2] }); altyazi('Kasa açıldı.'); if (benim) basari('kasa'); gorev(); break;
    case 'kasaY': SES.carp({ x: D.p.kasa[0], y: .5, z: D.p.kasa[2] }); if (benim) altyazi('Kol dönmedi. Şifre yanlış.'); break;
    case 'tak': O.tak = e.n; hudKirik(O.G.p, O.al.size, O.tak); SES.tak({ x: 0, y: 2, z: -3.8 }); gorev(); if (e.n < O.G.p) altyazi(['Ayna kendi kendine kapandı.', 'Camın içinde bir kıpırtı oldu.', 'Aynadaki sen, bir an geç kaldı.'][e.n % 3]); break;
    case 'final': O.final = 40; suret.gorunur(1); SES.sok(); B.sars = .5; ipucu('Ayna uyanıyor. Artık onu görebilirsin. O da seni.', 6); gorev(); break;
    case 'acik': O.ac = 1; O.final = 0; $('#sayac').textContent = ''; SES.vurgu(.9); ipucu('Ayna açıldı. Büyük aynaya dön.', 6); gorev(); break;
    case 'uyandi': SES.ciglik(sp(), .35); if (O.tek) altyazi('Evin bir yerinde biri uyandı.'); break;
    case 'kov': if (benim) { SES.vurgu(.9); SES.fisilti(sp(), 1); } break;
    case 'don': SES.cam(sp(), .25); if (benim) { basari('don'); K.say.don++; if (!O.ilkDon) { O.ilkDon = 1; ipucu('Kendini gördü. Aynayı üstünde tut.', 3); } } break;
    case 'ciglik': SES.ciglik(e, 1); break;
    case 'kacti': if (benim) { basari('kacir'); altyazi('Kaçtı. Dönmesi uzun sürmez.'); } break;
    case 'atlatti': if (benim) { basari('sakla'); altyazi('Ayak sesleri uzaklaştı.'); } break;
    case 'muz': O.muzB = O.t + 45; SES.kutu(O.muz); break;
    case 'cek': if (benim) basari('muzik'); break;
    case 'yak': O.yak++; if (benim) yakalandim(e); else { const q = oyuncular.get(e.id); if (q) { q.hap = e.hap; SES.ciglik(null, .4); altyazi(`${q.ad} aynaya hapsoldu: ${ODA_AD[D.ayna[e.hap].oda]}.`, 5); D.ayna[e.hap].m.material.uniforms.par.value = .6; ekipYaz(); } } break;
    case 'dog': if (benim) { B.olu = 0; Object.assign(B, { x: e.x, z: e.z, yaw: 0, pit: 0, sak: -1, en: 1, kara: 0, dayan: 1 }); $('#sak').hidden = true; perde(0, 1.2); altyazi('Holde uyandın. Mumlardan biri daha söndü.'); } break;
    case 'kurtul': { if (benim) { D.ayna[B.hap] && (D.ayna[B.hap].m.material.uniforms.par.value = 0); B.hap = -1; Object.assign(B, { x: e.x, z: e.z }); $('#hapis').hidden = true; ipucu(`${kisi(e.kim)} seni çıkardı.`, 4); } else { const q = oyuncular.get(e.id); if (q) { D.ayna[q.hap] && (D.ayna[q.hap].m.material.uniforms.par.value = 0); q.hap = -1; } } if (e.kim === O.id) basari('kurtar'); SES.cam(null, .4); ekipYaz(); break; }
    case 'rep': altyazi(`${kisi(e.id)}: ${REPLIK[e.i]}`, 3); SES.fisilti(benim ? null : oyuncular.get(e.id), .3); break;
    case 'cikti': { const q = oyuncular.get(e.id); if (q) { altyazi(q.ad + ' oyundan çıktı.'); S.remove(q.m.g, q.f, q.f.target); if (q.hap >= 0) D.ayna[q.hap].m.material.uniforms.par.value = 0; oyuncular.delete(e.id); ekipYaz(); } break; }
    case 'bitti': bitti(e); break;
  }
}
function yakalandim(e) {
  B.olu = 1; B.sak = -1; B.ay = 0; K.say.yak++; $('#sak').hidden = true; if (acik()) pKapat(); SES.sok(); O.sokT = 0; O.sokYaw = B.yaw; if (O.tek) { O.can = e.can; hudCan(e.can, O.G.can); setTimeout(() => perde(1, .7), 1900); } else setTimeout(() => { if (!O || e.hap === undefined || hal !== 'oyun') return; B.olu = 0; B.hap = e.hap; const a = D.ayna[e.hap]; a.m.material.uniforms.par.value = .6; B.hy = B.yaw = Math.atan2(-a.n.x, -a.n.z); B.pit = 0; $('#hapis').hidden = false; perde(1, 0); setTimeout(() => perde(0, 1), 80); }, 1900);
}
function bitti(e) {
  if (hal === 'son') return; hal = 'son'; O.sonuc = e; document.exitPointerLock?.(); pKapat(); perde(1, 1.6); $('#el').classList.remove('a'); const G = O.G, iyi = e.k !== 'kayip'; if (iyi) SES.zafer(); else SES.vurgu(1); if (e.k === 'kir') SES.cam(null, 1.2);
    let h; if (iyi) { // ilerleme hemen kaydolsun, hikâye sonra
      const hd = 75 * G.p + 60, d = e.yak === 0 && e.t < hd ? 'S' : e.yak <= 1 && e.t < hd * 1.5 ? 'A' : e.yak <= 2 && e.t < hd * 2.2 ? 'B' : 'C'; if (e.yak === 0) basari('temiz'); if (d === 'S') basari('s'); basari(e.k); if (K.not.length >= 12) basari('not'); let ac = 0;
      if (O.g < 0) { K.gun = gunNo(); basari('gun'); } else { const r = K.rek[O.g], S2 = 'SABC'; K.rek[O.g] = { d: r && S2.indexOf(r.d) < S2.indexOf(d) ? r.d : d, t: r ? Math.min(r.t, e.t) : e.t }; if (O.g === K.gece && K.gece < 4) { K.gece++; ac = 1; } } yaz();
      h = `<div class="sn"><div class="not">${d}</div><div><h2>${O.g < 0 ? 'Günün gecesi' : G.ad} bitti</h2><p>${sure(e.t)} sürdü. ${e.yak ? e.yak + ' kez yakaladı.' : 'Hiç yakalamadı.'}</p></div></div><p class="s">${d === 'S' ? 'Bundan iyisi yok.' : `S için hiç yakalanma ve ${sure(hd)} altında bitir.`}${ac ? ' Yeni gece açıldı.' : ''}${K.not.length < 12 ? ` ${12 - K.not.length} not hâlâ evde.` : ''}</p>`;
    } else h = `<h2>Suret artık senin yüzünü taşıyor</h2><p>${O.al.size} / ${G.p} kırık bulmuştun. ${sure(e.t)} dayandın.</p><p class="s">${IPUCU[Math.random() * IPUCU.length | 0]}</p>`;
  setTimeout(() => O && son(e.k, () => {
    const g = O.g, tek = O.tek, host = lobi?.host, dg = tek ? [[iyi && g >= 0 && g < 4 ? 'Sonraki gece' : 'Yeniden dene', () => { tekBasla(iyi && g >= 0 ? Math.min(4, g + 1) : g); }, 'an'], ['Menü', cik]] : host ? [['Odaya dön', () => { ag.kilit = false; O = null; temizle(); menu(); lobiYay(); }, 'an'], ['Çık', cik]] : [['Odadan çık', cik]]; if (!tek && !host) h += '<p class="s">Odayı kuran kişi bekleniyor.</p>'; perde(1, 0); pencere(h, dg);
  }), 1700);
}
function goruntuAl(m) { if (!O) return; const s = O.s; [s.X, s.Z, s.Y, s.st, s.hiz] = m.s; if (!s.ok) { s.x = s.X; s.z = s.Z; s.ok = 1; } if (Math.hypot(s.X - s.x, s.Z - s.z) > 3) { s.x = s.X; s.z = s.Z; } O.final = m.f; O.t = m.z; for (const o of m.o) if (o[0] !== O.id) oyuncuAl(o); }
function oyuncuAl([id, x, z, yaw, pit, hiz, com, fen, ayna, sak, hap]) { const q = oyuncular.get(id); if (!q) return; Object.assign(q, { X: x, Z: z, Y: yaw, pit, hiz, com, fen, ayna, sak }); if (Math.hypot(q.x - x, q.z - z) > 3) { q.x = x; q.z = z; } }
// ---------- etkileşim
let hedef = null;
function hedefBul() {
  if (B.olu || B.hap >= 0) return null; if (B.sak >= 0) return { y: 'Çık', f: () => sakCik() };
  const P = C.position, F = C.getWorldDirection(V()), L = []; const ek = (x, y, z, u, a, yz, f, o = {}) => { const v = V(x, y, z).sub(P), d = v.length(); if (d > u) return; const k = Math.acos(kis(v.dot(F) / d, -1, 1)); if (k > a + .12 / d) return; if (!o.gec && !gorus(B.x, B.z, x, z, 1.8)) return; L.push({ s: k / a + d * .12 + (o.kp || 0), y: yz, f, ...o }); };
  for (const k of D.kapi) { const a = k.a > .5 ? (k.yon || 1) * k.a * 1.75 : 0, x = k.ax === 'x'; ek(k.x + (x ? -.3 * a : 0), 1.15, k.z + (x ? 0 : .3 * a), 1.9, .5, k.h ? 'Kapat' : 'Aç', () => komut({ k: 'kapi', i: k.i }), { gec: 1, kp: .7 }); }
  O.dz.kirik.forEach((k, i) => { if (!k.al && k.g.visible) ek(...k.p, 2.1, .3, 'Kırığı al', () => komut({ k: 'kirik', i })); });
  O.not.forEach(n => { if (!n.al) ek(n.p.x, n.p.y, n.p.z, 2.1, .26, 'Notu oku', () => { n.al = 1; n.g.visible = false; if (!K.not.includes(n.i)) K.not.push(n.i); yaz(); document.exitPointerLock?.(); not(n.i, () => kilitle()); }); });
  if (!O.kasa) ek(D.p.kasa[0], D.p.kasa[1] + .1, D.p.kasa[2], 2.2, .4, 'Kasayı aç', kasaAc); if (O.t > O.muzB) ek(O.muz.x, O.muz.y, O.muz.z, 1.9, .3, 'Müzik kutusunu kur', () => komut({ k: 'muz' }));
  if (B.z < -4.2) ; else if (O.ac) ek(0, 1.8, -3.8, 3.2, .75, 'Aynadan geç', () => secenek('gec'), { ek: 'Aynayı kır', gec: 1 }); else if (O.al.size > O.tak) ek(0, 1.8, -3.8, 3.1, .7, `Kırıkları tak (${O.al.size - O.tak})`, () => komut({ k: 'tak' }), { gec: 1 });
  SAKLAN.forEach((s, i) => { const u = s.tur === 'yatak' ? [s.g[0], .5, s.g[2] + .5] : [s.g[0], 1.2, s.g[2] - .25]; if ([...oyuncular.values()].some(q => q.sak === i)) return; ek(...u, 1.9, .42, s.ad, () => sakGir(i), { gec: 1 }); });
  ek(0, 1.2, 6.95, 1.8, .5, 'Ana kapı', () => { SES.carp({ x: 0, y: 1, z: 7 }); O.kp = (O.kp || 0) + 1; altyazi(O.kp > 2 ? 'Dışarıdan hiç ses gelmiyor. Rüzgâr bile yok.' : 'Kilitli. Dışarıdan.'); });
  for (const [i, q] of oyuncular) if (q.hap >= 0) { const a = D.ayna[q.hap]; ek(a.p.x, 1.5, a.p.z, 2.4, .6, `${q.ad}: çıkarmak için basılı tut`, null, { tut: 4, bit: () => komut({ k: 'kurtar', i }), kp: -1 }); }
  L.sort((a, b) => a.s - b.s); return L[0] || null;
}
function bas(v) { if (!v) { O && (O.elT = 0); B.bas = 0; return; } if (!oynuyor()) return; if (B.bas) return; B.bas = 1; if (hedef?.f) { hedef.f(); } }
function secenek(s) { if (!O?.ac || Math.hypot(B.x, B.z + 3.4) > 3.3) return; komut({ k: 'sec', s }); }
function sakGir(i) { if (Math.hypot(O.s.x - B.x, O.s.z - B.z) < 1) return; const s = SAKLAN[i]; B.sak = i; B.yaw = s.yaw; B.pit = 0; B.x = s.g[0]; B.z = s.g[2]; B.fen = 0; B.ay = 0; SES.gicir({ x: B.x, y: 1, z: B.z }, .6); const e = $('#sak'); e.className = s.tur; e.hidden = false; if (!K.sakI) { K.sakI = 1; ipucu('Kımıldama. Sesler uzaklaşınca çık.', 4); } }
function sakCik() { const s = SAKLAN[B.sak]; B.sak = -1; [B.x, B.z] = s.c; carpis(B, .3); $('#sak').hidden = true; SES.gicir({ x: B.x, y: 1, z: B.z }, .5); }
function kasaAc() { document.exitPointerLock?.(); const r = [0, 1, 2, 3].map(i => +(O.rakam[i] ?? 0)), d = el('div'); d.innerHTML = '<h2>Kasa</h2><p class="s">Dört rakam. Bir rakama tıkla, dönsün.</p>'; const k = el('div', 'kasa'); r.forEach((v, i) => { const b = el('button', '', v); b.setAttribute('aria-label', `${i + 1}. rakam`); b.onclick = () => { r[i] = (r[i] + 1) % 10; b.textContent = r[i]; SES.tik(.3, 1400); }; b.oncontextmenu = b.onwheel = e => { e.preventDefault(); r[i] = (r[i] + (e.type === 'wheel' && e.deltaY < 0 ? 1 : 9)) % 10; b.textContent = r[i]; SES.tik(.3, 1200); }; k.append(b); }); d.append(k); pencere(d, [['Kolu çevir', () => { komut({ k: 'kasa', kod: r.join('') }); }, 'an'], ['Bırak']], 'kt', kilitle); }
// ---------- oyuncu
function oyuncu(dt) {
  const A = K.ayar, w = B.hap >= 0, k = .0021 * A.fare; if (!B.olu) { B.yaw -= fare.x * k; B.pit = kis(B.pit - fare.y * k * (A.ters ? -1 : 1), -1.45, 1.45); } fare.x = fare.y = 0;
  if (w) { B.yaw = kis(B.yaw, B.hy - .95, B.hy + .95); B.pit = kis(B.pit, -.5, .5); B.hiz = 0; return; } if (B.sak >= 0) { const s = SAKLAN[B.sak]; B.yaw = kis(B.yaw, s.yaw - .6, s.yaw + .6); B.pit = kis(B.pit, -.25, .25); B.hiz = 0; B.com = 1; return; } if (B.olu) { B.hiz = 0; return; }
  let x = (tus.KeyD || tus.ArrowRight ? 1 : 0) - (tus.KeyA || tus.ArrowLeft ? 1 : 0) + joy.x, y = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - joy.y; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } if (acik()) x = y = 0;
  B.com = (tus.KeyC || tus.ControlLeft || tus.ControlRight || B.comK) && !acik() ? 1 : 0; const ist = (tus.ShiftLeft || tus.ShiftRight || B.kosK) && y > .3 && !B.com && !B.ay; if (B.dayan <= 0) B.yor = 1; if (B.dayan > .3) B.yor = 0; B.kos = ist && !B.yor && l > .2 ? 1 : 0; B.dayan = kis(B.dayan + dt * (B.kos ? -1 / 6 : l > .2 ? 1 / 11 : 1 / 7), 0, 1);
  const h = B.com ? 1.05 : B.kos ? 3.55 : B.ay ? 1.75 : 2.1, sn = Math.sin(B.yaw), cs = Math.cos(B.yaw), vx = (x * cs - y * sn) * h, vz = (-x * sn - y * cs) * h; B.vx = yum(B.vx, vx, 11, dt); B.vz = yum(B.vz, vz, 11, dt); const ox = B.x, oz = B.z; B.x += B.vx * dt; B.z += B.vz * dt; carpis(B, .28); B.hiz = Math.hypot(B.x - ox, B.z - oz) / dt;
  if (B.hiz > .25) { B.ad += B.hiz * dt; B.bob += B.hiz * dt * (B.com ? 4.6 : 3.9); const s = B.kos ? 1.12 : B.com ? .62 : .8; if (B.ad > s) { B.ad = 0; SES.adim(null, zemin(B.x, B.z), B.kos ? 1 : B.com ? .13 : .5); } }
}
function aynaIsi(dt) { // el aynası enerjisi
  const s = O.s, gor = B.ay && !B.kara && !B.olu && O.s.st && aynada({ x: B.x, z: B.z, yaw: B.yaw, ayna: 1 }, s.x, s.z, 1.45, 8) === 'el'; B.goruyor = gor; if (B.kara > 0) { B.kara -= dt; if (B.kara <= 0) { B.en = .45; SES.cam(null, .15); } } else if (B.ay) { B.en -= dt * (gor ? .2 : .04) * O.G.bos; if (B.en <= 0) { B.en = 0; B.kara = 6; altyazi('Ayna karardı.'); SES.carp(null); } } else B.en = Math.min(1, B.en + dt * .085);
}
// rakamları aynada görünce ekrana yaz
function yaziOku(dt) { for (const q of O.dz.yazi) { if (q.sira === undefined || O.rakam[q.sira] !== undefined || B.olu || B.hap >= 0) continue; const on = (B.x - q.p.x) * q.n.x + (B.z - q.p.z) * q.n.z > .3; const g = on && aynada({ x: B.x, z: B.z, yaw: B.yaw, ayna: B.ay && !B.kara }, q.p.x + q.n.x * .15, q.p.z + q.n.z * .15, 1.8, 7) !== null; q.gT = g ? q.gT + dt : 0; if (q.gT > .7) { O.rakam[q.sira] = q.m; SES.vurgu(.35); altyazi(`Aynada kanla yazılmış: ${['birinci', 'ikinci', 'üçüncü', 'dördüncü'][q.sira]} rakam ${q.m}.`, 4); gorev(); } } }
// ---------- korku olayları (yalnız bu ekranda)
function korkut(t) {
  const s = O.s, yn = B.yaw + Math.PI + (Math.random() - .5), p = { x: B.x - Math.sin(yn) * 1.2, y: 1.6, z: B.z - Math.cos(yn) * 1.2 }; const L = ['fisilti', 'piyano', 'kapi', 'mum', 'gicir', 'adim', 'kan', 'vurgu', 'tak']; t ||= L[Math.random() * L.length | 0];
  if (t === 'fisilti') SES.fisilti(p, .8); else if (t === 'piyano') SES.piyano({ x: -2, y: 1, z: 3 }); else if (t === 'vurgu') SES.vurgu(.6); else if (t === 'gicir') SES.gicir({ x: B.x + (Math.random() - .5) * 6, y: 3, z: B.z + (Math.random() - .5) * 6 }, 1, 1.4);
  else if (t === 'mum') { O.mumS = 2.2; SES.fisilti(p, .4); } else if (t === 'kan') { O.kanS = 4; SES.vurgu(.5); } else if (t === 'adim') for (let i = 0; i < 6; i++) setTimeout(() => O && hal === 'oyun' && SES.adim({ x: p.x + i * .5, y: 3.3, z: p.z }, 'parke', .9), i * 210);
  else if (t === 'tak') for (let i = 0; i < 3; i++) setTimeout(() => O && hal === 'oyun' && SES.carp({ x: 0, y: 1, z: 7 }), i * 420); else if (t === 'kapi' && O.oyun) { const k = D.kapi.filter(q => q.h && Math.hypot(q.x - B.x, q.z - B.z) > 2 && Math.hypot(q.x - B.x, q.z - B.z) < 9)[0]; if (k) O.oyun.olay({ e: 'kapi', i: k.i, ac: 0, x: B.x, z: B.z, h: 1 }); else SES.piyano({ x: -2, y: 1, z: 3 }); }
}
// ---------- her kare
let sonT = 0, gonT = 0, ort = 16, olT = 0, genT = 0;
export function adim(dt) {
  if (hal !== 'oyun' || !O) return; const dur = O.tek && acik(); if (dur) { fare.x = fare.y = 0; return; } oyuncu(dt); O.t += O.oyun ? 0 : dt;
  if (O.oyun) { const o = O.oyun; o.girdi(O.id, giden()); o.adim(dt); o.son(dt); if (!O) return; O.t = o.t; O.final = o.final > .01 ? o.final : 0; Object.assign(O.s, { X: o.s.x, Z: o.s.z, Y: o.s.yaw, st: ST.indexOf(o.s.st), hiz: o.s.hiz, x: o.s.x, z: o.s.z }); for (const q of o.oy.values()) if (q.id !== O.id) oyuncuAl([q.id, q.x, q.z, q.yaw, q.pit, q.hiz, q.com, q.fen, q.ayna, q.sak]); }
  if (ag && (gonT += dt) > 1 / 12) { gonT = 0; if (lobi?.host) ag.yay(O.oyun.goruntu()); else ag.yolla({ t: 'y', v: giden() }); }
  aynaIsi(dt); yaziOku(dt); if (hal !== 'oyun') return;
  hedef = acik() ? null : hedefBul(); if (hedef?.tut) { if (B.bas) { O.elT += dt; if (O.elT > hedef.tut) { O.elT = 0; B.bas = 0; hedef.bit(); } } } else O.elT = 0;
  if ((O.kork -= dt) < 0) { O.kork = 24 + Math.random() * 34; if (O.s.st !== 3 && !O.final && !B.olu) korkut(); }
  if (O.ip) ogret(dt);
}
const giden = () => [+B.x.toFixed(3), +B.z.toFixed(3), +B.yaw.toFixed(3), +B.pit.toFixed(3), +B.hiz.toFixed(2), B.com, B.fen, B.ay && !B.kara && !B.olu ? 1 : 0, B.sak];
function ogret(dt) { O.ipT = (O.ipT || 0) - dt; const L = [[() => 1, dokun ? 'Sol çubukla yürü. Koşarsan sesin gider.' : 'W A S D ile yürü, Shift ile koş. Koşarsan sesin gider.'], [() => B.hiz > .5, 'Kırıklar odalara dağılmış. Aynada kırmızı parlarlar.'], [() => O.t > 22, dokun ? 'Ayna düğmesine bas: arkanı görürsün.' : 'Sağ tıkı basılı tut: el aynan arkanı gösterir.'], [() => B.ayk > .8, 'Onu yalnız aynada görebilirsin. Orada kendini görürse donar.'], [() => O.al.size > 0, 'Kırıkları holdeki büyük aynaya tak.'], [() => O.tak > 0, 'Kasanın şifresi duvarlarda yazılı. Aynada okunur.']]; const q = L[O.ip - 1]; if (!q) { O.ip = 0; return; } if (O.ipT <= 0 && q[0]()) { ipucu(q[1], 5.5); O.ip++; O.ipT = 9; } }
const _d = V(), _p = V();
export function ciz(dt) {
  U.t.value += dt; const t = U.t.value; const s = R.son.uniforms;
  if (hal === 'menu' || !O) { const a = Math.sin(t * .11); C.position.set(.9 + a * .5, 1.72 + Math.sin(t * .5) * .02, 1.75); C.rotation.set(.015, .16 + a * .07, 0); C.fov = 62; suret.gunc(dt, 0, 0, 0); s.korku.value = .12; s.kizil.value = 0; el1.visible = false; fener.intensity = 16; _d.set(Math.sin(t * .7) * .06, -.06, -1).applyQuaternion(C.quaternion); fener.position.copy(C.position).add(V(.2, -.2, 0)); fener.target.position.copy(C.position).addScaledVector(_d, 6); nok.position.copy(C.position); nok.intensity = .5; ben.g.visible = false; kapiGunc(dt); S.updateMatrixWorld(); R.r.info.reset(); R.aynalar(dt, false); C.updateProjectionMatrix(); R.ciz({ g: .8, d: _d, p: fener.position }); SES.gunc(dt, .1, 0, t); return; }
  const Z = O.s, uz = Math.hypot(Z.x - B.x, Z.z - B.z), uyn = Z.st > 0 && Z.st < 7, don = Z.st === 5; let ger = uyn ? kis(1.15 - uz / 9, 0, 1) * (gorus(B.x, B.z, Z.x, Z.z, 1.7) ? 1 : .55) : 0; if (Z.st === 3) ger = Math.max(ger, .55); if (O.final) ger = Math.max(ger, .5); B.korku = yum(B.korku, ger, 1.8, dt);
  // Suret
  if (!O.oyun) { Z.x = yum(Z.x, Z.X, 9, dt); Z.z = yum(Z.z, Z.Z, 9, dt); } Z.yaw = aciY(Z.yaw, Z.Y, 9, dt); suret.sars = don ? .012 : 0;
  if (B.olu && hal !== 'son') { O.sokT += dt; const u = .66 + Math.max(0, .5 - O.sokT * 2.2), a = B.yaw; suret.g.visible = O.sokT < 2.4; suret.g.position.set(B.x - Math.sin(a) * u, -.04, B.z - Math.cos(a) * u); suret.g.rotation.y = a; suret.gorunur(1); suret.kizgin = 1; suret.gunc(dt * 1.6, 0, 1, 0); B.pit = yum(B.pit, .1, 14, dt); } else { suret.g.visible = Z.st !== 7; suret.g.position.set(Z.x, 0, Z.z); suret.g.rotation.y = Z.yaw; suret.gorunur(O.final || O.ac ? 1 : 0); suret.gunc(dt, Z.hiz, Z.st === 3 || Z.st === 5 || O.final, don); }
  suret.yer.value.x = Math.max(suret.yer.value.x, .42);
  if (uyn && Z.hiz > .4 && !don) { O.izT += Z.hiz * dt; if (O.izT > .66) { O.izT = 0; const q = izler[izler.n++ % izler.length], y = izler.n % 2 ? .09 : -.09; q.position.set(Z.x + Math.cos(Z.yaw) * y, .019, Z.z - Math.sin(Z.yaw) * y); q.rotation.y = Z.yaw + Math.PI; q.om = 1; q.visible = true; SES.adim({ x: Z.x, y: 0, z: Z.z }, zemin(Z.x, Z.z), Z.st === 3 ? .95 : .55); } } for (const q of izler) if (q.visible) { q.om -= dt / 14; q.material.opacity = kis(q.om, 0, 1) * .75; if (q.om <= 0) q.visible = false; } if (Z.st === 3 && (O.nT = (O.nT || 0) - dt) < 0) { O.nT = 2 + Math.random() * 2; SES.fisilti({ x: Z.x, y: 1.6, z: Z.z }, .8); }
  // oyuncular
  for (const q of oyuncular.values()) { const h = q.hap >= 0; if (h) { const a = D.ayna[q.hap]; q.x = a.p.x + a.n.x * .75; q.z = a.p.z + a.n.z * .75; q.yaw = Math.atan2(a.n.x, a.n.z); } else { q.x = yum(q.x, q.X, 10, dt); q.z = yum(q.z, q.Z, 10, dt); q.yaw = aciY(q.yaw, q.Y, 10, dt); } if (q.kt !== h) { q.kt = h; q.m.g.traverse(m => m.layers.set(h ? 1 : 0)); } q.m.g.visible = q.sak < 0 || q.sak === undefined; q.m.gunc(dt, { x: q.x, z: q.z, yaw: q.yaw, pit: q.pit, hiz: h ? 0 : q.hiz, com: q.com, fen: q.fen && !h, ayna: q.ayna }); const y = q.com ? 1.05 : 1.4; q.f.position.set(q.x - Math.sin(q.yaw) * .35 + Math.cos(q.yaw) * .2, y, q.z - Math.cos(q.yaw) * .35 - Math.sin(q.yaw) * .2); q.f.target.position.set(q.x - Math.sin(q.yaw) * 6, y + Math.sin(q.pit) * 6, q.z - Math.cos(q.yaw) * 6); q.f.intensity = yum(q.f.intensity, q.fen && !h && q.sak < 0 ? 18 : 0, 12, dt); if (!h && q.hiz > .4 && (q.ad2 += q.hiz * dt) > .85) { q.ad2 = 0; SES.adim(q, zemin(q.x, q.z), q.com ? .12 : q.hiz > 2.7 ? .9 : .45); } }
  // kamera
  const sk = B.sak >= 0 ? SAKLAN[B.sak] : null, hp = B.hap >= 0 ? D.ayna[B.hap] : null; B.y = yum(B.y, sk ? sk.g[1] : B.com ? 1.02 : 1.64, sk ? 30 : 9, dt); const bb = K.ayar.sal ? Math.min(1, B.hiz / 2) * (B.kos ? 1.5 : 1) : 0; B.sars = Math.max(0, (B.sars || 0) - dt * .4); const sr = (B.olu && O.sokT < 1.8 ? .03 : 0) + B.sars * .02;
  C.position.set(B.x + Math.cos(B.yaw) * Math.sin(B.bob) * .018 * bb, B.y + Math.abs(Math.cos(B.bob)) * .032 * bb + Math.sin(t * 1.4) * .006, B.z - Math.sin(B.yaw) * Math.sin(B.bob) * .018 * bb); if (hp) C.position.set(hp.p.x + hp.n.x * .07, Math.max(1.4, hp.p.y), hp.p.z + hp.n.z * .07); C.position.x += (Math.random() - .5) * sr; C.position.y += (Math.random() - .5) * sr; C.rotation.set(B.pit + (Math.random() - .5) * sr, B.yaw, Math.sin(B.bob) * .003 * bb); const fv = 72 + (B.kos ? 6 : 0) - (B.olu ? 10 : 0); if (Math.abs(C.fov - fv) > .05) { C.fov = yum(C.fov, fv, 6, dt); C.updateProjectionMatrix(); } C.updateMatrixWorld(true);
  C.getWorldDirection(_d); B.fd = B.fd || _d.clone(); B.fd.lerp(_d, 1 - Math.exp(-dt * 13)).normalize(); const tt = B.korku > .3 && uyn && uz < 6 ? (Math.random() < B.korku * .28 ? .15 + Math.random() * .4 : 1) : 1; B.tit = yum(B.tit, tt, 30, dt); const yk = isin(B.x, B.z, _d.x / (Math.hypot(_d.x, _d.z) || 1), _d.z / (Math.hypot(_d.x, _d.z) || 1), 5, 1.2); O.ykn = yum(O.ykn ?? 4, yk, 5, dt); const ac = B.olu ? .3 : B.fen && !hp ? 1 : 0; B.fg = yum(B.fg || 0, ac, 22, dt);
  _p.copy(C.position).add(V(Math.cos(B.yaw) * .2, -.2, -Math.sin(B.yaw) * .2)); fener.position.copy(_p); fener.target.position.copy(C.position).addScaledVector(B.fd, 6); fener.intensity = B.fg * B.tit * 30 * kis(O.ykn / 4, .28, 1); nok.position.copy(C.position); nok.intensity = (sk || hp ? .5 : 1.5) * (B.olu ? 1.6 : 1);
  ben.g.visible = !hp && !sk; ben.gunc(dt, { x: B.x + Math.sin(B.yaw) * .1, z: B.z + Math.cos(B.yaw) * .1, yaw: B.yaw, pit: B.pit, hiz: B.hiz, com: B.com, fen: B.fen, ayna: B.ay });
  // el aynası
  B.ayk = yum(B.ayk, B.ay && !B.olu && !sk && !hp ? 1 : 0, 10, dt); el1.visible = B.ayk > .02; if (el1.visible) { const a = B.ayk; el1.position.set(-.155 + Math.sin(B.bob) * .004 * bb, -.62 + .555 * a + Math.abs(Math.cos(B.bob)) * .006 * bb, -.33); yerIsik(B.x, B.z, elYer.value); el1.rotation.set(-.5 + .46 * a, .24, .09 + (1 - a) * .4); const u = camM.uniforms; u.t.value = R.elrt.texture; u.en.value = yum(u.en.value, B.en, 8, dt); u.kr.value = yum(u.kr.value, B.kara > 0 ? 1 : 0, 8, dt); u.kn.value = yum(u.kn.value, B.goruyor ? 1 : 0, 8, dt); }
  // ışık ve görüntü
  O.mumS = Math.max(0, (O.mumS || 0) - dt); O.kanS = Math.max(0, (O.kanS || 0) - dt); const mh = O.ac ? 1.1 : O.final ? .015 : O.G.mum * (O.mumS > 0 ? .06 : 1) * (1 - .22 * B.korku * Math.random()) * (O.tek ? 1 - .12 * (O.G.can - O.can) : 1); U.mum.value = yum(U.mum.value, mh * (.94 + .06 * Math.sin(t * 7) * Math.sin(t * 4.3)), O.final ? 3 : 7, dt); U.kan.value = yum(U.kan.value, O.final ? .8 : O.kanS > 0 ? .9 : 0, 2, dt); D.ayna[0].m.material.uniforms.eks.value = yum(D.ayna[0].m.material.uniforms.eks.value, 1 - O.tak / O.G.p, 2, dt);
  for (const k of O.dz.kirik) if (!k.al && k.g.visible) { const d = Math.hypot(k.p[0] - B.x, k.p[2] - B.z), p = Math.pow(Math.max(0, Math.sin(t * 1.7 + k.p[0])), 6); k.pr.material.opacity = kis(1 - d / 6, 0, 1) * (.12 + .75 * p); k.m.emissiveIntensity = .12 + .5 * p; k.kz.material.opacity = .45 + .25 * Math.sin(t * 2.2); }
  s.korku.value = yum(s.korku.value, B.olu ? .9 : hp ? .3 : B.korku * .75, 5, dt); s.kizil.value = yum(s.kizil.value, B.olu ? .55 : O.final ? .13 : 0, 6, dt); kapiGunc(dt); S.updateMatrixWorld(); R.r.info.reset(); if (hp) hp.gorunmez = () => true; R.aynalar(dt, B.ayk > .05); if (hp) hp.gorunmez = null; R.ciz({ g: fener.intensity / 30, d: B.fd, p: fener.position });
  // ses ve yazılar
  SES.dinle(C.position, _d); SES.gunc(dt, Math.max(B.korku, B.sak >= 0 && uz < 5 ? .7 : 0), kis((1 - B.dayan) * .9 + B.korku * .25, 0, 1), t);
  const e = $('#el'); if (hedef && hal === 'oyun') { e.classList.add('a'); const y = hedef.y + (hedef.ek ? (dokun ? '' : `   ·   R ${hedef.ek}`) : ''); if (e.children[1].textContent !== y) e.children[1].textContent = y; e.children[2].style.width = hedef.tut ? O.elT / hedef.tut * 100 + '%' : 0; } else e.classList.remove('a'); $('#nokta').classList.toggle('a', !!hedef); $('#dE').classList.toggle('a', !!hedef); if (dokun) { const kr = !!hedef?.ek; if (kr !== O.krB) { O.krB = kr; $('#dF').textContent = kr ? 'Kır' : 'Fener'; } } $('#cubuk').classList.toggle('a', B.dayan < .98); $('#cubuk i').style.transform = `scaleX(${B.dayan})`; if (O.final) $('#sayac').textContent = Math.ceil(O.final);
}
function dongu(n) {
  requestAnimationFrame(dongu); const h = n - sonT; sonT = n; if (document.hidden) return; const dt = kis(h / 1000, .001, .05); if (Q.has('elle')) return;
  // boyut çizimden önce değişir, yoksa ekran bir kare boş kalır
  ort += (Math.min(h, 200) - ort) * .04; if ((olT += h) > 1500) { olT = 0; let k = R.olc; if (ort > 26 && k <= .56 && !K.ayar.elle && !Q.has('k')) { const s = Object.keys(KAL), i = s.indexOf(K.ayar.kal); if (i > 0) { K.ayar.kal = s[i - 1]; yaz(); uygula('kal'); ort = 17; k = R.olc; } } if (ort > 24 && k > .55) k = Math.max(.55, k - .1); else if (ort < 17.4 && k < 1 && ++genT > 4) { k = Math.min(1, k + .05); genT = 0; } if (k !== R.olc) { R.olc = k; R.boy(); } }
  adim(dt); ciz(dt);
}
// sekme arkadayken odayı kuranın oyunu sürsün
let arka = 0; setInterval(() => { if (!document.hidden || !O || O.tek || hal !== 'oyun') { arka = 0; return; } const n = performance.now(), d = arka ? Math.min(1.2, (n - arka) / 1000) : 0; arka = n; for (let i = 0; i < d * 20; i++) adim(.05); }, 250);
if (Q.has('test')) window.BM = { get O() { return O; }, B, D, K, C, get R() { return R; }, get hal() { return hal; }, get hedef() { return hedef; }, get suret() { return suret; }, tus, yol, kg: kapiGunc, gorus, adim, ciz, komut, basla, tekBasla, bas, oyuncular, uygulaOlay, pKapat, acik, aynada, U, SES, get ag() { return ag; }, get lobi() { return lobi; } };
