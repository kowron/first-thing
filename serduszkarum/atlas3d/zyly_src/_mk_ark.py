"""arkusz ze zrzutów silnika: _mk_ark.py nazwa n [kolumny]"""
import sys; from PIL import Image
d='/tmp/claude-0/s/560123589124/scratchpad/t3d/podglad/zmk/'; n,k=sys.argv[1],int(sys.argv[2]); c=int(sys.argv[3]) if len(sys.argv)>3 else 3
I=[Image.open(d+f'{n}_{i}.jpg').crop((250,60,1050,730)) for i in range(k)]; w,h=I[0].size; C=Image.new('RGB',(w*c,h*((k+c-1)//c)))
for i,x in enumerate(I): C.paste(x,((i%c)*w,i//c*h))
C.thumbnail((2000,2000)); C.save(d+n+'.png')
