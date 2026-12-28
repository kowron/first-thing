# odwrotny kierunek: jak daleko od przeniesionej krzywej Z-Anatomy leży nerw z 4.3 (pnie)
import numpy as np,json,glob,os,re
from scipy.spatial import cKDTree
J=json.load(open('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.json')); D=np.load('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.npz')
def o43(pat):
    V=[]
    for p in glob.glob('pliki/bp3d43/objs/*.obj'):
        if re.search(pat,os.path.basename(p),re.I):
            for l in open(p):
                if l.startswith('v '): V.append(l.split()[1:4])
    return np.array(V,float)
def za(names):
    return np.vstack([D['v%d'%o['i']] for o in J if o['name'] in names])
ALL=cKDTree(np.vstack([D['v%d'%o['i']] for o in J if o['kat']=='nerw' and o['typ']=='CURVE']))
for n4,nz in [('_Left median nerve',['Median nerve.l']),('_Left ulnar nerve',['Ulnar nerve.l']),('_Left radial nerve',['Radial nerve.l']),('_Trunk of left vagus',['Vagus nerve (X).l']),('_Trunk of right vagus',['Vagus nerve (X).r']),('_Left musculocutaneous',['Musculocutaneous nerve.l']),('_Trunk of left phrenic',[o['name'] for o in J if 'hrenic' in o['name'] and o['name'].endswith('.l')]),('_Left optic nerve',['Optic nerve (II).l'])]:
    Y=o43(n4)
    if not len(Y) or not any(o['name'] in nz for o in J): print(n4,'brak pary'); continue
    d=cKDTree(za(nz)).query(Y)[0]; d2=ALL.query(Y)[0]; print(f'{n4[1:]:32s} do tego samego nerwu: mediana {np.median(d):5.1f} mm | do najbliższego nerwu Z-A: mediana {np.median(d2):5.1f} p90 {np.quantile(d2,.9):5.1f}')
