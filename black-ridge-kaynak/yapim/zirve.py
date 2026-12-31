"""Black Ridge • 1984 dağ arama ekibi ve kasaba seti.
blender -b -t 2 -noaudio --factory-startup -P yapim/zirve.py
Boyutlar metre, oyun eksenleri +Y yukarı, +Z ileri. Her hareketli parça tek ağ.
"""
import bpy,bmesh,struct,json,math,random
from mathutils import Vector as V, Matrix, Euler
from math import sin,cos,pi,sqrt
from pathlib import Path
from functools import lru_cache

out=Path(__file__).resolve().parents[2]/'black-ridge'/'canli'/'zirve.bin'
rng=random.Random(312)
S={}
def part(key,origin=(0,0,0)):
 global verts,faces,pivot
 verts,faces=S.setdefault(key,([],[]));pivot=V(origin)
# Yüz rengi sRGB, çelik oranı ve ışık kanalı UV'de. Tüm yüzeylerde kenar pahı.
iron=('414344',.64);dark=('25272a',.53);rubber=('181b1c',.05);black=('0e1111',0)
alu=('afa997',.7);galv=('807c71',.54);rust=('814524',.23);oxide=('57352b',.23)
red=('923126',.23);ochre=('e19934',.24);paint=('305952',.27);bone=('bbad88',.06)
khaki=('6c6748',0);tan=('9f7648',.04);leather=('71432d',0);cloth=('393f36',0)
chalk=('d8c395',0);light=('ffe6b2',0,.06);tail=('ff3621',.08,.34);dial=('92ffcc',0,.8)
indicator=('ff842e',0,.64);phosphor=('71c9cb',.12,.12)
def color(c,k=1):
 base,metal,*glow=c
 return (*[int(min(255,j*k)) for j in bytes.fromhex(base)],metal,glow[0] if glow else 0.)
def pt(p,n,c):
 verts.append((V(p)-pivot,V(n),c));return len(verts)-1
def triangle(a,b,c):
 faces.append((a,b,c))
def quad(a,b,c,d):
 triangle(a,b,c);triangle(a,c,d)
@lru_cache(None)
def cube(w,h,d,b,seg):
 bm=bmesh.new()
 bmesh.ops.create_cube(bm,size=1)
 for v in bm.verts:v.co.x*=w;v.co.y*=h;v.co.z*=d
 if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(b,min(w,h,d)*.475),segments=seg,affect='EDGES',profile=.5)
 bm.normal_update()
 geom=[([v.co.copy() for v in f.verts],f.normal.copy()) for f in bm.faces]
 bm.free();return geom
def box(c,p,size,b=0,rot=(0,0,0),seg=1):
 P=V(p);M=Euler(rot).to_matrix() if not isinstance(rot,Matrix) else rot
 rgb=color(c,rng.uniform(.918,1.03))
 for ring,n in cube(*size,b,seg):
  normal=M@n;ii=[pt(P+M@v,normal,rgb) for v in ring]
  for j in range(1,len(ii)-1):triangle(ii[0],ii[j],ii[j+1])
def pipe(c,path,r,n=8,caps=True):
 P=list(map(V,path));R=[r]*len(P) if isinstance(r,(int,float)) else r
 prev=None;rgb=color(c,rng.uniform(.93,1.04))
 for i,p in enumerate(P):
  before=P[max(0,i-1)];after=P[min(len(P)-1,i+1)]
  tangent=((p-before).normalized()+(after-p).normalized()).normalized()
  if prev is None or abs(prev.dot(tangent))>.99:prev=V((1,0,0)) if abs(tangent.x)<.92 else V((0,1,0))
  B=tangent.cross(prev).normalized();A=B.cross(tangent);prev=A
  ring=[];slope=(R[max(0,i-1)]-R[min(len(P)-1,i+1)])/max(.0001,(after-before).length)
  for j in range(n):
   a=2*pi*j/n;rad=A*cos(a)+B*sin(a)
   ring.append(pt(p+rad*R[i],(rad+tangent*slope).normalized(),rgb))
  if i:
   for j in range(n):quad(last[j-1],last[j],ring[j],ring[j-1])
  if caps and i in (0,len(P)-1):
   cap=[pt(verts[v][0]+pivot,tangent*(1 if i else -1),rgb) for v in ring]
   if not i:cap.reverse()
   for j in range(1,n-1):triangle(cap[0],cap[j],cap[j+1])
  last=ring
