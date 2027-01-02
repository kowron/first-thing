"""Narzędzia regionu żylnego „brzuch” (dołączane przez exec; kopia pomocników z tetnice_src/brzuch.py + żyły towarzyszące, krata splotu, rozsuwanie)."""
# ---------------------------------------------------------------- narzędzia
import trimesh; from scipy.spatial import cKDTree; from tetnice import _r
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


# ================================================================ ŻYŁY TOWARZYSZĄCE GOTOWYM TĘTNICOM
_JT = json.load(open(T3+'/tetnice/brzuch.json'))['nacz']
def tetn(id, strona='S'):
    """{cz: (oś, promienie, p)} wszystkich egzemplarzy tętnicy regionu brzuch"""
    return {c['cz']: (np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float), c.get('p')) for c in _JT if c['id'] == id and c['str'] == strona}
def rodzice(E):
    """cz -> (cz rodzica, nr wierzchołka) w obrębie jednego id (gałąź zaczyna się dokładnie w wierzchołku rodzica)"""
    W = {}
    for a, (P, _, _) in E.items():
        for b, (Q, _, _) in E.items():
            if a == b: continue
            d = np.linalg.norm(Q-P[0], axis=1); j = int(d.argmin())
            if d[j] < .08 and j > 0: W[a] = (b, j); break
    return W
STALA = lambda *n: (lambda P: np.tile(jedn(n), (len(P), 1)))
def przy(M, stala=(0, -1, 0), zas=4.):
    """pole normalnych: na ścianie narządu M jego normalna, dalej (> zas mm) kierunek stały"""
    def f(P):
        _, d, n = M.najblizej(P); w = np.clip((zas+3-d)/3, 0, 1)[:, None]; N = n*w+jedn(stala)*(1-w); return N/np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
    return f
