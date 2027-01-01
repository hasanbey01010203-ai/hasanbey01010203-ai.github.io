// node test/model-kontrol.mjs [dov dizini] [önceki dov dizini]
// Hem üretilmiş dosyaları hem de dağıtılan kopyayı oyunla aynı sırada aç.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const dizin=process.argv[2] || fileURLToPath(new URL('../oyun/public/dov/',import.meta.url));
const eski=process.argv[3];
const adlar='bogac poyraz koz ayaz gumbur mercan hurda perde zerre sureyya yanki lal haydut korsan kukla bekci'.split(' ');
function ac(kok,ad) {
  const buf=gunzipSync(readFileSync(join(kok,ad+'.bin')));
  const s=buf.readUInt32LE()+4;
  return {b:buf.subarray(s),bas:JSON.parse(buf.toString('utf8',4,s))};
}
function kontrol(ad) {
  const {b,bas}=ac(dizin,ad);
  const {nv,ni,r,z,B,buyuk}=bas;
  assert.ok(nv>0 && ni>0 && ni%3===0);
  assert.ok(B.length===6 && B.every(Number.isFinite));
  assert.ok(r.length>=21 && r.length<=96 && r.every(p=>p.length===3 && p.every(Number.isFinite)));
  assert.ok(z.every(({bag,b,n,d})=>bag>=0 && bag<21 && b>=21 && b+n<=r.length && d>0));
  assert.equal(b.length,nv*28+ni*(buyuk?4:2),ad);
  const used=new Set();
  for(let i=0;i<nv;i++){
    let sum=0;
    for(let j=0;j<4;j++){
      const bone=b[16*nv+4*i+j],w=b[20*nv+4*i+j];
      assert.ok(bone<r.length);
      if(w)used.add(bone);
      sum+=w;
    }
    assert.ok(Math.abs(sum-255)<=2,ad+' ağırlık '+i+' = '+sum);
  }
  for(const k of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18])assert.ok(used.has(k),ad+' eklem '+k);
  for(let i=0;i<ni;i++)assert.ok((buyuk?b.readUInt32LE(nv*28+i*4):b.readUInt16LE(nv*28+i*2))<nv,ad);
  if(eski){
    const once=ac(eski,ad).bas;
    assert.deepEqual(r.slice(0,21),once.r.slice(0,21),ad+' bağ pozları');
    assert.equal(bas.g,once.g);
  }
  return bas;
}
let ust=0,alt=0;
for (const ad of adlar){
  const tam=kontrol(ad),dusuk=kontrol(ad+'_d');
  assert.deepEqual(tam.r,dusuk.r,ad);
  assert.deepEqual(tam.z,dusuk.z,ad);
  assert.ok(dusuk.ni<tam.ni,ad+' düşük ayrıntı');
  ust+=tam.ni/3;alt+=dusuk.ni/3;
}
console.log(adlar.length+' model, iki ayrıntı seviyesi. Toplam üçgen',ust,alt);