def rod(c,p,q,r,n=8):pipe(c,[p,q],r,n)
def disk(c,p,r,d,axis=(0,0,1),n=16):
 h=V(axis).normalized()*(d/2);rod(c,V(p)-h,V(p)+h,r,n)
def ring(c,p,r,wire,axis=(0,0,1),n=24,sides=6):
 N=V(axis).normalized();U=N.orthogonal().normalized();B=N.cross(U)
 path=[V(p)+(U*cos(i*2*pi/n)+B*sin(i*2*pi/n))*r for i in range(n+1)]
 pipe(c,path,wire,sides,False)
def frame(c,p,w,h,z,th,b=.0015):
 x,y,_=p
 for j in [-1,1]:
  box(c,(x+j*(w-th)*.5,y,z),(th,h,th),b)
  box(c,(x,y+j*(h-th)*.5,z),(w-2*th,th,th),b)
def bolt(p,r=.01,axis=(0,0,1)):
 disk(dark,p,r*1.33,r*.47,axis,10);disk(alu,p,r,r,axis,6)
def strut(c,p,q,w,d):
 M=(V(q)-V(p)).to_track_quat('Z','Y').to_matrix()
 box(c,(V(p)+V(q))*.5,(w,d,(V(q)-V(p)).length),min(w,d)*.09,M)
def loop(c,x,y,z,w,h,r=.012):
 pipe(c,[(x-w/2,y,z),(x-w/2,y+h*.78,z),(x-w/2+.024,y+h,z),(x+w/2-.024,y+h,z),(x+w/2,y+h*.78,z),(x+w/2,y,z)],r)
def trunk(x,y,z,w,h,d,c):
 box(c,(x,y,z),(w,h,d),.022,seg=2)
 box(iron,(x,y+h*.24,z),(w+.012,.023,d+.012),.005)
 for i in [-1,1]:
  for j in [-1,1]:
   box(galv,(x+i*(w/2-.035),y-h*.36,z+j*(d/2-.03)),(.082,.068,.076),.008)
  box(dark,(x+i*w*.295,y+h*.18,z-d/2-.01),(.075,.109,.022),.004)
  box(alu,(x+i*w*.295,y+h*.19,z-d/2-.023),(.051,.071,.014),.004)
  box(rubber,(x+i*w*.316,y+h*.502,z),(.037,.014,d+.02))
  for j in [-1,1]:box(rubber,(x+i*w*.316,y,z+j*(d/2+.003)),(.037,h,.014))
 loop(dark,x,y+.025,z-d/2-.032,w*.28,.048,.011)
