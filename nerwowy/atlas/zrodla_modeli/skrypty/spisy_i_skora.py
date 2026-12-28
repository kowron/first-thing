import numpy as np,json,re
from scipy import ndimage
# 1) spisy
J=json.load(open('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.json')); D=np.load('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.npz')
with open('struktury_z-anatomy.txt','w') as f:
    f.write('Z-Anatomy (commit 4a317a3, 2026-12-16): układ nerwowy + zatoki, przeniesione do układu BP3D\nnazwa | rodzaj (CURVE = rurka o promieniu ~0,5 mm; MESH = bryła lub płat) | trójkąty | rodzic\n(.l = lewa, .r = prawa; bez przedrostka = pojedyncza/para w jednej siatce)\n')
    for k,t in (('nerw','UKŁAD NERWOWY I ZMYSŁY'),('zatoka','ZATOKI OPONY TWARDEJ'),('kontrola','struktury kontrolne (tylko do sprawdzenia dopasowania)')):
        s=sorted([o for o in J if o['kat']==k],key=lambda o:o['name']); f.write(f"\n## {t}: {len(s)} obiektów, {sum(o['tris'] for o in s)} trójkątów\n")
        for o in s: f.write(f"{o['name']} | {o['typ']} | {o['tris']} | {o['parent']}\n")
O=json.load(open('pliki/open3d/o3d_bp3d.json'))
with open('struktury_open3dmodel.txt','w') as f:
    f.write('Open3DModel (AnatomyTOOL), upper-limb + lower-limb: nerwy, strona PRAWA, przeniesione do układu BP3D\nnazwa | trójkąty | grupa\n')
    for o in sorted(O,key=lambda o:(o['plik'],o['name'])): f.write(f"{o['name']} | {o['tris']} | {o['plik']}: {' < '.join(o['chain'])}\n")
    f.write(f"Razem {len(O)} obiektów, {sum(o['tris'] for o in O)} trójkątów\n")
# 2) czy nerwy mieszczą się w skórze naszego ciała
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/FJ2810.obj'
V=[];T=[]
for l in open(B):
    if l.startswith('v '): V.append(l.split()[1:4])
    elif l.startswith('f '):
        q=[int(t.split('/')[0])-1 for t in l.split()[1:]]
        for i in range(1,len(q)-1): T.append((q[0],q[i],q[i+1]))
V=np.array(V,float); T=np.array(T); P=V[T]
a=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2
rng=np.random.default_rng(0); n=4000000; i=rng.choice(len(T),n,p=a/a.sum()); r=np.sqrt(rng.random(n))[:,None]; s=rng.random(n)[:,None]
S=(1-r)*P[i,0]+r*(1-s)*P[i,1]+r*s*P[i,2]
h=2.0; o=V.min(0)-10; m=np.zeros((np.ptp(V,axis=0)/h+12).astype(int),bool); m[tuple(((S-o)/h).astype(int).T)]=1
for k in range(m.shape[2]): m[:,:,k]=ndimage.binary_fill_holes(ndimage.binary_closing(m[:,:,k],iterations=3))
dist=ndimage.distance_transform_edt(~m)*h
print('objętość wnętrza skóry (l):',m.sum()*h**3/1e6)
for name,pts in (('Z-Anatomy nerwy',np.vstack([D['v%d'%o['i']] for o in J if o['kat']=='nerw' and o['typ']=='CURVE'])),('Open3DModel nerwy',np.vstack([np.load('pliki/open3d/o3d_bp3d.npz')['v%d'%o['i']] for o in O]))):
    q=np.clip(((pts-o)/h).astype(int),0,np.array(m.shape)-1); d=dist[tuple(q.T)]
    print(f'{name}: poza skórą >4 mm: {100*(d>4).mean():.2f}% wierzchołków, >15 mm: {100*(d>15).mean():.2f}%')
