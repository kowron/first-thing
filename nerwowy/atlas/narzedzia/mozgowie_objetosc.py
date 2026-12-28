"""Skąd się wziął wolumen mózgowia dane/nerwy/bryly/mozgowie_objetosc.npz. Uruchamia się raz; autor okolicy tego nie potrzebuje – przyda się, gdy trzeba poprawić dopasowanie albo dodać nową etykietę.
  python3 narzedzia/mozgowie_objetosc.py dopasuj     # ok. 3 min, w tle: wpasowuje wolumen w głowę naszej postaci (przekształcenie liniowe + gładka siatka przesunięć) → S/nerw/atlas/mozgowie/dopasowanie.npz i tabela odległości
  python3 narzedzia/mozgowie_objetosc.py etykiety    # etykiety z atlasu, polskie nazwy i dopasowanie → mozgowie_objetosc.npz
  python3 narzedzia/mozgowie_objetosc.py wlasne      # dopisuje etykiety, których w atlasie nie ma: podział istoty białej wokół jądra soczewkowatego i drobne miejsca, według opisu (t. IV, s. 379–389)
Potem mozgowie_podstawa.py (wspólne bryły) i zbuduj.py scal. Źródła leżą poza repozytorium: S/nerw/atlas/zrodla_modeli/pliki/allen (atlas Allena, CC BY 4.0) i S/t3d/baza (BodyParts3D 4.0, CC BY 4.0)."""
import gzip, io, json, struct, sys, time
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cialo import SCRATCH
ATLAS = Path(__file__).resolve().parents[1]; ZM = SCRATCH/'nerw/atlas/zrodla_modeli'; BP = SCRATCH/'t3d/baza/isa_BP3D_4.0_obj_99'; ROB = SCRATCH/'nerw/atlas/mozgowie'; DO = ATLAS/'dane/nerwy/bryly/mozgowie_objetosc.npz'
# siatki BodyParts3D 4.0 (układ naszego ciała), do których dosuwamy wolumen
CZESCI = dict(kora_L=['FJ1793','FJ1744','FJ1787','FJ1800','FJ1833','FJ1732','FJ1797','FJ1835','FJ1841','FJ1837','FJ1839','FJ1783','FJ1746','FJ1789','FJ1739','FJ1748','FJ1791','FJ1785'],
    biala_L=['FJ1758'],cm=['FJ1742'],torebka_L=['FJ1750'],ogon_L=['FJ1754'],skorupa_L=['FJ1776'],gb_L=['FJ1757'],wzg_L=['FJ1782'],hip_L=['FJ1759'],migd_L=['FJ1753'],kb_L=['FJ1767'],k3=['FJ1730'],k4=['FJ1731'],sp=['FJ1734'],pasmo_L=['FJ1773'],skrz=['FJ1771','FJ1818'],sklep_L=['FJ1756'],sut=['FJ1768','FJ1815'],podw=['FJ1760','FJ1808'],kaD=['FJ1766'],wod=['FJ1738'])


def wczytaj():
    """połowa wolumenu z x >= 0 (oczko 0,5 mm; cały jest dokładnie symetryczny), nazwy i rodzice etykiet"""
    b = gzip.open(ZM/'pliki/allen/annotation_full.nii.gz').read(); dim = struct.unpack('<8h', b[40:56]); typ = {2: 'u1', 4: 'i2', 8: 'i4', 16: 'f4', 64: 'f8', 512: 'u2', 768: 'u4', 256: 'i1'}[struct.unpack('<h', b[70:72])[0]]
    a = np.frombuffer(b, '<'+typ, dim[1]*dim[2]*dim[3], int(struct.unpack('<f', b[108:112])[0])).reshape(dim[1:4], order='F'); N, R = {}, {}
    def idz(n, p=None):
        N[n['id']] = n['name']; R[n['id']] = p
        for c in n.get('children', []): idz(c, n['id'])
    for r in json.loads((ZM/'pliki/allen/ontologia.json').read_text())['msg']: idz(r)
    return a[196:393].copy(), N, R
def obj(*nazwy):
    V, T, o = [], [], 0
    for f in nazwy:
        v, t = [], []
        for w in open(BP/f'{f}.obj', errors='replace'):
            if w.startswith('v '): v.append([float(x) for x in w.split()[1:4]])
            elif w.startswith('f '): q = [int(x.split('/')[0])-1 for x in w.split()[1:]]; t += [[q[0], q[i], q[i+1]] for i in range(1, len(q)-1)]
        V.append(np.array(v)); T.append(np.array(t)+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)


