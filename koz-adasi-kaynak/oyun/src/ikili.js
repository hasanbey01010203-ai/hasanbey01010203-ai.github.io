// İki yeni dövüşçü. Hasar oyunun ortak alan/tekli vuruş yolundan geçer.
import { KISI } from './dovus.js';
import { T, V, cl, PI2, P, Klip, DUR, dn, eg, ON, GENIS, HAVADA, yuru, mermi } from './yd.js';
import { DONUSUM } from './donusum.js';
import { USERI } from './ustseri.js';
import { NES } from './efekt.js';

const CAM=[0xffb8cc,0xce164b], SES=[0x91fff3,0x1089af], ALTIN=0xffce7e;
NES.lalCam = b => {
  b.ekle(new T.OctahedronGeometry(1),0xa31752,{k:[0,0,.42],s:[.15,.21,.89],ust:0xff79a0,par:.44})
   .ekle(new T.OctahedronGeometry(1),0xfd7799,{k:[0,0,.46],s:[.16,.05,1.08],ust:0xffedd6,par:.74});
};
const hazir={...dn(-64,15),...ON,k:[0,-.19,-.05],Rk:[-.82,.04,-.4,.84],Lk:[.2,.03,.95,.81],eR:[-45,0,-44]};
const it={...eg(11),...GENIS,k:[0,-.16,.17],Rk:[.21,.08,1,1.04],Lk:[-.21,.08,1,1.04],yL:0,yR:0};
const yukari={...eg(-15,8),...GENIS,k:[0,.025,-.06],Rk:[-.32,1,.3,1],Lk:[.32,1,.3,1],eR:[15,0,-33]};
const indir={...eg(38),...GENIS,k:[0,-.4,.18],Rk:[-.22,-1,.48,1.05],Lk:[.22,-1,.48,1.05],eR:[140,0,0]};
const gard={...eg(8),...GENIS,k:[0,-.17,-.05],Rk:[.64,.34,.88,.78],Lk:[-.64,.24,.98,.82],yR:0,yL:0};
const sag={...dn(61,10,-6),...ON,k:[0,-.12,.18],Rk:[.02,.17,1,1.06],Lk:[.96,-.21,-.43,.76],eR:[66,0,-56]};
const sol={...dn(-65,13,7),...ON,k:[0,-.15,.14],Rk:[-.9,-.12,-.25,.84],Lk:[-.1,.16,1,1.06],eR:[20,0,73]};
const ac={...eg(-7,7),...GENIS,k:[0,-.08,0],Rk:[-1,.15,.07,1],Lk:[1,.15,.07,1],eR:[5,0,68]};
const yuksel={...dn(55,-17,-13),...HAVADA,k:[0,.11,.09],Rk:[-.1,1,.34,1.02],Lk:[.7,-.3,-.6,.75],eR:[0,0,20]};
const bekle={
  yanki:P({...dn(-28,4),k:[0,-.07,0],Rk:[-.36,.21,.93,.57],Lk:[.27,.11,1,.89],yL:0},DUR.yumruk),
  lal:P({...dn(19,4),k:[0,-.06,0],Rk:[-.73,-.52,.39,.91],Lk:[.18,.05,.92,.69],eR:[-22,12,53],yL:0},DUR.tekme)
};
const poz=(ad,ust)=>ust? DONUSUM[ad].dur : bekle[ad];
function klip(ad,ust,t,K){
  const p=poz(ad,ust);
  return new Klip(t,[[0,p],...K,[t,p]],{taban:p});
}
const hamle=(ad,ust)=>(isim,ac,cd,men,sure,K,olay,o={})=>({
  ad:isim,ac,cd,men,sure,klip:klip(ad,ust,sure,K),olay,iz:ad==='lal'?'esyaSag':'iki',...o
});
const y=hamle('yanki',0),Y=hamle('yanki',1),l=hamle('lal',0),L=hamle('lal',1);
function cember(d,f,p,r,t=.32){
  f.sek('halka',p,{s:r,t,r1:SES[0],r2:SES[1],pr:[.24],q:new T.Quaternion().setFromUnitVectors(V(0,1,0),d.ileri(V()))});
}
function camlar(f,p,n=9){
  f.sac(n,p,{tip:3,h:7,yu:4,s:.155,t:.63,r:[0xff6d99,0xffcbce,0xfc3161],don:10,g:-9,dr:2});
}
function yay(d,f,a,r=2.25){
  f.kesik(d.on(.45,1.18),d.yon,a,r,...CAM,{a:3.8,t:.265});
}
function sutun(d,f,p,r=1){
  for(let i=0;i<3;i++){
    const a=d.yon+PI2*i/3;
    const q=new T.Quaternion().setFromUnitVectors(V(0,0,1),V(.42*Math.sin(a),1,.42*Math.cos(a)).normalize());
    f.nesne('lalCam',p,{s:r*(i===0?2.28:1.62),q,gir:.14,cik:.36,t:.77});
  }
  f.halka(p,1.72*r,...CAM);camlar(f,p);
}
function firlat(d,f,a,h,guc){
  const p=d.on(.62,1.17), v=d.hp(15,1).sub(p);
  if(v.lengthSq()<.1)v.copy(d.ileri(V()));
  v.normalize().applyAxisAngle(V(0,1,0),a);
  mermi(d,p,v,{nes:'lalCam',v:27,r:.72,t:.88,s:.83,hdf:d.hdf,donus:guc?3:0,
    vur:{h,ss:.42,it:guc?2:5,tip:'kesik'},
    bit(q){f.patlak(q,.8,...CAM);camlar(f,q,6);}});
}
const iz=(d)=>d.oy.hay?.at(d,{t:.23,sk:.72});
const karsi = (ust) => (ust?Y:y)(ust?'Çınlayan Kalkan':'Ters Frekans',
  ust?'Önden gelen ilk darbeyi yakala ve çemberle geri it.':'Darbe gelmeden bas. Öndeki ilk vuruşu geri gönder.',
  ust?6:8,6,.92,[[.095,gard,'x',2],[ust?.63:.48,gard],[.7,it,'x',2]],
  [[.08,(d,f)=>{cember(d,f,d.on(.52,1.22),1.18,ust?.59:.44);d.oy.ses('sav',d.p,.6);}],
    [ust?.66:.52,(d,f)=>{if(!d.yv.yansit) f.halka(d.p,1.2,...SES,.22);}]],
  {karsila(d,k,o){
    if(d.yt<.08||d.yt>(ust?.65:.5)||d.yv.yansit||d.p.distanceToSquared(k.p)>100)return false;
    d.yv.yansit=1;
    const f=d.oy.fx, p=d.on(.72,1.15);
    f.patlak(p,1.35,ALTIN,SES[0]);cember(d,f,p,2.4);f.kiv(p,14,ALTIN,12);
    d.oy.ses('blok',p,1.2);d.oy.yazi(d,'Karşı vuruş');
    d.tek(k,{h:cl(o.h*1.1+5,9,ust?21:16),it:16,yu:6,ss:.5,savur:1,kir:1,tip:'demir'});
    if(ust){
      f.dalga(d.p,4.25,1.6,...SES);
      d.alan(d.gogus(),4.25,{haric:new Set([k]),h:9,it:13,merkez:1,yu:4,savur:1,tip:'demir'});
    }
    return true;
  }});
