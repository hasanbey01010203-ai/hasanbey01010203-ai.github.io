import test from "node:test";
import assert from "node:assert/strict";
import {angler, canSail, enlarge, harborKit, nearby, obstacle, trailHint} from "../../abyssal/harbor.js";
// Exercise the same Three.js build used by the Pages client, without WebGL or a network.
import {e as Group, V as Vector3} from "../../abyssal/assets/three-DQHIA1p8.js";

const home={x:0,z:46,r:38,i:0};
test("Port expansion preserves the pier, launch point and northern fishing lane",()=>{
  const ports=Array.from({length:60},(_,i)=>({x:500+i*107,z:0,r:15,i}));
  Object.assign(ports[0],{x:0,z:25,r:17});
  Object.assign(ports[3],{x:122,z:52});
  Object.assign(ports[50],{x:120.5,z:-22,r:20});
  enlarge(ports);
  assert.deepEqual(ports[0],home);
  for(const p of ports){
    const z=p.z-p.r-8;
    assert(canSail(p,p.x+5.45,z-2.4,0,2.23,3.56));
    assert(!canSail(p,p.x,z-2.4,0,2.23,3.56));
    for(let length=5;length<=31;length++)
      for(const q of ports)assert(Math.hypot(q.x-p.x,q.z-z+length)>q.r+.2);
  }
});

test("The grip follows the hand, while the tip tracks the float through turns",()=>{
  const part=(parent,x=0,y=0)=>{
    const node=new Group();
    node.position.set(x,y,0);parent.add(node);
    return node;
  };
  const root=new Group(),body=part(root),right=part(body,-.45,1.31);
  const rod=part(root),pendant=part(root),joints=[part(rod,0,.27)];
  while(joints.length<9)joints.push(part(joints.at(-1),0,.31));
  const tip=part(joints.at(-1),0,.31);
  const animate=angler({root,body,right,left:part(body),legL:part(body),legR:part(body),
    head:part(body),rod,pendant,tip,joints,Vec:Vector3});
  const cast={stage:"wait",dir:0,float:{visible:true,position:new Vector3(0,0,-13)}};
  for(let i=0;i<100;i++){
    root.rotation.y=i/10;
    animate(i/60,0,.3,false,true,false,cast);
    const grip=rod.getWorldPosition(new Vector3());
    assert(grip.distanceTo(right.localToWorld(new Vector3(0,-.56,0)))<1e-6);
    const dir=tip.getWorldPosition(new Vector3()).sub(grip).normalize();
    assert(Math.abs(dir.x)<.17 && dir.z<-.72);
  }
  cast.stage="fight";
  for(let i=100;i<180;i++)animate(i/60,0,.92,false,true,false,cast);
  assert(joints[8].rotation.x<-.16);
  animate(3,1);assert(!rod.visible&&!pendant.visible);
  animate(3.1,0);assert(rod.visible&&pendant.visible);
});

test("All four residents have separate interactions and shells can only be claimed once",()=>{
  for(const [x,z,page] of [[1.77,11,"quests"],[-1.77,11,"shop"],[5.7,18,"book"],[-5.7,18,"map"]])
    assert.equal(nearby(home,{x,z}).page,page);
  const player=new Vector3(),save={gold:0,crew:{pearls:0}},stub=()=>{};
  const render=harborKit({Vec:Vector3}).bind({cast:{stage:"idle"},save,player,crew:{actors:[]},
    hud:{querySelector:()=>({addEventListener:stub})},write:stub,bell:stub,notify:stub,reset:stub,ready:()=>true});
  for(let pass=0;pass<2;pass++)for(const [x,z] of [[0,16],[0,21],[2.6,25],[7.6,26.5],[12.2,25]]){
    assert(!obstacle(home,x,z));
    player.set(x,1.36,z);render(home,true);
  }
  assert.equal(save.gold,250);assert.equal(save.crew.pearls,8);
  assert.equal(save.shellTrail,31);assert.equal(trailHint(save,player,0),"");
});
