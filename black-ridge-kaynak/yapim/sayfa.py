import sys;from PIL import Image
n=sys.argv[2:];c=int(sys.argv[1]);I=[Image.open(f's/{x}.jpg') for x in n];w,h=I[0].size;r=(len(I)+c-1)//c;s=min(1,1920/(w*c));w2,h2=int(w*s),int(h*s);o=Image.new('RGB',(w2*c,h2*r))
for i,x in enumerate(I):o.paste(x.resize((w2,h2)),(i%c*w2,i//c*h2))
o.save('s/_.jpg',quality=88)
