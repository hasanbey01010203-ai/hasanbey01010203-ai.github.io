# Küçük modelleme kütüphanesi. Koordinat: x sağ, y yukarı, z ileri (three.js ile aynı)
import numpy as np, math
from math import pi, sin, cos
rng = np.random.default_rng(7)
def rot(rx=0, ry=0, rz=0):
    cx, sx, cy, sy, cz, sz = cos(rx), sin(rx), cos(ry), sin(ry), cos(rz), sin(rz)
    X = np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]); Y = np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]); Z = np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
    return Y @ X @ Z
class Mesh:
    def __init__(s): s.V=[]; s.N=[]; s.UV=[]; s.F=[]; s.M=[]; s.n=0
class Ctx:
    """room -> Mesh; yerleştirme yığını"""
    def __init__(s): s.rooms={}; s.room='hol'; s.st=[(np.eye(3), np.zeros(3))]
    @property
    def m(s): return s.rooms.setdefault(s.room, Mesh())
    def push(s, p=(0,0,0), ry=0, rx=0, rz=0, k=1):
        R,t=s.st[-1]; s.st.append((R@rot(rx,ry,rz)*k, R@np.array(p,float)+t))
    def pop(s): s.st.pop()
C = Ctx()
class at:
    def __init__(s,x=0,y=0,z=0,ry=0,rx=0,rz=0,k=1): s.a=((x,y,z),ry,rx,rz,k)
    def __enter__(s): C.push(*s.a)
    def __exit__(s,*a): C.pop()
def add(V, N, F, mat, uv=None, grain=None, uvs=1.0):
    V=np.asarray(V,float); N=np.asarray(N,float)
    if uv is None:
        ext=V.max(0)-V.min(0); A=np.abs(N); ax=A.argmax(1); uv=np.zeros((len(V),2)); g=int(np.argmax(ext)) if grain is None else grain
        for a in range(3):
            o=[i for i in range(3) if i!=a]
            if o[0]==g: o=o[::-1]
            k=ax==a; uv[k,0]=V[k,o[0]]; uv[k,1]=V[k,o[1]]
        uv=uv*uvs+rng.random(2)*3
    R,t=C.st[-1]; m=C.m; P=V@R.T+t; Q=N@R.T; Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9
    m.V.append(P); m.N.append(Q); m.UV.append(np.asarray(uv,float)); m.F += [tuple(int(i)+m.n for i in f) for f in F]; m.M += [mat]*len(F); m.n+=len(V)
def box(c, s, mat, b=.008, r=None, sub=.45, grain=None, uvs=1.0):
    h=np.array(s,float)/2; b=min(b, h.min()*.45); n=[max(1,int(math.ceil(2*x/sub))) for x in h]
    ln=[np.linspace(-(x-b), x-b, k+1) for x,k in zip(h,n)]; V=[];N=[];F=[]; idx={}
    for a in range(3):
        u,v=(a+1)%3,(a+2)%3
        for sg in (-1,1):
            g=np.zeros((n[u]+1,n[v]+1),int)
            for i,x in enumerate(ln[u]):
                for j,y in enumerate(ln[v]):
                    p=[0,0,0]; p[a]=sg*h[a]; p[u]=x; p[v]=y; nn=[0,0,0]; nn[a]=sg; g[i,j]=len(V); V.append(p); N.append(nn)
            idx[a,sg]=g
            for i in range(n[u]):
                for j in range(n[v]):
                    q=(g[i,j],g[i+1,j],g[i+1,j+1],g[i,j+1]); F.append(q if sg>0 else q[::-1])
    if b>1e-5:
        for a in range(3):
            u,v=(a+1)%3,(a+2)%3      # a ile u yüzleri v boyunca birleşir
            for sa in (-1,1):
                for su in (-1,1):
                    A=idx[a,sa][-1 if su>0 else 0,:]; B=idx[u,su][:,-1 if sa>0 else 0]
                    for k in range(n[v]):
                        q=(A[k],B[k],B[k+1],A[k+1]); F.append(q if sa*su>0 else q[::-1])
        for sx in (-1,1):
            for sy in (-1,1):
                for sz in (-1,1):
                    e=lambda q:-1 if q>0 else 0
                    t=(idx[0,sx][e(sy),e(sz)], idx[1,sy][e(sz),e(sx)], idx[2,sz][e(sx),e(sy)]); F.append(t if sx*sy*sz>0 else t[::-1])
    V=np.array(V); N=np.array(N,float)
    if r is not None: R=rot(*r); 
    ext=2*h; g=int(np.argmax(ext)) if grain is None else grain; uv=np.zeros((len(V),2)); ax=np.abs(N).argmax(1)
    for a in range(3):
        o=[i for i in range(3) if i!=a]
        if o[0]==g: o=o[::-1]
        k=ax==a; uv[k,0]=V[k,o[0]]; uv[k,1]=V[k,o[1]]
    uv=uv*uvs+rng.random(2)*3
    if r is not None: V=V@R.T; N=N@R.T
    add(V+np.array(c,float),N,F,mat,uv)
