import sys; from binalib import *; from binalar import *
def tab(b,x,y,z,don,w,h,yazi,zemin='#26352b',renk='#d8d2bd',**k): b.O.append(dict(t='tabela',p=[x,y,z],r=round(math.radians(don),3),w=w,h=h,y=yazi,z=zemin,f=renk,**k))
def floresan(b,x,y,z,don=0,g=1.0,ol=1.4): b.koy('floresan',x,z,don,y-.045,ol,carp=False,lm=1); b.isik(x,y-.25,z,g,'floresan')
def dukkan():
    b=Bina('dukkan',768,51); y1=3.3; temel(b,-7,-5,7,5,'tugla2'); b.y=F
    b.cevre(-7,-5,7,5,F,y1,.22,'tugla','IC1',k=[K(-5.2,.95,mod='metal',kilit='levye',ad='arka'),P(2,1.4,1.9,.6,tahta=0)],d=[P(2.2,1.6,1.0,1.4,tahta=4)],g=[P(-4.3,3.6,.55,2.0,nx=3,ny=1,kirik=True),K(-1.2,1.1,2.15,mod='cam',ad='on',ac=.7),P(3.2,4.2,.55,2.0,nx=4,ny=1,kirik=False)],b=[P(-.5,1.0,2.0,.6)])
    b.ic=1; b.doseme(-6.9,-1.9,6.9,4.9,F,'musamba'); b.doseme(-6.9,-4.9,6.9,-1.9,F,'betonyer2'); b.doseme(-6.9,-4.9,6.9,4.9,y1+.1,None,'tavan',.1); b.ara(-6.9,-1.9,6.9,-1.9,F,y1,'IC1','siva2',[K(-3.2,.9,ac=.6),A(4.6,1.2)]); b.ara(1.2,-4.9,1.2,-1.9,F,y1,'siva2','siva2',[K(-3.2,.86,kilit='dukkanofis',ad='ofis')])
    for i,x in enumerate((-5.2,-3.1)):
        for z in (-.2,1.1) if i else (-.2,1.1,2.4): b.koy(('raf2','raf4')[i],x,z,90 if i else -90)
    for x,z,a in ((2.6,.2,'raf3'),(2.6,-1.4,'raf3')): b.koy(a,x,z,0 if z<0 else 180,ic='market')
    b.koy('raf2',6.55,-.6,-90); b.koy('raf2',6.55,.7,-90); b.koy('raf4',6.5,2.0,-90)
    b.kutu(.2,F,2.2,3.4,F+.95,2.9,'ahsap',ic=1); b.kutu(.12,F+.95,2.12,3.48,F+1.0,2.98,'cerc',ic=1); b.carp(.15,F,2.15,3.45,F+1,2.95); b.kutu(3.4,F,2.2,4.0,F+.95,2.55,'ahsap',ic=1) if 0 else None; b.koy('kasa',.9,2.5,180,F+1.0,.85,ic='para',carp=False); b.koy('tabure',1.4,3.6,0); b.koy('telsizbuyuk',2.7,2.5,180,F+1.0,.8) if 0 else b.koy('teyp',2.8,2.5,170,F+1)
    b.koy('saat',0,-1.83,0,F+2.3,1.3,carp=False); b.koy('islaktabela',-1.0,.9,25); b.koy('kasa2',-6.2,3.9,20); b.koy('kasa2',-6.15,3.9,35,F+.26); b.koy('koli',5.9,3.9,15); b.koy('koli',6.3,3.3,70); b.koy('sapka',2.4,1.5 if 0 else -1.45,0,F+2.32,carp=False); b.koy('merdiven',-6.0,-3.0,40)
    for q in ((-5.25,.6),(-5.3,1.1),(-5.1,1.6),(-5.2,1.6)): pass
    for x,z in ((-5.2,-.2),(-5.2,1.1),(-5.2,2.4)):
        for y in (.47,.9,1.33): b.ganimet('market',x+b.r.uniform(-.1,.1),F+y*1.0,z+b.r.uniform(-.35,.35))
    for x,z in ((-3.1,-.2),(-3.1,1.1),(6.5,2.0)):
        for y in (.52,1.0,1.47): b.ganimet('market',x,F+y,z+b.r.uniform(-.3,.3))
    b.ganimet('market',6.5,F+.47,-.6); b.ganimet('av',6.5,F+.9,.7); b.ganimet('av',6.5,F+1.33,.7)
    b.koy('raf4',-6.4,-4.4,90); b.koy('raf2',-1.0,-4.6,0); b.koy('raf2',.2,-4.6,0); b.koy('sandik',-2.4,-4.4,0,ic='market'); b.koy('koli',-2.0,-2.3,30); b.koy('koli',-1.6,-2.4,5); b.koy('koli',-1.8,-2.35,60,F+.34); b.koy('bidonbuyuk',-3.6,-4.5,0); b.koy('supurge',.9,-2.2,0,eg=[-.12,0,0]); b.ganimet('market',-1.0,F+.9,-4.6); b.ganimet('market',.2,F+.47,-4.6); b.ganimet('alet',-6.4,F+1.0,-4.4); b.ganimet('alet',.2,F+.9,-4.6)
    b.koy('ofismasa',4.4,-4.2,0,ic='ofis'); b.koy('okulsandalye',4.3,-3.3,190); b.koy('raf5',6.6,-3.2,180,ic='ofis'); b.koy('masalamba',5.2,-4.4,-30,F+.8,.8); b.koy('kitaplar',4.0,-4.45,0,F+.79,.8); b.koy('komodin',1.6,-4.5,0); b.ganimet('para',4.5,F+.81,-4.1); b.ganimet('av',1.6,F+.72,-4.45)
    for x,z in ((-4.2,1.6),(0,1.6),(4.2,1.6),(-3,-3.4),(4,-3.4)): floresan(b,x,y1,z,0,.8)
    b.ic=0; b.duzcati(-7,-5,7,5,y1+.1,'asfalt',.75,0,'tugla'); b.kutu(-7.05,y1+.25,5.0,7.05,y1+1.15,5.12,'kaplama3'); tab(b,0,y1+.7,5.13,0,9.5,.8,'KARA SIRT GENEL MAĞAZA','#e6dcc0','#5c1f16'); tab(b,-2.4,F+1.5,5.13,0,.5,.32,'KAPALI','#7a1c16','#eee')
    b.dort((-7.1,2.85,6.6),(5.7,2.85,6.6),(5.7,3.35,5.1),(-7.1,3.35,5.1),'oluklu2',0); b.dort((5.7,2.8,6.6),(-7.1,2.8,6.6),(-7.1,3.3,5.1),(5.7,3.3,5.1),'kaba',0)
    for x in (-7,-2.8,1.4,5.6): b.kutu(x-.05,0,6.45,x+.05,2.85,6.55,'kaba','xXzZ',carp=True)
    b.kutu(-7,-.4,5.1,7,F-.04,6.6,'beton2',carp=True); b.kutu(-7,-.4,6.6,7,F/2-.02,6.95,'beton2',carp=True); b.koy('ankesor',6.4,5.35,0,F+.95,carp=False); b.koy('piknik',9.2,3,85,0,.9); b.koy('copkutu',-7.6,4.4,0,0); b.koy('copposet',-8.0,3.6,40,0); b.koy('tup2',7.5,-1.5,0,0); b.koy('tup2',7.5,-1.05,60,0); b.koy('klima',-6.5,-5.4,180,.6); b.koy('kasa2',-4,-5.6,20,0); b.koy('trafo2',4.6,-5.5,180,0)
    b.kutu(-5.7,-.4,-6.2,-4.7,F-.03,-5,'beton2',carp=True); b.pisir()
