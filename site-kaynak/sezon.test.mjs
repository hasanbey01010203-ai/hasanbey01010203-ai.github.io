// node --test site-kaynak/sezon.test.mjs (Node 22.7+)
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {day,week,midnight,monday,key,stats,advance,profile,write} from '../site/sezon.js';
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
test('Farklı oyunlar aynı hesaba XP ekler, görevler dönemde tek kez ödenir',()=>{
  const t=Date.parse('2026-12-28T00:00:00+03:00'),s=stats('test',t);
  advance(s,'apex',120000);advance(s,'honey',60000);
  assert.equal(s.bonus,50);assert.equal(profile(s).xp,65);
  advance(s,'honey',60000);assert.equal(s.bonus,50);
  advance(s,'ulke',3300000);advance(s,'moto',60000);advance(s,'ucak',60000);
  assert.equal(s.bonus,270);
  write(key('test'),s);
  assert.equal(profile(stats('guest',t)).xp,0);
  const next=stats('test',t+86400000);
  assert.deepEqual(next.today,{});assert.deepEqual(next.weekly,s.weekly);
  const newWeek=stats('test',t+7*86400000);
  assert.deepEqual(newWeek.weekly,{});assert.equal(profile(newWeek).xp,profile(s).xp);
});
test('Tüm oyunlar Firestore etkinlik kuralında yer alır',()=>{
  const window={};
  runInNewContext(readFileSync('ayar.js','utf8'),{window});
  const rules=readFileSync('site-kaynak/firestore.rules','utf8').split('function oyunKimligi')[1].split('}')[0];
  assert.deepEqual([...window.KRYZE.oyunlar].map(g=>g.id).sort(),Array.from(rules.matchAll(/'([a-z0-9-]+)'/g),m=>m[1]).sort());
});
