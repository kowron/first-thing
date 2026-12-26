import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa'); sys.path.insert(0,sys.path[1] if 0 else '/tmp/claude-0/s/560123589124/scratchpad/t3d/zyly_src')
from kg_nar_z import *
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
q,g,n=skora([ks(900,0),ks(900,90),tul(60,1200)]); print(g,n.round(1)); print('wodoszczelna', trimesh.Trimesh(*siatka('Skin'),process=False).is_watertight)
Z=[1290,1240,1200,1160,1130,1100,1040,960,880,800,775,740]
f,A=plt.subplots(3,4,figsize=(20,15))
import json
B=json.load(open(T3+'/cache/kg_zyly_osie.json'))
for a,z in zip(A.flat,Z):
    s=SK.m.section([0,0,1],[0,0,z])
    for e in s.discrete: a.plot(e[:,0],e[:,1],'k-',lw=.8)
    s=MU.m.section([0,0,1],[0,0,z])
    if s is not None:
        for e in s.discrete: a.plot(e[:,0],e[:,1],'-',color='#c55',lw=.5)
    m=abs(TX[:,2]-z)<1; a.scatter(TX[m,0],TX[m,1],s=(TR[m]*2)**2*2,c='r')
    for k,v in B.items():
        for w in v[:1]:
            P=np.array(w['os']); j=np.argmin(abs(P[:,2]-z))
            if abs(P[j,2]-z)<4: a.plot(*P[j,:2],'bo',ms=5); a.text(*P[j,:2],k,fontsize=7,color='b')
    a.set_title(f'z={z}'); a.set_aspect('equal'); a.invert_yaxis(); x0=np.interp(z,_OS[:,0],_OS[:,1]) if 0 else sr(z)[0]
    a.set_xlim(60 if z>1080 else x0-60, x0+75); a.set_ylim(20,-190); a.grid(alpha=.3)
plt.tight_layout(); plt.savefig(T3+'/podglad/zkg_prz.png',dpi=60)
