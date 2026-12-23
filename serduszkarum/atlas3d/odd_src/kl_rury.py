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
    # rozdwojenie wg siatek bazy: ostroga z = 1288 (Th4/Th5), oskrzele prawe stromo, lewe bardziej poziomo (s. 76–77, 101)
    W = drzewa(); T = W['Trachea'][0]; B = np.array([0., -84.1, 1297.]); P0_ = np.array([0., -84.7, 1300.2]); P, r = T['os'], T['r']; m = P[:, 2] > 1306; P = np.vstack([[0, -101, 1396.5], P[m][2:], B]); P = krzywa(gladz(rowno(P, 3.), None, 6.), 3.); r = np.interp(P[:, 2], [1297, 1300, 1305, 1312, 1330, 1370, 1396], [7.5, 8.3, 9.2, 9.5, 9.0, 8.8, 8.6]); R.dodaj('o-tchawica', 'S', P, r, p=1, widok=[0, 5])
    tch = ('o-tchawica', 'S', 0)
    p0 = W['Right main bronchus proper']; g = p0[0]; G = np.vstack([P0_, [-2.0, -84.1, 1295.8], [-5.4, -83.6, 1290.4], [-9.6, -83.1, 1284.8], [-14.5, -82, 1277.5], [-20.3, -80, 1269], [-24.6, -78.6, 1261], [-28.2, -78, 1253], g['os'][g['os'][:, 2] < 1246]]); G = krzywa(gladz(G, None, 1.), 2.); u1 = rzut(np.array([-17., -81.2, 1274.5]), G)[1]; rr = np.interp(dl(G)/dl(G)[-1], [0, .05, .1, u1, u1+.12, .6, 1], [6.1, 6.6, 7.2, 6.8, 5.9, 5.2, 4.3])
    Q, r = _odc(G, rr, 0, u1); R.dodaj('o-oskrzele-glowne-prawe', 'P', Q, r, od=tch, p=1, widok=[0, 5]); og = ('o-oskrzele-glowne-prawe', 'P', 0)
    Q, r = _odc(G, rr, u1, 1); R.dodaj('o-op-dolne-prawe', 'P', Q, r, od=og, p=2, widok=[-60, 5])
    R.dodaj('o-op-gorne-prawe', 'P', *_odc(krzywa([Q[0], (-22.5, -80.8, 1276.2), (-29, -81.2, 1278.2), (-37.5, -85.5, 1279)], 2.), np.linspace(4.6, 4., len(krzywa([Q[0], (-22.5, -80.8, 1276.2), (-29, -81.2, 1278.2), (-37.5, -85.5, 1279)], 2.))), 0, 1, 2.), od=og, p=2, widok=[-40, 10])
    x = p0[1]; R.dodaj('o-op-srodkowe', 'P', *_odc(x['os'], np.linspace(3.9, 3.4, len(x['os'])), 0, 1, 2.), od=('o-op-dolne-prawe', 'P', 0), p=2, widok=[-30, 5])
    p0 = W['Left main bronchus']; g = p0[0]; G = np.vstack([P0_, [2.4, -84.1, 1296], [6, -83.5, 1291], [10.6, -82.5, 1285.4], [17, -80.2, 1277.6], [24, -78, 1269.8], [31.5, -76.2, 1263], [38.5, -75.2, 1258.6], [45, -75.4, 1257.2], [51.5, -77.2, 1258.8], [57, -80, 1262.6], [61, -82.6, 1268], [63.8, -85, 1275], g['os'][g['os'][:, 2] > 1282][-5:]]); G = G[np.r_[True, np.linalg.norm(np.diff(G, axis=0), axis=1) > 1.]]; G = krzywa(gladz(G, None, .7), 2.); fu = lambda *q: rzut(np.array(q, float), G)[1]; u, b, c = fu(42.5, -75.2, 1257.6), fu(57, -80, 1262.6), fu(64.5, -86.5, 1280); rr = np.interp(dl(G)/dl(G)[-1], [0, .05, .1, u*.6, u, u+.1, 1], [6.05, 6.3, 6.4, 6.0, 5.6, 4.8, 3.7])
    Q, r = _odc(G, rr, 0, u); R.dodaj('o-oskrzele-glowne-lewe', 'L', Q, r, od=tch, p=1, widok=[0, 5]); og = ('o-oskrzele-glowne-lewe', 'L', 0)
    R.dodaj('o-op-gorne-lewe', 'L', *_odc(G, rr, u, b, 1.6), od=og, p=2, widok=[50, 10]); R.dodaj('o-galaz-gorna-l', 'L', *_odc(G, rr, b, c, 1.4), od=('o-op-gorne-lewe', 'L', 0), p=2, widok=[50, 10]); R.dodaj('o-galaz-wstepujaca-l', 'L', *_odc(G, rr, c, 1, 1.4), od=('o-galaz-gorna-l', 'L', 0), p=3, widok=[50, 10])
    x = np.vstack([Q[-1], (47.5, -74, 1253.6), (52.5, -72.4, 1248.6), (57, -70.6, 1243), (61.8, -68.6, 1236), p0[1]['os'][p0[1]['os'][:, 2] < 1231]]); x = krzywa(gladz(x, None, .7), 2.); R.dodaj('o-op-dolne-lewe', 'L', *_odc(x, np.interp(np.linspace(0, 1, len(x)), [0, .3, 1], [5.2, 4.7, 3.8]), 0, 1, 2.), od=og, p=2, widok=[60, 5])
    # drzewa segmentowe: droga główna od rodzica na obwód, reszta gałęzi jako dalsze cz
    ROD = {**{f'o-os{k}-p': 'o-op-gorne-prawe' for k in (1, 2, 3)}, 'o-os4-p': 'o-op-srodkowe', 'o-os5-p': 'o-op-srodkowe', **{f'o-os{k}-p': 'o-op-dolne-prawe' for k in (6, 7, 8, 9, 10)}, 'o-os1-l': 'o-galaz-wstepujaca-l', 'o-os2-l': 'o-galaz-wstepujaca-l', 'o-os3-l': 'o-galaz-gorna-l', 'o-os4-l': 'o-galaz-dolna-l', 'o-os5-l': 'o-galaz-dolna-l', **{f'o-os{k}-l': 'o-op-dolne-lewe' for k in (6, 7, 8, 9, 10)}}
    DR = {i: [dict(g) for g in W[i]] for i in SEG}
    # lewa 7/8: w bazie „medial basal” jest wspólnym pniem idącym do przodu i w bok (= podstawowe przednie, 8); przyśrodkowe (7) oddziela się od niego po 1–1,5 cm (s. 105) – dorysowane
    DR['o-os8-l'] = [dict(g) for g in W['o-os7-l']]+[dict(g, od=None) for g in W['o-os8-l']]; DR['o-os7-l'] = []; DR['o-os7-p'] = []; DR['o-os8-p'] = []      # 7 i 8 prawe: w bazie kończą się poza swoimi segmentami – narysowane niżej
    POCZ = {'o-os6-p': (-36.4, -76.5, 1236.5), 'o-os7-p': (-40.2, -72.6, 1229.5), 'o-os8-p': (-43.8, -69.2, 1219.5), 'o-os9-p': (-47.8, -66.6, 1207)}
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
            d = np.array([rzut(p, Q['P'])[0] for p in P]); m = np.where(d < max(3.2, Q['r'].mean()*.9))[0]; k = int(m.max()) if len(m) else 0; k = min(k, len(P)-4); P, r = P[k:], np.clip(r[k:], .9, 3.1)
            if i in POCZ: e = np.array(POCZ[i])-P[0]; e_ = np.linalg.norm(e); l_ = dl(P); P = P+e*(np.clip(1-l_/max(24., 2.6*e_), 0, 1)**2*(1+2*l_/max(24., 2.6*e_)))[:, None]
            r = np.minimum(r, np.linspace(3.0, 1.5, len(r))); R.dodaj(i, st, *_odc(P, r, 0, 1), od=(ROD[i], st, 0), p=2, widok=[-50 if st == 'P' else 50, 5]); gl = P
        cz = 0; jest = [(0, R.L[-1]['P'])]
        for g in sorted(G[1:], key=lambda g: -dl(g['os'])[-1]):
            P, r = g['os'], np.clip(g['r'], .5, 2.); D = [(rzut(P[e], q)[0], c, e) for c, q in jest for e in (0, -1)]; d, c, e = min(D)
            if d > 14 or dl(P)[-1] < 9: continue
            if e == -1: P, r = P[::-1], r[::-1]
            cz += 1; R.dodaj(i, st, *_odc(P, np.linspace(min(r.max(), 1.5), .7, len(P)), 0, 1), od=(i, st, c), cz=cz, p=3); jest.append((cz, R.L[-1]['P']))
    a = next(c for c in R.L if c['i'] == 'o-os8-l')['P']; u = min(.95, 13/dl(a)[-1]); q = tnij(a, np.ones(len(a)), 0, u)[0][-1]
    R.dodaj('o-os7-l', 'L', krzywa([q, (65, -76.5, 1209), (56, -78.5, 1197), (48, -80, 1183), (44, -80, 1172)], 2.5), [2.0, 1.1], od=('o-os8-l', 'L', 0), p=2, widok=[50, 5]); R.dodaj('o-os7-l', 'L', krzywa([(57, -78, 1198), (50, -73, 1186), (41, -70, 1172)], 2.5), [1.3, .7], od=('o-os7-l', 'L', 0), cz=1, p=3)
    # prawe 7 (sercowe): do przodu od więzadła płucnego, ku przednio-przyśrodkowej części podstawy; prawe 8: ku przodowi i w bok (s. 105)
    od = ('o-op-dolne-prawe', 'P', 0); R.dodaj('o-os7-p', 'P', krzywa([POCZ['o-os7-p'], (-37.5, -78, 1220), (-33, -84, 1208), (-30, -88, 1194)], 2.5), [2.6, 1.2], od=od, p=2, widok=[-50, 5]); R.dodaj('o-os7-p', 'P', krzywa([(-34, -83, 1210), (-29, -77, 1198), (-26, -72, 1183)], 2.5), [1.5, .7], od=('o-os7-p', 'P', 0), cz=1, p=3); R.dodaj('o-os7-p', 'P', krzywa([(-32, -85.5, 1204), (-37, -93, 1196), (-40, -98, 1189)], 2.5), [1.3, .7], od=('o-os7-p', 'P', 0), cz=2, p=3)
    R.dodaj('o-os8-p', 'P', krzywa([POCZ['o-os8-p'], (-55, -79, 1212), (-71, -96, 1203), (-90, -118, 1189), (-104, -138, 1172)], 2.5), [3.0, 1.5], od=od, p=2, widok=[-50, 5])
    for c_, K_ in enumerate((((-64, -88, 1207), (-80, -93, 1190), (-101, -98, 1160)), ((-72, -97, 1202.5), (-75, -114, 1192), (-78, -134, 1180)), ((-90, -118, 1189), (-105, -119, 1174), (-116, -120, 1152)))): R.dodaj('o-os8-p', 'P', krzywa(K_, 2.5), [1.7, .8], od=('o-os8-p', 'P', 0), cz=c_+1, p=3)
def os_(R, id, cz=0): c = next(c for c in R.L if c['i'] == id and c['cz'] == cz); return c['P'], c['r']
if __name__ == '__main__':
    R = Rury(); oskrzela(R)
    for c in R.L: print(c['i'], c['cz'], c['s'], None if c['od'] is None else (R.L[c['od'][0]]['i'], R.L[c['od'][0]]['cz'], c['od'][1]), c['P'][0].round(), c['P'][-1].round(), 'dl', round(dl(c['P'])[-1]), 'r', c['r'][0].round(1), c['r'][-1].round(1))
