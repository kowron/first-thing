"""Bryły ryciny „ślinianka przyuszna w 3D”. Wszystko z równań – bez obcych modeli.
  python bryly.py [nazwa …]   → ../robocze/siatki/<nazwa>.npz
Stosunki według Bochenka, t. III, s. 84–88 (przebieg naczyń: t. V, s. 282, 294–295, 478)."""
import os, sys, json
from narzedzia import *
KAT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'robocze', 'siatki'); os.makedirs(KAT, exist_ok=True)
H = float(os.environ.get('H', .045))

# ---------------------------------------------------------------- żuchwa: płyta o obrysie (s, z) owinięta na krzywej w rzucie z góry
NACH = .12                                                    # gałąź ku górze odchyla się bocznie
C = krzywa([(6.15, 3.6), (5.72, 1.8), (5.30, 0), (4.88, -2), (4.35, -3.6), (3.55, -5.2), (2.45, -6.6), (1.1, -7.5), (0, -7.75), (-1.2, -7.6)], 900)
_dl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; _s = _dl - np.interp(0, -C[:, 1][:700], _dl[:700]); _T = np.gradient(C, axis=0); _T /= np.linalg.norm(_T, axis=1)[:, None]
_N = np.stack([-_T[:, 1], _T[:, 0]], 1); _KD = cKDTree(C)
def sn(P):
    """s – wzdłuż żuchwy ku przodowi od tylnego brzegu gałęzi, n – bocznie od środka jej grubości"""
    q = np.stack([P[..., 0] - NACH*np.clip(P[..., 2], -1, 8), P[..., 1]], -1).reshape(-1, 2); i = _KD.query(q, workers=-1)[1]; w = q - C[i]
    return (_s[i] + (w*_T[i]).sum(1)).reshape(P.shape[:-1]).astype(F), (w*_N[i]).sum(1).reshape(P.shape[:-1]).astype(F)
def xyz(s, n, z):
    i = np.interp(s, _s, np.arange(len(C))); f = lambda A: np.stack([np.interp(i, np.arange(len(C)), A[:, k]) for k in (0, 1)], -1); p = f(C) + f(_N)*np.asarray(n)[..., None]
    return np.stack([p[..., 0] + NACH*np.clip(z, -1, 8), p[..., 1], np.broadcast_to(z, p[..., 0].shape)], -1)
OB = Obrys([(.75, -.12), (.22, .12), (-.08, .7), (-.12, 1.7), (-.02, 3.0), (-.18, 4.1), (-.42, 4.9), (-.58, 5.55), (-.40, 6.02), (0, 6.10), (.36, 5.75), (.50, 5.2), (.95, 4.72), (1.55, 4.62), (2.15, 4.98), (2.62, 5.72), (2.92, 5.80), (3.08, 5.2), (3.05, 4.2), (3.12, 3.2), (3.42, 2.35), (4.05, 1.72), (5.2, 1.50), (7, 1.32), (9, 1.25), (10.6, 1.25), (11.4, .2), (10.6, -2.0), (9, -2.15), (7, -1.85), (5, -1.42), (3.2, -.82), (1.8, -.38)])
GR = Pole([(0, 0, .30), (-.1, 2, .36), (0, 4, .34), (-.4, 5, .34), (-.2, 5.8, .40), (1.2, .6, .34), (1.4, 2.4, .27), (1.3, 4.2, .19), (2.7, 5.5, .17), (2.9, 4, .28), (2.8, 2.4, .40), (2.4, .3, .42), (4, 1.3, .60), (4, -.6, .52), (6, 1.2, .56), (6, -1.2, .60), (8, 1.1, .46), (8, -1.6, .60), (10.5, 0, .55)], (-3, -4.5), (14, 9))
SR = Pole([(0, 0, .10), (0, 1, .05), (1.5, 3, 0), (-.3, 5.6, -.05), (2.7, 5.6, -.10), (4.2, 1.6, -.28), (4, -.6, .05), (6, 1.2, -.12), (6, -1.2, .06), (9, 0, 0)], (-3, -4.5), (14, 9))
Z_ZEBY = [(4.42, .52, .46), (5.52, .54, .50), (6.68, .56, .50), (7.62, .36, .40), (8.32, .35, .38), (9.0, .36, .34), (9.6, .30, .28), (10.15, .26, .25)]
def zuchwa(P):
    s, n = sn(P); z = P[..., 2]; h = GR(s, z); m = SR(s, z); r = np.minimum(h*.95, .30); a, b = OB(s, z) + r, np.abs(n - m) - h + r
    d = np.minimum(np.maximum(a, b), 0) + np.sqrt(np.maximum(a, 0)**2 + np.maximum(b, 0)**2) - r
    q = np.stack([s, n, z], -1)
    d = smin(d, elipsoida(q, (-.16, -.12, 5.72), (.40, .98, .40), osie((1, .22, 0), (-.22, 1, 0))), .22)          # głowa żuchwy: szeroka w poprzek
    d = smin(d, lancuch(q, [(3.02, -.02, 4.6), (3.12, .20, 3.0), (3.9, .46, 1.9), (5.2, .50, .9)], [.01, .13, .16, .06], .012, 24), .22)      # kresa skośna
    d = smin(d, lancuch(q, [(2.5, -.40, 2.0), (4.2, -.50, .9), (6.2, -.46, .1)], [.05, .10, .05], .012, 24), .22)      # kresa po stronie wewnętrznej
    d = smin(d, elipsoida(q, (1.35, -.30, 2.95), (.12, .14, .22)), .10); d = smax(d, -kapsula(q, (1.62, -.62, 2.95), (2.0, -.12, 2.5), .20, .10), .08)     # otwór żuchwy z języczkiem
    d = smax(d, -kapsula(q, (7.55, .9, -.15), (7.9, .35, -.25), .17, .12), .06)
    for i, k in enumerate(np.linspace(.35, 2.3, 6)): d = d - .035*np.exp(-((s - k)/.13)**2 - ((z - .32 + .30*k)/.40)**2)*np.exp(-(np.abs(n) - .42)**2/.05)   # chropowatość przy kącie
    return d
