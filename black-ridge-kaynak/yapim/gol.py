from yuk import *
import json
print(d['yer']['kulubeB'], d['su'], {k:(v if len(str(v))<200 else '...') for k,v in d.items()} .keys())
for z in range(180,360,12): print(z,' '.join('%4.0f'%h(x,z) for x in range(200,360,10)))
print({k:(v['t'],v['w'],len(v['p']),v['p'][0],v['p'][-1]) for k,v in d['yol'].items()})
for k,v in d['yer'].items(): print(k,[round(q,1) for q in v], end='; ')
