import {story,episodeCopy} from './tv-rehber.js?v=3';
const $=id=>document.getElementById(id),modal=$('showTV'),detail=$('detail');
const el=(parent,tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;parent.append(n);return n};
const button=(parent,label,fn,cls)=>{const n=el(parent,'button',label,cls);n.onclick=fn;return n};
const row=p=>el(p,'div',null,'rowTV');
const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const external=(p,label,url)=>{const a=el(p,'a',label,'action');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
let uid='',cat='Keşfet',media='',timer,rev=0,busy=false;
function stop(){modal.classList.remove('tv-view','tv-playing');modal.removeAttribute('aria-label');extraURLs.forEach(x=>URL.revokeObjectURL(x));extraURLs=[];flush?.();flush=null;rev++;clearTimeout(timer);detail.querySelector('video')?.pause();detail.replaceChildren();if(media)URL.revokeObjectURL(media);media=''}
modal.onclose=()=>{if(!modal.open){stop();draw()}};$('closeTV').onclick=()=>modal.close();
function login(why='İzlemek için giriş yap. Hesabın yoksa ücretsiz açabilirsin.'){if(modal.open)modal.close();$('giris').click();const pen=$('pen');if(why&&pen?.open){pen.querySelector('output.ye')?.remove();const n=document.createElement('output');n.className='ye';n.style.cssText='display:block;margin:0 0 14px';n.textContent=why;pen.prepend(n)}}
$('account').onclick=()=>login('');
// Only the local media identifier enters the URL, never a remote address.
const catalog=await fetch('/tv-list.json?v=6');
const {titles}=await catalog.json();
let offlineCatalog=catalog.headers.get('X-Kryze-Offline')==='1';
function fileFor(id,ext='mp4'){
 if(!/^[a-z0-9-]+$/.test(id))throw Error('Geçersiz dosya adı');
 return '/tv/'+id+'.'+ext;
}
const items=titles.map(t=>{
 const episodes=t.episodes.map(ep=>({...ep,season:'1. sezon',label:ep.n+'. bölüm'}));
 const ids=episodes.map(ep=>ep.id);
 return [t.id,t.title,t.kind,fileFor(t.cover,'webp'),t.info,ids,null,{...t,episodes}];
});
const eps=['Yörünge','Tutulma'],qualities=[2160,1440,1080,720,144];
const url=(n,q)=>'/uzay'+(n+1)+'-'+q+'.mp4',storage=user=>caches.open('kryze-tv-media-'+user);
items.push(['uzay','Kozmos','Dizi','/tv/kozmos.webp','Sessiz · 4K', ['uzay1','uzay2'],null,{
 source:'Kryze',info:'Sessiz',episodes:eps.map((name,i)=>({name,season:'1. sezon',label:(i+1)+'. bölüm',duration:30}))
}]);
function episodeName(item,i){
 const ep=item[7]?.episodes[i];
 return ep?ep.season+' · '+ep.label:(i+1)+'. bölüm';
}
const original=items.find(x=>x[0]==='uzay');
function art(parent,item,hero=false){
 const img=el(parent,'img');img.alt='';img.loading=hero?'eager':'lazy';img.referrerPolicy='no-referrer';
 const src=item[3];
 img.onerror=()=>{img.onerror=null;img.classList.add('tv-art-fallback');img.removeAttribute('src')};
 img.src=src;
};
const recent=el($('tv'),'section');recent.id='recentTV';$('lead').after(recent);
let rotation,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,flush;
const icons={
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.2',


 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16',
 next:'M5 5l10 7-10 7zM19 5v14',previous:'M19 5L9 12l10 7zM5 5v14',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M6 6l12 12M6 18L18 6',
 list:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
 kesfet:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',anime:'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z',
 dizi:'M4 7h16v11H4zM8 21h8M8.5 3L12 7l3.5-4',film:'M4 5h16v14H4zM8 5v14M16 5v14M4 9.7h4M4 14.3h4M16 9.7h4M16 14.3h4',indir:'M12 4v11m-5-5l5 5 5-5M5 20h14',
 back:'M20 12H4m7-7-7 7 7 7',link:'M10 5H5v14h14v-5M12 12l8-8m-7 0h7v7',
 restart:'M4 11a8 8 0 1 1 2 7M4 5v6h6'
};
function icon(parent,name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');
 path.setAttribute('d',icons[name]);
 if(name==='play')path.setAttribute('fill','currentColor');
 svg.append(path);parent.prepend(svg);
}
function control(parent,name,label,fn,cls,compact=false){
 const b=button(parent,compact?'':label,fn,'tv-btn '+cls);
 b.ariaLabel=b.title=label;icon(b,name);return b;
}
const dk=t=>t<60?Math.round(t)+' sn':Math.round(t/60)+' dk';
function timeText(t){
 return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
}
const shelfKey=()=> 'kryze.tv.list.'+uid;
const hiddenKey=()=> 'kryze.tv.hidden.'+uid;
const doneKey=()=> 'kryze.tv.completed.'+uid;
const autoKey=()=> 'kryze.tv.next.'+uid;
function readSet(key){
 try{const a=JSON.parse(localStorage.getItem(key));return new Set(Array.isArray(a)?a:[])}catch{return new Set()}
}
function changeSet(key,id,add){
 if(!uid)return false;
 const set=readSet(key);
 if(add)set.add(id);else set.delete(id);
 try{localStorage.setItem(key,JSON.stringify([...set]));return true}catch{return false}
}
const episodeKey=(item,i)=>item[0]+':'+item[5][i]+':'+(item[7]?.episodes[i]?.start||0);
function watchlistButton(parent,item,compact=false){
 const b=button(parent,'',()=>{
  if(!uid){pending=()=>openTitle(item);return login()}
  const adding=!readSet(shelfKey()).has(item[0]);
  if(!changeSet(shelfKey(),item[0],adding)){b.textContent='Kaydedilemedi';return}
  refresh();
 },'tv-btn tv-bookmark');
 function refresh(){
  const inList=uid&&readSet(shelfKey()).has(item[0]);
  b.textContent=compact?'':inList?'Listemde':'Listeme ekle';
  b.ariaLabel=b.title=inList?'Listemden çıkar':'Listeme ekle';
  b.setAttribute('aria-pressed',String(!!inList));
  icon(b,inList?'check':'plus');
 }
 refresh();return b;
}
function movieInfo(item){
 const [genre]=story(item),s=item[7];
 if(!s)return [genre,item[4]].filter(Boolean).join(' · ');
 return [s.yil,genre,s.episodes.length>1?s.episodes.length+' bölüm':''].filter(Boolean).join(' · ');
}
function startingAt(item){
 const record=historyTV().find(r=>r.id===item[0]);
 if(record)return record.i;
 const done=readSet(doneKey());
 const first=item[5].findIndex((id,i)=>!done.has(episodeKey(item,i)));
 return Math.max(0,first);
}
function thumb(parent,item,i,hero=false){
 const picture=el(parent,'span',null,'tv-thumb');
 let hue=0;
 for(const c of item[1])hue=(hue*31+c.charCodeAt(0))%360;
 if(['Fantastik','Drama','Gizem'].includes(story(item)[0]))picture.classList.add('tv-citadel');

 picture.style.setProperty('--hue',(hue+(i||0)*37)+'deg');
 if(i!=null)picture.style.setProperty('--zoom',1+(i%4)*.18);
 const id=item[5][i];
 const alt=!hero&&i==null&&covers[item[0]];
 const src=alt?fileFor(alt,'webp'):id&&item[7]?item===original?'/'+id+'.webp':fileFor(id,'webp'):item[3];
 art(picture,[0,0,0,src],hero);
 return picture;
}
function card(parent,item,cls=''){
 const b=button(parent,'',()=>openTitle(item),'tv-tile '+cls);
 const pic=thumb(b,item);
 const play=el(pic,'span',null,'tv-tilePlay');icon(play,'play');
 const ep=item[7]?.episodes;if(ep?.length===1&&ep[0].duration)el(pic,'span',dk(ep[0].duration),'tv-sure');
 const flag=uid&&readSet(shelfKey()).has(item[0]);
 if(flag)icon(el(pic,'span',null,'tv-saved'),'list');
 el(b,'b',item[1]);el(b,'small',movieInfo(item));return b;
}
const keyTV=()=> 'kryze.progress.v1.'+uid;
function progressRows(){
 try{
   const rows=JSON.parse(localStorage.getItem(keyTV()));
   if(Array.isArray(rows))return rows;
 }catch{}
 return [];
}
function historyTV(){
 if(!uid)return [];
 try{return progressRows().filter(r=>Number.isFinite(r?.t)&&r.t>=1&&Number.isFinite(r.d)&&r.d>r.t&&items.some(x=>x[0]===r.id&&Number.isInteger(r.i)&&r.i>=0&&r.i<(x===original?2:x[5].length)))}catch{return []}
}
function putHistory(records){
 try{if(uid)localStorage.setItem(keyTV(),JSON.stringify([...records.slice(0,40),...progressRows().filter(r=>r?.id&&!items.some(x=>x[0]===r.id)).slice(0,40)]))}catch{}
}
function saveTime(item,i,t,d,q,ended=false){
 if(!uid||!(d>0)||!Number.isFinite(d)||(!ended&&(!Number.isFinite(t)||t<1)))return;
 if(readSet(hiddenKey()).has(item[0]))changeSet(hiddenKey(),item[0],false);
 const complete=ended||t>=d-1;
 if(!item[6]&&complete!==readSet(doneKey()).has(episodeKey(item,i)))
   changeSet(doneKey(),episodeKey(item,i),complete);
 const all=historyTV().filter(r=>r.id!==item[0]||r.i!==i);
 if(!complete)all.unshift({id:item[0],i,t:Math.floor(t),d,q});
 putHistory(all);
}
function position(item,i){return historyTV().find(r=>r.id===item[0]&&r.i===i)?.t||0}
function paintRecent(){
 recent.replaceChildren();recent.hidden=true;
 if(!uid||['İndirdiklerim','Listem'].includes(cat)||$('findTV').value.trim())return;
 const hidden=readSet(hiddenKey());
 const records=historyTV().filter(r=>!hidden.has(r.id));if(!records.length)return;
 recent.hidden=false;const top=row(recent);el(top,'h2','İzlemeye devam et');
 const rail=el(recent,'div',null,'tvrail');
 for(const [a,b] of [['left',-1],['right',1]])control(top,a,b<0?'Geri kaydır':'İleri kaydır',()=>rail.scrollBy({left:b*rail.clientWidth*.85,behavior:'smooth'}),'tv-round',true);
 const shown=new Set();
 for(const r of records){
   if(shown.has(r.id))continue;
   shown.add(r.id);
   const item=items.find(x=>x[0]===r.id);
   const slot=el(rail,'div',null,'tv-resume');
   const b=button(slot,'',()=>item[6]?watchCustom(item,r.i,r.q):watch(item,r.i,false,r.q));
   const name=item[6]?item[6].episodes[r.i].title:item===original?eps[r.i]:item[2]==='Film'?'Film':episodeName(item,r.i);
   if(item===original)art(b,[0,0,0,'/uzay'+(r.i+1)+'.webp']);else thumb(b,item,r.i);
   const progress=el(b,'progress');progress.max=r.d;progress.value=r.t;
   el(b,'b',item[1]);el(b,'small',name+' · '+timeText(r.t));
   control(slot,'close',item[1]+' için devam kartını gizle',()=>{
     changeSet(hiddenKey(),item[0],true);paintRecent();
   },'tv-remove',true);
 }
}
function shelf(box,name,list,big){
 if(!list.length)return;
 const s=el(box,'section',null,'raf'+(big?' buyuk':'')),top=el(s,'div',null,'rafbas');el(top,'h2',name);
 const rail=el(s,'div',null,'tvrail');
 if(list.length>3)for(const [a,b] of [['left',-1],['right',1]])control(top,a,name+(b<0?': geri kaydır':': ileri kaydır'),()=>rail.scrollBy({left:b*rail.clientWidth*.85,behavior:'smooth'}),'tv-round',true);
 for(const t of list)card(rail,t);
}
const tvHead=$('tv').querySelector('.tvhead'),search=$('findTV'),searchBar=search.parentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const mainTabs=['Keşfet','Anime','Dizi','Film'];
const tabs=new Map();
const genres=$('genres');
const toolgroup=el(tvHead,'div',null,'tv-tools');
const brand=tvHead.querySelector('strong');
const home=button(tvHead,'',()=>go('Keşfet'),'tv-brand');
home.append(brand);home.title='Keşfet';home.ariaLabel='Kryze TV ana sayfası';
tvHead.prepend(home);home.after(genres);
genres.ariaLabel='Kategoriler';genres.setAttribute('role','group');
for(const name of mainTabs)tabs.set(name,control(genres,clean(name),name,()=>go(name),'tv-category'));
const finder=control(toolgroup,'search','Ara',toggleSearch,'tv-icon',true);
for(const [name,glyph] of [['Listem','list'],['İndirdiklerim','down']]){
 const b=control(toolgroup,glyph,name,()=>go(name),'tv-icon',true);tabs.set(name,b);
}
icon($('account'),'user');tvHead.append($('account'));
$('closeTV').ariaLabel='Kapat';
const inputWrap=el(searchBar,'div',null,'tv-field');
inputWrap.append(search);icon(inputWrap,'search');
control(inputWrap,'close','Aramayı kapat',toggleSearch,'tv-round',true);
search.placeholder='Yapım, bölüm veya tür ara';
searchBar.hidden=true;
$('app-install').ariaLabel='Kryze uygulamasını indir';
const foot=el($('tv'),'div',null,'tv-footer');
control(foot,'back','Başlangıç',()=>location.assign('/?secim=1'),'tv-soft');
foot.append($('tvInstall'));
let searching=false,featureID='',gesture,cycle=null;
function toggleSearch(){
 searching=!searching;search.value='';draw();
 if(searching)search.focus();else finder.focus();
}
function go(next){
 cat=next;searching=false;search.value='';featureID='';draw();scrollTo(0,0);
}
document.addEventListener('keydown',e=>{
 if(document.documentElement.dataset.zone!=='tv'||document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&searching)toggleSearch();
 if(e.key==='/'&&!searching&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();toggleSearch()}
});
const covers={morevna:'m3-card',lune:'lune-card','les-vampires':'vamp-card',manoir:'manoir-card',uzay:'kozmos'};
function categoryText(item){
 return item[7]?.episodes.length===1?dk(item[7].episodes[0].duration):item[5].length+' bölüm';
}
function startTitle(item){
 const i=startingAt(item);
 if(item[6])return openTitle(item,i);
 watch(item,i);
}
function showcase(lead,list){
 lead.hidden=false;
 let n=Math.max(0,list.findIndex(x=>x[0]===featureID));
 const wrap=el(lead,'section',null,'tvslide');
 const nav=el(lead,'div',null,'tvnav');
 const dots=el(nav,'div',null,'tvsteps');
 const steps=list.map((item,i)=>{
  const tab=button(dots,'',()=>slide(i),'tvstep');tab.ariaLabel=item[1];el(tab,'span');return tab;
 });
 const pause=control(nav,'pause','Geçişi durdur',()=>{paused=!paused;sync()},'tv-round',true);
 control(nav,'left','Önceki yapım',()=>slide(n-1),'tv-round',true);
 control(nav,'right','Sonraki yapım',()=>slide(n+1),'tv-round',true);
 nav.hidden=list.length<2;
 function sync(){
  pause.replaceChildren();icon(pause,paused?'play':'pause');
  pause.ariaLabel=pause.title=paused?'Geçişi başlat':'Geçişi durdur';
  if(!cycle)return;
  const stopped=paused||document.hidden||modal.open||document.querySelector('#pen[open]')||lead.matches(':focus-within')&&!nav.matches(':focus-within')||lead.matches('.hovering');
  if(stopped)cycle.pause();else cycle.play();
 }
 function slide(i){
  cycle?.cancel();cycle=null;
  n=(i+list.length)%list.length;const item=list[n];featureID=item[0];wrap.replaceChildren();
  lead.dataset.title=item[0];
  thumb(wrap,item,undefined,true);
  const splash=el(wrap,'div',null,'tv-splash');
  const meta=el(splash,'div',null,'tv-meta');
  el(meta,'span',item[2]);el(meta,'b',story(item)[0]);el(meta,'b',categoryText(item));
  el(splash,'h1',item[1]);
  const desc=story(item)[1];if(desc)el(splash,'p',desc);
  const actions=el(splash,'section',null,'tv-heroActions');
  const i0=startingAt(item),resume=position(item,i0);
  control(actions,'play',resume?'Devam et':'Hemen izle',()=>startTitle(item),'tv-primary');
  control(actions,'info','Ayrıntılar',()=>openTitle(item),'tv-soft');
  watchlistButton(actions,item,true).classList.add('tv-round');
  wrap.onclick=e=>{if(!e.composedPath().some(x=>x.tagName==='BUTTON')&&!gesture?.moved)openTitle(item)};
  steps.forEach((t,j)=>t.setAttribute('aria-current',String(j===n)));
  if(list.length>1&&steps[n].firstChild.animate){
    cycle=steps[n].firstChild.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:10500,fill:'forwards'});
    cycle.onfinish=()=>{if(lead.contains(wrap)&&!paused)slide(n+1)};
  }
  sync();
 }
 lead.onpointerdown=e=>{gesture=e.pointerType==='touch'&&!e.target.closest('button')?{x:e.clientX,y:e.clientY}:null};
 lead.onpointerup=e=>{
   if(!gesture||list.length<2)return;
   const dx=e.clientX-gesture.x;
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.clientY-gesture.y)*1.4){
     gesture.moved=true;slide(n+(dx>0?-1:1));
   }
 };
 lead.onpointercancel=()=>gesture=null;
 lead.onpointerenter=e=>{if(e.pointerType==='mouse'){lead.classList.add('hovering');sync()}};
 lead.onpointerleave=()=>{lead.classList.remove('hovering');sync()};
 lead.onfocusin=sync;lead.onfocusout=()=>queueMicrotask(sync);
 rotation=sync;slide(n);
}
reduce.addEventListener('change',()=>{paused=reduce.matches;rotation?.()});
document.addEventListener('visibilitychange',()=>rotation?.());
new MutationObserver(()=>rotation?.()).observe(modal,{attributes:true,attributeFilter:['open']});
function empty(box,sign,title,note,cta,fn){
 const state=el(box,'section',null,'tv-empty');icon(state,sign);
 el(state,'h3',title);el(state,'p',note);button(state,cta,fn,'tv-btn tv-soft');
}
// Rank unwatched titles locally from this account's saved and watched titles.
function personalize(list,saved){
 if(!uid)return list;
 const done=readSet(doneKey()),seen=new Set(historyTV().map(r=>r.id));
 const weight=t=>Number(saved.has(t[0]))+Number(seen.has(t[0]))+Number(t[5].some((_,i)=>done.has(episodeKey(t,i))));
 const prefs=items.filter(weight);
 const score=t=>prefs.reduce((s,a)=>s+(a===t?-2:weight(a)*(Number(a[2]===t[2])*3+Number(story(a)[0]===story(t)[0])*2)),0);
 if(!list.some(t=>score(t)>0))return list;
 $('summary').textContent='Senin için';
 return [...list].sort((a,b)=>score(b)-score(a));
}
function draw(){
 cycle?.cancel();cycle=null;rotation=null;
 const term=clean(search.value.trim()),box=$('covers'),lead=$('lead'),summary=$('summary');
 lead.classList.remove('hovering');lead.replaceChildren();lead.hidden=true;box.replaceChildren();
 searchBar.hidden=!searching;finder.setAttribute('aria-pressed',String(searching));
 for(const [key,b] of tabs)b.setAttribute('aria-pressed',String(!searching&&key===cat));
 recent.hidden=true;recent.replaceChildren();
 if(!searching&&cat==='Keşfet')paintRecent();
 box.className='izgara';summary.hidden=false;$('moreTV').hidden=true;
 box.dataset.view=searching?'Ara':cat;
 if(!searching&&cat==='İndirdiklerim'){downloads(box);return}
 const saved=readSet(shelfKey());
 const list=items.filter(t=>{
  if(searching){
    const text=clean([t[1],t[2],t[4],t[7]?.alias,t[7]?.source,story(t)[0],...(t[7]?.episodes.map(ep=>ep.name+' '+ep.label)||t[6]?.episodes.map(ep=>ep.title)||[])].join(' '));
    return (cat!=='Listem'||saved.has(t[0]))&&term.split(/\s+/).every(k=>text.includes(k));
  }
  return cat==='Keşfet'||(cat==='Listem'?uid&&saved.has(t[0]):cat===t[2]);
 });
 summary.textContent=searching?(term?'Arama sonuçları':'Tüm yapımlar'):({Keşfet:'Tüm yapımlar',Anime:'Animeler',Dizi:'Diziler',Film:'Filmler',Listem:'Listem'})[cat];
 if(!list.length){
  if(!searching&&cat==='Listem')empty(box,'list',uid?'Listen boş':'Listeni yanında taşı',uid?'Bir yapımın üzerindeki + düğmesine dokun.':'Kaydettiğin yapımlara ulaşmak için giriş yap.',uid?'Keşfet':'Giriş yap',uid?()=>go('Keşfet'):login);
  else empty(box,'search','Sonuç bulunamadı','Başka bir yapım adı veya tür dene.','Aramayı temizle',()=>{search.value='';draw();search.focus()});
  return;
 }
 if(!searching&&cat!=='Listem'){
   const featured=cat==='Keşfet'?list.filter(t=>t[7]?.vitrin):list;
   showcase(lead,(featured.length?featured:list).slice(0,8));
 }
 if(!searching&&cat==='Keşfet'){
   box.className='raflar';
   const sorted=personalize(list,saved);
   if(sorted!==list)shelf(box,'Senin için',sorted.filter(t=>!saved.has(t[0])&&!historyTV().some(r=>r.id===t[0])).slice(0,5));
   summary.hidden=true;
   for(const [kind,title] of [['Anime','Animeler'],['Film','Filmler'],['Dizi','Diziler']])shelf(box,title,list.filter(t=>t[2]===kind));
   for(const r of new Set(list.flatMap(t=>t[7]?.raf||[])))shelf(box,r,list.filter(t=>t[7]?.raf?.includes(r)));
   return;
 }
 if(!searching&&mainTabs.includes(cat)&&list.length===1&&list[0][7]&&list[0][2]!=='Film'){
   const title=list[0];summary.textContent='Bölümler';
   title[7].episodes.forEach((ep,i)=>{
     const b=button(box,'',()=>watch(title,i),'tv-tile');
     const pic=thumb(b,title,i);
     icon(el(pic,'span',null,'tv-tilePlay'),'play');
     const time=position(title,i);
     el(b,'b',ep.label+' · '+ep.name);
     el(b,'small',time?'Devam et · '+timeText(time):timeText(ep.duration));
   });
 }else for(const item of list)card(box,item);
 [...box.children].forEach((b,i)=>b.style.setProperty('--delay',Math.min(i,6)*42+'ms'));
}
search.oninput=draw;

