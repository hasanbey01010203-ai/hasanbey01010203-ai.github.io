// Halkalardan kesit yüzeyleri. Çıktı, motorun ortak iskeletine bağlı tek bir ağdır.
// Konumlar bağ pozunda, metre cinsinden. Y yukarı, +Z yüz yönü, -X sağ el.
import { Kur, jest, K, T, V, cl, lp, sm, hex, kar } from './yap.mjs';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export { K,T,V,cl,lp,sm,hex,kar };
export const iki=[-1,1], tau=Math.PI*2;
const {sin,cos,abs,max,min}=Math;
export const renk=(a,b,t)=>kar(hex(a),hex(b),t);
export const derece=x=>x*Math.PI/180;
export const sagSol=(p,s)=>[p[0]*s,p[1],p[2]];
export const agir=(a,b,t)=>t<.001?a:t>.999?b:[a,b,t];
const nokta=v=>v.isVector3?v.clone():V(...v);
export const nok=(a,b,t)=>a.map((x,i)=>lp(x,b[i],t));
export const dal=(a,pts)=>new T.CatmullRomCurve3(pts.map(nokta)).getPoints(a).map(p=>p.toArray());
const Y=V(0,1,0), Z=V(0,0,1);
const dusuk = Number(process.env.KALITE || .62)<.45;
const daire = (x,n)=>Math.sign(x)*Math.pow(abs(x),n);
const c = x=>Array.isArray(x)?x:hex(x);
export class Atolye extends Kur {
  constructor(ad,a){
    const [boy,omuz,kalca,bacak,kol,g]=a.iskelet;
    super({J:jest({boy,omuz,kalca,bacak,kol}),g});
    Object.assign(this,{ad,a,g,az:dusuk});
    this.adet=(n,m=5)=>dusuk ? max(m,Math.round(n*.61)) : n;
    this.Y=this.J.bas[1];this.O=this.J.omuz[1];this.B=this.J.bel[1];this.H=this.J.kalca[1];
  }
  // Hesaplanan normaller aynı halkanın ilk ve son noktasında kesintisizdir.
  ag(p,ix,boya,kemik,par=0,uv=null,normal=null){
    const G=new T.BufferGeometry();
    G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);
    if(!normal)G.computeVertexNormals();
    const q={p,n:normal||Array.from(G.attributes.normal.array),c:[],si:[],sw:[],uv:uv||Array(p.length/3*2).fill(0),ix};
    const renkler=typeof boya==='function',agirlik=typeof kemik==='function';
    for(let i=0;i<p.length/3;i++){
      const B=renkler?boya(i):boya, r=c(B),k=agirlik?kemik(i):kemik;
      q.c.push(r[0]*255,r[1]*255,r[2]*255,typeof par==='function'?par(i):par);
      if(Array.isArray(k)){q.si.push(k[0],k[1],0,0);q.sw.push(1-k[2],k[2],0,0);}
      else{q.si.push(k,0,0,0);q.sw.push(1,0,0,0);}
    }
    this.P.push(q);return this;
  }
  // Bir sıra j, bir çevre örneği i. Yukarı uzanan kesitin ilk örneği +Z'de.
  kabuk(n,m,nokta,renk,kemik,kod=0,doku=null,kapat=true){
    const p=[],ix=[],uv=doku?[]:null;
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const a=tau*i/n,q=nokta(j,a,i);p.push(...q);
      if(uv)uv.push(...doku(q,j,a));
      if(j<m-1){
        const h=j*n+i,g=j*n+(i+1)%n;
        ix.push(h,g,h+n,g,g+n,h+n);
      }
    }
    if(kapat)for(let i=1;i<n-1;i++){
      let o=(m-1)*n;ix.push(0,i+1,i,o,o+i,o+i+1);
    }
    const fn=f=>typeof f==='function'?i=>f(Math.floor(i/n),tau*(i%n)/n,i%n):f;
    return this.ag(p,ix,fn(renk),fn(kemik),fn(kod),uv);
  }
  katman(k,r,q,par=0,n=20,degis=null){
    // satır: yükseklik, en, derinlik, x, z, köşe üssü
    return this.kabuk(this.adet(n,8),q.length,(j,a)=>{
      const [y,w,h=w,x=0,z=0,e=1]=q[j];
      const p=[x+daire(sin(a),e)*w,y,z+daire(cos(a),e)*h];
      return degis?degis(p,j,a):p;
    },r,k,par);
  }
  parca(k,r,G,o,par=0,don=null){
    if(don)G.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...don)));
    G.translate(...o);
    const p=Array.from(G.attributes.position.array),ix=G.index?Array.from(G.index.array):Array.from({length:p.length/3},(_,i)=>i);
    return this.ag(p,ix,r,k,par,null,Array.from(G.attributes.normal.array));
  }
  yum(k,r,o,b,par=0,don=null,n=12){
    const u=this.adet(n,6),g=new T.SphereGeometry(1,u,max(4,Math.ceil(u*.68))).scale(...b);
    return this.parca(k,r,g,o,par,don);
  }
  kup(k,r,o,b,par=0,don=null,e=.009){
    const G=(!e||dusuk)?new T.BoxGeometry(...b):new RoundedBoxGeometry(...b,1,e);
    return this.parca(k,r,G,o,par,don);
  }
  // Hareketli eksen boyunca kalınlığı değişen, bükülebilir kesitler.
  yol(k,r,P,w,par=0,n=10,yas=1,yon=null){
    let F=yon?nokta(yon):null;
    const L=P.map(nokta),R=[];
    for(let j=0;j<L.length;j++){
      const t=L[min(j+1,L.length-1)].clone().sub(L[max(0,j-1)]).normalize();
      if(!F||abs(F.dot(t))>.994) F=abs(t.dot(Z))>.91?Y.clone():Z.clone();
      F.addScaledVector(t,-t.dot(F)).normalize();
      const D=V().crossVectors(t,F).normalize();
      const b=typeof w==='function'?w(j/(L.length-1)):Array.isArray(w)?w[j]:w;
      R.push([D.multiplyScalar(b),F.clone().multiplyScalar(b*yas)]);
    }
    return this.kabuk(this.adet(n,5),P.length,(j,a)=>L[j].clone()
      .addScaledVector(R[j][0],sin(a)).addScaledVector(R[j][1],cos(a)).toArray(),r,k,par);
  }
  cubuk(k,r,a,b,w,par=0,n=9){return this.yol(k,r,[a,b],w,par,n);}
  cember(k,r,o,b,w,par=38,don=null,n=24){
    const G=new T.TorusGeometry(b,w,this.adet(6,4),this.adet(n,12));
    return this.parca(k,r,G,o,par,don);
  }
  // Kakma, kristal, yıldız veya kabartma için ön ve arka yüzden oluşan kapalı prizma.
  levha(k,r,o,pts,derin,par=0,don=null,tepe=.002){
    const Q=don?new T.Quaternion().setFromEuler(new T.Euler(...don)):null;
    const n=pts.length,p=[],ix=[],z=derin*.5;
    if(T.ShapeUtils.isClockWise(pts.map(([a,b])=>new T.Vector2(a,b))))pts=[...pts].reverse();
    const f=(x,y,h)=>{const v=V(x,y,h);if(Q)v.applyQuaternion(Q);p.push(v.x+o[0],v.y+o[1],v.z+o[2]);};
    for(const s of [1,-1]){
      let m=p.length/3;
      f(0,0,s*(z+tepe));for(const [x,y] of pts)f(x,y,s*z);
      for(let i=0;i<n;i++)ix.push(m,m+1+(s===1?i:(i+1)%n),m+1+(s===1?(i+1)%n:i));
    }
    let m=p.length/3;
    for(const [x,y] of pts){f(x,y,z);f(x,y,-z);}
    for(let i=0;i<n;i++){
      const a=m+2*i,b=m+2*((i+1)%n);
      ix.push(a,a+1,b,b,a+1,b+1);
    }
    return this.ag(p,ix,r,k,par);
  }
  kes(k,r,o,w,h,z=.012,par=41,don=null,n=4,ic=1){
    const pts=Array.from({length:n},(_,i)=>{
      const a=i*tau/n,t=i%2?ic:1;return [w*sin(a)*t,h*cos(a)*t];
    });
    this.levha(k,r,o,pts,z,par,don,z*.38);
  }
  // Kemer/sargı ve kenarındaki ışığı tutan iki dar pah
  kusak(k,r,y,w,h,u,par=0,z=0,eg=null,x=0,n=20){
    return this.katman(k,r,[[-.5,.94],[-.39,1],[.39,1],[.5,.95]].map(([a,t])=>[y+u*a,t*w,t*h,x,z]),par,n,eg);
  }
  tel(k,r,p,w,par=0,n=10){
    return this.yol(k,r,dal(this.adet(n,4),p),w,par,7);
  }
  // Yüz ve saç parçaları başın yerel ölçülerini kullanır
  bas(p){return [p[0]*this.g,this.Y+p[1]*this.g,.004+p[2]*this.g];}
  percem(pts,w,r0=this.a.sac,r1=this.a.uc,yas=.55,dir=null){
    const a=pts.map(p=>this.bas(p)),v=dir||[pts[1][0]*5,.19,pts[1][2]*5];
    const n=this.adet(9,6),P=dal(n,a);
    return this.yol(4,(j,t)=>renk(r0,r1,cl(.1+.87*(j/n)**1.75+.04*cos(4*t))),P,
      t=>w*this.g*(.69+.52*sin(Math.PI*t**.82))*(1-.92*t**2.4),2,9,yas,V(...v).normalize().toArray());
  }
  sallan(bag,yer,yon,boy,w,r,ek={}){
    this.zincir({bag,yer,yon,yan:[1,0,0],boy,n:5,agir:.62,hafif:1.23,sert:.165,
      w:typeof w==='function'?w:t=>w*(1-.2*t), r:t=>c(typeof r==='function'?r(t):r),...ek});
  }
  bitir(){
    for(const [i,m] of this.P.entries()){
      const n=m.p.length/3;
      for(const a of ['p','n','c','si','sw','uv'])if(!m[a].every(Number.isFinite))throw Error(this.ad+' bozuk '+a+' '+i);
      if(!m.ix.every(v=>v>=0&&v<n)||!m.si.every(v=>v>=0&&v<this.r.length))throw Error(this.ad+' iskelet '+i);
    }
    if(this.r.length>96)throw Error('kemik sınırı');
    return this;
  }
}
