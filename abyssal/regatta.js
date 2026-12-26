// All boats start at Sunrise Harbor facing north. The first gate starts the clock.
export const gates = [[3.45,-13],[11,-30],[7,-46],[-10,-54],[-24,-39],[-17,-19],[-5,-10]];
export function steer(point, pos, yaw) {
  const x=point[0]-pos.x, z=point[1]-pos.z;
  const d=Math.atan2(-x,-z)-yaw;
  const angle=Math.atan2(Math.sin(d),Math.cos(d));
  return {meters:Math.hypot(x,z), arrow:Math.abs(angle)<.18?'↑':angle>0?'←':'→'};
}
export function createRace({scene, group, mesh, save, write, send, notify, launch, bell}){
  const marks=gates.map(([x,z],i)=>{
    const gate=group(scene,x,0,z);
    const prior=gates[i-1] || [3.45,0];
    gate.rotation.y=Math.atan2(x-prior[0],z-prior[1]);
    const ring=mesh(gate,6,i===6?'!#ffdf3b':'!#5cfff0',0,1.4,0,8.3,8.3,8.3);
    for(const side of [-1,1]){
      mesh(gate,5,'#f45823',side*3.9,.32,0,.9,1.3,.9);
      mesh(gate,1,'!#fff4b0',side*3.9,.43,0,.89,.24,.89);
      mesh(gate,1,'#12304e',side*3.9,1.5,0,.078,2,.078);
      mesh(gate,0,'!#ffd347',side*4.43,2.22,0,1.1,.67,.09);
    }
    gate.visible=false;
    return {gate,ring};
  });
  let at=-1,time=0;
  function stop(){
    at=-1;
    for(const m of marks)m.gate.visible=false;
  }
  function start(){
    launch();at=0;time=0;
    notify('İleri sür · Süre ilk halkadan geçince başlar.');
  }
  function tick(dt,pos,yaw,wave,boat,paused,t){
    if(at===-1)return '';
    if(!boat){stop();return ''}
    for(let i=0;i<marks.length;i++){
      const {gate,ring}=marks[i];
      gate.visible=i===at||i===at+1;
      if(!gate.visible)continue;
      const [x,z]=gates[i];
      gate.position.y=wave(x,z);
      ring.scale.setScalar(i===at?8.3+.28*Math.sin(t*5):7.7);
    }
    if(!paused&&at)time+=dt;
    const {meters,arrow}=steer(gates[at],pos,yaw);
    if(!paused&&meters<3.8){
      at++;bell(440+at*75,870+at*96,.16);
      if(at===gates.length){
        const cs=Math.max(1,Math.round(time*100)), old=save.crew.best;
        const record=!old || cs<old;
        if(!old)save.crew.pearls+=5;
        if(record)save.crew.best=cs;
        stop();write();
        notify('Finiş · '+(cs/100).toFixed(2)+' sn'+(!old?' · +5 inci':record?' · Yeni rekor!':''),4200);
        send(cs);
        return '';
      }
    }
    return '⚑ '+Math.min(at+1,gates.length)+'/7 · '+arrow+' '+Math.round(meters)+' m · '+(at?time.toFixed(1)+' sn':'İleri sür');
  }
  return {start,stop,tick,get active(){return at>=0}};
}
