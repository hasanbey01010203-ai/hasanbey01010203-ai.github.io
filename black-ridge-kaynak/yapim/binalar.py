import sys; from binalib import *
K=lambda x,w=.86,h=2.05,**o:('k',x,w,0,h,o)
P=lambda x,w=1.1,a=.95,h=1.15,**o:('p',x,w,a,h,o)
A=lambda x,w=1.1,h=2.15:('b',x,w,0,h)
F=.32
def temel(b,x0,z0,x1,z1,m='tugla2',y=F): b.ic=0; b.kutu(x0-.03,-.7,z0-.03,x1+.03,y-.02,z1+.03,m,'xXzZ'); b.carp(x0,-.7,z0,x1,y-.21,z1)
def basamak(b,x,z,en,n=2,y=F,yon=1,m='beton2'):
    for i in range(n): h=y*(n-i)/(n+0)-.02 if i else y-.02; b.kutu(x-en/2,-.4,z+yon*(i*.32),x+en/2,y*(n-i)/n-.02,z+yon*((i+1)*.32),m,carp=False)
    b.K.append([x,round(y/2-.12,3),round(z+yon*n*.16,3),en/2,.1,round(math.hypot(n*.32,y)/2+.12,3),0,'rampa',round(math.atan2(y,n*.32)*yon,4),'x'])
def koseler(b,x0,z0,x1,z1,y0,y1):
    for x,sx in((x0,-1),(x1,1)):
        for z,sz in((z0,-1),(z1,1)): b.kutu(min(x,x+sx*.025)-(0 if sx<0 else .1),y0,min(z,z+sz*.025)-(0 if sz<0 else .1),max(x,x+sx*.025)+(.1 if sx<0 else 0),y1,max(z,z+sz*.025)+(.1 if sz<0 else 0),'cerc','xXzZ',0)
def tezgah(b,x0,z0,x1,z1,yon,y=F,evye=None,ust=True): # yon: ön yüz: z+ z- x+ x-
    ax='z' in yon; sg=1 if '+' in yon else -1; b.kutu(x0,y,z0,x1,y+.86,z1,'DOLAP',{'z+':'ZxXY','z-':'zxXY','x+':'XzZY','x-':'xzZY'}[yon],1); e=.03; X0,Z0,X1,Z1=(x0,z0-(0 if sg>0 else e),x1,z1+(e if sg>0 else 0)) if ax else (x0-(0 if sg>0 else e),z0,x1+(e if sg>0 else 0),z1); b.kutu(X0,y+.86,Z0,X1,y+.9,Z1,'karo',ic=1); b.carp(x0,y,z0,x1,y+.9,z1); L=(x1-x0) if ax else (z1-z0); n=max(1,round(L/.5)); f=(z1 if sg>0 else z0) if ax else (x1 if sg>0 else x0)
    for i in range(n):
        a=(x0 if ax else z0)+L*i/n+.012; c=(x0 if ax else z0)+L*(i+1)/n-.012; o0,o1=(f,f+.018) if sg>0 else (f-.018,f)
        for h0,h1 in ((.1,.64),(.67,.83)): b.kutu(*((a,y+h0,o0,c,y+h1,o1) if ax else (o0,y+h0,a,o1,y+h1,c)),'DOLAP',ic=1); m=(a+c)/2; hh=h1-.06 if h0<.2 else (h0+h1)/2; d=.03*sg; b.boru(*(((m-.05,y+hh,f+d),(m+.05,y+hh,f+d)) if ax else ((f+d,y+hh,m-.05),(f+d,y+hh,m+.05))),.006,.006,'mavimetal',5,1)
    if ust:
        d=.32; q=(x0,z0,x1,z0+d) if yon=='z+' else (x0,z1-d,x1,z1) if yon=='z-' else (x0,z0,x0+d,z1) if yon=='x+' else (x1-d,z0,x1,z1); b.kutu(q[0],y+1.42,q[1],q[2],y+2.05,q[3],'DOLAP',ic=1,carp=True); g=(q[3] if sg>0 else q[1]) if ax else (q[2] if sg>0 else q[0])
        for i in range(n): a=(x0 if ax else z0)+L*i/n+.012; c=(x0 if ax else z0)+L*(i+1)/n-.012; o0,o1=(g,g+.018) if sg>0 else (g-.018,g); b.kutu(*((a,y+1.44,o0,c,y+2.03,o1) if ax else (o0,y+1.44,a,o1,y+2.03,c)),'DOLAP',ic=1)
    if evye is not None: u=evye; b.kutu(*((u-.25,y+.885,(z0+z1)/2-.18,u+.25,y+.905,(z0+z1)/2+.18) if ax else ((x0+x1)/2-.18,y+.885,u-.25,(x0+x1)/2+.18,y+.905,u+.25)),'sactaban',ic=1); c=((u,(z0+z1)/2-.2*sg) if ax else ((x0+x1)/2-.2*sg,u)); b.boru((c[0],y+.9,c[1]),(c[0],y+1.12,c[1]),.014,.014,'mavimetal',6,1); b.boru((c[0],y+1.12,c[1]),(c[0]+(0 if ax else .15*sg),y+1.1,c[1]+(.15*sg if ax else 0)),.012,.012,'mavimetal',6,1); b.O.append(dict(t='su',p=[round(c[0],2),round(y+1.05,2),round(c[1],2)]))
