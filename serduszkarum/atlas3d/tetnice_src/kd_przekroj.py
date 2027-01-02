"""przekroje kończyny dolnej z podpisami: python3 tetnice_src/kd_przekroj.py out.png z 800,780 x0,x1,y0,y1 [region.json|-] [kolumny] ; os 'x','y','z'"""
import sys, zlib; sys.path.insert(0, sys.path[0]+'/../lib')
from baza import *; sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa')
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh, colorsys
from matplotlib.collections import LineCollection as LC
out, os_, poz, ram = sys.argv[1:5]; poz = [float(a) for a in poz.split(',')]; ram = [float(a) for a in ram.split(',')]
ax_i = 'xyz'.index(os_[0]); u, v = [i for i in range(3) if i != ax_i]; n = np.zeros(3); n[ax_i] = 1
# układ stopy (4. znak osi 's', np. 'ys'): w = w bok (x), y = −odległość od guza piętowego ku II palcowi, z bez zmian
ST = len(sys.argv[2]) > 1; C0 = np.array([73., -40, 0]); L_ = np.array([.32, -.947, 0]); L_ /= np.linalg.norm(L_); W_ = np.array([-L_[1], L_[0], 0]); RS = np.stack([W_, -L_, [0, 0, 1.]])
ukl = (lambda P: (np.asarray(P, float)-C0)@RS.T) if ST else (lambda P: np.asarray(P, float))
KL = json.load(open(T3+'/klasy.json')); A_ = set(KL['A'])
KOSC = re.compile(r'hip bone|femur|tibia$|fibula$|patella|talus|calcaneus|cuneiform bone|cuboid bone|navicular bone|metatarsal bone|phalanx|sesamoid', re.I)
POM = re.compile(r'Skin|artery|venous|lymph|bronch|nail|segment|Set of (dig|per|plan|dors)|metacarpal vein|digital vein', re.I); ZYLY = re.compile(r'vein', re.I)
SK = {}
def skrot(s): return re.sub(r'\b(Left|left|of|muscle|foot|bone)\b', '', s).replace('  ', ' ').strip()[:24]
CI = json.load(open(T3+'/podglad/cialo_kd.json'))
def siec(f):
    if f not in SK: v, t = (np.array(CI[f]['v']).reshape(-1, 3), np.array(CI[f]['t']).reshape(-1, 3)) if f in CI else siatka(f); SK[f] = trimesh.Trimesh(ukl(v), t, process=False)
    return SK[f]
SPIS = [(f, q[0], q[1]) for f, q in PLIKI.items() if not ('ight ' in q[0] or q[0][-5:] == 'ight') and q[1][3] > 0 and not (q[0].startswith('Set of') and (q[1][0]+q[1][3]) < 0)]
if ST: SPIS = [(f, n_, np.r_[siec(f).bounds[0], siec(f).bounds[1]]) for f, n_, b in SPIS if b[2] < 60 and b[0] > 20]
SPIS += [(f, '#'+f, np.r_[siec(f).bounds[0], siec(f).bounds[1]]) for f in CI]
nacz = []
if len(sys.argv) > 5 and sys.argv[5] != '-':
    for f in sys.argv[5].split(','):
        for c in json.load(open(f))['nacz']: nacz.append((c['id'], ukl(np.array(c['os']).reshape(-1, 3)), np.array(c['r'])))
kol = int(sys.argv[6]) if len(sys.argv) > 6 else int(np.ceil(len(poz)**.5)); w = int(np.ceil(len(poz)/kol)); F, A = plt.subplots(w, kol, figsize=(6.4*kol, 6.4*w*(ram[3]-ram[2])/(ram[1]-ram[0])+.3*w), squeeze=False)
for a, p in zip(A.ravel(), poz):
    o = np.zeros(3); o[ax_i] = p
    for f, nz, b in SPIS:
        q = (nz,)
        if not (b[ax_i] <= p <= b[ax_i+3]) or b[u] > ram[1] or b[u+3] < ram[0] or b[v] > ram[3] or b[v+3] < ram[2]: continue
        tet = f in A_
        if POM.search(q[0]) and not tet and q[0] != 'Skin': continue
        L = trimesh.intersections.mesh_plane(siec(f), n, o)
        if not len(L): continue
        L = L[:, :, [u, v]]; zy = ZYLY.search(q[0]); ko = KOSC.search(q[0])
        c = '#d22' if tet else '#26c' if zy else '#666' if ko else '#bbb' if q[0] == 'Skin' else colorsys.hsv_to_rgb((zlib.crc32(q[0].encode()) % 997)/997, .85, .72)
        a.add_collection(LC(L, colors=[c], linewidths=1.8 if ko else .8 if tet or zy else 1.1))
        if q[0] == 'Skin' or tet: continue
        m = L.reshape(-1, 2); m = m[(m[:, 0] > ram[0]) & (m[:, 0] < ram[1]) & (m[:, 1] > ram[2]) & (m[:, 1] < ram[3])]
        if len(m): a.text(*m.mean(0), skrot(q[0]), fontsize=5.6, color=c, ha='center', clip_on=True)
    for i, P, r in nacz:
        for j in range(len(P)-1):
            if (P[j][ax_i]-p)*(P[j+1][ax_i]-p) <= 0 and P[j][ax_i] != P[j+1][ax_i]:
                t = (p-P[j][ax_i])/(P[j+1][ax_i]-P[j][ax_i]); X = P[j]+t*(P[j+1]-P[j]); a.add_patch(plt.Circle((X[u], X[v]), r[min(j, len(r)-1)], color='red', alpha=.8)); a.text(X[u]+1, X[v]+1, i.replace('t-', '').replace('g-', '')[:16], fontsize=5.5, color='#900', clip_on=True)
    a.set_xlim(ram[0], ram[1]); a.set_ylim((ram[3], ram[2]) if os_[0] == 'z' else (ram[2], ram[3])); a.set_aspect('equal'); a.set_title(f'{os_}={p:g}', fontsize=9, pad=2); a.grid(alpha=.3, lw=.5); a.tick_params(labelsize=6)
    st = 5 if ram[1]-ram[0] < 110 else 10; a.set_xticks(np.arange(np.ceil(ram[0]/st)*st, ram[1]+.1, st)); a.set_yticks(np.arange(np.ceil(ram[2]/st)*st, ram[3]+.1, st)); a.tick_params(axis='x', rotation=90)
F.tight_layout(pad=.3); F.savefig(out, dpi=95)
