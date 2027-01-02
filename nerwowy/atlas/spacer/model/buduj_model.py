"""Model ucha do chodzenia i do zwykłych okolic atlasu. python3 buduj_model.py  →  S/nerw/atlas/spacer/rob/model.npz + model.json (ok. minuty)

Z OpenEar (prawdziwa kość): przewód kostny, błona bębenkowa, trzy kosteczki, okienko ślimaka, schody przedsionka z przedsionkiem i kanałami, schody bębenka, nerw VII i VIII, struna, tętnica szyjna.
Dobudowane według Bochenka (t. V, s. 394–446, ryciny 174–180, 193–194): jama bębenkowa z sześcioma ścianami, jama sutkowa z komórkami, ujście trąbki, część chrzęstna przewodu, więzadła, stawy, oba mięśnie, splot bębenkowy, sąsiedzi za ścianami, rzeźba przedsionka.
Każdy wierzchołek ma numer etykiety; etykieta = lista identyfikatorów z rejestru (pierwszy – co wybiera dotknięcie, dalsze – „w tym miejscu także”).
"""
import json, sys, time
import numpy as np, trimesh, fast_simplification
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from zrodlo import siatki, ROB
from pole import Kratka, smin, smax
import jama
from jama import N, U, W, P as przy
T0 = time.time(); log = lambda *a: print(f'{time.time() - T0:5.1f}', *a, flush=True)
M = siatki(); V = {k: np.asarray(v[0], np.float32) for k, v in M.items()}
ETYK, NR, CZ = [[]], {(): 0}, []                                                             # etykiety, kawałki modelu
def et(*ids):
    if ids not in NR: NR[ids] = len(ETYK); ETYK.append(list(ids))
    return NR[ids]
def dodaj(nazwa, v, t, lab, pok, mat, **x):
    v = np.asarray(v, float); t = np.asarray(t, int); lab = np.broadcast_to(np.asarray(lab, int), (len(v),)).copy(); u, inv = np.unique(t, return_inverse=True); CZ.append(dict(n=nazwa, v=v[u], t=inv.reshape(-1, 3), lab=lab[u], pok=pok, mat=mat, **x)); log(nazwa, len(t))
def upr(v, t, ile):
    """uproszczenie do ok. `ile` trójkątów i lekkie wygładzenie"""
    m = trimesh.Trimesh(v, t, process=True); trimesh.smoothing.filter_taubin(m, lamb=.5, nu=.52, iterations=8); v, t = np.asarray(m.vertices), np.asarray(m.faces)
    if len(t) > ile: v, t = fast_simplification.simplify(v.astype(np.float32), t.astype(np.int32), target_count=int(ile), agg=3)
    return np.asarray(v, float), np.asarray(t, int)
def normalne(v, t): return np.asarray(trimesh.Trimesh(v, t, process=False).vertex_normals)
def odl_lam(p, L):
    """odległość punktów od łamanej i położenie wzdłuż niej (0–1)"""
    L = np.asarray(L, float); d = np.full(len(p), 1e9); s = np.zeros(len(p)); dl = np.linalg.norm(np.diff(L, axis=0), axis=1); c = np.r_[0, np.cumsum(dl)]
    for i in range(len(L) - 1): e = L[i + 1] - L[i]; k = np.clip(((p - L[i]) @ e) / (e @ e), 0, 1); q = np.linalg.norm(p - L[i] - k[:, None] * e, axis=1); j = q < d; d[j] = q[j]; s[j] = (c[i] + k[j] * dl[i]) / c[-1]
    return d, s
def gladka(L, n=24):
    from scipy.interpolate import CubicSpline
    L = np.asarray(L, float); c = np.r_[0, np.cumsum(np.sqrt(np.linalg.norm(np.diff(L, axis=0), axis=1)))]; return CubicSpline(c, L)(np.linspace(0, c[-1], n))
