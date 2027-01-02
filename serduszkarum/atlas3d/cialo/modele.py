"""Obiekty, których w bazie nie ma albo są w kawałkach: wyliczane z siatek bazy (woksele, płaty z włókien). Każda funkcja: f(strona, …) -> (v, t)."""
from siatki import *; from siatki import _obj
import swiatlo
from scipy.ndimage import gaussian_filter as gf, binary_dilation as dil, binary_erosion as ero, label, binary_opening as opn, binary_closing as clo, distance_transform_edt as edt
def _wzgl(s): return 1 if s != 'P' else -1
def skora(s):
    """zewnętrzna powierzchnia skóry (baza ma skorupę o dwóch ścianach): trójkąty, z których widać otoczenie"""
    v, t = _obj('FJ2810'); v, t = zgrzej(v, t.astype('i8')); n = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    c = v[t].mean(1)+n*.4; sc = scena(v, t); rng = np.random.default_rng(3); wid = np.zeros(len(t))
    for _ in range(40):
        d = rng.normal(size=(len(t), 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d += n*1.02; d /= np.linalg.norm(d, axis=1)[:, None]; wid += sc.run(c.astype('f4'), d.astype('f4'), query='DISTANCE') > 1e4
    A = sp.csr_matrix((np.ones(3*len(t)), (np.repeat(np.arange(len(t)), 3), t.ravel())), shape=(len(t), len(v))); x = wid/40
    for _ in range(6): x = .5*x+.5*(A@((A.T@x)/np.maximum(np.asarray(A.sum(0)).ravel(), 1)))/3
    v, t = zwarta(v, t[x > .035]); v, t = bez_okruchow(v, t, .2); return wygladz(v, t, 2.6), t
def skora_czesc(s, czesc):
    """'reszta' – skóra bez okolicy krocza; 'm' – narządy zewnętrzne męskie; 'k' – ta sama okolica po otwarciu morfologicznym (gładkie krocze postaci kobiecej)"""
    from scipy.spatial import cKDTree
    f = ROB+'skora_cala.npz'
    if not os.path.exists(f): v, t = skora('S'); np.savez(f'{f}.{os.getpid()}.npz', v=v, t=t); os.replace(f'{f}.{os.getpid()}.npz', f)
    z = np.load(f); v, t = z['v'].astype('f8'), z['t'].astype('i8'); S = Siatka3([-96, -226, 640], [96, 16, 838], 1.5); w = _obj('FJ2810'); w = zgrzej(w[0], w[1].astype('i8')); sciana = dil(S.bryla(*w), iterations=1)
    L, _ = label(~sciana); pow_ = L[:, 0, :]; nr = np.bincount(pow_[pow_ > 0]).argmax(); B = ~dil(L == nr, iterations=1); D = S.odl(B); r = 35.; ero_ = D < -r; B2 = (edt(~ero_)*S.h <= r) & B; X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True)
    sr = np.clip((44-np.abs(X))/10, 0, 1)*np.clip((Z-668)/12, 0, 1)*np.clip((812-Z)/14, 0, 1)*np.clip((-62-Y)/14, 0, 1)      # tylko okolica krocza
    F, F2 = gf(D, 1.), gf(S.odl(B2), 2.2); F2 = np.maximum(F, F2*sr+F*(1-sr)); from scipy.interpolate import RegularGridInterpolator as RI; c = v[t].mean(1); w_ = np.all((c > S.x0+3) & (c < S.x0+np.array(S.k)*S.h-3), axis=1) & (np.abs(c[:, 0]) < 46) & (c[:, 1] < -58) & (c[:, 2] > 664) & (c[:, 2] < 814); q = np.zeros(len(t)); q[w_] = RI(S.osie(), F2, bounds_error=False, fill_value=0.)(c[w_]); ciecie = q > .55
    for i_ in range(9): u = np.zeros(len(v)); e = np.zeros(len(v)); np.add.at(u, t.ravel(), np.repeat(ciecie, 3).astype(float)); np.add.at(e, t.ravel(), 1.); ciecie = (u/np.maximum(e, 1))[t].mean(1) > (.12 if i_ < 3 else .5)
    ciecie &= w_; wc = np.nonzero(ciecie)[0]; vc, tc = zwarta(v, t[ciecie]); kc, lc = skladowe(vc, tc); nrc = lc[np.argmin(np.linalg.norm(vc[tc].mean(1)-[0, -200, 730], axis=1))]; ciecie[:] = False; ciecie[wc[lc == nrc]] = True; reszta = ~ciecie      # szew odsunięty tam, gdzie skóra jest już gładka
    a_, b_ = zwarta(v, t[reszta]); a_, b_ = bez_okruchow(a_, b_, .05)
    if czesc == 'reszta': n = normalne(v, t); u = cKDTree(v).query(a_)[1]; return a_, b_, None, None, None, n[u]
    vv, tt = S.pow(F if czesc == 'm' else F2); vv = wygladz(vv, tt, 2.6); n = normalne(vv, tt); c = vv[tt].mean(1); nf = n[tt].mean(1); nf /= np.maximum(np.linalg.norm(nf, axis=1), 1e-9)[:, None]
    sc = scena(a_, b_); h = lambda z_: sc.run((c-nf*z_*3).astype('f4'), (nf*z_).astype('f4'), query='DISTANCE'); m = np.abs(np.minimum(h(1), h(-1))-3) > 2.6      # tam, gdzie reszta skóry już jest, płat niepotrzebny
    m &= (np.abs(c[:, 0]) < 48) & (c[:, 1] < -56) & (c[:, 2] > 662) & (c[:, 2] < 816)
    for i_ in range(3): u = np.zeros(len(vv)); e = np.zeros(len(vv)); np.add.at(u, tt.ravel(), np.repeat(m, 3).astype(float)); np.add.at(e, tt.ravel(), 1.); m = (u/np.maximum(e, 1))[tt].mean(1) > (.5, .45, .30)[i_]
    u = np.zeros(len(vv), bool); u[tt[m].ravel()] = True; k = n[u]; vv, tt = zwarta(vv, tt[m]); vk, tk = bez_okruchow(vv, tt, .06); nk = k[cKDTree(vv).query(vk)[1]]
    # zszycie: brzeg płata dosunięty do brzegu reszty skóry (punkty i normalne)
    na = normalne(v, t)[cKDTree(v).query(a_)[1]]; brz = lambda T_: (lambda e: e[np.isin(np.sort(e, 1)@[1 << 32, 1], (lambda q: q[0][q[1] == 1])(np.unique(np.sort(e, 1)@[1 << 32, 1], return_counts=True)))])(np.concatenate([T_[:, [0, 1]], T_[:, [1, 2]], T_[:, [2, 0]]]).astype('i8'))
    E_ = brz(b_); m = np.all((a_[E_[:, 0]] > [-60, -230, 650]) & (a_[E_[:, 0]] < [60, -40, 825]), axis=1); E_ = E_[m]; P0, P1 = a_[E_[:, 0]], a_[E_[:, 1]]; I = np.unique(brz(tk)); D_v = P1-P0; w_ = np.clip(((vk[I][:, None]-P0[None])*D_v[None]).sum(2)/np.maximum((D_v**2).sum(1), 1e-9)[None], 0, 1); Q = P0[None]+D_v[None]*w_[..., None]; d = np.linalg.norm(vk[I][:, None]-Q, axis=2); j = d.argmin(1); ok = d[np.arange(len(I)), j] < 7; i0 = np.arange(len(I))[ok]; j = j[ok]
    prz = np.zeros_like(vk); prz[I[ok]] = Q[i0, j]-vk[I[ok]]; ust = np.zeros(len(vk), bool); ust[I[ok]] = True; e = np.concatenate([tk[:, [0, 1]], tk[:, [1, 2]], tk[:, [2, 0]]]); A = sp.csr_matrix((np.ones(2*len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(vk),)*2); dg = np.asarray(A.sum(1)).ravel(); x = prz.copy()
    for _ in range(14): x = np.where(ust[:, None], prz, (A@x)/dg[:, None])
    vk = vk+x; nk = normalne(vk, tk); nb = na[E_[j, 0]]*(1-w_[i0, j])[:, None]+na[E_[j, 1]]*w_[i0, j][:, None]; nk[I[ok]] = nb/np.linalg.norm(nb, axis=1)[:, None]; return vk, tk, None, None, None, nk

# ===== bryły z kawałków
def suma(s, zr, h=1.6, sig=.8, skala=1.6, domk=0):
    """jedna gładka bryła z kilku siatek (np. wątroba z segmentów)"""
    V, T = [], []; q = 0
    B = None; P = [wczytaj(x) for x in zr]; lo = np.min([p[0].min(0) for p in P], 0)-6; hi = np.max([p[0].max(0) for p in P], 0)+6; S = Siatka3(lo, hi, h)
    for v, t in P: b = S.bryla(v, t); B = b if B is None else B | b
    if domk: B = clo(B, iterations=domk)
    v, t = S.pow(gf(S.odl(B), sig)); v, t = bez_okruchow(v, t, .05); return wygladz(v, t, skala), t
# ===== płuca
_KL = {}
def _klatka(h=2.):
    """woksele klatki piersiowej: ściana, przepona, śródpiersie i wnętrze (otoczka wypukła żeber w każdym poziomie)"""
    if _KL: return _KL
    from scipy.spatial import ConvexHull; from skimage.draw import polygon
    S = Siatka3([-150, -215, 985], [150, 25, 1385], h); f = lambda x: x if x in PLIKI else None; w = lambda *x: np.logical_or.reduce([S.bryla(*wczytaj(f)) for y in x for f in pliki(y)])
    zeb = ['re:^(Left|Right) \\w+ rib$', 're:costal cartilage$', 'Manubrium', 'Body of sternum', 're:thoracic vertebra$']; mie = w('FJ1454M', 'FJ1455M', 're:transversus thoracis$'); mie |= mie[::-1]
    sciana = w(*zeb, 'Xiphoid process', 're:^(First|Second) lumbar vertebra$', 'Seventh cervical vertebra', 're:scalenus', 're:longus colli') | mie; przep = w('Diaphragm')
    srod = w('Wall of ventricle', 're:^Wall of (left|right) atrium', 're:^Cavity of', 'Ascending aorta', 'Arch of aorta', 'Descending thoracic aorta', 'Pulmonary trunk', 'Superior vena cava', 'Inferior vena cava', 'Trachea', 'Esophagus', 're:lobe of thymus', 're:brachiocephalic vein', 're:main bronchus', 'Azygos vein', 're:^(Left|Right) pulmonary artery$', 're:subclavian (artery|vein)$', 're:common carotid artery$', 're:brachiocephalic artery')
    P = np.concatenate([wczytaj(f)[0] for y in zeb for f in pliki(y)]); P = np.concatenate([P, P*[-1, 1, 1]]); wn = np.zeros(S.k, bool); oz = S.osie()[2]
    for k, zz in enumerate(oz):
        q = P[np.abs(P[:, 2]-zz) < 9][:, :2]
        if len(q) < 10: continue
        H = q[ConvexHull(q).vertices]; r, c = polygon((H[:, 0]-S.x0[0])/h, (H[:, 1]-S.x0[1])/h, S.k[:2]); wn[r, c, k] = True
    D = gf(S.odl(wn), 3); _KL.update(S=S, sciana=sciana, przep=przep, srod=srod, D=D); return _KL
_PL = {}
def _caly(z):
    if z in _PL: return _PL[z]
    K = _klatka(); S = K['S']; h = S.h; X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True)
    kop = np.sqrt(((X*z-40)/34)**2+((Y+80)/34)**2+((Z-1318)/44)**2) < 1      # szczyt płuca nad I żebrem
    wn = (K['D'] < -6) & (Z < 1318) | kop & (Z >= 1318); dolna = 1132+(Y+190)*-.16   # dolny brzeg płuca: przód wyżej, tył niżej
    wol = wn & ~dil(K['sciana'], iterations=1) & ~dil(K['srod'], iterations=2) & ~dil(K['przep'], iterations=1) & (X*z > 6) & (Z > dolna)
    L, k = label(wol); i = tuple(int(np.argmin(abs(o-c))) for o, c in zip(S.osie(), (92*z, -80, 1230))); nr = L[i]; B = L == nr
    B = opn(B, iterations=5); L, k = label(B); c = np.bincount(L.ravel()); c[0] = 0; B = L == int(c.argmax()); _PL[z] = (S, gf(S.odl(B), 1.6)+.6); return _PL[z]
def pluco(s, plat):
    """płuco: wnętrze klatki nad przeponą bez śródpiersia; płaty rozcięte szczelinami. plat: 0 całe, 1 górny, 2 środkowy, 3 dolny"""
    z = _wzgl(s); S, D = _caly(z); X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True)
    # szczelina skośna: od wysokości wyrostka kolczystego Th3/4 z tyłu do VI żebra z przodu; pozioma (prawe płuco) na wysokości IV żebra
    Y0, Z0, Y1, Z1 = -20., 1290., -190., 1100.; d = np.array([Y1-Y0, Z1-Z0]); d /= np.linalg.norm(d); nn = np.array([-d[1], d[0]]); nn = nn if nn[1] > 0 else -nn
    sk = (Y-Y0)*nn[0]+(Z-Z0)*nn[1]+3*np.sin(Y/23.)*np.cos(X/31.)-((X*z-60)/60)**2*4; poz = Z-1192-(Y+110)*.05+2.5*np.sin(X/19.); g = .8
    if plat == 1: D = np.maximum(D, -(sk-g)); D = np.maximum(D, -(poz-g)) if z < 0 else D
    elif plat == 2: D = np.maximum(np.maximum(D, -(sk-g)), poz+g)
    elif plat == 3: D = np.maximum(D, sk+g)
    v, t = S.pow(gf(D, .7)); v, t = bez_okruchow(v, t, .1); return wygladz(v, t, 2.4), t
