// Ortak matematik
import * as T from 'three';
export { T };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const rast = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const acFark = (a, b) => { let d = (b - a) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; };
export const yak = (a, b, h, dt) => a + (b - a) * (1 - Math.exp(-h * dt)); // kareden bağımsız yumuşatma
export const D = Math.PI / 180, PI2 = Math.PI * 2;
export const rs = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const sec = L => L[Math.floor(Math.random() * L.length)];
