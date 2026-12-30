import assert from 'node:assert/strict'
import test from 'node:test'
import {fresh,valid,read,save,shops,buy,collect,passive,price,unit,billion,credit,assets,MAX} from './ekonomi.js'

test('50 lira ile ilk satış ve aynı ödülün ikinci kez alınamaması',()=>{
 const s=fresh()
 assert.equal(buy(s,'open',1),false)
 assert(buy(s,'open',0))
 assert(!buy(s,'open',0))
 assert(!buy(s,'hire',0))
 assert.equal(s.money,0)
 assert.equal(collect(s,0),0)
 s.qty++;credit(s,unit(s,0))
 assert.equal(s.money,18)
 assert.equal(collect(s,0),25)
 assert.equal(collect(s,0),0)
 assert.equal(s.money,43)
 assert(valid(s))
})
test('Yalnız normal satışla dokuz işletme ve milyarder hedefi',()=>{
 const s=fresh()
 const earn=n=>{
  while(s.money<n&&s.qty<1200){
   credit(s,unit(s,s.level.filter(Boolean).length-1))
   s.qty++
  }
  assert(s.money>=n)
 }
 for(const {i} of shops){
  for(const k of ['open','hire','raise','raise']){
   earn(price(s,k,i))
   assert(buy(s,k,i));assert(valid(s))
  }
  assert(!buy(s,'hire',i))
 }
 earn(billion-s.worth+s.money)
 assert(s.worth>=billion);assert(passive(s)>0)
 for(const a of assets){
  earn(a.cost)
  assert(buy(s,'asset',a.i));assert(!buy(s,'asset',a.i))
 }
 assert(valid(s))
})
test('Geçersiz tutarlar ve seviye sınırı',()=>{
 const s=fresh()
 for(const n of [-3,Infinity,NaN,'55',0])assert.equal(credit(s,n),0)
 for(const i of [-1,9,2.1,'0'])assert(!buy(s,'open',i))
 credit(s,MAX);assert.equal(s.money,MAX)
 assert(buy(s,'open',0));for(let n=0;n<4;n++)assert(buy(s,'raise',0))
 assert(!buy(s,'raise',0));assert(valid(s))
 assert(!valid({...s,money:-2}));assert(!valid({...s,staff:[true]}))
})
test('Üç yedek, bozuk kayıt kurtarma ve hesap ayrımı',()=>{
 const db=new Map(),storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)},s=fresh()
 for(let i=0;i<5;i++){credit(s,1);assert(save(storage,'a',s))}
 assert.equal(read(storage,'b').state.money,50)
 for(const k of ['a','a.1','a.2'])db.set(k,'{')
 const r=read(storage,'a');assert(r.backup);assert.equal(r.state.money,52)
 assert(!save(storage,'a',{...s,money:-1}))
 assert(!save({...storage,setItem(){throw Error('quota')}},'b',s))
})