def rurka(L, r, boki=8, n=24, gl=True, splasz=None):
    """rurka po gładkiej osi; r – liczba albo lista rozłożona równo; splasz=(kierunek, ułamek) spłaszcza przekrój"""
    L = gladka(L, n) if gl and len(L) > 2 else np.asarray(L, float); n = len(L); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); T = np.gradient(L, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; g = np.cross(T[0], [.3, .9, .2]); g /= np.linalg.norm(g); v = []
    for i in range(n):
        g = g - T[i] * (g @ T[i]); g /= np.linalg.norm(g); b = np.cross(T[i], g); a = np.arange(boki) / boki * 2 * np.pi; o = np.cos(a)[:, None] * g + np.sin(a)[:, None] * b
        if splasz: k = np.array(splasz[0], float); k /= np.linalg.norm(k); o = o - np.outer(o @ k, k) * (1 - splasz[1])
        v.append(L[i] + o * r[i])
    v = np.vstack(v); t = [];
    for i in range(n - 1):
        for j in range(boki): a, b, c, d = i * boki + j, i * boki + (j + 1) % boki, (i + 1) * boki + j, (i + 1) * boki + (j + 1) % boki; t += [[a, b, c], [b, d, c]]
    v = np.vstack([v, L[0], L[-1]]); k = n * boki
    for j in range(boki): t += [[k, (j + 1) % boki, j], [k + 1, (n - 1) * boki + j, (n - 1) * boki + (j + 1) % boki]]
    return v, np.array(t)
def zlacz(*S): v, t, n = [], [], 0; [(v.append(a), t.append(np.asarray(b) + n), n := n + len(a)) for a, b in S]; return np.vstack(v), np.vstack(t)

# ————— błona bębenkowa: powierzchnia a = h(u, w) nad płaszczyzną błony, obrys z siatki —————
tb = V['Tympanic_Membrane']; ta, tu, tw = tb @ N, tb @ U, tb @ W; SR = np.array([-.35, .05]); _k = cKDTree(np.c_[tu, tw]); kat = np.arctan2(tw - SR[1], tu - SR[0]); pr = np.hypot(tu - SR[0], tw - SR[1])
RIM = np.array([pr[np.abs((kat - a + np.pi) % (2 * np.pi) - np.pi) < .11].max() for a in np.linspace(-np.pi, np.pi, 97)[:-1]]); RIM = nd.gaussian_filter1d(RIM, 1.6, mode='wrap') * .985
def rim(k): return np.interp((k + np.pi) % (2 * np.pi), np.linspace(0, 2 * np.pi, 97), np.r_[RIM, RIM[0]])
def ro(u, w): return np.hypot(u - SR[0], w - SR[1]) / rim(np.arctan2(w - SR[1], u - SR[0]))
def h_blony(u, w):
    r = np.maximum(ro(u, w), 1e-6); s = np.minimum(1, .97 / r); q = np.c_[SR[0] + (u - SR[0]) * s, SR[1] + (w - SR[1]) * s]; d, i = _k.query(q, 40); g = np.exp(-(d / .42) ** 2) + 1e-9; return (ta[i] * g).sum(1) / g.sum(1)
_g = 260; _uu = np.linspace(-9, 9, _g); _ww = np.linspace(-9, 9, _g); _q = np.stack(np.meshgrid(_uu, _ww, indexing='ij'), -1).reshape(-1, 2); HM = h_blony(_q[:, 0], _q[:, 1]).reshape(_g, _g); HM = nd.gaussian_filter(HM, 1.6); ROM = ro(_q[:, 0], _q[:, 1]).reshape(_g, _g)
def mapa(A, u, w): return nd.map_coordinates(A, [(np.ravel(u) + 9) / 18 * (_g - 1), (np.ravel(w) + 9) / 18 * (_g - 1)], order=1, mode='nearest').reshape(np.shape(u))
KA = lambda p: np.arctan2(p @ W - SR[1], p @ U - SR[0])
def wgl(p): return p @ N - mapa(HM, p @ U, p @ W)                                                  # ile mm za błoną (dodatnie – w jamie)
def rob(p): return mapa(ROM, p @ U, p @ W)
WCIECIE = lambda u, w: (w > 3.6) & (u > -.4) & (u < 3.1)                                            # wcięcie bębenkowe: u góry, nad wyrostkiem bocznym młoteczka
nr, nk = 30, 88; R_ = np.r_[0, np.linspace(.04, 1.07, nr) ** .9]; K_ = np.arange(nk) / nk * 2 * np.pi - np.pi; uw = np.vstack([[SR]] + [np.c_[SR[0] + np.cos(K_) * rim(K_) * r, SR[1] + np.sin(K_) * rim(K_) * r] for r in R_[1:]]); bv = uw[:, :1] * U + uw[:, 1:] * W + mapa(HM, uw[:, 0], uw[:, 1])[:, None] * N
bt = [[0, 1 + j, 1 + (j + 1) % nk] for j in range(nk)] + [q for i in range(nr - 1) for j in range(nk) for a, b in [(1 + i * nk + j, 1 + i * nk + (j + 1) % nk)] for q in ([a, a + nk, b], [b, a + nk, b + nk])]; bt = np.array(bt); 
if (np.cross(bv[bt[5, 1]] - bv[bt[5, 0]], bv[bt[5, 2]] - bv[bt[5, 0]]) @ N) > 0: bt = bt[:, ::-1]                    # przód ku przewodowi
PEP = np.array([.42, -1.35]); WYB = np.array([1.5, 2.75])                                            # pępek i wyrostek boczny młoteczka na płaszczyźnie błony
u, w = uw.T; dr = WYB - PEP; wzd = ((uw - PEP) @ dr) / (dr @ dr); dod = np.array([-dr[1], dr[0]]) / np.linalg.norm(dr); bok = (uw - PEP) @ dod                                       # bok > 0: ku tyłowi
lab = np.zeros(len(bv), int); wiotka = (w > 3.05 + .28 * np.abs(u - 1.5)) & WCIECIE(u, w + .6); og = 'blona-bebenkowa'
for i in range(len(bv)):
    tyl = bok[i] > 0; gorna = wzd[i] > 0; cw = f"cwiartka-{'tylno' if tyl else 'przednio'}-{'gorna' if gorna else 'dolna'}-blony-bebenkowej"; ok = 'okolica-nadpepkowa' if gorna else 'okolica-podpepkowa'; ds = np.hypot(*(uw[i] - PEP)); st = uw[i] - PEP; sk = np.degrees(np.arctan2(st @ (-dod), st @ (-dr / np.linalg.norm(dr))))      # stożek świetlny: od pępka w przód i w dół
    gran = abs(w[i] - 3.05 - .28 * abs(u[i] - 1.5)) < .2 and WCIECIE(u[i], w[i] + .8) and abs(u[i] - 1.5) > .35
    lab[i] = et('prazek-blony-bebenkowej-' + ('przedni' if u[i] > 1.5 else 'tylny'), og) if gran else et('czesc-wiotka-blony-bebenkowej', og) if wiotka[i] else et('pepek-blony-bebenkowej', 'czesc-napieta-blony-bebenkowej', og) if ds < .5 else et('wynioslosc-mloteczkowa', og) if np.hypot(*(uw[i] - WYB)) < .42 else et('prazek-mloteczka', 'czesc-napieta-blony-bebenkowej', og) if 0 < wzd[i] < 1 and abs(bok[i]) < .3 else et('czesc-napieta-blony-bebenkowej', cw, 'stozek-swietlny', 'cwiartki-blony-bebenkowej', ok, og) if .4 < ds < 3.2 and 22 < sk < 58 else et('czesc-napieta-blony-bebenkowej', cw, 'cwiartki-blony-bebenkowej', ok, og)
dodaj('blona', bv, bt, lab, 'pj', 'blona', dwustronna=1)
k = np.linspace(-np.pi, np.pi, 121); pu = np.c_[SR[0] + np.cos(k) * rim(k) * .985, SR[1] + np.sin(k) * rim(k) * .985]; j = ~WCIECIE(*pu.T); i0 = np.argmax(~j); pu = np.roll(pu[:-1], -i0, 0); j = ~WCIECIE(*pu.T); pu = pu[j]; pp = pu[:, :1] * U + pu[:, 1:] * W + mapa(HM, pu[:, 0], pu[:, 1])[:, None] * N
dodaj('pierscien', *rurka(pp, .17, 7, gl=False), et('pierscien-wloknisto-chrzastkowy', og), 'pj', 'chrzastka')
KOLCE = [pp[0] + N * .15, pp[-1] + N * .15]; KP, KT = sorted(KOLCE, key=lambda p: -(p @ U)); log('kolce', KP.round(1), KT.round(1))                                                # przedni i tylny koniec bruzdy

# ————— jama bębenkowa —————
K = Kratka((-15.6, -8.6, -10.6), (12.2, 12.4, 11.4), .12); F = {n: K.bryla(*M[n]) for n in ('Scala_Tympani', 'Scala_Vestibuli', 'Facial_Nerve', 'Carotis', 'Malleus', 'Incus', 'Stapes')}; log('pola', K.n)
def zbuduj_jame(bruzda=None):
    J, q = jama.zbuduj(K, F); h = mapa(HM, q['u'], q['w']); r = mapa(ROM, q['u'], q['w']); s = np.clip((r - .965) / .06, 0, 1); s = s * s * (3 - 2 * s); jest = np.clip((1.25 - r) / .15, 0, 1)
    J = smax(J, (h + .30 * s - q['a']) * jest - 5 * (1 - jest), .06)                                      # granica z błoną; brzeg błony siedzi w bruździe
    J = smin(J, np.maximum(np.maximum(-(q['a'] - h) - .02, q['a'] - h - .9), (r - .945) * 4.), .3)         # przy samej błonie zawsze jest powietrze
    for p, k in ((KP, .42), (KT, .5)): J = smax(J, -(K.kula(p, k)), .15)                                    # dwa kolce bębenkowe
    # komórki powietrzne: sutkowe dookoła jamy, bębenkowe w dnie, pokrywkowe w stropie, trąbkowe
    g = np.random.default_rng(5); c, rr = [], []
    while len(c) < 46:
        d = g.normal(size=3); d /= np.linalg.norm(d); p = jama.JSUT + d * (4.0, 3.2, 3.2) * g.uniform(.96, 1.16); k = g.uniform(.45, 1.05)
        if d[0] > .55 or p[1] < 4.6 and k > .6 or p[2] < 4.2 or any(np.linalg.norm(p - q_) < (k + k_) * .82 for q_, k_ in zip(c, rr)): continue
        c.append(p); rr.append(k)
    KOM['sutkowe'] = np.c_[c, rr]; b = [(-3.6, -6.15, -3.4, .5), (-4.7, -5.7, -5.6, .55), (-2.7, -6.2, -7.3, .5), (.2, -6.1, -7.6, .55), (1.9, -5.9, -6.9, .5), (1.6, -6.1, -4.3, .42), (.1, -6.25, -5.1, .36), (-3.9, -6.2, -4.7, .33), (2.9, -4.9, -6.2, .45), (-1.4, -6.25, -6.4, .38)]
    KOM['bebenkowe'] = np.array(b); KOM['pokrywkowe'] = np.array([(-1.5, 8.7, .4, .5), (.9, 8.55, 2.6, .45), (-.3, 8.9, 3.0, .38), (-2.9, 8.4, 2.4, .5), (1.3, 8.3, .6, .4)]); KOM['trabkowe'] = np.array([(5.2, -2.2, -5.0, .4), (6.6, -2.9, -5.5, .36), (7.7, -3.1, -6.3, .33)])
    for n in KOM:
        for x, y, z, k in KOM[n]: J = K.wydraz(J, (x, y, z), k, .12)
    J = smin(J, K.rura([(-3.4, 8.55, 3.9), (-1., 9.0, 3.85), (1.4, 8.5, 3.4)], .13), .1)                      # szczelina skalisto-łuskowa w stropie
    if bruzda is not None:
        for L in bruzda: J = smin(J, K.rura(L, .15), .12)
    # nierówność kości pod śluzówką: na wzgórku i przy okienkach gładko, w dnie, stropie i jamie sutkowej wyraźnie
    if bruzda is not None: wzg = np.clip((q['wsl'] - .6) / 1.1, 0, 1); J = J + wzg * (.075 * K.szum(1.15, 1) + .035 * K.szum(.45, 2)) + .02 * K.szum(.7, 3)
    J = smax(J, -(F['Scala_Vestibuli'] - .10), .05); J = smax(J, -(F['Scala_Tympani'] - .10), .05)
    l, n = nd.label(J < 0); g_ = np.bincount(l.ravel()); g_[0] = 0; i = l[tuple(((np.array([-1.5, -2, -4.]) - K.lo) / K.h).round().astype(int))]; log('jama: kawałków', n, 'objętość mm³', round(g_[i] * K.h ** 3)); return np.where((l == i) | (J >= 0), J, np.abs(J) + .05), q
KOM = {}; J, Q = zbuduj_jame(); jv, jt = K.siatka(J); mj = trimesh.Trimesh(jv, jt, process=False)
# splot bębenkowy: rzut na ścianę przyśrodkową, potem bruzda wydrążona pod nim
def przyklej(L, m, n=40, k=7):
    """łamana ułożona na powierzchni siatki m: na przemian rzut na najbliższy punkt i lekkie wygładzenie"""
    L = gladka(L, n)
    for i in range(k):
        L = m.nearest.on_surface(L)[0]
        if i < k - 1: b = L.copy(); L = nd.gaussian_filter1d(L, 2.2, axis=0, mode='nearest'); L[0], L[-1] = b[0], b[-1]
    return L
def nerwy_wzgorka(m):
    pien = przyklej([(-1.9, -6.2, -5.2), (-1.8, -5.6, -6.6), (-1.7, -3.6, -7.2), (-1.6, -1.6, -6.2), (-1.7, .3, -5.2), (-1.9, 1.7, -4.4), (-1.75, 2.7, -3.9)], m, 54); q = lambda s: pien[int(s * 53)]
    gal = [przyklej([q(s), *L], m, 18, 5) for s, *L in ((.60, (-.6, .2, -5.4), (.7, .5, -5.9)), (.52, (-2.8, -.5, -5.2), (-3.5, .3, -4.4)), (.80, (-2.7, 1.55, -4.0), (-3.3, 1.9, -3.4)), (.72, (-.7, 1.5, -5.2), (.1, 2.0, -5.4)))]
    return pien, gal, [przyklej([k, *L, q(s)], m, 26, 5) for k, s, *L in ((jama.KSB[0], .5, (1.6, -3.0, -7.2), (-.2, -1.8, -7.2)), (jama.KSB[1], .58, (2.6, -1.4, -7.0), (.6, -.4, -6.4)))]
PIEN, GAL, SZB = nerwy_wzgorka(mj)
J, Q = zbuduj_jame([PIEN] + GAL[:2]); jv, jt = K.siatka(J); log('jama surowa', len(jt)); jv, jt = upr(jv, jt, 46000); jn = normalne(jv, jt); PIEN, GAL, SZB = nerwy_wzgorka(trimesh.Trimesh(jv, jt, process=False))                                          # normalne na zewnątrz powietrza; w grze ściany są zwrócone do środka
# etykiety ścian
p = jv; x, y, z_ = p.T; a = wgl(p); r = rob(p); uu, ww = p @ U, p @ W; pr_ = lambda f: K.probka(f, p); SV, ST, F7, CA = (pr_(F[n]) for n in ('Scala_Vestibuli', 'Scala_Tympani', 'Facial_Nerve', 'Carotis')); LB = [(-4.4, 6.2, -.5), (-4.3, 6.3, .3), (-4.7, 6, 1.8), (-5.2, 5.7, 2.4), (-6.1, 5.3, 2.8), (-6.9, 5, 2.8), (-7.7, 4.8, 2.5), (-8.2, 4.9, 1.8)]; dLB = odl_lam(p, LB)[0]
jb = 'jama-bebenkowa'; pietro = np.where(ww > 4.6, 'zachylek-nadbebenkowy', np.where((ww < -4.7) | (y < -4.2), 'zachylek-podbebenkowy', 'czesc-srodkowa-jamy-bebenkowej')); L = np.zeros(len(p), int); wolne = np.ones(len(p), bool)
def daj(maska, *ids, pietra=False):
    global wolne; j = maska & wolne
    if pietra:
        for q in np.unique(pietro): L[j & (pietro == q)] = et(*ids, q, jb)
    else: L[j] = et(*ids)
    wolne = wolne & ~j
kula = lambda c, k: np.linalg.norm((p - c), axis=1) < k
kom = lambda n, z=.16: np.min([np.linalg.norm(p - q[:3], axis=1) - q[3] for q in KOM[n]], 0) < z
sm = 'sciana-sutkowa'; bl = 'sciana-blednikowa'; ca = 'sciana-szyjno-tetnicza'; po = 'sciana-pokrywkowa'; js = 'jama-sutkowa'
daj(kom('sutkowe') & (x < -5.6), 'komorki-sutkowe', 'komorki-lezace-dokola-jamy-sutkowej', js); daj(kula(jama.KROT + (-.35, -.35, .05), 1.15) & (y < 4.05), 'dol-kowadelka', sm)
daj((dLB < 1.25) & (y > 3.9) & (z_ > .5), 'wynioslosc-kanalu-polkolistego-bocznego', bl); daj(kula(jama.STRUNA[2], .62), 'otwor-bebenkowy-kanalika-struny-bebenkowej', 'droga-tylna-struny-bebenkowej', 'kanalik-struny-bebenkowej', sm)
daj(kula((2.75, 3.35, -1.05), .8), 'szczelina-skalisto-bebenkowa', 'droga-przednia-struny-bebenkowej', 'kanalik-struny-bebenkowej'); daj(kula(KT, .62), 'kolec-bebenkowy-wiekszy'); daj(kula(KP, .55), 'kolec-bebenkowy-mniejszy')
z0 = jama.osie_strz(); qs = (p - jama.STO) @ z0.T; daj((np.hypot(qs[:, 0] / .85, qs[:, 1] / 1.5) < 1) & (qs[:, 2] > -.7), 'okienko-przedsionka', 'dolek-okienka-przedsionka', bl); daj((np.hypot(qs[:, 0] / 1.35, qs[:, 1] / 2.1) < 1) & (qs[:, 2] > -1.6), 'dolek-okienka-przedsionka', bl)
qo = p - jama.OKR; g_ = qo @ (jama.OKR_N / np.linalg.norm(jama.OKR_N)); rr = np.linalg.norm(qo - np.outer(g_, jama.OKR_N / np.linalg.norm(jama.OKR_N)), axis=1); daj((g_ < .42) & (g_ > -1) & (rr < .72), 'okienko-slimaka', 'dolek-okienka-slimaka', bl); daj((g_ < .7) & (g_ > -1) & (rr < 1.25), 'grzebien-okienka-slimaka', 'okienko-slimaka', bl); daj((g_ < 1.7) & (g_ > -1) & (rr < 1.7), 'dolek-okienka-slimaka', bl)
dP, sP = odl_lam(p, jama.PIR); daj((dP < 1.35 - .8 * sP) & (sP > .12), 'wynioslosc-piramidowa-jamy-bebenkowej', sm); daj(odl_lam(p, [(-3.4, .85, -3.1), (-4.6, .2, -2.3), (-5.6, -.5, -1.4)])[0] < .72, 'podpora-wzgorka', bl); daj(odl_lam(p, [(-3.5, 1.95, -2.8), (-4.5, 1.75, -1.7), (-5.0, 1.55, -.6)])[0] < .5, 'mostek-wzgorka', bl)
daj(kula((-5.35, .75, -1.35), 1.35), 'zatoka-bebenkowa', bl); daj(kula((-5.0, .9, 2.55), 1.45) & (a > .2), 'zatoka-tylna-jamy-bebenkowej', sm)
dN, sN = odl_lam(p, jama.NAP); daj(np.linalg.norm(p - jama.SLI - (.16, 0, .28), axis=1) < .72, 'wyrostek-slimakowaty', 'przegroda-kanalu-miesniowo-trabkowego', bl); daj((dN < .92) & (x > -1.2), 'polkanal-miesnia-napinacza-blony-bebenkowej', 'kanal-miesniowo-trabkowy', ca); daj((dN < 1.6) & (x > -1.6), 'przegroda-kanalu-miesniowo-trabkowego', 'kanal-miesniowo-trabkowy')
daj(odl_lam(p, PIEN)[0] < .26, 'bruzda-wzgorka', 'wzgorek', bl); daj(kula((-1.95, -6.7, -5.25), .6), 'kanalik-bebenkowy', 'sciana-zyly-szyjnej'); daj(np.minimum(*[np.linalg.norm(p - np.array(q_) - (.35, 0, -.5), axis=1) for q_ in jama.KSB]) < .75, 'kanaliki-szyjno-bebenkowe', ca)
daj((F7 < .85) & (y > .6) & (x > -5.9), 'wynioslosc-kanalu-nerwu-twarzowego', bl); daj((np.minimum(SV, ST) < 1.35) & (x > -4.3) & (y > -1.2) & (y < 3.6) & (a > 2), 'wzgorek', bl)
daj(kom('trabkowe'), 'komorki-trabkowe', 'czesc-kostna-trabki-sluchowej'); dT, sT = odl_lam(p, jama.TRAB); daj((x > 4.9), 'czesc-kostna-trabki-sluchowej', 'polkanal-trabki-sluchowej', 'kanal-miesniowo-trabkowy', 'trabka-sluchowa'); daj((x > 3.5) & (dT < 2.4), 'ujscie-bebenkowe-trabki-sluchowej', 'trabka-sluchowa', ca)
daj((x < -6.3) & (y > 3), js, 'ucho-srodkowe'); daj((x < -3.9) & (y > 3.1), 'wejscie-do-jamy-sutkowej', sm, js); daj(kom('pokrywkowe'), 'komorki-pokrywkowe', 'pokrywka-jamy-bebenkowej', po); daj(odl_lam(p, [(-3.4, 8.55, 3.9), (-1., 9.0, 3.85), (1.4, 8.5, 3.4)])[0] < .3, 'szczelina-skalisto-luskowa', 'pokrywka-jamy-bebenkowej', po)
daj((jn[:, 1] > .45) & (y > 6.2) & (x > -1.9) & (x < 1.0) & (z_ > .2) & (z_ < 3.4), 'pokrywka-jamy-bebenkowej', po, 'zachylek-nadbebenkowy', jb); daj((jn[:, 1] > .35) & (y > 5.2), po, 'pokrywka-jamy-bebenkowej', 'zachylek-nadbebenkowy', jb)
daj((ww > 4.3) & (a < 2.6) & (jn[:, 2] > -.2) & (y > 4), 'sciana-boczna-zachylka-nadbebenkowego', 'sciana-bloniasta', 'zachylek-nadbebenkowy', jb); daj(kula((-4.7, -4.1, .4), 1.6), 'wynioslosc-rylcowata', sm); daj(kom('bebenkowe', .12), 'komorki-bebenkowe', 'sciana-zyly-szyjnej', 'zachylek-podbebenkowy')
n3 = (jn * [1, 1, 1]); daj((jn[:, 1] < -.62) & (y < -3.4), 'sciana-zyly-szyjnej', 'zachylek-podbebenkowy', jb); daj((r < 1.6) & (a < 1.3) & (y < 4.9), 'sciana-bloniasta', pietra=True); daj((CA < 1.7) & (x > 0) | (uu > 3.3) & (x > 1.4), ca, pietra=True); daj((x < -4.3) & ((jn[:, 0] < -.25) | (x < -5.6)), sm, pietra=True); daj((a < 2.2) & (jn[:, 2] > .1), 'sciana-bloniasta', pietra=True); daj((y < -4.6), 'sciana-zyly-szyjnej', 'zachylek-podbebenkowy', jb); daj(wolne, bl, pietra=True)
# otwór na błonę: tu ścianą jest sama błona; brzeg otworu dociągnięty do równej linii
def wytnij(v, t, znak):
    a, r = wgl(v), rob(v); dz = ((np.abs(a) < .24) & (r < .962) | (np.abs(a) < .62) & (r < .93))[t].all(1); brzeg = np.intersect1d(t[dz], t[~dz]); brzeg = brzeg[r[brzeg] > .86]; u, w = v[brzeg] @ U, v[brzeg] @ W; k = np.arctan2(w - SR[1], u - SR[0]); R = rim(k) * .972; u, w = SR[0] + np.cos(k) * R, SR[1] + np.sin(k) * R; v = v.copy(); v[brzeg] = u[:, None] * U + w[:, None] * W + (mapa(HM, u, w) + .03 * znak)[:, None] * N
    m = trimesh.Trimesh(v, t[~dz], process=False); g = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(m.faces)); duze = np.bincount(g).argmax(); idx = np.where(~dz)[0]; wys = (g != duze) & (rob(m.triangles_center) < 1.0) & (np.abs(wgl(m.triangles_center)) < 1.6); dz[idx[wys]] = True; return v, dz                    # luźne skrawki tuż przy błonie też znikają
