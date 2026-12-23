"""Rury regionu klatka: tchawica, oskrzela (osie z siatek bazy), naczynia z gotowych tetnice/klatka.json i zyly/klatka.json, naczynia segmentowe.
rury() -> lista {id, s, cz, od:(id,cz)|None, P, r, dodatki}"""
import os, sys, json, pickle, numpy as np
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1'); T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib')
from tetnice import os_z_siatki, gladz
from baza import *
C = T3+'/cache/odd_kl_'
def dl(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def rzut(p, Q):
    """najbliższy punkt łamanej Q: (odległość, ułamek długości, punkt)"""
    A, B = Q[:-1], Q[1:]; u = np.clip(((p-A)*(B-A)).sum(1)/np.maximum(((B-A)**2).sum(1), 1e-9), 0, 1); X = A+(B-A)*u[:, None]; D = np.linalg.norm(X-p, axis=1); j = int(D.argmin()); l = dl(Q); return float(D[j]), float((l[j]+u[j]*(l[j+1]-l[j]))/l[-1]), X[j]
def tnij(P, r, a, b):
    l = dl(P); s = np.r_[a*l[-1], l[(l > a*l[-1]+1e-6) & (l < b*l[-1]-1e-6)], b*l[-1]]; return np.stack([np.interp(s, l, P[:, k]) for k in range(3)], 1), np.interp(s, l, r)
SEG = {'o-os1-p': 'Right apical', 'o-os2-p': 'Right posterior', 'o-os3-p': 'Right anterior', 'o-os4-p': 'Lateral', 'o-os5-p': 'Medial', 'o-os6-p': 'Right superior', 'o-os7-p': 'Right medial basal', 'o-os8-p': 'Right anterior basal', 'o-os9-p': 'Right lateral basal', 'o-os10-p': 'Right posterior basal',
       'o-os1-l': 'Left apical', 'o-os2-l': 'Left posterior', 'o-os3-l': 'Left anterior', 'o-os4-l': 'Superior lingular', 'o-os5-l': 'Inferior lingular', 'o-os6-l': 'Left superior', 'o-os7-l': 'Left medial basal', 'o-os8-l': 'Left anterior basal', 'o-os9-l': 'Left lateral basal', 'o-os10-l': 'Left posterior basal'}
def drzewa():
    """osie drzew segmentowych: id -> [{os,r,od}] (składowe siatki osobno, wszystkie gałęzie)"""
    f = C+'drzewa.pkl'
    if os.path.exists(f): return pickle.load(open(f, 'rb'))
    W = {}
    for i, n in SEG.items():
        G = []
        for x in sorted(pliki(f're:^{n} (segmental )?bronchial tree$'), key=lambda x: -PLIKI[x][2]):
            try: g = os_z_siatki(x, krok=2.2, min_gal=7.)
            except Exception as e: print(i, x, e); continue
            q = len(G); G += [dict(os=a['os'], r=a['r'], od=None if a['od'] is None else a['od'][0]+q, plik=x) for a in g]
        W[i] = G; print(i, n, len(G), [round(float(dl(g['os'])[-1])) for g in G][:12])
    for n in ('Trachea', 'Right main bronchus proper', 'Left main bronchus'): W[n] = os_z_siatki(n, start=(0, -95, 1395) if n == 'Trachea' else (0, -80, 1290), krok=2.5)
    pickle.dump(W, open(f, 'wb')); return W

class Rury:
    def __init__(s): s.L = []
    def dodaj(s, id, st, P, r, od=None, cz=0, dociagnij=True, **k):
        """od = (id, str, cz) rodzica; pierwszy punkt dociągany do osi rodzica"""
        P = np.array(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r).astype(float)); o = None
        if od:
            nr = next(i for i, c in enumerate(s.L) if (c['i'], c['s'], c['cz']) == tuple(od)); d, u, x = rzut(P[0], s.L[nr]['P']); o = [nr, round(u, 4)]
            if dociagnij and d > .05: l = dl(P); w = np.clip(1-l/max(7., 3.5*d), 0, 1)**2; P = P+(x-P[0])*w[:, None]
        s.L.append(dict(i=id, s=st, cz=cz, od=o, P=P, r=r, k=k)); return P
    def json(s):
        W = []
        for c in s.L: W.append(dict(i=c['i'], s=c['s'], **({'cz': c['cz']} if c['cz'] else {}), **({'od': c['od']} if c['od'] else {'od': False} if c['k'].get('kol') or c.get('wolny') else {}), dl=round(float(dl(c['P'])[-1]), 1), **c['k'], os=[int(round(x*20)) for x in c['P'].ravel()], r=[max(1, int(round(x*50))) for x in c['r']]))
        return W
def _odc(P, r, a, b, krok=2.5):
    P, r = tnij(np.array(P, float), np.array(r, float), a, b); n = max(3, int(dl(P)[-1]/krok)+1); l = dl(P); q = np.linspace(0, l[-1], n); return gladz(np.stack([np.interp(q, l, P[:, k]) for k in range(3)], 1), np.interp(q, l, r), 1.)
