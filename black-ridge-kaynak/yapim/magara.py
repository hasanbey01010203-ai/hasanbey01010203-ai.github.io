# Mağara: hacim oyma (SDF) -> yüzey, gömülü ışık ve ıslaklık bilgisi
import numpy as np, json, struct, gzip, time
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter, zoom
import trimesh, fast_simplification
t0=time.time(); H=np.load('H.npy'); W=1536.; C=1.5; OX,OY,OZ=60.,106.832,-404.
V=.24; lo=np.array([-19.,-4.6,-65.]); hi=np.array([27.,9.5,5.]); n=((hi-lo)/V).astype(int)+1; ax=[lo[i]+np.arange(n[i])*V for i in range(3)]; X,Y,Z=np.meshgrid(*ax,indexing='ij',sparse=False); X=X.astype(np.float32);Y=Y.astype(np.float32);Z=Z.astype(np.float32)
rng=np.random.default_rng(7)
def gur(o,s):
    m=[max(4,int(np.ceil((hi[i]-lo[i])/o))+3) for i in range(3)]; g=rng.normal(size=m).astype(np.float32); from scipy.ndimage import map_coordinates
    ix=[(np.arange(n[i])*V/o+.7).astype(np.float32) for i in range(3)]; P=np.meshgrid(*ix,indexing='ij'); return map_coordinates(g,P,order=2,mode='nearest')*s
print(n,time.time()-t0)
N1=gur(4.2,.42)+gur(1.7,.20); N2=gur(.75,.075); N3=gur(3.,.16)
smin=lambda a,b,k:(lambda h:b*(1-h)+a*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k,0,1)); smax=lambda a,b,k:-smin(-a,-b,k)
def kap(a,b,r0,r1,f0,f1,yk=1.): # iki nokta arası tünel, düz taban
    a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/d.dot(d),0,1);dx=X-a[0]-t*d[0];dy=(Y-a[1]-t*d[1])/yk;dz=Z-a[2]-t*d[2]; r=r0+(r1-r0)*t; return smax(np.sqrt(dx*dx+dy*dy+dz*dz)-r, f0+(f1-f0)*t-Y+N3*.55, .35)
def elip(c,r,f,k=.5): q=np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z-c[2])/r[2])**2); return smax((q-1)*min(r), f-Y+N3*.7, k)
G=[kap((0,1.45,4),(.2,1.4,-5),1.95,1.9,0,-.05,1.12),kap((.2,1.4,-5),(-2.4,.6,-12),1.8,1.5,-.05,-.75,1.15),kap((-2.4,.6,-12),(1.2,-.1,-20),1.5,1.7,-.75,-1.55,1.2)]
tun=G[0]; 
for g in G[1:]: tun=smin(tun,g,.7)
salon=smin(elip((3.2,.7,-29.5),(8.6,5.2,7.6),-2.15),elip((-1.5,.2,-32),(5.,3.4,4.6),-2.0),1.5)
gecit=smin(kap((-4.5,-.7,-33.5),(-11.5,-1.,-38.5),1.35,1.02,-1.95,-2.1,1.25),kap((-11.5,-1.,-38.5),(-9.5,-1.3,-47),1.02,1.2,-2.1,-2.5,1.25),.4)
oda=elip((-7.6,-.6,-54.6),(7.4,6.6,7.2),-2.6,.3)
# maden galerisi: köşeli kesit
a=np.array([9.5,0,-30.5]);b=np.array([23.5,0,-34.]);d=b-a;L=np.hypot(d[0],d[2]);t=((X-a[0])*d[0]+(Z-a[2])*d[2])/L;yn=((X-a[0])*d[2]-(Z-a[2])*d[0])/L; gal=np.maximum(np.maximum(np.abs(yn)-1.15,np.abs(Y+.95)-1.2),np.maximum(-t-1,t-L)); gocuk=np.sqrt((t-L-.4)**2+(Y+2.4)**2*.75+yn**2*.3)-3.0; gal=smax(gal,-gocuk-N1*.8,.4)
mag=smin(smin(tun,salon,1.1),gecit,.5); mag=smin(mag,oda,.6); hav=mag+N1*np.clip((Y+1.9)/1.6,.12,1)+N2; hav=smin(hav,gal+N2*.8,.25)
del G,tun,salon,gecit,mag,gal,gocuk
# sarkıt ve dikitler
def koni(x,z,yt,yb,r): h=yt-yb; k=np.clip((Y-yb)/h,0,1); q=np.sqrt((X-x)**2+(Z-z)**2)*(1+.12*np.sin(np.arctan2(Z-z,X-x)*3+yt)); return np.where((Y>min(yt,yb)-.3)&(Y<max(yt,yb)+.8), q-r*(k**1.35)-.012, 9.)
son=[]
for i in range(74):
    if i<50: x,z=3+rng.normal()*4.2,-29.5+rng.normal()*3.6
    else: x,z=-7.6+rng.normal()*3.4,-54.6+rng.normal()*3.2
    ix,iz=int((x-lo[0])/V),int((z-lo[2])/V)
    if not(2<ix<n[0]-2 and 2<iz<n[2]-2): continue
    k=hav[ix,:,iz]; ic=np.where(k<0)[0]
    if len(ic)<6: continue
    yb,yt=ax[1][ic[0]],ax[1][ic[-1]]
    if yt-yb<2.2: continue
    s=.5+rng.random()*1.9; r=.10+s*.11; x0,x1=max(0,ix-6),ix+7; z0,z1=max(0,iz-6),iz+7
    if i>=50 and np.hypot(x+7.6,z+54.6)<3: continue
    for tp in ([0,1] if rng.random()<.42 and np.hypot(x-1,z+27)>3 else [0]):
        sl=(slice(max(0,ix-9),ix+10),slice(None),slice(max(0,iz-9),iz+10)); Xs,Ys,Zs=X[sl],Y[sl],Z[sl]; q=np.sqrt((Xs-x)**2+(Zs-z)**2)*(1+.14*np.sin(np.arctan2(Zs-z,Xs-x)*3+yt))
        if tp==0: k=np.clip((Ys-(yt-s))/(s+.5),0,1.3); c=np.where(Ys>yt-s-.1,q-r*k**1.3,9.)
        else: s2=s*.55; k=np.clip(((yb+s2)-Ys)/(s2+.4),0,1.3); c=np.where(Ys<yb+s2+.1,q-r*1.25*k**.9,9.)
        hav[sl]=smax(hav[sl],-c,.10)