jv, dz = wytnij(jv, jt, 1); dodaj('jama', jv, jt[~dz], L, 'j', 'sluzowka', sciana=1)

# ————— przewód słuchowy zewnętrzny: kostny z modelu, chrzęstny i wejście dobudowane —————
KZ = Kratka((-10.5, -12.5, -6.5), (8.5, 8.5, 32), .17); kz = KZ.gladko(KZ.bryla(*M['External_Auditory_Canal']), .22) - .10; OSP = np.array([(.7, .0, 3.), (.5, -.7, 7.), (.2, -1.4, 10.6), (.9, -1.8, 14.), (1.7, -2.6, 18.), (.8, -3.3, 21.6), (-1.6, -3.0, 25.2)]); RP = [4.0, 3.9, 3.45, 2.75, 3.35, 3.6, 3.9]
X0, Y0 = KZ.X.copy(), KZ.Y.copy(); KZ.X = X0 * 1.12; KZ.Y = Y0 * .92; sk = np.array([1.12, .92, 1]); rura = KZ.rura(gladka(OSP * sk, 40), np.interp(np.linspace(0, 1, 40), np.linspace(0, 1, 7), RP)); KZ.X, KZ.Y = X0, Y0
kc = smax(kz, rura - .5, .4); kc = smax(kc, KZ.Z - 11.5, .4); chrz = smax(rura, 10.4 - KZ.Z, .4); C_ = smin(kc, chrz, .9); C_ = smin(C_, smax(KZ.elipsoida((-3.2, -2.6, 28.2), (5.6, 6.6, 4.8)), KZ.Z - 30.6, .1), .9); C_ = smax(C_, -(KZ.elipsoida((3.9, -2.8, 26.9), (2.0, 2.5, 2.2))), .7)                                # skrawek osłania wejście od przodu
WC = [[(3.9, -4.6, 16.3), (2.2, -6.1, 16.4), (-.1, -6.3, 16.5)], [(3.9, -4.7, 20.1), (2.2, -6.6, 20.3), (.2, -7.0, 20.4)]]
for L_, k in zip(WC, (.62, .5)): C_ = smin(C_, KZ.rura(gladka(np.array(L_) * (.93, .93, 1) + (.08, -.05, 0), 9), k), .8)
C_ = smax(C_, np.interp(KZ.os[2], [11, 14, 15, 16, 17, 18, 19, 21], [-9, -5.3, -5.05, -5.55, -6.05, -6.5, -7.1, -9]).astype(np.float32)[None, None, :] - KZ.Y, .5)                          # łagodne dno: wcięcie chrząstki nie tworzy progu, na którym grzęźnie maskotka
q_a = KZ.X * N[0] + KZ.Y * N[1] + KZ.Z * N[2]; q_u = KZ.X * U[0] + KZ.Y * U[1] + KZ.Z * U[2]; q_w = KZ.X * W[0] + KZ.Y * W[1] + KZ.Z * W[2]; hz = mapa(HM, q_u, q_w); rz = mapa(ROM, q_u, q_w); s = np.clip((rz - .965) / .06, 0, 1); s = s * s * (3 - 2 * s)
C_ = C_ + np.clip((KZ.Z - 9) / 6, 0, 1) * (.09 * KZ.szum(1.7, 11) + .03 * KZ.szum(.6, 12)) + .035 * KZ.szum(1.3, 13); C_ = smin(C_, np.maximum(np.maximum((q_a - hz), -(q_a - hz) - 1.25), (rz - .945) * 4.), .4); C_ = smax(C_, q_a - hz + .30 * s, .06); C_ = smax(C_, KZ.Z - 30.6, .05)
l, n = nd.label(C_ < 0); i = l[tuple(((np.array([.5, -1, 8.]) - KZ.lo) / KZ.h).round().astype(int))]; C_ = np.where((l == i) | (C_ >= 0), C_, np.abs(C_) + .05); pv, pt = KZ.siatka(C_); pv, pt = upr(pv, pt, 15000); pn = normalne(pv, pt); p = pv; x, y, z_ = p.T; a = wgl(p); r = rob(p); uu, ww = p @ U, p @ W; L = np.zeros(len(p), int); wolne = np.ones(len(p), bool)
kos, chr_, og = 'przewod-sluchowy-zewnetrzny-kostny', 'przewod-sluchowy-zewnetrzny-chrzestny', 'przewod-sluchowy-zewnetrzny'; brz = (a > -.75) & (a < .4) & (r > .93)
daj(brz & WCIECIE(uu, ww), 'wciecie-bebenkowe', kos, og); daj(brz, 'bruzda-bebenkowa', kos, og); daj((z_ < 4.5) & (a > -2.0) & (ww < -2.6), 'zachylek-przewodu-sluchowego-zewnetrznego', kos, og)
daj(np.linalg.norm((p - (3.2, -2.8, 26.6)) / (2.6, 3.2, 2.8), axis=1) < 1, 'skrawek', 'malzowina-uszna'); daj(z_ > 25.0, 'jama-muszli', 'malzowina-uszna'); daj((z_ > 10.4) & (z_ < 11.9), 'otwor-sluchowy-zewnetrzny', kos, og); daj((z_ >= 11.9) & (z_ < 13.9), 'ciesn-przewodu-sluchowego-zewnetrznego', chr_, og)
daj(odl_lam(p, gladka(WC[1], 9))[0] < .62, 'wciecie-wieksze-chrzastki-przewodu-sluchowego', 'wciecia-chrzastki-przewodu-sluchowego', 'chrzastka-przewodu-sluchowego'); daj(odl_lam(p, gladka(WC[0], 9))[0] < .75, 'wciecie-mniejsze-chrzastki-przewodu-sluchowego', 'wciecia-chrzastki-przewodu-sluchowego', 'chrzastka-przewodu-sluchowego')
daj((z_ > 11) & ((pn[:, 1] > .55) | (pn[:, 1] > .1) & (pn[:, 0] < -.4)), 'czesc-wloknista-przewodu-sluchowego', chr_, og); daj(z_ > 11, 'chrzastka-przewodu-sluchowego', chr_, og); daj(wolne, kos, og)
pv, dz = wytnij(pv, pt, -1); sw = (z_[pt] > 30.35).all(1); dodaj('przewod', pv, pt[~dz & ~sw], L, 'p', 'skora', sciana=1); dodaj('niebo', pv, pt[sw], 0, 'p', 'niebo', sciana=1)

