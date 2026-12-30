import glob,os,sys,json
from PIL import Image,ImageDraw
on=sys.argv[1] if len(sys.argv)>1 else ''; L=sorted(f for f in glob.glob('ik/*.png') if os.path.basename(f).startswith(on) and (on or not os.path.basename(f).startswith('_'))); n=10; im=Image.new('RGBA',(n*128,(len(L)+n-1)//n*128),(0,0,0,0))
for i,f in enumerate(L): im.alpha_composite(Image.open(f).convert('RGBA'),(i%n*128,i//n*128))
if not on: im.save('oyun/public/ikon.webp',quality=86); json.dump([os.path.basename(f)[:-4] for f in L],open('oyun/public/ikon.json','w'))
z=Image.new('RGBA',im.size,(70,74,78,255)); z.alpha_composite(im); d=ImageDraw.Draw(z)
for i,f in enumerate(L): d.text((i%n*128+3,i//n*128+3),os.path.basename(f)[:-4],fill='yellow')
z.convert('RGB').save('s/ikon.jpg',quality=88)