def karakol():
    b=Bina('karakol',768,52); y1=3.1; temel(b,-6.5,-5,6.5,5,'beton'); b.y=F
    b.cevre(-6.5,-5,6.5,5,F,y1,.22,'tugla2','IC1',k=[P(-4.6,.9,1.7,.6),P(4.5,1.0,1.2,.9)],d=[P(-2.6,.8,1.8,.5,nx=1),K(1.2,.92,mod='metal',kilit='karakolarka')],g=[P(-4.2,1.6,.9,1.25),K(0,1.0,2.12,mod='cam',ad='on'),P(3.8,1.8,.9,1.25,tahta=3)],b=[P(2.4,1.2),P(-3.2,.7,1.8,.5,nx=1)])
    b.ic=1; b.doseme(-6.4,-4.9,6.4,4.9,F,'karo2'); b.doseme(-6.4,-4.9,6.4,4.9,y1+.1,None,'tavan',.1)
    b.ara(-6.4,.4,6.4,.4,F,y1,'IC1','siva2',[K(-3.6,.9,ac=1.0),K(1.6,.9)]); b.ara(-1.2,-4.9,-1.2,.4,F,y1,'beton','siva2',[K(-1.0,.92,mod='metal',ac=.8)]); b.ara(3.4,-4.9,3.4,.4,F,y1,'siva2','siva2',[K(-2.4,.9,mod='metal',kilit='cephane',ad='cephane')])
    # nezarethane: parmaklık
    for z0,z1,ks in ((-4.9,-2.4,-3.6),(-2.4,.34,-1.4)):
        b.D.append(dict(p=[-3.0,F,ks-.46],r=-round(math.pi/2,4),w=.92,h=2.3,m='demir',ac=0 if ks<-3 else .9,kilit='' if ks>-3 else 'hucre',ad='hucre',ters=0)); 
        for a,c in ((z0,ks-.48),(ks+.48,z1)):
            n=max(1,int((c-a)/.115)); 
            for i in range(n): z=a+(i+.5)*(c-a)/n; b.boru((-3.0,F,z),(-3.0,F+2.3,z),.011,.011,'pas',5,1,False)
            for y in (.05,1.0,2.28): b.kutu(-3.02,F+y-.02,a,-2.98,F+y+.02,c,'pas',ic=1)
            b.carp(-3.04,F,a,-2.96,F+2.3,c)
        b.kutu(-3.04,F+2.3,z0,-2.96,y1,z1,'siva2','xXy',1,carp=True)
        b.kutu(-6.35,F+.4,(z0+z1)/2-.95,-5.6,F+.5,(z0+z1)/2+.95,'kaba',ic=1,carp=True)
    b.ara(-6.4,-2.4,-3.0,-2.4,F,y1,'beton'); klozet(b,-6.0,-4.55 if 0 else -4.5,0); b.koy('kova',-5.9,-.2,0)
    b.kutu(-1.9,F,2.2,2.2,F+1.05,2.7,'ahsap',ic=1); b.kutu(-1.98,F+1.05,2.1,2.28,F+1.1,2.8,'cerc',ic=1); b.carp(-1.9,F,2.2,2.2,F+1.1,2.7); b.koy('ofismasa',4.7,2.0,-90,ic='karakol'); b.koy('okulsandalye',5.6 if 0 else 3.6,2.0,90); b.koy('ofismasa',-4.8,3.7,180,ic='karakol'); b.koy('okulsandalye',-4.8,2.7,10); b.koy('dizustu',-.9,2.45,180,F+1.1,.8); b.koy('masalamba',5.0,1.3,-60,F+.8,.8); b.koy('raf',-6.2,1.3,90); b.koy('raf',-6.2,2.2,90) if 0 else None; b.koy('pano',4.6,2.4,-70,F+.8); b.koy('saat',0,.47,0,F+2.2,1.2,carp=False); b.koy('bsaat' if 0 else 'yangin',2.9,.7,0); b.koy('plsandalye',-1.4,4.4,180); b.koy('plsandalye',-2.1,4.4,175); b.koy('kamera',6.2,.8,-60,F+2.4,carp=False); b.koy('alarm',.9,.475,0,F+1.4,carp=False)
    for q in (('karakol',-4.9,F+.81,3.6),('karakol',4.8,F+.81,1.7),('karakol',1.2,F+1.12,2.45),('ofis',-6.2,F+1.05,1.3)): b.ganimet(*q)
    b.koy('telsizbuyuk',1.0,-4.4,0,F+.8); b.koy('masa',1.0,-4.45,0,ol=1.45); b.koy('okulsandalye',.9,-3.5,180); b.koy('raf3',2.7 if 0 else 2.95,-1.2,-90,ol=.8,ic='karakol'); b.koy('sigorta',-1.1,-3.0,90,F+1.3,carp=False,ad='sigorta'); b.koy('kitaplik',-.8,-4.5,60 if 0 else 0,ol=.8); b.O.append(dict(t='telsiz',p=[1.0,F+1.1,-4.4]))
    b.koy('raf4',4.3,-4.5,0); b.koy('raf4',5.6,-4.5,0); b.koy('askersandik2',5.9,-3.0,-90,ic='silah'); b.koy('askersandik',4.4,-.1,180,ic='silah'); b.koy('mermikutu',4.3,-4.5,20,F+.97); 
    for q in (('silah',5.6,F+.97,-4.5),('mermi',4.6,F+.97,-4.4),('mermi',5.5,F+.5,-4.5),('mermi',4.2,F+.5,-4.5),('silah2',5.8,F+1.45,-4.5)): b.ganimet(*q)
    for x,z in ((-3.4,2.6),(3.4,2.6),(1,-2.2),(4.9,-2.2),(-4.6,-3.6),(-4.6,-1)): floresan(b,x,y1,z,0,.8)
    b.ic=0; b.duzcati(-6.5,-5,6.5,5,y1+.1,'asfalt',.5,.1,'beton'); tab(b,0,y1+.5,5.32,0,5,.5,'KARA SIRT KARAKOLU','#1d2a3a','#d9d6c8'); b.kutu(-1.6,2.65,5,1.6,2.8,6.6,'beton',carp=True); 
    for x in (-1.45,1.45): b.kutu(x-.08,0,6.35,x+.08,2.65,6.51,'beton','xXzZ',carp=True)
    b.kutu(-2,-.4,5,2,F-.03,6.8,'beton2',carp=True); basamak(b,0,6.8,3,1); b.koy('sokaklamba',-5,8,0,0); b.koy('copkutu',2.9,5.5,0,0); b.koy('bariyer',5,8,20,0); b.koy('klima',5,-5.35,180,.4); b.boru((6.2,y1+.6,-4.5),(6.2,y1+9,-4.5),.05,.02,'mavimetal',6,0); b.kutu(6.72,-.4,.7,7.7,F-.03,1.7,'beton2',carp=True); b.pisir()