def expedition():
 part('rack')
 for i in [-1,1]:
  x=i*.678
  for z in [-.04,-.62,-1.26,-1.84]:
   box(dark,(x,1.763,z),(.115,.088,.122),.01)
   bolt((x+i*.059,1.767,z),.016,(1,0,0))
   rod(iron,(x,1.806,z),(x,1.957,z),.013)
  for y in [1.806,1.952]:
   pipe(iron,[(0,y,.085),(i*.603,y,.085),(x,y,.009),(x,y,-1.835),(i*.606,y,-1.93),(0,y,-1.93)],.021,9)
  for z in [-.2,-.77,-1.48]:
   pipe(galv,[(x,1.93,z),(x,1.834,z-.105)],.009)
 for j in range(9):box(iron,(0,1.806,-.111-j*.211),(1.33,.026,.053),.004)
 # İki takviyeli araştırma sandığı, branda rulosu ve gergi kayışları.
 trunk(-.286,1.988,-1.45,.61,.318,.713,khaki)
 trunk(.339,1.966,-1.485,.482,.263,.63,red)
 pipe(cloth,[(-.595,1.981,-.817),(-.552,1.981,-.817),(-.37,1.989,-.814),(-.18,1.977,-.81),(.13,1.988,-.81),(.486,1.98,-.814),(.55,1.98,-.817)],[.098,.156,.166,.153,.149,.164,.107],16)
 for x in [-.36,.31]:
  ring(tan,(x,1.98,-.815),.158,.021,(1,0,0))
  box(galv,(x,2.146,-.818),(.058,.014,.063),.003)
 for z in [-1.68,-1.245]:
  pipe(tan,[(-.67,1.91,z),(-.58,2.158,z),(-.48,2.18,z),(.046,2.172,z),(.532,2.11,z),(.66,1.893,z)],.013,6)
 # Koruma kafesli tavan farları
 for i in [-3,-1,1,3]:
  x=i*.154
  disk(dark,(x,1.935,.086),.113,.103,n=20)
  disk(iron,(x,1.935,.134),.102,.022,n=20)
  disk(chalk,(x,1.935,.149),.086,.012,n=20)
  ring(alu,(x,1.935,.156),.093,.009)
  for j in range(-2,3):
   half=sqrt(.085**2-(j*.031)**2)
   box(iron,(x+j*.031,1.935,.164),(.007,half*2,.006))
  box(rubber,(x,1.935,.169),(.18,.021,.008))
 # Katlanabilir anten arkaya doğru eğik
 disk(rubber,(.65,1.957,-1.806),.042,.07,(0,1,0))
 pipe(iron,[(.65,1.96,-1.806),(.669,2.158,-1.829),(.684,2.508,-1.872),(.682,2.86,-1.926)],[.014,.007,.005,.003],6)
 for j in range(6):disk(galv,(.66,2+j*.013,-1.812-j*.001),.016,.006,(0,1,0),8)
 disk(red,(.682,2.868,-1.926),.009,.025,(0,1,0),8)
def rear():
 part('bagaj',(0,1.7,-2.0))
 # gerçek dişli, çelik göbekli dış yedek lastik
 x=.178;y=1.039
 disk(iron,(x,y,-2.118),.194,.093)
 disk(rubber,(x,y,-2.244),.33,.172,n=40)
 ring(rubber,(x,y,-2.331),.269,.049,n=40,sides=10)
 for r in [.205,.224,.305,.319]:ring(dark,(x,y,-2.356),r,.004,n=36)
 for j in range(34):
  a=j*pi/17
  for side in [-1,1]:
   b=a+side*.023
   box(rubber,(x+.335*sin(b),y+.335*cos(b),-2.245+.046*side),(.046,.03,.103),.003,(0,.23*side,-b))
 disk(galv,(x,y,-2.344),.204,.025,n=40)
 ring(alu,(x,y,-2.36),.192,.009,n=36)
 disk(iron,(x,y,-2.358),.154,.009,n=32)
 disk(dark,(x,y,-2.371),.096,.044,n=28)
 for j in range(8):
  a=j*pi/4
  disk(black,(x+.128*sin(a),y+.128*cos(a),-2.365),.024,.009,n=9)
  if j%2==0:bolt((x+.075*sin(a),y+.075*cos(a),-2.398),.012)
 disk(alu,(x,y,-2.406),.048,.027,n=8)
 # Kilitli metal yakıt kutusu
 x=-.443
 box(red,(x,.964,-2.187),(.32,.491,.172),.029,seg=2)
 for j in [-1,1]:
  strut(red,(x-.131,.967-j*.18,-2.273),(x+.131,.967+j*.18,-2.273),.024,.021)
  box(iron,(x+.164*j,.965,-2.18),(.019,.468,.184),.004)
  box(dark,(x,.965+.155*j,-2.283),(.367,.034,.018),.004)
 loop(red,x+.037,1.19,-2.187,.17,.078)
 disk(iron,(x-.105,1.216,-2.181),.044,.04,(0,1,0))
 box(ochre,(x,.991,-2.284),(.105,.089,.008),.002,(0,0,.785))
 box(black,(x,.991,-2.29),(.016,.068,.004))
 for z in [-2.095,-2.113]:box(iron,(0,.693,z),(.47,.143,.019),.006)
 box(chalk,(0,.688,-2.124),(.448,.106,.008),.003)
 for j in [-1,1]:
  box(iron,(j*.492,1.106,-2.095),(.116,.032,.023),.004)
  bolt((j*.482,1.106,-2.114),.007)
  pipe(iron,[(j*.59,.782,-2.118),(j*.605,1.134,-2.14),(j*.591,1.60,-2.053)],.008)
