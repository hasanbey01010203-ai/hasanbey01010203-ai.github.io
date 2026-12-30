# Hayvanlar: yumuşak birleşen kapsüllerden mesafe alanı -> yüzey -> iskelet ağırlığı
import sys,numpy as np
sys.path.insert(0,'/tmp/claude-0/s/992365255659/scratchpad/br'); from glb import *
from skimage.measure import marching_cubes
import trimesh
CIK='/tmp/claude-0/s/992365255659/scratchpad/br/oyun/public/canli/'
S=lambda L:[(q[0]+'Sag',(-q[1][0],*q[1][1:]),*q[2:]) for q in L]
def yap(ad,kemik,kaps,h,renk,ucgen,ek=None,k=.03):
    # kemik: {ad:(ebeveyn,(x,y,z))}; kaps: (kemik,a,b,ra,rb,(ex,ey) ezme, k)
    A=np.array([c[1] for c in kaps],float);B=np.array([c[2] for c in kaps],float); R=np.array([max(c[3],c[4]) for c in kaps]); lo=(np.minimum(A,B)-R[:,None]).min(0)-.05; hi=(np.maximum(A,B)+R[:,None]).max(0)+.05; n=np.ceil((hi-lo)/h).astype(int)+1; g=np.stack(np.meshgrid(*[lo[i]+np.arange(n[i])*h for i in range(3)],indexing='ij'),-1).astype(np.float32); D=np.full(g.shape[:3],9,np.float32)
    for c in kaps:
        a,b,ra,rb=np.array(c[1],np.float32),np.array(c[2],np.float32),c[3],c[4]; ez=np.array(c[5] if len(c)>5 and c[5] else (1,1,1),np.float32); kk=c[6] if len(c)>6 else k; m=(a+b)/2; rr=max(ra,rb)*max(1,1/ez.min() if ez.min()>0 else 1)+kk*2+h*2; mn=np.maximum(((np.minimum(a,b)-rr-lo)/h).astype(int),0); mx=np.minimum(((np.maximum(a,b)+rr-lo)/h).astype(int)+2,n); s=tuple(slice(mn[i],mx[i]) for i in range(3)); p=g[s]; ab=b-a; t=np.clip(((p-a)@ab)/max(ab@ab,1e-9),0,1); q=(p-a-t[...,None]*ab)/ez; d=(np.linalg.norm(q,axis=-1)-(ra+(rb-ra)*t))*ez.min()**.5; o=D[s]
        if kk<0: D[s]=np.maximum(o,-d); continue
        hh=np.clip(.5+.5*(o-d)/kk,0,1); D[s]=np.where(o>8,d,o*(1-hh)+d*hh-kk*hh*(1-hh))
    V,F,_,_=marching_cubes(D,0,spacing=(h,)*3); V=V+lo; F=F[:,::-1]; m=trimesh.Trimesh(V,F,process=True); 
    if m.volume<0: m.invert()
    parts=m.split(only_watertight=False); m=max(parts,key=lambda q:len(q.faces)); V,F=duzgun(np.array(m.vertices),np.array(m.faces),2,.4),np.array(m.faces)
    AD=list(kemik); IX={a:i for i,a in enumerate(AD)}
    def cik(V,F,isim):
        W=np.zeros((len(V),len(AD)))
        for c in kaps:
            if len(c)>6 and c[6]<0: continue
            a,b=np.array(c[1]),np.array(c[2]); ab=b-a; t=np.clip(((V-a)@ab)/max(ab@ab,1e-9),0,1); d=np.linalg.norm(V-a-t[:,None]*ab,axis=1)/max(c[3]+(c[4]-c[3])*.5,.01); w=1/(np.maximum(d,.3)**5+1e-4); W[:,IX[c[0]]]=np.maximum(W[:,IX[c[0]]],w)
        W/=W.sum(1,keepdims=True); W=duz_w(W,F); N=normaller(V,F); C=np.ones((len(V),4)); C[:,:3],kil=renk(V,N); C[:,3]=kil; vi,UV,F2=kup_uv(V,N,F,1); J,w=agirlik4(W[vi]); return dict(ad=isim,mat='post',V=V[vi],N=N[vi],F=F2,UV=UV,C=C[vi],J=J,W=w)
    def duz_w(W,F):
        from scipy.sparse import coo_matrix
        e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); M=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(len(W),)*2).tocsr(); d=np.asarray(M.sum(1)).ravel()[:,None]
        for _ in range(3): W=(W+M@W/np.maximum(d,1))/2
        return W
    import fast_simplification as fs; P=[]
    for isim,u in(('govde',ucgen),('uzak',ucgen//5)): r=max(0,1-u/len(F)); v,f=fs.simplify(V.astype(np.float32),F.astype(np.int32),target_reduction=r) if r>0 else (V,F); P.append(cik(np.array(v,float),np.array(f),isim))
    for e in ek or []: # sert parçalar: göz, boynuz, tırnak
        kem,mat,mm,rn=e; v,f=np.array(mm.vertices),np.array(mm.faces); N=normaller(v,f); C=np.ones((len(v),4)); C[:,:3]=rn; w=np.zeros((len(v),len(AD))); w[:,IX[kem]]=1; J,ww=agirlik4(w); P.append(dict(ad=mat,mat=mat,V=v,N=N,F=f,UV=v[:,:2].astype(np.float32),C=C,J=J,W=ww))
    yaz(CIK+ad+'.glb',P,[(a,IX[kemik[a][0]] if kemik[a][0] else -1,kemik[a][1]) for a in AD])
def kap(a,b,ra,rb,n=7):
    a,b=np.array(a,float),np.array(b,float); d=b-a; L=np.linalg.norm(d); d/=L; u=np.cross(d,[.3,.9,.1]); u/=np.linalg.norm(u); w=np.cross(d,u); v=[];f=[]
    for c,r in((a,ra),(b,rb)):
        for i in range(n): t=i/n*2*np.pi; v.append(c+(u*np.cos(t)+w*np.sin(t))*r)
    v+=[a-d*ra*.5,b+d*rb*.6]
    for i in range(n): j=(i+1)%n; f+=[[i,j,n+j],[i,n+j,n+i],[2*n,j,i],[2*n+1,n+i,n+j]]
    return trimesh.Trimesh(np.array(v),np.array(f),process=False)
def goz(p,r,rn=(.02,.015,.01)): m=trimesh.creation.icosphere(2,r); m.apply_translation(p); return m
def dortayak(olc): pass
def kurt():
    # +z ileri; omuz ~.78 m
    K={'kalca':(None,(0,.70,-.36)),'bel':('kalca',(0,.71,-.10)),'gogus':('bel',(0,.70,.16)),'boyun':('gogus',(0,.80,.34)),'bas':('boyun',(0,.93,.52)),'cene':('bas',(0,.90,.58)),'kuyruk1':('kalca',(0,.70,-.50)),'kuyruk2':('kuyruk1',(0,.55,-.64)),'kuyruk3':('kuyruk2',(0,.38,-.72))}
    for s,x in(('Sol',1),('Sag',-1)):
        K.update({'omuz'+s:('gogus',(.10*x,.72,.24)),'dirsek'+s:('omuz'+s,(.11*x,.46,.15)),'bilek'+s:('dirsek'+s,(.10*x,.20,.20)),'pati'+s:('bilek'+s,(.10*x,.05,.20)),'but'+s:('kalca',(.10*x,.66,-.40)),'diz'+s:('but'+s,(.12*x,.43,-.28)),'topuk'+s:('diz'+s,(.11*x,.25,-.53)),'arka'+s:('topuk'+s,(.11*x,.05,-.47)),'kulak'+s:('bas',(.055*x,1.01,.50))})
    G=[('gogus',(0,.66,.20),(0,.68,.02),.175,.17,(.80,1.08,1)),('bel',(0,.70,.02),(0,.72,-.2),.155,.13,(.82,1,1)),('kalca',(0,.71,-.2),(0,.70,-.42),.135,.125,(.88,1,1)),('gogus',(0,.62,.28),(0,.72,.30),.12,.13,(.85,1,1)),('boyun',(0,.74,.30),(0,.90,.48),.135,.095,(.85,1,1)),
       ('bas',(0,.945,.50),(0,.95,.56),.088,.078,(.95,.92,1)),('bas',(0,.925,.60),(0,.905,.745),.052,.032,(.92,.86,1),.035),('cene',(0,.885,.58),(0,.875,.71),.032,.020,(.9,.7,1),.012),('bas',(0,.935,.62),(0,.925,.74),.026,.022,(1,.8,1),.02),
       ('kuyruk1',(0,.70,-.47),(0,.57,-.63),.045,.062),('kuyruk2',(0,.57,-.63),(0,.40,-.71),.062,.055),('kuyruk3',(0,.40,-.71),(0,.27,-.74),.052,.014)]
    for s,x in(('Sol',1),('Sag',-1)):
        G+=[('omuz'+s,(.095*x,.70,.21),(.112*x,.50,.15),.088,.056,(.6,1,1.1)),('dirsek'+s,(.112*x,.48,.145),(.10*x,.20,.20),.046,.026,None,.02),('bilek'+s,(.10*x,.20,.20),(.10*x,.06,.205),.026,.024,None,.015),('pati'+s,(.10*x,.032,.20),(.10*x,.024,.265),.034,.026,(1.05,.8,1),.02),
            ('but'+s,(.085*x,.66,-.40),(.12*x,.45,-.30),.108,.062,(.62,1,1.1)),('diz'+s,(.12*x,.45,-.30),(.11*x,.26,-.52),.055,.026,None,.025),('topuk'+s,(.11*x,.26,-.525),(.11*x,.07,-.475),.026,.022,None,.015),('arka'+s,(.11*x,.032,-.47),(.11*x,.024,-.40),.032,.025,(1.05,.8,1),.02),
            ('kulak'+s,(.052*x,.99,.495),(.064*x,1.085,.485),.034,.007,(1,1,.45),.012),('bas',(.045*x,.93,.545),(.04*x,.915,.60),.034,.024,None,.02)]
    def r(V,N):
        s=np.clip((V[:,1]-.62)/.14,0,1); yz=np.clip((V[:,2]-.55)/.1,0,1); n=fbm(V*14,1); n2=fbm(V*50,2); a=np.array([.085,.078,.068]);b=np.array([.22,.195,.16]); k=np.clip(s*1.1-(N[:,1]<-.2)*.5+(n-.5)*.9,0,1)[:,None]; c=b*(1-k)+a*k; c=c*(.65+.7*n2)[:,None]; bur=((V[:,2]>.735)&(V[:,1]>.89))[:,None]; c=np.where(bur,.02,c); bac=np.clip((.42-V[:,1])/.2,0,1)[:,None]; c=c*(1-bac)+np.array([.17,.145,.115])*(.6+.6*n2)[:,None]*bac; kil=np.clip(1-yz*.75,.1,1)*np.where(V[:,1]<.12,.15,np.where(V[:,1]<.4,.5,1)); kil=np.where((np.abs(V[:,1]-.75)<.2)&(V[:,2]>.2)&(V[:,2]<.5),1.0,kil*.8); gz=np.minimum(*[np.linalg.norm(V-[x*.041,.955,.612],axis=1) for x in(1,-1)]); kil=kil*np.clip((gz-.012)/.04,.03,1); c=c*np.clip(gz/.03,.35,1)[:,None]; return c,kil
    E=[('bas','goz',goz((.044*x,.957,.614),.0145),(.62,.42,.12)) for x in(1,-1)]
    yap('kurt',K,G,.0085,r,9000,E)
def geyik():
    K={'kalca':(None,(0,1.06,-.48)),'bel':('kalca',(0,1.06,-.12)),'gogus':('bel',(0,1.04,.24)),'boyun':('gogus',(0,1.16,.46)),'boyun2':('boyun',(0,1.42,.62)),'bas':('boyun2',(0,1.60,.72)),'cene':('bas',(0,1.54,.78)),'kuyruk1':('kalca',(0,1.10,-.66))}
    for s,x in(('Sol',1),('Sag',-1)):
        K.update({'omuz'+s:('gogus',(.12*x,1.0,.34)),'dirsek'+s:('omuz'+s,(.13*x,.72,.24)),'bilek'+s:('dirsek'+s,(.115*x,.40,.30)),'pati'+s:('bilek'+s,(.115*x,.09,.28)),'but'+s:('kalca',(.12*x,1.0,-.52)),'diz'+s:('but'+s,(.14*x,.72,-.40)),'topuk'+s:('diz'+s,(.12*x,.48,-.70)),'arka'+s:('topuk'+s,(.12*x,.09,-.62)),'kulak'+s:('bas',(.07*x,1.66,.68))})
    G=[('gogus',(0,.99,.28),(0,1.0,.02),.215,.22,(.74,1.06,1),.05),('bel',(0,1.0,.02),(0,1.03,-.26),.22,.19,(.78,1,1),.05),('kalca',(0,1.05,-.26),(0,1.05,-.54),.185,.165,(.8,1,1),.05),('boyun',(0,1.08,.36),(0,1.40,.60),.165,.095,(.68,1,1.1),.05),('boyun2',(0,1.40,.60),(0,1.58,.70),.088,.075,(.8,1,1),.04),('gogus',(0,.92,.36),(0,1.05,.38),.12,.14,(.75,1,1),.05),
       ('bas',(0,1.605,.70),(0,1.585,.78),.078,.066,(.86,.95,1),.03),('bas',(0,1.575,.80),(0,1.49,.965),.056,.036,(.82,.95,1),.03),('cene',(0,1.545,.78),(0,1.47,.93),.034,.020,(.8,.8,1),.02),('kuyruk1',(0,1.10,-.64),(0,.98,-.70),.045,.022,None,.03)]
    for s,x in(('Sol',1),('Sag',-1)):
        G+=[('omuz'+s,(.10*x,1.02,.30),(.13*x,.74,.24),.115,.062,(.55,1,1.15),.05),('dirsek'+s,(.13*x,.74,.24),(.115*x,.41,.30),.056,.030,None,.02),('bilek'+s,(.115*x,.41,.30),(.115*x,.12,.285),.029,.021,None,.012),('bilek'+s,(.115*x,.40,.305),(.115*x,.38,.305),.032,.030,None,.012),('pati'+s,(.115*x,.10,.285),(.115*x,.05,.31),.026,.028,None,.012),
            ('but'+s,(.095*x,1.02,-.50),(.14*x,.74,-.42),.155,.075,(.58,1,1.1),.05),('diz'+s,(.14*x,.74,-.42),(.12*x,.49,-.69),.068,.032,None,.025),('topuk'+s,(.12*x,.49,-.70),(.12*x,.13,-.63),.031,.021,None,.012),('arka'+s,(.12*x,.11,-.625),(.12*x,.05,-.60),.026,.028,None,.012),('kulak'+s,(.06*x,1.635,.68),(.165*x,1.70,.655),.030,.010,(1,1.1,.45),.012)]
    def r(V,N):
        n=fbm(V*8,1); n2=fbm(V*46,2); a=np.array([.235,.155,.095]);b=np.array([.46,.38,.29]); alt=np.clip((.90-V[:,1])/.10,0,1)*(np.abs(V[:,2]+.1)<.45)*(np.abs(V[:,0])<.12); kc=((V[:,2]<-.60)&(V[:,1]>.86))*1.0; by=np.clip((V[:,2]-.42)/.1,0,1)*np.clip((1.5-V[:,1])/.2,0,1)*np.clip((V[:,1]-1.0)/.1,0,1)*.35; k=np.clip(alt+kc*.8,0,1)[:,None]; c=(a*(1-by[:,None]*.5))*(1-k)+b*k; c=c*(.6+.45*n+.35*n2)[:,None]; c=np.where(((V[:,2]>.955)&(V[:,1]>1.45))[:,None],.018,c); kil=np.where(V[:,1]<.5,.12,np.where((V[:,2]>.35)&(V[:,1]<1.5)&(V[:,1]>.9),.9,.45)); kil=np.where(V[:,2]>.78,.1,kil); return c,kil
    E=[('bas','goz',goz((.055*x,1.600,.765),.0165),(.02,.014,.01)) for x in(1,-1)]
    for x in(1,-1):
        P=[(.035,1.665,.70),(.10,1.78,.64),(.20,1.92,.58),(.27,2.08,.60),(.27,2.24,.68)]; P=[(x*a,b,c) for a,b,c in P]; m=[]
        for i in range(4): m.append(kap(P[i],P[i+1],.021-.003*i,.018-.003*i))
        for i,t in((0,(.06,1.80,.80)),(1,(.13,1.96,.74)),(2,(.22,2.10,.76)),(3,(.36,2.20,.60)),(3,(.20,2.26,.56))): m.append(kap(P[i+0] if i else P[0],(x*t[0],t[1],t[2]),.014,.004))
        E.append(('bas','boynuz',trimesh.util.concatenate(m),(.34,.27,.19)))
        for zz,kk in((.32,'pati'),(-.59,'arka')):
            for o in(-.013,.013): E.append((kk+('Sol' if x>0 else 'Sag'),'tirnak',kap(((.115 if zz>0 else .12)*x+o,.045,zz-.005),((.115 if zz>0 else .12)*x+o*1.2,.012,zz+.025),.017,.013),(.03,.025,.02)))
    yap('geyik',K,G,.011,r,9000,E,.04)
def tavsan():
    K={'kalca':(None,(0,.13,-.10)),'gogus':('kalca',(0,.14,.05)),'bas':('gogus',(0,.20,.13)),'kulakSol':('bas',(.018,.24,.115)),'kulakSag':('bas',(-.018,.24,.115)),'onSol':('gogus',(.035,.10,.07)),'onSag':('gogus',(-.035,.10,.07)),'arkaSol':('kalca',(.05,.09,-.10)),'arkaSag':('kalca',(-.05,.09,-.10)),'ayakSol':('arkaSol',(.055,.03,-.11)),'ayakSag':('arkaSag',(-.055,.03,-.11)),'kuyruk':('kalca',(0,.14,-.19))}
    G=[('kalca',(0,.13,-.12),(0,.135,-.03),.078,.074,(.92,1,1)),('gogus',(0,.13,-.02),(0,.14,.07),.068,.055,(.9,1,1)),('bas',(0,.19,.125),(0,.18,.165),.043,.032,(.85,1,1),.02),('kuyruk',(0,.145,-.19),(0,.165,-.205),.024,.02)]
    for s,x in(('Sol',1),('Sag',-1)): G+=[('kulak'+s,(.018*x,.225,.115),(.034*x,.335,.075),.013,.010,(1,1,.4),.01),('on'+s,(.034*x,.10,.07),(.034*x,.02,.085),.022,.013,None,.012),('on'+s,(.034*x,.014,.085),(.034*x,.012,.11),.013,.012,None,.01),('arka'+s,(.045*x,.10,-.10),(.062*x,.05,-.06),.055,.03,(.7,1,1),.02),('ayak'+s,(.058*x,.018,-.12),(.058*x,.016,-.03),.018,.016,None,.012)]
    def r(V,N): n=fbm(V*40,1); c=np.array([.30,.235,.165])*(.55+.8*n)[:,None]; b=((V[:,1]<.07)|((V[:,2]<-.185)))[:,None]; c=np.where(b,c*1.7,c); return np.clip(c,0,1),np.where(V[:,1]<.04,.2,.6)
    yap('tavsan',K,G,.0042,r,3500,[('bas','goz',goz((.034*x,.198,.142),.0075),(.02,.012,.008)) for x in(1,-1)],.018)
def balik():
    K={'kalca':(None,(0,0,0)),'on':('kalca',(0,0,.03)),'arka':('kalca',(0,0,-.05)),'kuyruk':('arka',(0,0,-.13))}
    G=[('on',(0,0,.10),(0,0,.03),.022,.034,(.62,1.1,1)),('on',(0,0,.13),(0,0,.10),.012,.022,(.7,1,1)),('kalca',(0,0,.03),(0,0,-.05),.034,.028,(.6,1.1,1)),('arka',(0,0,-.05),(0,0,-.13),.027,.012,(.6,1.1,1)),('kuyruk',(0,0,-.13),(0,.035,-.185),.010,.008,(.3,1,1),.008),('kuyruk',(0,0,-.13),(0,-.035,-.185),.010,.008,(.3,1,1),.008),('kuyruk',(0,.02,-.17),(0,-.02,-.17),.014,.014,(.25,1,1),.01),('kalca',(0,.03,-.0),(0,.055,-.03),.014,.004,(.25,1,1.2),.008),('arka',(0,-.025,-.07),(0,-.045,-.09),.012,.004,(.25,1,1.2),.008)]
    def r(V,N): n=fbm(V*90,1); k=np.clip(V[:,1]/.05+.5,0,1)[:,None]; c=np.array([.46,.44,.38])*(1-k)+np.array([.12,.13,.07])*k; c=c*(1-(n>.62)[:,None]*.65); c=np.where((np.abs(V[:,1])<.006)[:,None],c*.6+np.array([.25,.08,.06]),c); return c,np.zeros(len(V))
    yap('balik',K,G,.0028,r,1800,[('on','goz',goz((.0125*x,.006,.118),.0045),(.03,.03,.02)) for x in(1,-1)],.01)
def karga():
    K={'kalca':(None,(0,0,0)),'bas':('kalca',(0,.045,.11)),'kuyruk':('kalca',(0,0,-.13)),'kanatSol':('kalca',(.04,.03,.03)),'kanatSag':('kalca',(-.04,.03,.03)),'ucSol':('kanatSol',(.22,.03,.02)),'ucSag':('kanatSag',(-.22,.03,.02))}
    G=[('kalca',(0,0,.06),(0,0,-.09),.048,.035,None,.02),('bas',(0,.045,.115),(0,.045,.125),.033,.03,None,.02),('bas',(0,.04,.14),(0,.032,.195),.014,.004,(.7,1,1),.01),('kuyruk',(0,.0,-.12),(0,0,-.24),.03,.045,(1,.2,1),.01)]
    for s,x in(('Sol',1),('Sag',-1)): G+=[('kanat'+s,(.03*x,.03,.02),(.22*x,.032,.03),.055,.06,(1,.16,1.2),.012),('uc'+s,(.22*x,.032,.03),(.44*x,.03,-.04),.06,.022,(1,.14,1.2),.012)]
    def r(V,N): return np.full((len(V),3),.016)*(.6+.8*fbm(V*60,1))[:,None],np.zeros(len(V))
    yap('karga',K,G,.006,r,1600,None,.015)
globals()[sys.argv[1]]()
