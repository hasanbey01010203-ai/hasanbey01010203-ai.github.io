# ladin dalı atlası: 4 dal çeşidi (2x2), renk+alfa ve normal
import numpy as np,subprocess,os
from PIL import Image,ImageDraw
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; S=2048; H=1024; rng=np.random.default_rng(5)
col=Image.new('RGBA',(S,S),(30,38,22,0)); nor=Image.new('RGB',(S,S),(128,128,255)); 
def cel(ci,kuru):
    ox,oy=(ci%2)*H,(ci//2)*H; C=Image.new('RGBA',(H,H),(30,38,22,0)); Nn=Image.new('RGB',(H,H),(128,128,255)); d=ImageDraw.Draw(C); n=ImageDraw.Draw(Nn)
    def igne(x,y,a,l,w,tone):
        x2,y2=x+np.cos(a)*l,y+np.sin(a)*l; r=rng.random()
        g=np.array([38,58,30])*(1-tone)+np.array([82,104,52])*tone; g=g*(.75+.5*r); 
        if kuru and rng.random()<.5: g=np.array([96,70,42])*(.6+.6*r)
        d.line([x,y,x2,y2],fill=tuple(int(v) for v in np.clip(g,0,255))+(255,),width=w)
        t=rng.normal(0,.35); nx=np.cos(a)*.45+t*-np.sin(a); ny=np.sin(a)*.45+t*np.cos(a); nz=1; q=np.sqrt(nx*nx+ny*ny+1)
        n.line([x,y,x2,y2],fill=(int(128+127*nx/q),int(128-127*ny/q),int(128+127*nz/q)),width=w+1)
    def surgun(x,y,a,L,w,ton,der):
        k=max(4,int(L/(38 if der==2 else 26 if der==1 else 9))); px,py=x,y
        for i in range(k):
            a+=rng.normal(0,.03)-(.02*np.sin(a) if der==2 else -.01*np.sign(np.sin(a) or 1)); qx,qy=px+np.cos(a)*L/k,py+np.sin(a)*L/k
            ww=max(1,int(w*(1-.7*i/k))); d.line([px,py,qx,qy],fill=(74+int(rng.integers(-10,14)),52,36,255),width=ww); n.line([px,py,qx,qy],fill=(128,128,250),width=ww)
            t=i/k; m=1 if not (kuru and rng.random()<.45) else 0
            if t>.05 or der:
                for _ in range((16 if der==2 else 13 if der else 5)*m):
                    u=rng.random(); gx,gy=px+(qx-px)*u,py+(qy-py)*u; tn=np.clip(ton+.55*t+rng.normal(0,.15),0,1); l=(13 if der else 12)*(1-.35*t)*rng.uniform(.75,1.15)
                    for s in (-1,1): igne(gx,gy,a+s*rng.uniform(.45,1.05),l,2,tn)
                    if rng.random()<.6: igne(gx,gy,a+rng.normal(0,.3),l*.8,2,tn)
            if der>0 and i>0:
                boy=(L*.40*(1-t)**.75*min(1,.45+t*3) if der==2 else L*.42*(1-t)**.8)*rng.uniform(.7,1.12)
                for s in (-1,1):
                    if rng.random()<(.8 if der==2 else .5) and boy>22: surgun(qx,qy,a+s*rng.uniform(.75,1.05),boy,w*.5,ton*.8+.1*t,der-1)
            px,py=qx,qy
    surgun(12,H/2,rng.normal(0,.04),H*.9,13,.18+.07*ci,2)
    return ox,oy,C,Nn
for i in range(4):
    ox,oy,C,Nn=cel(i,i==3); col.paste(C,(ox,oy)); nor.paste(Nn,(ox,oy))
# kenar taşırma
a=np.asarray(col).astype(np.float32); al=a[...,3]/255; rgb=a[...,:3]
from scipy.ndimage import gaussian_filter
w=gaussian_filter(al,8)+1e-4; bl=np.dstack([gaussian_filter(rgb[...,k]*al,8)/w for k in range(3)]); bl2=np.where(w[...,None]>.003,bl,[34,44,25]); rgb=np.where(al[...,None]>.5,rgb,bl2)
Image.fromarray(np.dstack([rgb,al*255]).astype(np.uint8),'RGBA').save(B+'tmpd/dal_d.png'); nor.save(B+'tmpd/dal_n0.png')
nn=np.asarray(nor); Image.fromarray(np.dstack([nn[...,0]]*3+[nn[...,1]]),'RGBA').save(B+'tmpd/dal_n.png'); print('kapsama',al.mean())
v=Image.new('RGB',(S,S),(150,165,185)); v.paste(col,(0,0),col); v.resize((900,900)).save(B+'dal.jpg')
