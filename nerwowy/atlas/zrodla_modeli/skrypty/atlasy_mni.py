# czyta NIfTI bez nibabel; wypisuje etykiety atlasu AAN i objętości traktów HCP1065
import numpy as np,gzip,struct,glob,os
def nii(p):
    b=gzip.open(p).read() if p.endswith('.gz') else open(p,'rb').read()
    e='<' if struct.unpack('<i',b[:4])[0]==348 else '>'
    dim=struct.unpack(e+'8h',b[40:56]); dt=struct.unpack(e+'h',b[70:72])[0]; vox=struct.unpack(e+'f',b[108:112])[0]
    slope,inter=struct.unpack(e+'ff',b[112:120])
    typ={2:'u1',4:'i2',8:'i4',16:'f4',64:'f8',512:'u2',768:'u4',256:'i1'}[dt]
    n=dim[1]*dim[2]*dim[3]
    a=np.frombuffer(b,e+typ,n,int(vox)).reshape(dim[1:4],order='F')
    qf,sf=struct.unpack(e+'hh',b[252:256])
    A=np.eye(4); A[:3]=np.array(struct.unpack(e+'12f',b[280:328])).reshape(3,4)
    if slope not in (0,1): a=a*slope+inter
    return a,A,(qf,sf)
if __name__=='__main__':
    a,A,c=nii('pliki/aan/AAN_Brainstem_MNI152_1mm_v2p0.nii')
    print('AAN',a.shape,a.dtype,c); print(A.round(2).tolist())
    lab,cnt=np.unique(a,return_counts=True); print({int(l):int(n) for l,n in zip(lab,cnt) if l})
    for p in sorted(glob.glob('pliki/hcp1065/nifti/*/*.nii.gz'))[:2]+sorted(glob.glob('pliki/hcp1065/nifti/cranial_nerve/CNV_L*'))+sorted(glob.glob('pliki/hcp1065/nifti/projection/ML_L*')):
        a,A,c=nii(p); print(os.path.basename(p),a.shape,a.dtype,float(a.max()),int((a>0).sum()),A[:3].round(1).tolist())