def pluco1(s, strona, plat): return pluco(strona, plat)

# ================= narządy żeńskie (w bazie ich nie ma) =================
def _wzdluz(P, os_, a, b, wyg=None, kosz=None):
    """odległość ze znakiem od wałka wzdłuż osi os_ o półosiach przekroju a (na boki, kier. `bok`) i b; P [n,3]. Końce zaokrąglone."""
    from scipy.spatial import cKDTree
    Q = np.asarray(os_, float); T_ = np.gradient(Q, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; B = np.asarray(kosz if kosz is not None else [1, 0, 0], float); B = np.broadcast_to(B, Q.shape); E1 = B-(B*T_).sum(1)[:, None]*T_; E1 /= np.linalg.norm(E1, axis=1)[:, None]; E2 = np.cross(T_, E1)
    s = np.linspace(0, 1, len(Q)); a = np.interp(s, np.linspace(0, 1, len(np.atleast_1d(a))), np.atleast_1d(a)); b = np.interp(s, np.linspace(0, 1, len(np.atleast_1d(b))), np.atleast_1d(b))
    d, i = cKDTree(Q).query(P, workers=1); r = P-Q[i]; x = (r*E1[i]).sum(1); y = (r*E2[i]).sum(1); z = (r*T_[i]).sum(1); A, Bq = a[i], b[i]
    k0 = np.sqrt((x/A)**2+(y/Bq)**2+(z/np.minimum(A, Bq))**2); k1 = np.sqrt((x/A**2)**2+(y/Bq**2)**2+(z/np.minimum(A, Bq)**2)**2); return np.where(k0 < 1e-6, -np.minimum(A, Bq), k0*(k0-1)/np.maximum(k1, 1e-9))
def _elip(P, c, osie_, r):
    R = np.asarray(osie_, float); R = R/np.linalg.norm(R, axis=1)[:, None]; q = (P-np.asarray(c))@R.T; r = np.asarray(r, float); k0 = np.linalg.norm(q/r, axis=1); k1 = np.linalg.norm(q/r**2, axis=1); return np.where(k0 < 1e-6, -r.min(), k0*(k0-1)/np.maximum(k1, 1e-9))
# osie (x = 0 to płaszczyzna pośrodkowa; y−: przód)
_POCHWA = [(0, -81, 749), (0, -74, 762), (0, -66, 780), (0, -59.5, 798), (0, -56.5, 813)]
_SZYJKA = [(0, -56, 809), (0, -58.5, 818), (0, -63.5, 828), (0, -69, 836)]
_TRZON = [(0, -66, 832), (0, -75, 842), (0, -88, 851), (0, -101, 857), (0, -108, 859)]
_JAJOWOD = [(15, -104, 859), (24, -101, 863), (32, -92, 867), (36.5, -80, 869), (39.5, -69, 868), (44.5, -60.5, 863), (49.5, -56, 855.5), (51, -55.5, 849)]
_JAJNIK = ((47.5, -66, 843), (30, 17, 11.5))         # środek; długość (pion), szerokość (przód–tył), grubość (na boki)
def _fala(os_, amp, ile, n=160):
    P = krzywa(np.array(os_, float), 1.); P = rowno(P, np.linalg.norm(np.diff(P, axis=0), axis=1).sum()/n); T_ = np.gradient(P, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; s = np.linspace(0, 1, len(P)); u = np.cross(T_, [0, 0, 1.]); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(u, T_); o = np.sin(np.pi*np.clip(s*1.15, 0, 1))**.7
    return P+(u*np.sin(2*np.pi*ile*s)[:, None]+w*np.cos(2*np.pi*ile*1.37*s+.6)[:, None]*.7)*(amp*o)[:, None]
_ZE = {}
def zenskie_pola(h=.8):
    """pola SDF narządów żeńskich na wspólnej siatce wokseli (lewa strona dla parzystych)"""
    if _ZE: return _ZE
    S = Siatka3([-34, -130, 742], [68, -36, 884], h); P = S.punkty().reshape(-1, 3); k = lambda Q: krzywa(np.array(Q, float), .8); f = lambda x: x.reshape(S.k)
    poch = _wzdluz(P, k(_POCHWA), [13, 14, 15, 15.5, 14], [5.5, 4.6, 4.4, 5.2, 7.5])+.25*np.sin(P[:, 2]*2.1)*np.clip((812-P[:, 2])/30, 0, 1)
    szyj = _wzdluz(P, k(_SZYJKA), [11, 12.6, 12, 10.4], [9.6, 11, 10.6, 9.6]); trz = _wzdluz(P, k(_TRZON), [10.4, 15, 21.5, 25, 21], [9.4, 11.5, 13.4, 13.8, 11.5]); trz = gmin(trz, _elip(P, (0, -106, 859), np.eye(3), (23, 13, 12)), 6)
    mac = gmin(szyj, trz, 7); jo = _fala(_JAJOWOD, 2.6, 4.5); L = np.linspace(0, 1, 40); rj = np.interp(L, [0, .12, .35, .62, .84, .93, 1], [3.2, 2.1, 2.3, 3.4, 4.3, 5.2, 7.2]); jaj = _wzdluz(P, jo, rj, rj)
    mac = gmin(mac, np.where(P[:, 0] > 0, _wzdluz(P, jo[:26], [5.5, 2.4], [5, 2.4]), 1e3), 4); mac = f(mac)
    # strzępki: palczaste wypustki wokół ujścia jajowodu, zwrócone ku jajnikowi
    u = jo[-1]-jo[-9]; u /= np.linalg.norm(u); e1 = np.cross(u, [0, 1, 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(u, e1); rng = np.random.default_rng(5); c = jo[-1]; lej = _elip(P, c+u*2.2, [u, e1, e2], (3.6, 6.2, 6.2)); jaj = np.maximum(jaj, -lej)
    for i in range(13):
        q = 2*np.pi*i/13+rng.normal()*.14; r = e1*np.cos(q)+e2*np.sin(q); dl = rng.uniform(6.5, 10.5) if i else 14.; b = r*np.cos(.5)+u*np.sin(.5); o = [c+r*5.6-u*1.5, c+r*(6.9)+u*1.6, c+r*(7.6+dl*.16)+u*(1.5+dl*.45), c+r*(6.8+dl*.10)+u*(1.5+dl*.9)+np.cross(u, r)*rng.normal()*2]; jaj = gmin(jaj, _wzdluz(P, k(o), [1.8, 1.5, 1.2, .7], [1.5, 1.2, 1., .6]), 1.1)
    C, R = _JAJNIK; jk = _elip(P, C, [(.10, -.28, 1), (.12, 1, .27), (1, -.10, -.12)], np.array([R[0], R[1], R[2]])/2)
    for i in range(16): d = rng.normal(size=3); d /= np.linalg.norm(d); p = np.array(C)+d*np.array([R[2], R[1], R[0]])/2*.80; jk = gmin(jk, np.linalg.norm(P-p, axis=1)-rng.uniform(1.6, 3.), 1.6)
    wj = _wzdluz(P, k([(20, -99, 856), (29, -88, 853), (39, -77, 852), (45, -70, 853)]), 1.9, 1.7); wo = _wzdluz(P, k([(19, -108, 858), (30, -116, 856), (42, -124, 854), (54, -128, 852)]), 2.3, 2.1)
    _ZE.update(S=S, pochwa=f(poch), macica=mac, jajowod=f(jaj), jajnik=f(jk), wj=f(wj), wo=f(wo), jo=jo); return _ZE
def _siatka_pola(S, F, sk=.9): v, t = S.pow(gf(F, .6)); v, t = bez_okruchow(v, t, .02); return wygladz(v, t, sk), t
def zenskie(s, co):
    """zawsze lewa strona; prawa powstaje z odbicia (odbij=True w spisie)"""
    Z = zenskie_pola(); S = Z['S']
    if co in ('trzon', 'szyjka', 'pochwa'):      # pośrodkowe: policzone po lewej, odbite, żeby było symetrycznie
        G = Siatka3([-34, -130, 742], [34, -36, 884], S.h); n = G.k[0]; sy = lambda k: np.minimum(Z[k][:n], Z[k][:n][::-1])
        if co == 'pochwa': return _siatka_pola(G, np.maximum(sy('pochwa'), .25-sy('macica')), 1.)
        v, t = _siatka_pola(G, sy('macica'), 1.); c = v[t].mean(1); ci = (c[:, 1]+69)*-.66+(c[:, 2]-836)*.75     # cieśń: jedna powierzchnia, dwie nazwy
        return zwarta(v, t[ci > 0 if co == 'trzon' else ci <= 0])
    if co == 'jajowod': return _siatka_pola(S, np.maximum(Z['jajowod'], .2-Z['macica']), .5)
    if co == 'jajnik': return _siatka_pola(S, Z['jajnik'], .7)
    F = np.minimum(np.maximum(Z['wj'], .1-Z['jajnik']), Z['wo']); v, t = _siatka_pola(S, np.maximum(F, .1-Z['macica']), .6)
    return _razem([(v, t), rura_gladka([(53, -127.5, 852.2), (58, -131, 851), (64, -136, 846), (66, -142, 838), (60, -150, 829), (50, -158, 820), (40, -163, 811)], [2.2, 2.1, 1.9, 1.8, 1.5, 1.1])])
def rura_gladka(os_, r, boki=14, krok=1.6):
    P = rowno(krzywa(np.array(os_, float), .6), krok); from baza import rura; rr = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r); v, t = rura(P, rr, boki); n = len(P); v = np.concatenate([v, P[:1]-(P[1]-P[0])*.4, P[-1:]+(P[-1]-P[-2])*.4]).astype('f8'); m = n*boki; t = np.concatenate([t, [(m, (j+1) % boki, j) for j in range(boki)], [(m+1, m-boki+j, m-boki+(j+1) % boki) for j in range(boki)]]).astype('i8')
    return (v, t) if objetosc(v-v.mean(0), t) > 0 else (v, t[:, ::-1])
def _razem(L):
    V, T, q = [], [], 0
    for v, t in L: V.append(v); T.append(t+q); q += len(v)
    return np.concatenate(V), np.concatenate(T)
def wiezadlo_szerokie(s):
    """fałd otrzewnej: od brzegu macicy do ściany miednicy; górny brzeg obejmuje jajowód, dolny sięga dna miednicy"""
    Z = zenskie_pola(); jo = Z['jo']; n, m = 46, 34; g = rowno(np.vstack([[(12, -103, 852)], jo[14:-12:4]+[0, 0, -1.5], [(53, -57, 852), (56.5, -63, 851)]]), .5); g = g[np.linspace(0, len(g)-1, n).round().astype(int)]
    d = krzywa(np.array([(9.5, -66, 829), (18, -67, 822), (30, -69, 819), (42, -71, 819), (52, -72, 822), (57.5, -72, 828)], float), .5); d = d[np.linspace(0, len(d)-1, n).round().astype(int)]; q = np.linspace(0, 1, m)[:, None, None]
    sr = krzywa(np.array([(20.5, -92, 846), (27, -84, 842), (36, -77, 838), (46, -72, 836), (53, -68, 837), (58, -67, 839)], float), .5); sr = sr[np.linspace(0, len(sr)-1, n).round().astype(int)]
    A = (1-q)**2*g+2*q*(1-q)*(2*sr-.5*g-.5*d)+q**2*d; A[..., 1] += .7*np.sin(A[..., 0]*.5+q[..., 0]*7)*np.sin(np.pi*q[..., 0])
    return plat(A, 1.1)
def plat(A, gr):
    """zamknięty płat z siatki punktów A[m,n,3] i grubości gr (liczba albo [m,n]); brzegi zaokrąglone"""
    m, n = A.shape[:2]; du = np.gradient(A, axis=1); dv = np.gradient(A, axis=0); N = np.cross(du, dv); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; g = np.broadcast_to(np.asarray(gr, float), (m, n))/2
    V = np.concatenate([(A+N*g[..., None]).reshape(-1, 3), (A-N*g[..., None]).reshape(-1, 3)]); i = np.arange(m*n).reshape(m, n); q = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4); T_ = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); D = T_[:, ::-1]+m*n
    b = np.concatenate([i[0, :-1], i[:-1, -1], i[-1, :0:-1], i[:0:-1, 0]]); c = np.roll(b, -1); B = np.concatenate([np.stack([b, b+m*n, c], 1), np.stack([c, b+m*n, c+m*n], 1)]); t = np.concatenate([T_, D, B]); return (V, t) if objetosc(V-V.mean(0), t) > 0 else (V, t[:, ::-1])
def odsunieta(s, zr, czym):
    """narząd z bazy w wersji kobiecej: wcisk po macicy, pochwie i przydatkach"""
    v, t = wczytaj(zr); Z = zenskie_pola(); h = 1.; S = Siatka3(v.min(0)-4, v.max(0)+4, h)
    if czym == 'esica':
        J = np.array([2., -52, 868]); d = np.linalg.norm(v-J, axis=1); f = np.clip((d-16)/46, 0, 1); f = f*f*(3-2*f); g = np.clip((940-v[:, 2])/62, 0, 1); g = g*g*(3-2*g); v = v+np.stack([np.zeros(len(v)), 4*f*g, 44*f*g], 1); v, t, _ = zagesc(v, t, 2.5); S = Siatka3(v.min(0)-4, v.max(0)+4, 1.4)
    B = S.odl(S.bryla(v, t)); from scipy.interpolate import RegularGridInterpolator as RI; G = Z['S']; P = S.punkty(); F = np.full(S.k, 50.)
    for k in ('pochwa', 'macica', 'jajowod', 'jajnik'):
        I = RI(G.osie(), Z[k].astype('f4'), bounds_error=False, fill_value=50.); a = I(P.reshape(-1, 3)).reshape(S.k); b = I((P*[-1, 1, 1]).reshape(-1, 3)).reshape(S.k); F = np.minimum(F, np.minimum(a, b))
    v, t = S.pow(gf(np.maximum(B, 1.1-F), 1.)); v, t = bez_okruchow(v, t, .2); return wygladz(v, t, 1.8), t

# ================= mięśnie i narządy dorysowane (w bazie ich nie ma) =================
def _pr(P, n): P = krzywa(np.array(P, float), 1.) if len(P) > 2 else np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.linspace(0, d[-1], n); return np.stack([np.interp(s, d, P[:, k]) for k in range(3)], 1)
def _wygl2(X, ile=2):
    for _ in range(ile):
        Y = X.copy(); Y[1:-1] = .25*X[:-2]+.5*X[1:-1]+.25*X[2:]; X = Y.copy(); X[:, 1:-1] = .25*Y[:, :-2]+.5*Y[:, 1:-1]+.25*Y[:, 2:]
    return X
def plat_miesnia(poprz, gr=6., n=34, m=40, nad=None, kier=None, odst=.6, kraw=.14, kon=.26, sc=(.05, .08), zas=70., fald=.12, seed=1, sc_f=None, nad_do=(1.4, 1.5)):
    """mięsień z wachlarza włókien. poprz = [(t, linia)] od przyczepu początkowego (t=0) do końcowego (1); nad = scena przeszkód, kier = kierunek „na zewnątrz” (wektor albo funkcja punktu);
    zwraca v, t, w (u, a, b, ścięgno ×255), sz, dl"""
    from scipy.interpolate import PchipInterpolator as PI
    tt = np.array([q[0] for q in poprz]); C = np.stack([_pr(q[1], n) for q in poprz]); T = np.linspace(0, 1, m); A = PI(tt, C, axis=0)(T) if len(tt) > 2 else C[0]+(C[1]-C[0])*T[:, None, None]
    s = np.linspace(0, 1, n); g = np.asarray(gr(T[:, None], s[None])) if callable(gr) else gr*(kraw+(1-kraw)*np.sin(np.pi*np.clip(s, .001, .999))**.42)[None]*(kon+(1-kon)*np.sin(np.pi*np.clip(T, .001, .999))**.55)[:, None]
    g = np.broadcast_to(g, (m, n)).copy(); rng = np.random.default_rng(seed); fz = rng.random(6)*6.28; g *= 1+fald*(np.sin(s*17+fz[0])*.5+np.sin(s*29+fz[1]+T[:, None]*2)*.35)
    if nad is not None:
        for it in range(3):
            K = (kier(A.reshape(-1, 3)) if callable(kier) else np.broadcast_to(np.array(kier, float), (m*n, 3))); K = K/np.linalg.norm(K, axis=1)[:, None]; O = A.reshape(-1, 3)+K*zas; h = nad.run(O.astype('f4'), (-K).astype('f4'), query='DISTANCE'); h = np.where(h > 1e4, 1e4, h); w = (zas-h)+g.ravel()/2+odst; w = np.where((h < zas+g.ravel()/2+odst) & (h > 0), np.maximum(w, 0), 0).reshape(m, n)*np.clip((nad_do[1]-T)/(nad_do[1]-nad_do[0]), 0, 1)[:, None]
            if it < 2: w = np.maximum(w, _wygl2(w[..., None], 5)[..., 0])
            A = A+K.reshape(m, n, 3)*w[..., None]; A = _wygl2(A, 2) if it < 2 else A
    v, t = plat(A, g); u = np.broadcast_to(T[:, None], (m, n)); a = np.broadcast_to(s[None], (m, n)); sg = np.maximum(np.clip(1-u/max(sc[0], 1e-3), 0, 1), np.clip(1-(1-u)/max(sc[1], 1e-3), 0, 1)) if sc_f is None else np.broadcast_to(sc_f(u, a, A), (m, n))
    w = np.concatenate([np.stack([u.ravel()*255, a.ravel()*255, np.full(m*n, 128+k*20), np.clip(sg, 0, 1).ravel()*255], 1) for k in (1, -1)]); W = np.linalg.norm(np.diff(A, axis=1), axis=2).sum(1); L = np.linalg.norm(np.diff(A, axis=0), axis=2).sum(0); return v, t, w, int(np.clip(np.quantile(W, .7)/2, 3, 250)), int(np.clip(np.median(L), 8, 1000))
def _polacz(L):
    """kilka płatów w jeden obiekt (włókna każdej części zachowane)"""
    V, T, W, q = [], [], [], 0
    for v, t, w, *_ in L: V.append(v); T.append(t+q); W.append(w); q += len(v)
    return np.concatenate(V), np.concatenate(T), np.concatenate(W), max(x[3] for x in L), max(x[4] for x in L)
def _sc(*x, bez=None):
    v, t = wczytaj([f for y in x for f in pliki(y)])
    if bez is not None: c = v[t].mean(1); t = t[~bez(c)]
    return scena(v, t)
CZ = ['Left temporal bone', 'Left parietal bone', 'Frontal bone', 'Sphenoid bone']; LUK = lambda c: (c[:, 0] > 47.5) & (c[:, 2] < 1527) & (c[:, 2] > 1486) & (c[:, 1] < -72)
def zwacz(s):
    zu = _sc('Mandible'); b = plat_miesnia([(0, [(56, -131, 1493), (58.5, -122, 1497), (59, -112, 1501), (57.5, -103, 1504)]), (.5, [(49.5, -130, 1466), (50, -119, 1470), (50, -108, 1474), (49, -100, 1478)]), (1, [(43, -120, 1447), (45, -113, 1449), (45, -106, 1455), (45, -100, 1463)])], 4.4, nad=zu, kier=(1, 0, 0), odst=.3, sc=(.06, .06), n=22, m=30, zas=30, seed=3)      # część głęboka
    a = plat_miesnia([(0, [(49.5, -147, 1485), (54.5, -138, 1490), (58, -128, 1495), (59.5, -117, 1499)]), (.42, [(48.5, -140, 1466), (52.2, -130, 1470), (53.6, -119, 1473), (52.8, -109, 1476)]), (1, [(41, -131, 1437), (43, -121, 1440), (44, -111, 1445), (44.5, -101, 1453)])], 6.6, nad=scena(*_razem([wczytaj('Mandible'), b[:2]])), kier=(1, 0, 0), odst=.2, sc=(.20, .07), n=28, m=34, zas=30, seed=4)
    return _polacz([a, b])
def _sc_lustro(*x, bez=None):
    """scena kości prawej strony odbitych na lewą (model liczony zawsze po lewej)"""
    v, t = wczytaj([f for y in x for f in pliki(y)]); v = v*[-1, 1, 1]; t = t[:, ::-1]
    if bez is not None: t = t[~bez(v[t].mean(1))]
    return scena(v, np.ascontiguousarray(t))
def _pod_skora(w, kosc, prawa=False, pod=3.6, nad_=1.2):
    """dosuwa mięsień leżący tuż pod skórą: wierzch co najmniej `pod` mm w głąb od powierzchni skóry, ale nie płycej niż `nad_` mm nad kością (wzdłuż osi x)"""
    v, t, *x = w; v = v.copy(); q, u = _obj('FJ2810'); q, u = zgrzej(q, u.astype('i8')); sk = scena(q, u); O = np.c_[np.full(len(v), 120.), v[:, 1:]].astype('f4'); D = np.tile(np.array([-1, 0, 0], 'f4'), (len(v), 1))
    hs = sk.run(O*np.array([-1, 1, 1], 'f4'), -D, query='DISTANCE') if prawa else sk.run(O, D, query='DISTANCE'); hk = kosc.run(O, D, query='DISTANCE'); gora = np.clip((v[:, 2]-1508)/10, 0, 1); d = np.where(hs < 1e4, np.maximum(v[:, 0]-(120-hs-pod), 0), 0)*gora
    n = len(v)//2; W, S_ = np.arange(n), np.arange(n, 2*n)
    if v[W, 0].mean() < v[S_, 0].mean(): W, S_ = S_, W                                # W = wierzch (bocznie), S_ = spód
    nad_ += .5*prawa; x0 = v[W, 0]-d[W]; dno = np.where(hk[W] < 1e4, 120-hk[W]+nad_, -99);      # wyświetlana prawa kość ciemieniowa jest do ok. 1 mm szersza niż w bazie
    x0 = np.where(d[W] > 0, np.maximum(x0, np.minimum(dno, v[W, 0])), x0)
    if prawa: x0 = np.where((v[W, 2] > 1518) & (hk[W] < 1e4), np.maximum(x0, dno-.2), x0)
    v[W, 0] = x0; v[S_, 0] = np.minimum(v[S_, 0], x0-.6); return (v, t, *x)
def skroniowy(s):
    p = s == 'P'; cz = _sc_lustro(*[x.replace('Left', 'Right') for x in CZ], bez=LUK) if p else _sc(*CZ, bez=LUK); yz = [(-131, 1531), (-128, 1549), (-117, 1569), (-98, 1586), (-75, 1593), (-52, 1588), (-34, 1572), (-26, 1552), (-31, 1535)]; h = lambda y, z: 110-float(cz.run(np.array([[110, y, z]], 'f4'), np.array([[-1, 0, 0]], 'f4'), query='DISTANCE')[0]); A = [(h(y, z)+1, y, z) for y, z in yz]
    lin = lambda f, x: [tuple(np.array(a)*(1-f)+np.array([x, -124+(y+80)*.10, 1489+(z-1555)*.05])*f) for a, (y, z) in zip(A, yz)]
    w = _pod_skora(plat_miesnia([(0, A), (.35, lin(.36, 53)), (.68, lin(.70, 49)), (.86, lin(.88, 47)), (1, [(44.8, -133, 1482), (45, -132, 1489), (45, -128, 1493), (45, -122, 1489)])], lambda t, s: (1.6+11.5*np.clip(t/.72, 0, 1)**1.3*np.clip((1.06-t)/.3, .35, 1))*(.30+.70*np.sin(np.pi*np.clip(s, .002, .998))**.45)*(1-.55*np.clip((s-.55)/.3, 0, 1)*np.clip((.9-t)/.3, 0, 1)), nad=cz, kier=lambda P: np.stack([np.ones(len(P)), np.zeros(len(P)), np.clip((P[:, 2]-1545)/60, 0, 1)], 1), odst=.3, n=46, m=46, sc=(.02, .20), zas=60, nad_do=(.52, .74), seed=5), cz, p)
    return (w[0]*[-1, 1, 1], w[1][:, ::-1], *w[2:]) if p else w
def skrzydlowy_boczny(s):
    g = plat_miesnia([(0, [(28, -118, 1500), (32, -111, 1501.5), (34, -104, 1502)]), (.5, [(34, -110, 1499), (36.5, -105, 1500.5), (38, -100, 1501)]), (1, [(41.5, -97.5, 1499), (43, -96.5, 1500.5), (44.5, -95.5, 1501.5)])], 4.6, n=16, m=22, sc=(.05, .12), seed=6)
    d = plat_miesnia([(0, [(20, -124.5, 1494), (21.5, -122.5, 1487), (23, -120, 1480.5)]), (.45, [(30, -113.5, 1495.5), (31, -111.5, 1489.5), (31.5, -109, 1485)]), (1, [(41, -99, 1498), (41.5, -98.2, 1495.5), (42, -97.5, 1493)])], 8.4, n=18, m=26, sc=(.05, .12), seed=7); return _polacz([g, d])
def skrzydlowy_przysrodkowy(s): return plat_miesnia([(0, [(12.5, -118, 1492), (16.5, -117.5, 1485), (20.5, -117.5, 1478)]), (.5, [(23, -108.5, 1478), (26.5, -110, 1469), (28, -114.5, 1461)]), (1, [(37.5, -99, 1464), (38, -107, 1453.5), (35.5, -118, 1447)])], 9.5, nad=_sc('Mandible'), kier=(-1, 0, 0), odst=.3, zas=22, n=22, m=30, sc=(.05, .10), seed=8)
def policzkowy(s): return plat_miesnia([(0, [(30, -131, 1477), (28.5, -126, 1469), (27.5, -124.5, 1462), (30, -128, 1454), (33, -131, 1448)]), (.4, [(33.5, -146, 1475.5), (34, -145, 1469), (34, -145, 1462), (34, -145, 1455), (33.5, -146, 1449)]), (.75, [(30.5, -161, 1470), (31.5, -161, 1466), (31.7, -161, 1461), (31.5, -161, 1456.5), (30.5, -160, 1452)]), (1, [(23, -172.5, 1465), (24, -172, 1463), (24.5, -172, 1460.5), (24, -171.5, 1458), (23, -171.5, 1456)])], 3.2, nad=_sc('re:^Left (upper|lower).*tooth$', 'Left maxilla'), kier=(1, -.25, 0), odst=.2, zas=26, n=26, m=34, sc=(.04, .02), seed=9)
def okrezny_ust(s):
    """połowa pierścienia wokół ust; włókna wzdłuż szpary"""
    q = np.linspace(-90, 90, 15); f = np.radians(q); w = lambda a, bz, dy: [(.65+a*np.cos(x), -189.5+dy+17*(1-abs(np.sin(x)))**1.2*(a/24), 1460+bz*np.sin(x)) for x in f]; L = [(0, w(16, 3.2, .6)), (.35, w(20, 7.4, -1.2)), (.7, w(24.5, 12, 1.2)), (1, w(28, 16, 4))]
    tt = np.array([l[0] for l in L]); zab = _sc('re:^Left (upper|lower).*tooth$', 'Gingiva of lower jaw', 'Gingiva of upper jaw', 'Mandible', 'Left maxilla'); P = np.stack([_pr(l[1], 40) for l in L]); pp = [(float(i)/39, P[:, i]) for i in range(40)]
    return plat_miesnia(pp, lambda t, s: 4.4*(.25+.75*np.sin(np.pi*np.clip(s, .002, .998))**.5)*np.ones_like(t), nad=zab, kier=lambda P: np.stack([np.clip(P[:, 0]-.6, 0, 40)*.035, -np.ones(len(P)), np.zeros(len(P))], 1), odst=.5, zas=30, n=14, m=46, sc=(.0, .0), fald=.05, seed=10)
def okrezny_oka(s):
    """pierścień wokół oczodołu: część powiekowa i oczodołowa; włókna okrężne"""
    q = np.linspace(-150, 210, 49); f = np.radians(q); c = np.array([32.6, 0, 1519.5]); w = lambda a, b, x0=0: [(c[0]+x0+a*np.cos(x), -168, c[2]+b*np.sin(x)-.12*a*np.cos(x)) for x in f]
    L = [w(12.6, 2.6, 0), w(15.5, 8.5, .2), w(20.5, 15.5, .6), w(26, 22.5, 1.6)]; P = np.stack([np.array(l) for l in L]); sc = _sc('Frontal bone', 'Left zygomatic bone', 'Left maxilla', 'Left nasal bone', 'Left sclera', 'Left cornea', 'Left lacrimal gland', 'Tarsal plate of left upper eyelid', 'Tarsal plate of left lower eyelid', 'Left lacrimal bone')
    return plat_miesnia([(i/48, P[:, i]) for i in range(49)], lambda t, s: 1.9*(.35+.65*np.sin(np.pi*np.clip(s, .002, .998))**.5)*np.ones_like(t), nad=sc, kier=lambda P: np.stack([np.clip((P[:, 0]-34)*.055, -.2, 1.5), -np.ones(len(P)), np.zeros(len(P))], 1), odst=.35, zas=34, n=18, m=72, sc=(0, 0), fald=.04, seed=11)
def jarzmowe(s):
    """mm. jarzmowe i dźwigacze wargi: wąskie taśmy od kości jarzmowej i brzegu podoczodołowego do kącika i wargi"""
    zab = _sc('Left maxilla', 'Left zygomatic bone', 're:^Left (upper|lower).*tooth$'); k = (.55, -.85, 0); L = []
    for A, B, g, x in [([(47, -152, 1489), (44, -155, 1491)], [(26, -174, 1465), (24.5, -175.5, 1467)], 3.0, 1), ([(41, -158, 1494), (39, -160, 1495.5)], [(20, -180, 1468), (18, -181.5, 1469)], 2.2, 2), ([(34, -165, 1501), (26, -169, 1502)], [(16, -183, 1470), (11, -185, 1470)], 2.0, 3)]: a, b = np.array(A, float), np.array(B, float); mm_ = (a+b)/2+np.array([3.2, -3.6, 0]); L.append(plat_miesnia([(0, a), (.5, mm_), (1, b)], g, nad=zab, kier=k, odst=.5, zas=30, n=8, m=24, sc=(.05, .04), seed=20+x))
    return _polacz(L)
def _pole_z(S, *x): b = np.logical_or.reduce([S.bryla(*wczytaj(f)) for y in x for f in pliki(y)]); return S.odl(b)
def przyusznica(s):
    """płat powierzchowny: soczewka tuż pod skórą na żwaczu i za gałęzią żuchwy; część głęboka w dole zażuchwowym"""
    S = Siatka3([32, -134, 1438], [72, -70, 1514], .7); P = S.punkty().reshape(-1, 3); X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True); sk = gf(_wn_skora(S), 2.); yy = Y+98+(Z-1476)*.20
    gx = lambda a, b, q: -gmin(-a, -b, q); f = (np.sqrt(((Y+101+(Z-1476)*.24)/(10+np.clip(Z-1446, 0, 52)*.36))**2+((Z-1476)/27)**2)-1)*15; f = gx(gx(f, sk+3.4+.004*((yy)**2+(Z-1475)**2)*.9, 4.), 44.5-X, 3.)       # wypełnia miejsce od żwacza i gałęzi żuchwy po skórę
    f = gmin(f, _elip(P, (47.5, -88, 1474), np.eye(3), (9.5, 8.5, 22)).reshape(S.k), 6); f = f+.75*np.sin(X*.62+.4+Z*.11)*np.sin(Y*.58+1+Z*.17)*np.sin(Z*.55+Y*.13)+.35*np.sin(Y*1.05+X*.4)*np.sin(Z*1.15+X*.3+Y*.2); f = np.maximum(f, sk+2.6); zw = zwacz(s)
    p = np.minimum(S.odl(S.bryla(zw[0], zw[1]))-.35, _pole_z(S, 'Mandible', 'Left temporal bone', 'Left zygomatic bone', 'Left sternocleidomastoid', 're:^Left digastric$', 'Left stylohyoid')-.5); v, t = S.pow(gf(np.maximum(f, -p), 1.)); v, t = bez_okruchow(v, t, .3); return wygladz(v, t, 1.3), t
