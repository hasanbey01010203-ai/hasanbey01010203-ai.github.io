"""Kara Sırt • dış cephe parçaları. Tabelalar ve camlar mevcut bina verisinden okunur."""
import gzip
brass=('9d7744',.56)
enamel=('b7392b',.32)
white=('e0cea4',.19)
rib=('484f4b',.52)
pine=('6b4534',.02)
def lamba(x,y,z):
 # Dış duvar, dirsekli boru, emaye şapka ve kafes
 box(dark,(x,y,z+.02),(.116,.232,.081),.009)
 pipe(iron,[(x,y,z+.04),(x,y+.086,z+.18),(x,y+.088,z+.257),(x,y,z+.286)],.023,6)
 Z=z+.286
 pipe(rib,[(x,y+.03,Z),(x,y-.022,Z),(x,y-.088,Z)],[.04,.084,.168],10)
 disk(light,(x,y-.16,Z),.066,.134,(0,1,0),8)
 for d in [-1,1]:box(dark,(x+d*.072,y-.166,Z),(.014,.163,.019))
 disk(iron,(x,y-.24,Z),.087,.022,(0,1,0),8)
def plaka(a):
 for sign in a['O']:
  if sign['t']!='tabela' or abs(sign['r'])>.05 or sign['w']<.85:continue
  x,y,z=sign['p'];w=sign['w'];h=sign['h']
  if y<0:continue
  frame(rib,(x,y,0),w+.086,h+.086,z+.012,.042,0)
  for d in [-1,1]:
   box(brass,(x,y+d*(h*.5+.011),z+.037),(w,.015,.015))
   if w>3: lamba(x+d*.31*w,y+h*.47,z-.047)
def ventilator(x,y,z):
 box(rib,(x,y+.32,z),(1.78,1.08,1.48),.046)
 box(galv,(x,y+.87,z),(1.88,.07,1.57),.013)
 box(black,(x,y+.38,z+.756),(1.55,.77,.04))
 for i in range(8):box(iron,(x,y+.038+.095*i,z+.792),(1.56,.056,.107),0,(-.39,0,0))
 pipe(galv,[(x+.87,y+.43,z),(x+1.46,y+.43,z),(x+1.68,y+.22,z),(x+1.68,y-.34,z)],.24,10)
 for v in (1,1.41):disk(iron,(x+v,y+.43,z),.27,.064,(1,0,0),10)
def anten(x,y,z,h):
 rod(rib,(x,y-.4,z),(x,y+h,z),[.062,.022],7)
 rod(iron,(x-.95,y+h-.18,z),(x+.95,y+h-.18,z),.025,6)
 for j in range(-3,4):
  L=.47-j*.076
  rod(galv,(x+j*.28,y+h-.16,z-L),(x+j*.28,y+h-.16,z+L),.017,5)
 pipe(rubber,[(x+.47,y+h-.16,z),(x+.25,y+h-.65,z+.13),(x,y+h-1,z),(x,y,z),(x-.75,y-.3,z)],.014,5)
def pompa_donat(x,z):
 # Dökme kaide ve çift taraflı mekanik sayaç
 for y,W,D,H,c in ((.21,.67, .94,.103,dark),(.33,.64,.881,.047,galv),(1.298,.66,.936,.068,alu),(1.37,.71,.96,.031,red),(1.894,.73,.97,.077,enamel),(1.946,.677,.92,.033,white)):
  box(c,(x,y,z),(W,H,D),.014)
 box(white,(x,1.985,z),(.21,.092,.29),.021)
 for R,c,D in ((.236,red,.128),(.214,white,.149),(.16,enamel,.168)):
  disk(c,(x,2.215,z),R,D,(1,0,0),18)
 for d in [-1,1]:
  X=x+d*.356
  box(chalk,(x+d*.086,2.198,z),(.015,.038,.214),0,(.582,0,0))
  box(chalk,(x+d*.086,2.198,z+.08),(.015,.038,.147),0,(-.72,0,0))
  for u in [-1,1]:box(alu,(X,1.638,z+u*.349),(.03,.432,.023))
  box(red,(x+d*.307,.79,z),(.031,.81,.728),.008)
  for j in range(6):box(dark,(x+d*.326,.47+.047*j,z),(.018,.023,.45))
  for c,R,T in [(brass,.132,.036),(white,.102,.047),(red,.059,.055)]:
   disk(c,(x+d*.329,.98,z),R,T,(1,0,0),12)
  for j in [-1,0,1]:disk(rubber,(X,1.409,z+.089*j),.023,.033,(1,0,0),7)
  # Hortum, askı, kabza, dökme tabanca, tetiğin koruması
  def ptz(t,y,k=0):return (x+d*k,y,z+d*t)
  pipe(rubber,[ptz(.424,1.826),ptz(.574,1.806),ptz(.809,1.658),ptz(.934,1.29),ptz(.911,.66),ptz(.808,.414),ptz(.698,.364),ptz(.59,.442),ptz(.558,.65),ptz(.638,1.058)],.031,8)
  for t,y in [(.506,1.82),(.64,1.05)]:disk(alu,ptz(t,y),.046,.094,(0,int(y<1.5),int(y>1.5)),8)
  box(dark,ptz(.491,1.29),(.203,.323,.125),.018)
  rod(alu,ptz(.412,1.515),ptz(.666,1.343),.036,8)
  box(iron,ptz(.629,1.334),(.133,.128,.162),.019)
  box(ochre,ptz(.664,1.2),(.091,.275,.083),.012,(.17*d,0,0))
  pipe(alu,[ptz(.658,1.1),ptz(.562,1.14),ptz(.56,1.283),ptz(.662,1.324)],.015,6)
  loop(ochre,x,.158,z+d*1.14,.713,.695,.045)
