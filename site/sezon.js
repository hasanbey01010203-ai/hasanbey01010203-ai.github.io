// İstanbul takvimi. Yalnızca etkin oyun süresi kazanım getirir. TL ve VIP kayıtlarından ayrıdır.
export const day = (now=Date.now()) => Math.floor((now+10800000)/86400000);
export const week = (now=Date.now()) => Math.floor((day(now)+3)/7);
export const midnight = d => d*86400000-10800000;
export const monday = w => midnight(w*7-3);
export const key = u => 'kryze-season-v1:'+u;
export function read(k,f=null){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
export function write(k,x){try{localStorage.setItem(k,JSON.stringify(x));return true}catch{return false}}
const clean = o => Object.fromEntries(Object.entries(o||{}).filter(([id,t])=>/^[a-z0-9-]{1,32}$/.test(id)&&Number.isSafeInteger(t)&&t>0));
export const total = o => Object.values(o).reduce((t,v)=>t+v,0);
const variety = o => Object.values(o).filter(t=>t>=60000).length;
const count = n => Number.isSafeInteger(n)&&n>=0?n:0;
// Günün oyunu herkeste aynıdır. Yöneticinin kaldırdığı oyun atlanır.
const PICKS=['koz-adasi','son-ray','honey','apex','milyarder','satranc','black-ridge','moto','futbolcu-dle','ucak','blood-mirror','hirt','anime-dle'];
export function pickOf(d){
  const hidden=read('kryze-site',{})?.gizli,off=Array.isArray(hidden)?hidden:[];
  for(let i=0;i<PICKS.length;i++){const id=PICKS[(d+i)%PICKS.length];if(!off.includes(id))return id}
  return PICKS[0];
}
export function stats(user,now=Date.now()){
  const s=read(key(user),{});
  return {day:day(now),week:week(now),all:clean(s.all),today:s.day===day(now)?clean(s.today):{},
    weekly:s.week===week(now)?clean(s.weekly):{},bonus:count(s.bonus),wins:count(s.wins),
    hb:s.week===week(now)?count(s.hb):0,gunler:s.week===week(now)?count(s.gunler):0,
    best:Math.max(count(s.best),count(s.seri?.n)),seri:{g:count(s.seri?.g),n:count(s.seri?.n)}};
}
export const DAILY=3;
// Haftalık sıralama puanı: bu hafta kazanılan XP.
export const points=s=>5*Math.floor(total(s.weekly)/60000)+s.hb;
// Üst üste gelinen gün sayısı. Bugün henüz oynanmadıysa dünkü seri sürer.
export const streak=s=>s.seri.g>=s.day-1?s.seri.n:0;
export function missions(s){
  // İlk DAILY görev her gün değişir, kalanı haftalıktır.
  const id=pickOf(s.day),[dk,xp]=[[10,20],[15,30],[20,40]][s.day%3],kac=2+s.day%2;
  return [
    ['Günün oyunu',Math.floor((s.today[id]||0)/60000),5,30,'dk',id],
    [dk+' dakika oyna',Math.floor(total(s.today)/60000),dk,xp,'dk'],
    [kac+' farklı oyun dene',variety(s.today),kac,kac*15,'oyun'],
    ['Haftada 5 gün uğra',s.gunler,5,100,'gün'],
    ['Maraton',Math.floor(total(s.weekly)/60000),60,100,'dk'],
    ['Kâşif',variety(s.weekly),5,120,'oyun']
  ];
}
export function advance(s,id,ms){
  const before=missions(s),came=total(s.today)>=60000,won=[];
  for(const bucket of [s.today,s.weekly,s.all])bucket[id]=(bucket[id]||0)+ms;
  if(!came&&total(s.today)>=60000&&s.seri.g!==s.day){
    s.seri={g:s.day,n:s.seri.g===s.day-1?s.seri.n+1:1};s.gunler++;s.best=Math.max(s.best||0,s.seri.n);
    const xp=5*Math.min(7,s.seri.n);s.bonus+=xp;s.hb+=xp;
  }
  missions(s).forEach(([name,n,max,xp],i)=>{if(n>=max&&before[i][1]<max){s.bonus+=xp;s.hb+=xp;s.wins++;won.push([name,xp])}});
  s.won=won;
  return s;
}
export function profile(s){
  const time=total(s.all), xp=5*Math.floor(time/60000)+s.bonus, level=1+Math.floor(xp/100);
  const badges=[['İlk adım',time>=60000,'1 dakika oyna'],['Gezgin',variety(s.all)>=3,'3 oyun dene'],
    ['Görev ustası',s.wins>=5,'5 görev tamamla'],['Veteran',time>=36e5,'1 saat oyna'],['Sadık',Math.max(s.best||0,s.seri.n)>=7,'7 gün üst üste oyna'],['Yıldız',level>=10,'10. seviyeye ulaş']];
  return {time,xp,level,badges,titles:['Oyuncu',...badges.filter(b=>b[1]).map(b=>b[0])]};
}
// Görev bitince üstte birkaç saniye görünür, tıklamayı engellemez.
function cheer(won){
  if(!document.body)return;
  const n=document.createElement('output');
  n.textContent=won.map(([name,xp])=>'✓ '+name+' · +'+xp+' XP').join('   ');
  n.style.cssText='position:fixed;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);max-width:88vw;padding:8px 16px;border-radius:14px;background:#0c2528ee;border:1px solid #47706d;color:#ffda73;font:700 14px/1.35 system-ui;z-index:2147483600;pointer-events:none';
  document.body.append(n);setTimeout(()=>n.remove(),4500);
}
export function track(id,user){
  const mine=()=>{try{return (localStorage.getItem('kryze-uid')||'konuk')===user}catch{return false}};
  let last=performance.now(),input=-Infinity,ready=document.readyState==='complete',prev=false;
  const lease='kryze-active:'+user, tab=Math.random().toString(36);
  const alive=()=>mine()&&ready&&!document.hidden&&performance.now()-input<90000;
  function tick(){
    const now=Date.now(),t=performance.now(),elapsed=Math.min(5500,Math.floor(t-last)),active=alive();
    last=t;
    if(!mine())return;
    const other=read(lease);
    if(other?.tab!==tab&&other?.end>now&&other.end<=now+9000){prev=false;return}
    if(active)write(lease,{tab,end:now+8000});
    else if(other?.tab===tab)write(lease,null);
    const credit=prev&&elapsed>0;
    prev=active;
    if(!credit)return;
    const s=stats(user,now);
    const {won,...next}=advance(s,id,elapsed);
    if(write(key(user),next)&&won.length)cheer(won);
  }
  const play=e=>{if(e.isTrusted){input=performance.now();if(!prev)tick()}};
  for(const n of ['keydown','pointerdown','touchstart','wheel','pointermove'])addEventListener(n,play,{capture:true,passive:true});
  addEventListener('load',()=>{ready=true;tick()},{once:true});
  setInterval(tick,4000);
  document.addEventListener('visibilitychange',tick);
  addEventListener('pagehide',()=>{tick();prev=false;if(read(lease)?.tab===tab)write(lease,null)});
  addEventListener('pageshow',()=>{last=performance.now()});
  if(user!=='konuk'&&read('kryze-visible:'+user))
    import('./sosyal.js?v=5').then(m=>m.gameSession(user,id,alive)).catch(()=>{});
}
