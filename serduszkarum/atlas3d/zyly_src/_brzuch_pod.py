"""podgląd żył w barwach: python3 _brzuch_pod.py out.png "id,id…|*" [--t "tętnice id,…|*"] [--n "Pancreas;Stomach"] [--k kosci] [--bok 900] [--p 4] -w az,el,x,y,z,kadr …
niebieski = układ żż. głównych, fioletowy = układ wrotny, żółty = --zol id"""
import argparse, json, sys, os, subprocess; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from zyly import *; import fnmatch
a = argparse.ArgumentParser(); a.add_argument('o'); a.add_argument('id'); a.add_argument('--t', default=''); a.add_argument('--n', default=''); a.add_argument('--k', default=''); a.add_argument('--bok', type=int, default=800); a.add_argument('--p', type=int, default=4); a.add_argument('--zol', default=''); a.add_argument('--plec', default='m'); a.add_argument('--przez', type=float, default=1); a.add_argument('-w', action='append'); q = a.parse_args()
WR_ = set(); 
for i in TT:
    x = i
    while x: 
        if x == 'z-wrotna': WR_.add(i); break
        x = TT[x]['od']
G, buf = [], b''
def dodaj(n, v, t, kol, op=1):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.astype('<f4').tobytes()+N.astype('<f4').tobytes()+t.astype('<u4').tobytes()
pas = lambda i, w: any(fnmatch.fnmatch(i, x) for x in w.split(',') if x)
def rury(N, war, kol):
    V, T, o = [], [], 0
    for c in N:
        if c.get('plec', q.plec) != q.plec or not war(c): continue
        v, t = rura(np.array(c['os']).reshape(-1, 3), c['r']); V.append(v); T.append(t+o); o += len(v)
    if V: dodaj('tetnice', np.concatenate(V), np.concatenate(T), kol)
Z = json.load(open(T3+'/zyly/brzuch.json'))['nacz']; Z = [c for c in Z if pas(c['id'], q.id) and (c.get('p') or 3) <= q.p]
rury(Z, lambda c: c['id'] not in WR_ and not pas(c['id'], q.zol), '3f6fd0'); rury(Z, lambda c: c['id'] in WR_ and not pas(c['id'], q.zol), '8b55c9'); rury(Z, lambda c: pas(c['id'], q.zol), 'f2b21c')
if q.t: rury(sum((json.load(open(f'{T3}/tetnice/{r}.json'))['nacz'] for r in ('brzuch', 'miednica')), []), lambda c: pas(c['id'], q.t) and (c.get('p') or 3) <= q.p, 'd0232a')
for w, kol, op in ((q.k, 'e6d9bd', 1), (q.n, 'b98a6a', q.przez)):
    L = [x for x in w.split(';') if x]
    if L: v, t = siatka(*L, lekko=9000); dodaj('miesnie' if op < 1 else 'kosci', v, t, kol, op)
wid = [[float(z) for z in w.split(',')] for w in q.w]; p = f'{T3}/podglad/.z{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w'))
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.o)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-300:]); os.remove(p+'.bin'); os.remove(p+'.json')
