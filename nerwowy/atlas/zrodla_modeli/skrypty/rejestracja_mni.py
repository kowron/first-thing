# rejestracja afiniczna MNI152 (ICBM 2009a) -> BodyParts3D po obrysie mózgowia; zapis macierzy 4x4
import numpy as np,json,struct,sys
from scipy import ndimage
from scipy.spatial import cKDTree
def nii(p):
    b=open(p,'rb').read(); dim=struct.unpack('<8h',b[40:56]); dt=struct.unpack('<h',b[70:72])[0]; vox=int(struct.unpack('<f',b[108:112])[0])
    slope,inter=struct.unpack('<ff',b[112:120]); typ={2:'u1',4:'i2',8:'i4',16:'f4',64:'f8',512:'u2',256:'i1'}[dt]
    a=np.frombuffer(b,'<'+typ,dim[1]*dim[2]*dim[3],vox).reshape(dim[1:4],order='F').astype(np.float32)
    if slope not in (0,1): a=a*slope+inter
    qf,sf=struct.unpack('<hh',b[252:256]); A=np.eye(4)
    if sf>0: A[:3]=np.array(struct.unpack('<12f',b[280:328])).reshape(3,4)
    else:
        qb,qc,qd,qx,qy,qz=struct.unpack('<6f',b[256:280]); qa=np.sqrt(max(0,1-qb*qb-qc*qc-qd*qd)); px=struct.unpack('<8f',b[76:108])
        R=np.array([[qa*qa+qb*qb-qc*qc-qd*qd,2*(qb*qc-qa*qd),2*(qb*qd+qa*qc)],[2*(qb*qc+qa*qd),qa*qa+qc*qc-qb*qb-qd*qd,2*(qc*qd-qa*qb)],[2*(qb*qd-qa*qc),2*(qc*qd+qa*qb),qa*qa+qd*qd-qb*qb-qc*qc]])
        A[:3,:3]=R*np.array([px[1],px[2],(px[0] or 1)*px[3]]); A[:3,3]=(qx,qy,qz)
    return a,A
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def mesh(n):
    V=[];T=[]
    for f in sorted(el[n]):
        base=len(V)
        for l in open(B+'isa_BP3D_4.0_obj_99/%s.obj'%f):
            if l.startswith('v '): V.append(l.split()[1:4])
            elif l.startswith('f '):
                q=[int(t.split('/')[0])-1+base for t in l.split()[1:]]
                for i in range(1,len(q)-1): T.append((q[0],q[i],q[i+1]))
    return np.array(V,float),np.array(T)
def sample(V,T,step=0.6):
    P=V[T]; a=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2
    rng=np.random.default_rng(0); n=int(a.sum()/step**2*2); i=rng.choice(len(T),n,p=a/a.sum())
    r=np.sqrt(rng.random(n))[:,None]; s=rng.random(n)[:,None]
    return (1-r)*P[i,0]+r*(1-s)*P[i,1]+r*s*P[i,2]
def envelope(mask,origin,h=1.0):
    m=ndimage.binary_closing(np.pad(mask,8),iterations=4); m=ndimage.binary_fill_holes(m)
    surf=m&~ndimage.binary_erosion(m)
    return (np.argwhere(surf)-8)*h+origin
def bp_envelope():
    P=sample(*mesh('brain')); o=P.min(0); I=np.floor(P-o).astype(int); m=np.zeros(I.max(0)+1,bool); m[tuple(I.T)]=1
    return envelope(m,o+0.5)
def mni_envelope():
    g,A=nii('pliki/mni152/mni_icbm152_gm_tal_nlin_asym_09a.nii'); w,_=nii('pliki/mni152/mni_icbm152_wm_tal_nlin_asym_09a.nii')
    s=g+w; s=s/(255 if s.max()>2 else 1)
    m=s>0.5; lab,n=ndimage.label(m); m=lab==np.argmax(ndimage.sum(m,lab,range(1,n+1)))+1
    Q=envelope(m,np.zeros(3)); return Q@A[:3,:3].T+A[:3,3], A
if __name__=='__main__':
    Y=bp_envelope(); X,A=mni_envelope(); print('MNI affine',A.round(2).tolist()); print('obrys MNI',X.min(0),X.max(0),'BP3D',Y.min(0),Y.max(0))
    rng=np.random.default_rng(1); X=X[rng.choice(len(X),20000,replace=False)]; Ys=Y[rng.choice(len(Y),20000,replace=False)]
    F=np.diag([-1.,-1.,1.]); Xf=X@F
    S=np.ptp(Ys,axis=0)/np.ptp(Xf,axis=0); M=np.eye(4); M[:3,:3]=np.diag(S)@F; M[:3,3]=(Ys.min(0)+Ys.max(0))/2-S*(Xf.min(0)+Xf.max(0))/2
    Xh=np.c_[X,np.ones(len(X))]; TY=cKDTree(Ys)
    for it in range(120):
        Z=Xh@M[:3].T; d1,j1=TY.query(Z); d2,j2=cKDTree(Z).query(Ys)
        k1=d1<=np.quantile(d1,.85); k2=d2<=np.quantile(d2,.85)
        P=np.vstack([Xh[k1],Xh[j2[k2]]]); Q=np.vstack([Ys[j1[k1]],Ys[k2]])
        M[:3]=np.linalg.lstsq(P,Q,rcond=None)[0].T
    print('M=',M.round(4).tolist()); print('odległość obrysów mediana',np.median(d1).round(2),np.median(d2).round(2),'p90',np.quantile(d1,.9).round(2))
    sv=np.linalg.svd(M[:3,:3])[1]; print('skale główne',sv.round(3))
    json.dump(dict(M=M.tolist(),uwaga='bp3d_mm = M @ [x,y,z,1]_MNI152(ICBM2009a); rejestracja afiniczna po obrysie mózgowia'),open('pliki/hcp1065/mni_do_bp3d.json','w'),ensure_ascii=False,indent=1)
    m=lambda P:P@M[:3,:3].T+M[:3,3]
    print('AC (MNI 0,0,0) ->',m(np.zeros((1,3))).round(1),' BP3D spoidło przednie ~ [-0.1 -102 1553]')
