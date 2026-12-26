// ABYSSAL • Liman. World coordinates are in metres, with the pier facing -Z.
const pi = Math.PI;
const delta = (to, from) => Math.atan2(Math.sin(to-from), Math.cos(to-from));
const damp = (speed, dt) => 1 - Math.exp(-speed*dt);
const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
const dock = p => p.z-p.r-8;

export function enlarge(ports) {
  ports[0].r=38;
  ports[0].z=46;
  // Keep the full 31 m casting lane north of port 3 clear.
  ports[50].x+=35;
  for (const port of ports.slice(1)) {
    let gap=Infinity;
    for (const other of ports) if(other!==port)
      gap=Math.min(gap,Math.hypot(port.x-other.x,port.z-other.z));
    port.r=Math.floor(Math.min(31,port.r*1.72,gap*.35));
  }
}

// Only the grip inherits the animated hand position. The shaft tracks a world
// heading. Turning the camera during a catch never rotates the cast or line.
export function angler({root,body,right,left,legL,legR,head,rod,tip,joints,pendant,Vec}){
  const hand=new Vec(), top=new Vec(), lastTip=new Vec();
  let yaw=0,lean=.77,bend=0,arm=-.65,swing=0,velocity=0,active=false,lastTime;
  return (time,speed=0,tension=0,swimming=false,casting=false,landed=false,cast,helm=false)=>{
    const dt=clamp(time-(lastTime??time),0,.068);
    lastTime=time;
    const stage=cast?.stage || (casting?'fight':'idle');
    const pull=stage==='fight', wind=stage==='power', follow=stage==='flight';
    const move=Math.sin(time*10)*speed;
    const stow=swimming||(!casting&&speed>.31);
    body.position.y=Math.sin(time*2)*.012+(helm?0:Math.abs(move)*.052);
    head.rotation.y=casting?-.09:.16*Math.sin(time*.72);
    head.rotation.x=pull?.12:0;
    legL.rotation.x=helm?-.08:move*.65;
    legR.rotation.x=helm?.08:-move*.65;
    left.rotation.x=landed?-1.86:helm&&!casting?-.89:swimming?1.4+move:pull?-.93:move*.56;
    right.rotation.z=stow?0:.13;
    rod.visible=!stow;
    pendant.visible=!casting&&!stow;
    const load=pull?clamp(tension,0,1):0;
    const flick=follow?Math.exp(-8*(cast?.elapsed||0)):0;
    const reach=wind?-.87-1.12*tension:follow?-1.26-.58*flick:pull?-.99-.44*load:casting?-1.02:-.68;
    arm+=(reach-arm)*damp(16,dt);
    right.rotation.x=stow?(helm?-.89:swimming?1.4-move:-move*.56):arm;
    if (stow){active=false;return}
    let aim=root.rotation.y;
    if (cast&&casting&&!wind){
      aim=cast.dir;
      if ((stage==='wait'||stage==='bite'||pull)&&cast.float.visible){
        const x=root.position.x-cast.float.position.x,z=root.position.z-cast.float.position.z;
        if(x*x+z*z>1)aim=Math.atan2(x,z);
      }
    }
    const desired=wind?.64-1.02*tension:follow?1.38-1.33*flick:
      pull?.95-.39*load+(cast?.hold?Math.sin(time*13)*.036:.09):
      stage==='bite'?1.25:landed?.23:casting?1.06:.76+.035*Math.cos(time*1.6);
    if (!active){yaw=aim;lean=desired;swing=velocity=bend=0}
    yaw+=delta(aim,yaw)*damp(casting?15:7,dt);
    lean+=(desired-lean)*damp(follow?32:11,dt);
    const flex=wind?-.28*tension:follow?.6*Math.sin((cast?.elapsed||0)*19)*flick:
      pull?.27+.77*load:stage==='bite'?.52:casting?.13:.035;
    bend+=(flex-bend)*damp(18,dt);
    rod.position.copy(root.worldToLocal(right.localToWorld(hand.set(0,-.56,0))));
    rod.rotation.set(-lean,delta(yaw,root.rotation.y),casting?.12:.305,'YXZ');
    joints.forEach((joint,index)=>{joint.rotation.x=-bend*(index+1)/45});
    tip.getWorldPosition(top);
    if (pendant.visible){
      if(active){
        const dx=top.x-lastTip.x,dz=top.z-lastTip.z;
        velocity-=clamp((Math.cos(yaw)*dx-Math.sin(yaw)*dz)*3,-.9,.9);
      }
      velocity+=(.42*Math.cos(time*2)-9*swing-2.8*velocity)*dt;
      swing=clamp(swing+velocity*dt,-.58,.58);
      pendant.position.copy(root.worldToLocal(hand.copy(top)));
      pendant.rotation.set(.055*Math.sin(time*2.2),0,swing,'YXZ');
    }
    lastTip.copy(top);
    active=true;
  };
}

