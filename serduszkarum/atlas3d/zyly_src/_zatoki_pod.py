"""podgląd regionu zatoki: czaszka przecięta (bez sklepienia), kręgi, żyły na niebiesko, tętnice czerwone.
python3 _zatoki_pod.py out.png "az,el,x,y,z,kadr;…" [--ciecie z<1545|x>0|brak] [--kosci 'wzór'] [--zyly 'regex'] [--tet 'regex'] [--mozg 'nazwy;'] [--wyr 'regex'] [--przezr .5]"""
import sys, os, re, json, subprocess, argparse; T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib'); from zyly import *
import trimesh
a = argparse.ArgumentParser(); a.add_argument('o'); a.add_argument('w'); a.add_argument('--ciecie', default=''); a.add_argument('--kosci', default='re:^(Left |Right )?(parietal|occipital|temporal|sphenoid|frontal|zygomatic|lacrimal|nasal|palatine) bone$|^Ethmoid$|maxilla$'); a.add_argument('--zyly', default='.'); a.add_argument('--tet', default=''); a.add_argument('--mozg', default=''); a.add_argument('--wyr', default=''); a.add_argument('--przezr', type=float, default=1); a.add_argument('--bok', type=int, default=800); q = a.parse_args()
G, buf = [], b''
def dodaj(n, v, t, kol, op=1):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.astype('<f4').tobytes()+N.astype('<f4').tobytes()+t.astype('<u4').tobytes()
def tnij(v, t):
    if not q.ciecie: return v, t
    m = trimesh.Trimesh(v, t, process=False)
    for c in q.ciecie.split(','):
        i = 'xyz'.index(c[0]); w = float(c[2:]); n = np.zeros(3); n[i] = 1 if c[1] == '>' else -1; o = np.zeros(3); o[i] = w; m = trimesh.intersections.slice_mesh_plane(m, n, o)
    return np.array(m.vertices), np.array(m.faces)
for x, kol, op in [(q.kosci, 'e6d9bd', q.przezr), (q.mozg, 'd9a9a0', 1)]:
    for y in [z for z in x.split(';') if z]:
        v, t = tnij(*siatka(y)); dodaj('k', v, t, kol, op)
def rury(L, kol):
    V, T, o = [], [], 0
    for P, r in L: v, t = rura(P, r); V.append(v); T.append(t+o); o += len(v)
    if V: dodaj('n', np.concatenate(V), np.concatenate(T), kol)
W, u = sklej(['zatoki'], druk=False); W = [c for c in W if re.search(q.zyly, c['i'])]
if q.tet: rury([(np.array(c['os']).reshape(-1, 3)/20, np.array(c['r'])/50) for c in json.load(open(T3+'/dane3d.json'))['e'] if re.search(q.tet, c['i'])], 'c8161d')
rury([(c['P'], c['r']) for c in W if not (q.wyr and re.search(q.wyr, c['i']))], '3f6fd0'); rury([(c['P'], c['r']) for c in W if q.wyr and re.search(q.wyr, c['i'])], 'ffc21a')
wid = [[float(z) for z in w.split(',')] for w in q.w.split(';')]; p = f'{T3}/podglad/.t{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w'))
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.o)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-600:]); os.remove(p+'.bin'); os.remove(p+'.json')
