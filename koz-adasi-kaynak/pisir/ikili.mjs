// Gök Çanı ve Vitray. Geniş kesitli bilezikler kolu, kılıç keskin ekseni izler.
import {iki,nok,sagSol} from './yontu.mjs';

export function ikili(d){
  const {metal,oz,koyu,ana,acik}=d.a;
  if (d.ad==='yanki'){
    for(const s of iki){
      const k=s<0?6:9, p=t=>sagSol(nok(d.J.dirsek,d.J.bilek,t),s);
      for(const t of [.27,.35,.83]){
        d.cubuk(k,metal,p(t-.033),p(t+.033),.078,42,14);
        d.cubuk(k,oz,p(t-.011),p(t+.011),.079,109,14);
      }
      const [x,y,z]=p(.58);
      for(const h of [.025,.046])d.cember(k,oz,[x,y,z-.061],h,.005,101);
      d.yum(k,koyu,[x,y,z-.051],[.05,.05,.01],27);
    }
  }
  if (d.ad!=='lal') return;
  const k=19, rot=[0,Math.PI/2,0];
  d.esya(k,()=>{
    d.cubuk(k,koyu,[0,-.165,0],[0,.144,0],.019,6);
    d.kes(k,oz,[0,-.156,0],.031,.054,.043,112);
    for (let i=-3;i<4;i++) d.kusak(k,metal,i*.034,.021,.021,.012,37);
    for(const s of iki)for(const j of [0,1]){
      d.kes(k,j?metal:ana,[0,.13,s*(j?.059:.073)],.032,j?.069:.088,.039,42,[0,Math.PI/2,-s*(j?.75:1.23)]);
    }
    // Açık ağız ve iki garnet yüzey, kesiş düzleminde uzar.
    const fil=[[.109,.006,.012],[.208,.02,.065],[.441,.016,.046],[.595,.009,.024],[.68,.001,.001]];
    const corps=fil.map(([y,x,z])=>[y,x,z,0,(y-.099)*.127]);
    d.katman(k,ana,corps,41,8);
    for(const s of iki){
      d.yol(k,s<0?oz:acik,corps.map(([y,,w,,z])=>[0,y,z+s*w]),[.006,.009,.008,.006,.001],s<0?91:55);
      d.kes(k,oz,[s*.022,.2,.013],.042,.071,.01,119,rot,8,.4);
    }
    d.kes(k,metal,[0,.121,0],.035,.052,.056,46);
  });
}