const navy='#153653', rope='#ffd492', cedar='#844126', gold='#ffb63b', cream='#fff2d2', red='#ef4b36', teal='#089891';
const people=[
  {name:'Kaptan Rıza',job:'Görevler',page:'quests',x:1.77,z:11.9,coat:'#1f4d85',hair:'#ddd9c3',skin:'#be774f'},
  {name:'Ada',job:'Market',page:'shop',x:-1.77,z:11.9,coat:'#0baba8',hair:'#732c27',skin:'#f2ab73'},
  {name:'Deniz',job:'Balık rehberi',page:'book',x:5.7,z:19,coat:'#fa9635',hair:'#422339',skin:'#a65b41'},
  {name:'Efe',job:'Harita',page:'map',x:-5.7,z:19,coat:'#a656b9',hair:'#30253e',skin:'#ffc38c'}
];
const trail=[[0,16],[0,21],[2.6,25],[7.6,26.5],[12.2,25]];
export function nearby(port,pos,limit=3.45){
  let found;
  for (let i=0;i<(port.i?2:4);i++){
    const npc=people[i], d=Math.hypot(pos.x-port.x-npc.x,pos.z-dock(port)-npc.z);
    if(d<limit){limit=d;found=npc}
  }
  return found;
}
const houses=[[14,-14],[-14,-14],[20,-8],[-20,-8]];
export function obstacle(port,x,z,cam=false){
  x-=port.x;z-=port.z;
  for(let i=0;i<3;i++){
    const angle=i*1.71+.8;
    if(Math.abs(x-port.r*.65*Math.sin(angle))<2.36&&Math.abs(z-port.r*.65*Math.cos(angle))<2.04)return true;
  }
  if(port.i)return Math.hypot(x,z)<port.r*(cam?.39:.42);
  for(const [hx,hz] of houses)if(Math.abs(x-hx)<2.36&&Math.abs(z-hz)<2.04)return true;
  if(Math.hypot(x,z-8)<9.7)return true;
  const front=z+port.r+8;
  if(Math.abs(Math.abs(x)-6.1)<2.56&&Math.abs(front-21.4)<1.55)return true;
  if(cam)return false;
  for(const npc of people)if(Math.hypot(x-npc.x,front-npc.z)<.79)return true;
  return false;
}
export function canSail(p,x,z,angle,width,length){
  const c=Math.cos(angle),s=Math.sin(angle);
  const dx=x-p.x,dz=z-p.z;
  const a=Math.max(0,Math.abs(dx*c-dz*s)-width);
  const b=Math.max(0,Math.abs(dx*s+dz*c)-length);
  if(Math.hypot(a,b)<p.r+.3)return false;
  // Clearance from the narrow jetty, including its posts.
  return Math.abs(dx)>1.78+width*Math.abs(c)+length*Math.abs(s)||
    z<dock(p)-1.35-width*Math.abs(s)-length*Math.abs(c)||z>p.z-p.r+3+length;
}

