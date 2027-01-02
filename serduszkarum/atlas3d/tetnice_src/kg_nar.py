"""pomoce regionu kg: przebicia siatek promieniem (z przodu do tyłu / z boku) – do ustalania warstw"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
_S = {}
def S(n):
    if n not in _S: _S[n] = Pow([n])
    return _S[n]
def lista(x0, x1, z0, z1, wyklucz='arter|vein|venous|bronch|segment|Skin'):
    return [q[0] for f, q in PLIKI.items() if q[1][0] < x1 and q[1][3] > x0 and q[1][2] < z1 and q[1][5] > z0 and not re.search(wyklucz, q[0], re.I)]
def przod(x, z, y0=-260, wz=None, extra=()):
    """warstwy od przodu do tyłu w (x,z): [(y wejścia, y wyjścia, nazwa)]"""
    W = []
    for n in sorted(set(lista(x, x, z, z)))+list(extra):
        if wz and not re.search(wz, n, re.I): continue
        h = S(n).promien((x, y0, z), (0, 1, 0))
        if len(h): 
            y = sorted(set(np.round(h[:, 1], 1))); W.append((y[0], y[1:] , n))
    return sorted(W, key=lambda a: a[0])
def druk(x, z, **k):
    print(f'-- x={x} z={z}'); print('   '+' | '.join(f"{n.replace('Left ','').replace(' of left','')} {a}…{'/'.join(map(str, b))}" for a, b, n in przod(x, z, **k)))
OSIE = {}
def os_bazy(k, g=0):
    if not OSIE: OSIE.update(json.load(open(T3+'/podglad/kg_osie.json')))
    return np.array(OSIE[k][g]['os'])
def sasiedzi(P, prog=14, ile=9, wyklucz='arter|vein|venous|bronch|segment|Skin|deltoid', nazwy=None):
    """dla punktów osi: najbliższe siatki, odległość (− = wewnątrz) i kierunek DO siatki (p=przód t=tył B=bok+ M=przyśr. g=góra d=dół)"""
    for p in np.atleast_2d(np.array(P, float)):
        W = []
        for n in set(nazwy or lista(p[0]-prog, p[0]+prog, p[2]-prog, p[2]+prog, wyklucz)):
            q, d, m = S(n).najblizej(p); d = float(d[0])
            if d > prog: continue
            w = (q[0]-p)/max(d, 1e-6); s = np.sign(np.dot(p-q[0], m[0])+1e-9); w = w*s if s < 0 else w
            kier = ''.join(c for c, k in [('B', w[0]), ('M', -w[0]), ('p', -w[1]), ('t', w[1]), ('g', w[2]), ('d', -w[2])] if k > .45); W.append((d*s, kier, n.replace('Left ', '').replace(' of left', '')))
        print('(%d,%d,%d)' % tuple(p.round()), '; '.join('%s %.1f%s' % (n, d, k) for d, k, n in sorted(W)[:ile]))
