import numpy as np,json,gzip
from numba import njit,prange
from scipy.ndimage import gaussian_filter,distance_transform_edt,map_coordinates
from scipy.interpolate import RBFInterpolator,CubicSpline
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; O=B+'oyun/public/veri/'
N=1025; W=1536.; C=W/(N-1); rng=np.random.default_rng(8642)
ax=np.linspace(-W/2,W/2,N); X,Z=np.meshgrid(ax,ax)
def gurultu(X,Z,f,okt,seed,ridge=False,gain=.5):
    out=np.zeros_like(X); a=1; s=0
    for o in range(okt):
        r=np.random.default_rng(seed*97+o); g=r.random((256,256))*2*np.pi; gx,gy=np.cos(g),np.sin(g)
        x=X*f+31.7*o; y=Z*f+17.3*o; xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); u=x-xi; v=y-yi
        fu=u*u*u*(u*(u*6-15)+10); fv=v*v*v*(v*(v*6-15)+10)
        d=lambda i,j:gx[(yi+j)&255,(xi+i)&255]*(u-i)+gy[(yi+j)&255,(xi+i)&255]*(v-j)
        n=(d(0,0)*(1-fu)+d(1,0)*fu)*(1-fv)+(d(0,1)*(1-fu)+d(1,1)*fu)*fv; n*=1.5
        out+=a*((1-abs(n))*2-1 if ridge else n); s+=a; a*=gain; f*=2.03
    return out/s
# kaba yükseklik
P=np.array([[-430,768,72],[-400,560,70],[-330,440,64],[-235,330,54],[-90,170,46],[0,130,42],[110,120,41],[210,90,41],[300,20,44],[420,-30,52],[540,-40,60],[650,-45,66],[768,-60,72],
[430,230,28],[330,300,33],[500,150,36],[560,300,48],[420,380,42],[-130,70,52],[-170,-20,60],[-130,-125,68],[-230,-200,80],[-330,-250,90],[-450,-300,98],[-60,-200,76],[20,-290,90],[60,-385,100],
[130,-330,112],[230,-400,150],[330,-470,188],[60,-480,165],[60,-600,225],[-150,-420,150],[-300,-450,165],[-560,-450,190],[200,-650,240],[450,-620,215],[650,-400,170],[540,-230,104],[-460,480,84],[-420,250,88],[-560,120,120],[-600,-70,135],
[-700,600,150],[-720,300,165],[-740,0,190],[-740,-300,220],[-740,-740,260],[0,-760,280],[740,-740,250],[740,-250,170],[740,200,130],[720,500,135],[740,740,170],[400,740,150],[0,740,140],[-200,740,125],[-600,760,140],[-200,560,95],[0,420,72],[200,560,100],[180,300,48],[-60,300,58],[560,560,110],[-250,60,82],[-350,100,100],[120,-120,66],[260,-150,76],[400,-200,92],[-150,250,54]],float)
g=np.linspace(-W/2,W/2,65); GX,GZ=np.meshgrid(g,g)
H=RBFInterpolator(P[:,:2]/100,P[:,2],kernel='thin_plate_spline',smoothing=.02)(np.c_[GX.ravel(),GZ.ravel()]/100).reshape(65,65)
H=map_coordinates(H,[(Z+W/2)/W*64,(X+W/2)/W*64],order=3,mode='nearest')
dag=np.clip((H-75)/110,0,1)
wx=gurultu(X,Z,1/180,3,5)*40; wz=gurultu(X,Z,1/180,3,6)*40
H+=gurultu(X+wx,Z+wz,1/210,6,1,True)*(4+52*dag)+gurultu(X,Z,1/90,5,2)*(3+9*dag)+gurultu(X,Z,1/22,3,3)*.7
@njit
def eroz(h,n,seed):
    np.random.seed(seed); S=h.shape[0]
    for _ in range(n):
        x=np.random.random()*(S-3)+1; y=np.random.random()*(S-3)+1; dx=dy=0.; v=1.; w=1.; s=0.
        for _ in range(48):
            i=int(x); j=int(y); u=x-i; k=y-j
            a=h[j,i];b=h[j,i+1];c=h[j+1,i];d=h[j+1,i+1]
            gx=(b-a)*(1-k)+(d-c)*k; gy=(c-a)*(1-u)+(d-b)*u; h0=a*(1-u)*(1-k)+b*u*(1-k)+c*(1-u)*k+d*u*k
            dx=dx*.08-gx*.92; dy=dy*.08-gy*.92; l=np.sqrt(dx*dx+dy*dy)
            if l<1e-6: break
            dx/=l; dy/=l; nx=x+dx; ny=y+dy
            if nx<1 or ny<1 or nx>=S-2 or ny>=S-2: break
            i2=int(nx); j2=int(ny); u2=nx-i2; k2=ny-j2
            h1=h[j2,i2]*(1-u2)*(1-k2)+h[j2,i2+1]*u2*(1-k2)+h[j2+1,i2]*(1-u2)*k2+h[j2+1,i2+1]*u2*k2
            dh=h1-h0; cap=max(-dh,.01)*v*w*5
            if s>cap or dh>0:
                q=min(dh,s) if dh>0 else (s-cap)*.25; s-=q
                h[j,i]+=q*(1-u)*(1-k);h[j,i+1]+=q*u*(1-k);h[j+1,i]+=q*(1-u)*k;h[j+1,i+1]+=q*u*k
            else:
                q=min((cap-s)*.28,-dh); s+=q
                for jj in range(-1,3):
                    for ii in range(-1,3):
                        if 0<=j+jj<S and 0<=i+ii<S: h[j+jj,i+ii]-=q/16
            v=np.sqrt(max(0.,v*v-dh*3)); w*=.97; x=nx; y=ny
