import numpy as np,sys
from PIL import Image,ImageDraw
sys.argv=['x']
exec(open('skrypty/mni_do_bp3d.py').read().split("allp=")[0])
def mid(P,w=2.0): return P[np.abs(P[:,0])<w]
for n,p in [('CC','commissural/CC'),('AC','commissural/AC')]:
    q=mid(pts('pliki/hcp1065/nifti/%s.nii.gz'%p)); print(n,'MNI midline n=',len(q),q.min(0).round(1),q.max(0).round(1))
for n in ['corpus callosum','anterior commissure','posterior commissure','pons','midbrain','medulla oblongata','optic chiasm','fornix of forebrain']:
    q=obj(n); m=q[np.abs(q[:,0])<2]; print(n,'BP3D y,z',q.min(0)[1:].round(1),q.max(0)[1:].round(1),'| midline centre',m.mean(0).round(1) if len(m) else None)
img=Image.new('RGB',(1000,500),'black'); d=ImageDraw.Draw(img)
def plot(P,ox,oy,col,fy=1,fz=1):
    for y,z in P[:,1:]: d.point((ox+fy*y*3,oy-fz*z*3),fill=col)
cc=mid(pts('pliki/hcp1065/nifti/commissural/CC.nii.gz')); plot(cc,300,300,(255,255,0))
q=mid(obj('corpus callosum')); 
for x,y,z in q: d.point((750+y*0+ (y+85)*3, 250-(z-1564)*3),fill=(0,255,255))
img.save('pliki/hcp1065/cc_przekroj.png')
