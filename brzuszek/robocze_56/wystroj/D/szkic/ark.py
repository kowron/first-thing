import sys
from PIL import Image
out=sys.argv[1];h=int(sys.argv[2]);crop=sys.argv[3]  # crop: ułamek wysokości albo 1
ims=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
c=float(crop);ims=[i.crop((0,0,i.size[0],int(i.size[1]*c))) for i in ims]
ims=[i.resize((int(i.size[0]*h/i.size[1]),h),Image.LANCZOS) for i in ims]
S=Image.new('RGB',(sum(i.size[0]+10 for i in ims)-10,h),'white');x=0
for i in ims:S.paste(i,(x,0));x+=i.size[0]+10
S.save(out);print(S.size)
