# İskeletli model yazıcı: kemikler dönüşsüz (yalnız konum), böylece oyunda dünya eksenlerinde döndürmek kolay
import numpy as np, json, struct
rg=np.random.default_rng(7); _G=[rg.random((32,32,32)).astype(np.float32) for _ in range(3)]
def gur3(p,k=0):
    from scipy.ndimage import map_coordinates
    q=np.asarray(p,float); return map_coordinates(_G[k%3],[q[...,0]%32,q[...,1]%32,q[...,2]%32],order=1,mode='grid-wrap')
def fbm(p,k=0,o=3): 
    s=0;a=.5
    for i in range(o): s=s+a*gur3(np.asarray(p)*2**i+i*7.3,k+i); a*=.5
    return s/(1-.5**o)
def normaller(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V)
    for i in range(3): np.add.at(N,F[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def kup_uv(V,N,F,olc=1.0,donuk=None): # yüzey yönüne göre metre cinsinden kaplama; köşeler gerekirse bölünür
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); ax=np.abs(n).argmax(1); key=F*3+ax[:,None]; u,inv=np.unique(key.ravel(),return_inverse=True); vi=u//3; a=u%3; P=V[vi]; UV=np.where((a==0)[:,None],P[:,[2,1]],np.where((a==1)[:,None],P[:,[0,2]],P[:,[0,1]]))/olc; return vi,UV.astype(np.float32),inv.reshape(-1,3)
def agirlik4(W): # yoğun N×B -> 4'lü
    ix=np.argsort(-W,axis=1)[:,:4]; w=np.take_along_axis(W,ix,1); w/=np.maximum(w.sum(1,keepdims=True),1e-9); q=np.round(w*255).astype(int); q[:,0]+=255-q.sum(1); return ix.astype(np.uint8),q.astype(np.uint8)
def duzgun(V,F,it=5,lam=.5,mask=None):
    from scipy.sparse import coo_matrix
    n=len(V); e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n)).tocsr(); A.data[:]=1; d=np.maximum(np.asarray(A.sum(1)).ravel(),1)
    m=np.ones(n) if mask is None else mask
    for _ in range(it): V=V+(A@V/d[:,None]-V)*lam*m[:,None]
    return V
def yaz(yol,parca,kemik=None): # parca: [dict(ad,mat,V,N,F,UV,C?,J?,W?)], kemik: [(ad,ebeveyn index,[x,y,z] dünya)]
    B=bytearray(); A=[];BV=[]
    def ek(a,tip,hedef=None,norm=False,mm=False):
        a=np.ascontiguousarray(a); 
        while len(B)%4: B.append(0)
        o=len(B); B.extend(a.tobytes()); bv=dict(buffer=0,byteOffset=o,byteLength=a.nbytes); 
        if hedef: bv['target']=hedef
        BV.append(bv); ct={'float32':5126,'uint32':5125,'uint16':5123,'uint8':5121,'int8':5120}[a.dtype.name]; d=dict(bufferView=len(BV)-1,componentType=ct,count=len(a),type=tip)
        if norm: d['normalized']=True
        if mm: d['min']=a.min(0).tolist(); d['max']=a.max(0).tolist()
        A.append(d); return len(A)-1
    MT=[];MI={};nodes=[];meshes=[];kok=[]
    if kemik:
        for i,(ad,e,p) in enumerate(kemik): q=np.array(p,float)-(np.array(kemik[e][2],float) if e>=0 else 0); nodes.append(dict(name=ad,translation=[round(float(v),5) for v in q]))
        for i,(ad,e,p) in enumerate(kemik):
            if e>=0: nodes[e].setdefault('children',[]).append(i)
            else: kok.append(i)
        ib=np.tile(np.eye(4,dtype=np.float32).T.ravel(),(len(kemik),1)); 
        for i,(_,_,p) in enumerate(kemik): ib[i,12:15]=-np.array(p,np.float32)
        skin=dict(joints=list(range(len(kemik))),inverseBindMatrices=ek(ib,'MAT4'))
    for p in parca:
        if p['mat'] not in MI: MI[p['mat']]=len(MT); MT.append(dict(name=p['mat'],pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=1)))
        at=dict(POSITION=ek(p['V'].astype(np.float32),'VEC3',34962,mm=True)); n=np.clip(np.round(p['N']*127),-127,127).astype(np.int8); at['NORMAL']=ek(np.c_[n,np.zeros(len(n),np.int8)].astype(np.int8),'VEC3',34962,True); BV[-1]['byteStride']=4
        if p.get('UV') is not None: at['TEXCOORD_0']=ek(p['UV'].astype(np.float32),'VEC2',34962)
        if p.get('C') is not None: at['COLOR_0']=ek(np.clip(p['C']*255,0,255).astype(np.uint8),'VEC4',34962,True)
        if p.get('J') is not None: at['JOINTS_0']=ek(p['J'],'VEC4',34962); at['WEIGHTS_0']=ek(p['W'],'VEC4',34962,True)
        F=p['F']; F=F.astype(np.uint16 if len(p['V'])<65535 else np.uint32).ravel(); pr=dict(attributes=at,indices=ek(F,'SCALAR',34963),material=MI[p['mat']]); meshes.append(dict(name=p['ad'],primitives=[pr])); nd=dict(name=p['ad'],mesh=len(meshes)-1)
        if p.get('yer') is not None: nd['translation']=[float(v) for v in p['yer']]
        if kemik and p.get('J') is not None: nd['skin']=0
        nodes.append(nd); kok.append(len(nodes)-1)
    g=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=kok)],nodes=nodes,meshes=meshes,materials=MT,accessors=A,bufferViews=BV,buffers=[dict(byteLength=len(B))],extensionsUsed=['KHR_mesh_quantization'],extensionsRequired=['KHR_mesh_quantization'])
    if kemik: g['skins']=[skin]
    j=json.dumps(g,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); B.extend(b'\0'*(-len(B)%4)); open(yol,'wb').write(struct.pack('<4sIIII',b'glTF',2,12+8+len(j)+8+len(B),len(j),0x4E4F534A)+j+struct.pack('<II',len(B),0x004E4942)+bytes(B)); print(yol.split('/')[-1],len(B)//1024,'KB',[ (p['ad'],len(p['F'])) for p in parca])