def klozet(b,x,z,don,y=F):
    r=math.radians(don); q=lambda a,d:(x+a*math.cos(r)+d*math.sin(r),z-a*math.sin(r)+d*math.cos(r)); g=lambda a0,h0,d0,a1,h1,d1:(lambda p,t:b.kutu(p[0],y+h0,p[1],t[0],y+h1,t[1],'FAY',ic=1))(q(a0,d0),q(a1,d1)); g(-.2,.42,-.32,.2,.82,-.14); c=q(0,.05); b.boru((c[0],y,c[1]),(c[0],y+.38,c[1]),.13,.21,'FAY',12,1); b.boru((c[0],y+.38,c[1]),(c[0],y+.43,c[1]),.23,.23,'FAY',12,1); b.carp(c[0]-.2,y,c[1]-.25,c[0]+.2,y+.45,c[1]+.25)
def lavabo(b,x,z,don,y=F,ayna=1):
    r=math.radians(don); q=lambda a,d:(x+a*math.cos(r)+d*math.sin(r),z-a*math.sin(r)+d*math.cos(r)); p,t=q(-.28,0),q(.28,.42); b.kutu(p[0],y+.74,p[1],t[0],y+.86,t[1],'FAY',ic=1,carp=True); c=q(0,.12); b.boru((c[0],y,c[1]),(c[0],y+.75,c[1]),.07,.09,'FAY',10,1); c=q(0,.06); b.boru((c[0],y+.86,c[1]),(c[0],y+1.0,c[1]),.012,.012,'mavimetal',6,1); b.O.append(dict(t='su',p=[round(c[0],2),round(y+1,2),round(c[1],2)]))
    if ayna: p,t=q(-.25,.005),q(.25,.02); b.kutu(p[0],y+1.2,p[1],t[0],y+1.8,t[1],'AYNA',ic=1)
def kuvet(b,x0,z0,x1,z1,y=F):
    t=.07; b.kutu(x0,y,z0,x1,y+.55,z1,'FAY','xXzZ',1); b.kutu(x0+t,y+.12,z0+t,x1-t,y+.13,z1-t,'FAY','Y',1); b.carp(x0,y,z0,x1,y+.5,z1)
    for q in ((x0,z0,x1,z0+t),(x0,z1-t,x1,z1),(x0,z0+t,x0+t,z1-t),(x1-t,z0+t,x1,z1-t)): b.kutu(q[0],y+.12,q[1],q[2],y+.55,q[3],'FAY',ic=1)