def pompa(b,x,z):
    b.kutu(x-.55,0,z-1.4,x+.55,.16,z+1.4,'beton',carp=True); b.kutu(x-.3,.16,z-.42,x+.3,1.35,z+.42,'POMPA',carp=True); b.kutu(x-.33,1.35,z-.45,x+.33,1.9,z+.45,'kaplama3'); 
    for s in (1,-1): b.kutu(*sorted((x+s*.33,x+s*.345))[:1],1.42,z-.36,sorted((x+s*.33,x+s*.345))[1],1.82,z+.36,'AYNA'); b.boru((x+s*.31,.95,z+.2),(x+s*.36,1.15,z+.2),.025,.02,'mavimetal',6); tab(b,x+s*.35,1.62,z,90*s,.6,.32,'00.0 L\n000 TL','#11130f','#c9c4a0')
def benzin():
    b=Bina('benzin',768,53); y1=3.2; y0=.14; z0,z1=-13,-6; b.y=y0; b.ic=0; b.kutu(-8.05,-.7,z0-.05,8.05,y0-.02,z1+.05,'beton','xXzZ'); b.carp(-8,-.7,z0,8,y0-.21,z1)
    b.cevre(-8,z0,8,z1,y0,y1,.2,'kaplama3','IC1',k=[K(-6.8,.9,mod='metal',ad='arka',ac=.3),P(4,1.2,1.7,.6)],d=[P(-9.5,1.2,1.4,.9)],g=[P(-6.3,2.4,.6,1.9,nx=2,ny=1,kirik=True),K(-4.0,1.0,2.12,mod='cam',ad='on'),P(-1.8,2.2,.6,1.9,nx=2,ny=1),('k',4.2,3.2,0,2.7,dict(mod='garaj',esik=0,ac=.62))],b=[P(-8,1.0,1.7,.6)])
    b.ic=1; b.doseme(-7.9,z0+.1,.8,z1-.1,y0,'karo2'); b.doseme(.8,z0+.1,7.9,z1-.1,y0,'betonyer2'); b.doseme(-7.9,z0+.1,7.9,z1-.1,y1+.1,None,'tavan',.1); b.ara(.8,z0+.1,.8,z1-.1,y0,y1,'IC1','siva2',[K(-9.0,.9,mod='metal',ac=.5)]); b.ara(-7.9,-10.6,.8,-10.6,y0,y1,'IC1','siva2',[K(-2.4,.86)]); b.ara(-4.6,z0+.1,-4.6,-10.6,y0,y1,'fayans','siva2',[K(-11.4,.8,ac=.7)])
    b.koy('raf4',-6.2,-10.1,0); b.koy('raf4',-4.9,-10.1,0); b.koy('raf2',-6.9,-8.3,90); b.kutu(-1.9,y0,-9.6,.0,y0+.95,-9.0,'ahsap',ic=1,carp=True); b.kutu(-2,y0+.95,-9.7,.05,y0+1,-8.9,'cerc',ic=1); b.koy('kasa',-.9,-9.3,0,y0+1,.85,ic='para',carp=False); b.koy('tabure',-.8,-10.1,0); b.koy('kasa2',-7.3,-6.7,10); b.koy('islaktabela',-3.2,-7.4,60); b.koy('teyp',-1.6,-9.3,-10,y0+1,.8)
    for q in (('market',-6.2,y0+1.0,-10.1),('market',-4.8,y0+.52,-10.1),('market',-5.0,y0+1.47,-10.1),('market',-6.9,y0+.9,-8.3),('market',-6.9,y0+1.33,-8.6),('araba',-6.1,y0+.52,-10.1),('araba',-6.9,y0+.47,-8.1)): b.ganimet(*q)
    klozet(b,-7.0,-12.6,0,y0); lavabo(b,-5.4,-12.9,0,y0); b.koy('ofismasa',-1.0,-12.4,0,ic='ofis'); b.koy('okulsandalye',-1.1,-11.5,180); b.koy('yatak2',-3.9,-11.9,0); b.koy('sigorta',.72,-11.5,-90,y0+1.3,carp=False,ad='sigorta'); b.koy('raf',.6 if 0 else -2.2,-12.75,0); b.ganimet('ofis',-1.1,y0+.81,-12.3); b.ganimet('ilac',-5.4,y0+.88,-12.6)
    # tamirhane
    b.koy('aletdolap',1.4,-11.8,90,ic='alet'); b.koy('alettabla',2.0,-8.3,85); b.koy('masa',4.6,-12.5,0,ol=1.4); b.koy('kompresor',7.2,-11.6,-90); b.koy('raf4',7.5,-9.0,-90); b.koy('raf4',7.5,-7.8,-90); b.koy('varil',6.8,-6.9,0) if 0 else b.koy('varil3',1.4,-6.7,0); b.koy('matkap',5.4,-12.5,10,y0+.78,.8); b.koy('aletkutu',4.2,-12.5,10,y0+.78,ic='alet',carp=False); b.koy('tup2',7.3,-12.6,0)
    for i,(x,z) in enumerate(((2.0,-12.6),(2.0,-12.6),(2.65,-12.65),(2.0,-12.6))): b.koy('lastik',x,z,i*40,y0+.08+.16*(i if i<2 else i-1 if i==3 else 0),eg=[1.5708,0,0])
    for q in (('araba',7.5,y0+1.0,-9.0),('araba',7.5,y0+.52,-7.8),('araba',7.5,y0+1.47,-7.7),('alet',2.0,y0+.9,-8.3),('alet',3.8,y0+.8,-12.4),('araba',7.5,y0+.52,-9.2)): b.ganimet(*q)
    for x,z in ((-5.5,-8.2),(-1.5,-8.2),(4.4,-8),(4.4,-11),(-6,-12),(-2,-12)): floresan(b,x,y1,z,0,.8)
    b.ic=0; b.duzcati(-8,z0,8,z1,y1+.1,'asfalt',.5,.1,'kaplama3'); b.kutu(-8.15,y1-.05,z1+.08,8.15,y1+.28,z1+.14,'POMPA'); tab(b,-3.4,y1+.55,z1+.13,0,4.6,.45,'ZİRVE PETROL','#e8dfc6','#7c1d14'); tab(b,4.2,y1+.02,z1+.16,0,2.2,.3,'TAMİRHANE','#5b1510','#e8dfc6')
    # saçak
    b.kutu(-7,4.5,-1.5,7,4.95,7.5,'kaplama3',ust='asfalt',carp=True); b.kutu(-7.03,4.62,-1.53,7.03,4.82,7.53,'POMPA','xXzZ'); tab(b,0,4.72,7.56,0,2.6,.36,'ZİRVE','#7c1d14','#eee3c8')
    for x in (-5,5):
        for z in (0,6): b.kutu(x-.13,0,z-.13,x+.13,4.5,z+.13,'mavimetal','xXzZ',carp=True)
        pompa(b,x,3)
    for x in (-3.5,3.5): b.isik(x,4.3,3,1.4,'saha')
    for x,z in ((-7.2,-4.6),(7.4,-4.4)): b.koy('varil3',x,z,0,0)
    b.koy('ortuluaraba',10.8,-9.5,8,0); b.koy('hidrant',-9.6,2,0,0); b.koy('copkutu',-8.7,-6.8,0,0); b.koy('copposet',-9.0,-7.7,20,0); b.koy('lastik',9.0,-7,0,.08,eg=[1.5708,0,0]); b.koy('lastik',9.1,-7.05,30,.24,eg=[1.5708,0,0]); b.koy('tup',-6.6,-5.6,0,0); b.koy('tup',-6.2,-5.6,30,0); b.koy('tup',-6.4,-5.25,70,0); b.koy('ankesor',7.2,-5.84,0,1.2,carp=False); b.koy('bidon',1.0,-5.6,20,0,carp=False)
    b.kutu(11.7,0,11.7,11.95,7.5,11.95,'mavimetal','xXzZ',carp=True); b.kutu(10.4,5.6,11.7,13.2,7.6,11.95,'kaplama3'); tab(b,11.8,6.6,11.97,0,2.7,1.9,'ZİRVE\nPETROL','#7c1d14','#eee3c8'); tab(b,11.8,6.6,11.68,180,2.7,1.9,'ZİRVE\nPETROL','#7c1d14','#eee3c8'); b.pisir()
