"""Wspólne pnie regionów miednica i kd: jedna gładka krzywa ż. biodrowa wspólna lewa → zewnętrzna → udowa → podkolanowa, cięta w punktach styku; ż. biodrowa wspólna prawa i wewnętrzna. pnie() → {nazwa: (oś, promienie)}; wynik w cache/mk_pnie.json"""
from mk_nar_z import *
VCI = np.array([-19.5, -106.8, 936.]); ZL = np.array([31., -75., 893.]); PACHW = 829.          # początek ż. głównej dolnej; zlanie żż. biodrowych; więzadło pachwinowe
KN = [(829, (-1, .3, 0)), (800, (-1, .4, 0)), (770, (-1, .55, 0)), (700, (-.85, 1, 0)), (600, (-.35, 1, 0)), (540, (.1, 1, 0)), (479, (.45, 1, 0)), (440, (.35, 1, 0)), (390, (0, 1, 0)), (345, (-.35, 1, 0)), (318, (-.5, 1, 0))]
def pnie(licz=False):
    f = T3+'/cache/mk_pnie.json'
    if not licz and os.path.exists(f): return {k: (np.array(a), np.array(b)) for k, (a, b) in json.load(open(f)).items()}
    T = np.vstack([tet('t-udowa')[0], tet('t-podkolanowa')[0][1:]]); tr = np.r_[tet('t-udowa')[1], tet('t-podkolanowa')[1][1:]]; m = T[:, 2] > 317; T, tr = T[m], tr[m]; zz = np.array([a for a, _ in KN])[::-1]; NN = np.array([jedn(b) for _, b in KN])[::-1]
    N = np.stack([np.interp(T[:, 2], zz, NN[:, k]) for k in range(3)], 1); t = np.gradient(T, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; N -= t*(N*t).sum(1)[:, None]; N /= np.linalg.norm(N, axis=1)[:, None]; rv = np.interp(T[:, 2], [317, 390, 479, 600, 760, 829], [4., 4., 4.2, 4.5, 4.9, 5.]); V = T+N*(tr+rv+.35)[:, None]
    W = np.vstack([VCI, (-8, -107.2, 932.5), (4, -102, 924), (14, -92.5, 914), (22, -83.5, 904), ZL, (39.5, -75, 888), (44.5, -73.5, 878.5), (47, -75.5, 866), (48, -82, 851), (48, -93, 839), V]); W = krzywa(W, 1.5)
    l = luk(W); z0 = l[np.linalg.norm(W-ZL, axis=1).argmin()]; r = np.interp(W[:, 2], [317, 390, 479, 600, 760, 829], [4., 4., 4.2, 4.5, 5., 5.1]); r = np.where(l < z0, np.interp(l, [0, 12, z0-8, z0], [6.8, 6.6, 6.4, 5.6]), np.where(W[:, 2] > 829, 5.15, r))
    for _ in range(3): W = uloz(W, rr(r, len(W)), KUD, .5, .3, n=30, st0=10, g=.9, krok=1.5, zyly=False); W = gladz(W, None, 1.5)
    W = gladz(W, None, 4.); W = uloz(W, rr(r, len(W)), KUD, .4, .25, n=6, st0=10, g=.9, krok=1.5, zyly=False); W = gladz(W, None, 2.5); r = rr(r, len(W)); i0 = int(np.linalg.norm(W-ZL, axis=1).argmin()); i1 = int(abs(W[:, 2]-PACHW).argmin()); i2 = int(abs(W[:, 2]-479).argmin()); O = {}
    O['bw'], O['bz'], O['ud'], O['pk'] = [(W[a:b+1], r[a:b+1]) for a, b in ((0, i0), (i0, i1), (i1, i2), (i2, len(W)-1))]; zl = W[i0]
    Q = krzywa(np.array([VCI, (-24.5, -100.5, 926.5), (-28.5, -92, 915.5), (-31, -83, 904.5), zl*[-1, 1, 1]]), 1.5); rq = np.interp(np.linspace(0, 1, len(Q)), [0, .15, .85, 1], [6.8, 6.6, 6.4, 5.6]); Q = uloz(Q, rq, None, .5, .3, n=30, st0=8, st1=2, g=.9, krok=1.5, zyly=False); O['bwp'] = (Q, rr(rq, len(Q)))
    Q = krzywa(np.array([zl, (27.5, -68, 884.5), (29, -58.5, 871), (32.5, -51.5, 859), (36.5, -45.5, 847)]), 1.5); rq = np.linspace(4.9, 3.9, len(Q)); Q = uloz(Q, rq, KUD, .5, .3, n=40, st0=6, g=.9, krok=1.5, zyly=False); O['bwew'] = (gladz(Q, None, 1.5), rr(rq, len(Q)))
    for k in ('bw', 'bwp'): P, r = O[k]; d = luk(P); O[k] = (P, np.maximum(r, np.interp(d, [0, 5, 11, 20], [9.3, 8.7, 7.6, 0])))              # przy zlaniu żyły rozszerzają się lejkowato do średnicy ż. głównej dolnej (KONTROLA-Z1)
    json.dump({k: (np.round(a, 2).tolist(), np.round(b, 2).tolist()) for k, (a, b) in O.items()}, open(f, 'w')); return O
if __name__ == '__main__':
    O = pnie(True)
    for k, (P, r) in O.items():
        L = TK.query_ball_point(P, r+13); w = {}
        for i, J in enumerate(L):
            J = np.array(J, int)
            if len(J): g = TR[J]+r[i]-np.linalg.norm(P[i]-TX[J], axis=1); q = int(g.argmax()); w[TI[J[q]]] = max(w.get(TI[J[q]], (0,)), (round(float(g[q]), 1), P[i].round().tolist()))
        d = KUD.odleglosc(P) if k != 'bwp' else [9]; T = np.diff(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; print(k, len(P), 'od', P[0].round(1).tolist(), 'do', P[-1].round(1).tolist(), 'kość−r min', round(float((d-r).min()), 1), 'kąt', round(float(np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1))).max())), {a: b for a, b in w.items() if b[0] > .3}); print('   ', ' '.join('(%.0f,%.0f,%.0f)' % tuple(p) for p in P[::max(1, len(P)//12)]))
