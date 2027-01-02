# doprecyzowanie MNI->BP3D po budowie wewnętrznej: nasze bryły (CC, komory, jądra...) mają trafiać w odpowiednią tkankę wzorca
import numpy as np,json,sys
from scipy import ndimage,optimize
sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty')
from rejestracja_mni import nii,mesh,sample,el
g,A=nii('pliki/mni152/mni_icbm152_gm_tal_nlin_asym_09a.nii'); w,_=nii('pliki/mni152/mni_icbm152_wm_tal_nlin_asym_09a.nii')
k=255 if (g+w).max()>2 else 1; g=ndimage.gaussian_filter(g/k,0.7); w=ndimage.gaussian_filter(w/k,0.7); m=np.clip(g+w,0,1)
tk=dict(wm=w,gm=g,csf=1-m,mozg=ndimage.gaussian_filter((m>0.5).astype(np.float32),1.5))
def inside(n,num=1500):
    # punkty z wnętrza bryły: próbki powierzchni cofnięte o 0,8 mm wzdłuż normalnej
    V,T=mesh(n); P=V[T]; N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); a=np.linalg.norm(N,axis=1); N=N/(a[:,None]+1e-12)
    vol=(P[:,0]*np.cross(P[:,1],P[:,2])).sum()/6; N*=np.sign(vol or 1)
    rng=np.random.default_rng(0); i=rng.choice(len(T),num,p=a/a.sum()); r=np.sqrt(rng.random(num))[:,None]; s=rng.random(num)[:,None]
    return (1-r)*P[i,0]+r*(1-s)*P[i,1]+r*s*P[i,2]-0.8*N[i]
SPEC=[('corpus callosum','wm',3),('left lateral ventricle','csf',2),('right lateral ventricle','csf',2),('third ventricle','csf',1),('fourth ventricle','csf',1),
 ('left internal capsule','wm',1),('right internal capsule','wm',1),('left caudate nucleus','gm',1),('right caudate nucleus','gm',1),('left hippocampus','gm',1),('right hippocampus','gm',1),
 ('pons','mozg',2),('midbrain','mozg',1),('medulla oblongata','mozg',2),('cerebellum','mozg',1),('left thalamus','mozg',1),('right thalamus','mozg',1)]
pts=[(inside(n),t,w_,n) for n,t,w_ in SPEC if n in el]
print('brak',[n for n,_,_ in SPEC if n not in el])
M0=np.array(json.load(open('pliki/hcp1065/mni_do_bp3d.json'))['M'])
def mat(p,M):
    # poprawka w układzie BP3D wokół środka mózgowia: przesunięcie, obroty, skale
    c=np.array([0,-85,1550.]); tx,ty,tz,rx,ry,rz,sx,sy,sz=p
    def R(a,i,j):
        r=np.eye(3); r[i,i]=r[j,j]=np.cos(a); r[i,j]=-np.sin(a); r[j,i]=np.sin(a); return r
    L=R(rx/50,1,2)@R(ry/50,2,0)@R(rz/50,0,1)@np.diag([1+sx/50,1+sy/50,1+sz/50])
    D=np.eye(4); D[:3,:3]=L; D[:3,3]=c-L@c+np.array([tx,ty,tz]); return D@M
def score(M,detail=False):
    Mi=np.linalg.inv(M); tot=0;wt=0;out=[]
    for P,t,w_,n in pts:
        q=P@Mi[:3,:3].T+Mi[:3,3]; v=(q-A[:3,3])@np.linalg.inv(A[:3,:3]).T
        val=ndimage.map_coordinates(tk[t],v.T,order=1,mode='constant',cval=1.0 if t=='csf' else 0.0)
        tot+=w_*val.mean(); wt+=w_; out.append((n,t,round(float(val.mean()),2)))
    return (tot/wt,out) if detail else tot/wt
s0,d0=score(M0,True); print('przed',round(s0,3))
best=None
for start in ([0]*9,[0,-6,-6,0,0,0,0,0,0],[0,-10,-9,0,0,0,0,0,0]):
    r=optimize.minimize(lambda p:-score(mat(p,M0)),start,method='Powell',options=dict(maxiter=6,xtol=0.2,ftol=1e-4,direc=np.eye(9)*2))
    print('start',start[1:3],'-> wynik',round(-r.fun,3),r.x.round(1),flush=True)
    if best is None or r.fun<best.fun: best=r
M=mat(best.x,M0); s1,d1=score(M,True); print('po',round(s1,3))
for a,b in zip(d0,d1): print(f'  {a[0]:26s} {a[1]:5s} przed {a[2]:.2f} po {b[2]:.2f}')
print('M=',M.round(4).tolist()); print('AC ->',M[:3,3].round(1))
json.dump(dict(M=M.tolist(),uwaga='bp3d_mm = M @ [x,y,z,1]_MNI152(ICBM2009a); obrys mózgowia + dopasowanie tkanek do brył wewnętrznych'),open('pliki/hcp1065/mni_do_bp3d.json','w'),ensure_ascii=False,indent=1)
