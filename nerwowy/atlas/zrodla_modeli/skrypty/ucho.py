import numpy as np,glob,os,json,sys
sys.path.insert(0,sys.argv[1]); from rysuj import render
from PIL import Image,ImageDraw
def ply(p):
    b=open(p,'rb').read(); i=b.index(b'end_header\n')+11; h=b[:i].decode('latin1').split('\n')
    nv=int([l for l in h if l.startswith('element vertex')][0].split()[2]); nf=int([l for l in h if l.startswith('element face')][0].split()[2])
    props=[]; cur=None
    for l in h:
        if l.startswith('element'): cur=l.split()[1]
        elif l.startswith('property') and cur=='vertex': props.append(l.split()[1:])
    T={'float':'<f4','double':'<f8','uchar':'u1','int':'<i4','uint':'<u4'}
    vd=np.dtype([(n,T[t]) for t,n in props]); v=np.frombuffer(b,vd,nv,i); V=np.stack([v['x'],v['y'],v['z']],1).astype(float)
    fd=np.dtype([('n','u1'),('a','<i4',3)]); f=np.frombuffer(b,fd,nf,i+nv*vd.itemsize); assert (f['n']==3).all()
    return V,f['a'].copy()
D='pliki/openear/ALPHA/'
M={os.path.basename(p)[:-4]:ply(p) for p in sorted(glob.glob(D+'*.ply'))}
for k,(V,T) in M.items(): print(f'{k:28s} {len(T):8d} zakres {V.min(0).round(1)} .. {V.max(0).round(1)}  rozmiar {np.ptp(V,axis=0).round(1)}')
col=dict(Carotis=(220,60,60),Sinus_Dura=(80,120,230),Facial_Nerve=(255,210,60),Cochleo_Vestibular_Nerve=(255,170,40),Chorda_Tympani=(250,250,150),External_Auditory_Canal=(200,160,130),
  Incus=(120,230,230),Malleus=(240,240,240),Stapes=(120,240,120),Scala_Tympani=(230,110,220),Scala_Vestibuli=(160,100,240),Round_Window=(255,0,0),Tympanic_Membrane=(180,220,180))
def rot(V,ax):
    return V[:,list(ax)]
inner=['Scala_Tympani','Scala_Vestibuli','Stapes','Incus','Malleus','Tympanic_Membrane','Round_Window']
def panel(names,perm,W=600,H=600):
    allv=np.vstack([M[n][0][:,list(perm)] for n in names]); c=(allv.min(0)+allv.max(0))/2; r=max(np.ptp(allv,axis=0))*0.55
    g=[([(M[n][0][:,list(perm)],M[n][1])],col[n],255) for n in names]
    return render(g,'front',(c[0]-r,c[0]+r,c[2]-r,c[2]+r),W,H)
img=Image.new('RGB',(1800,1200),(16,18,24))
rest=[n for n in M if n!='Sinus_Dura']
for i,perm in enumerate([(0,1,2),(1,2,0),(2,0,1)]):
    img.paste(panel(rest,perm),(600*i,0)); img.paste(panel(inner,perm),(600*i,600))
img.save('pliki/openear/podglad_ALPHA.png')
