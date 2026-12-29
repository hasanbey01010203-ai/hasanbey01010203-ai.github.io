const $=id=>document.getElementById(id),modal=$('showTV'),detail=$('detail');
const el=(parent,tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;parent.append(n);return n};
const button=(parent,label,fn,cls)=>{const n=el(parent,'button',label,cls);n.onclick=fn;return n};
const row=p=>el(p,'div',null,'rowTV');
const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const external=(p,label,url)=>{const a=el(p,'a',label,'action');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
let uid='',cat='Tümü',limit=24,media='',timer,rev=0,busy=false;
function stop(){rev++;clearTimeout(timer);detail.querySelector('video')?.pause();detail.replaceChildren();if(media)URL.revokeObjectURL(media);media=''}
modal.onclose=stop;$('closeTV').onclick=()=>modal.close();
function login(){if(modal.open)modal.close();$('giris').click()}
$('account').onclick=login;
const {items,seas}=await (await fetch('/tv-list.json')).json();
const featured=items[0],original=items[1];
const provider=id=>id==='uzay'?'Kryze':/^\d+$/.test(id)?'Netflix':'YouTube';
const art=(p,item)=>{const img=el(p,'img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.style.visibility='hidden'};img.src=item[3]};
art($('lead'),featured);const splash=el($('lead'),'div');
el(splash,'b','ÖNE ÇIKAN  /  ANİME');el(splash,'h1',featured[1]);el(splash,'span','5 sezon   ·   100 bölüm   ·   16+');el(splash,'br');
button(splash,'Sezonları incele',()=>openTitle(featured),'action');
for(const opt of ['Tümü','Anime','Dizi','Film','YouTube','İndirilebilir','İndirdiklerim']){
 button($('genres'),opt,()=>{cat=opt;limit=24;$('findTV').value='';draw()});
}
function draw(){
 const search=clean($('findTV').value.trim());
 for(const n of $('genres').children)n.setAttribute('aria-pressed',String(n.textContent===cat));
 $('lead').hidden=!!search||cat!=='Tümü';
 const list=items.filter(([id,name,type])=>(cat==='Tümü'||cat===type||cat===provider(id)||cat==='İndirilebilir'&&id==='uzay')&&clean(name+(id===featured[0]?' Yedi Ölümcül Günah Nanatsu no Taizai':'')).includes(search));
 const box=$('covers');box.replaceChildren();$('moreTV').hidden=limit>=list.length;
 if(cat==='İndirdiklerim'){downloads(box);return}
 $('summary').textContent=list.length+' yapım'+(!navigator.onLine?' · Çevrimdışısın. İndirdiklerim bölümünü aç.':'');
 for(const item of list.slice(0,limit)){
  const card=button(box,'',()=>openTitle(item));art(card,item);el(card,'b',item[1]);el(card,'small',item[2]+' · '+(item===original?'İndirilebilir':provider(item[0])));
 }
}
$('findTV').oninput=()=>{limit=24;draw()};$('moreTV').onclick=()=>{limit+=36;draw()};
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
function netflix(item,season=0,idx=0){
 const ep=seas[season]?.[idx],special=item===featured;
 const label=special?'Sezon '+(season+1)+' · Bölüm '+(idx+1):item[1];
 intro(label,()=>{
 const direct=special&&ep;
 el(detail,'p',direct?'Bu bölüm Netflix’te açılır.':special?'Netflix’te '+(season+1)+'. sezonun '+(idx+1)+'. bölümünü seç.':'İzlemek için Netflix üyeliği gerekebilir.');
 external(detail,direct?'Bölümü Netflix’te aç':'Netflix’te aç',direct?'https://www.netflix.com/watch/'+ep[0]:'https://www.netflix.com/tr/title/'+item[0]);
 if(special)button(row(detail),'Sezonlara dön',()=>openTitle(item,season));
 });
}
const seasonNames=['Yedi Ölümcül Günah','Kutsal Savaş’ın İzleri','Emirlerin Uyanışı','Tanrıların Müthiş Gazabı','Ejderin Yargısı'];
function openTitle(item,season=0){
 reset(item[1]);
 if(!uid){el(detail,'p','İzlemek veya indirmek için Kryze hesabınla giriş yap.');button(detail,'Giriş yap / Hesap aç',login,'action')}
 if(item===original)return space();
 if(provider(item[0])==='YouTube'){
 el(detail,'p','Resmî YouTube yayını · Görüntü kalitesi ve altyazılar oynatıcıya bağlıdır. İndirme yok.');
 if(uid)button(row(detail),'Bölümü aç',()=>intro(item[1],()=>{
 const frame=el(detail,'iframe');frame.title=item[1];frame.allowFullscreen=true;frame.allow='encrypted-media; picture-in-picture; fullscreen';frame.src='https://www.youtube-nocookie.com/embed/'+item[0];
 external(row(detail),'YouTube’da aç','https://www.youtube.com/watch?v='+item[0]);
 }),'action');return
 }
 el(detail,'p','Netflix kataloğu · Ayrı üyelik gerekebilir. Kryze’ye indirilemez.');
 if(item!==featured){if(uid)button(detail,'İzleme sayfasına git',()=>netflix(item),'action');return}
 el(detail,'p','Ses: Japonca, Japonca sesli betimleme ve İngilizce. Altyazı: Türkçe, İngilizce, Japonca, Arapça, Bulgarca ve Ukraynaca. Seçenekler Netflix’te bölüme ve bölgeye göre değişebilir.');
 const sel=el(detail,'select');sel.style.maxWidth='100%';sel.ariaLabel='Sezon';seasonNames.forEach((s,i)=>sel.add(new Option((i+1)+'. '+s,i)));sel.value=season;
 sel.onchange=()=>openTitle(item,+sel.value);
 for(let j=0;j<(season===1?4:24);j++){
  const ep=seas[season][j];
  button(detail,(j+1)+'. Bölüm'+(ep?' · '+ep[1]:' · Dizi sayfası'),()=>uid?netflix(item,season,j):login(),'episode')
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
 video.onerror=()=>el(detail,'p','Video açılamadı. Bağlantını veya tarayıcı desteğini kontrol et.');
 el(detail,'small',q+'p · '+(blob?'Cihazdan oynatılıyor':'Çevrim içi'));
 });
}
draw();
const F=await import('/site/fb.js');
const auth=F.getAuth(F.getApps()[0]||F.initializeApp(window.KRYZE.firebase));
F.onAuthStateChanged(auth,u=>{
 const next=u&&!u.isAnonymous?u.uid:'';
 if(next!==uid&&modal.open)modal.close();
 uid=next;$('account').textContent=uid?'Hesabım':'Giriş yap';
 if(uid&&!navigator.onLine)cat='İndirdiklerim';draw()
});
