import sys; from PIL import Image
D='/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/wejscie/z/'; h=int(sys.argv[2]); I=[Image.open(D+f+'.png').convert('RGB') for f in sys.argv[3:]]; I=[i.resize((int(i.width*h/i.height),h)) for i in I]; n=int(sys.argv[1]); R=[I[k:k+n] for k in range(0,len(I),n)]
W=Image.new('RGB',(max(sum(i.width+6 for i in r) for r in R),len(R)*(h+6))); 
for y,r in enumerate(R):
    x=0
    for i in r: W.paste(i,(x,y*(h+6))); x+=i.width+6
W.save(D+'a.jpg',quality=88)
