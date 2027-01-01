import { iki,tau,renk,agir,nok,cl,sm,lp } from './yontu.mjs';
const {sin,cos,PI,abs,max,min}=Math;
const dik=[PI/2,0,0];
// Ceket kesitleri, ön ve arka dikişler aynı yüzey tanımını kullanır.
function kal(d){
  const {B,O,J,a}=d,w=a.en,e=a.bel;
  let k=a.kas?.036:a.ince?.031:.023;
  const t=J.gogus[1];
  const profil=[[B-.015,e*1.08,e+.006],[B+.035,e*1.15,e+.012],[t-.01,w*.891,w*.693],
    [t+.041,w*.968,w*.697+k],[O-.095,w*1.082,w*.743+k],
    [O-.047,w*1.139,w*.689+k],[O+.002,w*1.142,w*.612+.018],[O+.043,w*.885,w*.535+.009],[O+.059,w*.55,w*.446]];
  const os=y=>y<t?agir(1,2,sm(B+.025,t,y)):2;
  function sur(u,v,ek=0){
    const b=min(u,1)*8,i=min(7,b|0);
    const [y,x,z]=nok(profil[i],profil[i+1],b-i);
    const p=sin(v),q=cos(v);
    return [(x+ek)*p,y,(z+ek)*q-.011*sm(.3,.78,u)];
  }
  function panel(c,sol,sag,par=0,ek=0,alt=0,ust=1){
    // Dik dikişli dış yüz. Açılan ön kenarlara birer ince biye eklenir.
    const v=d.adet(24,13),p=[],ix=[],wt=[],m=16;
    for(let i=0;i<=m;i++){
      const t=lp(alt,ust,i/m),a=typeof sol==='function'?sol(t):sol,b=typeof sag==='function'?sag(t):sag;
      for(let j=0;j<=v;j++){
        const h=sur(t,lp(a,b,j/v),ek);
        p.push(...h);wt.push(os(h[1]));
        const k=i*(v+1)+j;if(j<v&&i<m)ix.push(k,k+1,k+v+1,k+1,k+v+2,k+v+1);
      }
    }
    d.ag(p,ix,c,i=>wt[i],par);
  }
  function diki(c,f,w=.006,par=0,alt=0,ust=1,ek=.003){
    const L=Array.from({length:17},(_,i)=>{const t=lp(alt,ust,i/16);return sur(t,typeof f==='function'?f(t):f,ek);});
    d.yol(i=>os(L[i][1]),c,L,w,par,6);
  }
  return {sur,panel,diki};
}
function yaka(d,c,w,h,eg=0,kenar=d.a.metal){
  const Y=d.J.boyun[1];
  const bol=(p,i,t)=>[p[0],p[1]-eg*cos(t)+.009*sin(3*t+i*.27),p[2]];
  d.katman(2,c,[[Y-h*.57,w*1.13,w*1.04],[Y-h*.21,w*1.18,w*1.09],[Y+h*.13,w*1.08,w],[Y+h*.44,w*.91,w*.94],[Y+h*.49,w*.7,w*.67]],0,24,bol);
  d.kusak(2,kenar,Y+h*.315,w,w*1.02,.014,28,0,bol);
}
function etek(d,c,kenar,L,gen,acik=.38,arka=0){
  const {a,taille:y}=d;
  const n=d.adet(28,16),p=[],ix=[],col=[];
  // Önü kesik, içi astarlı eklenti. Uzun kanatlar arkada serbest sallanır.
  const N=7,genis=max(a.bel*1.16,d.J.but[0]+a.but*.68);
  for(let j=0;j<=N;j++){
    const k=[0,.24,.51,.76,.836,.86,.958,1][j];
    for(let i=0;i<=n;i++){
      const t=lp(acik*(k+.055),tau-acik*(k+.055),i/n),v=cos(t),s=sin(t);
      const r=genis+(gen-genis)*k**.71+.009*sin(14*t)*k;
      p.push(s*r,y-.019-L*k*(1-arka*v)+.022*k*cos(8*t),r*v*.822-.052*k);
      col.push((i===0||i===n||j===4||j===5||j===7)?kenar:c);
      let a0=j*(n+1)+i;
      if(i<n&&j<N)ix.push(a0,a0+n+1,a0+1,a0+1,a0+n+1,a0+n+2);
    }
  }
  d.ag(p,ix,i=>col[i],0);
  const rev=[];for(let i=0;i<ix.length;i+=3)rev.push(ix[i],ix[i+2],ix[i+1]);
  d.ag(p.map((v,i)=>i%3===1?v:v*.986),rev,d.a.koyu,0);
}
function omuz(d,s,c,dis,w=1,kat=2){
  const {J,a,O}=d, k=s===1?8:5, u=a.kol*1.55*w;
  // Örtüşen pul zırh, omuzdan kol boyunca genişler
  for(let i=0;i<kat;i++){
    const y=O-u*(i*.37+.052),x=s*(J.omuz[0]+u*(.17+i*.36)), b=u*(1-i*.094);
    const cevir=([v,h,z])=>[v,h-s*(v-x)*.31,z];
    d.katman(k,c,[[y-b*.32,b*1.03,b*1.1,x,-.01,.76],[y,b,b*1.06,x,-.01,.76],[y+b*.48,b*.91,b*.98,x,-.01,.8],[y+b*.743,b*.52,b*.63,x,-.01],[y+b*.79,b*.31,b*.45,x,-.01]],16,16,cevir);
    d.kusak(k,dis,y-b*.275,b*1.066,b*1.138,.022,38,-.01,cevir,x,18);
    for(const z of iki)d.kes(k,dis,[x,y+.018,z*b*1.04-.01],b*.25,b*.31,.015,39,[0,0,-s*.32],6);
  }
}
function kuyruk(d,c,k,uz,ac,gen,y=d.taille,bag=0){
  const z=bag===0?-.102:-.115;
  for(const s of iki)d.sallan(bag,[s*d.a.bel*.68,y,z],[s*ac,-1,-.47],uz*(s===1?1:.86),
    t=>gen*(.82+.15*sin(t*PI)+.32*t-.42*sm(.9,1,t)),t=>t>.9||abs(t-.78)<.031?k:c,{n:6,yan:[1,0,s*.45],sert:.24});
}
function rozet(d,k,p,r,c,m,ic=8){
  const don=p[2]<0?[0,PI,0]:null,s=p[2]<0?-1:1;
  d.yum(k,c,p,[r,r,r*.232],29,null,12);
  d.cember(k,m,[p[0],p[1],p[2]+r*.129*s],r*.84,r*.069,37,null,20);
  d.kes(k,m,[p[0],p[1],p[2]+r*.236*s],r*.635,r*.69,r*.17,49,don,ic,.48);
}
export function giydir(d){
  const {ad,a,J,O,H,B,taille:y}=d,{ana,koyu,acik,oz,metal,en:w,bel:e}=a;
  const {panel,diki,sur}=kal(d);
  const pas=(f,j=0)=>{const p=sur(.503,f,.004+j);p[1]=O-.094;return p;};
  const capraz=(c,u,v,g=.19,r=metal)=>{
    const f=t=>lp(u,v,t);
    panel(c,t=>f(t)-g,t=>f(t)+g,0,.001);
    for(const s of iki)diki(r,t=>f(t)+s*g,.0055,34);
  };
  const ceket=(c,b,h=.46)=>{
    const ac=t=>h*(.61+.37*sin(PI*t)+.57*t);
    panel(c,ac,t=>tau-ac(t));
    for(const s of iki)diki(b,t=>ac(t)*s,.011,34);
  };
  const dugmeler=(n,s,q,h=.43)=>{
    for(let i=0;i<n;i++){
      let t=.16+i*.46/(n-1);d.yum(t>.2?2:1,q,sur(t,s*h,.006),[.012,.012,.009],38,null,7);
    }
  };
  // Omuzlar arasındaki işaretler kamera oyuncunun arkasındayken de okunur.
  const yS=O-.112,zS=ad==='zerre'?-w*.747:sur(.50,PI,.005)[2];
  if(ad==='bogac'){
    rozet(d,2,[0,yS,zS],.097,koyu,metal,10);
    for(const s of iki)d.tel(2,acik,[[0,yS-.022,zS-.029],[s*.05,yS-.029,zS-.028],[s*.088,yS+.026,zS],[s*.097,yS+.078,zS+.023]],t=>.014*(1-t*.9),0);
  }else if(ad==='poyraz'){
    for(const s of iki)for(let j=0;j<3;j++)d.kes(2,j===1?metal:acik,[s*(.047-j*.007),yS-.016-j*.029,zS-.008],.016,.078,.009,26,[0,0,-s*(.99-j*.16)]);
    d.kes(2,koyu,[0,yS-.051,zS-.017],.022,.036,.009);
  }else if(ad==='mercan'){
    d.cubuk(2,koyu,[0,yS+.05,zS],[0,yS-.102,zS],.012,24);
    d.cubuk(2,koyu,[-.043,yS+.016,zS],[.043,yS+.016,zS],.011,24);
    d.cember(2,koyu,[0,yS+.062,zS],.021,.009);
    for(const s of iki)d.tel(2,koyu,[[0,yS-.093,zS],[s*.05,yS-.077,zS],[s*.077,yS-.037,zS+.009]],.011,18);
  }else if(ad==='ayaz')rozet(d,2,[0,yS,zS],.069,ana,metal,12);
  else if(ad==='zerre'){
    for(const s of iki)d.kes(2,acik,[0,yS-.036+s*.054,zS],.06,.073,.014,8,[0,0,s<0?PI:0],3);
    d.cember(2,metal,[0,yS-.031,zS],.087,.007,33);
  }
  switch(ad){
    case 'bogac':{
      // Pehlivanın çapraz kuşağı, bakır bileklikleri ve aslan pençesi tokası
      capraz(ana,-.85,1.09,.256);
      panel(ana,2.9,4.03);
      rozet(d,2,pas(.226),.063,oz,metal,12);
      omuz(d,1,0x3b2a24,metal,1.05,2);
      for(let i=0;i<7;i++){
        const t=i/6*PI;
        d.yum(8,acik,[J.omuz[0]+.055+.075*sin(t),O+.067,.119*cos(t)-.017],[.064,.057,.041],0,null,8);
      }
      d.kusak(0,ana,y-.045,e*1.37,e*1.08,.082,0,0,([x,h,z])=>[x,h-x*.18,z]);
      d.sallan(0,[-.151,y,-.092],[-.53,-1,-.27],.452,.073,t=>t>.82?metal:ana);
      for(const s of iki){
        const k=s<0?11:14;
        for(let i=0;i<2;i++)d.yol(k,i?metal:ana,[.167,.197,.255,.48,.69].map((t,j)=>[s*(J.but[0]+.12+.016*sin(j)+i*.007),H-t*.61,.01+i*.012]),i?.004:.012,15,7);
      }
      break;
    }
    case 'poyraz':{
      ceket(ana,metal,.57);
      yaka(d,oz,.102,.096,.03,acik);
      etek(d,oz,acik,.227,.242,.57,.27);
      kuyruk(d,ana,metal,.68,.33,.069);
      for(const s of iki){
        omuz(d,s,acik,metal,.99,1);
        for(let j=0;j<3;j++){
          d.kes(s<0?5:8,j%2?ana:acik,[s*(J.omuz[0]+.043+.03*j),O+.034-j*.023,-.032],.029,.122-j*.011,.045,10,[.1,0,-s*(.72+j*.32)]);
        }
        diki(acik,t=>s*(.37+.55*t),.013,0);
      }
      rozet(d,2,pas(0),.042,ana,metal);break;
    }
    case 'koz':{
      panel(ana,-.85,.85,0,.002,0,.68);
      panel(koyu,1.93,4.34);
      for(const s of iki){
        diki(0x6f4633,t=>s*(.78-.34*sin(PI*t)),.024);
        diki(metal,t=>s*(.79-.34*sin(PI*t)),.006,33,.1,.92,.026);
        dugmeler(4,s,metal,.66);
      }
      omuz(d,-1,koyu,acik,1,3);omuz(d,1,0x474a56,metal,.8,1);
      rozet(d,2,pas(0,.013),.071,0x292433,oz,8);
      for(let i=-1;i<=1;i++)d.kup(2,oz,[i*.054,O-.107,zS-.027],[.023,.124-.03*abs(i),.017],145,[0,0,-.26],0);
      d.kup(2,koyu,[0,O-.1,zS+.01],[.23,.195,.066],28);
      etek(d,0x6f4633,metal,.276,.245,.13,-.19);
      for(const s of iki)d.kup(0,0x50372d,[s*.187,y-.052,0],[.065,.119,.111],0,[0,0,s*.16]);
      break;
    }
    case 'ayaz':{
      panel(ana,0,tau);
      capraz(acik,-1.19,1.16,.125,metal);
      for(const s of iki)omuz(d,s,ana,acik,1.02,1);
      etek(d,acik,ana,.157,.217,.14,.22);
      yaka(d,oz,.124,.114,.014,0xb0243e);
      for(const s of iki)d.sallan(2,[s*.034,O+.046,-.117],[s*.5,-.19,-1],s<0?.82:.56,.058,t=>t>.74&&t<.82?acik:oz,{n:7,agir:.39,hafif:1.65});
      rozet(d,2,pas(.12),.045,ana,metal,12);break;
    }
    case 'gumbur':{
      ceket(ana,metal,.467);yaka(d,oz,.122,.067,.022);
      for(const s of iki){dugmeler(5,s,metal,.74);omuz(d,s,ana,metal,.91,1);}
      capraz(koyu,.79,-.871,.091);
      etek(d,ana,metal,.189,.293,.93,.12);
      // Davul iki yüzü, gergi kordonları ve bakır kenarlarıyla gövdeye asılı.
      const drum=(x,r,c,m)=>d.cubuk(1,c,[x,y+.048,.338],[x+m,y+.048,.338],r,c===metal?38:0,22);
      drum(-.206,.174,oz,.412);
      for(const s of iki){drum(.202*s,.191,metal,.025*s);drum(.226*s,.164,acik,.007*s);drum(.233*s,.066,ana,.006*s);}
      for(let i=0;i<14;i++){
        const pt=j=>[(j%2?.196:-.196),y+.048+sin(j*tau/14)*.184,.338+cos(j*tau/14)*.184];
        d.cubuk(1,acik,pt(i),pt(i+1),.006,0,6);
      }
      rozet(d,2,sur(.598,PI,.01),.097,oz,metal,16);break;
    }
    case 'mercan':{
      ceket(ana,koyu,.515);
      for(const s of iki){
        omuz(d,s,koyu,metal,.93,1);dugmeler(4,s,koyu,.812);
        for(let j=0;j<5;j++)d.cubuk(s===1?8:5,metal,[s*.205,O-.007,.042-j*.025],[s*.231,O-.076,.043-j*.025],.007,41);
        diki(acik,t=>s*(.45+.47*t),.01);
      }
      yaka(d,koyu,.103,.087,.057,metal);etek(d,ana,metal,.278,.238,.861,.56);
      kuyruk(d,ana,koyu,.559,.31,.104);rozet(d,2,pas(.07),.041,koyu,oz);
      for(let j=0;j<3;j++)d.yum(2,koyu,[0,O-.147+j*.045,.126],[.084,.012,.02],0,null,10);
      break;
    }
    case 'hurda':{
      panel(ana,-1.13,1.13,0,.004,0,.55);
      for(const s of iki){
        diki(ana,t=>s*(.47+t*.31),.024);
        d.kup(2,metal,sur(.52,s*.61,.021),[.043,.052,.023],46,[0,s*.53,0],.004);
        const x=s*.121;
        d.cubuk(2,koyu,[x,O-.291,-.163],[x,O-.071,-.163],.069,32,14);
        d.cubuk(2,oz,[x,O-.075,-.163],[x,O+.019,-.163],[.071,.018],13,14);
        d.cubuk(2,metal,[x,O-.223,-.163],[x,O-.194,-.163],.074,40,14);
        d.cubuk(2,acik,[x,O-.29,-.163],[x,O-.347,-.163],[.041,.069],28,14);
      }
      d.kup(2,ana,[0,O-.112,-.122],[.266,.273,.126],0,null,.021);
      rozet(d,2,[0,O-.118,-.196],.067,koyu,metal,16);
      omuz(d,-1,oz,acik,1.17,1);
      d.kup(1,0xb8541a,[0,B+.084,.127],[.135,.101,.032],0);
      d.kup(1,metal,[0,B+.091,.145],[.032,.039,.015],34);
      break;
    }
    case 'perde':{
      ceket(ana,oz,.34);
      for(const s of iki){
        diki(metal,t=>s*(.25+t*.88),.007,41);
        omuz(d,s,koyu,oz,1.02,2);
      }
      for(let j=0;j<4;j++)d.kes(j?2:1,j===2?oz:metal,sur(.18+j*.141,0,.01),.017,.028,.01,42);
      yaka(d,koyu,.122,.159,.092,oz);
      etek(d,koyu,oz,.371,.212,.62,.52);
      kuyruk(d,koyu,oz,.888,.206,.091);
      d.kes(2,acik,sur(.64,PI,.015),.078,.104,.023,15);
      d.kes(2,oz,sur(.64,PI,.034),.03,.062,.016,55);
      break;
    }
    case 'zerre':{
      capraz(acik,.96,-.91,.25);
      yaka(d,ana,.128,.145,.048,metal);
      etek(d,ana,acik,.314,.244,.91,.321);
      omuz(d,1,metal,koyu,1,3);
      rozet(d,2,pas(.18,.01),.053,koyu,oz);
      kuyruk(d,acik,metal,.833,.34,.073);
      d.sallan(0,[.019,y-.018,.142],[.12,-1,.33],.52,.081,t=>t>.83?metal:acik,{n:5,sert:.31});
      break;
    }
    case 'sureyya':{
      ceket(ana,metal,.427);yaka(d,koyu,.099,.077,.022,metal);
      etek(d,ana,metal,.37,.269,.26,.45);kuyruk(d,ana,oz,.79,.29,.141);
      for(const s of iki){
        diki(oz,t=>s*(.84-.42*sin(t*PI)),.011);
        d.yum(s<0?5:8,acik,[s*.17,O-.025,0],[.09,.106,.086],0,[0,0,.4*s]);
        d.kes(s<0?5:8,metal,[s*.18,O-.021,.083],.041,.046,.015,46,null,8,.48);
      }
      rozet(d,2,pas(0),.055,koyu,metal,8);
      d.kes(2,oz,pas(0,.021),.017,.03,.015,84);
      break;
    }
    case 'yanki':{
      capraz(koyu,-1.06,.72,.29);
      omuz(d,1,metal,koyu,1.17,2);
      rozet(d,2,pas(.09,.011),.063,koyu,oz);
      yaka(d,ana,.134,.157,.039,metal);
      etek(d,koyu,ana,.204,.223,.63,.25);
      kuyruk(d,ana,metal,.763,.43,.07);
      for(const s of iki){
        const k=s<0?6:9,t=nok(sagD(J.dirsek,s),sagD(J.bilek,s),.58);
        rozet(d,k,[t[0],t[1],.053],.055,koyu,oz,10);
      }
      rozet(d,2,[0,O-.095,-.157],.116,koyu,metal,12);
      d.cember(2,oz,[0,O-.095,-.193],.073,.006,98);
      break;
    }
    case 'lal':{
      panel(ana,0,tau,19);yaka(d,ana,.099,.105,.043,metal);
      for(const s of iki){
        diki(metal,t=>s*(.075+.94*t*t),.008,40);
        diki(koyu,t=>s*(.41+.84*t*t),.019);
        for(let j=0;j<3;j++)d.kes(s<0?5:8,j===1?metal:ana,[s*(.155+j*.018),O+.028-.026*j,-.006],.064,.118-j*.011,.109,29,[.12,0,-s*(.38+.49*j)]);
      }
      rozet(d,2,pas(0,.01),.048,koyu,oz,10);
      etek(d,ana,metal,.259,.216,.67,.52);
      kuyruk(d,koyu,oz,.79,.51,.092);
      d.kes(2,metal,[0,O-.112,-.162],.084,.127,.024,34);
      d.kes(2,oz,[0,O-.112,-.178],.045,.073,.018,90);break;
    }
    case 'haydut':capraz(koyu,-1,.81,.21);omuz(d,1,ana,metal,.95,1);etek(d,koyu,oz,.182,.249,.67);break;
    case 'korsan':ceket(ana,acik);yaka(d,oz,.101,.113,.011);for(const s of iki)dugmeler(3,s,metal,.74);etek(d,ana,metal,.266,.236,.83,.3);break;
  }
}
const sagD=([x,y,z],s)=>[s*x,y,z];