# ————— kosteczki —————
def cz_mlot(p):
    x, y, z = p.T; o = np.zeros(len(p), int); m = 'mloteczek'
    for i, (u, w, yy) in enumerate(zip(p @ U, p @ W, y)): o[i] = et('wyrostek-boczny-mloteczka', m) if np.linalg.norm(p[i] - WBM) < .75 else et('rekojesc-mloteczka', m) if yy < 3.05 else et('szyjka-mloteczka', m) if yy < 4.35 else et('glowa-mloteczka', m)
    return o
mv = V['Malleus']; WBM = mv[(mv[:, 2] + .5 * mv[:, 0] - (np.abs(mv[:, 1] - 2.7) > .7) * 9).argmax()]; log('wyrostek boczny', WBM.round(2))
v, t = upr(mv, M['Malleus'][1], 3200); lab = cz_mlot(v); gm = np.linalg.norm((v - (.85, 4.35, .95)) , axis=1); lab[(np.abs(v[:, 1] - 4.5) < .3) & (v[:, 0] < .6)] = et('grzebien-mloteczka', 'szyjka-mloteczka', 'mloteczek'); dodaj('mloteczek', v, t, lab, 'j', 'kosteczka', bryla=1)
v2, t2 = rurka([(1.0, 3.55, .55), (1.75, 3.72, .3), (2.35, 3.72, -.1)], [.36, .2, .09], 8, 8); dodaj('wyrostek-przedni', v2, t2, et('wyrostek-przedni-mloteczka', 'mloteczek'), 'j', 'kosteczka')
v, t = upr(V['Incus'], M['Incus'][1], 3200); x, y, z_ = v.T; k = 'kowadelko'; lab = np.where((y < 2.35) & (z_ < -.35), et('wyrostek-soczewkowaty', 'odnoga-dluga-kowadelka', k), np.where((y < 4.2) & (z_ < 1.75) | (y < 3.4), et('odnoga-dluga-kowadelka', k), np.where((z_ > 3.05) & (x < -1.1), et('odnoga-krotka-kowadelka', k), et('trzon-kowadelka', k)))); dodaj('kowadelko', v, t, lab, 'j', 'kosteczka', bryla=1)
v, t = upr(V['Stapes'], M['Stapes'][1], 2000); s_ = 'strzemiaczko'; c = V['Stapes'].mean(0); q = (v - c) @ z0.T; g = q[:, 2] / np.ptp(q[:, 2]); hz_ = q[:, 2] - q[:, 2].min(); H = hz_.max(); log('strzemiączko', q.min(0).round(2), q.max(0).round(2)); przod = q[:, 1] > q[:, 1][hz_ < .5].mean()
lab = np.where(hz_ > H - .62, et('podstawa-strzemiaczka', s_), np.where(hz_ < .55, et('glowa-strzemiaczka', s_), np.where(hz_ < .95, et('szyjka-strzemiaczka', s_), np.where(przod, et('odnoga-przednia-strzemiaczka', s_), et('odnoga-tylna-strzemiaczka', s_))))); n_ = normalne(v, t); do_sr = -(q * [1, 1, 1]); wew = (n_ @ z0.T); ods = (hz_ > .95) & (hz_ < H - .55) & (wew[:, 1] * q[:, 1] < -.12); lab[ods] = et('bruzda-strzemiaczka', s_); lab[(hz_ > H - .75) & (wew[:, 2] < -.7) & (np.abs(q[:, 1]) < .7)] = et('grzebien-strzemiaczka', 'podstawa-strzemiaczka', s_); dodaj('strzemiaczko', v, t, lab, 'j', 'kosteczka', bryla=1)
PODST = c + z0[2] * (q[:, 2].max() - .18) + z0[1] * float(np.mean([q[hz_ > H - .5, 1].min(), q[hz_ > H - .5, 1].max()])) + z0[0] * float(q[hz_ > H - .5, 0].mean()); pol = np.ptp(q[hz_ > H - .5][:, :2], axis=0) / 2; log('podstawa', PODST.round(2), 'połowy', pol.round(2))
k = np.linspace(0, 2 * np.pi, 41); dodaj('wiez-anulare', *rurka(PODST + np.cos(k)[:, None] * z0[0] * (pol[0] + .06) + np.sin(k)[:, None] * z0[1] * (pol[1] + .06), .13, 6, gl=False), et('wiezadlo-pierscieniowate-strzemiaczka', 'wiezadla-kosteczek-sluchowych', 'okienko-przedsionka'), 'j', 'wiezadlo')
# błona strzemiączkowa: płytka w świetle łuku
k = np.arange(28) / 28 * 2 * np.pi; ob = c + z0[2] * (-.06) + np.cos(k)[:, None] * z0[1] * .97 + np.sin(k)[:, None] * z0[2] * .98; dodaj('blona-strz', np.vstack([ob, c + z0[2] * (-.06)]), [[28, i, (i + 1) % 28] for i in range(28)], et('blona-strzemiaczkowa', 'wiezadla-kosteczek-sluchowych', s_), 'j', 'cienka', dwustronna=1)
# stawy: cienka torebka tam, gdzie kosteczki się stykają
for a_, b_, i_, lim in (('Malleus', 'Incus', 'staw-kowadelkowo-mloteczkowy', .20), ('Incus', 'Stapes', 'staw-kowadelkowo-strzemiaczkowy', .30)): f = np.maximum(F[a_], F[b_]); v, t = K.siatka(K.gladko(f, .1) - lim); v, t = upr(v, t, 900); dodaj(i_, v, t, et(i_), 'j', 'wiezadlo')
# więzadła
wk = 'wiezadla-kosteczek-sluchowych'; strop = lambda x, z, dol=6.: float(np.min(jv[(np.hypot(jv[:, 0] - x, jv[:, 2] - z) < .35) & (jv[:, 1] > dol), 1])) + .1
dodaj('wm-gorne', *rurka([(.62, 7.35, 1.3), (.6, 8.0, 1.25), (.5, strop(.5, 1.2, 7.6), 1.2)], [.2, .16, .34], 8, 10), et('wiezadlo-gorne-mloteczka', wk), 'j', 'wiezadlo'); dodaj('wk-gorne', *rurka([(-.25, 7.05, 2.85), (-.5, 7.9, 3.0), (-.65, strop(-.65, 3.05, 7.4), 3.05)], [.2, .15, .32], 8, 10), et('wiezadlo-gorne-kowadelka', wk), 'j', 'wiezadlo')
dodaj('wk-tylne', *zlacz(*[rurka([(-3.0, 3.95, 4.3), (-3.6, 3.75, 4.3 + s * .3), (-4.25, 3.45, 4.35 + s * .75)], [.2, .13, .24], 7, 8) for s in (-1, 1)]), et('wiezadlo-tylne-kowadelka', wk), 'j', 'wiezadlo'); dodaj('wm-przednie', *rurka([(1.9, 3.72, .2), (2.6, 3.65, -.45), (3.5, 3.55, -1.35)], [.13, .2, .16], 8, 10), et('wiezadlo-przednie-mloteczka', 'wiezadlo-osiowe', wk), 'j', 'wiezadlo')
wc = [np.array([q @ U, q @ W]) for q in (KP, KT)]; brzeg = [KP + (KT - KP) * s + W * (.55 * np.sin(np.pi * s)) for s in (.02, .3, .55, .8, .98)]; dodaj('wm-boczne', *zlacz(*[rurka([(.95, 3.45, 1.05), np.array([.95, 3.45, 1.05]) * .45 + b_ * .55 + W * .12, b_], [.17, .1, .15], 6, 7) for b_ in brzeg]), et('wiezadlo-boczne-mloteczka', 'wiezadlo-osiowe', wk), 'j', 'wiezadlo')
# mięśnie: brzuśce w kości (widać je po wybraniu), ścięgna w jamie
SLP = jama.SLI + np.array([.32, -.02, .72]); RK = np.array([.62, 2.35, -.2]); NP = np.array(jama.NAP); v, t = rurka(np.vstack([NP[::-1][:-1], [NP[0] + (.35, .02, -.02)], [jama.SLI + (.1, .32, .1)], [SLP + (.05, .1, .12)], [(SLP + RK) / 2 + (0, .05, 0)], [RK]]), [.3, .6, .66, .62, .34, .2, .17, .16, .16, .17], 10, 60); dodaj('napinacz', v, t, et('miesien-napinacz-blony-bebenkowej'), 'j', 'miesien', sciegno=2.95)
PR = np.array(jama.PIR); SY = np.array([-2.35, 2.3, -.88]); v, t = rurka([PR[0] + (-.2, -.5, .1), PR[0] + (.35, .1, -.15), PR[1], PR[2] + (.1, 0, -.02), (PR[2] + SY) / 2 + (0, -.05, 0), SY], [.42, .5, .4, .14, .12, .13], 9, 36); dodaj('strzemiaczkowy', v, t, et('miesien-strzemiaczkowy'), 'j', 'miesien', sciegno=4.3)
v, t = rurka([PODST - z0[1] * np.sign(z0[1][0]) * (pol[1] + .75) - z0[2] * .55, PODST - z0[1] * np.sign(z0[1][0]) * (pol[1] + .2) - z0[2] * .45, PODST - z0[1] * np.sign(z0[1][0]) * (pol[1] - .25) - z0[2] * .28], [.16, .11, .13], 7, 8); dodaj('gladki', v, t, et('miesien-gladki-strzemiaczka'), 'j', 'miesien', sciegno=99.)
# nerwy
dodaj('struna', *rurka([(-7.0, -1.4, 3.3), (-5.2, -.4, 3.5), (-3.9, .35, 3.3), (-2.5, 1.9, 2.85), (-1.2, 3.1, 1.75), (.1, 3.75, .1), (.95, 3.75, -.5), (2.1, 3.6, -.75), (3.4, 3.5, -1.3)], .13, 7, 60), et('struna-bebenkowa'), 'j', 'nerw'); f_ = lambda L: L - N * .015
dodaj('splot', *zlacz(rurka(f_(PIEN[14:]), [.085, .07, .06], 6, gl=False), *[rurka(f_(g), [.06, .04], 5, gl=False) for g in GAL]), et('splot-bebenkowy', 'galezie-bebenkowe'), 'j', 'nerw'); dodaj('n-bebenkowy', *rurka(np.vstack([[(-2.3, -8.4, -5.4), (-2.05, -7.2, -5.3)], f_(PIEN[:16])]), .1, 6, gl=False), et('nerw-bebenkowy', 'splot-bebenkowy', 'otwor-dolny-kanalika-bebenkowego', 'dolek-skalisty'), 'j', 'nerw')
dodaj('n-szyjno', *zlacz(*[rurka(np.vstack([[g[0] + (1.1, .1, -1.6)], f_(g)]), .055, 5, gl=False) for g in SZB]), et('nerwy-szyjno-bebenkowe', 'splot-bebenkowy'), 'j', 'nerw'); sk_ = f_(PIEN[-1:])[0]; dodaj('n-skalisty-mn', *rurka([sk_ - (0, .5, 0), sk_, (-1.1, 4.4, -4.3), (.6, 6.4, -5.2), (3.2, 7.6, -6.6)], .075, 6, 26), et('nerw-skalisty-mniejszy', 'splot-bebenkowy'), 'j', 'nerw')
v, t = upr(V['Facial_Nerve'], M['Facial_Nerve'][1], 3000); dodaj('n-twarzowy', v, t, et('nerw-twarzowy', 'kanal-nerwu-twarzowego'), 'z', 'nerw'); dodaj('n-strzemiaczkowy', *rurka([(-7.0, .6, 1.9), (-6.6, .3, 1.4), (-6.2, .5, 1.0)], .13, 6, 10), et('nerw-strzemiaczkowy', 'nerw-twarzowy'), 'z', 'nerw'); e = NP[-1]; dodaj('n-napinacza', *rurka([e + (2.4, -2.2, -.2), e + (.9, -1.0, .1), e + (-.9, .1, .25), e + (-2.4, .75, .75)], .12, 6, 14), et('nerw-miesnia-napinacza-blony-bebenkowej', 'nerw-zuchwowy'), 'z', 'nerw')
# okienko ślimaka
v, t = upr(V['Round_Window'], M['Round_Window'][1], 500); dodaj('blona-wtorna', v + jama.OKR_N / np.linalg.norm(jama.OKR_N) * .12, t, et('blona-bebenkowa-wtorna', 'okienko-slimaka'), 'j', 'cienka')

