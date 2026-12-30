# modelden saydam resim: renk (sp/ad_d.png) ve yön (sp/ad_n.png)
import bpy,sys,json,math,mathutils
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; J=json.loads(sys.argv[sys.argv.index('--')+1])
S=None
def ac(i):
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=B+f'ph/m/{i}/{i}.gltf'); S=bpy.context.scene
    S.render.engine='CYCLES'; S.cycles.samples=24; S.cycles.use_denoising=False; S.cycles.max_bounces=0; S.cycles.transparent_max_bounces=32; S.render.film_transparent=True; S.view_settings.view_transform='Raw'; S.cycles.filter_width=1.0
    S.render.image_settings.color_mode='RGBA'; S.render.image_settings.color_depth='16'
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        nt=m.node_tree; b=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None); o=next((n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'),None)
        if not b: continue
        e=nt.nodes.new('ShaderNodeEmission'); e.name='EM'; ao=nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=.12; ao.samples=4
        mx=nt.nodes.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY'; c=b.inputs['Base Color']
        if c.is_linked: nt.links.new(c.links[0].from_socket,mx.inputs[0])
        else: mx.inputs[0].default_value=c.default_value[:3]
        r=nt.nodes.new('ShaderNodeMapRange'); r.inputs[3].default_value=.35; nt.links.new(ao.outputs['AO'],r.inputs[0]); nt.links.new(r.outputs[0],mx.inputs[1]); nt.links.new(mx.outputs[0],e.inputs[0])
        ge=nt.nodes.new('ShaderNodeNewGeometry'); vt=nt.nodes.new('ShaderNodeVectorTransform'); vt.vector_type='NORMAL'; vt.convert_from='WORLD'; vt.convert_to='CAMERA'; nt.links.new(ge.outputs['Normal'],vt.inputs[0]); ma=nt.nodes.new('ShaderNodeVectorMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=(.5,.5,-.5); ma.inputs[2].default_value=(.5,.5,.5); nt.links.new(vt.outputs[0],ma.inputs[0]); e2=nt.nodes.new('ShaderNodeEmission'); e2.name='EN'; nt.links.new(ma.outputs[0],e2.inputs[0])
        a=b.inputs['Alpha']; sh=[]
        for q in (e,e2):
            if a.is_linked:
                t=nt.nodes.new('ShaderNodeBsdfTransparent'); x=nt.nodes.new('ShaderNodeMixShader'); g=nt.nodes.new('ShaderNodeMath'); g.operation='GREATER_THAN'; g.inputs[1].default_value=.4; nt.links.new(a.links[0].from_socket,g.inputs[0]); nt.links.new(g.outputs[0],x.inputs[0]); nt.links.new(t.outputs[0],x.inputs[1]); nt.links.new(q.outputs[0],x.inputs[2]); sh.append(x)
            else: sh.append(q)
        m['c']=sh[0].name; m['n']=sh[1].name; m['o']=o.name
def yaz(i,ob,ad,ust,mer,ol,W,H,yak,uz,don):
    for o in bpy.data.objects:
        if o.type=='MESH': o.hide_render=not o.name.startswith(ob)
    o=next(o for o in bpy.data.objects if o.name.startswith(ob)); L=o.matrix_world.translation
    c=bpy.data.objects.get('kam') or bpy.data.objects.new('kam',bpy.data.cameras.new('kam'))
    if c.name not in S.collection.objects: S.collection.objects.link(c)
    S.camera=c; c.data.type='ORTHO'; c.data.ortho_scale=ol; c.data.clip_start=yak; c.data.clip_end=uz; S.render.resolution_x=W; S.render.resolution_y=H
    m=mathutils.Vector(mer)
    if ust: c.location=(L.x+m.x,L.y+m.y,m.z+50); c.rotation_euler=(0,0,don)
    else: c.location=(L.x+m.x+math.sin(don)*50,L.y+m.y-math.cos(don)*50,m.z); c.rotation_euler=(math.pi/2,0,don)
    for k,ek in (('c','_d'),('n','_n')):
        for ma in bpy.data.materials:
            if 'c' in ma: nt=ma.node_tree; nt.links.new(nt.nodes[ma[k]].outputs[0],nt.nodes[ma['o']].inputs['Surface'])
        S.render.filepath=B+'sp/'+ad+ek+'.png'; bpy.ops.render.render(write_still=True)
for i,L in J.items():
    ac(i)
    for q in L: yaz(i,*q)
