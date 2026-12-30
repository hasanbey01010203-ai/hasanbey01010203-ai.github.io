import {day,week,monday,midnight,read,write,key,stats,profile,missions,total} from './sezon.js?v=1';
import {links,beat,scoreRef,roomGames,validCode,linkName,pair} from './sosyal.js?v=1';

const make=(tag,cl='',...children)=>{
  const n=document.createElement(tag);n.className=cl;n.append(...children);return n;
};
const btn=(txt,fn,cl='')=>{const n=make('button',cl,txt);n.type='button';n.onclick=fn;return n};
const small=t=>make('span','knote',t),row=(...c)=>make('div','krow',...c),heading=t=>make('h3','',t);
const format=ms=>ms>=36e5?Math.floor(ms/36e5)+' sa '+Math.floor(ms/60000%60)+' dk':ms>=60000?Math.floor(ms/60000)+' dk':Math.floor(ms/1000)+' sn';
const date=d=>new Date(d).toLocaleDateString('tr-TR',{day:'numeric',month:'short',timeZone:'Europe/Istanbul'});
const remaining=end=>{
  const s=Math.max(0,Math.ceil((end-Date.now())/1000));
  return (s>=86400?Math.floor(s/86400)+' gün ':'')+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':');
};
function bar(value,max,label){
  const b=make('progress');b.max=max;b.value=Math.min(value,max);b.ariaLabel=label;return b;
}
const events=['','Güneş yağmuru · 2× polen','Kutup ışıkları · 2× bal','Meteor akını · 2× saldırı','Sakura rüzgârı · 2× arı poleni','Prizma partisi · 2× arı deneyimi','Yıldız tutulması · 1,5× polen ve bal'];
const icons=[
  'M15 20v-1a6 6 0 0 0-12 0v1m10-13a4 4 0 1 1-8 0 4 4 0 1 1 8 0m3-4q7 4 0 8m1 3q5 1 5 6',
  'M5 4h14v17H5zM9 2v4h6V2zm-1 11 3 3 5-6',
  'M6 3h12v6a6 6 0 0 1-12 0zm0 2H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-5 1h10',
  'M3 5h18v16H3zm0 5h18M8 3v4m8-4v4m-9 7h2m4 0h4M7 17h3'
];
function icon(i){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');path.setAttribute('d',icons[i]);svg.append(path);return svg;
}
function pick(options,value,label,change){
  const n=make('select');n.ariaLabel=label;for(const [v,t] of options)n.add(new Option(t,v));
  n.value=value;n.onchange=()=>change(n.value);return n;
}
export function mount({auth,games,login}){
  const root=document.getElementById('kulup'),panel=make('dialog'),content=make('div','kbody'),caption=make('h2'),
    close=btn('×',()=>panel.close(),'kx'),notice=make('output'),live=make('div','kfestival'),nav=make('div','kbar');
  panel.id='kpanel';caption.id='ktitle';panel.setAttribute('aria-labelledby','ktitle');close.ariaLabel='Kapat';
  panel.append(make('div','khead',caption,close),content,notice);
  root.replaceChildren(nav,live);document.body.append(panel);
  const labels=['Arkadaşlar','Görevler','Turnuva','Takvim','Profilim'],profileBtn=btn('',()=>open(4),'kprofile');
  profileBtn.ariaLabel='Oyuncu profili';
  const buttons=labels.slice(0,4).map((text,i)=>{
    const b=btn(text,()=>open(i),'kquick');b.prepend(icon(i));return b;
  });
  nav.append(profileBtn,...buttons);
  let account={},user='konuk',view=-1,stops=[],weekStop=null,watchStop=null,unHoney=null,roster=null,activity=null,league=null;
  let currentDay=day(),festival=null,source=null,mode='',lastBeat=0,ending=0,seen=0;
  const list=()=>games(),find=id=>list().find(o=>o.id===id);
  const getName=()=>account.ad||'Misafir',styleKey=()=> 'kryze-style:'+user,visibility=()=> 'kryze-visible:'+user;
  const msg=t=>{notice.textContent=t};
  const online=()=>navigator.onLine&&!document.hidden;
  function anchor(o,label,params={}){
    const a=make('a','ka',label),url=new URL(o.url,location.href);
    for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
    a.dataset.oyun=o.id;a.href=url;a.onclick=()=>panel.close();return a;
  }
  function look(p){
    const pref=read(styleKey(),{});
    return {title:p.titles.includes(pref.title)?pref.title:p.titles.at(-1),frame:['gold','sea','violet'].includes(pref.frame)?pref.frame:'gold'};
  }
  function face(p){return make('span','kface '+look(p).frame,getName().slice(0,1).toLocaleUpperCase('tr'))}
  function summary(){
    const s=stats(user),p=profile(s);
    profileBtn.replaceChildren(face(p),make('span','klevel',make('b','','Sv. '+p.level),small((p.xp%100)+' / 100 XP'),bar(p.xp%100,100,'Seviye')));
    buttons[1].classList.toggle('done',missions(s).some(([,x,n])=>x>=n));
    notify();
  }
  function invite(v){
    const stamp=v.t?.toMillis?.(),game=find(v.game);
    return navigator.onLine&&v.accepted&&v.host===pair(v,user)&&validCode(v.code)&&roomGames.includes(v.game)&&game&&stamp<=Date.now()+30000&&stamp>Date.now()-600000;
  }
  function notify(){
    const n=roster?.filter(v=>invite(v)||(!v.accepted&&v.to===user)).length||0;
    if(n)buttons[0].dataset.count=n;else delete buttons[0].dataset.count;
    buttons[0].ariaLabel=n?n+' istek veya davet · Arkadaşlar':'Arkadaşlar';
  }
  function connectPrompt(){
    return btn('Giriş yap',()=>{panel.close();login()},'ka');
  }
  async function act(b,fn,ok){
    if(!navigator.onLine)return msg('Bağlantını kontrol edip tekrar dene.');
    const owner=user;b.disabled=true;msg('Gönderiliyor…');
    try{await fn();if(owner===user)msg(ok)}
    catch(e){if(owner===user)msg(e.custom||'İşlem tamamlanamadı. Bağlantını ve yetkilerini kontrol et.')}
    finally{b.disabled=false}
  }
  function open(i){
    view=i;msg('');caption.textContent=labels[i];content.replaceChildren();
    weekStop?.();weekStop=null;
    [friends,tasks,tournament,calendar,identity][i]();
    if(!panel.open)panel.showModal();
    panel.scrollTop=0;
  }
  panel.onclose=()=>{weekStop?.();weekStop=null;view=-1};
  panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
  function identity(){
    const s=stats(user),p=profile(s),pref=look(p);
    const set=(k,v)=>{if(!write(styleKey(),{...pref,[k]:v}))return msg('Kişiselleştirme kaydedilemedi.');summary();open(4)};
    content.append(make('div','kpersona',face(p),make('div','',heading(getName()),small(pref.title+' · Seviye '+p.level+' · '+p.xp+' XP'))),
      row(pick([['gold','Güneş'],['sea','Okyanus'],['violet','Kutup ışığı']],pref.frame,'Profil çerçevesi',v=>set('frame',v)),
        pick(p.titles.map(t=>[t,t]),pref.title,'Unvan',v=>set('title',v))),
      small('Bu cihazdaki oyun süren ve başarımların. Her etkin dakika 5 XP kazandırır.'),
      heading('Rozetler · '+p.badges.filter(b=>b[1]).length+' / '+p.badges.length));
    for(const [name,ok,why] of p.badges)content.append(row(make('b',ok?'kgold':'',ok?'✓ '+name:name),small(ok?'Unvan açıldı':why)));
    content.append(heading('Oyun süren · '+format(p.time)));
    const paths=Object.entries(s.all).filter(([id])=>find(id)).sort((a,b)=>b[1]-a[1]);
    for(const [id,t] of paths)content.append(row(anchor(find(id),find(id).ad),small(format(t))));
    if(!paths.length)content.append(small('İlk oyunundan sonra süreler burada görünecek.'));
  }
  function tasks(){
    const s=stats(user);
    missions(s).forEach(([name,x,n,xp,unit],i)=>{
      if(i===0||i===2)content.append(row(heading(i?'Haftalık':'Günlük'),clock(i?monday(s.week+1):midnight(s.day+1))));
      const done=x>=n;
      content.append(make('div','kmission',row(make('b','',name),make('b','kgold','+'+xp+' XP')),bar(x,n,name),
        small(done?'Tamamlandı · XP eklendi':Math.min(x,n)+' / '+n+' '+unit+(unit==='oyun'?' · Her birinde 1 dakika oyna':''))));
    });
    const next=list().find(o=>!(s.today[o.id]>=60000));
    if(next)content.append(anchor(next,next.ad+' oyna'));
    content.append(small('Görev ödülleri otomatik eklenir. Süreler Türkiye saatine göre yenilenir.'));
  }
  function clock(end){
    const c=make('time','',remaining(end));c.dataset.end=end;return c;
  }
  function rooms(){
    const options=list().filter(o=>roomGames.includes(o.id));
    if(!options.length)return;
    const a=anchor(options[0],'Oda kur',{kur:1});
    const select=pick(options.map(o=>[o.id,o.ad]),options[0].id,'Oda oyunu',v=>{
      const next=anchor(find(v),'',{kur:1});a.href=next.href;a.dataset.oyun=v;
    });
    content.append(heading('Özel oda'),row(select,a),small('Oyun açıldığında Online menüsünden arkadaş çağır veya oda kodunu paylaş. Kodu alan herkes katılabilir.'));
  }
  function friends(){
    rooms();
    if(!account.uid){content.append(small('Arkadaş eklemek için hesabına giriş yap.'),connectPrompt());return}
    const {F,db,uid}=account,input=make('input'),send=btn('Ekle',()=>add(),'ka'),form=make('form','krow',input,send);
    input.placeholder=input.ariaLabel='Kullanıcı adı';input.maxLength=16;input.autocapitalize='none';input.autocomplete='off';
    form.onsubmit=e=>{e.preventDefault();if(!send.disabled)add()};
    const add=()=>act(send,async()=>{
      const target=input.value.trim().toLowerCase();
      if(!/^[a-z0-9_]{3,16}$/.test(target))throw {custom:'3–16 harf, rakam veya alt çizgi gir.'};
      const to=(await F.getDoc(F.doc(db,'adlar',target))).data()?.uid;
      if(!to||to===uid||user!==uid)throw {custom:'Başka bir üyenin kullanıcı adını gir.'};
      if(mode!=='on'){
        const k='kryze-contacts:'+uid,people=read(k,[]);
        if(!write(k,[...new Set([...people,target])].slice(-50)))throw {custom:'Liste kaydedilemedi.'};
        input.value='';directory();return;
      }
      if(roster?.some(v=>pair(v,user)===to))throw {custom:'Üye zaten arkadaş veya istek listende.'};
      await F.setDoc(F.doc(db,'clubLinks',uid+'_'+to),{from:uid,to,target,ad:account.ad,t:F.serverTimestamp(),accepted:false});input.value='';
    },mode==='on'?'Arkadaşlık isteği gönderildi.':'Kişi bu cihaza kaydedildi. İstek gönderilmedi.');
    content.append(heading('Arkadaş ekle'),form,make('div','kpeople'));directory();
  }
  function directory(){
    const dest=content.querySelector('.kpeople');if(!dest||view!==0)return;
    const {F,db,uid}=account,visible=!!read(visibility());
    const send=content.querySelector('form button');
    send.textContent=mode==='on'?'İstek gönder':'Kaydet';send.disabled=mode==='';
    dest.replaceChildren();
    if(mode==='on'){
      const b=btn(visible?'Görünmez ol':'Görünür ol',()=>act(b,async()=>{
        if(visible)await F.deleteDoc(F.doc(db,'clubLive',uid));else await beat(account,'site');
        if(uid!==user)return;
        if(!write(visibility(),!visible))throw {custom:'Tercih kaydedilemedi.'};
        lastBeat=Date.now();directory();
      },visible?'Görünürlük kapatıldı.':'Çevrim içi durumun açık.'));
      dest.append(row(small(visible?'Görünür':'Gizli'),b),small('Görünür olursan üyeler oynadığın oyunu ve son 90 saniyedeki etkinliğini görebilir.'));
      if(roster===null)dest.append(small('Liste yükleniyor…'));
      else if(!roster.length)dest.append(small('Henüz istek veya arkadaş yok.'));
      for(const v of roster||[]){
        const other=pair(v,uid),name=linkName(v,uid),ref=F.doc(db,'clubLinks',v.id);
        const online=activity?.find(t=>t.uid===other&&fresh(t));
        const state=v.accepted?(online?'Çevrim içi · '+(find(online.game)?.ad||'KRYZE'):'Görünmüyor'):v.to===uid?'Arkadaşlık isteği':'Yanıt bekleniyor';
        const card=make('div','kmission',row(make('b','',name),small(state)));
        const del=btn(v.accepted?'Arkadaşı çıkar':v.to===uid?'Reddet':'Geri çek',()=>{
          if(v.accepted&&!confirm(name+' arkadaş listenden çıkarılsın mı?'))return;
          act(del,()=>F.deleteDoc(ref),'Liste güncellendi.');
        });
        const actions=row(del);
        if(!v.accepted&&v.to===uid){
          const yes=btn('Kabul et',()=>act(yes,()=>F.updateDoc(ref,{accepted:true,t:F.serverTimestamp()}),'Arkadaş eklendi.'),'ka');actions.prepend(yes);
        }
        if(invite(v))actions.prepend(anchor(find(v.game),find(v.game).ad+' · Katıl',{oda:v.code}));
        card.append(actions);dest.append(card);
      }
    }else dest.append(small(mode?'Sosyal bağlantı kapalı. Kullanıcı adını yalnız bu cihazdaki listene kaydedebilirsin.':'Üyelik denetleniyor…'));
    const k='kryze-contacts:'+uid;
    for(const ad of read(k,[])){
      const actions=row(small(ad+' · Cihazda'),btn('Sil',()=>{write(k,read(k,[]).filter(v=>v!==ad));directory()}));
      if(mode==='on')actions.append(btn('Seç',()=>{content.querySelector('input').value=ad}));
      dest.append(actions);
    }
  }
  function tournament(){
    const w=week(),dest=make('div','kboard'),mine=make('div','kboard'),s=stats(user);
    content.append(row(heading('Haftanın maratonu'),clock(monday(w+1))),
      small('Pazartesi 00.00’da yenilenir. Katıldıktan sonra aynı oyunda çevrim içi geçirdiğin her tam etkin dakika 1 puan. İlk 20 üye listelenir.'),
      mine,dest,heading('Bu haftaki oyunların'),small(format(total(s.weekly))+' · Bu cihazda'));
    for(const [id,t] of Object.entries(s.weekly).sort((a,b)=>b[1]-a[1]))if(find(id))content.append(row(find(id).ad,small(format(t))));
    if(!account.uid){mine.append(connectPrompt());return}
    const {F,db,uid,ad}=account;
    if(mode!=='on'){mine.append(small(mode?'Canlı sıralamaya ulaşılamıyor.':'Bağlanıyor…'));return}
    const ref=scoreRef(account,w),token=league={};
    function unavailable(){if(league===token)mine.replaceChildren(small('Turnuva verisi alınamadı.'))}
    const stop=F.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
      if(league!==token||uid!==user||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
      mine.replaceChildren();
      if(snap.exists()){
        write('kryze-league:'+uid,w);
        const leave=btn('Ayrıl',()=>{if(confirm('Bu haftaki puanın silinsin mi?'))act(leave,()=>F.deleteDoc(ref),'Turnuvadan ayrıldın.')});
        mine.append(row(make('b','kgold',snap.data().score+' puanın var'),leave));
      }else{
        write('kryze-league:'+uid,null);
        const join=btn('Turnuvaya katıl',()=>act(join,()=>F.setDoc(ref,{ad,score:0,t:F.serverTimestamp()}),'Bu hafta yarışıyorsun.'),'ka');
        mine.append(small('Katıldığında adın ve puanın üyelere görünür.'),join);
      }
    },unavailable);
    const top=F.onSnapshot(F.query(F.collection(db,'league',String(w),'scores'),F.orderBy('score','desc'),F.limit(20)),{includeMetadataChanges:true},snap=>{
      if(league!==token||user!==uid||snap.metadata.hasPendingWrites)return;
      dest.replaceChildren(heading('Liderlik tablosu'));
      if(snap.metadata.fromCache){dest.append(small('Sunucudan bekleniyor…'));return}
      if(!snap.size)dest.append(small('Henüz katılan yok.'));
      snap.docs.forEach((d,i)=>dest.append(row(make('b',d.id===uid?'kgold':'',(i+1)+'. '+d.data().ad),small(d.data().score+' puan'))));
    },()=>dest.replaceChildren(small('Sıralama alınamadı.')));
    weekStop=()=>{league=null;stop();top()};
  }
  function eventText(){
    if(festival)return events[festival.kind];
    return source===true?'Şu an etkinlik yok.':source===null?'Etkinlikler denetleniyor…':'Canlı etkinlik bilgisi alınamadı.';
  }
  function announce(){
    live.replaceChildren();const game=find('honey');
    if(festival&&game)live.append(make('b','','Honey Legends · '+eventText()),clock(ending),anchor(game,'Katıl'));
    if(view===3)open(3);
  }
  function calendar(){
    if(find('honey')){
      content.append(heading('Honey Legends · Kovan Festivali'),small(eventText()));
      if(festival)content.append(row(clock(ending),anchor(find('honey'),'Etkinliğe katıl')));
    }
    content.append(heading('Etkinlik takvimi'),row('Yeni günlük görevler',small(date(midnight(day()+1))+' · 00.00')),
      row('Haftalık görev ve turnuva',small(date(monday(week()+1))+' · 00.00')),small('Türkiye saati'),heading('Güncelleme haberleri'));
    for(const o of list().sort((a,b)=>b.tarih.localeCompare(a.tarih)))content.append(make('div','kmission',row(anchor(o,o.ad),small(date(o.tarih+'T12:00:00+03:00'))),small(o.yeni)));
  }
  const fresh=v=>v.at>Date.now()-90000;
  function counts(){
    const totals=new Map();
    for(const v of activity||[])if(fresh(v))totals.set(v.game,(totals.get(v.game)||0)+1);
    for(const e of document.querySelectorAll('[data-kcount]')){
      e.hidden=!activity||!navigator.onLine;
      const t=e.hidden?'':(totals.get(e.dataset.kcount)||0)+' çevrim içi';
      if(e.textContent!==t)e.textContent=t;
    }
  }
  function watch(){
    watchStop?.();watchStop=null;seen=Date.now();
    const {F,db,uid}=account;
    if(!uid||mode!=='on'||!online()){activity=null;counts();return}
    const q=F.query(F.collection(db,'clubLive'),F.where('t','>=',F.Timestamp.fromMillis(seen-90000)),F.limit(500));
    watchStop=F.onSnapshot(q,{includeMetadataChanges:true},s=>{
      if(uid!==user||s.metadata.hasPendingWrites)return;
      activity=s.metadata.fromCache||s.size===500?null:s.docs.map(d=>({uid:d.id,game:d.get('game'),at:d.get('t')?.toMillis()}));
      counts();directory();
    },()=>{activity=null;seen=Date.now()-85000;counts();directory()});
  }
  function pulse(){
    if(!online())return;
    if(account.uid&&mode==='on'){
      if(Date.now()-seen>115000)watch();
      if(read(visibility())&&Date.now()-lastBeat>=40000&&!(read('kryze-active:'+user)?.end>Date.now())){
        lastBeat=Date.now();beat(account,'site').catch(()=>{});
      }
    }
  }
  function sync(){
    const a=auth();
    if(a.db&&navigator.onLine&&!unHoney){
      unHoney=a.F.onSnapshot(a.F.doc(a.db,'honeyEvents','current'),{includeMetadataChanges:true},s=>{
        const v=s.data(),t=v?.start?.toMillis?.();
        source=navigator.onLine&&!s.metadata.fromCache&&!s.metadata.hasPendingWrites;
        festival=source&&Number.isFinite(t)&&t<=Date.now()+5000&&[60,180,300,600].includes(v.seconds)&&
          events[v.kind]&&Number.isInteger(v.kind)&&Number.isInteger(v.sky)&&v.sky>=0&&v.sky<=6&&Number.isInteger(v.mutation)&&v.mutation>=0&&v.mutation<=5&&
          t+v.seconds*1000>Date.now()?v:null;
        ending=festival?t+v.seconds*1000:0;announce();
      },()=>{source=false;festival=null;announce()});
    }
    if(a.uid===account.uid&&account.db===a.db)return;
    stops.forEach(f=>f());stops=[];watchStop?.();watchStop=null;
    if(panel.open)panel.close();
    account=a;user=a.uid||'konuk';roster=activity=null;mode='';lastBeat=0;
    summary();counts();
    if(!a.uid)return;
    const {F,db,uid}=a;
    F.getDoc(F.doc(db,'clubLive',uid)).then(s=>{
      if(user!==uid)return;
      if(s.metadata.fromCache)throw Error();
      mode='on';watch();pulse();
      stops.push(links(a,rows=>{
        if(user!==uid)return;roster=rows;notify();directory();
      },()=>{if(user===uid){mode='off';roster=null;notify();directory()}}));
    }).catch(()=>{if(uid===user)mode='off'}).finally(()=>{
      if(user===uid){directory();if(view===2)open(2)}
    });
  }
  setInterval(()=>{
    if(document.hidden)return;
    if(currentDay!==day()){currentDay=day();summary();if([1,2,3].includes(view))open(view)}
    if(festival&&Date.now()>=ending){festival=null;announce()}
    for(const t of document.querySelectorAll('#kulup [data-end],#kpanel [data-end]'))t.textContent=remaining(+t.dataset.end);
  },1000);
  setInterval(()=>{if(online()){notify();counts();pulse();if(view===0)directory()}},10000);
  document.addEventListener('visibilitychange',()=>{if(online()){sync();summary();watch();pulse()}else{watchStop?.();watchStop=null}});
  addEventListener('online',()=>{
    // Yeniden bağlanırken belge değişmemiş olsa bile sunucudan güncel durum iste.
    unHoney?.();unHoney=null;source=null;
    if(mode==='off')account={};
    sync();watch();pulse();
  });
  addEventListener('offline',()=>{
    unHoney?.();unHoney=null;watchStop?.();watchStop=null;
    activity=null;festival=null;source=false;announce();counts();directory();
  });
  addEventListener('storage',e=>{if(e.key===key(user)||e.key===styleKey())summary()});
  addEventListener('pageshow',()=>{sync();summary();pulse()});
  summary();sync();
  return {sync,counts,announce};
}
