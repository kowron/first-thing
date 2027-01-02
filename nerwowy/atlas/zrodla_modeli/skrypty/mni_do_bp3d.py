# przybliżone przekształcenie MNI152 -> BodyParts3D (skala i przesunięcie na oś, z obrysu mózgowia)
import numpy as np,glob,sys,json
sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty')
from atlasy_mni import nii
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for l in (x for f in ('isa','partof') for x in open(B+f+'_element_parts.txt')):
    p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def obj(n):
    V=[]
    for f in sorted(el[n]):
        for l in open(B+'isa_BP3D_4.0_obj_99/%s.obj'%f):
            if l.startswith('v '): V.append(l.split()[1:4])
    return np.array(V,float)
def pts(p):
    a,A,_=nii(p); i=np.argwhere(a>0); return i@A[:3,:3].T+A[:3,3]
allp=np.vstack([pts(p) for p in glob.glob('pliki/hcp1065/nifti/*/*.nii.gz') if '/cranial_nerve/' not in p])
lo,hi=np.percentile(allp,0.01,axis=0),np.percentile(allp,99.99,axis=0)
brain=obj('brain'); blo,bhi=brain.min(0),brain.max(0)
print('MNI obrys traktów',lo.round(1),hi.round(1)); print('BP3D obrys mózgowia',blo.round(1),bhi.round(1))
F=np.diag([-1.,-1.,1.])   # MNI x w prawo, y do przodu -> BP3D x w lewo, y do tyłu
flo,fhi=np.minimum(F@lo,F@hi),np.maximum(F@lo,F@hi)
S=(bhi-blo)/(fhi-flo); T=(blo+bhi)/2-S*(flo+fhi)/2
print('skala',S.round(3),'przesunięcie',T.round(2))
def m(P): return (P@F.T)*S+T
json.dump(dict(F=F.tolist(),S=S.tolist(),T=T.tolist(),uwaga='bp3d_mm = S*(F@mni_mm)+T; dopasowanie z obrysu, przybliżone'),open('pliki/hcp1065/mni_do_bp3d.json','w'),ensure_ascii=False,indent=1)
from scipy.spatial import cKDTree
def cmp(tr,name):
    P=m(pts(tr)); Q=obj(name); d=cKDTree(P).query(Q)[0]
    print(f'{name:28s} środek trakt {P.mean(0).round(1)}  BP3D {((Q.min(0)+Q.max(0))/2).round(1)}  mediana BP3D->trakt {np.median(d):.1f} mm p90 {np.quantile(d,.9):.1f}')
cmp('pliki/hcp1065/nifti/commissural/AC.nii.gz','anterior commissure')
cmp('pliki/hcp1065/nifti/commissural/CC.nii.gz','corpus callosum')
cmp('pliki/hcp1065/nifti/cranial_nerve/CNII_L.nii.gz','left optic nerve')
cmp('pliki/hcp1065/nifti/projection/CST_L.nii.gz','left internal capsule')
cmp('pliki/hcp1065/nifti/projection/F_L.nii.gz','left fornix of forebrain')
cmp('pliki/hcp1065/nifti/cerebellum/MCP.nii.gz','pons')

print('--- dopasowanie z przekroju pośrodkowego ciała modzelowatego (2D: y,z) ---')
cc=m0=pts('pliki/hcp1065/nifti/commissural/CC.nii.gz'); cc=cc[np.abs(cc[:,0])<1.5][:,1:]
q=obj('corpus callosum'); q=q[np.abs(q[:,0])<1.5][:,1:]
X=cc*np.array([-1,1]); 
def um(X,Y):
    mx,my=X.mean(0),Y.mean(0); U,D,Vt=np.linalg.svd((Y-my).T@(X-mx)/len(X)); E=np.eye(2)
    if np.linalg.det(U@Vt)<0:E[1,1]=-1
    R=U@E@Vt; s=np.trace(np.diag(D)@E)/((X-mx)**2).sum(1).mean(); return s,R,my-s*R@mx
s=1.0;R=np.eye(2);t=q.mean(0)-X.mean(0); Tq=cKDTree(q)
for it in range(80):
    Z=s*X@R.T+t; d,j=Tq.query(Z); d2,j2=cKDTree(Z).query(q)
    k=d<=np.quantile(d,.9); s,R,t=um(np.vstack([X[k],X[j2]]),np.vstack([q[j[k]],q]))
Z=s*X@R.T+t
print('skala',round(s,3),'pochylenie°',round(float(np.degrees(np.arctan2(R[1,0],R[0,0]))),2),'przes',t.round(2),'mediana',np.median(Tq.query(Z)[0]).round(2),np.median(cKDTree(Z).query(q)[0]).round(2))
M=np.eye(4); M[0,0]=-s; M[1:3,1:3]=s*R@np.diag([-1,1]); M[0,3]=-0.7; M[1:3,3]=t
json.dump(dict(M=M.tolist(),uwaga='bp3d_mm = M @ [x,y,z,1]_mni; dopasowanie 2D do ciała modzelowatego; skala w osi x przyjęta jak w y/z; przybliżone'),open('pliki/hcp1065/mni_do_bp3d.json','w'),ensure_ascii=False,indent=1)
def m2(P): return P@M[:3,:3].T+M[:3,3]
for tr,n in [('commissural/AC','anterior commissure'),('commissural/CC','corpus callosum'),('cranial_nerve/CNII_L','left optic nerve'),('projection/F_L','left fornix of forebrain'),('projection/CST_L','left internal capsule'),('cerebellum/MCP','pons'),('projection/CST_L','pons'),('projection/CST_L','medulla oblongata'),('projection/ML_L','pons'),('cerebellum/SCP','midbrain')]:
    P=m2(pts('pliki/hcp1065/nifti/%s.nii.gz'%tr)); Q=obj(n); d=cKDTree(P).query(Q)[0]
    lo_,hi_=Q.min(0),Q.max(0); inbox=((P>=lo_)&(P<=hi_)).all(1).mean()
    print(f'{tr:22s} vs {n:26s} mediana odl. punktów BP3D od traktu {np.median(d):5.1f} mm; udział traktu w prostopadłościanie struktury {inbox:.2f}')
