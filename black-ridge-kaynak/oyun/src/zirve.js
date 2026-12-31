// Zirve – rijit Blender parçaları, kapaklar, iskeletler ve yapı bağlantıları.
import * as T from 'three/webgpu'
import {vec3,uv,float,normalWorld,vertexColor,positionLocal,positionWorld,cameraPosition,normalize,dot,pow,saturate,mrt,smoothstep,mix} from 'three/tsl'
import {gur,yuzey} from './ortak.js'
import {hareketHiz,isikU} from './canlilik.js'

export async function zirveHazir(Y,kal){
 const parts=Y.zirve=new Map(),materials=new Map()
 // Bina dosyaları gibi sıkıştırılmış GLB. Sunucu zaten açmışsa tekrar açılmaz.
 const {scene}=await Y.say((async()=>{
  const res=await fetch(Y.kok+'canli/zirve.bin?v=1')
  if(!res.ok)throw Error('Zirve '+res.status)
  let data=await res.arrayBuffer()
  if(new DataView(data).getUint16(0)===0x1f8b){
   const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
   data=await new Response(stream).arrayBuffer()
  }
  return Y.g.parseAsync(data,Y.kok)
 })())
 scene.traverse(o=>{
  if(!o.isMesh)return
  const geo=o.geometry
  if(o.scale.x!==1||o.scale.y!==1||o.scale.z!==1)geo.scale(o.scale.x,o.scale.y,o.scale.z)
  geo.computeBoundingSphere()
  parts.set(o.name,geo)
 })
 Y.donat=(parent,key,style='dis',power=null)=>{
  const geo=parts.get(key)
  if(!geo||!parent)return
  let m=materials.get(style)
  if(!m){
   m=new T.MeshStandardNodeMaterial()
   const cabin=style==='kabin',moving=style!=='bina',person=style==='kisi'
   const p=positionLocal,v=p.xz.add(p.yx.mul(.767)),dir=normalize(cameraPosition.sub(positionWorld))
   const light=saturate(dot(normalWorld,vec3(.53,.67,-.52))).mul(.73).add(.27)
   const edge=pow(saturate(dot(normalWorld,dir).oneMinus()),3)
   const f=gur(v.mul(.85)),fine=gur(v.mul(8)),metal=uv().x
   const col=vertexColor().rgb
   let diffuse=pow(col,vec3(2.12)).mul(f.r.mul(.33).add(.76)).mul(fine.b.mul(.38).add(.82))
   const wear=smoothstep(.59,.78,f.a.mul(.67).add(fine.g.mul(.33))).mul(metal)
   diffuse=mix(diffuse,vec3(.109,.048,.022).mul(f.r.add(.4)),wear)
   const sky=cabin?float(.47):isikU.gok
   const wet=cabin||person?0:1
   const rough=float(.84).sub(metal.mul(.73)).add(fine.r.sub(.5).mul(.16)).add(wear.mul(.16)).clamp(.18,.99)
   const fill=diffuse.mul(light).mul(vec3(.033,.048,.069)).mul(sky)
   const rim=edge.mul(metal.mul(.016).add(.004)).mul(sky)
   const radiance=col.mul(uv().y).mul(power||float(1)).mul(.36)
   let lit=fill.add(vec3(.53,.74,1).mul(rim)).add(radiance)
   if(cabin)lit=lit.add(diffuse.mul(vec3(.055,.092,.082)).mul(power))
   yuzey(m,{renk:diffuse,puruz:rough,metal,n:normalWorld,karli:wet,gok:sky,emer:.27,statik:!moving,isik:lit})
   if(kal.taau&&moving)m.mrtNode=mrt({velocity:hareketHiz()})
   m.name='zirve-'+style;materials.set(style,m)
  }
  const node=new T.Mesh(geo,m)
  node.name='zirve-'+key;node.receiveShadow=true;node.castShadow=!['kabin','motor','direksiyon'].includes(key)
  parent.add(node)
  return node
 }
}
export function zirveArac(Y,D,power){
 for(const name of ['govde','kapiSol','kapiSag','bagaj','kaput'])Y.donat(D[name],name)
 for(const name of ['rack','motor','kabin'])Y.donat(D.govde,name,name==='kabin'?'kabin':'dis',power)
 Y.donat(D.direksiyon,'direksiyon','kabin',power)
}
export function zirveKisi(Y,s,who,uzak=false){
 for(const name of ['bas','gogus','burSol','burSag','bel','kolSol','kolSag']){
  if(who==='oyuncu'&&!uzak&&['bas','gogus','bel'].includes(name))continue
  Y.donat(s.k[name],who+'_'+name,'kisi')
 }
}
export function zirveYapi(Y,b,ad){
 const piece=Y.donat(b.g,ad,'bina')
 if(piece)b.zirve=piece
}
// Kullanılmayan iki ışık yalnızca başlangıç sahnesini aydınlatır.
export function geceRim(O){
 const [a,b]=O.G.nokta
 if(!O.menude)return
 const car=O.arac
 car.yerel(2.1,4.2,-2.55,a.position)
 a.color.setHex(0x9ac6ff);a.intensity=12.6
 car.yerel(-1.85,1.53,-2.97,b.position)
 b.color.setHex(0xff8353);b.intensity=4.8
}
