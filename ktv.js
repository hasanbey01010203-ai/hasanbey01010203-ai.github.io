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
function login(){if(modal.open)modal.close();$('giris').click()}
$('account').onclick=login;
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
items.push(['uzay','Kozmos','Dizi','/uzay1.webp','2 bölüm · İndirilebilir',[]]);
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
const secAd=opt=>()=>{cat=opt;$('findTV').value='';draw();scrollTo(0,0)};

const recent=el($('tv'),'section');recent.id='recentTV';$('lead').after(recent);
let rotation,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,flush;
const icons={
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16',
 next:'M5 5l10 7-10 7zM19 5v14',previous:'M19 5L9 12l10 7zM5 5v14',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M6 6l12 12M6 18L18 6',
 list:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
 kesfet:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',anime:'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z',
 dizi:'M4 7h16v11H4zM8 21h8M8.5 3L12 7l3.5-4',film:'M4 5h16v14H4zM8 5v14M16 5v14M4 9.7h4M4 14.3h4M16 9.7h4M16 14.3h4',indir:'M12 4v11m-5-5l5 5 5-5M5 20h14',
 back:'M20 12H4m7-7-7 7 7 7',link:'M10 5H5v14h14v-5M12 12l8-8m-7 0h7v7',
 restart:'M4 11a8 8 0 1 1 2 7M4 5v6h6'
};
for(const [opt,ad,ic] of [['Keşfet','Keşfet','kesfet'],['Anime','Anime','anime'],['Dizi','Dizi','dizi'],['Film','Film','film'],['Listem','Listem','list'],['İndirdiklerim','İndirilen','indir']]){
 const b=button($('genres'),ad,secAd(opt));b.dataset.k=opt;icon(b,ic);
}
$('genres').setAttribute('role','group');$('genres').setAttribute('aria-label','Kryze TV bölümleri');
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
 if(['Naruto','Yedi Ölümcül Günah'].includes(item[1]))hue=0;
 picture.style.setProperty('--hue',(hue+(i||0)*37)+'deg');
 if(i!=null)picture.style.setProperty('--zoom',1+(i%4)*.18);
 const id=item[5][i];
 art(picture,id&&item[7]?[0,0,0,fileFor(id,'webp')]:item,hero);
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
 if(!item[6]&&item!==original&&complete!==readSet(doneKey()).has(episodeKey(item,i)))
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
   const b=button(slot,'',()=>item[6]?watchCustom(item,r.i,r.q):item===original?play(r.i,r.q):watch(item,r.i));
   const name=item[6]?item[6].episodes[r.i].title:item===original?eps[r.i]:item[2]==='Film'?'Film':episodeName(item,r.i);
   if(item===original)art(b,[0,0,0,'/uzay'+(r.i+1)+'.webp']);else thumb(b,item,r.i);
   const progress=el(b,'progress');progress.max=r.d;progress.value=r.t;
   el(b,'b',item[1]);el(b,'small',name+' · '+timeText(r.t));
   control(slot,'close',item[1]+' için devam kartını gizle',()=>{
     changeSet(hiddenKey(),item[0],true);paintRecent();
   },'tv-remove',true);
 }
}
function showcase(lead,list){
 if(!list.length){lead.hidden=true;return}
 let n=0;lead.hidden=false;
 const wrap=el(lead,'section',null,'tvslide');let nav;
 function slide(k){
  n=(k+list.length)%list.length;const hero=list[n];wrap.replaceChildren();
  thumb(wrap,hero,undefined,true);
  const splash=el(wrap,'div',null,'yazi');
  el(splash,'small',{Anime:'Öne çıkan anime',Dizi:'Öne çıkan dizi',Film:'Öne çıkan film'}[hero[2]],'tur');
  el(splash,'h1',hero[1]);el(splash,'b',[movieInfo(hero),hero[7]?.info].filter(Boolean).join(' · '));
  if(story(hero)[1])el(splash,'p',story(hero)[1]);
  const actions=el(splash,'section',null,'tv-heroActions');
  const idx=startingAt(hero),resume=position(hero,idx);
  control(actions,'play',resume?'Devam et':'İzle',()=>hero[6]||hero===original?openTitle(hero,idx):watch(hero,idx),'tv-primary');
  if(!hero[6]&&hero!==original){button(actions,'Ayrıntılar',()=>openTitle(hero),'tv-btn tv-soft');watchlistButton(actions,hero,true).classList.add('tv-round')}
  wrap.onclick=e=>{if(!e.composedPath().some(x=>x.tagName==='BUTTON'))openTitle(hero)};
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)splash.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
  nav?.childNodes.forEach((b,i)=>{if(i===n){b.setAttribute('aria-current','true');nav.scrollTo({left:b.offsetLeft-nav.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}else b.removeAttribute('aria-current')});
 }
 if(list.length>1){
  nav=el(lead,'div',null,'tvnav');nav.setAttribute('role','group');nav.setAttribute('aria-label','Vitrindeki yapımlar');
  list.forEach((t,i)=>{const b=button(nav,'',()=>{paused=true;slide(i)});thumb(b,t);el(b,'span',t[1])});
  rotation=setInterval(()=>{if(!paused&&!document.hidden&&!document.querySelector('dialog[open]')&&!lead.matches(':hover')&&!lead.contains(document.activeElement))slide(n+1)},9000);
 }
 slide(0);
}
// Keşfet: yatay raflar
function shelf(box,name,list,big){
 if(!list.length)return;
 const s=el(box,'section',null,'raf'+(big?' buyuk':'')),top=el(s,'div',null,'rafbas');el(top,'h2',name);
 const rail=el(s,'div',null,'tvrail');
 if(list.length>3)for(const [a,b] of [['left',-1],['right',1]])control(top,a,name+(b<0?': geri kaydır':': ileri kaydır'),()=>rail.scrollBy({left:b*rail.clientWidth*.85,behavior:'smooth'}),'tv-round',true);
 for(const t of list)card(rail,t);
}
addEventListener('pagehide',()=>flush?.());
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush?.()});

