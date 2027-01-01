// Rezonans zırhı ve vitray bıçakları. Tüm takılar iskelete bağlıdır.
import { Kur, K, jest, kap, elp, hex, cift } from './yap.mjs';
const { abs, max, min, sin, cos, PI } = Math;
const halka = (k, y, a, b, r, z = 0) => {
  const p = i => [a * sin(i * PI / 9), y, z + b * cos(i * PI / 9)];
  return Array.from({ length: 18 }, (_, i) => kap(k, p(i), p(i + 1), r, r));
};
const detay = { h: .008, k: .006, az: .52, par: 48 };
function yap(cam) {
  const g = cam ? 1.085 : 1.06;
  const J = jest(cam ? { boy: 1.775, omuz: .153, kalca: .086, bacak: .545 }
    : { boy: 1.875, omuz: .192, kalca: .089, bacak: .53 });
  const d = new Kur({ J, g }), y = J.bas[1], ky = J.kalca[1], gy = J.omuz[1], by = J.bel[1];
  const koyu = cam ? 0x281e42 : 0x14293c, renk = cam ? 0xa21949 : 0x087e82;
  const maden = cam ? 0xcac8f6 : 0xe5a453, isik = cam ? 0xff5b86 : 0x49f6d9;
  const sac = cam ? 0xe8e8ff : 0x192034, ten = cam ? 0xbd8065 : 0x955b3e;
  const gov = d.govde(cam ? { w: .113, bel: .088, z: .85, kadin: 1 } : { w: .144, bel: .109, z: .81, kas: 1 });
  const kollar = d.kol(cam ? { r: .043 } : { r: .052, kas: .92 });
  const bacak = d.bacak({ r: cam ? .087 : .096 });
  d.kafa(ten, { g, cen: cam ? .021 : .025 }).eller(koyu, cam ? 1.02 : 1.14);
  d.kat(koyu, [...gov.filter(a => a.k === K.kalca), ...bacak], {
    d: cam ? .002 : .016, h: .014, kes: (x,y,z,q) => max(q, y - ky - .035, .17 - y)
  });
  const ust = [...gov, ...kollar], bit = J.bilek[0];
  const sinir = (x,y,z,q) => max(q, ky - .063 - y, y - J.boyun[1] + .01, abs(x) - bit);
  d.kat(koyu, ust, { d: .013, h: .013, kes: sinir });
  // Asimetrik çapraz ceket ve biye
  const kesim = (x,y,z) => cam ? gy - .157 + abs(x) * .74 - y : y - gy + .107 + x * .72;
  d.kat(renk, ust, { d: .022, h: .011, kes: (x,y,z,q) =>
    max(sinir(x,y,z,q), abs(x) - J.omuz[0] - .063, min(kesim(x,y,z), y - by + .017)) });
  d.kat(maden, ust, { ...detay, d: .025, kes: (x,y,z,q) =>
    max(sinir(x,y,z,q), abs(x) - J.omuz[0] - .045, abs(kesim(x,y,z)) - .009) });
  d.kat(renk, halka(K.gogus, J.boyun[1] - .01, .083, .084, .037, -.012), {h:.011,k:.015});
  d.kat(maden, halka(K.gogus, J.boyun[1] + .012, .093, .093, .009, -.012), detay);
  d.kat(koyu, gov, { d:.033, h:.011, kes:(x,y,z,q) => max(q,abs(y-by+.054)-.04) });
  d.kat(maden, gov, { ...detay, d:.036, kes:(x,y,z,q) => max(q,abs(abs(y-by+.054)-.031)-.007) });
  const taille = cam ? .13 : .15;
  for (const s of [-1,1]) {
    d.kat(maden, [elp(K.bel,[0,by-.05,s*taille],[.054,.056,.022])],detay);
    d.kat(isik, [elp(K.bel,[0,by-.05,s*(taille+.016)],[.032,.039,.016])], {...detay,par:155});
    // İki kumaş parçası birbirinden bağımsız salınır.
    d.zincir({bag:K.bel, yer:[s*taille,by-.069,-.042], yon:[s*.23,-1,-.48], yan:[1,0,s*.5],
      n:5, boy:cam?.63:.38, agir:.68, hafif:1.2, w:t=>cam?.062*(1-t*t)+.018:.055,
      r:t=>hex(t>.82 && t<.94 ? maden : renk)});
  }
  const manche = cift((s,k) => {
    const f = t => J.dirsek.map((x,i)=>(x+(J.bilek[i]-x)*t)*(i===0?s:1));
    return [kap(k.f,f(.23),f(.88),cam?.069:.09,cam?.052:.07)];
  });
  d.kat(cam ? renk : maden,manche,{h:.009,par:28});
  for (const [rgb,dist] of [[koyu,.16],[isik,.047]]) d.kat(rgb,manche,{...detay,d:rgb===isik?.007:.003,
    kes:(x,y,z,q)=>max(q,abs((abs(x)-J.dirsek[0])*.814+(J.dirsek[1]-y)*.581-.145)-dist*.32)});
  const b = J.topuk[0];
  d.kat(koyu, bacak, {d:.02,h:.012,kes:(x,y,z,q)=>max(q,y-.438,.115-y)});
  d.kat(maden, bacak, {...detay,d:.025,kes:(x,y,z,q)=>max(q,min(abs(y-.422)-.014,abs(y-.179)-.009))});
  d.kat(renk,cift((s,k)=>[kap(k.s,[s*b,.213,.048],[s*b,.395,.056],.022,.042)]),{h:.01,k:.006});
  d.ayakkabi(koyu,maden,{r:cam?1.04:1.18});
  d.sacKap(sac,{g,al:cam?.176:.175});
  const tel = (p,w,r=sac) => d.tut(p,w,r,{g,s:8,p:t=>Math.pow(1-t,.66)});
  if(cam) {
    for(const s of [-1,1]) {
      for(let i=0;i<6;i++){
        const a=i*.42, x=s*cos(a)*.104, z=.035-.135*sin(a);
        tel([[x*.5,.228,z*.7],[x*1.26,.183,z],[x*1.22,.068,z*1.26],[x*.97,-.046+.012*i,z+.019]],.044,i===2?0xb6a6d9:sac);
      }
      for(let i=0;i<3;i++)tel([[-.048,.244,.025],[s*.04,.231,.088],[s*(.064+i*.015),.19,.118],[s*(.054+i*.021),.137-i*.031,.103-i*.021]],.036);
      // Kulak hizasından açılan yelpaze biçimli cam tokalar
      for(let i=0;i<3;i++) d.kat(i===1?isik:renk,[kap(K.bas,[s*.118,y+.144,.028],[s*(.144+.021*i),y+.29-.039*i,-.047],.02,.002)],{h:.006,par:85});
      d.kat(maden,[elp(K.bas,[s*.119,y+.145,.036],[.022,.026,.023])],detay);
    }
    const k=K.esyaSag;
    d.esya(k,()=>{
      d.kat(koyu,[kap(k,[0,-.155,0],[0,.132,0],.022,.023)],detay);
      d.kat(maden,[-1,1].map(s=>kap(k,[0,.099,0],[0,.176,s*.124],.031,.007)),detay);
      d.kat(renk,[kap(k,[0,.178,0],[0,.643,.067],.073,.002)],{...detay,kes:(x,y,z,q)=>max(q,abs(x)+.28*abs(z-(y-.178)*.144)-.024)});
      d.kat(isik,[kap(k,[0,.16,.043],[0,.644,.067],.022,.003),elp(k,[0,-.15,0],[.032,.046,.032])],{...detay,par:148});
    });
  } else {
    for(let i=-3;i<=3;i++){
      const x=i*.028;
      tel([[x,.174,.078-abs(x)*.48],[x*1.4,.276,.081],[x,.29,-.06],[x*.35,.221,-.114]],.033,i%3?sac:0x30394e);
    }
    d.kat(renk,halka(K.bas,y+.177,.113,.116,.019,-.014),detay);
    d.kat(maden,[elp(K.bas,[0,y+.178,.104],[.027,.028,.011]),elp(K.bas,[0,y+.254,-.105],[.059,.029,.056])],detay);
    for(let i=0;i<5;i++)d.kat(i===3?maden:sac,[elp(K.bas,[sin(i*3)*.019,y+.285-i*i*.009,-.122-i*.032],[.052-.004*i,.049-i*.003,.052-i*.003])],{h:.01});
    for(const s of [-1,1]){
      d.kat(maden,[elp(K.bas,[s*.115,y+.081,.012],[.013,.027,.014])],detay);
      d.zincir({bag:K.gogus,yer:[s*.038,gy+.046,-.112],yon:[s*.45,-.28,-1],yan:[1,s*.18,0],
        n:5,boy:s===1?.8:.59,agir:.45,hafif:1.44,w:t=>.05-t*.016,r:t=>hex(t>.83?maden:renk)});
    }
    // Sol omuz rezonatörü ve iç içe kakma halkalar
    const x=J.omuz[0]+.025;
    d.kat(maden,[elp(K.kolSol,[x,gy+.014,-.01],[.116,.105,.127])],{h:.012,par:40});
    for(const s of [-1,1]){
      d.kat(koyu,[elp(K.kolSol,[x,gy+.014,s*.103-.01],[.066,.071,.028])],detay);
      d.kat(isik,[elp(K.kolSol,[x,gy+.014,s*.126-.01],[.036,.036,.012])],{...detay,par:156});
    }
  }
  return d;
}
export const ikili = { yanki:()=>yap(false), lal:()=>yap(true) };