def hastane():
    b=Bina('hastane',1024,54); H=3.3; y1=F+H; y2=y1+.3; y3=y2+H; X0,X1,Z0,Z1=-17,17,-12,1; temel(b,X0,Z0,X1,Z1,'beton'); ka,kb=-6.7,-4.3 # koridor
    pen=lambda xs,**k:[P(x,1.3,.95,1.4,ny=2,**k) for x in xs]
    n1=[-14.6,-9.8,-5,0,5,9.8]; g1=[-14.6,-9.8,-5.2,5.2,9.8,14.6]
    b.cevre(X0,Z0,X1,Z1,F,y2,.26,'tugla2','IC1',k=pen(n1),d=[K(-5.5,1.1,2.15,mod='metal',kilit='levye',ad='yan')],g=pen([-14.6,-9.8,-5.2,9.8,14.6])+[('k',-.65,1.2,0,2.3,dict(mod='cam',ad='on',ac=.4)),('k',.65,1.2,0,2.3,dict(mod='cam',yon=-1,ters=1,ac=0)),P(5.2,2.6,.6,1.9,nx=3,ny=1,tahta=4)],b=[P(-5.5,1.2,.9,1.5)])
    b.cevre(X0,Z0,X1,Z1,y2,y3,.26,'tugla2','IC2',k=pen(n1),d=[P(-5.5,1.2)],g=pen(g1)+[P(0,2.4,.6,1.7,nx=3)],b=[P(-5.5,1.2)]); b.kutu(X0-.04,y1-.05,Z0-.04,X1+.04,y2+.12,Z1+.04,'beton','xXzZ')
    b.ic=1; mh=(12.4,-11.87,16.87,ka) # merdiven boşluğu
    dl=[(12.6,-11.6,16.6,-8.0)]
    b.doseme(X0+.13,Z0+.13,X1-.13,Z1-.13,F,'karo'); b.doseme(X0+.13,Z0+.13,X1-.13,Z1-.13,y2,'karo','tavan',.3,dl); b.doseme(X0+.13,Z0+.13,X1-.13,Z1-.13,y3+.1,None,'tavan',.1)
    def kat(y,yt,kap_k,kap_g,icm):
        ar=[-12.2,-7.4,-2.6,2.4,7.4,12.2]
        b.ara(X0+.13,ka,X1-.13,ka,y,yt,'boya','siva2',[(('k',x,.98,0,2.12,dict(mod='ic',ac=a,kilit=kl,ad=ad)) if x<12 else A(14.6,2.0,2.4)) for x,a,kl,ad in kap_k],t=.16); b.ara(X0+.13,kb,X1-.13,kb,y,yt,'siva2','boya',[(('k',x,.98,0,2.12,dict(mod='ic',ac=a,kilit=kl,ad=ad)) if ad!='lobi' else A(x,3.4,2.5)) for x,a,kl,ad in kap_g],t=.16)
        for x in ar: b.ara(x,Z0+.13,x,ka,y,yt,icm,'siva2',t=.14)
        for x in ar:
            if y<1 and x in(-2.6,2.4): 
                b.ara(x,kb,x,Z1-.13,y,yt,'boya','siva2',t=.14)
            else: b.ara(x,kb,x,Z1-.13,y,yt,'siva2',icm,t=.14)
    kat(F,y1,[(-14.6,.9,'',''),(-9.8,0,'',''),(-5,.3,'',''),(0,0,'eczane','eczane'),(5,1.2,'',''),(9.8,0,'',''),(14.6,0,'','m')],[(-14.6,0,'',''),(-9.8,.7,'',''),(-5,0,'',''),(0,0,'','lobi'),(5,.5,'',''),(9.8,0,'',''),(14.6,1,'','')],'IC1')
    kat(y2,y3,[(-14.6,0,'',''),(-9.8,1.1,'',''),(-5,0,'',''),(0,.6,'',''),(5,0,'',''),(9.8,.2,'arsiv','arsiv'),(14.6,0,'','m')],[(-14.6,.4,'',''),(-9.8,0,'',''),(-5,1.2,'',''),(0,0,'','lobi'),(5,0,'',''),(9.8,.8,'',''),(14.6,0,'','')],'IC2')
    n=9; ym=F+(y2-F)/2; b.merdiven(15.6,-8.0,F,ym,'z-',2.0,n,.28,'beton2','beton',kork=-1); b.doseme(12.5,-11.87,16.87,-10.52,ym,'beton2','beton',.2); b.merdiven(13.55,-10.52,ym,y2,'z+',2.0,n,.28,'beton2',None,kork=1); b.kutu(14.55,F,-10.5,14.65,ym,-8.0,'siva2','xXzZ',1,carp=True); b.kutu(14.56,y2+.0,-10.4,14.64,y2+1,-8.0,'cerc','xXzZY',1,carp=True); b.kutu(12.45,y2,-8.02,12.5,y2+1,-7.9,'cerc',ic=1); b.kutu(14.64,y2,-8.05,16.6,y2+1,-7.97,'cerc',ic=1,carp=True)
    def yatak(x,z,d,y): b.koy('yatak2',x,z,d,y)
    def oda(tip,x,z,yy,y): # merkez, yy: +1 kapı güneyde (kuzey oda)
        s=yy
        if tip=='hasta': 
            for dx in (-1.3,1.3): yatak(x+dx,z-s*1.3,0 if s>0 else 180,y); b.koy('komodin2',x+dx*.2+(.35 if dx>0 else -.35),z-s*2.0,0 if s>0 else 180,y,ic='ilac')
            b.koy('tekerlekli',x-1.5,z+s*1.5,b.r.uniform(0,360),y); b.ganimet('ilac',x-.6,y+.64,z-s*2.0)
        if tip=='muayene': yatak(x-1.6,z-s*1.2,0 if s>0 else 180,y); b.koy('ofismasa',x+1.2,z-s*1.9,0 if s>0 else 180,y,ic='ilac'); b.koy('okulsandalye',x+1.1,z-s*.9,180 if s>0 else 0,y); lavabo(b,x+2.15,z+s*.6,-90,y); b.koy('mikroskop',x+1.9,z-s*2.0,30,y+.79); b.ganimet('ilac',x+.9,y+.81,z-s*1.9); b.ganimet('ofis',x+1.4,y+.81,z-s*1.7)
        if tip=='ofis': b.koy('ofismasa',x+.4,z-s*1.2,0 if s>0 else 180,y,ic='ofis'); b.koy('okulsandalye',x+.4,z-s*2.1,0 if s>0 else 180,y); b.koy('kitaplik',x-2.0,z-s*.6,90,y); b.koy('raf5',x+2.05,z-s*1.4,180,y); b.koy('kitaplar',x-2.0,z-s*.6,90,y+.92); b.koy('masalamba',x+1.1,z-s*1.3,-40,y+.79,.8); b.ganimet('ofis',x+.2,y+.81,z-s*1.2); b.ganimet('ilac',x-2,y+1.3,z-s*.9)
        if tip=='depo': 
            for dx in (-1.6,-.4,.8): b.koy('raf4' if dx<0 else 'raf2',x+dx,z-s*2.2,0 if s>0 else 180,y)
            b.koy('koli',x+1.7,z+s*.4,20,y); b.koy('koli',x+1.8,z-s*.2,75,y); b.koy('koltukd',x+2.1,z-s*1.9,-70,y,eg=[-.12,0,0]); b.koy('tekerlekli',x+1.6,z-s*1.3,200,y); 
            for q in ((-1.6,1.0),(-.4,.52),(.8,.9),(-.4,1.47)): b.ganimet('ilac',x+q[0],y+q[1],z-s*2.2)
        if tip=='ameliyat': b.kutu(x-.35,y,z-.6,x+.35,y+.75,z+.6,'mavimetal','xXzZ',1); b.kutu(x-.45,y+.75,z-1,x+.45,y+.85,z+1,'keten',ic=1); b.carp(x-.4,y,z-1,x+.4,y+.85,z+1); b.boru((x,y+H,z),(x,y+2.3,z),.03,.03,'cerc',6,1); b.boru((x,y+2.3,z),(x,y+2.12,z),.1,.42,'FAY',14,1); b.koy('alettabla',x+1.6,z-s*.6,90,y,.85); b.koy('kimya',x+1.6,z-s*.6,0,y+.82,.7); b.koy('raf4',x-1.9,z-s*1.8,90,y); b.ganimet('ilac',x-1.9,y+1.0,z-s*1.8); b.ganimet('ilac',x+1.5,y+.84,z-s*.3); b.koy('tup2',x-2.0,z+s*.2,0,y)
        if tip=='tuvalet':
            for i in range(3): X=x-1.7+i*1.15; klozet(b,X,z-s*2.35,0 if s>0 else 180,y); b.kutu(X+.55,y+.1,min(z-s*2.6,z-s*1.2),X+.58,y+2,max(z-s*2.6,z-s*1.2),'yesilmetal',ic=1,carp=True)
            lavabo(b,x+2.15,z+s*.4,-90,y); lavabo(b,x+2.15,z-s*.6,-90,y)
        if tip=='lab': b.koy('masa',x,z-s*2.0,0,y,1.6); b.koy('kimya',x-.3,z-s*2.0,0,y+.89); b.koy('mikroskop',x+.8,z-s*1.95,-20,y+.89); b.koy('aygit',x+2.0,z-s*.8,-90,y+.75); b.koy('komodin',x+2.0,z-s*.8,-90,y); b.koy('raf5',x-2.05,z-s*.8,0,y); b.koy('tabure',x,z-s*1.1,0,y); b.ganimet('ilac',x+.4,y+.91,z-s*1.9)
    zk,zg=(Z0+ka)/2,(kb+Z1)/2
    for x,t in ((-14.6,'muayene'),(-9.8,'depo'),(-5,'muayene'),(0,'depo'),(5,'ameliyat'),(9.8,'tuvalet')): oda(t,x,zk,1,F)
    for x,t in ((-14.6,'ofis'),(-9.8,'muayene'),(-5,'ofis'),(5,'hasta'),(9.8,'hasta'),(14.6,'depo')): oda(t,x,zg,-1,F)
    for x,t in ((-14.6,'hasta'),(-9.8,'hasta'),(-5,'lab'),(0,'hasta'),(5,'hasta'),(9.8,'ofis')): oda(t,x,zk,1,y2)
    for x,t in ((-14.6,'hasta'),(-9.8,'ameliyat'),(-5,'hasta'),(5,'ofis'),(9.8,'hasta'),(14.6,'tuvalet')): oda(t,x,zg,-1,y2)
    # lobi
    b.kutu(-2.3,F,-2.6,-.4,F+1.05,-2.0,'ahsap',ic=1,carp=True); b.kutu(-2.35,F+1.05,-2.7,-.32,F+1.1,-1.92,'cerc',ic=1); b.koy('okulsandalye',-1.4,-3.3,0,F); b.koy('dizustu',-1.1,-2.3,180,F+1.1,.8); b.koy('plsandalye',1.9,-.6,-90,F); b.koy('plsandalye',1.9,-1.3,-85,F); b.koy('tekerlekli',.6,-2.6,130,F); b.koy('saat',2.32 if 0 else 0,kb-.09 if 0 else -4.38,180,F+2.55,1.2,carp=False) if 0 else None; b.koy('plsandalye',-1.6,-1.0,0,y2); b.koy('plsandalye',-.8,-1.0,8,y2); b.koy('kanepe2',1.2,.35,180,y2); b.ganimet('ofis',-1.8,F+1.12,-2.3); b.koy('sedir' if 0 else 'yatak2',-11.8 if 0 else -12.6,-4.9 if 0 else -5.0,90,F); b.koy('tekerlekli',7.6,-5.8,70,F); b.koy('copposet',11.2,-4.8,0,F); b.koy('yatak2',3.0,-6.1,95,y2); b.koy('yangin',-2.9,-4.6,180,F); b.koy('yangin',7.9,-4.6,180,y2); b.koy('sigorta',16.8,-3.9 if 0 else -5.0,-90,F+1.2,carp=False,ad='sigorta')
    for y,yt in ((F,y1),(y2,y3)):
        for x in (-14,-7,0,7,14): floresan(b,x,yt,-5.5,0,1.0)
        for x in (-14.6,-9.8,-5,0,5,9.8): floresan(b,x,yt,zk,0,.7)
        for x in (-14.6,-9.8,-5,0,5,9.8,14.6): floresan(b,x,yt,zg,0,.7)
    b.isik(14.6,y3-.3,-9,.9)
    for x,t,y in ((-14.6,'RÖNTGEN',F),(-9.8,'MALZEME',F),(-5,'POLİKLİNİK',F),(0,'ECZANE',F),(5,'AMELİYATHANE',F),(9.8,'WC',F),(-14.6,'KOĞUŞ 1',y2),(-9.8,'KOĞUŞ 2',y2),(-5,'LABORATUVAR',y2),(0,'KOĞUŞ 3',y2),(5,'KOĞUŞ 4',y2),(9.8,'ARŞİV',y2)): tab(b,x+.95,y+1.7,ka+.09,0,.72,.2,t,'#d8d6c8','#28382f')
    b.ic=0; b.duzcati(X0,Z0,X1,Z1,y3+.1,'asfalt',.7,.05,'beton'); tab(b,0,y3+.62,Z1+.08,0,10,.7,'KARA SIRT DEVLET HASTANESİ','#c9c5b4','#5a1a14'); b.kutu(-3,3.1,Z1,3,3.3,5.2,'beton',ust='asfalt',carp=True); 
    for x in (-2.7,2.7): b.kutu(x-.15,0,4.7,x+.15,3.1,5.0,'beton','xXzZ',carp=True)
    b.kutu(-3.2,-.4,Z1,3.2,F-.03,4.2,'beton2',carp=True); basamak(b,0,4.2,6.4,2); tab(b,0,3.2,5.22,0,1.6,.3,'ACİL','#7a1712','#f1eee2'); b.koy('trafo2',-12,1.9,0,0); b.koy('jenerator',14.5,2.0,0,0,ad='jen'); b.koy('hidrant',-7,4,0,0); b.koy('sokaklamba',-8,9,0,0); b.koy('sokaklamba',8,9,0,0); b.koy('ortuluaraba',11,7.5,75,0); b.koy('copposet',5.2,1.7,0,0); b.koy('copkutu',4.4,1.8,0,0); b.koy('tekerlekli',4.0,7.5,210,0); b.koy('bariyer',-13,10,10,0); b.kutu(17.1,-.4,-6.1,18.2,F-.03,-4.9,'beton2',carp=True); b.pisir(72)
