# küçük resim tablosu: ph modelleri için diff dokusu değil, thumb yok; doku için diff
import sys,glob,os
from PIL import Image,ImageDraw
B='/tmp/claude-0/s/992365255659/scratchpad/br/ph/t/'
ids=sorted(os.listdir(B)); W=10; S=190
im=Image.new('RGB',(W*S,(len(ids)+W-1)//W*(S+14)))
d=ImageDraw.Draw(im)
for i,k in enumerate(ids):
    p=B+k+'/diff.jpg'
    if os.path.exists(p): im.paste(Image.open(p).convert('RGB').resize((S,S)),(i%W*S,i//W*(S+14)))
    d.text((i%W*S+2,i//W*(S+14)+S+1),k,fill='white')
im.save('/tmp/claude-0/s/992365255659/scratchpad/br/doku.jpg',quality=80)
