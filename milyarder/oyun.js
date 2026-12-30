import {shops,assets,palette,billion,fresh,count,top,rank,raise,hire,unit,rate,passive,buy,credit,badges,collect,read,save} from './ekonomi.js'
import {world,clamp} from './sehir.js'
import {svg} from './ikon.js'
import {connect,contribution} from './ortak.js'

const $=id=>document.getElementById(id)
const cfg=window.KRYZE_C,mobile=cfg.cihaz==='mobil',multi=cfg.mod==='cok'
const uid=()=>window.KryzeSave.uid(),user=uid(),key='kryze-milyarder-v1:'+user
let store
try{store=window.localStorage}catch{}
const initial=read(store,key)
let s=initial.state,locked=false
const sheet=$('sheet'),content=$('content'),act=$('act'),track=$('track'),stick=$('stick'),canvas=$('sea')
let t=0,x=s.index*12-.72,z=2.667,yaw=.56,walking=false,snap=true,hero,room,company=0,points=0,roomCode='',lastSale=-10
let overview=false,dispatch=null,order=null,goalAction,readyAt=0,courierAt=0,rush=0,streak=0,menu='',lastTask='',lastButton='',oldIndex=0
let destination=null,drag=null,stickId=null,jx=0,jz=0,keys=new Set(),toastTimer,muted=false,audio
const format=new Intl.NumberFormat('tr-TR')
function money(n){
 for(const [a,b] of [[1e12,' T'],[1e9,' Mr'],[1e6,' Mn'],[1e4,' B']]){
  if(n>=a)return (Math.floor(n/(a===1e4?1e3:a)*100)/100+'').replace('.',',')+b+' ₺'
 }
 return format.format(n)+' ₺'
}
const full=n=>format.format(n)+' ₺'
const safe=n=>String(n).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const game=world(canvas,cfg.guc)
const at=()=>x< -34?11:z>5.34?-1:Math.abs(x+24)<4?10:Math.abs(x+12)<4?9:x>=-4&&x<=100&&Math.abs(x-12*Math.round(x/12))<4.42?Math.max(0,Math.round(x/12)):-1
function model(){
 if(hero)game.remove(hero)
 hero=game.actor(s.shirt,s.cap,s.ride)
}
function init(){
 shops.forEach(o=>game.plot(o.i,s.level[o.i],s.staff[o.i]))
 game.plot(9,company);game.plot(10,+s.assets[2]);game.plot(11,1);model()
}
init()
function sound(mode='tap'){
 if(muted)return
 try{
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume()
  const osc=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime
  const f={tap:390,sale:755,hit:1110,win:530,miss:190}[mode]
  osc.type=mode==='miss'?'triangle':'sine';osc.frequency.setValueAtTime(f,a);osc.frequency.exponentialRampToValueAtTime(mode==='miss'?82:f*(mode==='win'?3:1.43),a+.11)
  g.gain.setValueAtTime(.056,a);g.gain.exponentialRampToValueAtTime(.0001,a+(mode==='win'?.55:.235))
  osc.connect(g);g.connect(audio.destination);osc.start();osc.stop(a+.56)
 }catch{}
}
function toast(text){
 const el=$('toast');el.textContent=text;el.hidden=false;clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>el.hidden=true,2700)
}
function cash(n,tag='',fx='sale'){
 const amount=credit(s,n)
 const el=document.createElement('b'),[xx,yy]=game.project(x,2.11,z)
 el.className='gain';el.textContent=tag+'+'+money(amount)
 el.style.left=clamp(xx,innerWidth*.33,innerWidth*.67)+'px';el.style.top=clamp(yy,innerHeight*.33,innerHeight*.64)+'px'
 $('hud').append(el);setTimeout(()=>el.remove(),1240)
 sound(fx)
 if(fx==='hit'||fx==='win')game.burst(x,z,t)
}
function persist(){
 if(locked||uid()!==user)return
 s.updated=Date.now()
 $('issue').hidden=save(store,key,s)
}
function offline(){
 const secs=Math.min(7200,Math.floor((Date.now()-s.updated)/1000))
 if(s.updated&&secs>=60&&passive(s)>0){
  const v=credit(s,Math.floor(passive(s)*secs*.15))
  if(v)toast('Sen yokken ekibin '+money(v)+' kazandı!')
 }
 persist()
}
function release(){
 keys.clear();jx=jz=0;stickId=null;stick.firstElementChild.style.transform='';drag=null
}
function travel(i){
 if(dispatch)return toast('Önce teslimatı tamamla veya iptal et.')
 if(i===10&&!s.assets[2]||i===11&&!s.assets[4])return show('assets')
 if(i<0||i>11||!Number.isInteger(i))return
 close();release();game.reset();overview=false
 x=i<9?12*i-.72:[-12.72,-24.72,-51.72][i-9];z=2.667;yaw=.56;destination=null;snap=true
 if(i<9)s.index=i
 persist();hud()
}
function purchase(kind,i){
 if(locked||uid()!==user)return
 if(!buy(s,kind,i))return toast('Bakiye yetmiyor. Birkaç satış daha yap.')
 close()
 if(kind==='asset'){
  if([0,1,3].includes(i)){s.ride=i;model()}else travel(i===2?10:11)
  toast(assets[i].name+' artık senin!')
 }else{
  game.plot(i,s.level[i],s.staff[i])
  if(at()!==i)travel(i)
  toast(kind==='open'?i===0?'İlk müşteri hazır! Simit sat.':shops[i].name+' açıldı!':kind==='hire'?'Çalışan işe başladı! +'+money(rate(s,i))+'/sn':'Seviye '+s.level[i]+' · Satış başına '+money(unit(s,i)))
 }
 sound('win');game.burst(x,z,t);persist();hud()
}
const boost=()=>1+company*.1
const value=i=>Math.round(unit(s,i)*boost()*(rush>t?2:1))
const marker=()=>.5+.468*Math.sin(t*3.45)
const mid=()=>.5+.22*Math.sin(s.qty*2.691)
const width=()=>s.qty<5?.162:.118
function sell(i){
 if(t-lastSale<.39)return
 if(overview)game.reset()
 overview=false
 const good=Math.abs(marker()-mid())<=width()
 streak=good&&t-lastSale<4?streak+1:good?1:0
 lastSale=t;s.qty++;s.hits+=+good;s.chain=Math.max(s.chain,streak)
 if(room?.acik)points++
 const v=value(i)*(good?2:1)
 cash(v,good?'Tam isabet! ':'',good?'hit':'sale')
 if(streak===3||s.qty%20===0){
  rush=t+12;streak=0;toast('Vapur yanaştı! 12 saniye çift kazanç.')
 }
 if(s.qty===1&&!good)toast('Altın çizgiyi yakala, iki kat kazan!')
 persist()
}
function primary(){
 if(sheet.open||room?.pen?.open||locked)return
 const i=at()
 if(dispatch){destination={x:dispatch.x,z:dispatch.z};sound();return}
 if(i===11||i===10)return travel(top(s))
 if(i===9)return show('crew')
 if(i<0)return travel(top(s))
 if(s.level[i])sell(i)
 else if(i===count(s)&&s.money>=shops[i].cost)purchase('open',i)
 else travel(top(s))
 hud()
}
function task(){
 const n=count(s),i=top(s),next=shops[n],o=shops[i]
 if(dispatch)return ['Teslimat · '+Math.ceil(dispatch.end-t)+' sn',(dispatch.x>x?'Sağa':'Sola')+' git · '+Math.ceil(Math.hypot(x-dispatch.x,z-dispatch.z))+' m',1-(dispatch.end-t)/dispatch.total,'route']
 if(!n)return ['İlk işin','Simit arabanı aç',1,'open']
 if(!s.qty)return ['İlk kazanç','Müşteriye simit sat',.5,'sell']
 if(n===1&&s.qty<8&&!s.awards.includes(0))return ['İlk satış tamam','25 ₺ ödülünü al',1,'badges']
 if(!s.staff[0]&&n===1&&s.money<450)return ['Otomatik gelir','Çalışan al · '+money(hire(0)),s.money/hire(0),'shop']
 if(n===1&&s.level[0]===1&&s.money<450)return ['Satışını büyüt','Tezgâhı geliştir · 90 ₺',s.money/90,'shop']
 if(next)return [s.money>=next.cost?'Yeni işletme hazır':'Sıradaki işletme',next.name+' · '+money(next.cost),s.money/next.cost,'next']
 return [s.done?'Milyarder · Tur '+(s.wins+1):'Büyük hedef','Servetin '+money(s.worth),s.worth/billion,'stats']
}
function hint(){
 if(dispatch)return show('route')
 if(goalAction==='open'||goalAction==='sell'){
  if(at()!==0)travel(0)
  primary();return
 }
 if(goalAction==='next'){
  if(s.money>=shops[count(s)].cost)travel(count(s))
  else show('city')
  return
 }
 show(goalAction)
}
function hud(){
 const n=count(s),i=at(),can=i>=0&&i<9&&s.level[i]>0&&!dispatch
 if(i!==oldIndex){oldIndex=i;if(i>=0&&i<9&&i<=n)s.index=i;streak=0}
 const [step,mission,progress,action]=task()
 goalAction=action
 if(mission+step!==lastTask){lastTask=mission+step;$('step').textContent=step;$('mission').textContent=mission}
 $('progress').value=clamp(progress,0,1)
 const a=money(s.money),b='+'+money(passive(s))+'/sn'
 if($('money').textContent!==a)$('money').textContent=a
 if($('rate').textContent!==b)$('rate').textContent=b
 const text=dispatch?['flag','Durağa git',(dispatch.step+1)+' / 3']:can?[shops[i].icon,shops[i].product+' sat','+'+money(value(i))]:
  i===9?['crew','Ortaklık','']:i===n&&i<9&&s.money>=shops[i].cost?[shops[i].icon,i===0?'Tezgâhı aç':'İşletmeyi aç',money(shops[i].cost)]:
  ['shop',n?'İşletmeme dön':'Tezgâha git','']
 if(lastButton!==text.join()){
  lastButton=text.join()
  act.innerHTML=svg(text[0])+'<span>'+text[1]+'</span>'+(text[2]?'<strong>'+text[2]+'</strong>':'')+(mobile?'':'<kbd>E</kbd>')
 }
 track.hidden=!can
 if(can){
  track.querySelector('em').style.left=(mid()-width())*100+'%'
  track.querySelector('em').style.width=width()*200+'%'
 }
 const bonus=rush>t?'Vapur · 2× satış · '+Math.ceil(rush-t)+' sn':company?'Ortaklık · +%'+company*10:streak>0?'Seri '+streak+'/3':''
 $('special').hidden=!bonus;if($('special').textContent!==bonus)$('special').textContent=bonus
 $('dock').querySelector('[data-menu=badges]').classList.toggle('notify',badges.some((b,j)=>!s.awards.includes(j)&&b[1](s)>=b[2]))
 $('dock').querySelector('[data-menu=shop]').classList.toggle('notify',!!n&&(!s.staff[top(s)]&&s.money>=hire(top(s))||s.level[top(s)]<5&&s.money>=raise(s,top(s))))
 if(sheet.open)for(const el of content.querySelectorAll('[data-balance]'))el.textContent=money(s.money)
}
const buttons=[['city','city','Şehir','#75cdff'],['shop','shop','Dükkân','#66efac'],['work','box','İşler','#ffd05b'],['assets','car','Varlık','#ff9981'],['badges','award','Ödül','#ffcf56'],['crew','crew','Ortak','#c2afff']]
$('dock').innerHTML=buttons.map(([menu,icon,text,c])=>'<button data-menu="'+menu+'" style="--c:'+c+'">'+svg(icon)+text+'</button>').join('')
const titles={city:'Sahil caddesi',shop:'İşletmeni büyüt',work:'Ek işler',assets:'Varlıklarım',badges:'Başarımlar',crew:'Kıyı Ortaklık',stats:'Servetim',help:'Nasıl oynanır?',exit:'Oyundan ayrıl',route:'Teslimat',order:'Toplu sipariş',win:'Artık milyardersin!',again:'Yeni bir başlangıç',lock:'Başka sekmede açık'}
const icon=(name,color='')=>'<i style="background:'+color+'">'+svg(name)+'</i>'
const btn=(str,op,i='',cls='')=>'<button class="'+cls+'" data-op="'+op+'" data-index="'+i+'">'+str+'</button>'
const row=(img,text,desc,action='',extra='',color='')=>'<div class="item">'+icon(img,color)+'<span><b>'+text+'</b><small>'+desc+'</small>'+extra+'</span>'+action+'</div>'
const tip=(img,head,desc)=>'<div class="tip">'+icon(img)+'<span><b>'+head+'</b><small>'+desc+'</small></span></div>'
const stat=(k,v)=>'<div class="stats">'+k+'<b>'+v+'</b></div>'
const bar=(v,max)=>'<progress value="'+Math.min(max,v)+'" max="'+max+'"></progress>'
const balance=()=>stat('Cüzdan','<span data-balance>'+money(s.money)+'</span>')
const cta=(str,op,i)=>btn(str,op,i,'cta')
const go=(str,i)=>btn(str,'go',i,'owned')
const accessible=()=>at()>=0&&at()<9&&s.level[at()]?at():top(s)
function close(){if(sheet.open)sheet.close();menu='';order=null}
function show(name){
 if(locked&&name!=='lock')return
 if(name==='goal')return hint()
 if(name==='work'&&dispatch)name='route'
 if(dispatch&&['city','assets','shop','again'].includes(name))return toast('Teslimat sırasında İşler bölümüne bak.')
 const n=count(s),i=accessible(),o=shops[i]
 let html=''
 switch(name){
 case 'city':
  html=balance()+shops.map((q,j)=>row(q.icon,q.name,s.level[j]?'Sv. '+s.level[j]+' · '+money(unit(s,j))+' / satış':j===n?full(q.cost):'Önce '+shops[j-1].name+' aç',j<=n?go('Git',j):'',j===n?bar(s.money,q.cost):'',q.color)).join('')
  break
 case 'shop':
  html=n?balance()+tip(o.icon,o.name+' · Sv. '+s.level[i],o.story)+stat('Satış',money(unit(s,i)))+
   (s.staff[i]?stat('Çalışan',money(rate(s,i))+'/sn'):row('crew','Çalışan al','Her saniye +'+money(rate({...s,staff:s.staff.map((a,j)=>a||i===j)},i)),btn(money(hire(i)),'hire',i)))+
   (s.level[i]>=5?stat('İşletme','En iyi seviye'):row('up','Geliştir','Satışın '+money(unit({...s,level:s.level.map((v,j)=>v+(i===j))},i))+' olacak.',btn(money(raise(s,i)),'raise',i)))+
   (n<9?row(shops[n].icon,shops[n].name,'Sonraki durak · '+money(shops[n].cost),go('Git',n),bar(s.money,shops[n].cost)):'')+(i>0?btn('Binayı göster','view',i,'mini'):'')+cta('Satışa dön','go',i):tip('shop','50 ₺ ile başla','Simit arabasını açıp ilk müşterine satış yap.')+cta('Tezgâha git','go',0)
  break
 case 'badges':
  html=badges.map(([title,test,need,prize,desc],j)=>row('award',title,desc+' · '+format.format(Math.min(test(s),need))+' / '+format.format(need),s.awards.includes(j)?svg('check'):test(s)>=need?btn('Al '+money(prize),'collect',j):'<small>'+money(prize)+'</small>',bar(test(s),need),'#ea9730')).join('')
  break
 case 'work':
  html=!n?tip('flag','Önce simit arabanı aç','İlk dükkânınla birlikte iki çeşit ek iş açılır.')+cta('Tezgâha dön','go',0):
   row('box','Hızlı kurye','Üç paketi sırayla teslim et. Her durak için Durağa git düğmesine bas. Ödül '+money(payout(11)),btn('Başlat','deliver'))+
   row('bag','Toplu sipariş','Ürünleri doğru sırayla hazırla. Ödül '+money(payout(7)),btn('Hazırla','puzzle'))+
   tip('coin','Yolda altın topla','Her altın en iyi işletmene göre değer kazanır. Arabayla daha hızlı teslimat yapabilirsin.')
  break
 case 'route':
  if(!dispatch)return
  html=tip('flag','Durak '+(dispatch.step+1)+' / 3','Altın işarete yürü veya Durağa git düğmesine dokun. Süre işlemeye devam eder.')+cta('Rotaya devam et','close')+cta('İptal et','cancel')
  break
 case 'assets':
  html=balance()+assets.map(({i,name,icon,cost,desc})=>row(icon,name,desc,s.assets[i]?i===2||i===4?go('Git',i===2?10:11):btn(s.ride===i?'İn':'Bin','ride',i,'owned'):btn(money(cost),'asset',i))).join('')+
  stat('Kıyafet',btn(s.cap?'Şapkayı çıkar':'Şapkayı tak','cap'))+'<div class="colors">'+palette.map((c,j)=>'<button aria-label="Renk '+(j+1)+'" style="background:'+c+'" data-op="shirt" data-index="'+j+'">'+(s.shirt===j?svg('check'):'')+'</button>').join('')+'</div>'
  break
 case 'crew':
  html=tip('crew','Arkadaşlarınla şirket kur','Aynı odada en az iki kişi olunca şirketiniz kurulur. İlk bonus %10. Her 10 ortak satışta %10 daha kazanın. Üst sınır %50. Şirket oda oturumuna, işletmeler ve cüzdan sana ait.')
  if(multi){
   html+=stat('Ortaklık',room?.acik?room.kisiler.size?'+%'+company*10:'Ortak bekleniyor':'Bağlı değil')
   if(room?.acik)html+=stat('Sen',points+' satış')+Array.from(room.kisiler.values(),k=>stat(safe(k.ad),contribution(k)+' satış')).join('')+go('Merkeze git',9)
   html+=cta('Oda ve davetler','rooms')
  }else html+=cta('Çok oyunculuya geç','multi')
  break
 case 'stats':case 'win':
  html=tip('star','Seviye '+rank(s)+' · Tur '+(s.wins+1),'Servet, bugüne dek kazandığın toplam oyun parasıdır. Alışverişler sadece cüzdandan düşer.')+stat('Servet',full(s.worth))+bar(s.worth,billion)+
   '<p>Hedef 1.000.000.000 ₺</p>'+stat('Satış / En iyi seri',s.qty+' / '+s.chain)+stat('Teslimat / Sipariş',s.rides+' / '+s.deals)+stat('İşletme',n+' / 9')+
   (s.done&&s.wins<100?cta('Yeni tur · +%25 kazanç','again'):'')+cta('Devam et','close')
  break
 case 'again':
  html=tip('flag','Tur '+(s.wins+2),'Bu turdaki dükkânlar, ödüller, varlıklar ve para sıfırlanır. 50 ₺ ve toplam %'+(s.wins+1)*25+' satış bonusuyla yeniden başlarsın.')+cta('Mevcut turda kal','close')+cta('Onayla ve yeniden başla','restart')
  break
 case 'help':
  html=row('city','Sahilde dolaş',mobile?'Sol alttaki çubuğu sürükle veya gitmek istediğin yere dokun. Kamerayı çevirmek için ekranı sürükle.':'WASD veya yön tuşlarıyla yürü. Yere tıklayarak da gidebilirsin. Fareyi sürükle, tekerlekle yakınlaş.')+
  row('coin','Satış yap','Dükkânın önünde sarı düğmeye bas'+(mobile?'': ' veya E tuşunu kullan')+'. Çubuk altın bölgedeyken satarsan iki kat kazanırsın. Üç kez üst üste tuttur, vapuru çağır!')+
  row('up','1 milyar ₺ kazan','Dükkân menüsünden çalışan al. Şehirden sıradaki arsaya git. Üstteki hedefe basarak sıradaki adımı gör.')+
  tip('flag','Cihaz kaydı','İlerlemen bu tarayıcıda, '+(user==='konuk'?'misafir adına':'hesabına özel olarak')+' saklanır. Çalışanların çevrimdışıyken 2 saate kadar %15 verimle çalışır. KRYZE TL puanların harcanmaz.')+cta('Kamerayı düzelt','reset')
  break
 case 'exit':
  persist();html=tip('home','KRYZE’ye dönmek ister misin?',$('issue').hidden?'İlerlemen bu tarayıcıda kaydedildi.':'Kayıt başarısız oldu. Çıkarsan ilerlemen kaybolabilir.')+cta('Oynamaya devam et','close')+cta('Ana sayfaya dön','home')
  break
 case 'lock':html=tip('flag','Kayıt başka bir sekmede değişti','Çakışmayı önlemek için bu sekme duraklatıldı.')+cta('Güncel kaydı aç','reload');break
 default:return
 }
 panel(name,html)
}
function panel(name,html){
 menu=name;release();destination=null
 sheet.querySelector('h2').textContent=titles[name];sheet.querySelector('[data-close]').hidden=locked
 content.innerHTML=html;content.scrollTop=0
 if(!sheet.open)sheet.showModal()
}
const payout=k=>Math.round(unit(s,top(s))*k*boost())
function deliver(){
 if(t<courierAt)return toastWait(courierAt)
 if(!count(s)||dispatch)return
 close();travel(top(s))
 const direction=x>55?-1:1,total=25
 dispatch={x:x+direction*12,z:3.84,step:0,dir:direction,total,end:t+total,prize:payout(11)}
 toast('3 durak · Altın işarete doğru yürü!');sound();hud()
}
function endDelivery(success){
 if(!dispatch)return
 const data=dispatch
 dispatch=null;destination=null
 if(menu==='route')close()
 if(success){
  s.rides++;cash(data.prize,'','win');courierAt=t+18
  toast('Teslimat tamam! '+money(data.prize));persist()
 }else toast('Teslimat sona erdi. Yeniden deneyebilirsin.')
 hud()
}
function toastWait(at){close();toast('Yeni iş '+Math.ceil(at-t)+' saniye sonra hazır.')}
function puzzle(){
 if(t<readyAt)return toastWait(readyAt)
 if(!count(s)||order)return
 const countItems=5+(s.deals%3),total=12
 order={seq:Array.from({length:countItems},()=>Math.floor(Math.random()*3)),index:0,end:t+total,total,prize:payout(7)}
 const icons=['bagel','cup','burger']
 panel('order','<p>Soldan sağa sırayla ürünlere bas. '+money(order.prize)+' kazan.</p>'+bar(total,total).replace('<progress','<progress id="clock"')+'<div class="order">'+order.seq.map((j,k)=>'<i class="'+(k?'':'now')+'">'+svg(icons[j])+'</i>').join('')+'</div><div class="choice">'+icons.map((ic,j)=>btn(svg(ic)+(mobile?'':j+1),'pick',j)).join('')+'</div>')
}
function pickOrder(i){
 if(!order||menu!=='order')return
 if(order.end<t||i!==order.seq[order.index]){sound('miss');close();toast('Sipariş kaçtı. İşler menüsünden tekrar dene.');return}
 sound();const arr=content.querySelectorAll('.order i')
 arr[order.index++].className='ok'
 if(order.index===arr.length){
  s.deals++;readyAt=t+21;cash(order.prize,'','win');close();persist();toast('Sipariş hazır!');hud()
 }else arr[order.index].className='now'
}
function action(op,j){
 if(locked&&op!=='reload')return
 switch(op){
 case 'close':close();break
 case 'reload':location.reload();break
 case 'go':travel(j);break
 case 'raise':case 'hire':case 'asset':purchase(op,j);break
 case 'collect':{
  const award=collect(s,j);if(award){sound('win');close();game.burst(x,z,t);toast('Ödülün +'+money(award));persist();hud()}break
 }
 case 'ride':if(s.assets[j]&&[0,1,3].includes(j)){s.ride=s.ride===j?-1:j;close();model();persist()}break
 case 'shirt':case 'cap':if(op==='cap')s.cap=!s.cap;else if(palette[j])s.shirt=j;model();close();persist();break
 case 'deliver':deliver();break
 case 'cancel':close();endDelivery(false);break
 case 'puzzle':puzzle();break
 case 'pick':pickOrder(j);break
 case 'multi':{
  persist();const u=new URL(location.href);u.searchParams.set('mod','cok');location.assign(u);break
 }
 case 'rooms':close();if(room)room.pencere();else toast('Oda bağlantısı bekleniyor.');break
 case 'again':show('again');break
 case 'restart':
  if(s.done&&s.wins<100&&menu==='again'){
   const {cap,shirt,wins}=s
   s={...fresh(),cap,shirt,wins:wins+1};init();rush=readyAt=courierAt=streak=0;travel(0);toast('Yeni tur başladı!')
  }break
 case 'view':travel(j);game.overview();overview=true;toast('Yaklaşmak için kamerayı sıfırla veya satış yap.');break
 case 'reset':game.reset();close();break
 case 'home':persist();location.assign('/#oyunlar');break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.menu)show(b.dataset.menu)
 else if(b.dataset.op)action(b.dataset.op,+b.dataset.index)
 else if(b.hasAttribute('data-close'))close()
})
sheet.addEventListener('cancel',e=>{e.preventDefault();if(!locked)close()})
sheet.addEventListener('click',e=>{if(e.target===sheet&&!locked){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)close()}})
act.onclick=primary
$('mute').onclick=()=>{muted=!muted;$('mute').innerHTML=svg(muted?'mute':'sound');if(!muted)sound()}
function steer(e){
 const r=stick.getBoundingClientRect(),a=e.clientX-r.x-r.width/2,b=e.clientY-r.y-r.height/2,d=Math.max(r.width*.295,Math.hypot(a,b))
 jx=a/d;jz=b/d;stick.firstElementChild.style.transform='translate('+jx*r.width*.265+'px,'+jz*r.width*.265+'px)'
}
stick.hidden=!mobile
stick.onpointerdown=e=>{stickId=e.pointerId;stick.setPointerCapture(e.pointerId);steer(e)}
stick.onpointermove=e=>{if(e.pointerId===stickId)steer(e)}
stick.onlostpointercapture=e=>{if(e.pointerId===stickId){jx=jz=0;stickId=null;stick.firstElementChild.style.transform=''}}
canvas.onpointerdown=e=>{if(drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,d:0};canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.d+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY
 if(drag.d>6)game.rotate(dx,dy)
}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(drag.d<7){
  const i=at(),p=game.pick(e.clientX,e.clientY)
  if(!dispatch&&i>=0&&i<9&&Math.abs(e.clientX-innerWidth/2)<Math.min(210,innerWidth*.275)&&e.clientY>innerHeight*.28&&e.clientY<innerHeight*.537)primary()
  else if(p)destination={x:clamp(p.x,x< -34?-57:-28,x< -34?-45:102),z:clamp(p.z,2,x< -34?7:13)}
 }
 drag=null
}
canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>game.zoom(e.deltaY*.00095)
addEventListener('keydown',e=>{
 if(mobile||locked||room?.pen?.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(sheet.open){if(order&&!e.repeat&&/^[123]$/.test(e.key))pickOrder(+e.key-1);return}
 if(e.code==='Space'||e.code==='KeyE'){e.preventDefault();if(!e.repeat)primary();return}
 if(e.repeat)return
 const target={KeyM:'city',KeyB:'shop',KeyJ:'work',KeyV:'assets',KeyH:'help',Escape:'exit'}[e.code]
 if(target)show(target)
 else keys.add(e.code)
})
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',release)
function move(dt){
 const dx=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))+jx
 const dz=+(keys.has('KeyS')||keys.has('ArrowDown'))-(keys.has('KeyW')||keys.has('ArrowUp'))+jz
 let a=game.angle(),vx=dx*Math.cos(a)+dz*Math.sin(a),vz=dz*Math.cos(a)-dx*Math.sin(a)
 const maxSpeed=5.56*({0:1.6,1:2.3,3:3}[s.ride]||1)
 if(Math.abs(dx)+Math.abs(dz)>.1)destination=null
 if(destination){vx=destination.x-x;vz=destination.z-z;if(Math.hypot(vx,vz)<.13)destination=null}
 const dist=Math.hypot(vx,vz)
 walking=dist>.105&&!sheet.open&&!room?.pen?.open
 if(!walking)return
 if(overview){overview=false;game.reset()}
 const angle=Math.atan2(vx,vz)
 yaw+=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw))*(1-Math.exp(-dt*17))
 if(Math.abs(yaw)>Math.PI*2)yaw%=Math.PI*2
 const step=Math.min(destination?dist:1,maxSpeed*dt*(destination?1:Math.min(dist,1)))/dist
 x=clamp(x+vx*step,x< -34?-57:-28,x< -34?-45:102)
 z=clamp(z+vz*step,2,x< -34?7:13)
 for(const g of game.coins){
  if((!g.userData.after||g.userData.after<t)&&Math.hypot(x-g.position.x,z-g.position.z)<.849){
   g.userData.after=t+45;s.coins++;cash(Math.max(4,unit(s,top(s))*.336));persist()
  }
 }
 if(dispatch&&Math.hypot(dispatch.x-x,dispatch.z-z)<1.67){
  destination=null
  if(++dispatch.step===3)endDelivery(true)
  else{
   sound('hit');game.burst(x,z,t);dispatch.x+=dispatch.dir*12;dispatch.z=dispatch.step===1?5.54:3.32
   toast('Durak '+(dispatch.step+1)+' / 3');hud()
  }
 }
}
function team(){
 if(!room)return
 if(room.kod()!==roomCode){points=0;roomCode=room.kod()}
 const score=points+Array.from(room.kisiler.values()).reduce((n,k)=>n+contribution(k),0)
 const lvl=room.kisiler.size?Math.min(5,1+Math.floor(score/10)):0
 if(lvl!==company){company=lvl;game.plot(9,lvl);if(lvl)toast('Ortaklık Sv. '+lvl+' · +%'+lvl*10+' satış kazancı')}
}
let before=performance.now(),remainder=0,uiAt=0
function frame(now){
 requestAnimationFrame(frame)
 if(locked||document.hidden)return
 const elapsed=clamp((now-before)/1000,0,1);before=now
 const dt=Math.min(.105,elapsed)
 t+=elapsed;remainder+=elapsed
 if(remainder>=1){
  remainder-=1;s.seconds++;credit(s,passive(s))
  if(s.seconds%10===0)persist()
  team()
 }
 if(order){
  if(t>=order.end){close();sound('miss');toast('Süre doldu. İşler menüsünden tekrar dene.')}
  else $('clock').value=order.end-t
 }
 if(dispatch&&t>=dispatch.end)endDelivery(false)
 if(t-lastSale>4)streak=0
 if(s.worth>=billion&&!s.done&&!sheet.open&&!room?.pen?.open&&!dispatch){
  s.done=true;persist();show('win');sound('win');game.burst(x,z,t)
 }
 move(dt)
 const index=at(),act=clamp(1-(t-lastSale)*2.54,0,1)
 hero.root.position.set(x,0,z);hero.root.rotation.y=yaw;hero.pose(t,+walking,act)
 game.draw({x,z,t,dt,index,act,ride:s.ride,dispatch,snap});snap=false
 room?.kare(dt)
 if(t>uiAt){hud();uiAt=t+.103}
 if(!track.hidden)track.querySelector('b').style.left=marker()*100+'%'
}
function conflict(){
 locked=true;release();room?.cik();show('lock')
}
addEventListener('storage',e=>{
 if(uid()!==user){locked=true;location.replace('/#oyunlar')}
 else if(e.key===key||e.key===null)conflict()
})
addEventListener('pagehide',()=>{persist();room?.cik()})
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.addEventListener('visibilitychange',()=>{
 release()
 if(document.hidden)persist()
 else{
  if(uid()!==user){locked=true;location.replace('/#oyunlar');return}
  if(locked)return
  before=performance.now();offline()
 }
})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();persist();toast('Görüntü kesildi. Oyun yeniden yükleniyor…');setTimeout(()=>location.reload(),1600)})
offline();hud();$('hud').hidden=false;$('splash').hidden=true
if(initial.backup)toast('Son sağlam kayıt geri yüklendi.')
if(multi)connect(game,()=>({x,z,t,yaw,walking,shirt:s.shirt,cap:s.cap,ride:s.ride,points}),toast).then(r=>room=r).catch(e=>{console.warn(e);toast('Oda hizmetine ulaşılamadı. Tek başına devam edebilirsin.')})
requestAnimationFrame(frame)
