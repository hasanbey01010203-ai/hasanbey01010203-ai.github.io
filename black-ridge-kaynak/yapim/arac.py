# Arazi aracı: özgün, köşeli 80'ler tasarımı. +z ileri, +x sürücü (sol) tarafı
import sys,numpy as np,trimesh
sys.path.insert(0,'/tmp/claude-0/s/992365255659/scratchpad/br'); from glb import *
import shapely.geometry as sg, shapely.affinity as sa, mapbox_earcut as me
from shapely.ops import unary_union
CIK='/tmp/claude-0/s/992365255659/scratchpad/br/oyun/public/canli/arac.glb'
D={} # (düğüm,malzeme) -> [(V,F)]
KOK={'govde':(0,0,0),'kapiSol':(.85,.75,.90),'kapiSag':(-.85,.75,.90),'kaput':(0,1.10,.86),'bagaj':(0,1.70,-2.0),'direksiyon':(.37,1.01,.40),'kol':(0,.62,.18)}
dugum='govde'
def ek(mat,V,F): D.setdefault((dugum,mat),[]).append((np.asarray(V,float),np.asarray(F,int)))
def uc(P): # çokgen -> üçgen
    P=sg.polygon.orient(P); r=[np.array(P.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in P.interiors]; v=np.concatenate(r); e=np.cumsum([len(q) for q in r]).astype(np.uint32); return v,me.triangulate_float64(v,e).reshape(-1,3).astype(int)
def parcala(P): return [sg.polygon.orient(g) for g in ([P] if P.geom_type=='Polygon' else getattr(P,'geoms',[])) if g.geom_type=='Polygon' and not g.is_empty and g.area>1e-7]
def panel(mat,P,f,kal=.03,pah=.009,adim=.12,arka=False): # f(u,v,d)->xyz ; d: yüzeyden içeri derinlik
    P=P.simplify(.0004); R=[(0,kal),(0,pah),(pah*.3,pah*.3),(pah,0)]; Vs=[];Fs=[];n=0
    for i in range(3):
        a,b=P.buffer(-R[i][0]) if R[i][0] else P,P.buffer(-R[i+1][0]) if R[i+1][0] else P
        if i==0: # yan duvar
            for q in parcala(P):
                for h in [q.exterior,*q.interiors]:
                    c=np.array(h.coords); m=len(c); v=np.r_[[f(*p,R[0][1]) for p in c],[f(*p,R[1][1]) for p in c]]; t=np.array([[j,j+1,m+j+1,m+j] for j in range(m-1)]); Vs.append(v);Fs.append(np.r_[t[:,[0,1,2]],t[:,[0,2,3]]]+n); n+=len(v)
            continue
        for q in parcala(a.difference(b)):
            v,t=uc(q); ds=[R[i][1] if a.exterior.distance(sg.Point(p))<1e-6 or any(k.distance(sg.Point(p))<1e-6 for k in a.interiors) else R[i+1][1] for p in v] if a.geom_type=='Polygon' else [R[i+1][1]]*len(v); Vs.append(np.array([f(*p,d) for p,d in zip(v,ds)]));Fs.append(t+n); n+=len(v)
    b=P.buffer(-pah); x0,y0,x1,y1=b.bounds
    for i in range(int(np.ceil((y1-y0)/adim))):
        for j in range(int(np.ceil((x1-x0)/adim))):
            for q in parcala(b.intersection(sg.box(x0+j*adim,y0+i*adim,x0+(j+1)*adim,y0+(i+1)*adim))): v,t=uc(q); Vs.append(np.array([f(*p,0) for p in v]));Fs.append(t+n); n+=len(v)
            if arka:
                for q in parcala(b.intersection(sg.box(x0+j*adim,y0+i*adim,x0+(j+1)*adim,y0+(i+1)*adim))): v,t=uc(q); Vs.append(np.array([f(*p,kal) for p in v]));Fs.append(t[:,::-1]+n); n+=len(v)
    V,F=np.concatenate(Vs),np.concatenate(Fs); c=P.representative_point(); e=1e-3; o=np.array(f(c.x,c.y,0)); a=np.cross(np.array(f(c.x+e,c.y,0))-o,np.array(f(c.x,c.y+e,0))-o); 
    if a@(o-np.array(f(c.x,c.y,kal)))<0: F=F[:,::-1]
    ek(mat,V,F)
def kutu(mat,x0,y0,z0,x1,y1,z1,p=.008,don=None):
    a,b=sorted((x0,x1)),sorted((y0,y1)); c=sorted((z0,z1)); m=trimesh.creation.box((a[1]-a[0],b[1]-b[0],c[1]-c[0])); v=np.array(m.vertices); k=min(p,(a[1]-a[0])*.3,(b[1]-b[0])*.3,(c[1]-c[0])*.3)
    # pahlı kutu: 24 köşe
    s=np.sign(v); h=np.abs(v); P=[]
    for ax in range(3): w=v-s*k; w[:,ax]=v[:,ax]; P.append(w)
    P=np.concatenate(P); H=trimesh.convex.convex_hull(P); v=np.array(H.vertices); f=np.array(H.faces)
    if don is not None: v=v@trimesh.transformations.rotation_matrix(don[0],don[1])[:3,:3].T
    ek(mat,v+[(a[0]+a[1])/2,(b[0]+b[1])/2,(c[0]+c[1])/2],f)
def boru(mat,P,r,n=10,kap=True):
    P=np.array(P,float); V=[];F=[]; T=np.gradient(P,axis=0) if len(P)>2 else np.array([P[1]-P[0]]*2); T/=np.linalg.norm(T,axis=1,keepdims=True); u=np.cross(T[0],[.31,.9,.3]); u/=np.linalg.norm(u); rr=np.full(len(P),r) if np.isscalar(r) else np.array(r)
    for i,p in enumerate(P):
        u=u-T[i]*(u@T[i]); u/=np.linalg.norm(u); w=np.cross(T[i],u)
        for j in range(n): a=j/n*2*np.pi; V.append(p+(u*np.cos(a)+w*np.sin(a))*rr[i])
    for i in range(len(P)-1):
        for j in range(n): a,b=i*n+j,i*n+(j+1)%n; F+=[[a,b,b+n],[a,b+n,a+n]]
    if kap:
        for i,s in((0,-1),(len(P)-1,1)): c=len(V); V.append(P[i]); F+=[[c,i*n+(j+1)%n,i*n+j][::s] for j in range(n)]
    ek(mat,V,F)
def disk(mat,c,n_,r0,r1,h,n=28): c=np.array(c,float); n_=np.array(n_,float)/np.linalg.norm(n_); boru(mat,[c,c+n_*h],[r0,r1],n)
def yastik(mat,c,s,p=.35,don=0,cizgi=0,nu=28,nv=20): # yumuşak koltuk minderi
    f=lambda a,e:np.sign(a)*np.abs(a)**e; V=[];F=[]
    for i in range(nv+1):
        t=-np.pi/2+np.pi*i/nv
        for j in range(nu): a=j/nu*2*np.pi; q=np.array([f(np.cos(t),p)*f(np.cos(a),p),f(np.sin(t),p),f(np.cos(t),p)*f(np.sin(a),p)]); k=1-cizgi*(.5+.5*np.cos(q[0]*14))*(1 if q[1]>.5 else 0)*.08; V.append(q*np.array(s)*[1,k,1])
    for i in range(nv):
        for j in range(nu): a,b=i*nu+j,i*nu+(j+1)%nu; F+=[[a,b+nu,b],[a,a+nu,b+nu]]
    V=np.array(V); 
    if don: V=V@trimesh.transformations.rotation_matrix(don,[1,0,0])[:3,:3].T
    ek(mat,V+c,F)
# --- gövde yan profili
def xy(y): # yan yüzeyin eğimi
    return np.interp(y,[.38,.55,.80,.98,1.08,1.11,1.72],[.832,.850,.862,.858,.850,.842,.735])
Lx=lambda s:(lambda z,y,d:(s*(xy(y)-d),y,z)) if s>0 else (lambda z,y,d:(s*(xy(y)-d),y,z))
poly=lambda *p:sg.Polygon(p)
teker=lambda z,r=.455:sg.Point(z,.36).buffer(r,24).union(sg.box(z-r,-.2,z+r,.30))
yk=lambda P,r:P.buffer(-r).buffer(r,6) # köşe yuvarla
on=yk(poly((2.05,.50),(2.03,.98),(1.98,1.03),(.93,1.085),(.93,.42),(1.9,.42)),.03).difference(teker(1.28))
kp1=yk(poly((.915,.42),(.915,1.09),(.80,1.11),(.27,1.685),(-.10,1.70),(-.10,.42)),.035); cm1=yk(poly((.72,1.135),(.255,1.635),(-.045,1.645),(-.045,1.135)),.03)
kp2=yk(poly((-.115,.42),(-.115,1.70),(-.98,1.70),(-1.02,1.15),(-1.0,.95),(-.80,.62),(-.80,.42)),.03); cm2=yk(poly((-.17,1.135),(-.17,1.645),(-.935,1.645),(-.965,1.135)),.03)
arka=yk(poly((-.995,1.70),(-2.0,1.70),(-2.06,1.12),(-2.07,.50),(-1.0,.50),(-.815,.62),(-1.015,.95),(-1.035,1.15)),.02).difference(teker(-1.32)); cm3=yk(poly((-1.09,1.15),(-1.06,1.64),(-1.93,1.64),(-1.98,1.15)),.03)
for s,ad in((1,'kapiSol'),(-1,'kapiSag')):
    dugum='govde'; f=Lx(s); panel('boya',on,f,.05); panel('boya',kp2.difference(cm2),f,.045); panel('boya',arka.difference(cm3),f,.05)
    for c in(cm2,cm3): panel('cam',c.buffer(.012),lambda z,y,d,f=f:f(z,y,d+.022),.004,.001,.3); panel('fitil',c.buffer(.010).difference(c.buffer(-.008)),lambda z,y,d,f=f:f(z,y,d+.003),.02,.003,.4)
    panel('boya',yk(sg.box(-2.0,.36,.93,.425),.01).difference(teker(-1.32)),f,.06); panel('plastik',yk(sg.box(-.76,.30,.76,.35),.01),lambda z,y,d,s=s:(s*(.93-d),y,z),.12); 
    for z in(-.5,0,.5): kutu('metal',s*.60,.30,z-.02,s*.85,.34,z+.02)
    # çamurluk dudakları
    for zc in(1.28,-1.32):
        a=np.linspace(-.12,np.pi+.12,26); P=[(s*(xy(max(.36+.462*np.sin(t),.38))+.012),.36+.462*np.sin(t),zc+.462*np.cos(t)) for t in a]; boru('plastik',P,.026,8)
        q=np.linspace(0,np.pi,16); V=[(s*x,.36+.47*np.sin(t),zc+.47*np.cos(t)) for t in q for x in(.86,.52)]; F=[[2*i,2*i+1,2*i+3] for i in range(15)]+[[2*i,2*i+3,2*i+2] for i in range(15)]; ek('alt',V,F if s>0 else [t[::-1] for t in F]); ek('alt',V,[t[::-1] for t in F] if s>0 else F)
    # yan çıta, arka kapı kolu
    panel('plastik',yk(sg.box(-1.0,.70,-.115,.745),.012).difference(teker(-1.32,.48)),lambda z,y,d,f=f:f(z,y,d-.012),.02); panel('plastik',sg.box(.94,.70,2.0,.745).difference(teker(1.28,.48)),lambda z,y,d,f=f:f(z,y,d-.012),.02); panel('plastik',sg.box(-2.0,.70,-1.02,.745).difference(teker(-1.32,.48)),lambda z,y,d,f=f:f(z,y,d-.012),.02); kutu('krom',s*.856,.985,-.92,s*.885,1.01,-.78)
    dugum=ad; panel('boya',kp1.difference(cm1),f,.045); panel('cam',cm1.buffer(.012),lambda z,y,d,f=f:f(z,y,d+.022),.004,.001,.3); panel('fitil',cm1.buffer(.010).difference(cm1.buffer(-.008)),lambda z,y,d,f=f:f(z,y,d+.003),.02,.003,.4); panel('plastik',yk(sg.box(-.085,.70,.895,.745),.012),lambda z,y,d,f=f:f(z,y,d-.012),.02); kutu('krom',s*.856,.985,-.04,s*.885,1.01,.10)
    ic=kp1.intersection(sg.box(-.2,.42,1,1.11)).buffer(-.02); g=lambda z,y,d,s=s:(s*(xy(y)-.075+d),y,z); panel('icplastik',ic,g,.03,.01); panel('kumas',yk(sg.box(.02,.78,.72,1.0),.03),lambda z,y,d,g=g:g(z,y,d-.012),.012,.008); kutu('icplastik',s*.70,.80,.10,s*.77,.845,.52,.015); kutu('krom',s*.755,.93,.58,s*.775,.955,.70); boru('icplastik',[(s*.765,.70,.30),(s*.735,.70,.30)],.02,12); boru('krom',[(s*.735,.70,.30),(s*.73,.75,.27)],.007,8); boru('plastik',[(s*.72,.755,.27),(s*.70,.755,.27)],.011,8)
    # ayna
    boru('plastik',[(s*.83,1.13,.74),(s*.93,1.16,.76)],.014,8); kutu('plastik',s*.90,1.10,.735,s*1.10,1.24,.80,.02); kutu('ayna',s*.915,1.115,.728,s*1.085,1.225,.738,.004)
dugum='govde'
# arka kapı iç kaplaması
for s in(1,-1): panel('icplastik',kp2.intersection(sg.box(-1.2,.42,0,1.11)).buffer(-.02),lambda z,y,d,s=s:(s*(xy(y)-.075+d),y,z),.03,.01); panel('icplastik',arka.intersection(sg.box(-2.2,.42,0,1.11)).buffer(-.02),lambda z,y,d,s=s:(s*(xy(y)-.085+d),y,z),.03,.01)
# tavan, kaput
yk_=lambda x,z:1.715+.030*(1-(x/.74)**2)-.018*np.clip((abs(z+.85)-.75)/.4,0,1)**2
tv=yk(poly((-.715,.27),(.715,.27),(.725,-1.98),(-.725,-1.98)),.05); T=lambda x,z,d:(x,yk_(x,z)-d+.006*(1 if abs((x*7.2)%1-.5)<.18 and -1.85<z<.1 else 0),z); panel('boya',sa.scale(tv,1,1),lambda x,z,d:T(x,z,d),.05,.012,.07); panel('doseme',tv.buffer(-.03),lambda x,z,d:(x,yk_(x,z)-.06+d,z),.01,.004,.2)
for s in(1,-1): boru('plastik',[(s*.70,1.735,.20),(s*.70,1.79,.10),(s*.70,1.79,-1.85),(s*.70,1.735,-1.95)],.013,8)
for z in(-.1,-.7,-1.3,-1.8): boru('plastik',[(-.70,1.79,z),(.70,1.79,z)],.011,8)
dugum='kaput'; hy=lambda x,z:np.interp(z,[.86,1.98],[1.098,1.028])+.018*(1-(x/.8)**2)+.012*(1 if abs(x)<.28 else 0)-.03*np.clip((z-1.9)/.1,0,1)**2; kp=yk(poly((-.80,.89),(.80,.89),(.795,2.0),(-.795,2.0)),.03); panel('boya',kp,lambda x,z,d:(x,hy(x,z)-d,z),.03,.01,.08); panel('alt',kp.buffer(-.03),lambda x,z,d:(x,hy(x,z)-.045+d,z),.01,.004,.4)
dugum='govde'; kutu('plastik',-.78,1.075,.82,.78,1.095,.90)
# ön yüz: ızgara, farlar, tampon
onp=yk(sg.box(-.85,.62,.85,1.005),.03); far=[sg.Point(x,.86).buffer(.112,20) for x in(.62,-.62)]; izg=yk(sg.box(-.42,.70,.42,.96),.02); panel('boya',onp.difference(unary_union(far+[izg])),lambda x,y,d:(x,y,2.045-.02*(x/.85)**2*1.5-d) ,.06)
for s in(1,-1):
    x=.62*s; disk('krom',(x,.86,2.0),(0,0,1),.105,.108,.035); boru('krom',[(x+.106*np.cos(a),.86+.106*np.sin(a),2.035) for a in np.linspace(0,2*np.pi,30)],.010,8,False); disk('yansitici',(x,.86,2.025),(0,0,-1),.098,.03,.06); disk('farcam',(x,.86,2.028),(0,0,1),.10,.085,.018); kutu('turuncu',x-.09,.655,2.02,x+.09,.705,2.048)
    kutu('stop',s*.68,.78,-2.085,s*.83,1.06,-2.055,.01); kutu('turuncu',s*.68,.725,-2.085,s*.83,.775,-2.055,.01)
for i in range(7): kutu('plastik',-.41,.715+i*.036,1.985,.41,.728+i*.036,2.03,.004)
kutu('alt',-.45,.68,1.90,.45,.98,1.96); kutu('krom',-.07,.80,2.02,.07,.87,2.045,.01)
for z0,z1,n_ in((2.05,2.20,1),(-2.24,-2.08,-1)): kutu('plastik',-.90,.42,z0,.90,.585,z1,.03); kutu('krom',-.88,.485,z1-.006 if n_>0 else z0-.004,.88,.52,z1+.008 if n_>0 else z0+.006,.004)
boru('plastik',[(-.45,.55,2.19),(-.45,.92,2.17),(-.38,1.0,2.13),(.38,1.0,2.13),(.45,.92,2.17),(.45,.55,2.19)],.024,10); disk('metal',(-.16,.50,2.19),(1,0,0),.05,.05,.32,16)
for x in(-.3,.3): disk('plastik',(x,1.045,2.12),(0,0,1),.07,.075,.05,18); disk('farcam',(x,1.045,2.17),(0,0,1),.07,.065,.012,18)
kutu('plaka',-.23,.44,2.205,.23,.545,2.212,.002); kutu('plaka',-.23,.62,-2.10,.23,.725,-2.092,.002)
# ön cam ve direkler
wc=yk(poly((-.71,0),(.71,0),(.655,.80),(-.655,.80)),.04); W=lambda u,v,d:(u,1.105+v*.72-d*.0,.80-v*.70+.05*(1-(u/.75)**2)-d); panel('oncam',wc,W,.006,.002,.12); panel('fitil',wc.buffer(.018).difference(wc.buffer(-.006)),lambda u,v,d:W(u,v,d-.004),.02,.004,.3)
for s in(1,-1): boru('boya',[(s*.800,1.08,.83),(s*.772,1.35,.565),(s*.725,1.69,.245)],[.04,.034,.032],10); boru('icplastik',[(s*.775,1.10,.78),(s*.745,1.35,.535),(s*.70,1.67,.215)],[.03,.028,.026],8); boru('icplastik',[(s*.79,1.1,-.10),(s*.70,1.68,-.10)],.035,8); boru('icplastik',[(s*.79,1.1,-1.01),(s*.70,1.68,-.99)],.035,8)
kutu('boya',-.74,1.655,.22,.74,1.715,.285,.02)
for s in(-.35,.25): boru('plastik',[(s,1.115,.87),(s+.30,1.17,.815),(s+.42,1.45,.55)],.007,6)
# bagaj kapağı
dugum='bagaj'; bg=yk(sg.box(-.79,.60,.79,1.69),.04); bc=yk(poly((-.66,1.14),(.66,1.14),(.62,1.62),(-.62,1.62)),.04); Bz=lambda x,y,d:(x*np.interp(y,[1.1,1.7],[1,.90]),y,-2.075+np.interp(y,[1.12,1.7],[0,.075])+d); panel('boya',bg.difference(bc),Bz,.05); panel('cam',bc.buffer(.012),lambda x,y,d:Bz(x,y,d+.022),.004,.001,.3); panel('fitil',bc.buffer(.01).difference(bc.buffer(-.008)),lambda x,y,d:Bz(x,y,d+.003),.02,.003,.4); panel('icplastik',sg.box(-.74,.64,.74,1.08),lambda x,y,d:(x,y,-2.0-d),.02,.01); kutu('krom',-.12,1.02,-2.11,.12,1.05,-2.08)
dugum='govde'
# yedek teker taşıyıcı, taban, şasi
kutu('hali',-.80,.42,-2.02,.80,.47,.95); kutu('icplastik',-.80,.42,.90,.80,1.09,.95); kutu('alt',-.80,.36,-2.02,.80,.415,1.95); 
for s in(1,-1): kutu('metal',s*.38,.28,-2.0,s*.48,.38,2.05); boru('metal',[(s*.50,.40,1.28),(s*.50,.75,1.24)],.035,10); boru('metal',[(s*.50,.40,-1.32),(s*.50,.72,-1.28)],.035,10); kutu('hali',s*.52,.47,-2.0,s*.79,.86,-.95,.05)
for z in(1.28,-1.32): boru('metal',[(-.72,.36,z),(.72,.36,z)],.04,10); disk('metal',(-.02,.36,z-.13),(0,0,1),.10,.13,.13,16)
boru('pas',[(.25,.34,1.0),(.25,.31,.2),(.32,.31,-1.0),(.40,.33,-1.7),(.42,.36,-2.2)],.028,10); boru('metal',[(0,.38,1.1),(0,.38,-1.2)],.035,10)
# motor bölmesi
kutu('metal',-.24,.55,1.10,.24,.92,1.75,.03); kutu('plastik',-.18,.92,1.14,.18,.985,1.66,.02); disk('metal',(0,.985,1.30),(0,1,0),.15,.15,.05,22); disk('krom',(0,1.03,1.30),(0,1,0),.05,.02,.02); kutu('alt',-.62,.50,1.80,.62,.96,1.88,.02); disk('plastik',(0,.75,1.76),(0,0,1),.17,.17,.02,20); kutu('plastik',.44,.68,1.02,.70,.90,1.20,.012); disk('metal',(.50,.90,1.11),(0,1,0),.012,.010,.025,10); disk('metal',(.64,.90,1.11),(0,1,0),.012,.010,.025,10); kutu('metal',-.70,.62,1.0,-.45,.88,1.32,.03); disk('kapakm',(-.12,.985,1.60),(0,1,0),.03,.03,.02,14)
boru('plastik',[(.15,.9,1.70),(.35,.95,1.76),(.45,.9,1.82)],.022,8); boru('plastik',[(-.2,.7,1.70),(-.36,.62,1.74),(-.45,.6,1.82)],.022,8)
for i in range(6): boru('kablo',[(-.24,.80,1.18+i*.09),(-.33,.86,1.18+i*.08),(-.42,.86,1.16+i*.03)],.006,6)
# iç mekân: gösterge paneli
def profil(mat,P,x0,x1,p=.012): # (z,y) çokgeni x boyunca
    P=yk(P,.02); 
    for s,x in((1,x1),(-1,x0)): panel(mat,P,lambda z,y,d,s=s,x=x:(x-s*d,y,z),abs(x1-x0)/2,p,.5)
profil('icplastik',poly((.90,.62),(.90,1.10),(.80,1.105),(.60,1.075),(.52,1.02),(.55,.90),(.60,.80),(.66,.62)),-.77,.77); profil('icplastik',poly((.60,1.06),(.475,1.10),(.465,1.135),(.62,1.135),(.72,1.08)),.17,.57); profil('gostergezemin',poly((.60,.985),(.520,.985),(.482,1.112),(.60,1.112)),.185,.555,.003)
u=np.array([0,.955,-.295]);
kutu('radyo',-.10,.955,.522,.10,1.01,.60,.006,None); kutu('icplastik',-.13,.60,.40,.13,.90,.66,.02); 
for x in(-.075,.075): disk('krom',(x,.983,.522),(0,0,-1),.012,.010,.018,14)
for i,x in enumerate((-.06,0,.06)): kutu('plastik',x-.02,.86,.392,x+.02,.875,.41,.003)
for x in(-.68,-.20,.12,.68): 
    for j in range(4): kutu('plastik',x-.05,1.005+j*.012,.53-j*.004,x+.05,1.010+j*.012,.56,.002)
kutu('icplastik',-.62,.80,.565,-.26,.92,.62,.012); kutu('krom',-.46,.895,.555,-.42,.91,.57,.003)
boru('plastik',[(.37,.90,.66),(.37,1.0,.42)],.028,12); boru('plastik',[(.37,.98,.47),(.52,1.0,.45)],.008,8); boru('plastik',[(.37,.98,.47),(.22,1.0,.45)],.008,8)
for x,h in((.52,.12),(.40,.12),(.27,.10)): kutu('metal',x-.03,.56,.74,x+.03,.56+h*.6,.755,.004); boru('metal',[(x,.60,.76),(x,.80,.85)],.008,6)
# koltuklar
for x in(.37,-.37): kutu('metal',x-.2,.47,-.32,x+.2,.53,.12); yastik('kumas',(x,.64,-.10),(.245,.105,.27),.42,-.08,1); yastik('kumas',(x,.98,-.36),(.24,.33,.085),.40,-.20,0); yastik('kumas',(x,1.36,-.46),(.13,.085,.05),.45,-.18); boru('krom',[(x-.05,1.22,-.42),(x-.05,1.32,-.45)],.006,6); boru('krom',[(x+.05,1.22,-.42),(x+.05,1.32,-.45)],.006,6)
for x in(.33,-.33): yastik('kumas',(x,.62,-.95),(.34,.10,.25),.40,-.08,1); yastik('kumas',(x,.93,-1.22),(.34,.30,.08),.40,-.24)
boru('fitil',[(.74,1.45,-.30),(.72,1.0,-.33),(.66,.56,-.30)],.012,4); boru('fitil',[(-.74,1.45,-.30),(-.72,1.0,-.33),(-.66,.56,-.30)],.012,4)
kutu('icplastik',-.09,.47,-.45,.09,.62,.40,.03); boru('plastik',[(.05,.60,-.18),(.05,.70,-.02)],[.014,.018],10)
kutu('plastik',-.12,1.52,.36,.12,1.585,.385,.012); kutu('ayna',-.108,1.53,.355,.108,1.576,.362,.004); boru('plastik',[(0,1.58,.38),(0,1.66,.33)],.007,6)
for x in(.37,-.37): kutu('doseme',x-.17,1.60,.20,x+.17,1.66,.225,.008,(.5,[1,0,0]))
dugum='kol'; boru('plastik',[(0,.60,.18),(0,.78,.13),(0,.86,.10)],[.016,.010,.009],10); yastik('plastik',(0,.88,.095),(.024,.028,.024),.8)
dugum='direksiyon'; n=np.array([0,.42,-.907]); n/=np.linalg.norm(n); a1=np.array([1.,0,0]); a2=np.cross(n,a1); c=np.array(KOK['direksiyon'])
boru('direksiyon',[c+(a1*np.cos(t)+a2*np.sin(t))*.192 for t in np.linspace(0,2*np.pi,49)],.0145,12,False); disk('plastik',c-n*.03,n,.05,.045,.045,20)
for t in(0.15,np.pi-.15,-np.pi/2): q=a1*np.cos(t)*1+a2*np.sin(t); boru('plastik',[c-n*.012+q*.03,c-n*.006+q*.11,c+q*.19],[.020,.014,.010],8)
# --- yaz
P=[]; TR={'boya','alt','metal','plastik','icplastik','kumas','hali','doseme','pas'}
for (dg,mat),L in D.items():
    V=[];F=[];n=0
    for v,f in L: V.append(v);F.append(f+n);n+=len(v)
    V,F=np.concatenate(V),np.concatenate(F); m=trimesh.Trimesh(V,F,process=False); m.merge_vertices(digits_vertex=5); m.update_faces(m.area_faces>1e-9); 
    # yüz yönleri: panel üçgenleri dışa baksın
    m=trimesh.graph.smooth_shade(m,angle=np.radians(32)); V,F,N=np.array(m.vertices),np.array(m.faces),np.array(m.vertex_normals); vi,UV,F2=kup_uv(V,N,F,1); k=np.array(KOK[dg],float); P.append(dict(ad=dg+'__'+mat,mat=mat,V=V[vi]-k,N=N[vi],F=F2,UV=UV,yer=k))
yaz(CIK,P); print(sum(len(p['F']) for p in P),'ucgen')
