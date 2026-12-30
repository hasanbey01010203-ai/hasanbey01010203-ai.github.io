# ph.py boyut|indir  liste-dosyasi : satır "id [res]" ; model gltf ya da doku
import json,sys,os,subprocess,concurrent.futures as cf
B='/tmp/claude-0/s/992365255659/scratchpad/br/'
def cek(u,o):
    if os.path.exists(o) and os.path.getsize(o)>0: return True
    os.makedirs(os.path.dirname(o),exist_ok=True)
    for _ in range(3):
        if subprocess.run(['curl','-sSf','-m','170','-A','oyun-araci/1.0','-o',o+'.part',u]).returncode==0: os.replace(o+'.part',o); return True
    return False
def f(i):
    o=B+'api/'+i+'.json'; cek('https://api.polyhaven.com/files/'+i,o); return json.load(open(o))
def model(i,r):
    g=f(i)['gltf'][r]['gltf']; L=[(g['url'],i+'.gltf',g['size'])]+[(v['url'],k,v['size']) for k,v in g['include'].items()]; return [(u,B+'ph/m/'+i+'/'+n,s) for u,n,s in L]
def doku(i,r):
    d=f(i); L=[]
    for k,a in (('Diffuse','diff'),('nor_gl','nor'),('arm','arm'),('Displacement','disp')):
        if k in d:
            q=d[k][r]; e='jpg' if 'jpg' in q else 'png'; L.append((q[e]['url'],B+'ph/t/'+i+'/'+a+'.'+e,q[e]['size']))
    return L
if __name__=='__main__':
    is_,tip,lst=sys.argv[1:4]; res=sys.argv[4] if len(sys.argv)>4 else '1k'; J=[]
    ids=[x.split() for x in open(lst) if x.strip()]
    def one(x):
        try: return x[0],(model if tip=='m' else doku)(x[0],x[1] if len(x)>1 else res)
        except Exception as e: return x[0],repr(e)
    with cf.ThreadPoolExecutor(12) as p: R=list(p.map(one,ids))
    for i,l in R:
        if isinstance(l,str): print('HATA',i,l); continue
        if is_=='boyut': print(i,round(sum(s for *_,s in l)/1e6,1))
        J+=l
    print('toplam MB',sum(s for *_,s in J)/1e6)
    if is_=='indir':
        with cf.ThreadPoolExecutor(10) as p: print('hata',[u for (u,o,s),ok in zip(J,p.map(lambda x:cek(x[0],x[1]),J)) if not ok])
