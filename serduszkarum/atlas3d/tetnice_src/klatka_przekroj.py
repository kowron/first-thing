"""podpisane przekroje WSZYSTKICH siatek w oknie: python3 klatka_przekroj.py out.png z 1340,1350 x0,x1,y0,y1 [wyklucz-regex] [region.json…]"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from baza import *; sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa')
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh
from matplotlib.collections import LineCollection as LC
out, os_, poz, ram = sys.argv[1:5]; poz = [float(a) for a in poz.split(',')]; ram = [float(a) for a in ram.split(',')]; wyk = (sys.argv[5] if len(sys.argv) > 5 else '') or 'vein|bronch|nerve|segment'
ax = 'xyz'.index(os_); u, v = [i for i in range(3) if i != ax]; n = np.zeros(3); n[ax] = 1
nacz = [(c['id'], np.array(c['os']).reshape(-1, 3), np.array(c['r']), c['str']) for f in sys.argv[6:] for c in json.load(open(f))['nacz']]
k = min(len(poz), 2 if ram[1]-ram[0] > ram[3]-ram[2] else 3); w = int(np.ceil(len(poz)/k)); s = 7; F, A = plt.subplots(w, k, figsize=(s*k, s*w*(ram[3]-ram[2])/(ram[1]-ram[0])+.3*w), squeeze=False); C = plt.cm.tab20.colors
for a, p in zip(A.ravel(), poz):
    o = np.zeros(3); o[ax] = p; j = 0
    for f, q in PLIKI.items():
        b = q[1]
        if b[ax] > p or b[ax+3] < p or b[u] > ram[1] or b[u+3] < ram[0] or b[v] > ram[3] or b[v+3] < ram[2] or re.search(wyk, q[0], re.I): continue
        L = trimesh.intersections.mesh_plane(trimesh.Trimesh(*siatka(f), process=False), n, o)
        if not len(L): continue
        L = L[:, :, [u, v]]; M = L.mean(1); m = (M[:, 0] > ram[0]) & (M[:, 0] < ram[1]) & (M[:, 1] > ram[2]) & (M[:, 1] < ram[3])
        if not m.any(): continue
        kol = '#d00' if 'arter' in q[0] or 'aort' in q[0] else '#000' if re.search('rib|vertebra|clav|sternum|manub|scapula$|cartil', q[0]) else C[j % 20]; a.add_collection(LC(L[m], colors=[kol], linewidths=1.6 if kol == '#000' else 1)); c = M[m][np.argmin(np.linalg.norm(M[m]-M[m].mean(0), axis=1))]
        a.text(c[0], c[1], re.sub('Left |artery|muscle|vertebra|tery', '', q[0])[:22], fontsize=6.5, color=kol); j += 1
    for i, P, r, st in nacz:
        for S in ([1, -1] if st == 'L' else [1]):
            Q = P*[S, 1, 1]
            for h in range(len(Q)-1):
                if (Q[h][ax]-p)*(Q[h+1][ax]-p) <= 0:
                    t = (p-Q[h][ax])/((Q[h+1][ax]-Q[h][ax]) or 1); X = Q[h]+t*(Q[h+1]-Q[h])
                    if ram[0] < X[u] < ram[1] and ram[2] < X[v] < ram[3]: a.add_patch(plt.Circle((X[u], X[v]), r[h], color='red', alpha=.6)); a.text(X[u], X[v], i[:18], fontsize=6, color='#800')
    a.set_xlim(ram[0], ram[1]); a.set_ylim(ram[2], ram[3]); a.set_aspect('equal'); a.set_title(f'{os_}={p:g}', fontsize=9, pad=2); kr = 5 if ram[1]-ram[0] < 90 else 10; a.set_xticks(np.arange(np.ceil(ram[0]/kr)*kr, ram[1]+.1, kr)); a.set_yticks(np.arange(np.ceil(ram[2]/kr)*kr, ram[3]+.1, kr)); a.grid(alpha=.35, lw=.5); a.tick_params(labelsize=7)
F.subplots_adjust(.03, .03, .99, .97, .07, .1); F.savefig(out, dpi=95)
