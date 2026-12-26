"""Szybki podgląd: pokaz([(v, t, 'rrggbb', krycie), …], ['az,el' | 'az,el,x,y,z,kadr', …], 'plik.png', bok) – bez silnika
python3 pok_src/wt_podglad.py wynik.png -w=az,el[,x,y,z,kadr] … -o 'regex~barwa~krycie' … [-b 640]   (obiekty z cache/pok_wt_b.pkl; rury/linie: 'e:regex')"""
import sys, os, json, subprocess, re, pickle, numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib')
KOL = ['e4572e', 'f3a712', '7cb518', '2a9d8f', '3a86ff', '8338ec', 'd6538f', '9c6644', '5fa8d3', 'c9ada7', '606c38', 'ffb703']
def pokaz(G, W, wy, bok=640):
    from baza import normalne
    g, buf, pud = [], b'', []
    for v, t, kol, op in G:
        v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); g.append(dict(n='x', k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+2*v.nbytes, t.size])); buf += v.tobytes()+N.astype('<f4').tobytes()+t.tobytes(); pud.append((v.min(0), v.max(0)))
    lo = np.min([p[0] for p in pud], 0); hi = np.max([p[1] for p in pud], 0); c = (lo+hi)/2; kadr = float(np.linalg.norm(hi-lo))*.8; wid = []
    for w in W: x = [float(z) for z in w.split(',')]; wid.append(x[:2]+(x[2:6] if len(x) >= 6 else [float(z) for z in c]+[kadr]))
    p = f'{T3}/podglad/.w{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=g, w=wid, bok=bok), open(p+'.json', 'w')); r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(wy)], capture_output=True, text=True, timeout=170); os.remove(p+'.bin'); os.remove(p+'.json')
    if r.returncode: print(r.stderr[-400:])
    from PIL import Image      # układ w siatkę po 3–4 kadry
    im = Image.open(wy); n = im.width//im.height; k = 4 if n > 6 else 3 if n > 4 else 2 if n == 4 else n; b = im.height; w = -(-n//k); q = Image.new('RGB', (k*b, w*b), 'white')
    for i in range(n): q.paste(im.crop((i*b, 0, (i+1)*b, b)), ((i % k)*b, (i//k)*b))
    q.save(wy); print(wy, q.size)
if __name__ == '__main__':
    import argparse; from baza import rura, siatka
    a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-o', action='append', default=[]); a.add_argument('-k', action='append', default=[]); a.add_argument('-b', type=int, default=640); q = a.parse_args(); D = pickle.load(open(T3+'/cache/pok_wt_b.pkl', 'rb')); B, E = D['b'], D['e']; G = []
    for s in q.k: n, kol, op = (s.split('~')+['e6d9bd', '1'])[:3] if '~' in s else (s, 'e6d9bd', 1); G.append((*siatka(*n.split(';'), lekko=6000), kol, float(op)))
    for s in q.o:
        w, kol, op = [a or b for a, b in zip((s.split('~')+['', '', ''])[:3], ('', 'k', '1'))]; j = 0
        if w[:2] == 'e:':
            for c in E:
                if re.search(w[2:], c['i']+('|l' if c.get('l') else '')): v, t = rura(np.array(c['os'], float).reshape(-1, 3)/20, np.maximum(np.array(c['r'])/50, .35), 8); G.append((v, t, kol if kol != 'k' else KOL[j % 12], float(op))); j += 1
            continue
        for ob, o in B.items():
            if re.search(w, ob): G.append((o['v'], o['t'], kol if kol and kol != 'k' else KOL[j % 12], float(op))); print(KOL[j % 12] if kol in ('', 'k') else kol, ob); j += 1
    pokaz(G, q.w or ['0,0', '180,0', '0,-60'], q.wy, q.b)