function dalga(d,f,ust){
  const vurulan=new Set();
  yuru(d,1,1.55,ust?10:7,.048,(p,i)=>{
    if(d.gitti||!d.canli)return;
    p.y+=.95;
    const r=(ust?1.72:1.1)+i*.082;
    cember(d,f,p,r,.245);
    d.alan(p,r,{h:ust?15:11,haric:vurulan,it:ust?13:8,yu:ust?6:2,savur:ust,ss:.53,tip:'demir'});
  });
}
const seri=(ad,ust,pozlar)=>pozlar.map(([p0,p1,v,ac],i)=>{
  const cam=ad==='lal',son=i===3, sure=v+(son?.42:.24),izNokta=cam?'esyaSag':i===1?'elSol':i===2?'iki':'elSag';
  return {k:klip(ad,ust,sure,[[v*.44,p0,'o',1.56],[v,p1,'x',2.65],[v+.065,p1]]),v,sure,u:ust,
    ileri:son?7:5.5,iz:izNokta,son,er:ust?1.24:1,tip:cam?'kesik':son?'agir':'yumruk',
    efk(d,f){
      if(cam)yay(d,f,ac,ust?2.45:1.7);
      else cember(d,f,d.on(1,son?.65:1.19),son?1.96:ust?1.22:.69,.2);
      if(ust) {if(son)f.dalga(d.p,3.5,.9,...d.k.renk);iz(d);}
    }
  };
});

