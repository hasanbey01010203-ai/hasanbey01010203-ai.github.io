import {cup} from './kupa.js?v=1';
import {pickOf,day,week,monday,midnight,read,write,key,stats,profile,missions,total,points,streak,DAILY} from './sezon.js?v=3';
import {top,post,leave,joined} from './sira.js?v=2';
import {links,beat,roomGames,openGames,validCode,linkName,pair} from './sosyal.js?v=5';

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
  'M3 5h18v16H3zm0 5h18M8 3v4m8-4v4m-9 7h2m4 0h4M7 17h3',
  'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0Z'
];
function icon(i){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');path.setAttribute('d',icons[i]);svg.append(path);return svg;
}
function pick(options,value,label,change){
  const n=make('select');n.ariaLabel=label;for(const [v,t] of options)n.add(new Option(t,v));
  n.value=value;n.onchange=()=>change(n.value);return n;
}
// Tek vektör manzara. Tonlar, sayfanın etkin maskot paletinden miras alınır.
function landscape(){
  const sky=make('div','kworld');
  sky.setAttribute('aria-hidden','true');
  sky.innerHTML=`<svg viewBox="0 0 320 96" focusable="false" shape-rendering="crispEdges">
    <defs>
      <linearGradient id="ksky" x2="0" y2="1">
        <stop stop-color="var(--k)"/><stop offset=".55" stop-color="var(--horizon)"/>
        <stop offset=".78" stop-color="var(--frost)"/><stop offset="1" stop-color="var(--horizon)"/>
      </linearGradient>
      <radialGradient id="khalo">
        <stop stop-color="var(--spark)" stop-opacity=".9"/><stop offset=".44" stop-color="var(--mist)" stop-opacity=".58"/>
        <stop offset="1" stop-color="var(--shine)" stop-opacity="0"/>
      </radialGradient>
      <path id="kfir" d="M0 0l-2 7h1l-4 7h3l-5 8h4l-6 9h7v5h4v-5h7l-6-9h4l-5-8h3l-4-7h1Z"/>
      <path id="kstar" d="M0 -4h1v3h2v1h-2v3H0V0h-2v-1h2Z"/>
      <path id="ktower" d="M-4 0V-16h-1v-2h1l4-11 4 11h1v2H4V0Z"/>
    </defs>
    <path fill="url(#ksky)" d="M0 0h320v96H0z"/>
    <circle fill="url(#khalo)" cx="217" cy="31" r="74"/>
    <g fill="var(--spark)">
      <path d="M18 48h2v1h-2zM32 21h1v1h-1zM57 14h2v2h-2zM74 31h1v2h-1zM84 12h1v1h-1zM97 21h1v1h-1zM114 6h1v1h-1zM136 26h1v1h-1zM148 16h2v2h-2zM161 5h1v1h-1zM172 34h1v1h-1zM195 21h1v1h-1zM235 8h1v1h-1zM245 34h1v1h-1zM259 9h2v1h-2zM268 27h1v1h-1zM279 6h1v1h-1zM302 11h1v1h-1z"/>
      <g class="kglint"><use href="#kstar" x="96" y="9"/><use href="#kstar" x="155" y="29"/><use href="#kstar" x="248" y="17"/></g>
      <g class="kglint kdelay"><use href="#kstar" x="180" y="12"/><use href="#kstar" x="279" y="24"/><use href="#kstar" x="64" y="22"/></g>
      <path opacity=".28" d="M130 6h4l-34 12zm132 10h5l-16 6z"/>
    </g>
    <circle cx="217" cy="31" r="19" fill="var(--spark)" opacity=".16"/>
    <circle cx="217" cy="31" r="15" fill="var(--spark)"/>
    <path fill="var(--mist)" opacity=".59" d="M120 36h19v-3h7v-2h9v4h11v2h13v1h-59zM225 37h13v-2h5v-2h9v2h4v2h14v1h-45zM185 43h14v-2h9v1h6v2h-29zM42 29h36v-3h13v2h10v2H42z"/>
    <path fill="var(--horizon)" d="M0 51l33-27 17 20 17-12 33 17 12-4 10 5 18-8 11 9 14-7 13 9 12-5 10 8 9-3 11 5 17-11 7 4 22-15 8 4 36-24 10 18v42H0z"/>
    <path fill="var(--ridge)" d="M0 45l52-8 20 12 19-20 21 23 19 4 21-8 15 3 17-18 14 17 8 4 8 6 18-6 16-12 6 3 40-30 26 20v39H0z"/>
    <path fill="var(--frost)" d="M91 29l21 23-18-13 2 5-6-6-9 2zM158 49l9 2 17-18-5 12-5 2-7 8zM184 33l14 17 8 4 8 6-19-7-6-10-2 3zM232 54l16-12-3 6 6-3 3 2-7 2zM254 45l40-30-13 21 1-6-17 10z"/>
    <path fill="var(--peak)" d="M0 59l90-6 15-4 9 3 21-1 14 5 17 1 21 7 21 3 16-2 22-6 26-8 48-18v41H0Z"/>
    <g fill="var(--peak)">
      <use href="#ktower" transform="translate(116 56) scale(.7)"/>
      <use href="#ktower" transform="translate(126 54) scale(1.08)"/>
      <use href="#ktower" transform="translate(137 57) scale(.82)"/>
      <path d="M111 57v-8h10v-5h13v6h9v8zm14-31V15h1v1h8l-3 2 2 2h-7v6z"/>
    </g>
    <path fill="var(--spark)" d="M115 46h1v2h-1zm10-8h2v3h-2zm0 7h1v2h-1zm11-3h1v3h-1zm0 6h1v2h-1z"/>
    <path fill="var(--ridge)" d="M0 68h320v28H0z"/>
    <path fill="var(--frost)" opacity=".7" d="M106 69h130v1H106zM145 72h25v1h-25zm40 4h14v1h-14zm-26 4h28v1h-28zm-35 4h42v1h-42z"/>
    <path fill="var(--spark)" d="M196 68h38v1h-38zm8 2h26v1h-26zm-1 2h18v1h-18zm8 2h18v1h-18zm-6 3h12v1h-12zm13-1h8v1h-8z"/>
    <g fill="var(--peak)">
      <use href="#kfir" transform="translate(151 55) scale(.55)"/><use href="#kfir" transform="translate(160 57) scale(.42)"/>
      <use href="#kfir" transform="translate(287 25) scale(1.2)"/><use href="#kfir" transform="translate(280 38) scale(.85)"/>
      <use href="#kfir" transform="translate(301 15) scale(1.5)"/>
    </g>
    <path fill="var(--z)" d="M0 71l96-13 42 3 19 8 26 6-34 5-34 16H0zm320-20v45H185l7-7h13v-5h12v-4h16v-5h-6v-8h22v-3h23v-3h21V51Z"/>
    <path fill="var(--ridge)" d="M228 68h38v2h-24v4h-4v-2h-6v2h-4zm45-6h22v2h-22zm-53 19h10v3h-10zm22-3h9v2h-9z"/>
    <path fill="var(--mist)" d="M226 66h12v-3h2v3h8v-2h16v2h-15v2h-23zm-10 14h8v1h-8zM268 63h12v1h-12z"/>
    <g fill="var(--ink)">
      <use href="#kfir" transform="translate(138 50) scale(.92)"/><use href="#kfir" transform="translate(118 44) scale(1.32)"/>
      <use href="#kfir" transform="translate(166 64) scale(.78)"/><use href="#kfir" transform="translate(185 66) scale(.72)"/>
      <use href="#kfir" transform="translate(293 27) scale(1.55)"/><use href="#kfir" transform="translate(313 4) scale(2.3)"/>
      <path d="M0 96V66l122 8 47 9 40 13h14l41-17 56-12v29Z"/>
    </g>
    <g transform="translate(256 64)">
      <path fill="var(--ink)" d="M-5 0v-2h1v-7h-2v-5h2v-3h-2v-8h2v-3h3v-2h7v2h2v3h2v8H7v4h2v5h3v3H6v3h1v2H2v-5h-3v5Z"/>
      <path fill="var(--ridge)" d="M-5-21v-4h2v-2h3v-2h5v2h2v3h2v5H6v-3H4v-2h-7v3zm8 8h4v5h2v2H2z"/>
      <path fill="var(--mist)" d="M-6-22v-4h2v-2h3v-2h6v1h-5v2h-3v2h-2v3zm0 8h2v6h-2z"/>
      <path fill="var(--spark)" d="M-4-21h2v3h-2zm5 0h2v3H1z"/>
      <g class="kscarf"><path fill="var(--shine)" d="M5-17h7v-2h5v-2h10l-4 3 6 2h-9v1h-4v2h-6v-1H5Z"/>
      <path fill="var(--frost)" d="M10-17h2v-2h5v-2h10l-2 1h-7v2h-5v2h-3Z"/></g>
      <path fill="var(--mist)" d="M-6-17H8v4h-9v-1h-5z"/>
      <path fill="var(--spark)" d="M-6-17H6v1H-6z"/>
    </g>
  </svg>`;
  return sky;
}

