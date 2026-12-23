# podgląd przekrojów pola (tylko do budowy)
import numpy as np, sys; from PIL import Image, ImageDraw; T='/tmp/claude-0/s/560123589124/scratchpad/'; N=np.load(T+'t3d/cache/su_pole.npz'); L=N['L'].astype('f4'); Z=N['zeby'].astype('f4'); x0=N['x0']; H=.5; M=-.65
def ob(a,z): 
    im=np.zeros(a.shape+(3,),'u1'); im[...]=np.where((a<0)[...,None],[255,225,205],[190,80,90]); im[z<0]=[245,245,235]; im[np.abs(a)<.3]=[60,10,20]; return Image.fromarray(im[::-1].copy()).resize((a.shape[1]*3,a.shape[0]*3),0)
def sag(X): i=round((M+X-x0[0])/H); return ob(L[i].T,Z[i].T)
def cor(y): j=round((y-x0[1])/H); return ob(L[:,j].T,Z[:,j].T)
def hor(z): k=round((z-x0[2])/H); return ob(L[:,:,k].T,Z[:,:,k].T)
I=[sag(0),sag(9),sag(20)]; w=sum(i.width for i in I); A=Image.new('RGB',(w+20,I[0].height)); x=0
for i in I: A.paste(i,(x,0)); x+=i.width+10
A.save(T+'su/s.png'); I=[cor(y) for y in (-178,-172,-165,-155,-145,-135,-125,-115,-108)]; w=I[0].width; h=I[0].height; A=Image.new('RGB',(w*5,h*2))
for n,i in enumerate(I): A.paste(i,(n%5*w,n//5*h))
A.save(T+'su/c.png'); I=[hor(z) for z in (1462,1453,1447,1440,1430,1420,1412,1402,1394,1386)]; w=I[0].width; h=I[0].height; A=Image.new('RGB',(w*5,h*2))
for n,i in enumerate(I): A.paste(i,(n%5*w,n//5*h))
A.save(T+'su/h.png')
