// Haftalık sıralama. Her üyenin haftada tek kaydı olur; yorum kurallarıyla (ad, ban, 20 saniye) korunur ve yorumlarda gösterilmez.
import {read,write,week,monday} from './sezon.js?v=3';
const PRE='lig:';
const flag=u=>'kryze-lig:'+u;
export const joined=u=>Number.isSafeInteger(read(flag(u)));
function device(){
  let id=read('kryze-cihaz-no');
  if(typeof id!=='string'||!/^[a-z0-9]{4}$/.test(id)){id=Math.random().toString(36).slice(2,6).padEnd(4,'0');write('kryze-cihaz-no',id)}
  return id;
}
// Her cihazın payı ayrı durur: telefon ve bilgisayarda kazanılan puan toplanır.
function parts(y){
  try{return Object.fromEntries(Object.entries(JSON.parse(y)).filter(([k,n])=>/^[a-z0-9]{4}$/.test(k)&&Number.isSafeInteger(n)&&n>=0))}catch{return {}}
}
async function server(F,q){const s=await F.getDocs(q);if(s.metadata.fromCache)throw Error('Bağlantı yok');return s}
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
export async function top({F,db}){
  const w=week(),limit=5*(Date.now()-monday(w))/60000+1500,best=new Map();
  const q=await server(F,F.query(F.collection(db,'yorum'),F.where('oyun','==',PRE+w),F.limit(300)));
  for(const d of q.docs){
    const v=d.data(),p=sum(parts(v.y));
    if(p<=limit&&(!best.has(v.uid)||best.get(v.uid).p<p))best.set(v.uid,{uid:v.uid,ad:v.ad,vip:v.vip,p});
  }
  return [...best.values()].sort((a,b)=>b.p-a.p||a.ad.localeCompare(b.ad,'tr'));
}
const mine=async({F,db,uid})=>(await server(F,F.query(F.collection(db,'yorum'),F.where('uid','==',uid)))).docs.filter(d=>d.data().oyun.startsWith(PRE));
// ilk: "Sıralamaya katıl" düğmesi. Aksi halde yalnız katılmış üyenin puanı güncellenir.
export async function post(a,puan,ilk){
  const {F,db,uid,ad,vip}=a,w=week();
  if(!ilk&&!joined(uid))return false;
  const docs=await mine(a),now=docs.filter(d=>d.data().oyun===PRE+w);
  if(!ilk&&!now.length&&read(flag(uid))===w){write(flag(uid),null);return false} // başka cihazdan ayrılmış
  const p={};
  for(const d of now)for(const [k,n] of Object.entries(parts(d.data().y)))p[k]=Math.max(p[k]||0,n);
  const old=sum(p),id=device();p[id]=Math.max(p[id]||0,puan);
  if(now.length===1&&docs.length===1&&sum(p)===old){write(flag(uid),w);return false}
  const y=JSON.stringify(Object.fromEntries(Object.entries(p).sort((x,z)=>z[1]-x[1]).slice(0,20))),b=F.writeBatch(db);
  for(const d of docs)b.delete(d.ref);
  b.set(F.doc(F.collection(db,'yorum')),{uid,ad,vip,oyun:PRE+w,y,t:F.serverTimestamp()});
  b.update(F.doc(db,'kullanici',uid),{sy:F.serverTimestamp()});
  await b.commit();write(flag(uid),w);return true;
}
export async function leave(a){
  const b=a.F.writeBatch(a.db);for(const d of await mine(a))b.delete(d.ref);
  await b.commit();write(flag(a.uid),null);
}