def _wn_skora(S):
    v, t = _obj('FJ2810'); v, t = zgrzej(v, t.astype('i8')); sc = scena(v, t); P = S.punkty().reshape(-1, 3); h = sc.run((P*[1, 1, 1]+[60, 0, 0]).astype('f4'), np.tile(np.array([-1, 0, 0], 'f4'), (len(P), 1)), query='DISTANCE'); return np.where(h > 1e4, 30., h-60).reshape(S.k)      # + na zewnątrz (liczone z boku)
def tarczyca(s):
    S = Siatka3([-32, -128, 1350], [32, -84, 1420], .6); P = S.punkty().reshape(-1, 3); f = np.full(len(P), 99.)
    for z in (1, -1): f = gmin(f, _wzdluz(P, krzywa(np.array([(11*z, -106, 1408), (14.5*z, -106, 1398), (15.5*z, -106, 1384), (13.5*z, -107, 1371), (11*z, -108, 1364)], float), .8), [3, 7, 9, 8.6, 5], [4, 8.5, 10.5, 9.5, 5]), 2)
    f = gmin(f, _wzdluz(P, krzywa(np.array([(-10, -111, 1372), (0, -116.5, 1373), (10, -111, 1372)], float), .8), [6, 5, 6], [3.4, 2.6, 3.4], kosz=[0, 0, 1]), 3).reshape(S.k); X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True); f = f+.35*np.sin(X*1.1+1)*np.sin(Y*1.0)*np.sin(Z*.9)
    p = _pole_z(S, 'Trachea', 'Thyroid cartilage', 'Cricoid cartilage', 'Esophagus', 're:part of (left|right) cricothyroid$', 're:inferior pharyngeal constrictor$')-.5; m = _pole_z(S, 're:longus colli$', 're:cervical vertebra$')-.5; t_ = 99.
    for z in (1, -1): t_ = np.minimum(t_, _wzdluz(P, krzywa(np.array([(19*z, -110, 1340), (19*z, -110, 1374), (20.5*z, -106, 1398), (22.5*z, -101, 1421)], float), 1.), 4.6, 4.6).reshape(S.k))
    for z, dx, dy in [(q, *w) for q in (1, -1) for w in ((2.5, 5), (5, 1), (6, 7))]: t_ = np.minimum(t_, _wzdluz(P, krzywa(np.array([((19+dx)*z, -110+dy, 1340), ((19.3+dx)*z, -108.4+dy, 1374), ((20.5+dx)*z, -106+dy, 1398), ((22.5+dx)*z, -101+dy, 1421)], float), 1.), 4.8, 4.8).reshape(S.k))      # nic z tyłu i z boku od t. szyjnej wspólnej
    v, t = S.pow(gf(-gmin(-f, np.minimum(np.minimum(p, m), t_), 1.2), .9)); v, t = bez_okruchow(v, t, .1); return wygladz(v, t, 1.), t
