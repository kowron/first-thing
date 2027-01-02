import sys; from PIL import Image
K='/tmp/claude-0/s/560123589124/scratchpad/t3d/podglad/oddk/'; L=[Image.open(K+n+'.jpg').resize((720,640)) for n in sys.argv[2:]]; W=Image.new('RGB',(2160,640*((len(L)+2)//3)))
for i,x in enumerate(L): W.paste(x,((i%3)*720,(i//3)*640))
W.save(K+sys.argv[1]+'.jpg',quality=86)