const vuruslar = {
  yanki:seri('yanki',0,[[hazir,sag,.13],[gard,sol,.145],[hazir,it,.18],[yukari,indir,.29]]),
  lal:seri('lal',0,[[hazir,sag,.14,.45],[sag,sol,.15,-.52],[indir,yuksel,.18,1.36],[yukari,indir,.3,-1.58]])
};
USERI.yanki=seri('yanki',1,[[gard,sol,.145],[indir,yuksel,.16],[ac,it,.19],[hazir,sag,.28]]);
USERI.lal=seri('lal',1,[[indir,yuksel,.14,1.3],[ac,sag,.155,.1],[sag,sol,.19,-.5],[hazir,ac,.29,.44]]);

KISI.yanki = {
  isim:'Yankı',unvan:'Ses Muhafızı',tz:'yumruk',renk:SES,can:114,hiz:8.05,zor:'Orta',ses:.94,dur:bekle.yanki,seri:vuruslar.yanki,
  tanit:'Darbeyi karşıla, rakibini havaya kaldır ve ses dalgasıyla uzaklaştır.',
  yet:[
    y('Çift Vuruş','İleri adımla iki hızlı yumruk at.',5,5,.79,
      [[.12,hazir],[.21,sag,'x',2.4],[.33,gard],[.43,sol,'x',2.2],[.54,sol]],
      [[.12,d=>d.hiz(11)],...[.21,.43].map((t,i)=>[t,(d,f)=>{
        cember(d,f,d.on(1.16,1.22),1.04);
        d.alan(d.on(1.43,1.1),1.78,{h:i?7:5,it:i?8:1,ss:.42,tip:'yumruk'});
      }])]),
    karsi(false),
    y('Basınç Hattı','Düz ilerleyen bir ses dalgası gönder.',7,12,.93,
      [[.2,ac],[.29,gard],[.38,it,'x',2.4],[.57,it]],
      [[.2,(d,f)=>f.kure(d.gogus(),.84,...SES)],[.38,(d,f)=>dalga(d,f,0)]]),
    y('Fay Sesi','Yere vurarak yakındaki rakipleri havaya kaldır.',10,5,1.06,
      [[.23,yukari],[.36,yukari],[.46,indir,'x',2.8],[.7,indir]],
      [[.46,(d,f)=>{
        const p=d.on(.85,0);f.catlak(p,4,4,SES[0]);f.dalga(p,4,1.45,...SES);f.toprak(p,10,.65,7);
        d.alan(p,4,{h:13,it:2,yu:12,ss:.76,merkez:1,tip:'agir'});d.oy.ses('cak',p,1);
      }]])
  ],
  koz:{ad:'GÖK ÇANI',ac:'İki halka döner, ses dalgaları genişler',renk:SES[0],toz:1},
  ust:[
    Y('Üç Ritim','Üç darbeyle ilerle, son vuruşta rakibi uçur.',4,7,.99,
      [[.09,hazir],[.18,sag,'x',2.3],[.34,sol,'x',2.4],[.45,gard],[.56,it,'x',2.6],[.68,it]],
      [[.1,d=>d.hiz(15)],...[.18,.34,.56].map((t,i)=>[t,(d,f)=>{
        iz(d);cember(d,f,d.on(1.38,1.2),1.4+i*.32);
        d.alan(d.on(1.57,1.14),2.18,{h:i===2?9:4,it:i===2?16:1,ss:.46,yu:i===2?6:0,savur:i===2,tip:'demir'});
      }])]),
    karsi(true),
    Y('Ses Duvarı','Genişleyen bir basınç dalgasıyla rakipleri savur.',6,17,.89,
      [[.18,hazir],[.31,it,'x',2.4],[.5,ac]],[[.24,d=>iz(d)],[.31,(d,f)=>dalga(d,f,1)]]),
    Y('Kuyu','Yakınındakileri merkeze çek, ardından yükselt.',9,7,1.18,
      [[.16,ac],[.31,gard,'x',2],[.5,indir],[.68,yuksel,'x',2.8],[.82,yukari]],
      [[.22,(d,f)=>{
        f.taban(d.p,6.4,...SES,.72);f.kure(d.gogus(),4.8,...SES,.42);
        d.alan(d.gogus(),6.4,{h:5,it:11,cek:1,ss:.64,tip:'demir'});
      }],[.68,(d,f)=>{
        f.sutun(d.p,2.4,9,...SES,.45);f.dalga(d.p,5,2.3,...SES);
        d.alan(d.on(0,1),5,{h:12,it:4,yu:14,ss:.78,merkez:1,tip:'agir'});
      }]])
  ],
  son:Y('SON ÇINLAMA','İki nabızla rakipleri topla. Son dalga gardı kırar.',1,9,2,
    [[.3,ac],[.52,gard,'x',2],[.78,yukari],[1.05,indir,'x',2.8],[1.26,indir],[1.55,ac]],
    [[.1,(d,f)=>f.taban(d.p,8.4,...SES,1.15)],...[.3,.65].map(t=>[t,(d,f)=>{
      f.halka(d.p,8,...SES,.47);d.alan(d.gogus(),8,{h:4,it:7,cek:1,ss:.53,tip:'demir'});
    }]),[1.05,(d,f)=>{
      f.catlak(d.p,8,5,ALTIN);f.sutun(d.p,2,15,...SES);f.dalga(d.p,8,3.1,...SES);f.sars(.8,d.p);
      d.alan(d.gogus(),8,{h:23,it:24,yu:11,savur:1,kir:1,merkez:1,tip:'agir'});d.oy.ses('cak',d.p,1.3);
    }]])
};
function isaret(d,f,r,t){
  const p=d.yv.nokta=d.hp(7,0);
  f.taban(p,r,...CAM,t);f.halka(p,r,...CAM,t);
}
function cicek(d,f,r,h){
  const p=d.yv.nokta;
  if(!p)return;
  sutun(d,f,p,r*.36);
  for(let i=0;i<6;i++){
    const a=PI2*i/6;
    const q=p.clone().add(V(Math.sin(a)*r*.76,0,Math.cos(a)*r*.76));
    const yon=V(-Math.sin(a)*.36,1,-Math.cos(a)*.36).normalize();
    f.nesne('lalCam',q,{s:r*.63,q:new T.Quaternion().setFromUnitVectors(V(0,0,1),yon),gir:.12,cik:.33,t:.8});
  }
  d.alan(p,r,{h,it:5,yu:10,savur:1,merkez:1,tip:'kesik'});d.oy.ses('cam',p,1);
}
KISI.lal = {
  isim:'Lâl',unvan:'Vitray Ustası',tz:'tekme',kosu:'vitray',renk:CAM,can:100,hiz:8.65,zor:'Zor',ses:1.23,
  erim:1.08,dur:bekle.lal,seri:vuruslar.lal,silah:[[[0,.11,0],[0,.649,.067]]],
  tanit:'Kristallerle kaçış yollarını kapat. Yaklaşan rakipten sıçrayarak uzaklaş.',
  yet:[
    l('Gül Kesiti','İleri kay ve çapraz iki kesik at.',5,6,.83,
      [[.12,hazir],[.23,sag,'x',2.6],[.35,ac],[.45,sol,'x',2.4],[.55,sol]],
      [[.115,d=>{iz(d);d.hiz(14);}],...[.23,.45].map((t,i)=>[t,(d,f)=>{
        yay(d,f,i?-.63:.7);d.alan(d.on(1.47,1.22),1.88,{h:i?7:5,it:i?6:1,ss:.38,tip:'kesik'});
      }])]),
    l('Cam İğne','Öne hızlı bir kristal fırlat.',5,19,.72,
      [[.12,gard],[.24,sol,'x',2.5],[.42,sol]],[[.24,(d,f)=>firlat(d,f,0,10,0)]],{iz:'elSol'}),
    l('Kırık Adım','Geri sıçra ve bıraktığın noktadan sivri camlar çıkar.',8,5,.92,
      [[.12,indir],[.28,{...ac,...HAVADA},'x',2],[.52,{...gard,...HAVADA}],[.7,hazir]],
      [[.11,(d,f)=>{d.yv.bas=d.p.clone();d.hiz(-10,6.3);iz(d);f.halka(d.yv.bas,3,...CAM,.4);}],
       [.36,(d,f)=>{const p=d.yv.bas;sutun(d,f,p,1.36);d.alan(p,3,{h:11,it:5,yu:7,ss:.56,merkez:1,tip:'kesik'});}]]),
    l('Gül Kapanı','İşaretlenen alandan gecikmeli kristaller yükselt.',10,13,1.12,
      [[.18,sol],[.44,indir],[.67,yukari,'x',2.7],[.83,ac]],
      [[.1,(d,f)=>isaret(d,f,3.15,.6)],[.67,(d,f)=>cicek(d,f,3.15,15)]])
  ],
  koz:{ad:'KIZIL VİTRAY',ac:'Kanat kristalleri açılır, bıçaklar hedefe kıvrılır',renk:CAM[0],toz:3},
  ust:[
    L('Kızıl Hat','Düz bir hat boyunca art arda kristaller çıkar.',5,14,.94,
      [[.18,yukari],[.31,indir,'x',2.6],[.52,indir],[.75,gard]],
      [[.31,d=>{
        const gecen=new Set();
        yuru(d,1.25,1.95,7,.06,p=>{
          if(d.gitti||!d.canli)return;
          sutun(d,d.oy.fx,p,.84);d.alan(p,1.84,{h:15,haric:gecen,it:5,yu:8,ss:.6,tip:'kesik'});
        });
      }]]),
    L('Yelpaze','Hedefe doğru kıvrılan üç iğne fırlat.',6,20,.89,
      [[.13,gard],[.21,sag,'x',2.2],[.36,sol,'x',2.2],[.49,ac,'x',2.5]],
      [-.32,.3,0].map((a,i)=>[.21+i*.14,(d,f)=>firlat(d,f,a,5.5,1)]),{iz:'iki'}),
    L('Ayna Dansı','Çevrendekileri iki kez kes, ardından geriye sıçra.',7,5,1.03,
      [[.11,hazir],[.24,sag,'x',2.6],[.35,ac],[.53,sol,'x',2.6],[.7,{...ac,...HAVADA}]],
      [.24,.53].map((t,i)=>[t,(d,f)=>{
        iz(d);yay(d,f,i?.33:-.26,3.78);f.halka(d.p,4.2,...CAM,.32);
        d.alan(d.gogus(),4.2,{h:8,it:i?12:1,savur:i,yu:i?6:0,ss:.45,merkez:1,tip:'kesik'});
        if(i)d.hiz(-8,6);
      }])),
    L('Dikenli Bahçe','Geniş bir alanı işaretle ve kristallerle kapla.',9,15,1.21,
      [[.18,ac],[.39,gard],[.55,indir],[.72,yukari,'x',2.8],[.84,yukari]],
      [[.1,(d,f)=>isaret(d,f,4.6,.66)],[.72,(d,f)=>cicek(d,f,4.6,19)]])
  ],
  son:L('VİTRAY TUTULMASI','İşaretin çevresine kristal yağdır, merkezdeki gardı kır.',1,15,2.15,
    [[.23,sol],[.45,ac],[.72,gard],[1.05,yukari],[1.28,indir,'x',2.8],[1.6,indir]],
    [[.13,(d,f)=>isaret(d,f,5.8,1.24)],...[.48,.71,.94].map((t,i)=>[t,(d,f)=>{
      const p=d.yv.nokta;
      for(let j=0;j<4;j++){
        const a=(j+i*.42)*PI2/4;
        const q=p.clone().add(V(Math.sin(a)*(4-i),6,Math.cos(a)*(4-i)));
        f.nesne('lalCam',q,{s:1.36,t:.49,q:new T.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2),
          fn(e,dt){e.g.position.y=Math.max(p.y,e.g.position.y-dt*25);}});
      }
      f.halka(p,5.7-i,...CAM);
      d.alan(p,5.8,{h:3.5,cek:1,it:5,ss:.44,tip:'kesik'});
    }]),[1.28,(d,f)=>{
      const p=d.yv.nokta;sutun(d,f,p,2.36);camlar(f,p,28);f.dalga(p,5.85,2,...CAM);f.sars(.75,p);
      d.alan(p,5.8,{h:22,kir:1,savur:1,yu:11,it:17,merkez:1,tip:'kesik'});d.oy.ses('cam',p,1.28);
    }]],{iz:'iki'})
};