def dziasla(s):
    """dziąsła: cienka warstwa na wyrostkach zębodołowych przy szyjkach zębów (odsadzona od kości, więc brzeg jest gładki)"""
    S = Siatka3([-38, -186, 1432], [39, -126, 1488], .5); z = gf(_pole_z(S, 're:tooth$'), .8); g = gf(_pole_z(S, 're:^Gingiva'), 1.6); k = gf(_pole_z(S, 'Mandible', 're:maxilla$'), 1.6); gx = lambda a, b, q: -gmin(-a, -b, q)
    X, Y, Z = np.meshgrid(*S.osie(), indexing='ij', sparse=True); F = gx(gx(gx(gmin(k, z+.7, 1.6)-1.3, z-4.6, 1.6), g-1.3, 1.2), np.abs(Z-1460.5+(Y+160)*.03)-15.2, 2.5); v, t = S.pow(gf(F, 1.)); v, t = bez_okruchow(v, t, .06); return wygladz(v, t, 1.), t
def rdzen(s):
    """rdzeń kręgowy w kanale kręgowym: od rdzenia przedłużonego do L1/L2, ze zgrubieniami, stożkiem i ogonem końskim"""
    KANAL = [(1468, -58.6), (1450, -62), (1435, -65), (1420, -67), (1405, -68), (1390, -67.6), (1375, -64.5), (1360, -60.5), (1345, -56), (1330, -50), (1315, -43.5), (1300, -38.5), (1285, -35), (1270, -32.5), (1255, -31), (1240, -29.7), (1225, -29.5), (1210, -29.8), (1195, -31.5), (1180, -33.5), (1165, -35.5), (1150, -38.5), (1135, -41.5), (1120, -47), (1105, -50.5), (1090, -55.5), (1075, -59.5), (1060, -64.5), (1045, -69.5), (1030, -73), (1012, -73.5), (995, -72), (980, -69), (965, -65), (950, -59), (935, -52)]      # (z, y) środka kanału, zmierzone z siatek kręgów
    P = [(0., y, float(z)) for z, y in KANAL if z > 1018]; C = [('', y, float(z), 0.) for z, y in KANAL]
    os_ = krzywa(np.array(P), 1.); z = os_[:, 2]; a = np.interp(z, [1022, 1035, 1055, 1085, 1130, 1250, 1335, 1365, 1390, 1415, 1450, 1470], [.6, 2.4, 4.8, 5.3, 4.4, 4.2, 5.0, 6.6, 6.9, 6.3, 5.8, 6.4]); b = a*.78
    S = Siatka3([-10, -90, 1016], [10, -18, 1474], 1.); f = _wzdluz(S.punkty().reshape(-1, 3), os_, a[::1], b[::1]).reshape(S.k); v, t = S.pow(gf(f, .7)); L = [(wygladz(v, t, 1.2), t)]; Q = np.array([(0., y, z) for _, y, z, _ in C if z < 1060]+[(0, -42, 915), (0, -27, 893)]); rng = np.random.default_rng(2)
    for j in range(14):
        an = 2*np.pi*j/14; kon = int(rng.integers(5, len(Q)+1)); w = np.linspace(0, 1, kon); L.append(rura_gladka([(np.cos(an)*(2.2+2.6*x)+rng.normal()*.4, q[1]+np.sin(an)*(1.6+1.2*x)+rng.normal()*.4, q[2]) for x, q in zip(w, Q[:kon])], [.8, .75, .6], 5, 5.))
    return _razem(L)
