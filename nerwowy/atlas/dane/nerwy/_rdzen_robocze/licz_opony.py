#!/usr/bin/env python3
"""Opony rdzenia → ../bryly/rdzen_opony.npz: worek opony twardej z rozcięciem i odchylonymi brzegami (od tyłu, od przodu, lędźwiowo-krzyżowy), pochewki korzeniowe, pajęczynówka, beleczki, więzadło ząbkowane, przegroda tylna, tłuszcz nadtwardówkowy, pełne kręgi do przekroju."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parent)]
from _rdzen_siatki import *; from _bryly_wspolne import Siec, smin, smax, szum2; import scipy.ndimage as nd
W = {}; d_ = lambda *q: dict(zip('vtn', q)); krok_ = lambda x: np.clip(x, 0, 1)**2*(3-2*np.clip(x, 0, 1))
def luk_worka(z, n=400):
    """połowa obwodu worka od linii pośrodkowej z przodu do tyłu: punkty (u, v), długość łuku, kąt stycznej"""
    d, a, b = worek(z); t = np.linspace(0, np.pi, n); q = np.c_[a*np.sin(t), d-b*np.cos(t)]; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; k = np.gradient(q, axis=0); return q, s, np.unwrap(np.arctan2(k[:, 1], k[:, 0]))
def profil(z, w, od_tylu=True, sc=.58, R=5.2, ile=30, odsun=0., koniec=1.):
    """przekrój błony rozciętej w linii pośrodkowej: w = 0 zamknięta, 1 – brzegi odchylone na boki. Zwraca (ile, 2)"""
    q, s, psi = luk_worka(z); L = s[-1]; S = np.linspace(0, L*koniec, 240); ps = np.interp(S, s, psi); 
    if not od_tylu: ps = np.interp(L-S, s, psi)+np.pi; p0 = q[-1]                                      # rozcięcie z przodu: idziemy od linii pośrodkowej z tyłu
    else: p0 = q[0]
    zn = 1 if od_tylu else -1; k0 = np.interp(sc*L, S, ps); po = np.where(S < sc*L, ps, k0-zn*np.clip((S-sc*L)/R, 0, 2.25)*(1+.10*np.sin(z*.5)+.07*np.sin(z*1.3+2))); p = ps*(1-w)+po*w; ds = S[1]-S[0]; X = p0+np.r_[[[0, 0]], np.cumsum(np.c_[np.cos((p[1:]+p[:-1])/2), np.sin((p[1:]+p[:-1])/2)]*ds, axis=0)]
    if odsun: T = np.gradient(X, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; X = X+np.c_[-T[:, 1], T[:, 0]]*odsun*zn
    X[:, 0] = np.maximum(X[:, 0], 0); i = np.linspace(0, 239, ile); return np.c_[np.interp(i, np.arange(240), X[:, 0]), np.interp(i, np.arange(240), X[:, 1])]
def blona(Z, wz, gr=.38, od_tylu=True, ile=30, odsun=0., wzdluz=9, **kw):
    """płat błony o grubości gr na wysokościach Z; wz(z) – jak bardzo rozchylony. Strona zewnętrzna: w ~ podłużne włókna, wewnętrzna gładka"""
    F = np.array([P(z, *profil(z, float(wz(z)), od_tylu, ile=ile, odsun=odsun, **kw).T) for z in Z]); du, dz = np.gradient(F, axis=1), np.gradient(F, axis=0); N = np.cross(du, dz); N = nd.gaussian_filter(N, (1, 1, 0), mode='nearest'); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; c = F[:, 2:8]-np.array([P(z, 0, worek(z)[0]) for z in Z])[:, None]; N = N*np.sign((N[:, 2:8]*c).sum()); m, k = F.shape[:2]; A, B = F+N*gr*.5, F-N*gr*.5; va, t = plat_pol(A); vb, _ = plat_pol(B); n = N.reshape(-1, 3); o = len(va); br = [np.arange(k), np.arange(1, m)*k+k-1, (m-1)*k+np.arange(k-2, -1, -1)]; br = np.concatenate(br); br2 = np.roll(br, -1)[:-1]; br1 = br[:-1]; bok = np.concatenate([np.stack([br1, br2, br1+o], 1), np.stack([br2, br2+o, br1+o], 1)])
    u = np.arange(k)[None]*np.ones((m, 1)); zz = np.asarray(Z)[:, None]*np.ones((1, k)); f = sum(a*np.sin(u*q+p_+.5*np.sin(zz*.07*r_+p_)) for a, q, p_, r_ in ((.30, 1.1, .3, 1), (.26, 2.3, 2., 1.7), (.18, 3.9, 4., .6))); w = np.clip(.34+.42*f, 0, 1).ravel(); v = np.r_[va, vb]; n2 = np.r_[n, -n]; T_ = np.concatenate([zwrot(va, t, n), zwrot(vb, t, -n)+o]); e = v[br1].mean(0); T_ = np.concatenate([T_, bok]); return dict(v=v, t=T_, n=n2, w=np.r_[w, np.full(o, .05)])
def rekaw(p, dl=1., grub=1.):
    """pochewka korzeniowa: lejek od ściany worka, obejmuje korzenie i zwój, kończy się na pniu nerwu"""
    E, f, k, g = przebicie(p), O_[p], np.array(WYJ[p]), gr(p); z, rz = np.interp(g, *ZDL), np.interp(g, *ZPR); d, a, b = worek(E[2]+1.5); sr = np.array([float(x0(E[2])), float(ys(E[2])+d), E[2]+2.5]); A = E+(sr-E)*.05+[0, 0, .5]; o_ = np.array([0, -.44*rz, 0]); Q = krzywa(np.array([A, A*.2+E*.8+(f-E)*.18, f+[-2.4, -.2, 1.2]+o_*.4, f+k*z*.08+o_, f+k*z*.66+o_*.8, f+k*(z*1.12+2.6)]), .8); s = np.linspace(0, 1, len(Q)); r = np.interp(s, [0, .16, .34, .52, .66, .84, 1], np.array([g*1.35+1.5, g*1.05+.95, g*1.0+.75, rz*1.45, rz*1.45, g*1.15+.45, g*1.0])*grub); return tubki([(Q, r)], 14, .06, 2.2)
seg = lambda g, d: [p for p in POZIOMY if d < przebicie(p)[2] < g]
# ——— od tyłu: szyja i góra klatki, warstwami: tłuszcz i sploty – cała opona – rozcięta opona – rozcięta pajęczynówka ———
G1, D1 = 1441., 1337.; ROZC, ROZP = 1396., 1372.; Z1 = np.r_[np.linspace(G1, 1400, 16), np.linspace(1398, 1380, 16), np.linspace(1377, D1, 14)]; kr1 = lambda x: 1.1*np.sin(x*.22)*0
W['tyl-twarda'] = blona(Z1, lambda z: krok_((ROZC-z)/13)); Z2 = np.r_[np.linspace(ROZC+7, 1376, 12), np.linspace(1374, 1360, 14), np.linspace(1357, D1+1.5, 8)]; W['tyl-pajecza'] = blona(Z2, lambda z: .92*krok_((ROZP-z)/11), gr=.12, odsun=.42, sc=.60, R=4.2)
W['tyl-rekawy'] = d_(*zloz(*[rekaw(p) for p in seg(G1-2, D1+4)]))
# ——— od przodu: worek otwarty z przodu na całej wysokości widoku ———
G3, D3 = 1444., 1338.; Z3 = np.r_[np.linspace(G3, G3-12, 12), np.linspace(G3-14, D3, 32)]; W['przod-twarda'] = blona(Z3, lambda z: krok_((G3+1-z)/11), od_tylu=False, sc=.47, R=5.6); W['przod-pajecza'] = blona(np.r_[np.linspace(G3, G3-14, 12), np.linspace(G3-16, D3+1, 24)], lambda z: krok_((G3-3-z)/11), od_tylu=False, gr=.12, odsun=.42, sc=.45, R=4.4); W['przod-rekawy'] = d_(*zloz(*[rekaw(p) for p in seg(G3-2, D3+4)]))
# ——— koniec worka: rozcięty od L1 do L5, niżej cały, aż po stożek i nić ———
G4, D4 = 1078., 871.; Z4 = np.r_[np.linspace(G4, 1064, 8), np.linspace(1060, 956, 26), np.linspace(953, 930, 14), np.linspace(927, 885, 16), np.linspace(883, D4, 9)]; W['dol-twarda'] = blona(Z4, lambda z: krok_((G4+2-z)/14)*krok_((z-930)/22)); W['dol-pajecza'] = blona(np.r_[np.linspace(G4, 1062, 8), np.linspace(1058, 964, 24), np.linspace(960, 930, 16)], lambda z: krok_((G4-z)/14)*krok_((z-944)/20), gr=.12, odsun=.42, sc=.60, R=4.2); W['dol-rekawy'] = d_(*zloz(*[rekaw(p, grub=.94) for p in seg(G4-2, 868)]))
Q = [(krzywa(np.array([[0, float(ys(z)), z] for z in (876., 872, 866, 858)]), .8), (1.5, 1.0, .75, .66))]; W['dol-stozek'] = d_(*tubki(Q, 12, .03, 2.))
# ——— więzadło ząbkowane: płyta czołowa między korzeniami, ząbki do opony między sąsiednimi pochewkami, od C1 do L1 (t. IV, s. 470) ———
ZE = np.array([przebicie(p)[2] for p in POZIOMY]); ZAB = [1481.]+[(ZE[i]+ZE[i+1])/2 for i in range(20)]; ODST = np.abs(np.gradient(np.array(ZAB)))
def wiezadlo(g, d, k=1.1, m=9):
    Z_ = np.linspace(g, d, int((g-d)/k)); F, T_ = [], []
    for z in Z_:
        a, b = ab(z); dw, aw, bw = worek(z); w0 = min(.95, .34*(aw-a)); pk = max(np.clip(1-np.abs(z-zt)/(o_*.46), 0, 1)**1.9 for zt, o_ in zip(ZAB, ODST)); sz = w0+(aw-.15-a-w0)*pk; t = np.linspace(0, 1, m); u = a-.12+t*(sz+.12); v = .25*(1-t)+dw*t*pk+.18*np.sin(z*.5)*t*(1-pk); F.append(P(z, u, v)); T_.append(t)
    F = np.array(F); N = np.cross(np.gradient(F, axis=1), np.gradient(F, axis=0)); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; va, t = plat_pol(F+N*.07); vb, _ = plat_pol(F-N*.07); n = N.reshape(-1, 3); o = len(va); m_ = F.shape[1]; br = np.arange(F.shape[0])*m_+m_-1; bok = np.concatenate([np.stack([br[:-1], br[1:], br[:-1]+o], 1), np.stack([br[1:], br[1:]+o, br[:-1]+o], 1)]); f = np.clip(.3+.35*np.sin(np.arange(m_)*2.3)[None]+.2*np.sin(Z_*1.7)[:, None], 0, 1).ravel(); return dict(v=np.r_[va, vb], t=np.concatenate([zwrot(va, t, n), zwrot(vb, t, -n)+o, bok]), n=np.r_[n, -n], w=np.r_[f, f])
W['wiez-szyja'] = wiezadlo(1446, 1336); W['wiez-dol'] = wiezadlo(1120, 1046); W['wiez-calosc'] = wiezadlo(1482, 1046, 1.8, 6)
# ——— przegroda tylna: błonka w linii pośrodkowej między oponą miękką a pajęczynówką, z okienkami ———
def przegroda(g, d, k=1.3, m=8):
    Z_ = np.linspace(g, d, int((g-d)/k)); F = []
    for z in Z_: a, b = ab(z); dw, aw, bw = worek(z); t = np.linspace(0, 1, m); F.append(P(z, .10*np.sin(z*.9+t*4), b*.98+t*(dw+bw-.45-b*.98)))
    F = np.array(F); v, t = plat_pol(F); c = v[t].mean(1); u = (c[:, 1]-ys(c[:, 2]))/7; ok = np.sin(c[:, 2]*1.15)*np.sin(u*9+c[:, 2]*.3) < .55; t = t[ok]; n = np.tile([1., 0, 0], (len(v), 1)); o = len(v); return dict(v=np.r_[v+[.04, 0, 0], v-[.04, 0, 0]], t=np.concatenate([zwrot(v, t, n), zwrot(v, t, -n)+o]), n=np.r_[n, -n])
W['przegroda'] = przegroda(1374, 1339)
# ——— beleczki pajęczynówki w otwartej jamie ———
los = np.random.default_rng(6); L = []
for _ in range(150):
    z = los.uniform(1340, 1388); a, b = ab(z); dw, aw, bw = worek(z); t = los.uniform(.05, .5) if los.random() < .5 else los.uniform(.62, .98); s, c = np.sin(t*np.pi), -np.cos(t*np.pi); A, B = P(z, a*s, b*c), P(z+los.normal(0, 1.4), (aw-.6)*s*los.uniform(.9, 1), dw+(bw-.6)*c); 
    if t > .62 and z < 1366: continue                                         # z tyłu worek jest już otwarty
    L.append((np.array([A, (A+B)/2+los.normal(0, .3, 3), B]), (.05, .032, .05)))
W['beleczki'] = d_(*tubki(L, 4, .02))
# ——— tłuszcz nadtwardówkowy: zraziki za workiem i po bokach, między łukami ———
def tluszcz(g, d, plik, gest=2.1, rng=2, gr_=3.0):
    los = np.random.default_rng(rng); S = Siec((-15, 15), (-1, 1), (0, 1), .42); zc = (g+d)/2; y0, y1 = float(ys(g)), float(ys(d)); S = Siec((-14.5, 13.5), (min(y0, y1)-12, max(y0, y1)+16), (d-1, g+1), .42); X, Y, Z_ = np.meshgrid(*S.o, indexing='ij'); zz = S.o[2]; w = [np.asarray(q)[None, None] for q in worek(zz)]; yy = ys(zz)[None, None]+w[0]; r = np.sqrt(((X-x0(zz)[None, None])/(w[1]+.35))**2+((Y-yy)/(w[2]+.35))**2); dw = (r-1)*(w[1]+w[2])/2; F = np.full(S.ks, 9., 'f4'); n = int((g-d)*gest*6.4)
    for _ in range(n):
        z = los.uniform(d+1, g-1); t = np.pi*(1+los.normal(0, .23)); dd, a, b = worek(z); k = los.uniform(.85, 1.6); e = 1.2+.5*np.cos(z*.42)+.4*np.cos(z*.19+1); c = np.array([float(x0(z))+(a+.35+k*.55*e)*np.sin(t), float(ys(z)+dd)-(b+.35+k*.55*e)*np.cos(t), z]); q = np.sqrt((X-c[0])**2+(Y-c[1])**2+((Z_-c[2])*.8)**2)-k*.92; F = smin(F, q, .28)
    f = smax(F, -dw+.05, .2); f = smax(f, np.maximum(Z_-g, d-Z_), .4); v, t, n_ = S.siatka(f.astype('f4'), 0., 9000, 'duze'); s = np.sin(v[:, 0]*2.1+v[:, 2]*1.3)*np.sin(v[:, 1]*1.9-v[:, 2]*1.7); W[plik] = dict(v=v, t=t, n=n_, w=np.clip(.35+.4*s, 0, 1))
tluszcz(1444, 1414, 'tluszcz-gora')
for k in ('tyl-twarda', 'przod-twarda', 'dol-twarda'):                         # w głębi worka ciemniej
    b = W[k]; b['a'] = cien(b['v'], b['n'], [(b['v'], b['t']), (np.c_[2*x0(b['v'][:, 2])-b['v'][:, 0], b['v'][:, 1:]], b['t'][:, ::-1])], zasieg=12, ile=32, moc=.8)
zapisz_tk('rdzen_opony', W, krok=.004); print({k: len(b['t']) for k, b in W.items()})
