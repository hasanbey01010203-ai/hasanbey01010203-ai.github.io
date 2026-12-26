import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from esya import *
import esya
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/a/')
ODA={ # x0,z0,x1,z1,yükseklik, duvar kağıdı, zemin, alt kaplama
 'hol':(-5,-4,5,7,4.6,'kagit_kirmizi','parke','lambri'),'kutuphane':(-13,1,-5,7,3.2,'kagit_yesil','parke','lambri'),'calisma':(-13,-4,-5,1,3.2,'kagit_yesil','parke','lambri'),
 'yemek':(5,1,13,7,3.2,'kagit_altin','parke','lambri'),'mutfak':(5,-4,13,1,3.2,'siva_d','karo','fayans'),'koridor':(-13,-6.5,13,-4,3.2,'kagit_kirmizi','parke','lambri'),
 'yatak':(-13,-12.5,-6,-6.5,3.2,'kagit_mavi','parke','lambri'),'banyo':(-6,-12.5,-2,-6.5,3.2,'siva_d','karo','fayans'),'cocuk':(-2,-12.5,5,-6.5,3.2,'kagit_cocuk','parke','lambri_a'),'ayna':(5,-12.5,13,-6.5,3.2,'kagit_mor','parke','lambri')}
# yatay duvarlar: z, x0, x1, küçük-z odası, büyük-z odası, açıklıklar (tür, konum, genişlik)
K,P_='kapi','pen'
YAT=[(7,-13,-5,'kutuphane',None,[(P_,-9,1.15)]),(7,-5,5,'hol',None,[('ana',0,1.9),(P_,-3.1,1.15),(P_,3.1,1.15)]),(7,5,13,'yemek',None,[(P_,9,1.15)]),
 (1,-13,-5,'calisma','kutuphane',[(K,-7.2,1.2)]),(1,5,13,'mutfak','yemek',[(K,7.2,1.2)]),(-4,-13,-5,'koridor','calisma',[(K,-10,1.2)]),(-4,-5,5,'koridor','hol',[(K,-3.7,1.2),(K,3.7,1.2)]),(-4,5,13,'koridor','mutfak',[(K,10,1.2)]),
 (-6.5,-13,-6,'yatak','koridor',[(K,-8,1.2)]),(-6.5,-6,-2,'banyo','koridor',[(K,-4,1.2)]),(-6.5,-2,5,'cocuk','koridor',[(K,1.5,1.2)]),(-6.5,5,13,'ayna','koridor',[(K,11,1.2)]),
 (-12.5,-13,-6,None,'yatak',[(P_,-7.4,1.15)]),(-12.5,-6,-2,None,'banyo',[(P_,-4,1.15)]),(-12.5,-2,5,None,'cocuk',[(P_,2.8,1.15)]),(-12.5,5,13,None,'ayna',[])]
DIK=[(-13,1,7,None,'kutuphane',[(P_,2.6,1.15),(P_,5.4,1.15)]),(-13,-4,1,None,'calisma',[(P_,-1.5,1.15)]),(-13,-6.5,-4,None,'koridor',[(P_,-5.25,1.15)]),(-13,-12.5,-6.5,None,'yatak',[(P_,-8.6,1.15)]),
 (13,1,7,'yemek',None,[(P_,2.6,1.15),(P_,5.4,1.15)]),(13,-4,1,'mutfak',None,[(P_,-1.5,1.15)]),(13,-6.5,-4,'koridor',None,[(P_,-5.25,1.15)]),(13,-12.5,-6.5,'ayna',None,[]),
 (-5,1,7,'kutuphane','hol',[(K,4,1.2)]),(-5,-4,1,'calisma','hol',[(K,-1.5,1.2)]),(5,1,7,'hol','yemek',[(K,4,1.2)]),(5,-4,1,'hol','mutfak',[(K,-1.5,1.2)]),
 (-6,-12.5,-6.5,'yatak','banyo',[(K,-11,1.2)]),(-2,-12.5,-6.5,'banyo','cocuk',[]),(5,-12.5,-6.5,'cocuk','ayna',[(K,-11,1.2)])]
T=.1; KH=2.25; PY,PH=.75,1.75; WY=1.05
Q=[]; RECT=[]   # yüzeyler ve ışık haritası dikdörtgenleri
def yuzey(p0,u,v,n,L,Hh,parca,room):
    """p0 + u*a + v*b; parca: [(a0,b0,a1,b1,mat,uvfn)]"""
    ri=len(RECT); RECT.append((L,Hh))
    for a0,b0,a1,b1,mat,uv in parca:
        if a1-a0<1e-4 or b1-b0<1e-4: continue
        Q.append(([p0+u*a+v*b for a,b in ((a0,b0),(a1,b0),(a1,b1),(a0,b1))],n,mat,[uv(a,b) for a,b in ((a0,b0),(a1,b0),(a1,b1),(a0,b1))],ri,[(a0,b0),(a1,b0),(a1,b1),(a0,b1)],room))
