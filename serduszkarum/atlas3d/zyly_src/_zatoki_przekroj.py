"""przekroje z siatką współrzędnych dla regionu zatoki: python3 _zatoki_przekroj.py out.png z|y|x poz,poz x0,x1,y0,y1 [krok siatki] [regex tętnic] [zyly/region.json]"""
import sys, re; sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/t3d/lib'); from baza import *
sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa'); import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh
from matplotlib.collections import LineCollection as LC
out, o_, poz, ram = sys.argv[1:5]; poz = [float(a) for a in poz.split(',')]; ram = [float(a) for a in ram.split(',')]; kr = float(sys.argv[5]) if len(sys.argv) > 5 else 5; rt = sys.argv[6] if len(sys.argv) > 6 else '.'; zy = sys.argv[7:]
K = {'re:^(Left temporal|Right temporal) bone': '#c08040', 'Sphenoid bone': '#8a8a10', 'Occipital bone': '#555', 're:^(Left|Right) parietal bone': '#a0522d', 'Frontal bone': '#a09080', 'Ethmoid': '#6060ff', 'Left maxilla': '#c0a0a0', 'Left zygomatic bone': '#909090', 'Cerebellum': '#7ac', 'Tentorium cerebelli': '#0a0', 'Corpus callosum': '#c8c', 'Pineal body': '#a0f', 'Pituitary gland': '#f0f', 'Skin': '#222', 'Left sclera': '#88f', 'Left superior rectus': '#c44', 'Left inferior rectus': '#c44', 'Left lateral rectus': '#c44', 'Left medial rectus': '#c44', 'Left superior oblique': '#d80', 'Left inferior oblique': '#d80', 'Left optic nerve': '#cc0',
 're:(vertebra|^Atlas|^Axis|^Sacrum)$': '#777', 're:^Intervertebral disk': '#bbf', 'Spinal cord': '#cc0', 'Medulla oblongata': '#cc0', 'Left rectus capitis posterior major': '#d66', 'Left rectus capitis posterior minor': '#d66', 'Left inferior oblique part': '#d66', 'Left lateral pterygoid': '#d66'}
a_ = 'xyz'.index(o_); u, v = [i for i in range(3) if i != a_]; n = np.zeros(3); n[a_] = 1
k = int(np.ceil(np.sqrt(len(poz)))); w = int(np.ceil(len(poz)/k)); F, A = plt.subplots(w, k, figsize=(6.4*k, 6.4*w*(ram[3]-ram[2])/(ram[1]-ram[0])+.4), squeeze=False); S = []
for q, kol in K.items():
    for f in pliki(q): m = trimesh.Trimesh(*siatka(f), process=False); S.append((m, kol))
N = [(c['i'], np.array(c['os']).reshape(-1, 3)/20, np.array(c['r'])/50, 'red') for c in json.load(open(T3+'/dane3d.json'))['e'] if re.search(rt, c['i'])]
for f in zy:
    for c in json.load(open(f))['nacz']: N.append((c['id'], np.array(c['os']).reshape(-1, 3), np.array(c['r']), 'blue'))
for a, p in zip(A.ravel(), poz):
    o = np.zeros(3); o[a_] = p
    for m, kol in S:
        if not m.bounds[0][a_] <= p <= m.bounds[1][a_]: continue
        L = trimesh.intersections.mesh_plane(m, n, o)
        if len(L): a.add_collection(LC(L[:, :, [u, v]], colors=kol, linewidths=1.3))
    for i, P, r, kol in N:
        r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r)
        for j in np.where((P[:-1, a_]-p)*(P[1:, a_]-p) <= 0)[0]:
            t = (p-P[j][a_])/((P[j+1][a_]-P[j][a_]) or 1); X = P[j]+t*(P[j+1]-P[j])
            if ram[0] < X[u] < ram[1] and ram[2] < X[v] < ram[3]: a.add_patch(plt.Circle((X[u], X[v]), r[j], color=kol, alpha=.6)); a.text(X[u], X[v], re.sub('^(t|g|gg|z)-', '', i)[:12], fontsize=5)
    a.set_xlim(ram[0], ram[1]); a.set_ylim(ram[2], ram[3]); a.set_aspect('equal'); a.set_title(f'{o_}={p:g}', fontsize=9, pad=2); a.grid(alpha=.4, lw=.5); a.tick_params(labelsize=7); a.set_xticks(np.arange(np.ceil(ram[0]/kr)*kr, ram[1]+.1, kr)); a.set_yticks(np.arange(np.ceil(ram[2]/kr)*kr, ram[3]+.1, kr)); a.tick_params(axis='x', rotation=90)
F.tight_layout(pad=.3); F.savefig(out, dpi=66)
