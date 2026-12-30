# malzemeler: <ad>_d.ktx2 = renk+pürüz(alfa), <ad>_n.ktx2 = normal X(rgb) Y(alfa)
import sys,os,subprocess,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
B='/tmp/claude-0/s/992365255659/scratchpad/br/'; O=B+'oyun/public/doku/'; T=B+'tmpd/'; os.makedirs(O,exist_ok=True); os.makedirs(T,exist_ok=True)
K=B+'ktx/KTX-Software-4.3.2-Linux-x86_64/'; env=dict(os.environ,LD_LIBRARY_PATH=K+'lib')
M=dict(asfalt='asphalt_02',kabuk='pine_bark',kabuk2='bark_brown_02',beton='concrete_wall_008',beton2='concrete_wall_006',betonyer='hangar_concrete_floor',betonyer2='damaged_concrete_floor',islakbeton='wet_mossy_concrete_wall',siva='plastered_wall',siva2='worn_plaster_wall',kagit='decrepit_wallpaper',boya='peeling_painted_wall',tavan='ceiling_interior',kaplama='weathered_plank_siding',kaplama2='wood_peeling_paint_weathered',kaplama3='white_planks_clean',kaplama4='blue_painted_planks',kaplama5='green_rough_planks',parke='old_wooden_floor_02',parke2='wood_floor_worn',tahta='dark_wooden_planks',kaba='rough_wood',kutuk='wood_trunk_wall',cita='wood_planks_grey',ahsap='fine_grained_wood',garaj='wooden_garage_door',kapi='rough_pine_door',kiremit='grey_roof_tiles',oluklu='corrugated_iron_02',oluklu2='rusty_corrugated_iron',padavra='roof_slates_02',pas='rusty_metal_04',yesilmetal='green_metal_rust',mavimetal='blue_metal_plate',sactaban='metal_plate',izgara='metal_grate_rusty',pasboya='rusty_painted_metal',karo='interior_tiles',karo2='worn_tile_floor',musamba='old_linoleum_flooring_01',fayans='long_white_tiles',hali='dirty_carpet',tugla='red_brick',tugla2='brick_wall_10',tas='stone_wall_04',kaya='rock_face_03',magara='quarry_wall',kot='denim_fabric',polar='polar_fleece',deri='brown_leather',keten='rough_linen',moloz='concrete_debris')
AR=dict(terra=['forrest_ground_03','forest_leaves_02','mud_forest','gravel_floor','rock_face_03','leafy_grass'])
def img(i,a,mode,s): 
    p=B+f'ph/t/{i}/{a}.jpg'; return np.asarray(Image.open(p).convert(mode).resize((s,s),Image.LANCZOS)).astype(np.float32)/255
def pk(i,s=1024):
    d=img(i,'diff','RGB',s); n=img(i,'nor','RGB',s); a=img(i,'arm','RGB',s)
    d=d*(0.55+0.45*a[...,:1])
    D=np.dstack([d,a[...,1]]); N=np.dstack([n[...,0]]*3+[n[...,1]])
    f=lambda x:Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8),'RGBA')
    f(D).save(T+i+'_d.png',compress_level=1); f(N).save(T+i+'_n.png',compress_level=1)
def tk(out,ins,srgb,enc,lay=0):
    c=[K+'bin/toktx','--t2','--genmipmap','--target_type','RGBA','--assign_oetf','srgb' if srgb else 'linear','--threads','2']+(['--layers',str(lay)] if lay else [])
    c+=['--encode','etc1s','--clevel','2','--qlevel',str(enc)] if isinstance(enc,int) else ['--encode','uastc','--uastc_quality','1','--uastc_rdo_l','1.2','--zcmp','18']
    r=subprocess.run(c+[O+out]+ins,env=env,capture_output=True,text=True)
    print(out,os.path.getsize(O+out)//1024 if r.returncode==0 else r.stderr[:200],flush=True)
def one(k):
    i=M[k]
    if os.path.exists(O+k+'_n.ktx2'): return
    pk(i); tk(k+'_d.ktx2',[T+i+'_d.png'],1,150); tk(k+'_n.ktx2',[T+i+'_n.png'],0,150)
def arr(k):
    for i in AR[k]: pk(i)
    tk(k+'_d.ktx2',[T+i+'_d.png' for i in AR[k]],1,230,len(AR[k])); tk(k+'_n.ktx2',[T+i+'_n.png' for i in AR[k]],0,'u',len(AR[k]))
S=sys.argv[1:] or list(M)+list(AR)
with ThreadPoolExecutor(4) as p: list(p.map(lambda k:arr(k) if k in AR else one(k),S))