def soba(b,x,z,cy,y=F): b.koy('varilsoba',x,z,0,y,.9); b.boru((x,y+.78,z),(x,cy,z),.07,.07,'pas',10,1); b.O.append(dict(t='soba',p=[x,round(y+.5,2),z]))
def baca(b,x0,z0,x1,z1,y0,y1,m='tugla'): b.kutu(x0,y0,z0,x1,y1,z1,m,'xXzZ',0,carp=True); b.kutu(x0-.05,y1-.1,z0-.05,x1+.05,y1,z1+.05,m,ic=0); b.kutu(x0+.1,y1,z0+.1,x1-.1,y1+.12,z1-.1,'pas',ic=0)
def sundurma(b,x0,z0,x1,z1,y=F,h=2.35,dir_=(),kork=True,kapi=None): # ön veranda (z yönünde öne)
    b.ic=0; b.doseme(x0,z0,x1,z1,y-.02,'tahta','kaba',.12,ic=0); n=max(2,round((x1-x0)/2.4)+1)
    for i in range(n): X=x0+.08+(x1-x0-.16)*i/(n-1); b.kutu(X-.06,y,z1-.14,X+.06,y+h,z1-.02,'cerc','xXzZ',carp=True); b.kutu(X-.09,-.5,z1-.17,X+.09,y-.14,z1+.01,'beton','xXzZ')
    b.kutu(x0,y+h,z1-.16,x1,y+h+.18,z1,'cerc'); e=.3; za,zb=z0,z1+e; ya,yb=y+h+.62,y+h+.16
    b.dort((x0-.2,yb+.06,zb),(x1+.2,yb+.06,zb),(x1+.2,ya+.06,za),(x0-.2,ya+.06,za),'CATI',0); b.dort((x1+.2,yb,zb),(x0-.2,yb,zb),(x0-.2,ya,za),(x1+.2,ya,za),'kaba',0); b.dort((x0-.2,yb-.03,zb),(x1+.2,yb-.03,zb),(x1+.2,yb+.07,zb),(x0-.2,yb+.07,zb),'cerc',0)
    for X,s in ((x0-.2,1),(x1+.2,-1)): q=((X,yb,zb),(X,ya,za),(X,ya+.07,za),(X,yb+.07,zb)); b.dort(*(q if s<0 else (q[1],q[0],q[3],q[2])),'cerc',0)
    if kork:
        for a,c in kork if isinstance(kork,list) else [(x0+.1,x1-.1)]:
            b.kutu(a,y+.82,z1-.12,c,y+.88,z1-.04,'cerc'); b.kutu(a,y+.12,z1-.1,c,y+.16,z1-.06,'cerc'); b.carp(a,y,z1-.12,c,y+.88,z1-.04)
            for i in range(int((c-a)/.16)): X=a+.08+i*.16; b.kutu(X-.015,y+.16,z1-.095,X+.015,y+.82,z1-.065,'cerc','xXzZ')
