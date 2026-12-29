const $=id=>document.getElementById(id),modal=$('showTV'),detail=$('detail');
const el=(parent,tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;parent.append(n);return n};
const button=(parent,label,fn,cls)=>{const n=el(parent,'button',label,cls);n.onclick=fn;return n};
const row=p=>el(p,'div',null,'rowTV');
const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const external=(p,label,url)=>{const a=el(p,'a',label,'action');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
let uid='',cat='Anime',media='',timer,rev=0,busy=false;
function stop(){flush?.();flush=null;clearInterval(watchTick);player?.destroy?.();player=null;rev++;clearTimeout(timer);detail.querySelector('video')?.pause();detail.replaceChildren();if(media)URL.revokeObjectURL(media);media=''}
modal.onclose=()=>{stop();paintRecent()};$('closeTV').onclick=()=>modal.close();
function login(){if(modal.open)modal.close();$('giris').click()}
$('account').onclick=login;
const {items}=await (await fetch('/tv-list.json?v=2')).json();

const original=items.find(x=>x[0]==='uzay');
$('lead').before($('genres').parentElement);
const art=(p,item)=>{const img=el(p,'img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.style.visibility='hidden'};img.src=item[3]};
for(const opt of ['Anime','Dizi','Film','İndirdiklerim']){
 button($('genres'),opt,()=>{cat=opt;$('findTV').value='';draw()});
}
const recent=el($('tv'),'section');recent.id='recentTV';$('lead').after(recent);
let rotation,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,player,watchTick,flush;
const keyTV=()=> 'kryze.progress.v1.'+uid;
function historyTV(){
 try{return JSON.parse(localStorage.getItem(keyTV())||'[]').filter(r=>items.some(x=>x[0]===r.id&&x[2]!=='Film'&&Number.isInteger(r.i)&&r.i>=0&&r.i<(x===original?2:x[5].length)))}catch{return []}
}
function saveTime(item,i,t,d,q,ended=false){
 if(!uid||item[2]==='Film'||!(d>0)||(!ended&&!(t>=1)))return;
 const all=historyTV().filter(r=>r.id!==item[0]||r.i!==i);
 if(!ended&&t<d-1)all.unshift({id:item[0],i,t:Math.floor(t),d,q});
 try{localStorage.setItem(keyTV(),JSON.stringify(all.slice(0,40)))}catch{}
}
function position(item,i){return historyTV().find(r=>r.id===item[0]&&r.i===i)?.t||0}
function paintRecent(){
 recent.replaceChildren();recent.hidden=true;
 if(!uid||cat==='İndirdiklerim'||$('findTV').value.trim())return;
 const records=historyTV();if(!records.length)return;
 recent.hidden=false;const top=row(recent);el(top,'h2','İzlediklerim');
 const rail=el(recent,'div',null,'tvrail');
 for(const [a,b] of [['‹',-1],['›',1]])button(top,a,()=>rail.scrollBy({left:b*rail.clientWidth*.85,behavior:'smooth'})).ariaLabel=b<0?'Geri kaydır':'İleri kaydır';
 for(const r of records){
 const item=items.find(x=>x[0]===r.id);
 const b=button(rail,'',()=>item===original?play(r.i,r.q):openTitle(item,r.i));
 const name=item===original?eps[r.i]:item[5].length===10?(5*r.i+1)+'–'+(r.i===9?51:5*r.i+5)+'. bölüm':item[5].length>1?r.i+1+'. bölüm':'Devam et';
 art(b,item===original?[0,0,0,'/uzay'+(r.i+1)+'.webp']:[0,0,0,'https://i.ytimg.com/vi/'+item[5][r.i]+'/hqdefault.jpg']);
 const progress=el(b,'progress');progress.max=r.d;progress.value=r.t;
 el(b,'b',item[1]);el(b,'small',name+' · '+Math.floor(r.t/60)+':'+String(r.t%60).padStart(2,'0'));
 }
}
function showcase(lead,list){
 let n=0;lead.hidden=false;
 const wrap=el(lead,'section',null,'tvslide');
 function slide(step){
 n=(n+step+list.length)%list.length;const hero=list[n];wrap.replaceChildren();art(wrap,hero);
 const splash=el(wrap,'div');el(splash,'b',hero[4]);el(splash,'h1',hero[1]);
 button(splash,'İzle',()=>openTitle(hero),'action');
 wrap.onclick=e=>{if(!e.target.closest('button'))openTitle(hero)};
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)wrap.animate([{opacity:.28,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'});
 }
 slide(0);
 if(cat!=='Anime')return;
 const nav=el(lead,'div',null,'tvnav');nav.ariaLabel='Öne çıkan animeler';
 const tick=()=>{clearInterval(rotation);rotation=setInterval(()=>{if(!paused&&!document.hidden&&!modal.open&&!lead.matches(':hover')&&!wrap.contains(document.activeElement))slide(1)},6000)};
 button(nav,'‹',()=>{slide(-1);tick()}).ariaLabel='Önceki anime';
 const pause=button(nav,'',()=>{paused=!paused;sync();tick()});
 function sync(){pause.textContent=paused?'▶':'Ⅱ';pause.ariaLabel=paused?'Geçişi başlat':'Geçişi durdur'}
 sync();button(nav,'›',()=>{slide(1);tick()}).ariaLabel='Sonraki anime';tick()
}
let ytReady;
function trackFrame(frame,item,index){
 if(item[2]==='Film')return;
 const mine=rev;
 if(!ytReady)ytReady=new Promise(resolve=>{
 if(window.YT?.Player)return resolve();
 window.onYouTubeIframeAPIReady=()=>resolve();
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)
 });
 ytReady.then(()=>{
 if(rev!==mine||!frame.isConnected)return;
 let started=false,ended=false;
 player=new YT.Player(frame,{events:{onStateChange:e=>{
 if(mine!==rev)return;
 if(e.data===1){started=true;ended=false}
 if(e.data===0)ended=true;
 if(started)flush?.();
 }}});
 flush=()=>{if(started&&player?.getCurrentTime)saveTime(item,index,player.getCurrentTime(),player.getDuration(),null,ended)};
 watchTick=setInterval(flush,2000);
 });
}
addEventListener('pagehide',()=>flush?.());
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush?.()});

function draw(){clearInterval(rotation);paintRecent();
 const search=clean($('findTV').value.trim());
 for(const n of $('genres').children)n.setAttribute('aria-pressed',String(n.textContent===cat));
 const box=$('covers'),lead=$('lead'),input=$('findTV');
 box.replaceChildren();lead.replaceChildren();lead.hidden=true;$('moreTV').hidden=true;
 input.hidden=cat==='İndirdiklerim';input.placeholder=cat+' ara';
 if(input.hidden){downloads(box);return}
 const list=items.filter(t=>t[2]===cat&&clean(t[1]+' '+t[4]).includes(search));
 $('summary').textContent=list.length?cat+' · '+list.length:'Sonuç bulunamadı';
 if(!search&&list.length)showcase(lead,list);
 for(const item of list){
  const card=button(box,'',()=>openTitle(item));art(card,item);el(card,'b',item[1]);el(card,'small',item[4]);
 }
}
$('findTV').oninput=draw;
addEventListener('online',draw);addEventListener('offline',draw);
function reset(title){
 stop();if(!modal.open)modal.showModal();modal.scrollTop=0;el(detail,'h2',title);
}
function intro(label,action){
 if(!uid)return login();
 reset(label);const screen=el(detail,'div',null,'intro');
 el(screen,'strong','Kryze TV uygulaması sunar');el(screen,'p','Kaçak yayınlardan izlemeyin. Resmî kaynakları tercih edin.');
 const mine=rev;
 const run=()=>{if(mine!==rev||!uid||!modal.open)return;clearTimeout(timer);screen.remove();action()};
 button(screen,'Geç',run);timer=setTimeout(run,2100);
}

let pending=null;
function openTitle(item,index=0){
 if(!uid){pending=item;return login()}
 reset(item[1]);
 if(item===original)return space();
 const ids=item[5],id=ids[index];
 const frame=el(detail,'iframe');frame.title=item[1];frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'&start='+position(item,index);trackFrame(frame,item,index);
 if(ids.length>1){
  const controls=row(detail);
  ids.forEach((_,n)=>{
   const label=ids.length===10?(5*n+1)+'–'+(n===9?51:5*n+5):n+1+'. bölüm';
   const b=button(controls,label,()=>openTitle(item,n));b.setAttribute('aria-pressed',String(n===index));
  });
 }
 external(row(detail),'YouTube’da aç','https://www.youtube.com/watch?v='+id);
}
const eps=['Yörünge','Tutulma'],qualities=[2160,1440,1080,720,144];
const url=(n,q)=>'/uzay'+(n+1)+'-'+q+'.mp4',storage=user=>caches.open('kryze-tv-media-'+user);
function space(){
 el(detail,'p','Kryze orijinal kısa dizisi · 1 sezon · 2 sessiz bölüm · 30 sn / bölüm');
 const poster=el(detail,'img');poster.src=original[3];poster.alt='';poster.style.cssText='width:100%;max-height:220px;object-fit:cover;border-radius:14px';
 if(!uid)return;
 const tools=row(detail),sel=el(tools,'select');sel.ariaLabel='İndirme ve izleme kalitesi';qualities.forEach(q=>sel.add(new Option(q===2160?"4K · 2160p":q+"p",q)));sel.value="1080";
 button(tools,'Sezon indir',()=>save([0,1],sel.value),'action');
 eps.forEach((name,i)=>{el(detail,'b',(i+1)+'. '+name);const r=row(detail);button(r,'İzle',()=>play(i,sel.value));button(r,'Bölüm indir',()=>save([i],sel.value))});
 el(detail,'p','İndirilenler yalnızca bu cihazda saklanır. Site verilerini silersen kaybolur.').id='savedTV';
}
async function save(ids,q){
 if(!uid||busy)return;
 busy=true;const user=uid,note=$('savedTV');let done=0;
 try{
  const cache=await storage(user);
  for(const i of ids){
   note.textContent='İndiriliyor · '+eps[i]+' '+q+'p';
   const src=url(i,q);
   if(!await cache.match(src)){
    const r=await fetch(src);if(r.status!==200||!r.headers.get('content-type')?.includes('video'))throw Error();
    if(uid!==user)return;await cache.put(src,r);
   }
   done++;
  }
  if(!navigator.serviceWorker)throw Error();await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,10000))]);
  note.textContent=done+' bölüm hazır · '+q+'p · İndirdiklerim';
  navigator.storage?.persist?.().catch(()=>{});
 }catch{note.textContent=done+' bölüm kaydedildi. Bağlantını ve cihazındaki boş alanı kontrol et.'}
 finally{busy=false;if(cat==='İndirdiklerim')draw()}
}
async function downloads(box){
 $('summary').textContent='Bu cihazdaki bölümler';
 if(!uid){button(box,'Giriş yap',login);return}
 const user=uid;
 try{
  const cache=await storage(user);const keys=await cache.keys();
  if(cat!=='İndirdiklerim'||user!==uid)return;
  box.replaceChildren();
  for(let i=0;i<2;i++)for(const q of qualities){
   const src=url(i,q);if(!keys.some(k=>new URL(k.url).pathname===src))continue;
   const entry=el(box,'div');art(entry,[0,0,0,'/uzay'+(i+1)+'.webp']);el(entry,'p','Kozmos · '+eps[i]+' · '+q+'p');
   const tools=row(entry);button(tools,'İzle',()=>play(i,q),'action');button(tools,'Sil',async()=>{if(confirm('Bu indirme silinsin mi?')){await cache.delete(src);draw()}});
  }
  if(!box.childElementCount){$('summary').textContent='Henüz bölüm indirmedin.';button(box,'Kozmos’u incele',()=>openTitle(original))}
 }catch{$('summary').textContent='Bu tarayıcıda indirmeler açılamadı.'}
}
function play(i,q){
 intro('Kozmos · '+eps[i],async()=>{
 const mine=rev,src=url(i,q);let blob;
 try{const r=await (await storage(uid)).match(src);if(r)blob=await r.blob()}catch{}
 if(mine!==rev||!uid)return;
 if(!blob&&!navigator.onLine){el(detail,'p','Bu kalite indirilmedi. İndirdiklerim bölümünden kayıtlı sürümü seç.');return}
 const video=el(detail,'video');video.controls=true;video.playsInline=true;video.autoplay=true;video.src=blob?(media=URL.createObjectURL(blob)):src;
 const start=position(original,i);
 video.onloadedmetadata=()=>{if(start)video.currentTime=start};
 flush=()=>{if(mine===rev)saveTime(original,i,video.currentTime,video.duration,q,video.ended)};
 video.ontimeupdate=video.onended=()=>{if(mine===rev)flush?.()};
 video.onerror=()=>el(detail,'p','Video açılamadı. Bağlantını veya tarayıcı desteğini kontrol et.');
 el(detail,'small',q+'p · '+(blob?'Cihazdan oynatılıyor':'Çevrim içi'));
 });
}
draw();
const F=await import('/site/fb.js');
const auth=F.getAuth(F.getApps()[0]||F.initializeApp(window.KRYZE.firebase));
F.onAuthStateChanged(auth,u=>{
 const next=u&&!u.isAnonymous?u.uid:'';
 if(next!==uid&&modal.open){stop();modal.close()}
 uid=next;$('account').textContent=uid?'Hesabım':'Giriş yap';
 if(uid&&pending){const next=pending;pending=null;openTitle(next)}if(uid&&!navigator.onLine)cat='İndirdiklerim';draw()
});