def kulube(v):
    b=Bina(f'kulube{v}',512,60+v); w,d=3.6,3.0; y1=2.7; temel(b,-w,-d,w,d,'tas'); b.y=F; pc=[P(-1.6,1.0,.95,.95,per=.1)]
    ax=dict(k=[P(1.2,.9,1,.9)] if v!=3 else [],d=[P(.4,1.0,.95,.95,tahta=3 if v==4 else 0)],g=[P(-1.9,1.0,.95,.95,perde=.4 if v<3 else 0),K(.8,.95,mod='dis',ad='on',kilit='tahta' if v==4 else '')],b=[P(-.8,.8,1.05,.8)] if v!=2 else [])
    b.cevre(-w,-d,w,d,F,y1,.2,None,'tahta',**ax)
    # tomruk dış yüz
    r=.125; ny=int((y1-F)/(2*r*.92))+1
    ac={'k':(ax['k'],-d,1),'g':(ax['g'],d,1),'b':(ax['b'],-w,0),'d':(ax['d'],w,0)}
    for k,(L,c,yt) in ac.items():
        for i in range(ny):
            y=F+r*.6+i*2*r*.92+(0 if yt else r*.9); a0,a1=(-w-.32,w+.32) if yt else (-d-.32,d+.32); H=sorted((q[1]-q[2]/2-.1,q[1]+q[2]/2+.1) for q in L if F+q[3]-.1<y+r*.5 and y-r*.5<F+q[3]+q[4]+.1); u=a0
            for h in H+[(a1,a1)]:
                if h[0]-u>.05: o=c*(1-.02*0)-(.02 if c>0 else -.02); p0,p1=((u,y,o),(h[0],y,o)) if yt else ((o,y,u),(o,y,h[0])); rr=r*b.r.uniform(.93,1.07); b.boru(p0,p1,rr,rr,'kabuk2' if v==4 else 'kaba',7,0)
                u=h[1]
    b.ic=1; b.doseme(-w+.1,-d+.1,w-.1,d-.1,F,'tahta'); b.doseme(-w+.1,-d+.1,w-.1,d-.1,y1+.05,None,'kaba',.05)
    for z in (-1.6,0,1.6): b.kutu(-w+.1,y1-.16,z-.07,w-.1,y1,z+.07,'kaba',ic=1)
    soba(b,2.6,-2.1,y1) if v!=2 else soba(b,-2.9,-2.2,y1); b.koy('yatak2',-2.8 if v!=2 else 2.9,-1.8,0); b.koy('masa2',-1.9 if v!=2 else -1.4,2.3,180); b.koy('sandalye2',-1.8,1.6,20); b.koy('sandik',-2.0 if v!=2 else 1.6,-.3,90,ic='kulube'); b.koy('raf',.6 if v!=2 else .3,-2.75,0); b.koy('dolap',3.1,1.6 if v!=2 else 1.9,-90,ic='mutfak'); b.koy('ahsapfener',-2.1,2.4,10,F+.53); 
    for q in (('kulube',-1.6,F+.55,2.3),('kulube',.6 if v!=2 else .3,F+.62,-2.75),('kulube',.6 if v!=2 else .3,F+1.18,-2.75),('mutfak',3.1,F+1.2,1.5),('av',.5 if v!=2 else .2,F+1.75,-2.75)): b.ganimet(*q)
    if v==1: b.koy('masa',2.4,2.55,180,ol=.8) if 0 else None; b.koy('koltuk',1.4,-1.0,-60); hali(b,-.6,-1.2,1.8,.8); b.koy('durbun',-1.2,2.3,30,F+.53); b.koy('kitaplar',.6,-2.75,0,F+.33,.8)
    if v==2: b.koy('canyelek',3.4,-.2,-90,F+1.0,eg=[0,0,0],carp=False); b.koy('simit',3.42,.6 if 0 else -.9,-90,F+1.5,carp=False); b.koy('kova',-3.0,-.8,0); b.koy('cizme',1.9,2.6,180); b.koy('sallanan',.4,-1.2,30)
    if v==3: b.koy('boga',.8 if 0 else .6,-2.6,0,F+1.9); b.koy('balta2',2.0,-2.7,0,F,eg=[-.15,0,0]); b.koy('sallanan',1.0,-.8,-40); hali(b,-1,-1.4,1.6,.6)
    if v==4: b.koy('teypcalar',-1.6,2.3,20,F+.53); b.koy('projektor',-2.4,2.3,150,F+.53,.8) if 0 else None; b.koy('koli',2.9,-.4,10); b.koy('koli',2.8,.2,40)
    b.ic=0; b.besik(-w,-d,w,d,y1+.05,1.5,.6,'CATI','kaba' if v!=4 else 'kabuk2','x',kal=.12); baca(b,(2.4 if v!=2 else -3.1),-2.3,(2.8 if v!=2 else -2.7),-1.9,y1+.5,5.0,'tas'); sundurma(b,-w,d,w,d+1.7,h=2.1,kork=[(-w+.1,-.0),(1.6,w-.1)]); basamak(b,.8,d+1.7,1.2); b.koy('odun',-2.4,3.35,85,F,1.5); b.koy('odun',-2.5,3.45,95,F+.13,1.5); b.koy('odun',-2.3,3.4,80,F+.26,1.4); b.koy('kutuk1',5.4,2.6,0,-.05,.8,ad='kutuk'); b.koy('atesyeri',5.2,6.4,0,0); b.koy('kova',2.9,3.4,0,F); b.koy('varil',-4.4,-2,0,0) if v==4 else b.koy('kasa2',-4.2,1.2,20,0); b.pisir()
