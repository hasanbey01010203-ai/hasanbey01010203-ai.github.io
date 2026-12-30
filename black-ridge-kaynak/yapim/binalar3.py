import sys; from binalib import *; from binalar import *; from binalar2 import tab,floresan
CEL=lambda x,w=1.1,h=2.2,**o:('k',x,w,0,h,dict(mod='celik',**o))
MET=lambda x,w=.95,h=2.1,**o:('k',x,w,0,h,dict(mod='metal',**o))
def portal(b,yazi,kap):
    b.ic=0; b.y=.05; W=3.6; H=5.4
    b.duvar((W,-1.5),(-W,-1.5),-.6,H,3.0,'islakbeton','beton2',[('b',W,2.6,.65,2.75,{})],0,1); b.kutu(-W-.15,H-.5,-3.0,W+.15,H,.25,'beton2',ic=0)
    for x in (-W-.4,W): b.kutu(x,-.6,-3,x+.4,H-.9,1.6,'islakbeton',ic=0,carp=True); b.kutu(x,-.6,1.6,x+.4,2.6,4.2,'islakbeton',ic=0,carp=True)
    b.kutu(-W,-.5,0,W,.03,5.0,'beton2',ic=0,carp=True); tab(b,0,3.75,.02,0,3.4,.55,yazi,'#2a2d25','#c9c2a4'); b.kutu(-1.3,-.3,-3.0,1.3,.05,0,'betonyer2',ic=1,carp=True)
    b.koy('isikdis',0,.25,0,3.45,carp=False); b.koy('bariyer',-2.3,4.6,25,.03); b.koy('varil3',2.9,1.0,0,.03); b.koy('kaya5',4.8,3.4,40,-.1); b.koy('kaya6',-5.4,3.0,0,-.1)
def boruhat(b,x,y,z0,z1,r=.06,m='pasboya'):
    b.boru((x,y,z0),(x,y,z1),r,r,m,8,1); z=z0
    while z>z1: b.boru((x,y,z-.02),(x,y,z-.1),r*1.5,r*1.5,m,8,1); z-=2.5
def od(b,x0,z0,x1,z1,y0,y1,duvar_='beton2',zem='betonyer2',tav='beton',kap={},t=.2):
    b.ic=1; f=lambda k:kap.get(k,[]); b.cevre(x0-t,z0-t,x1+t,z1+t,y0,y1,t,None,duvar_,k=f('k'),d=f('d'),g=f('g'),b=f('b'),icA=1); b.doseme(x0-t,z0-t,x1+t,z1+t,y0,zem); b.doseme(x0-t,z0-t,x1+t,z1+t,y1+.2,None,tav,.2)