def oskrzela(R):
    W = drzewa(); T = W['Trachea'][0]; B = np.array([0., -83., 1289.]); P, r = T['os'], T['r']; m = P[:, 2] > 1296; P = np.vstack([[0, -101, 1396.5], P[m][2:], B]); P = krzywa(gladz(rowno(P, 3.), None, 6.), 3.); r = np.interp(P[:, 2], [1289, 1300, 1330, 1370, 1396], [9.6, 9.4, 9.0, 8.8, 8.6]); R.dodaj('o-tchawica', 'S', P, r, p=1, widok=[0, 5])
    tch = ('o-tchawica', 'S', 0)
    p0 = W['Right main bronchus proper']; g = p0[0]; G = np.vstack([B, [-2.2, -83, 1286.2], [-6.5, -82.7, 1283.4], [-12, -82, 1280], g['os'][g['os'][:, 0] < -17]]); G = krzywa(gladz(G, None, 1.), 2.); rr = np.interp(dl(G)/dl(G)[-1], [0, .07, .3, .42, .6, 1], [5.4, 7.0, 6.6, 5.7, 5.2, 4.3])
    a = rzut(p0[2]['os'][0], G)[1]; Q, r = _odc(G, rr, 0, a); R.dodaj('o-oskrzele-glowne-prawe', 'P', Q, r, od=tch, p=1, widok=[0, 5]); og = ('o-oskrzele-glowne-prawe', 'P', 0)
    Q, r = _odc(G, rr, a, 1); R.dodaj('o-op-dolne-prawe', 'P', Q, r, od=og, p=2, widok=[-60, 5])
    x = p0[2]; R.dodaj('o-op-gorne-prawe', 'P', *_odc(x['os'], np.linspace(4.6, 3.9, len(x['os'])), 0, 1, 2.), od=og, p=2, widok=[-40, 10])
    x = p0[1]; R.dodaj('o-op-srodkowe', 'P', *_odc(x['os'], np.linspace(3.9, 3.4, len(x['os'])), 0, 1, 2.), od=('o-op-dolne-prawe', 'P', 0), p=2, widok=[-30, 5])
    p0 = W['Left main bronchus']; g = p0[0]; G = np.vstack([B, [2.2, -83, 1286.2], [6.5, -82.6, 1283.6], [12, -81.5, 1281], g['os'][g['os'][:, 0] > 17]]); G = krzywa(gladz(G, None, 1.), 2.); u = rzut(p0[1]['os'][0], G)[1]; L = dl(G)[-1]; rr = np.interp(dl(G)/L, [0, .07, u*.6, u, u+.12, 1], [5.2, 6.3, 5.8, 5.3, 4.5, 3.7])
    Q, r = _odc(G, rr, 0, u); R.dodaj('o-oskrzele-glowne-lewe', 'L', Q, r, od=tch, p=1, widok=[0, 5]); og = ('o-oskrzele-glowne-lewe', 'L', 0)
    b, c = u+(1-u)*.38, u+(1-u)*.72
    R.dodaj('o-op-gorne-lewe', 'L', *_odc(G, rr, u, b, 1.6), od=og, p=2, widok=[50, 10]); R.dodaj('o-galaz-gorna-l', 'L', *_odc(G, rr, b, c, 1.4), od=('o-op-gorne-lewe', 'L', 0), p=2, widok=[50, 10]); R.dodaj('o-galaz-wstepujaca-l', 'L', *_odc(G, rr, c, 1, 1.4), od=('o-galaz-gorna-l', 'L', 0), p=3, widok=[50, 10])
    x = p0[1]; R.dodaj('o-op-dolne-lewe', 'L', *_odc(x['os'], np.interp(np.linspace(0, 1, len(x['os'])), [0, .3, 1], [4.9, 4.6, 3.8]), 0, 1, 2.), od=og, p=2, widok=[60, 5])
    # drzewa segmentowe: droga główna od rodzica na obwód, reszta gałęzi jako dalsze cz
    ROD = {**{f'o-os{k}-p': 'o-op-gorne-prawe' for k in (1, 2, 3)}, 'o-os4-p': 'o-op-srodkowe', 'o-os5-p': 'o-op-srodkowe', **{f'o-os{k}-p': 'o-op-dolne-prawe' for k in (6, 7, 8, 9, 10)}, 'o-os1-l': 'o-galaz-wstepujaca-l', 'o-os2-l': 'o-galaz-wstepujaca-l', 'o-os3-l': 'o-galaz-gorna-l', 'o-os4-l': 'o-galaz-dolna-l', 'o-os5-l': 'o-galaz-dolna-l', **{f'o-os{k}-l': 'o-op-dolne-lewe' for k in (6, 7, 8, 9, 10)}}
    DR = {i: [dict(g) for g in W[i]] for i in SEG}
    # lewa 7/8: w bazie „medial basal” jest wspólnym pniem idącym do przodu i w bok (= podstawowe przednie, 8); przyśrodkowe (7) oddziela się od niego po 1–1,5 cm (s. 105) – dorysowane
    DR['o-os8-l'] = [dict(g) for g in W['o-os7-l']]+[dict(g, od=None) for g in W['o-os8-l']]; DR['o-os7-l'] = []
    KOL = ['o-os5-l']+[i for i in SEG if i != 'o-os5-l']
    for i in KOL:
        st = 'P' if i.endswith('-p') else 'L'; G = DR[i]
        if not G: continue
        if i == 'o-os5-l':     # gałąź dolna (języczkowa) = początek drogi oskrzela języczka dolnego do odejścia górnego
            g = G[0]; q = R.L[next(j for j, c in enumerate(R.L) if c['i'] == 'o-op-gorne-lewe')]['P'][-1]; P, r = g['os'], g['r']; k = int(np.argmin(np.linalg.norm(P-q, axis=1))); P, r = P[k:], r[k:]; P = np.vstack([q, P[1:]]); r = np.interp(np.linspace(0, 1, len(P)), [0, .15, 1], [3.6, 3.2, 1.5]); w = rzut(np.array([75, -91, 1253.]), P)[1]
            R.dodaj('o-galaz-dolna-l', 'L', *_odc(P, r, 0, w, 1.8), od=('o-op-gorne-lewe', 'L', 0), p=2, widok=[50, 5]); R.dodaj(i, 'L', *_odc(P, r, w, 1), od=('o-galaz-dolna-l', 'L', 0), p=2, widok=[50, 5]); gl = P
        else:
            Q = next(c for c in R.L if c['i'] == ROD[i]); g = G[0]; P, r = g['os'], g['r']
            if rzut(P[-1], Q['P'])[0] < rzut(P[0], Q['P'])[0]: P, r = P[::-1], r[::-1]
            d = np.array([rzut(p, Q['P'])[0] for p in P]); m = np.where(d < max(3.2, Q['r'].mean()*.9))[0]; k = int(m.max()) if len(m) else 0; k = min(k, len(P)-4); P, r = P[k:], np.clip(r[k:], .9, 3.1); r = np.minimum(r, np.linspace(3.0, 1.5, len(r))); R.dodaj(i, st, *_odc(P, r, 0, 1), od=(ROD[i], st, 0), p=2, widok=[-50 if st == 'P' else 50, 5]); gl = P
        cz = 0; jest = [(0, R.L[-1]['P'])]
        for g in sorted(G[1:], key=lambda g: -dl(g['os'])[-1]):
            P, r = g['os'], np.clip(g['r'], .5, 2.); D = [(rzut(P[e], q)[0], c, e) for c, q in jest for e in (0, -1)]; d, c, e = min(D)
            if d > 14 or dl(P)[-1] < 9: continue
            if e == -1: P, r = P[::-1], r[::-1]
            cz += 1; R.dodaj(i, st, *_odc(P, np.linspace(min(r.max(), 1.5), .7, len(P)), 0, 1), od=(i, st, c), cz=cz, p=3); jest.append((cz, R.L[-1]['P']))
    a = next(c for c in R.L if c['i'] == 'o-os8-l')['P']; u = min(.95, 13/dl(a)[-1]); q = tnij(a, np.ones(len(a)), 0, u)[0][-1]
    R.dodaj('o-os7-l', 'L', krzywa([q, q+[-3, -6, -8], (66, -100, 1190), (58, -112, 1172), (52, -116, 1156)], 2.5), [2.0, 1.1], od=('o-os8-l', 'L', 0), p=2, widok=[50, 5])
    # prawe 7 i 8: baza kończy je wysoko – gałęzie końcowe do podstawy płata dolnego
    R.dodaj('o-os7-p', 'P', krzywa([R.L[next(j for j, c in enumerate(R.L) if c['i'] == 'o-os7-p')]['P'][4], (-31, -88, 1212), (-29, -90, 1198), (-28, -92, 1186)], 2.5), [1.5, .8], od=('o-os7-p', 'P', 0), cz=9, p=3)
    j = next(c for c in R.L if c['i'] == 'o-os8-p')['P']; R.dodaj('o-os8-p', 'P', krzywa([j[len(j)//4], (-66, -84, 1212), (-78, -95, 1200), (-88, -103, 1190)], 2.5), [2.2, .9], od=('o-os8-p', 'P', 0), cz=9, p=2)
def os_(R, id, cz=0): c = next(c for c in R.L if c['i'] == id and c['cz'] == cz); return c['P'], c['r']
if __name__ == '__main__':
    R = Rury(); oskrzela(R)
    for c in R.L: print(c['i'], c['cz'], c['s'], None if c['od'] is None else (R.L[c['od'][0]]['i'], R.L[c['od'][0]]['cz'], c['od'][1]), c['P'][0].round(), c['P'][-1].round(), 'dl', round(dl(c['P'])[-1]), 'r', c['r'][0].round(1), c['r'][-1].round(1))
