# Suret'in canavar hali: işaretli uzaklık alanı -> tek parça, kemikli model (canavar.bin)
# python canavar.py cikti.bin   (numpy scipy scikit-image fast-simplification)
import sys, json, numpy as np, fast_simplification as fs
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
R=np.random.default_rng(7); V3=lambda *a: np.array(a,np.float32)
class Alan:
    def __init__(s,lo,hi,h): s.lo=V3(*lo); s.h=h; s.n=np.ceil((V3(*hi)-s.lo)/h).astype(int)+1; s.d=np.full(s.n,.12,np.float32)
    def kutu(s,lo,hi,p):
        a=np.clip(((lo-p-s.lo)/s.h).astype(int),0,s.n-1); b=np.clip(((hi+p-s.lo)/s.h).astype(int)+2,1,s.n); sl=tuple(slice(i,j) for i,j in zip(a,b)); g=np.meshgrid(*[s.lo[i]+s.h*np.arange(a[i],b[i],dtype=np.float32) for i in range(3)],indexing='ij',sparse=True); return sl,g
    def kat(s,sl,d,k,op):
        e=s.d[sl]
        if op=='-': d=-d; h=np.clip(.5+.5*(d-e)/k,0,1); s.d[sl]=e+(d-e)*h+k*h*(1-h)
        else: h=np.clip(.5+.5*(e-d)/k,0,1); s.d[sl]=e*(1-h)+d*h-k*h*(1-h)
    def kap(s,a,b,r0,r1=None,k=.02,op='+',olc=(1,1,1)):  # yuvarlak koni
        r1=r0 if r1 is None else r1; a,b=V3(*a),V3(*b); r=max(r0,r1); sl,g=s.kutu(np.minimum(a,b)-r/min(olc),np.maximum(a,b)+r/min(olc),k+.03); q=[(g[i]-a[i])*olc[i] for i in range(3)]; ab=(b-a)*V3(*olc); L=float(ab@ab)+1e-9; t=np.clip((q[0]*ab[0]+q[1]*ab[1]+q[2]*ab[2])/L,0,1); d=np.sqrt((q[0]-ab[0]*t)**2+(q[1]-ab[1]*t)**2+(q[2]-ab[2]*t)**2)-(r0+(r1-r0)*t); s.kat(sl,d/max(1,min(olc)),k,op)
    def yol(s,P,r0,r1=None,k=.012,op='+'):
        r1=r0 if r1 is None else r1; n=len(P)-1
        for i in range(n): s.kap(P[i],P[i+1],r0+(r1-r0)*i/n,r0+(r1-r0)*(i+1)/n,k,op)
    def top(s,c,r,k=.02,op='+'): # elipsoit
        c,r=V3(*c),V3(*r); sl,g=s.kutu(c-r,c+r,k+.03); q=[(g[i]-c[i])/r[i] for i in range(3)]; m=np.sqrt(q[0]**2+q[1]**2+q[2]**2); s.kat(sl,(m-1)*r.min(),k,op)
    def ag(s,hedef):
        v,f,_,_=marching_cubes(s.d,0,spacing=(s.h,)*3); v=(v+s.lo).astype(np.float32); f=f.astype(np.int32)
        if len(f)>hedef: v,f=fs.simplify(v,f,target_reduction=1-hedef/len(f))
        # köşe karartması: normal yönünde alana bak
        n=nor(v,f); ao=np.zeros(len(v))
        for u in (.012,.03,.06): p=(v+n*u-s.lo)/s.h; ao+=np.clip(map_coordinates(s.d,p.T,order=1,mode='nearest')/u,0,1)/3
        return v,f,n,np.clip(ao,.05,1)
def nor(v,f):
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]; m=np.cross(b-a,c-a); n=np.zeros_like(v)
    for i in range(3): np.add.at(n,f[:,i],m)
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
# kemikler: ad, baba, baş, uç
K=[('kok',-1,(0,1.0,0),(0,1.12,-.02)),('bel',0,(0,1.12,-.02),(0,1.34,-.05)),('gogus',1,(0,1.34,-.05),(0,1.64,-.08)),('boyun',2,(0,1.64,-.08),(0,1.78,.01)),('bas',3,(0,1.78,.01),(0,1.95,.08)),('cene',4,(0,1.80,.035),(0,1.73,.17))]
for s,n in ((-1,'l'),(1,'r')):
    b=len(K); K+=[('omuz_'+n,2,(s*.19,1.6,-.07),(s*.33,1.19,-.1)),('dirsek_'+n,b,(s*.33,1.19,-.1),(s*.43,.77,.0)),('el_'+n,b+1,(s*.43,.77,.0),(s*.455,.67,.02)),('parmak_'+n,b+2,(s*.455,.67,.02),(s*.48,.42,.07))]
    b=len(K); K+=[('kalca_'+n,0,(s*.095,.99,0),(s*.14,.54,.05)),('diz_'+n,b,(s*.14,.54,.05),(s*.135,.1,-.05)),('ayak_'+n,b+1,(s*.135,.1,-.05),(s*.15,.02,.15))]
