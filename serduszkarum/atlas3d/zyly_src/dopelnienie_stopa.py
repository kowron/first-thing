"""Region „dopelnienie-stopa” (26.12): żyły skórne podeszwy z wymienianki (Bochenek t. V, s. 519, 522) – łuk żylny podeszwowy skórny, żż. podeszwowe palców, sieć żylna podeszwowa.
Najpierw podzial.py (sieć żylna grzbietowa stopy jako osobny węzeł). Uruchom: python3 zyly_src/dopelnienie_stopa.py → zyly/dopelnienie-stopa.json"""
from mk_pnie import *
from kd_nar import st, L_, W_
R = region('dopelnienie-stopa'); obce('kd'); LU, SI, SK_, SP, PP_ = 'z-luk-grzbietowy-stopy', 'z-siec-grzbietowa-stopy', 'z-luk-podeszwowy-skorny', 'z-siec-podeszwowa', 'z-podeszwowe-palcow'
def pds(w, l, gl=2.): return ks(st(w, l, -130), (0, 0, 1), -gl)                                    # punkt gl mm nad skórą podeszwy
def bok(l, z, s, gl=2.2): return ks(st(0, l, z), W_*s, gl)
# ── łuk skórny: od sieci grzbietowej (przyśrodkowo) dokoła brzegu stopy, u nasady palców na podeszwie, dokoła brzegu bocznego z powrotem na grzbiet
o = dict(S_=None, p=2); g0 = wz(SI, st(-27, 126, -33), 'L')[0]; g1 = wz(LU, st(33, 113, -45), 'L', 0)[0]
Q = np.vstack([g0, bok(137, -44, -1), bok(147, -56, -1), pds(-31, 155), pds(-21, 160), pds(-10, 161), pds(2, 159), pds(14, 154), pds(26, 146), pds(35, 138), bok(128, -62, 1), bok(120, -53, 1), g1])
LK = zyla(SK_, skorna(Q, (1.35, 1.3, 1.3, 1.2), gl=1.4, k0=True, k1=True, doj=8.), (1.35, 1.3, 1.3, 1.2), kot=(SI, g0), kon=(LU, g1, 0), cz=0, widok=[25, -80], krok=2.2, zyly=False, **o)
# ── żż. podeszwowe palców: po dwie na palec, splotowato
o = dict(S_=None, p=3); PV = {}
for c in range(1, 11):
    P, _ = tet('tt-podeszwowe-palcow', c); d = np.linalg.norm(P[:, None]-LK[None], axis=2).min(1); i = int(d[:max(3, len(P)//2)].argmin()); s = LK[np.linalg.norm(LK-P[i], axis=1).argmin()]; X = rowno(P[i:], 1.5)[5:-2]
    PV[c] = zyla(PP_, fala(skorna(np.vstack([s, X]), (.95, .8, .55), gl=.9, k0=True, krok=1.4, wyg=1.2, doj=7.), .5, 11., 60+c, (0, 0, 1)), (.95, .8, .55), kot=(SK_, s, 0), cz=c, zyly=False, luz=.15, krok=1.5, widok=[25, -80], **o)
for k, (a, b) in enumerate(((9, 1), (2, 3), (4, 5), (6, 7), (8, 10))):
    for q, u in enumerate((.45, .72, .97)):
        A, B = PV[a][int(u*(len(PV[a])-1))], None; B = PV[b][np.linalg.norm(PV[b]-A, axis=1).argmin()]; m = (A+B)/2; M_ = skora([m-[0, 0, 5]])[0][0]
        if np.linalg.norm(A-B) > 2.2: surowo(PP_, rowno(krzywa(np.array([A, [m[0], m[1], max(m[2]-1.5, M_[2]+1.5)], B]), .8), 1.3), (.55, .5), cz=20+k*4+q, od=PP_, p=4)
# ── sieć podeszwowa: drobne oczka od łuku do pięty; brzegami do żż. brzeżnych
g = np.random.default_rng(31); WE = {}; RZ = [(141, (-22, -8, 6, 19)), (124, (-26, -14, 0, 13, 26)), (106, (-20, -7, 7, 21)), (88, (-24, -12, 1, 14, 25)), (70, (-19, -5, 9, 21)), (52, (-24, -11, 3, 16)), (35, (-18, -5, 9, 20)), (18, (-10, 3, 15))]
for i, (l, ww) in enumerate(RZ):
    for j, w in enumerate(ww): WE[i, j] = pds(w+g.uniform(-1.5, 1.5), l+g.uniform(-2.5, 2.5), 2.)
naj = lambda P, p: P[np.linalg.norm(P-np.array(p), axis=1).argmin()]; KRS = []
for j in range(4): WE['a', j] = naj(LK[6:-6], WE[0, j]); KRS.append((('a', j), (0, j)))
for i in range(len(RZ)-1):
    for j in range(len(RZ[i][1])):
        D_ = sorted(range(len(RZ[i+1][1])), key=lambda q: np.linalg.norm(WE[i, j]-WE[i+1, q]))[:2]; KRS += [((i, j), (i+1, q)) for q in D_ if ((i, j), (i+1, q)) not in KRS]
BM, BL = oska(szuk('z-brzezna-przysrodkowa', cz=0)[0]), oska(szuk('z-brzezna-boczna', cz=0)[0])
for n, (k, B_, l, z, zn) in enumerate((((1, 0), BM, 116, -44, -1), ((3, 0), BM, 88, -38, -1), ((1, 4), BL, 104, -56, 1), ((3, 4), BL, 82, -50, 1))): m = bok(l, z, zn, 2.); WE['m', n] = m; WE['b', n] = naj(B_[1:-1], m); KRS += [(k, ('m', n)), (('m', n), ('b', n))]
splot(SP, WE, KRS, ('a', 1), (.85, .8, .72, .64), od=SK_, st='L', cz=1, p=3, dl_max=3, ziarno=17, wyg=.13, sk_=1.1, widok=[25, -80])
R.zapisz()
