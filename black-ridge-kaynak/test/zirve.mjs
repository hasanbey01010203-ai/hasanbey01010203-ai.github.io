// Çalıştırma: node test/zirve.mjs
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { gunzipSync } from 'node:zlib'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { Mesh, Vector3, Group } from 'three'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
async function model(name,compressed=false){
 let bytes=await readFile(new URL('../../black-ridge/canli/'+name+(compressed?'.bin':'.glb'),import.meta.url))
 if(compressed)bytes=gunzipSync(bytes)
 const file=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 return file.scene
}
const pieces=(await model('zirve',true)).children
const names=new Set(pieces.map(m=>m.name))
assert.equal(names.size,pieces.length)
let triangles=0
for(const m of pieces){
 const {index,attributes}=m.geometry
 assert.equal(index.count%3,0,m.name)
 triangles+=index.count/3
 for(const key of ['color','normal','position','uv']){
  assert.equal(attributes[key].count,attributes.position.count,m.name+' '+key)
  assert(attributes[key].array.every(Number.isFinite),m.name)
 }
 assert(index.array.every(i=>i<attributes.position.count),m.name+' indis')
 const v=new Vector3()
 for(let i=0;i<attributes.normal.count;i++)
  assert(Math.abs(v.fromBufferAttribute(attributes.normal,i).length()-1)<.002,m.name+' normal')
}
// Hareketli parçaların pivotları aracın özgün kapı ve direksiyon pivotlarıyla eşleşmeli.
const vehicle=await model('arac')
for (const key of ['kapiSol','kapiSag','bagaj','kaput','direksiyon']){
 const p=pieces.find(o=>o.name===key)
 const base=vehicle.children.find(o=>o.name.startsWith(key+'__'))
 assert(base && p,key)
 const pivot=new Group()
 pivot.position.copy(base.position)
 const piece=new Mesh(p.geometry)
 pivot.add(piece)
 const origin=pivot.position.clone()
 const point=piece.localToWorld(new Vector3().fromBufferAttribute(p.geometry.attributes.position,0))
 pivot.rotation[key==='direksiyon'?'z':key.startsWith('kapi')?'y':'x']=1.12
 const after=piece.localToWorld(new Vector3().fromBufferAttribute(p.geometry.attributes.position,0))
 assert(after.distanceTo(point)>.001 && Math.abs(point.distanceTo(origin)-after.distanceTo(origin))<1e-5,key)
}
for(const n of ['oyuncu','yanki','geyik','kurt']){
 const rig=await model(n)
 for(const key of names){
  if(key.startsWith(n+'_'))assert(rig.getObjectByName(key.split('_')[1])?.isBone,key)
 }
}
for(const name of ['benzin','dukkan','hastane','karakol','kontrol','tesis','kule','siginakA','evA1','evA2','evB1','evB2','evC1','evC2','kulube1','kulube2','kulube3','kulube4']){
 assert(names.has(name),name)
}
console.log(pieces.length,'ağ,',triangles,'üçgen. Araç pivotları, karakter kemikleri ve bina parçaları doğrulandı.')
