#!/usr/bin/env python3
"""Odcinek szyjny z bliska (segmenty C5–C7) → ../bryly/rdzen_odcinek.npz: powierzchnia podzielona na sznury, bruzdy i pola korzeniowe, korzenie z osobnych nitek, zwoje i pnie; do tego górna powierzchnia cięcia (zdjęcie liczy licz_przekroje.py)."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _rdzen_siatki import *; from _bryly_wspolne import czesci
ZT, ZB = 1427.4, 1383.2; los = np.random.default_rng(8); W = {}
def rzezba(z, q):
    """drobne podłużne bruzdki między pęczkami włókien pod oponą miękką"""
    r = np.hypot(q[:, 0], q[:, 1]); k = np.arctan2(q[:, 0], -q[:, 1]); s = k*5.4; f = .5*np.sin(s*5.1+.5*np.sin(z*.13))+.35*np.sin(s*9.7+1.3+.6*np.sin(z*.09+1))+.25*np.sin(s*16.3+2+.5*np.sin(z*.21)); g = .3*np.sin(z*.55+k*3)+.25*np.sin(z*.93-k*5+1); d = .022*f+.03*g; d = np.where(np.arange(len(q)) < 9, 0, d); return q+q/np.maximum(r, 1e-6)[:, None]*d[:, None]
Z = np.linspace(ZT, ZB, 78); X, N, a, UV = powierzchnia(Z, 58, 8, rzezba); v, t = plat_pol(X); n = N.reshape(-1, 3); t = zwrot(v, t, n); u, zz = UV[..., 0].ravel(), X[..., 2].ravel(); tyl = UV[..., 1].ravel() > 0; kol = np.tile(np.arange(X.shape[1]), len(Z)); ZZ = np.repeat(Z, X.shape[1]); ub, uk = UB(ZZ), UK(ZZ); gora = np.arctan2(u, -UV[..., 1].ravel())
k = gora*5.4; smu = np.clip(.28+.11*np.sin(k*4.3+1.6*np.sin(zz*.17))+.10*np.sin(k*8.9+2+1.9*np.sin(zz*.13+1))+.13*np.sin(zz*.8+k*2.1)*np.sin(zz*.23-k)+.12*np.sin(zz*.31-k*1.3), 0, 1)
F = {'szczelina': np.where(kol <= 8, 5., (.40-u)*3), 'sznur-przedni': np.where(tyl, -9, np.minimum(u-.40, uk-.75-u)), 'pole-przednie': np.where(tyl, -9, .75-np.abs(u-uk)), 'sznur-boczny': np.where(tyl, np.minimum(u-ub-.34, 9), u-uk-.75), 'bruzda-boczna': np.where(tyl, .34-np.abs(u-ub), -9), 'klinowaty': np.where(tyl, np.minimum(ub-.34-u, u-.47*ub-.17), -9), 'posrednia': np.where(tyl, .17-np.abs(u-.47*ub), -9), 'smukly': np.where(tyl, np.minimum(.47*ub-.17-u, u-.22), -9), 'bruzda-tylna': np.where(tyl, .22-u, -9)}
F['sznur-boczny'] = np.where(tyl & (u < ub+.34) & (u < ub), -9, F['sznur-boczny']); F['szczelina'] = np.where(tyl, -9, F['szczelina'])
for i, b in czesci(v, t, n, F, a=a.ravel(), w=smu).items(): W['odc-'+i] = b
for p in ('C5', 'C6', 'C7'):
    g = gr(p)
    for co, ile in (('b', 7), ('g', 8)):
        S = sciezki(p, co, ile); L = []; ra = .20+.115*g*(1.1 if co == 'g' else 1.)
        for j, q in enumerate(S):
            L.append((q, (ra*.72, ra*.95, ra, ra*1.05, ra*1.05))); 
            for h in (-1, 1):                                                 # każda nić zbiera się tuż przy rdzeniu z 2–3 cieńszych
                m = min(len(q)-1, int(3.4/.8)+int(los.integers(0, 3))); kk = np.clip((j+.5+.30*h)/ile, 0, 1); z, u_, v_ = start(p, co, kk)
                if co == 'b': aa, bb = ab(z); th = np.arcsin(np.clip((u_+(-.42, .1, .5)[(j+h) % 3])/aa, 0, .95)); uu, vv = brzeg(z, th); d = P(z, uu, vv+.12)
                else: d = P(z, u_, v_)
                L.append((krzywa(np.array([d, d*.5+q[m]*.5+(q[1]-q[0])*.55, q[m]]), .6), (ra*.42, ra*.62, ra*.7)))
        W[f'odc-k{co}-{p.lower()}'] = dict(zip('vtn', tubki(L, 8, .05, 4.)))
    o, r, k_ = zwoj(p, 25); v_, t_, n_ = tubki([(o, r)], 20, .02, 3.); f = .5*np.sin(v_[:, 0]*3.1+v_[:, 2]*2.3)+.5*np.sin(v_[:, 1]*3.7-v_[:, 2]*2.9+1); W['odc-zw-'+p.lower()] = dict(v=v_+n_*.07*f[:, None], t=t_, n=normalne(v_+n_*.07*f[:, None], t_), w=np.clip(.35+.4*f, 0, 1)); W['odc-zw-'+p.lower()]['n'] *= np.sign((W['odc-zw-'+p.lower()]['n']*n_).sum())
    W['odc-pn-'+p.lower()] = dict(zip('vtn', zloz(tubki([(krzywa(q, .7), r_) for q, r_ in pien(p, 8)], 14, .04, 4.), tubki([(krzywa(q, .7), r_) for q, r_ in galezie(p, 7)], 12, .04, 4.))))
Xs, Ns, a_s, _ = powierzchnia(np.linspace(ZT, ZB, 34), 26, 5); vs, ts = plat_pol(Xs-Ns*.07); ns = Ns.reshape(-1, 3); W['odc-spod'] = dict(v=vs, t=zwrot(vs, ts, ns), n=ns, a=a_s.ravel()*.9, w=np.full(len(vs), .5))
zap = [(b['v'], b['t']) for i, b in W.items() if '-k' in i[:6] and i[4:6] in ('kb', 'kg')]+[(np.c_[2*x0(v[:, 2])-v[:, 0], v[:, 1:]], t[:, ::-1])]
for i in [i for i in W if i[4:6] not in ('kb', 'kg', 'zw', 'pn', 'sp')]: W[i]['a'] = W[i]['a']*cien(W[i]['v'], W[i]['n'], zap, zasieg=2.5, ile=32, moc=.55, od=.05)
zapisz_tk('rdzen_odcinek', W, krok=.002); print({k: len(b['t']) for k, b in W.items()})
