// Haftanın dizilimi herkes için aynı. Sıralamada yalnızca en hızlı tamamlanan tur kalır.
export function cup(box,{account,week,monday,clock,small,row,make,heading,btn,back,login,msg}){
 const {uid,F,db,ad}=account,w=week(),ranking=db&&F.collection(db,'clubWeeks',String(w),'cup');
 const run=uid&&F.doc(db,'clubRuns',uid),mine=uid&&F.doc(ranking,uid);
 const label=n=>(n/1000).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' sn';
 const stage=make('div','kcup'),table=make('div','kboard');
 const key='kryze-training:'+w+':'+(uid||'konuk');
 const alive=()=>box.isConnected&&stage.isConnected&&box.closest('dialog')?.open;
 const exit=btn('XP sıralaması',back);
 box.append(row(heading('Haftalık kupa'),clock(monday(w+1))),stage,table,exit);
 const place=(d,i)=>row(make('b',d.id===uid?'kgold':'',i+'. '+d.get('ad')),small(label(d.get('ms'))));
 async function list(){
   table.replaceChildren(heading('En hızlı 20 oyuncu'));
   if(!ranking||!navigator.onLine){table.append(small('Çevrim dışı · Antrenman yapabilirsin.'));return}
   try{
     const [top,self]=await Promise.all([F.getDocs(F.query(ranking,F.orderBy('ms'),F.limit(20))),mine?F.getDoc(mine):null]);
     if(!alive())return;
     if(!top.size)table.append(small('İlk dereceyi sen kaydedebilirsin.'));
     top.docs.forEach((d,i)=>table.append(place(d,i+1)));
     if(self?.exists()){
       const b=btn('Derecemi sil',async()=>{
         if(!navigator.onLine||!confirm('Bu haftaki kupa derecen silinsin mi?'))return;
         b.disabled=true;try{await F.deleteDoc(mine);await list()}catch{b.disabled=false;msg('Silinemedi. Bağlantını kontrol et.')}
       });
       table.append(row(small('Derecen · '+label(self.get('ms'))),b));
     }
   }catch{table.append(small('Sıralama şu an alınamadı.'),btn('Tekrar dene',list))}
 }
 function intro(result=''){
   table.hidden=false;exit.hidden=false;
   const start=btn('Kupaya katıl',()=>play(true),'ka'),tryIt=btn('Antrenman',()=>play(false));
   stage.replaceChildren(make('span','kc-tag','İKİ TUR  /  60 SANİYE'),make('b','kc-title','Sayı sprinti'),
     make('p','','Önce 1’den 12’ye, sonra 12’den 1’e dokun. İkinci turda sayılar yer değiştirir. Yanlış dokunuşta hedef değişmez.'));
   if(result)stage.append(make('b','kc-result',result));
   if(!uid)stage.append(small('Kupa için giriş yap. Antrenman herkese açık.'));
   else stage.append(small('Katılınca adın ve en iyi süren herkese görünür. Süre sunucuda ölçülür, bağlantı gecikmesi dahildir.'));
   try{const t=+localStorage.getItem(key);if(t)stage.append(small('Antrenman rekorun · '+label(t)))}catch{}
   stage.append(row(uid?start:login(),tryIt));list()
 }
 function tiles(round){
   const numbers=Array.from({length:12},(_,i)=>i+1);
   let seed=(w*43+round*739+7)>>>0;
   for(let i=11;i;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[numbers[j],numbers[i]]=[numbers[i],numbers[j]]}
   return numbers
 }
 async function play(rank){
   if(w!==week()){back();return}
   if(rank&&(!navigator.onLine||!run))return msg('Kupa için bağlantını kontrol et.');
   msg('');exit.hidden=true;table.hidden=true;
   const target=make('b',''),watch=make('b',''),grid=make('div','kc-grid'),line=make('progress'),words=make('span','kc-tag','1. TUR');
   line.max=24;line.ariaLabel='Tamamlanan adımlar';target.setAttribute('aria-live','polite');
   stage.replaceChildren(small('Tur hazırlanıyor…'));
   if(rank)try{await F.setDoc(run,{start:F.serverTimestamp()})}catch{return intro('Tur açılamadı. Tekrar dene.')}
   if(!alive())return;
   let step=0,stopped=false,begin=performance.now(),timer;
   const elapsed=()=>performance.now()-begin;
   function end(t){if(stopped)return;stopped=true;clearInterval(timer);if(alive())intro(t)}
   function tick(){
     if(!alive()){clearInterval(timer);stopped=true;return}
     const left=60000-elapsed();
     if(left<=0)return end('Süre bitti · '+step+' / 24');
     watch.textContent=label(left)
   }
   const next=()=>step<12?step+1:24-step;
   const draw=()=>{target.textContent='Sıradaki · '+next();line.value=step};
   function setup(round){
     words.textContent=round===1?'1. TUR  /  ARTAN':'2. TUR  /  AZALAN';
     grid.replaceChildren(...tiles(round).map(n=>{
       const b=btn(''+n,()=>{
         if(stopped||elapsed()>=60000)return;
         if(n!==next()){b.classList.add('miss');setTimeout(()=>b.classList.remove('miss'),200);return}
         b.disabled=true;b.classList.add('hit');step++;
         if(step===24)return finish();
         if(step===12)setup(2);draw()
       });return b
     }));draw()
   }
   async function finish(){
     stopped=true;clearInterval(timer);
     const ms=Math.round(elapsed());
     if(!rank){
       try{localStorage.setItem(key,String(Math.min(ms,Number(localStorage.getItem(key))||ms)))}catch{}
       return intro('Antrenman · '+label(ms))
     }
     stage.replaceChildren(small('Derecen kontrol ediliyor…'));
     try{
       if(!navigator.onLine||week()!==w)throw Error();
       await F.updateDoc(run,{end:F.serverTimestamp()});
       const [time,best]=await F.runTransaction(db,async tx=>{
         const r=await tx.get(run),old=await tx.get(mine);
         const time=r.get('end').toMillis()-r.get('start').toMillis();
         const best=!old.exists()||time<old.get('ms');
         if(best)tx.set(mine,{ad,ms:time,t:F.serverTimestamp()});
         return [time,best]
       });
       if(alive())intro((best?'Yeni rekor · ':'Tur süren · ')+label(time));
     }catch{if(alive())intro('Derece kaydedilemedi. Bağlantını ve kalan süreyi kontrol et.')}
   }
   stage.replaceChildren(words,row(target,watch),line,grid,btn('Turu bırak',()=>end('Tur iptal edildi.')));
   setup(1);box.closest('dialog').scrollTop=0;timer=setInterval(tick,70);tick()
 }
 intro()
}
