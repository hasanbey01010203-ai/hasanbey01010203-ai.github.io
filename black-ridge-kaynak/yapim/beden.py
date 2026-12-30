# Oyuncu bedeni ve "Yankı": MakeHuman (CC0) taban ağından; kıyafetler yardımcı yüzeyden üretilir
import sys,json,numpy as np
sys.path.insert(0,'/tmp/claude-0/s/992365255659/scratchpad/br'); from glb import *
from scipy.spatial import cKDTree
import bpy,bmesh
D='/home/user/makehumancommunity/makehuman/makehuman/data/'; CIK='/tmp/claude-0/s/992365255659/scratchpad/br/oyun/public/canli/'
V0=[];G={};g=None
for l in open(D+'3dobjs/base.obj'):
    if l[:2]=='v ': V0.append(tuple(map(float,l.split()[1:4])))
    elif l[:2]=='g ': g=l.split()[1]
    elif l[:2]=='f ': G.setdefault(g,[]).append([int(q.split('/')[0])-1 for q in l.split()[1:]])
V0=np.array(V0)
def hedef(L):
    V=V0.copy()
    for ad,w in L:
        for l in open(D+'targets/'+ad+'.target'):
            if l[0]=='#' or not l.strip(): continue
            q=l.split(); V[int(q[0])]+=w*np.array(list(map(float,q[1:4])))
    return V
SK=json.load(open(D+'rigs/default.mhskel')); WW=json.load(open(D+'rigs/default_weights.mhw'))['weights']
# sadeleştirilmiş kemikler: ad -> (ebeveyn, baş eklemi)
KM=[('kalca',None,'root'),('bel','kalca','spine04'),('gogus','bel','spine02'),('boyun','gogus','neck01'),('bas','boyun','head')]
for s,y in (('L','Sol'),('R','Sag')):
    KM+=[('omuz'+y,'gogus','clavicle.'+s),('kol'+y,'omuz'+y,'upperarm01.'+s),('on'+y,'kol'+y,'lowerarm01.'+s),('bur'+y,'on'+y,'lowerarm02.'+s),('el'+y,'bur'+y,'wrist.'+s)]
    for i in range(1,6):
        for j in range(1,4): KM.append((f'p{i}{j}{y}',f'p{i}{j-1}{y}' if j>1 else 'el'+y,f'finger{i}-{j}.{s}'))
    KM+=[('bacak'+y,'kalca','upperleg01.'+s),('diz'+y,'bacak'+y,'lowerleg01.'+s),('ayak'+y,'diz'+y,'foot.'+s),('parmak'+y,'ayak'+y,'toe3-1.'+s)]
AD=[k[0] for k in KM]; IX={a:i for i,a in enumerate(AD)}; BAS={k[2]:k[0] for k in KM}
def bagla(b): # özgün kemik -> sade kemik
    q=b
    while q is not None:
        if q in BAS: return IX[BAS[q]]
        if q.startswith('toe'): return IX['parmak'+('Sol' if q.endswith('L') else 'Sag')]
        q=SK['bones'][q]['parent']
    return 0
W0=np.zeros((len(V0),len(KM)))
for b,L in WW.items():
    k=bagla(b)
    for i,w in L: W0[i,k]+=w
W0/=np.maximum(W0.sum(1,keepdims=True),1e-9)
def eklem(V): return {k[0]:V[SK['joints'][SK['bones'][k[2]]['head']]].mean(0) for k in KM}
def ucgen(Q): return np.array([t for f in Q for t in ([[f[0],f[1],f[2]],[f[0],f[2],f[3]]] if len(f)==4 else [f])])
def sec(V,Q,kos): C=np.array([V[f].mean(0) for f in Q]); m=kos(C); return [f for f,k in zip(Q,m) if k]
def sikis(V,F,*Z): u,inv=np.unique(F,return_inverse=True); return (V[u],inv.reshape(F.shape),*[z[u] for z in Z])
def alt_bol(V,Q,W): # dörtgenleri dörde böl + yumuşat
    E={};nV=[*V];nW=[*W];nQ=[]
    def orta(a,b):
        k=(min(a,b),max(a,b)); 
        if k not in E: E[k]=len(nV); nV.append((V[a]+V[b])/2); nW.append((W[a]+W[b])/2)
        return E[k]
    for f in Q:
        c=len(nV); nV.append(V[f].mean(0)); nW.append(W[f].mean(0)); n=len(f); m=[orta(f[i],f[(i+1)%n]) for i in range(n)]
        for i in range(n): nQ.append([f[i],m[i],c,m[i-1]])
    return np.array(nV),nQ,np.array(nW)