KAPI=[];PEN=[];DUVAR=[]
def duvar(ax,c,a0,a1,rn,rp,ops):
    """ax 'x': duvar x boyunca (z=c)."""
    u=np.array([1,0,0.]) if ax=='x' else np.array([0,0,1.]); nn=np.array([0,0,1.]) if ax=='x' else np.array([1.,0,0]); up=np.array([0,1.,0]); base=nn*c
    s=a0; cut=[]
    for t,p,w in sorted(ops,key=lambda o:o[1]):
        if t!=P_: cut.append((s,p-w/2)); s=p+w/2
    cut.append((s,a1))
    for x0,x1 in cut: DUVAR.append([x0-T,c-T,x1+T,c+T] if ax=='x' else [c-T,x0-T,c+T,x1+T])
    for sg,room in ((-1,rn),(1,rp)):
        if room is None: continue
        H=ODA[room][4]; wp,low=ODA[room][5],ODA[room][7]; wy=1.5 if low=='fayans' else WY; b0,b1=a0+T,a1-T; L=b1-b0
        flip=(ax=='x')==(sg<0)     # u yönü: normal'e göre sağa
        p0=base+nn*sg*T+u*(b1 if flip else b0); uu=-u if flip else u
        A=lambda q:(b1-q) if flip else (q-b0)
        hol=[]
        for t,p,w in ops: l,r=sorted((A(p-w/2),A(p+w/2))); hol.append((l,r,0 if t!=P_ else PY,KH if t==K else (2.7 if t=='ana' else PY+PH)))
        xs=sorted({0,L,*[q for h in hol for q in h[:2]]}); ys=sorted({0,wy,H,*[q for h in hol for q in h[2:]]}); pr=[]; cx=lambda a:a
        uvl=(lambda a,b:(a/.8,b/WY)) if low!='fayans' else (lambda a,b:(a/1.2,b/1.2)); uvu=(lambda a,b:(a/1.15,b/1.15)) if wp!='siva_d' else (lambda a,b:(a/3,b/3))
        for i in range(len(xs)-1):
            for j in range(len(ys)-1):
                mx,my=(xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2
                if any(h[0]<mx<h[1] and h[2]<my<h[3] for h in hol): continue
                pr.append((xs[i],ys[j],xs[i+1],ys[j+1],low if my<wy else wp,uvl if my<wy else uvu))
        yuzey(p0,uu,up,nn*sg,L,H,pr,room)
        # süpürgelik, kuşak, korniş
        C.room=room; ry=math.atan2((nn*sg)[0],(nn*sg)[2]); mt='ahsap' if low!='lambri_a' else 'boya_b'
        with at(*(p0),ry=ry):
            segs=[];s=0
            for h in sorted(hol): 
                if h[2]==0: segs.append((s,h[0]-.17)); s=h[1]+.17
            segs.append((s,L))
            for x0,x1 in segs:
                if x1-x0<.05: continue
                m=(x0+x1)/2; box((m,.08,.014),(x1-x0,.16,.028),mt,.008); box((m,.012,.026),(x1-x0,.024,.03),mt,.006)
            segs=[];s=0
            for h in sorted(hol):
                if h[2]<wy<h[3]: segs.append((s,h[0]-.17)); s=h[1]+.17
            segs.append((s,L))
            for x0,x1 in segs:
                if x1-x0<.05: continue
                m=(x0+x1)/2; box((m,wy,.018),(x1-x0,.045,.036),mt if low!='fayans' else 'fayans_k',.01); 
                if low!='fayans': box((m,wy-.04,.01),(x1-x0,.05,.02),mt,.006)
            box((L/2,H-.05,.03),(L,.1,.06),'siva_k',.02); box((L/2,H-.13,.02),(L,.07,.04),'siva_k',.015)
            if H>4:
                for x in np.arange(.25,L,.5): box((x,H-.2,.04),(.09,.12,.08),'siva_k',.015)
    room=rp or rn; C.room=room; ry=0 if ax=='x' else pi/2
    for t,p,w in ops:
        q=(p,0,c) if ax=='x' else (c,0,p)
        if t==P_:
            inn=1 if rp else -1; r=(0 if inn>0 else pi) if ax=='x' else (pi/2 if inn>0 else -pi/2)
            with at(*q,ry=r): pencere(w,PY,PH); 
            with at(*(np.array(q)+nn*inn*T),ry=r): perde(w+.35,2.86,int(rng.random()<.5))
            PEN.append([*q,r])
        elif t==K:
            with at(*q,ry=ry): kapikasa(w)
            KAPI.append({'x':q[0],'z':q[2],'ax':ax,'w':w,'a':rn,'b':rp})
        else:
            with at(*q,ry=ry): kapikasa(w,2.7)
for z,x0,x1,a,b,o in YAT: duvar('x',z,x0,x1,a,b,o)
for x,z0,z1,a,b,o in DIK: duvar('z',x,z0,z1,a,b,o)
for r,(x0,z0,x1,z1,h,wp,fl,lo) in ODA.items():
    w,d=x1-x0,z1-z0; uvf=(lambda a,b:(a/2,b/2)); yuzey(np.array([x0,0,z1],float),np.array([1.,0,0]),np.array([0,0,-1.]),np.array([0,1.,0]),w,d,[(0,0,w,d,fl,uvf)],r); yuzey(np.array([x0,h,z0],float),np.array([1.,0,0]),np.array([0,0,1.]),np.array([0,-1.,0]),w,d,[(0,0,w,d,'siva',lambda a,b:(a/3.2,b/3.2))],r)
# ---- kapı kanatları (ayrı parça), ana kapı
C.room='kanat'; kapikanat(); C.room='hol'
with at(0,0,7,ry=pi):
    for s in (0,1):
        with at(-.93 if s==0 else .93,0,0,ry=0 if s==0 else pi): kapikanat(.925,2.66)
    [box((0,y,.09),(1.5,.13,.05),'ahsap',.01,(0,0,.06*s)) for y,s in ((1.05,1),(1.75,-1.4))]
def hali(x,z,w,d,ry=0,m='hali'):
    with at(x,.012,z,ry=ry):
        n=int(d/.25); s=rng.random()*9
        nu=max(6,int(w/.25)); G=[((.5-i/nu)*w,.004*sin(j/n*17+s)*sin(i/nu*9)+.006,(j/n-.5)*d) for i in range(nu+1) for j in range(n+1)]; V,N,F=smooth(G,[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(nu) for j in range(n)],80); V=np.asarray(V); add(V,N,F,m,np.c_[.5-V[:,0]/w,.5-V[:,2]/d])
        [box((0,.002,s2*d/2),(w,.006,.05),'puskul',.001) for s2 in (-1,1)]
AY=[]   # aynalar: id, merkez, yön açısı, w,h, oda
def ayna(x,y,z,ry,w,h,cer=True,buyuk=0):
    AY.append({'x':x,'y':y,'z':z,'ry':ry,'w':w,'h':h,'oda':C.room,'b':buyuk})
    if cer:
        with at(x,y,z,ry=ry): 
            with at(0,0,-.03): cerceve(w,h,.1,'altin',.06)
def tb(x,y,z,ry,w,h,k):
    with at(x,y,z,ry=ry,rz=rng.uniform(-.03,.05)): tablo(w,h,k)
IS=[] # kırık yerleri; NT: not yerleri
KIR=[];NT=[]
def kirik(x,y,z,zor=0): KIR.append([*pt(x,y,z),C.room,zor])
def notk(x,y,z,ry=0): NT.append([*pt(x,y,z),ry,C.room])
# ===== HOL
C.room='hol'
with at(0,0,-3.9): buyukayna()
ayna(0,.42+1.65,-3.86,0,2.3,3.3,False,1); hali(0,2.0,2.5,6.4)
for x in (-1.95,1.95):
    with at(x,0,-3.3): samdan()
for x in (-3.3,3.3):
    for z in (-.4,3.6):
        with at(x,0,z): sutun(4.6)
with at(0,4.6,1.7): avize()
with at(-4.66,0,1.5,ry=pi/2): saat()
with at(4.68,0,1.2,ry=-pi/2): konsol()
with at(4.68,.85,1.2,ry=-pi/2): vazo(1.2); 
with at(4.66,.85,.82): kirik(0,.03,0)
with at(4.2,0,6.0,ry=-2.2): ortulu(.95,.95,1.1)
with at(-4.3,0,6.1,ry=.4): kasa_t(.55)
with at(-4.3,.55,6.1): notk(0,.01,0,.3)
with at(-4.35,0,5.4): kasa_t(.4)
tb(-4.88,2.3,-.0,pi/2,.8,1.05,0); tb(4.88,2.35,-2.95,-pi/2,.7,.9,1); tb(-4.88,3.45,2.5,pi/2,1.5,1.0,2); tb(4.88,3.45,2.0,-pi/2,1.5,1.0,3)
with at(-4.2,0,-3.4): moloz(10,.5); kirik(.1,.03,.2)
# ===== KÜTÜPHANE
C.room='kutuphane'
for x in (-12.35,-11.3,-10.25,-9.2):
    with at(x,0,1.29): kitaplik()
for x in (-12.35,-11.3,-6.75,-5.7):
    with at(x,0,6.71,ry=pi): kitaplik()
for z in (3.3,4.35):
    with at(-10.4,0,z,ry=pi/2): kitaplik(1.0,2.3)
    with at(-10.75,0,z,ry=-pi/2): kitaplik(1.0,2.3)
hali(-7.8,4.1,2.4,3.4)
with at(-8.4,0,5.3,ry=2.5): koltuk()
with at(-8.6,0,3.1,ry=.7): koltuk()
with at(-7.1,0,4.4): masa(.8,.8,.68); kirik(.2,.71,.2); 
with at(-7.2,.68,4.3): samdan_k(3)
with at(-6.9,.68,4.15): notk(0,.004,0,.5)
with at(-11.9,0,4.0,ry=.3): kasa_t(.5); 
with at(-11.9,.5,4.0): kirik(0,.03,0)
[box((rng.uniform(-9.3,-6.4),.02+.03*(i%2),rng.uniform(2.2,6)),(.16,.035,.23),'kitap%d'%(i%5),.004,(0,rng.random()*3,0),sub=1) for i in range(14)]
with at(-5.25,0,2.0): ayak(0,0,.9,.05); box((0,.92,0),(.36,.04,.36),'ahsap',.01); carp(-.18,-.18,.18,.18,1)
with at(-5.25,.94,2.0): samdan_k(1)
# ===== ÇALIŞMA
C.room='calisma'
with at(-7.2,0,-3.88): somine()
tb(-7.2,2.25,-3.88,0,1.15,.8,4)
with at(-9.9,0,-.9,ry=0): masa(1.9,.9,.78); [box((s*.6,.4,0),(.5,.62,.8),'ahsap',.01) for s in (-1,1)]
with at(-9.9,.78,-.9): kirik(.6,.03,-.1); notk(-.1,.004,.05,.2)
with at(-10.5,.78,-1.1): samdan_k(1)
[box((-9.5+rng.uniform(-.35,.35),.785+.002*i,-.85+rng.uniform(-.2,.25)),(.21,.001,.29),'kagitk',0,(0,rng.random()*3,0),sub=1) for i in range(9)]
with at(-9.9,0,-.05,ry=pi+.3): sandalye(cp=True)
with at(-12.5,0,-3.5,ry=0): celikkasa()
KASA=[-12.5,.45,-3.18,0]
for x in (-12.35,-11.3,-10.25,-9.2):
    with at(x,0,.71,ry=pi): kitaplik()
with at(-6.0,0,-.2,ry=-2.3): koltuk()
hali(-7.6,-1.6,2.2,3.0,.0)
with at(-5.35,0,.55): vazo(1.6,False); kirik(-.65,.03,-.75)
with at(-12.6,0,.0): kasa_t(.45)
# ===== YEMEK
C.room='yemek'
with at(9.3,0,4.6): masa(3.6,1.15,.76)
for i in range(4):
    for s in (-1,1):
        if (i,s)==(2,1): continue
        with at(7.95+i*.9+rng.uniform(-.05,.05),0,4.6+s*.82,ry=(pi if s>0 else 0)+rng.uniform(-.25,.25)): sandalye(cp=True)
with at(11.1,0,6.3,ry=1.1,rx=0): 
    with at(0,.22,0,rx=pi/2*.98): sandalye()
for x in (8.5,10.2):
    with at(x,.76,4.6): samdan_k(3)
for i in range(4):
    for s in (-1,1):
        with at(7.95+i*.9,.76,4.6+s*.38): lathe([(.05,0),(.055,.004),(.115,.014),(.125,.018),(.06,.008)],'porselen',seg=20,cap=False); [box((q*.16,.004,0),(.012,.004,.19),'gumus',.001,sub=1) for q in (-1,1)]; lathe([(.03,0),(.004,.008),(.004,.08),(.03,.11),(.034,.16),(.03,.16),(.026,.115)],'cam',(.15,0,-s*.16),12,cap=False)
with at(9.35,.76,4.6): vazo(1.0); kirik(.0,.03,.3); notk(-.45,.004,-.1,1.2)
with at(9.8,0,1.36): sifon(1.7,.98,.5)
ayna(9.8,1.95,1.13,0,1.3,1.1)
with at(9.3,.98,1.3): samdan_k(1); 
with at(10.3,.98,1.36): kirik(0,.03,.05); sise()
with at(6.0,0,6.67,ry=pi): dolap(1.3,2.1,.5)
with at(12.6,0,4.0,ry=-pi/2): ortulu(1.1,.6,1.2)
hali(9.3,4.6,2.9,5.0,pi/2); tb(12.88,2.0,4.0,-pi/2,.7,.9,5); tb(5.12,2.0,2.1,pi/2,.7,.9,0)
with at(9.3,3.2,4.6): 
    with at(k=.8): avize()
# ===== MUTFAK
C.room='mutfak'
with at(10.6,0,.6,ry=pi): tezgah(3.6)
with at(12.6,0,-3.0,ry=-pi/2): ocak()
with at(12.55,.835,-3.24): tencere(.13,.15)
with at(12.5,.83,-2.8): tencere(.1,.09)
with at(8.4,0,-1.9): masa(1.7,.85,.8)
with at(8.4,.8,-1.9): kirik(-.5,.03,.1); notk(.4,.004,.1,2); [sise(1,('sise','sise_k')[i%2]) for i in ()]
for i,(x,z) in enumerate(((8.0,-2.1),(8.13,-2.02),(8.9,-1.7),(11.2,.62),(11.35,.7),(9.4,.68))):
    with at(x,.8 if z<0 else .905,z): sise(1+.1*(i%3),('sise','sise_k')[i%2])
with at(8.7,.8,-2.1): samdan_k(1)
with at(10.1,.905,.65): tencere(.14,.1); kirik(.35,.03,.05)
with at(5.5,0,-3.5): fici()
with at(6.15,0,-3.55,ry=.2): kasa_t(.55)
with at(6.15,.55,-3.55,ry=.6): kasa_t(.38); kirik(0,.42,0)
with at(5.5,0,.5,ry=.1): kasa_t(.6)
[box((8.6+i*.55,2.05,.83),(.52,.03,.26),'ahsap',.005) for i in range(7)]
for i in range(9):
    with at(8.55+i*.42,2.07,.83): (tencere(.07+.02*(i%2),.1) if i%3 else sise(.9))
# ===== KORİDOR
C.room='koridor'
hali(-6.2,-5.25,1.3,8.6,pi/2); hali(6.2,-5.25,1.3,8.6,pi/2)
for x in (-6.9,6.9): ayna(x,1.6,-4.13,pi,.95,1.7)
ayna(0,1.6,-4.13,pi,1.1,1.7)
for x in (-10.4,-6.0,-1.3,4.4,8.4):
    with at(x,1.75,-6.39): aplik()
with at(-6.0,0,-6.2): konsol(1.0,.32)
with at(-6.0,.85,-6.2): vazo(1); kirik(.3,.03,0)
with at(6.3,0,-6.15): kasa_t(.4)
with at(6.3,.4,-6.15): kirik(0,.03,0); notk(.0,.005,0,.1)
tb(-9.4,1.9,-4.12,pi,.6,.8,1) if 0 else None
tb(-1.3+1.2,2.0,-6.38,0,.7,.9,2); tb(7.4,2.0,-6.38,0,.7,.9,4); tb(-11.6,1.95,-6.38,0,.8,1.0,5)
with at(12.2,0,-4.4): ortulu(.7,.6,1.7,1)
# ===== YATAK ODASI
C.room='yatak'
with at(-10.6,0,-11.3): yatak()
hali(-10.4,-9.1,3.0,2.2)
with at(-9.3,0,-12.2): sifon(.5,.6,.42)
with at(-9.3,.6,-12.2): samdan_k(3); notk(-.1,.004,.13,.4)
with at(-12.35,0,-6.85,ry=pi): dolap(1.2,2.2,.6)
with at(-6.36,0,-8.5,ry=-pi/2): konsol(1.2,.45,.76)
ayna(-6.13,1.55,-8.5,-pi/2,.85,1.05)
with at(-6.36,.76,-8.9): samdan_k(1); 
with at(-6.4,.76,-8.2): kirik(0,.03,0); sise(.5)
with at(-7.05,0,-8.45,ry=pi/2+.2): tabure()
with at(-12.3,0,-10.2): kasa_t(.4); 
with at(-12.3,.4,-10.2): kirik(0,.03,0)
with at(-6.8,0,-12.0,ry=.5): elbiseli()
tb(-12.88,1.95,-11.0,pi/2,.7,.9,3)
# ===== BANYO
C.room='banyo'
with at(-2.75,0,-10.0): kuvet(); kirik(0,.5,.1)
with at(-2.38,0,-7.7,ry=-pi/2): lavabo()
ayna(-2.13,1.62,-7.7,-pi/2,.7,.95)
with at(-5.6,0,-7.1): kasa_t(.4)
with at(-5.6,.4,-7.1): notk(0,.005,0,1); samdan_k(1)
with at(-5.75,0,-9.4): sifon(.4,.9,.5) if 0 else None; ayak(0,0,1.0,.03,'demir'); [tube([(0,y,-.3),(0,y,.3)],.012,'demir',7) for y in (.7,1.0)]; grid(lambda u,v:(.015*(1 if v<.5 else -1),1.0-.5*abs(v-.5)*1.6+.0,(u-.5)*.45),8,10,'kumas_b',True)
with at(-5.5,0,-12.1): kirik(0,.03,0); moloz(6,.35)
# ===== ÇOCUK ODASI
C.room='cocuk'
for x in (-1.2,.5):
    with at(x,0,-11.6): yatak(1.0,1.7,False)
with at(-.35,0,-12.2): sifon(.45,.55,.4)
with at(-.35,.55,-12.15): bebek(1.15); 
with at(2.7,0,-9.2,ry=-.7): at_oyuncak()
hali(1.6,-9.3,3.0,2.4,pi/2)
with at(-1.7,0,-8.4,ry=pi/2): sifon(1.2,.9,.45)
with at(-1.7,.9,-8.7,ry=pi/2): bebek(1,'elbise_k')
with at(-1.7,.9,-8.0): kirik(0,.03,0); box((0,.06,-.0),(.0,.0,.0),'ahsap',0) if 0 else None
MUZIK=[-1.68,.9,-8.25]
with at(4.6,0,-8.3,ry=-pi/2): bebekevi()
with at(4.55,0,-9.0): kirik(0,.03,0)
with at(4.4,0,-7.1,ry=-2.4): sandalye('kumas_k',True)
with at(4.4,.5,-7.1,ry=-2.4): bebek(1.3)
with at(3.9,0,-12.05): besik()
for i in range(17): kup(1.2+.5*cos(i*1.9)*(1+i*.06),-8.6+.45*sin(i*2.3)*(1+i*.05),0,i*.9)
kup(1.25,-8.65,.0,.2); kup(1.26,-8.64,.075,.7); kup(1.25,-8.66,.15,.1)
with at(1.8,.02,-8.3): notk(0,.0,0,2.2)
with at(-.35,.55,-12.0): kirik(.12,.03,.1)
# ===== AYNALI ODA
C.room='ayna'
for x,z,r in ((6.4,-9.0,.9),(8.6,-11.4,.1),(10.8,-9.9,-.75),(8.3,-7.4,2.9)):
    with at(x,0,z,ry=r): boyaynasi(.7,1.65)
    ayna(x+sin(r)*.006,1.65/2+.22,z+cos(r)*.006,r,.7,1.65,False)
with at(12.3,0,-11.9,ry=-.0): 
    with at(-.1,0,-.2): piyano()
with at(12.2,0,-11.0): tabure()
with at(12.2,1.29,-12.2): samdan_k(3); kirik(-.45,.03,.05)
for x,z,r in ((6.0,-11.9,.4),(12.4,-8.6,-1.2)):
    with at(x,0,z,ry=r): elbiseli()
with at(6.9,0,-12.0,ry=0): manken()
with at(5.6,0,-7.0,ry=.6): ortulu(.9,.5,1.9,1)
with at(9.9,0,-12.0): ortulu(.8,.5,1.8,1)
with at(12.5,0,-7.0): kasa_t(.45)
with at(12.5,.45,-7.0): kirik(0,.03,0); notk(0,.005,0,.6)
with at(6.3,0,-10.3): kirik(0,.03,0)
C.room='hol'
# ===== mesh, malzeme, pişirme
if __name__=='__main__':
    import bpy, cv2, time
    HIZ='hizli' in sys.argv; S=1024 if HIZ else 2048; SPP=24 if HIZ else 64
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.max_bounces=5; cy.diffuse_bounces=4; cy.sample_clamp_indirect=6; cy.sample_clamp_direct=0; cy.samples=SPP; cy.use_adaptive_sampling=False
    RGB={'parke':(.16,.09,.05),'lambri':(.1,.05,.03),'lambri_a':(.45,.42,.36),'siva':(.5,.46,.4),'siva_d':(.45,.42,.36),'siva_k':(.5,.47,.42),'siva_e':(.5,.47,.42),'karo':(.25,.24,.22),'fayans':(.4,.48,.44),'kagit_kirmizi':(.25,.06,.05),'kagit_yesil':(.1,.16,.1),'kagit_altin':(.32,.22,.1),'kagit_mavi':(.1,.14,.22),'kagit_cocuk':(.42,.34,.28),'kagit_mor':(.17,.09,.17),'ahsap':(.09,.045,.025),'mermer':(.5,.48,.44),'ortu':(.6,.58,.53),'carsaf':(.5,.48,.42),'tul':(.5,.5,.48),'perde':(.16,.03,.03),'hali':(.16,.06,.05),'altin':(.4,.26,.08),'pirinc':(.35,.22,.08)}
    M={}
    def mat(n):
        if n in M: return M[n]
        m=bpy.data.materials.new(n); m.use_nodes=True; b=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); c=RGB.get(n,(.2,.17,.15)); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=.9; M[n]=m; return m
    def cv(p): p=np.asarray(p); return np.stack([p[...,0],-p[...,2],p[...,1]],-1)
    def mk(name,V,N,UV,F,Ms):
        me=bpy.data.meshes.new(name); me.from_pydata(cv(V).tolist(),[],F); ms=sorted(set(Ms)); ix={m:i for i,m in enumerate(ms)}; [me.materials.append(mat(m)) for m in ms]; me.polygons.foreach_set('material_index',[ix[m] for m in Ms]); me.polygons.foreach_set('use_smooth',[True]*len(F))
        li=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',li); u=me.uv_layers.new(name='UV0'); u.data.foreach_set('uv',np.asarray(UV)[li].ravel()); 
        if len(me.vertices)==len(N): me.normals_split_custom_set_from_vertices(cv(N).tolist())
        o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); return o
    # ışık haritası yerleşimi
    order=sorted(range(len(RECT)),key=lambda i:-min(RECT[i])); mg=3
    def pack(d):
        x=y=sh=0; pos={}
        for i in order:
            a,b=RECT[i]; r=a<b; w,h=(b,a) if r else (a,b); w,h=int(math.ceil(w*d))+2*mg,int(math.ceil(h*d))+2*mg
            if x+w>S: x=0;y+=sh;sh=0
            if w>S or y+h>S: return None
            pos[i]=(x,y,r); x+=w; sh=max(sh,h)
        return pos
    lo,hi=5,200
    for _ in range(18):
        m=(lo+hi)/2; lo,hi=(m,hi) if pack(m) else (lo,m)
    D=lo; pos=pack(D); print('ışık haritası yoğunluğu px/m',D,'dikdörtgen',len(RECT))
    def lm(ri,a,b): x,y,r=pos[ri]; a,b=(b,a) if r else (a,b); return ((x+mg+a*D)/S,(y+mg+b*D)/S)
    arch={}
    for p,n,mt,uv,ri,ab,room in Q:
        g=arch.setdefault(room,[[],[],[],[],[],[]]); k=len(g[0]); g[0]+=p; g[1]+=[n]*4; g[2]+=uv; g[3]+=[lm(ri,*q) for q in ab]
        nn=np.cross(p[1]-p[0],p[2]-p[0]); g[4].append((k,k+1,k+2,k+3) if nn@n>0 else (k+3,k+2,k+1,k)); g[5].append(mt)
    AO=[]
    for r,g in arch.items():
        o=mk('mimari_'+r,g[0],g[1],g[2],g[4],g[5]); me=o.data; li=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',li); u=me.uv_layers.new(name='LM'); u.data.foreach_set('uv',np.asarray(g[3])[li].ravel()); AO.append(o)
    EO=[]
    for r,m in C.rooms.items(): EO.append(mk('esya_'+r,np.concatenate(m.V),np.concatenate(m.N),np.concatenate(m.UV),m.F,m.M)); print(r,m.n,len(m.F))
    # ışıklar
    grp={'ay':[],'mum':[]}
    def lamp(kind,g,loc,en,size=.05,to=None,spot=None):
        d=bpy.data.lights.new(kind,kind); d.energy=en; d.shadow_soft_size=size
        if spot: d.spot_size=spot; d.spot_blend=.12
        o=bpy.data.objects.new(kind,d); o.location=cv(np.array(loc)).tolist(); sc.collection.objects.link(o); grp[g].append(o)
        if to is not None: import mathutils; v=mathutils.Vector(cv(np.array(to)-np.array(loc)).tolist()); o.rotation_euler=v.to_track_quat('-Z','Y').to_euler()
        return o
    def area(g,loc,to,sx,sy,en):
        d=bpy.data.lights.new('a','AREA'); d.shape='RECTANGLE'; d.size=sx; d.size_y=sy; d.energy=en; o=bpy.data.objects.new('a',d); o.location=cv(np.array(loc)).tolist(); sc.collection.objects.link(o); grp[g].append(o); import mathutils; v=mathutils.Vector(cv(np.array(to)-np.array(loc)).tolist()); o.rotation_euler=v.to_track_quat('-Z','Y').to_euler()
    for x,y,z,r in PEN:
        dx,dz=sin(r),cos(r); sd=.35 if (x*7+z*3)%2<1 else -.35; L=np.array([x-dx*7+dz*sd*7,6.2,z-dz*7-dx*sd*7]); lamp('SPOT','ay',L,5200,.11,(x,PY+PH/2,z),.42); area('ay',(x+dx*.12,PY+PH/2,z+dz*.12),(x+dx*3,PY+PH/2-.6,z+dz*3),1.1,1.7,7)
    for x,y,z,r in esya.ALEV: lamp('POINT','mum',(x,y+.02,z),1.7 if r!='hol' else 2.2,.02)
    for x,y,z,r in esya.KOR: area('mum',(x,y,z+.05),(x,y+.1,z+2),.6,.3,26)
    print('mum',len(esya.ALEV),'pencere',len(PEN))
    # camlar ve tüller pişirmede ışığı kesmesin
    if 'gece' in M:
        nt=M['gece'].node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); nt.links.new(t.outputs[0],out.inputs[0])
    for n in ('kor','cam','kristal','mum'):
        if n in M and n!='kor':
            nt=M[n].node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); nt.links.new(t.outputs[0],out.inputs[0])
    img=bpy.data.images.new('lm',S,S,alpha=False,float_buffer=True)
    for m in M.values(): nd=m.node_tree.nodes.new('ShaderNodeTexImage'); nd.image=img; m.node_tree.nodes.active=nd
    sc.render.bake.margin=2; sc.render.bake.use_clear=True
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
    kan=next(o for o in EO if o.name=='esya_kanat'); kan.hide_render=True; BE=[o for o in EO if o is not kan]
    def sel(L): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in L]; bpy.context.view_layer.objects.active=L[0]
    lmap=np.zeros((S,S,3),np.float32); vc={o.name:np.zeros((len(o.data.vertices),4),np.float32)+1 for o in EO}
    for o in AO: o.data.uv_layers.active=o.data.uv_layers['LM']; o.data.uv_layers['LM'].active_render=False
    for o in BE: a=o.data.color_attributes.new('isik','FLOAT_COLOR','POINT'); o.data.color_attributes.active_color=a
    for ch,(g,ty) in enumerate((('ay','DIFFUSE'),('mum','DIFFUSE'),(None,'AO'))):
        for k,L in grp.items():
            for o in L: o.hide_render=(k!=g)
        t0=time.time(); kw=dict(type=ty); 
        if ty=='DIFFUSE': kw['pass_filter']={'DIRECT','INDIRECT'}
        else: sc.world.light_settings.distance=.9
        cy.samples=SPP if g!='mum' else int(SPP*1.4); sel(AO); bpy.ops.object.bake(target='IMAGE_TEXTURES',**kw); px=np.empty(S*S*4,np.float32); img.pixels.foreach_get(px); lmap[:,:,ch]=px.reshape(S,S,4)[:,:,0]
        print(g,'mimari',time.time()-t0,flush=True); cy.samples=48 if HIZ else 64; sel(BE); bpy.ops.object.bake(target='VERTEX_COLORS',**kw)
        for o in BE: a=np.empty(len(o.data.vertices)*4,np.float32); o.data.color_attributes['isik'].data.foreach_get('color',a); vc[o.name][:,ch]=a.reshape(-1,4)[:,0]
        print(g,'eşya',time.time()-t0,flush=True)
    np.savez_compressed('/tmp/bm_bake.npz',lmap=lmap,**{'v_'+k:v for k,v in vc.items()})
    # hafif gürültü temizliği ve kodlama: karekök, 0..MX
    MX=(1.2,2.4,1.0); out=np.zeros_like(lmap)
    for c in range(3):
        a=np.sqrt(np.clip(lmap[:,:,c]/MX[c],0,1)); a8=(a*255).astype(np.uint8); d=cv2.fastNlMeansDenoising(a8,None,6 if c<2 else 5,5,15); out[:,:,c]=d
    cv2.imwrite(OUT+'isik.png',out[::-1,:,::-1].astype(np.uint8)); cv2.imwrite(OUT+'isik.webp',out[::-1,:,::-1].astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,95])
    for o in EO:
        if 'isik' not in o.data.color_attributes: o.data.color_attributes.new('isik','FLOAT_COLOR','POINT')
        v=vc[o.name]; e=np.stack([np.sqrt(np.clip(v[:,c]/MX[c],0,1)) for c in range(3)]+[np.ones(len(v))],1).astype(np.float32)
        if o is kan: e[:]=(.0,.0,1,1)
        o.data.color_attributes['isik'].data.foreach_set('color',e.ravel()); o.data.color_attributes.active_color=o.data.color_attributes['isik']; 
    # zemin ışığı ızgarası: hareketli cisimler buradan aydınlanır
    fl={}; gx0,gz0,st=-13,-12.5,.5; nx,nz=52,39; G=np.zeros((nz,nx,2)); k=0
    for p,n,mt,uv,ri,ab,room in Q:
        if n[1]>.5: fl[room]=ri
    for j in range(nz):
        for i in range(nx):
            x,z=gx0+(i+.5)*st,gz0+(j+.5)*st; acc=[]
            for r,(x0,z0,x1,z1,*_) in ODA.items():
                if x0<=x<x1 and z0<=z<z1:
                    for ox in (-.4,0,.4):
                        for oz in (-.4,0,.4): u,v=lm(fl[r],min(max(x+ox-x0,.2),x1-x0-.2),min(max(z1-z-oz,.2),z1-z0-.2)); acc.append(lmap[min(S-1,int(v*S)),min(S-1,int(u*S)),:2])
            if acc: G[j,i]=np.mean(acc,0)
    json.dump({'oda':{r:list(v[:5]) for r,v in ODA.items()},'duvar':DUVAR,'carp':esya.COL,'kapi':KAPI,'pencere':PEN,'ayna':AY,'alev':esya.ALEV,'kor':esya.KOR,'kirik':KIR,'not':NT,'kasa':KASA,'muzik':MUZIK,'izgara':{'x':gx0,'z':gz0,'s':st,'nx':nx,'nz':nz,'v':[round(float(q),4) for q in G.ravel()]},'mx':MX},open(OUT+'konak.json','w'),separators=(',',':'))
    for L in grp.values(): [bpy.data.objects.remove(o) for o in L]
    for m in M.values(): 
        for n in list(m.node_tree.nodes):
            if n.type=='TEX_IMAGE': m.node_tree.nodes.remove(n)
    bpy.ops.export_scene.gltf(filepath='/tmp/konak.glb',export_format='GLB',export_yup=True,export_apply=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_tangents=False,export_materials='EXPORT',export_image_format='NONE',export_animations=False)
    print('bitti',os.path.getsize('/tmp/konak.glb'))
