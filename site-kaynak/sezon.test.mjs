// node --test site-kaynak/sezon.test.mjs (Node 22.7+)
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {day,week,midnight,monday,key,stats,advance,profile,write,pickOf,points,streak} from '../site/sezon.js';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const memory=new Map();
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}});
test('Haftanın değişimi pazartesi Türkiye saatiyle 00.00',()=>{
  const t=Date.parse('2026-12-28T00:00:00+03:00');
  assert.equal(week(t),week(t-1)+1);
  assert.equal(monday(week(t)),t);
  assert.equal(midnight(day(t)),t);
  assert.equal(week(t),Math.floor((t+270000000)/604800000));
});
test('Görevler herkeste aynı, dönemde tek kez ödenir, seri ve haftalık puan doğru',()=>{
  const t=Date.parse('2026-12-28T00:00:00+03:00'),s=stats('test',t),g=pickOf(s.day);
  assert.equal(g,pickOf(day(t)));
  advance(s,g,59000);assert.equal(s.bonus,0);
  advance(s,g,1000);assert.equal(s.bonus,5);assert.equal(streak(s),1);
  advance(s,g,240000);assert.equal(s.bonus,35);assert.deepEqual(s.won,[['Günün oyunu',30]]);
  advance(s,g,60000);assert.equal(s.bonus,35);
  assert.equal(points(s),5*6+35);
  write(key('test'),s);assert.equal(profile(stats('guest',t)).xp,0);
  const next=stats('test',t+86400000);
  assert.deepEqual(next.today,{});assert.deepEqual(next.weekly,s.weekly);assert.equal(streak(next),1);
  advance(next,'yilan',60000);assert.equal(streak(next),2);assert.equal(next.bonus,45);
  write(key('test'),next);
  assert.equal(streak(stats('test',t+4*86400000)),0);
  const w=stats('test',t+7*86400000);
  assert.deepEqual(w.weekly,{});assert.equal(points(w),0);assert.equal(profile(w).xp,profile(next).xp);
});
test('Kaldırılan oyun günün oyunu olmaz',()=>{
  const g=pickOf(100);write('kryze-site',{gizli:[g]});assert.notEqual(pickOf(100),g);write('kryze-site',{gizli:[]});
});
test('Tüm oyunlar Firestore etkinlik kuralında yer alır',()=>{
  const window={};
  runInNewContext(readFileSync('ayar.js','utf8'),{window});
  const rules=readFileSync('site-kaynak/firestore.rules','utf8').split('function oyunKimligi')[1].split('}')[0];
  assert.deepEqual([...window.KRYZE.oyunlar].map(g=>g.id).sort(),Array.from(rules.matchAll(/'([a-z0-9-]+)'/g),m=>m[1]).sort());
});
