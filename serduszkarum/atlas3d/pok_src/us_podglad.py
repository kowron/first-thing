"""Podgląd siatek regionu usta bez silnika: from us_podglad import pokaz, S_; pokaz([(v,t,'rrggbb',krycie)…], ['az,el,x,y,z,kadr'…], 'plik.png', bok)
python3 pok_src/us_podglad.py plik.png -w=… -k 'nazwa bazy~barwa~krycie' … -o 'regex obiektów z cache/pok_usta.pkl~barwa~krycie' [-c nx,ny,nz,d] [-b 560]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wt_podglad import pokaz, KOL; import numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if __name__ == '__main__':
    import argparse, re, pickle; from nar_p import baza_, tnij; from baza import rura
    a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-o', action='append', default=[]); a.add_argument('-k', action='append', default=[]); a.add_argument('-c'); a.add_argument('-b', type=int, default=560); q = a.parse_args(); G = []
    c = [float(x) for x in q.c.split(',')] if q.c else None; j = 0
    def dod(v, t, kol, op, ciac=1):
        if c and ciac: v, t = tnij(v, t, lambda x: -(x@np.array(c[:3])+c[3]))
        if len(t): G.append((v, t, kol, float(op)))
    for s in q.k: n, kol, op = (s.split('~')+['e6d9bd', '1'])[:3] if '~' in s else (s, 'e6d9bd', 1); dod(*baza_(n.split(';'), 1.6, .4), kol, op)
    for s in q.o:
        w, kol, op = [x or y for x, y in zip((s.split('~')+['', '', ''])[:3], ('', 'k', '1'))]; D = pickle.load(open(T3+'/cache/pok_usta.pkl', 'rb'))
        if w[:2] == 'e:':
            for e in D['e']:
                if re.search(w[2:], e['i']): dod(*rura(np.array(e['os'], float), np.maximum(e['r'], .3), 8), kol if kol != 'k' else KOL[j % 12], op, 0); j += 1
            continue
        for ob, (v, t, bar) in D['b'].items():
            if re.search(w, ob): k = kol if kol not in ('k',) else KOL[j % 12]; print(k, ob, len(t)); dod(v, t, k, op); j += 1
    pokaz(G, q.w, q.wy, q.b)
