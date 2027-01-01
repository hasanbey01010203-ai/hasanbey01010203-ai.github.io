// Saç çizgisi, tutamlar, sakal, maskeler ve başlıklar
import {iki,tau,renk,cl,sm} from './yontu.mjs';
const {sin,cos,pow,abs,max,PI}=Math;

function kok(d){
  const {a,ad}=d;
  const kisa=['bogac','koz','yanki','haydut','gumbur'].includes(ad);
  const E=ad==='hurda'?1.04:1, w=a.bas*E, m=10;
  d.kabuk(d.adet(28,16),m,(j,t)=>{
    const s=sin(t),c=cos(t),f=max(c,0);
    const dip=.047+(kisa?.04:0)+(.141-(kisa?.035:0))*sm(.05,.93,f)-.011*sin(3*t);
    const q=j/(m-1),y=dip+(.274-dip)*q;
    const r=(.105+.008*sin(PI*q))*Math.sqrt(max(.002,1-pow((y-.145)/.13,2)));
    return d.bas([w*r*s,y,-.013+c*r*1.114]);
  },j=>renk(a.sac,a.uc,.15+j*.021),4,2);
  // Kısa ense tutamları
  for(let i=-4;i<=4;i++){
    const t=3.14+i*.309,x=.108*sin(t)*w,z=.118*cos(t)-.01;
    d.percem([[x*.74,.201,z*.74],[x,.161,z],[x*1.04,.104,z*1.08],[x*.91,(kisa?.047:.003)+.013*cos(i*2),z*1.04]],.026);
  }
}
function kakul(d,yon,adet,uzun=.135){
  for(let i=0;i<adet;i++){
    const u=i/(adet-1), x=(u*2-1)*.09*yon,z=.113-.031*(2*u-1)**2;
    const y=uzun+.026*abs(sin(8*u))-(abs(x)>.08?.038:0);
    d.percem([[-.041*yon,.246,.019],[x*.45-.02*yon,.247,z*.84],
      [x-.018*yon,.199,z+.016],[x+.012*yon,y,z]],.033);
  }
}
function pala(d,s,uzun=.33){
  for(let i=0;i<4;i++){
    const z=.048-i*.038,dx=s*(.111+.004*i);
    d.percem([[s*.064,.224,z*.7],[dx,.171,z],[dx*1.09,.094,z+.02],[dx*(1.01+.07*i),.14-uzun+.017*i,z-.023]],.035);
  }
}
function biyik(d,genis){
  const {a}=d;
  for(const s of iki){
    const h=genis?.087:.061; if(d.ad!=='koz')
    d.percem([[0,.056,.099],[s*h*.39,.057,.098],[s*h*.86,.038,.089],[s*h*1.24,genis?.069:.028,.07]],genis?.016:.012,a.sac,a.uc,.8);
    if(d.ad==='bogac'||d.ad==='koz'||d.ad==='korsan'){
      for(let j=0;j<6;j++){
        const x=s*(.005+.012*j),q=j/5;
        d.percem([[x*1.2,.017+.045*q,.082-.03*q],[x,.005+.03*q,.089-.027*q],
          [x*.98,-.008+.021*q,.084-.015*q],[x*.65,-(d.ad==='koz'?.038:.025)+.024*q+.007*sin(j*2),.065]],.014);
      }
    }
  }
}
function ban(d,y,c,h=.04,l=.12,eg=0){
  const {g,Y}=d;
  d.kusak(4,c,Y+y*g,g*l,g*(l+.003),g*h,0,-.013,(p,j,t)=>[p[0],p[1]+sin(t)*eg,p[2]],0,26);
}
function mad(d,x,y,z,w,c,n=4){
  const p=d.bas([x,y,z]);d.kes(4,d.a.metal,p,w*1.45,w*1.55,.014,37,null,n);
  d.kes(4,c,[p[0],p[1],p[2]+.009],w,w*1.13,.013,82,null,n);
}
function gozluk(d,t){
  const {a}=d;
  ban(d,t+.01,a.koyu,.036,.117);
  for(const s of iki){
    const p=d.bas([s*.052,t,.092]);
    d.yum(4,a.koyu,p,[.06,.051,.035],0,[0,s*.24,0]);
    d.cember(4,a.metal,[p[0],p[1],p[2]+.028],.041,.009,39,[0,s*.24,0],18);
    d.yum(4,0x218799,[p[0],p[1],p[2]+.032],[.038,.039,.012],56,[0,s*.24,0]);
    d.yum(4,0xcaffff,[p[0]-.013,p[1]+.014,p[2]+.042],[.014,.005,.003],115,[0,0,.63],8);
  }
  d.cubuk(4,a.metal,d.bas([-.024,t,.117]),d.bas([.024,t,.117]),.008,42);
}
function fes(d){
  const {a,g,Y}=d, per=d.ad==='perde',R=per?.117:.145;
  d.katman(4,a.oz,[[.185,1],[.211,1.04],[.316,.81],[.342,.77],[.358,.63]].map(([y,x])=>[Y+y*g,R*x,R*x,0,-.023]),0,24,
    ([x,y,z],i,t)=>[x-(per?.01:0)*i,y+x*(per?-.28:.05),z]);
  for(const t of [.19,.229])ban(d,t,t<.2?a.koyu:a.metal,t<.2?.028:.011,R/g*1.07,per?-.032:.009);
  d.yum(4,a.metal,d.bas([per?-.035:0,.357,0]),[.025,.01,.025],40);
  const p=d.bas([.132,.285,-.014]);
  d.tel(4,a.metal,[d.bas([-.022,.357,0]),d.bas([.099,.34,.007]),p],.009,32);
  d.sallan(4,p,[.39,-1,-.33],.179,.019,t=>t>.87?a.metal:a.oz,{n:3,yuvar:1});
}
export function portre(d){
  const {ad,a,Y,g}=d,{ana,koyu,acik,metal,oz,sac,uc}=a;
  kok(d);
  switch(ad){
    case 'bogac':{
      biyik(d,true);
      // Tepede sıkı düğüm, şakaklarda iki küçük örgü
      for(let i=0;i<9;i++){
        const t=(i-4)*.32, x=sin(t)*.104;
        d.percem([[x,.184-.043*abs(x)*8,cos(t)*.091],[x*1.08,.228,cos(t)*.095],[x*.64,.287,-.019],[x*.22,.284,-.103]],.023);
      }
      d.yum(4,sac,d.bas([0,.293,-.089]),[.088,.072,.074],2);
      for(const s of iki){
        d.percem([[s*.029,.287,-.043],[s*.07,.364,-.112],[s*.039,.348,-.164],[s*.013,.276,-.154]],.027);
        d.percem([[s*.077,.217,.04],[s*.108,.161,.04],[s*.088,.104,.05],[s*.084,.053,.052]],.022);
      }
      d.kusak(4,metal,Y+.277*g,.071,.073,.032,36,-.074*g);
      ban(d,.171,ana,.032,.112,-.003);mad(d,0,.172,.105,.012,metal,6);
      break;
    }
    case 'poyraz':{
      kakul(d,-1,7,.135);
      for(const s of iki){
        pala(d,s,.181);
        for(let i=0;i<4;i++){
          const x=s*(.139+i*.015);
          d.percem([[s*.104,.151,-.014],[x,.197,-.048],[x,.254-i*.026,-.082],[x*1.18,.309-i*.036,-.132]],.022,i%2?ana:acik,0xbffff1,.55,[0,0,1]);
        }
        d.kes(4,metal,d.bas([s*.111,.14,.025]),.022,.049,.021,38,[0,s*.6,0]);
        d.sallan(4,d.bas([s*.067,.175,-.091]),[s*.29,-.62,-.87],.657,t=>.058*(1-t**3)+.003,t=>renk(sac,uc,t),{yuvar:1,yas:.69,par:2,n:7});
      }
      d.percem([[0,.245,0],[.013,.297,-.023],[.062,.318,-.072],[.074,.301,-.11]],.014);
      break;
    }
    case 'koz':{
      biyik(d,false);
      for(let i=-4;i<=4;i++){
        const x=i*.022;
        d.percem([[x,.193,.05],[x*1.3,.269,.045],[x*1.29+.048,.345-.013*abs(i),-.06],[x*1.22+.046,.359-.022*abs(i),-.123-.019*cos(i*4)]],.037,sac,i%3?0x7e3326:0xff8a2a);
      }
      for(const s of iki){
        for(let j=0;j<3;j++)d.percem([[s*.07,.214,.023],[s*.116,.199+j*.02,-.03],[s*.145,.161+j*.035,-.108],[s*(.127+j*.016),.149+j*.046,-.17]],.026);
      }
      gozluk(d,.193);break;
    }
    case 'ayaz':{
      kakul(d,1,7,.14);
      for(const s of iki){
        pala(d,s,.146);
        const t=d.bas([.119*s,.115,-.011]);
        d.yum(4,acik,t,[.042,.065,.06],0,null,14);
        d.yum(4,metal,[t[0]+s*.032,t[1],t[2]],[.019,.044,.044],41);
        for(let i=0;i<3;i++)d.kup(4,acik,[t[0]+s*.048,t[1],t[2]],[.01,.075,.008],22,[i*PI/3,0,0],0);
      }
      ban(d,.209,ana,.049,.123);
      ban(d,.225,acik,.011,.126);
      d.yum(4,acik,d.bas([.034,.29,-.123]),[.078,.075,.085],0);
      for(let j=0;j<5;j++)d.percem([[.02,.29,-.11],[.02+j*.018,.35,-.19],[.118,.293,-.226-j*.008],[.085+j*.016,.108-j*.015,-.187]],.042);
      break;
    }
    case 'gumbur':biyik(d,true);fes(d);mad(d,0,.265,.118,.024,0x9d1929,8);break;
    case 'mercan':{
      kakul(d,1,6,.131);pala(d,1,.264);pala(d,-1,.173);
      ban(d,.185,oz,.037,.115,.009);
      // Üç köşeli kaptan şapkası
      d.yum(4,koyu,d.bas([0,.24,-.02]),[.157,.092,.15]);
      for(let j=0;j<2;j++){
        const t=.196+j*.054;
        d.katman(4,j?metal:koyu,[[0,.144],[.008,.157],[.026,.18]].map(([h,w])=>[Y+g*(t+h),w,w,0,-.015]),j?41:0,36,
          ([x,y,z],i,u)=>[x*(1.11+.15*cos(u*3)),y+.048*cos(u*3)+.018*sin(u)+(j?-.012:0),z*.85]);
      }
      mad(d,0,.263,.144,.024,acik,8);
      for(let i=0;i<3;i++)d.percem([[-.111,.221,-.064],[-.159,.316,-.071],[-.23,.367-i*.028,-.142],[-.289,.357-i*.044,-.187]],.031,oz,i===1?metal:0xff936a,.39,[0,0,1]);
      for(const s of iki)d.sallan(4,d.bas([s*.078,.108,-.071]),[s*.29,-1,-.44],.38,.047,t=>t>.86?metal:renk(sac,uc,t),{yuvar:1,par:2});
      break;
    }
    case 'hurda':{
      for(let i=0;i<13;i++){
        const a=i*2.4,h=.204+i*.006,r=.115*(1-i*.037);
        const p=d.bas([sin(a)*r,h,cos(a)*r-.043]);
        d.yum(4,renk(sac,uc,(i%4)/7),p,[.063,.059,.064],2,null,10);
      }
      for(let i=-3;i<=3;i++)d.percem([[0,.213,-.023],[.031*i,.29,-.006],[.042*i+.045,.325-.011*abs(i),.035],[.032*i+.052,.288+.019*cos(2*i),.107]],.047,sac,uc,.84);
      gozluk(d,.186);
      for(const s of iki)d.percem([[s*.083,.188,.055],[s*.121,.151,.04],[s*.108,.117,.062],[s*.1,.079,.05]],.023);
      break;
    }
    case 'perde':{
      fes(d);
      for(const s of iki)pala(d,s,.22);
      // Porselen yarım maske. Göz boşluğunu çevreleyen kaplama
      const q=d.bas([-.044,.109,.096]);
      d.yum(4,acik,q,[.067,.096,.029],12,[0,-.33,-.18],16);
      d.yum(4,koyu,d.bas([-.047,.112,.121]),[.037,.015,.007],0,[0,-.32,-.24]);
      d.kes(4,oz,d.bas([-.046,.11,.13]),.007,.014,.004,106);
      d.kes(4,oz,d.bas([-.051,.068,.115]),.008,.024,.004,0);
      d.tel(4,metal,[d.bas([-.009,.173,.121]),d.bas([.005,.106,.13]),d.bas([-.022,.029,.111])],.0037,34);
      break;
    }
    case 'zerre':case 'haydut':{
      const z=ad==='zerre';
      for(let j=0;j<4;j++)ban(d,.172+j*.024,j%2?ana:z?acik:koyu,.052,.117+sin(j)*.008,(j%2?1:-1)*.028);
      d.yum(4,ana,d.bas([0,.225,-.023]),[.124,.079,.127]);
      for(let j=0;j<3;j++) {
        d.kusak(4,z?j===1?acik:koyu:koyu,Y+(.003+j*.026)*g,.115*g,.136*g,.048*g,0,-.005,
          ([x,y,v])=>[x,y+x*(j===1?.1:-.08)-.006*Math.max(0,v*6),v],0,26);
      }
      d.kes(4,metal,d.bas([0,.035,.134]),.01,.018,.008,32);
      mad(d,.018,.181,.112,.019,oz);
      d.sallan(4,d.bas([.079,.18,-.082]),[.48,-.39,-1],.55,.051,t=>t>.82?metal:ana);
      break;
    }
    case 'sureyya':{
      kakul(d,1,8,.141);
      for(const s of iki){
        pala(d,s,.236);
        for(let i=0;i<3;i++){
          const p=d.bas([s*(.03+i*.033),.121,-.095+i*.016]);
          d.sallan(4,p,[s*(.08+i*.121),-1,-.395],.886-i*.076,t=>.049*(1-.96*t**4),t=>renk(sac,uc,t**1.5),{n:6,yuvar:1,yas:.8,par:2});
        }
        d.tel(4,metal,[d.bas([0,.163,.12]),d.bas([s*.081,.215,.087]),d.bas([s*.13,.179,.013])],.0065,47);
        for(let i=0;i<3;i++)d.kes(4,i===1?acik:metal,d.bas([s*(.063+.036*i),.236+i*.013,.095-i*.036]),.013,.054,.011,55,[0,0,-s*(i+1)*.23]);
      }
      mad(d,0,.17,.112,.017,0xc58bff);break;
    }
    case 'yanki':{
      for(let j=-3;j<=3;j++){
        const x=.027*j;
        d.percem([[x,.164,.078],[x*1.1,.29,.082],[x*.81,.332-.007*abs(j),-.001],[.053+x*.24,.295,-.116]],.032,sac,j===-1?0x9ce9df:uc,.82);
      }
      ban(d,.178,ana,.032,.114);
      for(const s of iki)for(let i=0;i<3;i++)d.cember(4,i===1?oz:metal,d.bas([s*(.118+i*.007),.103,-.012]),.043-i*.011,.009,46,[0,PI*.5,0],16);
      d.sallan(4,d.bas([.043,.289,-.104]),[.4,-.35,-1],.475,t=>.048*(1-.61*t),t=>t>.83?metal:renk(sac,uc,t),{yuvar:1,n:7});
      mad(d,0,.178,.104,.011,oz,6);break;
    }
    case 'lal':{
      kakul(d,-1,6,.139);
      for(const s of iki){
        for(let i=0;i<6;i++){
          const a=.99+i*.38,x=s*.109*sin(a),z=.119*cos(a)-.007;
          d.percem([[x*.48,.23,z*.54],[x,.195,z],[x*1.17,.084,z*1.16],[x*.91,-.046-i*.012-(s>0?.022:0),z-.013]],.048,0xfcf8ff,i===2?oz:0x9988c2);
        }
        for(let i=0;i<4;i++)d.kes(4,i%2?oz:ana,d.bas([s*(.123+i*.014),.193-.017*i,.027]),.016,.086,.022,38,[0,0,-s*(.38+i*.33)]);
        mad(d,s*.118,.151,.049,.013,oz,6);
      } break;
    }
    case 'korsan':
      biyik(d,false);ban(d,.179,oz,.068,.114);ban(d,.204,acik,.009,.119);
      d.yum(4,koyu,d.bas([.045,.11,.097]),[.038,.031,.012],0,[0,.29,.17]);
      d.cubuk(4,koyu,d.bas([-.025,.176,.092]),d.bas([.072,.089,.094]),.008);
      d.sallan(4,d.bas([-.085,.17,-.075]),[-.52,-.21,-1],.347,.034,oz);
  }
}