def hali(b,x0,z0,x1,z1,y=F,m='hali'): b.kutu(x0,y,z0,x1,y+.012,z1,m,ic=1)
def tavanlamba(b,x,z,y,m='cerc'): b.boru((x,y,z),(x,y-.28,z),.008,.008,'mavimetal',5,1); b.boru((x,y-.28,z),(x,y-.42,z),.05,.16,m,12,1)
def govde(B_,x0,z0,x1,z1,y0,y1,t=.18,**kw): B_.cevre(x0,z0,x1,z1,y0,y1,t,'DIS','IC1',**kw); koseler(B_,x0,z0,x1,z1,y0-.02,y1)
# ---------------- EV A: tek katlı ----------------
def evA(v):
    b=Bina(f'evA{v}',640,10+v); y1=2.92; temel(b,-5,-4,5,4); tk=v==1
    govde(b,-5,-4,5,4,F,y1,k=[P(-3.2,1.2,perde=.5),P(0,.6,1.35,.7,nx=1),P(3.2,1.2,perde=.7 if tk else 0,tahta=0 if tk else 4)],d=[P(-2.2,1.1),K(.5,.9,mod='dis',yon=-1,kilit='' if tk else 'surgu'),P(2.4,1.3)],g=[P(-3,1.7,.7,1.4,nx=3,perde=.45),K(-.7,.92,mod='dis',ad='on'),P(2.8,1.5,perde=.3 if tk else 0)],b=[P(2,1.2,tahta=0 if tk else 3),P(-2.3,1.1)])
    b.ic=1; b.doseme(-4.9,-4,.4,4,F,'parke'); b.doseme(.4,-.4,4.9,4,F,'musamba'); b.doseme(1.2,-4,4.9,-.4,F,'hali'); b.doseme(.4,-1.6,1.2,-.4,F,'parke'); b.doseme(.4,-4,1.2,-1.6,F,'karo2'); b.doseme(-4.9,-4,4.9,4,y1+.1,None,'tavan',.1)
    b.ara(-4.91,-.4,4.91,-.4,F,y1,'IC1','IC2',[A(-.4,1.0)]); b.ara(.4,-.4,.4,3.91,F,y1,'IC1','IC3',[A(1.2,1.3)]); b.ara(-1.2,-3.91,-1.2,-.4,F,y1,'IC2','IC1',[K(-1.0,.82,ac=.5 if tk else 0)]); b.ara(1.2,-3.91,1.2,-.4,F,y1,'IC1','IC2',[K(-1.0,.82,yon=-1,ac=1.2 if not tk else 0)]); b.ara(-1.2,-1.6,1.2,-1.6,F,y1,'IC1','fayans',[K(0,.76,ac=.35)])
    b.supurgelik(-4.91,-.34,.34,3.91,F,[('g',-1.2,-.2),('k',-.9,.1),('d',.55,1.85)]); b.supurgelik(-4.91,-3.91,-1.26,-.46,F,[('d',-1.45,-.55)]); b.supurgelik(1.26,-3.91,4.91,-.46,F,[('b',-1.45,-.55)]); b.y=F
    # salon
    b.koy('kanepe' if tk else 'kanepe2',-3,.15,0); hali(b,-4.3,.75,-1.7,2.7); b.koy('sehpa',-3,1.55,2); b.koy('koltuk',-4.35,2.35,70); b.koy('komodin',-1.55,3.6,180); b.koy('tv2' if tk else 'tv',-1.55,3.6,190,F+.7); b.koy('kitaplik',.05,2.75,-90); b.koy('bsaat',-.05,.1,-90) if tk else b.koy('sallanan',-.6,2.9,-140); b.koy('yastik',-3.6,.2,20,F+.42,carp=False); b.koy('cerceve',-3.3,1.5,15,F+.52); b.koy('tablo2',-3,-.335,0,F+1.45,carp=False)
    b.ganimet('salon',-2.7,F+.53,1.6); b.ganimet('salon',.05,F+1.05,2.7); b.ganimet('salon',.05,F+1.6,2.9); b.ganimet('salon',-1.4,F+.72,3.65)
    # mutfak
    tezgah(b,.95,3.28,2.2,3.9,'z-'); tezgah(b,2.7,3.28,4.9,3.9,'z-',evye=3.4); b.koy('ocak',2.45,3.58,180,ic='firin'); tezgah(b,4.28,1.25,4.9,3.28,'x-',ust=False); b.koy('ymasa' if tk else 'masa2',2.6,.95,90 if not tk else 0); 
    for x,z,d in ((1.5,1.0,90),(3.8,.9,-80),(2.6,.05,5)): b.koy('sandalye' if tk else 'sandalye2',x,z,d)
    b.koy('mikrodalga',4.6,2.6,-90,F+.9,.6); b.koy('caydanlik',2.35,3.6,140,F+.87); b.koy('tencere',2.6,3.75,40,F+.87); b.koy('kesmetahta',3.95,3.6,170,F+.9); b.koy('saat',2.45,3.905,180,F+2.0,carp=False); b.koy('dolap',4.55,-.0,-90,ic='mutfak'); b.koy('copkutu',.8,2.7,30,ol=.75)
    for q in ((1.3,F+.91,3.6),(1.8,F+.91,3.55),(4.5,F+.91,1.7),(2.4,F+.84,.9),(2.9,F+.84,1.1)): b.ganimet('mutfak',*q)
    # yatak 1
    b.koy('yatak',-3.4,-2.85,0); b.koy('komodin2',-4.6,-3.6,0,ic='yatak'); b.koy('komodin2',-2.2,-3.6,0,ic='yatak'); b.koy('sifonyer',-4.55,-.85,90,ic='yatak'); b.koy('calarsaat',-2.2,-3.6,-20,F+.63); b.koy('ayna' if 0 else 'cerceve',-4.55,-1.1,80,F+1.21); b.koy('masalamba',-4.65,-3.6,20,F+.62,.6); b.ganimet('yatak',-4.5,F+1.23,-.7); b.koy('bavul',-1.6,-2.6,-80,F,eg=[1.45,0,0])
    # yatak 2 (çocuk odası / çalışma)
    if tk: b.koy('yatak2',4.3,-2.6,0); b.koy('okulmasa',1.75,-3.4,0); b.koy('okulsandalye',1.8,-2.7,170); b.koy('ordek',1.6,-3.4,30,F+.89); b.koy('kitaplik',3.0,-.62,180); b.koy('koli',4.4,-.9,20)
    else: b.koy('ofismasa',3.4,-3.35,0,ic='ofis'); b.koy('okulsandalye',3.3,-2.4,175); b.koy('raf',1.42,-2.6,90); b.koy('raf',1.42,-3.6,90); b.koy('kitaplar',1.42,-2.65,90,F+.92); b.koy('masalamba',4.1,-3.6,-30,F+.8,.8); b.koy('sandik',4.5,-1.0,-90,ic='alet'); b.koy('dizustu' if 0 else 'teyp',2.8,-3.5,10,F+.8)
    b.ganimet('ofis',2.0,F+.92,-3.35); b.ganimet('ofis',3.5,F+.82,-3.2)
    # banyo
    klozet(b,-.8,-3.45,0); lavabo(b,.9,-2.35,-90,ayna=1); kuvet(b,.45,-3.9,1.13,-2.75) if 0 else kuvet(b,-.35,-3.9,1.13,-3.2); b.ganimet('ilac',.95,F+.88,-2.4); b.ganimet('ilac',-.8,F+.84,-3.68)
    for x,z in ((-3,1.8),(2.7,1.6),(-3.2,-2.2),(3.2,-2.2),(0,-1)): tavanlamba(b,x,z,y1)
    b.ic=0; b.besik(-5,-4,5,4,y1,1.9,.5,'CATI','DIS'); baca(b,-5.55,.6,-5.0,1.5,-.5,5.6); sundurma(b,-2.6,4,1.2,5.6,kork=[(-2.45,-1.5),(.1,1.05)]); basamak(b,-.7,5.6,1.4); basamak(b,5.0+.5,.5,1.0,2) if 0 else b.kutu(5,-.4,0,5.8,F-.02,1.0,'beton2',carp=True); b.kutu(5.8,-.4,0,6.1,F/2,1.0,'beton2',carp=True)
    b.koy('sallanan',-2.0,4.75,10,F); b.koy('cizme',.8,4.35,20,F); b.koy('tup',5.4,-2.6,0,-.02); b.koy('klima',-1.2,-4.35,180,0) ; b.koy('odun',4.4,4.5,80,0,1.6); b.koy('copkutu',5.6,2.6,40,0); b.koy('cuce',2.6,4.7,15,0)
    b.pisir()
