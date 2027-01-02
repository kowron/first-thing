"""Region „brzuch”: aorta brzuszna i wszystkie jej gałęzie ścienne i trzewne (34 id). Wynik: tetnice/brzuch.json
Najpierw (raz): _brzuch_osie.py (osie tętnic bazy) i _brzuch_jelito.py (oś jelita cienkiego i okrężnicy)."""
import sys, json, os; sys.path.insert(0, __file__.rsplit('/', 2)[0]+'/lib')
from tetnice import *
R = Region('brzuch'); A = lambda *a: np.array(a, float); rng = np.random.default_rng(56)
OS = json.load(open(T3+'/cache/brzuch_osie.json')); J = dict(np.load(T3+'/cache/brzuch_jelito.npz'))
KREGI = ['re:^(First|Second|Third|Fourth|Fifth) lumbar vertebra$', 're:^(Eleventh|Twelfth) thoracic vertebra$']

# ---------------------------------------------------------------- narzędzia
import trimesh; from scipy.spatial import cKDTree
def _najblizej(s, P):
    """szybki najbliższy punkt siatki: drzewo kd na środkach i wierzchołkach trójkątów + dokładny rzut na kandydatów (zamiast wolnego trimesh.nearest)"""
    P = np.atleast_2d(np.array(P, float))
    if not hasattr(s, 'kd'):
        V, F = s.m.vertices, s.m.faces; a, b, c = (np.asarray(V[F[:, k]]) for k in range(3)); L = [(a*x+b*y+c*z) for x, y, z in ((1, 1, 1), (4, 1, 1), (1, 4, 1), (1, 1, 4), (0, 1, 1), (1, 0, 1), (1, 1, 0))]; L = [q/w for q, w in zip(L, (3, 6, 6, 6, 2, 2, 2))]; s.kd = cKDTree(np.vstack(L)); s.nf = len(F); s.tr = np.asarray(s.m.triangles)
    _, i = s.kd.query(P, k=24); f = i % s.nf; X = np.repeat(P, 24, axis=0); q = trimesh.triangles.closest_point(s.tr[f.ravel()], X); d = np.linalg.norm(q-X, axis=1).reshape(-1, 24); j = d.argmin(1); r = np.arange(len(P)); return q.reshape(-1, 24, 3)[r, j], d[r, j], np.asarray(s.m.face_normals)[f[r, j]]
Pow.najblizej = _najblizej
def jedn(v): v = np.array(v, float); return v/max(np.linalg.norm(v), 1e-9)
def B(f, g=0, od=None, obroc=False):
    """oś z siatki bazy; od = punkt, przy którym ma być początek"""
    P = np.array(OS[f][g]['os']); r = np.array(OS[f][g]['r'])
    if od is not None: obroc = np.linalg.norm(P[-1]-od) < np.linalg.norm(P[0]-od)
    return (P[::-1], r[::-1]) if obroc else (P, r)
