// Görev kadrosu. İki insan, bir eklemli ahşap kukla ve bağımsız kaya dilimleri.
import {kur} from './dov.mjs';
import {base} from './kalip.mjs';
import {iki,tau,nok} from './yontu.mjs';
const {sin,cos}=Math;
const kaydir=([x,y,z],u,v,w)=>[x+u,y+v,z+w];
function mekanizma(ad){
  const d=base(ad),{Y:y,O:o,B:b,H:h,a,r}=d;
  const {ana,koyu,metal,acik,oz}=a, tas=ad==='bekci';
  const civata=(k,c,p,u)=>d.yum(k,c,p,[u,u,u],18,null,10);
  const kaya=(k,p,w,h,z,c=ana,t=.23)=>d.katman(k,c,
    [[-.5,.68],[-.31,1],[.26,.98],[.5,.69]].map(([v,m])=>[p[1]+v*h,w*m,z*m,p[0],p[2],t]),8,12);
  const dik=(k,c,x,y,z,u,v,w,m)=>d.kusak(k,c,y,u,v,w,m,z,null,x,16);
  // Koyu iç milin üstüne bağımsız parçalar oturur. Kafa kendi boyun ekseninden döner.
  d.cubuk(1,koyu,[0,h-.062,0],[0,b+.16,0],a.bel*.74);
  d.cubuk(2,koyu,[0,b+.07,0],[0,o+.064,0],a.bel*.79);
  d.cubuk(3,koyu,[0,o-.035,0],[0,y+.077,0],a.bel*.49);
  if(tas){
    kaya(0,[0,h-.011,0],.219,.222,.169);
    for(let i=0;i<3;i++){
      const t=b+.025+i*.096;
      kaya(i?2:1,[0,t,0],.181+.021*i,.103,.159+i*.009,i===1?metal:ana);
      d.kes(i?2:1,oz,[0,t,.161+i*.009],.05,.014,.012,109);
    }
    kaya(2,[0,o-.133,0],.301,.33,.223);
    for(const s of iki){
      const p=[0,o-.145,.23*s];
      d.kes(2,koyu,p,.152,.153,.03,18);
      d.kes(2,metal,[0,p[1],s*.247],.118,.13,.022,35);
      d.kes(2,koyu,[0,p[1],s*.263],.088,.102,.015,34);
      d.kes(2,oz,[0,p[1],s*.276],.061,.081,.023,156);
      d.kes(2,acik,[s*.188,o-.104,.206],.054,.127,.047,13,[0,0,-s*.76]);
    }
    kaya(4,[0,y+.117,.001],.158,.306,.152);
    kaya(4,[0,y+.123,.13],.127,.155,.046,koyu);
    kaya(4,[0,y+.018,.12],.091,.088,.059,metal);
    d.kes(4,oz,[0,y+.116,.182],.105,.032,.019,147);
    d.kes(4,0xfdfce8,[0,y+.116,.195],.012,.027,.01,148);
    for(const s of iki){
      d.kup(4,acik,[s*.071,y+.171,.166],[.149,.044,.072],7,[0,0,s*.23]);
      d.yol(4,metal,[[s*.103,y+.209,.026],[s*.145,y+.248,-.011],[s*.181,y+.331,-.041]],[.06,.047,.002],24,6);
    }
    d.kes(4,oz,[0,y+.222,.16],.031,.047,.016,91);
  }else{
    for(const [k,t,x,z,u] of [[0,h,.154,.118,.135],[1,b,.106,.092,.114],[2,o-.126,.18,.128,.309],[4,y+.12,.122,.112,.234]]){
      dik(k,ana,0,t,0,x,z,u,0);
      for(const s of iki)dik(k,metal,0,t+s*(u*.5-.02),0,x*1.01,z*1.025,.031,22);
      if(k===2)for(let i=0;i<13;i++){
        const t=tau*i/13;
        d.cubuk(2,metal,[sin(t)*x,o-.25,cos(t)*z],[sin(t)*x,o,cos(t)*z],.0035,0,5);
      }
    }
    for (const s of iki){
      const p=[0,o-.132,s*.128];
      d.yum(2,acik,p,[.123,.123,.022]);
      for(const rr of [.036,.093])d.cember(2,oz,kaydir(p,0,0,s*(rr>.08?.013:.023)),rr,.011,0);
      civata(4,koyu,[s*.044,y+.118,.1],.019);
      d.kup(4,koyu,[s*.046,y+.161,.104],[.063,.014,.017],0,[0,0,.31*s],.002);
      d.cubuk(4,metal,[s*.116,y+.104,0],[s*.141,y+.104,0],.036,22);
      d.kes(4,oz,[s*.074,y+.092,.092],.02,.011,.01,0,[0,s*.53,0]);
    }
    d.tel(4,koyu,[[-.036,y+.069,.109],[0,y+.062,.115],[.036,y+.069,.109]],.005);
    dik(4,oz,0,y+.206,0,.129,.12,.053,1);
    d.kes(4,acik,[0,y+.205,.123],.024,.024,.01);
    d.yol(4,oz,[[0,y+.21,0],[0,y+.29,0],[.047,y+.326,0],[.089,y+.299,0]],[.028,.05,.035,.001],0,10,.43);
    d.sallan(4,[.095,y+.21,-.06],[.41,-.46,-.78],.314,.036,oz);
  }
  for(const s of iki){
    const k=s<0?5:8,f=k+8;
    for(const j of [k,k+1,k+6,k+7]){
      const p=r[j],q=r[j+1],c=t=>nok(p,q,t),u=(j<11?a.kol:a.but)*(j===k+1?1.27:1);
      civata(j,koyu,p,u*.93);
      d.cubuk(j,koyu,p,q,u*.57);
      if(tas){
        d.yol(j,ana,[.079,.203,.46,.786,.938].map(c),[.83,1.11,1.22,1.11,.78].map(x=>u*x),4,8);
        for(const t of [.235,.771])d.cubuk(j,metal,c(t-.06),c(t+.06),u*1.24,18,8);
        if(j===k){
          kaya(j,kaydir(p,s*.041,.012,0),.178,.262,.211);
          for(const v of [-1,0,1])d.kes(j,acik,kaydir(p,s*(.08+v*.064),.102-v*.045,-.026),.075,.135,.136,12,[0,0,-s*(.34+v*.27)]);
        }
        d.kes(j,oz,kaydir(c(.5),0,0,u*1.199),u*.43,u*.64,.012,108,[0,0,j<11?s*.98:0]);
      }else{
        d.yol(j,acik,[.125,.193,.74,.881].map(c),[.82,1,.96,.81].map(x=>u*x),0,14);
        for(const t of [.212,.758])d.cubuk(j,metal,c(t-.058),c(t+.058),u*1.054,21);
        d.cubuk(j,acik,kaydir(p,0,0,-u),kaydir(p,0,0,u),u*.606,0);
        d.cubuk(j,koyu,kaydir(p,0,0,u),kaydir(p,0,0,u*1.054),u*.23,22,6);
      }
    }
    for(const j of [k+2,s<0?17:18]){
      const p=r[j],open=j>16,u=tas?1.72:1;
      d.kup(j,tas?koyu:ana,kaydir(p,s*.039*u,-.021*u,0),[.132*u,.112*u,.136*u],6,[0,0,-.62*s],.027);
      for(let i=-1;i<2;i++)d.kup(j,tas?ana:acik,kaydir(p,s*(open?.125:.097)*u,-(open?.087:.054)*u,i*.045*u),
        [(open?.111:.066)*u,.064*u,.043*u],5,[0,0,-.64*s],.012);
    }
    const x=r[f][0],w=tas?.135:.079;
    kaya(f,[x,.072,.047],w,.143,w*1.37,ana,.36);
    dik(f,koyu,x,.019,.047,w*1.05,w*1.45,.038,9);
    dik(f,metal,x,.113,0,w*.89,w*.94,.055,26);
  }
  return d.bitir();
}
export const DUS={haydut:()=>kur('haydut'),korsan:()=>kur('korsan'),
  kukla:()=>mekanizma('kukla'),bekci:()=>mekanizma('bekci')};