export function harborKit({group:g,mesh:m,batch,Vec,Cylinder}){
  function barrel(parent,x,y,z,scale=1){
    const k=g(parent,x,y,z);
    k.scale.setScalar(scale);
    m(k,1,cedar,0,.44,0,.76,.87,.76);
    m(k,1,'#ce7942',0,.88,0,.65,.028,.65);
    for(const h of [.15,.67])m(k,1,navy,0,h,0,.79,.1,.79);
  }
  function lamp(parent,x,y,z){
    m(parent,1,navy,x,y,z,.29,.58,.29);
    m(parent,1,'!#fff4ad',x,y+.02,z,.32,.41,.32);
    m(parent,2,cedar,x,y+.41,z,.52,.28,.52);
    m(parent,4,gold,x,y+.58,z,.104,.104,.104);
  }
  function raft(scene){
    const boat=g(scene);
    for(let i=-3;i<=3;i++){
      const x=i*.61,h=7.12-Math.abs(i)*.14;
      m(boat,1,cedar,x,.12,0,.65,h,.65,0,pi/2);
      for(const side of [-1,1]){
        m(boat,1,rope,x,.12,side*h/2,.52,.03,.52,0,pi/2);
        m(boat,1,'#a6572a',x,.12,side*h/2,.29,.045,.29,0,pi/2);
        for(const z of [2.77,2.92])m(boat,1,rope,x,.12,z*side,.698,.105,.698,0,pi/2);
      }
    }
    for(let i=0;i<16;i++){
      const z=(i-7.5)*.39;
      m(boat,0,['#db8746','#ebaa60','#cf743f','#e3944e'][i%4],0,.566,z,4.47,.25,.375);
      for(const side of [-1,1])m(boat,1,navy,side*1.68,.697,z,.066,.02,.066);
    }
    for(const side of [-1,1]){
      m(boat,0,navy,2.15*side,.73,0,.16,.29,6.23);
      m(boat,0,teal,2.15*side,.887,0,.185,.05,6.24);
      for(let i=-1;i<=1;i++){
        const x=side*2.09,z=i*2.87;
        m(boat,1,cedar,x,.93,z,.265,1.26,.265);
        m(boat,1,rope,x,1.25,z,.305,.31,.305);
        m(boat,1,gold,x,1.58,z,.293,.075,.293);
        if(i===-1)lamp(boat,x,1.9,z);
      }
      for(let i=-2;i<2;i++)m(boat,1,rope,side*2.09,1.22,(i+.5)*1.435,.069,1.46,.069,0,pi/2+(i%2?.17:-.17));
    }
    barrel(boat,1.44,.7,2.24);
    barrel(boat,1.61,.7,1.45,.69);
    m(boat,1,cedar,-1.83,2.12,-1.85,.105,3.22,.105);
    m(boat,4,gold,-1.83,3.77,-1.85,.18,.18,.18);
    for(let i=0;i<5;i++)m(boat,0,i===1?cream:red,-1.97-i*.19,3.35+.044*Math.cos(i*1.6),-1.85,.196,.53-.06*i,.065);
    const ring=g(boat,-1.49,.82,2.25);
    for(let i=0;i<12;i++){
      const a=i*pi/6;
      m(ring,1,i%3===0?cream:red,.44*Math.cos(a),0,.44*Math.sin(a),.193,.26,.193,0,pi/2,-a);
    }
    return batch(boat);
  }
  const shores=new Map();
  function shore(parent,r,sand,grass){
    // Match the walkable height function, including the slope at the water.
    if(!shores.has(r))shores.set(r,[
      new Cylinder(r-1.36/.46,r+10,5.96,64),
      new Cylinder(r-3.06,r-3.18,.035,64)
    ]);
    const [bank,turf]=shores.get(r);
    m(parent,1,sand,0,-1.62,0,1,1,1).geometry=bank;
    m(parent,1,grass,0,1.35,0,1,1,1).geometry=turf;
  }
  function village(parent,r,rock,grass,tower,house,detail){
    const base=g(parent,0,0,8);
    m(base,5,rock,0,3,0,18,6.2,18);
    m(base,1,grass,0,6.15,0,13.3,.35,13.3);
    for(let i=0;i<12;i++){
      const a=i*pi/6;
      m(base,3,rock,7.4*Math.sin(a),1.9,7.4*Math.cos(a),4.5,5+2*Math.cos(i*7),4.5,.26);
    }
    tower(base,6.32);
    for(const side of [-1,1]){
      house(parent,side*14,1.38,-14,side===1?teal:red);
      house(parent,side*20,1.38,-8,side===1?red:teal);
    }
    if(!detail)return;
    const plaza=g(parent,0,1.37,-r-8);
    m(plaza,1,'#ebbc76',0,.012,25,16,.05,16);
    m(plaza,1,'#f6d994',0,.05,25,14,.04,14);
    for(let i=0;i<17;i++){
      const z=11+i*1.19;
      for(let j=-1;j<=1;j++)
        m(plaza,1,['#f6ce8b','#ffe5ac','#f3ca84'][(i+j+3)%3],j*1.35,.056,z+.15*Math.sin(i+5*j),1.68,.057,1.53);
    }
    for(const side of [-1,1]){
      const hue=side>0?'#ed4b34':'#0496a5';
      const stall=g(plaza,6.1*side,0,21.4);
      for(const x of [-2,2]){
        for(const z of [-.9,.9])m(stall,1,cedar,x,1.55,z,.17,3.1,.17);
        lamp(stall,x,2.46,-1.19);
      }
      m(stall,0,cedar,0,.52,0,4.36,1.04,1.93);
      m(stall,0,'#eb9b50',0,1.09,0,4.58,.147,2.14);
      for(let i=-4;i<=4;i++){
        const color=i%2?cream:hue;
        m(stall,0,color,i*.54,3.22,0,.54,.115,3,0,-.247);
        m(stall,5,color,i*.54,2.74,-1.4,.56,.39,.3,0,pi);
        m(stall,0,i%2?'#a95a2e':'#da8743',i*.47,.51,-.986,.45,.97,.12);
        m(stall,4,[red,gold,'#5bbe44'][(i+4)%3],i*.39,1.34,-.45,.41,.37,.37);
      }
      barrel(stall,side*2.58,0,-.49);
      barrel(stall,side*3.31,0,-.24,.73);
      for(const depth of [13.8,26,33.2]){
        const light=g(plaza,side*(depth===26?9.5:3.54),0,depth);
        m(light,1,cedar,0,1.68,0,.21,3.42,.21);
        m(light,1,gold,0,2.94,0,.27,.13,.27);
        lamp(light,0,3.67,0);
        m(light,0,hue,side*.5,2.45,0,.83,.89,.051);
        m(light,7,cream,side*.5,2.45,0,.45,.61,.094);
        for(let j=-2;j<=2;j++){
          m(light,7,'#398454',j*.28,.36,.4,.37,1,.32,-j*.37);
          m(light,3,j%2?gold:red,j*.365,.68,.44,.31,.31,.31);
        }
      }
    }
    // Short stream and basalt steps below the light, visible from the dock.
    m(plaza,1,'#149aae',0,.111,45,9,.16,5.7);
    for(let j=-3;j<=3;j++){
      const high=4.87-.18*Math.abs(j);
      m(plaza,0,j%2?'#59dfe5':'#29bfd9',j*.54,high/2,45.2+.11*j*j,.563,high,.46,0,.065);
      m(plaza,4,'#cdf2d8',j*.59,.226,44.66+.136*j*j,.9,.55+.15*Math.cos(j),.77);
    }
    for(const side of [-1,1]){
      for(let j=0;j<8;j++){
        const x=side*(2.9+.55*j);
        m(plaza,3,'#5b6d74',x,1.31,44.97+.39*j,2.55,4.41+.9*Math.cos(j*2.6),2.7);
        m(plaza,3,'#41a765',x,2.79,44.97+.39*j,2.64,1.3,2.71);
      }
      for(let j=0;j<11;j++){
        const x=side*(5.7+j*1.28),z=14.7+j*.86+.8*Math.sin(j*7);
        m(plaza,3,j%2?'#50a859':'#3a995c',x,.24,z,1.9,.83,1.65);
        for(let k=0;k<3;k++)m(plaza,3,[cream,gold,red][(k+j)%3],x+.46*Math.sin(k*2),.61,z+.38*Math.cos(k*2),.282,.246,.281);
      }
    }
    for(let i=-7;i<=7;i++){
      const h=3.45+i*i*.019;
      m(plaza,1,navy,i*.73,h,18,.035,.82,.035,pi/2+i*.05);
      m(plaza,2,[gold,red,teal,cream][(i+7)%4],i*.73,h-.31,18,.59,.68,.07,pi);
    }
  }

  function character(scene,npc,i){
    const root=g(scene),torso=g(root),head=g(root,0,1.86,0);
    const {skin,hair,coat}=npc;
    const bearded=i===0, cap=i===3;
    const box=(to,color,x,y,z,w,h,d,a=0)=>m(to,0,color,x,y,z,w,h,d,a);
    // Boots, cuffs, waistcoat, shoulder seams and belt.
    for(const sign of [-1,1]){
      box(torso,navy,sign*.194,.462,0,.35,.66,.4);
      box(torso,'#442637',sign*.194,.156,.044,.369,.286,.52);
      box(torso,cedar,sign*.194,.035,.044,.38,.062,.53);
      box(torso,coat,sign*.274,1.08,0,.312,.81,.56);
      box(torso,gold,sign*.302,1.482,0,.27,.046,.49);
      box(torso,cream,sign*.134,1.36,.291,.086,.28,.03,-sign*.62);
    }
    box(torso,cream,0,1.06,0,.45,.73,.494);
    box(torso,navy,0,.8,0,.89,.115,.588);
    box(torso,gold,0,.8,.314,.176,.145,.066);
    box(torso,skin,0,1.51,0,.46,.31,.39);
    for(let j=0;j<3;j++)box(torso,gold,.231,1+j*.148,.3,.063,.063,.033);
    box(torso,i===1?gold:red,0,1.46,.2,.55,.116,.25);
    box(torso,i===1?gold:red,.11,1.321,.311,.131,.265,.062,.47);
    // Sculpted face, fringe and a different hat for each profession.
    box(head,skin,0,.015,0,.782,.674,.694);
    box(head,skin,0,-.266,.013,.669,.19,.609);
    box(head,hair,0,.34,-.035,.864,.21,.815);
    box(head,hair,0,.026,-.311,.844,.62,.226);
    for(const sign of [-1,1]){
      const x=sign*.166;
      box(head,hair,sign*.376,.136,-.017,.101,.354,.647);
      box(head,skin,sign*.407,-.055,.015,.132,.18,.161);
      box(head,'#301f32',x,.012,.362,.086,.125,.036);
      box(head,'!#fff9df',x-.015,.044,.382,.031,.036,.011);
      box(head,hair,x,.145,.371,.159,.044,.033,-sign*.086);
      box(head,'#d67459',sign*.252,-.095,.35,.111,.049,.014);
      if(bearded){
        box(head,hair,sign*.095,-.153,.415,.219,.091,.093,sign*.24);
        box(head,hair,sign*.331,-.213,.286,.121,.25,.18);
      }
      if(i===1||i===2){
        m(head,3,hair,sign*.385,-.199,-.214,.282,.575,.335);
        m(head,1,gold,sign*.427,-.158,.112,.062,.14,.062);
      }
    }
    box(head,skin,0,-.078,.391,.106,.09,.114);
    box(head,'#722f31',0,-.198,.356,.148,.045,.039);
    if(bearded){
      box(head,hair,0,-.317,.235,.65,.192,.361);
      m(head,5,cream,0,.49,0,1.17,.32,1.06,0,pi);
      m(head,1,navy,0,.356,0,.99,.15,.98);
      box(head,navy,0,.305,.41,.845,.09,.489);
      m(head,7,gold,0,.5,.525,.225,.241,.087);
    }else if(i===1){
      m(head,1,'#ebaa46',0,.4,0,1.49,.108,1.48);
      m(head,5,rope,0,.563,0,.979,.31,.957);
      m(head,1,red,0,.49,0,.967,.112,.956);
      for(let j=0;j<5;j++)m(head,3,cream,.359+.105*Math.cos(j*1.257),.556+.105*Math.sin(j*1.257),.422,.148,.148,.129);
      m(head,4,gold,.359,.556,.475,.148,.148,.11);
    }else{
      m(head,4,coat,0,.359,0,1.2,.661,1.115);
      m(head,1,cap?teal:navy,0,.346,0,1.112,.15,1.075);
      if(cap)m(head,4,teal,0,.285,.458,.961,.084,.637);
      else for(const sign of [-1,1]){
        m(head,1,gold,sign*.195,.4,.494,.339,.087,.339,0,pi/2);
        m(head,1,teal,sign*.195,.4,.54,.255,.093,.255,0,pi/2);
      }
    }
    const arms=[-1,1].map(sign=>{
      const arm=g(root,sign*.529,1.346,0);
      box(arm,coat,0,-.208,0,.267,.548,.393);
      box(arm,cream,0,-.453,0,.288,.097,.411);
      box(arm,skin,0,-.593,.027,.245,.214,.32);
      return batch(arm);
    });
    batch(head);batch(torso);
    return {root,head,arms,info:npc};
  }
  function crew(scene,save){
    const actors=people.map((npc,i)=>character(scene,npc,i));
    const shells=trail.map(([x,z])=>{
      const pearl=g(scene,x,2,z);
      m(pearl,4,'!#fff9d6',0,.08,0,.327,.327,.327);
      for(let j=-3;j<=3;j++)
        m(pearl,4,j%2?'#ff808f':'#ffb684',.089*j,-.099,.019*j*j,.209,.155,.511,j*.28,-.47);
      m(pearl,6,'!#ffde6a',0,.01,0,.96,.96,.96,0,pi/2);
      m(pearl,7,'!#fff3ab',0,.52,0,.127,.274,.121);
      return batch(pearl);
    });
    function update(time,port,pos){
      const z=dock(port);
      actors.forEach(({root,head,arms,info},i)=>{
        const x=port.x+info.x,depth=z+info.z;
        const distance=Math.hypot(x-pos.x,depth-pos.z);
        root.visible=distance<38&&(port.i===0||i<2);
        if(!root.visible)return;
        root.position.set(x,1.37,depth);
        const gaze=Math.atan2(pos.x-x,pos.z-depth);
        const rest=pi+Math.sign(info.x)*.39;
        const target=distance<9?gaze:rest;
        root.rotation.y+=delta(target,root.rotation.y)*.19;
        const phase=time*2.7+i*4.35;
        head.position.y=1.86+.019*Math.sin(phase);
        head.rotation.y=.33*delta(target,root.rotation.y)+.063*Math.cos(phase*.65);
        head.rotation.x=.047*Math.sin(phase*.86);
        arms[0].rotation.set(-.22+.13*Math.sin(phase),0,-.15);
        const wave=distance<6.6&&(time+.6*i)%5<1.83;
        arms[1].rotation.x=.21+.11*Math.cos(phase);
        arms[1].rotation.z+=((wave?2.38+.39*Math.sin(phase*4):.13)-arms[1].rotation.z)*.26;
      });
      shells.forEach((obj,i)=>{
        obj.visible=!port.i&&!(save.shellTrail & 1<<i);
        if(!obj.visible)return;
        obj.position.y=2+.13*Math.sin(time*2.8+i);
        obj.rotation.y=time*1.6;
      });
    }
    return {update,actors};
  }
  function bind({cast,save,camera,player,crew,hud,open,walk,write,bell,notify,reset,ready}){
    const point=new Vec();
    const button=hud.querySelector('#port')||hud.appendChild(document.createElement('button'));
    button.id='port';
    const labels=crew.actors.map(({info})=>{
      const label=document.createElement('button');
      label.type='button';label.className='villager';label.hidden=true;
      const tag=document.createElement('small');
      tag.textContent=info.job;
      label.append(info.name,tag);hud.append(label);
      label.addEventListener('click',()=>{
        if(ready()&&!label.hidden)open(info.page);
      });
      return label;
    });
    const atPier=p=>Math.abs(player.x-p.x)<3&&player.z<dock(p)+7;
    let here;
    button.addEventListener('click',()=>{if(here&&ready()&&!button.hidden)walk(here,atPier(here))});
    function collect(){
      for(let i=0;i<trail.length;i++){
        if(save.shellTrail&1<<i)continue;
        const [x,z]=trail[i];
        if(Math.hypot(x-player.x,z-player.z)>1.55||player.y<.8)continue;
        save.shellTrail=((save.shellTrail||0)|1<<i)&31;
        const count=save.shellTrail.toString(2).split('1').length-1;
        const won=count===5;
        save.crew.pearls+=won?4:1;
        save.gold+=won?150:25;
        reset();write();bell(360,won?1270:820);
        notify(won?'Kıyı hazinesi · 5/5 · +4 inci ve 150 altın':'Deniz kabuğu · '+count+'/5 · +1 inci ve 25 altın',2000);
        break;
      }
    }
    return function render(port,free){
      here=port;
      const onFoot=free&&cast.stage==='idle'&&ready();
      if(button.hidden===onFoot)button.hidden=!onFoot;
      const dest=atPier(port)?'Liman':'İskele';
      if(button.textContent!==dest)button.textContent=dest;
      if(onFoot&&port.i===0&&save.shellTrail!==31)collect();
      const spots=[];
      for(let i=0;i<labels.length;i++){
        const label=labels[i],{root}=crew.actors[i];
        if(!onFoot||!root.visible||root.position.distanceTo(player)>(i<2?8:6)){
          if(!label.hidden)label.hidden=true;
          continue;
        }
        point.copy(root.position); point.y+=2.73;point.project(camera);
        if(Math.abs(point.z)>1||Math.abs(point.x)>1.05){label.hidden=true;continue}
        const narrow=innerWidth<540;
        const x=clamp((point.x+1)*innerWidth/2,49,innerWidth-(narrow?94:49)),y=(1-point.y)*innerHeight/2;
        if(y<53||y>innerHeight-90||spots.some(([a,b])=>Math.abs(a-x)<95&&Math.abs(b-y)<44)){label.hidden=true;continue}
        spots.push([x,y]);if(label.hidden)label.hidden=false;
        label.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
      }
    };
  }
  return {shore,village,raft,crew,bind};
}

// Relative to the camera, just like the movement controls.
export function trailHint(save,player,yaw){
  let dist=Infinity,heading=0,found=0;
  for(let i=0;i<trail.length;i++){
    if(save.shellTrail&1<<i){found++;continue}
    const dx=player.x-trail[i][0],dz=player.z-trail[i][1],d=Math.hypot(dx,dz);
    if(d<dist){dist=d;heading=delta(Math.atan2(dx,dz),yaw)}
  }
  if(!Number.isFinite(dist))return '';
  const arrow=['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(heading*4/pi)+8)%8];
  return 'Kıyı hazinesi · '+found+'/5 · '+arrow+' '+Math.ceil(dist)+' m';
}
