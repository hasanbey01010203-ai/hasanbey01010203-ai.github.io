// Kayıt dosyası yalnızca bu oyunun yerel durumunu içerir. Kimlik ve site cüzdanı dışarı çıkmaz.
import { credit, fresh, top, unit, valid, save } from './ekonomi.js?v=2'

const format='kryze-milyarder-1'
const allowed=new Set([...Object.keys(fresh()),'daily','waitOrder','waitCourier'])
const timeOk=v=>Number.isSafeInteger(v)&&v>=0&&v<=8640000000000000
const goodDaily=d=>d&&Number.isSafeInteger(d.day)&&d.day>=0&&d.day<1000000&&
 Array.isArray(d.values)&&d.values.length===3&&d.values.every(v=>Number.isSafeInteger(v)&&v>=0&&v<=1000)&&
 Number.isInteger(d.paid)&&d.paid>=0&&d.paid<8
export function normalize(state){
 if(!valid(state))throw Error('Kayıt okunamadı. Geçerli bir Sıfırdan Milyarder dosyası seç.')
 const o=Object.fromEntries(Object.entries(state).filter(([k])=>allowed.has(k)))
 if(!timeOk(o.waitOrder))o.waitOrder=0
 if(!timeOk(o.waitCourier))o.waitCourier=0
 if(!goodDaily(o.daily))delete o.daily
 else o.daily={day:o.daily.day,values:[...o.daily.values],paid:o.daily.paid}
 return o
}
export const bundle=s=>JSON.stringify({format,state:normalize(s)})
export function unpack(raw){
 if(typeof raw!=='string'||raw.length>16384)throw Error('Dosya boyutu geçersiz.')
 let doc
 try{doc=JSON.parse(raw)}catch{throw Error('Kayıt dosyası bozuk.')}
 if(doc?.format!==format)throw Error('Bu dosya Sıfırdan Milyarder kaydı değil.')
 return normalize(doc.state)
}
export function previous(store,key){
 const found=[],seen=new Set()
 for(const end of ['.before','.1','.2','.3']){
  try{
   const s=normalize(JSON.parse(store.getItem(key+end)))
   const summary=[s.qty,s.worth,s.money,s.wins,s.seconds].join('-')
   if(!seen.has(summary)){found.push({s,importUndo:end==='.before'});seen.add(summary)}
  }catch{}
 }
 return found
}
export function replace(store,key,current,incoming,now=Date.now()){
 const next=normalize(incoming)
 next.updated=now
 // Değiştirme sırasında kopya korunamıyorsa etkin oyuna dokunma.
 try{
  const prev=JSON.stringify(normalize(current))
  store.setItem(key+'.before',prev)
  if(store.getItem(key+'.before')!==prev||!save(store,key,next))return null
  if(store.getItem(key)!==JSON.stringify(next))return null
 }catch{return null}
 return next
}
const jobs=[
 ['qty',8,3,'shop','8 satış yap'],
 ['hits',4,4,'star','4 altın vuruş yap'],
 ['coins',6,4,'coin','6 sokak altını topla'],
 ['rides',1,5,'box','Bir kurye rotası bitir'],
 ['deals',1,5,'bag','Bir toplu sipariş hazırla']
]
export function daily(s,now=Date.now()){
 // Türkiye saatiyle her gece yenilenir. Yerel saatin geri alınması görevleri yeniden açmaz.
 const day=Math.floor((now+10800000)/86400000)
 if(!goodDaily(s.daily)||s.daily.day<day)s.daily={day,values:[0,0,0],paid:0}
 const d=s.daily
 return [d.day%3,(d.day+1)%3,3+d.day%2].map((id,i)=>{
  const [event,goal,mult,icon,text]=jobs[id]
  return {event,goal,icon,text,i,amount:Math.max(18,unit(s,top(s)))*mult,value:d.values[i],paid:!!(d.paid&(1<<i))}
 })
}
export function advance(s,event,now){
 const job=daily(s,now).find(a=>a.event===event)
 if(!job||job.value>=job.goal)return false
 return ++s.daily.values[job.i]===job.goal
}
export function reward(s,i,day,now){
 if(!Number.isInteger(i))return 0
 const job=daily(s,now)[i]
 if(day!==s.daily.day||!job||job.paid||job.value<job.goal)return 0
 s.daily.paid|=1<<i
 return credit(s,job.amount)
}