def smooth(V,F,ang=40):
    V=np.asarray(V,float); fn=[]
    for f in F:
        n=np.zeros(3)
        for i in range(1,len(f)-1): n+=np.cross(V[f[i]]-V[f[0]],V[f[i+1]]-V[f[0]])
        fn.append(n)
    fn=np.array(fn); L=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; un=fn/L; adj={}
    for k,f in enumerate(F):
        for i in f: adj.setdefault(i,[]).append(k)
    ca=cos(math.radians(ang)); NV=[];NN=[];mp={};G=[]
    for k,f in enumerate(F):
        q=[]
        for i in f:
            n=sum((fn[j] for j in adj[i] if un[j]@un[k]>ca), np.zeros(3)); n=n/(np.linalg.norm(n)+1e-12); key=(i,*np.round(n,2))
            if key not in mp: mp[key]=len(NV); NV.append(V[i]); NN.append(n)
            q.append(mp[key])
        G.append(tuple(q))
    return np.array(NV),np.array(NN),G
def raw(V,F,mat,ang=40,uv=None,grain=None,uvs=1.0): V,N,F=smooth(V,F,ang); add(V,N,F,mat,None,grain,uvs)
def lathe(P, mat, c=(0,0,0), seg=20, r=None, ang=40, cap=True, fn=None, uvs=1.0):
    """P: [(yarıçap, y)] alttan üste"""
    V=[];F=[];k=len(P)
    for rr,y in P:
        for i in range(seg): a=2*pi*i/seg; V.append((rr*cos(a),y,rr*sin(a)))
    for j in range(k-1):
        for i in range(seg):
            q=(j*seg+i,(j+1)*seg+i,(j+1)*seg+(i+1)%seg,j*seg+(i+1)%seg); F.append(q)
    if cap:
        if P[0][0]>1e-4: F.append(tuple(range(seg)))
        if P[-1][0]>1e-4: F.append(tuple(reversed(range((k-1)*seg,k*seg))))
    V=np.array(V)
    if fn: V=np.array([fn(v) for v in V])
    if r is not None: V=V@rot(*r).T
    raw(V+np.array(c,float),F,mat,ang,uvs=uvs)
def cyl(r0,h,mat,c=(0,0,0),r1=None,seg=16,r=None,b=.0):
    r1=r0 if r1 is None else r1; P=[(r0-b,0),(r0,b),(r1,h-b),(r1-b,h)] if b else [(r0,0),(r1,h)]; lathe(P,mat,c,seg,r)
def sph(R,mat,c=(0,0,0),sc=(1,1,1),seg=16,rings=10,r=None,fn=None):
    P=[(R*sin(pi*i/rings)+(1e-5 if i in(0,rings) else 0),-R*cos(pi*i/rings)) for i in range(rings+1)]
    lathe(P,mat,c,seg,r,80,False,lambda v:(fn(np.array(v)*sc) if fn else np.array(v)*sc))
def tube(P,R,mat,seg=8,cap=True,ang=60,flat=1.0):
    P=[np.array(p,float) for p in P]; R=[R]*len(P) if np.isscalar(R) else R; V=[];F=[]; u=None
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]); t/=np.linalg.norm(t)+1e-9
        if u is None: u=np.cross(t,(0,1,0) if abs(t[1])<.9 else (1,0,0))
        u=u-t*(u@t); u/=np.linalg.norm(u)+1e-9; v=np.cross(t,u)
        for k in range(seg): a=2*pi*k/seg; V.append(p+(u*cos(a)+v*sin(a)*flat)*R[i])
    for j in range(len(P)-1):
        for k in range(seg): F.append((j*seg+k,j*seg+(k+1)%seg,(j+1)*seg+(k+1)%seg,(j+1)*seg+k))
    if cap: F.append(tuple(reversed(range(seg)))); F.append(tuple(range((len(P)-1)*seg,len(P)*seg)))
    raw(V,F,mat,ang)
def grid(fn,nu,nv,mat,two=False,uvs=1.0,uv=None):
    V=[fn(i/nu,j/nv) for i in range(nu+1) for j in range(nv+1)]; F=[]
    for i in range(nu):
        for j in range(nv): a=i*(nv+1)+j; F.append((a,a+nv+1,a+nv+2,a+1))
    raw(V,F,mat,80,uvs=uvs)
    if two: raw(V,[f[::-1] for f in F],mat,80,uvs=uvs)
def arc(P,n):
    """Catmull-Rom"""
    P=[np.array(p,float) for p in P]; Q=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]; o=[]
    for i in range(1,len(Q)-2):
        for k in range(n):
            t=k/n; a,b,c,d=Q[i-1],Q[i],Q[i+1],Q[i+2]; o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return o+[P[-1]]
def noise1(x,s=0): return sin(x*1.7+s)+.5*sin(x*3.9+s*2.1)+.25*sin(x*8.3+s*3.3)
