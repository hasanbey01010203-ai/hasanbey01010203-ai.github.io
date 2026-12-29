const $=id=>document.getElementById(id),modal=$('showTV'),detail=$('detail');
const el=(parent,tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;parent.append(n);return n};
const button=(parent,label,fn,cls)=>{const n=el(parent,'button',label,cls);n.onclick=fn;return n};
const row=p=>el(p,'div',null,'rowTV');
const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const external=(p,label,url)=>{const a=el(p,'a',label,'action');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
let uid='',cat='Anime',media='',timer,rev=0,busy=false;
function stop(){extraURLs.forEach(x=>URL.revokeObjectURL(x));extraURLs=[];flush?.();flush=null;clearInterval(watchTick);player?.destroy?.();player=null;rev++;clearTimeout(timer);detail.querySelector('video')?.pause();detail.replaceChildren();if(media)URL.revokeObjectURL(media);media=''}
modal.onclose=()=>{stop();paintRecent()};$('closeTV').onclick=()=>modal.close();
function login(){if(modal.open)modal.close();$('giris').click()}
$('account').onclick=login;
const {items,anime=[],platforms=[]}=await (await fetch('/tv-list.json?v=3')).json();
const netflix=id=>'https://www.netflix.com/tr/title/'+id;
// Keep studio entries in slot 6. Slot 7 maps official uploads to their own chapter times.
function seriesEntry(show){
 const episodes=[];
 for(const season of show.seasons){
   const labels=season.labels||[null];
   labels.forEach((number,i)=>{
     const id=season.ids?.[i]||season.id;
     const label=number===null?'Sezon videosu':!Number.isFinite(Number(number))?number:number+'. bölüm';
     episodes.push({id,label,season:season.name,start:season.starts?.[i]??0,end:season.starts?.[i+1]});
   });
 }
 const ids=episodes.map(e=>e.id);
 const region=show.source==='Muse Asia';
 const info=region?'Muse Asia · Bölge sınırlı':show.source==='Spacetoon Türkiye'?'Türkçe dublaj':'İngilizce';
 return ['yt-'+ids[0],show.title,'Anime','https://i.ytimg.com/vi/'+ids[0]+'/hqdefault.jpg',info,ids,null,{...show,region,episodes}];
}
items.unshift(...anime.map(seriesEntry));
const quick=el($('tv'),'div',null,'tv-quick');
$('summary').after(quick);
for(const [label,term] of [['Tümü',''],['Türkçe','Türkçe'],['Pokémon','Pokémon'],['Muse Asia','Muse Asia']]){
 const b=button(quick,label,()=>{$('findTV').value=term;draw()});
 b.dataset.filter=clean(term);
}
const links=el($('tv'),'section',null,'tv-links');
$('covers').before(links);
function drawLinks(search){
 links.hidden=true;links.replaceChildren();
 if(cat!=='Anime')return;
 const results=platforms.filter(([name],i)=>clean(name+(i<5?' Yedi Ölümcül Günah The Seven Deadly Sins Nanatsu no Taizai':'')).includes(search));
 const morevna=clean('Morevna').includes(search);
 if(!results.length&&!morevna)return;
 links.hidden=false;
 const menu=el(links,'details');menu.open=!!search;
 el(menu,'summary','Resmî sitelerde izle · Netflix ve Morevna');
 if(results.length){
   el(menu,'small','Netflix Türkiye · Abonelik gerekebilir');
   const r=row(menu);
   for(const [name,id] of results)external(r,name,netflix(id));
 }
 if(morevna){
   el(menu,'small','Morevna Project · Ücretsiz');
   const r=row(menu);
   external(r,'Morevna · 3. bölüm','https://morevnaproject.org/anime/episode-3-new/');
   external(r,'Morevna · 4. bölüm','https://morevnaproject.org/anime/episode-4/');
 }
}
function episodeName(item,i){
 const ep=item[7]?.episodes[i];
 if(ep)return ep.season+' · '+ep.label;
 if(item[0]==='yR7FEqEG_Ho')return (5*i+1)+'–'+(i===9?51:5*i+5)+'. bölüm';
 return item[5].length>1?(i+1)+'. bölüm':'Devam et';
}

const original=items.find(x=>x[0]==='uzay');
$('lead').before($('genres').parentElement);
const art=(p,item)=>{const img=el(p,'img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.classList.add('tv-art-fallback');img.removeAttribute('src')};img.src=item[3]};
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
 const b=button(rail,'',()=>item[6]?watchCustom(item,r.i,r.q):item===original?play(r.i,r.q):openTitle(item,r.i));
 const name=item[6]?item[6].episodes[r.i].title:item===original?eps[r.i]:episodeName(item,r.i);
 art(b,item[6]?item:item===original?[0,0,0,'/uzay'+(r.i+1)+'.webp']:[0,0,0,'https://i.ytimg.com/vi/'+item[5][r.i]+'/hqdefault.jpg']);
 const progress=el(b,'progress');progress.max=r.d;progress.value=r.t;
 el(b,'b',item[1]);el(b,'small',name+' · '+Math.floor(r.t/60)+':'+String(r.t%60).padStart(2,'0'));
 }
}
function showcase(lead,list){
 let n=0;lead.hidden=false;
 const wrap=el(lead,'section',null,'tvslide');
 function slide(step){
 n=(n+step+list.length)%list.length;const hero=list[n];wrap.replaceChildren();art(wrap,hero);
 const splash=el(wrap,'div');el(splash,'small',cat==='Anime'?'ÖNE ÇIKAN ANİME':cat==='Dizi'?'ÖNE ÇIKAN DİZİ':'ÖNE ÇIKAN FİLM');el(splash,'b',hero[4]);el(splash,'h1',hero[1]);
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
function trackFrame(frame,item,index,note){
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
 },onError:()=>{
   if(mine!==rev)return;
   note.hidden=false;
   note.textContent='Yayın burada açılamadı. Bölge veya site içinde oynatma izni sınırlı olabilir. Resmî bağlantıyı dene.';
 }}});
 const ep=item[7]?.episodes[index];
 flush=()=>{
   if(!started||typeof player?.getCurrentTime!=='function')return;
   const t=player.getCurrentTime(),start=ep?.start||0;
   const end=ep?.end||player.getDuration();
   if(!(end>start)||!Number.isFinite(t))return;
   saveTime(item,index,Math.max(0,t-start),end-start,null,ended||t>=end);
 };
 watchTick=setInterval(flush,2000);
 });
}
addEventListener('pagehide',()=>flush?.());
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush?.()});

