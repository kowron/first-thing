"""python3 odd_src/_podglad.py wynik.png -w az,el[,x,y,z,kadr] … -o 're:barwa:krycie' … [-k 're kości'] [-b 640]   – podgląd obiektów z cache/odd_kl_opl.pkl (regex na 'id|strona') i rur z odd/klatka.json (regex 'e:id|s')"""
import sys, os, json, pickle, re, argparse, subprocess, numpy as np
T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path.insert(0, T3+'/lib'); from baza import *
a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-o', action='append', default=[]); a.add_argument('-k', default=''); a.add_argument('-b', type=int, default=640); a.add_argument('-z', default='opl'); q = a.parse_args()
O = {}
for n in q.z.split(','):
    f = f'{T3}/cache/odd_kl_{n}.pkl'
    if os.path.exists(f): r = pickle.load(open(f, 'rb')); O.update(r[0] if isinstance(r, tuple) else r)
E = json.load(open(T3+'/odd/klatka.json'))['e']; G, buf, pud = [], b'', []
KOL = ['e4572e', 'f3a712', '7cb518', '2a9d8f', '3a86ff', '8338ec', 'd6538f', '9c6644', '5fa8d3', 'c9ada7']
def dodaj(v, t, kol, op):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n='x', k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+2*v.nbytes, t.size])); buf += v.tobytes()+N.astype('<f4').tobytes()+t.tobytes(); pud.append((v.min(0), v.max(0)))
if q.k: v, t = siatka(*q.k.split(';'), lekko=6000); dodaj(v, t, 'e6d9bd', .35); pud.clear()
for s in q.o:
    w, kol, op = (s.split('~')+['', '1'])[:3]; j = 0
    if w.startswith('e:'):
        V, T, n = [], [], 0
        for c in E:
            if re.search(w[2:], c['i']+'|'+c['s']+('|l' if c.get('l') else '')): v, t = rura(np.array(c['os'], float).reshape(-1, 3)/20, np.maximum(np.array(c['r'])/50, .35), 8); V.append(v); T.append(t+n); n += len(v)
        if V: dodaj(np.concatenate(V), np.concatenate(T), kol, float(op or 1))
        continue
    for k, o in O.items():
        if re.search(w, k[0]+'|'+k[1]): dodaj(o['v'], o['t'], kol if kol and kol != 'k' else KOL[j % 10], float(op or 1)); j += 1
lo = np.min([p[0] for p in pud], 0); hi = np.max([p[1] for p in pud], 0); c = (lo+hi)/2; kadr = float(np.linalg.norm(hi-lo))*1.0; wid = []
for w in q.w: x = [float(z) for z in w.split(',')]; wid.append(x[:2]+(x[2:6] if len(x) >= 6 else [float(z) for z in c]+[kadr]))
p = f'{T3}/podglad/.o{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.b), open(p+'.json', 'w')); r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.wy)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-300:]); os.remove(p+'.bin'); os.remove(p+'.json')
