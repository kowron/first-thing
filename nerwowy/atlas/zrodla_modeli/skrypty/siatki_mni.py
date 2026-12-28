# siatki (marching cubes) z objętości MNI: Allen 3D 2020, Harvard AAN, HCP1065 -> układ BodyParts3D (mm)
import numpy as np,json,gzip,struct,glob,os,sys
from scipy import ndimage
from skimage import measure
sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty')
def nii(p):
    b=gzip.open(p).read() if p.endswith('.gz') else open(p,'rb').read()
    dim=struct.unpack('<8h',b[40:56]); dt=struct.unpack('<h',b[70:72])[0]; vox=int(struct.unpack('<f',b[108:112])[0])
    typ={2:'u1',4:'i2',8:'i4',16:'f4',64:'f8',512:'u2',768:'u4',256:'i1'}[dt]
    a=np.frombuffer(b,'<'+typ,dim[1]*dim[2]*dim[3],vox).reshape(dim[1:4],order='F')
    qf,sf=struct.unpack('<hh',b[252:256]); A=np.eye(4)
    if sf>0: A[:3]=np.array(struct.unpack('<12f',b[280:328])).reshape(3,4)
    else:
        qb,qc,qd,qx,qy,qz=struct.unpack('<6f',b[256:280]); qa=np.sqrt(max(0,1-qb*qb-qc*qc-qd*qd)); px=struct.unpack('<8f',b[76:108])
        R=np.array([[qa*qa+qb*qb-qc*qc-qd*qd,2*(qb*qc-qa*qd),2*(qb*qd+qa*qc)],[2*(qb*qc+qa*qd),qa*qa+qc*qc-qb*qb-qd*qd,2*(qc*qd-qa*qb)],[2*(qb*qd-qa*qc),2*(qc*qd+qa*qb),qa*qa+qd*qd-qb*qb-qc*qc]])
        A[:3,:3]=R*np.array([px[1],px[2],(px[0] or 1)*px[3]]); A[:3,3]=(qx,qy,qz)
    return a,A
M=np.array(json.load(open('pliki/hcp1065/mni_do_bp3d.json'))['M'])
def mesh(mask,A,sigma=0.8):
    idx=np.argwhere(mask)
    if len(idx)<20: return None
    lo=np.maximum(idx.min(0)-4,0); hi=idx.max(0)+5
    sub=np.pad(mask[lo[0]:hi[0],lo[1]:hi[1],lo[2]:hi[2]].astype(np.float32),2); sub=ndimage.gaussian_filter(sub,sigma)
    if sub.max()<=0.5: return None
    v,f,_,_=measure.marching_cubes(sub,0.5)
    T=M@A; w=(v-2+lo)@T[:3,:3].T+T[:3,3]
    # orientacja na zewnątrz
    P=w[f]; vol=(P[:,0]*np.cross(P[:,1],P[:,2])).sum()
    c=w.mean(0); vol=((P[:,0]-c)*np.cross(P[:,1]-c,P[:,2]-c)).sum()
    if vol<0: f=f[:,::-1]
    return w.astype(np.float32),f.astype(np.int32)
def save(out,items,opis):
    data={};spis=[]
    for i,(name,m,extra) in enumerate(items):
        data['v%d'%i],data['t%d'%i]=m; spis.append(dict(i=i,name=name,tris=len(m[1]),min=m[0].min(0).round(1).tolist(),max=m[0].max(0).round(1).tolist(),**extra))
    np.savez_compressed(out+'.npz',**data); json.dump(spis,open(out+'.json','w'),ensure_ascii=False)
    with open(opis,'w') as f:
        f.write('# nazwa | trójkąty (marching cubes, bez upraszczania) | zakres w układzie BP3D, mm\n')
        for s in sorted(spis,key=lambda s:s['name']): f.write(f"{s['name']} | {s['tris']} | {s['min']} .. {s['max']}\n")
        f.write(f"Razem {len(spis)} siatek, {sum(s['tris'] for s in spis)} trójkątów\n")
    print(out,len(spis),sum(s['tris'] for s in spis))
if __name__=='__main__':
    os.makedirs('pliki/w_ukladzie_bp3d',exist_ok=True)
    # Allen
    a,A=nii('pliki/allen/annotation_full.nii.gz')
    j=json.load(open('pliki/allen/ontologia.json')); names={}
    def walk(n):
        names[n['id']]=n['name']
        for ch in n.get('children',[]): walk(ch)
    for r in j['msg']: walk(r)
    items=[]; objs=ndimage.value_indices(a)
    for lab,ii in sorted(objs.items()):
        lab=int(lab)
        if not lab or names.get(lab,'').startswith('white matter of forebrain'): continue
        lo=np.array([x.min() for x in ii]); hi=np.array([x.max() for x in ii])+1
        sub=a[lo[0]:hi[0],lo[1]:hi[1],lo[2]:hi[2]]==lab
        A2=A.copy(); A2[:3,3]=A[:3,:3]@lo+A[:3,3]
        m=mesh(sub,A2,0.6)
        if m: items.append((names[lab],m,dict(etykieta=lab)))
    save('pliki/w_ukladzie_bp3d/allen2020',items,'struktury_allen2020.txt')
    # AAN
    a,A=nii('pliki/aan/AAN_Brainstem_MNI152_1mm_v2p0.nii')
    lut={int(l.split()[0]):l.split()[1] for l in open('pliki/aan/AAN_Brainstem_v2p0_Color_LUT_FreeSurfer.txt') if l.strip() and l.split()[0]!='0'}
    items=[]
    for lab in np.unique(a):
        if lab==0: continue
        m=mesh(a==lab,A,0.5)
        if m: items.append((lut.get(int(lab),str(lab)),m,dict(etykieta=int(lab))))
    save('pliki/w_ukladzie_bp3d/aan',items,'struktury_harvard_aan.txt')
    # HCP1065
    items=[]
    for p in sorted(glob.glob('pliki/hcp1065/nifti/*/*.nii.gz')):
        a,A=nii(p); n=os.path.basename(p)[:-7]; g=p.split('/')[-2]
        m=mesh(a>0,A,1.0)
        if m: items.append((n,m,dict(grupa=g)))
    save('pliki/w_ukladzie_bp3d/hcp1065',items,'struktury_hcp1065.txt')