def kule():
    b=Bina('kule',512,70); w,d=2.8,2.4; cz=-3.0; y1=2.9; temel(b,-w,cz-d,w,cz+d,'beton'); b.y=F
    b.cevre(-w,cz-d,w,cz+d,F,y1,.18,'oluklu','siva2',k=[],d=[P(cz+.2,1.0,1.1,.9,tahta=0)],g=[P(-1.3,1.2,1,.95),K(1.0,.92,mod='metal',kilit='kule',ad='on')],b=[]); b.ic=1; b.doseme(-w+.1,cz-d+.1,w-.1,cz+d-.1,F,'betonyer2'); b.doseme(-w+.1,cz-d+.1,w-.1,cz+d-.1,y1+.1,None,'tavan',.1)
    b.koy('masa',-1.6,cz-1.9,0,ol=1.4); b.koy('telsizbuyuk',-1.7,cz-1.85,0,F+.78); b.koy('okulsandalye',-1.6,cz-.9,180); b.koy('raf4',2.4,cz-1.2,-90); b.koy('aygit',-.75,cz-1.9,-10,F+.78,.9); b.koy('sigorta',-2.7,cz+.6,90,F+1.2,carp=False,ad='sigorta'); b.koy('trafo',.9,cz-2.0,0); b.O.append(dict(t='telsiz',p=[-1.7,F+1.1,cz-1.85])); b.ganimet('pil',2.4,F+1.0,cz-1.2); b.ganimet('alet',2.4,F+.52,cz-1.3); floresan(b,0,y1,cz,0,.8)
    b.ic=0; b.duzcati(-w,cz-d,w,cz+d,y1+.1,'oluklu',.12,.15,'oluklu'); b.koy('jenerator',-3.9,cz+.4,90,0,ad='jen'); b.koy('bidon2',-4.0,cz+1.4,20,0,carp=False)
    # kafes kule
    X,Z=4.6,4.4; hh=38; a0,a1=1.5,.35; kos=((-1,-1),(1,-1),(1,1),(-1,1)); r=lambda y:a0+(a1-a0)*y/hh; n=14
    for sx,sz in kos: b.boru((X+sx*a0,-.5,Z+sz*a0),(X+sx*a1,hh,Z+sz*a1),.07,.045,'pasboya',6,0,bol=6); b.kutu(X+sx*a0-.3,-.6,Z+sz*a0-.3,X+sx*a0+.3,.25,Z+sz*a0+.3,'beton',carp=True); b.carp(X+sx*a0-.1,0,Z+sz*a0-.1,X+sx*a0+.1,4,Z+sz*a0+.1)
    ys=[hh*(1-(1-i/n)**1.25) for i in range(n+1)]
    for i in range(n):
        for k in range(4): (ax,az),(bx,bz)=kos[k],kos[(k+1)%4]; y,yy=ys[i],ys[i+1]; b.boru((X+ax*r(y),y,Z+az*r(y)),(X+bx*r(yy),yy,Z+bz*r(yy)),.025,.025,'pasboya',4,0,False); b.boru((X+bx*r(y),y,Z+bz*r(y)),(X+ax*r(yy),yy,Z+az*r(yy)),.025,.025,'pasboya',4,0,False); b.boru((X+ax*r(yy),yy,Z+az*r(yy)),(X+bx*r(yy),yy,Z+bz*r(yy)),.025,.025,'pasboya',4,0,False)
    b.boru((X,hh,Z),(X,hh+6,Z),.04,.015,'pasboya',6,0)
    for y,rr in ((30,.9),(34,.6)): b.boru((X+.5,y,Z+.5),(X+1.0,y,Z+1.0),rr*.3,rr,'kaplama3',16,0,False); b.boru((X+1.0,y,Z+1.0),(X+.5,y,Z+.5),rr,rr*.3,'kaplama3',16,0,False)
    for i in range(24): b.boru((X-a0*.7,.4+i*.35,Z+a0+.05-i*.012),(X-a0*.3,.4+i*.35,Z+a0+.05-i*.012),.012,.012,'pas',4,0,False)
    b.koy('cit',-6,7.5,0,0); b.koy('cit',-5,7.5,0,0); b.koy('cit',-4,7.5,0,0); b.koy('citdirek',-3.4,7.5,0,0); b.koy('kaya5',-7,-6,30,0); tab(b,1.0,F+2.35,cz+d+.1,0,.9,.22,'VERİCİ 7','#1c2320','#d8d2bd'); b.kutu(.4,-.3,cz+d,1.6,F-.03,cz+d+1,'beton2',carp=True); b.pisir()