const tvHead=$('tv').querySelector('.tvhead');
tvHead.insertBefore($('tvInstall'),$('account'));
$('app-install').setAttribute('aria-label','Kryze’yi indir');
$('genres').parentElement.classList.add('switchTV');

function draw(){clearInterval(rotation);paintRecent();
 const search=clean($('findTV').value.trim());
 const tokens=search.split(/\s+/);
 const matches=t=>{
   const episodes=t===original?eps:t[7]?.episodes.map(e=>[e.name,e.label].join(' '))||t[6]?.episodes.map(e=>e.title)||[];
   const text=clean([t[1],t[2],t[4],t[7]?.alias,t[7]?.source,story(t)[0],...episodes].join(' '));
   return tokens.every(word=>text.includes(word));
 };
 for(const n of $('genres').children)n.setAttribute('aria-pressed',String(n.dataset.k===cat));
 const box=$('covers'),lead=$('lead'),input=$('findTV');
 box.replaceChildren();lead.replaceChildren();lead.hidden=true;$('moreTV').hidden=true;
 input.hidden=cat==='İndirdiklerim';input.placeholder=cat==='Listem'?'Listemde ara':'Film, dizi veya anime ara';box.className=cat==='Keşfet'&&!search?'raflar':'izgara';$('summary').hidden=false;
 if(input.hidden){downloads(box);return}
 const saved=readSet(shelfKey());
 if(cat==='Keşfet'&&!search){
   const all=items.filter(t=>t!==original),front=all.filter(t=>t[7]?.vitrin);
   $('summary').hidden=true;showcase(lead,(front.length?front:all).slice(0,8));
   shelf(box,'Animeler',items.filter(t=>t[2]==='Anime'),true);
   for(const r of new Set(all.flatMap(t=>t[7]?.raf||[])))shelf(box,r,all.filter(t=>t[7]?.raf?.includes(r)));
   shelf(box,'Filmler',items.filter(t=>t[2]==='Film'));shelf(box,'Diziler',items.filter(t=>t[2]==='Dizi'));
   return;
 }
 const list=items.filter(t=>cat==='Listem'?uid&&saved.has(t[0]):t[2]===cat);
 if(search){
   const results=cat==='Listem'?list.filter(matches):
     list.concat(items.filter(t=>t[2]!==cat)).filter(matches);
   $('summary').textContent=results.length?(cat==='Listem'?'Listemde':'Tüm kategorilerde')+' · '+results.length+' sonuç':'Sonuç bulunamadı';
   for(const t of results){
     const tile=card(box,t),line=tile.querySelector('small');
     if(line&&!line.textContent.startsWith(t[2]))line.textContent=t[2]+' · '+line.textContent;
   }
   if(!results.length)button(box,'Aramayı temizle',()=>{input.value='';draw();input.focus()},'tv-btn tv-soft');
   return;
 }
 if(cat==='Listem'&&!list.length&&!search){
   $('summary').textContent=uid?'Listene henüz bir şey eklemedin.':'Listeni görmek için giriş yap.';
   button(box,uid?'Animelere göz at':'Giriş yap',uid?secAd('Anime'):login);return;
 }
 $('summary').textContent=list.length?({Anime:'Animeler',Film:'Filmler',Dizi:'Diziler',Listem:'Listem',Keşfet:'Sonuçlar'})[cat]+'  ·  '+list.length:'Sonuç bulunamadı';
 if(!search&&list.length&&cat!=='Listem')showcase(lead,list.slice(0,8));
 // With a single series, use this row for playable episodes instead of repeating its poster.
 if(!search&&cat==='Anime'&&list.length===1&&list[0][7]){
   const title=list[0];
   $('summary').textContent='Bölümler · '+title[5].length;
   title[7].episodes.forEach((ep,i)=>{
     const b=button(box,'',()=>watch(title,i),'tv-tile');
     const pic=thumb(b,title,i);
     icon(el(pic,'span',null,'tv-tilePlay'),'play');
     const time=position(title,i);
     el(b,'b',ep.label+' · '+ep.name);
     el(b,'small',time?'Devam et · '+timeText(time):timeText(ep.duration));
   });
 }else for(const item of list)card(box,item);

}
$('findTV').oninput=draw;
addEventListener('online',()=>{offlineCatalog=false;draw()});addEventListener('offline',draw);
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
 if(item[6]||item===original){
  if(!uid){pending=()=>openTitle(item,index);return login()}
  reset(item[1]);return item[6]?custom(item,index):space(index);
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
 const others=items.filter(x=>x!==item&&x[2]===item[2]&&!x[6]&&x!==original);
 const score=x=>Number(story(x)[0]===genre)*3+Number(x[7]?.source===show?.source);
 others.sort((a,b)=>score(b)-score(a));
 if(others.length){
  el(content,'h3','Bunlara da göz at','tv-relatedTitle');
  const recommendations=el(content,'div',null,'tv-related');
  others.slice(0,5).forEach(other=>card(recommendations,other));
 }
}
function watch(item,index=0,restart=false){
 if(!uid){pending=()=>watch(item,index,restart);return login()}
 const ids=item[5],id=ids[index],show=item[7];
 if(!id)return;
 activeIndex=index;
 heading(item,true);
 const layout=el(detail,'div',null,'tv-layout');
 const playerArea=el(layout,'section',null,'tv-stage');
 const mine=rev,user=uid,src=fileFor(id);
 const video=el(playerArea,'video');
 video.setAttribute('aria-label',item[1]+' · '+point(item,index));
 video.controls=true;video.playsInline=true;video.autoplay=true;
 video.poster=fileFor(id,'webp');
 const current=()=>mine===rev&&uid===user;
 const start=restart?0:position(item,index);
 const clearNext=()=>{clearTimeout(timer);prompt.replaceChildren();prompt.hidden=true};
 video.onloadedmetadata=()=>{if(current()&&start&&start<video.duration)video.currentTime=start};
 flush=()=>{if(current()&&video.readyState>0)saveTime(item,index,video.currentTime,video.duration,null,video.ended)};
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
   note.hidden=false;note.replaceChildren();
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
const eps=['Yörünge','Tutulma'],qualities=[2160,1440,1080,720,144];
const url=(n,q)=>'/uzay'+(n+1)+'-'+q+'.mp4',storage=user=>caches.open('kryze-tv-media-'+user);
function space(index){
 el(detail,'p','Kryze orijinal kısa dizisi · 1 sezon · 2 sessiz bölüm · 30 sn / bölüm');
 const poster=el(detail,'img');poster.src=original[3];poster.alt='';poster.style.cssText='width:100%;max-height:220px;object-fit:cover;border-radius:14px';
 if(!uid)return;
 const tools=row(detail);
 watchlistButton(tools,original);
 const sel=el(tools,'select');sel.ariaLabel='İndirme ve izleme kalitesi';qualities.forEach(q=>sel.add(new Option(q===2160?"4K · 2160p":q+"p",q)));const last=historyTV().find(r=>r.id===original[0]&&r.i===index);
 sel.value=qualities.includes(Number(last?.q))?String(last.q):'1080';
 button(tools,'Sezon indir',()=>save([0,1],sel.value),'action');
 eps.forEach((name,i)=>{el(detail,'b',(i+1)+'. '+name);const r=row(detail);const at=position(original,i);button(r,at?'Devam et · '+timeText(at):'İzle',()=>play(i,sel.value));button(r,'Bölüm indir',()=>save([i],sel.value))});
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
  for(const item of items.filter(t=>t[7]))item[5].forEach((id,i)=>{
    const path=fileFor(id);
    if(!keys.some(k=>new URL(k.url).pathname===path))return;
    const card=el(box,'div');thumb(card,item,i);
    el(card,'p',item[1]+(item[2]==='Film'?'':' · '+point(item,i)));
    const tools=row(card);
    button(tools,'İzle',()=>watch(item,i),'action');
    button(tools,'Sil',async()=>{if(confirm('Cihazdaki kopya silinsin mi?')){await cache.delete(path);draw()}});
  });
  downloadedTV(box,cache,keys);if(!box.childElementCount){$('summary').textContent='Henüz bölüm indirmedin.';button(box,'Kozmos’u incele',()=>openTitle(original))}
 }catch{$('summary').textContent='Bu tarayıcıda indirmeler açılamadı.'}
}
function play(i,q){
 intro('Kozmos · '+eps[i],async()=>{
 const mine=rev,src=url(i,q);let blob;
 try{
   const cache=await storage(uid);
   let r=await cache.match(src);
   if(!r&&(offlineCatalog||!navigator.onLine)){
     for(const saved of qualities){
       r=await cache.match(url(i,saved));
       if(r){q=saved;break}
     }
   }
   if(r)blob=await r.blob();
 }catch{}
 if(mine!==rev||!uid)return;
 if(!blob&&!navigator.onLine){el(detail,'p','Bu bölüm cihazda kayıtlı değil. İnternet bağlantını kontrol et.');return}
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
 if(uid&&pending){const next=pending;pending=null;next()}if(uid&&(offlineCatalog||!navigator.onLine))cat='İndirdiklerim';draw()
});