_SZ = {}
def _sciana_brzucha():
    """odległość wewnętrznej powierzchni m. skośnego zewnętrznego od osi (0,−100,z): funkcja kąta (0 = przód) i wysokości"""
    if _SZ: return _SZ['r']
    from scipy.interpolate import RectBivariateSpline as RB
    sc = _sc('Left external oblique'); th = np.arange(2, 150, 3.); zz = np.arange(796, 1160, 6.); R = np.full((len(th), len(zz)), np.nan); D = np.stack([np.sin(np.radians(th)), -np.cos(np.radians(th)), 0*th], 1).astype('f4')
    for j, z in enumerate(zz): h = sc.run(np.tile(np.array([[0, -100, z]], 'f4'), (len(th), 1)), D, query='DISTANCE'); R[:, j] = np.where(h < 1e4, h, np.nan)
    M_ = np.isfinite(R); i = edt(~M_, return_distances=False, return_indices=True); F = R[tuple(i)]; W = np.where(M_, 1., .05); G = gf(F*W, 1.2)/gf(W, 1.2); G = np.where(M_, F, G); G = gf(G, .8); s = RB(th, zz, G, s=0); _SZ['r'] = lambda a, z: s.ev(np.clip(a, 2, 149), np.clip(z, 796, 1156)); return _SZ['r']
