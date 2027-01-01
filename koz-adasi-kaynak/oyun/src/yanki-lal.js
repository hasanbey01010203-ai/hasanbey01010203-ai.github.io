import { V, rs, PI2, GENIS, ON, dn, eg } from './yd.js';

const gard = { ...dn(-22,4), ...GENIS, k:[0,-.09,0], Rk:[-.43,-.04,.8,.69], Lk:[.24,.05,.95,.88], yR:1, yL:0 };
const bicak = { ...dn(46,3), ...ON, k:[0,-.08,0], Rk:[-.68,-.45,.7,.94], Lk:[.6,.27,-.25,.78], eR:[-36,12,-44], yR:1, yL:0 };
const pirilti = (renk,tip) => (d,dt,f) => {
  if (Math.random() > dt*10*f.ek) return;
  const a=rs(PI2), x=Math.sin(a), z=Math.cos(a);
  f.toz.at(d.p.clone().add(V(x*.63,rs(.02,.88),z*.63)), V(-z*1.6,rs(1.4,3.2),x*1.6),
    {tip,s:.14,t:.72,r:renk,don:6,g:-.65,dr:1.7});
};
export const bicimler = {
  yanki: {
    tz:'yumruk', olc:1.115, desen:[2,7,0x5cffee], sac:['0a6576','7ef9ec',2],
    boya:{'14293c':['081531'],'087e82':['126897',26],e5a453:['ffd682',80],'49f6d9':['92ffef',182],'192034':['11334c']},
    yuz:{iris:['#036675','#37eddb','#cffff7'],kas:'#0d3949'},dur:gard,
    parca(b){
      const z=-.335,y=1.536;
      // İki halkadaki akort taşları birbirine ters yönde döner.
      for(const s of [-1,1]){
        const r=s>0?.59:.48;
        b.bag(2,[0,y,z],[0,.48*s,0,.02]).halka([0,y,z],r,.016,s>0?'ffd271':'26becc',{kod:98});
        for(let i=0;i<8;i++){
          const a=i*PI2/8, x=Math.sin(a), c=Math.cos(a);
          b.kristal([x*r,y+c*r,z],[x,c,0],s>0?.115:.066,.036,'1ca99c',{ust:'b9fff1',kod:110});
        }
        b.bag(s<0?6:9,[s*.516,1.28,-.01]).kristal([s*.545,1.272,-.065],[-s,.92,-.55],.27,.078,'345468',{ust:'70fdf0',ustK:109});
      }
    },
    patla(d,f){for(const r of [2,4,6])f.dalga(d.p,r,1.3,0x65fff1,0xe7a14b,.16+r*.084);},
    her:pirilti(0x58ffea,1)
  },
  lal:{
    tz:'tekme', olc:1.075, desen:[3,6,0xff76b8],sac:['ce386a','ffd4eb',2],
    boya:{'281e42':['241630'],a21949:['d31f65',16],cac8f6:['ffda91',46],ff5b86:['ffcce5',184],e8e8ff:['ffe0f1']},
    yuz:{iris:['#791453','#ff4a96','#fff0b1'],kas:'#772351'},dur:bicak,
    parca(b){
      for(const s of [-1,1]){
        for(let i=0;i<5;i++){
          const a=.48+i*.49;
          b.bag(2,[s*.11,1.374,-.116],[0,0,s*(.046+i*.012),.024]);
          const v=[s*Math.sin(a),Math.cos(a),-.48];
          b.kristal([s*.13,1.36,-.176],v,1.115-i*.085,.107,'71143b',{n:4,ust:'ff5c91',ustK:98});
          b.kristal([s*.125,1.38,-.115],v,.72-i*.056,.047,'f7b169',{n:4,ust:'fff4c6',ustK:90});
        }
        for(let i=0;i<3;i++)b.bag(4,[0,1.69,0]).kristal([s*(.042+i*.037),1.72,.097-i*.051],[s*(.12+i*.23),1,-.25],.16+i*.022,.032,'ea904c',{ust:'ffe8ad',kod:82});
      }
    },
    patla(d,f){f.sac(42,d.gogus(),{tip:3,h:13,yu:6,s:.21,t:1.42,r:[0xff4983,0xffecd1,0xd41d5a],don:12,g:-7,dr:2});},
    her:pirilti(0xff91b7,3)
  }
};

export function sahneler(akis,ell,isr){
  const bas=(a,b)=>d=>isr(d,3.8,a,b);
  return {
    yanki:{el:'iki',K:akis([
      [.27,{...dn(-42,13),...ON,k:[0,-.18,0],Rk:[-.8,.1,-.3,.96],Lk:[.2,.2,1,.85]},'o'],
      [.54,{...eg(6),...GENIS,Rk:[.23,.2,1,.68],Lk:[-.23,.2,1,.68],yR:0,yL:0},'x',2.6]],
      {...ell(-1),Rk:[.28,.21,1,.76],Lk:[-.28,.21,1,.76]},
      {yum:{yR:1,yL:1},a:{Rk:[-1,.14,.2,1],Lk:[1,.14,.2,1]},son:gard}),
      an:[[.02,bas(0x65ffef,0x0c6581)],[.54,d=>{d.oy.fx.halka(d.p,3,0x57eede,0x2665ae);d.oy.ses('blok',d.p,1);}],
        ...[.84,1.2,1.91].map((t,i)=>[t,d=>d.oy.fx.kure(d.gogus(),.74+i*.36,0x5bffec,0x137b94,.39)])]},
    lal:{el:'elSol',K:akis([
      [.25,{...dn(78,18),...GENIS,k:[0,-.22,0],Rk:[-.94,-.6,-.21,1],Lk:[-.17,.19,.64,.76]},'o'],
      [.52,{...dn(-46,-9,12),...ON,Rk:[.35,.86,.52,1],Lk:[.72,-.32,.15,1]},'x',2.2]],
      ell(1),{el:{Lk:[-.08,.28,1,.9]},k:{Rk:[.84,.24,.48,.74]},a:{yR:1,Lk:[.63,1,.2,1]},son:bicak}),
      an:[[.02,bas(0xff6790,0x7d1746)],[.51,d=>d.oy.fx.kesik(d.gogus(),d.yon,1.2,2.7,0xffced6,0xfa225e)],
        [.9,d=>d.oy.fx.kiv(d.el('elSol'),12,0xff668e,3)],
        [1.82,d=>{for(let i=0;i<6;i++){const a=i*PI2/6;d.oy.fx.sutun(d.p.clone().add(V(Math.sin(a)*1.6,0,Math.cos(a)*1.6)),.17,3.4,0xffd296,0xb10c4e,.72);}}]]}
  };
}