# ————— sąsiedzi za ścianami —————
v, t = upr(V['Carotis'], M['Carotis'][1], 3000); dodaj('tetnica', v, t, et('tetnica-szyjna-wewnetrzna', 'kanal-tetnicy-szyjnej', 'splot-szyjno-tetniczy-wewnetrzny'), 'z', 'tetnica')
dodaj('opuszka', *rurka([(-2.4, -7.6, -5.9), (-2.4, -8.3, -5.9), (-2.4, -9.6, -5.9), (-2.6, -11.4, -5.8), (-2.8, -14, -5.4), (-2.6, -18, -4.8)], [.5, 2.3, 3.2, 3.2, 2.5, 2.2], 18, 26), et('opuszka-gorna-zyly-szyjnej-wewnetrznej', 'dol-szyjny'), 'z', 'zyla'); dodaj('zatoka', *rurka([(-14.5, 13, 9.5), (-17.0, 9.5, 5.5), (-16.6, 4, 2.2), (-14.3, -2, .2), (-10.5, -7.6, -2.4), (-6.2, -10.6, -5.2), (-2.6, -10.4, -5.9)], [2.0, 2.5, 2.6, 2.5, 2.4, 2.5, 2.4], 14, 34), et('zatoka-esowata'), 'z', 'zyla')
gx, gz = np.meshgrid(np.linspace(-15, 8, 58), np.linspace(-8, 13, 52), indexing='ij'); KD = Kratka((-15.4, 6, -8.4), (8.4, 15.5, 13.4), .4); f = KD.bryla(*M['Scala_Vestibuli']); jj = KD.Y[(np.arange(KD.n[0]))[:, None], :, 0] if False else None; gora = np.where((f < .9).any(1), KD.os[1][KD.n[1] - 1 - np.argmax((f < .9)[:, ::-1], 1)], 0); jm = np.zeros_like(gora); ij = ((jv[:, [0, 2]] - KD.lo[[0, 2]]) / KD.h).round().astype(int); np.maximum.at(jm, (np.clip(ij[:, 0], 0, KD.n[0] - 1), np.clip(ij[:, 1], 0, KD.n[2] - 1)), np.where(jv[:, 1] > 6, jv[:, 1] + .75, 0)); wys = np.maximum(np.maximum(gora, jm), 9.7); wys = nd.gaussian_filter(nd.grey_dilation(wys, 5), 2.2); ho = nd.map_coordinates(wys, [(gx - KD.lo[0]) / KD.h, (gz - KD.lo[2]) / KD.h], order=1, mode='nearest')
def plat(h): n0, n1 = gx.shape; v = np.c_[gx.ravel(), h.ravel(), gz.ravel()]; i = np.arange(n0 * n1).reshape(n0, n1); a, b, c, d = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(); return v, np.vstack([np.c_[a, b, c], np.c_[b, d, c]])
dodaj('opona', *plat(ho), et('opona-twarda'), 'z', 'opona', dwustronna=1); g = np.random.default_rng(4); fal = np.abs(nd.gaussian_filter(g.normal(size=gx.shape), 3.4)); fal = fal / fal.max(); dodaj('plat', *plat(ho + .5 + 1.3 * (1 - np.clip(fal * 3.4, 0, 1)) ** 2 * 1.0), et('plat-skroniowy'), 'z', 'mozg', dwustronna=1)