def sinir(F): # kenar köşeleri
    e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); u,c=np.unique(e,axis=0,return_counts=True); return np.unique(u[c==1])
def kir(V,F,W,J,yon,g_,k=0,sik=1.0): # kumaş kıvrımı: uzuv eksenine dik dalgalar
    N=normaller(V,F); b=W.argmax(1); d=np.zeros(len(V)); 
    for i in np.unique(b):
        m=b==i; ax=yon.get(AD[i],np.array([0,1.,0])); p=V[m]; t=p@ax; q=p-np.outer(t,ax); w=fbm(np.c_[t*26*sik,q[:,0]*7+q[:,2]*5,q[:,1]*6+q[:,2]*4]+k*3.1,k,2); d[m]=np.abs(w-.5)*-2+.5
    d=d*g_; return V+N*d[:,None]
def ao(V,F,N,C=None,r=.35,n=48): # köşe başına örtülme
    import mathutils.bvhtree as bt; t=bt.BVHTree.FromPolygons(V.tolist(),F.tolist()); g_=np.random.default_rng(3); s=g_.normal(size=(n,3)); s/=np.linalg.norm(s,axis=1,keepdims=True); o=np.zeros(len(V))
    for i in range(len(V)):
        for d in s:
            q=d if d@N[i]>0 else -d; h=t.ray_cast((V[i]+N[i]*.002).tolist(),q.tolist(),r); o[i]+=1 if h[0] is None else h[3]/r*.6
    return o/n
def remesh(V,F,vox,oran=None):
    me=bpy.data.meshes.new('a'); me.from_pydata(V.tolist(),[],F.tolist()); o=bpy.data.objects.new('a',me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active=o; m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=vox
    if oran: d=o.modifiers.new('d','DECIMATE'); d.ratio=oran
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); R=np.array([v.co for v in e.vertices]),np.array([t.vertices for t in e.loop_triangles]); bpy.data.objects.remove(o); return R
def kapat(V,F): # açık kenarı ortadan kapat
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); st={tuple(q) for q in e.tolist()}; b=[q for q in st if (q[1],q[0]) not in st]; ix=np.unique(np.array(b)); c=len(V); return np.r_[V,V[ix].mean(0)[None]],np.r_[F,np.array([[q[1],q[0],c] for q in b])]
def kilif(v,w,m,k): # gövdeyi yatay kesitte dışbükeye yaklaştır (bol ceket)
    from scipy.spatial import ConvexHull
    v=v.copy(); y=v[:,1]; g=m>.5
    for y0 in np.arange(y[g].min(),y[g].max()+.02,.02):
        b=g&(np.abs(y-y0)<.035); s=g&(np.abs(y-y0)<=.0101)
        if b.sum()<8 or not s.any(): continue
        P=v[b][:,[0,2]]; c=(P.max(0)+P.min(0))/2; H=ConvexHull(P-c).equations; q=v[s][:,[0,2]]-c; r=np.linalg.norm(q,axis=1); d=q/np.maximum(r,1e-6)[:,None]; t=d@H[:,:2].T; R=np.where(t>1e-3,-H[:,2]/np.maximum(t,1e-3),9).min(1); kk=k(y[s]); rr=r+(R-r)*kk; v[s,0]=c[0]+d[:,0]*rr; v[s,2]=c[1]+d[:,1]*rr
    return v
def tasi(Vs,Ws,V,k=6): d,i=cKDTree(Vs).query(V,k=k); w=1/(d+1e-4); w/=w.sum(1,keepdims=True); return (Ws[i]*w[...,None]).sum(1)
def paket(ad,mat,V,F,W,olc,renk=None,ao_=True,N=None):
    N=normaller(V,F) if N is None else N; a=ao(V,F,N) if ao_ else np.ones(len(V)); vi,UV,F2=kup_uv(V,N,F,olc); J,w=agirlik4(W); c=np.ones((len(V),4)); c[:,3]=a; 
    if renk is not None: c[:,:3]=renk
    return dict(ad=ad,mat=mat,V=V[vi],N=N[vi],F=F2,UV=UV,C=c[vi],J=J[vi],W=w[vi])
