import * as T from './lib/three.module.min.js'
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js'
import {shops,palette} from './ekonomi.js'

export const PI=Math.PI, cream=0xfff3d6,gold=0xffb72b,navy=0x172945,wood=0x9a5338,leaf=0x399554,white=0xfffdf4,red=0xe63c32,glass=0x3591b1
export function group(p,x=0,y=0,z=0){
 const r=new T.Group();p.add(r);r.position.set(x,y,z);return r
}
const cache=new Map(),mat=new T.MeshLambertMaterial({vertexColors:true})
function mesh(p,key,geo,c,x,y,z,w,h,d){
 if(!Number.isFinite(x+y+z+w+h+d))throw Error(JSON.stringify([key,x,y,z,w,h,d]))
 if(!cache.has(key))cache.set(key,geo())
 const a=new T.Mesh(cache.get(key),mat);a.userData.tint=c;a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);return a
}
export function box(p,c,x,y,z,w,h,d,r=0){
 if(r)return mesh(p,[w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z,1,1,1)
 return mesh(p,'b',()=>new T.BoxGeometry(),c,x,y,z,w,h,d)
}
export const ball=(p,c,x,y,z,w,h=w,d=w,n=10)=>mesh(p,'s'+n,()=>new T.SphereGeometry(1,n,Math.floor(n*.66)),c,x,y,z,w,h,d)
export const cyl=(p,c,x,y,z,r,h,f=1,n=12)=>mesh(p,'c'+n+':'+f,()=>new T.CylinderGeometry(f,1,1,n),c,x,y,z,r,h,r)
export const ring=(p,c,x,y,z,r,t,n=22)=>mesh(p,'t'+[r,t,n],()=>new T.TorusGeometry(r,t,8,n),c,x,y,z,1,1,1)
export function rod(p,c,x,y,z,a,b,d,r){
 const v=new T.Vector3(a-x,b-y,d-z),o=cyl(p,c,(a+x)/2,(b+y)/2,(d+z)/2,r,v.length(),1,7)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o
}
// Collapse each rigid part into one indexed draw call, retaining the flat/smooth normals.
export function bake(root,cast=true){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),v=new T.Vector3(),m=new T.Matrix4(),normal=new T.Matrix3(),color=new T.Color(),objects=[]
 let n=0,l=0
 root.traverse(o=>{if(o.userData.tint!==undefined){objects.push(o);n+=o.geometry.attributes.position.count;l+=o.geometry.index?.count||o.geometry.attributes.position.count}})
 if(!n)return
 const pos=new Float32Array(n*3),norm=new Float32Array(n*3),col=new Float32Array(n*3),idx=n>65535?new Uint32Array(l):new Uint16Array(l)
 let offset=0,k=0
 for(const o of objects){
  const g=o.geometry,a=g.attributes;m.multiplyMatrices(inv,o.matrixWorld);normal.getNormalMatrix(m);color.set(o.userData.tint)
  for(let j=0;j<a.position.count;j++){
   const start=(offset+j)*3
   v.fromBufferAttribute(a.position,j).applyMatrix4(m).toArray(pos,start)
   v.fromBufferAttribute(a.normal,j).applyNormalMatrix(normal).toArray(norm,start);color.toArray(col,start)
  }
  for(let j=0;j<(g.index?.count||a.position.count);j++)idx[k++]=offset+(g.index?g.index.array[j]:j)
  offset+=a.position.count;o.removeFromParent()
 }
 const g=new T.BufferGeometry()
 for(const [name,data] of [['position',pos],['normal',norm],['color',col]])g.setAttribute(name,new T.BufferAttribute(data,3))
 g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere()
 const o=new T.Mesh(g,mat);o.userData.baked=true;o.castShadow=cast;o.receiveShadow=true;root.add(o);return o
}
export function clear(p){
 p.traverse(o=>{if(o.userData.baked)o.geometry.dispose();if(o.userData.sign){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}})
 p.removeFromParent()
}
export function label(p,text,x,y,z,w,h,bg,fg='#fffaf0'){
 const cv=document.createElement('canvas');cv.width=640;cv.height=Math.round(640*h/w)
 const ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height)
 ctx.font='1000 '+Math.round(cv.height*.89)+'px Arial,sans-serif';ctx.textBaseline='middle';ctx.textAlign='center'
 ctx.fillStyle=fg;ctx.lineWidth=3;ctx.strokeStyle=fg;ctx.strokeText(text,320,cv.height*.545,568);ctx.fillText(text,320,cv.height*.545,568)
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);o.userData.sign=true;p.add(o);return o
}
export function avatar(p,shirt=0,cap=true,skin=0xffba85,hair=0x402238){
 const root=group(p),body=group(root),head=group(body,0,1.57,0),c=palette[shirt],arms=[],legs=[]
 box(head,skin,0,0,0,.79,.73,.71,.18)
 for(const i of [-1,1]){
  ball(head,skin,i*.39,-.03,0,.09,.116,.09)
  box(head,navy,i*.175,.002,.355,.072,.119,.024,.012)
  ball(head,white,i*.175+.012,.034,.372,.019)
  box(head,hair,i*.17,.113,.352,.14,.035,.025,.01).rotation.z=.10*i
  ball(head,0xff8969,i*.256,-.083,.344,.065,.03,.014)
  box(head,hair,i*.364,.118,-.065,.11,.31,.54,.05)
  const leg=group(root,i*.159,.68,0);legs.push(leg)
  box(leg,0x243454,0,-.258,0,.284,.51,.32,.05)
  box(leg,white,0,-.565,.05,.306,.206,.455,.06)
  box(leg,c,0,-.525,.12,.322,.054,.12)
  bake(leg,false)
  const arm=group(body,i*.434,1.145,0);arms.push(arm);arm.rotation.z=i*.095
  box(arm,c,0,-.17,0,.26,.455,.44,.087)
  box(arm,cream,0,-.36,0,.27,.106,.433,.036)
  box(arm,skin,0,-.501,0,.226,.238,.3,.07);bake(arm,false)
 }
 for(let j=-2;j<3;j++)ball(head,0x772e32,j*.038,-.155+j*j*.008,.359,.027,.022,.012,6)
 box(head,hair,0,.1,-.237,.81,.5,.35,.13)
 box(head,hair,0,.316,0,.876,.29,.772,.13)
 for(let j=-2;j<=2;j++)ball(head,hair,j*.16,.294+.044*Math.cos(j*2),.303,.132,.138,.112).rotation.z=-.43
 if(cap){
  ball(head,c,0,.39,0,.481,.301,.456,16)
  box(head,c,0,.38,-.38,.775,.09,.629,.044)
  box(head,navy,0,.379,.443,.439,.123,.048,.022)
  box(head,gold,.153,.38,.473,.092,.128,.026)
  cyl(head,gold,0,.69,0,.066,.046)
 }
 bake(head,false)
 box(body,c,0,.9,0,.667,.656,.483,.125)
 box(body,cream,0,.926,.244,.24,.54,.024)
 box(body,navy,0,.635,0,.639,.121,.44,.03)
 box(body,gold,0,.637,.235,.14,.093,.05)
 ball(body,c,0,1.135,-.12,.413,.146,.364)
 for(const i of [-1,1])rod(body,white,.11*i,1.192,.26,.16*i,1.025,.26,.016)
 box(body,gold,.235,1.042,.235,.095,.088,.026).rotation.z=.79
 bake(body,false)
 return {root,pose(t,motion,act=0,sit=false){
  const pace=Math.sin(t*11)*motion
  body.position.y=.02*Math.sin(3.3*t)+.08*Math.abs(pace)+act*.15
  head.rotation.y=.096*Math.sin(t*1.5)
  head.rotation.x=.045*Math.sin(t*3)-act*.17
  arms.forEach((arm,i)=>{arm.rotation.x=sit?-1.13:pace*(i?1:-1)*.74-act*(i?2.4:.64);legs[i].rotation.x=sit?-1.27:pace*(i?-1:1)*.67})
 }}
}
function awning(p,w,h,y,z,c){
 const n=13
 for(let j=0;j<n;j++){
  const x=(j-6)*w/n,col=j%2?cream:c
  box(p,col,x,y,z,w/n+.006,.12,h).rotation.x=.285
  box(p,col,x,y-h*.14-.095,z+h*.472,w/n,.22,.11)
  ball(p,col,x,y-h*.14-.177,z+h*.472,w/n*.5,.131,.058)
 }
}
function simit(p,x,y,z,r,logo=false){
 const g=group(p,x,y,z);if(!logo)g.rotation.x=PI*.5
 ring(g,0xd96b1b,0,0,0,r,r*.41,logo?36:16)
 for(let j=0;j<(logo?62:8);j++){
  const a=j*2.4,rad=r*(1+.22*Math.sin(j*3.8))
  ball(g,0xffda87,Math.sin(a)*rad,Math.cos(a)*rad,r*(.33+.06*Math.cos(j*7.6)),r*.085,r*.038,r*.04,6).rotation.z=j
 }
}
function cart(p,lv){
 const c=red
 for(const x of [-1.41,1.41]){
  cyl(p,navy,x,.46,.53,.463,.151,1,24).rotation.x=PI/2
  ring(p,cream,x,.46,.615,.373,.034)
  cyl(p,gold,x,.46,.637,.119,.08).rotation.x=PI/2
  for(let n=0;n<8;n++)box(p,gold,x,.46,.624,.026,.723,.019).rotation.z=n*PI/8
  for(const z of [-.55,.55]){cyl(p,wood,x,1.86,z,.063,1.986);cyl(p,gold,x,1.972,z,.073,.104)}
 }
 box(p,c,0,.935,0,3.49,.665,1.313,.085)
 for(const y of [.645,1.169,2.108])box(p,gold,0,y,0,3.526,.068,1.346)
 box(p,wood,0,1.239,0,3.755,.119,1.53,.052)
 box(p,0xffcd81,0,1.326,0,2.789,.083,1.26)
 box(p,0xb32d23,0,1.756,-.539,2.82,.861,.048)
 for(let j=-2;j<=2;j++)for(let k=0;k<3;k++)simit(p,j*.512,1.442+k*.146,.336,.178)
 box(p,wood,0,2.055,0,3.139,.063,1.232)
 for(let j=-3;j<=3;j++)simit(p,j*.396,2.147,.213,.142)
 box(p,0x8e2726,0,2.76,0,3.353,.135,1.655)
 for(const i of [-1,1]){const g=group(p,0,0,0);g.rotation.y=i<0?PI:0;awning(g,4.052,1.263,2.813,.572,c)}
 box(p,c,0,2.349,1.213,2.394,.577,.115,.052)
 box(p,gold,0,2.349,1.286,2.331,.54,.04)
 label(p,'SİMİT',0,2.349,1.312,2.259,.468,'#c7282c')
 simit(p,0,3.415,0,.476,true)
 for(const i of [-1,1]){
  rod(p,gold,i*.89,3.498,0,i*1.13,3.633,0,.047)
  rod(p,gold,i*.871,3.275,0,i*1.208,3.269,0,.047)
 }
 for(let k=0;k<5;k++)box(p,k<lv?gold:0x9f2424,(k-2)*.295,.905,.664,.169,.169,.03).rotation.z=PI/4
 if(lv>1){
  cyl(p,gold,-1.94,1.455,.14,.26,.662);cyl(p,red,-1.94,1.815,.14,.28,.063)
  for(let j=0;j<lv;j++)cyl(p,cream,1.72,1.32+j*.072,.28,.11,.2,1.29)
 }
}
export function plant(p,x,z){
 cyl(p,0xc95e3c,x,.255,z,.255,.51,1.37);cyl(p,0xf49860,x,.488,z,.374,.11)
 for(let j=0;j<9;j++){
  const a=j*2.4;ball(p,j%2?leaf:0x8dce37,x+.22*Math.cos(a),.62,z+.22*Math.sin(a),.114,.371,.109).rotation.z=Math.cos(a)
  if(j%2)ball(p,j===3?red:gold,x+.19*Math.cos(a),.883,z+.22*Math.sin(a),.106)
 }
}
export function tree(p,x,z,h=1){
 const g=group(p,x,0,z);g.scale.setScalar(h)
 cyl(g,wood,0,1.156,0,.177,2.312,.64,7)
 for(let i=-1;i<=1;i++){
  rod(g,wood,0,1.28,0,i*.67,2.24,0,.079)
  ball(g,i===0?0x77c643:i<0?0x44ad55:0x61ba47,i*.609,2.98-Math.abs(i)*.55,.22*i,.982,1.19,1.035,8)
 }
 ball(g,0x93d341,.42,3.198,.368,.696,.886,.771,8)
}
function icon(p,i,c){
 if(i===1){
  ball(p,gold,0,0,0,.815,.815,.5)
  cyl(p,cream,0,0,.334,.732,.072,1,32).rotation.x=PI/2
  cyl(p,0xffcc20,0,0,.382,.649,.04,1,32).rotation.x=PI/2
  for(let j=0;j<4;j++)box(p,cream,0,0,.405,.036,1.315,.03).rotation.z=j*PI/4
  ball(p,leaf,.498,.727,0,.493,.228,.179).rotation.z=.485
 }else if(i===2){
  ring(p,cream,.634,.056,0,.328,.11);cyl(p,cream,0,0,0,.524,1.135,1.352,24)
  cyl(p,0x632c1e,0,.563,0,.65,.055,1,24);cyl(p,c,0,0,0,.627,.414,1.1,24)
 }else if(i===4){
  for(const [j,col] of [gold,wood,leaf,red,0xf79c2b].entries())cyl(p,col,0,j*.169-.441,0,.882,.18,1,20)
  ball(p,0xffad3e,0,.304,0,.903,.443,.903,18)
 }else{
  box(p,gold,0,.01,0,1,1,.466,.12).rotation.z=.785
  box(p,cream,0,.01,.18,.674,.674,.237,.078).rotation.z=.785
 }
}
export function building(p,i,lv,staff){
 if(i===0)cart(p,lv)
 else{
  const c=shops[i]?.color||[0x127583,0xb65239,0x1979b1][i-9],w=i===1?4.1:i===2?5.2:7.06
  const floors=[0,0,1,1,1,2,4,6,10,1,1,2][i]+(i>=2?Math.floor(lv/2):0),h=3.754+floors*1.835
  p.userData.height=h+(i===8?5:2)
  box(p,cream,0,h/2,-1.321,w,h,4.22,.089)
  box(p,c,0,1.401,-1.327,w+.142,2.766,4.25)
  for(const j of [-1,1]){
   box(p,navy,j*w*.315,1.351,.865,w*.302,2.162,.132)
   box(p,glass,j*w*.315,1.409,.949,w*.27,1.872,.06)
   box(p,0x80d8de,j*w*.315,1.79,.987,w*.267,.87,.03)
   box(p,cream,j*w*.315,1.41,1.024,.066,1.95,.081)
  }
  box(p,navy,0,1.137,.892,1.27,2.274,.211)
  box(p,glass,0,1.13,1.003,1.102,2.03,.062);box(p,gold,.409,1.066,1.079,.061,.406,.083)
  for(let l=0;l<floors;l++){
   const y=4.647+l*1.835
   box(p,c,0,y+.862,-1.3,w+.333,.165,4.604)
   for(let j=-1;j<=1;j++)box(p,l%3?glass:0x54b1ca,j*w*.312,y,.81,w*.255,1.376,.105)
   for(let j of [-1,1])box(p,glass,j*w*.5,y,-1.28,.072,1.38,3.527)
   if(i===6||i===10)box(p,cream,0,y-.538,1.184,w+.563,.488,.939)
  }
  box(p,c,0,h+.157,-1.3,w+.41,.37,4.639)
  if(i===5)for(let j=-1;j<=1;j++){cyl(p,0xaa5e45,1.992*j,h+1.118,-2.41,.491,2.286,.695);cyl(p,cream,1.992*j,h+2.251,-2.41,.418,.386)}
  if(i===8){box(p,navy,0,h+1,-1,4,2,3);cyl(p,red,0,h+3,-1,.112,5)}
  if(i===1||i===2||i===4||i===3)awning(p,w+.404,1.327,2.793,1.44,c)
  box(p,gold,0,3.536,1.037,w*.776,1,.485,.109)
  label(p,shops[i]?.sign||['ORTAKLIK','VİLLA','MAVİ ADA'][i-9],0,3.539,1.287,w*.739,.811,'#182d44')
  const g=group(p,0,h+.895,-.438);icon(g,i,c)
  for(const x of [-1,1])plant(p,x*(w*.5-.272),1.26)
  for(let j=0;j<lv;j++)ball(p,gold,(j-(lv-1)/2)*.313,2.999,1.279,.101)
 }
 if(lv>=3){
  const x=i===0?2.22:i===1?2.99:3.94
  box(p,wood,x,.61,1.179,.824,1.174,.107,.044)
  box(p,navy,x,.645,1.246,.71,.98,.061)
  for(let j=0;j<lv;j++)box(p,gold,x,.3+j*.163,1.281,.433-j*.037,.065,.026)
  if(lv===5)cyl(p,gold,x,1.289,1.167,.127,.235,1.67,7)
 }
 bake(p)
 if(staff){
  const o=avatar(p,3,false);o.root.position.set(i?2.22:-2.254,0,1.65);o.root.scale.setScalar(.838);return o
 }
}
export function vehicle(p,id,c=id===3?0x8a4ee4:red){
 const g=group(p)
 if(id===0){
  for(let z of [-.571,.571]){cyl(g,navy,0,.252,z,.244,.161).rotation.z=PI/2;cyl(g,cream,0,.252,z,.153,.164).rotation.z=PI/2}
  box(g,gold,0,.405,0,.446,.187,1.22,.074);box(g,c,0,.585,-.36,.536,.476,.72,.09)
  box(g,navy,0,.854,-.376,.48,.1,.628,.042)
  box(g,c,0,.824,.569,.52,.91,.229,.09).rotation.x=-.247
  rod(g,navy,-.443,1.234,.452,.443,1.234,.452,.044)
  ball(g,cream,0,1.153,.599,.139)
 }else{
  for(let x of [-.839,.839])for(let z of [-1.014,1.014]){
   cyl(g,navy,x,.375,z,.375,.235,1,20).rotation.z=PI/2
   cyl(g,cream,x,.375,z,.227,.251).rotation.z=PI/2
   cyl(g,navy,x,.375,z,.119,.263).rotation.z=PI/2
  }
  box(g,c,0,.651,0,1.83,.633,3.436,.212)
  box(g,navy,0,1.023,-.098,1.621,.753,1.906,.278)
  box(g,c,0,1.407,-.225,1.428,.146,1.391,.078)
  for(const i of [-1,1]){
   box(g,cream,i*.589,.771,1.692,.432,.109,.063,.035);box(g,red,i*.643,.722,-1.698,.469,.16,.047)
   box(g,navy,i*.469,.958,1.189,.197,.048,.827)
   box(g,c,i*.81,1.11,.092,.108,.55,.102)
  }
  box(g,navy,0,.489,1.689,.897,.18,.08);box(g,cream,0,.487,-1.729,.56,.148,.039)
  if(id===3)box(g,navy,0,1.098,-1.554,1.808,.132,.301)
 }
 bake(g);return g
}
export function boat(p,ferry=false){
 const g=group(p)
 box(g,cream,0,.382,0,5,.841,1.788,.388);box(g,red,0,.282,0,5.052,.231,1.823,.098)
 if(ferry){
  for(let i=0;i<2;i++){
   box(g,white,0,1.162+i*.716,0,3.85-i,.774,1.421)
   box(g,navy,0,1.238+i*.716,0,3.952-i,.371,1.468)
   for(let j=-3+i;j<4-i;j++)box(g,cream,j*.543,1.238+i*.716,.748,.13,.428,.082)
  }
  cyl(g,gold,.687,2.589,0,.31,1);cyl(g,navy,.687,3.077,0,.315,.25)
  cyl(g,navy,-.81,2.796,0,.058,1.433)
 }else{
  cyl(g,wood,0,2.92,0,.067,4.877)
  for(let j of [-1,1]){
   const tri=new T.Shape();tri.moveTo(.109*j,1);tri.lineTo(2.245*j,1);tri.lineTo(.109*j,j===1?5.209:4.36)
   mesh(g,'sail'+j,()=>new T.ShapeGeometry(tri),j===1?white:gold,0,0,0,1,1,1)
  }
 }
 bake(g,false);return g
}