# toprak: arazi yüzeyinin biraz altı; ağızda kaya kütlesi
u=(ax[0]+OX+W/2)/C; v=(ax[2]+OZ+W/2)/C; i0=u.astype(int);j0=v.astype(int);fx=(u-i0)[:,None];fz=(v-j0)[None,:]; h=lambda a,b:H[np.ix_(j0+b,i0+a)].T; T=(h(0,0)*(1-fx)+h(1,0)*fx)*(1-fz)+(h(0,1)*(1-fx)+h(1,1)*fx)*fz-OY; T=T.astype(np.float32)[:,None,:]
yer=(Y-(T-.55))*.6
kutle=9.
for c,r in [((-3.0,.9,-.2),(1.4,2.3,1.5)),((3.1,1.0,-.4),(1.5,2.6,1.4)),((-1.8,3.7,-1.0),(2.4,1.2,1.4)),((1.6,4.0,-1.2),(2.7,1.3,1.5)),((0,5.0,-2.6),(3.9,1.7,1.7))]: kutle=np.minimum(kutle,(np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z-c[2])/r[2])**2)-1)*min(r))
S1=gur(1.15,1.); kati=np.minimum(yer,kutle+N1*1.5+N2*2.6+(np.abs(S1)-.55)*.42); alan=smax(kati,-hav,.12) # <0 kaya
print('alan',time.time()-t0); vv,ff,_,_=marching_cubes(alan,0,spacing=(V,)*3); vv=vv+lo
# gizli (arazinin altındaki) dış kabuğu at
def Th(x,z): u=(x+OX+W/2)/C;v=(z+OZ+W/2)/C;i=u.astype(int);j=v.astype(int);a=u-i;b=v-j; return (H[j,i]*(1-a)+H[j,i+1]*a)*(1-b)+(H[j+1,i]*(1-a)+H[j+1,i+1]*a)*b-OY
kb=np.abs((vv[:,1]-(Th(vv[:,0],vv[:,2])-.55)))<.22; ag=(np.abs(vv[:,0])<3.6)&(vv[:,2]>-3.6)&(vv[:,2]<1.5); at=kb&~ag; ff=ff[~at[ff].any(1)]
m=trimesh.Trimesh(vv,ff,process=False); m.remove_unreferenced_vertices(); pr=m.split(only_watertight=False); m=trimesh.util.concatenate([p for p in pr if len(p.faces)>900]); print('yuzey',len(m.faces),time.time()-t0)
def sade(m,k): a,b=fast_simplification.simplify(m.vertices.astype(np.float32),m.faces.astype(np.int32),target_count=k); q=trimesh.Trimesh(a,b,process=True); return q
g=sade(m,78000); c=sade(m,15000); 
if g.face_normals.shape[0]: # yön: normal havaya baksın
    p=g.triangles_center[:4000]+g.face_normals[:4000]*.2; i=((p-lo)/V).astype(int).clip(0,n-1); s=(alan[i[:,0],i[:,1],i[:,2]]>0).mean(); print('yon',s); 
    if s<.5: g.invert(); c.invert()
