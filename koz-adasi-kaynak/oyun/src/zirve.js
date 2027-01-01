// Koz takımları. Merkezler iskeletin bağlama pozunda verilir, aksesuarların
// serbest hareketini gölgelendirici hesaplar. Oyundaki çarpışma hacimleri sabittir.
const {sin,cos,PI}=Math, iki=[-1,1], altin='ffc34f', sedef='fff6d5', turkuaz='79ffed';
const nok=([x,y,z],a,r,h=0)=>[x+r*sin(a),y+r*cos(a),z+h];
const omuz=s=>s<0?5:8;
function yildiz(b,p,r,c=altin,k=96){
  b.levha('yildiz',.09,c,{k:p,s:r,kod:k,ust:sedef});
}
function kanat(b,o,s,t,l,c,u,par=22){
  b.levha('tuy',.039,c,{k:o,s:[l*1.15,l,l],r:[-.21,s*.24,-s*t],ust:u,kod:par,ustK:104});
}
export const zirve={
  bogac(b){
    const kok='532d20',yaprak=['49a23a','84ca43','d9ed6a'];
    for(const s of iki){
      const p=[s*.106,1.803,-.04];
      b.bag(4,p,[0,0,.029*s,0]).tup([p,[s*.196,1.949,-.04],[s*.286,2.04,-.12],[s*.305,2.206,-.126]],.055,.006,kok,{ust:'c29448'});
      for(let i=0;i<3;i++){
        const q=[s*(.352+i*.059),1.95+i*.124,-.087];
        b.tup([[s*(.158+i*.051),1.885+i*.062,-.049],[q[0]*.91,q[1]-.066,-.097],q],.024,.004,'88542d',{ust:altin});
        b.levha('cinar',.069,yaprak[i],{k:q,s:.095,r:[.21,s*.36,-s*.625],ust:'edff78',ustK:83});
      }
      // Kabuk omuzluklar ve yayılan çınar dalları.
      const a=[s*.261,1.528,-.02],v=[s*.142,1.33,-.185];
      b.bag(omuz(s),a).tas(a,.174,kok,{s:[1,.68,1],boz:.013,ust:'965629'});
      for(let j=0;j<5;j++){
        const t=.75+j*.42,k=nok(a,s*t,.143,.095);
        b.levha('cinar',.097,yaprak[j%3],{k,s:.092,r:[-.6,.4*s,-s*t],ust:'bafa59'});
      }
      b.bag(2,v,[0,0,s*.053,.008]).tup([v,[s*.258,1.597,-.281],[s*.493,1.789,-.388],[s*.56,2.007,-.419]],.083,.013,kok,{ust:'b4924b'});
      for(let i=0;i<8;i++){
        const q=nok([s*.483,1.802,-.366],(.13+i*.365)*s,.18);
        b.levha('cinar',.045,yaprak[i%3],{k:q,r:[.43*sin(i),s*.29,-s*(i*.41)],s:.162,ust:'caff6b',ustK:52});
      }
      b.bag(omuz(s)+1,[s*.533,1.32,0]).sarmal([s*.47,1.36,-.01],[s*.65,1.222,-.01],.106,.083,2.2,.02,'805326',{ust:'daff7d',ustK:96});
    }
  },
  poyraz(b){
    for(const s of iki){
      const p=[s*.104,1.29,-.154];
      b.bag(2,p,[0,0,s*.135,.016]);
      for(let i=0;i<8;i++){
        const a=.549+i*.247,L=1.05-i*.06, k=nok(p,a*s,.112,-.012*i);
        kanat(b,k,s,a,L,i%2?'1d9c9a':'edb035',i%2?'adfff7':sedef);
      }
      for(let i=0;i<6;i++)kanat(b,[s*.121,1.31,-.14],s,.83+i*.283,.468-i*.02,'fff1a7','ffffff',52);
      for(let j=0;j<3;j++){
        const q=[s*.098,1.673,.019];
        b.bag(4,q,[0,0,s*.06,0]);
        kanat(b,q,s,.418+j*.355,.23-j*.025,'d89026',sedef,68);
      }
      b.bag(omuz(s)+1,[s*.444,1.183,0]).sarmal([s*.374,1.222,-.01],[s*.54,1.108,-.01],.063,.081,1.86,.009,altin,{kod:103});
    }
  },
  koz(b){
    for(const s of iki){
      const q=[s*.253,1.528,-.013];
      b.bag(omuz(s),q).tas(q,.19,'251928',{s:[1,.86,1],ust:'5a3a3c',boz:.024});
      for(let i=0;i<6;i++){
        const t=.09+i*.385,p=nok(q,s*t,.073,.02*(i%3-1));
        b.kristal(p,[s*sin(t),cos(t),-.49],.219-i*.017,.078,'3a2424',{ust:'6e3034',n:5});
        b.kristal(p,[s*sin(t),cos(t),.1],.167-i*.016,.021,'ff3709',{ust:'ffbe38',kod:134});
      }
      const p=[s*.123,1.32,-.176];
      b.bag(2,p);
      for(let i=0;i<3;i++){
        const k=[s*(.232+i*.127),1.98-i*.186,-.401];
        b.boru(p,k,.126,.077,'2f1d27',{ust:'622c21',n:7});
        b.boru(k,[k[0]+s*.01,k[1]+.063,k[2]-.021],.085,.082,'ff6912',{kod:156});
        b.alev(k,[s*.16,1,-.25],.212-i*.028,.064,'ff4111',{ust:'ffdd2c',kod:145,bk:[0,.034,-.017]});
      }
      b.bag(omuz(s)+1,q).sarmal([s*.459,1.368,-.01],[s*.667,1.236,-.01],.103,.072,2.7,.016,'ff711c',{kod:148});
    }
    b.bag(4,[0,1.912,-.07]);
    for(let i=-3;i<=3;i++)b.alev([i*.028,1.888,-.066],[i*.134,1,-.32],.202-.008*i*i,.041,'ff6922',{ust:'ffd178',kod:145,bk:[0,.078,-.091]});
  },
  ayaz(b){
    const c=[0,1.337,-.327],az='3ca7fa',buz='eaffff';
    b.bag(2,c,[0,.266,0,.022]);
    for(let j=0;j<6;j++){
      const a=j*PI/3,p=nok(c,a,.5);
      b.kristal(c,[sin(a),cos(a),0],.83,.059,az,{ust:buz,ustK:131});
      for(const s of iki)for(const t of [.3,.51]){
        const f=a+s*.86;
        b.kristal(nok(c,a,t),[sin(f),cos(f),0],.248-(t-.3)*.169,.039,'94e7ff',{ust:buz,kod:76});
      }
      b.tas(p,.046,buz,{kod:135});
    }
    for(const s of iki){
      const p=[s*.087,1.627,-.004];
      b.bag(4,p);
      for(let j=0;j<3;j++)b.kristal(p,[s*(.3+j*.417),1,-.168],.3-j*.036,.04,az,{ust:buz,kod:79});
      const q=[s*.105,.11,0];
      b.bag(s<0?13:16,q);
      for(let j=0;j<3;j++)b.kristal(q,[s*.222,1-j*.398,-.888],.277-j*.023,.038,az,{ust:buz,ustK:110});
    }
  },
  gumbur(b){
    const c=[0,1.456,-.378],kirmizi='c52839';
    b.bag(2,c,[0,0,.052,.038]).halka(c,.595,.019,altin,{kod:86});
    for(const s of iki){
      for(let i=0;i<4;i++){
        const t=s*(.542+i*.596),p=nok(c,t,.596),r=.171-i*.018;
        b.bag(2,p,[0,s*.44,0,.029]).boru(nok(p,0,0,-.072),nok(p,0,0,.072),r,r,kirmizi,{n:16});
        for(const z of iki){
          const q=nok(p,0,0,z*.071);
          b.halka(q,r,.014,altin,{kod:59,n:18}).boru(q,nok(p,0,0,z*.079),r*.94,r*.94,sedef,{n:16});
          b.tas(nok(q,0,0,z*.01),r*.49,kirmizi,{s:[1,1,.116]});
          yildiz(b,nok(q,0,0,z*.023),r*.35);
        }
      }
      const q=[s*.213,1.448,0];
      b.bag(omuz(s),q).tas(q,.145,kirmizi,{s:[1,.56,1],ust:altin});
      for(let j=-2;j<=2;j++)b.kristal([s*.342,1.473,j*.041],[s*.239,-1,0],.131,.018,altin,{ust:'ffeea5'});
    }
    const p=[0,1.894,0];b.bag(4,p);
    for(let i=-2;i<=2;i++)kanat(b,p,Math.sign(i)||1,.326*Math.abs(i),.316-.026*i*i,i%2?kirmizi:altin,sedef);
  },
  mercan(b){
    const pembe='fa415e';
    for(const s of iki){
      const v=[s*.087,1.21,-.163];
      b.bag(2,v,[0,0,s*.07,.025]);
      for(let i=0;i<4;i++){
        const t=.474+.398*i,p=nok(v,s*t,.47,-.199),q=nok(v,s*t,.768-.035*i,-.262);
        b.tup([v,p,q],.063,.014,'a11845',{ust:'ff9395',ustK:52});
        for(const n of iki){
          const k=nok(p,s*(t+.64*n),.219,-.029);
          b.tup([p,nok(p,s*(t+.87*n),.133,-.041),k],.025,.009,pembe,{ust:'ffcede'});
          b.tas(k,.038,sedef,{kod:87});
        }
        b.levha('istiridye',.08,'fc6473',{k:q,s:.122,r:[-.46,0,-s*t],ust:'ffd4bb'});
      }
      const p=[s*.437,1.191,-.016];
      b.bag(omuz(s)+1,p).levha('yuzgec',.052,'1778b3',{k:p,s:.297,ust:'97fff3',r:[-.36,s<0?PI:0,.262]});
      const h=[s*.099,1.64,.03];b.bag(4,h);
      for(let i=0;i<3;i++)b.kristal(h,[s*(.24+.36*i),1,-.34],.28-.031*i,.031,pembe,{ust:'ffdeca'});
    }
    b.bag(1,[0,1,0],[.95,0,0,.059]);
    for(let i=0;i<12;i++)b.kure([.62*sin(i*1.885),.72+i*.067,.62*cos(i*1.885)],.026+.014*(i%3),'cafff7',{kod:81,n:7,m:5});
  },
  hurda(b){
    const koyu='272d40',turuncu='f5681e';
    for(const s of iki){
      const q=[s*.352,1.332,-.31];
      b.bag(2,q).boru([s*.092,1.166,-.167],q,.071,.061,koyu);
      b.boru(nok(q,.16*s,-.238),nok(q,.16*s,.319),.141,.093,koyu,{ust:'617084'});
      for(const h of [-.19,.137,.299])b.boru(nok(q,s*.16,h),nok(q,s*.16,h+.048),.138,.145,h<0?turuncu:altin);
      b.kutu([s*.46,1.45,-.31],[.146,.53,.156],turuncu,{r:[0,0,-s*.385]});
      b.kristal([s*.533,1.609,-.31],[s*.281,1,0],.216,.063,'e43725',{ust:altin});
      const p=nok(q,s*.16,-.215);
      b.bag(2,p,[0,0,.025,.031]).alev(p,[-s*.172,-1,.04],.44,.102,'ff5119',{ust:'ffde48',kod:126,bk:[0,-.104,.027]});
      b.bag(2,q,[0,s*2.64,0,.01]);
      for(let i=0;i<6;i++){
        const t=i*PI/3;
        b.kutu(nok(q,t,.114,-.141),[.088,.157,.021],i%2?koyu:altin,{r:[0,0,-t-.37]});
      }
      b.halka(nok(q,0,0,-.145),.171,.022,koyu,{n:20}).tas(nok(q,0,0,-.149),.065,'ffe65b',{kod:122});
    }
  },
  perde(b){
    const mor='271537',al='fb3467';
    for (const s of iki){
      const v=[s*.077,1.333,-.228],q=[s*.652,1.979,-.437];
      b.bag(2,v,[0,0,s*.094,.02]).tup([v,[s*.345,1.754,-.271],q,[s*.972,1.824,-.468]],.075,.012,mor,{ust:altin});
      for(let j=0;j<6;j++){
        const t=j/5,p=[s*(.286+t*.627),1.688+.16*sin(t*PI)+.152*t,-.401],a=[s*(.218+.753*t),.477+.812*t,-.465];
        b.tup([p,[s*(.244+.663*t),1.313+.346*t,-.477],a],.099,.002,j%2?'5e1571':mor,{yas:[1,.49],ust:j%2?al:'be34bc',ustK:67});
        b.boru(nok(p,0,.419),p,.003,.004,altin,{kod:88,n:5});
        b.tas(nok(p,0,.423),.024,altin);
      }
      b.levha('hilal',.112,altin,{k:q,s:.177,r:[0,.07,-s*.864],kod:77});
      const p=[s*.082,1.791,-.027];
      b.bag(4,p).tup([p,[s*.172,1.901,-.062],[s*.208,2.022,-.13],[s*.177,2.128,-.189]],.049,.003,mor,{ust:al,ustK:101});
    }
  },
  zerre(b){
    const c=[0,1.447,-.338],jade='22cfb2',bronz='9a5631';
    b.bag(2,c,[0,-.209,0,.021]).halka(c,.591,.027,altin,{kod:78,n:52}).halka(c,.508,.008,jade,{kod:93});
    for(let i=0;i<24;i++){
      const t=i*PI/12;
      b.kutu(nok(c,t,.552),[i%2?.012:.024,i%2?.048:.131,.024],i%2?jade:altin,{r:[0,0,-t],kod:96});
      if(!(i%6))b.kristal(nok(c,t,.608),[sin(t),cos(t),0],.179,.049,bronz,{ust:altin,ustK:101});
    }
    for (const s of iki){
      b.bag(2,c,[0,s>0?.865:.127,0,0]).kristal(c,[s,1,0],s>0?.507:.334,.031,'b37330',{ust:sedef,kod:88});
      const q=[s*.527,1.198,-.437];
      b.bag(2,q,[0,s*.56,0,.029]).levha('disli',.21,bronz,{k:q,s:.231,ust:altin,kod:39});
      for(const v of iki){
        b.halka(nok(q,0,0,.028*v),.137,.019,'f9d276',{n:16});
        b.tas(nok(q,0,0,.028*v),.09,jade,{s:[1,1,.374],kod:119});
      }
      const p=[s*.457,1.247,-.009];
      b.bag(omuz(s)+1,p).sarmal([s*.39,1.289,-.01],[s*.568,1.166,-.01],.065,.079,2.46,.011,altin,{ust:turkuaz,ustK:111});
    }
  },
  sureyya(b){
    const c=[0,1.477,-.428],leylak='b07bfd';
    b.bag(2,c,[0,0,.096,.057]).levha('hilal',.061,'e19639',{k:c,s:.644,r:[0,0,.986],ust:sedef,kod:74,ustK:124});
    b.halka(c,.719,.008,altin,{kod:91});
    for(let j=0;j<2;j++){
      const f=j?-1:1;
      b.bag(2,c,[0,f*.45,0,.012]).halka(c,.844,.011,j?leylak:altin,{r:[1.03,0,0],kod:118});
      for(let i=0;i<5;i++){
        const a=i*PI*.4,p=[.851*sin(a),c[1]+.43*cos(a),c[2]+.732*cos(a)];
        if(i%2)yildiz(b,p,.107,j?leylak:altin);
        else b.tas(p,.043,j?altin:leylak,{kod:101});
      }
    }
    const p=[0,1.851,-.023];
    b.bag(4,p,[.41,0,0,.019]).halka(p,.176,.009,altin,{r:[PI/2,0,0],kod:97});
    for(let i=0;i<9;i++){
      const t=i*2*PI/9;
      b.kristal([.175*sin(t),1.849,.175*cos(t)],[sin(t)*.33,1,cos(t)*.33],i%3?.079:.134,.028,leylak,{ust:sedef,kod:91});
    }
  },
  yanki(b){
    const c=[0,1.463,-.406],g='0bbab9';
    for(const s of iki){
      const p=[s*.37,c[1],c[2]];
      b.bag(2,p,[0,s*.46,0,.026]).halka(p,.457,.028,altin,{kod:57}).halka(p,.386,.008,turkuaz,{kod:128});
      for(let j=0;j<16;j++){
        const t=j*PI/8;
        b.kutu(nok(p,t,.433),[.035,.105+.064*cos(4*t),.045],j%2?altin:g,{r:[0,0,-t],kod:85});
        if(!(j%4))b.tas(nok(p,t,.457),.064,turkuaz,{kod:118});
      }
      const k=[s*.51,1.284,-.017];
      b.bag(omuz(s)+1,k);
      for(let j=0;j<3;j++)b.kristal([s*(.427+j*.067),1.309-.045*j,-.046],[-s,.53,-1],.23-j*.037,.058,'15698b',{ust:turkuaz,ustK:129});
      // Çanın tokmağı dış kasnağın tersine sallanır.
      const p0=[s*.586,1.92,-.366],a=[s*.586,1.685,-.366];
      b.bag(2,p0,[0,0,-s*.239,.031]).boru(p0,a,.061,.133,'ac672e',{ust:altin,kod:52,n:12});
      b.halka(a,.132,.017,altin,{r:[PI/2,0,0],n:16}).tas(nok(a,0,-.027),.049,turkuaz,{kod:119});
    }
  },
  lal(b){
    const pembe='ff3c71',g='7d1744',a='ffda9c';
    for (const s of iki){
      const p=[s*.093,1.253,-.221];
      b.bag(2,p,[0,0,s*.098,.02]);
      for(let j=0;j<7;j++){
        const t=s*(.459+j*.429),l=[.95,.887,.737,.581,.659,.799,.73][j],
          q=nok(p,t,l,-.218),m=nok(p,t,l*.614,-.13),m1=nok(m,t+1.57,.096),m2=nok(m,t-1.57,.096);
        b.kristal(p,[sin(t),cos(t),-.218/l],l,.089,j%2?'bb194c':g,{n:4,ust:j%2?'ffa2c1':pembe,ustK:117});
        for(const f of [m1,m2]){
          b.boru(p,f,.011,.007,a,{kod:71,n:5}).boru(f,q,.007,.004,a,{kod:82,n:5});
        }
        b.tas(q,.021,'fff7f4',{kod:115,d:0});
      }
      const q=[s*.102,1.669,-.016];
      b.bag(4,q);
      for(let i=0;i<3;i++)b.kristal(q,[s*(.267+i*.49),1,-.311],.342-.055*i,.041,g,{ust:'ffdeee',ustK:131});
    }
    const r=[0,1.312,-.426];
    b.bag(2,r,[0,.486,0,.021]);
    for(let i=0;i<8;i++){
      const t=i*PI/4;
      b.tas(nok(r,t,.121),.089,pembe,{r:[0,0,-t],s:[.67,1.29,.44],ust:'ffd6e1'});
    }
    b.tas(r,.093,a,{kod:129});
  }
};
