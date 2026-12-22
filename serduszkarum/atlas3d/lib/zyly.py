"""Żyły 3D – to samo co tetnice.py, ale na drzewie żył (mapa_zyl.json), katalog zyly/, wynik dane3d_zyly.json.
`from zyly import *` daje wszystko z baza.py i tetnice.py (Region, os_z_siatki, sklej, sprawdz, TT…) oraz pomocników niżej.
KIERUNEK: pierwszy punkt osi = UJŚCIE (na osi większej żyły, do której naczynie uchodzi = rodzic w drzewie), koniec = obwód. Krew płynie od końca do początku – silnik wie, że to żyły."""
import os, sys
os.environ['UKLAD'] = 'z'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tetnice as _t; from tetnice import *
_TET = {}
def tetnica(id, strona='L', cz=0):
    """(oś, promienie) gotowej tętnicy z tetnice/*.json (początek = przy sercu); do prowadzenia żył towarzyszących i do kontroli odstępów"""
    if not _TET:
        for f in os.listdir(T3+'/tetnice'):
            if f.endswith('.json'):
                for c in json.load(open(T3+'/tetnice/'+f))['nacz']: _TET[c['id'], c['str'], c['cz']] = (np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float))
    q = _TET.get((id, strona, cz)) or _TET.get((id, 'S', cz)) or (_TET.get((id, 'L', cz)) if strona != 'P' else None)
    if q is None and strona == 'P' and (id, 'L', cz) in _TET: P, r = _TET[id, 'L', cz]; q = (P*[-1, 1, 1], r)
    return (q[0].copy(), q[1].copy()) if q else None
def obok(P, r, rz, kier, od=0., do=1., odstep=.4):
    """oś żyły biegnącej wzdłuż osi tętnicy P (promienie r), odsuniętej o r+rz+odstep w stronę kier (wektor, rzutowany prostopadle do tętnicy); od–do = ułamki długości"""
    P = np.array(P, float); n = len(P); i0, i1 = int(od*(n-1)), max(int(od*(n-1))+2, int(round(do*(n-1)))+1); P, r = P[i0:i1], np.array(r, float)[i0:i1]
    T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; k = np.array(kier, float); N = k-T*(T@k)[:, None]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
    return gladz(P+N*(r+rz+odstep)[:, None], None, 1.5)
def para(R, id, tet, rz=1.0, bok=(1, 0, 0), strona='L', od=0., do=1., mostki=None, cz0=0, tet_cz=0, **k):
    """dwie żyły towarzyszące po obu stronach tętnicy + poprzeczne mostki (drabinka); zwraca ich osie. cz: cz0, cz0+1, mostki od cz0+20 (od='<id>')"""
    P, r = tetnica(tet, strona, tet_cz); A = obok(P, r, rz, bok, od, do); B = obok(P, r, rz, -np.array(bok, float), od, do)
    R.dodaj(id, A, (rz, rz*.75), strona=strona, cz=cz0, gladka=False, **k); R.dodaj(id, B, (rz, rz*.75), strona=strona, cz=cz0+1, gladka=False, **k)
    m = min(len(A), len(B)); L = np.linalg.norm(np.diff(A, axis=0), axis=1).sum(); q = mostki if mostki is not None else max(1, int(L/28))
    for j in range(q):
        i = int((j+.6)/(q+.2)*(m-1)); ip = min(len(P)-1, int(round((od+(do-od)*i/(m-1))*(len(P)-1)))); t = P[min(len(P)-1, ip+1)]-P[max(0, ip-1)]; a, b = A[i], B[i]
        n = np.cross(t, a-b); n /= max(np.linalg.norm(n), 1e-9); n *= -1 if j % 2 else 1; c = P[ip]+n*(r[ip]+rz*.55+.3)            # mostek omija tętnicę raz z jednej, raz z drugiej strony
        R.dodaj(id, [a, (a+c)/2+n*(r[ip]*.35), c, (b+c)/2+n*(r[ip]*.35), b], rz*.55, od=id, strona=strona, cz=cz0+20+j)
    return A, B
def kolizje(region, luz=0.):
    """żyły regionu wchodzące w tętnice (i odwrotnie): wypisuje id, tętnicę, głębokość i miejsce"""
    from scipy.spatial import cKDTree
    tetnica('aorta-brzuszna', 'S'); X, Rr, I = [], [], []
    for (i, s, cz), (P, r) in _TET.items():
        for zn in ([1, -1] if s == 'L' else [1]): X.append(P*[zn, 1, 1]); Rr.append(r); I += [i]*len(P)
    X = np.vstack(X); Rr = np.concatenate(Rr); T = cKDTree(X); zle = {}
    for c in json.load(open(f'{T3}/zyly/{region}.json'))['nacz']:
        P = np.array(c['os']).reshape(-1, 3); r = np.array(c['r'])
        for p, q, L in zip(P, r, T.query_ball_point(P, r+13)):
            for j in L:
                g = q+Rr[j]+luz-np.linalg.norm(p-X[j])
                if g > .25 and g > zle.get((c['id'], c['cz'], I[j]), (0,))[0]: zle[c['id'], c['cz'], I[j]] = (round(float(g), 1), p.round().tolist())
    for k, v in sorted(zle.items(), key=lambda a: -a[1][0]): print('kolizja', *k, *v)
    return zle
if __name__ == '__main__':
    if sys.argv[1] == 'sprawdz': sprawdz(sys.argv[2]); kolizje(sys.argv[2])
    if sys.argv[1] == 'sklej': sklej(wyjscie=T3+'/dane3d_zyly.json')
