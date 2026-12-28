# statystyki pobranych siatek 4.3, spis struktur i zgodność układu z 4.0
import glob,os,re,numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
D='pliki/bp3d43/objs/'; B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'
def load(p):
    V=[];F=[];name=''
    for l in open(p,encoding='latin1'):
        if l.startswith('v '): V.append(l.split()[1:4])
        elif l.startswith('f '): F.append([int(t.split('/')[0]) for t in l.split()[1:]])
        elif 'English name' in l: name=l.split(':',1)[1].strip()
    V=np.array(V,float); T=[]
    for f in F:
        for i in range(1,len(f)-1): T.append((f[0]-1,f[i]-1,f[i+1]-1))
    return name,V,np.array(T)
def comps(V,T):
    # po sklejeniu pokrywających się wierzchołków
    u,inv=np.unique(np.round(V,3),axis=0,return_inverse=True); t=inv.reshape(-1)[T]
    e=np.vstack([t[:,[0,1]],t[:,[1,2]]]); n=len(u)
    g=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n))
    c,_=connected_components(g,directed=False)
    edges=np.sort(np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),axis=1)
    _,cnt=np.unique(edges,axis=0,return_counts=True)
    return c,(cnt==1).mean()
rows=[]
for p in sorted(glob.glob(D+'*.obj')):
    n,V,T=load(p); c,open_=comps(V,T)
    fj,bp,fma=os.path.basename(p).split('_')[:3]
    rows.append((n,fj,fma,len(T),c,open_,V.min(0),V.max(0)))
rows.sort()
tot=sum(r[3] for r in rows)
with open('struktury_bodyparts3d43.txt','w') as f:
    f.write('BodyParts3D 4.3 (Anatomography) – elementy, których nie ma w naszym 4.0, z zakresu układu nerwowego i zmysłów (+ 6 kości kontrolnych)\n')
    f.write('Układ: mm, ten sam co 4.0. Kolumny: nazwa | FJ | FMA | trójkąty | liczba osobnych kawałków | udział krawędzi brzegowych (0 = bryła zamknięta) | zakres xmin..xmax, ymin..ymax, zmin..zmax\n\n')
    for n,fj,fma,t,c,o,a,b in rows:
        f.write(f'{n} | {fj} | {fma} | {t} | {c} | {o:.2f} | {a[0]:.0f}..{b[0]:.0f}, {a[1]:.0f}..{b[1]:.0f}, {a[2]:.0f}..{b[2]:.0f}\n')
    f.write(f'\nRazem: {len(rows)} siatek, {tot} trójkątów\n')
print(len(rows),'siatek',tot,'trójkątów; zamknięte:',sum(r[5]<0.01 for r in rows),'otwarte>5%:',sum(r[5]>0.05 for r in rows))
# zgodność układu: kości 4.3 vs 4.0
old={}
for p in glob.glob(B+'*.obj'):
    with open(p,encoding='latin1') as f:
        for l in f:
            if 'English name' in l: old.setdefault(l.split(':',1)[1].strip().lower(),p)
            if l.startswith('v '): break
chk=['atlas','frontal bone','left femur','mandible','occipital bone','left temporal bone']
chk+= [r[0].lower() for r in rows if r[0].lower() in old and r[0].lower() not in chk]
print('nazwy wspólne z 4.0 wśród pobranych:',len(chk))
meds=[]
for n in chk:
    if n not in old: print('brak w 4.0',n); continue
    r=[r for r in rows if r[0].lower()==n]
    if not r: continue
    p=glob.glob(D+r[0][1]+'_*')[0]; _,V,_=load(p); _,W,_=load(old[n]); d,_=cKDTree(W).query(V); meds.append(np.median(d))
    dc=(V.min(0)+V.max(0))/2-(W.min(0)+W.max(0))/2
    print(f'  {n:45s} med={np.median(d):.2f} p95={np.quantile(d,.95):.2f} przesunięcie środka={dc.round(2)}')
print('mediana median:',np.median(meds))
