// Mevcut KRYZE oda servisini kullanır. Eşler birbirinin cüzdanına yazamaz.
export async function connect(game,me,notify){
 await import('/online.js?v=mily2')
 const limit=(n,l,h)=>Number.isFinite(n)?Math.max(l,Math.min(n,h)):l
 function remove(k){if(k.model)game.remove(k.model);k.model=null}
 const params=new URLSearchParams(location.search)
 const room=window.KryzeOnline.kur({
  oyun:'milyarder',ad:()=>window.KRYZE_C.ad||'Girişimci',yer:'left:var(--pad);top:calc(var(--top) + 82px)',
  sozler:['Merhaba!','Birlikte satış yapalım','Simitçideyim','Teslimata gidiyorum','Tebrikler!','Görüşürüz!'],
  durum:()=>{const {x,z,yaw,walking,shirt,cap,ride,points}=me();return [x,z,yaw,+walking,shirt,+cap,ride,points]},
  bilgi:k=>contribution(k)+' satış',
  ciz(k,dt){
   const a=k.s;if(a.length!==8)return
   const shirt=Math.trunc(limit(a[4],0,6)),ride=[0,1,3].includes(a[6])?a[6]:-1,cap=!!a[5]
   const x=limit(a[0],-58,102),z=limit(a[1],1.65,13.39),id=shirt+'-'+ride+cap
   if(!k.model||k.look!==id){
    remove(k);k.model=game.actor(shirt,cap,ride);k.look=id;k.model.root.position.set(x,0,z)
   }
   const g=k.model.root,n=Math.min(1,dt*10),u=me()
   const shift=Math.hypot(x-u.x,z-u.z)<.85?-.953:0
   g.position.x+=(x+shift-g.position.x)*n;g.position.z+=(z-g.position.z)*n
   g.rotation.y=limit(a[2],-10,10);k.model.pose(u.t,a[3]?1:0,0)
   g.visible=Math.hypot(g.position.x-u.x,g.position.z-u.z)<10
  },
  ekran:k=>{const g=k.model?.root;if(!g?.visible)return null
   const p=game.project(g.position.x,2.48,g.position.z)
   return p[0]>0&&p[0]<innerWidth&&p[1]>0&&p[1]<innerHeight?p:null
  },sil:remove
 })
 if(!params.get('oda')&&!params.has('kur')&&!params.has('katil')){
  try{await room.gir('',true)}catch{notify('Bağlantı kurulamadı. Oda menüsünden tekrar dene.')}
 }
 room.goster(true)
 return room
}
export const contribution=k=>Number.isFinite(k.s?.[7])?Math.trunc(Math.max(0,Math.min(k.s[7],10000))):0