def dl(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def wez(P, u):                                                     # punkt osi w ułamku długości u
    d = dl(P); return np.array([np.interp(u*d[-1], d, P[:, k]) for k in range(3)])
def odc(P, a, b, krok=4.): d = dl(P); s = np.linspace(a*d[-1], b*d[-1], max(2, int(abs(b-a)*d[-1]/krok)+1)); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], 1)
def fala(P, amp, dlug=22., faza=0., krok=3.):
    """lekko falisty przebieg: przesunięcia w poprzek osi, zero na końcach"""
    P = rowno(P, krok); d = dl(P); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]
    n = np.cross(T, [.3, .8, .5]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; b = np.cross(T, n); w = np.minimum(1, np.minimum(d, d[-1]-d)/(dlug*.7))
    return P+(amp*w*np.sin(2*np.pi*d/dlug+faza))[:, None]*n+(amp*.6*w*np.sin(2*np.pi*d/(dlug*1.6)+faza*1.7+1))[:, None]*b
def zgiecie(P):
    T = np.diff(P, axis=0); T = T/np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; return float(np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i', T[1:], T[:-1]), -1, 1))).max()) if len(P) > 2 else 0.
_RAD = {}
nr = id
def D(id, P, r, wezel=None, **k):
    """dodaj + zwróć zapisane wierzchołki; wezel = (P_rodzica, ułamek | punkt): początek dokładnie w wierzchołku tamtej osi"""
    P = np.array(P, float)
    if wezel is not None:
        Q, u = wezel; rq = _RAD[nr(Q)][1] if nr(Q) in _RAD else None; Q = np.array(Q); m = np.arange(1, len(Q)-1) if len(Q) > 2 else np.arange(len(Q)); j = m[np.argmin(np.linalg.norm(Q[m]-(wez(Q, u) if np.isscalar(u) else np.array(u)), axis=1))]
        P = P+(Q[j]-P[0])*(np.clip(1-dl(P)/max(5., 3*np.linalg.norm(Q[j]-P[0])), 0, 1)**2)[:, None]
        P = rowno(P, 1.2) if len(P) > 2 else P; d_ = dl(P); zl_ = np.where((np.linalg.norm(P-P[0], axis=1) < .66*d_)&(d_ < min(16., d_[-1]*.6))&(d_ > 1))[0]
        if len(zl_): P = np.vstack([P[:1], P[zl_.max()+1:]])                      # bez cofania się tuż za odejściem
        if rq is not None: r = np.minimum(np.atleast_1d(r), rq[j]*.95)
    krok = k.get('krok') or min(4., max(1.2, float(np.atleast_1d(r)[0])*1.6)); P = rowno(krzywa(P, krok/2), krok/3)          # łagodzenie załamań: wygładza tylko tam, gdzie oś łamie się ostrzej niż 48°
    P_ = P
    for u0 in (0, .15, .25, .35, .5):                                             # gdy samo wygładzanie nie wystarcza – pomija coraz dłuższy początek (zawrót przy odejściu)
        P = P_ if u0 == 0 else rowno(np.vstack([P_[:1], odc(P_, u0, 1., 1.)]), krok/3)
        for _ in range(14):
            if zgiecie(rowno(P, krok)) < 48: break
            P = gladz(P, None, 1.6)
        if zgiecie(rowno(P, krok)) < 54: break
    R.dodaj(id, rowno(P, krok), r, gladka=False, **k); W = np.array(R.n[-1]['os']).reshape(-1, 3); _RAD[nr(W)] = (W, np.array(R.n[-1]['r']))
    if wezel is not None and np.linalg.norm(W[0]-Q[j]) > .02: print('węzeł nie trafił', id, k.get('cz'))
    return W
_P = {}
def S(*n, lekko=0):
    if n not in _P: _P[n] = Pow(list(n), lekko=lekko)
    return _P[n]
def chod(M, p0, kier, L, r=.5, krok=2.5, kret=.5, faza=0., od_kier=None):
    """spacer po powierzchni narządu M od p0 w stronę kier na długość L [mm] – gałązka leżąca na ścianie"""
    q, _, n = M.najblizej(p0); n = n[0]; x = q[0]+n*(r+.25); d = jedn(kier); W = [np.array(p0, float)]
    if np.linalg.norm(x-W[0]) > 1.: W.append(x)
    for i in range(int(L/krok)):
        d = d-n*np.dot(d, n); a = kret*np.sin(faza+i*krok/9.)*krok/9.; d = jedn(d*np.cos(a)+np.cross(n, d)*np.sin(a)); q, _, m = M.najblizej(x+d*krok); m = m[0]
        n = jedn(n*.5+m); x = q[0]+m*(r+.25); W.append(x)
    return gladz(np.array(W), None, .8)
def galazki(id, Q, M, lista, r, L, cz0, p=4, rozw=True, **k):
    """lista: [(ułamek osi Q, kierunek)]; każda gałązka idzie po ścianie M, z rozwidleniem na końcu; zwraca następny nr cz"""
    cz = cz0
    for i, (u, kier) in enumerate(lista):
        l = L*(.85+.3*rng.random()); j = int(np.clip(round(u*(len(Q)-1)), 1, len(Q)-2)); W = D(id, chod(M, Q[j], kier, l, r*.6, faza=rng.random()*6), (r, .36), od=id, cz=cz, p=p, krok=3., wezel=(Q, Q[j]), **k); cz += 1
        if rozw and l > 14:
            j = int(len(W)*(.4+.15*rng.random())); t = jedn(W[min(j+1, len(W)-1)]-W[j]); _, _, n = M.najblizej(W[j]); s = 1 if i % 2 else -1; b = np.cross(n[0], t)*s
            D(id, chod(M, W[j], t*.75+b*.75, l*.42, .36, faza=2.*s), (.42, .35), od=id, cz=cz, p=p, krok=3., wezel=(W, W[j]), **k); cz += 1
    return cz
def przytnij(P, r, M, zapas=1.2):
    """ucina gałąź tam, gdzie po wejściu do narządu M wychodziłaby z niego na zewnątrz"""
    w = M.m.contains(P); d = M.najblizej(P)[1]; i = np.where(w & (d > zapas))[0]
    if not len(i): return P, r
    j = i[0]
    while j+1 < len(P) and w[j+1] and d[j+1] > zapas: j += 1
    return P[:j+1], r[:j+1]
def drzewko(id, kawalki, pien, cz0, p=3, r_max=1.4, min_dl=12., skala=1., prog=9., narzad=None, r_pien=2.7, **k):
    """gałęzie narządowe z kawałków siatek bazy: każdy kawałek doczepiany do najbliższego miejsca drzewa rosnącego od pnia; zwraca (następny cz, [(oś, r)])"""
    K = [(np.array(q['os']), np.array(q['r'])) for f in kawalki for q in OS[f] if q['dl'] >= min_dl]; W = list(pien) if isinstance(pien, list) else [(pien, np.full(len(pien), r_pien))]; cz = cz0
    while K:
        naj = None
        for i, (P, r) in enumerate(K):
            for e in (0, -1):
                for a, (Q, _) in enumerate(W):
                    d = np.linalg.norm(Q-P[e], axis=1); j = int(d.argmin())
                    if naj is None or d[j] < naj[0]: naj = (d[j], i, e, a, j)
        d, i, e, a, j = naj; P, r = K.pop(i)
        if d > prog: print('   pominięty kawałek', id, round(d, 1), P[0].round(), P[-1].round()); continue
        P, r = (P[::-1], r[::-1]) if e else (P, r); Q, rq = W[a]; j = int(np.clip(j, 1, len(Q)-2)); r0 = min(r_max, float(np.median(r[:4]))*skala, rq[j]*.92)
        if narzad is not None: P, r = przytnij(P, r, narzad)
        if len(P) < 4 or dl(P)[-1] < 8: continue
        P = np.vstack([Q[j], P[max(1, int(np.argmax(dl(P) > d*.8))):]]); X = D(id, gladz(rowno(P, 2.), None, 2.2), (r0, max(.36, r0*.5)), od=id, cz=cz, p=p, wezel=(Q, Q[j]), krok=max(2.5, r0*2), **k); W.append((X, np.array(R.n[-1]['r']))); cz += 1
    return cz, W
def z_przekroju(f, zz):
    import trimesh; m = trimesh.Trimesh(*siatka(f), process=False); W = []
    for z in zz: L = trimesh.intersections.mesh_plane(m, [0, 0, 1], [0, 0, z]); q = L.reshape(-1, 3); W.append((q.min(0)+q.max(0))/2)
    return np.array(W)

# ================================================================ AORTA I GAŁĘZIE ŚCIENNE
zz = np.array([1078., 1064, 1050, 1036, 1022, 1008, 994, 980, 966, 955]); osa = np.vstack([[7.6, -105.3, 1091], z_przekroju('FJ3427', zz)]); osa = np.vstack([osa, osa[-1]+(osa[-1]-osa[-3])*.27])
AO = D('aorta-brzuszna', gladz(osa, None, .7), (9.2, 9.0, 8.6, 8.2, 7.9), strona='S', p=1, widok=[0, 5]); print('aorta', AO[0], '→', AO[-1])
def ao(z, kat=None, u=.97):                                           # punkt na osi aorty na wysokości z (kat: punkt na jej ścianie; 0 = przód, 90 = lewo, 180 = tył)
    i = int(np.argmin(np.abs(AO[:, 2]-z))); f = np.interp(z, AO[::-1, 2], np.arange(len(AO))[::-1]); i = int(f); P = AO[i]+(AO[min(i+1, len(AO)-1)]-AO[i])*(f-i)
    if kat is None: return P
    a = np.radians(kat); return P+9.*u*A(np.sin(a), -np.cos(a), 0)

# ---- t. przeponowa dolna: pnie i gałęzie z bazy, dociągnięte do dolnej powierzchni przepony
_m = trimesh.Trimesh(*siatka('Diaphragm'), process=False); _c = _m.triangles_center; _w = np.einsum('ij,ij->i', _m.face_normals, A(0, -118, 1060)-_c) > 0
class Wewn(Pow):                                                         # tylko powierzchnia od strony jamy brzusznej
    def __init__(s): s.m = trimesh.Trimesh(_m.vertices, _m.faces[_w], process=False)
PRZ = Wewn()
def pod_przepona(P, odstep=1.3, od=4):
    P = np.array(P, float); q, d, n = PRZ.najblizej(P); w = np.clip((np.arange(len(P))-1)/od, 0, 1)*np.clip((14-d)/6, 0, 1); return gladz(P+(q+n*odstep-P)*w[:, None], None, 1.)
def przeponowa(str_, pien, boczna, reszta, start, posr=[], od_mm=14):
    P, _ = B(pien, od=start); P = np.vstack([start[0], start[1], *posr, P[2:][dl(P[2:]) > od_mm]]); W = [D('t-przeponowa-dolna', pod_przepona(P), (1.45, 1.25, .95, .6), strona=str_, lustro=False, cz=1, p=2, krok=3.)]           # pień z gałęzią przyśrodkową (do środka ścięgnistego)
    cz = 2; K = [boczna]+reszta
    for i, f in enumerate(K):
        P, _ = B(f); naj = min(((np.linalg.norm(Q-P[e], axis=1).min(), e, a) for a, Q in enumerate(W) for e in (0, -1))); _, e, a = naj; P = P if e == 0 else P[::-1]; Q = W[a]; j = int(np.clip(np.linalg.norm(Q-P[0], axis=1).argmin(), 1, len(Q)-2))
        if naj[0] > 4: P = np.vstack([Q[j], P])
        W.append(D('t-przeponowa-dolna', pod_przepona(P, od=2), (1.15, .8, .5) if i == 0 else (.8, .42), strona=str_, lustro=False, cz=cz, od='t-przeponowa-dolna', p=2 if i == 0 else 3, krok=3.2, wezel=(Q, Q[j]))); cz += 1
    return W
PL = przeponowa('L', 'FJ3514', 'FJ3515', ['FJ3517', 'FJ3516', 'FJ3518', 'FJ3520'], (ao(1088.5), ao(1088.5, 60)))
PP = przeponowa('P', 'FJ3619', 'FJ3620', ['FJ3622', 'FJ3621', 'FJ3623', 'FJ3624', 'FJ3626', 'FJ3625'], (ao(1088), ao(1088, -55)), [(-3.5, -107, 1087.2), (-10, -104.5, 1088), (-15, -100, 1091), (-18, -95.5, 1096)], 30)      # przed t. podżebrową prawą (ta leży na trzonie, za odnogą przepony)

# ---- tt. nadnerczowe: górna (z przeponowej), środkowa (z aorty), dolna (z nerkowej, niżej)
def do_nadnercza(M, p): q, _, n = M.najblizej(p); return q[0]-n[0]*.8
NL, NP = S('Left adrenal gland'), S('Right adrenal gland')
for str_, W, M, cele in (('L', PL[0], NL, [(38, -74, 1109), (46, -72, 1106), (30, -77, 1103)]), ('P', PP[0], NP, [(-39, -86, 1088), (-46, -82, 1087), (-33, -91, 1086)])):
    for c, t in enumerate(cele, 1):
        t = A(*t); j = int(np.linalg.norm(W[3:len(W)//3]-(t+A(0, 0, 14)), axis=1).argmin())+3+(c-2); q = do_nadnercza(M, t); s = W[j]
        D('t-nadnerczowa-gorna', fala([s, s*.62+q*.38+A(0, -1.5, 3), s*.25+q*.75+A(0, -1.5, 1), q], .7, 14, c), (.7 if c == 1 else .55, .36), strona=str_, lustro=False, cz=c, krok=2.5, p=3, wezel=(W, s))
CR = S('Diaphragm')
P, _ = B('FJ3472', od=ao(1056)); W = D('t-nadnerczowa-srodkowa', po_powierzchni(np.vstack([ao(1071), ao(1071, 75), [18.5, -108, 1072], [24.5, -99, 1075], [28, -91, 1080], P[-12:]]), CR, 1.6), (.95, .5), strona='L', lustro=False, cz=1, krok=2.5, p=3)
for c, (u, t) in enumerate([(.45, (30, -80, 1075)), (.62, (38, -76, 1101))], 2): q = do_nadnercza(NL, A(*t)); s = wez(W, u); D('t-nadnerczowa-srodkowa', [s, s*.5+q*.5+A(-1, -1.5, 1), q], (.55, .36), strona='L', lustro=False, cz=c, krok=2.5, p=4, od='t-nadnerczowa-srodkowa', wezel=(W, u))
P, _ = B('FJ3586', od=ao(1058)); W = D('t-nadnerczowa-srodkowa', po_powierzchni(np.vstack([ao(1070), ao(1070, -80), [-3, -104, 1070.5], [-12, -103, 1071], [-20, -100, 1072], [-27, -97.5, 1074], P[P[:, 0] < -32]]), S('Diaphragm', *KREGI), 1.6), (.95, .5), strona='P', lustro=False, cz=1, krok=2.5, p=3)
for c, (u, t) in enumerate([(.66, (-36, -94, 1066)), (.78, (-44, -86, 1086))], 2): q = do_nadnercza(NP, A(*t)); s = wez(W, u); D('t-nadnerczowa-srodkowa', [s, s*.5+q*.5+A(0, -1.5, 0), q], (.55, .36), strona='P', lustro=False, cz=c, krok=2.5, p=4, od='t-nadnerczowa-srodkowa', wezel=(W, u))

# ---- tt. nerkowe: na odnodze przepony i m. lędźwiowym; prawa za ż. główną dolną
P, _ = B('FJ3476', od=ao(1045)); NEL = D('t-nerkowa', np.vstack([ao(1043.5), ao(1043.5, 85, .6), P[P[:, 0] > 17], [44, -96, 1040.5]]), (3.3, 2.7), strona='L', lustro=False, cz=1, p=1, widok=[15, 10])
P, _ = B('FJ3576', od=ao(1045)); P = P[P[:, 0] < -2]; P = P[np.argsort(-P[:, 0])]; NEP = D('t-nerkowa', gladz(po_powierzchni(rowno(krzywa(np.vstack([ao(1044), ao(1044, -75, .6), [-3, -115.4, 1043.3], [-8, -113.8, 1042.4], [-13, -112.2, 1040.7], [-17.5, -109.6, 1038], P[P[:, 0] < -22][::2], [-45, -97, 1028.5]]), 1.), 3.), S(*KREGI), 2.45), None, .8), (3.3, 2.9, 2.35, 2.35, 2.5, 2.7), strona='P', lustro=False, cz=1, p=1, widok=[-15, 10])      # za ż. główną dolną jest ciasno: tętnica węższa i tuż przy trzonie (uwaga KONTROLA-Z1)
def nerka(str_, pien, przod, tyl, inne):
    k = dict(strona=str_, lustro=False); M = S(('Left' if str_ == 'L' else 'Right')+' kidney'); cz, W = drzewko('t-nerkowa', przod+tyl, pien, 2, p=3, r_max=1.9, min_dl=20, skala=1.1, prog=16, narzad=M, **k); drzewko('t-nerkowa', inne, W, cz, p=4, r_max=.9, min_dl=14, prog=12, narzad=M, **k)
nerka('L', NEL, ['FJ2049', 'FJ2052', 'FJ3458', 'FJ3462', 'FJ3463'], ['FJ2054', 'FJ2053', 'FJ3473'], ['FJ3461', 'FJ3459'])
nerka('P', NEP, ['FJ2043', 'FJ2042', 'FJ3558', 'FJ3559', 'FJ3560', 'FJ3561'], ['FJ2045', 'FJ3575'], ['FJ3563', 'FJ3562'])
for str_, N, f, M, dod in (('L', NEL, 'FJ3467', NL, [(.55, (33, -82, 1064)), (.75, (60, -71, 1092))]), ('P', NEP, 'FJ3584', NP, [(.5, (-36, -97, 1050)), (.72, (-50, -86, 1058))])):
    P, _ = B(f, od=N[len(N)//2]); s = N[np.linalg.norm(N[1:-1]-P[0], axis=1).argmin()+1]; W = D('t-nadnerczowa-dolna', np.vstack([s, P[2:]]), (.95, .45), strona=str_, lustro=False, cz=1, krok=2.5, p=3)
    for c, (u, t) in enumerate(dod, 2): q = do_nadnercza(M, A(*t)); s = wez(W, u); D('t-nadnerczowa-dolna', [s, s*.5+q*.5+A(0, -1.2, 1), q], (.55, .36), strona=str_, lustro=False, cz=c, krok=2.5, p=4, od='t-nadnerczowa-dolna', wezel=(W, u))

# ---- gg. moczowodowe: wstępująca na przednią ścianę miedniczki, zstępująca wzdłuż moczowodu aż do skrzyżowania z t. jądrową / jajnikową
# ---- gg. torebki tłuszczowej: z przodu nad i pod wnęką, w torebce tłuszczowej, do łuku okołonerkowego przy brzegu bocznym nerki
def boczne_nerki(str_, sg, pien, f, x0, dol, u_g, u_d):
    k = dict(strona=str_, lustro=False); MO = S(('Left' if sg > 0 else 'Right')+' ureter'); M = S(('Left' if sg > 0 else 'Right')+' kidney'); s = pien[np.abs(pien[:, 0]-x0).argmin()]
    P, _ = B(f, od=s); P = np.vstack([s, P[dl(P) > 7], *dol]); W = D('t-nerkowa--gg-moczowodowe', gladz(rowno(P, 3.), None, 1.), (.8, .6, .4), cz=1, p=3, krok=2.6, wezel=(pien, s), widok=[10*sg, 5], **k)
    s2 = pien[np.abs(pien[:, 0]-(x0+sg*6)).argmin()]; Z = D('t-nerkowa--gg-moczowodowe', chod(MO, s2, (sg, -.1, -.9), 21, .5, kret=.4), (.65, .38), cz=2, p=4, krok=2.4, wezel=(pien, s2), **k)
    for c, u in enumerate((.42, .7), 3): D('t-nerkowa--gg-moczowodowe', chod(MO, wez(W, u), (sg*(1 if c % 2 else -1), -.5, -1.2), 13, .36, faza=c), (.45, .35), od='t-nerkowa--gg-moczowodowe', cz=c, p=4, krok=2.4, wezel=(W, u), **k)
    V = np.array(M.m.vertices); c0 = (V.min(0)+V.max(0))/2; o1 = np.linalg.svd(V-V.mean(0), full_matrices=False)[2][0]; o1 = o1*np.sign(o1[2]); o2 = jedn(A(sg, 0, 0)-o1*o1[0]*sg); o3 = np.cross(o1, o2); o3 = o3*(-np.sign(o3[1])); OT = S(('Left' if sg > 0 else 'Right')+' kidney', ('Left' if sg > 0 else 'Right')+' adrenal gland')
    def nad_nerka(fi, prz, o=3.2):                                                    # fi: 0 = biegun górny, 90 = brzeg boczny, 180 = biegun dolny, −90 = wnęka; prz = wychylenie do przodu
        d = jedn(o1*np.cos(np.radians(fi))+o2*np.sin(np.radians(fi))+o3*prz); q, _, _ = M.m.ray.intersects_location([c0], [d])
        if len(q): return q[np.linalg.norm(q-c0, axis=1).argmax()]+d*o
        q, _, n = M.najblizej(c0+d*45); return q[0]+n[0]*o
    for c, (u, L) in enumerate([(u_g, [(-48, 1.), (-22, .95), (8, .8), (35, .55), (58, .3), (78, .1), (96, 0)]), (u_d, [(-140, .95), (-172, .8), (160, .5), (142, .3), (125, .15), (108, .05), (96, 0)])], 1):
        s = wez(pien, u); P = [s]+([s+A(0, -5.5, -4.5), s+A(sg*2.5, -7, -11)] if c == 2 else [s+A(sg*1.5, -4.5, 4.5)])+[nad_nerka(*q) for q in L]                   # łukiem przed gałęziami wnęki
        P = rowno(krzywa(P, 2.), 3.); K = P[-1].copy(); P = np.vstack([P[:7], po_powierzchni(P[7:], OT, 2.6)]); P[-1] = K; P = gladz(P, None, 3.); W = D('t-nerkowa--gg-torebki-tluszczowej', P, (.8, .65, .5), cz=c, p=3, krok=3., wezel=(pien, u), widok=[60*sg, 8], **k)
        for i, u_ in enumerate((.42, .56, .7, .84)):                                    # gałązki torebkowe na przednią i tylną powierzchnię
            s = wez(W, u_); t = jedn(wez(W, u_+.05)-s); q, _, nn = M.najblizej(s); b = np.cross(nn[0], t)*(1 if i % 2 else -1); H = chod(M, s, t*.55+b, 15+4*(i % 3), .36, faza=i+c); H = H+M.najblizej(H)[2]*np.linspace(0, 1.4, len(H))[:, None]
            D('t-nerkowa--gg-torebki-tluszczowej', H, (.45, .35), od='t-nerkowa--gg-torebki-tluszczowej', cz=c*10+i, p=4, krok=2.8, wezel=(W, u_), **k)
boczne_nerki('L', 1, NEL, 'FJ3481', 29, [(27.5, -110.5, 960), (28.5, -112, 950)], .55, .42)
boczne_nerki('P', -1, NEP, 'FJ3581', -33, [(-27, -104, 984), (-29.5, -105.8, 974), (-31, -107, 964)], .55, .72)

# ---- tt. lędźwiowe I–IV: po trzonie, za m. lędźwiowym większym, między mm. brzucha; g. grzbietowa i g. rdzeniowa
SKO = {1: S('Left external oblique'), -1: S('Right external oblique')}
def trzon(nazwa, z, sg, odst=2., poch=.3):
    """obrys trzonu na wysokości z (z pochyleniem), po stronie sg, od przodu do nasady łuku"""
    m = trimesh.Trimesh(*siatka(nazwa), process=False); c = A(0, -92, z); W = []
    for a in np.radians([12, 30, 50, 72, 95, 112]):
        d = A(sg*np.sin(a), -np.cos(a), -poch*(a/2)); q, _, _ = m.ray.intersects_location([c], [d]); q = q[np.argsort(np.linalg.norm(q-c, axis=1))]
        if len(q): W.append(q[-1 if a < 1.7 else 0]+jedn(d)*odst)
    return np.array(W)
PODZ = lambda th: float(np.interp(th, [56.7, 69.2, 80.5, 92.1, 104.8, 117], [1017, 1005, 995, 985, 970, 955]))           # wysokość t. podżebrowej (region klatka) w kącie th wokół osi (0; −100)
OPAD = {1: (11, 1009), 2: (21, 996), 3: (30, 979)}                          # odstęp pod t. podżebrową [mm] w ścianie bocznej i wysokość przy x = 68
POZ = [('First lumbar vertebra', 1058, 1038, 1.0), ('Second lumbar vertebra', 1025, 1011, 1.0), ('Third lumbar vertebra', 989, 984, .95), ('Fourth lumbar vertebra', 957, 957, .9)]
for n, (kr, z, zg, r) in enumerate(POZ, 1):
    for sg, str_ in ((1, 'L'), (-1, 'P')):
        T = trzon(kr, z, sg, 2.2, (z-zg)/65); T = T[T[:, 0]*sg > (3 if sg > 0 else 0)]; T = np.array([t for t in T if t[0]*sg > 6 or t[1] < -105]); a = ao(z+2); yT = T[-1][1]
        k = [(24, -66, zg+3), (36, -56.5, zg)] + ([(52, -50.5, zg*.45+OPAD[n][1]*.55), (68, -47, OPAD[n][1])] if n < 4 else [(52, -62, zg+2), (68, -56, zg+4)])
        P = [a, *T]+[(sg*x, y, zz_) for x, y, zz_ in k if -y < -T[-1][1]+2]; koniec = []
        for th in ((68, 78, 90, 102, 113) if n < 4 else (66, 76, 86)):                       # łuk na wewnętrznej powierzchni m. skośnego brzucha zewnętrznego
            c = A(0, -100, PODZ(th)-OPAD[n][0] if n < 4 else zg+5-(th-62)*.22-max(0, th-80)*.25); d = A(sg*np.sin(np.radians(th)), np.cos(np.radians(th)), 0); q = SKO[sg].promien(c, d)
            if len(q): koniec.append(q[0]-d*3.5)
        P = np.vstack([krzywa(P, 4.), krzywa(koniec, 4.)[1:]]); P = np.vstack([P[:1], gladz(po_powierzchni(rowno(P[1:], 4.), S(*KREGI), 1.6), None, 1.6)])
        W = D('tt-ledzwiowe', fala(P, .5, 40, n), (r*1.05, r*.9, r*.75, r*.5, .4), strona=str_, lustro=False, cz=n, p=2, krok=3.2, **({'widok': [160*sg, 8]} if n == 1 else {}))
        j = int(np.argmin(np.linalg.norm(W-A(sg*25, -65, zg+3), axis=1))); s = W[j]                          # g. grzbietowa: do tyłu między wyrostkami poprzecznymi, do mięśni grzbietu
        xg = 24+4.5*(n == 4); G = D('tt-ledzwiowe', po_powierzchni([s, (sg*xg, s[1]+8, zg-1), (sg*xg, s[1]+20, zg-4), (sg*xg, s[1]+32, zg-8), (sg*(xg+3), s[1]+43, zg-15)], S(*KREGI), 1.7), (.8, .65, .4), od='tt-ledzwiowe', strona=str_, lustro=False, cz=10+n, p=3, krok=2.8, wezel=(W, s))
        D('tt-ledzwiowe', [wez(G, .55), wez(G, .55)+A(sg*7, 7, -4), wez(G, .55)+A(sg*16, 13, -11), wez(G, .55)+A(sg*22, 15, -20)], (.55, .36), od='tt-ledzwiowe', strona=str_, lustro=False, cz=20+n, p=4, krok=2.8, wezel=(G, .55))
        D('tt-ledzwiowe', [G[1], G[1]+A(-sg*5, 1.5, .5), (sg*13, -66, zg+1), (sg*8.5, -64, zg+3)], (.45, .36), od='tt-ledzwiowe', strona=str_, lustro=False, cz=30+n, p=4, krok=2.2, wezel=(G, G[1]), w_kosci=True)

# ---- t. jądrowa (mężczyzna) i t. jajnikowa (kobieta)
ME, MA = S('Left ureter'), S('Right ureter')
for str_, sg, f, kat in (('L', 1, 'FJ3532', 25), ('P', -1, 'FJ3617', -20)):
    P, _ = B(f, od=ao(1026)); st = np.vstack([ao(1031), ao(1027, kat, .75), ao(1021.5, kat, 1.06)]); P = P[P[:, 2] < 1010] if sg > 0 else P[P[:, 2] < 1012]; W = D('t-jadrowa-t-jajnikowa', fala(np.vstack([st, P[::2], P[-1]]), .8, 46, sg), (.95, .9, .85, .7), strona=str_, lustro=False, cz=1, plec='m', p=1, krok=4.5, widok=[0, 0])
    J_ = S('Left testis' if sg > 0 else 'Right testis'); e = W[-1]
    for c, (u, kier) in enumerate([(.955, (0, .2, -1)), (.965, (sg, -.3, -.7)), (.975, (-sg, .2, -.8))], 2): s = wez(W, u); D('t-jadrowa-t-jajnikowa', chod(J_, s, kier, 20, .4), (.55, .36), od='t-jadrowa-t-jajnikowa', strona=str_, lustro=False, cz=c, plec='m', p=4, krok=2.5, wezel=(W, u))
    g = P[P[:, 2] > 893][::2]; kon = [(sg*52, -77, 885), (sg*51.5, -69.5, 871), (sg*50, -63.5, 858)]                 # przez kresę graniczną, w więzadle wieszadłowym do końca jajowodowego jajnika (47,5; −66; 843)
    W = D('t-jadrowa-t-jajnikowa', fala(np.vstack([st, g, kon, [sg*46.5, -66, 851.5], [sg*44, -70, 845], [sg*44, -71, 834]]), .8, 40, sg), (.95, .9, .85, .7), strona=str_, lustro=False, cz=11, plec='k', p=1, krok=4.)
    for c, (u, t) in enumerate([(.945, (47.5, -67.5, 849)), (.965, (47.5, -67, 842)), (.985, (47.5, -67, 835))], 12): s = wez(W, u); q = A(sg*t[0], t[1], t[2]); D('t-jadrowa-t-jajnikowa', [s, s*.5+q*.5+A(0, 1, 1), q], (.5, .36), od='t-jadrowa-t-jajnikowa', strona=str_, lustro=False, cz=c, plec='k', p=4, krok=2., wezel=(W, u))
exec(open(__file__.rsplit('/', 1)[0]+'/brzuch_trzewne.py').read())
def scal(id, a, b):
    """pień cz=a i jego gałąź cz=b (odchodząca z końca pnia) jako jedno ciągłe naczynie – pień nie urywa się, gdy widać tylko główne egzemplarze"""
    x, y = (next(c for c in R.n if c['id'] == id and c['cz'] == q) for q in (a, b)); P, Q = (np.array(c['os']).reshape(-1, 3) for c in (x, y)); j = int(np.linalg.norm(P-Q[0], axis=1).argmin())
    if np.linalg.norm(P[j]-Q[0]) > .03 or j < len(P)-3: print('nie scalam', id, a, b, j, len(P)); return
    x['os'] = [round(float(v), 2) for v in np.vstack([P[:j+1], Q[1:]]).ravel()]; x['r'] = x['r'][:j+1]+y['r'][1:]; R.n.remove(y)
for q in (('t-okreznicza-prawa', 1, 2), ('t-okreznicza-srodkowa', 1, 3), ('t-okreznicza-lewa', 1, 2), ('t-kretniczo-okreznicza', 1, 3), ('tt-esicze', 1, 21), ('tt-esicze', 2, 22), ('tt-esicze', 3, 13), ('t-odbytnicza-gorna', 1, 2),
          ('t-pecherzykowa', 1, 2), ('t-trzustkowo-dwunastnicza-dolna', 1, 2)): scal(*q)
for c in [c for c in R.n if c.get('p') == 4 and zgiecie(np.array(c['os']).reshape(-1, 3)) > 54]:                 # pojedyncze drobne gałązki, które zawracają w miejscu – bez nich
    P = np.array(c['os']).reshape(-1, 3)
    if not any(e is not c and np.linalg.norm(P[1:]-e['os'][:3], axis=1).min() < .03 for e in R.n): print('odrzucona gałązka', c['id'], c['str'], c['cz']); R.n.remove(c)
for c in R.n:                                                                            # ostatnie ostre załamania: miejscowe wygładzenie
    P = np.array(c['os']).reshape(-1, 3); n_ = 0
    while zgiecie(P) > 54 and n_ < 25: P = gladz(P, None, 1.); n_ += 1
    if n_: c['os'] = [round(float(x), 2) for x in P.ravel()]
def wygnij(id, str_, cz, wek, u0, u1):                                                  # łagodne odchylenie odcinka u0–u1 (ułamki długości) o wektor wek
    c = next(c for c in R.n if (c['id'], c['str'], c['cz']) == (id, str_, cz)); P = np.array(c['os']).reshape(-1, 3); u = dl(P)/dl(P)[-1]; P = P+(np.sin(np.pi*np.clip((u-u0)/(u1-u0), 0, 1))**2)[:, None]*A(*wek); c['os'] = [round(float(x), 2) for x in P.ravel()]
wygnij('t-nerkowa', 'L', 9, (0, -3.6, 1.), 0, .75); wygnij('t-nerkowa', 'L', 8, (0, -1.6, -2.2), 0, .8)      # gałęzie przednie przed pniem i gałęzią tylną
from k3_odsun import odsun, kikuty                                                              # KONTROLA-3: naczynia, które się przenikały
odsun(R, ('tt-jelita-czczego-i-kretego', 'S', 159), [('kd', 't-nabrzuszna-dolna', 'L', 0)], .8)
for s_ in 'LP': odsun(R, ('t-jadrowa-t-jajnikowa', s_, 1), [('kd', 't-biodrowa-zewnetrzna', s_, 0), ('kd', 't-okalajaca-biodro-gleboka', s_, 0), ('kd', 't-dzwigacza-jadra', s_, 0), ('miednica', 't-nasieniowodu-t-maciczna', s_, 2)], .4)
odsun(R, ('t-okreznicza-srodkowa', 'S', 107), [(None, 't-zoladkowo-sieciowa-prawa', 'S', 1)], .4)
odsun(R, ('t-zoladkowo-sieciowa-prawa', 'S', 8), [(None, 't-okreznicza-srodkowa', 'S', 1)], .4)
kikuty(R)
R.zapisz()