# ————— błędnik: przedsionek od środka, kanały i ślimak od zewnątrz —————
KB = Kratka((-14.2, -1.2, -12.6), (2.2, 14, 4.6), .11); fv = KB.gladko(KB.bryla(*M['Scala_Vestibuli']), .1); ft = KB.gladko(KB.bryla(*M['Scala_Tympani']), .1)
PRZ = [(-4.55, 7.2, -1.75), (-4.2, 8.5, -.8), (-4.4, 10, 0), (-5.4, 11.4, .1), (-6.8, 12.3, -.4), (-8.4, 12.2, -1.5), (-9.6, 11, -2.5), (-10.2, 9.4, -3), (-10.2, 7.7, -2.9), (-9.9, 6.8, -2.9)]; WSP = [(-9.8, 6.6, -2.9), (-8.8, 5.6, -3.2), (-8.1, 5.0, -3.1)]; TYL = [(-10.3, 6.9, -2.6), (-11.3, 7.1, -1.4), (-12.2, 6.9, .1), (-12.6, 5.9, 1.9), (-12.4, 4.3, 2.6), (-12, 2.4, 2.2), (-11.3, 1.2, .8), (-10.3, 1.2, -.7), (-9.2, 1.2, -2.1), (-8.7, 1.6, -2.8), (-8.4, 2.2, -3.4)]; BOC = [(-4.4, 6.2, -1.2), (-4.35, 6.3, .3), (-4.7, 6, 1.8), (-5.2, 5.7, 2.4), (-6.1, 5.3, 2.8), (-6.9, 5, 2.8), (-7.7, 4.8, 2.5), (-8.2, 4.9, 1.8), (-8.5, 4.7, .2), (-8.4, 4.7, -.7), (-8.2, 4.6, -1.5)]
# rzeźba ściany przyśrodkowej: patrzymy od okienka przedsionka w głąb
d = np.array([-.45, .3, -.84]); d /= np.linalg.norm(d); px_ = np.cross(d, [0, 1, 0]); px_ /= np.linalg.norm(px_); gy = np.cross(px_, d); surv = trimesh.Trimesh(*KB.siatka(fv), process=False)
def dno(a, b):                                                                                # punkt ściany przyśrodkowej widziany w (a mm w przód, b mm w górę) od środka przedsionka
    o = np.array([-6., 3.4, -3.2]) + px_ * a + gy * b; h_ = surv.ray.intersects_location([o], [d], multiple_hits=False)[0]; return h_[0] if len(h_) else o + d * 1.5