# gömülü ışık
from trimesh.ray.ray_pyembree import RayMeshIntersector
R=RayMeshIntersector(g); P=np.asarray(g.vertices);Nn=np.nan_to_num(np.array(g.vertex_normals)); Nn[np.linalg.norm(Nn,axis=1)<.5]=[0,1,0]; K=56; ii=np.arange(K)+.5; ph=np.pi*(1+5**.5)*ii; ct=np.sqrt(1-ii/K); st=np.sqrt(ii/K); D=np.stack([st*np.cos(ph),ct,st*np.sin(ph)],1)
up=np.where(np.abs(Nn[:,1:2])>.9,[[1.,0,0]],[[0,1.,0]]); T1=np.cross(up,Nn);T1/=np.linalg.norm(T1,axis=1,keepdims=True);T2=np.cross(Nn,T1); ao=np.zeros(len(P));gk=np.zeros(len(P))
for d in D:
    w=T1*d[0]+Nn*d[1]+T2*d[2]; o=P+Nn*.04; loc,ir,_=R.intersects_location(o,w,multiple_hits=False); ds=np.full(len(P),99.); ds[ir]=np.linalg.norm(loc-o[ir],axis=1); ao+=np.clip(ds/2.4,0,1)**.7; gk+=(ds>40)*np.clip(w[:,1]*.8+.45,0,1)
ao/=K;gk/=K; print('isik',time.time()-t0)
it=np.asarray(g.edges_unique);gk2=gk.copy()
for _ in range(10): s=np.zeros(len(P));k=np.zeros(len(P));np.add.at(s,it[:,0],gk2[it[:,1]]);np.add.at(s,it[:,1],gk2[it[:,0]]);np.add.at(k,it[:,0],1);np.add.at(k,it[:,1],1);gk2=gk2*.4+.6*s/np.maximum(k,1)
isl=np.clip(.35+(P[:,1]<-1.4)*.35+np.clip((-P[:,2]-14)/20,0,.35),0,1)
# el izleri: yankı odasının duvarı
el=[]; mc=np.array([-7.6,-.9,-54.6])
for i in range(260):
    a=rng.random()*6.283;y=rng.random()*2.0-1.15; o=mc+[0,y,0]; d=np.array([np.cos(a),rng.normal()*.05,np.sin(a)]); loc,_,tri=R.intersects_location([o],[d/np.linalg.norm(d)],multiple_hits=False)
    if not len(loc): continue
    q=loc[0]; nn=g.face_normals[tri[0]]
    if np.linalg.norm(q-o)>9 or abs(nn[1])>.55 or any(np.linalg.norm(q-e[0])<.24 for e in el): continue
    el.append((q,nn,rng.normal()*.5,rng.random()))
    if len(el)>=96: break
zem=lambda x,z:(lambda k:float(ax[1][np.where(k>0)[0][np.where(k>0)[0]>0][0]]))(alan[int((x-lo[0])/V),:,int((z-lo[2])/V)])
def taban(x,z):
    loc,_,_=R.intersects_location([[x,-.6,z]],[[0,-1,0]],multiple_hits=False); return float(loc[0][1]) if len(loc) else None
yr={k:[x,taban(x,z),z] for k,(x,z) in dict(kaset=(-7.6,-54.6),kamera=(-5.4,-52.2),sigorta=(19.4,-33.4),mum1=(-9.6,-56.4),mum2=(-5.2,-56.6),mum3=(-8.2,-51.6),havuz=(6.4,-31.6)).items()}
hat=[[*(a+(b-a)*((k+.6)/6.4)),float(np.arctan2(d[0],d[2]))] for k in range(5)]
h=dict(nv=len(P),ni=len(g.faces)*3,cv=len(c.vertices),ci=len(c.faces)*3,o=[OX,OY,OZ],el=[[*map(lambda v:round(float(v),3),e[0]),*map(lambda v:round(float(v),3),e[1]),round(e[2],2),round(e[3],2)] for e in el],yer=yr,hatil=[[round(float(v),3) for v in q] for q in hat],delik=[-2.75,2.75,-3.2,.35]); J=json.dumps(h).encode(); J+=b' '*((-len(J))%4)
Pq=np.round((P-lo)/(hi-lo)*65535).clip(0,65535).astype(np.uint16); renk=np.stack([ao,np.sqrt(gk2.clip(0,1)),isl,np.ones(len(P))],1); h['lo']=lo.tolist();h['hi']=hi.tolist();J=json.dumps(h).encode();J+=b' '*((-len(J))%4)
pad=lambda b:b+b'\0'*((-len(b))%4)
out=struct.pack('<I',len(J))+J+pad(np.pad(Pq,((0,0),(0,1))).tobytes())+pad((np.pad(Nn,((0,0),(0,1)))*127).astype(np.int8).tobytes())+pad((renk*255).clip(0,255).astype(np.uint8).tobytes())+pad(g.faces.astype(np.uint32).tobytes())+pad(c.vertices.astype(np.float32).tobytes())+pad(c.faces.astype(np.uint32).tobytes())
open('oyun/public/veri/magara.bin','wb').write(gzip.compress(out,9)); print(len(out)>>10,'KB', len(gzip.compress(out,9))>>10,len(g.faces),len(c.faces),len(el),yr,time.time()-t0)