def istasyon():
 for d in [-1,1]:
  x=d*5;pompa_donat(x,3)
  for z in [0,6]:
   for i in range(7):box(black if i%2==0 else ochre,(x,.09+i*.151,z),(.306,.151,.306))
   box(rib,(x,.074,z),(.55,.155,.55),.02)
   for v in [-1,1]:strut(rib,(x,3.41,z),(x+v*.941,4.492,z),.11,.11)
   box(galv,(x,4.387,z),(.46,.24,.46))
   if d<0:continue
   for a in [4.044,4.44]:box(iron,(0,a,z),(13.81,.083,.077))
   for j in range(24):
    X=-6.9+j*.575
    box(rib,(X+.2875,4.242,z),(.699,.044,.046),0,(0,0,.602*(-1)**j))
  box(iron,(x,4.423,3),(.12,.15,8.94))
  box(rib,(3.5*d,4.428,3),(.418,.152,1.63),.025)
  for h in [-1,1]:rod(light,(3.5*d+h*.082,4.334,2.284),(3.5*d+h*.082,4.334,3.716),.041,8)
  for y in (4.538,4.904):
   box(white,(7.04*d,y,3),(.052,.067,9.15))
   box(white,(0,y,3+d*4.54),(14.11,.067,.052))
  for v in range(3):box(enamel,(x+v*.223*d,4.726,7.548),(.111,.27,.035),0,(0,0,-.47*d))
 ventilator(-5.03,3.711,-8.592)
def konut(ad,a):
 door=max(a['D'],key=lambda d:d['p'][2])
 X,y,Z=door['p'];Z+=.091
 x=X-door['w']*.5
 # Pervaz, sayaç ve dökme lamba; kilit ve kapı kanadının hareket alanı serbest
 lamba(x+.782,2.27,Z)
 box(pine,(x,2.471,Z),(1.274,.074,.127),.009)
 X=x+.836
 box(rib,(X,1.513,Z+.055),(.2,.318,.122),.012)
 disk(iron,(X,1.546,Z+.127),.087,.065,n=10)
 disk(bone,(X,1.546,Z+.161),.062,.009,n=10)
 box(black,(X,1.542,Z+.169),(.052,.012,.012),0,(0,0,.47))
 pipe(oxide,[(X,1.645,Z+.051),(X,1.956,Z+.051),(X-.042,2.19,Z+.055)],.017,6)
 pipe(rubber,[(X,1.385,Z+.041),(X,1.113,Z+.059),(X+.054,.848,Z+.012),(X,.22,Z+.054)],.019,5)
 mat=[paint,pine,oxide,('506171',.03)][int(ad[-1])-1]
 # Cephede birbirine değen cam bölmelerini birleştir, her pencereye tek denizlik.
 groups={}
 for q in a['C']:
  if any(abs(v[2]-Z+.091)>.04 for v in q):continue
  for v in q:groups.setdefault(round(v[0],3),[]).append(v[1])
 for k,X0 in enumerate(sorted(groups)[::3]):
  span=sorted(groups)[k*3:k*3+3]
  if len(span)!=3 or span[-1]-X0>1.92:continue
  X1=span[-1];W=X1-X0;L=min(groups[X0]);H=max(groups[X0])-L
  if W<.6 or H>1.95 or H<.5:continue
  box(mat,((X0+X1)*.5,L-.087,Z+.043),(W+.318,.09,.29))
  for d,xx in [(-1,X0),(1,X1)]:
   if abs(xx-x)<.99:continue
   for i in range(3):
    xx1=xx+d*(.124+i*.1)
    box(mat,(xx1,L+H*.5,Z+.036),(.098,H+.085,.067))
   for v in (.18,.82):box(dark,(xx+d*.227,L+H*v,Z+.083),(.33,.043,.027))
 if ad in ('evA1','evA2','evB2','evC1','kulube4'):
  # Gönder çatının içine kadar ulaşır
  anten(.25,a['kut'][4]-.749,.46,rng.uniform(1.85,2.671))