KU, EL, GR0, GR1, SLM, WOD = dno(1.55, .15), dno(-.25, 1.35), dno(-.35, .05), dno(1.75, 1.75), dno(.25, -.95), dno(-1.5, .75); PIRP = dno(2.0, 2.15)
fv = smin(fv, KB.kula(KU - d * .85, 1.45), .3); fv = smin(fv, KB.elipsoida(EL - d * .75, (1.75, 1.35, 1.25), os=np.array([px_ * .82 + gy * .57, gy * .82 - px_ * .57, d])), .3); fv = smin(fv, KB.kula(SLM - d * .2, .62), .25)
gr = [GR0 + (0, 0, 0), dno(.45, .85), dno(1.05, 1.35), GR1, PIRP]; fv = smax(fv, -KB.rura(gladka(np.array(gr) + d * .12, 14), [.2] * 9 + [.24, .28, .34, .4, .42]), .22); fv = smin(fv, KB.rura([WOD - d * .2, WOD + d * .5], [.2, .16]), .1)
v, t = KB.siatka(fv + .015 * KB.szum(.8, 21)); v, t = upr(v, t, 21000); surv = trimesh.Trimesh(v, t, process=False); KU, EL, SLM, WOD, PIRP = dno(1.55, .15), dno(-.25, 1.35), dno(.25, -.95), dno(-1.5, .75), dno(2.0, 2.15); p = v;          # te same miejsca, już na wyrzeźbionej ścianie
x, y, z_ = p.T; nv = normalne(v, t); dl = {n: odl_lam(p, L) for n, L in (('przedni', PRZ), ('wspolna', WSP), ('tylny', TYL), ('boczny', BOC))}; naj = np.array([dl[n][0] for n in dl]); kto = np.array(list(dl))[naj.argmin(0)]; dn = naj.min(0); rdz = np.linalg.norm((p - (-5.8, 4.4, -3.0)) / (2.5, 2.5, 2.2), axis=1); sls = (x > -3.7) & (z_ < -3.6) & (y < 8.1); sls |= odl_lam(p, [(-3.6, 2.35, -4.3), (-3.1, 1.8, -4.8), (-2.7, 1.2, -5.8)])[0] < .95
L = np.zeros(len(p), int); wolne = np.ones(len(p), bool); pp_ = 'przedsionek'; bk = 'banki-kostne'; kk = 'kanaly-polkoliste-kostne'; bko = 'blednik-kostny'; kula = lambda c, k: np.linalg.norm(p - c, axis=1) < k
# oś ślimaka, wrzecionko, blaszka spiralna
S_ = np.vstack([V['Scala_Vestibuli'][(V['Scala_Vestibuli'][:, 0] > -2.6) & (V['Scala_Vestibuli'][:, 2] < -5.2)], V['Scala_Tympani'][V['Scala_Tympani'][:, 0] > -2.6]]); csl = S_.mean(0); osl = np.linalg.svd(S_ - csl, full_matrices=False)[2][2]; osl *= np.sign(osl[0]); ax = (S_ - csl) @ osl; log('oś ślimaka', osl.round(2), 'środek', csl.round(2), 'zakres', ax.min().round(2), ax.max().round(2)); szc = csl + osl * (ax.max() - .35)
nad = S_[ax > ax.max() - 1.1]; szc = nad.mean(0) + osl * .15; pod_ = S_[ax < ax.min() + 1.6]; bas = pod_.mean(0) - osl * .5; osl = szc - bas; osl /= np.linalg.norm(osl);
wzo = (p - bas) @ osl; daj(sls & (np.linalg.norm(p - szc, axis=1) < .95), 'szpara-osklepka', 'osklepek-slimaka', 'slimak'); daj(sls & (wzo > (szc - bas) @ osl - 1.35), 'osklepek-slimaka', 'schody-przedsionka', 'slimak')
daj(kula(WOD, .42), 'otwor-wewnetrzny-wodociagu-przedsionka', 'wodociag-przedsionka', 'zachylek-eliptyczny', pp_); qs = (p - PODST) @ z0.T; daj((np.hypot(qs[:, 0] / (pol[0] + .12), qs[:, 1] / (pol[1] + .12)) < 1) & (np.abs(qs[:, 2]) < 1.3) & ~sls, 'okienko-przedsionka', 'podstawa-strzemiaczka', 'sciana-boczna-przedsionka', pp_)
daj(kula(np.array((-4.05, 2.75, -4.1)), 1.0), 'otwor-przedsionkowy-slimaka', 'schody-przedsionka', pp_); daj(sls, 'schody-przedsionka', 'kanal-spiralny-slimaka', 'slimak', bko)
s = dl['przedni'][1]; daj((kto == 'przedni') & (rdz > 1.02) & (s < .17) & (dn < 1.25), 'banka-kostna-przednia', bk, 'odnoga-bankowa-kanalu-polkolistego', 'kanal-polkolisty-przedni', kk); s = dl['tylny'][1]; daj((kto == 'tylny') & (rdz > 1.0) & (s > .87) & (dn < 1.25), 'banka-kostna-tylna', bk, 'odnoga-bankowa-kanalu-polkolistego', 'kanal-polkolisty-tylny', kk); s = dl['boczny'][1]; daj((kto == 'boczny') & (rdz > 1.0) & (s < .2) & (dn < 1.25), 'banka-kostna-boczna', bk, 'odnoga-bankowa-kanalu-polkolistego', 'kanal-polkolisty-boczny', kk); daj((kto == 'boczny') & (rdz > 1.08) & (s > .72) & (dn < 1.0), 'odnoga-pojedyncza-kanalu-polkolistego', 'kanal-polkolisty-boczny', kk); daj((kto == 'wspolna') & (rdz > .98) & (dn < 1.05), 'odnoga-wspolna-kanalow-polkolistych', 'odnoga-pojedyncza-kanalu-polkolistego', kk)
for n in ('przedni', 'tylny', 'boczny'): daj((kto == n) & (rdz > 1.0) & (dn < 1.3), f'kanal-polkolisty-{n}', kk, bko)
pm = 'sciana-przysrodkowa-przedsionka'; dg, sg = odl_lam(p, gladka(gr, 14)); daj(kula(PIRP, .55), 'piramida-przedsionka', 'grzebien-przedsionka', pp_); daj(dg < .36, 'grzebien-przedsionka', pm, pp_); PG, PS, PD = dno(-.05, 2.15), KU, dno(-1.85, -.35); ps = 'plamki-sitkowate'; daj(kula(PG, .52), 'plamka-sitkowata-gorna', ps, 'zachylek-eliptyczny', pp_); daj(kula(PS, .6), 'plamka-sitkowata-srodkowa', ps, 'zachylek-kulisty', pp_); daj(kula(PD, .42), 'plamka-sitkowata-dolna', ps, 'zachylek-eliptyczny', pp_)
wg = nv @ d; daj(kula(SLM, .72) & (wg > .1), 'zachylek-slimakowy', pm, pp_); daj(kula(KU, 1.45) & (wg > -.2), 'zachylek-kulisty', pm, pp_); daj(kula(EL, 1.85) & (wg > -.1), 'zachylek-eliptyczny', pm, pp_); daj(wg > .15, pm, pp_, bko); daj(wolne, 'sciana-boczna-przedsionka', pp_, bko)
dodaj('blednik', v, t, L, 'v', 'blednik', sciana=1); PRZEDS = dict(KU=KU, EL=EL, PG=PG, PS=PS, PD=PD, WOD=WOD, SLM=SLM, PIRP=PIRP, GR=gr[2], PODST=PODST)
v, t = upr(*KB.siatka(ft), 7000); p = v; hh = (p - bas) @ osl; dodaj('schody-bebenka', v, t, np.where(hh < 1.35, et('podstawa-slimaka', 'zakret-podstawny-slimaka', 'schody-bebenka', 'slimak'), np.where(hh < 2.3, et('zakret-podstawny-slimaka', 'schody-bebenka', 'kanal-spiralny-slimaka', 'slimak'), et('schody-bebenka', 'kanal-spiralny-slimaka', 'slimak'))), 'l', 'bebenek')
# wrzecionko, blaszka spiralna
wrz = KB.rura([bas, bas * .45 + szc * .55, szc], [1.75, .95, .28]); wrz = smax(wrz, -(np.minimum(fv, ft) - .1), .1); l, n = nd.label(wrz < 0); g_ = np.bincount(l.ravel()); g_[0] = 0; wrz = np.where((l == g_.argmax()) | (wrz >= 0), wrz, .1); v, t = upr(*KB.siatka(wrz), 2600); dodaj('wrzecionko', v, t, et('wrzecionko', 'slimak'), 'l', 'kosc')
bs = smax(np.maximum(fv, ft) - .17, KB.gladko(-np.minimum(fv, ft), .05) - .02, .05); bs = np.where(KB.X > -4.4, bs, 1.); dos = np.sqrt(np.maximum(0, (KB.X - bas[0]) ** 2 + (KB.Y - bas[1]) ** 2 + (KB.Z - bas[2]) ** 2 - ((KB.X - bas[0]) * osl[0] + (KB.Y - bas[1]) * osl[1] + (KB.Z - bas[2]) * osl[2]) ** 2)); v, t = KB.siatka(KB.gladko(np.maximum(fv, ft), .16) - .20); v, t = upr(v, t, 5200); q = v - bas; pr_ = np.linalg.norm(q - np.outer(q @ osl, osl), axis=1); hh = q @ osl; kr = np.array([np.percentile(pr_[np.abs(hh - h_) < .5], 45) if (np.abs(hh - h_) < .5).sum() > 5 else 2 for h_ in hh]); dodaj('blaszka', v, t, np.where(pr_ < kr, et('blaszka-spiralna-kostna', 'slimak'), et('przewod-slimakowy', 'sciana-bebenkowa-przewodu-slimakowego')), 'l', 'kosc')
v, t = upr(M['Cochleo_Vestibular_Nerve'][0], M['Cochleo_Vestibular_Nerve'][1], 3000); dodaj('n-VIII', v, t, et('nerw-przedsionkowo-slimakowy', 'przewod-sluchowy-wewnetrzny'), 'l', 'nerw'); dodaj('wodociag', *rurka([WOD, WOD + (-.8, .5, -1.4), (-9.2, 4.6, -7.4), (-11.3, 4.2, -9.6)], [.13, .12, .13, .3], 7, 20), et('wodociag-przedsionka', 'otwor-zewnetrzny-wodociagu-przedsionka'), 'l', 'cienka'); kst = trimesh.Trimesh(*KB.siatka(ft), process=False).nearest.on_surface([(-4.2, .5, -4.9)])[0][0]; dodaj('kanalik-slimaka', *rurka([kst, (-5.0, -.6, -6.4), (-5.8, -2.0, -8.6)], [.12, .1, .28], 7, 14), et('kanalik-slimaka', 'otwor-zewnetrzny-kanalika-slimaka'), 'l', 'cienka')
# ————— bryły zamknięte dla zwykłych okolic atlasu (o-ucho, o-blednik, o-kosc-skroniowa): osobna bryła na strukturę —————
BR = {c['n']: (c['v'], c['t']) for c in CZ if not c.get('sciana') and c['n'] not in ('blona', 'opona', 'plat', 'splot', 'blona-strz')}
BR = {{'n-twarzowy': 'nerw-twarzowy', 'n-VIII': 'nerw-przedsionkowo-slimakowy', 'tetnica': 'tetnica-szyjna-wewnetrzna', 'opuszka': 'opuszka-gorna-zyly-szyjnej-wewnetrznej', 'zatoka': 'zatoka-esowata', 'struna': 'struna-bebenkowa', 'napinacz': 'miesien-napinacz-blony-bebenkowej', 'strzemiaczkowy': 'miesien-strzemiaczkowy', 'wm-gorne': 'wiezadlo-gorne-mloteczka', 'wm-przednie': 'wiezadlo-przednie-mloteczka', 'wm-boczne': 'wiezadlo-boczne-mloteczka', 'wk-gorne': 'wiezadlo-gorne-kowadelka', 'wk-tylne': 'wiezadlo-tylne-kowadelka', 'wiez-anulare': 'wiezadlo-pierscieniowate-strzemiaczka', 'blona-wtorna': 'blona-bebenkowa-wtorna', 'pierscien': 'pierscien-wloknisto-chrzastkowy', 'wodociag': 'wodociag-przedsionka', 'blaszka': 'blaszka-spiralna-kostna', 'wyrostek-przedni': 'wyrostek-przedni-mloteczka', 'n-skalisty-mn': 'nerw-skalisty-mniejszy', 'n-bebenkowy': 'nerw-bebenkowy', 'n-strzemiaczkowy': 'nerw-strzemiaczkowy'}.get(k, k): v for k, v in BR.items()}
g_ = np.linspace(0, 1.07, 22); gw, gk = len(R_), nk; dol_ = bv + N * .12; BR['blona-bebenkowa'] = (np.vstack([bv, dol_]), np.vstack([bt, bt[:, ::-1] + len(bv), *[[[a, b, a + len(bv)], [b, b + len(bv), a + len(bv)]] for a, b in [(1 + (nr - 1) * nk + j, 1 + (nr - 1) * nk + (j + 1) % nk) for j in range(nk)]]]))
m_ = trimesh.Trimesh(*K.siatka(K.gladko(np.pad(J[1:-1, 1:-1, 1:-1], 1, constant_values=.5), .1)), process=True); m_ = max(m_.split(only_watertight=False), key=lambda q: len(q.faces)); BR['jama-bebenkowa'] = upr(np.asarray(m_.vertices), np.asarray(m_.faces), 14000); BR.pop('nerw-przedsionkowo-slimakowy'); v, t = KZ.siatka(smax(C_, KZ.Z - 25.2, .2)); BR['przewod-sluchowy-zewnetrzny'] = upr(v, t, 5000)
gp = np.argwhere(fv < .5) * KB.h + KB.lo; ko = np.array([odl_lam(gp, L_)[0] for L_ in (PRZ, WSP, TYL, BOC)]); rd = np.linalg.norm((gp - (-5.8, 4.4, -3.0)) / (2.5, 2.5, 2.2), axis=1); sl_ = (gp[:, 0] > -3.7) & (gp[:, 2] < -3.6) & (gp[:, 1] < 8.1) | (odl_lam(gp, [(-3.6, 2.35, -4.3), (-3.1, 1.8, -4.8), (-2.7, 1.2, -5.8)])[0] < .95); num = np.where(sl_, 5, np.where((rd < 1.02) | (ko.min(0) > 1.4), 0, ko.argmin(0) + 1)); ij = tuple(np.argwhere(fv < .5).T)
for k_, n_ in enumerate(('przedsionek', 'kanal-polkolisty-przedni', 'odnoga-wspolna-kanalow-polkolistych', 'kanal-polkolisty-tylny', 'kanal-polkolisty-boczny', 'schody-przedsionka')):
    m_ = np.zeros(fv.shape, np.float32); m_[tuple(a[num == k_] for a in ij)] = 1; f = np.maximum(fv, (.5 - nd.gaussian_filter(m_, .9)) * .3); l, n = nd.label(f < 0); g_ = np.bincount(l.ravel()); g_[0] = 0; f = np.where((l == g_.argmax()) | (f >= 0), f, .05); BR[n_] = upr(*KB.siatka(f), 2600)
