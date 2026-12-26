import {powerOf,special} from './goods.js?v=2';
// The crew travels with the existing abyssal-v1 cloud save. No wall-clock rewards.
export const crew = [
  {name:'Fıstık', kind:'Deniz kaplumbağası', ink:'#40efb3', need:1, unit:'av', detail:'Misina daha yavaş gerilir', step:4},
  {name:'Kıvılcım', kind:'Fener balığı', ink:'#ffb544', need:3, unit:'tür', detail:'Balık daha erken vurur', step:6},
  {name:'Poyraz', kind:'Manta', ink:'#c39bff', need:3, unit:'liman', detail:'Sarma hızı artar', step:5}
];
export const counts = s => [s.total, Object.keys(s.records).length, new Set(s.visited).size];
const int = (v, max=1e8) => Number.isSafeInteger(v) && v>=0 ? Math.min(max,v) : 0;
export function restore(s) {
  const a=s.crew || {};
  const state=s.crew={
    best:int(a.best), pearls:int(a.pearls), runs:int(a.runs), stage:int(a.stage,2),
    levels:crew.map((_,i)=>1+int(a.levels?.[i]-1,4)),
    selected:[-1,0,1,2].includes(a.selected)?a.selected:0,
    quick:!!a.quick, badges:int(a.badges,63)
  };
  const c=counts(s);
  if(state.selected>0 && c[state.selected]<crew[state.selected].need) state.selected=0;
  return state;
}
export function select(s,i,upgrade=false){
  const a=s.crew;
  if(i===-1&&!upgrade){a.selected=-1;return true}
  if(!Number.isInteger(i)||!crew[i]||counts(s)[i]<crew[i].need)return false;
  const n=a.levels[i];
  if(upgrade){
    if(n>=5||a.pearls<3*n)return false;
    a.pearls-=3*n;
    a.levels[i]++;
  }
  a.selected=i;
  return true;
}
export function boost(s,i){
  return s.total && s.crew?.selected===i ? crew[i].step*s.crew.levels[i]/100 : 0;
}
// A missed shot never removes progress. A boss takes priority over the shooting window.
export function target(a){
  if(!a.stage)return null;
  const center=[.52,.84,.67,.42][(a.runs+a.stage-1)%4];
  return {lo:Math.round(center*100)-12,hi:Math.round(center*100)+12};
}
export function inZone(zone,power){
  const v=Math.round(power*100);
  return !!zone && v>=zone.lo && v<=zone.hi;
}
export const medals = [
  ['İlk ışık','İlk balığını tut',s=>s.total,1],
  ['Renk avcısı','Farklı türler keşfet',s=>Object.keys(s.records).length,5],
  ['Batık uzmanı','Batık sandığını aç',s=>s.relics.length,1],
  ['Mercan evi','Akvaryumuna balık yerleştir',s=>s.tank.length,3],
  ['Ufuk çizgisi','Yeni limanlara git',s=>new Set(s.visited).size,5],
  ['Akıntı ustası','Akıntı turlarını tamamla',s=>s.crew.runs,3]
];
export function stamp(s){
  const names=[];
  medals.forEach(([name,,read,n],i)=>{
    if(!(s.crew.badges & 1<<i) && read(s)>=n){
      s.crew.badges |= 1<<i;
      s.crew.pearls+=2;
      names.push(name);
    }
  });
  return names;
}
export function landed(s,power,discovery,boss,nearby){
  const a=s.crew, zone=target(a);
  let pearls=1+Number(discovery)+Number(nearby), xp=0;
  const log=[];
  if(!zone || inZone(zone,power) || boss){
    a.stage++;
    if(a.stage===3){
      a.stage=0; a.runs++; pearls+=4; xp=45; s.xp+=xp;
      log.push('Tur tamamlandı · +45 XP');
    } else log.push('Akıntı '+a.stage+'/3');
  } else log.push('Akıntı korundu');
  if(nearby)log.push('Birlikte av');
  a.pearls+=pearls;
  const names=stamp(s);
  if(names.length)log.push('Rozet · '+names.join(', '));
  return {log,pearls:pearls+names.length*2,xp};
}

