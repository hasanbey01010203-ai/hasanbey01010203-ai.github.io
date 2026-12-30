window.bek=s=>new Promise(r=>setTimeout(r,s*1000));
// dur: gerçek döngüyü durdur; ileri: çizmeden saniye ilerlet; foto: birkaç kare çiz
window.T={dur(){O.donus=0},ileri(s,f,dt=1/50){O.cizme=1;const n=Math.round(s/dt);for(let i=0;i<n;i++){f?.(i*dt);O.kare(dt)}O.cizme=0},
async foto(n=6){O.cizme=0;for(let i=0;i<n;i++){O.kare(1/60);await new Promise(r=>setTimeout(r,0))}},
bas(k,s=.05){O.g.b.add(k);O.g.bas.add(k);T.ileri(s);O.g.b.delete(k);O.g.birak.add(k)},
async basla(z=1){const a=O.sahneY.giris,u=O.sahneY.uyan;O.sahneY.giris=async()=>{O.sahneY.f=null};O.sahneY.uyan=async()=>{O.ay.kapak(0);O.ay.perde(0,.01)};await O.yeni(z);O.sahneY.giris=a;O.sahneY.uyan=u;T.dur();document.querySelector('#perde').style.opacity=0},
async git(x,z,yaw=0,y){const P=O.P;if(P.oturan)O.P.kalk?.();O.arac.surulen=false;P.oturan=null;const yy=y??O.A.h(x,z)+.05;await O.hazirYer(new THREE.Vector3(x,yy,z));P.koy(x,yy,z,yaw);T.ileri(.4)},
bak(p){const P=O.P,k=O.K.position,d=new THREE.Vector3(p.x-k.x,p.y-k.y,p.z-k.z);P.yaw=Math.atan2(-d.x,-d.z);P.pitch=Math.atan2(d.y,Math.hypot(d.x,d.z))},
gun(h,hv='acik'){O.hava.s=h;O.hava.degis(hv,9e3);O.hava.sabit=1;O.hava.poz=null;O.hava.guncelle(.1,true);O.hava.poz=O.G.poz},
hal(){const P=O.P;return{p:[P.p.x,P.p.y,P.p.z].map(v=>+v.toFixed(2)),yaw:+P.yaw.toFixed(2),D:Object.fromEntries(Object.entries(P.D).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(2):v])),el:O.el.id,ic:P.ic?.ad,ya:O.yeralti,odak:document.querySelector('#odak.a')?.innerText.replace(/\n/g,' / '),not:[...document.querySelectorAll('#not div')].map(e=>e.innerText)}}};
window.HIZ=10;
Object.assign(T,{
bul(re){O.et.adaylar();return (O.et.yakin||[]).map(a=>({a,y:O.et.yazi(a)||[]})).filter(q=>re.test((q.y[0]||'')+' | '+(q.y[1]||'')))},
liste(){O.et.adaylar();return (O.et.yakin||[]).map(a=>(O.et.yazi(a)||[]).slice(0,2).join(' | '))},
yer(a){if(a.w)return a.w;const v=new THREE.Vector3();if(a.y==='esya')return v.copy(a.t.p).setY(a.t.p.y+.04);if(a.y==='parca'){O.et.parcaYer(a.q,v);if(a.q.tip==='cekmece')v.addScaledVector(new THREE.Vector3(a.q.ek==='x'?1:0,0,a.q.ek==='x'?0:1).transformDirection(a.q.c.k.M),(a.q.ek==='x'?a.q.s.x:a.q.s.z)*.5);return v}if(a.y==='tasi'){v.copy(a.c.k.p);v.y+=O.W.depo.T[a.c.a].merY;return v}if(a.n?.tip==='kapi')O.et.kapiYer(a.n.q,a.n.p);return v.copy(a.p||a.n.p)},
odak(){return document.querySelector('#odak.a')?.innerText.replace(/\n+/g,' / ')||null},
E(re,s=0){const L=T.bul(re);if(!L.length)return 'YOK: '+T.liste().join(' ; ');const y=T.yer(L[0].a);T.bak(y);T.ileri(.12);T.bak(y);T.ileri(.25);T.bak(y);T.ileri(.05);const o=T.odak();O.g.b.add('KeyE');O.g.bas.add('KeyE');T.ileri(.04);O.g.b.has('KeyE');T.ileri(Math.max(.1,s));O.g.b.delete('KeyE');O.g.birak.add('KeyE');T.ileri(.1);return o},
yanas(b,p,uz=1.1){const B=O.W.B[b],q=B.dunya(p);return q},
canta(){return O.env.L.map(x=>x.id+(x.n>1?'x'+x.n:'')).join(',')}});

