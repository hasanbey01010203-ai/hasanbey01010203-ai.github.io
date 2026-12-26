import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import bpy
OUT='/tmp/varlik.glb'
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def cv(p): p=np.asarray(p); return np.stack([p[...,0],-p[...,2],p[...,1]],-1)
def meta(els, mat, res=.012, fn=None, uvs=1):
    """els: [(p0,p1,r0,r1)] kapsüller -> tek pürüzsüz et"""
    mb=bpy.data.metaballs.new('m'); mb.resolution=res; mb.render_resolution=res; mb.threshold=.6; o=bpy.data.objects.new('m',mb); sc.collection.objects.link(o)
    for p0,p1,r0,r1 in els:
        p0,p1=np.array(p0,float),np.array(p1,float); n=max(1,int(np.linalg.norm(p1-p0)/(min(r0,r1)*.45)))
        for i in range(n+1): t=i/n; e=mb.elements.new(); e.co=cv(p0+(p1-p0)*t).tolist(); e.radius=(r0+(r1-r0)*t)*1.55
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); V=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); V=np.stack([V[:,0],V[:,2],-V[:,1]],1); F=[tuple(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o)
    if fn: V=np.array([fn(v) for v in V])
    raw(V,F,mat,85,uvs=uvs)
def hand(s=1,k=1.0,mat='ten',uzun=1.0,spread=.12,curl=.25,res=.006):
    """bilek orijinde, parmaklar -y yönünde; avuç +z"""
    E=[((0,.02,0),(0,-.03,0),.021*k,.022*k),((-.018*k,-.05*k,0),(.018*k,-.05*k,0),.022*k,.022*k),((-.024*k,-.085*k,0),(.024*k,-.085*k,0),.016*k,.016*k)]
    for i,(x,l) in enumerate(((-.03,.85),(-.01,1),(.011,.95),(.031,.75))):
        a=(x/.03)*spread; p=np.array([x*k,-.09*k,0.]); L=l*.034*k*uzun; c=0; r=.0088*k
        for j in range(3):
            c+=curl*(1 if j else .6); d=np.array([sin(a),-cos(c)*cos(a),sin(c)]); q=p+d*L*(1.25,.95,.85)[j]; E.append((p,q,r*(1-.1*j),r*(.86-.12*j))); p=q
    p=np.array([-.026*k*s,-.03*k,.004]); 
    for j,L in enumerate((.036,.03,.026)): d=np.array([-.75*s+.25*s*j,-.6-.12*j,.3]); d/=np.linalg.norm(d); q=p+d*L*k*(1+.4*(uzun-1)); E.append((p,q,.0115*k-.0015*j*k,.0095*k-.0015*j*k)); p=q
    meta(E,mat,res*k)
# ===== SURET
def basmesh():
    E=[((0,.02,-.005),(0,.09,-.01),.078,.082),((0,-.045,.03),(0,-.075,.036),.045,.03),((0,-.02,.02),(0,.02,.03),.062,.066),((0,-.16,-.02),(0,-.06,-.015),.036,.038)]
    def f(v):
        x,y,z=v
        if z>.02:
            for s in (-1,1): d=math.hypot((x-s*.03)/.021,(y-.012)/.017); z-=.03*math.exp(-d*d*1.2)
            d=math.hypot(x/.009,(y+.012)/.03); z+=.012*math.exp(-d*d)
            d=math.hypot(x/.022,(y+.062)/.0235); z-=.04*math.exp(-d**4)     # açık, dikey ağız
            z-=.007*math.exp(-((abs(x)-.047)/.015)**2-((y+.03)/.035)**2)
        return np.array([x*.9,y*1.08,z])
    meta(E,'ten',.0065,f)
C.room='suret_bas'; basmesh()
for s in (-1,1): sph(.0065,'goz',(s*.027,.0135,.052),seg=10,rings=7)
sph(.02,'agiz',(0,-.066,.036),(.8,1.35,.45),12,8)
r2=np.random.default_rng(4)
for i in range(330):         # uzun ıslak saç
    a=r2.uniform(-pi,pi); th=r2.uniform(.05,1.25); rr=.094; p=np.array([sin(a)*sin(th)*rr*.95,.085+cos(th)*rr*.95-.0,cos(a)*sin(th)*rr-.012]); fr=cos(a)
    if fr>.55 and th>.5 and abs(sin(a))<.42 and r2.random()<.72: continue
    L=r2.uniform(.38,.72)*(1 if fr<.3 else .72); out=np.array([sin(a),0,cos(a)]); g=max(.0,fr); P=[p*np.array([.55,1,.55])+np.array([0,.028,0]),p*1.02]
    q=p.copy(); 
    for k in range(1,6): q=np.array([out[0]*(.092+.02*k*.6)+r2.normal(0,.006),p[1]-L*k/5,out[2]*(.098+.016*k*(.5+g))-.012+r2.normal(0,.006)]); P.append(q)
    Z=arc(P,3); n=len(Z); w=r2.uniform(.004,.009); tube(Z,[w*(1-.85*(j/(n-1))**2.2)+.0006 for j in range(n)],'sac',5,False,80,.45)
C.room='suret_govde'
def elb(u,v):               # 0 omuz, 1 etek
    a=2*pi*u; y=1.52-v*1.5; P=[(0,.055),(.035,.1),(.08,.155),(.2,.15),(.32,.125),(.42,.115),(.55,.17),(.75,.25),(1,.36)]; r=np.interp(v,[p[0] for p in P],[p[1] for p in P]); f=max(0,(v-.38)/.62); fo=(1+f*.14*sin(a*13+sin(a*3)*1.8)+f*f*.1*sin(a*5+1)); w=1.12-.0*v; d=.72+.2*f; yk=y+(.05*sin(a*17)+.07*sin(a*6+2)+.05*sin(a*31))*max(0,v-.93)/.07*.8
    if v<.1: w=1.25; d=.6
    return (cos(a)*r*fo*w,max(yk,.02),sin(a)*r*fo*d-.015-.02*v)
grid(lambda u,v:elb(1-u,v),110,46,'gelinlik',True); meta([((-.13,1.5,-.015),(.13,1.5,-.015),.04,.04),((0,1.44,-.01),(0,1.56,-.015),.06,.036)],'ten',.012)
for i in range(16):         # yırtık şeritler
    a=r2.random()*2*pi; r=.33; y0=.12; Z=[(cos(a)*r*1.05,y0,sin(a)*r*.95),(cos(a)*r*1.1,.06,sin(a)*r),(cos(a+.1)*r*1.25,.012,sin(a+.1)*r*1.2),(cos(a+.16)*r*1.5,.008,sin(a+.16)*r*1.45)]; tube(arc(Z,4),[.02]*8+[.017,.014,.01,.006,.002],'gelinlik',6,False,80,.18)
for s,n in ((-1,'sol'),(1,'sag')):
    C.room='suret_ust_'+n; meta([((0,.0,0),(0,-.36,0),.032,.021)],'ten',.009)
    def kol(u,v): a=-2*pi*u; r=.052+.035*v**1.5; return (cos(a)*r*(1+.12*v*sin(a*7)),.05-v*.34-.03*v*sin(a*5+1),sin(a)*r*(1+.12*v*sin(a*7)))
    grid(kol,26,12,'gelinlik',True)
    C.room='suret_alt_'+n; meta([((0,.0,0),(0,-.4,0),.021,.0155)],'ten',.008)
    with at(0,-.41,0): hand(-s,1.05,uzun=1.95,spread=.3,curl=.3); 
# ===== OYUNCU: kapüşonlu mont, segmentli
C.room='insan_govde'
def mont(u,v): a=-2*pi*u; P=[(0,.07),(.06,.17),(.14,.2),(.4,.185),(.7,.19),(1,.215)]; r=np.interp(v,[p[0] for p in P],[p[1] for p in P]); y=1.5-v*.72; return (cos(a)*r*1.12,y+.006*sin(a*9)*v,sin(a)*r*.72*(1+.03*sin(y*40)*(v>.3)))
grid(mont,40,28,'mont'); grid(lambda u,v:mont(1-u,.6+.4*v) if 1 else 0,40,8,'mont'); tube([np.array(mont(i/32,1)) for i in range(33)],.013,'mont',7,False); tube([(0,1.42,.105),(0,1.1,.142),(0,.8,.155)],.006,'metal_k',6); [box((s*.12,.95,.14),(.12,.11,.02),'mont',.012,(0,s*.3,0)) for s in (-1,1)]; tube(arc([(-.13,1.47,.02),(-.1,1.5,-.08),(0,1.53,-.11),(.1,1.5,-.08),(.13,1.47,.02),(.08,1.45,.09),(0,1.435,.11),(-.08,1.45,.09),(-.13,1.47,.02)],5),.034,'mont',9,False)
[box((x,1.18,-.18),(.27,.36,.11),'canta',.05) for x in (0,)]; box((0,1.1,-.245),(.2,.17,.04),'canta',.018); [tube(arc([(s*.1,1.34,-.13),(s*.12,1.5,-.03),(s*.125,1.4,.115),(s*.12,1.15,.13),(s*.13,1.0,.02)],5),.017,'canta',7,False,60,.5) for s in (-1,1)]
C.room='insan_bas'; meta([((0,.02,-.005),(0,.085,-.008),.078,.08),((0,-.04,.025),(0,-.055,.032),.05,.038),((0,-.14,-.015),(0,-.05,-.012),.045,.044),((0,-.002,.078),(0,-.012,.084),.013,.015)],'ten_i',.0085,lambda v:np.array([v[0]*.92,v[1]*1.06,v[2]-(.012*sum(math.exp(-((v[0]-s*.03)/.018)**2-((v[1]-.02)/.012)**2) for s in (-1,1)) if v[2]>0 else 0)]))
[sph(.0115,'goz_i',(s*.028,.02,.068),seg=10,rings=7) for s in (-1,1)]; [box((s*.03,.043,.077),(.03,.006,.008),'sac',.003,(0,s*.3,-s*.12),sub=1) for s in (-1,1)]; tube([(-.02,-.052,.071),(0,-.055,.077),(.02,-.052,.071)],[.002,.0045,.002],'dudak',6)
sph(.1,'sac',(0,.05,-.022),(.93,1.02,1.02),24,16,fn=lambda q:q*np.array([1,1,.86]) if q[2]>.045 and q[1]<.045 else q*(1+.03*sin(q[0]*90)*cos(q[2]*70)))
sph(.103,'bere',(0,.075,-.012),(.95,.85,1),24,14,fn=lambda q:q if q[1]>-.012 else q*np.array([.98,.2,.98])); tube([(cos(a)*.098,.07,sin(a)*.102-.012) for a in np.linspace(0,2*pi,30)],.014,'bere',8,False)
for s,n in ((-1,'sol'),(1,'sag')):
    C.room='insan_ust_'+n; tube([(0,.03,0),(0,-.05,0),(0,-.16,0),(0,-.29,0)],[.055,.062,.054,.047],'mont',14); sph(.056,'mont',(0,.03,0),seg=14,rings=9)
    C.room='insan_alt_'+n; sph(.047,'mont',(0,0,0),seg=14,rings=9); tube([(0,0,0),(0,-.1,0),(0,-.22,0),(0,-.24,0)],[.047,.046,.04,.034],'mont',14)
    with at(0,-.255,0): hand(-s,1.0,'ten_i',1,.05,.75)
    C.room='insan_but_'+n; tube([(0,.05,0),(0,-.1,0),(0,-.42,0)],[.09,.088,.06],'kot',16); sph(.06,'kot',(0,-.42,0),seg=14,rings=9)
    C.room='insan_bacak_'+n; tube([(0,0,0),(0,-.12,-.008),(0,-.36,0),(0,-.385,0)],[.06,.064,.05,.054],'kot',16); sph(.05,'bot',(0,-.4,.055),(.95,.75,2.3),16,10,fn=lambda q:np.array([q[0],max(q[1],-.027),q[2]])); box((0,-.427,.055),(.095,.02,.25),'bot',.008); tube([(0,-.33,0),(0,-.4,0)],[.056,.054],'bot',14)
# ===== EL AYNASI, FENER, KIRIK, KAĞIT
C.room='elaynasi'
def ov(a,k=1): return np.array([cos(a)*.082*k,sin(a)*.105*k,0])
tube([ov(a) for a in np.linspace(0,2*pi,49)],.0095,'gumus',10,False); tube([ov(a,1.1)+np.array([0,0,-.002]) for a in np.linspace(0,2*pi,49)],.005,'gumus',8,False)
for i in range(20): a=2*pi*i/20; p=ov(a,1.13); sph(.0085,'gumus',tuple(p),(1,1,.6),8,6); 
for s in (-1,1): tube(arc([(0,.125,0),(s*.02,.14,.002),(s*.045,.135,.002),(s*.052,.115,.002),(s*.04,.112,.002)],5),[.006]*16+[.005,.004,.0035,.003,.002],'gumus',7)
sph(.013,'kan_tas',(0,.128,.006),(1,1.2,.7),12,8); V=[tuple(ov(a,1.0)+np.array([0,0,-.012])) for a in np.linspace(0,2*pi,40)[:-1]]; add(V,[(0,0,-1)]*39,[tuple(range(39))[::-1]],'gumus'); lathe([(.012,-.125),(.017,-.135),(.009,-.15),(.0125,-.17),(.0145,-.2),(.011,-.235),(.014,-.25),(.017,-.26),(.012,-.272),(.002,-.28)],'gumus',seg=16)
C.room='elaynasi_cam'; V=[tuple(ov(a,.97)+np.array([0,0,-.001])) for a in np.linspace(0,2*pi,48,endpoint=False)]; add([(0,0,-.001)]+V,[(0,0,1)]*49,[(0,i+1,(i+1)%48+1) for i in range(48)],'ayna_el',[(.5,.5)]+[(.5+v[0]/.164,.5+v[1]/.21) for v in V])
C.room='el_sol'    # aynayı tutan el (birinci şahıs)
def tutan(s):
    E=[((s*.035,-.36,.05),(s*.012,-.255,.022),.032,.027),((s*.018,-.25,.018),(s*.018,-.19,.018),.027,.025)]
    for i in range(4): y=-.182-.0215*i; c=[(s*.028,y,.012),(s*.02,y+.002,-.012),(-s*.002,y+.002,-.021),(-s*.018,y,-.01),(-s*.017,y-.002,.006)]; r=.0095-.0006*i; E+=[(c[j],c[j+1],r,r*.96) for j in range(4)]
    E+=[((s*.018,-.18,.024),(s*.006,-.158,.022),.0125,.011),((s*.006,-.158,.022),(-s*.007,-.138,.016),.0108,.009)]; meta(E,'ten_i',.0045)
tutan(1); tube([(.032,-.36,.05),(.05,-.44,.075),(.09,-.62,.15)],[.043,.047,.055],'mont',18); tube([(.034,-.355,.048),(.036,-.365,.05)],[.046,.046],'mont',18)
C.room='fener'; lathe([(.0165,-.1),(.018,-.098),(.018,.02),(.021,.03),(.028,.055),(.029,.075),(.026,.077),(.024,.066),(.0001,.05)],'fener',seg=24,r=(-pi/2,0,0)); [lathe([(.0185,y),(.0196,y+.002),(.0185,y+.004)],'fener',seg=24,cap=False,r=(-pi/2,0,0)) for y in np.arange(-.085,.01,.009)]; C.room='fener_cam'; lathe([(.0001,.07),(.0245,.07)],'fener_isik',seg=24,r=(-pi/2,0,0),cap=False)
C.room='kirik'; P=[(-.03,-.055),(.022,-.04),(.05,.018),(.008,.07),(-.036,.024)]; V=[(x,y,z) for z in (.003,-.003) for x,y in P]; raw(V,[(0,1,2,3,4),(9,8,7,6,5)]+[(i,i+5,(i+1)%5+5,(i+1)%5) for i in range(5)],'kirik',20)
C.room='kagit'; grid(lambda u,v:((u-.5)*.17,.004+.004*sin(u*5)*sin(v*4)+.012*max(0,u-.8)*5*.2,(.5-v)*.24),8,8,'kagitk',True)
C.room='muzikkutusu'; box((0,.045,0),(.18,.09,.13),'ahsap',.008); box((0,.13,-.068),(.18,.09,.014),'ahsap',.005,(-.25,0,0)); lathe([(.034,0),(.034,.004)],'pirinc',(0,.09,.005),18); lathe([(.0001,0),(.024,.003),(.01,.03),(.013,.045),(.004,.055)],'elbise_b',(0,.095,.005),14); sph(.0085,'porselen',(0,.156,.005),seg=10,rings=8); [tube(arc([(s*.01,.139,.005),(s*.02,.155,.005),(s*.006,.175,.005)],3),.0022,'porselen',5) for s in (-1,1)]; tube([(.09,.045,0),(.115,.045,0),(.115,.065,0)],.004,'pirinc',6)
M={}
def mat(n):
    if n not in M: M[n]=bpy.data.materials.new(n)
    return M[n]
T_=0
for r,m in C.rooms.items():
    V,N,UV=np.concatenate(m.V),np.concatenate(m.N),np.concatenate(m.UV); me=bpy.data.meshes.new(r); me.from_pydata(cv(V).tolist(),[],m.F); ms=sorted(set(m.M)); ix={a:i for i,a in enumerate(ms)}; [me.materials.append(mat(a)) for a in ms]; me.polygons.foreach_set('material_index',[ix[a] for a in m.M]); me.polygons.foreach_set('use_smooth',[True]*len(m.F)); li=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',li); u=me.uv_layers.new(name='UV0'); u.data.foreach_set('uv',UV[li].ravel())
    if len(me.vertices)==len(N): me.normals_split_custom_set_from_vertices(cv(N).tolist())
    sc.collection.objects.link(bpy.data.objects.new(r,me)); t=sum(len(f)-2 for f in m.F); T_+=t; print(r,len(V),t)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_yup=True,export_materials='EXPORT',export_image_format='NONE',export_animations=False); print('toplam üçgen',T_,os.path.getsize(OUT))