def yonler(J): 
    y={}; 
    for a,b in [('kol','on'),('on','el'),('bur','el'),('bacak','diz'),('diz','ayak')]:
        for s in ('Sol','Sag'): d=J[b+s]-J[a+s]; y[a+s]=d/np.linalg.norm(d)
    return y
def oyuncu():
    V=hedef([('macrodetails/caucasian-male-young',1),('macrodetails/universal-male-young-averagemuscle-averageweight',1)]); y0=V[:13380,1].min(); V=(V-[0,y0,0])*.1; J=eklem(V); y=yonler(J); boy=V[:13380,1].max(); print('boy',boy,{k:v.round(3).tolist() for k,v in J.items() if k in('kalca','bas','kolSol','elSol','dizSol','ayakSol')})
    T=G['helper-tights']; P=[]; bel=J['kalca'][1]+.035
    # ceket
    q=sec(V,T,lambda C:C[:,1]>bel-.13); v,f,w=alt_bol(V,q,W0); F=ucgen(f); v,F,w=sikis(v,F,w); 
    # kalça altındaki bacak yüzeyleri cekete katılmasın
    v=duzgun(v,F,3); N=normaller(v,F); kol=w[:,[IX[a+s] for a in('kol','on','bur','el') for s in('Sol','Sag')]].sum(1); e=np.where(kol>.5,.014,.024); alt=np.clip((v[:,1]-(bel-.13))/.1,0,1); v=v+N*e[:,None]; v=kilif(v,w,1-kol,lambda y:np.clip((1.36-y)/.12,0,1)*.9); v=duzgun(v,F,5,mask=1-kol*.4); v=kir(v,F,w,J,y,.011,0); v=kir(v,F,w,J,y,.004,1,2.2); v=duzgun(v,F,1,.4); b=sinir(F); 
    P.append(paket('ceket','ceket',v,F,w,1)); print('ceket')
    # yaka ve manşet halkaları
    def halka(c,ax,r,R,h,kemik,n=22,mat='orgu'):
        ax=ax/np.linalg.norm(ax); u=np.cross(ax,[0,0,1.]); u/=np.linalg.norm(u); z=np.cross(ax,u); pr=[(0,0),(.25,.9),(.6,1),(1,.8),(1,0.1),(.5,-.35)]; vv=[];ff=[]
        for i in range(n):
            a=i/n*2*np.pi
            for t,k in pr: rr=r+R*k*(1+.12*np.sin(a*9)); vv.append(c+ax*(t*h)+(u*np.cos(a)*r_x(c)+z*np.sin(a))*rr)
        m=len(pr)
        for i in range(n):
            for k in range(m-1): a=i*m+k;b_=((i+1)%n)*m+k; ff+=[[a,a+1,b_+1],[a,b_+1,b_]]
        vv=np.array(vv);ff=np.array(ff); ww=np.zeros((len(vv),len(KM))); 
        for k,q_ in kemik: ww[:,IX[k]]=q_
        return vv,ff,ww
    r_x=lambda c:1.0
    for s in('Sol','Sag'):
        d=J['el'+s]-J['on'+s]; d/=np.linalg.norm(d); vv,ff,ww=halka(J['el'+s]-d*.052,d,.031,.009,.05,[('bur'+s,.75),('el'+s,.25)]); P.append(paket('mansset'+s,'orgu',vv,ff,ww,1,ao_=False))
    # pantolon
    q=sec(V,T,lambda C:(C[:,1]<bel+.03)&(C[:,1]>.075)&(np.abs(C[:,0])<.42*1)); C_=np.array([V[f_].mean(0) for f_ in q]); q=[f_ for f_,c in zip(q,C_) if W0[f_][:,[IX['el'+s] for s in('Sol','Sag')]].sum()<.01 and W0[f_][:,[IX['on'+s] for s in('Sol','Sag')]+[IX['bur'+s] for s in('Sol','Sag')]].sum()<.01]
    v,f,w=alt_bol(V,q,W0); F=ucgen(f); v,F,w=sikis(v,F,w); v=duzgun(v,F,3); N=normaller(v,F); as_=np.clip(1-(v[:,1]-.09)/.25,0,1); v=v+N*(.010+.012*as_)[:,None]; v=duzgun(v,F,3); v=kir(v,F,w,J,y,.011,2,.9); v=kir(v,F,w,J,y,.004,1,2); v=duzgun(v,F,1,.4); P.append(paket('pantolon','pantolon',v,F,w,1)); print('pantolon')
    # bot
    for s,sg in(('Sol',1),('Sag',-1)):
        q=sec(V,G['body'],lambda C:(C[:,1]<.2)&(C[:,0]*sg>0)); F=ucgen(q); v,F,w=sikis(V,F,W0); v=duzgun(v,F,6); v=v+normaller(v,F)*.011; v3,F3=kapat(v,F); vv,F2=remesh(v3,F3,.007,.6); vv=duzgun(vv,F2,8,.6); k=vv[:,1]<.03; vv[k,1]=np.maximum(vv[k,1]*.4-.004,-.008); vv=duzgun(vv,F2,2,.4); w2=tasi(v,w,vv); 
        m=bpy.data.meshes.new('x'); ren=np.where(vv[:,1:2]<.022,.35,1.0)*np.ones(3); P.append(paket('bot'+s,'bot',vv,F2,w2,1,ren))
    print('bot')
    # eldiven
    for s,sg in(('Sol',1),('Sag',-1)):
        el=[IX['el'+s]]+[IX[f'p{i}{j}{s}'] for i in range(1,6) for j in range(1,4)]; q=[f_ for f_ in G['body'] if W0[f_][:,el].sum(1).min()>.18 and V[f_[0],0]*sg>0]; F=ucgen(q); v,F,w=sikis(V,F,W0); v=duzgun(v,F,2,.5); v=v+normaller(v,F)*.0026; v=kir(v,F,w,J,{},.0016,1,3); v=duzgun(v,F,1,.3); P.append(paket('eldiven'+s,'eldiven',v,F,w,1))
    # baş (gölge için)
    q=sec(V,G['body'],lambda C:C[:,1]>J['boyun'][1]-.0); F=ucgen(q); v,F,w=sikis(V,F,W0); P.append(paket('kafa','ten',v,F,w,1,ao_=False))
    yaz(CIK+'oyuncu.glb',P,[(a,-1 if e is None else IX[e],J[a]) for a,e,_ in KM])