I={k[0]:i for i,k in enumerate(K)}
P=[] # parçalar: v,f,ao,sinif(0 et,1 diş/tırnak,2 göz,3 ağız içi),kemik ağırlığı işlevi
# ---------- gövde
A=Alan((-.62,-.02,-.36),(.62,1.86,.34),.0055)
A.kap((0,1.02,-.01),(0,1.10,-.02),.085,.07,.04,olc=(.72,1,1.05)); A.kap((0,1.1,-.035),(0,1.32,-.06),.052,.05,.05,olc=(.8,1,1)); A.kap((0,1.36,-.04),(0,1.52,-.06),.092,.108,.05,olc=(.78,1,1.05)); A.kap((-.12,1.6,-.075),(.12,1.6,-.075),.062,k=.05)
A.kap((0,1.6,-.08),(0,1.8,.02),.045,.05,.04)
for s in (-1,1):
    A.kap((s*.02,1.62,.0),(s*.19,1.63,-.05),.012,.016,.018) # köprücük
    A.kap((s*.045,1.64,.0),(s*.03,1.8,.05),.011,.012,.015); A.kap((s*.12,1.62,-.11),(s*.03,1.79,-.02),.02,.018,.03)
    A.yol([(s*.07,1.62,-.165),(s*.155,1.6,-.15),(s*.125,1.43,-.175),(s*.07,1.62,-.165)],.014,k=.02) # kürek kemiği
    A.yol([(s*.03,1.0,.075),(s*.1,1.09,.06),(s*.135,1.12,-.02),(s*.09,1.1,-.09)],.017,k=.022) # leğen
    for i in range(8): # kaburga
        y=1.57-i*.034; w=.125+.022*np.sin(i/7*3.1)-.012*max(0,i-5); a=np.linspace(-.35,2.55-.13*i,12); A.yol([(s*np.sin(t+.35)*w if t>-.3 else s*.012, y+.03-.028*t-.012*i*(t/2.5)**2, -.055-np.cos(t+.35)*(.118+.004*i) ) for t in a],.0098,.0075,.0095)
    # kol
    o,d,b=[V3(s*.19,1.6,-.07),V3(s*.33,1.19,-.1),V3(s*.43,.77,.0)]
    A.top(o,(.058,.062,.055),.035); A.kap(o,d,.036,.024,.03); A.kap(o+V3(s*.03,-.08,.02),o*.45+d*.55+V3(0,0,.012),.03,.02,.03); A.kap(o+V3(s*.01,-.1,-.025),o*.3+d*.7+V3(0,0,-.02),.022,.014,.02); A.top(d+V3(0,.0,-.008),(.03,.036,.034),.02)
    A.kap(d,b,.026,.017,.02); A.kap(d+V3(s*.012,-.03,.01),d*.45+b*.55+V3(s*.006,0,.008),.026,.012,.022); A.kap(d+V3(0,.0,-.02),b+V3(0,.03,-.008),.011,.008,.012)
    for i in range(3): t=.3+.2*i; A.kap(d*(1-t)+b*t+V3(0,0,-.018),d*(1-t)+b*t+V3(s*.006,.045,-.06-.018*(1-i)),.012,.002,.012) # dirsek dikenleri
    # el
    e=V3(s*.455,.67,.02); A.top(b,(.022,.026,.02),.015); A.kap(b,e+V3(-s*.012,.03,0),.02,.022,.018)
    for j in range(4):
        x=(j-1.5)/1.5; c=e+V3(s*.004+x*.012,-.012-.008*abs(x),x*-.034+.004); A.kap(b+V3(0,-.02,x*-.012),c,.011,.0115,.012); u=[.082,.095,.09,.075][j]; p=c; ac=.12+.05*j
        for m in range(3): ac+=.16; q=p+V3(s*.16-.0*x,-1,x*-.28+ac*.42)/1.05*u*(1,.8,.6)[m]; A.kap(p,q,.0105-.0012*m,.009-.0012*m,.006); A.top(q,(.0112-.0012*m,)*3,.006); p=q
        if j==0 or 1: P.append(('pence',p,p+V3(s*.004,-.055,.03),.0085,'parmak_'+('l' if s<0 else 'r')))
    p=e+V3(-s*.012,.055,.03)
    for m in range(2): q=p+V3(-s*.012,-.05,.04-.012*m); A.kap(p,q,.0125-.0015*m,.0105,.008); p=q
    P.append(('pence',p,p+V3(-s*.004,-.048,.012),.008,'parmak_'+('l' if s<0 else 'r')))
    # bacak
    h,dz,a=V3(s*.095,.99,0),V3(s*.14,.54,.05),V3(s*.135,.1,-.05)
    A.top(h+V3(s*.02,0,0),(.06,.065,.062),.04); A.kap(h,dz,.056,.03,.03); A.kap(h+V3(s*.02,-.08,.03),h*.35+dz*.65+V3(0,0,.022),.034,.022,.03); A.kap(h+V3(0,-.06,-.045),h*.3+dz*.7+V3(0,0,-.03),.03,.013,.025); A.top(dz+V3(0,0,.012),(.032,.04,.034),.018)
    A.kap(dz,a,.03,.018,.02); A.kap(dz+V3(0,-.05,-.03),dz*.45+a*.55+V3(0,0,-.02),.031,.013,.025); A.kap(dz+V3(0,-.03,.02),a+V3(0,.02,.018),.011,.009,.012); A.kap(a+V3(0,.0,-.03),a+V3(0,.12,-.028),.01,.01,.014)
    A.kap(a,V3(s*.145,.035,.07),.026,.022,.02); A.top(a+V3(0,-.055,-.03),(.024,.03,.034),.018)
    for j in range(4): x=(j-1.5)/1.5; p=V3(s*.145+x*.03,.026,.075); q=p+V3(x*.022,-.004,.06-.01*abs(x)); w=q+V3(x*.012,-.004,.04); A.kap(p,q,.0135,.0115,.01); A.kap(q,w,.0118,.0095,.006); P.append(('pence',w,w+V3(x*.006,-.012,.042),.0078,'ayak_'+('l' if s<0 else 'r')))
