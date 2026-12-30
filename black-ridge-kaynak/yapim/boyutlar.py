import bpy,sys,numpy as np
for i in sys.argv[sys.argv.index('--')+1:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'/tmp/claude-0/s/992365255659/scratchpad/br/ph/m/{i}/{i}.gltf')
    for o in bpy.context.scene.objects:
        if o.type=='MESH': print('##',i,o.name,[round(x,2) for x in o.dimensions],[round(x,2) for x in o.location],len(o.data.polygons),[m.name for m in o.data.materials])
