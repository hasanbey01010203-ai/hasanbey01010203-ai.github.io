import bpy,sys,mathutils,math
B='/tmp/claude-0/s/992365255659/scratchpad/br/'
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
S.render.engine='CYCLES'; S.cycles.samples=24; S.render.film_transparent=True; S.render.resolution_x=S.render.resolution_y=512; S.view_settings.view_transform='Standard'; S.cycles.max_bounces=0; S.cycles.transparent_max_bounces=32; S.cycles.pixel_filter_type='BOX'
c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera=c; c.data.type='ORTHO'
L=[('grass_medium_02','grass_medium_02_d'),('grass_medium_02','grass_medium_02_e'),('grass_medium_01','grass_medium_01_large_a_LOD0'),('grass_medium_01','grass_medium_01_tall_a_LOD0'),('fern_02','fern_02_b'),('shrub_04','shrub_04'),('nettle_plant','nettle_plant_tall_a_LOD0'),('weed_plant_02','weed_plant_02_a_LOD0')]
for k,(f,n) in enumerate(L):
    o0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=B+f'ph/m/{f}/{f}.gltf'); N=[o for o in bpy.data.objects if o not in o0 and o.type=='MESH']
    h=[o for o in N if o.name.startswith(n)]; h=h[0] if h else N[0]
    for o in N: o.hide_render=o is not h
    for m in h.data.materials:
        t=m.node_tree; b=[x for x in t.nodes if x.type=='BSDF_PRINCIPLED'][0]; ou=[x for x in t.nodes if x.type=='OUTPUT_MATERIAL'][0]
        e=t.nodes.new('ShaderNodeEmission'); tr=t.nodes.new('ShaderNodeBsdfTransparent'); mx=t.nodes.new('ShaderNodeMixShader')
        cl=b.inputs['Base Color'].links; 
        if cl: t.links.new(cl[0].from_socket,e.inputs[0])
        al=b.inputs['Alpha'].links
        if al: t.links.new(al[0].from_socket,mx.inputs[0])
        else: mx.inputs[0].default_value=1
        t.links.new(tr.outputs[0],mx.inputs[1]); t.links.new(e.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],ou.inputs[0])
    P=[h.matrix_world@v.co for v in h.data.vertices]; mn=[min(p[i] for p in P) for i in range(3)]; mx_=[max(p[i] for p in P) for i in range(3)]
    w=max(mx_[0]-mn[0],mx_[2]-mn[2])*1.02; c.data.ortho_scale=w; c.location=((mn[0]+mx_[0])/2,mn[1]-5,mn[2]+w/2-.004*w); c.rotation_euler=(math.pi/2,0,0); c.data.clip_end=50
    print('##',k,h.name,round(w,2),round(mx_[2]-mn[2],2),len(h.data.polygons),flush=True)
    S.render.filepath=B+f'tmpd/ot{k}.png'; bpy.ops.render.render(write_still=True)
    for o in N: o.hide_render=True