A.kap((0,1.58,.045),(0,1.36,.075),.013,.009,.015)
for i in range(17): # omurga dikenleri
    t=i/16; y=1.06+t*.66; z=np.interp(y,[1.06,1.2,1.35,1.5,1.62,1.72],[-.088,-.092,-.128,-.17,-.155,-.075]); u=.018+.045*np.sin(np.clip((t-.25)/.75,0,1)*3.1)**1.2; A.kap((0,y,z+.02),(0,y-.006,z),.0155,.013,.012); A.kap((0,y,z),(0,y+.012+u*.35,z-u),.011,.002,.009)
A.top((0,1.22,.035),(.075,.1,.055),.05,'-') # çökük karın
kir=np.random.default_rng(3); g=kir.normal(0,1,tuple(A.n//5+3)).astype(np.float32); ix=np.stack(np.meshgrid(*[np.arange(n)/5 for n in A.n],indexing='ij'),0).astype(np.float32); A.d+=map_coordinates(g,ix.reshape(3,-1),order=1).reshape(A.d.shape)*.0011
govde=A.ag(34000)
# ---------- baş ve çene
def basA():
    B=Alan((-.14,1.68,-.16),(.14,2.06,.26),.0034)
    B.kap((0,1.89,-.03),(0,1.93,.06),.088,.074,.04,olc=(1.12,1,1)); B.kap((0,1.80,-.03),(0,1.86,-.02),.05,.06,.04); B.kap((0,1.86,.06),(0,1.845,.15),.058,.04,.035,olc=(1,1.15,1))
    B.kap((-.045,1.915,.115),(.045,1.915,.115),.018,k=.025)
    for s in (-1,1):
        B.kap((s*.055,1.865,.1),(s*.072,1.855,.02),.016,.014,.02); B.kap((s*.02,1.92,.128),(s*.066,1.935,.085),.012,.012,.014); B.top((s*.036,1.888,.137),(.023,.017,.028),.008,'-'); B.kap((s*.007,1.862,.19),(s*.012,1.848,.196),.005,.0065,.004,'-')
        B.yol([(s*.052,1.83,.12),(s*.062,1.845,.06),(s*.06,1.86,.0)],.009,k=.012,op='-')
        for j in range(4): B.kap((s*(.018+.013*j),1.955+.004*j,.108-.012*j),(s*(.02+.016*j),2.0-.003*j,.04-.02*j),.004,.003,.006,'-') # alın yarıkları
    B.top((0,1.795,.13),(.05,.038,.09),.012,'-'); B.top((0,1.775,.06),(.045,.03,.06),.01,'-')
    for i in range(5): B.kap((0,1.99-.028*i,-.075-.013*i+.02*(i>3)),(0,2.02-.03*i,-.125-.004*i),.012,.002,.01)
    return B.ag(9000)
def ceneA():
    B=Alan((-.13,1.64,-.05),(.13,1.86,.26),.0034)
    for s in (-1,1): B.yol([(s*.062,1.83,.02),(s*.06,1.785,.035),(s*.05,1.765,.1),(s*.03,1.755,.155),(0,1.752,.175)],.0165,.014,.012)
    B.top((0,1.748,.1),(.045,.016,.07),.015); B.kap((-.0,1.735,.17),(0,1.728,.178),.016,.01,.012)
    return B.ag(4200)
bas=basA(); cene=ceneA()
M={'v':[],'f':[],'n':[],'o':[],'w':[]}; say=0
KB=np.array([k[2] for k in K]); KU=np.array([k[3] for k in K])
def agir(v,izin=None):
    D=[]
    for a,b in zip(KB,KU): ab=b-a; t=np.clip(((v-a)@ab)/(ab@ab),0,1); D.append(np.linalg.norm(v-a-t[:,None]*ab,axis=1))
    D=np.array(D).T; D[:,I['cene']]=9
    # sağ/sol kemikler yalnız kendi yanında; kollar gövdeye karışmasın
    for i,k in enumerate(K):
        if k[0][-2:]=='_l': D[v[:,0]>.02,i]=9
        if k[0][-2:]=='_r': D[v[:,0]<-.02,i]=9
    D[:,I['kok']]*=.8; D[:,I['gogus']]*=.55; D[:,I['bel']]*=.8; w=1/(D+.012)**5; return w/w.sum(1,keepdims=True)
def ekle(v,f,n,ao,sin,w):
    global say; M['v'].append(v); M['f'].append(f+say); M['n'].append(n); M['o'].append(np.stack([ao,np.full(len(v),sin,float) if np.isscalar(sin) else sin],1)); M['w'].append(w); say+=len(v)
tek=lambda n,ad: np.eye(len(K))[np.full(n,I[ad])]
v,f,n,ao=govde; w=agir(v); ekle(v,f,n,ao,0,w)
v,f,n,ao=bas; w=tek(len(v),'bas'); m=np.clip((1.80-v[:,1])/.06,0,1)*np.clip((.03-v[:,2])/.04,0,1); w=w*(1-m[:,None])+np.eye(len(K))[I['boyun']]*m[:,None]; ic=((v[:,1]<1.835)&(np.abs(v[:,0])<.045)&(v[:,2]>.02)&(n[:,1]<-.2)); ekle(v,f,n,ao*np.where(ic,.5,1),np.where(ic,3.,0.),w)
v,f,n,ao=cene; ic=(n[:,1]>.35)&(v[:,2]>.04); ekle(v,f,n,ao,np.where(ic,3.,0.),tek(len(v),'cene'))
def koni(a,b,r,egri=0,seg=7,ring=5,sin=1,wt=None):
    a,b=V3(*a),V3(*b); d=b-a; L=np.linalg.norm(d); d/=L; x=np.cross(d,V3(0,0,1) if abs(d[2])<.8 else V3(1,0,0)); x/=np.linalg.norm(x); y=np.cross(d,x); v=[];f=[]
    for i in range(ring): 
        t=i/(ring-1); c=a+(b-a)*t; q=r*(1-t)**.75+.0003
        for j in range(seg): th=j/seg*6.2832; v.append(c+(x*np.cos(th)+y*np.sin(th))*q)
    for i in range(ring-1):
        for j in range(seg): p,q=i*seg+j,i*seg+(j+1)%seg; f+=[(p,q,p+seg),(q,q+seg,p+seg)]
    v=np.array(v,np.float32); f=np.array(f); n=nor(v,f); ekle(v,f,n,np.repeat(np.linspace(.45,1,ring),seg),sin,wt(len(v)))
for _,a,b,r,ad in P: koni(a-(b-a)*.12,b,r,wt=lambda n,ad=ad: tek(n,ad))
# dişler: iki sıra, düzensiz, uzun
for s in (-1,1):
    for i in range(11):
        t=(i+.35)/11; x=.052*np.sin(min(1,(1-t)*1.25+.02)*1.57)**.8 if t>.0 else .052; x=.05*np.sqrt(max(0,1-(t)**2.6))+.004; z=.035+.145*t; u=R.uniform(.016,.03)*(1.6 if i in(7,9) else 1); koni((s*x,1.826+.004*t,z),(s*(x*.93+R.uniform(-.004,.004)),1.826-u,z+.006+R.uniform(-.004,.004)),.0052 if u<.03 else .0068,wt=lambda n: tek(n,'bas'))
        x=.05*np.sqrt(max(0,1-(t)**2.4))+.002; z=.03+.143*t; u=R.uniform(.015,.028)*(1.6 if i in(6,8) else 1); koni((s*x,1.768-.01*t,z),(s*(x*.95+R.uniform(-.004,.004)),1.768-.01*t+u,z+R.uniform(-.003,.006)),.005 if u<.028 else .0066,wt=lambda n: tek(n,'cene'))
    # yanakta gerilen et şeritleri
    for i in range(5):
        z=.012+.02*i+R.uniform(-.003,.003); B0=V3(s*(.061-.001*i),1.842,z); B1=V3(s*(.059-.002*i),1.772,z+.006); v=[];f=[];wt=[]; r=R.uniform(.0035,.007)
        for j in range(7):
            t=j/6; c=B0+(B1-B0)*t; q=r*(.55+.9*(2*t-1)**2)
            for k in range(6): th=k/6*6.2832; v.append(c+V3(np.cos(th)*q*.6,0,np.sin(th)*q)); wt.append((1-t,t))
        for j in range(6):
            for k in range(6): p,q=j*6+k,j*6+(k+1)%6; f+=[(p,p+6,q),(q,p+6,q+6)]
        v=np.array(v,np.float32); f=np.array(f); n=nor(v,f); wt=np.array(wt); w=np.zeros((len(v),len(K))); w[:,I['bas']]=wt[:,0]; w[:,I['cene']]=wt[:,1]; 
        if (n[0]@V3(s,0,0))*np.cos(0)*s<0: f=f[:,::-1]; n=-n
        ekle(v,f,n,np.full(len(v),.6),3,w)
# dil
T=[(0,1.775,.03),(0,1.782,.09),(0,1.785,.15),(.004,1.772,.2),(.01,1.735,.225),(.014,1.69,.222)]
for i in range(len(T)-1): koni(T[i],V3(*T[i+1])+(V3(*T[i+1])-V3(*T[i]))*1.1,.017-.0025*i,seg=9,ring=6,sin=3,wt=lambda n: tek(n,'cene'))
# gözler
for s in (-1,1):
    c=V3(s*.036,1.887,.128); v=[];f=[]
    for i in range(7):
        for j in range(10): a,b=i/6*np.pi,j/10*6.2832; v.append(c+.0088*V3(np.sin(a)*np.cos(b),np.cos(a),np.sin(a)*np.sin(b)))
    for i in range(6):
        for j in range(10): p,q=i*10+j,i*10+(j+1)%10; f+=[(p,q,p+10),(q,q+10,p+10)]
    v=np.array(v,np.float32); ekle(v,np.array(f),(v-c)/.0088,np.ones(len(v)),2,tek(len(v),'bas'))
v,f,n,o,w=[np.concatenate(M[k]) for k in 'vfnow']; n0=nor(v,f); f=f if np.mean((n0*n).sum(1)>0)>.5 else f[:,::-1]
# yön denetimi: marching cubes yüzleri dışa baksın
gm=v[f]; hac=np.einsum('ij,ij->i',gm[:,0],np.cross(gm[:,1],gm[:,2])).sum()/6; print('hacim',hac)
idx=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,idx,1); ww/=ww.sum(1,keepdims=True); W=np.round(ww*255).astype(int); W[:,0]+=255-W.sum(1)
lo,hi=v.min(0),v.max(0); q=np.round((v-lo)/(hi-lo)*65535).astype('<u2')
B=[q.tobytes(),np.zeros(len(v)*6%4,np.uint8).tobytes(),np.c_[np.round(n*127),np.zeros(len(v))].astype(np.int8).tobytes(),np.c_[np.round(o[:,0]*255),np.round(o[:,1]*60),np.zeros((len(v),2))].astype(np.uint8).tobytes(),idx.astype(np.uint8).tobytes(),W.astype(np.uint8).tobytes(),f.astype('<u2').tobytes()]
j=json.dumps({'nv':len(v),'nf':len(f),'lo':lo.tolist(),'hi':hi.tolist(),'k':[[a,b,list(c)] for a,b,c,_ in K]},separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
open(sys.argv[1],'wb').write(np.array([len(j)],'<u4').tobytes()+j+b''.join(B)); print(len(v),len(f),lo,hi)
assert len(v)<65536