def outside():
 part('govde')
 for j in [-1,1]:
  # Çelik tampon, kaydırmaz basamaklar ve çamur paçalıkları
  x=j*.858
  pipe(dark,[(j*.758,.37,-.88),(x,.348,-.761),(x,.348,.718),(j*.763,.371,.834)],.045,10)
  box(iron,(x,.396,-.019),(.157,.025,1.463),.008)
  for k in range(20):box(galv,(x,.411,-.666+k*.068),(.122,.009,.011),0,(0,j*.208,0))
  for z in [1.28,-1.32]:
   box(rubber,(j*.757,.287,z-.417),(.228,.322,.024),.005,(.1,0,0))
   for b in [-1,1]:bolt((j*.762+b*.068,.4,z-.424),.012)
   f=[(x,.449,z-.457),(x,.721,z-.407),(x,.867,z-.279),(x,.887,z+.229),(x,.767,z+.379),(x,.499,z+.453)]
   pipe(dark,f,.047,9)
   for _,y,a in f[1:-1]:bolt((j*.904,y,a),.013,(1,0,0))
  # Arka lambaların bölmeli çerçeveleri, pabuçlar ve çekme halkaları
  frame(dark,(j*.752,.899,0),.176,.378,-2.094,.014)
  for y in [.823,.929,1.017]:box(iron,(j*.752,y,-2.109),(.162,.008,.01))
  for z in [-2.246,2.216]:
   box(iron,(j*.551,.493,z),(.129,.195,.075),.013)
   bolt((j*.55,.536,z*1.011),.021)
   ring(red,(j*.55,.379,z*1.009),.065,.015)
  # Tampon köşelerine kadar uzanan çift borulu far kafesi
  pipe(iron,[(.42*j,.985,2.151),(.74*j,.987,2.109),(.81*j,.938,2.111),(.82*j,.696,2.139),(.77*j,.638,2.15),(.434*j,.65,2.18)],.018)
  for y in [.74,.805,.87,.935]:rod(dark,(.474*j,y,2.111),(.811*j,y,2.09),.006,6)
  ring(alu,(j*.62,.86,2.047),.117,.011)
  for z in [-1.935,-.51]:
   box(iron,(x,.972,z),(.056,.114,.037),.006)
  for offset in range(2):
   box(ochre if offset else bone,(x,.938+offset*.052,-1.305),(.017,.052 if not offset else .022,1.429))
 # Ağır vinç ve kılavuz makaraları
 disk(iron,(0,.592,2.213),.066,.446,(1,0,0))
 for j in range(18):disk(galv,(-.166+j*.019,.592,2.213),.069,.012,(1,0,0),12)
 for j in [-1,1]:
  box(dark,(j*.227,.601,2.211),(.062,.16,.124),.012)
  disk(alu,(j*.159,.58,2.3),.019,.124,(0,1,0),10)
 for y in [.554,.612]:disk(alu,(0,y,2.297),.018,.302,(1,0,0))
 pipe(dark,[(.05,.59,2.292),(.036,.482,2.323),(.103,.395,2.31)],.009)
 ring(red,(.143,.399,2.315),.052,.012)
 for j in range(11):box(iron,((j-5)*.072,.833,2.041),(.014,.25,.026),.004)
 box(ochre,(0,.837,2.063),(.088,.088,.018),.004,(0,0,pi/4))
 for j in [-1,1]:
  part('kapiSol' if j>0 else 'kapiSag',(j*.85,.75,.9))
  for offset in range(2):
   box(ochre if offset else bone,(j*.861,.938+offset*.052,.118),(.018,.052 if not offset else .022,1.399))
  for z in [-.491,.681]:
   for y in [.615,.909]:
    box(iron,(j*.871,y,z),(.042,.068,.113),.008)
    for k in [-1,1]:bolt((j*.894,y,z+k*.032),.009,(1,0,0))
  # Orman idaresinin çam armalı kapı rozeti
  disk(ochre,(j*.882,.772,.155),.147,.014,(1,0,0),28)
  disk(paint,(j*.89,.772,.155),.132,.013,(1,0,0),28)
  for level in range(3):
   for side in [-1,1]:
    rod(chalk,(j*.9,.856-level*.041,.155),(j*.9,.795-level*.044,.155+side*(.051+level*.014)),.011)
  rod(chalk,(j*.90,.692,.155),(j*.90,.856,.155),.011)
