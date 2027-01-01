// Seçim kartı resimleri: dövüşçünün bel üstü pozu, saydam zemin
import { T, V } from './mat.js'; import { yukle, Model } from './model.js'; import './yuzler.js'; import { P, DUR } from './klip.js'; import { ISIK } from './boya.js'; import { TARZ } from './hr.js';
const W = 640, H = 760, r = new T.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: true }); r.setSize(W, H); r.setClearColor(0, 0); ISIK.sisY.value = 1e4; ISIK.sisU.value = 2e4;
const POZ = { yanki:[{Rk:[-.65,.09,.8,.77],Lk:[.45,.05,.93,.67]},1],lal:[{Rk:[-.72,.06,.8,.77],eR:[-12,8,-34],yR:1},4], bogac: [{ R: [-.8, .1, .62, .75], L: [.8, .1, .62, .75], Re: -20, Le: 20 }, 4], poyraz: [null, 0], koz: [null, 1], ayaz: [null, 4], gumbur: [null, 2], mercan: [null, 4], hurda: [null, 4], perde: [null, 1], zerre: [null, 0], sureyya: [{eR:[-5,0,24]}, 4] };
// koz hâli kartı: kamera biraz geri, parçalar görünsün
const KZ = {
  bogac:{z:6.4,a:.31}, poyraz:{z:5.75,a:.285,y:.47}, koz:{z:5.76,a:.225,y:.31},
  ayaz:{z:5.21,a:.236,y:.33}, gumbur:{z:5.81,a:.29}, mercan:{z:5.22,a:.23,y:.43},
  hurda:{z:5.45,a:.25,y:.3}, perde:{z:6.91,a:.297,y:.22}, zerre:{z:5.48,a:.24},
  sureyya:{z:5.63,a:.249,y:.395}, yanki:{z:5.78,a:.29,y:.47}, lal:{z:5.76,a:.217,y:-.395}
};
const NORMAL = {
  bogac:{a:.231,z:4.73}, koz:{a:.255,z:4.79}, ayaz:{a:.252}, gumbur:{a:.21,z:4.79},
  mercan:{z:4.86,a:.227}, hurda:{a:.227}, perde:{a:.233}, sureyya:{y:.04,a:.246},
  lal:{y:-.34}, yanki:{a:.269}
};
window.kart = async (ad, o = {}) => { const s = new T.Scene(), m = new Model(ad, await yukle(ad), { cizgi: 1.1 }); s.add(m.g); ISIK.zaman.value = 1.3; let [q, i] = POZ[ad]; const b = DUR[TARZ[ad]]; o = {...NORMAL[ad],...o}; let d = q ? P(q, b) : b; if (o.k) { o = { ...KZ[ad] }; m.koz(1); m.u.aura.value = .4; m.u.auraR.value.set(m.D.desen[2]); d = m.D.dur; if(ad==='sureyya') d=P({eR:[-8,0,30]},d); i = ad === 'hurda' || ad === 'gumbur' ? 7 : 1; } m.is.cak(d); m.ifade(i); for (let j = 0; j < 90; j++) { m.is.hed.set(d.v); m.is.t += .016; m.is.yay(.016, 1); m.is.kur(V(), o.y ?? -.12); m.is.zincir(.016, V(3, 0, 2)); } const bas = m.is.P[4], k = new T.PerspectiveCamera(20, W / H, .1, 50), y = bas.y - (o.a ?? .3); k.position.set(o.x ?? .5, y - .12, o.z ?? 4.6); k.lookAt(bas.x * .6, y, 0); r.render(s, k); const c = document.createElement('canvas'); c.width = 320; c.height = 380; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, 320, 380); m.sil(); const G = document.createElement('img'); G.src = c.toDataURL('image/webp', .88); G.width = 200; document.body.append(G); return G.src; }; window.hazir = 1;
