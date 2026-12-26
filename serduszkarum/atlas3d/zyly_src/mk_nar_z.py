"""Pomoce regionów miednica i kd (żyły): układanie obok tętnic i kości, żyły skórne pod skórą, pary z mostkami, drzewka towarzyszące, sploty-siatki.
Tętnice brane z dane3d.json (po sklejeniu, prawdziwe strony). R.n dostaje osie z dokładnymi węzłami: gałąź zaczyna się w wierzchołku osi rodzica."""
import sys, os
_T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [_T+'/lib', _T+'/tetnice_src']; from zyly import *
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter1d as gf
import trimesh
def _najblizej(s, P):
    """szybki najbliższy punkt siatki: drzewo kd na środkach i wierzchołkach trójkątów + dokładny rzut na kandydatów"""
    P = np.atleast_2d(np.array(P, float))
    if not hasattr(s, 'kd'):
        V, F = s.m.vertices, s.m.faces; a, b, c = (np.asarray(V[F[:, k]]) for k in range(3)); L = [(a*x+b*y+c*z)/(x+y+z) for x, y, z in ((1, 1, 1), (4, 1, 1), (1, 4, 1), (1, 1, 4), (0, 1, 1), (1, 0, 1), (1, 1, 0))]; s.kd = cKDTree(np.vstack(L)); s.nf = len(F); s.tr = np.asarray(s.m.triangles)
    _, i = s.kd.query(P, k=24); f = i % s.nf; X = np.repeat(P, 24, axis=0); q = trimesh.triangles.closest_point(s.tr[f.ravel()], X); d = np.linalg.norm(q-X, axis=1).reshape(-1, 24); j = d.argmin(1); r = np.arange(len(P)); return q.reshape(-1, 24, 3)[r, j], d[r, j], np.asarray(s.m.face_normals)[f[r, j]]
Pow.najblizej = _najblizej
def siec_(v, t): p = object.__new__(Pow); p.m = trimesh.Trimesh(np.asarray(v, float), np.asarray(t), process=False); return p
# ── tętnice (właściwe strony) próbkowane co 1 mm
_D = json.load(open(T3+'/dane3d.json'))['e']; _X, _R, _I, _PL, TET = [], [], [], [], {}
for c in _D:
    P = np.array(c['os'], float).reshape(-1, 3)/20; r = np.array(c['r'], float)/50; TET[c['i'], c['s'], c.get('cz', 0)] = (P, r, c.get('plec'))
    if P[:, 2].min() > 1060: continue
    Q = rowno(P, 1.); _X.append(Q); _R.append(np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)); _I += [c['i']]*len(Q); _PL += [{'m': 1, 'k': 2}.get(c.get('plec'), 0)]*len(Q)
TX, TR, TI, TPL = np.vstack(_X), np.concatenate(_R), np.array(_I), np.array(_PL); TK = cKDTree(TX)
_m = TX[:, 0] < -2; LX, LR, LI, LPL = np.vstack([TX, TX[_m]*[-1, 1, 1]]), np.r_[TR, TR[_m]], np.r_[TI, TI[_m]], np.r_[TPL, TPL[_m]]; LK = cKDTree(LX)          # dla żył odbijanych na prawo: przeszkody z obu stron
KPL = {'m': 1, 'k': 2, None: 0}
class Reg: pass
G = Reg(); G.R = None; G.nr = 0                                              # G.R = bieżący Region
def region(n): G.R = Region(n); return G.R
def luk(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
def rr(r, n): r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
def oska(c): return np.array(c['os'], float).reshape(-1, 3)
def jedn(v): v = np.array(v, float); return v/max(np.linalg.norm(v), 1e-9)
def tet(id, cz=0, st='L'): q = TET.get((id, st, cz)) or TET.get((id, 'S', cz)); return q[0].copy(), q[1].copy()
def tczs(id, st='L'): return sorted(k[2] for k in TET if k[0] == id and k[1] in (st, 'S'))
def odcinek(P, a, b, krok=1.5):
    """fragment osi: a, b = ułamek (0–1) albo punkt (najbliższy wierzchołek)"""
    P = np.array(P, float); d = luk(P); f = lambda u: u*d[-1] if np.isscalar(u) else d[int(np.linalg.norm(P-np.array(u, float), axis=1).argmin())]; s = np.linspace(f(a), f(b), max(3, int(abs(f(b)-f(a))/krok)+1)); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], 1)