const paths=[
 'M10 13l30 30m-19-20 14-10 16 5 3 25c0 11-14 11-14 1v-5l4 4M17 33a6 6 0 1 0 1 0',
 'M6 39h52L47 52H17zM30 9v25H11zM36 14l14 20H36zM7 57q7-4 13 0t13 0 13 0 12 0',
 'M10 31q16-23 34-2l12-10v26L44 35Q26 55 10 31zM22 29h1M30 22l-3-9 12 8',
 'M13 30a18 18 0 1 1 36 0 18 18 0 1 1-36 0M24 30a7 7 0 1 0 14 0 7 7 0 1 0-14 0M44 43l10 9h5',
 'M16 17h32v31H16zM10 16h44M10 49h44M16 28l32-7M16 36l32-7M16 44l32-7M48 42q10-2 8 14',
 'M32 6v13m0 26v13M22 32c0-20 20-20 20 0s-20 20-20 0M8 33q6-3 12 0t12 0 12 0 12 0',
 'M7 23q24-5 46 0v12q-2 10-15 5l-7-7-7 7Q8 45 7 35zM58 12v33q0 10-15 8M29 52h15M14 32l6-5',
 'M22 12l-12 6-5 19 12 3v13h30V40l12-3-5-19-12-6-10 10zM32 22v31M18 33h7m14 0h7',
 'M6 29L32 8l26 21M13 24v31h38V24M26 55V36h12v19'
];
const cache=new Map();
function specialArt({g,id,gpair,i}){
  if(cache.has(id))return cache.get(id);
  const c=gpair[0],star='<path d="M0-11L3-3L11 0L3 3L0 11L-3 3L-11 0L-3-3Z" fill="#fffaab"/>';
  const boat='<path fill="#152449" d="M14 62L90 43L149 58L113 83L68 87L25 78Z"/><path fill="'+c+'" d="M14 62L86 36L150 57L78 74Z"/><path fill="#143451" d="M37 60L86 43L132 56L79 68Z"/><path fill="#90f6ff" d="M66 55L80 31L108 41L117 53L91 63Z"/><path fill="#225696" d="M91 63L80 31L108 41L117 53Z"/><path stroke="'+c+'" stroke-width="4" d="M77 81L123 73M144 68L165 73M139 75L159 81"/>'+(i===36?'<path fill="#ffd261" d="M118 55l17-36 3 39M102 65l16-33 2 30Z"/>':'');
  const rod='<path fill="none" stroke="#0c2354" stroke-width="9" d="M29 88Q93 8 137 14"/><path fill="none" stroke="'+c+'" stroke-width="5" d="M29 88Q93 8 137 14"/><path fill="none" stroke="white" stroke-width="2" d="M137 14V66q0 16-13 7l-2-9"/><circle cx="63" cy="73" r="14" fill="#14284b" stroke="'+c+'" stroke-width="6"/><path stroke="#182441" stroke-width="11" d="M28 90L48 66"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="170" height="106" viewBox="0 0 170 106">'+(g?boat:rod)+'<g transform="translate(34 29)">'+star+'</g><g transform="translate(145 22) scale(.6)">'+star+'</g></svg>';
  const url='data:image/svg+xml,'+encodeURIComponent(svg);cache.set(id,url);return url;
}
function imageFor(id){
  const item=special.find(v=>v.id===id);
  if(item)return specialArt(item);
  const i=Number(id.split('-')[0]);
  if(!paths[i])return '';
  if(!cache.has(i))cache.set(i,'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128"><path d="'+paths[i]+'" fill="none" stroke="white" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'));
  return cache.get(i);
}

