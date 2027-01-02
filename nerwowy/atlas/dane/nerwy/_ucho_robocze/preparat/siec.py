"""wspólne: siatka punktów w układzie ciała, próbkowanie prawdziwej kości OpenEar, pola odległości brył"""
import sys, os; from uklad import ROB, A as A_; sys.path+=[A_+'/dane/nerwy',A_+'/narzedzia',A_+'/dane/nerwy/_ucho_robocze',A_+'/oko/model']
import numpy as np, scipy.ndimage as nd, trimesh, time, os
from uklad import vox_do_ciala, ciala_do_vox, KS, M as M_, T as T_, VOX, ORG
from _bryly_wspolne import Siec, smin, smax, linia, wczytaj_tk, wczytaj_bryly, obj, zwrot, normalne, cien, czesci, przytnij, rura, zloz, czysta, szum2
import wspolne as OK_
T0=time.time(); log=lambda *a: print(f'{time.time()-T0:6.1f}',*a,flush=True)
SEG=np.load(os.path.dirname(os.path.abspath(__file__))+'/kosc_openear.npz'); maska=lambda k: np.unpackbits(SEG[k])[:np.prod(KS)].reshape(KS).astype(bool)
class Grid(Siec):
    """sieć z punktami liczonymi po kawałku (oszczędnie z pamięcią)"""
    def wox(s,F,rz=1,odb=False,wart=0.):
        """wartość pola wokselowego OpenEar F w każdym punkcie sieci (przekształcenie liniowe, bez tworzenia tablicy punktów); odb – poza objętością odbicie lustrzane"""
        A=(M_/1.); B=np.linalg.inv(M_)@np.diag([s.k]*3); m=np.diag(1/VOX)@B; o=np.diag(1/VOX)@(np.linalg.inv(M_)@(s.p0-T_)-ORG); return nd.affine_transform(F.astype('f4'),m,offset=o,output_shape=s.ks,order=rz,mode='mirror' if odb else 'constant',cval=wart,prefilter=False)
    def bryla(s,v,t,zap=3.):
        """pole odległości ze znakiem od zamkniętej siatki (ujemne w środku), liczone tylko w jej okolicy; dalej stała"""
        v=np.asarray(v,float); a=np.maximum(((v.min(0)-zap-s.p0)/s.k).astype(int),0); b=np.minimum(((v.max(0)+zap-s.p0)/s.k).astype(int)+2,s.ks); F=np.full(s.ks,zap,'f4')
        if (b<=a).any(): return F
        q=OK_.Siec(s.p0+a*s.k,s.p0+(b-1)*s.k,s.k); m=q.wypelnij(trimesh.Trimesh(v,t,process=True)); n=b-a; m=m[:n[0],:n[1],:n[2]]; d=(nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*s.k; w=F[a[0]:a[0]+m.shape[0],a[1]:a[1]+m.shape[1],a[2]:a[2]+m.shape[2]]; w[:]=np.minimum(d,zap); return F
    def os3(s): return [o.reshape([-1 if i==k else 1 for k in range(3)]).astype('f4') for i,o in enumerate(s.o)]
    def rura(s,P,r):
        """odległość od gładkiej osi P (n×3) o promieniu r (liczba albo ciąg)"""
        from scipy.spatial import cKDTree; P=np.asarray(P,float); r=np.broadcast_to(np.asarray(r,float),(len(P),)); a=np.maximum(((P.min(0)-r.max()-6-s.p0)/s.k).astype(int),0); b=np.minimum(((P.max(0)+r.max()+6-s.p0)/s.k).astype(int)+2,s.ks); F=np.full(s.ks,9.,'f4')
        if (b<=a).any(): return F
        q=np.stack(np.meshgrid(*[s.o[i][a[i]:b[i]] for i in range(3)],indexing='ij'),-1); d,i=cKDTree(P).query(q.reshape(-1,3),workers=-1); F[a[0]:b[0],a[1]:b[1],a[2]:b[2]]=(d-r[i]).reshape(q.shape[:3]); return F
def swiatlo_trabki(S,zap=3.5):
    """pole odległości światła trąbki słuchowej: błona śluzowa jest rurą o własnej grubości, więc jej środek trzeba wypełnić w kolejnych przekrojach"""
    q=wczytaj_tk('trabka')['tr-sluzowka']; m=S.bryla(q['v'],q['t'],zap)<0; ii=np.nonzero(m.any((0,2)))[0]
    for i in ii: m[:,i]=nd.binary_fill_holes(m[:,i])
    a=[max(int(k.min())-int(zap/S.k)-2,0) for k in np.nonzero(m)]; b=[int(k.max())+int(zap/S.k)+3 for k in np.nonzero(m)]; F=np.full(S.ks,zap,'f4'); w=tuple(slice(p,r) for p,r in zip(a,b)); d=(nd.distance_transform_edt(~m[w])-nd.distance_transform_edt(m[w]))*S.k; F[w]=np.minimum(d,zap); return F
def siatka_z(S,d,ile=None,poz=0.,najw=True,wyg=0.):
    from skimage.measure import marching_cubes; import fast_simplification as fs
    d=np.pad(d.astype('f4'),1,constant_values=max(.5,poz+.5)); d=nd.gaussian_filter(d,wyg) if wyg else d
    if najw: L,n=nd.label(d<poz); q=np.bincount(L.ravel()); q[0]=0; prog=q.max()*(.02 if najw=='duze' else 1); d=np.where((L>0)&(q[L]<prog),poz+.3,d) if n>1 else d
    v,t,_,_=marching_cubes(d,poz); t=t[:,::-1]
    if ile and len(t)>ile: v,t=fs.simplify(v.astype('f4'),t.astype('i4'),target_count=int(ile),agg=5); v=v.astype(float)
    G=np.stack([nd.map_coordinates(g,v.T,order=1) for g in np.gradient(nd.gaussian_filter(d,.8))],1); n=G/np.maximum(np.linalg.norm(G,axis=1),1e-9)[:,None]; v=v*S.k+S.p0-S.k; return v,zwrot(v,t,n),n