def szuk(id, st=None, cz=None, plec=None):
    return [c for c in G.R.n+OBCE if c['id'] == id and (st is None or c['str'] in (st, 'S')) and (cz is None or c['cz'] in np.atleast_1d(cz)) and not (plec and c.get('plec') and c['plec'] != plec)]
OBCE = []                                                                    # żyły innych regionów (rodzice / przeszkody)
def obce(*regiony, ids=None):
    for r in regiony:
        for c in json.load(open(f'{T3}/zyly/{r}.json'))['nacz']:
            if (ids is None or c['id'] in ids) and c['cz'] < 900 and min(c['os'][2::3]) < 1060:           # cz 9xx = zespolenia dodane na końcu (_kz1_zespolenia.py), nie są przeszkodami
                OBCE.append(c); _dop(c)
                if c['str'] == 'L' and c.get('lustro', True): _dop(dict(c, str='P', os=(oska(c)*[-1, 1, 1]).ravel().tolist()))
                if c['str'] == 'P': _dop(dict(c, str='l', os=(oska(c)*[-1, 1, 1]).ravel().tolist()))
def wz(id, p, st=None, cz=None, plec=None, pomin=1):
    """wierzchołek osi żyły id najbliższy p: (punkt, promień); p liczba = na tej wysokości z"""
    nb = None
    for c in szuk(id, st, cz, plec):
        P = oska(c); d = abs(P[:, 2]-p) if np.isscalar(p) else np.linalg.norm(P-np.array(p, float), axis=1); d = d.copy(); d[:pomin] += 4; j = int(d.argmin())
        if nb is None or d[j] < nb[0]: nb = (d[j], P[j], c['r'][j])
    assert nb is not None, (id, st, cz, plec); return nb[1].copy(), float(nb[2])
# ── własne żyły jako przeszkody (przyrostowo)
_VX, _VR, _VN, _VP = [np.zeros((0, 3))], [np.zeros(0)], [np.zeros(0, int)], [np.zeros(0, int)]; _VC = []; _VK = [None, 0]
def _dop(c): P = oska(c); Q = rowno(P, 1.2); _VX.append(Q); _VR.append(rr(c['r'], len(Q))); _VN.append(np.full(len(Q), len(_VC))); _VP.append(np.full(len(Q), KPL[c.get('plec')])); _VC.append(c)
def _drz():
    if _VK[1] != len(_VX): _VK[0] = (cKDTree(np.vstack(_VX)), np.vstack(_VX), np.concatenate(_VR), np.concatenate(_VP)); _VK[1] = len(_VX)
    return _VK[0]
# ── skóra
def skora_():
    if not hasattr(G, 'SK'):
        z = np.load(T3+'/cache/mk_skora_zewn.npz'); G.SK = siec_(z['v'], z['t']); G.vn = normalne(z['v'].astype(float), z['t']); G.vk = cKDTree(z['v'])
    return G.SK
def skora(P):
    """najbliższy punkt skóry, głębokość pod nią (+ = pod skórą), gładka normalna na zewnątrz"""
    S = skora_(); P = np.atleast_2d(np.array(P, float)); q, d, n = S.najblizej(P); _, i = G.vk.query(q, k=8); m = G.vn[i].sum(1); m /= np.linalg.norm(m, axis=1)[:, None]; return q, -d*np.sign(np.einsum('ij,ij->i', P-q, n)+1e-9), m
def ks(sr, kier, gl=3.):
    """punkt gl mm pod skórą na promieniu z punktu sr w stronę kier (pierwsze trafienie zewnętrznej ściany)"""
    S = skora_(); k = jedn(kier); h = S.promien(sr, k); assert len(h), (sr, kier); return h[0]-k*gl
