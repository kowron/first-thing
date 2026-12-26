import sys
from PIL import Image
k=sys.argv[1]; H=int(sys.argv[2]); rows=[r.split(',') for r in sys.argv[3:]]; R=[]
for r in rows:
    I=[]
    for f in r:
        try: i=Image.open(f'podglad/{k}/{f}.jpg'); I.append(i.resize((round(i.width*H/i.height),H)))
        except Exception as e: print('brak',f)
    R.append(I)
W=Image.new('RGB',(max(sum(i.width+8 for i in r) for r in R if r),(H+8)*len(R)))
for y,r in enumerate(R):
    x=0
    for i in r: W.paste(i,(x,y*(H+8))); x+=i.width+8
W.save(f'podglad/{k}/ark.jpg',quality=87); print(W.size)
