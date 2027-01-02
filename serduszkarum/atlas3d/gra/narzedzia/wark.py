# python3 wark.py nazwa kolumny szer – arkusz z podglad/w/nazwa_*.png
import sys,glob,re; from PIL import Image; n,k,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); D=__file__.rsplit('/',2)[0]+'/podglad/w/'
F=sorted(glob.glob(D+n+'_[0-9]*.png'),key=lambda f:int(re.findall(r'_(\d+)\.png',f)[0])); I=[Image.open(f).convert('RGB') for f in F]; I=[i.resize((w,round(i.height*w/i.width))) for i in I]; h=I[0].height; r=-(-len(I)//k); A=Image.new('RGB',(k*w+(k-1)*4,r*h+(r-1)*4)); [A.paste(i,((j%k)*(w+4),(j//k)*(h+4))) for j,i in enumerate(I)]; A.save(D+n+'.jpg',quality=88); print(D+n+'.jpg',A.size)