addEventListener('pagehide',()=>flush?.());
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush?.()});
addEventListener('online',()=>{offlineCatalog=false;draw()});addEventListener('offline',draw);
function reset(title){
 stop();if(!modal.open)modal.showModal();modal.scrollTop=0;el(detail,'h2',title);
}
let pending=null,auth;
$('pen').addEventListener('close',()=>{
  if(!auth?.currentUser&&!$('pen').open)pending=null;
});
const seasonOf=(item,i)=>item[7]?.episodes[i]?.season||'Bölümler';
function point(item,i){
 return item[7]?.episodes[i]?.label|| (item[5].length===1?item[4].split(' · ').at(-1):episodeName(item,i));
}
function canAdvance(item,i){
 const next=i+1;
 if(next>=item[5].length)return false;
 const ep=item[7]?.episodes;
 if(!ep)return true;
 if(ep[i].season!==ep[next].season)return false;
 const number=x=>/^\d+\. bölüm$/.test(x.label)?parseInt(x.label):null;
 const a=number(ep[i]),b=number(ep[next]);
 return a===null||b===null||b===a+1;
}
function nextPrompt(item,i){
 const slot=detail.querySelector('.tv-nextPrompt');
 if(!slot||!canAdvance(item,i)||slot.childElementCount)return;
 const mine=rev;
 slot.hidden=false;
 const start=()=>{if(mine===rev&&modal.open)watch(item,i+1)};
 const go=control(slot,'next','Sonraki bölüm',start,'tv-primary');
 if(!autoEnabled())return;
 let seconds=7;
 const cancel=button(slot,'İptal',()=>{clearTimeout(timer);go.lastChild.textContent='Sonraki bölüm';cancel.remove()},'tv-btn tv-soft');
 function tick(){
   if(mine!==rev||!modal.open)return;
   if(!autoEnabled()){cancel.click();return}
   if(!document.hidden){
     if(!seconds)return start();
     go.lastChild.textContent='Sonraki bölüm · '+seconds--+' sn';
   }
   timer=setTimeout(tick,1000);
 }
 tick();
}
function autoEnabled(){
 try{return localStorage.getItem(autoKey())==='1'}catch{return false}
}
function heading(item,watching){
 reset(item[1]);modal.classList.add('tv-view');modal.classList.toggle('tv-playing',watching);
 modal.setAttribute('aria-label',item[1]);
 const title=detail.querySelector('h2');title.remove();
 const head=el(detail,'header',null,'tv-viewHead');
 if(watching)control(head,'back','Ayrıntılara dön',()=>openTitle(item,activeIndex),'tv-back',true);
 else {icon(head,'list');el(head,'span','KRYZE TV')}
 head.append(title);
 if(!watching)title.hidden=true;
 $('closeTV').focus({preventScroll:true});
 return title;
}
function episodeMenu(parent,item,idx,watching,onSeasonChange){
 if(item[2]==='Film')return;
 const seasonNames=[...new Set(item[5].map((id,i)=>seasonOf(item,i)))];
 const shelf=el(parent,'section',null,'tv-shelf');
 const line=el(shelf,'div',null,'tv-season');
 const label=el(line,'h3','Bölümler');
 const select=el(line,'select');select.ariaLabel='Sezon seç';
 for(const name of seasonNames)select.add(new Option(name,name));
 select.value=seasonOf(item,idx);select.hidden=seasonNames.length===1;
 const list=el(shelf,'div',null,'tv-parts');
 const render=()=>{
   list.replaceChildren();
   const records=historyTV(),done=readSet(doneKey());
   let count=0;
   item[5].forEach((id,i)=>{
     if(seasonOf(item,i)!==select.value)return;
     count++;
     const episode=item[7]?.episodes[i],isActive=watching&&i===idx;
     const watched=done.has(episodeKey(item,i));
     const rec=records.find(r=>r.id===item[0]&&r.i===i);
     const b=button(list,'',()=>{
       if(isActive){detail.querySelector('video')?.focus();modal.scrollTop=0}
       else watch(item,i);
     },'tv-chapter');
     if(isActive)b.setAttribute('aria-current','true');
     const img=thumb(b,item,i);
     if(episode&&/^\d+\. bölüm$/.test(episode.label)&&item[5].indexOf(id)!==item[5].lastIndexOf(id)){
       img.dataset.number=String(parseInt(episode.label)).padStart(2,'0');
     }
     const play=el(img,'span',null,'tv-badge');icon(play,watched?'check':'play');
     if(rec){
       const meter=el(img,'progress');meter.max=rec.d;meter.value=rec.t;
     }
     const info=el(b,'span',null,'tv-chapterText');
     const [title,desc]=episodeCopy(item,i);
     const hint=point(item,i);
     const duration=episode?.duration?timeText(episode.duration):'';
     const caption=rec?'Devam et · '+timeText(rec.t):watched?'İzlendi':duration||item[7]?.source||'KRYZE TV';
     el(info,'small',isActive?'Seçili bölüm':title?hint:caption);
     el(info,'b',title||hint);
     if(desc&&!watching)el(info,'span',desc);
     if(isActive&&title)el(info,'em',hint);
     else if(title&&(rec||watched||duration))el(info,'em',caption);
     icon(el(b,'span',null,'tv-rowEnd'),'right');
   });
   label.textContent='Bölümler · '+count;
   list.scrollTop=0;
   const selected=list.querySelector('[aria-current]');
   if(watching&&selected&&matchMedia('(min-width: 930px)').matches)list.scrollTop=selected.offsetTop;
 };
 select.onchange=()=>{
   render();
   if(onSeasonChange){
     const same=i=>seasonOf(item,i)===select.value;
     const i=historyTV().find(r=>r.id===item[0]&&same(r.i))?.i;
     const done=readSet(doneKey());
     const first=i??item[5].findIndex((id,j)=>same(j)&&!done.has(episodeKey(item,j)));
     onSeasonChange(first<0?item[5].findIndex((id,j)=>same(j)):first);
   }
 };render();
}
let activeIndex=0;
function openTitle(item,index=startingAt(item)){
 if(item[6]){
  if(!uid){pending=()=>openTitle(item,index);return login()}
  reset(item[1]);return custom(item,index);
 }
 activeIndex=index;
 const title=heading(item,false);
 const hero=el(detail,'div',null,'tv-feature');
 thumb(hero,item,undefined,true);
 const copy=el(hero,'div',null,'tv-copy');
 const [genre,synopsis]=story(item);
 const eyebrow=el(copy,'small','','tv-eyebrow');
 title.hidden=false;copy.append(title);
 const show=item[7];
 el(copy,'div',show&&show.source!==item[4]?[show.source,item[4]].join('  ·  '):item[4],'tv-byline');
 if(synopsis)el(copy,'p',synopsis);
 const actions=el(copy,'div',null,'tv-heroActions');
 const play=control(actions,'play','',()=>watch(item,index),'tv-primary');
 function setStart(i){
   index=i;
   eyebrow.textContent=[item[2],genre!==item[2]?genre:'',item[2]==='Film'?'':seasonOf(item,i)].filter(Boolean).join('  /  ');
   const saved=position(item,i);
   const again=readSet(doneKey()).has(episodeKey(item,i));
   const label=saved?'Devam et · '+timeText(saved):again?'Tekrar izle':item[2]==='Film'?'Filmi izle':i>0?'İzle · '+point(item,i):'İzlemeye başla';
   play.ariaLabel=play.title=play.textContent=label;
   icon(play,'play');
 }
 setStart(index);
 watchlistButton(actions,item);
 const content=el(detail,'div',null,'tv-storyBody');
 episodeMenu(content,item,index,false,setStart);
 if(show?.credits){
  const credits=el(content,'details',null,'tv-credits');
  el(credits,'summary','Yapım ve lisans bilgileri');
  el(credits,'p',show.credits);
 }
 const others=items.filter(x=>x!==item&&x[2]===item[2]&&!x[6]);
 const score=x=>Number(story(x)[0]===genre)*3+Number(x[7]?.source===show?.source);
 others.sort((a,b)=>score(b)-score(a));
 if(others.length){
  el(content,'h3','Bunlara da göz at','tv-relatedTitle');
  const recommendations=el(content,'div',null,'tv-related');
  others.slice(0,5).forEach(other=>card(recommendations,other));
 }
}
function watch(item,index=0,restart=false,quality){
 if(!uid){pending=()=>watch(item,index,restart);return login()}
 const ids=item[5],id=ids[index],show=item[7];
 if(!id)return;
 activeIndex=index;
 heading(item,true);
 const layout=el(detail,'div',null,'tv-layout');
 const playerArea=el(layout,'section',null,'tv-stage');
 const qualityPref=Number(quality||historyTV().find(r=>r.id===item[0])?.q);
 const q=qualities.includes(qualityPref)?qualityPref:1080;
 const mine=rev,user=uid,src=item===original?url(index,q):fileFor(id);
 const video=el(playerArea,'video');
 video.setAttribute('aria-label',item[1]+' · '+point(item,index));
 video.controls=true;video.playsInline=true;video.autoplay=true;
 video.poster=item===original?'/'+id+'.webp':fileFor(id,'webp');
 const busyNote=el(playerArea,'span','Video hazırlanıyor','tv-buffer');
 video.onwaiting=()=>{busyNote.hidden=false};
 video.onplaying=video.oncanplay=()=>{busyNote.hidden=true};
 const current=()=>mine===rev&&uid===user;
 const start=restart?0:position(item,index);
 const clearNext=()=>{clearTimeout(timer);prompt.replaceChildren();prompt.hidden=true};
 video.onloadedmetadata=()=>{if(current()&&start&&start<video.duration)video.currentTime=start};
 flush=()=>{if(current()&&video.readyState>0)saveTime(item,index,video.currentTime,video.duration,item===original?q:null,video.ended)};
 video.onpause=()=>{if(current())flush?.()};
 let last=-1;
 video.ontimeupdate=()=>{
   if(!current()||video.ended)return;
   const slot=Math.floor(video.currentTime/3);
   if(slot!==last){last=slot;flush?.()}
 };
 video.onended=()=>{if(current()){flush?.();nextPrompt(item,index)}};
 video.onplay=()=>{if(current())clearNext()};
 video.onerror=()=>{
   if(!current())return;
   busyNote.hidden=true;note.hidden=false;note.replaceChildren();
   el(note,'span',navigator.onLine?'Video açılamadı.':'İnternet bağlantısı yok. İndirilen bir bölüm seçebilirsin.');
   button(note,'Tekrar dene',()=>watch(item,index),'tv-btn tv-soft');
 };
 const prompt=el(playerArea,'div',null,'tv-nextPrompt');prompt.hidden=true;
 const note=el(playerArea,'div',null,'tv-playbackError');note.setAttribute('role','status');note.hidden=true;
 const bar=el(playerArea,'div',null,'tv-transport');
 const caption=el(bar,'div');
 el(caption,'small',[show?.source||'KRYZE TV',show?.info].filter(Boolean).join(' · '));
 el(caption,'h3',item[2]==='Film'?item[1]:[point(item,index),episodeCopy(item,index)[0]].filter(Boolean).join(' · '));
 const controls=el(bar,'div',null,'tv-playerButtons');
 if(index>0)control(controls,'previous','Önceki bölüm',()=>watch(item,index-1),'tv-soft',true);
 control(controls,'restart','Baştan oynat',()=>watch(item,index,true),'tv-soft',true);
 if(index+1<ids.length)control(controls,'next',canAdvance(item,index)?'Sonraki bölüm':'Sıradaki yayına geç',()=>watch(item,index+1),'tv-primary',true);
 const tools=el(playerArea,'div',null,'tv-options');
 if(ids.length>1){
   const label=el(tools,'label',null,'tv-auto');
   const check=el(label,'input');check.type='checkbox';check.checked=autoEnabled();
   el(label,'span','Otomatik geçiş');
   check.onchange=()=>{try{localStorage.setItem(autoKey(),check.checked?'1':'0')}catch{check.checked=false}};
 }
 if(item===original){
   const sel=el(tools,'select');sel.ariaLabel='Video kalitesi';
   qualities.forEach(n=>sel.add(new Option(n===2160?'4K':n+'p',n)));sel.value=String(q);
   sel.onchange=()=>watch(item,index,false,+sel.value);
   button(tools,'Sezon indir',()=>save([0,1],sel.value),'tv-btn tv-soft');
   el(tools,'output').id='savedTV';
 }
 const download=button(tools,'Cihaza indir',async()=>{
   download.disabled=true;download.textContent='İndiriliyor…';
   try{
     const cache=await storage(user);
     if(!await cache.match(src)){
       const res=await fetch(src);
       if(!current())return;
       if(res.status!==200||!res.headers.get('Content-Type')?.startsWith('video/'))throw Error();
       await cache.put(src,res);
     }
     if(current())download.textContent='İndirildi';
   }catch{download.disabled=false;download.textContent='İndirme başarısız · Tekrar dene'}
 },'tv-btn tv-soft');
 icon(download,'down');
 // Let the browser request byte ranges. Only a saved, offline copy needs a Blob.
 async function load(){
   let saved;
   try{saved=await (await storage(user)).match(src)}catch{}
   if(!current())return;
   if(saved){
    try{
     const blob=await saved.blob();
     if(!current())return;
     media=URL.createObjectURL(blob);download.textContent='İndirildi';download.disabled=true;
    }catch{}
   }
   if(current())video.src=media||src;
 }
 load();
 episodeMenu(layout,item,index,true);
 if(item[2]==='Film')layout.classList.add('tv-cinema');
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
 if(!uid){empty(box,'down','İndirdiklerin','Bu cihazda sakladığın bölümler için giriş yap.','Giriş yap',login);return}
 const user=uid;
 try{
  const cache=await storage(user);const keys=await cache.keys();
  if(searching||cat!=='İndirdiklerim'||user!==uid)return;
  box.replaceChildren();
  for(let i=0;i<2;i++)for(const q of qualities){
   const src=url(i,q);if(!keys.some(k=>new URL(k.url).pathname===src))continue;
   const entry=el(box,'div');art(entry,[0,0,0,'/uzay'+(i+1)+'.webp']);el(entry,'p','Kozmos · '+eps[i]+' · '+q+'p');
   const tools=row(entry);button(tools,'İzle',()=>watch(original,i,false,q),'action');button(tools,'Sil',async()=>{if(confirm('Bu indirme silinsin mi?')){await cache.delete(src);draw()}});
  }
  for(const item of items.filter(t=>t[7]&&t!==original))item[5].forEach((id,i)=>{
    const path=fileFor(id);
    if(!keys.some(k=>new URL(k.url).pathname===path))return;
    const card=el(box,'div');thumb(card,item,i);
    el(card,'p',item[1]+(item[2]==='Film'?'':' · '+point(item,i)));
    const tools=row(card);
    button(tools,'İzle',()=>watch(item,i),'action');
    button(tools,'Sil',async()=>{if(confirm('Cihazdaki kopya silinsin mi?')){await cache.delete(path);draw()}});
  });
  downloadedTV(box,cache,keys);if(!box.childElementCount){empty(box,'down','Henüz indirme yok','Oynatıcıdan Cihaza indir düğmesine dokun.','Keşfet',()=>go('Keşfet'))}
 }catch{$('summary').textContent='Bu tarayıcıda indirmeler açılamadı.'}
}
let manager,library=[],adminBtn;
const entry=t=>[t.id,t.title,t.kind,assetPath(t.cover),t.episodes.length+' bölüm',t.episodes.map(e=>e.id),t];
async function initLibrary(){
 try{library=await (await fetch('/tv-studio.json')).json();items.unshift(...library.filter(t=>['Anime','Dizi','Film'].includes(t.kind)&&!t.cartoon&&t.episodes?.length).map(entry));draw()}catch{}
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
function assetPath(k){
 const url=new URL(k,location.origin+'/');
 if(url.origin!==location.origin)throw Error('Site dışı dosya');
 return url.protocol==='blob:'?url.href:url.pathname;
}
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
auth=F.getAuth(F.getApps()[0]||F.initializeApp(window.KRYZE.firebase));
F.onAuthStateChanged(auth,u=>{
 const next=u&&!u.isAnonymous?u.uid:'';
 if(next!==uid&&modal.open){stop();modal.close()}
 uid=next;setupAdmin(uid);$('account').textContent=uid?'Hesabım':'Giriş yap';
 icon($('account'),'user');if(uid&&pending){const next=pending;pending=null;next()}if(uid&&(offlineCatalog||!navigator.onLine))cat='İndirdiklerim';draw()
});
