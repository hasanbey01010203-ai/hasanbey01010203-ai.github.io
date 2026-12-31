import {read,week} from './sezon.js?v=1';
export const roomGames=['milyarder','black-ridge','apex','honey','moto','ucak','abyssal','kripto-garaj'];
// Oda kurulabilen oyunlar. Davet listesi (roomGames) sunucu kurallarıyla aynı kalmalı; bunlar yalnız "Oda kur" düğmesinde görünür.
export const openGames=[...roomGames,'blood-mirror','ulke','son-ray'];
export const validCode=c=>/^([A-Z0-9]{5}|Y[A-Z0-9]{8})$/.test(c);
export const linkName=(v,u)=>v.from===u?v.target:v.ad;
export const pair=(v,u)=>v.from===u?v.to:v.from;
export function links({F,db,uid},next,error){
  const rows=[null,null];
  const stops=['from','to'].map((field,i)=>F.onSnapshot(F.query(F.collection(db,'clubLinks'),F.where(field,'==',uid)),
    {includeMetadataChanges:true},s=>{
      if(s.metadata.hasPendingWrites||s.metadata.fromCache)return;
      rows[i]=s.docs.map(d=>({...d.data(),id:d.id}));
      if(rows.every(Boolean))next(rows.flat());
    },error));
  return ()=>stops.forEach(f=>f());
}
export function beat({F,db,uid},game){
  return F.setDoc(F.doc(db,'clubLive',uid),{game,t:F.serverTimestamp()});
}
export function scoreRef({F,db,uid},w=week()){return F.doc(db,'league',String(w),'scores',uid)}
async function connect(uid){
  if(!window.KRYZE)await import('/ayar.js?v=apex4');
  const F=await import('./fb.js'),app=F.getApps()[0]||F.initializeApp(window.KRYZE.firebase),au=F.getAuth(app),db=F.getFirestore(app);
  if(/^(localhost|127\.)/.test(location.hostname)&&!window.KRYZE_FB&&new URLSearchParams(location.search).has('deneme')){
    window.KRYZE_FB=1;F.connectAuthEmulator(au,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8088);
  }
  await au.authStateReady();
  if(!uid||au.currentUser?.uid!==uid)throw Error('Hesabına tekrar giriş yap.');
  return {F,db,uid,au};
}
export async function gameSession(uid,id,active){
  const c=await connect(uid),{F,au}=c;
  let publishing=false,denied=false;
  function ping(){
    if(!denied&&!publishing&&active()&&navigator.onLine&&au.currentUser?.uid===uid&&read('kryze-visible:'+uid)){
      publishing=true;beat(c,id).catch(e=>{denied=e.code==='permission-denied'}).finally(()=>{publishing=false});
    }
  }
  setTimeout(ping,4000);setInterval(ping,40000);document.addEventListener('visibilitychange',ping);
  return {async point(w){
    if(au.currentUser?.uid!==uid||w!==week())throw Error();
    await F.updateDoc(scoreRef(c,w),{score:F.increment(1),t:F.serverTimestamp()});
  }};
}
// Bu menü ancak oyunun mevcut oda sunucusu bir kod döndürdükten sonra açılır.
export async function invite(box,code){
  if(!validCode(code))return;
  const url=new URL(location.pathname,location.origin);
  url.searchParams.set('oda',code);
  const status=document.createElement('p'),slot=document.createElement('div');
  status.textContent='Arkadaşlar aranıyor…';
  box.replaceChildren(status,slot);
  if(navigator.share){
    const b=document.createElement('button');b.textContent='Bağlantıyı paylaş';b.type='button';
    b.onclick=()=>navigator.share({title:'KRYZE • Odaya katıl',url:url.href}).catch(()=>{});box.prepend(b);
  }
  try{
    const uid=localStorage.getItem('kryze-uid');
    if(!uid)throw Error();
    const {F,db}=await connect(uid);
    const game=window.KRYZE.oyunlar.find(o=>new URL(o.url,location.href).pathname===location.pathname)?.id;
    if(!roomGames.includes(game))throw Error();
    const docs=(await Promise.all(['from','to'].map(f=>F.getDocs(F.query(F.collection(db,'clubLinks'),F.where(f,'==',uid)))))).flatMap(q=>q.docs).filter(d=>d.data().accepted);
    status.textContent=docs.length?'Davet göndermek için bir arkadaş seç.':'Oda bağlantısını arkadaşınla paylaş.';
    for(const d of docs){
      const b=document.createElement('button');b.type='button';b.textContent=linkName(d.data(),uid);
      b.onclick=async()=>{
        b.disabled=true;
        try{
          if(!navigator.onLine)throw Error();
          await F.updateDoc(d.ref,{game,code,host:uid,t:F.serverTimestamp()});
          status.textContent=b.textContent+' davet edildi · 10 dakika geçerli';
        }catch{b.disabled=false;status.textContent='Davet gönderilemedi. Kodu paylaşabilirsin.'}
      };slot.append(b);
    }
  }catch{status.textContent='Arkadaş listesine ulaşılamadı. Oda bağlantısını paylaşabilirsin.'}
}
