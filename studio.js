export function studio({uid,library,detail,el,row,button,reset,external,openTitle,alive}){
 const db=new Promise((ok,no)=>{const r=indexedDB.open('KryzeStudio1',1);r.onupgradeneeded=()=>r.result.createObjectStore('drafts');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 async function access(value){
 const base=await db;return new Promise((ok,no)=>{const t=base.transaction('drafts',value?'readwrite':'readonly'),s=t.objectStore('drafts'),r=value?s.put(value,uid):s.get(uid);t.oncomplete=()=>ok(r.result);t.onabort=()=>no(t.error)})
 }
 const id=()=>crypto.randomUUID(),fileName=(f)=>'ktv-'+id()+'.'+f.name.split('.').pop().toLowerCase();
 const input=(p,label,type='text',val='')=>{const l=el(p,'label',label),n=el(l,'input');n.type=type;n.value=val;n.required=true;return n};
 function select(p,label,opts){const s=el(el(p,'label',label),'select');for(const [v,t] of opts)s.add(new Option(t,v));return s}
 function file(p,label,accept,optional=false){const n=input(p,label,'file');n.accept=accept;n.required=!optional;return n}
 const clean=s=>s.trim().slice(0,90);
 let draft=[],urls=[];
 function clear(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
 function material(list,exporting=false){
 const files={},put=f=>{if(typeof f==='string')return f;if(exporting){const name=fileName(f);files[name]=f;return name}
 const u=URL.createObjectURL(f);urls.push(u);return u};
 const titles=list.map(t=>({...t,cover:put(t.cover),episodes:t.episodes.map(e=>({...e,sources:e.sources.map(s=>({...s,src:put(s.src)})),subs:e.subs.map(s=>({...s,src:put(s.src)}))}))}));
 return {titles,files}
 }
 async function packageTV(){
 const latest=await fetch('/tv-studio.json',{cache:'no-store'});if(!latest.ok)throw Error('Güncel katalog alınamadı.');
 const live=await latest.json();
 for(const t of draft)if(JSON.stringify(live.find(x=>x.id===t.id))!==JSON.stringify(library.find(x=>x.id===t.id)))throw Error('Katalog değişti. Önce sayfayı yenile.');
 const {titles,files}=material(draft,true);
 const combined=[...titles,...live.filter(t=>!titles.some(x=>x.id===t.id))];
 if(!globalThis.fflate)await new Promise((ok,no)=>{const tag=el(document.head,'script');tag.onload=ok;tag.onerror=no;tag.src='/tv-zip.js'});
 const zip={},size=22*1024*1024;
 for(const [name,f] of Object.entries(files)){
 if(f.size<=size)zip[name]=new Uint8Array(await f.arrayBuffer());
 else{
 const parts=[];
 for(let off=0;off<f.size;off+=size){const part=name+'.'+parts.length+'.bin';zip[part]=new Uint8Array(await f.slice(off,off+size).arrayBuffer());parts.push(part)}
 for(const t of titles)for(const e of t.episodes)for(const s of e.sources)if(s.src===name)s.src=parts;
 }
 }
 zip['tv-studio.json']=new TextEncoder().encode(JSON.stringify(combined));
 if(Object.keys(zip).length>100)throw Error('Bu pakette 100’den fazla dosya var. Daha az bölüm seç.');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([fflate.zipSync(zip,{level:0})],{type:'application/zip'}));link.download='Kryze-TV.zip';
 if(alive())link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }
 async function show(){
 if(!alive())return;clear();reset('TV Stüdyosu');
 const p=el(detail,'div',null,'studio');el(p,'p','Taslaklar bu cihazda saklanır. GitHub’a yüklediğin dosyalar herkese açık olur.');
 const msg=el(p,'p');msg.role='status';
 try{draft=await access()||[]}catch{msg.textContent='Cihaz depolaması açılamadı.';return}
 if(!p.isConnected)return;
 const form=el(p,'form'),types=select(form,'Yapım',[['','Yeni yapım'],...[...draft,...library.filter(t=>!draft.some(x=>x.id===t.id))].map(t=>[t.id,t.title])]);
 const grid=el(form,'div',null,'stGrid'),name=input(grid,'Yapım adı'),kind=select(grid,'Kategori',['Anime','Dizi','Film'].map(s=>[s,s]));
 const cover=file(form,'Kapak görseli · JPG, PNG veya WebP','.jpg,.jpeg,.webp,.png');
 const nums=el(form,'div',null,'stGrid'),season=input(nums,'Sezon','number',1),nr=input(nums,'Bölüm','number',1);
 for(const n of [season,nr]){n.min=1;n.max=999}
 const title=input(form,'Bölüm adı'),video=file(form,'Video · MP4 veya WebM','.mp4,.webm');
 const meta=el(form,'div',null,'stGrid'),lang=input(meta,'Ses dili','text','Türkçe'),quality=select(meta,'Kalite',[144,360,480,720,1080,1440,2160].map(q=>[q,q+'p']));quality.value='1080';
 const sub=file(form,'Altyazı · VTT (isteğe bağlı)','.vtt',true),subLang=input(form,'Altyazı dili','text','Türkçe');subLang.required=false;
 const legal=input(form,'Yayın ve indirme iznim var.','checkbox');
 const status=el(form,'p');status.role='status';
 const submit=el(form,'button','Taslağa kaydet','action');
 const pick=()=>draft.find(x=>x.id===types.value)||library.find(x=>x.id===types.value);
 types.onchange=()=>{const t=pick();cover.required=!t;name.value=t?.title||'';kind.value=t?.kind||'Anime';nr.value=t?Math.max(0,...t.episodes.filter(e=>e.s===+season.value).map(e=>e.n))+1:1;title.value=''};
 const explain=el(p,'p','Yeni kalite veya dublaj eklemek için aynı yapım, sezon ve bölüm numarasını seç.');
 form.onsubmit=async ev=>{
 ev.preventDefault();submit.disabled=true;
 try{
 if(!clean(name.value)||!clean(title.value)||!clean(lang.value))throw Error('Ad ve ses dili alanlarını doldur.');
 const v=video.files[0],c=cover.files[0],a=sub.files[0];
 if(!/\.(mp4|webm)$/i.test(v.name)||!v.size)throw Error('MP4 veya WebM seç.');
 if(c&&(!/\.(jpe?g|png|webp)$/i.test(c.name)||c.size>5e6))throw Error('En fazla 5 MB kapak seç.');
 if(a&&(!/\.vtt$/i.test(a.name)||a.size>2e6||!(await a.text()).trim().startsWith('WEBVTT')||!clean(subLang.value)))throw Error('Geçerli VTT dosyası ve dil seç.');
 const t=structuredClone(pick()||{id:'studio-'+id(),episodes:[]});Object.assign(t,{title:clean(name.value),kind:kind.value,cover:c||t.cover});
 let e=t.episodes.find(x=>x.s===+season.value&&x.n===+nr.value);
 if(!e){e={id:id(),s:+season.value,n:+nr.value,sources:[],subs:[]};t.episodes.push(e)}
 e.title=clean(title.value);
 const label=clean(lang.value)+' · '+quality.value+'p';
 if(e.sources.some(x=>x.label===label)&&!confirm('Bu ses ve kalitenin üzerine yazılsın mı?'))return;
 e.sources=[...e.sources.filter(x=>x.label!==label),{label,src:v}];
 if(a)e.subs=[...e.subs.filter(x=>x.label!==clean(subLang.value)),{label:clean(subLang.value),src:a}];
 t.episodes.sort((a,b)=>a.s-b.s||a.n-b.n);
 if(!alive())return;
 await access([t,...draft.filter(x=>x.id!==t.id)]);await show()
 }catch(err){status.textContent=err.message||'Kayıt yapılamadı.'}finally{submit.disabled=false}
 };
 if(!draft.length)return;
 el(p,'h3','Cihazdaki taslaklar');
 for(const t of draft){
 const panel=el(p,'section');el(panel,'b',t.title);el(panel,'p',t.episodes.map(e=>e.s+'. sezon · '+e.n+'. '+e.title+' ('+e.sources.length+' sürüm)').join(' / '));
 const tools=row(panel);button(tools,'Önizle',()=>{clear();openTitle(material([t]).titles[0])});
 button(tools,'Bölüm ekle',()=>{types.value=t.id;types.onchange();types.focus()});
 button(tools,'Taslağı sil',async()=>{if(confirm('Bu cihazdaki taslak silinsin mi?')){await access(draft.filter(x=>x!==t));show()}});
 }
 const pack=button(p,'GitHub paketini indir',async()=>{pack.disabled=true;note.textContent='Hazırlanıyor…';try{await packageTV();note.textContent='ZIP’i aç. İçindeki dosyaları birlikte ana dizine yükle. ZIP dosyasını yükleme.'}catch(e){note.textContent=e.message||'Paket hazırlanamadı. Bağlantıyı ve boş alanı kontrol et.'}finally{pack.disabled=false}},'action');
 const note=el(p,'p','Yalnızca izinli içerikleri paylaş. Paket tüm yerel taslakları içerir.');
 external(p,'GitHub yükleme ekranı','https://github.com/hasanbey01010203-ai/hasanbey01010203-ai.github.io/upload/main')
 }
 return {show,clear}
}