def _na_scianie(L, wgl):
    r = _sciana_brzucha(); L = np.array(L, float); q = np.radians(L[:, 0]); d = r(L[:, 0], L[:, 1])-wgl; return np.stack([np.sin(q)*d, -100-np.cos(q)*d, L[:, 1]], 1)
def _plat_sciany(A, B, wgl, gr, sc, n=40, m=44, **k):
    """płat na ścianie brzucha: brzegi A, B jako (kąt, z); wszystkie punkty kładzione na powierzchni w głębokości wgl"""
    f = lambda L: _pr([(a, z, 0) for a, z in L], n)[:, :2]; a, b = f(A), f(B); T = np.linspace(0, 1, 12); return plat_miesnia([(t, _na_scianie(a*(1-t)+b*t, wgl)) for t in T], gr, n=n, m=m, sc=sc, fald=.08, **k)
def skosny_wewnetrzny(s): return _plat_sciany([(126, 955), (112, 957), (97, 948), (84, 932), (74, 908), (60, 880), (47, 858)], [(121, 1012), (108, 1022), (94, 1040), (78, 1066), (58, 1090), (34, 1060), (31, 960), (24, 850)], 4.2, 5., (.03, .10), seed=12)
def poprzeczny_brzucha(s): return _plat_sciany([(128, 1018), (126, 990), (124, 962), (108, 953), (88, 936), (70, 900), (50, 862)], [(40, 1108), (34, 1060), (32, 1000), (31, 950), (28, 900), (22, 860), (15, 826)], 8.6, 3.4, (.10, .14), seed=13)
def prosty_brzucha(s):
    r = _sciana_brzucha(); zz = [1150, 1118, 1080, 1040, 1000, 960, 920, 880, 845, 818, 806]; x0 = [14, 12, 10, 9, 8, 7, 5.5, 4.5, 4, 4, 5]; x1 = [64, 67, 68, 67, 65, 62, 56, 47, 37, 28, 24]; P = []
    for z, a, b in zip(zz, x0, x1):
        x = np.linspace(a, b, 9); y = []
        for q in x:
            th = np.degrees(np.arctan2(q, 95)); 
            for _ in range(4): d = float(r(th, min(z, 1130)))-6.6; th = np.degrees(np.arcsin(np.clip(q/d, 0, .95)))
            y.append(-100-d*np.cos(np.radians(th)))
        P.append(np.stack([x, y, np.full(9, z)], 1))
    P[0][:, 1] += 5; P[-1][:, 1] = np.maximum(P[-1][:, 1], -137); u = np.array([(1150-z)/344 for z in zz]); inter = [.17, .33, .47]
    g = lambda t, s: 9.2*(.25+.75*np.sin(np.pi*np.clip(s, .002, .998))**.40)*(.45+.55*np.clip(np.sin(np.pi*np.clip(t, .002, .998)), 0, 1)**.4)*(1-.30*sum(np.exp(-((t-i-.012*np.sin(s*9+i*20))/.012)**2) for i in inter))
    return plat_miesnia([(float(a), p) for a, p in zip(u, P)], g, n=34, m=90, fald=.03, sc_f=lambda u, a, A: np.maximum.reduce([.95*np.exp(-((u-i-.012*np.sin(a*9+i*20))/.0085)**2) for i in inter]+[np.clip(1-u/.05, 0, 1), np.clip((u-.90)/.08, 0, 1)]), seed=14)