def siginakA():
    b=Bina('siginakA',1024,81); portal(b,'SIĞINAK K-12',0); y=.05; h=2.75; Y=y+h; b.ic=1; R=1.3
    # koridor: yan duvar kapıları
    sol=[MET(-6,ac=1.1),MET(-13,ac=.3),MET(-18.5,kilit='',ac=0)]; sag=[MET(-6,ac=.6),CEL(-10.5,kilit='cephanelik',ad='cephanelik'),MET(-15.5,ac=0)]
    b.doseme(-R,-23,R,-3,y,'betonyer2'); b.doseme(-R,-23,R,-3,Y+.2,None,'beton',.2); b.duvar((-R-.1,-3),(-R-.1,-23),y,Y,.2,None,'beton2',[(k,-3-z,*q) for k,z,*q in sol],1,1); b.duvar((R+.1,-23),(R+.1,-3),y,Y,.2,None,'beton2',[(k,z+23,*q) for k,z,*q in sag],1,1)
    b.duvar((R,-3.3),(-R,-3.3),y,Y,.3,'beton2','beton2',[('k',R,1.3,0,2.3,dict(mod='celik',ac=1.25))],1,1); b.duvar((R,-23.1),(-R,-23.1),y,Y,.2,'beton2',None,[MET(R,ac=0,kilit='komutan',ad='komutan')],1,1)
    B=-R-.2; S=R+.2
    od(b,-7.2,-11,B-.0,-4.2,y,Y,'beton'); od(b,-7.2,-16,B,-11.4,y,Y,'siva2','karo2'); od(b,-7.2,-22.6,B,-16.4,y,Y); od(b,S,-8,7.2,-4.2,y,Y); od(b,S,-13,7.2,-8.4,y,Y,'beton'); od(b,S,-19,7.2,-13.4,y,Y); od(b,-3.6,-28.6,3.6,-23.4,y,Y,'siva2','hali')
    b.Y=[q for q in b.Y if not kapali(q,[(B-.02,R*-1+.02),(R-.02,S+.02)],[(-6,1.0),(-13,1.0),(-18.5,1.0)],[(-6,1.0),(-10.5,1.15),(-15.5,1.0)])] if 0 else b.Y
    b.y=y
    for i in range(3): b.koy('yatak2',-6.6,-5.3-i*2.3,0) ; b.koy('yatak2',-4.6,-5.3-i*2.3,0); b.koy('komodin2',-5.6,-6.1-i*2.3+.0,0,ic='asker')
    b.koy('askersandik2',-2.2,-10.2,90,ic='asker'); b.koy('cizme',-6.6,-4.6,30); b.ganimet('asker',-5.6,y+.64,-6.1); b.ganimet('pil',-5.6,y+.64,-8.4)
    tezgah(b,-7.2,-15.95,-3.4,-15.4,'z+',y=y,evye=-5,ust=False); b.koy('ymasa',-4.4,-13.2,0); b.koy('tabure',-5.0,-12.3,0); b.koy('tabure',-3.6,-14.1,0); b.koy('raf4',-6.9,-13.4,90); b.koy('ocak',-3.0,-15.65,0,ic='firin')
    for q in (('konserve',-6.9,y+1,-13.2),('konserve',-6.9,y+.52,-13.6),('konserve',-6.9,y+1.47,-13.4),('konserve',-5.8,y+.91,-15.7),('mutfak',-4.2,y+.89,-13.1)): b.ganimet(*q)
    b.koy('masa',-4.4,-22.2,0,ol=1.5); b.koy('telsizbuyuk',-4.8,-22.2,0,y+.83); b.koy('aygit',-3.7,-22.2,10,y+.83); b.koy('okulsandalye',-4.6,-21.3,170); b.koy('raf3',-6.9 if 0 else -6.75,-18.6,90,ol=.85,ic='pil'); b.koy('kitaplik',-2.2,-22.3,0); b.O.append(dict(t='telsiz',p=[-4.8,y+1.1,-22.2])); b.koy('devre',-3.0,-22.1,30,y+.83); b.ganimet('pil',-3.3,y+.85,-22.0); b.koy('koli',-6.8,-21.6,10)
    b.koy('ofismasa',4.4,-7.2,0,ic='asker'); b.koy('okulsandalye',4.3,-6.3,200); b.koy('raf',7.0,-5.6,-90); b.koy('masalamba',5.2,-7.4,0,y+.79,.8); b.koy('sigorta',2 if 0 else 1.6,-7.3,90,y+1.2,carp=False,ad='sigorta'); b.ganimet('asker',4.2,y+.81,-7.1); b.koy('gazmaske',7.0,-5.4,-90,y+.95,eg=[1.2,0,0],carp=False)
    for x,z,d in ((3.0,-12.5,0),(4.4,-12.5,0),(5.9,-12.5,0)): b.koy('askersandik',x,z,d,ic='silah' if x>5 else 'mermi')
    b.koy('askersandik',3.2,-12.5,2,y+.46,ic='mermi'); b.koy('raf4',6.9,-10.2,-90); b.koy('raf4',6.9,-9.0,-90); b.koy('askersandik2',2.4,-9.0,90,ic='silah')
    for q in (('silah',6.9,y+1,-10.2),('mermi',6.9,y+.52,-10.3),('mermi',6.9,y+1,-9.1),('silah2',6.9,y+1.47,-9.0),('mermi',6.9,y+.52,-8.9)): b.ganimet(*q)
    b.koy('jenerator',4.6,-16.6,-20,ol=1.25,ad='jen'); b.koy('varil3',6.7,-18.3,0); b.koy('varil3',6.0,-18.4,0); b.koy('varil3',6.6,-17.6,0); b.koy('bidon2',3.2,-18.2,20,ad='yakit',carp=False); b.koy('trafo2',6.7,-14.6,-90); b.koy('aletkutu',2.2,-18.5,20,ic='alet'); b.ganimet('alet',2.6,y+.02,-17.6)
    b.koy('ofismasa',0,-26.6,0,ic='ofis',ol=1.05); b.koy('koltuk',0,-27.7,0); b.koy('kitaplik',-3.3,-25.4,90); b.koy('kitaplik',-3.3,-26.9,90); b.koy('raf5',3.35,-27.2,180,ic='ofis'); b.koy('cerceve',.7,-26.5,160,y+.84); b.koy('masalamba',-.8,-26.7,30,y+.84,.8); b.koy('boga',3.2,-24.4,-90,y+.0) if 0 else None; b.ganimet('silah2',.4,y+.85,-26.5); b.ganimet('ofis',-3.3,y+1.05,-25.4)
    for x in (-1.15,1.15): boruhat(b,x,y+2.5,-3.5,-22.9,.05); 
    b.kutu(-.2,y+2.62,-22.9,.2,y+2.7,-3.6,'izgara',ic=1)
    for z in (-6,-11,-16,-21): floresan(b,0,Y,z,90,.9)
    for x,z in ((-4.4,-6),(-4.4,-9.4),(-4.4,-13.7),(-4.4,-19.5),(4.4,-6),(4.4,-10.7),(4.4,-16.2),(0,-26)): floresan(b,x,Y,z,0,.9)
    for x,z,d,t in ((-R+.01,-7.3,90,'YATAKHANE'),(-R+.01,-14.3,90,'YEMEKHANE'),(-R+.01,-19.8,90,'HABERLEŞME'),(R-.01,-4.7,-90,'NÖBETÇİ'),(R-.01,-9.2,-90,'CEPHANELİK'),(R-.01,-16.8,-90,'JENERATÖR')): tab(b,x,y+1.75,z,d,.8,.2,t,'#3a3d30','#c9c2a4')
    b.pisir(64)
