import sys
from PIL import Image
k=sys.argv[1]; fs=sys.argv[2].split(','); kol=int(sys.argv[3]) if len(sys.argv)>3 else 2
I=[Image.open(f'podglad/{k}/{f}.jpg') for f in fs]; w=int(sys.argv[4]) if len(sys.argv)>4 else 960; h=max(round(i.height*w/i.width) for i in I)
W=Image.new('RGB',(w*kol,h*((len(I)+kol-1)//kol)))
for i,x in enumerate(I): W.paste(x.resize((w,round(x.height*w/x.width))),((i%kol)*w,(i//kol)*h))
W.save(f'podglad/{k}/ark.jpg',quality=86)
