"""diagnostyka siatek bazy: brzegi, składowe, odwrócenia"""
import sys,json,time; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from baza import *; from baza import _obj
import scipy.sparse as sp, scipy.sparse.csgraph as cg
from multiprocessing import Pool
def zgrzej(v,t,eps=1e-3):
    q=np.round(v/eps).astype('i8'); _,i,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); v2=v[i]; t2=inv[t]; ok=(t2[:,0]!=t2[:,1])&(t2[:,1]!=t2[:,2])&(t2[:,0]!=t2[:,2]); return v2,t2[ok]
def f(x):
    v,t=_obj(x)
    if not len(t): return x,None
    n0=len(v); v,t=zgrzej(v,t); 
    e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); s=np.sort(e,1); u,c=np.unique(s,axis=0,return_counts=True)
    br=int((c==1).sum()); nm=int((c>2).sum()); d,dc=np.unique(e,axis=0,return_counts=True); zle=int((dc>1).sum())
    k,l=cg.connected_components(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(v),)*2),directed=False)
    L=float(np.linalg.norm(v[e[:,0]]-v[e[:,1]],axis=1).mean()); a=np.einsum('ij,ij->',v[t[:,0]].astype('f8'),np.cross(v[t[:,1]].astype('f8'),v[t[:,2]].astype('f8')))/6000
    wz=np.bincount(l[t[:,0]],minlength=k); return x,[n0,len(v),len(t),br,nm,zle,int(k),round(L,2),round(float(a),2),sorted(wz.tolist(),reverse=True)[:6]]
if __name__=='__main__':
    t0=time.time()
    with Pool(4) as p: r=dict(p.imap_unordered(f,sorted(PLIKI),chunksize=20))
    json.dump(r,open('robocze/diag.json','w')); print(time.time()-t0)
