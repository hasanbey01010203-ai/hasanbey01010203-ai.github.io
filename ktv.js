import {story,episodeCopy} from './tv-rehber.js?v=1';
const $=id=>document.getElementById(id),modal=$('showTV'),detail=$('detail');
const el=(parent,tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;parent.append(n);return n};
const button=(parent,label,fn,cls)=>{const n=el(parent,'button',label,cls);n.onclick=fn;return n};
const row=p=>el(p,'div',null,'rowTV');
const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const external=(p,label,url)=>{const a=el(p,'a',label,'action');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
let uid='',cat='Anime',media='',timer,rev=0,busy=false;
function stop(){modal.classList.remove('tv-view','tv-playing');modal.removeAttribute('aria-label');extraURLs.forEach(x=>URL.revokeObjectURL(x));extraURLs=[];flush?.();flush=null;clearInterval(watchTick);player?.destroy?.();player=null;rev++;clearTimeout(timer);detail.querySelector('video')?.pause();detail.replaceChildren();if(media)URL.revokeObjectURL(media);media=''}
modal.onclose=()=>{if(!modal.open){stop();draw()}};$('closeTV').onclick=()=>modal.close();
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
 const info=show.source==='Spacetoon Türkiye'?'Türkçe dublaj':show.source==='The Official Pokémon YouTube channel'?'İngilizce':show.source;
 return ['yt-'+ids[0],show.title,'Anime','https://i.ytimg.com/vi/'+ids[0]+'/hqdefault.jpg',info,ids,null,{...show,episodes}];
}
items.unshift(...anime.map(seriesEntry));
const quick=el($('tv'),'div',null,'tv-quick');
$('summary').after(quick);
for(const [label,term] of [['Tümü',''],['Türkçe','Türkçe'],['Pokémon','Pokémon'],['Muse Asia','Muse Asia']]){
 const b=button(quick,label,()=>{$('findTV').value=term;draw()});
 b.dataset.filter=clean(term);
}
const links=el($('tv'),'section',null,'tv-links');
$('covers').after(links);
function drawLinks(search){
 links.hidden=true;links.replaceChildren();
 if(cat!=='Anime')return;
 const results=platforms.filter(([name],i)=>clean(name+(i<5?' Yedi Ölümcül Günah The Seven Deadly Sins Nanatsu no Taizai':'')).includes(search));
 const morevna=clean('Morevna').includes(search);
 if(!results.length&&!morevna)return;
 links.hidden=false;
 if(search)$('covers').before(links);else $('covers').after(links);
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
function art(parent,item,hero=false){
 const img=el(parent,'img');img.alt='';img.loading=hero?'eager':'lazy';img.referrerPolicy='no-referrer';
 const src=item[3];
 const large=hero&&src.startsWith('https://i.ytimg.com/')&&src.endsWith('/hqdefault.jpg');
 const fallback=()=>{img.onerror=null;img.classList.add('tv-art-fallback');img.removeAttribute('src')};
 img.onerror=fallback;
 if(large){
   // Some uploads only provide standard artwork, or a 120px placeholder.
   img.onerror=()=>{img.onerror=fallback;img.onload=null;img.src=src};
   img.onload=()=>{if(img.naturalWidth<=120)img.onerror()};
   img.src=src.replace('/hqdefault.jpg','/maxresdefault.jpg');
 }else img.src=src;
};
for(const opt of ['Anime','Dizi','Film','Listem','İndirdiklerim']){
 button($('genres'),opt,()=>{cat=opt;$('findTV').value='';draw()});
}
const recent=el($('tv'),'section');recent.id='recentTV';$('lead').after(recent);
let rotation,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,player,watchTick,flush;
const icons={
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16',
 next:'M5 5l10 7-10 7zM19 5v14',previous:'M19 5L9 12l10 7zM5 5v14',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M6 6l12 12M6 18L18 6',
 list:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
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
 const count=s.seasons.some(x=>!x.labels)?s.seasons.length+' grup':s.episodes.length+' bölüm';
 return [genre,count,item[4]].join('  ·  ');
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
 art(picture,id&&/^[\w-]{11}$/.test(id)&&!item[6]?[0,0,0,'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg']:item,hero);
 return picture;
}
function card(parent,item,cls=''){
 const b=button(parent,'',()=>openTitle(item),'tv-tile '+cls);
 const pic=thumb(b,item);
 const play=el(pic,'span',null,'tv-tilePlay');icon(play,'play');
 const flag=uid&&readSet(shelfKey()).has(item[0]);
 if(flag)icon(el(pic,'span',null,'tv-saved'),'list');
 el(b,'b',item[1]);el(b,'small',movieInfo(item));return b;
}
const keyTV=()=> 'kryze.progress.v1.'+uid;
function historyTV(){
 if(!uid)return [];
 try{return JSON.parse(localStorage.getItem(keyTV())||'[]').filter(r=>Number.isFinite(r?.t)&&r.d>r.t&&items.some(x=>x[0]===r.id&&Number.isInteger(r.i)&&r.i>=0&&r.i<(x===original?2:x[5].length)))}catch{return []}
}
function putHistory(records){
 try{if(uid)localStorage.setItem(keyTV(),JSON.stringify(records.slice(0,40)))}catch{}
}
function saveTime(item,i,t,d,q,ended=false){
 if(!uid||!(d>0)||!Number.isFinite(d)||(!ended&&!(t>=1)))return;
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
 let n=0;lead.hidden=false;
 const wrap=el(lead,'section',null,'tvslide');
 function slide(step){
  n=(n+step+list.length)%list.length;const hero=list[n];wrap.replaceChildren();
  thumb(wrap,hero,undefined,true);
  const splash=el(wrap,'div');
  el(splash,'small',({Anime:'ÖNE ÇIKAN ANİME',Dizi:'ÖNE ÇIKAN DİZİ',Film:'ÖNE ÇIKAN FİLM'})[cat]);
  el(splash,'h1',hero[1]);el(splash,'b',movieInfo(hero));
  if(story(hero)[1])el(splash,'p',story(hero)[1]);
  const actions=el(splash,'section',null,'tv-heroActions');
  const idx=startingAt(hero),resume=position(hero,idx);
  control(actions,'play',resume?'Devam et':'İzle',()=>hero[6]||hero===original?openTitle(hero,idx):watch(hero,idx),'tv-primary');
  if(!hero[6]&&hero!==original)button(actions,'Ayrıntılar',()=>openTitle(hero),'tv-btn tv-soft');
  wrap.onclick=e=>{if(!e.target.closest('button'))openTitle(hero)};
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)wrap.animate([{opacity:.35},{opacity:1}],{duration:480});
 }
 slide(0);
 if(cat!=='Anime')return;
 const nav=el(lead,'div',null,'tvnav');nav.ariaLabel='Öne çıkan animeler';
 const tick=()=>{clearInterval(rotation);rotation=setInterval(()=>{if(!paused&&!document.hidden&&!modal.open&&!lead.matches(':hover')&&!wrap.contains(document.activeElement))slide(1)},8500)};
 control(nav,'left','Önceki anime',()=>{slide(-1);tick()},'tv-round',true);
 const pause=button(nav,'',()=>{paused=!paused;sync();tick()},'tv-btn tv-round');
 function sync(){pause.replaceChildren();icon(pause,paused?'play':'pause');pause.ariaLabel=paused?'Geçişi başlat':'Geçişi durdur'}
 sync();control(nav,'right','Sonraki anime',()=>{slide(1);tick()},'tv-round',true);tick()
}
let ytReady;
// YouTube IFrame API errors describe the player, not a viewer's country.
function playbackError(code){
 switch(code){
  case 2:return 'YouTube bu video bağlantısını geçerli bulmadı.';
  case 5:return 'Tarayıcı videoyu oynatamadı.';
  case 100:return 'Video bulunamadı veya gizli.';
  case 101:case 150:return 'Yayıncı bu videonun başka sitelerde oynatılmasına izin vermiyor.';
  case 153:return 'YouTube bu siteyi doğrulayamadı.';
  default:return 'Video burada açılamadı.';
 }
}
function trackFrame(frame,item,index,note,links){
 const mine=rev;
 const tools=links.parentElement;
 if(!ytReady)ytReady=new Promise(resolve=>{
 if(window.YT?.Player)return resolve();
 window.onYouTubeIframeAPIReady=()=>resolve();
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)
 });
 ytReady.then(()=>{
 if(rev!==mine||!frame.isConnected)return;
 let started=false,ended=false;
 function resetPrompt(){
   clearTimeout(timer);
   const prompt=detail.querySelector('.tv-nextPrompt');prompt.hidden=true;prompt.replaceChildren();
 }
 player=new YT.Player(frame,{events:{onStateChange:e=>{
 if(mine!==rev)return;
 if(e.data===1){
  started=true;ended=false;resetPrompt();note.hidden=true;
  if(links.parentElement!==tools)tools.append(links);
  note.replaceChildren();
 }
 if(e.data===0)ended=true;
 if(started)flush?.();
 if(started&&ended)nextPrompt(item,index);
 },onError:e=>{
   if(mine!==rev)return;
   if(started&&!ended){
     const t=position(item,index);
     if(t){
       const href=new URL(links.firstElementChild.href);
       href.searchParams.set('t',((item[7]?.episodes[index]?.start||0)+t)+'s');
       links.firstElementChild.href=href;
     }
   }
   started=false;ended=false;resetPrompt();
   note.replaceChildren();
   el(note,'span',playbackError(e.data));
   note.append(links);
   if(![2,100,101,150].includes(e.data))button(note,'Tekrar dene',()=>watch(item,index),'tv-btn tv-soft');
   note.hidden=false;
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
 const saved=readSet(shelfKey());
 const list=items.filter(t=>(cat==='Listem'?uid&&saved.has(t[0]):t[2]===cat)&&clean([t[1],t[4],t[7]?.alias,t[7]?.source,story(t)[0]].join(' ')).includes(search));
 if(cat==='Listem'&&!list.length&&!search){
   $('summary').textContent=uid?'Listene henüz bir şey eklemedin.':'Listeni görmek için giriş yap.';
   button(box,uid?'Animelere göz at':'Giriş yap',uid?()=>$('genres').firstChild.click():login);return;
 }
 $('summary').textContent=list.length?({Anime:'Animeler',Film:'Filmler',Dizi:'Diziler',Listem:'Listem'})[cat]+'  ·  '+list.length:links.hidden?'Sonuç bulunamadı':'Resmî yayın bağlantıları';
 if(!search&&list.length&&cat!=='Listem')showcase(lead,cat==='Anime'?list.slice(0,8):list);
 for(const item of list)card(box,item);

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
       if(isActive){detail.querySelector('iframe')?.focus();modal.scrollTop=0}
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
     const duration=episode?.end?timeText(episode.end-episode.start):'';
     const caption=rec?'Devam et · '+timeText(rec.t):watched?'İzlendi':duration||item[7]?.source||'YouTube';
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
  reset(item[1]);return item[6]?custom(item,index):space();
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
   eyebrow.textContent=[item[2],genre!==item[2]?genre:'',show?.seasons.length>1?seasonOf(item,i):''].filter(Boolean).join('  /  ');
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
 if(show?.nf)external(row(content),'Netflix Türkiye’de aç · Abonelik',netflix(show.nf));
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
 const ids=item[5],id=ids[index],show=item[7],ep=show?.episodes[index];
 if(!id)return;
 activeIndex=index;
 heading(item,true);
 const layout=el(detail,'div',null,'tv-layout');
 const playerArea=el(layout,'section',null,'tv-stage');
 const offset=ep?.start||0;
 const start=offset+(restart?0:position(item,index));
 const frame=el(playerArea,'iframe');
 frame.title=item[1]+(item[2]==='Film'?'':' · '+episodeName(item,index));frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 const query=new URLSearchParams({autoplay:1,playsinline:1,rel:0,enablejsapi:1,origin:location.origin,start});
 if(ep?.end)query.set('end',ep.end);
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?'+query;
 const prompt=el(playerArea,'div',null,'tv-nextPrompt');prompt.hidden=true;
 const note=el(playerArea,'div',null,'tv-playbackError');note.setAttribute('role','status');note.hidden=true;
 const bar=el(playerArea,'div',null,'tv-transport');
 const caption=el(bar,'div');
 el(caption,'small',[show?.source||'YouTube',show?.seasons.length>1?ep.season:''].filter(Boolean).join(' · '));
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
 const source='https://www.youtube.com/watch?v='+id;
 const links=el(tools,'div',null,'tv-watchLinks');
 external(links,'YouTube’da aç',source+(start?'&t='+start+'s':''));
 if(show?.nf)external(links,'Netflix Türkiye',netflix(show.nf));
 links.querySelectorAll('a').forEach(a=>icon(a,'link'));
 trackFrame(frame,item,index,note,links);
 episodeMenu(layout,item,index,true);
 if(item[2]==='Film')layout.classList.add('tv-cinema');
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
 if(uid&&pending){const next=pending;pending=null;next()}if(uid&&!navigator.onLine)cat='İndirdiklerim';draw()
});
