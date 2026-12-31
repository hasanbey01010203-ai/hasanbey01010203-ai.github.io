// Bütün değerler bu oyunun sanal lirası. Site bakiyesi ile bağlantı yoktur.
export const shops=[
 ['Simit arabası','SİMİT','Simit',50,18,'#e6383e','bagel','İlk satışını yap. Altın bölgede satarsan kazancın ikiye katlanır.'],
 ['Limonata büfesi','LİMON','Limonata',450,55,'#ffb71b','cup','Soğuk içecekler sat. Yeni bir teslimat rotası açıldı.'],
 ['Kahve evi','MOKA','Kahve',3400,245,'#147563','coffee','Özel siparişlerle kalabalık gruplara kahve hazırla.'],
 ['Mahalle marketi','MARKET','Sepet',24500,1250,'#3575df','basket','Kıyıdaki ilk marketin. Personel alıp kasayı çalışır tut.'],
 ['Burger restoranı','BUNS','Burger',175000,7200,'#fa553b','burger','Izgarayı kızdır, seri satışlarla öğle izdihamını yakala.'],
 ['Çikolata fabrikası','KAKAO','Çikolata',1250000,42000,'#a35ad1','box','Üretim bandını kur. Artık tüm sahile çikolata satıyorsun.'],
 ['Sahil oteli','MARİN','Konaklama',9000000,248000,'#119fb4','hotel','Odalarını doldur, sahil turizmine yön ver.'],
 ['Yazılım şirketi','BYTE','Yazılım',58000000,1440000,'#4956cd','chip','Dünyaya açıl. Yazılım lisansları sat ve ekibini büyüt.'],
 ['Gökdelen','ZİRVE','Sözleşme',350000000,7300000,'#20528a','tower','Son durak. Bir milyar liralık servet için büyük anlaşmalar yap.']
].map(([name,sign,product,cost,unit,color,icon,story],i)=>({name,sign,product,cost,unit,color,icon,story,i,x:i*12}))
export const assets=[
 ['Scooter',1600,'scooter','Sahilde 1,6 kat hızlı git.'],
 ['Spor araba',92000,'car','Kırmızı spor otomobilinle 2,3 kat hızlı git.'],
 ['Deniz manzaralı villa',780000,'house','Kıyıda özel bir ev ve tüm çalışanlara %15 gelir bonusu.'],
 ['Süper otomobil',6800000,'car','Gece moru gövde ve 3 kat sürüş hızı.'],
 ['Özel ada',95000000,'island','Yatınla adana git. Çalışan gelirlerin %35 artsın.']
].map(([name,cost,icon,desc],i)=>({name,cost,icon,desc,i}))
export const palette=['#078773','#3267ea','#ce3f50','#fe9527','#7d4fcd','#202642','#f9edcb']
export const billion=1e9
export const MAX=9e12
export const fresh=()=>({v:1,money:50,worth:50,level:shops.map(()=>0),staff:shops.map(()=>false),assets:assets.map(()=>false),ride:-1,shirt:0,cap:true,qty:0,hits:0,chain:0,rides:0,deals:0,coins:0,seconds:0,awards:[],wins:0,done:false,updated:0,index:0})
export const count=s=>s.level.filter(Boolean).length
export const top=s=>Math.max(0,count(s)-1)
export const rank=s=>1+Math.max(0,Math.floor(Math.log10(s.worth/50)*3))
export const raise=(s,i)=>Math.round(shops[i].unit*[0,5,10,17,26,0][s.level[i]])
export const hire=i=>shops[i].unit*4
export const unit=(s,i)=>s.level[i]?Math.round(shops[i].unit*(1+(s.level[i]-1)*.65)*(1+s.wins*.25)):0
export const rate=(s,i)=>s.staff[i]? Math.max(1,Math.round(unit(s,i)*(.38+.15*s.assets[2]+.35*s.assets[4]))):0
export const passive=s=>shops.reduce((sum,o)=>sum+rate(s,o.i),0)
export const price=(s,kind,i)=>{
 if(!Number.isInteger(i)||i<0)return null
 if(kind==='asset')return assets[i]&&!s.assets[i]?assets[i].cost:null
 if(!shops[i])return null
 if(kind==='open'&&i===count(s))return shops[i].cost
 if(kind==='raise'&&s.level[i]&&s.level[i]<5)return raise(s,i)
 if(kind==='hire'&&s.level[i]&&!s.staff[i])return hire(i)
 return null
}
export function buy(s,kind,i){
 const cost=price(s,kind,i)
 if(!Number.isSafeInteger(cost)||cost<1||s.money<cost)return false
 s.money-=cost
 if(kind==='hire')s.staff[i]=true
 else if(kind==='asset')s.assets[i]=true
 else s.level[i]++
 return true
}
export function credit(s,n){
 if(!Number.isFinite(n)||n<=0)return 0
 const value=Math.min(MAX-s.money,Math.floor(n))
 s.money+=value;s.worth=Math.min(MAX,s.worth+value)
 return value
}
export const badges=[
 ['İlk müşteri',s=>s.qty,1,25,'Satış yap'],
 ['Tam kıvam',s=>s.hits,5,180,'Altın bölgede sat'],
 ['Kendi patronun',s=>s.staff.filter(Boolean).length,1,95,'Çalışan al'],
 ['Sahil kuryesi',s=>s.rides,2,1200,'Teslimat yap'],
 ['Seri üretim',s=>s.deals,3,2200,'Toplu sipariş tamamla'],
 ['Koleksiyoncu',s=>s.coins,25,3500,'Sokaktan altın topla'],
 ['Sokaktan caddeye',count,4,9500,'İşletme aç'],
 ['Tam kapasite',s=>s.level.filter(v=>v===5).length,3,125000,'İşletmeyi 5. seviyeye getir'],
 ['Milyoner',s=>s.worth,1e6,85000,'Servet biriktir'],
 ['İş dünyasının yıldızı',s=>s.staff.filter(Boolean).length,8,12000000,'Çalışan al'],
 ['Kıyının sahibi',s=>s.assets.filter(Boolean).length,5,32000000,'Varlık edin'],
 ['Milyarder',s=>s.worth,billion,100000000,'Servet biriktir']
]
export function collect(s,i){
 const b=badges[i]
 if(!Number.isInteger(i)||!b||s.awards.includes(i)||b[1](s)<b[2])return 0
 s.awards.push(i);return credit(s,b[3])
}
export function valid(s){
 const int=n=>Number.isSafeInteger(n)&&n>=0&&n<=MAX
 const arr=(a,n,check)=>Array.isArray(a)&&a.length===n&&a.every(check)
 if(!s||s.v!==1||!['money','worth','shirt','qty','hits','chain','rides','deals','coins','seconds','wins','updated','index'].every(k=>int(s[k])))return false
 if(s.chain>s.hits||s.done&&s.worth<billion||s.money>s.worth||s.worth<50||s.shirt>=palette.length||s.index>=shops.length||s.hits>s.qty||s.wins>100||typeof s.cap!=='boolean'||typeof s.done!=='boolean')return false
 if(!arr(s.level,shops.length,(n,i)=>int(n)&&n<=5&&(!n||!i||s.level[i-1]>0)))return false
 if(!arr(s.staff,shops.length,(v,i)=>typeof v==='boolean'&&(!v||s.level[i]>0))||!arr(s.assets,assets.length,v=>typeof v==='boolean'))return false
 if(!Array.isArray(s.awards)||s.awards.length>badges.length||new Set(s.awards).size!==s.awards.length||!s.awards.every(i=>int(i)&&badges[i]))return false
 return (s.ride===-1||([0,1,3].includes(s.ride)&&s.assets[s.ride]))&&(s.level[0]>0||s.money>=50)
}
export function read(storage,key){
 for(const suffix of ['','.1','.2','.3']){
  try{const item=JSON.parse(storage.getItem(key+suffix));if(valid(item))return {state:item,backup:suffix!==''}}catch{}
 }
 return {state:fresh(),backup:false}
}
export function save(storage,key,s){
 if(!valid(s))return false
 try{
   const prev=storage.getItem(key)
   if(prev===JSON.stringify(s))return true
   // Tarih değişikliklerinin yakın geçmişteki farklı kayıtları silmesini önle.
   const sameProgress=(a,b)=>['money','worth','wins','ride','cap','shirt','qty','rides','deals','coins'].every(k=>a[k]===b[k])&&
    ['level','staff','assets','awards','daily'].every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]))
   let good=false
   try{good=valid(JSON.parse(prev))}catch{}
   if(good&&!sameProgress(JSON.parse(prev),s)){
    for(let n=2;n>0;n--){const a=storage.getItem(key+'.'+n);if(a)storage.setItem(key+'.'+(n+1),a)}
    storage.setItem(key+'.1',prev)
   }
   storage.setItem(key,JSON.stringify(s));return true
 }catch{return false}
}
