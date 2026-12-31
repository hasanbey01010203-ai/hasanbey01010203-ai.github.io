# Sanat seti: iskeletlerin bind pozunda, her parçanın pivotu kendi kemiğidir.
def karakter():
 part('oyuncu_gogus',(0,1.158,-.025))
 # Saha telsizi, harita cebi, kapitone taşıma askıları ve bel kayışı
 for d in [-1,1]:
  P=[(.126*d,1.15,.117),(.128*d,1.275,.162),(.135*d,1.402,.148),(.133*d,1.47,.057),(.138*d,1.455,-.053),(.121*d,1.36,-.152)]
  pipe(cloth,P,.027)
  pipe(tan,[(x+.014*d,y,z+.017) for x,y,z in P],.003)
  box(iron,(.126*d,1.252,.181),(.072,.045,.022),.005)
  box(galv,(.126*d,1.252,.193),(.04,.026,.006),.002)
 box(rubber,(.121,1.366,.178),(.074,.108,.052),.008)
 for j in range(6):box(iron,(.121,1.359+j*.009,.205),(.056,.004,.004))
 rod(black,(.137,1.404,.169),(.169,1.552,.134),[.006,.003])
 disk(ochre,(.118,1.335,.207),.009,.005)
 box(khaki,(-.091,1.354,.166),(.116,.11,.041),.012,seg=2)
 box(tan,(-.091,1.389,.19),(.119,.033,.009),.003)
 bolt((-.091,1.379,.194),.005)
 part('oyuncu_bel',(0,1.026,-.026))
 for d in [-1,1]:
  box(leather,(d*.178,1.037,.057),(.077,.148,.138),.017,seg=2)
  box(tan,(d*.214,1.068,.057),(.018,.065,.137),.007)
  disk(alu,(d*.226,1.046,.056),.011,.006,(1,0,0))
 # Manşetler ve kolluk üzerine oturan 24 saat çerçeveli sefer saati
 for d,ad in [(1,'Sol'),(-1,'Sag')]:
  origin=V((d*.421,1.144,.113))
  part('oyuncu_bur'+ad,origin)
  D=V((.066*d,-.063,.094)).normalized()
  N=V((.65*d,.76,.05));X=D.cross(N).normalized();N=X.cross(D)
  C=origin+D*.082
  disk(cloth,C,.056,.055,D,18)
  for j in [-1,1]:
   ring(tan,C+D*(.021*j),.055,.002,D,n=18,sides=5)
  if d==1:
   disk(leather,C,.057,.027,D,20)
   for j in range(6):
    r=-2.39+j*.255
    disk(black,C+(X*sin(r)+N*cos(r))*.0578,.0025,.001,X*sin(r)+N*cos(r),7)
   disk(iron,C+N*.055,.031,.017,N,26)
   disk(black,C+N*.064,.027,.004,N,28)
   ring(galv,C+N*.066,.027,.0028,N,n=26)
   for j in range(12):
    a=j*pi/6;U=X*sin(a)+D*cos(a)
    rod(dial if not j%3 else light,C+U*.019+N*.067,C+U*.023+N*.067,.0012,5)
   for a,r,m in [(.91,.013,dial),(-1.15,.019,bone),(2.43,.021,tail)]:
    rod(m,C+N*.068,C+N*.069+(X*sin(a)+D*cos(a))*r,.0011,5)
   disk(alu,C+N*.07,.0027,.002,N,7)
  else:
   disk(leather,C,.058,.019,D)
   for i in [-1,0,1]:disk(alu,C+N*.056+X*.011*i,.003,.005,N,6)