# ---------------- EV B: iki katlı ----------------
def evB(v):
    b=Bina(f'evB{v}',768,20+v); y1=2.92;y2=3.14;y3=5.66; tk=v==1; temel(b,-4,-4.2,4,4.2,'tas')
    b.cevre(-4,-4.2,4,4.2,F,y2,.18,'DIS','IC1',k=[P(.2,1.0,1.1,1.05),P(2.4,1.2,1.1,1.05)],d=[P(-2.4,1.2),P(2.2,1.7,.7,1.4,nx=3,perde=.5)],g=[K(-2.9,.92,mod='dis',ad='on',kilit='' if tk else 'kilitli'),P(1.6,2.0,.7,1.45,nx=3,perde=.4,tahta=0 if tk else 5)],b=[P(1.9,.8,1.2,.9),K(-3.2,.88,mod='dis',yon=-1)])
    b.cevre(-4,-4.2,4,4.2,y2,y3,.18,'DIS','IC2',k=[P(-2.8,.6,1.3,.7,nx=1),P(1.6,1.3,perde=.6)],d=[P(-2,1.1),P(2.2,1.2)],g=[P(-2.9,.9),P(1.4,1.6,perde=.35)],b=[P(.6,.8)]); koseler(b,-4,-4.2,4,4.2,F,y3); b.kutu(-4.03,y2-.12,-4.23,4.03,y2+.06,4.23,'cerc','xXzZ')
    b.ic=1; b.doseme(-3.91,-4.11,3.91,4.11,F,'parke'); D=[(-3.91,-1.05,-2.85,2.0)]; b.doseme(-3.91,-4.11,-1.6,4.11,y2,'parke2','tavan',.22,D); b.doseme(-1.6,-4.11,3.91,4.11,y2,'parke2','tavan',.22); b.doseme(-3.91,-4.11,3.91,4.11,y3+.1,None,'tavan',.1)
    b.merdiven(-3.4,2.6,F,y2,'z-',1.0,14,.26,'parke2','siva',kork=1); b.ara(-1.6,-4.11,-1.6,4.11,F,y1,'IC1','IC3',[K(-2.6,.84,ac=.8),A(2.5,1.2)]); b.ara(-1.6,0,3.91,0,F,y1,'IC1','IC3',[A(2.6,1.2)])
    b.ara(-1.6,-4.11,-1.6,4.11,y2,y3,'IC2','IC1',[K(-1.45,.82,yon=-1,ac=.3),K(2.9,.82)]); b.ara(-1.6,.2,3.91,.2,y2,y3,'IC2','IC1'); b.ara(-3.91,-2.05,-1.6,-2.05,y2,y3,'IC2','fayans',[K(-2.3,.76,ac=.9)])
    for (x0,z0,x1,z1) in ((-2.82,-1.05,-2.76,2.0),(-3.91,2.0,-2.76,2.06)): # korkuluk
        b.kutu(x0,y2+.88,z0,x1,y2+.94,z1,'cerc',carp=False); b.carp(x0,y2,z0,x1,y2+.94,z1); L=max(x1-x0,z1-z0); n=int(L/.14)
        for i in range(n): u=(i+.5)/n; cx,cz=(x0+x1)/2 if x1-x0<z1-z0 else x0+u*L,(z0+z1)/2 if x1-x0>z1-z0 else z0+u*L; b.kutu(cx-.014,y2,cz-.014,cx+.014,y2+.88,cz+.014,'cerc','xXzZ')
    b.supurgelik(-1.54,.06,3.91,4.11,F,[('b',1.85,3.15),('k',2,3.2)]); b.supurgelik(-1.54,-4.11,3.91,-.06,F,[('b',-3.05,-2.15),('g',2,3.2)]); b.supurgelik(-1.54,.26,3.91,4.11,y2,[('b',2.45,3.35)]); b.supurgelik(-1.54,-4.11,3.91,.14,y2,[('b',-1.9,-1.0)])
    b.y=F # salon
    hali(b,-.6,1.0,2.6,3.2); b.koy('kanepe2' if tk else 'kanepe',1.0,.45,0); b.koy('koltuk',3.2,1.5,-75); b.koy('sehpa',1.0,1.8,0); b.koy('tv',-.9,3.75,150,F+.62); b.koy('masa2',-.7,3.75,180,ol=1,carp=True); b.koy('kitaplik',3.6,3.4,-90) ; b.koy('boga' if not tk else 'cerceve',3.6,3.4,-90,F+2.07); b.koy('tablo',1,.065,0,F+1.3); b.koy('masalamba',3.5,.4,-120,F+.6 if 0 else F,.9); 
    b.ganimet('salon',1.2,F+.53,1.8); b.ganimet('salon',3.55,F+1.3,3.3); b.ganimet('salon',.7,F+.53,1.7)
    # mutfak
    tezgah(b,-1.5,-4.1,-.3,-3.48,'z+'); b.koy('ocak',0,-3.8,0,ic='firin'); tezgah(b,.27,-4.1,3.9,-3.48,'z+',evye=2.4,ust=False); b.koy('dolap',3.55,-.75,-90,ic='mutfak') if tk else b.koy('bufe',2.2,-.45,180,ic='mutfak'); b.koy('ymasa',1.1,-1.9,0); 
    for x,z,d in ((1.0,-2.75,0),(1.3,-1.05,180),(2.6,-1.9,-90),(-.4,-1.8,100)): b.koy('sandalye2',x,z,d+b.r.uniform(-15,15))
    b.koy('mikrodalga',3.3,-3.8,0,F+.9,.6); b.koy('tava',.1,-3.7,40,F+.87); b.koy('tencere',-.1,-3.95,0,F+.87)
    for q in ((-1.0,F+.91,-3.8),(1.0,F+.91,-3.8),(1.6,F+.91,-3.75),(1.0,F+.89,-1.9),(1.5,F+.89,-1.7)): b.ganimet('mutfak',*q)
    b.koy('sandik2',-1.95,-1.0,-90,ic='alet'); b.koy('supurge',-3.7,-1.6,30,F,eg=[-.12,0,0]); b.koy('koli',-3.5,-2.2,10); b.koy('koli',-3.45,-1.7,60) ; b.ganimet('alet',-3.5,F+.35,-2.2)
    b.y=y2; b.koy('yatak',1.4,1.4,0) ; b.koy('komodin',.35 if 0 else 2.6,.6,0); b.koy('komodin2',.1,.6,0,ic='yatak'); b.koy('sifonyer',3.55,3.0,-90,ic='yatak'); b.koy('sallanan',-.7,3.5,130); b.ganimet('yatak',3.6,y2+1.23,3.1); b.ganimet('yatak',2.6,y2+.72,.6)
    b.koy('yatak2',3.4,-2.9,0); b.koy('yatak2' if tk else 'sandik',-.95,-2.9,0,ic=None if tk else 'yatak'); b.koy('okulmasa',1.2,-3.7,0); b.koy('okulsandalye',1.2,-3.0,185); b.koy('ordek',1.4,-3.7,0,y2+.89); b.koy('raf5',3.72,-.7,180); b.koy('teyp',.4,-.15,185,y2+0); b.ganimet('ofis',1.05,y2+.9,-3.65); b.ganimet('yatak',2.6,y2+.02,-1.2)
    kuvet(b,-3.9,-4.1,-3.2,-2.5,y2); klozet(b,-2.3,-3.75,0,y2); lavabo(b,-1.68,-2.9,-90,y2); b.ganimet('ilac',-1.85,y2+.88,-2.95); b.ganimet('ilac',-2.3,y2+.84,-4.0)
    for x,z,y in ((1.2,2,y1),(1.2,-2,y1),(1.2,2,y3),(1.2,-2,y3),(-2.6,-3,y1),(-2.2,0,y3)): tavanlamba(b,x,z,y)
    b.ic=0; b.besik(-4,-4.2,4,4.2,y3,2.3,.45,'CATI','DIS','z'); baca(b,4,-.9,4.6,.0,-.5,8.6); sundurma(b,-4,4.2,.4,5.9,kork=[(-3.9,-3.6),(-2.2,.3)]); basamak(b,-2.9,5.9,1.3); b.kutu(-4.9,-.4,-3.7,-4,F-.02,-2.7,'beton2',carp=True)
    b.koy('tabure',-.4,5.0,0,F); b.koy('trafo',4.35,2.9,90,0,.8); b.koy('copkutu',-4.5,.2,0,0); b.koy('odun',3.1,-4.7,85,0,1.5); b.koy('merdiven',4.8,-2.6,80,0)
    b.pisir()
