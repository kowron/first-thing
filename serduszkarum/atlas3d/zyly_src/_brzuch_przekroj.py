"""przekroje brzucha: python3 _brzuch_przekroj.py out.png z 1080,1060 x0,x1,y0,y1 [tetnice/brzuch.json]"""
import sys; sys.path.insert(0, __file__.rsplit('/',2)[0]+'/lib')
from baza import *; sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa')
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh
from matplotlib.collections import LineCollection as LC
out, os_, poz, ram = sys.argv[1:5]; poz = [float(a) for a in poz.split(',')]; ram = [float(a) for a in ram.split(',')]
K = {'re:^(Eleventh|Twelfth) thoracic vertebra$': '#aa8', 're:^(First|Second|Third|Fourth|Fifth) lumbar vertebra$': '#997', 're:(hip bone|^Sacrum|[Rr]ib$)': '#aa9', 'Stomach': '#e08', 'Duodenum': '#0a0', 'Pancreas': '#c90', 'Spleen': '#808', 're:(Left|Right) kidney': '#840', 're:adrenal gland': '#f60', 're:^(Ascending|Transverse|Descending) colon$': '#5a5', 'Rectum': '#5a5', 'Appendix': '#0c8', 'Gallbladder': '#0bb', 're:(Inferior vena cava|suprarenal vein|renal vein|[Ss]plenic vein|mesenteric vein|ureter|common iliac vein)': '#00f', 'Hepatic portal vein': '#66f', 'Superior mesenteric vein': '#66f', 'Common hepatic duct': '#7c0', 're:(psoas major)$': '#d66', 'Diaphragm': '#b33', 're:ureter$': '#0cc', 'FJ3427': '#f00', 'FJ3644': '#f00', 'Mesentery of small intestine': '#ddd', 'Transverse mesocolon': '#bdb', 're:abdominis$|oblique$': '#fbb', 'Caudate lobe of liver': '#a66'}
ax_i = 'xyz'.index(os_); u, v = [i for i in range(3) if i != ax_i]; n = np.zeros(3); n[ax_i] = 1
k = int(np.ceil(np.sqrt(len(poz)))); w = int(np.ceil(len(poz)/k)); F, A = plt.subplots(w, k, figsize=(8*k, 8*w*(ram[3]-ram[2])/(ram[1]-ram[0])+.4*w), squeeze=False); nacz = []
for f in sys.argv[5:]:
    for c in json.load(open(f))['nacz']: nacz.append((c['id'], np.array(c['os']).reshape(-1, 3), np.array(c['r'])))
S = {}
for q, kol in K.items():
    try: S[q] = (trimesh.Trimesh(*siatka(q), process=False), kol)
    except KeyError: print('brak', q)
for a, p in zip(A.ravel(), poz):
    o = np.zeros(3); o[ax_i] = p
    for q, (m, kol) in S.items():
        if not m.bounds[0][ax_i] <= p <= m.bounds[1][ax_i]: continue
        L = trimesh.intersections.mesh_plane(m, n, o)
        if len(L): a.add_collection(LC(L[:, :, [u, v]], colors=kol, linewidths=1.3))
    for i, P, r in nacz:
        for j in range(len(P)-1):
            if (P[j][ax_i]-p)*(P[j+1][ax_i]-p) <= 0:
                t = (p-P[j][ax_i])/((P[j+1][ax_i]-P[j][ax_i]) or 1); X = P[j]+t*(P[j+1]-P[j]); a.add_patch(plt.Circle((X[u], X[v]), r[j], color='red', alpha=.7)); a.text(X[u], X[v], i.replace('t-', '')[:16], fontsize=6, clip_on=True)
    a.set_xlim(ram[0], ram[1]); a.set_ylim(ram[2], ram[3]); a.set_aspect('equal'); a.set_title(f'{os_}={p:g}', fontsize=9, pad=2); a.grid(alpha=.35, lw=.5); a.tick_params(labelsize=7); a.set_xticks(np.arange(np.ceil(ram[0]/10)*10, ram[1]+.1, 10)); a.set_yticks(np.arange(np.ceil(ram[2]/10)*10, ram[3]+.1, 10))
F.tight_layout(pad=.3); F.savefig(out, dpi=75)
