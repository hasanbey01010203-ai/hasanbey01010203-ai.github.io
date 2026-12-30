# ot atlası: koyu ot türlerini açıp paketler
import os,subprocess
B='/tmp/claude-0/s/992365255659/scratchpad/br/';K=B+'ktx/KTX-Software-4.3.2-Linux-x86_64/';env=dict(os.environ,LD_LIBRARY_PATH=K+'lib')
r=subprocess.run([K+'bin/toktx','--t2','--genmipmap','--target_type','RGBA','--assign_oetf','srgb','--threads','4','--encode','etc1s','--clevel','2','--qlevel','230',B+'oyun/public/doku/ot_d.ktx2',B+'tmpd/ot2_d.png'],env=env,capture_output=True,text=True);print(r.returncode,r.stderr[:300],os.path.getsize(B+'oyun/public/doku/ot_d.ktx2'))
