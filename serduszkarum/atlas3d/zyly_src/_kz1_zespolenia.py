"""KONTROLA-Z1: zespolenia wymienione w książce, których końce się mijały albo których brakowało. Wołane w brzuch/klatka/miednica/kd tuż przed R.zapisz():
  import _kz1_zespolenia as Z1; Z1.zespolenia(R, '<region>')
albo na gotowych plikach: python3 zyly_src/_kz1_zespolenia.py [region…] (powtórne użycie nic nie psuje: łączniki mają stałe cz 9xx, końce są już na miejscu)"""
import os, sys, json; import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *
os_ = lambda c: np.array(c['os'], float).reshape(-1, 3)
def _obce(id):
    for f in ('brzuch', 'klatka', 'miednica', 'kd', 'kg'):
        for c in json.load(open(f'{T3}/zyly/{f}.json'))['nacz']:
            if c['id'] == id: yield c
def osie(R, id, st, cz=None):
    """[(egzemplarz albo None, oś)] żyły id po stronie st – z budowanego regionu, a gdy jej tam nie ma, z gotowych plików; prawa z lustra"""
    L = [c for c in R.n if c['id'] == id]; swoje = bool(L); L = L or list(_obce(id)); W = []
    for c in L:
        if cz is not None and c['cz'] not in np.atleast_1d(cz) or c['cz'] >= 900: continue
        if c['str'] in (st, 'S'): W.append((c if swoje else None, os_(c)))
        elif st == 'P' and c['str'] == 'L' and c.get('lustro', True): W.append((None, os_(c)*[-1, 1, 1]))
    assert W, (id, st, cz); return W
def koniec(R, id, cz, cel, st='L', mm=14.):
    """dociąga koniec osi do najbliższego wierzchołka celu = (id, strona, cz|None) albo do punktu; przesunięcie wygasa na mm"""
    c = next(c for c in R.n if c['id'] == id and c['cz'] == cz and c['str'] in (st, 'S')); P = os_(c); X = np.vstack([p for _, p in osie(R, *cel)]) if isinstance(cel[0], str) else np.atleast_2d(np.array(cel, float))
    q = X[np.linalg.norm(X-P[-1], axis=1).argmin()]; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[::-1], axis=0), axis=1))][::-1]; g = np.linalg.norm(q-P[-1]); assert g < 7, (id, cz, g, q)
    P = P+(q-P[-1])*np.clip(1-d/min(mm, d[0]*.8), 0, 1)[:, None]**1.5; c['os'] = [round(float(x), 2) for x in P.ravel()]; return g
def lacznik(R, id, cz, cel, st='L', z=None, r=.7, garb=(0, 0, 0), p=3, **k):
    """nowa krótka gałązka id: z najbliższego wierzchołka własnej osi (egzemplarze z) do najbliższego wierzchołka celu, lekko wygięta w stronę garb (mm)"""
    R.n[:] = [c for c in R.n if not (c['id'] == id and c['cz'] == cz and c['str'] == st)]; A = np.vstack([q[1:] for c, q in osie(R, id, st, z)]); B = np.vstack([q for _, q in osie(R, *cel)])
    D = np.linalg.norm(A[:, None]-B[None], axis=2); i, j = np.unravel_index(D.argmin(), D.shape); a, b = A[i], B[j]; u = np.linspace(0, 1, 9)[:, None]; m = (a+b)/2+2*np.array(garb, float); L = float(D[i, j])
    R.dodaj(id, (1-u)**2*a+2*u*(1-u)*m+u**2*b, (r, r*.85), od=id, strona=st, cz=cz, p=p, krok=1.2, gladka=False, **k); return L
def zespolenia(R, region):
    o = {}
    if region == 'brzuch':
        o['nerkowa prawa–nieparzysta'] = koniec(R, 'z-nerkowa-prawa', 30, ('z-nieparzysta', 'S', 0), 'P')
        for n, (cel, s) in enumerate((('z-nabrzuszna-dolna', 'L'), ('z-nabrzuszna-dolna', 'P'), ('z-nabrzuszne-gorne', 'P'), ('z-nabrzuszne-gorne', 'L'))): o['przypępkowe–'+cel+s] = lacznik(R, 'z-przypepkowe', 901+n, (cel, s, None), 'S', r=.6, garb=(0, 0, 1.2), lustro=False)      # „głowa meduzy”, s. 532, 543
    if region == 'klatka':
        o['przełykowe–żołądkowa lewa'] = lacznik(R, 'z-przelykowe', 901, ('z-zoladkowa-lewa', 'S', None), 'S', z=(4, 19), r=.6, garb=(-.6, -1, 0), lustro=False)                             # zespolenie przełykowe, s. 540, 543
        o['nk przełykowe–żołądkowa lewa'] = lacznik(R, 'z-nk--przelykowe', 901, ('z-zoladkowa-lewa', 'S', None), 'S', r=.4, garb=(0, -.6, 0), lustro=False)
        o['nieparzysta kr. dodatkowa–międzyżebrowa g. lewa'] = lacznik(R, 'z-nieparzysta-krotka-dodatkowa', 901, ('z-miedzyzebrowa-gorna-lewa', 'L', 0), 'S', r=1.2, garb=(1.6, 0, 0), lustro=False)      # s. 504
        o['wielka–średnia serca'] = koniec(R, 'z-wielka-serca', 0, ('z-srodkowa-serca', 'S', 2), 'S')                                                                             # s. 178
    if region == 'miednica':
        for c in (0, 41): o[f'nabrzuszna dolna {c}–górna'] = koniec(R, 'z-nabrzuszna-dolna', c, ('z-nabrzuszne-gorne', 'L', c > 0 and 1 or 0))
        for c in (0, 41): o[f'okalająca biodro {c}–biodrowo-lędźwiowa'] = koniec(R, 'z-okalajaca-biodro-gleboka', c, ('z-biodrowo-ledzwiowa', 'L', 0))
        for n, s in enumerate('LP'): o['splot pęcherzowy–maciczny '+s] = lacznik(R, 'z-splot-pecherzowy', 901+n, ('z-splot-maciczny', s, None), 'S', r=.9, garb=((1.5, -1.5)[n], 0, 1), plec='k', lustro=False)          # s. 535–536
    if region == 'kd':
        o['okalające przyśr.–zasłonowe'] = lacznik(R, 'z-okalajace-udo-przysrodkowe', 901, ('z-zaslonowe', 'L', (7, 8, 9)), r=.7, garb=(0, 1.5, 0))                               # s. 517, 534
        P = osie(R, 'z-posladkowe-dolne', 'L', 5)[0][1][-1]                                                                                                       # zespolenie krzyżowe na tyle uda, s. 517, 519
        for id_ in ('z-okalajace-udo-przysrodkowe', 'z-okalajace-udo-boczne', 'z-przeszywajace-uda'):
            c = min((c for c in R.n if c['id'] == id_ and c['cz'] < 900), key=lambda c: np.linalg.norm(os_(c)[-1]-P)); g = np.linalg.norm(os_(c)[-1]-P); o[f'{id_} cz {c["cz"]}–pośladkowa dolna'] = koniec(R, id_, c['cz'], [P]) if g < 6 else -g
    print('zespolenia Z1 (mm przed):', {k: round(float(v), 1) for k, v in o.items()}); return o
if __name__ == '__main__':
    for reg in sys.argv[1:] or ('brzuch', 'klatka', 'miednica', 'kd'): R = Region(reg); R.n = json.load(open(f'{T3}/zyly/{reg}.json'))['nacz']; zespolenia(R, reg); R.zapisz()
