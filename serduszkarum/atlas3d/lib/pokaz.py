"""Szybki podgląd 3D do PNG (arkusz kilku widoków). Przykład:
 python3 lib/pokaz.py -o podglad/x.png --kosci "Left femur;Left tibia;re:^Left (patella|fibula)$" --miesnie "Left sartorius;…" --narzady "Left kidney" --tetnice tetnice/udo.json --wyroznij t-udowa --baza "Left femoral artery" -w "0,0" -w "180,0" -w "90,20,60,-80,500,400"
 -w azymut,wysokość[,cel x,y,z,wysokość kadru mm]  azymut 0 = od przodu, 90 = od lewej strony ciała, 180 = od tyłu, −90 = od prawej; bez celu = cała scena z tętnicami (albo z obiektami)
 --baza: surowe siatki tętnic bazy (pomarańczowe, do porównania), --przezroczyste 0.35: kości i mięśnie półprzezroczyste, --bok 700 (piksele kadru), --lustro: dorysuj prawą stronę"""
import argparse, json, sys, os, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from baza import *
a = argparse.ArgumentParser(); a.add_argument('-o', default=T3+'/podglad/_x.png'); a.add_argument('-w', action='append')
for g in ['kosci', 'miesnie', 'narzady', 'baza', 'skora']: a.add_argument('--'+g, default='')
a.add_argument('--tetnice', nargs='*', default=[]); a.add_argument('--wyroznij', default=''); a.add_argument('--przezroczyste', type=float, default=1); a.add_argument('--bok', type=int, default=700); a.add_argument('--lustro', action='store_true'); a.add_argument('--lekko', type=int, default=9000); q = a.parse_args()
G, buf = [], b''; pud = []
def dodaj(n, v, t, kol, op=1):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.astype('<f4').tobytes()+N.astype('<f4').tobytes()+t.astype('<u4').tobytes()
for g, kol in [('kosci', 'e6d9bd'), ('miesnie', 'a4483f'), ('narzady', '8c4a3c'), ('baza', 'f08c1e')]:
    L = [x.strip() for x in getattr(q, g).split(';') if x.strip()]
    if L: v, t = siatka(*L, lekko=q.lekko); dodaj(g, v, t, kol, q.przezroczyste if g in('kosci', 'miesnie') else 1); pud.append((0 if g != 'baza' else 1, v.min(0), v.max(0)))
W = set(q.wyroznij.split(',')); V = {0: [[], [], 0], 1: [[], [], 0]}
for f in q.tetnice:
    d = json.load(open(f)); 
    for c in d['nacz']:
        P = np.array(c['os'], float).reshape(-1, 3)
        for s in ([1, -1] if q.lustro and c.get('str', 'L') == 'L' else [1]):
            v, t = rura(P*[s, 1, 1], c['r']); w = V[1 if c['id'] in W else 0]; w[0].append(v); w[1].append(t+w[2]); w[2] += len(v)
for k, kol in [(0, 'c8161d'), (1, 'ffc21a')]:
    if V[k][0]: v = np.concatenate(V[k][0]); dodaj('tetnice', v, np.concatenate(V[k][1]), kol); pud.append((2 if k == 0 else 3, v.min(0), v.max(0)))
if q.skora: v, t = siatka('Skin', lekko=60000); dodaj('skora', v, t, 'f0b9a0', -1)
m = max(p[0] for p in pud); B = [p for p in pud if p[0] == m or (m == 3 and p[0] == 3)]; lo = np.min([p[1] for p in B], 0); hi = np.max([p[2] for p in B], 0); c = (lo+hi)/2; kadr = float(np.linalg.norm(hi-lo))*1.05
wid = []
for w in q.w or ['0,0', '90,0', '180,0']:
    x = [float(z) for z in w.split(',')]; wid.append([x[0], x[1]]+(x[2:6] if len(x) >= 6 else [float(z) for z in c]+[kadr]))
p = f'{T3}/podglad/.t{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w'))
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.o)], capture_output=True, text=True, timeout=170); print(r.stdout[-600:], r.stderr[-600:]); os.remove(p+'.bin'); os.remove(p+'.json')