def najszerszy(s):
    prz = _sc('re:^Left \\w+ rib$', 'Left external oblique', 'Left serratus anterior', 'Left serratus posterior inferior', 'Left iliocostalis lumborum', 'Left longissimus thoracis', 'Left iliocostalis thoracis', 'Left spinalis thoracis', 'Left scapula', 'Left infraspinatus muscle', 'Left rhomboid major', 'Left hip bone', 'Left gluteus medius', 're:(thoracic|lumbar) vertebra$', 'Sacrum')
    A = [(3, 4, 1186), (3, 0, 1135), (3, -14, 1062), (3, -24, 998), (3, -14, 929), (28, 0, 912), (52, -8, 926), (76, -30, 948), (92, -48, 957)]; w = [(171, -83, 1262), (173, -82.5, 1257), (175, -82, 1251), (177, -82, 1246), (178.5, -82, 1240), (179.5, -82, 1235), (180.5, -82, 1231), (181, -82, 1228), (181.5, -82, 1226)][::-1]
    q1 = [(48, 8, 1192), (52, 6, 1150), (58, 2, 1098), (64, -8, 1050), (72, -18, 1010), (88, -30, 990), (102, -44, 984), (112, -58, 986), (118, -72, 990)]; q2 = [(96, 2, 1198), (102, -6, 1178), (108, -16, 1150), (114, -26, 1122), (120, -36, 1098), (126, -46, 1080), (131, -56, 1072), (135, -66, 1070), (138, -76, 1072)]; q3 = [(133, -28, 1216), (138, -34, 1206), (142, -40, 1194), (145, -46, 1182), (147, -52, 1172), (149, -58, 1165), (150, -64, 1161), (151, -70, 1160), (152, -76, 1161)]
    q4 = [(158, -62, 1243), (161, -65, 1238), (163, -68, 1232), (165, -71, 1226), (166.5, -74, 1220), (167.5, -77, 1215), (168.5, -80, 1211), (169, -83, 1209), (170, -86, 1208)]; k = lambda P: np.stack([np.clip(P[:, 0], 0, 200)/90, np.where(P[:, 0] < 105, 1., .2), np.zeros(len(P))], 1)
    apo = lambda u, a, A: np.maximum(np.clip((.26+.30*np.clip((a-.30)/.4, 0, 1)*np.clip((1.02-a)/.3, 0, 1)-u)/.10, 0, 1)*np.clip((a-.10)/.18, 0, 1), np.clip((u-.94)/.05, 0, 1))
    return plat_miesnia([(0, A), (.26, q1), (.52, q2), (.76, q3), (.90, q4), (1, w[::-1])], lambda t, s: (1.4+6.2*np.clip((t-.22)/.35, 0, 1)*np.clip((1.05-t)/.18, .35, 1))*(.35+.65*np.sin(np.pi*np.clip(s, .004, .996))**.4), nad=prz, kier=k, odst=.5, n=54, m=70, zas=46, sc_f=apo, fald=.06, seed=15)