# ---------------- EV C: küçük ev + garaj ----------------
def evC(v):
    b=Bina(f'evC{v}',640,30+v); y1=2.92; tk=v==1; temel(b,-4.5,-3.5,4.5,3.5); temel(b,4.5,-3.5,8.3,2.4,'beton',.1)
    govde(b,-4.5,-3.5,4.5,3.5,F,y1,k=[P(-3,1.2,perde=.5),P(.4,.6,1.35,.7,nx=1),P(3.1,1.0)],d=[P(3.0,.5,1.2,.8,nx=1),K(-1.0,.86,mod='dis')],g=[P(-3.0,1.4,perde=.5),K(-1.0,.92,mod='dis',ad='on'),P(2.2,2.0,nx=3)],b=[P(1.5,1.1),P(-2,1.0,tahta=0 if tk else 3)])
    b.ic=1; b.doseme(-4.41,-3.41,4.41,3.41,F,'parke2'); b.doseme(-4.41,-3.41,4.41,3.41,y1+.1,None,'tavan',.1); b.ara(-4.41,-.5,1.6,-.5,F,y1,'IC1','IC2',[K(-2.0,.82,ac=.6)]); b.ara(-.6,-3.41,-.6,-.5,F,y1,'IC2','fayans'); b.ara(1.6,-3.41,1.6,-.5,F,y1,'fayans','IC1',[K(-1.2,.76,ac=.4)])
    b.y=F; b.koy('sedir' if tk else 'kanepe',-3.0,.1,0); hali(b,-4,.7,-1.6,2.6); b.koy('sehpa',-2.9,1.5,0); b.koy('tv2',-4.1,2.95,120,F+.72); b.koy('komodin',-4.1,2.95,120); b.koy('koltuk',-1.2,1.9,-100); soba(b,1.2,.15,y1); b.ganimet('salon',-2.7,F+.53,1.5); b.ganimet('salon',-3.2,F+.53,1.4)
    tezgah(b,1.2,2.78,3.0,3.4,'z-',evye=2.2,ust=False); b.koy('ocak',3.3,3.05,180,ic='firin'); b.koy('dolap',4.1,.6,-90,ic='mutfak'); b.koy('masa2',2.5,.9,90); b.koy('sandalye',1.8,1.0,95); b.koy('sandalye',3.2,.8,-85); b.koy('rafcekmece',3.6,-3.1,0,ic='salon'); b.koy('caydanlik',3.3,3.0,150,F+.87); b.koy('gazlamba',2.5,.6,0,F+.53)
    for q in ((1.5,F+.91,3.1),(2.7,F+.91,3.1),(2.5,F+.55,1.2),(4.1,F+1.2,.6)): b.ganimet('mutfak',*q)
    b.koy('yatak2' if tk else 'yatak',-3.4,-2.35,0); b.koy('komodin2',-2.2,-3.1,0,ic='yatak'); b.koy('cekmeceli',-1.35,-1.55,-90,ol=.8,ic='yatak'); b.koy('bavul2',-4.1,-1.0,70,F,eg=[1.5,0,0]); b.ganimet('yatak',-1.3,F+.9,-1.3); klozet(b,.0,-3.0,0); lavabo(b,1.52,-2.6,-90); kuvet(b,-.52,-1.3,1.0,-.6); b.ganimet('ilac',1.35,F+.88,-2.6)
    for x,z in ((-2.5,1.5),(2.6,1.2),(-3,-2.1),(3,-2)): tavanlamba(b,x,z,y1)
    # garaj
    b.ic=0; g0=.1; b.duvar((8.3,-3.41),(8.3,2.4),g0,2.7,.16,'DIS','kaba',[P(2.6,1.0)] and [('p',2.6,1.0,1.1,.9,{})],0,1); b.duvar((4.5,-3.42),(8.38,-3.42),g0,2.7,.16,'DIS','kaba',[],0,1); b.duvar((8.38,2.32),(4.5,2.32),g0,2.7,.16,'DIS','kaba',[('k',1.98,2.7,0,2.2,dict(mod='garaj',esik=0,ac=.0 if tk else .55))],0,1); b.ic=1; b.doseme(4.5,-3.41,8.3,2.32,g0,'betonyer2'); b.ic=0
    b.dort((4.45,3.0,2.7),(8.7,2.72,2.7),(8.7,2.72,-3.8),(4.45,3.0,-3.8),'oluklu',0); b.dort((8.7,2.66,2.7),(4.45,2.94,2.7),(4.45,2.94,-3.8),(8.7,2.66,-3.8),'kaba',1); b.carp(4.45,2.75,-3.8,8.7,2.95,2.7)
    b.kutu(4.4,2.6,2.55,8.7,2.98,2.72,'cerc'); b.kutu(4.4,2.6,-3.82,8.7,2.98,-3.66,'cerc'); b.ic=1; b.y=g0; b.kutu(4.6,g0,-1.6,4.6+.8,F-.02,-.4,'beton2',carp=True)
    b.koy('raf4',5.4,-3.05,0); b.koy('raf4',6.5,-3.05,0); b.koy('aletdolap',7.85,-2.6,-90,ic='alet'); b.koy('masa',7.85,-.6,90); b.koy('lastik',5.0,1.6,30,g0,1,None,True,[1.35,0,0]) if 0 else b.koy('lastik',5.0,1.5,0,eg=[1.35,0,0]); b.koy('lastik',5.15,1.35,40); b.koy('jant',5.2,1.9,10); b.koy('varil3',7.9,1.7,0); b.koy('koli',5.5,-3.05,10,g0+1.0); b.koy('matkap',7.9,-1.0,-90,g0+.55,.8); b.koy('supurge',4.75,.4,90,eg=[-.1,0,0])
    for q in (('araba',6.5,g0+1.0,-3.05),('araba',6.7,g0+.5,-3.0),('alet',7.8,g0+.57,-.2),('alet',5.4,g0+.5,-3.05),('araba',7.8,g0+.57,.2),('araba',6.2,g0+.03,1.6)): b.ganimet(*q)
    b.ic=0; b.besik(-4.5,-3.5,4.5,3.5,y1,1.7,.45,'CATI','DIS'); sundurma(b,-4.5,3.5,.6,5.1,kork=[(-4.4,-1.8),(-.2,.5)]); basamak(b,-1.0,5.1,1.3); b.koy('plsandalye',-3.4,4.2,20,F); b.koy('kova',.2,4.0,0,F); b.koy('bidonbuyuk',-3.9,-4.0,10,0); b.koy('cimento',8.8,-1,80,0); b.koy('cimento',8.85,-.9,95,.18); b.koy('piknik',-6.6,.5,10,0) ; b.pisir()
if __name__=='__main__':
    for a in sys.argv[1:]: n,*v=a.split(':'); globals()[n](*map(int,v))
