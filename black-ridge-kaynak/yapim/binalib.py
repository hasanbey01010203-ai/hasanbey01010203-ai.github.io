# Bina çizici: yüzey yamaları + ışık haritası pişirme
import numpy as np, json, gzip, struct, math, random, os, glob
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; CIK=B+'oyun/public/bina/'; os.makedirs(CIK,exist_ok=True)
ES={}
for f in glob.glob(B+'tmpm/_*.json'): ES.update(json.load(open(f)))
OL=dict(asfalt=3,beton=2.6,beton2=2.4,betonyer=3,betonyer2=3,islakbeton=2.6,siva=2.4,siva2=2.6,kagit=2.2,boya=2.4,tavan=1.6,kaplama=1.9,kaplama2=1.6,kaplama3=1.7,kaplama4=1.25,kaplama5=1.0,parke=1.8,parke2=2,tahta=1.5,kaba=1.1,kutuk=1.6,cita=1.5,ahsap=1.2,garaj=2,kapi=2,kiremit=1.7,oluklu=1.6,oluklu2=1.6,padavra=2,pas=1.8,yesilmetal=1.5,mavimetal=1.5,sactaban=1,izgara=1,pasboya=1.8,karo=1.3,karo2=1.5,musamba=1.2,fayans=1.3,hali=1.6,tugla=1.7,tugla2=1.7,tas=2.2,kaya=3,magara=3,keten=.6,moloz=2,polar=.6,deri=.7,cerc=1.2)
YATAY={'kaplama','kaplama2','kaplama4','kaplama5','parke','parke2','tahta'}
ALB=dict(siva=.5,siva2=.42,kaplama3=.5,tavan=.35,fayans=.6,karo=.5,cerc=.45,keten=.4,beton=.4,kagit=.35,boya=.35)
V=lambda *a:np.array(a,float)
class Bina:
    def __init__(s,ad,res=512,tohum=1): s.ad=ad;s.res=res;s.Y=[];s.K=[];s.E=[];s.D=[];s.C=[];s.L=[];s.I=[];s.S=[];s.O=[];s.r=random.Random(tohum);s.y=0;s.ic=0;s.M=[];s.engel=[]
    # P: (m+1,n+1,3) ızgara, uv: aynı boyutta metre
    def yama(s,P,uv,mat,ic=None): s.Y.append((np.asarray(P,float),np.asarray(uv,float),mat,s.ic if ic is None else ic))
    def dort(s,a,b,c,d,mat,ic=None,uv0=(0,0),don=False): # a->b yatay, a->d dikey; önden saat yönü tersi
        a,b,c,d=map(lambda q:np.array(q,float),(a,b,c,d)); w=max(np.linalg.norm(b-a),np.linalg.norm(c-d)); h=max(np.linalg.norm(d-a),np.linalg.norm(c-b)); u,v=uv0
        uv=[[(u,v),(u,v+h)],[(u+w,v),(u+w,v+h)]] if not don else [[(v,u),(v+h,u)],[(v,u+w),(v+h,u+w)]]
        s.yama([[a,d],[b,c]],uv,mat,ic)
    def kutu(s,x0,y0,z0,x1,y1,z1,mat,yuz='xXyYzZ',ic=None,carp=False,ust=None):
        if x1<x0:x0,x1=x1,x0
        if z1<z0:z0,z1=z1,z0
        L=[x1-x0,y1-y0,z1-z0]; e=int(np.argmax(L)); dy=mat in YATAY; j=(s.r.random()*3,s.r.random()*3)
        g=lambda a,b:(a==e)!=(not dy) if (a==e or b==e) else False # damar uzun kenar boyunca
        q=dict(X=((x1,y0,z1),(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),2,1),x=((x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0),2,1),Z=((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1),0,1),z=((x1,y0,z0),(x0,y0,z0),(x0,y1,z0),(x1,y1,z0),0,1),Y=((x0,y1,z1),(x1,y1,z1),(x1,y1,z0),(x0,y1,z0),0,2),y=((x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1),0,2))
        for k in yuz:
            a,b,c,d,eu,ev=q[k]; don=(e==eu and not dy) or (e==ev and dy); s.dort(a,b,c,d,ust if (k=='Y' and ust) else mat,ic,j,don)
        if carp: s.carp(x0,y0,z0,x1,y1,z1)
    def carp(s,x0,y0,z0,x1,y1,z1,r=0,tip=''): s.K.append([round((x0+x1)/2,3),round((y0+y1)/2,3),round((z0+z1)/2,3),round(abs(x1-x0)/2,3),round(abs(y1-y0)/2,3),round(abs(z1-z0)/2,3),round(r,4),tip])
    def egkutu(s,p0,p1,en,kal,mat,ic=None,yan=None): # iki nokta arasında çubuk
        p0,p1=V(*p0),V(*p1); d=p1-p0; L=np.linalg.norm(d); d/=L; u=np.cross(d,yan if yan is not None else ((0,1,0) if abs(d[1])<.9 else (1,0,0))); u/=np.linalg.norm(u); w=np.cross(u,d); u=u*en/2; w=w*kal/2; j=(s.r.random()*3,s.r.random()*3); dn=mat not in YATAY
        for a,b in ((u,w),(w,-u),(-u,-w),(-w,u)): s.dort(p0+b-a,p1+b-a,p1+b+a,p0+b+a,mat,ic,j,dn)
        s.dort(p1-u-w,p1+u-w,p1+u+w,p1-u+w,mat,ic); s.dort(p0+u-w,p0-u-w,p0-u+w,p0+u+w,mat,ic)
    def boru(s,p0,p1,r0,r1,mat,n=8,ic=None,kapak=True,bol=1):
        p0,p1=V(*p0),V(*p1); d=p1-p0; L=np.linalg.norm(d); d/=L; u=np.cross(d,(0,1,0) if abs(d[1])<.9 else (1,0,0)); u/=np.linalg.norm(u); w=np.cross(u,d); P=[];U=[]; dy=mat in YATAY; j=s.r.random()*3
        for i in range(n+1):
            a=-i/n*2*math.pi; o=u*math.cos(a)+w*math.sin(a); P.append([p0+d*L*k/bol+o*(r0+(r1-r0)*k/bol) for k in range(bol+1)]); t=i/n*2*math.pi*max(r0,r1)+j; U.append([(t,L*k/bol+j) if not dy else (L*k/bol+j,t) for k in range(bol+1)])
        s.yama(P,U,mat,ic)
        if kapak:
            for p,r,yy in ((p0,r0,1),(p1,r1,-1)):
                if r>.02:
                    for i in range(0,n,2):
                        q=[p+(u*math.cos(yy*2*math.pi*k/n)+w*math.sin(yy*2*math.pi*k/n))*r for k in (i,i+1,i+2)]; s.dort(p,q[0],q[1],q[2],mat,ic)
    # duvar: p0->p1, dış yüz sağda (nA). ac: (tip, yer, gen, alt, yük, ayar)
    def duvar(s,p0,p1,y0,y1,t,mA,mB,ac=(),icA=0,icB=1,ucA=(0,0),trim='cerc',carp=True):
        p0,p1=np.array(p0,float),np.array(p1,float); d=p1-p0; L=np.linalg.norm(d); d/=L; n=np.array([d[1],-d[0]]); at=lambda u,y,o:(p0[0]+d[0]*u+n[0]*o,y,p0[1]+d[1]*u+n[1]*o); rot=math.atan2(-d[1],d[0]); ac=sorted(ac,key=lambda a:a[1]); H=[(a[1]-a[2]/2,a[1]+a[2]/2,y0+a[3],y0+a[3]+a[4]) for a in ac]
        for yuz,mat,ic,(e0,e1) in ((1,mA,icA,ucA),(-1,mB,icB,(0,0))):
            if mat is None: continue
            u0=-e0 if yuz>0 else t/2*0; u1=L+e1 if yuz>0 else L; br=[u0]; 
            seg=[]; c=u0
            for a,b,h0,h1 in H:
                seg.append((c,a,[(y0,y1)])); seg.append((a,b,[(y0,h0),(h1,y1)])); c=b
            seg.append((c,u1,[(y0,y1)])); ofs=p0[0]*d[0]+p0[1]*d[1]
            for a,b,R in seg:
                if b-a<.005: continue
                for h0,h1 in R:
                    if h1-h0<.005: continue
                    if yuz>0: s.dort(at(b,h0,t/2),at(a,h0,t/2),at(a,h1,t/2),at(b,h1,t/2),mat,ic,(-ofs-b,h0))
                    else: s.dort(at(a,h0,-t/2),at(b,h0,-t/2),at(b,h1,-t/2),at(a,h1,-t/2),mat,ic,(ofs+a,h0))
        if carp:
            c=0; kk=lambda a,b,h0,h1: b-a>.01 and h1-h0>.01 and s.K.append([*[round(float(q),3) for q in at((a+b)/2,(h0+h1)/2,0)],round((b-a)/2,3),round((h1-h0)/2,3),round(t/2,3),round(rot,4),''])
            for a,b,h0,h1 in H: kk(c,a,y0,y1); kk(a,b,y0,h0); kk(a,b,h1,y1); c=b
            kk(c,L,y0,y1)
        for (a,b,h0,h1),q in zip(H,ac):
            o=q[5] if len(q)>5 else {}; tip=q[0]; ic0=min(icA,icB)
            for A,Bb,C_,D_ in ((at(a,h0,-t/2),at(a,h0,t/2),at(a,h1,t/2),at(a,h1,-t/2)),(at(b,h0,t/2),at(b,h0,-t/2),at(b,h1,-t/2),at(b,h1,t/2)),(at(a,h1,-t/2),at(a,h1,t/2),at(b,h1,t/2),at(b,h1,-t/2)),(at(a,h0,t/2),at(a,h0,-t/2),at(b,h0,-t/2),at(b,h0,t/2))):
                s.dort(A,Bb,C_,D_,trim if tip!='b' else (mB or mA),ic0)
            pr=lambda u0,u1,v0,v1,o0,o1,m=trim,ic=ic0:s.pris(at,u0,u1,v0,v1,o0,o1,m,ic)
            if tip in 'kp' and not o.get('sade'): # pervazlar
                w=o.get('per',.09)
                for yz,icc in ((1,icA),(-1,icB)):
                    if (yz>0 and mA is None) or (yz<0 and mB is None): continue
                    oo=(t/2,t/2+.022) if yz>0 else (-t/2-.022,-t/2); alt=h0-(w if tip=='p' else 0)
                    pr(a-w,a,alt,h1+w,*oo,ic=icc); pr(b,b+w,alt,h1+w,*oo,ic=icc); pr(a,b,h1,h1+w,*oo,ic=icc)
                    if tip=='p': pr(a,b,h0-w,h0,*oo,ic=icc)
            if tip=='p':
                if not o.get('sade'): pr(a-.1,b+.1,h0-.035,h0,t/2,t/2+.09,ic=icA)
                f=.045; pr(a,a+f,h0,h1,-.03,.03); pr(b-f,b,h0,h1,-.03,.03); pr(a+f,b-f,h0,h0+f,-.03,.03); pr(a+f,b-f,h1-f,h1,-.03,.03); nx=o.get('nx',1 if b-a<1.05 else 2); ny=o.get('ny',2)
                for i in range(1,nx): u=a+(b-a)*i/nx; pr(u-.014,u+.014,h0+f,h1-f,-.018,.018)
                for i in range(1,ny): v=h0+(h1-h0)*i/ny; pr(a+f,b-f,v-(.022 if i==ny//2 else .012),v+(.022 if i==ny//2 else .012),-.02,.02)
                kir=o.get('kirik',s.r.random()<.22); 
                for i in range(nx):
                    for k in range(ny):
                        if kir and s.r.random()<.7: continue
                        u0,u1=a+(b-a)*i/nx,a+(b-a)*(i+1)/nx; v0,v1=h0+(h1-h0)*k/ny,h0+(h1-h0)*(k+1)/ny; s.C.append([[round(float(z),3) for z in at(u,v,0)] for u,v in ((u0,v0),(u1,v0),(u1,v1),(u0,v1))])
                if not kir and not o.get('carpsiz'): s.K.append([*[round(float(z),3) for z in at((a+b)/2,(h0+h1)/2,0)],round((b-a)/2,3),round((h1-h0)/2,3),.02,round(rot,4),'cam'])
                if o.get('tahta'):
                    nb=o['tahta']; 
                    for i in range(nb): v=h0+(h1-h0)*(i+.5+s.r.uniform(-.2,.2))/nb; e=s.r.uniform(-.09,.09); s.egkutu(at(a-.12,v-e,t/2+.035),at(b+.12,v+e,t/2+.035),.15,.022,'kaba',icA,yan=(n[0],0,n[1]))
                if o.get('perde'):
                    for yy in (0,1):
                        g=(b-a)*o['perde']/2; u0=a-.08 if yy==0 else b+.08-g; m=14; P=[];U=[]
                        for i in range(m+1): u=u0+g*i/m; dal=.035*math.sin(i*1.9+yy)+.01*math.sin(i*3.3); P.append([at(u,h0-.12,-t/2-.08+dal*1.2),at(u,h1+.1,-t/2-.08+dal*.6)]); U.append([(u*1.6,0),(u*1.6,h1-h0+.2)])
                        s.yama(P,U,'keten',icB)
                    s.boru(at(a-.15,h1+.1,-t/2-.08),at(b+.15,h1+.1,-t/2-.08),.012,.012,'cerc',6,icB)
            if tip=='k':
                yon=o.get('yon',1); m=o.get('mod','ic'); pk=at(a if yon>0 else b,h0,0); s.D.append(dict(p=[round(float(z),3) for z in pk],r=round(rot+(0 if yon>0 else math.pi),4),w=round(b-a,3),h=round(h1-h0,3),m=m,ac=o.get('ac',0),kilit=o.get('kilit',''),ad=o.get('ad',''),ters=o.get('ters',0)))
                if o.get('esik',1): pr(a,b,h0-.01,h0+.018,-t/2-.01,t/2+.01,'kaba')
                if m in('dis','cam','metal','celik') and not o.get('ac'): s.engel.append([at(a,h0,0),at(b,h0,0),at(b,h1,0),at(a,h1,0)])
    def pris(s,at,u0,u1,v0,v1,o0,o1,m,ic):
        P=lambda u,v,o:at(u,v,o); j=(s.r.random()*3,s.r.random()*3); dy=(u1-u0)>(v1-v0); w=lambda uz,di:dy and di==0
        s.dort(P(u1,v0,o1),P(u0,v0,o1),P(u0,v1,o1),P(u1,v1,o1),m,ic,j,dy); s.dort(P(u0,v0,o0),P(u1,v0,o0),P(u1,v1,o0),P(u0,v1,o0),m,ic,j,dy)
        s.dort(P(u0,v0,o1),P(u0,v0,o0),P(u0,v1,o0),P(u0,v1,o1),m,ic,j); s.dort(P(u1,v0,o0),P(u1,v0,o1),P(u1,v1,o1),P(u1,v1,o0),m,ic,j)
        s.dort(P(u1,v1,o1),P(u0,v1,o1),P(u0,v1,o0),P(u1,v1,o0),m,ic,j,dy); s.dort(P(u1,v0,o0),P(u0,v0,o0),P(u0,v0,o1),P(u1,v0,o1),m,ic,j,dy)
    def cevre(s,x0,z0,x1,z1,y0,y1,t,mA,mB,k=(),d=(),g=(),b=(),**kw): # açıklık yeri: k,g için x; d,b için z
        h=t/2; f=lambda L,c,i:[(a[0],c(a[1]),*a[2:]) for a in L]
        s.duvar((x0,z0+h),(x1,z0+h),y0,y1,t,mA,mB,f(k,lambda v:v-x0,0),**kw); s.duvar((x1-h,z0),(x1-h,z1),y0,y1,t,mA,mB,f(d,lambda v:v-z0,0),**kw); s.duvar((x1,z1-h),(x0,z1-h),y0,y1,t,mA,mB,f(g,lambda v:x1-v,0),**kw); s.duvar((x0+h,z1),(x0+h,z0),y0,y1,t,mA,mB,f(b,lambda v:z1-v,0),**kw)
    def ara(s,x0,z0,x1,z1,y0,y1,m1,m2=None,ac=(),t=.12): # iç duvar; yer: mutlak x ya da z
        yat=abs(z1-z0)<abs(x1-x0); s.duvar((x0,z0),(x1,z1),y0,y1,t,m1,m2 or m1,[(a[0],a[1]-(x0 if yat else z0),*a[2:]) for a in ac],icA=1,icB=1)
    def doseme(s,x0,z0,x1,z1,y,ust,alt=None,kal=.2,delik=(),ic=1,carp=True,altic=None):
        X=sorted({x0,x1,*[q for h in delik for q in (h[0],h[2])]}); Z=sorted({z0,z1,*[q for h in delik for q in (h[1],h[3])]})
        for a,b in zip(X,X[1:]):
            for c,d in zip(Z,Z[1:]):
                if any(h[0]<=a and b<=h[2] and h[1]<=c and d<=h[3] for h in delik): continue
                if ust: s.dort((a,y,d),(b,y,d),(b,y,c),(a,y,c),ust,ic,(a,-d))
                if alt: s.dort((a,y-kal,c),(b,y-kal,c),(b,y-kal,d),(a,y-kal,d),alt,ic if altic is None else altic,(a,c))
                if carp: s.carp(a,y-kal,c,b,y,d)
        for h in delik:
            for A,Bb in (((h[0],h[1]),(h[2],h[1])),((h[2],h[1]),(h[2],h[3])),((h[2],h[3]),(h[0],h[3])),((h[0],h[3]),(h[0],h[1]))): s.dort((Bb[0],y-kal,Bb[1]),(A[0],y-kal,A[1]),(A[0],y,A[1]),(Bb[0],y,Bb[1]),'cerc',ic)
    def supurgelik(s,x0,z0,x1,z1,y,ac=()): # iç kenar boyunca, kapı boşlukları: (kenar, a, b)
        for k,(a,b,f) in dict(k=(x0,x1,lambda u,v:(u,z0,v,z0+.018)),g=(x0,x1,lambda u,v:(u,z1-.018,v,z1)),b=(z0,z1,lambda u,v:(x0,u,x0+.018,v)),d=(z0,z1,lambda u,v:(x1-.018,u,x1,v))).items():
            c=a
            for q in sorted([(p,r) for kk,p,r in ac if kk==k])+[(b,b)]:
                if q[0]-c>.05: X0,Z0,X1,Z1=f(c,q[0]); s.kutu(X0,y,Z0,X1,y+.1,Z1,'cerc',{'k':'ZY','g':'zY','b':'XY','d':'xY'}[k],1)
                c=q[1]
    def besik(s,x0,z0,x1,z1,y,yuk,sac,mat,duv,yon='x',kal=.1,ic=0,alt='kaba',duvt=.2): # sırt x ya da z boyunca
        f=(lambda a,h,b:(a,h,b)) if yon=='x' else (lambda a,h,b:(b,h,a)); a0,a1,b0,b1=(x0,x1,z0,z1) if yon=='x' else (z0,z1,x0,x1); m=(b0+b1)/2; H=(b1-b0)/2; eg=yuk/H; ys=y-eg*sac; tr=yon!='x'
        def q(A,Bb,C_,D_,mt,**k): s.dort(*( (A,Bb,C_,D_) if not tr else (Bb,A,D_,C_)),mt,ic,**k)
        u0,u1=a0-sac,a1+sac; L=math.hypot(H+sac,yuk+eg*sac); nn=9; 
        for yz in (1,-1):
            kb=m+yz*(H+sac); 
            for i in range(nn): # hafif dalga (çökme) için şerit
                p,r=u0+(u1-u0)*i/nn,u0+(u1-u0)*(i+1)/nn; cg=lambda u:-.05*math.sin((u-u0)/(u1-u0)*math.pi); A,Bb,C_,D_=f(p,ys+kal,kb),f(r,ys+kal,kb),f(r,y+yuk+kal+cg(r),m),f(p,y+yuk+kal+cg(p),m)
                q(*((A,Bb,C_,D_) if yz>0 else (Bb,A,D_,C_)),mat,uv0=((p,0) if (yz>0)!=tr else (-r,0)))
            A,Bb,C_,D_=f(u0,ys,kb),f(u1,ys,kb),f(u1,y+yuk,m),f(u0,y+yuk,m); q(*((Bb,A,D_,C_) if yz>0 else (A,Bb,C_,D_)),alt)
            A,Bb,C_,D_=f(u0,ys-.05,kb),f(u1,ys-.05,kb),f(u1,ys+kal+.02,kb),f(u0,ys+kal+.02,kb); q(*((A,Bb,C_,D_) if yz>0 else (Bb,A,D_,C_)),'cerc')
            for e,uc in ((-1,u0),(1,u1)):
                A,Bb,C_,D_=f(uc,ys-.05,kb),f(uc,y+yuk-.05,m),f(uc,y+yuk+kal+.02,m),f(uc,ys+kal+.02,kb); q(*((A,Bb,C_,D_) if yz*e<0 else (Bb,A,D_,C_)),'cerc')
            aci=math.atan2(yuk,H)*yz; c=f((u0+u1)/2,(ys+y+yuk)/2+kal/2,(kb+m)/2); s.K.append([*[round(v,3) for v in c],*([round((u1-u0)/2,3),.06,round(L/2,3)] if not tr else [round(L/2,3),.06,round((u1-u0)/2,3)]),0,'cati',round(aci if not tr else -aci,4),'x' if not tr else 'z'])
            # oluk
            p,r=f(u0,ys-.02,kb+yz*.05),f(u1,ys-.02,kb+yz*.05); s.boru(p,r,.055,.055,'mavimetal',6,0,False)
        p,r=f(u0,y+yuk+kal+.015,m),f(u1,y+yuk+kal+.015,m); s.egkutu(p,r,.22,.04,'cerc',0)
        for e,uc in ((-1,a0),(1,a1)): # kalkan duvar
            n=8
            for i in range(n):
                g0,g1=b0+(b1-b0)*i/n,b0+(b1-b0)*(i+1)/n; hh=lambda g:y+(H-abs(g-m))*eg; A,Bb,C_,D_=f(uc,y,g0),f(uc,y,g1),f(uc,hh(g1),g1),f(uc,hh(g0),g0); t=(A,Bb,C_,D_) if e<0 else (Bb,A,D_,C_); q(*t,duv,uv0=((g0 if (e<0) else -g1),y))
    def duzcati(s,x0,z0,x1,z1,y,mat='asfalt',par=.5,sac=0,dm='beton'):
        s.doseme(x0-sac,z0-sac,x1+sac,z1+sac,y+.22,mat,dm,.22,ic=0)
        for a in ((x0-sac,z0-sac,x1+sac,z0-sac+.18),(x0-sac,z1+sac-.18,x1+sac,z1+sac),(x0-sac,z0-sac+.18,x0-sac+.18,z1+sac-.18),(x1+sac-.18,z0-sac+.18,x1+sac,z1+sac-.18)): s.kutu(a[0],y,a[1],a[2],y+.22+par,a[3],dm,ic=0,carp=True)
    def merdiven(s,x,z,y0,y1,yon,en,n,adim=.26,mat='parke',yan='siva',ic=1,kork=0,carpma=True): # yon: 'x+','x-','z+','z-' çıkış yönü; x,z: ilk basamak ortası
        d={'x+':(1,0),'x-':(-1,0),'z+':(0,1),'z-':(0,-1)}[yon]; h=(y1-y0)/n; w=en/2
        for i in range(n):
            a,b=i*adim,(i+1)*adim; xa,xb=x+d[0]*a-(w if d[0]==0 else 0),x+d[0]*b+(w if d[0]==0 else 0); za,zb=z+d[1]*a-(w if d[1]==0 else 0),z+d[1]*b+(w if d[1]==0 else 0); X0,X1,Z0,Z1=min(xa,xb),max(xa,xb),min(za,zb),max(za,zb); y=y0+(i+1)*h
            s.kutu(X0,y0 if yan else y-h,Z0,X1,y-.035,Z1,yan or mat,'xXzZ',ic); e=.03; ax=(X0-(e if d[0]>0 else 0),Z0-(e if d[1]>0 else 0),X1+(e if d[0]<0 else 0),Z1+(e if d[1]<0 else 0)); s.kutu(ax[0],y-.035,ax[1],ax[2],y,ax[3],mat,ic=ic)
        L=n*adim; aci=math.atan2(y1-y0,L); c=(x+d[0]*L/2,(y0+y1)/2,z+d[1]*L/2); U=math.hypot(L,y1-y0)/2+.1; t=.15
        if d[0]==0: s.K.append([round(c[0],3),round(c[1]-t*math.cos(aci)+.02,3),round(c[2]+t*math.sin(aci)*d[1],3),w,t,round(U,3),0,'rampa',round(-aci*d[1],4),'x'])
        else: s.K.append([round(c[0]+t*math.sin(aci)*d[0],3),round(c[1]-t*math.cos(aci)+.02,3),round(c[2],3),round(U,3),t,w,0,'rampa',round(aci*d[0],4),'z'])
        if kork:
            for yy in ((-1,1) if kork==2 else (kork if abs(kork)==1 else 1,)):
                o=(0,yy*(w-.05)) if d[0] else (yy*(w-.05),0); p=lambda i,hh:(x+d[0]*i*adim+o[0],y0+i*h+hh,z+d[1]*i*adim+o[1]); s.egkutu(p(.3,.92),p(n-.2,.92),.06,.05,'cerc',ic)
                for i in range(0,n,2): q=p(i+.5,h*.5); s.kutu(q[0]-.018,q[1],q[2]-.018,q[0]+.018,q[1]+.9,q[2]+.018,'cerc','xXzZ',ic)
    def koy(s,a_,x,z,don=0,y=None,ol=1,ic=None,carp=None,eg=None,**k): # eşya
        y=s.y if y is None else y; b=np.array(ES[a_]['b'])*ol; r=math.radians(don); e=dict(a=a_,p=[round(x,3),round(y,3),round(z,3)],r=round(r,4)); 
        if ol!=1: e['s']=ol
        if eg: e['e']=eg
        if ic: e['i']=ic
        if s.ic==0 and not k.get('icerde'): e['d']=1
        k.pop('icerde',None); e.update(k); s.E.append(e); hh=b[4]-b[1]
        if carp is None: carp=hh>.32 and not eg
        if eg is None and max(b[3]-b[0],b[5]-b[2])>.18: s.M.append((x,y,z,r,b,hh))
        if carp: s.K.append([round(x+math.cos(r)*(b[0]+b[3])/2+math.sin(r)*(b[2]+b[5])/2,3),round(y+hh/2,3),round(z-math.sin(r)*(b[0]+b[3])/2+math.cos(r)*(b[2]+b[5])/2,3),round((b[3]-b[0])/2*.94,3),round(hh/2,3),round((b[5]-b[2])/2*.94,3),round(r,4),'esya'])
        return e
    def ganimet(s,tur,x,y,z,don=0): s.S.append([tur,round(x,3),round(y,3),round(z,3),don])
    def isik(s,x,y,z,guc=1,tip='lamba'): s.L.append([x,y,z,guc,tip])
    def izgara(s,x0,z0,x1,z1,y0,h,mat='pas'): pass
    # ------- pişirme -------
    def pisir(s,isin=96,kat=2,zemin=True):
        import trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
        N=len(s.Y); al=[]; W=s.res
        for P,uv,m,ic in s.Y:
            w=max(np.linalg.norm(np.diff(P,axis=0),axis=-1).sum(0).max(),.01); h=max(np.linalg.norm(np.diff(P,axis=1),axis=-1).sum(1).max(),.01); al.append((w,h))
        al=np.array(al); 
        def dene(yog):
            S=np.maximum(2,np.ceil(al*yog).astype(int)+1); S=np.minimum(S,W-4); T=S.copy(); ters=S[:,1]>S[:,0]; T[ters]=T[ters][:,::-1]; sira=np.argsort(-T[:,1]*10000-T[:,0]); yer=np.zeros((N,2),int); x=y=1; raf=0
            for i in sira:
                w,h=T[i]+2
                if x+w>W-1: x=1; y+=raf; raf=0
                if y+h>W-1: return None
                yer[i]=(x,y); x+=w; raf=max(raf,h)
            return S,ters,yer
        lo,hi=.5,40
        for _ in range(12):
            m=(lo+hi)/2
            if dene(m): lo=m
            else: hi=m
        S,ters,yer=dene(lo); s.yog=lo
        # üçgenler
        VV=[];NN=[];UV=[];U2=[];II=[];G=[];ofs=0; TX=[]
        for i,(P,uv,m,ic) in enumerate(s.Y):
            a,b=P.shape[0],P.shape[1]; du=np.gradient(P,axis=0); dv=np.gradient(P,axis=1); n=np.cross(du,dv); l=np.linalg.norm(n,axis=-1,keepdims=True); 
            if (l<1e-9).any(): n=np.where(l<1e-9,n.reshape(-1,3).sum(0),n); l=np.linalg.norm(n,axis=-1,keepdims=True)
            n=n/np.maximum(l,1e-9); w,h=S[i]; x,y=yer[i]; gu=np.linspace(0,1,a); gv=np.linspace(0,1,b); GU,GV=np.meshgrid(gu,gv,indexing='ij'); lu=.5+GU*(w-1); lv=.5+GV*(h-1); lx,ly=(lv,lu) if ters[i] else (lu,lv)
            VV.append(P.reshape(-1,3)); NN.append(n.reshape(-1,3)); UV.append(uv.reshape(-1,2)); U2.append(np.stack([(x+lx)/W,(y+ly)/W],-1).reshape(-1,2)); I=[]
            for q in range(a-1):
                for r in range(b-1): k=ofs+q*b+r; I+= [k,k+b,k+b+1,k,k+b+1,k+1]
            II.append(np.array(I)); G.append((m,ic)); ofs+=a*b
            tu=np.linspace(0,1,w)*(a-1); tv=np.linspace(0,1,h)*(b-1); TU,TV=np.meshgrid(tu,tv,indexing='ij'); iu=np.minimum(TU.astype(int),a-2); iv=np.minimum(TV.astype(int),b-2); fu=(TU-iu)[...,None]; fv=(TV-iv)[...,None]; bl=lambda A:(A[iu,iv]*(1-fu)+A[iu+1,iv]*fu)*(1-fv)+(A[iu,iv+1]*(1-fu)+A[iu+1,iv+1]*fu)*fv
            ic_=lambda A,k:np.clip(A,k,1-k); pp=bl(P); nn=bl(n); nn/=np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-9)
            # kenar örneklerini içeri çek
            mer=P.reshape(-1,3).mean(0); pp=pp+(mer-pp)*np.minimum(.5,.02/np.maximum(np.linalg.norm(mer-pp,axis=-1,keepdims=True),1e-3)); XX,YY=np.meshgrid(np.arange(w),np.arange(h),indexing='ij'); px,py=(YY,XX) if ters[i] else (XX,YY); TX.append((pp.reshape(-1,3),nn.reshape(-1,3),((y+py)*W+x+px).reshape(-1),np.full(w*h,ALB.get(m,.22))))
        VV=np.concatenate(VV);NN=np.concatenate(NN);UV=np.concatenate(UV);U2=np.concatenate(U2)
        F=np.concatenate(II).reshape(-1,3); nf=len(F); RV=[VV]; RF=[F]; o=len(VV); fal=np.concatenate([np.full(len(I)//3,ALB.get(m,.22)) for I,(m,_) in zip(II,G)])
        def ek(q):
            nonlocal o; RV.append(np.array(q,float)); RF.append(np.array([[0,1,2],[0,2,3]])+o); o+=4
        for q in s.engel: ek(q)
        for x,y,z,r,b,hh in s.M: # eşya gölgesi
            c,sn=math.cos(r),math.sin(r); g=lambda a,h,d:(x+a*c+d*sn,y+h,z-a*sn+d*c); k=.9; b=b*np.array([k,1,k,k,.97,k]); al_=.06 if hh>.4 else .015
            q=[g(b[i],h,b[j]) for h in (al_,b[4]) for i,j in ((0,2),(3,2),(3,5),(0,5))]
            for f in ((0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)): ek([q[i] for i in f])
        R=RayMeshIntersector(trimesh.Trimesh(np.concatenate(RV),np.concatenate(RF),process=False)); RVv=np.concatenate(RV)
        P=np.concatenate([t[0] for t in TX]);Nn=np.concatenate([t[1] for t in TX]);ix=np.concatenate([t[2] for t in TX]); L=np.zeros((W*W,2)); rng=np.random.default_rng(3)
        lam=[l for l in s.L]
        def dogrudan(p,n): # lambalar
            e=np.zeros(len(p))
            for x,y,z,g,_ in lam:
                d=np.array([x,y,z])-p; D=np.linalg.norm(d,axis=1); dn=d/np.maximum(D,1e-3)[:,None]; c=(dn*n).sum(1) if n is not None else np.full(len(p),.5); i=np.where((c>0)&(D<16))[0]
                if not len(i): continue
                hit=R.intersects_any(p[i]+(n[i] if n is not None else 0)*.004,dn[i]*1.0) if False else None
                loc=R.intersects_first(p[i]+dn[i]*.01,dn[i]); ok=loc<0
                if (~ok).any():
                    j=np.where(~ok)[0]; t=RVv[np.concatenate(RF)[loc[j]]]; nr=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]); dd=((t[:,0]-p[i][j])*nr).sum(1)/np.where(np.abs((dn[i][j]*nr).sum(1))<1e-9,1e-9,(dn[i][j]*nr).sum(1)); ok[j]=dd>D[i][j]-.12
                e[i]+=ok*g*c[i]/(D[i]**2*.35+.25)
            return e
        AF=np.concatenate(RF)
        def topla(p,n,LL,ns): # yarımküre örnekleme
            m=len(p); t=np.zeros((m,2)); hem=0 if n is not None else 1
            for k in range(ns):
                u1=rng.random(m); u2=rng.random(m)*2*np.pi; rr=np.sqrt(u1); a=np.stack([rr*np.cos(u2),rr*np.sin(u2),np.sqrt(1-u1)],1)
                if n is None: v=rng.normal(size=(m,3)); d=v/np.linalg.norm(v,axis=1,keepdims=True); d[:,1]=np.where(rng.random(m)<.4,np.abs(d[:,1]),d[:,1]); o=p
                else: h=np.where(np.abs(n[:,:1])>.9,[[0,1,0]],[[1,0,0]]); T=np.cross(n,h); T/=np.linalg.norm(T,axis=1,keepdims=True); Bt=np.cross(n,T); d=T*a[:,:1]+Bt*a[:,1:2]+n*a[:,2:]; o=p+n*.004
                f=R.intersects_first(o,d); g=f<0; up=d[:,1]>0
                if zemin: t[:,0]+=np.where(g,np.where(up,1,.14),0)
                h=np.where((f>=0)&(f<nf))[0]
                if len(h):
                    tr=F[f[h]]; A,B_,C_=VV[tr[:,0]],VV[tr[:,1]],VV[tr[:,2]]; e1,e2=B_-A,C_-A; nr=np.cross(e1,e2); dn=(d[h]*nr).sum(1); tt=((A-o[h])*nr).sum(1)/np.where(np.abs(dn)<1e-12,1e-12,dn); q=o[h]+d[h]*tt[:,None]-A; d00=(e1*e1).sum(1);d01=(e1*e2).sum(1);d11=(e2*e2).sum(1);d20=(q*e1).sum(1);d21=(q*e2).sum(1);de=np.maximum(d00*d11-d01*d01,1e-12);v=np.clip((d11*d20-d01*d21)/de,0,1);w=np.clip((d00*d21-d01*d20)/de,0,1); uv=U2[tr[:,0]]*(1-v-w)[:,None]+U2[tr[:,1]]*v[:,None]+U2[tr[:,2]]*w[:,None]; c=np.clip((uv*W).astype(int),0,W-1); on=dn<0; t[h]+=LL[c[:,1]*W+c[:,0]]*(fal[f[h]]*on)[:,None]
                e=np.where(f>=nf)[0]; 
                if len(e): t[e]+=.03
            return t/ns
        Ld=np.zeros((W*W,2)); 
        if lam: Ld[ix,1]=dogrudan(P,Nn)
        for k in range(kat):
            son=k==kat-1; t=topla(P,Nn,L if k else Ld,isin if son else 24); L=np.zeros_like(L); L[ix]=t; L[:,1]+=Ld[:,1]
        im=L.reshape(W,W,2); dolu=np.zeros(W*W,bool); dolu[ix]=True; dolu=dolu.reshape(W,W)
        from scipy.ndimage import distance_transform_edt, median_filter
        id_=distance_transform_edt(~dolu,return_distances=False,return_indices=True); im=im[id_[0],id_[1]]
        q=lambda x,m:(np.sqrt(np.clip(x/m,0,1))*255+.5).astype(np.uint8); from PIL import Image
        Image.fromarray(np.dstack([q(im[...,0],1),q(im[...,1],4),np.zeros((W,W),np.uint8)])).save(CIK+s.ad+'.webp',quality=92,method=5)
        # ışık ızgarası + eşya ışığı
        lo,hi=VV[:,:].min(0)-.4,VV.max(0)+.4; hu=.9; D=np.maximum(2,np.ceil((hi-lo)/hu).astype(int)+1); D=np.minimum(D,[48,14,48]); gx=np.stack(np.meshgrid(*[np.linspace(lo[i],hi[i],D[i]) for i in range(3)],indexing='ij'),-1).reshape(-1,3); pr=topla(gx,None,L,40)*1.25
        if lam: pr[:,1]+=dogrudan(gx,None)
        if s.E:
            ep=np.array([[e['p'][0],e['p'][1]+min(.9,(ES[e['a']]['b'][4])*.6)+.08,e['p'][2]] for e in s.E]); eg=topla(ep,None,L,64)*1.25; 
            if lam: eg[:,1]+=dogrudan(ep,None)
            for e,g in zip(s.E,eg): e['g']=[round(min(1,float(g[0])),3),round(min(4,float(g[1])),3)]
        # yaz: malzemeye göre grupla
        an=sorted(set(G)); IX=[];gr=[];o=0
        for a in an:
            t=np.concatenate([I for I,g in zip(II,G) if g==a]); gr.append([a[0],a[1],o,len(t)]); IX.append(t); o+=len(t)
        IX=np.concatenate(IX); hd=dict(gr=gr,nv=len(VV),ni=len(IX),K=s.K,E=s.E,D=s.D,C=s.C,L=s.L,S=s.S,O=s.O,iz=dict(lo=[round(float(v),3) for v in lo],hi=[round(float(v),3) for v in hi],n=[int(v) for v in D]),kut=[round(float(v),3) for v in (*VV.min(0),*VV.max(0))])
        hj=json.dumps(hd,separators=(',',':'),ensure_ascii=False).encode(); hj+=b' '*((4-len(hj)%4)%4); pd=lambda b:b+b'\0'*((4-len(b)%4)%4)
        b=struct.pack('<I',len(hj))+hj+VV.astype('<f4').tobytes()+UV.astype('<f4').tobytes()+(U2*65535+.5).astype('<u2').tobytes()+pd((NN*127).round().astype('i1').tobytes())+IX.astype('<u4').tobytes()+pd(np.stack([q(pr[:,0],1),q(pr[:,1],4)],1).tobytes())
        open(CIK+s.ad+'.bin','wb').write(gzip.compress(b,9)); print(s.ad,'yama',N,'kose',len(VV),'ucgen',len(IX)//3,'yog %.1f'%s.yog,'KB',os.path.getsize(CIK+s.ad+'.bin')//1024,os.path.getsize(CIK+s.ad+'.webp')//1024,'esya',len(s.E),'kapi',len(s.D),flush=True)