def kontrol():
    b=Bina('kontrol',512,71); X,Z=0,6.2; y0=.18; b.y=y0; b.ic=0; b.kutu(X-1.75,-.5,Z-1.55,X+1.75,y0-.01,Z+1.55,'beton',carp=True); b.cevre(X-1.6,Z-1.4,X+1.6,Z+1.4,y0,2.75,.14,'yesilmetal','siva2',k=[P(X,1.8,1.0,1.1,nx=2,ny=1)],d=[P(Z,1.4,1.0,1.1,nx=1,ny=1)],g=[K(X+.7,.88,mod='metal',ad='on',ac=.5)],b=[P(Z,1.4,1.0,1.1,nx=1,ny=1,kirik=True)])
    b.ic=1; b.doseme(X-1.5,Z-1.3,X+1.5,Z+1.3,y0,'betonyer'); b.doseme(X-1.5,Z-1.3,X+1.5,Z+1.3,2.85,None,'tavan',.1); b.kutu(X-1.5,y0+.8,Z-1.3,X+1.5,y0+.85,Z-.8,'ahsap',ic=1,carp=True); b.koy('okulsandalye',X-.3,Z-.3,200); b.koy('telsizbuyuk',X-.8,Z-1.05,0,y0+.85,.8) ; b.ganimet('karakol',X+.5,y0+.86,Z-1.0); b.ganimet('mermi',X+.9,y0+.86,Z-1.05); b.koy('mermikutu',X+1.2,Z-1.0,30,y0+.85); floresan(b,X,2.75,Z,0,.7,1)
    b.ic=0; b.duzcati(X-1.6,Z-1.4,X+1.6,Z+1.4,2.8,'oluklu',.1,.35,'yesilmetal'); tab(b,X,2.98,Z-1.78,180,2.6,.28,'KONTROL NOKTASI 3','#20281d','#ddd6bc')
    b.kutu(X-2.3,0,4.35,X-1.9,1.1,4.75,'yesilmetal',carp=True); b.O.append(dict(t='bariyer',p=[-2.1,1.05,4.55],L=9.2)); b.kutu(X-2.25,0,-5.0,X-1.95,1.0,-4.7,'yesilmetal',carp=True)
    for x,z,d in ((-6,-6.6,10),(-7.8,-6.4,-8),(-6.5,7.5,5),(6.2,-6.8,15),(7.8,-6.5,0)): b.koy('bariyer',x,z,d,0)
    for i in range(9): b.koy('cit',3.2,-6.5-i*.93,90,0); b.koy('cit',3.2,9.0+i*.93,90,0)
    for i in range(5): b.koy('citdirek',3.2,-6.05-i*1.86,0,0); b.koy('citdirek',3.2,8.55+i*1.86,0,0)
    b.koy('askersandik',-4.5,8.4,20,0,ic='silah'); b.koy('askersandik2',-6.0,9.2,-30,0,ic='mermi'); b.koy('varil3',-3.2,8.8,0,0); b.koy('varil3',-2.6,8.5,0,0); b.koy('jenerator',2.4,6.0,90,0,ad='jen'); b.koy('bidon2',2.5,7.1,0,0,carp=False); b.koy('sokaklamba',-3.4,5.2,0,0)
    # çadır
    a,c,zz=-9.5,-4.8,11.5
    for s in (1,-1):
        q=((a,1.5,zz+s*2.2),(c,1.5,zz+s*2.2),(c,2.7,zz),(a,2.7,zz)); q2=((a,0,zz+s*2.35),(c,0,zz+s*2.35),(c,1.5,zz+s*2.2),(a,1.5,zz+s*2.2))
        for t in (q,q2): t=t if s>0 else (t[1],t[0],t[3],t[2]); b.dort(*t,'CADIR',0); b.dort(t[1],t[0],t[3],t[2],'CADIR',1)
    b.dort((a,0,zz-2.35),(a,0,zz+2.35),(a,1.5,zz+2.2),(a,1.5,zz-2.2),'CADIR',0); b.dort((a+.01,0,zz+2.35),(a+.01,0,zz-2.35),(a+.01,1.5,zz-2.2),(a+.01,1.5,zz+2.2),'CADIR',1); b.dort((a,1.5,zz-2.2),(a,1.5,zz+2.2),(a,2.7,zz),(a,2.7,zz),'CADIR',0); b.dort((a+.01,1.5,zz+2.2),(a+.01,1.5,zz-2.2),(a+.01,2.7,zz),(a+.01,2.7,zz),'CADIR',1); b.carp(a-.05,0,zz-2.3,a+.05,2,zz+2.3); b.carp(a,0,zz-2.35,c,1.8,zz-2.2); b.carp(a,0,zz+2.2,c,1.8,zz+2.35)
    b.koy('yatak2',-8.6,10.2,90,0,.95); b.koy('yatak2',-8.6,12.8,90,0,.95); b.koy('masa2',-6.0,10.0,0,0); b.koy('sandik2',-6.2,12.9,90,0,ic='kulube'); b.koy('gazlamba',-6.0,10.0,0,.53); b.ganimet('mutfak',-5.7,.55,10.0); b.ganimet('ilac',-6.3,.55,10.0); b.pisir()