const tvHead=$('tv').querySelector('.tvhead');
tvHead.insertBefore($('tvInstall'),$('account'));
$('app-install').setAttribute('aria-label','Kryze’yi indir');
$('genres').parentElement.classList.add('switchTV');

function draw(){clearInterval(rotation);paintRecent();
 const search=clean($('findTV').value.trim());
 for(const n of $('genres').children)n.setAttribute('aria-pressed',String(n.textContent===cat));
 const box=$('covers'),lead=$('lead'),input=$('findTV');
 box.replaceChildren();lead.replaceChildren();lead.hidden=true;$('moreTV').hidden=true;
 input.hidden=cat==='İndirdiklerim';input.placeholder=cat+' ara';
 quick.hidden=cat!=='Anime';
 for(const b of quick.children)b.setAttribute('aria-pressed',String(search===b.dataset.filter));
 drawLinks(search);
 if(input.hidden){downloads(box);return}
 const list=items.filter(t=>t[2]===cat&&clean([t[1],t[4],t[7]?.alias,t[7]?.source].join(' ')).includes(search));
 $('summary').textContent=list.length?({Anime:'Animeler',Film:'Filmler',Dizi:'Diziler'})[cat]+'  ·  '+list.length:links.hidden?'Sonuç bulunamadı':'Resmî yayın bağlantıları';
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
 if(item[6])return custom(item,index);if(item===original)return space();
 const ids=item[5],id=ids[index],show=item[7],ep=show?.episodes[index];
 const offset=ep?.start||0;
 const start=offset+position(item,index);
 if(show){
   const title=el(detail,'div',null,'tv-source');
   el(title,'strong',episodeName(item,index));
   el(title,'small',show.source+' · YouTube');
   if(show.region)el(detail,'p','Bu yayın Türkiye’de açılmayabilir. Bölge ve altyazı seçeneklerini yayıncı belirler.','tv-region');
 }
 const frame=el(detail,'iframe');frame.title=item[1]+' · '+episodeName(item,index);frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 const query=new URLSearchParams({autoplay:1,playsinline:1,rel:0,enablejsapi:1,origin:location.origin,start});
 if(ep?.end)query.set('end',ep.end);
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?'+query;
 const note=el(detail,'p',null,'tv-region');note.setAttribute('role','status');note.hidden=true;
 trackFrame(frame,item,index,note);
 const actions=row(detail);
 const watch='https://www.youtube.com/watch?v='+id;
 external(actions,'YouTube’da aç',watch+(start?'&t='+start+'s':''));
 if(show?.nf)external(actions,'Netflix Türkiye · Abonelik',netflix(show.nf));
 if(show){
   const seasons=el(detail,'select');seasons.ariaLabel='Sezon seç';
   for(const season of show.seasons)seasons.add(new Option(season.name,season.name));
   seasons.value=ep.season;seasons.hidden=seasons.length===1;
   const choices=el(detail,'div',null,'tv-parts');
   const pick=()=>{
     choices.replaceChildren();
     const list=show.episodes.map((entry,i)=>({...entry,i})).filter(entry=>entry.season===seasons.value);
     if(list.length===1&&list[0].i===index)return;
     for(const {label,i} of list){
       const b=button(choices,label,()=>openTitle(item,i));
       b.setAttribute('aria-pressed',String(i===index));
       const t=position(item,i);
       if(t)el(b,'small',Math.floor(t/60)+':'+String(t%60).padStart(2,'0'));
     }
   };
   seasons.onchange=pick;pick();
 }else if(ids.length>1){
   const controls=row(detail);
   ids.forEach((_,n)=>{
     const b=button(controls,episodeName(item,n),()=>openTitle(item,n));b.setAttribute('aria-pressed',String(n===index));
   });
 }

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
  downloadedTV(box,cache,keys);if(!box.childElementCount){$('summary').textContent='Henüz bölüm indirmedin.';button(box,'Kozmos’u incele',()=>openTitle(original))}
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
let manager,library=[],adminBtn;
const entry=t=>[t.id,t.title,t.kind,t.cover,t.episodes.length+' bölüm',t.episodes.map(e=>e.id),t];
async function initLibrary(){
 try{library=await (await fetch('/tv-studio.json')).json();items.unshift(...library.map(entry));draw()}catch{}
}
async function setupAdmin(user){
 manager?.clear();manager=null;adminBtn?.remove();if(!user)return;
 try{
 const doc=await F.getDoc(F.doc(F.getFirestore(),'yonetici',user));
 if(uid!==user||!doc.exists())return;
 const {studio}=await import('/studio.js?v=1');await catalogReady;
 if(uid!==user)return;
 manager=studio({uid,library,detail,el,row,button,reset,external,alive:()=>uid===user,openTitle:t=>openTitle(entry(t))});
 adminBtn=button($('tv').querySelector('.tvhead'),'Stüdyo',()=>manager.show());adminBtn.id='studioBtn';
 }catch{}
}
const assetPath=k=>k.startsWith('blob:')?k:'/'+k;
const srcParts=s=>Array.isArray(s.src)?s.src:[s.src];
async function readMedia(k,user,store=false){
 const path=assetPath(k);
 if(path.startsWith('blob:'))return (await fetch(path)).blob();
 const cache=await storage(user);
 const hit=await cache.match(path);if(hit)return hit.blob();
 const r=await fetch(path);if(!r.ok)throw Error();
 if(store)await cache.put(path,r.clone());return r.blob()
}
function custom(item,index){
 const t=item[6],preview=t.cover.startsWith('blob:')||!library.some(v=>v===t),user=uid;
 const bar=row(detail),seasons=el(bar,'select');seasons.ariaLabel='Sezon';
 for(const n of new Set(t.episodes.map(x=>x.s)))seasons.add(new Option(n+'. sezon',n));
 seasons.value=t.episodes[index].s;
 const list=el(detail,'div');
 const render=()=>{
 list.replaceChildren();
 const eps=t.episodes.filter(e=>e.s===+seasons.value);
 const note=el(list,'p');
 async function saveAll(entries,pref){
 try{
 let downloaded=0;
 for(const e of entries){
 if(uid!==user)return;
 const s=e.sources.find(x=>x.label===pref)||e.sources[0];
 for(const k of [...srcParts(s),...e.subs.map(x=>x.src)]){note.textContent=e.title+' indiriliyor…';await readMedia(k,user,true)}
 downloaded++;note.textContent=downloaded+' bölüm hazır · İndirdiklerim'
 }
 }catch{note.textContent='İndirme tamamlanamadı. Bağlantını ve boş alanı kontrol et.'}
 }
 const picks=[];
 for(const e of eps){
 el(list,'h3',e.n+'. '+e.title);
 const tools=row(list),sel=el(tools,'select');sel.ariaLabel='Ses ve kalite';
 e.sources.forEach((s,i)=>sel.add(new Option(s.label,i)));picks.push(sel);
 button(tools,'İzle',()=>watchCustom(item,t.episodes.indexOf(e),+sel.value,preview),'action');
 if(!preview)button(tools,'Bölüm indir',()=>saveAll([e],e.sources[sel.value].label))
 }
 if(!preview)button(list,'Sezon indir',()=>saveAll(eps,eps[0].sources[picks[0].value].label));
 else button(list,'Stüdyoya dön',()=>manager.show());
 };
 seasons.onchange=render;render()
}
let extraURLs=[];
async function watchCustom(item,index,choice=0,preview=false){
 if(!uid)return login();
 const e=item[6].episodes[index],s=e.sources[choice]||e.sources[0],user=uid;
 reset(item[1]+' · '+e.title);
 const mine=rev,loading=el(detail,'p','Video yükleniyor…');
 try{
 const parts=[];for(const k of srcParts(s))parts.push(await readMedia(k,user));
 if(mine!==rev||uid!==user)return;
 const v=el(detail,'video');v.controls=true;v.playsInline=true;v.autoplay=true;
 v.onloadedmetadata=()=>{if(!preview)v.currentTime=position(item,index)};
 v.onerror=()=>{loading.hidden=false;loading.textContent='Video bu tarayıcıda oynatılamıyor.'};
 if(!preview){flush=()=>{if(mine===rev)saveTime(item,index,v.currentTime,v.duration,choice,v.ended)};v.ontimeupdate=v.onended=flush}
 for(const a of e.subs){
 const b=await readMedia(a.src,user);if(mine!==rev)return;
 const track=el(v,'track');track.kind='subtitles';track.label=a.label;track.srclang='und';track.default=a===e.subs[0];track.src=URL.createObjectURL(new Blob([b],{type:'text/vtt'}));extraURLs.push(track.src)
 }
 loading.hidden=true;
 v.src=media=URL.createObjectURL(new Blob(parts,{type:(Array.isArray(s.src)?s.src[0]:s.src).includes('.webm')||parts[0].type==='video/webm'?'video/webm':'video/mp4'}));
 button(row(detail),'Bölümler',()=>openTitle(item,index));
 if(preview)button(row(detail),'Stüdyoya dön',()=>manager.show())
 }catch{if(mine===rev)loading.textContent='Video açılamadı. İndirmeleri veya bağlantını kontrol et.'}
}
function downloadedTV(box,cache,keys){
 for(const item of items.filter(t=>t[6]))item[6].episodes.forEach((e,i)=>e.sources.forEach((s,j)=>{
 if(!srcParts(s).every(k=>keys.some(key=>new URL(key.url).pathname===assetPath(k))))return;
 const ent=el(box,'div');art(ent,item);el(ent,'p',item[1]+' · '+e.title+' · '+s.label);
 const tools=row(ent);button(tools,'İzle',()=>watchCustom(item,i,j),'action');button(tools,'Sil',async()=>{if(confirm('Bu indirme silinsin mi?')){for(const k of srcParts(s))await cache.delete(assetPath(k));draw()}})
 }))
}

draw();const catalogReady=initLibrary();
const F=await import('/site/fb.js');
const auth=F.getAuth(F.getApps()[0]||F.initializeApp(window.KRYZE.firebase));
F.onAuthStateChanged(auth,u=>{
 const next=u&&!u.isAnonymous?u.uid:'';
 if(next!==uid&&modal.open){stop();modal.close()}
 uid=next;setupAdmin(uid);$('account').textContent=uid?'Hesabım':'Giriş yap';
 if(uid&&pending){const next=pending;pending=null;openTitle(next)}if(uid&&!navigator.onLine)cat='İndirdiklerim';draw()
});
