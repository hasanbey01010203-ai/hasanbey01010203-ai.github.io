import numpy as np,random,os
from PIL import Image
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; random.seed(5)
def ac(a,s):
    d=Image.open(B+'sp/'+a+'_d.png').convert('RGBA'); n=Image.open(B+'sp/'+a+'_n.png').convert('RGBA')
    D=np.asarray(d).astype(np.float32)/255; al=D[...,3:]; c=np.where(al>0,D[...,:3]/np.maximum(al,1e-3),0); c=np.clip(c,0,1)**(1/2.2); kara=(c.max(-1,keepdims=True)<.075); al=np.where(kara,0,al)
    N=np.asarray(n).astype(np.float32)/255; N=np.where(al>0,N[...,:3]/np.maximum(N[...,3:],1e-3),.5)
    X=np.dstack([c*al,N*al,al]); return X
def kucult(X,w,h,ayna=False):
    if ayna: X=X[:,::-1].copy(); X[...,3]=X[...,6]-X[...,3]
    return np.dstack([np.asarray(Image.fromarray(X[...,k]).resize((w,h),Image.LANCZOS)) for k in range(7)]).clip(0,1)
def ust(T,X,x,y):
    h,w=X.shape[:2]; x0,y0=max(0,x),max(0,y); x1,y1=min(T.shape[1],x+w),min(T.shape[0],y+h)
    if x1<=x0 or y1<=y0: return
    s=X[y0-y:y1-y,x0-x:x1-x]; t=T[y0:y1,x0:x1]; T[y0:y1,x0:x1]=s+t*(1-s[...,6:])
def bitir(T,ad,yay=24,puruz=.75,al_kat=1.15):
    al=T[...,6]; c=T[...,:3]/np.maximum(al[...,None],1e-3); n=T[...,3:6]/np.maximum(al[...,None],1e-3); m=(al>.25).astype(np.float32)
    from scipy.ndimage import gaussian_filter as g
    # saydam yerlere komşu rengi yay
    ort=(c*m[...,None]).sum((0,1))/m.sum(); D=c*m[...,None]; w=m.copy(); C=c.copy()
    for s in (2,6,18):
        b=np.dstack([g(D[...,k],s) for k in range(3)])/np.maximum(g(w,s)[...,None],1e-4); k=(g(w,s)>.002)[...,None]&(m<.5)[...,None]
        if s==2: C=np.where((m<.5)[...,None],ort,C)
        C=np.where(k&(s==2),b,np.where(k&(np.abs(C-ort).sum(-1,keepdims=True)<1e-6),b,C))
    n=np.where(m[...,None]>.5,n,.5); q=lambda x:(np.clip(x,0,1)*255+.5).astype(np.uint8)
    Image.fromarray(np.dstack([q(C),q(al*al_kat)]),'RGBA').save(B+'tmpd/'+ad+'_d.png'); Image.fromarray(np.dstack([q(n[...,0])]*3+[q(n[...,1])]),'RGBA').save(B+'tmpd/'+ad+'_n.png')
    v=C*al[...,None]+.45*(1-al[...,None]); Image.fromarray(q(v)).save(B+ad+'.jpg'); print(ad,'kapsama',al.mean())
# dal: fidanın yandan görünüşü yana yatırılır (kök solda)
Z=512; T=np.zeros((Z*2,Z*2,7),np.float32)
for i in range(4):
    h=np.zeros((Z,Z,7),np.float32)
    for k in range(2):
        X=kucult(ac(f'b{i}_{k}',Z),Z,Z); X=np.rot90(X,-1).copy(); nx=X[...,3].copy(); X[...,3]=X[...,4]; X[...,4]=X[...,6]-nx; ust(h,X,0,0)
    T[(i//2)*Z:(i//2+1)*Z,(i%2)*Z:(i%2+1)*Z]=h
bitir(T,'dal')
# otlar
W=512; T=np.zeros((W*2,W*4,7),np.float32)
def oy(i,L,taban=1.0):
    h=np.zeros((W,W,7),np.float32)
    for a,s,x in L: w=int(W*s); X=kucult(ac(a,0),w,w,random.random()<.5); ust(h,X,int(W*x-w/2),W-w+4)
    T[(i//4)*W:(i//4+1)*W,(i%4)*W:(i%4+1)*W]=h
oy(0,[('c0_0',.95,.3),('c0b_0',1,.7),('c0_1',.8,.52),('c0b_1',.85,.2),('c0_0',.7,.82)])
oy(1,[('c1_0',1,.35),('c1c_0',.85,.62),('c1_1',.9,.75),('c0_0',.7,.5),('c1b_0',.75,.25),('c1b_1',.8,.7),('c1c_0',.7,.18)])
oy(2,[('c2_0',.95,.32),('c2_1',1,.66),('c2b_0',.8,.5),('c2_2',.7,.18),('c2b_1',.75,.84)])
oy(3,[('c3_0',1,.36),('c3_1',.95,.66),('c3_2',.85,.5),('c2_0',.6,.2),('c2_1',.6,.8)])
oy(4,[('c4_0',1,.5),('c4_1',.8,.4)]); oy(5,[('c5_0',1,.5),('c5b_0',.8,.36),('c5_1',.8,.66)]); oy(6,[('c6_0',.95,.4),('c6b_0',.85,.68),('c6_1',.6,.18),('c6_1',.65,.86)]); oy(7,[('c7_0',1,.45),('c7b_0',.8,.7),('c7_1',.7,.22),('c2_0',.45,.5)])
bitir(T,'ot')