export function mount({auth,games,login}){
  const root=document.getElementById('kulup'),panel=make('dialog'),content=make('div','kbody'),caption=make('h2'),
    close=btn('×',()=>panel.close(),'kx'),notice=make('output'),live=make('div','kfestival'),today=make('section','ktoday'),nav=make('div','kbar');
  panel.id='kpanel';caption.id='ktitle';panel.setAttribute('aria-labelledby','ktitle');close.ariaLabel='Kapat';
  panel.append(make('div','khead',caption,close),content,notice);
  today.setAttribute('aria-label','Günün görevleri ve haftalık sıralama');
  root.replaceChildren(nav,live);
  // En yeni oyun üstte kalsın: kart, öne çıkan oyunun hemen altında durur.
  document.getElementById('liste-b').before(today);document.body.append(panel);
  const labels=['Arkadaşlar','Görevler','Sıralama','Takvim','Profilim','Sayı sprinti'],profileBtn=btn('Profil',()=>open(4),'kprofile');
  const level=make('div','klevel'),hud=make('div','khud',landscape(),level);
  profileBtn.prepend(icon(4));
  profileBtn.ariaLabel='Oyuncu profili';
  const buttons=labels.slice(0,4).map((text,i)=>{
    const b=btn(text,()=>open(i),'kquick');b.prepend(icon(i));return b;
  });
  nav.append(hud,make('div','kshortcuts',profileBtn,...buttons));
  let account={},user='konuk',view=-1,stops=[],watchStop=null,unHoney=null,roster=null,activity=null,board=null,boardAt=0,sentAt=0,boardBusy=false;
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
    return {title:p.titles.includes(pref.title)?pref.title:p.titles.at(-1),frame:['gold','sea','violet'].includes(pref.frame)?pref.frame:'auto'};
  }
  function face(p){return make('span','kface '+look(p).frame,getName().slice(0,1).toLocaleUpperCase('tr'))}
  function summary(){
    const s=stats(user),p=profile(s);
    profileBtn.title=getName()+' · '+look(p).title;profileBtn.replaceChildren(face(p),document.createTextNode('Profil'));
    const value=p.xp%100;
    level.replaceChildren(make('b','','Seviye '+p.level),bar(value,100,'Bir sonraki seviye'),
      make('span','kxp',make('strong','',String(value)),' / 100 XP'));
    buttons[1].classList.toggle('done',missions(s).slice(0,DAILY).every(([,x,n])=>x>=n));
    notify();home();
  }
  const title=([name,,,,,id])=>id?name+': '+(find(id)?.ad||''):name;
  // Ana sayfadaki kart: bugünün üç görevi ve haftanın ilk üçü.
  function home(){
    const s=stats(user),list=missions(s).slice(0,DAILY),n=streak(s),left=make('div','kcol'),right=make('div','kcol');
    left.append(row(heading('Bugünün görevleri'),clock(midnight(s.day+1))));
    for(const m of list){
      const [,x,max,xp,unit,id]=m,done=x>=max,line=make('div','kline'+(done?' ok':''),
        row(make('b','',(done?'✓ ':'')+title(m)),small(done?'+'+xp+' XP alındı':Math.min(x,max)+'/'+max+' '+unit+' · +'+xp+' XP')),bar(x,max,title(m)));
      if(!done&&id&&find(id)){const a=anchor(find(id),'');a.className='kcover';a.ariaLabel=find(id).ad+' oyna';line.append(a)}
      left.append(line);
    }
    left.append(small(n?n+' gün üst üste geldin. '+(s.seri.g===s.day?'Yarın da uğra, seri büyüsün.':'Bugün 1 dakika oyna, serin bozulmasın.'):'Her gün 1 dakika oyna, seri bonusu kazan.'));
    right.append(row(heading('Haftanın sıralaması'),clock(monday(s.week+1))),...places(3),row(small('Sayı sprinti'),btn('Haftalık kupa',()=>open(5),'dg')));
    today.replaceChildren(left,right);
  }
  // Sıralama satırları. Ana sayfada ilk 3, pencerede ilk 20; üye daha gerideyse kendi satırı da eklenir.
  function places(max){
    const out=[],line=(v,i)=>out.push(make('div','kline kplace'+(v.uid===user?' me':''),make('b','',(i+1)+'. '+v.ad),small(v.p.toLocaleString('tr-TR')+' puan')));
    if(!board)out.push(small(board===null?'Sıralama yükleniyor…':'Sıralama alınamadı. İnternetini kontrol et.'));
    else{
      board.slice(0,max).forEach(line);
      const i=board.findIndex(v=>v.uid===user);
      if(i>=max)line(board[i],i);
      if(!board.length)out.push(small('Bu hafta henüz kimse yok. İlk sen ol!'));
      if(!account.uid)out.push(row(small('Sıralamaya girmek için hesabına giriş yap.'),connectPrompt()));
      else if(i<0){
        const b=btn('Sıralamaya katıl',()=>act(b,()=>send(true),'Sıralamadasın.'),'ka');
        out.push(row(small('Katılınca adın ve puanın herkese görünür.'),b));
      }
    }
    return out;
  }
  async function send(first){
    const a={...account,...auth()};
    if(!a.uid||a.uid!==user||(!first&&(Date.now()-sentAt<120000||!joined(a.uid)||[...document.querySelectorAll('textarea')].some(t=>t.value.trim()))))return;
    sentAt=Date.now();
    try{await post(a,points(stats(a.uid)),first)}
    catch(e){if(!first)return;throw e.code==='permission-denied'?{custom:'Biraz önce yorum yazdın. 20 saniye sonra tekrar dene.'}:e}
    await refresh(true);
  }
  async function refresh(force){
    if(!account.db||boardBusy||!online()||(!force&&Date.now()-boardAt<180000))return;
    boardBusy=true;boardAt=Date.now();
    try{board=await top(account)}catch{board=board||false;boardAt-=150000}finally{boardBusy=false}
    home();if(view===2)open(2);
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
    [friends,tasks,tournament,calendar,identity,()=>cup(content,{account,week,monday,clock,small,row,make,heading,btn,back:()=>open(2),login:connectPrompt,msg})][i]();
    if(!panel.open)panel.showModal();
    panel.scrollTop=0;
  }
  panel.onclose=()=>{if(!panel.open){view=-1;content.replaceChildren()}};
  panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
  function identity(){
    const s=stats(user),p=profile(s),pref=look(p);
    const set=(k,v)=>{if(!write(styleKey(),{...pref,[k]:v}))return msg('Kişiselleştirme kaydedilemedi.');summary();open(4)};
    content.append(make('div','kpersona',face(p),make('div','',heading(getName()),small(pref.title+' · Seviye '+p.level+' · '+p.xp+' XP'))),
      row(pick([['auto','Temaya göre'],['gold','Güneş'],['sea','Okyanus'],['violet','Kutup ışığı']],pref.frame,'Profil çerçevesi',v=>set('frame',v)),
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
    const s=stats(user),n=streak(s);
    missions(s).forEach((m,i)=>{
      const [,x,max,xp,unit]=m,done=x>=max;
      if(i===0||i===DAILY)content.append(row(heading(i?'Haftalık':'Günlük'),clock(i?monday(s.week+1):midnight(s.day+1))));
      content.append(make('div','kmission',row(make('b','',title(m)),make('b','kgold','+'+xp+' XP')),bar(x,max,title(m)),
        small(done?'Tamamlandı · XP eklendi':Math.min(x,max)+' / '+max+' '+unit+(unit==='oyun'?' · Her birinde 1 dakika oyna':''))));
    });
    content.append(heading('Seri · '+n+' gün'),small('Her gün en az 1 dakika oyna. Seri uzadıkça günlük bonus büyür: 5 XP’den başlar, 7. günden sonra 35 XP olur.'));
    const next=missions(s)[0][1]<5?find(missions(s)[0][5]):list().find(o=>!(s.today[o.id]>=60000));
    if(next)content.append(anchor(next,next.ad+' oyna'));
    content.append(small('Günlük görevler her gece 00.00’da değişir ve herkeste aynıdır. Ödüller kendiliğinden eklenir.'));
  }
  function clock(end){
    const c=make('time','',remaining(end));c.dataset.end=end;return c;
  }
  function rooms(){
    const options=list().filter(o=>openGames.includes(o.id)).sort((a,b)=>Number(b.id==='honey')-Number(a.id==='honey'));
    if(!options.length)return;
    const a=anchor(options[0],'Oda kur',{kur:1});
    const select=pick(options.map(o=>[o.id,o.ad]),options[0].id,'Oda oyunu',v=>{
      const next=anchor(find(v),'',{kur:1});a.href=next.href;a.dataset.oyun=v;
    });
    const code=make('input'),enter=make('a','ka','Kodla katıl');
    code.placeholder=code.ariaLabel='Oda kodu';code.maxLength=9;code.autocomplete='off';code.spellcheck=false;
    enter.href='#';enter.setAttribute('role','button');
    enter.onclick=e=>{
      const value=code.value.trim().toUpperCase();
      if(!validCode(value)){e.preventDefault();msg('5 karakterli kod veya Y ile başlayan 9 karakterli yedek kod gir.');code.focus();return}
      const o=find(select.value);
      if(!o){e.preventDefault();return msg('Bu oyun şu anda açık değil.')}
      const target=anchor(o,'',{oda:value});
      enter.href=target.href;enter.dataset.oyun=o.id;
      panel.close()
    };
    code.oninput=()=>msg('');code.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();enter.click()}};
    content.append(heading('Özel oda'),row(select,a),make('div','krow kc-room',code,enter),
      small('Önce aynı oyunu seçin. Oyun içindeki oda menüsünde kodu onaylayın. Kodu alan herkes katılabilir.'));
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
        if(invite(v)||v.host===uid&&v.code&&v.t?.toMillis()>Date.now()-600000&&find(v.game)){
          if(invite(v))card.append(row(anchor(find(v.game),find(v.game).ad+' · Katıl',{oda:v.code})));
          const dismiss=btn(v.host===uid?'Daveti geri çek':'Daveti reddet',()=>act(dismiss,()=>F.runTransaction(db,async tx=>{
            const fresh=await tx.get(ref),d=fresh.data();
            if(!d?.accepted||d.host!==v.host||d.code!==v.code||!v.t.isEqual(d.t))throw {custom:'Davet değişti. Listeyi kontrol et.'};
            const {from,to,ad,target,accepted}=d;
            tx.set(ref,{from,to,ad,target,accepted,t:F.serverTimestamp()})
          }),'Davet kaldırıldı.'));
          card.append(row(small(find(v.game).ad+' · '+v.code),clock(v.t.toMillis()+600000)),row(dismiss))
        }
        card.append(actions);if(invite(v)||!v.accepted&&v.to===uid)dest.prepend(card);else dest.append(card);
      }
    }else dest.append(small(mode?'Sosyal bağlantı kapalı. Kullanıcı adını yalnız bu cihazdaki listene kaydedebilirsin.':'Üyelik denetleniyor…'));
    const k='kryze-contacts:'+uid;
    for(const ad of read(k,[])){
      const actions=row(small(ad+' · Cihazda'),btn('Sil',()=>{write(k,read(k,[]).filter(v=>v!==ad));directory()}));
      if(mode==='on')actions.append(btn('Seç',()=>{const field=content.querySelector('form input');field.value=ad;field.focus()}));
      dest.append(actions);
    }
  }
  function tournament(){
    const s=stats(user),rows=make('div','kboard',...places(20));
    content.append(make('div','kc-preview',make('span','kc-tag','HAFTALIK KUPA'),make('b','kc-title','Sayı sprinti'),
      small('İki tur, 24 dokunuş. En hızlı sürenle yarış.'),btn('Turnuvayı aç',()=>open(5),'ka')),
      row(heading('Haftalık XP'),clock(monday(s.week+1))),
      small('Her oynadığın dakika 5 puan, bitirdiğin görev de ödülü kadar puan getirir. Pazartesi 00.00’da sıfırlanır.'),rows);
    if(account.uid&&joined(account.uid)&&board?.some(v=>v.uid===user)){
      const b=btn('Sıralamadan ayrıl',()=>{if(confirm('Bu haftaki puanın sıralamadan silinsin mi?'))act(b,async()=>{await leave({...account,...auth()});await refresh(true)},'Sıralamadan ayrıldın.')});
      content.append(b);
    }
    content.append(heading('Bu haftaki oyunların'),small(format(total(s.weekly))+' · '+points(s).toLocaleString('tr-TR')+' puan · Bu cihazda'));
    for(const [id,t] of Object.entries(s.weekly).sort((a,b)=>b[1]-a[1]))if(find(id))content.append(row(find(id).ad,small(format(t))));
    refresh();
  }
  function eventText(){
    if(festival)return events[festival.kind];
    return source===true?'Şu an etkinlik yok.':source===null?'Etkinlikler denetleniyor…':'Canlı etkinlik bilgisi alınamadı.';
  }
  function announce(){
    live.replaceChildren();const game=find('honey');
    if(festival&&game){
      const sky=['Doğal','Kehribar','Aurora','Kızıl gece','Kiraz çiçeği','Prizma','Ay gölgesi'][festival.sky];
      const mutation=['Normal','Altın','Buzul','Kor','Çiçek','Gökkuşağı'][festival.mutation];
      live.append(make('b','','Honey Legends · '+eventText()),clock(ending),anchor(game,'Katıl'),make('span','kc-note',sky+' gökyüzü · '+mutation+' mutasyonu'));
    }
    if(view===3)open(3);
  }
  function calendar(){
    if(find('honey')){
      content.append(heading('Honey Legends · Kovan Festivali'),small(eventText()));
      if(festival)content.append(row(clock(ending),anchor(find('honey'),'Etkinliğe katıl')));
    }
    content.append(heading('Günün oyunları'),small('5 dakika oyna, 30 XP kazan. Gece yarısı sıradaki oyun açılır.'));
    for(let i=0;i<4;i++){
      const o=find(pickOf(day()+i));if(!o)continue;
      const line=make('div','kc-day',make('small','',i?date(midnight(day()+i)):'Bugün'),i?make('b','',o.ad):anchor(o,o.ad));
      content.append(line);
    }
    content.append(row(heading('Sayı sprinti'),clock(monday(week()+1))),btn('Kupaya git',()=>open(5),'ka'));
    content.append(heading('Etkinlik takvimi'),row('Yeni günlük görevler',small(date(midnight(day()+1))+' · 00.00')),
      row('Haftalık görev ve sıralama',small(date(monday(week()+1))+' · 00.00')),small('Türkiye saati'),heading('Güncelleme haberleri'));
    for(const o of list().sort((a,b)=>b.tarih.localeCompare(a.tarih)))content.append(make('div','kmission',row(anchor(o,o.ad),small(date(o.tarih+'T12:00:00+03:00'))),small(o.yeni)));
  }
  const fresh=v=>v.at>Date.now()-90000;
  function counts(){
    const totals=new Map();
    for(const v of activity||[])if(fresh(v))totals.set(v.game,(totals.get(v.game)||0)+1);
    for(const e of document.querySelectorAll('[data-kcount]')){
      e.hidden=!activity||!navigator.onLine;
      const t=e.hidden?'':(totals.get(e.dataset.kcount)||0)+' çevrim içi';
      e.title='Son 90 saniyede görünür durumdaki üyeler';if(e.textContent!==t)e.textContent=t;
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
    if(a.db&&!boardAt&&account.db===a.db)queueMicrotask(()=>refresh());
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
    if(a.uid===account.uid&&account.db===a.db){account=a;return}
    stops.forEach(f=>f());stops=[];watchStop?.();watchStop=null;
    if(panel.open)panel.close();
    account=a;user=a.uid||'konuk';sentAt=0;
    queueMicrotask(()=>refresh());setTimeout(()=>send(false).catch(()=>{}),6000);
    roster=activity=null;mode='';lastBeat=0;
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
      if(user===uid)directory();
    });
  }
  setInterval(()=>{
    if(document.hidden)return;
    if(currentDay!==day()){currentDay=day();board=null;boardAt=0;summary();refresh(true);if([1,2,3,5].includes(view))open(view)}
    if(festival&&Date.now()>=ending){festival=null;announce()}
    for(const t of document.querySelectorAll('#kulup [data-end],#kpanel [data-end],.ktoday [data-end]'))t.textContent=remaining(+t.dataset.end);
  },1000);
  setInterval(()=>{if(online()){notify();counts();pulse();if(view===0&&!content.querySelector('.kpeople :focus'))directory()}},10000);
  document.addEventListener('visibilitychange',()=>{if(online()){sync();summary();watch();pulse();refresh();send(false).catch(()=>{})}else{watchStop?.();watchStop=null}});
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
  addEventListener('pageshow',()=>{sync();summary();pulse();refresh();send(false).catch(()=>{})});
  summary();sync();
  return {sync,counts,announce,home};
}
