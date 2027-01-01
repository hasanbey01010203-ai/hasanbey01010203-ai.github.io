import {base,kalip} from './kalip.mjs';
import {portre} from './portre.mjs';
import {giydir} from './giyim.mjs';
import {donat} from './silah.mjs';
export function kur(ad){
  const d=base(ad);
  portre(d);
  giydir(d);
  donat(d);
  return d.bitir();
}
export const DOV=Object.fromEntries(Object.keys(kalip).slice(0,12).map(a=>[a,()=>kur(a)]));