eroz(H,260000,3); H=gaussian_filter(H,.55)
# göl
SU=31.0; gd=np.sqrt(((X-430)/165)**2+((Z-230)/125)**2)+gurultu(X,Z,1/70,3,9)*.16
H=np.where(gd<1.5,H*(np.clip((gd-1.0)/.5,0,1))+(SU+1.2+ (gd-1)*6)*(1-np.clip((gd-1.0)/.5,0,1)),H); H=np.where(gd<1.02,np.minimum(H,SU+1.0-np.clip((1.02-gd)/.55,0,1)**.8*11),H)
# yollar
Y=dict(ana=(3.6,'asfalt',[(-430,775),(-420,640),(-385,540),(-330,440),(-280,350),(-180,240),(-90,170),(0,130),(110,118),(210,90),(300,20),(400,-30),(520,-40),(650,-45),(775,-60)]),
 hastane=(3.2,'asfalt',[(-90,170),(-130,80),(-170,-20),(-160,-100),(-225,-195),(-320,-245),(-410,-275)]),
 maden=(2.8,'toprak',[(-160,-100),(-60,-200),(20,-290),(58,-350),(60,-392)]),
 kule=(1.3,'patika',[(20,-290),(130,-330),(190,-390),(260,-410),(330,-470)]),
 gol=(1.6,'patika',[(210,90),(262,160),(262,235),(290,262)]),
 kulubeA=(1.2,'patika',[(-385,540),(-425,500),(-462,472)]),
 kulubeC=(1.2,'patika',[(-280,350),(-420,250),(-540,130),(-560,20),(-600,-60)]),
 kulubeD=(1.4,'patika',[(520,-40),(505,-130),(540,-215)]),
 yan=(2.8,'asfalt',[(20,129),(35,60),(70,5),(150,-10),(200,30),(210,90)]))
