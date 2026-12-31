import * as T from './lib/three.module.min.js'
import {shops} from './ekonomi.js?v=2'
import {group,box,ball,cyl,ring,rod,bake,clear,avatar,vehicle,building,plant,tree,boat,label,PI,cream,gold,navy,wood,leaf,red,glass,white} from './model.js'
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
export function world(canvas,quality){
 const renderer=new T.WebGLRenderer({canvas,antialias:quality>0,powerPreference:'high-performance',alpha:false})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.11,184),sun=new T.DirectionalLight(0xfff0d8,2.18)
 scene.fog=new T.FogExp2(0xb4e8f7,.0166)
 scene.background=new T.Color(0x79d7ff)
 const ambient=new T.HemisphereLight(0xfffaff,0xe8c4ca,1.79)
 scene.add(ambient,sun,sun.target)
 const daylight=new T.Color(0xfff0d8),dusk=new T.Color(0xffb076)
 const mist=scene.fog.color.clone(),amber=new T.Color(0xffbd99)
 const blue=new T.Color(0x16bed7),indigo=new T.Color(0x5080b9)
 const sky=new T.Mesh(new T.SphereGeometry(160,32,20),new T.ShaderMaterial({
 uniforms:{evening:{value:0}},side:T.BackSide,depthWrite:false,vertexShader:'varying float h;void main(){h=position.y/160.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float evening;varying float h;void main(){float p=smoothstep(-.09,.44,h);vec3 day=mix(vec3(.49,.848,1.),vec3(.014,.35,.97),p);vec3 sunset=mix(vec3(1.,.44,.22),vec3(.115,.096,.46),p);gl_FragColor=vec4(mix(day,sunset,evening),1.);\n#include <colorspace_fragment>\n}'}))
 scene.add(sky)
 const mobile=window.KRYZE_C.cihaz==='mobil'
 renderer.shadowMap.enabled=quality>0;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-14,right:14,bottom:-12,top:12,near:3,far:58});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.setScalar(quality>0?2048:1024);sun.shadow.bias=-.00038;sun.shadow.normalBias=.027
 let seed=4695
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sea=new T.Mesh(new T.PlaneGeometry(350,270),new T.MeshBasicMaterial({color:0x16bed7}))
 sea.rotation.x=-PI/2;sea.position.set(24,-.57,0);scene.add(sea)
 const glitter=group(scene),horizon=group(scene),bridge=group(horizon,8,0,-41)
 for(let j=0;j<(quality?660:320);j++)box(glitter,j%3?0x5fd9eb:0xe8fcfc,rand()*182-66,-.534,rand()*42-47,rand()*2+.2,.02,.047+rand()*.133)
 bake(glitter,false)
 for(let j=0;j<88;j++){
  const h=2+rand()**3*22,x=j*3-104,z=-60-rand()*16
  box(horizon,[0x5391aa,0x6499c2,0x598a97,0xaacacf][j%4],x,h/2-1,z,3+rand()*7,h,6)
  if(j%4===1)cyl(horizon,white,x,h,z,.178,4,.08)
  if(j%6===0)ball(horizon,0x619e88,x,-.6,-56,10,4,6)
 }
 for(let j=0;j<19;j++){
  const x=j*14-106,y=8+rand()*16
  for(let k=0;k<4;k++)ball(horizon,white,x+k*3,y,-49-rand()*8,4,1+rand()*3,4)
 }
 for(let x of [-18,18]){
  for(const z of [-1,1])box(bridge,0xbe4a3b,x,5.444,z,.76,12,.81)
  for(let y of [3,7,10])box(bridge,red,x,y,0,.533,.47,2.62)
 }
 box(bridge,0xcd553c,0,3.46,0,96,.467,2.31)
 const wire=x=>4.24+7*(Math.abs(x)<=18?(x/18)**2:((36-Math.abs(x))/18)**2)
 for(let x=-36;x<36;x+=2){rod(bridge,red,x,wire(x),1,x+2,wire(x+2),1,.113);cyl(bridge,red,x,(wire(x)+3.5)*.5,1,.047,wire(x)-3.5)}
 bake(horizon,false)
 const ships=Array.from({length:9},(_,j)=>boat(scene,j%3===0))
 const gulls=group(scene);for(let i=0;i<15;i++){const x=rand()*47-23,y=4+rand()*6,z=-18+rand()*6;for(let j of [-1,1])rod(gulls,navy,x,y,z,x+j*.366,y+.156,z,.043)}bake(gulls,false)
 const quarter=group(scene)
 box(quarter,0xd19875,37,-.54,7,137,1.01,25)
 box(quarter,0xecd8ae,37,-.15,2,137,.3,11.16)
 box(quarter,0x586682,37,-.179,10.46,137,.232,6.16)
 box(quarter,0x86cd60,37,-.138,16.6,137,.238,6.18)
 for(let i=-8;i<27;i++)box(quarter,cream,i*4,-.059,10.46,1.919,.023,.109)
 for(let z of [7.5,13.51])box(quarter,white,37,.005,z,137,.076,.29)
 for(let i=-2;i<=8;i++){
  const x=i*12
  box(quarter,0x8fce4a,x,.023,-1.934,11.91,.091,6.93)
  box(quarter,0xffedc5,x,.054,-.459,9.12,.126,5.27)
  for(let j=-5;j<=6;j++){
   box(quarter,0xcdb590,x+j,.003,4.592,.019,.007,5.598)
   if(j%2===0)box(quarter,cream,x+j,.271,-4.7,.152,.834,.154)
  }
  box(quarter,cream,x,.504,-4.7,12,.153,.155)
  for(let j=0;j<6;j++)box(quarter,0xdcc39c,x,.003,j+2.365,12,.007,.016)
 }
 for(let j=0;j<9;j++)box(quarter,cream,-6,-.045,7.875+j*.651,2,.016,.397)
 bake(quarter,false)
 for(let j=-3;j<=8;j++){
  const g=group(scene,j*12+6,0,0)
  if(j>=-2){
   tree(g,-1.11,-1.604,1.323);tree(g,1.008,-.339,.966)
   for(let k=0;k<8;k++)ball(g,k%2?0x5bb43c:0x8acd43,k*.397-1.435,.495,.621,.612,.493+rand()*.449,.591,8)
   for(let i=0;i<17;i++)ball(g,i%3?0xff837b:white,rand()*3.14-1.667,.651+rand()*.444,1.112,.087)
   cyl(g,navy,-1.61,1.583,1.254,.078,3.16);cyl(g,navy,-1.61,.252,1.254,.184,.473,.71);cyl(g,gold,-1.61,2.985,1.254,.139,.13)
   ball(g,cream,-1.61,3.332,1.254,.261,.313,.261);cyl(g,navy,-1.61,3.651,1.254,.34,.24,.163)
   if(j===-1||j===0){
    const post=j===-1?1.66:-1.66
    cyl(g,wood,post,2.343,-.214,.057,4.68)
    const height=k=>4.68-.41*Math.sin(k*PI/16)
    for(let k=0;k<8;k++){
     const a=post+(j===-1?1:-1)*k*.542
     rod(g,navy,a,height(k),-.214,a+(j===-1?1:-1)*.542,height(k+1),-.214,.019)
     cyl(g,[red,gold,glass,cream][k%4],a,height(k)-.226,-.214,.005,.456,43,4)
    }
   }
   for(let k=0;k<3;k++)box(g,wood,0,.419+k*.232,2.153-(k===0?0:.283),2.258,.114,k===0?.567:.133)
   for(const k of [-1,1])box(g,navy,k*.905,.258,2,.103,.515,.441)
  }
  bake(g)
 }
 const cars=Array.from({length:7},(_,j)=>vehicle(scene,1,[0xffb212,red,white,glass][j%4]))
 const cv=document.createElement('canvas');cv.width=cv.height=64
 const ctx=cv.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#241334a6');grad.addColorStop(.54,'#2d224456');grad.addColorStop(1,'#22103300');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
 const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),plane=new T.PlaneGeometry(1,1)
 function shade(parent,x,z,w=1.6,d=1.164,y=.032){
  const o=new T.Mesh(plane,ao);o.rotation.x=-PI/2;o.scale.set(w,d,1);o.position.set(x,y,z);parent.add(o)
 }
 const island=group(scene,-51,0,0)
 cyl(island,0xfacf83,0,-.374,1,10,.741,.968,28)
 for(let x of [-5,5])tree(island,x,0,1.422)
 boat(island,true).position.set(0,-.543,-9)
 bake(island)
 const plots=new Map(),workers=new Map()
 function plot(i,lv,staff=false){
  if(plots.has(i))clear(plots.get(i))
  const p=group(scene,i<9?i*12:[-12,-24,-51][i-9],i===11?.01:.118,0)
  plots.set(i,p);workers.delete(i)
  if(i===0||lv){
   const worker=building(p,i,lv,staff);if(worker)workers.set(i,worker)
   shade(p,0,0,i===0?5.42:10,i===0?3.33:5.115,.016)
   if(i===0){plant(p,-2.979,.537);plant(p,2.427,-.166);bake(p)}
  }else{
   box(p,0xe8bc80,0,.056,0,6,.118,3,.117)
   for(const x of [-2.886,2.886])for(const z of [-1.389,1.389])cyl(p,wood,x,.252,z,.097,.541)
   box(p,wood,0,.958,0,.192,1.921,.158)
   box(p,navy,0,1.842,0,3.491,1.338,.215,.098)
   label(p,i===9?'ORTAKLIK':i===10?'VİLLA':shops[i].sign,0,2.077,.123,3.21,.582,'#182d44')
   label(p,i>=9?'KIYI':shops[i].cost.toLocaleString('tr-TR')+' ₺',0,1.47,.124,2.655,.431,'#182d44','#ffcc54')
   bake(p)
  }
  renderer.shadowMap.needsUpdate=true
 }
 const clients=Array.from({length:5},(_,j)=>{
  const a=avatar(scene,[1,2,3,4,6][j],j===1,[0xb9673e,0xffc28e,0xfcaf74,0xe29961,0xc47a4b][j],[navy,0x934831,0xffbb3e,0x783c26,0x502e1e][j])
  a.root.scale.setScalar(.82);shade(a.root,0,0);return a
 })
 function actor(shirt,cap,ride){
  const root=group(scene),human=avatar(root,shirt,cap)
  if(ride!==-1){
   vehicle(root,ride);human.root.position.y=.178;human.root.visible=ride===0
  }
  shade(root,0,0,ride>0?3.5:1.48,ride>0?5:1.501)
  return {root,pose:(t,m,a)=>human.pose(t,m,a,ride===0)}
 }
 const coins=[]
 for(let j=0;j<32;j++){
  const g=group(scene,j*4-25,.73,4.176+Math.sin(j*1.09)*1.125)
  cyl(g,gold,0,0,0,.292,.099,1,18).rotation.x=PI/2
  for(let k of [-1,1]){ring(g,0xffe169,0,0,k*.059,.234,.027,16);box(g,cream,0,0,k*.063,.166,.166,.017).rotation.z=PI/4}
  bake(g,false);coins.push(g)
 }
 const marker=group(scene)
 ring(marker,0xfdb721,0,.104,0,1.017,.091).rotation.x=PI/2
 cyl(marker,gold,0,1.38,0,.011,.762,42,5);cyl(marker,cream,0,1.865,0,.39,.184,.995,5);bake(marker,false);marker.visible=false
 const confetti=new T.InstancedMesh(new T.BoxGeometry(.112,.178,.036),new T.MeshBasicMaterial(),55),temp=new T.Object3D()
 for(let i=0;i<55;i++)confetti.setColorAt(i,new T.Color([red,gold,white,0x5882fa,0xff7ec9][i%5]))
 confetti.frustumCulled=false;scene.add(confetti);let last=-100
 function burst(x,z,t){last=t;confetti.position.set(x,1.34,z)}
 const takeaway=group(scene)
 box(takeaway,0xffba4a,0,0,0,.345,.389,.263,.04);ring(takeaway,cream,0,.167,0,.112,.02)
 box(takeaway,red,0,0,.144,.138,.138,.027).rotation.z=.785;bake(takeaway,false)
 const target=new T.Vector3(),aim=new T.Vector3(),proj=new T.Vector3()
 let renderScale=1,sampleTime=0,samples=0
 let extension=0,wide=0,queue=0,lastAct=0
 let yaw=.32,pitch=.267,width,height,distance,zoom=1,lastX=Infinity
 function resize(){
  width=innerWidth;height=innerHeight;camera.aspect=width/height
  camera.fov=clamp(43/Math.pow(camera.aspect/1.38,.48),42,70)
  distance=Math.max(width>height?11.76:9.58,7.24/(2*camera.aspect*Math.tan(camera.fov*PI/360)))
  camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,quality===0?1:1.65,Math.sqrt((mobile?1300000:2200000)/width/height))*renderScale);renderer.setSize(width,height,false)
 }
 resize();addEventListener('resize',resize)
 const project=(x,y,z)=>{
  proj.set(x,y,z).project(camera)
  return [(proj.x+1)*width/2,(1-proj.y)*height/2]
 }
 const ray=new T.Raycaster(),road=new T.Plane(new T.Vector3(0,1,0),0)
 function pick(x,y){
  ray.setFromCamera({x:x*2/width-1,y:1-y*2/height},camera)
  const pos=ray.ray.intersectPlane(road,new T.Vector3());if(pos)return pos
 }
 function draw({x,z,t,dt,index,act,dispatch,snap,elapsed,paused}){
  // İki saniyelik örnekler, tek bir yavaş karede çözünürlük değişmesini önler.
  if(!paused&&elapsed>0&&elapsed<.25&&!snap){
   sampleTime+=elapsed;samples++
   if(sampleTime>2.4){
    const fps=samples/sampleTime
    const scale=clamp(renderScale+(fps<26?-.12:fps>52?.06:0),.7,1)
    if(Math.abs(scale-renderScale)>.03){renderScale=scale;resize()}
    sampleTime=0;samples=0
   }
  }
  const evening=Math.pow(.5-.5*Math.cos(t*PI/130),2)
  sky.material.uniforms.evening.value=evening
  scene.fog.color.copy(mist).lerp(amber,evening*.86)
  sea.material.color.copy(blue).lerp(indigo,evening)
  sun.color.copy(daylight).lerp(dusk,evening)
  ambient.intensity=1.79-.34*evening
  const far=z>4.79||dispatch
  wide+=((far?1:0)-wide)*(snap?1:1-Math.exp(-dt*7))
  extension+=(((plots.get(index)?.userData.height||0)-extension)*(snap?1:1-Math.exp(-dt*5)))
  if(!far&&index>=0&&index<9){
   aim.set(x*.4+index*12*.6,width>height?1.32:1.77,z*.343)
  }else aim.set(x,1.56,z-.829)
  const extra=Math.max(0,zoom-1.24)*extension
  scene.fog.density=.0166/(1+extra*.028)
  aim.y+=extra*.49
  target.lerp(aim,snap?1:1-Math.exp(-dt*9))
  const d=distance*Math.min(zoom,1.35)*(1+wide*.178)+extra*(width>height?1.366:.64)
  camera.position.set(Math.sin(yaw)*Math.cos(pitch)*d,Math.sin(pitch+wide*.167)*d,Math.cos(yaw)*Math.cos(pitch)*d).add(target)
  camera.lookAt(target);sky.position.copy(camera.position)
  if(Math.abs(x-lastX)>5){lastX=x;sun.position.set(x+11,19,9);sun.target.position.set(x,0,0);renderer.shadowMap.needsUpdate=true}
  glitter.position.x=Math.sin(t)*.66;gulls.position.x=Math.sin(t*.115)*15
  ships.forEach((g,j)=>{g.position.set(((j*21+t*(j%2?1.015:1.87)+57)%189)-64,-.603+.12*Math.sin(j+t*1.64),-11-j%4*6);g.rotation.z=.036*Math.sin(j+t*1.64);g.visible=Math.abs(g.position.x-x)<53})
  cars.forEach((g,j)=>{const i=j%2?1:-1;g.position.set(((j*31+t*(5+j%3))%145-72)*i+37,-.06,i>0?9:11.906);g.rotation.y=i*PI*.5;g.visible=Math.abs(g.position.x-x)<34})
  if(act>lastAct)queue=(queue+1)%clients.length
  lastAct=act
  const waiting=index>=0&&index<9&&!far&&(index===0||plots.get(index).userData.height)
  takeaway.visible=false
  clients.forEach(({root,pose},j)=>{
   const place=(j+clients.length-queue)%clients.length,leaving=place===4
   root.visible=!!waiting&&(!leaving||act>0)
   if(!root.visible)return
   const step=place+act
   root.position.set(index*12+1.187+step*1.017,.011,2.419+step*.456)
   root.rotation.y=-2.346+.083*Math.sin(t*2+j)
   root.scale.setScalar(.82)
   if(leaving){
    root.rotation.y=act*2.842;root.scale.setScalar(.82*Math.min(1,act*3))
    root.position.set(index*12+1.187+(1-act)*.49,.011,2.42+(1-act)*2.231)
    takeaway.visible=true;takeaway.position.copy(root.position);takeaway.position.x-=.366;takeaway.position.y=.61
    takeaway.rotation.y=act*2
   }
   pose(t+j,act>0?.91:0,leaving?.4:0)
  })
  for(const [i,a] of workers)if(Math.abs(i*12-x)<14)a.pose(t,0,i===index?act:0)
  for(const [i,g] of plots)g.visible=Math.abs(g.position.x-x)<47
  coins.forEach((g,j)=>{g.visible=Math.abs(g.position.x-x)<17&&(!g.userData.after||g.userData.after<t);if(g.visible){g.rotation.y=t*2+j;g.position.y=.652+Math.sin(t*3+j)*.123}})
  marker.visible=!!dispatch
  if(dispatch)marker.position.set(dispatch.x,.033+.09*Math.abs(Math.sin(t*4)),dispatch.z)
  const u=t-last;confetti.visible=u<1.38
  if(confetti.visible){
   for(let i=0;i<55;i++){
    temp.position.set(Math.sin(i*7.3)*u*3,u*(4+i%6)-7*u*u,Math.cos(i*8.6)*u*2);temp.rotation.set(i+u*6,i*u,2*i+u*5);temp.updateMatrix();confetti.setMatrixAt(i,temp.matrix)
   }
   confetti.instanceMatrix.needsUpdate=true
  }
  renderer.render(scene,camera)
 }
 return {draw,burst,actor,plot,coins,pick,project,remove:a=>clear(a.root),angle:()=>yaw,rotate(dx,dy){yaw=clamp(yaw-dx*.006,-1.26,1.26);pitch=clamp(pitch+dy*.004,.141,.68)},overview(){zoom=2.24;yaw=.21;pitch=.183},zoom(n){zoom=clamp(zoom+n,.881,2.24)},reset(){yaw=.32;pitch=.267;zoom=1}}
}
