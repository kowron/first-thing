import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from tetnice import *
from scipy.spatial import cKDTree
N=json.load(open(T3+'/tetnice/glowa.json'))['nacz']; SK=Pow('Skin')
A=[(c['id']+('#%d'%c['cz'] if c['cz'] else ''),c['od'],np.array(c['os']).reshape(-1,3),np.array(c['r'])) for c in N]
print('poza skórą:')
for n,o,P,r in A:
    if 'uszna' in n or 'uszne' in n: continue
    d=P-[0,-95,0]; d[:,2]=np.where(P[:,2]>1545,P[:,2]-1545,0); d/=np.linalg.norm(d,axis=1)[:,None]
    loc,ir,_=SK.m.ray.intersects_location(P,d); k=np.bincount(ir,minlength=len(P)); m=k==0
    if m.any(): print('  ',n,m.sum(),'/',len(P),P[m][0].round(1))
    m1=k%2==1
    if m1.sum()>len(P)*.3: print('   w skórze',n,m1.sum(),'/',len(P))
print('kolizje:')
for i in range(len(A)):
    for j in range(i):
        P,Q=A[i][2],A[j][2]; 
        if (P.min(0)-Q.max(0)).max()>3 or (Q.min(0)-P.max(0)).max()>3: continue
        a=P[int(4/max(np.linalg.norm(P[1]-P[0]),.1))+1:]; b=Q[int(4/max(np.linalg.norm(Q[1]-Q[0]),.1))+1:]
        if A[j][1]==A[i][1] or not len(a) or not len(b): pass
        if not len(a) or not len(b): continue
        d,k=cKDTree(b).query(a); ra=A[i][3][-len(a):]; rb=A[j][3][-len(b):][k]; g=d-ra-rb; m=int(g.argmin())
        if g[m]<-.25*min(ra[m],rb[m])-.1 : print('  %-38s %-38s %.1f'%(A[i][0],A[j][0],g[m]),a[m].round(1))
print('prawa strona:'); S=Pow(['Right temporal bone','Right parietal bone','Frontal bone','Occipital bone','Sphenoid bone','Right zygomatic bone','Mandible','Right maxilla','Right nasal bone','Hyoid bone','Thyroid cartilage','Cricoid cartilage','Right palatine bone','Axis','Atlas','Third cervical vertebra','Fourth cervical vertebra'])
for c in N:
    P=np.array(c['os']).reshape(-1,3)*[-1,1,1]
    if not c.get('w_kosci'):
        d=S.odleglosc(P[1:]); m=d<-.3
        if m.mean()>.08: print('  w kości',c['id'],c['cz'],round(m.mean(),2),d.min().round(1),P[1:][d.argmin()].round())
    if 'usz' in c['id']: continue
    d=P-[0,-95,0]; d[:,2]=np.where(P[:,2]>1545,P[:,2]-1545,0); d/=np.linalg.norm(d,axis=1)[:,None]
    _,ir,_=SK.m.ray.intersects_location(P,d); k=np.bincount(ir,minlength=len(P)); 
    if (k==0).any(): print('  poza skórą',c['id'],c['cz'],(k==0).sum(),len(P),P[k==0][0].round())
