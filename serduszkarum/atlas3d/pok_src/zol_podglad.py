"""python3 pok_src/zol_podglad.py wynik.png -w=az,el[,x,y,z,kadr] … -o 'regex~barwa~krycie' … [-k 're kości'] [-b bok] [-e regex linii]  – podgląd obiektów z cache/pok_zol.pkl {(ob,s): {v,t}} i linii z pok/zoladek.json"""
import sys, os, json, pickle, re, argparse, subprocess, numpy as np
T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path.insert(0, T3+'/lib'); from baza import *
def rysuj(wy, G_, W_, bok=640, kosci=None, lekko=5000):
    """G_: [(v, t, barwa hex, krycie)], W_: ['az,el[,x,y,z,kadr]']"""
    G, buf, pud = [], [b''], []
    def dod(v, t, kol, op, licz=True):
        v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); b = len(buf[0]); G.append(dict(n='x', k=kol, op=op, v=[b, v.size], m=[b+v.nbytes, N.size], t=[b+2*v.nbytes, t.size])); buf[0] += v.tobytes()+N.astype('<f4').tobytes()+t.tobytes()
        if licz: pud.append((v.min(0), v.max(0)))
    if kosci: v, t = siatka(*kosci.split(';'), lekko=lekko); dod(v, t, 'e6d9bd', 1, not G_)
    for v, t, k, o in G_: dod(v, t, k, o)
    lo = np.min([p[0] for p in pud], 0); hi = np.max([p[1] for p in pud], 0); c = (lo+hi)/2; kadr = float(np.linalg.norm(hi-lo)); wid = []
    for w in W_: x = [float(z) for z in w.split(',')]; wid.append(x[:2]+(x[2:6] if len(x) >= 6 else [float(z) for z in c]+[kadr*(x[2] if len(x) == 3 else 1)]))
    p = f'{T3}/podglad/.z{os.getpid()}'; open(p+'.bin', 'wb').write(buf[0]); json.dump(dict(g=G, w=wid, bok=bok), open(p+'.json', 'w')); r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(wy)], capture_output=True, text=True, timeout=170); print(r.stdout[-200:], r.stderr[-300:]); os.remove(p+'.bin'); os.remove(p+'.json')
if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-o', action='append', default=[]); a.add_argument('-k', default=''); a.add_argument('-b', type=int, default=640); a.add_argument('-e', default=''); q = a.parse_args()
    O = pickle.load(open(T3+'/cache/pok_zol.pkl', 'rb')); KOL = ['e4572e', 'f3a712', '7cb518', '2a9d8f', '3a86ff', '8338ec', 'd6538f', '9c6644', '5fa8d3', 'c9ada7']; G = []; j = 0
    for s in q.o:
        w, kol, op = (s.split('~')+['', '1'])[:3]
        for k, o in O.items():
            if re.search(w, k[0]): G.append((o['v'], o['t'], kol or KOL[j % 10], float(op or 1))); j += 1
    if q.e:
        for c in json.load(open(T3+'/pok/zoladek.json'))['e']:
            if re.search(q.e, c['i']): v, t = rura(np.array(c['os'], float).reshape(-1, 3)/20, np.maximum(np.array(c['r'])/50, .5), 6); G.append((v, t, '2b2d42', 1))
    rysuj(q.wy, G, q.w, q.b, q.k)