T.canlan=()=>{O.bitti=null;O.ay.kapat(1);Object.assign(O.P.D,{can:100,kanama:0,isi:36.6,ac:80,su:80,nefes:100,stres:10});document.querySelector('#perde').style.opacity=0;O.P.kilit=0};
const _o=O.oldu;O.olumYaz=[];if(!window.OLUM)O.oldu=n=>{O.olumYaz.push(n);O.P.D.can=100};
// binanın yerel noktasına git
T.ic=async(b,x,y,z,yaw=0)=>{if(O.P.oturan){O.P.kalk?.();O.arac.surulen=false;O.P.oturan=null}const B=O.W.B[b],q=B.dunya([x,y,z]);await O.hazirYer(q.clone());O.P.koy(q.x,q.y+.06,q.z,B.yer[3]+yaw);T.ileri(.4);return q};
T.yakinNok=(b,tip)=>O.et.nok.find(n=>n.b?.ad===b&&n.tip===tip);
T.nokGit=async(b,tip,re,s=2.6)=>{if(O.P.oturan){O.P.kalk?.();O.arac.surulen=false;O.P.oturan=null}const n=T.yakinNok(b,tip);if(!n)return 'nokta yok '+tip;const B=O.W.B[b];let r='';for(const [a,c] of [[0,1.1],[0,-1.1],[1.1,0],[-1.1,0],[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]]){const l=B.yerel(n.p.clone(),new THREE.Vector3());const h=O.F.isin(B.dunya([l.x+a,l.y+.6,l.z+c]),{x:0,y:-1,z:0},3.2,1<<16|0xffff);const q=B.dunya([l.x+a,l.y,l.z+c]);const y=h?B.dunya([l.x+a,l.y+.6,l.z+c]).y-h.t:q.y-1;O.P.koy(q.x,y+.06,q.z,0);T.ileri(.35);r=T.E(re,s);if(!/^YOK/.test(r||'YOK')&&re.test(r||''))return r}return r};
T.konusma=async(max=20)=>{for(let i=0;i<max*4;i++){await bek(.25);T.ileri(.1);if(!O.hikaye.konus&&!O.ay.secB)return true;if(O.ay.secB)return 'secim: '+[...document.querySelectorAll('#secim button')].map(b=>b.innerText.replace(/\n/g,' ')).join(' / ')}return 'uzun'};
// çizmeden gerçek zamanlı koş: açılış ve son sahneleri için
T.kos=()=>{O.donus=0;O.cizme=1;let s=performance.now();const f=()=>{if(T.dk)return;const n=performance.now();let d=Math.min(.6,(n-s)/1000);s=n;while(d>0){const k=Math.min(.034,d);O.kare(k);d-=k}T.kz=setTimeout(f,12)};T.dk=0;f()};
T.cek=async(n=5)=>{T.dk=1;await bek(.05);O.cizme=0;for(let i=0;i<n;i++){O.kare(1/60);await new Promise(r=>setTimeout(r,0))}O.cizme=1;};
// sanal saat: bekleme ve sahneler gerçek süreden bağımsız ilerler
T.sanal=()=>{if(T.gt)return;T.gt=window.setTimeout.bind(window);const gc=window.clearTimeout.bind(window);T.vt=0;T.vq=[];let n=1e6;window.setTimeout=(f,ms=0,...a)=>{const id=++n;T.vq.push({id,t:T.vt+(ms||0)/1000,f:()=>f(...a)});return id};window.clearTimeout=id=>{if(id<1e6)return gc(id);T.vq=T.vq.filter(q=>q.id!==id)};O.donus=0;O.cizme=1;};
T.akit=async(s,kos)=>{const h=1/30;for(let i=0;i<s/h;i++){T.vt+=h;const d=T.vq.filter(q=>q.t<=T.vt).sort((a,b)=>a.t-b.t);T.vq=T.vq.filter(q=>q.t>T.vt);for(const q of d)q.f();O.kare(h);await new Promise(r=>T.gt(r,0));if(kos&&kos())return (i*h).toFixed(1)}return s};
T.res=async(n=6)=>{O.cizme=0;for(let i=0;i<n;i++){O.kare(1/60);await new Promise(r=>T.gt(r,0))}O.cizme=1;document.getAnimations().forEach(a=>{try{a.finish()}catch{}})};
