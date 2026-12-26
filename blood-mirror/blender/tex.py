# Dokular: hepsi kodla üretilir. Her malzeme: renk (webp) + normal (webp, b kanalı yerine pürüz alfa yok) 
import numpy as np, cv2, os
O=os.path.join(os.path.dirname(__file__),'../public/a/'); rs=np.random.RandomState(3)
def fb(n,oct=6,b=2,seed=0,ax=1,ay=1,p=.5):
    r=np.random.RandomState(seed); s=np.zeros((n,n),np.float32); a=1;t=0
    for o in range(oct):
        fx,fy=int(b*ax*2**o),int(b*ay*2**o)
        if max(fx,fy)>n//2: break
        g=r.rand(fy,fx).astype(np.float32); g=np.pad(g,3,mode='wrap'); k=cv2.resize(g,None,fx=n/fx,fy=n/fy,interpolation=cv2.INTER_CUBIC); ox,oy=round(3*n/fx),round(3*n/fy); s+=a*k[oy:oy+n,ox:ox+n]; t+=a; a*=p
    return s/t
def nrm(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; n=np.dstack([-dx,dy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
def sv(name,rgb,h,k,rough):
    """normal dosyası: RG normal, B pürüz"""
    n=nrm(h.astype(np.float32),k); n[:,:,2]=np.clip(rough,0,1)
    cv2.imwrite(O+name+'.webp',(np.clip(rgb[:,:,::-1],0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite(O+name+'_n.webp',(np.clip(n[:,:,::-1],0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
def hx(s): return np.array([int(s[i:i+2],16)/255 for i in (0,2,4)],np.float32)
def mix(a,b,t): return a*(1-t[...,None])+b*t[...,None]
N=1024; Y,X=np.mgrid[0:N,0:N].astype(np.float32)/N
def woodgrain(n,seed,rep=1):
    w=fb(n,4,2,seed,1,1); f=fb(n,6,8,seed+1,8,.25,.6); v=fb(n,5,3,seed+2,3,.34,.6); r=np.sin((np.mgrid[0:n,0:n][1]/n*2*np.pi*7*rep)+w*14+v*5)*.5+.5
    return np.clip(.45*r+.35*f+.35*v-.1,0,1), f
# koyu ahşap
g,f=woodgrain(N,11); c=mix(hx('24120a'),hx('6b3d20'),g**1.3); c*= (.8+.4*fb(N,4,3,5))[...,None]; sv('ahsap',c,g*.4+f*.6,3.2,.36+.3*f+.12*fb(N,4,4,6))
# parke: balıksırtı yerine geniş tahta, 8 sıra (2 m)
H=np.zeros((N,N),np.float32); col=np.zeros((N,N,3),np.float32); R=np.zeros((N,N),np.float32); k=8; pw=N//k
G=[woodgrain(N,20+i*3) for i in range(3)]
for i in range(k):
    off=rs.randint(N); L=[0,rs.randint(380,640)]
    for j in range(2):
        a=(off+L[j])%N; ln=(L[1] if j==0 else N-L[1]); g,f=G[rs.randint(3)]; g=np.roll(g,rs.randint(N),0); f=np.roll(f,rs.randint(N),0); t=rs.rand()
        ys=(np.arange(ln)+a)%N; xs=np.arange(i*pw,(i+1)*pw); gg=g[np.ix_(ys,xs)]; ff=f[np.ix_(ys,xs)]
        d=np.minimum(np.minimum(np.arange(ln),np.arange(ln)[::-1])[:,None],np.minimum(np.arange(pw),np.arange(pw)[::-1])[None,:]).astype(np.float32); e=np.clip(d/3.5,0,1)
        base=mix(hx('2e1a0f'),hx('7a4c2a'),np.clip(gg*.8+t*.35-.05,0,1))*(.72+.5*t); col[np.ix_(ys,xs)]=base*(.25+.75*e)[...,None]; H[np.ix_(ys,xs)]=e*1.5+(gg*.18+ff*.3)+t*.25; R[np.ix_(ys,xs)]=.3+.22*ff+.25*(1-e)+t*.06
d=fb(N,6,3,77); col*=(.62+.62*d)[...,None]; R+=.45*np.clip(d-.45,0,1); sv('parke',col,H,2.6,R)
# damask duvar kağıdı (renk JS'te çarpılır): parlak desen
def damask(n):
    m=np.zeros((n,n),np.uint8); S=n/512
    def leaf(im,cx,cy,a,l,w,c=255):
        t=np.linspace(0,np.pi,24); x=np.cos(t)*l/2; y=np.sin(t)*w/2; P=np.concatenate([np.stack([x,y],1),np.stack([x[::-1],-y[::-1]],1)]); ca,sa=np.cos(a),np.sin(a); P=np.stack([P[:,0]*ca-P[:,1]*sa+cx,P[:,0]*sa+P[:,1]*ca+cy],1)
        for ox in(-n,0,n):
            for oy in(-n,0,n): cv2.fillPoly(im,[np.round((P+[ox,oy])*16).astype(int)],c,cv2.LINE_AA,4)
    def motif(cx,cy):
        for s in(1,-1):
            for a,r,l,w in((.35,120,120,38),(.9,118,110,36),(1.35,150,120,34),(-.35,112,105,32),(-.85,112,95,30),(-1.3,130,90,26)):
                leaf(m,cx+s*np.cos(a)*r*S*.62,cy-np.sin(a)*r*S*.95,(-a if s>0 else np.pi+a)-s*.55,l*S,w*S)
            for y,rr in((178,17),(-150,13)): cv2.circle(m,(int(cx+s*42*S)%n,int(cy-y*S)%n),int(rr*S),255,-1,cv2.LINE_AA)
        leaf(m,cx,cy-150*S,np.pi/2,130*S,52*S); leaf(m,cx,cy-20*S,np.pi/2,150*S,70*S); leaf(m,cx,cy-20*S,np.pi/2,100*S,34*S,0); leaf(m,cx,cy+118*S,np.pi/2,110*S,40*S); leaf(m,cx,cy-150*S,np.pi/2,74*S,22*S,0)
    motif(n*.25,n*.25); motif(n*.75,n*.75)
    # ogee çerçeve
    for sx in(0,1):
        t=np.linspace(0,1,200); 
        for s in(1,-1):
            x=(sx*.5+.0+s*.11*np.sin(t*2*np.pi*2)*1.0+.0)*n; P=np.stack([x,t*n],1)
            for ox in(-n,0,n): cv2.polylines(m,[np.round((P+[ox,0])*16).astype(int)],False,150,max(1,int(4*S)),cv2.LINE_AA,4)
    return cv2.GaussianBlur(m,(0,0),.8*S).astype(np.float32)/255
D=damask(N); fib=fb(N,5,40,9,1,3); st=fb(N,6,2,31); drip=fb(N,5,5,33,3,.4)
v=.52+.30*D+.10*(fib-.5); stain=np.clip((st-.5)*3.2,0,1)*.45+np.clip((drip-.56)*4,0,1)*.35; v=v*(1-stain); c=np.dstack([v,v*.985-.03*stain,v*.95-.08*stain]); sv('kagit',c,D*1.1+fib*.35,1.8,.62-.2*D+.25*stain)
# lambri: 1 birim = 0.8 m genişlik, 1.05 m yükseklik (v aşağıdan yukarı)
g,f=woodgrain(N,51); g2,f2=np.rot90(g),np.rot90(f); H=np.zeros((N,N),np.float32)
def rr(x0,y0,x1,y1): return np.minimum(np.minimum(X-x0,x1-X),np.minimum(Y-y0,y1-Y))
d=rr(.13,.10,.87,.90); H=np.where(d>0,-np.clip(d/.022,0,1)*1.0+np.clip((d-.05)/.045,0,1)*1.25,0)+np.where((d<0)&(d>-.02),(1+d/.02)*.25,0); stile=(X<.13)|(X>.87)|(d>0); gg=np.where(stile,g,g2); ff=np.where(stile,f,f2)
c=mix(hx('1f0f08'),hx('5d331b'),gg**1.2); cav=np.exp(-((d-.03)/.022)**2)*.6+np.exp(-(d/.01)**2)*.4; c*=((1-cav)*(.75+.5*fb(N,5,3,53)))[...,None]; sv('lambri',c,H*7+gg*.25+ff*.3,1.6,.34+.25*ff+.3*cav)
# sıva
a=fb(N,7,3,61); b=fb(N,6,12,62); cr=np.abs(fb(N,5,3,63)-.5); crk=np.clip(1-cr/.0045,0,1)*(fb(N,3,2,64)>.52); c=mix(hx('8f867a'),hx('c9c0b0'),np.clip(a*1.3-.15,0,1)); c=mix(c,hx('5b4a38')*np.ones_like(c),np.clip((fb(N,5,2,65)-.56)*4,0,.75)); c*=(1-.6*crk)[...,None]; sv('siva',c,b*.8+a*.8-crk*1.4,2.2,.85+0*a)
# karo: 4x4 dama mermer (2 m)
k=4; u=(X*k)%1; w=(Y*k)%1; e=np.minimum(np.minimum(u,1-u),np.minimum(w,1-w)); chk=((X*k).astype(int)+(Y*k).astype(int))%2; vn=np.abs(fb(N,6,4,71)-.5); vein=np.exp(-(vn/.018)**2); cl=fb(N,5,3,72)
c=np.where(chk[...,None]>0,mix(hx('b9b1a2'),hx('8c8375'),cl),mix(hx('191a1d'),hx('34343a'),cl)); c=np.where(chk[...,None]>0,c*(1-.25*vein)[...,None],c+.22*vein[...,None]); gr=np.clip((e-.012)/.008,0,1); c=c*gr[...,None]+hx('1a1713')*(1-gr[...,None]); dd=fb(N,6,3,73); c*=(.6+.65*dd)[...,None]; sv('karo',c,gr*2.2+dd*.2,2,.12+.35*dd+.5*(1-gr))
# duvar fayansı 8x8 (1.2 m)
k=8; u=(X*k)%1; w=(Y*k)%1; e=np.minimum(np.minimum(u,1-u),np.minimum(w,1-w)); gr=np.clip((e-.02)/.05,0,1); q=rs.rand(k,k)[(Y*k).astype(int),(X*k).astype(int)]; c=mix(hx('8fa39a'),hx('b4c2b6'),q*.6+.3*fb(N,5,6,81)); dr=np.clip((fb(N,5,5,82,3,.5)-.5)*3,0,1); c=mix(c,hx('4d3a26')*np.ones_like(c),dr*.6); c=c*(.35+.65*gr)[...,None]; sv('fayans',c,gr**.5*3+q*.3,1.6,.14+.4*dr+.5*(1-gr))
# kumaş, deri, metal, mermer
wv=(np.sin(X*2*np.pi*128)*np.sin(Y*2*np.pi*128))*.5+.5; a=fb(N,6,3,91); c=np.dstack([.55+.35*a+.08*wv]*3); sv('kumas',c,wv*.8+a*2,1.4,.9+0*a)
a=fb(N,4,40,95); w2=np.abs(a-.5); a2=fb(N,6,3,96); c=np.dstack([.5+.4*a2-.25*np.exp(-(w2/.05)**2)]*3); sv('deri',c,-np.exp(-(w2/.06)**2)*1.2+a2,1.7,.42+.25*a2)
a=fb(N,6,4,97); s=fb(N,4,60,98,.2,4); c=np.dstack([.55+.45*a]*3); sv('metal',c,a*.8+s*.5,1.2,.28+.4*a)
vn=np.abs(fb(N,6,3,99,)-.5); vein=np.exp(-(vn/.02)**2); a=fb(N,5,3,100); c=mix(hx('8a857d'),hx('bdb7ac'),a)*(1-.35*vein)[...,None]; sv('mermer',c,a*.3,1,.2+.3*a)
# İran halısı (1x? tek parça): 1024x2048
W2,H2=768,1536; y,x=np.mgrid[0:H2,0:W2].astype(np.float32); m=np.minimum(np.minimum(x,W2-1-x),np.minimum(y,H2-1-y)); red,navy,crm,gld=hx('4c0f12'),hx('141a2c'),hx('a89470'),hx('7a5524'); c=np.ones((H2,W2,3),np.float32)*red
def band(a,b,col): c[(m>=a)&(m<b)]=col
band(0,16,crm); band(16,30,navy); band(30,118,navy); band(118,126,crm); band(126,140,red); band(140,146,gld)
per=np.where((x<y)&(x<H2-y)|((W2-x)<np.minimum(y,H2-y))&(x>W2/2),y,x)
fl=np.sin(per*2*np.pi/64)*np.cos((m-74)*np.pi/52); c[(m>=34)&(m<114)&(fl>.55)]=crm*.85; c[(m>=34)&(m<114)&(fl<-.6)]=red*1.5; c[(m>=34)&(m<114)&(np.abs(fl)<.05)]=gld*.8
cx,cy=np.abs(x-W2/2),np.abs(y-H2/2); r1=cx/230+cy/480; th=np.arctan2(cy,cx); lob=1+.07*np.cos(th*16); ins=m>146
c[ins&(r1<1.02*lob)]=gld; c[ins&(r1<.98*lob)]=navy; pt=np.sin(cx/15)*np.sin(cy/19); c[ins&(r1<.92*lob)&(pt>.5)]=crm*.8; c[ins&(r1<.62*lob)]=crm*.9; c[ins&(r1<.58*lob)]=red*1.3; c[ins&(r1<.55*lob)&(pt<-.45)]=gld; c[ins&(r1<.2*lob)]=navy; c[ins&(r1<.12*lob)]=crm
f2=np.sin((cx+cy)/21)*np.sin((cx-cy)/21); c[ins&(r1>1.1)&(f2>.62)]=gld*.8; c[ins&(r1>1.1)&(f2<-.72)]=navy*1.6
kn=np.random.RandomState(5).rand(H2,W2).astype(np.float32); wr=cv2.resize(fb(1024,6,3,111),(W2,H2)); c*=((.7+.3*kn)*(.45+.95*wr))[...,None]; h=(kn+np.sin(y*2*np.pi/6)*.4).astype(np.float32); n=nrm(h,.5); n[:,:,2]=.96
cv2.imwrite(O+'hali.webp',(np.clip(c[:,:,::-1],0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
# gürültü (toz, duman, kan)
n=np.dstack([fb(512,6,4,s) for s in(201,202,203)]); cv2.imwrite(O+'gurultu.webp',(np.clip((n-.5)*1.6+.5,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