def bok_od(P, r, rz, nf, s=1, a=.85, b=.55, luz=.4):
    """oś żyły leżącej obok tętnicy P: s = ±1 strona (w płaszczyźnie prostopadłej do pola normalnych nf), a = udział w bok, b = ku przodowi/na zewnątrz"""
    P = np.array(P, float); T = np.gradient(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; n = nf(P); N = np.cross(n, T)*s*a+n*b; N -= T*np.einsum('ij,ij->i', N, T)[:, None]
    N = gf(N, 1.5, axis=0, mode='nearest'); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; return P+N*(r+rz+luz)[:, None]
ODP = {}                                                                              # (tętnica, cz) -> (wpis żyły w R.n, cz rodzica tętnicy)
def towarzysz(idz, ida, kor, nf, s=1, a=.85, b=.55, sk=1.35, rmin=.42, tylko=None, bez=(), poczatek=None, strona='S', cz0=0, narzad=None, przedl=False, pp=None, rr=None, **k):
    """rysuje żyłę idz wzdłuż całego drzewka tętnicy ida. kor = oś żyły, do której uchodzi; poczatek = {cz: ([punkty dojścia od ujścia], ile mm tętnicy pominąć)}; zwraca {cz: oś}"""
    E = tetn(ida, strona); E = {c: q for c, q in E.items() if (tylko is None or c in tylko) and c not in bez}; RO = rodzice(E); W = {}; kol = [c for c in E if c not in RO]; poczatek = poczatek or {}
    while len(kol) < len(E):
        n = [c for c in E if c not in kol and RO[c][0] in kol]
        if not n: break
        kol += n
    LISC = set(E)-{q[0] for q in RO.values()}
    for c in kol:
        P, r, p = E[c]; rz = np.maximum(r*sk, rmin); 
        if rr and c in rr: rz = _r(rr[c], len(P))
        Q = bok_od(P, r, rz, nf, s, a, b); od = idz if c in RO else None
        if narzad is not None and p == 4: _, d, _ = narzad.najblizej(Q); m = d < 3.5; Q2 = po_powierzchni(Q, narzad, .75); Q = np.where(m[:, None], Q2, Q)
        W0 = W[RO[c][0]] if c in RO else kor
        if c in poczatek: L, mm = poczatek[c]; m = dl(P) >= mm; Q = np.vstack([W0[np.linalg.norm(W0-(A(*L[0]) if len(L) else Q[m][0]), axis=1).argmin()]]+[A(*x) for x in L]+[Q[m]]); Q = krzywa(Q[:len(L)+3], 1.5).tolist()+Q[len(L)+3:].tolist() if len(Q) > len(L)+4 else Q; rz = np.r_[rz[m][0], rz[m]]
        kw = dict(strona=strona, cz=cz0+c, p=(pp or {}).get(c, p), krok=min(4., max(1.7 if p == 4 and c not in LISC else 2.2, float(rz.mean())*1.8)), **k)
        if od: kw['od'] = od
        if przedl and c not in RO: Q = np.vstack([kor[-1], np.array(Q)[1:]]); W[c] = D(idz, Q, rz, **kw)
        else: W[c] = D(idz, Q, rz, wezel=(W0, np.array(Q)[0]), **kw)
        ODP[ida, c] = (R.n[-1], RO.get(c, (None,))[0], P)
    return W
def przesun(z, D_, bez=None, gl=0):
    """przesuwa wierzchołki żyły z o D_ razem z całym poddrzewem gałęzi, które z niej odchodzą"""
    X = np.array(z['os']).reshape(-1, 3); N_ = np.round(X+D_, 2)
    for c in R.n:
        if c is z or c is bez or gl > 6 or c['od'] not in (z['id'], TT[c['id']]['od']): continue
        d = np.abs(X-c['os'][:3]).sum(1); k = int(d.argmin())
        if d[k] > .05 or k == 0 or np.abs(N_[k]-X[k]).sum() < .01: continue
        P = np.array(c['os']).reshape(-1, 3); przesun(c, (N_[k]-P[0])*np.exp(-dl(P)/max(6., dl(P)[-1]*.4))[:, None], bez, gl+1); c['os'][:3] = N_[k].tolist()
    z['os'] = [float(x) for x in N_.ravel()]
ZESP = {}
def doczep():
    """gałęzie, którym rodzic odjechał: początek dociągnięty do najbliższego wierzchołka żyły rodzica"""
    for _ in range(4):
        n_ = 0
        for (ia, c), (z, ro, P) in ODP.items():
            if ro is None or (ia, ro) not in ODP: continue
            s_ = np.array(z['os'][:3]); Y = np.array(ODP[ia, ro][0]['os']).reshape(-1, 3); d = np.linalg.norm(Y-s_, axis=1); j = int(d[1:].argmin())+1
            if d[j] > .03: X = np.array(z['os']).reshape(-1, 3); przesun(z, (Y[j]-s_)*np.exp(-dl(X)/max(6., dl(X)[-1]*.4))[:, None]); z['os'][:3] = Y[j].tolist(); n_ += 1
        if not n_: break
def zespol(prog=2.6, rund=6):
    """końce żył, których tętnice zespalają się z sąsiadkami (łuki jelitowe, arkada brzeżna okrężnicy, łuki trzustkowo-dwunastnicze i żołądkowe), dochodzą dokładnie do żyły sąsiedniej"""
    PARY = {}
    for (ia, c), (z, ro, P) in ODP.items():
        naj = None
        for (ib, m), (z2, ro2, Q) in ODP.items():
            if z2 is z or (ia == ib and (m == ro or ro2 == c)) or PARY.get((ib, m), (0, 0))[0:2] == (ia, c) and np.linalg.norm(Q[-1]-P[-1]) < prog: continue
            d = np.linalg.norm(Q-P[-1], axis=1).min()
            if d < prog and (naj is None or d < naj[0]): naj = (d, ib, m)
        if naj: PARY[ia, c] = (naj[1], naj[2])
    for rn in range(rund):
        for a_, b_ in PARY.items():
            z, z2 = ODP[a_][0], ODP[b_][0]; X, Y = (np.array(q['os']).reshape(-1, 3) for q in (z, z2)); cel = X[-1]; j = int(np.linalg.norm(Y-cel, axis=1).argmin())
            if not .02 < np.linalg.norm(Y[j]-cel) < 12: continue
            t = dl(X); t = t[-1]-t; przesun(z, (Y[j]-X[-1])*np.exp(-(t/max(5., min(14., t[0]*.3)))**1.5)[:, None], z2); z['r'][-1] = min(z['r'][-1], z2['r'][j])
        doczep()
    for a_, b_ in PARY.items(): ZESP[id(ODP[a_][0])] = id(ODP[b_][0])
    print('zespolenia końców:', len(PARY), luki_zesp())
def luki_zesp(prog=2.6):
    """kontrola: mediana i największe odstępy koniec żyły – najbliższa inna żyła tam, gdzie tętnice się zespalają"""
    X = []
    for (ia, c), (z, ro, P) in ODP.items():
        b = [(np.linalg.norm(Q-P[-1], axis=1).min(), ib, m) for (ib, m), (z2, ro2, Q) in ODP.items() if z2 is not z and not (ia == ib and (m == ro or ro2 == c))]
        if min(b)[0] < prog: e = np.array(z['os'][-3:]); X.append((round(float(min(np.linalg.norm(np.array(q['os']).reshape(-1, 3)-e, axis=1).min() for q, _, _ in ODP.values() if q is not z)), 1), z['id'], c, min(b)[1:]))
    X.sort(reverse=True); return len(X), 'mediana', X[len(X)//2][0], X[:6]
def krata(idz, os_, zaczepy, prom, rz, krok=15., nk=3, cz0=1, kat0=20., koniec=None, **k):
    """splot jako romboidalna siatka wokół osi: nk żył w prawo i nk w lewo, wspólne węzły co krok mm; zaczepy = osie żył, w których końcach pasma się zaczynają"""
    X = rowno(os_, 1.); J_ = max(3, int(round(dl(X)[-1]/krok))); ix = np.linspace(0, len(X)-1, J_+1).round().astype(int); T = np.gradient(X, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; n = np.cross(T[0], [0, 1., 0]); n /= np.linalg.norm(n); Nn = []
    for t in T: n = n-t*(n@t); n /= np.linalg.norm(n); Nn.append(n.copy())
    kr = 360./nk; g = np.random.default_rng(7); fi = g.normal(0, 9, (J_+1, nk)); ro = g.uniform(.86, 1.14, (J_+1, nk)); pr = np.interp(np.linspace(0, 1, J_+1), np.linspace(0, 1, len(prom)), prom)
    def wz(j, q): i = ix[j]; f = np.radians(kat0+kr*q+(kr/2 if j % 2 else 0)+fi[j, q % nk]); return X[i]+(np.cos(f)*Nn[i]+np.sin(f)*np.cross(T[i], Nn[i]))*pr[j]*ro[j, q % nk]
    def pom(j, a, b, q): p, r_ = (a+b)/2, X[(ix[j]+ix[j+1])//2]; v = p-r_; return r_+v/max(np.linalg.norm(v), 1e-6)*(pr[j]+pr[j+1])/2*1.02
    W = []; cz = cz0
    for q in range(nk):
        for zn in (0, 1):
            N_ = [wz(j, q if (j % 2 == 0 or zn == 0) else q-1) for j in range(J_+1)]; P = []
            for j in range(J_): P += [N_[j], pom(j, N_[j], N_[j+1], q)]
            P.append(N_[-1]); Z = zaczepy[(q*2+zn) % len(zaczepy)][-1]; P = [Z]+P[1 if J_ > 4 else 0:]
            if koniec is not None: P = np.vstack([P, koniec(P[-1], q*2+zn)])
            W.append(D(idz, krzywa(P, 1.5), rz, cz=cz, krok=2.4, **k)); cz += 1
    return W

# ================================================================ ROZSUWANIE: żyły odsuwają się od tętnic (wszystkich regionów) i od siebie
def wszystkie_tetnice():
    """(id, strona, cz, oś, promienie) tętnic wszystkich regionów; odbicie na prawo tylko tam, gdzie naprawdę jest (lustro)"""
    W = []
    for f in sorted(os.listdir(T3+'/tetnice')):
        if not f.endswith('.json'): continue
        N = json.load(open(T3+'/tetnice/'+f))['nacz']; pr = {(c['id'], c['cz']) for c in N if c['str'] == 'P'}
        for c in N:
            P, r = np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float); W.append((c['id'], c['str'], c['cz'], P, r))
            if c['str'] == 'L' and c.get('lustro', True) and (c['id'], c['cz']) not in pr: W.append((c['id'], 'P', c['cz'], P*[-1, 1, 1], r))
    return W
def rozsun(R, rund=45, luz=.3, stale=(), zyly=True, dal=3.2, bez_ruchu=lambda c: False):
    """tętnice stoją, żyły się odchylają (miękko, wzdłuż osi), gałąź jedzie za rodzicem. stale = id żył, które się nie ruszają (ale są przeszkodą)"""
    X, Q = [], []
    lo, hi = A(-140, -225, 660), A(140, -20, 1215)
    for _, _, _, P, r in wszystkie_tetnice():
        G = rowno(P, .9); m = ((G > lo)&(G < hi)).all(1); g = np.interp(np.linspace(0, 1, len(G)), np.linspace(0, 1, len(r)), r); X.append(G[m]); Q.append(g[m])
    X, Q = np.vstack(X), np.concatenate(Q); KL = [(cKDTree(X[m]), X[m], Q[m]) for m in (Q >= 3, (Q < 3)&(Q >= 1), Q < 1)]
    E = [dict(c=c, P=np.array(c['os']).reshape(-1, 3), r=np.array(c['r']), st=c['id'] in stale or bez_ruchu(c)) for c in R.n]
    for n, e in enumerate(E):
        e['ro'] = None; b = None
        for m, f in enumerate(E):
            if m == n or f['c'].get('plec', e['c'].get('plec')) != e['c'].get('plec', f['c'].get('plec')): continue
            d = np.linalg.norm(f['P']-e['P'][0], axis=1); j = int(d.argmin())
            if d[j] < .08 and (j > 0 or TT[e['c']['id']]['od'] == f['c']['id'] != e['c']['id']) and (b is None or d[j] < b): b = d[j]; e['ro'] = (m, j)
        t = dl(e['P']); e['w'] = np.clip(t/max(3., e['r'][0]*1.5), 0, 1) if e['ro'] else np.ones(len(t)); e['zan'] = np.exp(-t/max(7., t[-1]*.12)); e['P0'] = e['P'].copy()
    for n, e in enumerate(E):                                                            # zespolenia: koniec leżący na innej żyle jedzie razem z nią
        e['kon'] = None; b = .9
        for m, f in enumerate(E):
            if m == n or (e['ro'] and e['ro'][0] == m) or (f['ro'] and f['ro'][0] == n) or f['c'].get('plec', e['c'].get('plec')) != e['c'].get('plec', f['c'].get('plec')) or (f.get('kon') and f['kon'][0] == n): continue
            d = np.linalg.norm(f['P']-e['P'][-1], axis=1); j = int(d.argmin())
            if d[j] < b: b = d[j]; e['kon'] = (m, j); e['roz'] = e['P'][-1]-f['P'][j]
        if id(e['c']) in ZESP and not e['kon']:
            m = next((m for m, f in enumerate(E) if id(f['c']) == ZESP[id(e['c'])]), None)
            if m is not None and not (E[m].get('kon') and E[m]['kon'][0] == n): d = np.linalg.norm(E[m]['P']-e['P'][-1], axis=1); j = int(d.argmin()); e['kon'] = (m, j); e['roz'] = e['P'][-1]*0
        if e['kon']: t = dl(e['P']); t = t[-1]-t; e['w'] = np.minimum(e['w'], np.clip(t/3., 0, 1)); e['zank'] = np.exp(-t/max(7., t[0]*.12))
    kolej = []
    while len(kolej) < len(E):
        n_ = [n for n in range(len(E)) if n not in kolej and (E[n]['ro'] is None or E[n]['ro'][0] in kolej)]
        if not n_: n_ = [n for n in range(len(E)) if n not in kolej]
        kolej += n_
    for it in range(rund):
        kl = list(KL); wl = None
        if zyly and it % 3 == 0:
            VP = np.vstack([e['P'] for e in E]); VR = np.concatenate([e['r'] for e in E]); VN = np.concatenate([[n]*len(e['P']) for n, e in enumerate(E)]).astype(int); KV = cKDTree(VP)
        naj = 0.
        for n in kolej:
            e = E[n]; P, r = e['P'], e['r']
            if e['ro']:
                q = E[e['ro'][0]]['P'][e['ro'][1]]
                if np.linalg.norm(q-P[0]) > 1e-4: P = P+(q-P[0])*e['zan'][:, None]; e['P'] = P
            if e['st']: continue
            if e['kon']: q = E[e['kon'][0]]['P'][e['kon'][1]]+e['roz']; P = P+(q-P[-1])*e['zank'][:, None]; e['P'] = P
            U = np.zeros_like(P); mx = 0.
            for drz, x, g in kl:
                d, j = drz.query(P, k=5); L = r[:, None]+g[j]+luz-d; k_ = L.argmax(1); a_ = np.arange(len(P)); b = L[a_, k_]*(e['w'] > .25); j = j[a_, k_]; i = 0
                while i < len(P):                                                    # każde zetknięcie osobno: kierunek z miejsca największego zbliżenia
                    if b[i] <= .02: i += 1; continue
                    i1 = i
                    while i1+1 < len(P) and b[i1+1] > .02: i1 += 1
                    m = i+int(b[i:i1+1].argmax()); v = P[m]-x[j[m]]; t = jedn(P[min(m+1, len(P)-1)]-P[max(m-1, 0)]); v = v-t*(v@t)
                    if np.linalg.norm(v) < .2: v = np.cross(t, x[min(j[m]+1, len(x)-1)]-x[max(j[m]-1, 0)])+1e-6
                    if i1-i > 6: v_ = P[i:i1+1]-x[j[i:i1+1]]; U[i:i1+1] += v_/np.maximum(np.linalg.norm(v_, axis=1), .3)[:, None]*b[i:i1+1, None]
                    else: U[i:i1+1] += jedn(v)*b[i:i1+1, None]
                    mx = max(mx, b[m]); i = i1+1
            if zyly:
                d, j = KV.query(P, k=14, distance_upper_bound=16.); ok = np.isfinite(d); j = np.where(ok, j, 0); o = VN[j]; L = np.where(ok, r[:, None]+VR[j]+.2-d, -9.)
                kr = o == n
                for m in np.unique(o):                                               # rodzina przy wspólnym węźle może się stykać
                    if m == n: continue
                    f = E[m]
                    if f['c'].get('plec', e['c'].get('plec')) != e['c'].get('plec', f['c'].get('plec')): kr |= o == m; continue
                    wsp = e['P'][0] if e['ro'] and (e['ro'][0] == m or f['ro'] and f['ro'][0] == e['ro'][0]) else f['P'][0] if f['ro'] and f['ro'][0] == n else None
                    if wsp is not None: kr |= (o == m)&((np.linalg.norm(P-wsp, axis=1) < 5+2.2*(r.max()+f['r'].max()))[:, None])
                L = np.where(kr|(r[:, None] > VR[j]*1.4), -9., L); k_ = L.argmax(1); a_ = np.arange(len(P)); b = np.maximum(L[a_, k_], 0)*(e['w'] > .25); v = P-VP[j[a_, k_]]; v /= np.maximum(np.linalg.norm(v, axis=1), .3)[:, None]; dz = .5 if not e['st'] else 0; U += v*b[:, None]*dz; mx = max(mx, b.max()*.5)
            if mx < .04: continue
            naj = max(naj, mx); V = gf(U, 2.2, axis=0, mode='nearest'); V *= min(1.6, np.linalg.norm(U, axis=1).max()/max(np.linalg.norm(V, axis=1).max(), 1e-6)); P = P+V*(e['w']*.55)[:, None]; g_ = P-e['P0']; ng = np.linalg.norm(g_, axis=1); gr = dal+.35*r+(6 if len(P) and e['ro'] and it < 0 else 0); e['P'] = e['P0']+g_*np.minimum(1, gr/np.maximum(ng, 1e-6))[:, None]
        if naj < .06: break
    prz = [(np.linalg.norm(e['P']-e['P0'], axis=1).max(), e['c']['id'], e['c']['cz']) for e in E]; print('rozsuwanie: rund', it+1, 'największe przesunięcia', [(round(float(a), 1), i, c) for a, i, c in sorted(prz, reverse=True)[:8]])
    ma = {e['ro'][0] for e in E if e['ro']}|{e['kon'][0] for e in E if e['kon']}
    for n in kolej:                                                                      # wygładzenie, a potem dokładne węzły (gałąź w wierzchołku rodzica, zespolenie na sąsiadce)
        e = E[n]; P = e['P']; n_ = 0
        if e['ro']: P = P+(E[e['ro'][0]]['P'][e['ro'][1]]-P[0])*e['zan'][:, None]
        if e['c'].get('p') == 4 and n not in ma and len(P) > 5: P = gladz(P, None, 1.2)
        while zgiecie(P) > 46 and n_ < 20: P = gladz(P, None, 1.); n_ += 1
        e['P'] = np.round(P, 2)
    for n in kolej:
        e = E[n]
        if e['kon']: q = E[e['kon'][0]]['P'][e['kon'][1]]; P = e['P']; t = dl(P); t = t[-1]-t; e['P'] = np.round(P+(q-P[-1])*np.exp(-t/max(5., t[0]*.1))[:, None], 2)
    for n in kolej:
        e = E[n]
        if e['ro']: P = e['P']; q = E[e['ro'][0]]['P'][e['ro'][1]]; e['P'] = np.round(P+(q-P[0])*e['zan'][:, None], 2)
        e['c']['os'] = [float(x) for x in e['P'].ravel()]