# ── kości
KUD = Pow(['re:^Left (hip bone|femur)$', 'Sacrum', 're:^(Fourth|Fifth) lumbar vertebra$', 'Coccyx'], lekko=14000)
KKO = Pow(['re:^Left (femur|tibia|fibula|patella)$'], lekko=16000)
# ── układanie osi
def odsun_n(P, r, luz, stale, bez=(), pl=0, wezly=(), zyly=True, lu=False):
    """jeden krok odsunięcia punktów osi od tętnic i od już narysowanych żył; wezly = punkty, przy których wolno dotykać żył. Krótkie zetknięcie (skrzyżowanie) odsuwa się w całości w jedną stronę"""
    TK, TX, TR, TI, TPL = (globals()[a] for a in (('LK', 'LX', 'LR', 'LI', 'LPL') if lu else ('TK', 'TX', 'TR', 'TI', 'TPL'))); n = len(P); L = TK.query_ball_point(P, r+6.+luz); KV = _drz() if zyly and len(_VX) > 1 else None; LV = KV[0].query_ball_point(P, r+7.) if KV else None; U = np.zeros_like(P); H = np.zeros(n); X = np.zeros_like(P)
    for i in range(n):
        if stale[i]: continue
        J = np.array(L[i], int)
        if len(J): J = J[(TPL[J]*pl != 2)&((~np.isin(TI[J], list(bez))) if len(bez) else True)]
        if len(J):
            v = P[i]-TX[J]; d = np.linalg.norm(v, axis=1); g = TR[J]+r[i]+luz-d; k = int(g.argmax())
            if g[k] > .02: H[i], U[i], X[i] = g[k], v[k]/max(d[k], 1e-6), TX[J[k]]
        if LV is not None and len(LV[i]) and all(np.linalg.norm(P[i]-w) > q for w, q in wezly):
            J = np.array(LV[i], int); J = J[KV[3][J]*pl != 2]
            if len(J):
                v = P[i]-KV[1][J]; d = np.linalg.norm(v, axis=1); g = KV[2][J]+r[i]+.25-d; k = int(g.argmax())
                if g[k]*.8 > max(.02, H[i]): H[i], U[i], X[i] = g[k]*.8, v[k]/max(d[k], 1e-6), KV[1][J[k]]
    M = P.copy(); i = 0
    while i < n:
        if H[i] <= .02: i += 1; continue
        j = i
        while j+1 < n and H[j+1] > .02: j += 1
        m = i+int(H[i:j+1].argmax()); t = jedn(P[min(m+1, n-1)]-P[max(m-1, 0)])
        if j-i <= 9 and (U[i]@U[j] < .3 or j-i < 2):
            v = P[m]-X[m]; v = v-t*(v@t)
            if np.linalg.norm(v) < .12: v = np.cross(t, [.35, .6, .7]); v *= np.sign(v[1]+1e-9)
            v = jedn(v); a0, a1 = max(i-2, 0), min(j+2, n-1); w = np.exp(-((np.arange(a0, a1+1)-m)/max(1.5, (j-i+1)*.6))**2)*~np.asarray(stale)[a0:a1+1]; M[a0:a1+1] += v*(H[m]*w)[:, None]
        else: M[i:j+1] += U[i:j+1]*H[i:j+1, None]
        i = j+1
    return M, bool((H > .02).any())
def uloz(P, r, S_=None, o=.4, luz=.3, n=14, st0=0., st1=0., bez=(), g=.7, krok=None, pl=0, wezly=(), zyly=True, dal=None, lu=False):
    """oś ≥ r+o od powierzchni S_ (Pow albo lista) i ≥ r+r_t+luz od tętnic i żył; pierwsze st0 i ostatnie st1 mm bez zmian; dal = największe odsunięcie"""
    r0 = float(np.max(np.atleast_1d(r))); P = rowno(P, krok or max(1., min(2., r0*1.2))); P0 = P.copy(); q = rr(r, len(P)); l = luk(P); st = (l <= st0) | (l >= l[-1]-st1); st[0] = True; st[-1] = st[-1] and st1 > 0; S_ = [] if S_ is None else S_ if isinstance(S_, (list, tuple)) else [S_]
    for i in range(n):
        ruch = False
        for S in S_:
            p, d, nn = S.najblizej(P); z = d*np.sign(np.einsum('ij,ij->i', P-p, nn)+1e-9); m = (z < q+o-.05) & (z > -9) & ~st
            if m.any(): P = P.copy(); P[m] = p[m]+nn[m]*(q[m]+o)[:, None]; ruch = True
        P, u = odsun_n(P, q, luz, st, bez, pl, wezly, zyly, lu); ruch |= u
        if dal: g_ = P-P0; ng = np.linalg.norm(g_, axis=1); P = P0+g_*np.minimum(1, dal/np.maximum(ng, 1e-6))[:, None]
        if not ruch: break
        F = P[st].copy(); P = gladz(P, None, g*(1-i/n)+.15) if i < n-1 else P; P[st] = F
    return P
