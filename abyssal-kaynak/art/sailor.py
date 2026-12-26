# blender -b -t 2 -P art/sailor.py
import bpy, math, os
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
mats={}
def mat(color):
 if color not in mats:
  m=bpy.data.materials.new(color); m.use_nodes=True
  bs=m.node_tree.nodes.get("Principled BSDF")
  bs.inputs['Base Color'].default_value=[(int(color[i:i+2],16)/255)**2.2 for i in [0,2,4]]+[1]
  bs.inputs['Metallic'].default_value=.5 if color==gold else 0
  bs.inputs['Roughness'].default_value=.38 if color==gold else .75
  mats[color]=m
 return mats[color]
gold='ffbd56'; teal='147785'; ink='15213a'; scarf='ec4935'; skin='df895d'; bag='a44823'; hair='351f26'; straw='f5b451'; white='fff0c4'
def part(n,p):
 global root
 root=bpy.data.objects.new(n,None);bpy.context.collection.objects.link(root); root.location=p
def wrap(c,rot):
 o=bpy.context.object;o.parent=root;o.rotation_euler=rot;o.data.materials.append(mat(c));return o
def box(p,d,c,r=.025,rot=(0,0,0)):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=wrap(c,rot);o.dimensions=d;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if r:
  m=o.modifiers.new('hem','BEVEL');m.width=r;m.segments=3
  o.modifiers.new('shade','WEIGHTED_NORMAL')
 return o
def ball(p,d,c,rot=(0,0,0)):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=9,location=p,radius=1);o=wrap(c,rot);o.scale=d;bpy.ops.object.shade_smooth();return o
def cyl(p,r,s,h,c,rot=(0,0,0)):
 bpy.ops.mesh.primitive_cone_add(vertices=36,radius1=r,radius2=s,depth=h,location=p);o=wrap(c,rot)
 b=o.modifiers.new('edge','BEVEL');b.width=.009;b.segments=2
 return o
part('Torso',(0,0,.68))
box((0,0,.355),(.62,.44,.73),teal,.095)
box((0,0,.07),(.65,.46,.10),gold)
box((0,0,.17),(.66,.47,.12),hair)
box((0,-.247,.17),(.14,.035,.105),gold)
for i in [-1,1]:
 box((i*.186,0,.46),(.085,.51,.56),bag,.04,(0,i*.18,0))
 box((i*.207,-.256,.53),(.09,.026,.065),gold)
 for j in range(3):ball((i*.075,-.223,.325+j*.095),(.019,.01,.019),gold)
box((0,.30,.38),(.54,.29,.55),hair,.08)
box((0,.34,.38),(.52,.285,.53),bag,.07)
box((0,.375,.517),(.54,.28,.23),'cb6832',.055)
box((0,.472,.252),(.34,.09,.157),'c15f2c')
for i in [-1,1]:
 box((i*.15,.51,.438),(.055,.039,.29),hair)
 box((i*.15,.533,.409),(.062,.03,.055),gold)
cyl((0,.31,.717),.086,.086,.66,white,(0,pi/2,0))
for i in [-1,1]:cyl((i*.20,.31,.717),.09,.09,.046,hair,(0,pi/2,0))
box((0,0,.744),(.72,.60,.18),scarf,.079)
for i in range(2):box((-.365-i*.05,.256,.55),(.134,.07,.57-i*.09),scarf,.022,(-.35,.28+i*.45,0))
part('Head',(0,0,1.48));box((0,0,.275),(.714,.61,.64),skin,.16)
ball((0,.056,.484),(.426,.385,.321),hair)
for i in range(14):
 a=i*pi/7
 ball((.345*cos(a),.308*sin(a),.309+.16*max(0,-sin(a))),(.105,.111,.198+.03*sin(i*3)),hair,(.1,.4,0))
for i in [-1,1]:
 ball((i*.155,-.302,.242),(.036,.024,.066),ink)
 ball((i*.147,-.323,.268),(.011,.009,.016),white)
 box((i*.155,-.302,.342),(.10,.027,.023),hair,.01,(0,.09*i,0))
 ball((i*.356,-.067,.20),(.07,.05,.092),skin)
 cyl((i*.38,-.087,.11),.023,.023,.057,gold)
ball((0,-.307,.131),(.059,.013,.013),hair)
cyl((0,0,.572),.64,.66,.055,straw)
cyl((0,0,.54),.648,.648,.024,bag)
cyl((0,0,.711),.434,.344,.315,straw)
cyl((0,0,.657),.431,.413,.099,scarf)
for i in range(4):cyl((0,0,.727+.037*i),.399-i*.011,.399-i*.011,.015,'da8735')
for i in [-1,1]:
 part('Left' if i<0 else 'Right',(i*.431,0,1.31))
 box((0,0,-.235),(.249,.34,.589),teal,.075)
 box((0,0,-.425),(.267,.354,.145),ink)
 box((0,0,-.48),(.275,.359,.04),gold)
 box((0,0,-.581),(.243,.281,.216),skin,.065)
 part('LegL' if i<0 else 'LegR',(i*.163,0,.72))
 box((0,0,-.284),(.28,.35,.56),ink,.055)
 box((0,-.038,-.553),(.286,.435,.284),hair,.064)
 box((0,-.036,-.676),(.292,.44,.08),'211727')
 box((0,-.012,-.453),(.295,.395,.095),bag)
# merge rigid meshes per limb
for obj in [e for e in bpy.data.objects if e.type=='EMPTY']:
 if obj.type!='EMPTY':continue
 bpy.ops.object.select_all(action='DESELECT')
 ch=list(obj.children)
 for o in ch:o.select_set(True)
 bpy.context.view_layer.objects.active=ch[0]
 bpy.ops.object.convert(target='MESH');bpy.ops.object.join()
bpy.ops.export_scene.gltf(filepath=os.path.abspath('public/sailor.glb'),export_format='GLB',export_yup=True)
