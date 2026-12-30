import bpy,sys,os,re,json,mathutils,subprocess
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; O=B+'tmpm/'; os.makedirs(O,exist_ok=True)
L=[l.strip().split(';') for l in open(B+'esya.cfg') if ';' in l and l[0]!='#']; k,n=int(sys.argv[-2]),int(sys.argv[-1]); sec=set(os.environ.get('SEC','').split())
def kopya(o,oran,ad):
    q=o.copy(); q.data=o.data.copy(); bpy.context.collection.objects.link(q); q.name=ad; sade(q,oran); return q
def sade(o,oran):
    if oran>=.98: return
    m=o.modifiers.new('d','DECIMATE'); m.ratio=max(oran,.0005); m.use_collapse_triangulate=True
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me
def ucgen(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
def bir(L,ad):
    for o in bpy.data.objects: o.select_set(False)
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]
    if len(L)>1: bpy.ops.object.join()
    L[0].name=ad; return L[0]
R={}
for ix,q in enumerate(L):
    if ix%n!=k or (sec and q[0] not in sec): continue
    ad,src,reg,tri,tex=q[:5]; har=q[5] if len(q)>5 else None; tri=int(tri)
    if os.path.exists(O+ad+'.glb') and not sec: continue
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=B+f'ph/m/{src}/{src}.gltf'); bpy.context.view_layer.update()
    f=lambda r:re.compile(r.replace('~',re.escape(src)))
    M=[o for o in bpy.data.objects if o.type=='MESH']; T={o:o.name.split('.')[0] for o in M}
    H=[o for o in M if har and f(har).search(T[o])]; G=[o for o in M if o not in H and f(reg).search(T[o])]
    if not G: print('BOS',ad,list(T.values())[:6]); continue
    for o in M:
        if o not in G and o not in H: bpy.data.objects.remove(o)
    for o in G+H:
        w=o.matrix_world.copy(); o.parent=None; o.data=o.data.copy(); o.data.transform(w); o.matrix_world=mathutils.Matrix()
        if w.determinant()<0: o.data.flip_normals()
        o.data.shape_keys and o.shape_key_clear()
    if src=='steel_frame_shelves_01':
        for o in G: o.data.transform(mathutils.Matrix.Scale(.1,4))
    P=[v.co for o in G for v in o.data.vertices]; mn=[min(p[i] for p in P) for i in range(3)]; mx=[max(p[i] for p in P) for i in range(3)]; c=mathutils.Vector(((mn[0]+mx[0])/2,(mn[1]+mx[1])/2,mn[2]))
    for o in G+H: o.data.transform(mathutils.Matrix.Translation(-c))
    top=sum(map(ucgen,G)); 
    for o in G: sade(o,min(1,tri/top*(1 if len(G)<3 else 1.0)))
    g=bir(G,'govde'); ht={}
    for o in H:
        u=ucgen(o); sade(o,min(1,max(.02,900/u) if u>900 else 1)); a=T[o].replace(src,'').strip('_') or 'k'; o.name='h_'+a; bb=[mathutils.Vector(v) for v in o.bound_box]; lo=[min(b[i] for b in bb) for i in range(3)]; hi=[max(b[i] for b in bb) for i in range(3)]
        ht[a]=[round(x,4) for x in (lo[0],lo[2],-hi[1],hi[0],hi[2],-lo[1])]
    ug=ucgen(g); boy=max(mx[i]-mn[i] for i in range(3))
    if ug>700: kopya(g,max(90,min(ug*.13,420))/ug,'uzak')
    R[ad]=dict(b=[round(x,3) for x in (mn[0]-c.x,mn[2]-c.z,-(mx[1]-c.y),mx[0]-c.x,mx[2]-c.z,-(mn[1]-c.y))],u=ug,h=ht)
    bpy.ops.export_scene.gltf(filepath=O+ad+'.glb',export_format='GLB',export_yup=True,export_animations=False,export_image_format='AUTO',export_tangents=False)
    print('OK',ad,ug,len(ht),flush=True)
json.dump(R,open(B+f'tmpm/_{k}.json','w'))