def fala(P, amp, dl, ziarno=1, n=None):
    """łagodne falowanie osi, gasnące na końcach; n = normalna (domyślnie: skóra), None w głębi → dwie płaszczyzny"""
    P = rowno(P, 1.5); l = luk(P); g = np.random.default_rng(ziarno); w = sum(np.sin(2*np.pi*l/(dl*k)+g.uniform(0, 6.28))*a for k, a in ((1, .5), (1.7, .7), (.61, .3))); w *= np.clip(np.minimum(l, l[-1]-l)/(dl*.5), 0, 1)
    N = skora(P)[2] if isinstance(n, str) else np.tile(np.array([.4, .8, .45] if n is None else n, float), (len(P), 1)); T = np.gradient(P, axis=0); B = np.cross(T, N); B /= np.maximum(np.linalg.norm(B, axis=1), 1e-9)[:, None]; return P+B*(amp*w)[:, None]
def skorna(P, r, gl=1.8, k0=True, k1=False, n=5, wyg=1.6, krok=2., doj=12.):
    """żyła skórna: oś r+gl mm pod powierzchnią skóry; k0/k1 = koniec nieruchomy z miękkim dojściem na odcinku doj"""
    P = rowno(P, krok); q = rr(r, len(P)); W = np.ones(len(P)); l = luk(P)
    if k0: W = W*np.clip(l/doj, 0, 1)
    if k1: W = W*np.clip((l[-1]-l)/doj, 0, 1)
    for i in range(n):
        s, _, m = skora(P); m = gf(m, 2.5, axis=0, mode='nearest') if len(P) > 4 else m; m /= np.linalg.norm(m, axis=1)[:, None]; X = s-m*(q+gl)[:, None]; P2 = P+(X-P)*W[:, None]; P2 = gladz(P2, None, wyg if i < n-1 else .6); P2[0], P2[-1] = (P[0] if k0 else P2[0]), (P[-1] if k1 else P2[-1]); P = P2
    return P
def zgr(r, n, ziarno, moc=.09, co=7):
    q = rr(r, n); g = np.random.default_rng(ziarno); x = np.arange(n, dtype=float)
    for c in np.arange(g.uniform(1, co), n, co): q = q*(1+moc*g.uniform(.4, 1)*np.exp(-((x-c)/1.3)**2))
    return q
def lagodz(P, krok, prog=38., ile=14):
    """wycina pętelki i zygzaki, potem łagodzi ostre załamania (końce bez zmian)"""
    P = rowno(P, 1.) if luk(P)[-1] > 6 else rowno(P, .5)
    for _ in range(6):
        l = luk(P); nb = None
        for i in range(len(P)-4):
            m = np.where((l > l[i]+3.) & (l < l[i]+18))[0]
            if not len(m): continue
            q = np.linalg.norm(P[m]-P[i], axis=1)/(l[m]-l[i]); j = int(q.argmin())
            if q[j] < .5 and (nb is None or q[j] < nb[0]): nb = (q[j], i, int(m[j]))
        if nb is None: break
        P = rowno(np.vstack([P[:nb[1]+1], P[nb[2]:]]), 1.)
    for _ in range(ile):
        Q = rowno(P, krok); T = np.diff(Q, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; w = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1)))
        if not len(w) or w.max() < prog: break
        d = np.linalg.norm(P-Q[int(w.argmax())+1], axis=1); g = np.exp(-(d/max(3., krok*2))**2)[:, None]; P = P*(1-g)+gladz(P, None, 2.)*g
    return P
def surowo(id, P, r, st='L', cz=0, od=None, **k):
    """zapis osi bez próbkowania (wierzchołki = węzły splotu)"""
    P = np.round(np.array(P, float), 2); c = dict(id=id, str=st, cz=cz, od=od or TT[id]['od'], zr='wlasne', **k, os=[float(x) for x in P.ravel()], r=[round(float(x), 2) for x in rr(r, len(P))]); assert id in TT, id; G.R.n.append(c); _dop(c)
    if st == 'L' and k.get('lustro', True): _dop(dict(c, str='P', os=(P*[-1, 1, 1]).ravel().tolist()))
    return P
def dod(id, P, r, st='L', cz=0, od=None, bul=.08, krok=None, **k):
    r0 = float(np.atleast_1d(r)[0]); kr = krok or min(3.4, max(1.4, r0*1.5)); P = lagodz(P, kr); P = rowno(P, kr); G.nr += 1; return surowo(id, P, zgr(r, len(P), G.nr, bul) if bul else r, st=st, cz=cz, od=od, **k)
def przy(P, p0, dl=None):
    """przesuwa początek osi do p0 z wygaszeniem"""
    P = rowno(P, 1.2); d = np.linalg.norm(p0-P[0]); z = dl or max(6., 3.*d); w = np.clip(1-luk(P)/z, 0, 1)**2; return P+(np.array(p0)-P[0])*w[:, None]
