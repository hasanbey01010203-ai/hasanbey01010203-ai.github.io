import {mkdirSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {DOV} from './dov.mjs';
import {DUS} from './dus.mjs';

const kadro={...DOV,...DUS};
const secim=process.argv.slice(2);
const hedef=new URL('../oyun/public/dov/',import.meta.url);
mkdirSync(hedef,{recursive:true});
for(const ad of secim.length?secim:Object.keys(kadro)){
  if(!Object.hasOwn(kadro,ad))throw Error('Bilinmeyen model '+ad);
  const t=Date.now(),k=kadro[ad]().yaz();
  const g=gzipSync(k.veri,{level:9});
  writeFileSync(new URL(ad+(process.env.EK||'')+'.bin',hedef),g);
  console.log(ad.padEnd(9),'nokta',k.nv,'üçgen',k.ni/3,(g.length/1024).toFixed(0)+' KB',((Date.now()-t)/1000).toFixed(1)+' sn');
}