def zeby(P):
    s, n = sn(P); z = P[..., 2]; d = None
    for i, (c, a, b) in enumerate(Z_ZEBY):
        gz = 2.45 - .012*i; u, v = s - c, n - (-.20 if i < 1 else -.10 if i < 3 else -.02); r = (np.abs(u/a)**3.2 + np.abs(v/b)**3.2)**(1/3.2) - 1; bok = r*min(a, b) + .10*np.clip(gz - .45 - z, 0, 1)
        gora = z - gz - .05*np.cos(u/a*np.pi*1.0 + np.pi)*np.cos(v/b*np.pi + np.pi)*(i < 5) - (.12*(1 - (u/a)**2) if i > 4 else 0); e = smax(smax(bok, gora, .16), 1.36 - z, .05); d = e if d is None else np.minimum(d, e)
    return d

# ---------------------------------------------------------------- kość skroniowa z łukiem jarzmowym
PRZEWOD = ((4.7, 1.62, 5.92), (8.2, 1.86, 6.02))
def skron(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    lus = np.abs(elipsoida(P, (1.15, .9, 8.7), (5.0, 7.6, 6.2))) - .24; lus = smax(lus, np.maximum(6.75 - z, np.maximum(-2.6 - y + .3*np.sin(z*2.1), y - 5.4)), .25)
    lus = smax(lus, 3.2 - x, .2)
    q = P*np.array([1.75, 1, 1], F); g = np.array([1.75, 1, 1]); luk = lancuch(q, np.array([(5.95, 2.7, 6.98), (6.25, 1.5, 6.92), (6.72, .2, 6.88), (6.95, -1.3, 6.80), (6.86, -2.8, 6.58), (6.46, -4.0, 6.30), (6.0, -4.9, 6.05)])*g, [.22, .34, .36, .34, .35, .42, .48], .2, 22)/1.35
    luk = smin(luk, elipsoida(P, (5.45, -5.60, 5.92), (.42, 1.35, .92), osie((1, -.45, .0), (.45, 1, .12))), .45)           # kość jarzmowa
    d = smin(lus, luk, .35)
    d = smin(d, elipsoida(P, (5.75, -.62, 6.62), (1.0, .42, .42)), .30)                                              # guzek stawowy
    # podstawa: nieregularna płyta kości skroniowej, od strony przyśrodkowej i od góry równo odcięta
    f = 6.05 + .16*np.sin(y*1.3 + 1.1)*np.cos(x*1.4) + .35*krok(y, .2, -1.4) + .10*(5 - x)
    pod = smax(smax(f - z, z - 7.6, .3), smax(np.maximum(y - 4.9, -1.5 - y), x - 6.1, .4), .25)
    d = smin(d, pod, .30)
    s = P*np.array([1.22, 1, 1], F); g = np.array([1.22, 1, 1]); wsu = lancuch(s, np.array([(5.35, 3.80, 6.5), (5.50, 3.62, 5.3), (5.50, 3.30, 4.35), (5.38, 3.05, 3.80)])*g, [1.30, 1.12, .82, .42], .3, 12)/1.1
    wsu = smax(wsu, -kapsula(P, (4.55, 4.6, 4.9), (4.78, 2.9, 4.95), .30, .20), .22)                                       # wcięcie po stronie przyśrodkowej
    d = smin(d, wsu, .40); d = smin(d, elipsoida(P, (5.55, 1.78, 5.95), (.72, .74, .82)), .30)
    d = smin(d, elipsoida(P, (4.80, 2.05, 5.75), (.42, .50, .62)), .30)                                              # pochewka u nasady wyrostka rylcowatego
    d = smin(d, lancuch(P, STYL, [.34, .20, .15, .085], .06), .16)                                                     # wyrostek rylcowaty
    d = smin(d, elipsoida(P, (4.95, 1.62, 5.92), (.40, .72, .80)), .2); c = P*np.array([1, 1, .86], F); d = smax(d, -kapsula(c, (5.55, 1.66, 5.93*.86), (8.2, 1.86, 6.02*.86), .36, .42), .10)
    return smax(smax(d, 3.4 + .85*krok(z, 5.1, 5.9) - x, .35), z - 9.6, .03)
def szczeka(P):
    """tylna część szczęki: wyrostek zębodołowy i guz, do którego przyczepia się mięsień policzkowy"""
    s, n = sn(P); z = P[..., 2]; a, b, c = np.maximum(4.35 + .25*np.cos((z - 4.6)*1.1) - s, s - 10.4), np.abs(n + .22) - .52 - .10*np.sin(s*7.2)*krok(z, 5.2, 3.8)*.5, np.abs(z - 5.0) - 1.55; r = .42
    q = np.stack([a + r, b + r, c + r], -1); d = np.minimum(q.max(-1), 0) + np.linalg.norm(np.maximum(q, 0), axis=-1) - r
    return smin(d, kapsula(P, (4.9, -5.3, 5.5), (4.35, -5.15, 4.5), .55, .25), .35)
STYL = [(4.82, 2.12, 5.35), (4.62, 1.80, 4.5), (4.34, 1.36, 3.5), (4.08, 1.02, 2.65)]
def chrzastka(P):
    r = kapsula(P*np.array([1, 1, .9], F), (5.85, 1.73, 5.97*.9), (7.02, 1.83, 6.0*.9), .50, .52); w = kapsula(P*np.array([1, 1, .9], F), (4.9, 1.65, 5.93*.9), (8.4, 1.9, 6.05*.9), .32, .36)
    return smax(smax(r, -w, .05), P[..., 0] - 7.12 - .10*np.sin(P[..., 1]*3), .06)

# ---------------------------------------------------------------- mięśnie
dol = lambda y: np.interp(y, [-4.5, -3.2, -1.8, -.75, 0], [-1.25, -.80, -.36, -.02, .35])
zwacz = Miesien(6.55, dol, [(0, 6.60, -2.35, 9, 1.80, .22), (.12, 6.60, -2.38, 8, 1.90, .44), (.35, 6.50, -2.28, 7, 1.86, .60), (.6, 6.22, -2.02, 9, 1.66, .58), (.85, 5.86, -1.66, 11, 1.42, .40), (1.0, 5.66, -1.50, 12, 1.24, .14)])
skrzydlowy = Miesien(4.7, lambda y: dol(y) + .10, [(0, 3.05, -2.55, 25, .95, .42), (.25, 3.42, -2.15, 22, 1.10, .56), (.5, 3.88, -1.70, 17, 1.18, .58), (.75, 4.36, -1.32, 13, 1.16, .44), (1.0, 4.72, -1.12, 12, 1.02, .16)])
_z = lambda t0, t1: (lambda z: (t0 - z)/(t0 - t1))
_m = _z(5.0, -6); MOS = [(_m(5.0), 5.85, 3.62, 5, .85, .14), (_m(4.2), 5.88, 3.42, 5, 1.12, .34), (_m(2.6), 5.80, 3.08, 6, 1.32, .50), (_m(.6), 5.55, 2.62, 8, 1.42, .55), (_m(-1.6), 5.10, 1.92, 10, 1.48, .55), (_m(-4), 4.50, .95, 12, 1.50, .52), (1, 4.0, 0, 12, 1.5, .5)]
mostkowy = Miesien(5.0, -6, MOS, dl=11)
_d = _z(4.5, -3.9); dwubrz = Miesien(4.5, -3.9, [(_d(4.5), 4.92, 3.40, 20, .42, .22), (_d(3.5), 4.86, 2.90, 25, .62, .34), (_d(1.6), 4.58, 1.72, 28, .70, .36), (_d(0), 4.12, .48, 34, .66, .34), (_d(-1.6), 3.42, -1.0, 36, .55, .28), (_d(-2.8), 2.62, -2.5, 38, .44, .24), (1, 1.85, -4.1, 38, .36, .2)], dl=9)
_r = _z(4.7, -2.6); rylcgn = Miesien(4.7, -2.6, [(0, 4.66, 2.02, 30, .12, .09), (_r(3.6), 4.40, 1.74, 32, .18, .12), (_r(2.4), 4.26, 1.44, 34, .23, .13), (_r(1), 4.22, 1.02, 34, .25, .13), (_r(-.4), 4.10, .40, 36, .25, .13), (1, 3.7, -.8, 36, .25, .13)], dl=7)
RYLJEZ = [(4.16, 1.12, 2.95), (3.96, .84, 2.52), (3.62, .22, 2.10), (3.20, -.62, 1.86), (2.9, -1.2, 1.8)]
RYLGAR = [(4.44, 1.66, 4.1), (4.06, 1.36, 3.1), (3.60, 1.12, 2.0), (3.15, .98, .9), (2.9, .92, .3)]
ryljez = lambda P: lancuch(P*np.array([1.3, 1, 1], F), np.array(RYLJEZ)*[1.3, 1, 1], [.07, .12, .16, .18, .18], .1, 18)/1.15
rylgar = lambda P: lancuch(P, RYLGAR, [.07, .11, .14, .15, .15], .1, 16)
def policz(P):
    """mięsień policzkowy: arkusz bocznie od zębów"""
    s, n = sn(P); z = P[..., 2]; m = .60 + .14*np.sin(np.clip((z - 1.2)/3.0, 0, 1)*np.pi) + .10*krok(z, 2.4, 1.6)*krok(s, 5.6, 4.4) + .02*np.sin(z*9 + s*.6)
    g = .11 + .015*np.cos(z*22 + s*1.2); return smax(np.abs(n - m) - g, np.maximum(np.maximum(1.05 - .02*s + .95*krok(s, 4.7, 3.5) - z, z - 4.65), np.maximum(3.55 + .10*(z - 1.5) - s, s - 10)), .1)

# ---------------------------------------------------------------- ślinianka przyuszna: jedna bryła wypełniająca komorę
OBP = Obrys([(-2.30, 5.10), (-1.9, 5.62), (-1.1, 5.98), (-.2, 6.08), (.7, 5.98), (1.25, 5.55), (1.95, 4.9), (2.30, 4.0), (1.98, 2.8), (1.60, 1.5), (1.18, .3), (.78, -.62), (.30, -1.22), (-.15, -1.08), (-.45, -.2), (-.80, .9), (-1.25, 2.1), (-1.82, 3.3), (-2.28, 4.3)])
XB = Pole([(-2.2, 5.2, 7.42), (-1.4, 4.4, 7.60), (-1.2, 5.9, 7.46), (0, 5.6, 7.62), (0, 4, 7.58), (-.8, 3.2, 7.52), (.2, 2.4, 7.22), (1.5, 4.6, 7.16), (2.1, 3.9, 6.86), (1.3, 1.2, 6.55), (.3, .6, 6.58), (.2, -1, 6.02), (-1.2, 2.2, 7.16), (-.5, .4, 6.50), (1, -.4, 6.12), (-1.9, 3.2, 7.36)], (-4, -4), (5, 9))
GLAB = [(5.02, 1.05, 3.05, 1.18, 1.10, 2.30), (5.35, 1.15, 4.45, 1.0, .90, 1.0), (5.12, .72, 1.1, .90, .74, 1.5)]
_ZS = [0, 1.5, 2.65, 3.5, 4.5, 5.35]
def przysr(P): z = P[..., 2]; return np.maximum(P[..., 0] - np.interp(z, _ZS, [4.28, 4.34, 4.40, 4.52, 4.74, 4.92]), np.interp(z, _ZS, [.60, .66, .74, 1.02, 1.42, 1.70]) - P[..., 1])
SASIEDZI = [zuchwa, zwacz, skrzydlowy, mostkowy, dwubrz, skron, chrzastka]
def surowa(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; o = OBP(y, z); g = x - XB(y, z); r = .42; a, b = o + r, np.maximum(g + r, 4.9 - x)
    d = np.minimum(np.maximum(a, b), 0) + np.sqrt(np.maximum(a, 0)**2 + np.maximum(b, 0)**2) - r
    for c in GLAB: d = smin(d, elipsoida(P, c[:3], c[3:]), .30)
    s, n = sn(P); tb = np.interp(z, [0, .7, 3, 4.1, 4.9, 5.6], [.3, -.08, -.02, -.18, -.42, -.55])       # tylny brzeg gałęzi żuchwy
    d = smax(d, -np.maximum(tb + .22 - s, n - .12), .22)                                                  # od przodu część głęboka zatrzymuje się na gałęzi żuchwy
    d = smin(d, lancuch(P, [(4.75, .78, 3.30), (4.22, .42, 3.22), (3.68, .10, 3.05)], [.62, .46, .27], .2), .28); return smax(d, -przysr(P), .16)       # wyrostek ku przestrzeni przygardłowej
def slinianka(P):
    d = surowa(P); m = d < .6; Q = P[m]; e = d[m]
    for f in SASIEDZI: e = smax(e, .055 - f(Q), .10)
    n = sn(Q)[1]; w = np.minimum.reduce([zwacz(Q + np.array([k, 0, 0], F)) for k in (.12, .25, .4, .55, .75, .95, 1.2)]); s = sn(Q)[0]; e = smax(e, np.minimum(.05 - w, n + .15), .08); e = smax(e, .12 - elipsoida(np.stack([s, n, Q[..., 2]], -1), (-.02, .06, 5.40), (.50, .90, .85)), .10)      # torebka stawu      # między żwaczem a gałęzią żuchwy gruczołu nie ma
    d = d.copy(); d[m] = e; return d
def tkanki(P):
    d = zuchwa(P)
    for f in (zwacz, skron, mostkowy, policz, slinianka): d = np.minimum(d, f(P))
    return d
def na_wierzchu(yz, dx=.05, fs=None):
    """punkty (y, z) położone na bocznej powierzchni tkanek"""
    X = np.linspace(7.8, 3.2, 700); out = []
    for y, z in np.atleast_2d(yz):
        P = np.stack([X, np.full_like(X, y), np.full_like(X, z)], -1)[None]; d = (fs or tkanki)(P.astype(F))[0]; i = np.argmax(d < 0); out.append((X[i] + dx, y, z))
    return np.array(out)

ZAKRES = dict(szczeka=((-.6, -8.6, 3.2), (6.4, -3.2, 6.9)), zuchwa=((-.6, -8.6, -2.6), (7.6, 1.6, 6.6)), zeby=((-.6, -8.4, .9), (6, -3, 2.9)), skron=((3.7, -7.4, 2.4), (7.6, 5.8, 9.9)), chrzastka=((5.2, .9, 5.1), (7.5, 2.7, 6.9)), zwacz=((4.9, -5, -1.4), (7.6, .4, 6.8)), skrzydlowy=((2.2, -4, -1), (5.6, .4, 4.9)),
    mostkowy=((3, -2, -5.4), (6.8, 5, 5.3)), dwubrz=((1.2, -5, -4.1), (5.6, 4.2, 4.8)), rylcgn=((2, -3, -2.8), (5.2, 2.6, 5.0)), ryljez=((1.3, -4, 1.4), (4.8, 1.8, 3.4)), rylgar=((2, .2, -2.2), (5, 2.2, 4.5)), policz=((1.8, -8.6, .8), (6.4, -2.6, 4.9)), slinianka=((3.0, -2.6, -1.7), (7.6, 2.6, 6.4)))
MIESNIE = dict(zwacz=(zwacz, .26), skrzydlowy=(skrzydlowy, .25), mostkowy=(mostkowy, .27), dwubrz=(dwubrz, .22), rylcgn=(rylcgn, .16))

def przytul(yz, dx, n=60, wygl=4, fs=None):
    """ścieżka (y, z) ułożona na bocznej powierzchni tkanek, bez zapadania się w szczeliny"""
    from scipy.ndimage import gaussian_filter1d, maximum_filter1d
    p = na_wierzchu(krzywa(yz, n), dx, fs); p[:, 0] = np.maximum(gaussian_filter1d(maximum_filter1d(p[:, 0], wygl), wygl), p[:, 0] - .02); return p
def bez_sl(P):
    d = zuchwa(P)
    for f in (zwacz, skron, mostkowy, policz, szczeka): d = np.minimum(d, f(P))
    return d
def rurki():
    R = {}
    def dodaj(k, rodzaj, pkt, prom, ujecia=()): R[k] = dict(rodzaj=rodzaj, pkt=np.round(np.asarray(pkt), 4).tolist(), prom=list(prom), ujecia=list(ujecia))
    a = przytul([(-1.0, 5.24), (-1.75, 5.22), (-2.6, 5.16), (-3.5, 5.02), (-4.05, 4.86)], .13, 40, 3, bez_sl); a[:, 0] -= .34*krok(a[:, 1], -2.62, -2.05); k = krzywa(np.vstack([a[-3:], [(6.05, -4.62, 4.56), (5.45, -4.98, 4.05), (4.85, -5.18, 3.58), (4.30, -5.40, 3.36)]]), 40)
    dodaj('przewod', 'przewod', np.vstack([a[:-3], k]), [.165, .16, .155, .15], ('bok',))
    N = [[(-.3, 4.6), (-.95, 5.55), (-1.45, 6.35), (-2.2, 7.25), (-3.1, 8.2)], [(-.1, 4.9), (-.35, 5.75), (-.62, 6.6), (-1.05, 7.6), (-1.35, 8.8)], [(-1.0, 4.75), (-1.75, 5.40), (-2.5, 5.95), (-3.5, 6.35), (-4.9, 6.55), (-6.4, 6.6)], [(-.9, 4.3), (-1.75, 4.36), (-2.7, 4.14), (-3.7, 3.66), (-4.6, 3.10), (-6, 2.86)], [(-.4, 2.8), (-1.25, 2.78), (-2.2, 2.56), (-3.4, 2.24), (-4.7, 2.02), (-6.2, 1.92)], [(.1, 1.3), (-.55, .95), (-1.5, .62), (-2.9, .12), (-4.5, -.25), (-6.8, -.62)]]
    O = [([(-2.0, 7.0), (-2.7, 7.3), (-3.6, 7.6)], .045), ([(-2.9, 4.05), (-3.5, 4.10), (-4.2, 4.06)], .042), ([(-2.6, 2.46), (-3.3, 2.66), (-4.2, 2.62), (-5.2, 2.52)], .042)]
    for i, p in enumerate(N): dodaj(f'nerw{i}', 'nerw', przytul(p, .055, 70, 4, bez_sl), [.085, .075, .06, .05], ('bok',))
    for i, (p, r) in enumerate(O): dodaj(f'nerwo{i}', 'nerw', przytul(p, .05, 40, 3, bez_sl), [r, r*.8], ('bok',))
    dodaj('nerw_pien', 'nerw', krzywa([(4.98, 2.62, 5.25), (5.12, 2.36, 4.72), (5.28, 2.02, 4.20), (5.45, 1.5, 3.9)], 30), [.13, .13], ('tyl',))
    dodaj('szyjna', 'tetnica', krzywa([(3.85, 1.15, -4.2), (3.66, .95, -2.8), (3.54, .76, -1.4), (3.58, .60, -.1), (3.92, .55, .9), (4.42, .60, 1.7), (4.95, .82, 2.6)], 70), [.26, .25, .24, .22], ('tyl',))
    dodaj('szczekowa', 'tetnica', krzywa([(5.45, .9, 4.70), (5.36, .30, 4.78), (5.18, -.35, 4.84), (4.92, -1.15, 4.86), (4.45, -2.2, 4.75), (3.9, -3.2, 4.8)], 50), [.16, .15, .13])
    s = przytul([(.75, 5.0), (.72, 5.6), (.68, 6.3), (.60, 7.1), (.42, 8.0), (.2, 9.4)], .11, 60, 5, bez_sl); s[:, 0] -= .95*krok(s[:, 2], 6.02, 5.35); dodaj('skroniowa', 'tetnica', s, [.14, .13, .12], ('bok',))
    s = przytul([(1.05, 5.0), (1.02, 5.6), (.99, 6.3), (.94, 7.1), (.82, 8.0), (.70, 9.4)], .10, 60, 5, bez_sl); s[:, 0] -= .95*krok(s[:, 2], 6.02, 5.35); 
    dodaj('zazuchwowa', 'zyla', krzywa([(5.45, .75, 1.6), (5.28, .62, 0), (5.10, .46, -1.2), (4.82, .05, -2.2), (4.35, -.75, -3.0), (3.8, -1.7, -3.7)], 60), [.21, .22, .23])
    json.dump(R, open(f'{KAT}/rurki.json', 'w'))

if __name__ == '__main__':
    co = sys.argv[1:] or list(ZAKRES) + ['rurki']
    if 'rurki' in co: rurki()
    for k in co:
        if k not in ZAKRES: continue
        h = H*(.8 if k in ('slinianka', 'zeby', 'chrzastka') else 1); m = siatkuj(globals()[k], *ZAKRES[k], h); v = np.asarray(m.vertices); nn = normalne(m); atr = {}
        if k in MIESNIE:
            f, sz = MIESNIE[k]; b, los, b2, t = f.wlokna(v, sz); m.vertices = v + nn*((b*.055 + b2*.018) - .05)[:, None]; atr = dict(rowek=b*.75 + b2*.25, los=los, dl=t)
        elif k in ('ryljez', 'rylgar', 'policz'):
            if k == 'policz': s, n = sn(v); q = np.stack([s/2.2, n/.5, (v[:, 2] - 2.9)*(1 + .10*np.clip(s - 4, 0, 5))/.17], -1); t = np.clip((s - 3.6)/6, 0, 1)
            else: K = krzywa(np.array(RYLJEZ if k == 'ryljez' else RYLGAR), 200); i = cKDTree(K).query(v)[1]; w = v - K[i]; q = np.stack([i/200*2, w[:, 0]/.13, (w[:, 1] + w[:, 2]*.6)/.13], -1); t = i/200
            f1, f2, i = komorki(q, 4); b = np.clip((f2 - f1)/.45, 0, 1); m.vertices = v + nn*(b*.03 - .02)[:, None]; atr = dict(rowek=b, los=np.random.default_rng(2).random(i.max() + 1)[i], dl=t)
        elif k == 'slinianka':
            q = v + .16*(np.stack([szum(v + c, .9) for c in (0, 5, 9)], -1) - .5)*2       # okrągławe zraziki w większych grupach, na nich drobne grudki
            f1, f2, i = komorki(q/.50, 5, 1.0); g1, g2, j = komorki(q/.21, 6, 1.0); w1, w2, _ = komorki(q/1.25, 9, 1.0); los = np.random.default_rng(8).random(i.max() + 1)[i]
            kop = lambda f, r: np.sqrt(np.clip(1 - (f/r)**2, 0, 1)); b = kop(f1, .92)*(.35 + .65*krok(f2 - f1, 0, .30)); c = kop(g1, .95)*(.4 + .6*krok(g2 - g1, 0, .3)); g = krok(w2 - w1, 0, .30)
            m.vertices = v + nn*(.125*b + .040*c + .045*g - .125)[:, None]; s, n = sn(v); tb = np.interp(v[:, 2], [0, .7, 3, 4.1, 4.9, 5.6], [.3, -.08, -.02, -.18, -.42, -.55]); fa = .12*(szum(v, 1.0) - .5)
            atr = dict(rowek=np.clip(.62*krok(b, .05, .62) + .20*c + .18*g, 0, 1), los=los, glab=krok(.24 - n + fa, 0, .30)*np.maximum(krok(tb + .42 - s + fa, 0, .25), krok(-n, .05, .25))*krok(v[:, 2] + 2*fa, .15, .75))
        else: atr = dict(rowek=szum(v, .9, 3), los=szum(v, .22, 2), dl=v[:, 2])
        zapisz(f'{KAT}/{k}.npz', m, **atr)
