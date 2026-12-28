import numpy as np,sys,csv
from scipy.spatial import cKDTree
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t')
        if len(p)>=3: el.setdefault(p[1].lower(),set()).add(p[2])
def obj(n):
    V=[]
    for fid in sorted(el[n]):
        for l in open(B+'isa_BP3D_4.0_obj_99/%s.obj'%fid,encoding='latin1'):
            if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
    return np.array(V)
d=np.load('pliki/z-anatomy/kosci_probki.npz')
pary={'Femur.l':'left femur','Femur.r':'right femur','Tibia.l':'left tibia','Humerus.l':'left humerus','Humerus.r':'right humerus','Sacrum':'sacrum','Atlas (C1)':'atlas','Axis (C2)':'axis',
'Mandible':'mandible','Frontal bone':'frontal bone','Occipital bone':'occipital bone','Sphenoid bone':'sphenoid bone','Temporal bone.l':'left temporal bone','Temporal bone.r':'right temporal bone',
'Hip bone.l':'left hip bone','Hip bone.r':'right hip bone','Vertebra T6':'sixth thoracic vertebra','Vertebra L3':'third lumbar vertebra','Scapula.l':'left scapula','Scapula.r':'right scapula','Calcaneus.l':'left calcaneus',
'Lens.l':'left lens','Pons.l':None,'Parietal bone.l':'left parietal bone','Clavicle.l':'left clavicle','Patella.l':'left patella','Talus.l':'left talus','Corpus callosum':'corpus callosum'}
def umeyama(X,Y,w=None):
    mx,my=X.mean(0),Y.mean(0); Xc,Yc=X-mx,Y-my
    S=Yc.T@Xc/len(X); U,D,Vt=np.linalg.svd(S); E=np.eye(3)
    if np.linalg.det(U@Vt)<0:E[2,2]=-1
    R=U@E@Vt; s=np.trace(np.diag(D)@E)/(Xc**2).sum(1).mean(); t=my-s*R@mx
    return s,R,t
def icp(X,Y,iters=60,init=None,trim=0.9):
    T=cKDTree(Y)
    if init is None:
        s=np.linalg.norm(np.ptp(Y,axis=0))/np.linalg.norm(np.ptp(X,axis=0)); R=np.eye(3); t=(Y.min(0)+Y.max(0))/2-s*(X.min(0)+X.max(0))/2
    else: s,R,t=init
    for i in range(iters):
        Z=s*X@R.T+t; dist,j=T.query(Z); keep=dist<=np.quantile(dist,trim)
        s,R,t=umeyama(X[keep],Y[j[keep]])
    Z=s*X@R.T+t; dist,_=T.query(Z); return s,R,t,dist
if __name__=='__main__':
    allX=[];allY=[];res={}
    for k,n in pary.items():
        if n is None or k not in d.files or n not in el: print('pomijam',k,n); continue
        X=d[k]*1000; Y=obj(n); s,R,t,dist=icp(X,Y)
        ang=np.degrees(np.arccos(np.clip((np.trace(R)-1)/2,-1,1)))
        print(f'{k:18s} s={s:.4f} kąt={ang:5.2f}° t={t.round(1)}  med={np.median(dist):.2f}mm p90={np.quantile(dist,.9):.2f}  nX={len(X)} nY={len(Y)}')
        res[k]=(s,R,t,X,Y,np.median(dist))
    # jedno wspólne przekształcenie z kości, które pasują najlepiej
    good=[k for k,v in res.items() if v[5]<1.5]
    X=np.vstack([res[k][3] for k in good]); Y=np.vstack([res[k][4] for k in good])
    k0=good[0]; s,R,t,dist=icp(X,Y,80,init=res[k0][:3])
    print('WSPÓLNE z',good); print('s=',s,'R=',R.round(5).tolist(),'t=',t.round(3).tolist())
    for k,v in res.items():
        Z=s*v[3]@R.T+t; dd,_=cKDTree(v[4]).query(Z); print(f'  {k:18s} med={np.median(dd):.2f} p90={np.quantile(dd,.9):.2f} max={dd.max():.1f}')
    np.savez('pliki/z-anatomy/przeksztalcenie_za_do_bp3d.npz',s=s,R=R,t=t)
