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
export function stats(user,now=Date.now()){
  const s=read(key(user),{});
  return {day:day(now),week:week(now),all:clean(s.all),today:s.day===day(now)?clean(s.today):{},
    weekly:s.week===week(now)?clean(s.weekly):{},bonus:Number.isSafeInteger(s.bonus)&&s.bonus>=0?s.bonus:0,
    wins:Number.isSafeInteger(s.wins)&&s.wins>=0?s.wins:0};
}
export function missions(s){
  return [
    ['İlk tur',Math.floor(total(s.today)/60000),3,20,'dk'],
    ['Biraz değişiklik',variety(s.today),2,30,'oyun'],
    ['Maraton',Math.floor(total(s.weekly)/60000),60,100,'dk'],
    ['Kâşif',variety(s.weekly),5,120,'oyun']
  ];
}
export function advance(s,id,ms){
  const before=missions(s);
  for(const bucket of [s.today,s.weekly,s.all])bucket[id]=(bucket[id]||0)+ms;
  missions(s).forEach(([,n,max,xp],i)=>{if(n>=max&&before[i][1]<max){s.bonus+=xp;s.wins++}});
  return s;
}
export function profile(s){
  const time=total(s.all), xp=5*Math.floor(time/60000)+s.bonus, level=1+Math.floor(xp/100);
  const badges=[['İlk adım',time>=60000,'1 dakika oyna'],['Gezgin',variety(s.all)>=3,'3 oyun dene'],
    ['Görev ustası',s.wins>=5,'5 görev tamamla'],['Veteran',time>=36e5,'1 saat oyna'],['Yıldız',level>=10,'10. seviyeye ulaş']];
  return {time,xp,level,badges,titles:['Oyuncu',...badges.filter(b=>b[1]).map(b=>b[0])]};
}
export function track(id,user){
  const mine=()=>{try{return (localStorage.getItem('kryze-uid')||'konuk')===user}catch{return false}};
  let last=performance.now(),input=-Infinity,ready=document.readyState==='complete',prev=false;
  let session=null,points=0,busy=false,period=week();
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
    if(!write(key(user),advance(s,id,elapsed)))return;
    if(period!==s.week){period=s.week;points=0}
    points+=elapsed;
    if(points>=60000&&session&&!busy&&navigator.onLine&&read('kryze-league:'+user)===period){
      busy=true;
      session.point(period).then(()=>{points=0}).catch(()=>{}).finally(()=>{busy=false});
    }
  }
  const play=e=>{if(e.isTrusted){input=performance.now();if(!prev)tick()}};
  for(const n of ['keydown','pointerdown','touchstart','wheel','pointermove'])addEventListener(n,play,{capture:true,passive:true});
  addEventListener('load',()=>{ready=true;tick()},{once:true});
  setInterval(tick,4000);
  document.addEventListener('visibilitychange',tick);
  addEventListener('pagehide',()=>{tick();prev=false;if(read(lease)?.tab===tab)write(lease,null)});
  addEventListener('pageshow',()=>{last=performance.now()});
  if(user!=='konuk'&&(read('kryze-visible:'+user)||read('kryze-league:'+user)===period))
    import('./sosyal.js?v=2').then(m=>m.gameSession(user,id,alive)).then(s=>{session=s}).catch(()=>{});
}