np.savez_compressed(ROB + '/bryly.npz', **{f'{k}|{s}': x for k, q in BR.items() for s, x in zip('vt', q)}); log('bryły dla okolic', len(BR))
# ————— zapis —————
D = dict(etykiety=ETYK, czesci=[{k: v for k, v in c.items() if k not in ('v', 't', 'lab')} | dict(nv=len(c['v']), nt=len(c['t'])) for c in CZ], punkty={k: np.round(v, 2).tolist() for k, v in dict(PRZEDS, SZC=szc, BAS=bas, OSL=osl, KP=KP, KT=KT, WBM=WBM, RIMC=przy(*SR, 0), PEP=przy(*PEP, float(mapa(HM, PEP[0], PEP[1]))), PRZ=PRZ[4], TYL=TYL[4], BOC=BOC[4], WSP=WSP[0], CZOP=PIEN[30]).items()})
json.dump(D, open(ROB + '/model.json', 'w'), ensure_ascii=False); np.savez_compressed(ROB + '/model.npz', **{f"{k}{i}": c[n] for i, c in enumerate(CZ) for k, n in (('v', 'v'), ('t', 't'), ('l', 'lab'))}); log('trójkąty razem', sum(len(c['t']) for c in CZ), 'etykiet', len(ETYK))