def yanki():
 # İki kanatlı, kırık porselen rezonans maskesi. Dikişin arkasında karanlık bir yarık.
 part('yanki_bas')
 ceramic=('babbb0',.21);soot=('272422',.25);hazel=('735240',.26);glint=('ff9740',.01,.36)
 for q in [-1,1]:
  side=[]
  for i,(y,w,z) in enumerate([(-.091,.023,.092),(-.068,.056,.12),(-.016,.081,.131),(.025,.087,.124),(.061,.082,.116),(.106,.068,.09),(.138,.041,.041)]):
   row=[]
   for j in range(10):
    u=j/9;a=.045+1.471*u;f=(.002+.003*sin(i*1.833))*(1-u)
    x=q*(f+sin(a)*w);v=y+(.014 if j==0 and i in(3,5) and q>0 else 0)
    normal=V((q*sin(a),.26*(i-2.7),cos(a))).normalized()
    row.append(pt((x,v,.005+z*cos(a)),normal,color(ceramic if i>0 else hazel,.94-.31*u+rng.random()*.065)))
   if side:
    for j in range(9):
     corners=[side[-1][j],side[-1][j+1],row[j+1],row[j]]
     quad(*corners[::q])
   side.append(row)
  line=[verts[row[0]][0] for row in side]
  pipe(soot,line,.003,5)
  for i in (2,3,5):
   p=line[i];pipe(soot,[p,p+V((.012*q,-.009,-.001)),p+V((.014*q,-.016,-.002)),p+V((.032*q,-.025,-.007))],[.0018,.0013,.0009,.0003],5)
  for z,r,m in [(.01,.055,soot),(.008,.041,hazel),(.01,.034,iron),(.011,.022,black)]:
   disk(m,(q*(.093+.062-r),.012,z),r,.021,(1,0,0),16)
  ring(rust,(q*.128,.012,.01),.028,.005,(1,0,0),18)
  for i in range(4):rod(iron,(q*.138,-.003+i*.009,-.007),(q*.138,-.003+i*.009,.028),.002)
  # Kırılmış radyo alıcıları ve kıvrılan ince örgü teller
  pipe(iron,[(q*.111,.042,.005),(q*.127,.099,-.018),(q*.156,.132,-.056),(q*.187,.178,-.09),(q*.168,.247 if q>0 else .197,-.116)],[.014,.011,.008,.006,.002],8)
  for i in range(4):
   t=i*.016
   pipe(soot if i%2 else hazel,[(q*.103,.011,-.014),(q*(.127+t),.087,-.053),(q*(.124+t),.125+i*.014,-.093),(q*.078,.096,-.132),(q*.04,.042,-.141)],[.005,.006,.005,.003,.0015],6)
  for j in range(4):
   pipe(soot,[(q*.068,-.008,-.034),(q*(.082+j*.01),-.094,-.082),(q*(.088+j*.015),-.131,-.105),(q*(.07+j*.021),-.207-j*.031,-.128)],[.005,.004,.003,.0005],5)
 pipe(black,[(0,-.08,.096),(0,-.016,.127),(0,.028,.122),(0,.075,.104),(0,.127,.06)],.009)
 pipe(glint,[(.001,-.027,.136),(0,.015,.132),(.001,.049,.124)],[.0005,.0024,.0007],6)
 part('yanki_gogus')
 for d in [-1,1]:
  for j in range(5):
   a=.07+j*.046
   pipe(soot if j%2 else oxide,[(0,.308-a,-.065),(.105*d,.34-a,-.079),(.17*d,.352-a,.009),(.132*d,.304-a,.134),(.045*d,.276-a,.167)],[.015,.011,.01,.007,.004],7)
  for j in range(4):
   pipe(iron,[(.06*d,.31-j*.036,-.071),(.124*d,.375-j*.038,-.168),(.171*d,.365-j*.03,-.198),(.195*d,.358-j*.037,-.243)],[.015,.01,.007,.0008],6)
 box(soot,(0,.177,.176),(.082,.147,.039),.017)
 for i in range(6):box(hazel,(0,.135+i*.016,.198),(.067,.007,.009))
 disk(glint,(0,.233,.198),.008,.006)
def fauna():
 # Kurt sırtı boyunca katmanlı yele, kulak içleri, burun ve çene.
 part('kurt_bas')
 fur=[('4e4535',0),('5e594f',0),('827762',0),('544f49',0)]
 for d in [-1,1]:
  for i in range(22):
   y=rng.uniform(-.048,.078);x=d*rng.uniform(.038,.077)
   pipe(rng.choice(fur),[(x,y,.042),(x*1.23,y-.02,-.031),(x*1.48,y-rng.uniform(.039,.11),-.096)],[.018,.019,.0003],5)
  pipe(fur[0],[(.045*d,.047,.071),(.068*d,.092,.01),(.089*d,.184,-.047)],[.039,.042,.0009],8)
  pipe(('38251d',0),[(.063*d,.088,.043),(.088*d,.162,-.027)],[.022,.002],6)
  rod(bone,(.029*d,-.019,.201),(.03*d,-.047,.20),[.006,.0007],6)
  disk(black,(.013*d,-.003,.264),.007,.005)
 disk(rubber,(0,-.001,.25),.027,.027,n=12)
 part('geyik_bas')
 horn=('816144',.07)
 for d in [-1,1]:
  # Ana gövde ve geriye dönen dallar, uçlara doğru incelir
  P=[(.051,.061,0),(.092,.136,-.046),(.149,.186,-.096),(.244,.269,-.126),(.347,.331,-.089),(.414,.416,.036),(.412,.523,.137),(.361,.573,.216)]
  pipe(horn,[(d*x,y,z) for x,y,z in P],[.033,.028,.025,.023,.019,.015,.01,.0012],9)
  for j in range(2,7):
   x,y,z=P[j]
   t=.107+(.11 if j==4 else .042)*rng.random()
   pipe(('a48764',.01),[(d*x,y,z),(d*(x-.021),y+.061,z+.024),(d*(x-.066),y+t,z+.081),(d*(x-.097),y+t+.084,z+.106)],[.017,.014,.009,.0008],7)
  ring(horn,(d*.057,.077,-.011),.031,.006,(d*.4,.7,-.53),12)
  for i in range(8):
   a=rng.uniform(.048,.107)
   rod(('624332',0),(.049*d,.044,.011),(.122*d,.095+a,-.143),[.011,.0004],5)
 disk(black,(0,-.047,.274),.029,.022,n=14)