def dopasuj():
    """wzajemne dosuwanie powierzchni odpowiadających sobie struktur; siatka przesunięć: B-splajn trzeciego stopnia co 17 mm, z karą za zginanie; płaszczyzna pośrodkowa zostaje na miejscu"""
    from scipy import sparse as sp
    from scipy.sparse.linalg import cg
    from scipy.spatial import cKDTree
    from skimage import measure
    import trimesh
    t0 = time.time(); a, N, R = wczytaj()
    def jest(i,z):
        while i is not None:
            if i in z: return True
            i=R.get(i)
        return False
    ids=[int(i) for i in np.unique(a) if i]
    def L(*z): return [i for i in ids if jest(i,set(z))]
    def M0(p): x,y,z=p.T; return np.stack([1.0476*x-.65,-.98878*y+.28452*z-98.775,.31526*y+.90498*z+1555.54],1)
    KORA=L(12112,10159); PNIA=[*L(12195,12330,12291,12181,12354,10661,10662,12369),12805]; MOZDZ=L(10656)
    def pow_(m,sig=.8,zam=0):
        q=np.argwhere(m); lo=np.maximum(q.min(0)-6,0); hi=np.minimum(q.max(0)+7,m.shape); s=m[lo[0]:hi[0],lo[1]:hi[1],lo[2]:hi[2]].astype('f4'); pad=lo[0]==0; W=24
        s=np.pad(s,((0 if pad else W,W),(W,W),(W,W)))
        if pad: s=np.concatenate([s[1:W+1][::-1],s])
        if zam: s=(nd.distance_transform_edt(nd.distance_transform_edt(s<.5)<zam)>zam).astype('f4')
        s=nd.gaussian_filter(s,sig); v,f,_,_=measure.marching_cubes(s,.5); v=(v-W+lo)*.5+np.array([0,-134,-72]); return v,f
    def trojk(v,f): return trimesh.Trimesh(v,f,process=False)
    def prob(m,n,war=None,s=0): p,i=trimesh.sample.sample_surface(m,n,seed=s); p=np.asarray(p); q=np.asarray(m.face_normals[i]); w=np.ones(len(p),bool) if war is None else war(p); return p[w],q[w]
    def kadlub(nazwy,r=9,h=1.,sig=1.2):
        """domknięta otoczka brył naszego ciała (bez bruzd)"""
        v,f=obj(*nazwy); lo=v.min(0)-16; n=np.ceil((v.max(0)+16-lo)/h).astype(int); m=np.zeros(n,bool); T=v[f]; 
        for u,w in [(i/14,j/14) for i in range(15) for j in range(15-i)]: q=((T[:,0]*(1-u-w)+T[:,1]*u+T[:,2]*w-lo)/h).round().astype(int); m[tuple(q.T)]=1
        m=nd.distance_transform_edt(nd.distance_transform_edt(~m)<r)>r; m=nd.binary_fill_holes(m); s=nd.gaussian_filter(m.astype('f4'),sig); v,f,_,_=measure.marching_cubes(s,.5); return trojk(v*h+lo,f[:, ::-1])
    PARY=[]                                                                          # nazwa, siatka Allena (w układzie po M0), siatka nasza, waga, warunek na punkty
    def para(n,mA,mB,w,war=None): PARY.append((n,trojk(M0(mA[0]),mA[1]),mB,w,war))
    lewa=lambda p:p[:,0]>1.5
    kb=kadlub(CZESCI['kora_L']+['FJ1758']); para('kora',pow_(np.isin(a,KORA+L(10557)),1.2,18),kb,1.,lambda p:p[:,0]>4)
    def nasza(*n): return trojk(*obj(*n))
    para('ciało modzelowate',pow_(np.isin(a,L(10561))),nasza('FJ1742'),1.,lambda p:np.abs(p[:,0]+.65)<5)
    para('komora boczna',pow_(np.isin(a,L(10596))),nasza('FJ1767'),.35)
    para('komora III',pow_(np.isin(a,L(10602))),nasza('FJ1730'),.6,lambda p:p[:,0]>-1)
    para('komora IV',pow_(np.isin(a,L(12805))),nasza('FJ1731'),.7,lambda p:p[:,0]>-1)
    para('jądro ogoniaste',pow_(np.isin(a,L(10334))),nasza('FJ1754'),.6)
    para('skorupa',pow_(np.isin(a,L(10338))),nasza('FJ1776'),.8)
    para('gałka blada',pow_(np.isin(a,L(10342))),nasza('FJ1757'),.7)
    para('wzgórze',pow_(np.isin(a,L(10390))),nasza('FJ1782'),.8)
    para('hipokamp',pow_(np.isin(a,L(12170))),nasza('FJ1759'),.4)
    para('ciało migdałowate',pow_(np.isin(a,L(10361))),nasza('FJ1753'),.4)
    para('pień',pow_(np.isin(a,PNIA),1.,6),kadlub(['FJ1770','FJ1774','FJ1775','FJ1769','FJ1762','FJ1779','FJ1817','FJ1821','FJ1822','FJ1831','FJ1810','FJ1826'],5,.7),1.,lambda p:(p[:,0]>-.6)&(p[:,2]>1476))
    para('móżdżek',pow_(np.isin(a,MOZDZ),1.2,10),kadlub(['FJ1781','FJ1830'],7),1.,lambda p:p[:,0]>0)
    para('pasmo wzrokowe',pow_(np.isin(a,L(10589)),.6),nasza('FJ1773'),.6)
    print('powierzchnie',round(time.time()-t0),'s'); 
    H=17.; lo=np.array([-14.,-190,1450]); hi=np.array([92.,30,1650]); n=np.ceil((hi-lo)/H).astype(int)+3
    def baza(p):
        """macierz B-splajnu sześciennego: punkty × węzły"""
        u=(p-lo)/H; i=np.floor(u).astype(int); f=u-i; B=[np.stack([(1-f[:,k])**3/6,(3*f[:,k]**3-6*f[:,k]**2+4)/6,(-3*f[:,k]**3+3*f[:,k]**2+3*f[:,k]+1)/6,f[:,k]**3/6],1) for k in range(3)]; r,c,w=[],[],[]
        for x in range(4):
            for y in range(4):
                for z in range(4): j=np.clip(i+[x,y,z],0,n-1); r.append(np.arange(len(p))); c.append(j[:,0]*n[1]*n[2]+j[:,1]*n[2]+j[:,2]); w.append(B[0][:,x]*B[1][:,y]*B[2][:,z])
        return sp.csr_matrix((np.concatenate(w),(np.concatenate(r),np.concatenate(c))),(len(p),int(n.prod())))
    K=int(n.prod()); G=np.arange(K).reshape(n); D=[]
    for k in range(3):                                                               # druga różnica = zginanie; słaba pierwsza = nie uciekaj
        s=[slice(None)]*3; q=[slice(None)]*3; r=[slice(None)]*3; s[k]=slice(0,-2); q[k]=slice(1,-1); r[k]=slice(2,None); x,y,z=G[tuple(s)].ravel(),G[tuple(q)].ravel(),G[tuple(r)].ravel(); m=len(x); D.append(sp.csr_matrix((np.r_[np.ones(m),-2*np.ones(m),np.ones(m)],(np.tile(np.arange(m),3),np.r_[x,y,z])),(m,K)))
    zg=sum(d.T@d for d in D); pi=[]
    for k in range(3):
        s=[slice(None)]*3; q=[slice(None)]*3; s[k]=slice(0,-1); q[k]=slice(1,None); x,y=G[tuple(s)].ravel(),G[tuple(q)].ravel(); m=len(x); pi.append(sp.csr_matrix((np.r_[np.ones(m),-np.ones(m)],(np.tile(np.arange(m),2),np.r_[x,y])),(m,K)))
    gr=sum(d.T@d for d in pi)
    X=[]
    for w,(nz,mA,mB,wg,war) in enumerate(PARY):
        nn=2600 if nz in('kora','móżdżek','pień') else 1300; pA,nA=prob(mA,nn*2,war,w); pB,nB=prob(mB,nn*2,war,w+50); gB,gnB=prob(mB,30000,None,w+90); X.append(dict(n=nz,w=wg,pA=pA,nA=nA,BA=baza(pA),tB=cKDTree(gB),gB=gB,gnB=gnB,pB=pB,nB=nB))
    # płaszczyzna pośrodkowa zostaje na miejscu
    sr=np.array([[-.65,y,z] for y in np.arange(-175,15,9.) for z in np.arange(1470,1630,9.)]); Bs=baza(sr)
    c=np.zeros((K,3)); 
    def ocena():
        W=[]
        for x in X: q=x['pA']+x['BA']@c; d,_=x['tB'].query(q); e,_=cKDTree(q).query(x['pB']); W.append((x['n'],d.mean(),np.percentile(d,90),e.mean(),np.percentile(e,90)))
        return W
    o0=ocena()
    for it in range(15):
        lam=[60,30,16,9,6][min(4,it//3)]; H1=sp.csr_matrix((3*K,3*K)); b=np.zeros(3*K); blok=[]; rh=[]
        for x in X:
            q=x['pA']+x['BA']@c; d,i=x['tB'].query(q); nr=x['gnB'][i]; r=x['gB'][i]-q; zg_=np.einsum('ij,ij->i',nr,x['nA'])>.15; w=x['w']*zg_/(1+(d/5)**2)/max(zg_.sum(),1)*1500
            J=[sp.diags(np.sqrt(w)*nr[:,k])@x['BA'] for k in range(3)]; blok.append(sp.hstack(J)); rh.append(np.sqrt(w)*(np.einsum('ij,ij->i',nr,r)+np.einsum('ij,ij->i',nr,x['BA']@c)))
            ww=np.sqrt(w*.12); blok.append(sp.block_diag([sp.diags(ww)@x['BA']]*3)); rh.append(((r+x['BA']@c)*ww[:,None]).T.ravel())
            T=cKDTree(q); d,j=T.query(x['pB']); nr=x['nB']; r=x['pB']-q[j]; zg_=np.einsum('ij,ij->i',nr,x['nA'][j])>.15; w=x['w']*zg_/(1+(d/5)**2)/max(zg_.sum(),1)*1500; BJ=x['BA'][j]
            J=[sp.diags(np.sqrt(w)*nr[:,k])@BJ for k in range(3)]; blok.append(sp.hstack(J)); rh.append(np.sqrt(w)*(np.einsum('ij,ij->i',nr,r)+np.einsum('ij,ij->i',nr,BJ@c)))
        blok.append(sp.hstack([Bs*6,sp.csr_matrix((len(sr),2*K))])); rh.append(np.zeros(len(sr)))
        J=sp.vstack(blok).tocsr(); r=np.concatenate(rh); HH=J.T@J+sp.block_diag([lam*zg+lam*.02*gr+1e-3*sp.eye(K)]*3); HH=HH.tocsr(); dg=HH.diagonal(); s_,_inf=cg(HH,J.T@r,x0=c.T.ravel(),rtol=1e-4,maxiter=400,M=sp.diags(1/dg)); c=s_.reshape(3,K).T; print(it,lam,round(time.time()-t0),"s",flush=True)
    o1=ocena(); print(f"{'':20}{'przed: A→B':>12}{'p90':>6}{'B→A':>6}{'p90':>6}   {'po: A→B':>10}{'p90':>6}{'B→A':>6}{'p90':>6}")
    for p,q in zip(o0,o1): print(f"{p[0]:20}{p[1]:12.1f}{p[2]:6.1f}{p[3]:6.1f}{p[4]:6.1f}   {q[1]:10.1f}{q[2]:6.1f}{q[3]:6.1f}{q[4]:6.1f}")
    p=np.concatenate([x['pA'] for x in X]); u=baza(p)@c; print('przesunięcia mm: śr',np.linalg.norm(u,axis=1).mean().round(2),'max',np.linalg.norm(u,axis=1).max().round(2)); 
    g=np.stack(np.meshgrid(np.arange(0,70,4.),np.arange(-165,0,4.),np.arange(1480,1625,4.),indexing='ij'),-1).reshape(-1,3); e=.5; Ja=np.stack([(baza(g+np.eye(3)[k]*e)@c-baza(g-np.eye(3)[k]*e)@c)/(2*e)+np.eye(3)[k] for k in range(3)],2); de=np.linalg.det(Ja); print('zmiana objętości lokalnie: min',de.min().round(2),'max',de.max().round(2))
    np.savez(ROB/'dopasowanie.npz',c=c,lo=lo,H=H,n=n); print(round(time.time()-t0),'s')


def etykiety(do=DO):
    a, N, R = wczytaj(); mp = {q['nazwa_w_modelu']: q.get('dopasowanie') or {} for q in json.loads((ZM/'mapa_nazw/mapa_allen2020.json').read_text())['siatki']}
    u=[int(i) for i in np.unique(a) if i]; E=np.zeros(a.shape,'u1'); n={}
    for k,i in enumerate(u,1):
        w=a==i; E[w]=k; d=mp.get(N[i],{}); n[k]=dict(en=N[i],pl=d.get('pl') or '',la=d.get('la') or '',mm3=round(float(w.sum())*.125*2))
    # okruchy etykiet (pojedyncze kawałki poniżej 60 oczek) dostają etykietę otoczenia
    il=0
    for k in n:
        L,c=nd.label(E==k); 
        if c>1:
            s=np.bincount(L.ravel())[1:]; mx=s.max()
            for j in np.nonzero((s<60)&(s<.03*mx))[0]:
                q=np.argwhere(L==j+1); lo=np.maximum(q.min(0)-2,0); hi=q.max(0)+3; w=tuple(slice(x,y) for x,y in zip(lo,hi)); b=E[w]; mk=L[w]==j+1; ob=nd.binary_dilation(mk)&~mk; v=np.bincount(b[ob]).argmax(); b[mk]=v; il+=1
    print('okruchy',il)
    z=np.load(ROB/'dopasowanie.npz'); b=io.BytesIO(); np.savez_compressed(b,E=E,nazwy=json.dumps(n,ensure_ascii=False),c=z['c'].astype('f4'),lo=z['lo'],H=z['H'],N=z['n']); do.write_bytes(b.getvalue()); print(round(len(b.getvalue())/1e6, 2), 'MB', E.shape)


def wlasne(do=DO):
    """reguły są geometryczne: odległości między sąsiadami i położenie względem jądra soczewkowatego widzianego z boku; progi dobrane tak, żeby przekroje zgadzały się z rycinami 232, 233, 236, 237 i 240 w t. IV"""
    from scipy.interpolate import RBFInterpolator
    import mozgowie as M; M.PLIK = do
    t0=time.time(); O=M.OCZKO
    # wycinek: x 0–60, y -62..52, z -42..62 (mm w wolumenie)
    lo=np.rint((np.array([0,-62,-42])-M.POCZ)/O).astype(int); hi=np.rint((np.array([62,54,64])-M.POCZ)/O).astype(int); W=tuple(slice(a,b) for a,b in zip(lo,hi)); E=M._w()['E'][W]; X,Y,Z=np.meshgrid(*[M.POCZ[k]+O*np.arange(lo[k],hi[k]) for k in range(3)],indexing='ij',sparse=True)
    def m(*n): lut=np.zeros(256,bool); lut[M.numery(*n)]=1; return lut[E]
    WM=m('white matter of forebrain','optic radiation'); S=m('skorupa'); GPE=m('external segment of globus pallidus'); GPI=m('internal segment of globus pallidus'); LEN=S|GPE|GPI; CAU=m('head of caudate','body of caudate'); OGON=m('tail of caudate'); TH=m('wzgórze'); POD=m('subthalamic nucleus','zona incerta','substantia nigra','red nucleus','midbrain tegmentum'); CL=m('claustrum'); INS=m('short insular gyri','long insular gyri','limen insula','frontal agranular insular cortex (area FI)','temporal agranular insular cortex (area TI)'); KOL=m('dorsal lateral geniculate nucleus','medial geniculate nuclei'); GM=m('kora'); AMY=m('ciało migdałowate'); ACC=m('nucleus accumbens'); KOM=m('komora boczna'); BF=m('basal forebrain','bed nucleus of stria terminalis','septal nuclei')
    def odl(a,ix=False):
        r=nd.distance_transform_edt(~a,return_indices=ix); return (r[0]*O,r[1]) if ix else r*O
    dS=odl(S); dGPE=odl(GPE); dGPI=odl(GPI); dCL=odl(CL); dINS=odl(INS); dL,iL=odl(LEN,True); dCAU,iC=odl(CAU|ACC,True); dTH,iT=odl(TH|POD|KOL,True); dOG=odl(OGON); dGM=odl(GM); print('odległości',round(time.time()-t0)); siat=np.indices(E.shape)
    def miedzy(iA,iB):                                                             # kosinus kąta między kierunkami do dwóch najbliższych powierzchni: -1 = dokładnie pomiędzy
        a=(iA-siat).astype('f4'); b=(iB-siat).astype('f4'); return (a*b).sum(0)/np.maximum(np.sqrt((a*a).sum(0)*(b*b).sum(0)),1e-6)
    R={}
    R['blaszka rdzenna boczna jądra soczewkowatego']=WM&(dS+dGPE<=2.3)
    R['blaszka rdzenna przyśrodkowa jądra soczewkowatego']=WM&(dGPE+dGPI<=2.3)
    R['torebka zewnętrzna']=WM&(dS+dCL<=3.9)&(dS<=3)&(dCL<=3)
    R['torebka ostatnia']=WM&(dCL+dINS<=5.2)&(dCL<=4)&(dINS<=4)&~R['torebka zewnętrzna']
    # torebka wewnętrzna: między jądrem soczewkowatym a jądrem ogoniastym (z przodu) i wzgórzem (z tyłu)
    blizejC=dCAU<dTH; iM=np.where(blizejC[None],iC,iT); dM=np.where(blizejC,dCAU,dTH); kos=miedzy(iL,iM); zaj=np.zeros(E.shape,bool)
    for k in R: zaj|=R[k]
    rdz=WM&~zaj&(kos<-.3)&(dL+dM<17)&(dL<12)&(Z>-22)
    kula=lambda r: (lambda g:(g**2).sum(0)<=(r/O)**2+.1)(np.indices((2*int(r/O)+1,)*3)-int(r/O))
    rdz|=WM&~zaj&nd.binary_closing(np.pad(rdz,4),kula(2.))[4:-4,4:-4,4:-4]&(dM>.4)                                     # bez dziurek
    # rzut jądra soczewkowatego na bok: co leży za nim (przyśrodkowo), a co wystaje nad nie, za nie i pod nie (ryc. 240)
    PL=LEN.any(0); PL=nd.gaussian_filter(PL.astype('f4'),2)>.5; dp=nd.distance_transform_edt(~PL)*O; yy=Y[0,:,0]; zz=Z[0,0,:]; cy,cz=[float((PL*q).sum()/PL.sum()) for q in (yy[:,None]*np.ones_like(PL,float),zz[None]*np.ones_like(PL,float))]; dy=yy[:,None]-cy; dz=zz[None]-cz; kat=np.degrees(np.arctan2(dz,-dy))        # 0 = do tyłu, 90 = w górę, 180 = do przodu, -90 = w dół
    def rozc(w,ktory,sg): I=nd.distance_transform_edt(~w,return_indices=True)[1]; return nd.gaussian_filter(ktory[I[0],I[1]],sg)
    bocz=rozc(LEN.any(0),(LEN*X).max(0),4); MED=CAU|TH|KOL; przy=rozc(MED.any(0),(MED*X).max(0),3)
    poza=WM&~zaj&~PL[None]&(X<bocz[None]+.5)&(X>przy[None]-1.)&(dp[None]<=np.where((kat>-35)&(kat<35),9,6.5)[None])&(dOG>.9)
    pod=WM&~zaj&~PL[None]&(dp[None]<=5.5)&(kat[None]<=-35)&(kat[None]>-112)&(X<bocz[None]+1.5)&(X>bocz[None]-13)&(dOG>.8)&(odl(KOM)>.7)
    C=nd.binary_closing(np.pad(rdz|poza|pod,4),kula(1.6))[4:-4,4:-4,4:-4]&WM&~zaj
    L_,_n=nd.label(C); C=L_==1+np.argmax(np.bincount(L_.ravel())[1:])
    ring=C&~PL[None]&(dL>.6); K3=np.broadcast_to(kat[None],E.shape)
    # po stronie przyśrodkowej: odnoga przednia | kolano | odnoga tylna; kolano to miejsce, gdzie spotykają się jądro ogoniaste i przedni biegun wzgórza
    s=dTH-dCAU; w=C&~ring; kol=w&(np.abs(s-1.)<4.2)&(X<24); yk=float((kol*Y).sum()/kol.sum()); kol&=np.abs(Y-yk)<6.5; prz=w&~kol&(Y>yk); tyl=w&~kol&~prz
    nad=ring&(K3>=35)&(K3<138); za=ring&(K3>=-35)&(K3<35); pp=ring&(K3<-35)&(Y<cy+4); prz|=ring&~nad&~za&~pp&(np.broadcast_to(Z,E.shape)>-7)
    for k,q in (('odnoga przednia torebki wewnętrznej',prz),('kolano torebki wewnętrznej',kol),('odnoga tylna torebki wewnętrznej',tyl),('część nadsoczewkowa torebki wewnętrznej',nad),('część zasoczewkowa torebki wewnętrznej',za),('część podsoczewkowa torebki wewnętrznej',pp)): R[k]=q
    # wieniec promienisty: ten sam arkusz włókien przedłużony wachlarzem ku korze. X0(y,z) – środek arkusza
    jest=C.any(0); sr=np.where(jest,(C*X).sum(0)/np.maximum(C.sum(0),1),0.); q=np.argwhere(jest&(dp<=9)); q=q[np.random.default_rng(1).permutation(len(q))[:700]]; pin=np.stack([yy[q[:,0]],zz[q[:,1]]],1); vin=sr[q[:,0],q[:,1]]
    gl=np.where(WM,dGM,0); mxg=gl.max(0); xg=np.take_along_axis(np.broadcast_to(X,E.shape),gl.argmax(0)[None],0)[0]; q=np.argwhere((dp>20)&(mxg>4)&(kat>-25)&(xg>14)&(xg<40)); q=q[np.random.default_rng(2).permutation(len(q))[:350]]; pou=np.stack([yy[q[:,0]],zz[q[:,1]]],1); vou=xg[q[:,0],q[:,1]]
    rb=RBFInterpolator(np.r_[pin,pou],np.r_[vin,vou],neighbors=120,smoothing=60,kernel='thin_plate_spline'); G=np.stack(np.meshgrid(yy,zz,indexing='ij'),-1).reshape(-1,2); X0=nd.gaussian_filter(rb(G).reshape(PL.shape),5)
    grub=np.interp(dp,[0,8,20,45],[3.4,3.,2.4,1.9]); R['wieniec promienisty']=WM&~C&~zaj&(np.abs(X-X0[None])<grub[None])&(dp[None]>4)&(dGM>1.6)&(kat[None]>-38)&(X>przy[None]+.5)&~(odl(KOM)<1.)&~(odl(CAU|TH)<1.)
    zaj=np.zeros(E.shape,bool)
    def rurka(P,r,war):
        """oczka w promieniu r (mm) od łamanej P (mm w wolumenie)"""
        P=np.asarray(P,float); d=np.linalg.norm(np.diff(P,axis=0),axis=1); n=np.maximum(1,np.ceil(d/.25).astype(int)); Q=np.concatenate([a+(b-a)*np.linspace(0,1,k,endpoint=False)[:,None] for a,b,k in zip(P[:-1],P[1:],n)]+[P[-1:]]); r=np.interp(np.linspace(0,1,len(Q)),np.linspace(0,1,len(np.atleast_1d(r))),np.atleast_1d(r)); w=np.zeros(E.shape,bool); p0=np.array([X[0,0,0],Y[0,0,0],Z[0,0,0]])
        for q,rr in zip(Q,r): i=np.rint((q-p0)/O).astype(int); k=int(rr/O)+2; sl=tuple(slice(max(0,a-k),a+k+1) for a in i); w[sl]|=((X[sl[0],:,:]-q[0])**2+(Y[:,sl[1],:]-q[1])**2+(Z[:,:,sl[2]]-q[2])**2)<=rr**2
        return w&war
    # pasma istoty szarej: mostki między jądrem ogoniastym a skorupą, w poprzek odnogi przedniej (ryc. 236)
    px=np.argwhere(R['odnoga przednia torebki wewnętrznej']|(R['część nadsoczewkowa torebki wewnętrznej']&(K3>60))); pm=np.array([X[0,0,0],Y[0,0,0],Z[0,0,0]])+px*O; dSx,iSx=odl(S,True); kt=np.degrees(np.arctan2(pm[:,2]-cz,pm[:,1]-cy)); pas=np.zeros(E.shape,bool)
    for kk in np.arange(-4,112,10.5):
        w=np.abs(kt-kk)<3
        if w.sum()<20: continue
        q=px[w]; su=dSx[tuple(q.T)]+dCAU[tuple(q.T)]; j=q[np.argmin(su+.15*np.abs(dSx[tuple(q.T)]-dCAU[tuple(q.T)]))]; a=iSx[(slice(None),*j)]; b=iC[(slice(None),*j)]; f=lambda i:np.array([X[0,0,0],Y[0,0,0],Z[0,0,0]])+np.asarray(i)*O; A,B=f(a),f(b)
        if np.linalg.norm(A-B)>13: continue
        m_=(A+B)/2; pas|=rurka([A+(A-B)*.12,m_,B+(B-A)*.12],[1.5,.85,.8,.85,1.5],C|(dSx<.1)|(dCAU<.1))
    R['pasma istoty szarej między jądrem ogoniastym a skorupą']=pas&~S&~CAU
    # prążek krańcowy: brzegiem jądra ogoniastego, po stronie wzgórza, od jądra prążka aż do ciała migdałowatego
    CC=CAU|OGON; q=np.argwhere(CC); pm=np.array([X[0,0,0],Y[0,0,0],Z[0,0,0]])+q*O; cy2,cz2=-14.,2.; kt=np.degrees(np.arctan2(pm[:,2]-cz2,-(pm[:,1]-cy2))); ro=np.hypot(pm[:,1]-cy2,pm[:,2]-cz2); T=[]
    for kk in np.arange(128,-100,-6.):
        w=np.abs(kt-kk)<4
        if w.sum()<6: continue
        k=np.argmin(pm[w][:,0]+.6*ro[w]); T.append(pm[w][k]-np.array([.6,0,0])-.5*np.array([0,(pm[w][k][1]-cy2),(pm[w][k][2]-cz2)])/max(ro[w][k],1))
    T=np.array(T); T=nd.gaussian_filter1d(T,1.6,axis=0,mode='nearest'); R['prążek krańcowy']=rurka(T,[.95,1.15,1.1,.9],(E>0)|True)&~CC&~KOM
    dPR=odl(R['prążek krańcowy']); dKOM=odl(KOM)
    R['blaszka przytwierdzona']=(TH&(dKOM<1.7)&(dPR>.4)&(dPR<4.6)&(Z>4)); R['guzek migdałowaty']=AMY&(dKOM<1.9)
    pusto=E==0; R['istota dziurkowana przednia']=(m('basal forebrain','nucleus accumbens','white matter of forebrain','piriform cortex','anterior olfactory nucleus','putamen')&(odl(pusto)<1.5)&(Y>0)&(Y<13)&(Z<-9)&(X>8)&(X<23))
    R['istota bezimienna']=m('basal forebrain')&(X>7)&~R['istota dziurkowana przednia']
    print({k:round(float(v.sum())*.125) for k,v in R.items()},round(time.time()-t0),'s','kolano y',yk)
    # ——— dopisanie do wolumenu ———
    z=np.load(do); D={k:z[k] for k in z.files}; EE=D['E'].copy(); n={int(k):v for k,v in json.loads(str(D['nazwy'])).items()}
    LAC=json.loads((ATLAS.parent/'data/lacina_pelna.json').read_text()); LAC={i['pl']:i['la'] for w in LAC['worlds'] for s in w['sections'] for i in s['items']}
    if any(v.get('wl') for v in n.values()): raise SystemExit('wolumen ma już własne etykiety – najpierw „etykiety”')
    W2=tuple(slice(a,b) for a,b in zip(lo,hi)); w_=EE[W2]; nr=max(n)
    for k,q in R.items():
        nr+=1; w_[q]=nr; n[nr]=dict(en=k,pl=k,la=LAC.get(k,''),mm3=int(q.sum()*.25),wl=1)
    EE[W2]=w_; D['E']=EE; D['nazwy']=json.dumps(n,ensure_ascii=False); b=io.BytesIO(); np.savez_compressed(b,**D); do.write_bytes(b.getvalue()); print('zapisane', round(len(b.getvalue())/1e6, 2), 'MB,', len(n), 'etykiet')


if __name__ == '__main__':
    ROB.mkdir(parents=True, exist_ok=True); co = sys.argv[1] if len(sys.argv) > 1 else ''
    if co not in ('dopasuj', 'etykiety', 'wlasne'): sys.exit(__doc__)
    globals()[co](*([Path(sys.argv[2])] if len(sys.argv) > 2 else []))
