// İkinci kıyafet: gövdenin renkleri tek tek değişir, ten ve saç kalır. Dövüşçüyü yenince açılır.
import { T } from './mat.js'; import { yukle } from './model.js'; import { boyaK } from './donusum.js';
export const KIYAFET = {
  yanki:{ad:'Gün Batımı',m:{'14293c':'351b2c','087e82':'bc4338',e5a453:'ecce8b','49f6d9':'ffd884'}},
  lal:{ad:'Mavi Vitray',m:{'281e42':'122146',a21949:'294fac',cac8f6:'ddf5ff',ff5b86:'67eafe'}},
  bogac: { ad: 'Gece Güreşi', m: { d6a23f: 'c9d2da', '2a2024': '16324a', e9dcc4: '3b4a5c', b3262d: '1d8f86', f0e6cf: 'dfe8ec', '8f1d24': '136660', '3b2a24': '22303d' } },
  poyraz: { ad: 'Lodos', m: { f1eee8: '2b2436', '2796ad': 'd9553a', '26304e': '5a2333', d9a84e: 'f0c96a', '1f6682': 'a33a28', '2b8ea6': 'c94b33' } },
  koz: { ad: 'Buz Ocağı', m: { '4b4350': '27406b', '5a3527': '1f2f4a', '6d717d': '9fb4c8', c4452c: '2f7fc0', '474a56': '35506f', '6f4633': '3a5678', c98a4b: 'cfe0ec', ff8a2a: '58c8ff', e0ad4a: 'd8e6f0', '50372d': '2c4a6c', c66f2b: '3f9ad6' } },
  ayaz: { ad: 'Kızıl Şafak', m: { f4f4f2: '37304a', cf3342: 'f2b13c', '24416f': '8a2438', '3a4358': '241f33', '9fdcf5': 'ffd27a' } },
  gumbur: { ad: 'Bayram Davulu', m: { e3b04a: 'e9eef0', efe2c4: '2f5a44', '6b2f7f': '1f6b4a', f3e8d2: 'f6e3b0', '2d5f73': '3a2a22', a83232: 'c98a2b', c4572f: '2e8f5f', c9403c: '1f6b4a' } },
  mercan: { ad: 'Fırtına', m: { '21385c': '3b3f4a', f2b632: '2fb9a8', f2efe6: 'e6eef2', c7423a: '6a4fb0', '4a5a6b': '23303c', d1861c: '1c8478' } },
  hurda: { ad: 'Yeraltı', m: { e8772e: '4a7f3a', f2c23e: 'd8d3c0', '3f4753': '3a2f2a', '343a45': '2a211d', d9483b: 'e0a030', c9403c: 'e0a030', b8541a: '2f5a24' } },
  perde: { ad: 'Gündüz Oyunu', m: { '1d1a26': 'ece4d2', f0b43a: 'c8352f', f3efe6: '2a5b7c', d8383a: '2f7f9c', '2d2740': 'cdbf9e', '6d2430': '1f4a63', '3a2050': '8a3a34', '2aa36b': 'e0a02c', '1a1522': 'd8ccb0' } },
  zerre: { ad: 'Kara Kum', m: { b8763a: '2c2a38', e2c48f: '4a4560', '1f8a86': 'c23d4e', caa56e: '6d6788', '5a3a2a': '1c1a26', '59e0c8': 'ff7a6a', d2ae77: '565070', b98a4f: '3a364c' } },
  sureyya: { ad: 'Gündönümü', m: { f3f0fa: 'fff1d8', '2b2550': 'a8412f', '1d2350': '7a2430', '3d3a8c': 'e07a35', b79cf0: 'ffb35c' } },
};
const h3 = s => [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)), D = new Map();
export const giydir = (md, ad, kok) => { const n = md + '|1'; if (!D.has(n)) D.set(n, yukle(md, kok).then(v => { boyaK(v.G, ad); const A = v.G.getAttribute('renk4'), a = new Uint8Array(A.array), M = Object.entries(KIYAFET[ad].m).map(([x, y]) => [h3(x), h3(y)]), C = new Map(); for (let i = 0; i < a.length; i += 4) { const sc = a[i + 3] === 2 ? 1 : 0, k = (a[i] << 16 | a[i + 1] << 8 | a[i + 2]) + sc * 16777216; let r = C.get(k); if (!r) { r = [a[i], a[i + 1], a[i + 2]]; let en = 1e9, q = 0; for (const m of M) { const u = Math.hypot(...m[0].map((x, j) => x - r[j])); if (u < en) { en = u; q = m; } } if (en < (sc ? 1 : 26)) r = r.map((x, j) => Math.max(0, Math.min(255, q[1][j] + x - q[0][j]))); C.set(k, r); } a[i] = r[0]; a[i + 1] = r[1]; a[i + 2] = r[2]; } const G = new T.BufferGeometry(); for (const k in v.G.attributes) G.setAttribute(k, k === 'renk4' ? new T.BufferAttribute(a, 4, true) : v.G.attributes[k]); G.setIndex(v.G.index); G.boundingSphere = v.G.boundingSphere; return { G, bl: v.bl }; }).catch(e => { D.delete(n); throw e; })); return D.get(n); };
