import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,credit,buy,read,save} from './ekonomi.js'
import {daily,advance,reward,normalize,bundle,unpack,previous,replace} from './ilerleme.js'
const memory=()=>{
 const data=new Map()
 return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
}
test('Eski tarayıcı kayıtları korunur ve aktarım yalnız oyun verilerini taşır',()=>{
 const old=fresh()
 buy(old,'open',0);credit(old,421)
 const encoded=bundle({...old,user:'hesap',secret:'gizli'})
 assert(!encoded.includes('hesap')&&!encoded.includes('gizli'))
 assert.deepEqual(normalize(old),unpack(encoded))
})
test('Hatalı veri ve ilerideki sürüm reddedilir',()=>{
 const s=fresh()
 for(const item of ['{','[]','x'.repeat(18000),'{}'])assert.throws(()=>unpack(item))
 for(const change of [{money:-1},{chain:1},{awards:[1,1]},{level:[]},{done:true},{v:2}])
  assert.throws(()=>unpack(JSON.stringify({format:'kryze-milyarder-1',state:{...s,...change}})))
})
test('Karşılaştırmadan sonra yüklenen oyun geri alınabilir, hata eski kaydı bozmaz',()=>{
 const db=memory(),s=fresh(),incoming=fresh()
 credit(s,50);save(db,'a',s);credit(incoming,3200)
 const closed={getItem:db.getItem,setItem(){throw Error('quota')}}
 assert.equal(replace(closed,'a',s,incoming),null)
 assert.equal(read(db,'a').state.money,100)
 const next=replace(db,'a',s,incoming)
 assert.equal(next.money,3250)
 assert.equal(read(db,'a').state.money,3250)
 const undo=previous(db,'a').find(v=>v.importUndo)
 assert.equal(undo.s.money,100)
 replace(db,'a',next,undo.s)
 assert.equal(read(db,'a').state.money,100)
})
test('Bekleme ve yenileme sırasında farklı ilerleme yedekleri korunur',()=>{
 const db=memory(),s=fresh()
 for(let i=0;i<5;i++){save(db,'a',s);credit(s,10)}
 for(let i=0;i<12;i++){s.seconds++;s.updated+=10;save(db,'a',s)}
 assert.deepEqual(previous(db,'a').map(v=>v.s.money),[90,80,70])
})
test('Her gün üç hedef, gece yarısında yenileme ve tek ödeme',()=>{
 const s=fresh(),ms=Date.parse('2026-12-31T20:59:59Z')
 const jobs=daily(s,ms),day=s.daily.day
 assert.equal(new Set(jobs.map(j=>j.event)).size,3)
 for(const j of jobs){
  assert.equal(reward(s,j.i,day,ms),0)
  for(let i=0;i<j.goal;i++)assert.equal(advance(s,j.event,ms),i===j.goal-1)
  assert.equal(reward(s,j.i,day,ms),j.amount)
  assert.equal(reward(unpack(bundle(s)),j.i,day,ms),0)
 }
 assert(daily(s,ms+1001).every(j=>!j.paid&&!j.value))
 assert(s.daily.day===day+1)
 assert.equal(reward(s,1,day,ms),0)
})
