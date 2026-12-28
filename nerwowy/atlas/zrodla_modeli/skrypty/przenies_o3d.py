# to samo przeniesienie (z przekształceń kości Z-Anatomy) dla nerwów kończyn z Open3DModel (ten sam układ co Z-Anatomy)
import numpy as np,json,re
from scipy.spatial import cKDTree
S=json.load(open('pliki/z-anatomy/za_siatki.json')); D=np.load('pliki/z-anatomy/za_siatki.npz')
T=np.load('pliki/z-anatomy/kosci_przeksztalcenia.npy',allow_pickle=True)
idx={o['name']:o['i'] for o in S if o['kat']=='kosc'}
good=[dict(b,X=D['v%d'%idx[b['za']]].astype(float)*1000) for b in T if b['przyjeta']]
rng=np.random.default_rng(0)
trees=[cKDTree(b['X'][rng.choice(len(b['X']),min(600,len(b['X'])),replace=False)]) for b in good]
def przenies(P,K=6,pot=4.0):
    d=np.stack([t.query(P)[0] for t in trees],1); I=np.argsort(d,axis=1)[:,:K]; w=1/(np.take_along_axis(d,I,1)+2.0)**pot; w/=w.sum(1,keepdims=True)
    q=np.zeros_like(P)
    for k in range(K):
        for bi in np.unique(I[:,k]):
            m=I[:,k]==bi; b=good[bi]; q[m]+=w[m,k:k+1]*(b['s']*P[m]@b['R'].T+b['t'])
    return q
J=json.load(open('pliki/open3d/o3d_siatki.json')); E=np.load('pliki/open3d/o3d_siatki.npz')
out={};spis=[]
for o in J:
    if o['kat']!='nerw': continue
    V=E['v%d'%o['i']].astype(float)*1000
    Q=np.vstack([przenies(V[a:a+20000]) for a in range(0,len(V),20000)])
    out['v%d'%o['i']]=Q.astype(np.float32); out['t%d'%o['i']]=E['t%d'%o['i']]; o2=dict(o); o2['min']=Q.min(0).round(1).tolist(); o2['max']=Q.max(0).round(1).tolist(); spis.append(o2)
np.savez_compressed('pliki/open3d/o3d_bp3d.npz',**out); json.dump(spis,open('pliki/open3d/o3d_bp3d.json','w'),ensure_ascii=False)
Y={}
import glob,os
for p in glob.glob('pliki/bp3d43/objs/*.obj'):
    if re.search('median nerve|ulnar nerve|radial nerve|musculocutaneous|axillary nerve',p,re.I):
        V=np.array([l.split()[1:4] for l in open(p) if l.startswith('v ')],float)
        n=re.sub(r'.*_FMA\d+_','',p)[:-4]; 
        ALL=np.vstack([out[k] for k in out if k.startswith('v')])
        if n.startswith('Left'): 
            M=V*np.array([-1,1,1])   # Open3DModel ma prawą stronę; BP3D 4.3 lewą – porównanie po odbiciu
        else: M=V
        d=cKDTree(ALL).query(M)[0]; print(f'{n:40s} mediana {np.median(d):5.1f} mm  p90 {np.quantile(d,.9):5.1f}')
print(len(spis),'obiektów', sum(o['tris'] for o in spis),'trójkątów')
