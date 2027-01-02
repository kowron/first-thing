"""Podgląd regionu grube: python3 pok_src/gr_podglad.py wynik.png -w=az,el[,x,y,z,kadr] … -o 'regex~barwa~krycie' … [-k 're kości'] [-n 'nazwy bazy;…~barwa~krycie'] [-e regex linii z pok/grube.json] – obiekty z cache/pok_gr.pkl {(ob,s): {v,t}}"""
import sys, os, json, pickle, re, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from zol_podglad import rysuj; from baza import *
a = argparse.ArgumentParser(); a.add_argument('wy'); a.add_argument('-w', action='append'); a.add_argument('-o', action='append', default=[]); a.add_argument('-n', action='append', default=[]); a.add_argument('-k', default=''); a.add_argument('-b', type=int, default=640); a.add_argument('-e', default=''); a.add_argument('-p', default=T3+'/cache/pok_gr.pkl'); q = a.parse_args()
KOL = ['e4572e', 'f3a712', '7cb518', '2a9d8f', '3a86ff', '8338ec', 'd6538f', '9c6644', '5fa8d3', 'c9ada7']; G = []; j = 0
if q.o:
    O = pickle.load(open(q.p, 'rb'))
    for s in q.o:
        w, kol, op = (s.split('~')+['', '1'])[:3]
        for k, o in O.items():
            if re.search(w, k[0]): G.append((o['v'], o['t'], kol or KOL[j % 10], float(op or 1))); j += 1
for s in q.n:
    w, kol, op = (s.split('~')+['', '1'])[:3]
    for x in w.split(';'): v, t = siatka(x, lekko=6000); G.append((v, t, kol or KOL[j % 10], float(op or 1))); j += 1
if q.e:
    for c in json.load(open(T3+'/pok/grube.json'))['e']:
        if re.search(q.e, c['i']): v, t = rura(np.array(c['os'], float).reshape(-1, 3)/20, np.maximum(np.array(c['r'])/50, .5), 6); G.append((v, t, '2b2d42', 1))
rysuj(q.wy, G, q.w, q.b, q.k)