def kapilar():
 for d in [-1,1]:
  x=d*1.442
  box(iron,(x,1.519,.039),(.203,3.035,.16))
  box(ochre,(x,1.177,.124),(.162,2.296,.018))
  for j in range(9):box(rubber,(x,.154+.254*j,.139),(.225,.11,.018),0,(0,0,.54*d))
  for i in range(2):
   X=d*(2.216+.315*i);T=4.359+.25*i
   pipe(oxide if i else galv,[(X,-.072,.217),(X,T-.33,.217),(X-d*.08,T-.102,.217),(X-d*.286,T,.217),(0,T,.217)],.105 if i else .071,9)
   for h in (.34,1.137,2.753,3.681):
    disk(brass,(X,h,.217),.126,.067,(0,1,0),8)
    box(dark,(X,h,.077),(.29,.108,.196))
  disk(iron,(d*2.531,1.658,.389),.108,.228,n=10)
  ring(enamel,(d*2.531,1.658,.534),.21,.022,n=14,sides=5)
  for a in (0,pi/3,2*pi/3):box(red,(d*2.531,1.658,.53),(.428,.034,.033),0,(0,0,a))
 box(iron,(0,3.089,.055),(3.044,.147,.173))
def kasaba():
 for p in sorted((out.parent.parent/'bina').glob('*.bin')):
  ad=p.stem
  if ad=='okulpark':continue
  raw=gzip.decompress(p.read_bytes())
  a=json.loads(raw[4:4+int.from_bytes(raw[:4],'little')])
  part(ad);plaka(a)
  if ad.startswith(('ev','kulube')):konut(ad,a)
  elif ad=='benzin':istasyon()
  elif ad=='dukkan':
   ventilator(2.56,3.52,1.46)
   # Çökük saçak; ön oluk ve dikmelerde paslı çelik kelepçeler
   box(rib,(-.7,2.815,6.607),(12.851,.128,.111))
   for i in range(33):
    x=-7+i*.39
    box(oxide if i%6 else galv,(x,3.112,5.85),(.027,.034,1.581),0,(.3218,0,0))
   for i,x in enumerate((-7,-2.8,1.4,5.6)):
    for d in [-1,1]:
     if (not i and d<0) or (i==3 and d>0):continue
     strut(pine,(x,2.181,6.485),(x+.673*d,2.811,6.485),.093,.083)
    for h in (.477,2.186):box(iron,(x,h,6.5),(.161,.106,.161))
   pipe(rubber,[(x,2.799-.226*sin((x+7)*pi/4.2)**2,6.686) for x in [-7+i*.525 for i in range(25)]],.018,5)
  elif ad=='hastane':
   for d in [-1,1]:
    ventilator(d*9,7.42,-3)
    x=d*2.7
    box(red,(x,1.048,4.85),(.32,1.848,.324))
    for h in (1.494,1.712):box(bone,(x,h,4.85),(.334,.077,.337))
    box(iron,(x,3.445,4.82),(.286,.321,.286))
    disk(tail,(x,3.743,4.82),.108,.271,(0,1,0),10)
   for y in (3.079,3.32):box(red,(0,y,5.215),(6,.066,.061))
   # Tıbbi yönlendirme, çatıdaki ışıklı kasada kalp ritmi
   x=-7.25
   for u in [-1,1]:box(rib,(x+u*.66,7.862,.694),(.119,1.57,.161))
   box(iron,(x,8.594,.855),(2.056,1.266,.204),.052)
   pipe(('ff7142',.06,.108),[(x+X,8.59+Y,1.003) for X,Y in [(-.862,0),(-.523,0),(-.357,.156),(-.184,-.135),(.046,.462),(.203,-.391),(.388,.089),(.491,0),(.848,0)]],.038,6)
  elif ad=='karakol':
   anten(-3.6,3.43,.3,3.68)
   ventilator(1.74,3.42,-.7)
  elif ad=='kontrol':
   anten(-1.35,2.917,5.522,2.487)
   frame(iron,(0,2.98,0),2.71,.391,4.398,.052,0)
   for x in (-1.496,1.496):
    box(iron,(x,3.128,4.951),(.258,.25,.268))
    disk(indicator,(x,3.372,4.951),.1,.246,(0,1,0),9)
  elif ad in ('tesis','siginakA'):kapilar()
