import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/zyly_src'); sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa')
from kg_nar_z import *
v,t=siatka('Skin'); v=v.astype(float); m=trimesh.Trimesh(v,t,process=False); c=v[t].mean(1); K=np.where((c[:,0]>-14)&(c[:,2]>630)&(c[:,2]<1445))[0]; n=m.face_normals[K]
gl=np.zeros(len(K))
for d in (n, n*.5+[.3,-.6,.1], n*.5+[.6,.2,-.2], n*.4+[.1,.7,.3], n*.6+[.2,-.3,.6]):
    d=d/np.linalg.norm(d,axis=1)[:,None]; ok=(d*n).sum(1)>.15; o=c[K]+n*.05
    _,ir,_=m.ray.intersects_location(o,d); k=np.bincount(ir,minlength=len(K))%4; gl+=np.where(ok,np.where(k==0,1,np.where(k==2,-1,0)),0)
Z=K[gl>0]; print(len(K),len(Z),'niepewne',(gl==0).sum()); vv,tt=wytnij(v,t,np.isin(np.arange(len(v)),np.unique(t[Z])))
u,inv=np.unique(t[Z],return_inverse=True); tt=inv.reshape(-1,3); vv=v[u]; np.savez(T3+'/cache/kg_skora_zewn.npz',v=vv,t=tt)
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
S=trimesh.Trimesh(vv,tt,process=False); f,A=plt.subplots(1,4,figsize=(22,8))
for a,z in zip(A[:3],(1180,1100,740)):
    s=S.section([0,0,1],[0,0,z])
    for e in s.discrete: a.plot(e[:,0],e[:,1],'-',lw=.8)
    a.set_title(z); a.set_aspect('equal'); a.invert_yaxis()
X,Y=np.meshgrid(np.arange(20,150,2.),np.arange(1120,1300,2.)); O=np.c_[X.ravel(),np.full(X.size,-330.),Y.ravel()]; l,ir,_=S.ray.intersects_location(O,np.tile([0,1.,0],(len(O),1)),multiple_hits=False); H=np.full(X.size,np.nan); H[ir]=l[:,1]; H=H.reshape(X.shape)
from scipy.ndimage import gaussian_filter as g
H2=np.where(np.isnan(H),-150,H); A[3].imshow((g(H2,1)-g(H2,5))[::-1],extent=(20,150,1120,1300),cmap='RdBu',vmin=-3,vmax=3); plt.savefig(T3+'/podglad/zkg_sut.png',dpi=50)