def cockpit():
 part('kabin')
 # Ahşap kaplama, çapraz dikişler, havalandırmalar ve anahtar paneli
 box(leather,(-.283,1.011,.535),(.954,.162,.053),.014,seg=2)
 for y in [.938,1.078]:
  box(galv,(-.283,y,.502),(.931,.005,.009))
 for i in range(5):
  box(oxide,(-.412,.953+i*.026,.508),(.404,.001,.002))
 for x in [-.68,-.213,.652]:
  box(black,(x,1.012,.493),(.123,.096,.039),.009)
  frame(galv,(x,1.012,0),.122,.095,.473,.005)
  for j in range(-3,4):
   box(iron,(x,1.012+j*.011,.47),(.109,.004,.014),0,(-.21,0,0))
  box(alu,(x+.022,1.012,.461),(.015,.015,.012),.002)
 # FM alıcısı, iki tırtıklı düğme ve kaset mekanizması
 box(dark,(-.012,1.004,.49),(.262,.132,.053),.008)
 frame(galv,(-.012,1.004,0),.257,.118,.462,.006)
 box(black,(-.012,1.029,.458),(.143,.042,.01),.004)
 for j in range(-14,15):
  box(dial,(j*.00447-.012,1.034,.4515),(.001,.014 if j%5==0 else .006,.002))
 box(indicator,(-.034,1.028,.45),(.002,.033,.002))
 for x in [-.108,.084]:
  disk(alu,(x,1.011,.447),.022,.028,n=20)
  disk(rubber,(x,1.011,.43),.019,.014,n=16)
  for j in range(12):
   a=j*math.pi/6
   box(iron,(x+.019*cos(a),1.011+.019*sin(a),.436),(.003,.003,.019))
  box(chalk,(x+.003,1.024,.422),(.002,.008,.003))
 for j in range(-3,4):
  box(red if j==3 else iron,(j*.019-.012,.975,.451),(.015,.014,.017),.001)
  box(light,(j*.019-.012,.975,.442),(.007,.002,.001))
 box(black,(0,.904,.405),(.234,.066,.08),.006)
 box(galv,(0,.902,.363),(.183,.016,.006),.002)
 box(rubber,(0,.902,.358),(.177,.009,.003))
 for j in range(-2,3):
  disk(iron,(j*.042,.808,.378),.017,.041)
  disk(ochre if j==0 else galv,(j*.042,.808,.355),.014,.007)
  box(black,(j*.042,.811,.348),(.005,.016,.011),.001)
 # Analog hız ve devir kadranlarında çevre çıtası ve gösterge camı contası
 axis=(0,.2955,-.9553)
 for x in [.302,.438]:
  ring(iron,(x,1.052,.493),.061,.004,axis,n=36)
  ring(alu,(x,1.052,.491),.058,.0019,axis,n=36)
 for j in [-1,1]:
  for i in [-1,1]:bolt((.37+.17*i,1.052+.063*j,.491+.019*j),.004)
 for j in range(29):
  box(khaki,(.37+(j-14)*.013,1.1357,.501),(.009,.002,.002))
 # Ön cam buz çözücü kanalları
 for x in [.367,-.341]:
  for i in range(-12,13):box(black,(x+.017*i,1.104,.739),(.009,.006,.044),.001,(.135,0,.21))
 # Hava kanalı üstünde lastik tabanlı pusula
 x=-.105
 disk(rubber,(x,1.113,.682),.073,.031,(0,1,0))
 disk(iron,(x,1.157,.682),.058,.081,(0,1,0))
 disk(black,(x,1.159,.644),.05,.045)
 ring(alu,(x,1.159,.621),.05,.005)
 for j in range(24):
  a=pi*j/12
  box(dial if j%3==0 else chalk,(x+.041*sin(a),1.159+.041*cos(a),.619),(.002,.011 if j%3==0 else .005,.002),0,(0,0,-a))
 rod(tail,(x,1.159,.615),(x-.017,1.183,.615),[.006,.001])
 rod(chalk,(x,1.159,.615),(x+.017,1.135,.615),[.006,.001])
 # Telsizin spiral kablosu, kauçuk gövde, bas-konuş düğmesi
 box(rubber,(-.135,.862,.367),(.062,.119,.053),.01,(0,0,.15),2)
 for j in range(7):box(iron,(-.14,.865+j*.006,.338),(.039,.003,.009))
 box(ochre,(-.168,.862,.36),(.009,.023,.017),.002)
 pipe(black,[(-.13+.03*j/119+sin(j*1.1)*.006,.805-.134*sin(pi*j/119),.353+.048*j/119+cos(j*1.1)*.006) for j in range(120)],.0025,5)
 # Sürücü güneşliğinde yol fişi ve klips
 box(khaki,(.355,1.625,.19),(.268,.031,.033),.004)
 box(bone,(.364,1.62,.182),(.118,.068,.004),.001,(.38,0,-.13))
 box(red,(.32,1.61,.175),(.018,.019,.004),.001)
 # Aynada asılı duran dağ geçidi madalyonu
 pipe(leather,[(.057,1.558,.341),(.048,1.514,.344),(.029,1.448,.348),(.016,1.517,.345),(.04,1.56,.344)],.0015,5)
 disk(tan,(.029,1.425,.35),.026,.004,n=8)
 disk(paint,(.029,1.425,.346),.022,.003,n=8)
 for j in [-1,1]:rod(chalk,(.029,1.437,.342),(.029+j*.013,1.42,.342),.002)
 part('direksiyon',(.37,1.01,.4))
 # Deri kaplı direksiyon, çelik kollar ve dikiş izi
 C=V((.37,1.01,.4));N=V((0,.42,-.907)).normalized();A=V((1,0,0));B=N.cross(A)
 ring(leather,C,.192,.016,N,56,10)
 ring(tan,C+N*.012,.182,.00145,N,48,5)
 for i in range(48):
  a=i*pi/24;rad=A*cos(a)+B*sin(a)
  rod(tan,C+rad*.18+N*.012,C+rad*.187+N*.016,.001,4)
 for a in [.15,pi-.15,-pi*.5]:
  u=A*cos(a)+B*sin(a)
  v=N.cross(u)
  pipe(iron,[C+N*.004+u*.041,C+N*.009+u*.099,C+N*.006+u*.181],[.019,.016,.011],10)
  for j in range(3):disk(black,C+N*.026+u*(.08+j*.032),.008-j*.001,.002,N,10)
 disk(dark,C+N*.015,.056,.04,N,28);ring(alu,C+N*.037,.049,.002,N)
 disk(leather,C+N*.037,.041,.005,N,24);disk(ochre,C+N*.041,.022,.003,N,6)
 for j in range(6):bolt(C+N*.041+(A*cos(j*pi/3)+B*sin(j*pi/3))*.035,.003,N)