def zyla(id, P, r, kot=None, kon=None, st='L', cz=0, od=None, S_=KUD, o=.4, luz=.3, plec=None, wol0=None, wol1=None, uklad=True, dal=None, rkon=True, bez=(), g=.7, **k):
    """żyła przez punkty P. kot = (id_rodzica, punkt|z[, cz]) – pierwszy punkt trafia w wierzchołek osi rodzica; kon = to samo dla końca (zespolenie). Potem odsuwanie od kości S_, tętnic i żył."""
    P = rowno(krzywa(np.array(P, float), 1.), 1.2); w = []; r = np.atleast_1d(np.array(r, float))
    if kot is not None:
        p0, r0 = wz(kot[0], kot[1] if kot[1] is not None else P[0], st if st != 'S' else None, *(kot[2:3] or [None]), plec=plec); P = przy(P, p0); r = np.minimum(r, r0*.97); w.append((p0, r0+r[0]*1.3+2.5)); od = od or kot[0]
    if kon is not None:
        p1, r1 = wz(kon[0], kon[1] if kon[1] is not None else P[-1], st if st != 'S' else None, *(kon[2:3] or [None]), plec=plec); P = przy(P[::-1], p1)[::-1]; w.append((p1, r1+r[-1]*1.3+2.5))
        if rkon: r = r.copy(); r[-1] = min(r[-1], r1*.97)
    if uklad: P = uloz(P, r, S_, o, luz, st0=wol0 if wol0 is not None else (r0+.8 if kot else 0.), st1=wol1 if wol1 is not None else (r1+.8 if kon else 0.), bez=bez, pl=KPL[plec], wezly=w, dal=dal, g=g, lu=st == 'L' and k.get('lustro', True))
    if plec: k['plec'] = plec
    return dod(id, P, r, st=st, cz=cz, od=od, **k)
def kierN(N, n):
    """N: wektor albo lista [(ułamek, wektor), …] → pole po n punktach"""
    if np.isscalar(N[0]): return np.tile(np.array(N, float), (n, 1))
    u = [q[0] for q in N]; V = np.array([jedn(q[1]) for q in N]); x = np.linspace(0, 1, n); return np.stack([np.interp(x, u, V[:, k]) for k in range(3)], 1)
def obokN(P, r, rz, N, odstep=.35):
    """oś obok tętnicy P (promienie r) w stronę N (wektor / lista (ułamek, wektor)), prostopadle do tętnicy"""
    P = np.array(P, float); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; N = kierN(N, len(P)); N = N-T*np.einsum('ij,ij->i', N, T)[:, None]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; N = gf(N, 2, axis=0, mode='nearest'); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
    return P+N*(rr(r, len(P))+rr(rz, len(P))+odstep)[:, None]
def przod(x, z, gl=4.): h = skora_().promien((x, -320., z), (0, 1, 0)); return h[0]+np.array([0, gl, 0])
def tow(id, t, tcz, rz, N, kot, cz=0, zakres=(0., 1.), doj=(), st='L', plec=None, skok=0., falo=0., **k):
    """żyła towarzysząca tętnicy t (egz. tcz) po stronie N; doj = punkty dojścia do rodzica (od ujścia); skok = ile mm początku tętnicy pominąć"""
    P, r = tet(t, tcz, st); d = luk(P); m = (d >= zakres[0]*d[-1]+skok-1e-6)&(d <= zakres[1]*d[-1]+1e-6); P, r = P[m], r[m]; Q = rowno(P, 1.5); r = rr(r, len(Q)); Q = obokN(Q, r, rz, N)
    if falo: Q = fala(Q, falo, 26., cz+3)
    if len(doj): Q = np.vstack([np.array(doj, float).reshape(-1, 3), Q[2:]])
    return zyla(id, Q, rz, kot=kot, st=st, cz=cz, plec=plec, **k)
