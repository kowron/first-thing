# prosty podgląd ortograficzny (malarz): python rysuj.py lista.json wynik.png
import numpy as np,sys,json,re,glob
from PIL import Image,ImageDraw
def load(p):
    V=[];T=[]
    for l in open(p,encoding='latin1'):
        if l.startswith('v '): V.append(l.split()[1:4])
        elif l.startswith('f '):
            f=[int(t.split('/')[0])-1 for t in l.split()[1:]]
            for i in range(1,len(f)-1): T.append((f[0],f[i],f[i+1]))
    return np.array(V,float),np.array(T)
def render(groups,view,box,W,H,out=None,img=None):
    # view 'front': x w prawo, z w górę, patrzymy od -y; 'side': y w prawo, patrzymy od +x
    tris=[];cols=[];depth=[]
    for files,color,alpha in groups:
        for p in files:
            V,T=p if isinstance(p,tuple) else load(p)
            if not len(T): continue
            P=V[T]
            n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
            if view=='front': u,v,d,nd=P[:,:,0],P[:,:,2],-P[:,:,1],-n[:,1]
            else: u,v,d,nd=P[:,:,1],P[:,:,2],P[:,:,0],n[:,0]
            m=(u.max(1)>box[0])&(u.min(1)<box[1])&(v.max(1)>box[2])&(v.min(1)<box[3])
            shade=0.35+0.65*np.abs(nd)
            c=np.outer(shade,color)
            for k in np.where(m)[0]:
                tris.append(np.stack([u[k],v[k]],1)); cols.append((*c[k].astype(int),alpha)); depth.append(d[k].mean())
    s=min(W/(box[1]-box[0]),H/(box[3]-box[2]))
    img=Image.new('RGB',(W,H),(16,18,24)); dr=ImageDraw.Draw(img,'RGBA')
    for k in np.argsort(depth):
        q=tris[k]; dr.polygon([((a-box[0])*s,H-(b-box[2])*s) for a,b in q],fill=tuple(int(x) for x in cols[k]))
    return img