def motor():
 part('motor')
 # Sıralı altı silindir, emiş toplayıcısı ve finli hava filtresi
 for j in range(6):
  z=1.195+j*.094
  pipe(galv,[(.153,.934,z),(.231,.944,z),(.282,.903,z),(.312,.746,z),(.351,.71,z)],[.035,.035,.029,.028,.022])
  disk(iron,(-.194,.936,z),.023,.068,(0,1,0),10)
  pipe(red,[(-.194,.963,z),(-.226,.985,z),(-.329,.928,z-.035),(-.355,.92,1.218+j*.022)],.007,6)
  bolt((.151,.978,z),.009,(0,1,0))
 for j in range(7):disk(alu if j%2==0 else rubber,(0,.977+j*.01,1.3),.161,.01,(0,1,0),26)
 disk(dark,(0,1.043,1.3),.16,.013,(0,1,0),30)
 ring(rust,(0,1.05,1.3),.138,.006,(0,1,0))
 bolt((0,1.058,1.3),.017,(0,1,0))
 for j in range(8):box(galv,(0,.99,1.493+.021*j),(.241,.009,.009))
 pipe(rubber,[(-.382,.914,1.71),(-.403,.957,1.65),(-.392,.982,1.413),(-.278,1.011,1.24),(-.133,1.017,1.28)],.032)
 for j in range(12):disk(iron,(-.397,.971,1.458+j*.014),.036,.006,n=9)
 for j in range(30):box(galv,((j-14.5)*.038,.968,1.827),(.013,.013,.07))
 disk(red,(.403,.964,1.842),.04,.017,(0,1,0))
 pipe(oxide,[(.435,.765,1.218),(.488,.923,1.267),(.52,.917,1.725),(.45,.761,1.8)],.014)
 part('kaput',(0,1.10,.86))
 for j in [-1,1]:
  for k in range(7):
   z=1.008+k*.034
   box(iron,(.545*j,1.106-k*.0021,z),(.241,.017,.013),.004,(.062,0,0))
  box(ochre,(.664*j,1.068,1.831),(.054,.015,.099),.004)
  bolt((.664*j,1.084,1.831),.013,(0,1,0))
  pipe(dark,[(.66*j,1.023,.97),(.56*j,1.005,1.343),(.62*j,.941,1.94)],.022)
  rod(iron,(0,1.042,.961),(.605*j,.946,1.916),.014)
