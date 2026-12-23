"""przekroje z podpisami: python3 _glowa_prz.py out.png z|y|x poz,poz x0,x1,y0,y1 [krok siatki] – mięśnie i narządy z paczki ciała, kości i skóra z bazy, tętnice (dane3d), żyły (zyly/*.json)"""
import os, sys, re; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from baza import *
sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa'); import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh
from matplotlib.collections import LineCollection as LC
out, o_, poz, ram = sys.argv[1:5]; poz = [float(a) for a in poz.split(',')]; ram = [float(a) for a in ram.split(',')]; kr = float(sys.argv[5]) if len(sys.argv) > 5 else 5
ax = 'xyz'.index(o_); u, v = [i for i in range(3) if i != ax]; n = np.zeros(3); n[ax] = 1; S = []
b = np.fromfile(T3+'/cache/zgl_cialo_miesnie-glowa.bin', 'u1'); m_ = json.load(open(T3+'/cache/zgl_cialo_miesnie-glowa.json')); V = np.frombuffer(b[:m_['n']*12].tobytes(), '<f4').reshape(-1, 3); T = np.frombuffer(b[m_['n']*12:m_['n']*12+m_['m']*4].tobytes(), '<u4').reshape(-1, 3)
KOL = plt.cm.tab20.colors
for j, o in enumerate(m_['o']):
    if o['str'] == 'P': continue
    t = T[o['t'][0]//3:(o['t'][0]+o['t'][1])//3]; q, i = np.unique(t, return_inverse=True); S.append((trimesh.Trimesh(V[q], i.reshape(-1, 3), process=False), KOL[j % 20], 1.1, o['id'][:14]))
for w in ['Mandible', 'Left temporal bone', 'Sphenoid bone', 'Left maxilla', 'Left palatine bone', 'Left zygomatic bone', 'Occipital bone', 'Hyoid bone', 'Left clavicle', 'Manubrium', 'Atlas', 'Axis', 're:^(Third|Fourth|Fifth|Sixth|Seventh) cervical vertebra$', 'First thoracic vertebra', 'Left first rib', 'Left nasal bone', 'Frontal bone']:
    try: S.append((trimesh.Trimesh(*siatka(w), process=False), '#222', 1.8, ''))
    except KeyError: print('brak', w)
for w in ['re:^Left (semispinalis|trapezius|splenius|levator scap|longissimus)', 're:rapezius']:
    for f in pliki(w): S.append((trimesh.Trimesh(*siatka(f), process=False), '#a86', .9, PLIKI[f][0][5:16]))
S.append((trimesh.Trimesh(*siatka('Skin'), process=False), '#e8a', 1.4, ''))
N = [(c['i'], np.array(c['os']).reshape(-1, 3)/20, np.array(c['r'])/50, 'red') for c in json.load(open(T3+'/dane3d.json'))['e']]
for f in sorted(os.listdir(T3+'/zyly')):
    if f.endswith('.json'):
        for c in json.load(open(T3+'/zyly/'+f))['nacz']: N.append((c['id'], np.array(c['os']).reshape(-1, 3), np.array(c['r']), 'blue'))
k = int(np.ceil(np.sqrt(len(poz)))); w = int(np.ceil(len(poz)/k)); F, A = plt.subplots(w, k, figsize=(6.4*k, 6.4*w*(ram[3]-ram[2])/(ram[1]-ram[0])+.4), squeeze=False)
for a, p in zip(A.ravel(), poz):
    o = np.zeros(3); o[ax] = p
    for m, kol, lw, na in S:
        if not m.bounds[0][ax] <= p <= m.bounds[1][ax]: continue
        L = trimesh.intersections.mesh_plane(m, n, o)
        if len(L):
            a.add_collection(LC(L[:, :, [u, v]], colors=[kol], linewidths=lw)); c = L[:, :, [u, v]].reshape(-1, 2); c = c[(c[:, 0] > ram[0]) & (c[:, 0] < ram[1]) & (c[:, 1] > ram[2]) & (c[:, 1] < ram[3])]
            if na and len(c): a.text(*c.mean(0), na, fontsize=6, color=kol, ha='center')
    for i, P, r, kol in N:
        r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)
        for j in np.where((P[:-1, ax]-p)*(P[1:, ax]-p) <= 0)[0]:
            t = (p-P[j][ax])/((P[j+1][ax]-P[j][ax]) or 1); X = P[j]+t*(P[j+1]-P[j])
            if ram[0] < X[u] < ram[1] and ram[2] < X[v] < ram[3]: a.add_patch(plt.Circle((X[u], X[v]), r[j], color=kol, alpha=.55)); a.text(X[u], X[v], re.sub('^(t|g|gg|z)-', '', i)[:12], fontsize=5.5)
    a.set_xlim(ram[0], ram[1]); a.set_ylim(ram[2], ram[3]); a.set_aspect('equal'); a.set_title(f'{o_}={p:g}', fontsize=9, pad=2); a.grid(alpha=.4, lw=.5); a.tick_params(labelsize=7); a.set_xticks(np.arange(np.ceil(ram[0]/kr)*kr, ram[1]+.1, kr)); a.set_yticks(np.arange(np.ceil(ram[2]/kr)*kr, ram[3]+.1, kr))
F.tight_layout(pad=.3); F.savefig(out, dpi=72)
