import json,gzip,math,numpy as np
d=json.load(open('oyun/public/veri/harita.json')); N=d['N']; b=np.frombuffer(gzip.decompress(open('oyun/public/veri/h.bin','rb').read()) if open('oyun/public/veri/h.bin','rb').read(2)==b'\x1f\x8b' else open('oyun/public/veri/h.bin','rb').read(),np.uint8)
q=b[:N*N].astype(np.uint32)|(b[N*N:2*N*N].astype(np.uint32)<<8); q=(np.cumsum(q.reshape(N,N),axis=1)&65535); H=d['min']+q*(d['max']-d['min'])/65535
def h(x,z): u=(x+768)/1.5; v=(z+768)/1.5; i,j=int(u),int(v); a,c=u-i,v-j; return (H[j,i]*(1-a)+H[j,i+1]*a)*(1-c)+(H[j+1,i]*(1-a)+H[j+1,i+1]*a)*c
if __name__=='__main__':
    for k in ('siginakA','siginakB','magara'):
        x,y,z,_,_,r=d['yer'][k]; c,s=math.cos(r),math.sin(r); print(k,x,y,z,r)
        for lx in (-20,-10,0,10,20): print('  x',lx,' '.join('%5.1f'%(h(x+lx*c+lz*s,z-lx*s+lz*c)-y) for lz in (12,6,3,0,-3,-6,-9,-12,-16,-20,-25,-30,-40,-50,-60)))
