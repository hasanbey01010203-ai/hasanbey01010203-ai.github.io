# blender: modelleri tek tek küçük resim olarak çizer
import bpy,sys,os,math,mathutils
a=sys.argv[sys.argv.index('--')+1:]; out=a[0]; ids=a[1:]
B='/tmp/claude-0/s/992365255659/scratchpad/br/ph/m/'
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
S.render.engine='CYCLES'; S.cycles.samples=6; S.cycles.use_denoising=False; S.render.resolution_x=S.render.resolution_y=200; S.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.85,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.7
l=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN')); l.data.energy=3; l.rotation_euler=(.8,.2,.6); S.collection.objects.link(l)
c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera=c; c.data.type='ORTHO'; c.data.clip_end=1000
for i in ids:
    o0=set(bpy.data.objects)
    p=i if i.endswith('.glb') else B+i+'/'+i+'.gltf'
    bpy.ops.import_scene.gltf(filepath=p); N=[o for o in bpy.data.objects if o not in o0]; bpy.context.view_layer.update()
    P=[o.matrix_world@mathutils.Vector(v) for o in N if o.type=='MESH' for v in o.bound_box]; mn=mathutils.Vector([min(p[k] for p in P) for k in range(3)]); mx=mathutils.Vector([max(p[k] for p in P) for k in range(3)])
    m=(mn+mx)/2; r=(mx-mn).length; d=mathutils.Vector((.55,-1,.5)).normalized(); c.location=m+d*r*2; c.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); c.data.ortho_scale=r*.95
    print('##',i,[round(x,2) for x in (mx-mn)],[(o.name[-22:],len(o.data.polygons)) for o in N if o.type=='MESH'][:9],flush=True)
    S.render.filepath=out+'/'+os.path.basename(i).replace('.glb','')+'.png'; bpy.ops.render.render(write_still=True)
    for o in N: bpy.data.objects.remove(o)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
