# ——— składniki kości (dołączane przez kosc.py) ———
K=nd.gaussian_filter(maska('Bone').astype('f4'),.85); d=.5-S.wox(K); m=d<0; oe=odl(m); oe=np.where(np.abs(oe)<.5,np.clip(d*1.15,-.6,.6),oe).astype('f4'); del d; w=S.wox(np.ones(KS,'f4'))>.5; wobj=odl(~w); log('OpenEar')          # wobj: ujemne poza objętością tomografii
r2=int(round(.5/H)); h2=S.k*r2; m2=m[::r2,::r2,::r2]; hull=nd.binary_fill_holes(nd.binary_closing(np.pad(m2,8),nd.generate_binary_structure(3,1),iterations=int(2.0/h2)))[8:-8,8:-8,8:-8]
hs=((nd.distance_transform_edt(~hull)-nd.distance_transform_edt(hull))*h2).astype('f4'); hs=nd.map_coordinates(hs,np.meshgrid(*[np.arange(n)/r2 for n in S.ks],indexing='ij'),order=1,mode='nearest').astype('f4'); log('otoczka')
# ściana czaszki: łuska i część tylna
xo,gr=KOSC_BOK(yy,zz).astype('f4'),GRUB(yy,zz).astype('f4'); imp=nd.gaussian_filter(rng.standard_normal(yy.shape),5.2/H); imp=imp/imp.std()*.50; xi=xo-gr-imp*np.clip((zz-1517)/7,0,1)
bz=np.full(yy.shape,9.)
for P in OPONOWA:
    from scipy.spatial import cKDTree; L=linia([(y,z,0,r) for y,z,r in P],.3); q,i=cKDTree(L[:,:2]).query(np.c_[yy.ravel(),zz.ravel()]); bz=np.minimum(bz,(q/(L[i,3]*1.25)).reshape(yy.shape))
xi=xi+.62*np.exp(-bz**2*1.1)                                             # rowki tętnicy oponowej środkowej
zl=np.interp(S.o[1],[-122,-100,-92,-70,-66,-60,-44],[1508.5,1508.5,1511.5,1511.5,1494,1487,1484])[None,:,None]                                                       # dolna granica ściany
sc=smax(smax(X-xo[None],xi[None]-X,.5)/1.06,zl-Z,3.); log('ściana')
JL=linia([(52.5,-90,1511.0,3.4),(55.6,-97,1509.4,3.6),(58.3,-105,1507.9,3.35),(60.0,-113,1507.2,3.1),(60.8,-122,1507.0,3.0)],.4); from scipy.spatial import cKDTree as KD_
def wal(L,sx=1.,sz=1.,zas=7.):
    """walec wzdłuż L (x, y, z, r) o przekroju spłaszczonym w x (sx < 1) albo rozciągniętym w z"""
    a=np.maximum(((L[:,:3].min(0)-L[:,3].max()-zas-S.p0)/H).astype(int),0); b=np.minimum(((L[:,:3].max(0)+L[:,3].max()+zas-S.p0)/H).astype(int)+2,S.ks); F=np.full(S.ks,9.,'f4'); q=np.stack(np.meshgrid(*[S.o[i][a[i]:b[i]] for i in range(3)],indexing='ij'),-1); sk=np.array([1/sx,1,1/sz]); d,i=KD_(L[:,:3]*sk).query(q.reshape(-1,3)*sk,workers=-1); F[a[0]:b[0],a[1]:b[1],a[2]:b[2]]=((d-L[i,3])*min(sx,1)).reshape(q.shape[:3]); return F
sc0=sc.copy(); jz=wal(JL,.60,1.16); sc=smin(sc,jz,2.5)
# szczyt wyrostka sutkowatego: przekrój z poziomu 1485 zwężający się ku dołowi
iz=int(round((1485.4-S.o[2][0])/h2)); pz=hull[:,:,iz]&(S.o[0][::r2][:hull.shape[0],None]>37)&(S.o[1][::r2][None,:hull.shape[1]]>-86.5); s2=nd.gaussian_filter((nd.distance_transform_edt(~pz)-nd.distance_transform_edt(pz))*h2,1./h2); s2=nd.map_coordinates(s2,np.meshgrid(*[np.arange(n)/r2 for n in S.ks[:2]],indexing='ij'),order=1,mode='nearest')
g=np.clip((1486-S.o[2])/11.5,0,.999); cof=8.6*(1-np.sqrt(1-g**2)); wci=1.1*np.exp(-(((S.o[1]+71.5)/3.2)**2))[None,:,None]*np.clip((46-X)/6,0,1); szcz=smax((s2[:,:,None]+cof[None,None]).astype('f4')+wci,Z-1486.4,.6); szcz=smax(szcz,1475.0-Z,1.); log('szczyt')
RL=linia([(31.0,-85.6,1489.5,2.4),(30.6,-86.4,1485.0,2.1),(29.6,-88.6,1479.5,1.75),(28.4,-91.0,1473.6,1.35),(27.5,-92.8,1469.4,.95),(27.1,-93.6,1467.6,.55)],.3); ryl=S.rura(RL[:,:3],RL[:,3])
dod=np.minimum(sc,szcz); E=smin(smin(hs,dod,3.2),ryl,2.2); E0=smin(hs,np.minimum(sc0,szcz),3.2); np.savez(f'{ROB}/kosc_skl_{H}.npz',E0=E0.astype('f4'),oe=oe,hs=hs,wobj=wobj.astype('f4'),dod=dod.astype('f4'),ryl=ryl,E=E.astype('f4'),xo=xo,xi=xi); log('zapis składników')