export function createExpedition({save:s,scene,group,mesh,line,cast,write,refresh,clearKeys,playing,blocked,notify,openPage,port,ports,mark,race}){
  const el=id=>document.getElementById(id);
  const modal=el('crew'), chip=el('current'), board=el('crew-body');
  let reward='', info='', vip=null;
  restore(s);
  function reset(){
    restore(s);
    const earned=stamp(s);
    if(earned.length)notify('Rozet · '+earned.join(', ')+' · +'+earned.length*2+' inci');
    if(modal.open)render();
  }
  const avatars=[
    '<ellipse cx="15" cy="17" rx="9" ry="8"/><circle cx="15" cy="7" r="4"/><path d="M9 14Q1 10 3 18M21 14Q29 10 27 18M10 21L6 25M20 21L24 25M13 15l-1 4 5 1 2-4-4-3z"/>',
    '<path d="M5 18Q11 6 22 16l5-4v12l-5-4Q11 29 5 18ZM14 12q0-7-5-5"/><circle cx="8" cy="6" r="2"/><circle cx="11" cy="17" r="1"/>',
    '<path d="M15 8C10 8 9 14 2 12l9 8 4 1 4-1 9-8C21 14 20 8 15 8ZM15 21l2 6M12 13h.5M18 13h.5"/>'
  ];
  function face(i){
    const c=crew[i];
    return '<span class="fish-icon" style="--tone:'+c.ink+'"><svg width="32" height="32" viewBox="0 0 30 30" fill="none" stroke="#11264c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+avatars[i]+'</svg></span>';
  }
  function render(){
    const a=s.crew, numbers=counts(s), next=target(a);
    const cards=crew.map((c,i)=>{
      const n=a.levels[i], active=a.selected===i, unlocked=numbers[i]>=c.need;
      return '<article class="'+(active&&unlocked?'chosen':'')+'">'+face(i)+'<div><b>'+c.name+' · '+c.kind+'</b><span>'+c.detail+' · %'+c.step*n+'</span></div><div class="crew-controls">'+
        (!unlocked?'<strong>'+numbers[i]+'/'+c.need+' '+c.unit+'</strong>':
        '<button data-pick="'+i+'">'+(active?'Dinlendir':'Seç')+'</button>'+
        (n===5?'<strong>En üst seviye</strong>':'<button data-up="'+i+'" '+(a.pearls<3*n?'disabled':'')+'>Sv. '+(n+1)+' · '+3*n+' inci</button>'))+'</div></article>';
    });
    const place=port();
    const dest=ports.filter(p=>!s.visited.includes(p.i)).sort((p,q)=>Math.hypot(p.x-place.x,p.z-place.z)-Math.hypot(q.x-place.x,q.z-place.z))[0];
    board.innerHTML='<div class="summary"><b>◆ '+a.pearls+' inci</b><b>'+a.runs+' tur</b><b>'+numbers[1]+' tür</b></div>'+
      '<div class="run-card"><div><b>Fener Rallisi</b><span>'+ (a.best?'En iyi · '+(a.best/100).toFixed(2)+' sn':'7 halka · İlk finiş +5 inci')+'</span></div><button data-race>'+(race.active?'Yarışı bitir':'Yarışa katıl')+'</button></div>'+
      '<p class="race-help">'+(race.active?'Halkaları sırayla geç. Tekneden inersen yarış biter.':'Yarışa katılınca Sunrise Harbor’da tekneye binersin.')+'</p>'+
      '<p>'+(next?'Atışı %'+next.lo+'–'+next.hi+' güçte bırak ve balığı tut.':'İstediğin güçte bir balık tutarak akıntıyı başlat.')+' Üçüncü avda +4 inci ve +45 XP. Iskalarsan ilerlemen kalır.</p>'+
      '<p>Her av +1 inci. Yeni tür ve yakınında bir arkadaşla avlanmak birer ek inci verir.</p>'+
      '<div class="crew-list">'+cards.join('')+'</div>'+
      '<div class="crew-actions"><button data-quick aria-pressed="'+a.quick+'">Hızlı av · '+(a.quick?'Açık':'Kapalı')+'</button>'+
      (dest?'<button data-route="'+dest.i+'">'+dest.name+' rotası</button>':'')+
      '<button data-page="tank">Akvaryum</button><button data-page="book">Günlük</button></div>'+
      '<p>Hızlı avda tekrarlanan normal balıklar pencere açılmadan çantaya gider. Yeni tür, özel renk, rekor ve devler gösterilir.</p>'+
      '<h3>Rozetler · Her biri 2 inci</h3><div class="badge-list">'+medals.map(([name,goal,read,n],i)=>{
        const done=(a.badges & 1<<i)!==0;
        return '<div class="'+(done?'done':'')+'"><b>'+name+' · '+(done?'✓':Math.min(n,read(s))+'/'+n)+'</b><span>'+goal+'</span></div>';
      }).join('')+'</div>';
  }
  function show(){
    if(blocked()||cast.stage!=='idle')return;
    clearKeys(); render(); modal.showModal();modal.scrollTop=0;
  }
  chip.onclick=show;
  el('crew-close').onclick=()=>modal.close();
  board.onclick=event=>{
    const button=event.target.closest('button');
    if(!button || button.disabled)return;
    const data=button.dataset;
    if('race' in data){
      modal.close();clearKeys();
      if(race.active){race.stop();notify('Ralli sona erdi.')}else race.start();
      return;
    }
    if(data.page){modal.close();openPage(data.page);return}
    if(data.route){mark(+data.route);modal.close();notify('Rota seçildi · Tekneye binip oku takip et.');return}
    if('quick' in data)s.crew.quick=!s.crew.quick;
    else if('pick' in data)select(s,s.crew.selected===+data.pick?-1:+data.pick);
    else if('up' in data)select(s,+data.up,true);
    write();render();
    board.querySelector('[data-quick]')?.focus({preventScroll:true});
  };
  function hud(){
    const a=s.crew,z=target(a);
    const text=race.active?'⚑ Fener Rallisi|Ayrıl · Tayfa':(!z?'Akıntı · 0/3':'%'+z.lo+'–'+z.hi+' · '+a.stage+'/3')+'|'+a.pearls+' inci · Tayfa';
    chip.hidden=cast.stage!=='idle';
    if(info!==text){
      info=text;
      const [top,bottom]=text.split('|');
      chip.innerHTML='<b>'+top+'</b><span>◆ '+bottom+'</span>';
    }
  }
  function power(){
    const z=target(s.crew);
    if(!z)return '';
    return '<div class="zone" style="--from:'+z.lo+'%;--to:'+z.hi+'%;--at:'+Math.round(cast.power*100)+'%"></div><div class="zone-text">'+(inZone(z,cast.power)?'Şimdi bırak!':'Akıntı · %'+z.lo+'–'+z.hi)+'</div>';
  }
  function caught(c,discovery,boss,nearby){
    const r=landed(s,cast.power,discovery,boss,nearby);
    reward='◆ +'+r.pearls+' inci · '+r.log.join(' · ');
    return s.crew.quick && !discovery && !boss && c.variant<0;
  }
  function prize(gold,label,skip){
    if(skip){notify('Çantaya eklendi · '+reward+(gold?' · +'+gold+' altın':''));return}
    const note=document.createElement('div');note.className='tide-note';note.textContent=reward;
    if(gold){const extra=document.createElement('span');extra.textContent=label+' · +'+gold+' altın';note.append(extra)}
    el('panel').querySelector('h3')?.after(note);
  }

  // A turtle, lanternfish and manta share the game's geometry/material cache.
  const root=group(scene), fins=[], bodies=crew.map(({ink},i)=>{
    const node=group(root), ball=(color,x,y,z,w,h,d)=>mesh(node,4,color,x,y,z,w,h,d);
    ball(ink,0,0,0,.55,i===2?.18:.41,.65);
    ball('#fff3ca',0,-.074,0,.5,i===2?.13:.32,.6);
    if(i===0){ball('#167658',0,.11,.04,.56,.34,.56);ball(ink,0,.02,-.31,.36,.31,.32)}
    if(i===1){ball('!#ffe884',0,.37,-.18,.14,.14,.14);mesh(node,1,ink,0,.23,-.18,.03,.28,.03)}
    if(i===2)mesh(node,1,ink,0,0,.45,.03,.64,.03,0,Math.PI/2);
    for(const side of [-1,1]){
      const eyeX=(i===0?.085:.119)*side,z=i===0?-.44:-.267;
      ball('#0c1940',eyeX,.033,z,.087,.094,.078);
      ball('!#ffffff',eyeX-.01,.051,z-.029,.03,.03,.03);
      const wing=group(node,.184*side,0,0);
      const span=[.31,.23,.6][i];
      mesh(wing,4,ink,span*.39*side,0,.04,span,.072,.246,0,0,-.33*side);
      fins.push({wing,side,i});
      if(i===1)mesh(node,7,ink,0,.056*side,.31,.09,.33,.14,0,.8*side);
      if(i===0)ball(ink,.13*side,-.058,.26,.117,.08,.2);
    }
    return node;
  });
  const ring=mesh(root,6,'!#ffda6b',0,.51,0,.42,.42,.42,0,Math.PI/2);
  const circle=mesh(scene,6,'!#56ffe6',0,0,0,1,1,1,0,Math.PI/2);
  const original=line.material.color.clone();
  let lastTint='';
  function frame(time,pos,yaw,water,dive){
    const a=s.crew,i=a.selected;
    const tint=vip && vip.until>Date.now()?vip.color:'';
    if(tint!==lastTint){lastTint=tint;if(tint)line.material.color.set(tint);else line.material.color.copy(original)}
    ring.visible=!!tint;
    root.visible=playing()&&s.total>0&&i>=0;
    if(root.visible){
      bodies.forEach((o,n)=>o.visible=n===i);
      const size=.85+a.levels[i]*.085;
      root.scale.setScalar(size);
      root.position.set(pos.x+Math.cos(yaw)*1.03,pos.y+1.42+.11*Math.sin(time*2.6),pos.z-Math.sin(yaw)*1.03);
      root.rotation.y=yaw+Math.PI+.25*Math.sin(time*1.2);
      root.rotation.z=.1*Math.sin(time*2);
      for(const f of fins)if(f.i===i)f.wing.rotation.z=f.side*Math.sin(time*5)*.48;
    }
    const z=target(a);
    circle.visible=playing()&&!dive&&!!z&&['power','flight'].includes(cast.stage);
    if(circle.visible){
      const range=5+(z.lo+z.hi)*.005*(11+powerOf(0,s.gear[0])*.12), x=pos.x-Math.sin(yaw)*range, y=pos.z-Math.cos(yaw)*range;
      circle.position.set(x,water(x,y)+.105,y);
      circle.scale.setScalar(2.8+.14*Math.sin(time*4));
    }
  }
  window.KRYZE_DUKKAN={
    kayit:()=>s,resim:imageFor,
    yer:()=>playing()?'right:12px;top:75px':'right:3%;top:calc(4% + 58px)',
    acik:()=>playing()&&!race.active&&!blocked()&&cast.stage==='idle',
    once:()=>{clearKeys();write()},
    sonra:clearKeys,
    uyelik(level,until){
      vip=level?{color:level.renk,until}:null;
    },
    bitti(id){
      write();
      if(special.some(q=>q.id===id)){refresh();notify('TL Özel · Kuşanıldı');return}
      if(id!=='para')notify('Ekipman eklendi · Liman pazarından kuşanabilirsin.');
    }
  };
  return {show,reset,hud,power,caught,prize,frame};
}