def save():
 buf=bytearray();views=[];acc=[];nodes=[];meshes=[]
 def attribute(items,fmt,kind,component,**extra):
  while len(buf)%4:buf.append(0)
  start=len(buf)
  for row in items:buf.extend(struct.pack('<'+fmt,*row))
  views.append(dict(buffer=0,byteOffset=start,byteLength=len(buf)-start))
  acc.append(dict(bufferView=len(views)-1,componentType=component,count=len(items),type=kind,**extra));return len(acc)-1
 for name,(vs,fs) in S.items():
  P=[tuple(v[0]) for v in vs]
  lower=list(map(min,zip(*P)));upper=list(map(max,zip(*P)))
  idx=attribute([(i,) for f in fs for i in f],'H' if len(vs)<65536 else 'I','SCALAR',5123 if len(vs)<65536 else 5125)
  attrs=dict(POSITION=attribute(P,'3f','VEC3',5126,min=lower,max=upper),NORMAL=attribute([v[1] for v in vs],'3f','VEC3',5126),
   COLOR_0=attribute([(*v[2][:3],255) for v in vs],'4B','VEC4',5121,normalized=True),
   TEXCOORD_0=attribute([(round(v[2][3]*65535),round(v[2][4]*65535)) for v in vs],'2H','VEC2',5123,normalized=True))
  nodes.append(dict(mesh=len(meshes),name=name));meshes.append(dict(name=name,primitives=[dict(attributes=attrs,indices=idx)]))
 while len(buf)%4:buf.append(0)
 meta=json.dumps(dict(asset=dict(version='2.0',generator='Black Ridge • Zirve / Blender BMesh'),scene=0,scenes=[dict(nodes=list(range(len(nodes))))],nodes=nodes,meshes=meshes,buffers=[dict(byteLength=len(buf))],bufferViews=views,accessors=acc),separators=(',',':')).encode()
 meta+=b' '*((-len(meta))%4)
 out.write_bytes(gzip.compress(struct.pack('<4s4I',b'glTF',2,28+len(meta)+len(buf),len(meta),0x4e4f534a)+meta+struct.pack('<2I',len(buf),0x004e4942)+buf,compresslevel=9,mtime=0))
 print('ZIRVE',len(nodes),'nodes',sum(len(f) for v,f in S.values()),'triangles',out.stat().st_size,'bytes')
if __name__=='__main__':
 expedition();rear();outside();cockpit();motor()
 exec((Path(__file__).with_name("saha.py")).read_text())
 karakter();yanki();fauna()
 exec((Path(__file__).with_name("kasaba.py")).read_text())
 kasaba()
 save()