def bas(): # arkadaşın başı: yüz, gözler, bere, boyunluk (ayrı dosya, yalnız birlikte oynarken yüklenir)
    V=hedef([('macrodetails/caucasian-male-young',1),('macrodetails/universal-male-young-averagemuscle-averageweight',1)]); y0=V[:13380,1].min(); V=(V-[0,y0,0])*.1; J=eklem(V); P=[]; st=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
    A=np.zeros((len(V),4))  # dudak, kaş, göz kapağı, kulak/yanak
    for b,L in WW.items():
        k=0 if b.startswith('oris') else 1 if b.startswith('oculi') else 2 if b.startswith('orbic') else 3 if b.startswith(('levator','risorius')) else -1
        if k>=0:
            for i,w in L: A[i,k]+=w
    q=sec(V,G['body'],lambda C:C[:,1]>J['boyun'][1]-.02); v,f,wa=alt_bol(V,q,np.c_[W0,A]); F=ucgen(f); v,F,wa=sikis(v,F,wa); w,a=wa[:,:len(KM)],wa[:,len(KM):]
    goz=np.array([V[np.unique(np.concatenate(G[g_]))].mean(0) for g_ in('helper-l-eye','helper-r-eye')]); ey=goz[:,1].mean(); ez=goz[:,2].mean(); ex=abs(goz[0,0]); zo=v[:,2].max(); tep=v[:,1].max(); print('göz',goz.round(3),'burun ucu',zo.round(3),'tepe',tep.round(3)); X=np.abs(v[:,0])
    # yüz rengi: soğuktan kızarmış burun ve yanaklar, koyu kaşlar, göz çevresi
    d=lambda c,r:np.exp(-(((np.c_[X,v[:,1:]]-c)/r)**2).sum(1)); n=fbm(v*60,0); n2=fbm(v*240,1); r=np.outer(.92+.16*n+.10*(n2-.5),[.56,.37,.285]); kz=d([0,ey-.040,zo],[.018,.022,.03])*.9+d([.040,ey-.038,ez+.012],[.024,.022,.03])*.6; r=r*(1-np.outer(np.clip(kz,0,1),[.02,.26,.24]))
    kas=st(v[:,1],ey+.0155,ey+.0195)*(1-st(v[:,1],ey+.0255,ey+.0315))*st(X,ex-.022,ex-.012)*(1-st(X,ex+.018,ex+.026))*st(v[:,2],ez-.012,ez+.004); r=r*(1-np.outer(np.clip(kas*(.70+.55*fbm(v*[500,120,300],2)),0,.92),[1,1,1])); gc=d([ex,ey-.002,ez+.012],[.021,.013,.02]); r=r*(1-np.outer(gc*.30,[.7,1,.85])); C=v[F].mean(1); g_=(C[:,1]>ey-.050)&(C[:,1]<ey+.055-(zo-C[:,2])*.30+.012); F=F[g_]; v,F,w,r=sikis(v,F,w,r); P.append(paket('yuz','ten',v,F,w,1,np.clip(r,0,1),ao_=True))
    # gözler
    for s_,g_,c in(('Sol','helper-l-eye',goz[0]),('Sag','helper-r-eye',goz[1])):
        v2,f2,w2=alt_bol(V,G[g_],W0); v2,f2,w2=alt_bol(v2,f2,w2); F2=ucgen(f2); v2,F2,w2=sikis(v2,F2,w2); u=(v2-c)/np.linalg.norm(v2-c,axis=1,keepdims=True); t=np.arccos(np.clip(u[:,2],-1,1)); ir=np.outer(np.ones(len(u)),[.62,.58,.54]); ir[t<.42]=[.10,.066,.036]; ir[(t<.42)&(t>.36)]=[.03,.02,.013]; ir[t<.17]=[.003,.003,.003]; w2=np.zeros((len(v2),len(KM))); w2[:,IX['bas']]=1; P.append(paket('goz'+s_,'goz',v2,F2,w2,1,ir,ao_=False,N=u))
    # kulaksız baş: bere ve boyunluk bunun üstüne oturur
    q=sec(V,G['body'],lambda C:C[:,1]>J['boyun'][1]-.12); Fh=ucgen(q); u_=np.unique(Fh); vh,Fh2,_=sikis(V,Fh,W0); km=st(np.abs(vh[:,0]),.060,.068)*st(vh[:,1],ey-.075,ey-.06)*(1-st(vh[:,1],ey+.045,ey+.06))*st(vh[:,2],-.03,-.01)*(1-st(vh[:,2],.075,.09)); vh=duzgun(vh,Fh2,400,.7,km); V=V.copy(); V[u_]=vh
    # bere: alın çizgisinin üstü, kulakları örter
    cz=lambda p:np.maximum(ey-.080,ey+.034-(zo-p[...,2])*.30-np.maximum(0,.080-p[...,2])*.75); q=sec(V,G['body'],lambda C:C[:,1]>cz(C)-.004); v,f,w=alt_bol(V,q,W0); v,f,w=alt_bol(v,f,w); F=ucgen(f); v,F,w=sikis(v,F,w); m=np.ones(len(v)); b=sinir(F); v=duzgun(v,F,60,.6); N=normaller(v,F); h=(v[:,1]-cz(v)); kat=1-st(h,.040,.047); v=v+N*(.0125+.0065*kat)[:,None]; up=st(v[:,1],tep-.09,tep+.01); v=v+np.outer(up,[0,.020,-.016]); v=duzgun(v,F,6,.5); al=st(h,-.012,.004); v=v-normaller(v,F)*((1-al)*.012)[:,None]; an=np.arctan2(v[:,0],v[:,2]-ez+.07); v=v+normaller(v,F)*(np.sin(an*62)*.0011*(.55+.45*kat)+ (fbm(v*26,1)-.5)*.006*(1-kat))[:,None]
    r=np.outer(.80+.20*(.5+.5*np.sin(an*62)),[1,1,1]); r=r*(1-.35*np.exp(-((h-.0435)/.0035)**2))[:,None]; P.append(paket('bere','bere',v,F,w,1,r,ao_=False))
    # boyunluk: boyundan burnun üstüne çekilmiş polar
    bz=lambda p:ey-.026-(zo-p[...,2])*.05; q=sec(V,G['body'],lambda C:(C[:,1]<bz(C)+.004)&(C[:,1]>J['boyun'][1]-.055)&(np.abs(C[:,0])<.105)); v,f,w=alt_bol(V,q,W0); F=ucgen(f); v,F,w=sikis(v,F,w); v=duzgun(v,F,40,.6); N=normaller(v,F); boyn=1-st(v[:,1],J['bas'][1]-.02,J['bas'][1]+.05); v=v+N*(.0135+.016*boyn)[:,None]; bur=np.exp(-(v[:,0]/.024)**2)*st(v[:,1],ey-.100,ey-.052)*st(v[:,2],ez,zo); v[:,2]+=bur*.0065; an=np.arctan2(v[:,0],v[:,2]-J['bas'][2]); k_=np.sin(v[:,1]*150+np.sin(an*2+1)*1.8+fbm(v*12,0)*5)*(.25+.75*boyn); v=duzgun(v,F,3,.5)+N*(k_*.0042+(fbm(v*30,2)-.5)*.004)[:,None]; ust=st(v[:,1],bz(v)-.010,bz(v)+.002); v=v+normaller(v,F)*(ust*.0015)[:,None]
    P.append(paket('boyunluk','boyunluk',v,F,w,1,np.outer(.86+.14*k_,[1,1,1]),ao_=True))
    # sırt çantası: gövde, kapak, ön cep, yan cepler, askılar
    import mathutils.bvhtree as bt; from mathutils import Vector
    T=G['helper-tights']; bel=J['kalca'][1]+.035; q=sec(V,T,lambda C:(C[:,1]>bel-.13)); Fg=ucgen(q); vg,Fg,wg=sikis(V,Fg,W0); vg=duzgun(vg,Fg,3); eg=wg[:,[IX[a_+s_] for a_ in('kol','on','bur','el') for s_ in('Sol','Sag')]].sum(1); vg=vg+normaller(vg,Fg)*np.where(eg>.5,.016,.028)[:,None]; vg=kilif(vg,wg,1-eg,lambda y:np.clip((1.36-y)/.12,0,1)*.9); vg=duzgun(vg,Fg,5); ag_=bt.BVHTree.FromPolygons(vg.tolist(),Fg.tolist()); gy=J['gogus'][1]; sirt=vg[(np.abs(vg[:,0])<.1)&(vg[:,1]>gy-.2)&(vg[:,1]<gy+.15),2].min(); print('gogus',J['gogus'].round(3),'sirt',sirt.round(3))
    def yastik(c,b,n=9,us=4.0): # yuvarlatılmış, şişkin kutu
        Q=[];FF=[]
        for ax in range(3):
            for sg in(1,-1):
                o=len(Q)
                for i in range(n+1):
                    for j in range(n+1): a_=np.zeros(3); a_[ax]=sg; a_[(ax+1)%3]=2*i/n-1; a_[(ax+2)%3]=(2*j/n-1); Q.append(a_)
                for i in range(n):
                    for j in range(n): k=o+i*(n+1)+j; L=[k,k+n+1,k+n+2,k+1]; L=L if sg>0 else L[::-1]; FF+=[[L[0],L[1],L[2]],[L[0],L[2],L[3]]]
        Q=np.array(Q); r_=(np.abs(Q)**us).sum(1)**(1/us); Q=Q/r_[:,None]; return Q*np.array(b)/2+np.array(c),np.array(FF)
    def kaynak(L): V_=[];F_=[];o=0; [ (V_.append(a_),F_.append(b_+sum(len(x) for x in V_[:-1]))) for a_,b_ in L]; return np.concatenate(V_),np.concatenate(F_)
    gy+=.055; zc=sirt-.062; L=[yastik([0,gy-.06,zc],[.31,.47,.185]),yastik([0,gy+.165,zc-.006],[.325,.10,.215]),yastik([0,gy-.15,zc-.095],[.235,.20,.09]),yastik([.165,gy-.17,zc],[.06,.19,.12]),yastik([-.165,gy-.17,zc],[.06,.19,.12])]
    vv,ff=kaynak(L); vv,ff=remesh(vv,ff,.0085,.45); vv=duzgun(vv,ff,3,.5); N=normaller(vv,ff); vv=vv+N*((fbm(vv*[14,9,14],0)-.5)*.022+(fbm(vv*45,1)-.5)*.004)[:,None]; vv=duzgun(vv,ff,1,.5); w2=np.zeros((len(vv),len(KM))); w2[:,IX['gogus']]=1; r=np.outer(np.where(vv[:,1]>gy+.115,.72,1.0),[1,1,1]); P.append(paket('canta','canta',vv,ff,w2,1,r))
    gy-=.055; ser=[]
    def serit(yol,en,ka=.007,n=64):
        yol=np.array(yol); t=np.linspace(0,1,len(yol)); from scipy.interpolate import CubicSpline; p=CubicSpline(t,yol)(np.linspace(0,1,n)); S=[];M=[]
        for a_ in p: h_=ag_.find_nearest(Vector(a_.tolist())); S.append(np.array(h_[0])); M.append(np.array(h_[1]))
        S=np.array(S); M=np.array(M); 
        for _ in range(6): S[1:-1]=(S[:-2]+2*S[1:-1]+S[2:])/4; M[1:-1]=(M[:-2]+2*M[1:-1]+M[2:])/4
        M/=np.linalg.norm(M,axis=1,keepdims=True); tg=np.gradient(S,axis=0); tg/=np.linalg.norm(tg,axis=1,keepdims=True); yn=np.cross(tg,M); yn/=np.linalg.norm(yn,axis=1,keepdims=True); S=S+M*(.013+.004*np.sin(np.linspace(0,np.pi,n)))[:,None]; pr=[(-1,-.6),(-1,.5),(-.8,1),(.8,1),(1,.5),(1,-.6)]; vv=[S+yn*(a_*en/2)+M*(b_*ka) for a_,b_ in pr]; vv=np.stack(vv,1).reshape(-1,3); m=len(pr); ff=[]
        for i in range(n-1):
            for k in range(m): a_=i*m+k; b_=i*m+(k+1)%m; ff+=[[a_,b_,b_+m],[a_,b_+m,a_+m]]
        ff=np.array(ff); 
        if ((vv[ff[:,0]]-S[ff[:,0]//m])*np.cross(vv[ff[:,1]]-vv[ff[:,0]],vv[ff[:,2]]-vv[ff[:,0]])).sum()<0: ff=ff[:,::-1]
        return vv,ff
    for s_ in(1,-1): ser.append(serit([[s_*.075,gy+.15,sirt-.02],[s_*.080,gy+.235,sirt+.05],[s_*.098,gy+.225,sirt+.12],[s_*.108,gy+.12,.16],[s_*.112,gy+.0,.17],[s_*.130,gy-.10,.13],[s_*.165,gy-.17,.04],[s_*.150,gy-.20,sirt+.02],[s_*.11,gy-.21,sirt-.02]],.052))
    ser.append(serit([[-.11,gy+.045,.18],[-.05,gy+.040,.20],[0,gy+.038,.20],[.05,gy+.040,.20],[.11,gy+.045,.18]],.022,.004,24)); vv,ff=kaynak(ser); wn=tasi(vg,wg,vv,8); P.append(paket('aski','canta',vv,ff,wn,1,np.outer(np.ones(len(vv))*.62,[1,1,1])))
    yaz(CIK+'bas.glb',P,[(a_,-1 if e is None else IX[e],J[a_]) for a_,e,_ in KM])
def yanki():
    V=hedef([('macrodetails/caucasian-male-old',.6),('macrodetails/caucasian-male-young',.4),('macrodetails/universal-male-old-minmuscle-minweight',1)]); V=(V-[0,V[:13380,1].min(),0])*.1; J=eklem(V)
    # uzuvları uzat
    S={'bel':1.12,'gogus':1.05,'boyun':1.55,'kol':1.3,'on':1.38,'bur':1.38,'bacak':1.16,'diz':1.22}; ss=lambda a:next((v for k,v in S.items() if a.startswith(k)),1.7 if a[0]=='p' and a[1].isdigit() else 1.0)
    CO={}; 
    for a,e,_ in KM: CO.setdefault(e,[]).append(a)
    uc=lambda a:J[[c for c in CO[a]][0]] if a in CO and not a.startswith('el') else (J['p31'+a[2:]] if a.startswith('el') else J[a]+(J[a]-J[KM[IX[a]][1]])*.9)
    JN={}; 
    for a,e,_ in KM: 
        if e is None: JN[a]=J[a]; continue
        d=uc(e)-J[e]; d=d/max(np.linalg.norm(d),1e-6); o=J[a]-J[e]; k=ss(e) if not e.startswith('el') and e!='kalca' and e!='gogus' or e=='bel' else 1.0; JN[a]=JN[e]+o+d*(o@d)*(k-1)
    def donus(v,w):
        o=np.zeros_like(v)
        for a,i in IX.items():
            m=w[:,i]>1e-4
            if not m.any(): continue
            d=uc(a)-J[a]; L=np.linalg.norm(d); d=d/max(L,1e-6); r=v[m]-J[a]; k=ss(a) if a not in('el','kalca') else 1; t=r@d; r=r+np.outer(t,d)*(k-1); 
            if a[0]=='p' and a[1].isdigit(): r=r*.92+np.outer(r@d,d)*.08
            o[m]+=w[m,i][:,None]*(JN[a]+r)
        return o
    B=G['body']; F=ucgen(B); v,F,w=sikis(V,F,W0); 
    # yüzü silinmiş baş
    bas=w[:,IX['bas']]; on=np.clip((v[:,2]-J['bas'][2]-.035)/.03,0,1)*np.clip((v[:,1]-(J['bas'][1]-.03))/.02,0,1)*(bas>.4); v2=duzgun(v,F,140,.6,on); v2=duzgun(v2,F,4,.5,1-on); v2=donus(v2,w); vv,F2=remesh(v2,F,.0085,.30); vv=duzgun(vv,F2,2,.4); w2=tasi(v2,w,vv); 
    kfa=np.clip((vv[:,1]-JN['bas'][1])/.05,0,1); N=normaller(vv,F2); n1=fbm(vv*9,0); n2=fbm(vv*34,1); r=np.outer(np.ones(len(vv)),[.50,.47,.43])*(.55+.75*n1)[:,None]; dm=np.clip(1-np.abs(n2-.5)*16,0,1)*.45; r=r*(1-dm[:,None]*[.55,.35,.25]); par=w2[:,[IX[f'p{i}{j}{s}'] for i in range(1,6) for j in(2,3) for s in('Sol','Sag')]].sum(1); r=r*(1-.72*par[:,None]); r=np.clip(r,0,1)
    P=[paket('govde','ten',vv,F2,w2,1,r)]; print('yanki gövde',len(F2))
    # yırtık tulum
    T=G['helper-tights']; v,f,w=alt_bol(V,T,W0); F=ucgen(f); v,F,w=sikis(v,F,w); v=donus(v,w); v=duzgun(v,F,4); N=normaller(v,F); v=v+N*.016; v=duzgun(v,F,4); v=v+normaller(v,F)*.005; y={}
    for a,b in [('kol','on'),('on','el'),('bur','el'),('bacak','diz'),('diz','ayak')]:
        for s in ('Sol','Sag'): d=JN[b+s]-JN[a+s]; y[a+s]=d/np.linalg.norm(d)
    v=kir(v,F,w,JN,y,.02,0,.7); v=kir(v,F,w,JN,y,.007,1,1.6); C=v[F].mean(1); n=fbm(C*7,2); n3=fbm(C*20,0); kolu=np.zeros(len(F)); 
    for s in('Sol','Sag'): a,b=JN['on'+s],JN['el'+s]; d=(b-a)/np.linalg.norm(b-a); t=((C-a)@d)/np.linalg.norm(b-a); m=w[F].mean(1)[:,[IX['on'+s],IX['bur'+s],IX['el'+s]]].sum(1)>.5; kolu=np.where(m,t,kolu); 
    pac=np.clip((.42-C[:,1])/.42,0,1); del_=(C[:,1]>JN['boyun'][1]+.03)|(kolu>1.02)|(C[:,1]<.10); F=F[~del_]; say=np.zeros(len(v)); ky=np.zeros(len(v)); 
    for i in range(3): np.add.at(ky,F[:,i],np.maximum(kolu[~del_],0)); np.add.at(say,F[:,i],1)
    ky/=np.maximum(say,1); yk=np.clip((v[:,1]-(JN['boyun'][1]-.07))/.10,0,1); pc=np.clip((.50-v[:,1])/.40,0,1); yirt=np.clip(np.maximum.reduce([ky,pc,yk]),0,1); n=fbm(v*5,1); r=np.c_[np.clip(.4+.9*n,0,1),yirt,np.ones(len(v))]; v,F,w,r=sikis(v,F,w,r); P.append(paket('tulum','tulum',v,F,w,1,r))
    y0=vv[:,1].min(); 
    for p_ in P: p_['V']=p_['V']-[0,y0,0]
    kb=[(a,-1 if e is None else IX[e],JN[a]-np.array([0,y0,0])) for a,e,_ in KM]; print('boy',vv[:,1].max()-y0); yaz(CIK+'yanki.glb',P,kb)
{'oyuncu':oyuncu,'yanki':yanki,'bas':bas}[sys.argv[1]]()