def okulpark():
    b=Bina('okulpark',256,72); b.ic=0; m='pasboya'
    for x in (-5,-2): # salıncak
        for z in (-1,1): b.boru((x,0,z*1.1-3),(x,2.5,-3),.045,.045,m,6)
        b.carp(x-.05,0,-4,x+.05,2.4,-2)
    b.boru((-5,2.5,-3),(-2,2.5,-3),.05,.05,m,6); 
    for i,x in enumerate((-4.2,-2.8)): 
        o=.5 if i else 0; 
        for d in (-.22,.22): b.boru((x+d,2.5,-3),(x+d,.55,-3+o),.008,.008,'pas',4)
        b.kutu(x-.26,.5,-3.12+o,x+.26,.54,-2.88+o,'kaba')
    for x in (2.6,3.4): b.boru((x,0,-3.8),(x,2.2,-3.8),.04,.04,m,6)
    for i in range(7): b.boru((2.6,.3+i*.3,-3.8),(3.4,.3+i*.3,-3.8),.018,.018,'pas',5)
    b.kutu(2.6,2.15,-3.8,3.4,2.2,-2.9,'sactaban',carp=True); n=8; P0=[];U0=[]
    for i in range(n+1): t=i/n; z=-2.9+t*3.6; y=2.2*(1-t)**1.25+.25*(1 if t>.0 else 1)*min(1,t*3); P0.append([(2.7,y,z),(3.3,y,z)]); U0.append([(0,t*4),(.6,t*4)])
    b.yama([[p[0] for p in P0],[p[1] for p in P0]],[[u[0] for u in U0],[u[1] for u in U0]],'mavimetal',0); b.yama([[p[1] for p in P0],[p[0] for p in P0]],[[u[1] for u in U0],[u[0] for u in U0]],'mavimetal',0); b.carp(2.6,0,-3,3.4,1.2,-.6)
    b.boru((0,0,3),(0,.6,3),.09,.09,m,8); b.boru((0,.6,3),(0,.68,3),1.3,1.3,'kaba',18); b.carp(-1,0,2,1,.66,4)
    for k in range(4): a=k*math.pi/2+.4; b.boru((1.1*math.cos(a),.68,3+1.1*math.sin(a)),(1.1*math.cos(a),1.4,3+1.1*math.sin(a)),.02,.02,m,5); b.boru((1.1*math.cos(a),1.4,3+1.1*math.sin(a)),(0,1.4,3),.02,.02,m,5)
    b.koy('piknik',-4.5,3.4,15,0); b.koy('ordek',-4.3,3.3,40,.76); b.koy('sokaklamba',5.5,4,0,0); b.koy('lastik',4.6,.6,0,-.25); b.koy('hidrant',6.6,-2,0,0); b.pisir(64)
if __name__=='__main__':
    for a in sys.argv[1:]: n,*v=a.split(':'); globals()[n](*map(int,v))
