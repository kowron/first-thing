"""które trójkąty widać z zewnątrz (reszta nigdy nie wejdzie w kadr) i zacienienie zagłębień"""
import numpy as np, trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
def scena(L):
    V,T,o=[],[],0
    for v,t in L: V.append(np.asarray(v,float)); T.append(np.asarray(t)+o); o+=len(v)
    return RayMeshIntersector(trimesh.Trimesh(np.concatenate(V),np.concatenate(T),process=False))
def widoczne(R,v,t,n=None,ile=96,ziarno=4,od=.03,kier=None):
    """True dla trójkątów, z których choć jeden promień ucieka na zewnątrz; kier – ogranicza kierunki (funkcja D → maska)"""
    f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); f/=np.maximum(np.linalg.norm(f,axis=1),1e-12)[:,None]; c=v[t].mean(1)+f*od; w=np.zeros(len(t),bool); r=np.random.default_rng(ziarno)
    for i in range(ile):
        j=np.nonzero(~w)[0]
        if not len(j): break
        q=r.normal(size=3); q/=np.linalg.norm(q); D=f[j]+q*.985; D/=np.maximum(np.linalg.norm(D,axis=1),1e-9)[:,None]
        if kier is not None: ok=kier(D); j,D=j[ok],D[ok]
        if len(j): w[j]=~R.intersects_any(c[j],D)
    return w
def poszerz(t,w,n,ile=1):
    for _ in range(ile): p=np.zeros(n,bool); p[t[w].ravel()]=True; w=w|p[t].any(1)
    return w
def wez(v,t,w,*D):
    t=t[w]; uz,i=np.unique(t,return_inverse=True); return (v[uz],i.reshape(-1,3),*[d[uz] for d in D])
def cienie(R,v,n,zasieg=9.,ile=64,od=.05,moc=1.):
    r=np.random.default_rng(1); S=np.zeros(len(v))
    for _ in range(ile):
        q=r.normal(size=3); q/=np.linalg.norm(q); D=n+q*.98; D/=np.maximum(np.linalg.norm(D,axis=1),1e-9)[:,None]; P=v+n*od; loc,ir,_t=R.intersects_location(P,D,multiple_hits=False); d=np.full(len(v),1e9); np.minimum.at(d,ir,np.linalg.norm(loc-P[ir],axis=1)); S+=np.where(d<zasieg,1-d/zasieg*.7,0)
    return np.clip(1-moc*S/ile,0,1)
def szum_pow(P,mm,ziarno):
    """gładki szum w przestrzeni (odchylenie 1): suma fal o losowych kierunkach, długość ok. mm"""
    r=np.random.default_rng(ziarno); s=np.zeros(len(P))
    for _ in range(24): k=r.normal(size=3); k*=2*np.pi/(mm*2.2)/np.linalg.norm(k)*r.uniform(.6,1.5); s+=np.sin(P@k+r.uniform(0,6.28))
    return s/s.std()
def nd_wygladz(t,w,n,ile=3):
    """wybór trójkątów bez pojedynczych wysepek: większość wśród sąsiadów"""
    w=w.astype(float)
    for _ in range(ile): s=np.zeros(n); l=np.zeros(n); [np.add.at(s,t[:,k],w) for k in range(3)]; [np.add.at(l,t[:,k],1) for k in range(3)]; w=(s/np.maximum(l,1))[t].mean(1)
    return w>.5
