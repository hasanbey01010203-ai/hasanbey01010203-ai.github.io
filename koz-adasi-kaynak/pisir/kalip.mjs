// Ortak 21 eklemin ölçüleri eski kliplerin temas noktalarına karşılık gelir.
// Kafa, gövde, el, giysi ve ayakkabı kesitleri bu ölçülerden bağımsızdır.
import { Atolye, K, V, cl, lp, sm, iki, renk, agir, nok, sagSol } from './yontu.mjs';
import {kap,elp} from './yap.mjs';
const {sin,cos,abs,pow,max,min}=Math;
const tip = (iskelet,oran,renkler,ek={})=>{
  const [en,bel,kol,but,bot,bas]=oran;
  const [ten,sac,uc,ana,koyu,acik,metal,oz]=renkler;
  return {iskelet,en,bel,kol,but,bot,bas,ten,sac,uc,ana,koyu,acik,metal,oz,...ek};
};
export const kalip={
  bogac:tip([1.94,.218,.106,.515,1.03,1.06],[.228,.156,.082,.116,1.18,1.04],
    [0xd39a68,0x231820,0x744436,0xb3262d,0x2a2024,0xe9dcc4,0xd6a23f,0x8f1d24],{kas:1,genis:.16,cen:.94,el:1.24}),
  poyraz:tip([1.74,.15,.083,.53,1,1.08],[.151,.099,.053,.082,.94,.98],
    [0xf2c8ac,0x7799bc,0xe3fdff,0x2796ad,0x26304e,0xf1eee8,0xd9a84e,0x1f6682],{ince:1,genis:.37,paca:1}),
  koz:tip([1.95,.215,.104,.53,1.02,1.06],[.221,.151,.08,.108,1.18,1.01],
    [0xa8663f,0x211829,0x8e4330,0x5a3527,0x4b4350,0x6d717d,0xc98a4b,0xff8a2a],{kas:1,genis:.17,cen:.89,el:1.21}),
  ayaz:tip([1.68,.143,.084,.545,1,1.1],[.153,.104,.058,.079,.94,.97],
    [0xf0c7ab,0x983a26,0xffb061,0x24416f,0x3a4358,0xf4f4f2,0x9fdcf5,0xcf3342],{ince:1,kabarik:1,paca:.77}),
  gumbur:tip([1.8,.205,.112,.475,.98,1.12],[.218,.195,.074,.109,1.13,1.06],
    [0xdba278,0x241621,0x744438,0x6b2f7f,0x2d5f73,0xefe2c4,0xe3b04a,0xa83232],{genis:.38,kabarik:1,cen:.99,el:1.13}),
  mercan:tip([1.75,.15,.09,.54,1,1.08],[.159,.103,.052,.087,1.03,.985],
    [0xc98d63,0xb32d32,0xff9a68,0xf2b632,0x21385c,0xf2efe6,0xd1861c,0xc7423a],{ince:1,genis:.1}),
  hurda:tip([1.62,.142,.082,.505,1,1.16],[.155,.126,.059,.085,1.11,1.01],
    [0xe9b88d,0x40212a,0xd0793d,0xe8772e,0x343a45,0xaab3bd,0xf2c23e,0xd9483b],{genis:.29,kabarik:1,cen:.78}),
  perde:tip([1.88,.158,.084,.555,1.06,1.06],[.158,.107,.052,.083,1,.965],
    [0xd9b08c,0x120f20,0x4d315e,0x3a2050,0x1d1a26,0xf3efe6,0xf0b43a,0xd8383a],{genis:.09,cen:.8}),
  zerre:tip([1.82,.165,.09,.53,1,1.05],[.17,.115,.058,.091,1.06,1.01],
    [0x9c6440,0x281c18,0x76492e,0xe2c48f,0x5a3a2a,0x1f8a86,0xb8763a,0x59e0c8],{genis:.35,cen:.88}),
  sureyya:tip([1.72,.142,.084,.545,1,1.1],[.148,.095,.051,.083,.92,.97],
    [0xf3d0b8,0x39216a,0xba8cf4,0x3d3a8c,0x1d2350,0xf3f0fa,0xedc25a,0xb79cf0],{ince:1,genis:.04}),
  yanki:tip([1.875,.192,.089,.53,1,1.06],[.191,.129,.069,.098,1.09,1],
    [0x955b3e,0x132334,0x558e99,0x087e82,0x14293c,0xe1e7dc,0xe5a453,0x49f6d9],{genis:.33,cen:.87,el:1.12}),
  lal:tip([1.775,.153,.086,.545,1,1.085],[.154,.095,.052,.082,.97,.96],
    [0xbd8065,0xb1a5d9,0xfff2fa,0xa21949,0x281e42,0xe8e8ff,0xcac8f6,0xff5b86],{ince:1}),
  haydut:tip([1.82,.19,.095,.52,1,1.05],[.192,.143,.065,.097,1.11,1.03],
    [0xc48a5e,0x301c19,0x774230,0x45614a,0x252332,0xd1c195,0xa27b50,0xc65c39],{genis:.21,cen:.98}),
  korsan:tip([1.8,.182,.092,.53,1,1.06],[.186,.129,.064,.092,1.07,.995],
    [0xb5774c,0x211522,0x583039,0x265488,0x1b2137,0xeee1bc,0xc2883f,0xc63235],{genis:.22,cen:.9}),
  kukla:tip([1.8,.185,.09,.53,1,1.1],[.166,.099,.051,.081,.96,.995],
    [0xd8ac78,0x402a29,0x8f4b37,0xc6874d,0x542f28,0xe4bc7b,0xb36a31,0xd93127],{mekanik:1}),
  bekci:tip([1.95,.285,.13,.43,1.2,1.05],[.283,.191,.102,.138,1.48,1.17],
    [0x827a6d,0x354044,0x998d7d,0x777975,0x303d43,0xb5ae92,0x997855,0x67ffe0],{mekanik:1})
};
function yuz(d){
  const {a,J,g}=d,{bas:en,ten,cen=.73}=a, m=a.ince;
  const L=[[-.009,.014,.02,.059],[.006,.046*cen,.048,.038],[.025,.077*cen,.066,.028],
    [.043,.073,.079,.019],[.067,.085,.088,.01],[.083,.091,.097,.003],
    [.104,.097,.103,-.002],[.124,.098,.105,-.006],[.151,.099,.108,-.007],
    [.186,.096,.108,-.012],[.211,.085,.099,-.014],[.237,.059,.074,-.019],[.253,.016,.025,-.017]];
  const n=d.adet(36,20);
  d.kabuk(n,L.length,(j,t)=>{
    const [y,x,z,o]=L[j],f=cos(t),w=sin(t);
    const b=Math.sign(w)*pow(abs(w),j<6?.88:1);
    const u=f>0 ? 1-pow(1-pow(f,1.8),1.18) : f;
    const nariz=sm(.93,1,f)*sm(.051,.082,y)*(1-sm(.082,.131,y))*(m?.011:.015);
    return d.bas([b*x*en,y,o+z*u+nariz]);
  },(j,t)=>renk(ten,0x782f30,.11*(1-max(cos(t),0))+.035*(j<2)),4,0,
  ([x,y],j,t)=>cos(t)>-.24?[cos(t)<.36?(x<0?.002:.997):cl(.5+x/(.24*g*en),.001,.998),cl((y-d.Y)/(.3*g),.002,.997)]:[0,0]);
  const w=m?.046:a.kas?.066:.057;
  d.katman(j=>[2,3,3,3][j],ten,[[J.boyun[1]-.106,w*1.5,w*1.3],[J.boyun[1]-.02,w*1.05,w],[d.Y+.03,w*.93,w*.92],[d.Y+.097,w,w]],0,16);
  for(const s of iki){
    d.yum(4,ten,d.bas([s*.097*en,.103,-.006]),[.018,.032,.021],0,[.1,0,-s*.29],10);
    d.yum(4,renk(ten,0x6d1528,.25),d.bas([s*.102*en,.105,.008]),[.009,.018,.007],0,null,8);
    if(!['ayaz','hurda','haydut','perde'].includes(d.ad)){
      d.cember(4,a.metal,d.bas([s*.106*en,.069,.009]),m?.015:.011,.0038,40,[0,s*.62,0],12);
      if(m)d.kes(4,a.oz,d.bas([s*.107*en,.045,.01]),.008,.017,.008,65);
    }
  }
}
function govde(d){
  const {a,J,H,O,B,ad}=d,{en:w,bel:e,ana,koyu,ten,metal}=a;
  const y=J.gogus[1],r=a.kas?ten:['poyraz','mercan','gumbur','sureyya'].includes(ad)?a.acik:['hurda','perde','lal'].includes(ad)?koyu:ana;
  const der=a.ince?.84:ad==='gumbur'?1:.89;
  const P=[[H-.098,e*.72,e*.5,0,0],[H-.058,e*1.2,e*.83,0,0],[H+.017,max(e*1.09,J.but[0]*1.48),e*.91,0,0],
    [B-.03,e*1.04,e*der,0,0],[B+.015,e,e*der,0,0],
    [B+.053,e*1.04,e*der*1.024,0,0],[y-.014,w*.81,w*.616,0,0],
    [y+.04,w*.91,w*.674,0,.002],[O-.102,w,w*.716,0,.008],
    [O-.064,w*1.045,w*.682,0,.005],[O-.019,w*1.09,w*.574,0,-.008],
    [O+.023,w*.95,w*.49,0,-.011],[J.boyun[1]+.004,w*.48,w*.37,0,-.006],[J.boyun[1]+.018,w*.28,w*.25]];
  // Gövde ağırlıkları kemerden göğse doğru yumuşak geçiş yapar.
  const os=(z)=>z<y-.056?agir(0,1,sm(H,B+.04,z)):agir(1,2,sm(y-.056,y+.04,z));
  d.katman(j=>os(P[j][0]),(j,t)=>j<2?koyu:r,P,0,32,([x,h,z],j,t)=>{
    const f=max(0,cos(t)),q=abs(sin(t));
    if(a.kas && j>5)z+=f*(.024*sm(.08,.29,q)-.009*sm(.59,.78,q))*sm(5,8,j)*(1-sm(9,11,j));
    if(a.ince && j>5)z+=f*(.019*sm(5,7,j)*(1-sm(8,10,j)));
    return [x,h,z];
  });
  if(a.kas)for(const s of iki)for(let i=0;i<3;i++)d.yum(i>1?2:1,ten,[s*e*.268,B+.061+i*.053,e*.835+.006*i],[e*.28,.033,.022],0,[0,0,-s*.14],10);
  const ky=B-.049;
  d.kusak(0,koyu,ky,e*1.19,e*1.01,.099,0,0,null,0,24);
  for(const i of iki)d.kusak(0,metal,ky+i*.037,e*1.2,e*1.025,.011,34);
  for(const s of iki){
    d.kes(0,metal,[0,ky,s*e*1.015],.057,.052,.018,38,[0,s<0?Math.PI:0,0],8);
    d.kes(0,a.oz,[0,ky,s*(e*1.015+.014)],.032,.035,.015,60);
  }
  // Tokalar ve kemer köprüleri
  for(const s of iki)for(const z of iki)d.yum(0,ana,[e*.813*s,ky,z*e*.76],[.021,.051,.016],0,[0,s*z*.57,0],8);
  d.taille=ky;
}
function el(d,s,U,F,E,A){
  const {a,J,ad}=d,D=sagSol(J.dirsek,s),W=sagSol(J.bilek,s),S=sagSol(J.omuz,s);
  const kolR=(ad==='bogac'||ad==='koz'||ad==='haydut'||ad==='yanki')?a.ten:['poyraz','gumbur'].includes(ad)?a.acik:ad==='lal'||ad==='perde'?a.koyu:a.ana;
  const u=a.kol;
  const p=t=>t<1?nok(S,D,t):nok(D,W,t-1);
  const os=t=>t<.6?agir(2,U,sm(-.22,.15,t)):agir(U,F,sm(.82,1.15,t));
  const T=[-.235,-.105,.035,.18,.33,.45,.62,.78,.94,1.05,1.22,1.43,1.68,1.89,2.04];
  const R=[.33,1.05,1.33,1.36,1.21,1.14,1.07,.92,.72,.73,.91,.88,.74,.58,.5];
  d.yol(j=>os(T[j]),kolR,T.map(p),R.map((r,i)=>r*u*(a.kabarik&&i>4&&i<9?1.16:1)),0,16,.94);
  // Parçalı kolçak, manşet ve dirsek bağı
  const halka=(t,h,r,c,par=0)=>d.yol(t<1?U:F,c,[p(t-h),p(t-h*.74),p(t+h*.74),p(t+h)],[r*.89,r,r,r*.89],par,16);
  const m=ad==='koz'||ad==='yanki'?a.metal:ad==='bogac'?a.acik:ad==='ayaz'?a.oz:a.koyu;
  halka(.741,.069,u*1.127,a.ana);
  halka(.736,.017,u*1.16,a.metal,37);
  d.yol(F,m,[1.20,1.25,1.49,1.82,1.93].map(p),[.88,1.073,.988,.8,.66].map(t=>t*u),0,16);
  for(const t of [1.29,1.82])halka(t,.039,u*(t>1.5?.857:1.093),a.metal,39);
  if(ad==='bogac'||ad==='zerre'||ad==='korsan')for(let i=0;i<4;i++)halka(1.38+i*.1,.033,u*(1.05-i*.05),i%2?m:a.ana);
  if(ad==='ayaz'||ad==='sureyya'||ad==='poyraz'||ad==='perde')halka(1.83,.116,u*1.03,a.acik);
  // Açık el ile silahın sapını kavrayan yumruk ayrı kemiklere bağlı.
  const axis=V(...W).sub(V(...D)).normalize(),z=V(0,0,1),h=V().crossVectors(axis,z).multiplyScalar(s);
  const f=a.el||1.01,loc=(x,y,v)=>V(...W).addScaledVector(axis,x*f).addScaledVector(z,y*f).addScaledVector(h,v*f).toArray();
  const mat=ad==='bogac'||ad==='gumbur'||ad==='haydut'?a.ten:ad==='ayaz'?a.oz:a.koyu;
  for(const k of [E,A]){
    const acikEl=k===A, L=[kap(k,loc(-.014,0,0),loc(.056,0,0),.032*f,.036*f)];
    for(let j=0;j<4;j++){
      const a0=(j-1.5)*.021, t=[.14,.161,.166,.147][j];
      const p0=loc(.038,a0,0),p1=loc(.085,a0*1.11,-.008);
      const p2=acikEl?loc(t-.024,a0*1.42,.001):loc(.099,a0,.024);
      const p3=acikEl?loc(t,a0*1.62,.01):loc(.069,a0,.043);
      L.push(kap(k,p0,p1,.017*f,.013*f),kap(k,p1,p2,.0128*f,.0113*f),kap(k,p2,p3,.0114*f,.0097*f));
    }
    L.push(kap(k,loc(.015,.026,.012),loc(.048,.044,.03),.018*f,.014*f),
      kap(k,loc(.048,.044,.03),acikEl?loc(.089,.065,.02):loc(.08,.017,.043),.014*f,.012*f));
    d.kat(mat,L,{h:.0069*f,k:.008,az:.32});
    if(mat!==a.ten)d.yum(k,a.metal,loc(.053,0,-.034),[.027*f,.008*f,.034*f],35,[0,0,-.62*s],8);
  }
}
function bacak(d,s,b,k,f){
  const {a,J,ad}=d, x=J.topuk[0]*s,y=J.topuk[1], u=a.but,w=a.bot;
  const P=sagSol(J.but,s),D=sagSol(J.diz,s),B=sagSol(J.topuk,s);
  const p=t=>t<1?nok(P,D,t):nok(D,B,t-1), r=a.genis||0;
  const ts=[-.141,-.075,.02,.18,.36,.53,.75,.88,.98,1.1,1.24,1.48,1.76,1.96,2.055];
  const rs=[.51,.93,1.05,1.1,1.05,.99,.88,.79,.69,.665,.668,.632,.515,.449,.414];
  const pant=ad==='hurda'?a.ana:ad==='bogac'?0x2a2024:a.koyu;
  d.yol(j=>ts[j]<.55?agir(0,b,sm(-.136,.19,ts[j])):agir(b,k,sm(.84,1.11,ts[j])),
    pant,ts.map(p),rs.map((q,j)=>u*q*(1+r*sm(1,6,j)*(1-sm(6,9,j)))),0,18,1.13);
  if(r>.18)d.yol(b,a.ana,[.67,.71,.748].map(p),[.959,.949,.889].map(x=>x*u*(1+r)),0,16,1.12);
  const deri=ad==='ayaz'?a.oz:ad==='koz'?a.ana:ad==='mercan'?0x43283a:ad==='bogac'?0x3b2a24:a.koyu;
  const t=ad==='bogac'?1.57:ad==='lal'||ad==='mercan'?1.08:1.26;
  const ray=(.077+(a.bot-1)*.065)*(ad==='hurda'?1.09:1);
  d.yol(k,deri,[t,t+.032,t+.23,1.85,2.02].map(p),[1,1.08,1,.747,.77].map(v=>v*ray),0,15,1.14);
  d.yol(k,a.metal,[t+.049,t+.093].map(p),[1.11*ray,ray*1.1],36,16,1.14);
  if(ad!=='bogac'){
    const m=p(t+.183);
    d.kes(k,a.ana,[m[0],m[1],m[2]+ray*1.07],ray*.56,ray*.94,.014,14,null,6);
    d.kes(k,a.metal,[m[0],m[1],m[2]+ray*1.16],ray*.21,ray*.43,.011,46);
  }
  // Birleşik çizme, topuk, taban ve burun
  const tab=ad==='ayaz'?.029:.005, cx=x+s*.011*w;
  const q=(y,b,z,h)=>[y,b*w,h*w,cx,z*w,.67];
  d.katman(f,deri,[q(tab+.013,.064,.045,.133),q(tab+.038,.067,.047,.134),
    q(tab+.071,.061,.033,.117),q(y+.013,.055,.008,.078),q(y+.068,.05,-.008,.056)],0,16);
  d.katman(f,ad==='ayaz'?a.acik:0x181727,[q(tab,.058,.043,.13),q(tab+.011,.069,.045,.139),q(tab+.027,.067,.045,.139)],0,14);
  d.yum(f,ad==='bogac'?a.koyu:a.metal,[cx,tab+.049,.124*w],[.066*w,.03,.059*w],30,null,10);
  if(ad==='ayaz')d.kup(f,a.metal,[cx,.018,.05],[.014,.036,.305],50,null,.006);
}
export function base(ad){
  const d=new Atolye(ad,kalip[ad]);
  if(!d.a.mekanik){
    yuz(d);govde(d);
    for(const s of iki){
      const b=s<0?5:8;
      el(d,s,b,b+1,b+2,s<0?17:18);bacak(d,s,b+6,b+7,b+8);
    }
  }
  return d;
}
