"""Podgląd zębów bez silnika: python3 pok_src/zb_podglad.py plik.png -w az,el[,x,y,z,kadr] … -z 'regex kluczy' [-b 640]   (klucze: gm1, dc, mdd1…; barwy: korona, korzeń)"""
import sys, os, re, pickle, argparse; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wt_podglad import pokaz, T3
a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-z', default='^[gd]'); a.add_argument('-b', type=int, default=640); a.add_argument('-l', type=int, default=0); q = a.parse_args(); D = pickle.load(open(T3+'/cache/pok_zb_zeby.pkl', 'rb')); G = []
for k, d in D.items():
    if not re.search(q.z, k): continue
    for c, kol in (('k', 'fbf8f0'), ('r', 'dcc592')):
        v, t = d[c]; G.append((v, t, kol, 1))
        if q.l: G.append((v*[-1, 1, 1]+[-1.3, 0, 0], t[:, ::-1], kol, 1))
pokaz(G, q.w, T3+'/podglad/pzb/'+q.wy, q.b)
