import {bundle,unpack,previous,replace} from './ilerleme.js?v=2'
import {count} from './ekonomi.js?v=2'

// Yükleme ve geri alma daima karşılaştırma + açık onaydan geçer.
export function transfer({key,store,state,active,apply,screen,btn,tip,row,full}){
 let pending,history=[],run=0
 const date=s=>s.updated?new Date(s.updated).toLocaleString('tr-TR',{dateStyle:'short',timeStyle:'short'}):'Yeni oyun'
 const details=s=>'Tur '+(s.wins+1)+' · '+count(s)+' işletme · '+s.qty+' satış · '+full(s.worth)+' servet'
 const info=(s,label)=>row('tower',label,'<b>'+date(s)+'</b><br>'+details(s)+'<br>Cüzdan '+full(s.money))
 const error=text=>{const b=document.getElementById('fileError');if(b){b.textContent=text;b.hidden=false;b.scrollIntoView({block:'nearest'})}}
 const message='<p id="fileError" role="alert" hidden></p>'
 const back=()=>btn('Vazgeç','saveMenu','','mini')
 function list(){
  run++;pending=null;history=previous(store,key)
  screen('backup',info(state(),'Bu cihaz')+
   '<div class="pair">'+btn('Yedeği indir','export','','mini')+btn('Dosya seç','import','','mini')+'</div>'+
   '<input hidden id="localFile" type="file" accept=".json,application/json">'+message+
   '<p>Başka cihazda devam etmek için yedeği indirip o cihazda Dosya seç düğmesini kullan. Yalnızca bu oyunun ilerlemesi taşınır.</p>'+
   (history.length?'<h3>Geri yüklenebilir kayıtlar</h3>':'')+
   history.map(({s,importUndo},i)=>row('flag',importUndo?'Değişiklikten önce':date(s),details(s),btn('İncele','previous',i))).join(''))
 }
 function compare(s){
  if(!s||!active())return
  pending=s
  screen('confirm',info(state(),'Açık oyun')+info(s,'Seçtiğin kayıt')+
   tip('flag','Kayıt değişecek','Seçilen ilerleme bu cihazdaki oyunun yerine geçecek. Şu anki durumunu geri yükleyebilmen için saklayacağız.')+message+
   back()+btn('Bu kaydı yükle','restore','','cta'))
 }
 function pick(){
  const input=document.getElementById('localFile')
  if(!input)return
  const id=++run
  input.value=''
  input.onchange=async()=>{
   const file=input.files?.[0];if(!file)return
   if(file.size>16384)return error('Bu dosya çok büyük.')
   try{
    const s=unpack(await file.text())
    if(id===run&&active()&&input.isConnected)compare(s)
   }catch{if(id===run)error('Geçerli bir Sıfırdan Milyarder yedeği seç. Açık oyun korundu.')}
  }
  input.click()
 }
 function download(){
  const a=document.createElement('a')
  const file={...state(),updated:Date.now()}
  a.href=URL.createObjectURL(new Blob([bundle(file)],{type:'application/json'}))
  a.download='Kryze-Milyarder-'+file.updated+'.json'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return (op,i)=>{
  if(!active())return
  if(op==='saveMenu')list()
  if(op==='export')download()
  if(op==='import')pick()
  if(op==='previous')compare(history[i]?.s)
  if(op==='restore'&&pending){
   const next=replace(store,key,{...state(),updated:Date.now()},pending)
   if(!next)return error('Yedek saklanamadı. Cihazda yer açıp yeniden dene.')
   pending=null;apply(next)
  }
 }
}
