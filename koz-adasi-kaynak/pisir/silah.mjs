// Tutma noktası yerel sıfır. Silahlar, animatörün iki ayrı görünürlük kanalını izler.
import {iki,tau} from './yontu.mjs';
import {ikili} from './ikili.mjs';
const {sin,cos,abs}=Math;
const celik=0x415268, krem=0xfff4d9, al=0xbe302e;
export function donat(d){
  const {ana,koyu,acik,metal,oz}=d.a;
  const elde=(k,f)=>d.esya(k,()=>f(k));
  const ikiz=f=>{for(const s of iki)elde(s<0?19:20,k=>f(k,s));};
  const sap=(k,a,b,r,c=koyu)=>{
    d.cubuk(k,c,[0,a,0],[0,b,0],r,9,12);
    for(const y of [a,b])d.kusak(k,metal,y,r*1.34,r*1.34,.027,43);
  };
  switch(d.ad){
  case 'poyraz':ikiz((k,s)=>{
    sap(k,-.083,.145,.018);
    for(let i=-4;i<=4;i++){
      const u=i*.262, R=[0,0,-u],p=(r,h=0)=>[sin(u)*r,cos(u)*r,h];
      const l=.382-.004*abs(i),v=i%2===0;
      d.levha(k,v?acik:ana,p(.234),[[0,-.178],[.047,.075],[.027,.122],[0,l-.205],[-.049,.101]],
        .008,0,R);
      d.cubuk(k,metal,p(.046,.008),p(l-.036,.009),.004,36,6);
      for(const h of iki)d.kes(k,v?ana:koyu,p(.31,h*.01),.022,.051,.004,12,R);
    }
    d.yum(k,metal,[0,.045,0],[.04,.04,.028],40);
    d.kes(k,oz,[0,.046,s*.028],.018,.024,.01,103);
  });break;
  case 'koz':elde(19,k=>{
    sap(k,-.248,.873,.027,0x713d2a);
    for(let i=0;i<8;i++)d.kusak(k,koyu,.14+i*.052,.03,.03,.034,7);
    d.katman(k,koyu,[[.52,.03],[.62,.051],[.695,.052],[.81,.118]],43,10);
    for(const [y,r] of [[.61,.054],[.65,.056],[.7,.065]])d.kusak(k,metal,y,r,r,.02,48);
    d.kup(k,0x2e2731,[0,.915,0],[.432,.302,.31],34,null,.048);
    for(const s of iki){
      d.kup(k,acik,[s*.208,.915,0],[.098,.345,.346],46,null,.027);
      d.kup(k,metal,[s*.166,.915,0],[.03,.346,.349],45);
      d.kup(k,oz,[s*.259,.915,0],[.014,.244,.24],96);
      d.cember(k,metal,[0,.915,s*.159],.108,.015,47);
      d.kes(k,oz,[0,.915,s*.164],.072,.114,.012,144,null,8,.43);
    }
  });break;
  case 'gumbur':ikiz((k,s)=>{
    sap(k,-.083,.3,s<0?.016:.011,0x865332);
    if(s<0){
      d.yum(k,krem,[0,.353,0],[.067,.079,.067],2);
      d.kusak(k,oz,.348,.069,.069,.025,14);
      d.kusak(k,metal,.377,.067,.067,.012,39);
    }else d.yol(k,metal,[[0,.295,0],[.01,.38,0],[.038,.445,0]],[.013,.01,.004],28);
  });break;
  case 'mercan':elde(19,k=>{
    sap(k,-.127,.741,.033,celik);
    d.cember(k,metal,[0,-.147,0],.052,.012,40);
    d.cubuk(k,celik,[-.177,.09,0],[.177,.09,0],.022,40);
    for(const s of iki){
      d.yum(k,metal,[s*.173,.09,0],[.034,.038,.034],40);
      d.yol(k,celik,[[0,.731,0],[s*.107,.711,0],[s*.218,.654,0],[s*.293,.574,0],[s*.312,.49,0]],
        [.058,.056,.048,.038,.02],40,9,.79);
      d.levha(k,celik,[s*.299,.524,0],[[s*.038,-.095],[s*.072,.056],[-s*.015,.048],[-s*.081,-.01]],.056,43,null,.014);
      d.kes(k,metal,[s*.309,.533,0],.021,.057,.081,42,[0,0,s*.36]);
      d.cember(k,metal,[0,.701,s*.055],.065,.012);
      d.kes(k,oz,[0,.701,s*.058],.034,.049,.015,81);
    }
    for(let i=0;i<7;i++)d.kusak(k,krem,.27+i*.021,.038,.038,.022,0,0,p=>[p[0],p[1]+p[0]*.315,p[2]]);
  });break;
  case 'hurda':elde(19,k=>{
    sap(k,-.04,.161,.048);
    const h=d.adet(116,48);
    d.yol(k,acik,Array.from({length:h+1},(_,i)=>[sin(tau*5*i/h)*.064,-.028+.162*i/h,cos(tau*5*i/h)*.064]),.011,43,8);
    d.kup(k,al,[0,.216,0],[.227,.191,.219],31,null,.032);
    d.kup(k,koyu,[0,.122,0],[.244,.055,.23],43,null,.014);
    for(let j=0;j<4;j++)d.kup(k,j%2?metal:ana,[(j-1.5)*.057,.3,0],[.055,.082,.174],39,null,.012);
    for(const s of iki){
      d.cember(k,metal,[0,.215,s*.108],.057,.012,40);
      d.kes(k,koyu,[0,.215,s*.115],.042,.042,.009,43,null,6);
      d.kup(k,acik,[0,.215,s*.126],[.054,.011,.007],35,[0,0,-.7],0);
    }
  });break;
  case 'perde':ikiz((k,s)=>{
    sap(k,-.095,.522,.01,0x70412b);
    d.cubuk(k,metal,[-.091,.46,0],[.091,.46,0],.011,41);
    d.kes(k,oz,[0,.516,0],.029,.067,.024,83,[0,0,s*.13]);
    for(const a of iki){
      d.cubuk(k,acik,[a*.083,.461,0],[a*.104,.341,.013],.002);
      d.kes(k,metal,[a*.104,.344,.013],.016,.025,.01,34);
    }
  });break;
  case 'zerre':elde(20,k=>{
    for(const s of iki){
      const yy=t=>s*t;
      const pts=[[.002,.014],[.058,.057],[.105,.082],[.147,.079],[.175,.054]].map(([y,w])=>[yy(y),w]);
      d.katman(k,s>0?acik:ana,s>0?pts:pts.reverse(),32,16);
      d.kusak(k,metal,yy(.176),.114,.114,.029,43);
      d.kusak(k,koyu,yy(.198),.099,.099,.018,33);
      d.kusak(k,oz,yy(.164),.105,.105,.009,108);
      for(const t of iki)d.yol(k,metal,[[s*.067,-.186,t*.067],[s*.081,0,t*.081],[s*.067,.186,t*.067]],.008,33,7);
    }
    d.kusak(k,oz,0,.02,.02,.034,107);
  });break;
  case 'sureyya':{
    elde(19,k=>{
      sap(k,-.609,.61,.017,ana);
      d.kes(k,oz,[0,-.62,0],.03,.064,.028,96);
      d.cember(k,metal,[0,.741,0],.132,.014,45);
      d.cember(k,acik,[0,.741,0],.092,.005,74,[0,.8,0]);
      d.kes(k,metal,[0,.741,0],.087,.14,.013,45,null,8,.36);
      d.kes(k,oz,[0,.741,0],.046,.085,.026,149);
    });
    elde(20,k=>{
      d.cember(k,metal,[0,0,0],.34,.012,44,null,48);
      d.cember(k,oz,[0,0,0],.26,.007,93,null,40);
      for(let i=0;i<12;i++){
        const a=tau*i/12,p=r=>[sin(a)*r,cos(a)*r,0],t=i%2===0;
        d.cubuk(k,metal,p(.26),p(.34),.005,49,7);
        d.kes(k,t?krem:metal,p(.339),t?.037:.019,t?.068:.041,.014,t?136:44,[0,0,-a],8,t?.44:.67);
      }
    });break;
  }
  case 'haydut':elde(19,k=>{
    sap(k,-.109,.39,.025,0x643528);
    d.katman(k,0x8b5137,[[.12,.026],[.34,.051],[.519,.074],[.621,.072],[.651,.049]],0,9);
    for(const y of [.39,.59]){
      const r=y>.45?.077:.064;
      d.kusak(k,celik,y,r,r,.04,29);
      for(let i=0;i<6;i++)d.yum(k,metal,[sin(i*tau/6)*r,y,cos(i*tau/6)*r],[.012,.013,.012],32,null,7);
    }
  });break;
  case 'korsan':ikiz((k,s)=>{
    sap(k,-.077,.101,.018);
    d.tel(k,metal,[[0,-.085,0],[0,-.026,-.075],[0,.065,-.092],[0,.095,.054]],.012,39);
    const p=[[0,.095,0],[0,.199,-.013],[0,.332,-.017],[0,.498,.008],[0,.614,.068]];
    d.yol(k,0xadbfd4,p,[.034,.034,.048,.049,.001],46,8,.24,[1,0,0]);
    d.yol(k,krem,p.map(([x,y,z],i)=>[x,y,z-[.034,.034,.048,.049,0][i]]),.004,45,6);
  });break;
  case 'yanki':case 'lal':ikili(d);break;
  }
}
