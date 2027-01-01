const { strict: assert }=require('node:assert');
async function dene(s,root) {
  await s.addInitScript(()=>localStorage.setItem('koz-adasi',JSON.stringify({kr:'yanki',g:3,ip:8})));
  await s.goto(root+'?test&mod=tek&cihaz=pc&guc=1');
  await s.waitForFunction(()=>window.oy?.ben.hazir,null,{timeout:18000});
  await s.evaluate(()=>{
    window.requestAnimationFrame=()=>1;
    oy.olay=null;
    window.ilerle=t=>{for(let i=0;i<Math.ceil(t*60);i++)oy.adim(1/60);};
    ilerle(2.8);
    window.hedef=oy.ekle('hedef','koz',{x:0,z:-10,can:9999});
    window.hazirla=(uz=2)=>{
      const d=oy.ben;
      d.p.set(0,oy.dunya.yer(0,-13),-13); d.v.set(0,0,0);
      d.yon=d.hy=oy.bakis=0;d.yer=true;d.dmz=d.dk=0;d.cd.fill(0);
      hedef.dogur(0,-13+uz);hedef.dmz=hedef.dk=0;hedef.yon=hedef.hy=Math.PI;
      hedef.yer=true;hedef.korun=0;
    };
  });
  await s.waitForFunction(()=>hedef.hazir,null,{polling:100,timeout:15000});
  for(const ad of ['yanki','lal']){
    await s.evaluate(ad=>{if(oy.ben.ad!==ad)oy.ben.kis(ad);},ad);
    await s.waitForFunction(()=>oy.ben.hazir,null,{polling:100,timeout:14000});
    const rapor=await s.evaluate(ad=>{
      const d=oy.ben, R=[], kontrol=()=>{if(!d.is.x.every(Number.isFinite)||!hedef.is.x.every(Number.isFinite)||!oy.kam.position.toArray().every(Number.isFinite))throw Error('poz '+ad);};
      d.dogur(0,-13);ilerle(2);
      for(let u=0;u<2;u++){
        if(u){hazirla(9);d.koz=100;d.kozBas();ilerle(4.3);kontrol();if(!d.ust)throw Error('dönüşüm');}
        for(let i=0;i<4;i++){
          hazirla();d.vuruBasla(i,d.srl[i]);ilerle(1.04);kontrol();
          if(hedef.can===hedef.tam)throw Error('seri '+ad+' '+i);
        }
        for(let i=0;i<4+u;i++){
          hazirla(i===3&&ad==='lal'?7:2.2);
          const y=i===4?d.k.son:d.yl[i],hp=d.can;
          if(d.st!=='serbest')throw Error('önceki hamle '+d.st);
          if(i===4)d.kozBas();else d.yetenek(i);
          if(d.y!==y)throw Error('yetenek '+y.ad);
          if(y.karsila){
            ilerle(.2);hedef.tek(d,{h:10,it:4,ss:.3,tip:'yumruk'});
            if(d.can!==hp||!d.yv.yansit)throw Error('karşı vuruş');
          }
          ilerle(y.sure+.46);kontrol();
          R.push([y.ad,Math.round((hedef.tam-hedef.can)*10)/10]);
        }
      }
      if(ad==='yanki'){
        d.kozBit();ilerle(.5);
        for(const [t,yon,kir] of [[.04,Math.PI,0],[.6,Math.PI,0],[.22,0,0],[.2,Math.PI,1]]){
          hazirla();d.can=d.tam;d.yetenek(1);ilerle(t);hedef.yon=yon;
          hedef.tek(d,{h:4,ss:.2,kir,tip:'yumruk'});
          if(d.can===d.tam)throw Error('geçersiz savunma');ilerle(.7);
        }
      }
      return R;
    },ad);
    console.log(ad,JSON.stringify(rapor));assert(rapor.length===9&&rapor.every(q=>q[1]>0));
  }
}
module.exports=dene;
if(require.main===module)(async()=>{
  const {chromium}=require('playwright');
  const b=await chromium.launch({args:['--enable-unsafe-swiftshader']});
  try{const s=await b.newPage();await dene(s,process.env.KOK||'http://127.0.0.1:8360/');}
  finally{await b.close();}
})();