def mostki(id, A, B, tP, tr, r, cz0, co=26., od=None, st='L', ziarno=1, pocz=0., **k):
    """poprzeczne zespolenia między dwiema żyłami towarzyszącymi, na przemian przed i za tętnicą; końce dokładnie w wierzchołkach"""
    g = np.random.default_rng(ziarno); L = luk(A); cz = cz0; KB = cKDTree(B); KT = cKDTree(tP); j = 0
    for s in np.arange(max(co*.55, pocz), L[-1]-co*.3, co):
        i = int(np.argmin(abs(L-s-g.uniform(-.2, .2)*co))); i = min(max(i, 1), len(A)-2); a = A[i]; d, ib = KB.query(a+jedn(A[i+1]-A[i-1])*g.uniform(-3, 3)); b = B[ib]
        if d > 22 or ib in (0,): continue
        t0 = KT.query((a+b)/2)[1]; T = jedn(A[i+1]-A[i-1]); n = jedn(np.cross(T, b-a))*(1 if j % 2 else -1); c = tP[t0]; h = float(np.interp(t0, np.arange(len(tr)), tr))+r+.35
        if np.linalg.norm((a+b)/2-c) > 6: P = krzywa(np.array([a, (a+b)/2+n*r, b]), .8)
        else:
            c = c+T*((a+b)/2-c).dot(T); va, vb = a-c, b-c; f = lambda v: np.arctan2(v@n, v@jedn(b-a)); x0, x1 = f(va), f(vb); x0 = x0 if x0 > -.6 else x0+2*np.pi; x0 = max(x0, np.pi*.6) if x0 > 0 else np.pi; u = np.linspace(0, 1, 9); th = x0+(x1-x0)*u; e = jedn(b-a); e = jedn(e-T*(e@T)); ro = np.maximum(np.linalg.norm(va)*(1-u)+np.linalg.norm(vb)*u, 0); ro = ro*(1-np.sin(np.pi*u))+np.maximum(h, .55*ro)*np.sin(np.pi*u); P = c+(np.cos(th)[:, None]*e+np.sin(th)[:, None]*n)*ro[:, None]+T*(((va@T)*(1-u)+(vb@T)*u)[:, None]); P[0], P[-1] = a, b; P = krzywa(P, .8)
        P = rowno(lagodz(P, max(1., r*1.4), 34., 24), max(1., r*1.4)); T_ = np.diff(P, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; o_ = np.degrees(np.arccos(np.clip((T_[1:]*T_[:-1]).sum(1), -1, 1))).max() if len(P) > 2 else 0
        if o_ > 52: P = rowno(krzywa(np.array([a, (a+b)/2+n*r*.8, b]), .8), max(1., r*1.4))
        surowo(id, P, r, st=st, cz=cz, od=od or id, **k); cz += 1; j += 1
    return cz
def dwie(id, t, tcz, rz, N, kot, cz=0, zakres=(0., 1.), pien=8., doj=(), co=26., rm=.55, st='L', plec=None, dalej=None, dalejB=None, rB=.88, N2=None, tP=None, czB=None, czM=None, kotB=None, **k):
    """dwie żyły towarzyszące tętnicy t, blisko ujścia jeden pień (pien mm), poprzeczne mostki. dalej = końce, do których przedłużyć. Zwraca (A, B, następny cz)"""
    P, r = tP if tP is not None else tet(t, tcz, st); d = luk(P); m = (d >= zakres[0]*d[-1])&(d <= zakres[1]*d[-1]+1e-6); P, r = P[m], r[m]; Q = rowno(P, 1.5); r = rr(r, len(Q)); rz_ = np.atleast_1d(np.array(rz, float)); QA = obokN(Q, r, rz, N); QB = obokN(Q, r, rz_*rB, N2 if N2 is not None else [(q[0], -np.array(q[1], float)) for q in N] if not np.isscalar(N[0]) else -np.array(N, float))
    if len(doj): QA = np.vstack([np.array(doj, float).reshape(-1, 3), QA[2:]])
    if dalej is not None: QA = np.vstack([QA[:-2], np.array(dalej, float).reshape(-1, 3)])
    A = zyla(id, QA, rz, kot=kot, st=st, cz=cz, plec=plec, **k); LA = luk(A); ip = int(np.argmin(abs(LA-pien))); LQ = luk(QB); QB = QB if kotB else QB[LQ >= max(4., pien)] if not len(doj) else QB[LQ >= 5.]; czB = cz+1 if czB is None else czB; czM = cz+30 if czM is None else czM
    if dalejB is not None: QB = np.vstack([QB[:-2], np.array(dalejB, float).reshape(-1, 3)])
    kw = {a: b for a, b in k.items() if a not in ('kon',)}
    if not kotB:
        j0 = int(np.linalg.norm(Q-A[max(1, ip)], axis=1).argmin()); lq = luk(Q); s0 = lq[j0]; L0 = 9.+3.2*float(r[j0]+rz_.mean()); w = np.clip((lq-s0-1.5)/L0, 0, 1); w = w*w*(3-2*w); T = np.gradient(Q, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; pr = lambda V: (lambda X: X/np.maximum(np.linalg.norm(X, axis=1), 1e-9)[:, None])(V-T*(V*T).sum(1)[:, None])
        QA0 = np.array([A[np.linalg.norm(A-q, axis=1).argmin()] for q in Q]); NA = pr(gf(QA0-Q, 2, axis=0, mode='nearest')); QB0 = obokN(Q, r, rz_*rB, N2 if N2 is not None else [(q[0], -np.array(q[1], float)) for q in N] if not np.isscalar(N[0]) else -np.array(N, float)); NB = pr(QB0-Q); fi = np.arctan2((np.cross(NA, NB)*T).sum(1), (NA*NB).sum(1)); jm = min(j0+int(L0/3), len(Q)-1); wyb = []
        S1 = k.get('S_', KUD); S1 = S1[0] if isinstance(S1, (list, tuple)) else S1
        for zn in (1, -1):
            f = np.where(np.sign(fi) == zn, fi, fi+zn*2*np.pi) if abs(fi[jm]) > .9 else fi; f = np.where(abs(f) > 2*np.pi, f-np.sign(f)*2*np.pi, f)*w; X = Q+(NA*np.cos(f)[:, None]+np.cross(T, NA)*np.sin(f)[:, None])*(r+rr(rz_*rB, len(Q))+.35)[:, None]; m = slice(j0, min(j0+int(L0/1.5)+1, len(Q))); wyb.append((float(np.minimum(S1.odleglosc(X[m]), 5).min()) if S1 is not None else 0., zn, X))
        X = max(wyb, key=lambda q: q[0]+.01*q[1])[2]; QB = np.vstack([A[max(1, ip)], X[j0+2:]])
        if dalejB is not None: QB = np.vstack([QB[:-2], np.array(dalejB, float).reshape(-1, 3)])
    B = zyla(id, QB, rz_*rB, kot=kotB or (id, A[max(1, ip)], cz), st=st, cz=czB, plec=plec, **kw)
    kk = {a: b for a, b in k.items() if a in ('p', 'widok')}
    if plec: kk['plec'] = plec
    n = mostki(id, A, B, Q, r, float(rz_.mean())*rm, czM, co, st=st, ziarno=cz+7, pocz=co*.8 if kotB else pien+co*.45, **kk) if co else czM
    return A, B, n
def drzewko(id, t, N, sk=1.3, rmin=.42, tylko=None, bez=(), cz0=0, st='L', plec=None, W=None, kot=None, rmax=9., **k):
    """żyły towarzyszące drobnym gałęziom tętnicy t (egz. tylko); rodzic = żyła przy egzemplarzu-rodzicu (W: {tcz: cz żyły}) albo kot. Zwraca W"""
    C = {q[2]: v for q, v in TET.items() if q[0] == t and q[1] in (st, 'S') and (tylko is None or q[2] in tylko) and q[2] not in bez and not (plec and v[2] and v[2] != plec)}; W = dict(W or {}); CW = {q[2]: v for q, v in TET.items() if q[0] == t and q[1] in (st, 'S')}; kol = list(C); licz = 0
    while kol and licz < 200:
        c = kol.pop(0); licz += 1; P, r, pl = C[c]; ro = None
        for a, (Q, _, _) in CW.items():
            if a != c and (a in W or a in kol):
                d = np.linalg.norm(Q[1:]-P[0], axis=1).min()
                if d < .12 and not (CW[a][2] and pl and CW[a][2] != pl) and (ro is None or d < ro[0]): ro = (d, a)
        if ro and ro[1] not in W: kol.append(c); continue
        n = N(c, P) if callable(N) else N; q = np.clip(np.array(r)*sk, rmin, rmax); Q = rowno(P, 1.3); Q = obokN(Q, r, q, n)
        kk = (id, None, W[ro[1]]) if ro else kot
        zyla(id, Q, (float(q[0]), float(np.median(q)), float(q[-1])), kot=kk, st=st, cz=cz0+c, plec=pl or plec, od=id if ro else (kot[0] if kot else None), **k); W[c] = cz0+c
    return W
# ── sploty: graf węzłów na powierzchni narządu → krótkie łuki o wspólnych wierzchołkach
def splot(id, WE, KR, korzen, r, M=None, odst=.3, od=None, st='S', cz=1, plec=None, sk_=None, wyg=.16, dl_max=4, ziarno=3, S_=None, **k):
    """WE: {klucz: punkt}, KR: [(a, b)], korzen = klucz (już dowiązany: na osi rodzica) – rozkłada krawędzie na łańcuchy ≤ dl_max krawędzi, każdy zaczyna się w węźle już narysowanym; M (Pow) = narząd, na którym leży"""
    g = np.random.default_rng(ziarno); S = {a: set() for a in WE}
    for a, b in KR: S[a].add(b); S[b].add(a)
    r = np.atleast_1d(np.array(r, float)); byl = {korzen}; kol = [korzen]; luki = {}; n0 = cz; glb = {korzen: 0}
    def lk(a, b):
        kl = (a, b) if (b, a) not in luki else (b, a)
        if kl not in luki:
            A, B = np.array(WE[a], float), np.array(WE[b], float); L = np.linalg.norm(B-A); m = max(3, int(L/1.6)); u = np.linspace(0, 1, m+1)[:, None]; P = A+(B-A)*u; n = M.najblizej((A+B)[None]/2)[2][0] if M is not None else np.array([.3, .8, .4]); w = jedn(np.cross(B-A, n)); s = g.uniform(-1, 1); s = np.sign(s)*(.45+.55*abs(s)); P = P+w*(np.sin(np.pi*u)*L*wyg*s)
            if M is not None:
                p, d, nn = M.najblizej(P); X = p+nn*(r.mean()+odst); t = np.sin(np.pi*u)**.5; P = P*(1-t)+X*t
            if sk_: q, _, nn = skora(P); X = q-nn*(r.mean()+sk_); t = np.sin(np.pi*u)**.5; P = P*(1-t)+X*t
            if S_ is not None: p, d, nn = S_.najblizej(P); z = d*np.sign(((P-p)*nn).sum(1)+1e-9); t = np.maximum(r.mean()+.35-z, 0)*(z > -5); t[0] = t[-1] = 0; P = P+nn*t[:, None]
            luki[kl] = P
        P = luki[kl]; return P if kl == (a, b) else P[::-1]
    pierwszy = True
    while True:
        a = next((q for q in kol if S[q]), None)
        if a is None: break
        droga = [a]
        while len(droga) <= dl_max:
            x = droga[-1]; C = list(S[x])
            if not C: break
            if len(droga) > 1: v = jedn(np.array(WE[x])-WE[droga[-2]]); C.sort(key=lambda b: -(jedn(np.array(WE[b])-WE[x])@v)+(.5 if b in byl else 0))
            else: C.sort(key=lambda b: (b in byl, str(b)))
            if len(droga) > 1 and v@jedn(np.array(WE[C[0]])-WE[x]) < .45: break                     # ostry zwrot = koniec łańcucha, dalej rysuje następny
            b = C[0]; S[x].discard(b); S[b].discard(x); droga.append(b); stary = b in byl; glb.setdefault(b, glb[x]+1)
            if not stary: byl.add(b); kol.append(b)
            if stary: break
        P = [np.array(WE[a], float)]
        for x, y in zip(droga, droga[1:]): Q = lk(x, y); L = luk(Q)[-1]; P += ([Q[len(Q)//3], Q[(2*len(Q))//3]] if L > 16 else [Q[len(Q)//2]] if L > 4 else [])+[Q[-1]]
        P = [krzywa(np.array(P), 1.9)]
        P = np.vstack(P); f = lambda q: r[min(len(r)-1, glb[q])]; kk = dict(k)
        if plec: kk['plec'] = plec
        surowo(id, P, zgr((f(droga[0]), f(droga[-1])), len(P), cz, .22, 5), st=st, cz=cz, od=(od if pierwszy else id), **kk); pierwszy = False; cz += 1
    zost = [a for a in S if S[a]]
    if zost: print('  splot', id, 'niedołączone węzły', zost[:6])
    return cz
def rzut(M, p, kier, odst=1.): h = M.promien(p, kier); return (h[0]-jedn(kier)*0+(-jedn(kier))*odst) if len(h) else None
def pierscien(M, c, z, katy, odst=1.):
    """punkty na obwodzie narządu M na wysokości z: promienie z osi c=(x,y) pod kątami (0 = przód, 90 = lewa strona ciała, 180 = tył); ostatnie przebicie = ściana zewnętrzna"""
    W = []
    for a in katy: k = np.array([np.sin(np.radians(a)), -np.cos(np.radians(a)), 0.]); h = M.promien((c[0], c[1], z), k); W.append(h[-1]+k*odst if len(h) else None)
    return W