def czworoboczny_ledzwi(s): return plat_miesnia([(0, [(44, -46, 957), (58, -44, 957), (74, -45, 956)]), (.5, [(40, -55, 1000), (52, -52, 1000), (64, -52, 998)]), (1, [(30, -63, 1040), (46, -57, 1034), (62, -56, 1025)])], 9., nad=_sc('Left iliocostalis lumborum', 'Left longissimus thoracis', 'Left hip bone'), kier=(.1, -1, 0), odst=.6, zas=20, n=24, m=30, sc=(.05, .06), seed=16)
def wiezadlo_pachwinowe(s): v, t = rura_gladka([(131, -135, 905), (112, -146, 884), (90, -153, 862), (66, -154, 840), (42, -149, 819), (24, -140, 804), (19, -138, 800)], [3.2, 2.8, 2.6, 2.6, 2.8, 3.2, 2.6], 12, 3.); return v, t
def prostownik_krotki_palcow(s):
    """od górno-bocznej powierzchni kości piętowej trzema brzuścami do palców II–IV (grzbiet stopy)"""
    ko = _sc('re:^Left (talus|calcaneus|cuboid bone|.*cuneiform bone|.*metatarsal bone)$', 'Navicular bone of left foot', 're:^Proximal phalanx of left (second|third|fourth) toe$'); pi, _ = wczytaj('Left calcaneus'); g = pi[pi[:, 1] < np.quantile(pi[:, 1], .16)]; P0 = np.array([np.quantile(g[:, 0], .72), g[:, 1].mean(), g[:, 2].max()-1.]); L = []
    for i, (pa, sr) in enumerate([('second', 'second'), ('third', 'third'), ('fourth', 'fourth')]):
        f, _ = wczytaj(f'Proximal phalanx of left {pa} toe'); q = f[f[:, 1] > np.quantile(f[:, 1], .7)]; E = np.array([q[:, 0].mean(), q[:, 1].mean(), q[:, 2].max()+.6]); f, _ = wczytaj(f'Left {sr} metatarsal bone'); q = f[np.abs(f[:, 1]-np.quantile(f[:, 1], .55)) < 5]; M_ = np.array([q[:, 0].mean()+2, q[:, 1].mean(), q[:, 2].max()+2.2]); S0 = P0+np.array([-3+3.2*i, 0, .4*i]); d = lambda p, w: [p-[w, 0, 0], p+[w, 0, 0]]
        L.append(plat_miesnia([(0, d(S0, 2.4)), (.30, d(S0*.55+M_*.45+[1.5, 0, 3.5], 4.2)), (.58, d(M_, 1.6)), (1, d(E, 1.2))], lambda t, s: 5.4*(.3+.7*np.sin(np.pi*np.clip(s, .01, .99))**.5)*np.clip(1.30-t*1.7, .22, 1)*np.clip(.45+t*4, 0, 1), nad=ko, kier=(0, -.15, 1), odst=.4, zas=26, n=9, m=36, sc=(.04, .48), seed=30+i))
    return _polacz(L)
def miedzykostne_grzbietowe_stopy(s):
    """cztery dwugłowe mięśnie w przestrzeniach śródstopia: od sąsiednich trzonów do podstaw paliczków bliższych"""
    N_ = ['first', 'second', 'third', 'fourth', 'fifth']; K = [wczytaj(f'Left {n} metatarsal bone')[0] for n in N_]; F = {2: 'second', 3: 'third', 4: 'fourth'}; L = []
    q = lambda v, u: (lambda w: np.array([w[:, 0].mean(), w[:, 1].mean(), w[:, 2].mean()]))(v[np.abs(v[:, 1]-(v[:, 1].max()+(v[:, 1].min()-v[:, 1].max())*u)) < 4])
    for i in range(4):
        cel = [(2, -1), (2, 1), (3, 1), (4, 1)][i]; f = wczytaj(f'Proximal phalanx of left {F[cel[0]]} toe')[0]; g = f[f[:, 1] > np.quantile(f[:, 1], .7)]; E = np.array([g[:, 0].min()-.4 if cel[1] < 0 else g[:, 0].max()+.4, g[:, 1].mean(), g[:, 2].mean()]); P = [(q(K[i], u)+q(K[i+1], u))/2 for u in (.22, .45, .70)]; d = np.array([0, 0, 4.6]); L.append(plat_miesnia([(0, [P[0]-d*.7, P[0]+d*.8]), (.35, [P[1]-d, P[1]+d*1.1]), (.68, [P[2]-d*.7, P[2]+d*.8]), (1, [E-d*.3, E+d*.3])], 6.2, n=10, m=28, sc=(.04, .28), kon=.2, seed=40+i))
    return _polacz(L)
def miesnie_krocza(s):
    """m. opuszkowo-gąbczasty (na opuszce prącia), kulszowo-jamisty (na odnodze ciała jamistego), poprzeczny powierzchowny krocza"""
    ga = _sc('Corpus spongiosum of penis'); ja = _sc('Corpus cavernosum of penis', 'Left hip bone'); b = plat_miesnia([(0, [(.8, -60, 762), (.8, -78, 748), (.8, -96, 746), (.8, -112, 752)]), (.5, [(8, -64, 768), (10, -80, 760), (9.5, -97, 757), (8.5, -112, 762)]), (1, [(9, -70, 778), (11, -86, 775), (11, -102, 772), (9, -118, 776)])], 2.6, nad=ga, kier=lambda P: np.stack([np.clip(P[:, 0]/9, .05, 1.4), np.zeros(len(P)), -np.clip((776-P[:, 2])/14, .05, 1.4)], 1), odst=.3, zas=24, n=22, m=24, sc=(.08, .06), seed=50)
    v, _ = wczytaj('Left hip bone'); g = v[v[:, 2] < 768]; k = np.array([g[:, 0].mean(), g[:, 1].mean(), g[:, 2].min()+6]); c = plat_miesnia([(0, [k+[-9, -2, 4], k+[-3, -6, -1]]), (.5, [k*.5+np.array([12, -106, 776])*.5+[-4, 0, 0], k*.5+np.array([12, -106, 776])*.5+[4, -4, -4]]), (1, [(8, -108, 778), (13, -112, 772)])], 4., nad=ja, kier=(-.35, -.2, -.9), odst=.3, zas=22, n=12, m=26, sc=(.08, .12), seed=51)
    p = plat_miesnia([(0, [k+[-8, 6, 3], k+[-8, 0, 2]]), (.5, [k*.5+np.array([0, -58, 764])*.5+[0, 3, 0], k*.5+np.array([0, -58, 764])*.5+[0, -3, 0]]), (1, [(1, -54, 764), (1, -60, 763)])], 2.8, n=10, m=20, sc=(.08, .10), seed=52); return _polacz([b, c, p])
