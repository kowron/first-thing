"""Tory światła regionu żołądek (przełyk, żołądek, dwunastnica, jelito czcze i kręte) z gotowej geometrii atlasu → gra/tory/tor_zoladek.json"""
import os, sys, json, pickle, numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, T3+'/pok_src')
from zol_lib import *; import zol_cewy as Z; from zol_brzuch import WPU, PYL
import trimesh
q = pickle.load(open(T3+'/cache/pok_zol_brzuch.pkl', 'rb')); v, t, g = q['v'], q['t'], q['gv']; print(q.keys(), v.min(0), v.max(0), g.min(), g.max())
# oś żołądka: środki przekrojów o tej samej odległości od odźwiernika, dalej wierzchołek dna
C = []
gm = g.max()
for a in np.arange(4, gm-6, 5.):
    m = np.abs(g-a) < 4; C.append(v[m].mean(0)*0+(v[m].min(0)+v[m].max(0))/2*.35+v[m].mean(0)*.65)
C = np.array(C[::-1]); top = v[np.argmax(g)]; print('wierzchołek', top, 'pierwszy', C[0])
P = np.vstack([top, C, PYL]); L = dl(P); P = rowno(krzywa(P, 2.), 1.); P = np.c_[tuple(g1(P[:, k], 9., mode='nearest') for k in range(3))]; P[0], P[-1] = top, PYL; P = rowno(P, 4.)
T, A, B = ramki(P, [0, 0, -1.])
M = trimesh.Trimesh(v, t, process=False); kat = np.linspace(0, 2*np.pi, 16, endpoint=False); R = np.zeros((len(P), 16))
for i in range(len(P)):
    d = np.cos(kat)[:, None]*A[i]+np.sin(kat)[:, None]*B[i]; o = np.repeat(P[i][None], 16, 0); loc, ri, _ = M.ray.intersects_location(o, d, multiple_hits=False); r = np.full(16, np.nan); r[ri] = np.linalg.norm(loc-P[i], axis=1); R[i] = r
R = np.where(np.isfinite(R), R, np.nanmean(R, 1, keepdims=True)); R = np.maximum(R-3.4, .4); r = R.mean(1); print('dł', dl(P)[-1], np.round(r, 1).tolist())
s = lambda x: round(float(dl(P)[np.argmin(np.linalg.norm(P-x, axis=1))]/dl(P)[-1]), 3)
W = lambda P: [[round(float(x), 1) for x in p] for p in P]
I = q['F']; kt = I['od'][0]
tory = [dict(id='p-zoladek', n='żołądek', os=W(P), r=[round(float(x), 1) for x in r], przekroj=dict(opis='16 promieni co 22,5°, od kierunku A = „w dół” (rama przeniesiona równolegle)', A0=[round(float(x), 3) for x in A[0]], R=[[round(float(x), 1) for x in y] for y in R]), laczy=['p-przelyk', 'p-dwunastnica'],
  punkty=[dict(s=0., id='p-dno-zoladka', n='dno żołądka (sklepienie)'), dict(s=s(WPU), id='p-wpust', n='wpust – wejście z przełyku z boku', x=[round(float(x), 1) for x in WPU], r=7.5), dict(s=s(kt), id='p-wciecie-katowe', n='wcięcie kątowe', x=[round(float(x), 1) for x in kt]), dict(s=s(P[np.argmin(np.abs(dl(P)[-1]-dl(P)-35))]), id='p-bruzda-posrednia', n='jama odźwiernika → kanał odźwiernika'), dict(s=1., id='p-odzwiernik', n='odźwiernik')])]
# dwunastnica i jelito, przełyk
D = Z.dwun(); PD = D['P'][::2]; LD = D['s'][-1]; dw = Z.DW
pt = lambda a, i, n: dict(s=round(a/LD, 3), id=i, n=n)
tory.append(dict(id='p-dwunastnica', n='dwunastnica', os=W(PD), r=[round(float(x)-1.6, 1) for x in D['R'][::2, 0]], laczy=['p-zoladek', 'p-jelito-czcze'], punkty=[pt(0, 'p-odzwiernik', 'odźwiernik'), pt(12, 'p-opuszka', 'opuszka'), pt(43, 'p-zgiecie-dwunastnicy-gorne', 'zgięcie górne'), pt(dw['mniejsza'], 'p-brodawka-dwunastnicy-mniejsza', 'brodawka mniejsza'), pt(dw['brodawka'], 'p-brodawka-dwunastnicy-wieksza', 'brodawka większa'), pt(102, 'p-zgiecie-dwunastnicy-dolne', 'zgięcie dolne'), pt(LD, 'p-zgiecie-dwunastniczo-czcze', 'zgięcie dwunastniczo-czcze')], uwaga='w modelu 19 cm (Bochenek 25–30 cm)'))
O = Z.przelyk(); tory.insert(0, dict(id='p-przelyk', n='przełyk', os=W(O['P'][::2]), r=[round(float(x)-2.5, 1) for x in O['R'][::2].mean(1)], laczy=['p-gardlo', 'p-zoladek'], punkty=[]))
J = Z.jelito(); J = J[0] if isinstance(J, tuple) and isinstance(J[0], dict) else next(x for x in J if isinstance(x, dict)); n = len(J['P']); k = int(.4*n)
for i, nn, a, b, l in (('p-jelito-czcze', 'jelito czcze', 0, k, ['p-dwunastnica', 'p-jelito-krete']), ('p-jelito-krete', 'jelito kręte', k, n, ['p-jelito-czcze', 'p-jelito-slepe'])):
    tory.append(dict(id=i, n=nn, os=W(J['P'][a:b+1:3]), r=[round(float(x)-1.4, 1) for x in J['R'][a:b+1:3, 0]], laczy=l, punkty=[]))
w = json.load(open(T3+'/pok/tor_watroba.json')); 
for x in w['tory']:
    if x['id'] == 'p-z-przewod-zolciowy': e = np.array(x['os'][-1]); print('ujście wspólne', e, 'odl. od osi dwunastnicy', np.linalg.norm(D['P']-e, axis=1).min(), 's', D['s'][np.argmin(np.linalg.norm(D['P']-e, axis=1))], 'r', D['R'][np.argmin(np.linalg.norm(D['P']-e, axis=1)), 0])
tory[2]['punkty'][4]['x'] = [round(float(x), 1) for x in e]
json.dump(dict(tory=tory), open(T3+'/gra/tory/tor_zoladek.json', 'w'), ensure_ascii=False, separators=(',', ':')); print([(x['id'], len(x['os']), x['os'][0], x['os'][-1], x['r'][:12], x['punkty']) for x in tory])