oy={}; D=np.full_like(H,1e9); RH=np.zeros_like(H); RW=np.zeros_like(H); T=np.zeros_like(H)
from scipy.spatial import cKDTree
pts=[];hs=[];ws=[];ts=[]
for k,(w,t,p) in Y.items():
    p=np.array(p,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; cs=CubicSpline(s,p) if len(p)>2 else None
    L=np.arange(0,s[-1]+1,2.); q=cs(L); y=map_coordinates(H,[(q[:,1]+W/2)/C,(q[:,0]+W/2)/C],order=1,mode='nearest')
    for _ in range(3 if t!='patika' else 1): y=gaussian_filter(y,14 if t!='patika' else 5,mode='nearest')
    if k!='ana' and pts:
        tr=cKDTree(np.vstack(pts)); allh=np.concatenate(hs); d,i=tr.query(q)
        b=np.exp(-(np.minimum.accumulate(np.r_[d[0],np.abs(L[1:])])*0+L)/45) if d[0]<8 else 0*L
        y=y*(1-b)+allh[i[0]]*b
        if d[-1]<8: b=np.exp(-(L[-1]-L)/45); y=y*(1-b)+allh[i[-1]]*b
    pts.append(q);hs.append(y);ws.append(np.full(len(q),w));ts.append(np.full(len(q),dict(asfalt=1,toprak=2,patika=3)[t]))
    oy[k]=dict(w=w,t=t,p=[[round(float(a),2),round(float(h),2),round(float(b),2)] for (a,b),h in zip(q,y)])
tr=cKDTree(np.vstack(pts)); d,i=tr.query(np.c_[X.ravel(),Z.ravel()],k=6); hh=np.concatenate(hs)[i]; ww=np.concatenate(ws)[i]; tt=np.concatenate(ts)[i[:,0]]
e=np.maximum(d-ww,0); a=1/(e+.35)**3; yh=(hh*a).sum(1)/a.sum(1); e0=e.min(1); dy=d[:,0].reshape(N,N); e0=e0.reshape(N,N); yh=yh.reshape(N,N); tt=tt.reshape(N,N)
gen=np.where(tt==3,5,15); f=np.clip(1-(e0-1.2)/gen,0,1); f=f*f*(3-2*f); H=H*(1-f)+(yh-.06)*f
# hendek
H-=np.where(tt==1,.45*np.exp(-((e0-2.6)/.9)**2),0)
# düzlükler: ad, x,z, yarı genişlik, yarı derinlik, açı, geçiş
PAD=json.load(open(B+'yerler.json'))
yer={}
for k,(x,z,w,dd,r,gz) in PAD.items():
    c,s=np.cos(r),np.sin(r); lx=(X-x)*c-(Z-z)*s; lz=(X-x)*s+(Z-z)*c
    q=np.maximum(abs(lx)-w,abs(lz)-dd); m=q<1
    yk=float(np.median(H[m]))
    if k.startswith('ev') or k in('dukkan','karakol','benzin','hastane'):
        j=tr.query([x,z])[1]; yk=.35*yk+.65*float(np.concatenate(hs)[j])+.12
    f=np.clip(1-q/gz,0,1); f=f*f*(3-2*f); f*=np.clip((e0-.5)/3,0,1) if k!='benzin' else 1
    H=H*(1-f)+yk*f; yer[k]=[x,round(yk,3),z,w,dd,r]
# sırta giren girişler: kapı düzlemi arkası yükselsin
for k,(x,z,r,wd,up) in dict(magara=(60,-404,0,7,16),siginakA=(-452,-292,1.05,7,11),siginakB=(-196,-262,-.5,7,11)).items():
    c,s=np.cos(r),np.sin(r); lx=(X-x)*c-(Z-z)*s; lz=(X-x)*s+(Z-z)*c
    j=(int(round((z+W/2)/C)),int(round((x+W/2)/C)))
    on=(abs(lx)<16)&(lz>0)&(lz<14); yk=yer[k][1] if k in yer else float(np.median(H[(abs(lx)<4)&(lz>4)&(lz<9)]))
    f=np.clip(1-np.maximum(abs(lx)-6,np.maximum(-lz-0,lz-12))/7,0,1); f=np.where(lz<0,0,f*f*(3-2*f)); H=H*(1-f)+yk*f
    ar=np.clip(-lz/3.2,0,1)*np.clip(1-(abs(lx)-26)/26,0,1)*np.clip(1-(-lz-60)/40,0,1); hed=yk+up*np.clip(-lz/5,0,1)+np.clip(-lz-5,0,60)*.35; H=np.where(ar>0,np.maximum(H,H*(1-ar)+hed*ar),H); yer[k]=[x,round(yk,3),z,0,0,r]
gy,gx=np.gradient(H,C); eg=np.hypot(gx,gy)
# boyama: R yosun, G çamur, B çakıl, A orman sıklığı
nm=gurultu(X,Z,1/45,4,11); nc=gurultu(X,Z,1/18,4,12); no=gurultu(X,Z,1/120,4,13)
R=np.clip(.45+nm*1.5,0,1)*np.clip(1-eg*.7,0,1)
suya=np.clip(1-(H-SU-.2)/2.2,0,1); G=np.clip(np.clip(nc*2.2-.75,0,1)*.9+suya*.6+np.where(tt==3,np.clip(1-(dy-.6)/1.3,0,1)*.95,0)+np.where(tt==2,np.clip(1-e0/1.5,0,1)*.75,0)+np.where(tt==1,np.exp(-((e0-2.2)/1.4)**2)*.7,0),0,1)
Bl=np.clip(np.where(tt==1,np.clip(1-(e0-.3)/1.6,0,1),0)+np.where(tt==2,np.clip(.55-e0/2.5,0,1)+.0,0)+np.clip(nc*3-1.9,0,1)*.6+np.clip(1-abs(H-SU)/1.1,0,1)*.7,0,1)
A=np.clip(.62+no*1.6,0.05,1)*np.clip(1-(eg-.75)/.5,0,1)*np.clip((H-SU-1.2)/2,0,1)*np.clip((e0-np.where(tt==3,1.2,4.5))/3,0,1)*np.clip((215-H)/40,0.02,1)
for k,(x,yk,z,w,dd,r) in yer.items():
    c,s=np.cos(r),np.sin(r); lx=(X-x)*c-(Z-z)*s; lz=(X-x)*s+(Z-z)*c; w,dd=max(w,9),max(dd,9); q=np.maximum(abs(lx)-w,abs(lz)-dd); A*=np.clip((q-1)/5,0,1)
    if k=='benzin' or k=='hastane': Bl=np.maximum(Bl,np.clip(1-q/3,0,1)*.8)
    elif k.startswith('ev'): G=np.maximum(G,np.clip(1-q/2,0,1)*np.clip(.3+nc,0,1)*.7)
kas=np.clip(1-np.hypot((X-50)/230,(Z-70)/130)**2,0,1); A*=1-kas*.82
json.dump(dict(yol=oy,yer=yer,su=SU,W=W,N=N,min=float(H.min()),max=float(H.max())),open(O+'harita.json','w'),separators=(',',':'))
q=((H-H.min())/(H.max()-H.min())*65535+.5).astype(np.uint16); dl=np.diff(q.astype(np.int32),axis=1,prepend=0).astype(np.uint16)
open(O+'h.bin','wb').write(gzip.compress(np.r_[(dl&255).astype(np.uint8).ravel(),(dl>>8).astype(np.uint8).ravel()].tobytes(),9))
sp=(np.dstack([R,G,Bl,A])[:-1,:-1]*255+.5).astype(np.uint8); open(O+'boya.bin','wb').write(gzip.compress(sp.transpose(2,0,1).tobytes(),9))
np.savez_compressed(B+'arazi.npz',H=H.astype(np.float32),sp=sp,e0=e0,tt=tt)
from PIL import Image
sh=np.clip(.55+(-gx*.6-gy*.6)*.5,0,1); im=np.dstack([sh*(.4+.4*Bl+.2*G),sh*(.35+.35*R),sh*(.3+.2*A)]); im[H<SU]=[.1,.2,.4]; im[(tt==1)&(e0<=0)]=[.8,.8,.8]; im[(tt==2)&(e0<=0)]=[.7,.5,.3]; im[(tt==3)&(e0<=0)]=[.9,.7,.2]
im=(np.clip(im*1.5,0,1)*255).astype(np.uint8)
from PIL import ImageDraw
I=Image.fromarray(im); dr=ImageDraw.Draw(I)
for k,v in yer.items(): dr.text(((v[0]+W/2)/C,(v[2]+W/2)/C),k+' %.0f'%v[1],fill='white')
I.save(B+'arazi.jpg'); print(H.min(),H.max(),eg.max(),{k:v[1] for k,v in yer.items()}); import os; print([(f,os.path.getsize(O+f)//1024) for f in os.listdir(O)])