def tesis():
    b=Bina('tesis',1024,82); portal(b,'PROJE YANKI  •  YETKİLİ PERSONEL',0); y=.05; Y=3.05; R=2.2
    od(b,-R,-10.5,R,-3.3,y,Y,'beton2','betonyer2',kap=dict(g=[('b',0,2.2,0,2.6,{})],k=[CEL(0,1.3,2.3,kilit='kart',ad='kart')])); b.y=y; b.koy('ofismasa',-1.3,-5.6,90,ic='asker',ol=.85); b.koy('okulsandalye',-.4,-5.6,-80); b.koy('kamera',1.9,-10.1,-30,y+2.5,carp=False); b.koy('bariyer',1.3,-4.6,15,ol=.8); b.koy('raf',2.0,-7.6,-90); b.ganimet('asker',2.0,y+1.1,-7.6); b.ganimet('pil',-1.3,y+.68,-5.4)
    b.O.append(dict(t='kart',p=[.95,y+1.3,-10.45],r=0)); b.kutu(.86,y+1.15,-10.5,1.04,y+1.42,-10.45,'mavimetal',ic=1)
    # iniş merdiveni
    y2=-6.0; n=30; ad_=.3; zs=-12.2; ze=zs-n*ad_; b.ic=1; W=1.5
    b.doseme(-W,zs,W,-10.7,y,'betonyer2'); b.merdiven(0,ze,y2,y,'z+',3.0,n,ad_,'beton2',None,kork=0)
    for s in (-1,1): 
        X=s*W; q=((X,y,-10.7),(X,y,zs),(X,Y,zs),(X,Y,-10.7)); b.dort(*(q if s<0 else (q[1],q[0],q[3],q[2])),'beton2',1); q=((X,y2,ze),(X,y2,zs),(X,y,zs),(X,y2,ze)); q=((X,y2,ze-1),(X,y2,zs),(X,Y,zs),(X,y2+3,ze-1)); b.dort(*(q if s>0 else (q[1],q[0],q[3],q[2])),'beton2',1); b.carp(X+(0 if s>0 else -.2),y2,ze-1,X+(.2 if s>0 else 0),Y,-10.7); b.egkutu((X-s*.08,y+.95,zs),(X-s*.08,y2+.95,ze),.05,.05,'pasboya',1)
    b.dort((-W,Y,zs),(W,Y,zs),(W,Y,-10.7),(-W,Y,-10.7),'beton',1); b.dort((-W,y2+3,ze-1),(W,y2+3,ze-1),(W,Y,zs),(-W,Y,zs),'beton',1)
    # alt koridor
    Y2=y2+3.0; k0,k1=ze-1,-60.0; b.doseme(-W,k1,W,ze,y2,'karo2'); b.doseme(-W,k1,W,k0,Y2+.2,None,'beton',.2)
    sol=[MET(-25.5,ac=.7),MET(-35.5,ac=.4),MET(-44,ac=0),CEL(-53,ac=.9)]; sag=[MET(-26,ac=0,kilit='',ad='guvenlik'),CEL(-35.5,kilit='arsivkasa',ad='bant'),MET(-44,ac=.2),CEL(-53,ac=0,ad='kontrol')]
    b.duvar((-W-.1,k0),(-W-.1,k1),y2,Y2,.2,None,'beton2',[(k,k0-z,*q) for k,z,*q in sol],1,1); b.duvar((W+.1,k1),(W+.1,k0),y2,Y2,.2,None,'beton2',[(k,z-k1,*q) for k,z,*q in sag],1,1)
    A_,B_=-8.5,8.5; w=W+.2; b.y=y2
    od(b,A_,-30,-w,-22.6,y2,Y2,'fayans','karo2'); od(b,A_,-39.6,-w,-30.4,y2,Y2,'fayans','karo'); od(b,A_,-48,-w,-40,y2,Y2,'siva2','musamba'); od(b,A_,-59.6,-w,-48.4,y2,Y2,'beton2','betonyer2')
    od(b,w,-30,B_,-22.6,y2,Y2,'siva2','karo2'); od(b,w,-39.6,B_,-30.4,y2,Y2,'beton','betonyer2'); od(b,w,-48,B_,-40,y2,Y2,'beton2','betonyer2'); od(b,w,-59.6,B_,-48.4,y2,Y2,'siva2','karo2',kap=dict(k=[('p',6.0,3.6,.95,1.3,dict(nx=3,ny=1,kirik=False,sade=1))]))
    # yan duvarlardaki çift yüzleri açmak için kapı boşlukları (oda tarafı)
    # giriş/arınma
    for i in range(3): b.boru((-7.6+i*1.2,y2+2.1,-29.9),(-7.6+i*1.2,y2+2.1,-29.6),.02,.06,'mavimetal',8,1); b.kutu(-7.05+i*1.2,y2,-29.98,-7.0+i*1.2,y2+2,-28.9,'yesilmetal',ic=1,carp=True)
    lavabo(b,-8.45,-25,90,y2); lavabo(b,-8.45,-26.2,90,y2); b.koy('raf4',-3.4,-23.0,0); b.koy('raf4',-4.7,-23.0,0); b.koy('gazmaske',-4.7,-23.0,0,y2+1.0,eg=[1.2,0,0],carp=False); b.ganimet('ilac',-3.4,y2+1,-23); b.koy('tekerlekli',-3.2,-27.6,60)
    b.koy('ofismasa',5.0,-29.3,0,ic='asker'); b.koy('tv',4.4,-29.5,10,y2+.79); b.koy('tv',5.1,-29.5,-5,y2+.79); b.koy('tv2',5.75,-29.45,-15,y2+.79); b.koy('okulsandalye',5,-28.4,180); b.koy('raf4',8.2,-25,-90); b.koy('askersandik',7.6,-23.2,0,ic='silah'); b.koy('sigorta',1.78,-24.2,90,y2+1.2,carp=False,ad='sigorta'); b.ganimet('mermi',8.2,y2+1,-25); b.ganimet('asker',8.2,y2+.52,-24.8); b.ganimet('pil',8.2,y2+1.47,-25.1)
    # laboratuvar
    for z in (-33.4,-36.8): b.koy('masa',-5.0,z,0,ol=1.7); b.koy('kimya',-5.4,z,0 if z<-35 else 180,y2+.94); b.koy('tabure',-5.6,z+.9,0); b.koy('tabure',-4.2,z-.9,0)
    b.koy('mikroskop',-4.0,-33.4,30,y2+.94); b.koy('aygit',-4.0,-36.8,-20,y2+.94); b.koy('raf5',-8.25,-32,0,ic='ilac'); b.koy('raf5',-8.25,-38,0,ic='ilac'); b.koy('trafo',-2.2,-38.9,-90); b.koy('dolap',-6.8,-39.2,0,ic='ilac'); b.ganimet('ilac',-4.4,y2+.96,-33.3); b.ganimet('ilac',-5.0,y2+.96,-36.7)
    # bant arşivi
    for z in (-31.6,-33.4,-37.4,-39.0): b.koy('raf4',4.6,z,0); b.koy('raf4',5.8,z,0); b.koy('raf4',7.0,z,0)
    b.koy('masa2',3.0,-37.6,90); b.koy('teypcalar',3.0,-37.4,60,y2+.53); b.koy('projektor',3.0,-37.9,-60,y2+.53,.8); b.koy('okulsandalye',2.4 if 0 else 3.9,-37.6,-90)
    # yatakhane
    for i in range(3):
        for x in (-7.8,-5.4): b.koy('yatak2',x,-41.3-i*2.5,0)
        b.koy('komodin2',-6.6,-42-i*2.5,0,ic='asker')
    b.koy('kanepe2',-2.6,-46.8,-90); b.koy('tv',-2.3,-41.0,-150,y2+.7); b.koy('komodin',-2.3,-41.0,-150); b.ganimet('kulube',-6.6,y2+.64,-42); b.koy('ordek',-6.6,-44.4,0,y2+.63)
    # jeneratör dairesi
    b.koy('jenerator',5.4,-44,15,ol=2.0,ad='jen'); b.koy('kompresor',7.6,-46.8,-90); b.koy('trafo2',8.1,-42,-90); b.koy('trafo2',8.1,-43.1,-90); b.koy('varil3',3.0,-47.2,0); b.koy('varil3',3.7,-47.4,0); b.koy('bidon2',2.6,-41.2,0,ad='yakit',carp=False); b.koy('aletdolap',5.0,-40.4,0,ic='alet')
    for z in (-40.6,-41.4): boruhat(b,8.2,y2+2.6,z,-47.8,.08)
    # hücreler
    for i,z in enumerate((-49.9,-52.4,-55.0,-57.6)):
        b.kutu(-8.5,y2,z-1.32,-5.4,Y2,z-1.22,'beton2',ic=1,carp=True); b.D.append(dict(p=[-5.4,y2,z-.45],r=-round(math.pi/2,4),w=.92,h=2.3,m='demir',ac=[1.1,0,.5,0][i],kilit='' if i!=3 else 'hucre',ad='h%d'%i,ters=0)); b.kutu(-5.44,y2+2.3,z-1.22,-5.36,Y2,z+1.25,'beton2',ic=1)
        for a,c in ((z-1.22,z-.47),(z+.49,z+1.25)):
            for j in range(6): v=a+(j+.5)*(c-a)/6; b.boru((-5.4,y2,v),(-5.4,y2+2.3,v),.012,.012,'pas',5,1,False)
            b.carp(-5.45,y2,a,-5.35,y2+2.3,c)
        b.kutu(-8.45,y2+.4,z-.9,-7.7,y2+.5,z+.9,'beton2',ic=1,carp=True); b.koy('kova',-6.1,z+.9,0)
    # kontrol odası
    b.koy('ofismasa',5.0,-58.7,0,ic='ofis'); b.koy('ofismasa',7.2,-58.7,0); b.koy('dizustu',4.6,-58.8,0,y2+.79,.9); b.koy('aygit',5.8,-58.8,0,y2+.79); b.koy('telsizbuyuk',7.0,-58.8,-10,y2+.79); b.koy('okulsandalye',5,-57.6,180); b.koy('okulsandalye',7.1,-57.5,150); b.koy('raf5',8.25,-51,180,ic='ofis'); b.koy('trafo',2.3,-49.2,90); b.koy('trafo',2.3,-50.0,90); b.koy('sigorta',1.78,-56.5,90,y2+1.2,carp=False); b.O.append(dict(t='kumanda',p=[5.4,y2+.95,-58.4]))
    b.ganimet('ofis',7.6,y2+.81,-58.5)
    # rezonans odası
    b.ic=1; cz=-74.5; RR=13.0; yb,yt=y2-9,y2+11; m=40; kk=10; P=[];U=[]; rg=np.random.default_rng(4); ph=rg.random(6)*6; gz=lambda a,v:RR+1.1*math.sin(a*3+ph[0]+v*2)+.8*math.sin(a*7+ph[1]-v*5)+.5*math.sin(a*13+v*9+ph[2])
    ka=math.pi/2; 
    for i in range(m+1):
        a=i/m*2*math.pi; P.append([]);U.append([])
        for j in range(kk+1): v=j/kk; r=gz(a if i<m else 0,v)*(1 if v<.62 else math.cos((v-.62)/.38*math.pi/2)*.995+.005); y_=yb+(yt-yb)*v; P[-1].append((r*math.cos(a),y_,cz+r*math.sin(a))); U[-1].append((a*RR,y_-yb))
    # kapı ağzı: +z yönünde yüzleri atla
    P=np.array(P);U=np.array(U)
    for i in range(m):
        for j in range(kk):
            q=P[i:i+2,j:j+2]; c=q.reshape(-1,3).mean(0)
            if abs(c[0])<1.9 and c[2]>cz and y2-1.2<c[1]<Y2+.6: continue
            if 3.6<c[0]<8.6 and c[2]>cz and y2-.2<c[1]<Y2+.4: continue
            b.yama(q,U[i:i+2,j:j+2],'kaya')
    b.yama([[(RR*1.1*math.cos(a)*r,yb+.3*math.sin(a*5)*r,cz+RR*1.1*math.sin(a)*r) for r in (0,.5,1)] for a in [-i/16*2*math.pi for i in range(17)]],[[(RR*math.cos(a)*r,RR*math.sin(a)*r) for r in (0,.5,1)] for a in [-i/16*2*math.pi for i in range(17)]],'kaya')
    b.duvar((W,k1-.15),(-W,k1-.15),y2,Y2,.3,'beton2','beton2',[('k',W,1.4,0,2.3,dict(mod='celik',kilit='rezonans',ad='rezonans'))],1,1); b.kutu(-W-.3,y2-.3,-63.4,W+.3,y2-.01,k1,'beton2',ic=1,carp=True)
    for s in (-1,1): b.kutu(s*W,y2,-63.0,s*(W+.3),Y2,k1-.1,'beton2',ic=1,carp=True)
    b.kutu(-W-.3,Y2,-63.0,W+.3,Y2+.3,k1-.1,'beton2',ic=1)
    # halka platform + köprü
    ri,ro=7.4,10.6; ns=32
    for i in range(ns):
        a0,a1=i/ns*2*math.pi,(i+1)/ns*2*math.pi; p=lambda r,a,y_:(r*math.cos(a),y_,cz+r*math.sin(a)); b.dort(p(ri,a1,y2),p(ri,a0,y2),p(ro,a0,y2),p(ro,a1,y2),'izgara',1); b.dort(p(ri,a0,y2-.12),p(ri,a1,y2-.12),p(ro,a1,y2-.12),p(ro,a0,y2-.12),'pas',1); b.dort(p(ri,a0,y2-.12),p(ri,a0,y2),p(ri,a1,y2),p(ri,a1,y2-.12),'pas',1)
        am=(a0+a1)/2; c=p((ri+ro)/2,am,y2-.1); b.K.append([round(c[0],3),round(c[1],3),round(c[2],3),(ro-ri)/2+.15,.1,round(ro*math.pi/ns+.05,3),round(-am,4),'']); 
        if abs(math.cos(am))>.17: b.egkutu(p(ri+.05,a0,y2+1),p(ri+.05,a1,y2+1),.045,.045,'pasboya',1); b.egkutu(p(ri+.05,a0,y2+.5),p(ri+.05,a1,y2+.5),.03,.03,'pasboya',1); q=p(ri+.05,a0,y2); b.boru(q,(q[0],y2+1,q[2]),.02,.02,'pasboya',5,1,False); b.K.append([round(p(ri+.05,am,0)[0],3),y2+.5,round(p(ri+.05,am,0)[2],3),.05,.5,round(ri*math.pi/ns,3),round(-am,4),''])
        b.boru(p(9,a0,y2-.1),p(12.5,a0,y2-2.6),.05,.05,'pas',5,1,False)
    b.kutu(-1.0,y2-.12,cz-7.5,1.0,y2,cz-3.4,'izgara',ic=1,carp=True); b.kutu(-1.0,y2-.12,cz+3.4,1.0,y2,cz+7.5,'izgara',ic=1,carp=True); b.kutu(-1.4,y2-.2,cz+10.0,1.4,y2-.01,-63.2,'izgara',ic=1,carp=True)
    for s in (-1,1):
        for z0,z1 in ((cz-7.4,cz-3.4),(cz+3.4,cz+7.4)): b.kutu(s*.97-.02,y2+.97,z0,s*.97+.02,y2+1.02,z1,'pasboya',ic=1); b.carp(s*.97-.03,y2,z0,s*.97+.03,y2+1,z1)
    # orta platform + rezonatör gövdesi
    b.boru((0,y2-.12,cz),(0,y2,cz),3.6,3.6,'sactaban',24,1); b.carp(-3.4,y2-.2,cz-2.6,3.4,y2,cz+2.6); b.carp(-2.6,y2-.2,cz-3.4,2.6,y2,cz+3.4); b.boru((0,yb,cz),(0,y2-.1,cz),1.0,1.5,'beton2',16,1); b.boru((0,y2,cz),(0,y2+1.0,cz),1.5,1.1,'mavimetal',20,1); b.boru((0,y2+1.0,cz),(0,y2+7.6,cz),.32,.32,'sactaban',14,1); b.boru((0,y2+7.6,cz),(0,yt+1,cz),.55,.9,'pas',14,1); b.carp(-1.4,y2,cz-1.4,1.4,y2+3,cz+1.4)
    for i in range(6): a=i*math.pi/3; b.boru((1.3*math.cos(a),y2,cz+1.3*math.sin(a)),(.4*math.cos(a),y2+2.2,cz+.4*math.sin(a)),.06,.05,'pasboya',8,1)
    b.O.append(dict(t='rezonator',p=[0,y2+3.4,cz])); b.O.append(dict(t='rezkumanda',p=[0,y2+1.05,cz+1.75])); b.kutu(-.45,y2,cz+1.55,.45,y2+.95,cz+1.95,'yesilmetal',ic=1,carp=True); b.koy('aygit',0,cz+1.75,0,y2+.95,1.4)
    for i in range(8): a=i*math.pi/4+.4; b.isik(9.4*math.cos(a),y2+2.4,cz+9.4*math.sin(a),1.3,'rez'); b.koy('aplik',11.0*math.cos(a),cz+11.0*math.sin(a),math.degrees(-a)-90,y2+2.2,1.3,carp=False)
    b.isik(0,y2+3.4,cz+1.2,2.0,'rez')
    for z in (-5,-9): floresan(b,0,Y,z,90,.9)
    for i in range(3): t=(i+.5)/3; b.koy('floresan',0,zs-n*ad_*t,90,y+(y2-y)*t+2.96,1.4,carp=False,eg=[0,0,0]); b.isik(0,y+(y2-y)*t+2.6,zs-n*ad_*t,.8)
    for z in (-24,-30,-36,-42,-48,-54,-58.5): floresan(b,0,Y2,z,90,.8)
    for x in (-5,5):
        for z in (-26.3,-33,-37,-44,-51,-57): floresan(b,x,Y2,z,0,.9)
    for x in (-1.35,1.35): boruhat(b,x,y2+2.7,-22.6,-59.8,.07)
    for x,z,d,t in ((-W+.01,-27.2,90,'ARINDIRMA'),(-W+.01,-37.0,90,'LABORATUVAR'),(-W+.01,-45.4,90,'YATAKHANE'),(-W+.01,-54.6,90,'GÖZLEM'),(W-.01,-24.6,-90,'GÜVENLİK'),(W-.01,-34.0,-90,'BANT ARŞİVİ'),(W-.01,-42.6,-90,'JENERATÖR'),(W-.01,-51.4,-90,'KONTROL')): tab(b,x,y2+1.8,z,d,.9,.2,t,'#d8d6c8','#5a1a14')
    tab(b,0,Y2-.45,k1+.01,0,2.2,.34,'REZONANS ODASI','#7a1712','#f1eee2'); b.pisir(56)
if __name__=='__main__':
    for a in sys.argv[1:]: n,*v=a.split(':'); globals()[n](*map(int,v))
