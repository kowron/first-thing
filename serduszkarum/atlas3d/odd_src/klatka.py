"""ODD-KLATKA: tchawica, oskrzela, płuca z segmentami, opłucna, granice, śródpiersie → odd/klatka.json + cialo/wyjscie/odd-klatka.json
  python3 odd_src/klatka.py [--od-nowa] [--bez-paczki]      (ok. 1,5 min od nowa; płuca i opłucna w cache/odd_kl_opl.pkl)
Części: kl_rury (oskrzela), kl_naczynia, kl_tchawica (chrząstki, węzły), kl_pole + kl_pluca (woksele, szczeliny, segmenty), kl_oplucna (łatki, worek, zachyłki). Tu: linie, granice na ścianie, śródpiersie, zraziki i grono, złożenie i zapis."""
import sys, os, json, pickle, time
os.environ['OPENBLAS_NUM_THREADS'] = os.environ['OMP_NUM_THREADS'] = '1'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_oplucna import *; import kl_oplucna as KO
from kl_naczynia import *; from kl_tchawica import *; from kl_pluca import sk, poz, podzial, probka, izolinie, przytnij, gladkie, siec, bez_okruchow, przytnij_przod
from siatki import normalne, uprosc, scena, objetosc
from scipy.spatial import cKDTree
t0 = time.time()
R = Rury(); oskrzela(R); naczynia(R); O, LIN = wszystko('--od-nowa' in sys.argv); S, W = pole(); W = {k: (v.astype('f4') if v.ndim == 3 else v) for k, v in W.items()}; print('płuca', round(time.time()-t0), 's'); from kl_pluca import wsun; wsun(R, S, {s: np.load(T3+f'/cache/odd_kl_D{s}.npy') for s in 'LP'}); from kl_pluca import rozsun; print('odsunięte od oskrzeli:', rozsun(R))
B, PK, LINIE = {}, [], []
def linia(i, s, P, r=.7, cz=None, p=3, gl=1.6, krok=2.6, **k):
    P = np.array(P, float); zam = np.linalg.norm(P[0]-P[-1]) < 1e-6; P = rowno(P, krok)
    if gl and len(P) > 5:
        from scipy.ndimage import gaussian_filter1d as g
        P = g(P, gl, axis=0, mode='wrap') if zam else gladz(P, None, gl)
        if zam: P[-1] = P[0]
    c = cz if cz is not None else sum(q['i'] == i and q['s'] == s for q in LINIE); LINIE.append(dict(i=i, s=s, **({'cz': c} if c else {}), l=1, p=p, dl=round(float(dl(P)[-1]), 1), **k, os=[int(round(x*20)) for x in P.ravel()], r=[int(round(r*50))]*len(P)))
def nad(s, P, o=1.1, co='_pluco'):
    q = O[co, s]; j = cKDTree(q['v']).query(P, k=4)[1]; n = q['N'][j].mean(1); return P+n/np.linalg.norm(n, axis=1)[:, None]*o
def ciag(P, m, przerwa=4):
    """najdłuższy ciąg punktów zamkniętej łamanej spełniających m"""
    P, m = P[:-1], m[:-1].copy(); n = len(P); z = np.where(~m)[0]
    if not len(z): return P
    P = np.roll(P, -z[0], 0); m = np.roll(m, -z[0]); b = None; i = 0
    while i < n:
        if not m[i]: i += 1; continue
        j = i; d = 0
        while j < n and d <= przerwa: d = 0 if m[j] else d+1; j += 1
        if b is None or j-d-i > b[1]-b[0]: b = (i, j-d)
        i = j
    return P[b[0]:b[1]]
def bryla(ob, v, t, i=None, s='S', bar='obszar', tr=400, **k): B[ob, s] = dict(v=np.asarray(v, float), t=np.asarray(t, 'i8'), i=i or ob, s=s, bar=bar, tr=tr, **k)
# ——— bryły gotowe
for (ob, s), o in O.items():
    if not ob.startswith('_'): B[ob, s] = o
for (ob, s), o in {**tchawica(R), **wezly(R)}.items(): B[ob, s] = dict(o, tr=None)
# ——— linie na płucach
for s, z in (('L', 1), ('P', -1)):
    w = [z*70, 5]; linia('o-szczelina-skosna', s, nad(s, LIN['sk', s][0][0]), .8, p=2, widok=[z*75, 6])
    D = LIN['dolny', s][0][0]; linia('o-brzeg-dolny', s, nad(s, D), .75, p=2, widok=[z*35, -12]); linia('o-brzeg-tylny', s, nad(s, LIN['tylny', s][0][0]), .75, gl=5, p=2, widok=[z*140, 5])
    M = LIN['przysr', s][0][0]; d = cKDTree(D).query(M)[0]; F = ciag(M, (M[:, 1] < -98) & (d > 6) & (M[:, 2] < 1340)); F = F if F[0, 2] > F[-1, 2] else F[::-1]; linia('o-brzeg-przedni', s, nad(s, F), .75, p=2, widok=[z*20, 5])
    if z > 0: q = F[(F[:, 2] > 1172) & (F[:, 2] < 1238)]; linia('o-wciecie-sercowe', s, nad(s, q, 1.5), 1.1, p=2, widok=[20, 5])
    if z < 0: linia('o-szczelina-pozioma', s, nad(s, LIN['poz', s][0][0]), .8, p=2, widok=[-55, 6])
    q = O['_pluco', s]; v, t = q['v'], q['t']; P = podzial(*v.T, z); jest = np.zeros((0, 3))      # granice segmentów na powierzchni
    for k, F in P.items():
        for L, zam in izolinie(v, t, gladkie(-F, t, 2), 20):
            L = rowno(L, 2.5); m = cKDTree(jest).query(L)[0] > 3.4 if len(jest) else np.ones(len(L), bool); m &= np.abs(sk(*L.T, z)) > 2.5
            if z < 0: m &= (np.abs(poz(*L.T)) > 2.5) | (sk(*L.T, z) < 0)
            i = np.where(np.diff(np.r_[0, m.astype(int), 0]))[0]
            for a, b in zip(i[::2], i[1::2]):
                if b-a > 8: linia('o-segmenty', s, nad(s, L[a:b], 1.), .55, p=3, widok=[z*70, 5]); jest = np.vstack([jest, L[a:b]])
# ——— ściana klatki: rzut na otoczkę żeber
def sciana_(P, k, o=2.5, gl=2.):
    """przesuwa punkty P wzdłuż poziomego kierunku k (na punkt) aż przed ścianę klatki; o = odstęp (ujemny = w głąb)"""
    P = np.array(P, float); k = np.broadcast_to(np.array(k, float), P.shape); k = k/np.linalg.norm(k, axis=1)[:, None]; T = np.arange(0, 190, 1.); X = P[:, None]+k[:, None]*T[None, :, None]; F = probka(S, W['wn'], X.reshape(-1, 3)).reshape(len(P), -1); hi = S.x0+(np.array(S.k)-1)*S.h; F[((X < S.x0) | (X > hi)).any(2)] = 9
    n = np.array([np.where(f < 0)[0].max() if (f < 0).any() else 0 for f in F]); from scipy.ndimage import gaussian_filter1d as g
    r = T[n].astype(float); r = g(r, gl, mode='nearest') if len(r) > 5 else r; return P+k*(r+o)[:, None]
for s, z in (('L', 1), ('P', -1)):
    zz = np.linspace(1318, 1170 if z > 0 else 1181, 58); X = xprz(zz, z); Q = sciana_(np.c_[X, 0*zz-110, zz], (0, -1, 0)); linia('o-przednia-linia-graniczna', s, Q, 1., p=2, widok=[z*8, 5], sc=dict(szklo=['pluco', 'o-plat'])); linia('o-kat-zebrowo-srodpiersiowy-przedni', s, sciana_(np.c_[X, 0*zz-110, zz], (0, -1, 0), -15), .8, p=3, widok=[z*8, 5])
    f = np.radians(np.linspace(-69.4 if z > 0 else -81.5, 82, 90)); ze = np.interp(np.degrees(f), *np.array(KD, float).T)-(4 if z > 0 else 0); K = np.c_[z*np.cos(f), np.sin(f), 0*f]; Q = np.c_[0*f, 0*f-100, ze]+K*14
    PG = LINIE[-2]['os'][-3:]; q_ = sciana_(Q, K, 2.5, 5.); q_ = np.vstack([np.array(PG)/20., q_[2:]]); linia('o-dolna-linia-graniczna', s, q_, 1., gl=5, p=2, widok=[z*55, 0], sc=dict(szklo=['pluco', 'o-plat'])); linia('o-kat-zebrowo-przeponowy', s, sciana_(Q, K, -9, 5.), .8, gl=5, p=3, widok=[z*55, -8])
    sc = dict(szklo=['skora'])
    for i, x, a, b, k, wid in (('o-linia-przymostkowa', 46, 1296, 1130, (0, -1, 0), 5), ('o-linia-sutkowa', 76, 1290, 1090, (0, -1, 0), 25), ('o-linia-lopatkowa', 88, 1290, 1050, (0, 1, 0), 160)): zz = np.arange(a, b, -4.); linia(i, s, sciana_(np.c_[0*zz+z*x, 0*zz-95, zz], k, 4.), 1., p=2, widok=[z*wid, 5])
    zz = np.arange(1286, 1050, -4.); linia('o-linia-pachowa', s, sciana_(np.c_[0*zz+z*30, 0*zz-90, zz], (z, 0, 0), 4.), 1., p=2, widok=[z*88, 5])
    M = LIN['kat-sr', s][0][0]; F = ciag(M, (M[:, 1] > -88) & (M[:, 2] < 1318) & (M[:, 2] > 1112) & (probka(S, W['kreg'], M) < 15)); linia('o-kat-zebrowo-srodpiersiowy-tylny', s, nad(s, F, .8, '_worek'), .8, p=3, widok=[z*-130, 5])
    G = LIN['kat-dol', s][0][0]; q_ = [probka(S, W[k], G) for k in ('sciana', 'srod', 'kreg')]; F = ciag(G, (q_[0] > q_[1]+1) & (q_[2] > q_[1]-10), 14)
    if len(F) > 6: linia('o-kat-przeponowo-srodpiersiowy', s, nad(s, F, .8, '_worek'), .8, p=3, widok=[z*25, 35])
x = np.arange(-66, 67, 3.); linia('o-linia-miedzygrzebieniowa', 'S', sciana_(np.c_[x, 0*x-60, 0*x+1300], (0, 1, 0), 5.), 1., p=2, widok=[180, 5])
def plat_sciany(z0, z1, o, gr=1.2, n=16, m=12):
    zz = np.linspace(z0, z1, n); u = np.linspace(.04, .96, m); G = [[(xprz(q, -1)+(xprz(q, 1)-xprz(q, -1))*a, -110, q) for a in u] for q in zz]; Q = sciana_(np.array(G, float).reshape(-1, 3), (0, -1, 0), o).reshape(n, m, 3); return plyta(Q, Q+[0, gr, 0])
bryla('o-trojkat-grasiczy', *plat_sciany(1308, 1284.5, 2.), p=2, lt=1, widok=[0, 8]); bryla('o-trojkat-osierdziowy', *plat_sciany(1229, 1185.5, 2.), p=2, lt=1, widok=[8, 5])
# ——— korzeń, krezka, więzadło płucne
def xprzysr(s, z, y, zz):
    X = np.arange(4, 95, 1.); return z*np.interp(0, [0, 1], [0, 1]) if False else np.array([next((x for x, d in zip(X, probka(S, D_[s], np.c_[z*X, 0*X+a, 0*X+b])) if d < .5), np.nan) for a, b in zip(y, zz)])
D_ = {}; siat = np.meshgrid(*S.osie(), indexing='ij', sparse=True)
for s, z in (('L', 1), ('P', -1)): D_[s] = np.load(T3+f'/cache/odd_kl_D{s}.npy')
def wyp(x): x = np.array(x, float); m = np.isnan(x); x[m] = np.interp(np.where(m)[0], np.where(~m)[0], x[~m]); from scipy.ndimage import gaussian_filter1d as g; return g(np.minimum(x, 60), 4., mode='nearest')
for s, z in (('L', 1), ('P', -1)):
    cz_ = 1249 if z > 0 else 1251
    def kolnierz(a0, a1, n, dy, dz, gr, w):
        a = np.radians(np.linspace(a0, a1, n)); y = -79+dy*np.sin(a); q = cz_+dz*np.cos(a); x = wyp(xprzysr(s, z, y, q))+1.5; N = np.c_[0*a, np.sin(a)*dz, np.cos(a)*dy]; N /= np.linalg.norm(N, axis=1)[:, None]; U = np.stack([np.c_[z*np.maximum(x-w*u, 5), y, q]-N*(1.6*np.sin(np.pi*u)) for u in np.linspace(0, 1, 6)], 1); return plyta(U+N[:, None]*gr, U)
    bryla('o-krezka-pluca', *kolnierz(-148, 148, 52, 19.5, 25.5, .9, 13), s=s, bar='oplucna', p=3, lt=1, widok=[z*-70, 8], sc=dict(szklo=['serce', 'aorta', 'o-plat'])); bryla('o-korzen-pluca', *kolnierz(-180, 180, 48, 21, 27, .7, 9), s=s, p=2, lt=1, widok=[z*-60, 5], sc=dict(szklo=['serce', 'pluco', 'o-plat', 'o-s']))
    zz = np.linspace(cz_-25, 1152 if z > 0 else 1166, 22); y = -79+np.linspace(0, 9, 22); x = wyp(xprzysr(s, z, y, zz))+1.5; w = np.linspace(5, 15, 22); U = np.stack([np.c_[z*np.maximum(x-w*u, 4), y, zz] for u in np.linspace(0, 1, 6)], 1); bryla('o-wiezadlo-plucne', *plyta(U+[0, -1.3, 0], U+[0, 1.3, 0]), s=s, bar='wiezadlo', p=3, lt=1, widok=[z*-60, 5], sc=dict(szklo=['serce', 'aorta', 'przelyk']))
# składniki korzenia (odcinki przy wnęce): oskrzele najbardziej z tyłu, t. płucna pośrodku, ż. płucna górna z przodu, dolna najniżej (s. 95–96)
for s, z in (('L', 1), ('P', -1)):
    q_ = lambda i: next(c for c in R.L if c['i'] == i and c['s'] == s and c['cz'] == 0)
    for n_, (K_, kol) in enumerate(((((f'o-oskrzele-glowne-{"lewe" if z > 0 else "prawe"}', .45, 1), (f'o-op-dolne-{"lewe" if z > 0 else "prawe"}', 0, .85 if z > 0 else .5)), None), (((f'o-op-gorne-{"lewe" if z > 0 else "prawe"}', 0, 1),)+((('o-galaz-gorna-l', 0, .7),) if z > 0 else ()), None), (((f'o-t-plucna-{"lewa" if z > 0 else "prawa"}', .5, 1), (f'o-czesc-miedzyplatowa-{"l" if z > 0 else "p"}', 0, 1)), 't'), ((('o-z-plucna-gorna', 0, .8 if z > 0 else 1),), 'z'), ((('o-z-plucna-dolna', 0, 1),), 'z'))):
        T_ = [tnij(q_(i)['P'], q_(i)['r'], u0, u1) for i, u0, u1 in K_]; P = np.vstack([a[0][1 if j else 0:] for j, a in enumerate(T_)]); r = np.concatenate([a[1][1 if j else 0:] for j, a in enumerate(T_)]); l_ = dl(P); u_ = np.r_[0, 1.1, 2.4, np.linspace(4.4, l_[-1]-4.4, max(3, int(l_[-1]/3))), l_[-1]-np.r_[2.4, 1.1, 0]]; k_ = np.interp(np.minimum(u_, l_[-1]-u_), [0, 1.1, 2.4, 4.4], [.45, .78, .94, 1]); r = np.interp(u_, l_, r)*k_; r = np.maximum(r, .15); P = np.stack([np.interp(u_, l_, P[:, a]) for a in range(3)], 1); R.dodaj('o-korzen-pluca', s, P, r+.12, cz=n_, p=4, widok=[z*-60, 5], **({'kol': kol} if kol else {})); R.L[-1]['wolny'] = 1
# ——— błona oskrzelowo-osierdziowa: od przedniej powierzchni rozdwojenia ku tylnej powierzchni osierdzia i przeponie (s. 70)
ser = S.bryla(*__import__('siatki').wczytaj(['Wall of left atrium', 'Wall of ventricle'])); zz = np.linspace(1285, 1176, 26); u = np.linspace(-1, 1, 15); osy = S.osie()[1]; G = np.zeros((26, 15, 3))
for a, q in enumerate(zz):
    sz = np.interp(q, [1176, 1215, 1240, 1262, 1275, 1285], [15, 19, 24, 27, 23, 15])
    for b, k in enumerate(u):
        X = k*sz+3; i, kk = int(round((X-S.x0[0])/S.h)), int(round((q-S.x0[2])/S.h)); m = ser[i, :, kk]; G[a, b] = (X, osy[m].max()+3 if m.any() and q < 1262 else np.nan, q-abs(k)*sz*.45*np.clip((q-1235)/40., 0, 1))
yy = G[:, :, 1]; ok = ~np.isnan(yy); P_ = np.argwhere(ok); j = cKDTree(P_).query(np.argwhere(np.ones_like(ok)))[1]; yy = yy[ok][j].reshape(yy.shape); k_ = np.clip((zz[:, None]-1246)/22., 0, 1); k_ = k_*k_*(3-2*k_); yy = yy*(1-k_)+k_*(-90+(1285-zz[:, None])*.4)
from scipy.ndimage import gaussian_filter as gf2; G[:, :, 1] = np.clip(gf2(yy, 4., mode='nearest'), -93, -66); bryla('o-blona-oskrzelowo-osierdziowa', *plyta(G+[0, .5, 0], G-[0, .5, 0]), bar='blona', p=3, lt=1, widok=[0, 3], sc=dict(ukryj=['serce', 'pien-plucny'], szklo=['aorta', 'mostek', 'zebr', 'o-plat']))
a = np.radians(np.linspace(236, 318, 20)); linia('o-kat-rozdwojenia', 'S', np.c_[24*np.cos(a), 0*a-92.5, 1295+24*np.sin(a)], .8, gl=0, p=2, widok=[0, 3]); PK.append(dict(i='o-kat-rozdwojenia', s='S', x=[.5, -86, 1284], n=[0, -1, 0], r=2., p=2, widok=[0, 3]))
# ——— śródpiersie: to, co między workami opłucnej; podział płaszczyzną czołową przez korzeń i więzadło płucne
X, Y, Z = siat; q_ = W['przep'] < 1.; prz_ = np.where(q_.any(2), S.osie()[2][q_.shape[2]-1-np.argmax(q_[:, :, ::-1], 2)], 0)[:, :, None]; wol = (W['wn'] < -8) & (W['sciana'] > 3) & (W['kreg'] > 1.5) & (D_['L'] > 3.2) & (D_['P'] > 3.2) & (W['przep'] > 1.5) & (Z > np.maximum(prz_, 1150)) & (Z < 1322) & (X > np.where(Y < -120, np.minimum(xprz(Z, -1), np.interp(Z, [1140, 1190, 1230, 1262, 1290, 1322], [-14, -26, -44, -40, -26, -22])), np.interp(Z, [1140, 1190, 1230, 1262, 1290, 1322], [-20, -28, -56, -62, -50, -36]))) & (X < np.where(Y < -120, np.maximum(xprz(Z, 1), np.interp(Z, [1140, 1180, 1230, 1262, 1290], [40, 74, 70, 34, 16])), np.interp(Z, [1140, 1180, 1200, 1230, 1262, 1290, 1322], [30, 34, 60, 72, 68, 48, 36])))
from scipy.ndimage import label, binary_opening as opn
wol = opn(wol, iterations=2); l, n = label(wol); wol = l == np.bincount(l.ravel())[1:].argmax()+1; F = S.odl(wol); gr = Y+79-(Z-1240)*.04
for i, f, w in (('o-jama-srodpiersiowa-przednia', gr+1, [15, 8]), ('o-jama-srodpiersiowa-tylna', -gr+1, [160, 8])): v, t = siec(S, gf2(np.maximum(F, f).astype('f4'), 1.), 2.4, .1); bryla(i, v, t, bar='jama', tr=1500, p=2, lt=0, widok=w, sc=dict(szklo=['serce', 'aorta', 'pluco', 'o-plat', 'o-s', 'pien-plucny', 'przelyk', 'mostek', 'zebr']))
zz = np.linspace(1284, 1230, 14); x = np.full(14, 3.) ; A = sciana_(np.c_[x, 0*zz-110, zz], (0, -1, 0), -17); U = np.stack([A+[0, 22*q, 0] for q in np.linspace(0, 1, 6)], 1); bryla('o-przegroda-srodpiersiowa', *plyta(U+[1., 0, 0], U-[1., 0, 0]), p=3, lt=1, widok=[55, 8], sc=dict(szklo=['mostek', 'zebr', 'chrzastki-zebr', 'pluco', 'o-plat', 'o-opl']))
# ——— zraziki na powierzchni żebrowej płuca prawego (komórki ok. 1 × 1,5–2 cm, s. 89, 114) i powiększone grono na końcu oskrzela 9
c0 = np.array([-119., -88, 1176]); q = O['_pluco', 'P']; v, t, N = q['v'], q['t'], q['N']; m = np.linalg.norm(v-c0, axis=1) < 46; f_ = m[t].all(1); from siatki import zwarta; v1, t1 = zwarta(v, t[f_]); jj = cKDTree(v).query(v1)[1]; n1 = N[jj]
rng = np.random.default_rng(5); K = [];  p_ = v1*[1, 1, .62]
for k in rng.permutation(len(v1)):
    if all(np.linalg.norm(p_[k]-p_[a]) > 10.2 for a in K): K.append(k)
d2 = np.sort(cKDTree(p_[K]).query(p_, k=2)[0], 1); g_ = d2[:, 1]-d2[:, 0]; brz = 33-np.linalg.norm(v1-c0, axis=1)
a, b = przytnij(v1, t1, np.minimum(gladkie(g_, t1, 1)-2.7, brz)); bryla('o-zraziki-plucne', nad('P', a, 1.3), b, s='P', tr=1500, p=4, lt=1, widok=[-85, 3]); a, b = przytnij(v1, t1, np.minimum(2.4-gladkie(g_, t1, 1), brz)); bryla('o-przegrody-miedzyzrazikowe', nad('P', a, 1.5), b, s='P', bar='wiezadlo', tr=1500, p=4, lt=1, widok=[-85, 3])
for k, (L, zam) in enumerate(izolinie(v1, t1, np.minimum(gladkie(g_, t1, 1)-1.6, brz-2), 25)[:7]): L = rowno(L, 1.5)[:max(6, int(len(L)*.45))]; R.dodaj('o-zz-miedzyzrazikowe', 'P', nad('P', L, .9), [.5, .3], cz=k, kol='z', p=4, widok=[-85, 3])
e = os_(R, 'o-os9-p')[0]; A = e[-1]; k = e[-1]-e[-4]; k /= np.linalg.norm(k); a1 = np.cross(k, [0, 1, 0]); a1 /= np.linalg.norm(a1); b1 = np.cross(k, a1); L_ = lambda x, y, z: A+k*x+a1*y+b1*z; w9 = [-75, 0]
R.dodaj('o-oskrzeliki', 'P', krzywa([A, L_(2.5, .3, 0), L_(5, 0, .3)], .8), [.7, .5], od=('o-os9-p', 'P', 0), p=4, widok=w9); G1 = []
for c, s_ in enumerate((1, -1)):
    R.dodaj('o-oskrzeliki-koncowe', 'P', krzywa([L_(5, 0, .3), L_(6.4, 1.3*s_, .2), L_(7.6, 2.4*s_, 0)], .6), [.42, .34], od=('o-oskrzeliki', 'P', 0), cz=c, p=4, widok=w9)
    for d, h in enumerate((1, -1)):
        E1 = L_(9.6, (2.4+1.3*(h > 0)*1.2)*s_+.2, 1.5*h); R.dodaj('o-oskrzeliki-oddechowe', 'P', krzywa([L_(7.6, 2.4*s_, 0), L_(8.7, 2.7*s_, .7*h), E1], .5), [.33, .28], od=('o-oskrzeliki-koncowe', 'P', c), cz=2*c+d, p=4, widok=w9)
        for j, (o1, o2) in enumerate(((.9, .5), (-.7, .9))): E2 = E1+k*1.7+a1*o1*s_+b1*o2*h; R.dodaj('o-przewodziki-pecherzykowe', 'P', krzywa([E1, (E1+E2)/2+k*.2, E2], .5), [.3, .34], od=('o-oskrzeliki-oddechowe', 'P', 2*c+d), cz=4*c+2*d+j, p=4, widok=w9); G1.append((E2, E2-E1))
wo, pe = [], []; fib = lambda n: np.array([[np.sqrt(1-y*y)*np.cos(2.4*i), y, np.sqrt(1-y*y)*np.sin(2.4*i)] for i, y in enumerate(np.linspace(-.92, .92, n))])
for E2, k2 in G1: k2 = k2/np.linalg.norm(k2); C = E2+k2*.8; wo.append(elipsoida(C, (.62, .62, .85), k2, 1)); pe += [elipsoida(C+f*.86, (.42,)*3, f, 1) for f in fib(11) if f@k2 > -.75]
bryla('o-woreczki-pecherzykowe', *lacz(wo), s='P', bar='sluzowka', tr=None, p=4, lt=0, widok=w9); bryla('o-pecherzyki-plucne', *lacz(pe), s='P', bar='plat2', tr=3200, bl=.2, p=4, lt=0, widok=w9)
C = G1[0][0]+k*.8; f = fib(13); pr = (f[6]+f[7])/2; bryla('o-przegroda-miedzypecherzykowa', *elipsoida(C+pr*.98, (.5, .5, .09), f[6]-f[7], 1), s='P', bar='blona', tr=None, p=4, lt=1, widok=w9)
v, t = elipsoida(L_(10.4, 0, 0), (4.6, 6.4, 5.0), k, 3); bryla('o-grona', v, t, s='P', bar='obszar', tr=500, p=4, lt=1, widok=w9)
# ——— naczynia chłonne wzdłuż oskrzeli ku węzłom tchawiczo-oskrzelowym i tchawiczym
for s, z, L in (('P', -1, ('o-oskrzele-glowne-prawe', 'o-op-dolne-prawe', 'o-os10-p')), ('L', 1, ('o-oskrzele-glowne-lewe', 'o-op-dolne-lewe', 'o-os10-l'))):
    Q = np.vstack([os_(R, i)[0][2:-1] for i in L]); r = np.concatenate([os_(R, i)[1][2:-1] for i in L]); Q = np.vstack([gladz(Q, None, 1.5)]); tz = np.arange(1375, 1296, -6.)
    for c, (o, f) in enumerate((((z*.7, -.7, .25), 0.), ((z*.4, .8, .5), 1.7))): o = np.array(o)/np.linalg.norm(o); H = Q+o*(r+1.6+.5*np.sin(np.arange(len(Q))*.8+f))[:, None]; H = np.vstack([np.c_[z*(11.8+.6*np.sin(tz*.3+f)), 0*tz-95+4*c+(1375-tz)*.16, tz], H]); R.dodaj('o-naczynia-chlonne-pluc', s, krzywa(H[::2], 2.5), [.75, .45], cz=c, kol='l', p=3, widok=[z*20, 5])
# ——— drogi oddechowe górne: droga powietrza nozdrza → grzbiet nosa → małżowiny → gardło (załamanie ku krtani)
for s, z in (('L', 1), ('P', -1)): linia('o-drogi-gorne', s, krzywa([(z*7, -188, 1476), (z*6.5, -184, 1488), (z*5, -172, 1500), (z*4.5, -156, 1505), (z*4.5, -138, 1501), (z*5, -122, 1494), (z*4, -108, 1486), (z*2.5, -101, 1470), (z*1.2, -100, 1450), (z*.6, -103, 1432), (0, -106, 1420)], 2.), 1.1, cz=0 if z > 0 else 1, p=2, widok=[-88, 3], sc=dict(tnij=[1, 0, 0, -2.6], widok=[-88, 3]))
import json as _j
if 'o-splot-plucny' in open('/home/user/first-thing/serduszkarum/data/mapa_odd.json').read():
    for s, z, L in (('P', -1, ('o-oskrzele-glowne-prawe', 'o-op-dolne-prawe')), ('L', 1, ('o-oskrzele-glowne-lewe', 'o-op-dolne-lewe'))):
        Q = gladz(np.vstack([os_(R, i)[0][2:-1] for i in L]), None, 1.5); r = np.concatenate([os_(R, i)[1][2:-1] for i in L]); u_ = np.arange(len(Q))
        for c in range(6): fa = c*1.05+.9*np.sin(u_*.35+c*1.7); R.dodaj('o-splot-plucny', s, krzywa((Q+np.c_[0*fa, np.sin(fa), np.cos(fa)]*(r+1.9)[:, None])[1::3], 2.), [.5, .35], cz=c, kol='n', p=3, widok=[z*150 if c else z*20, 5])
# ——————————————————————————————————————— zapis
print('geometria', round(time.time()-t0), 's', len(B), 'brył,', len(LINIE), 'linii'); MAT = {'chrzastka': 'chrzastka', 'miesien': 'miesien', 'wiezadlo': 'sciegno'}
if '--bez-paczki' not in sys.argv:
    import buduj, swiatlo
    TT = {}
    def _n(n): TT[n['id']] = n; [_n(c) for c in n.get('c', [])]
    _n(json.load(open('/home/user/first-thing/serduszkarum/data/mapa_odd.json'))['drzewo']); K = list(B); BLAD = lambda o: o.get('bl') or (.5 if o.get('lt') else .7)
    U = uprosc([(B[k]['v'], B[k]['t'], B[k]['tr'] or len(B[k]['t']), BLAD(B[k]) if B[k]['tr'] else .01, .4, dict(n=B[k].get('n0'))) for k in K]); E = []
    for k, (v, t, n, _) in zip(K, U):
        o = B[k]; s_ = scena(v, t); a, h = swiatlo.okluzja(v, n, s_, 64, 26.); r = float(np.linalg.norm(v.max(0)-v.min(0))); A = np.stack([swiatlo.rozmyj(a, t, 1), swiatlo.rozmyj(h, t, 1), swiatlo.wypuklosc(v, n, t, min(9, max(2.5, r/28)))], 1); m = 'narzad' if MAT.get(o['bar'], 'narzad') in ('miesien', 'sciegno') else MAT.get(o['bar'], 'narzad')
        E.append(dict(o=dict(id=k[0], n=TT[o['i']]['n'], la=TT[o['i']].get('la'), g='chrzastka' if m == 'chrzastka' else 'narzad', mat=m, gleb=1), s=k[1], v=v, t=t, n=n, a=A, l=None))
    v, t = swiatlo_tch(R); (v, t, n, _), = uprosc([(v, t, 1500, .25, .4, dict(n=None))]); s_ = scena(v, t); a = h = np.ones(len(v)); E.append(dict(o=dict(id='swiatlo-tchawicy', n='światło tchawicy', la=None, g='narzad', mat='jama', gleb=1), s='S', v=v, t=t, n=n, a=np.stack([a, h, 0*a+.5], 1), l=None))      # powietrze: silnik wycina nim dziurę w przekrojach
    buduj.zapisz('odd-klatka', E); print('trójkąty', sum(len(e['t']) for e in E)); 
    for e in sorted(E, key=lambda e: -len(e['t']))[:12]: print('  ', e['o']['id'], e['s'], len(e['t']))
POLA = ('p', 'lt', 'widok', 'sc')
CIECIE = {'o-zachylek-zebrowo-przeponowy': ([0, 1, 0, 88], [0, 4]), 'o-zachylek-zebrowo-srodpiersiowy-przedni': ([0, 0, -1, 1214], [0, 62])}
for (ob, s), o in B.items():
    w = (o['v'].max(0)-o['v'].min(0)); mm = int(max(36, 1.7*max(w[2], np.hypot(w[0], w[1])))); o['sc'] = {**o.get('sc', {}), 'mm': mm}
    if ob in CIECIE: o['sc'].update(tnij=CIECIE[ob][0], widok=CIECIE[ob][1], pokaz=list(PLATY)); o['sc'].pop('szklo', None); o['widok'] = CIECIE[ob][1]
LP_ = ['o-segmenty', 'o-brzeg-przedni', 'o-brzeg-tylny', 'o-brzeg-dolny', 'o-szczelina-skosna', 'o-szczelina-pozioma', 'o-wciecie-sercowe', 'o-splot-plucny', 'o-naczynia-chlonne-pluc', 'o-korzen-pluca']; LO_ = ['o-kat-zebrowo-przeponowy', 'o-kat-przeponowo-srodpiersiowy', 'o-kat-zebrowo-srodpiersiowy-przedni', 'o-kat-zebrowo-srodpiersiowy-tylny']
POW = ('o-powierzchnia-zebrowa', 'o-powierzchnia-srodpiersiowa', 'o-podstawa-pluca', 'o-szczyt-pluca', 'o-powierzchnie-miedzyplatowe')
def tlo_(i): return [x for x in (['o-segmenty', 'o-splot-plucny', 'o-naczynia-chlonne-pluc', 'o-korzen-pluca'] if i in POW else ['o-segmenty', 'o-splot-plucny', 'o-naczynia-chlonne-pluc'] if i.startswith(('o-plat', 'o-s')) and i[3].isdigit() or i.startswith('o-plat') else LP_ if TT_[i] == 'pluca' else LO_ if TT_[i] == 'oplucna' else []) if x != i]
TT_ = {}
def _r(n, r=None): r = n.get('r', r); TT_[n['id']] = r; [_r(c, r) for c in n.get('c', [])]
_r(json.load(open('/home/user/first-thing/serduszkarum/data/mapa_odd.json'))['drzewo'])
for o in B.values():
    u = [x for x in tlo_(o['i']) if x not in o['sc'].get('ukryj', [])]
    if u: o['sc']['ukryj'] = o['sc'].get('ukryj', [])+u
b = [dict(i=o['i'], s=s, pak='odd-klatka', ob=ob, bar=o['bar'], **{k: o[k] for k in POLA if k in o}) for (ob, s), o in B.items()]
# ——— sceny pozycji zbiorczych: po wyborze „płuca” czy „opłucna” widać to, co najważniejsze, a nie wszystkie części naraz
DZ = {}
def _d(n): DZ[n['id']] = [c['id'] for c in n.get('c', [])]; [_d(c) for c in n.get('c', [])]
_d(json.load(open('/home/user/first-thing/serduszkarum/data/mapa_odd.json'))['drzewo']); pot = lambda i: [i]+[x for c in DZ[i] for x in pot(c)]
def bez(i, *zost):      # wszystko poniżej i oprócz podanych (początek id z gwiazdką = także potomkowie)
    z = set()
    for x in zost: z |= set(pot(x[:-1])) if x[-1] == '*' else {x}
    return [x for x in pot(i) if x not in z and x != i]
PL5 = list(PLATY); SEGM = [x for x in DZ if x.startswith('o-s') and x[3].isdigit()]; DROGI = ['o-oskrzela-glowne*', 'o-tchawica', 'o-chrzastki-tchawicze', *[x for x in DZ if x.startswith(('o-op-', 'o-galaz-'))], *[x for x in DZ if x.startswith('o-os') and x[4].isdigit()]]
KRT = ['o-chrzastka-tarczowata', 'o-chrzastka-pierscieniowata', 'o-chrzastka-naglosniowa', 'o-m-pierscienno-tarczowy']
SC = {'o-uklad-oddechowy': dict(widok=[24, 6], ukryj=bez('o-uklad-oddechowy', 'o-nos-zewnetrzny', *KRT, *PL5, *DROGI, 'o-zatoka-czolowa', 'o-zatoka-szczekowa', 'o-czesc-nosowa-gardla', 'o-czesc-ustna-gardla', 'o-czesc-krtaniowa-gardla')),
      'o-drogi-dolne': dict(widok=[10, 5], ukryj=bez('o-drogi-dolne', *KRT, *DROGI)),
      'o-pluca': dict(widok=[0, 5], ukryj=bez('o-pluca', *PL5, 'o-szczelina-skosna', 'o-szczelina-pozioma')),
      'o-pluco-prawe': dict(widok=[-40, 5], ukryj=bez('o-pluco-prawe', *PL5, 'o-szczelina-pozioma')), 'o-pluco-lewe': dict(widok=[40, 5], ukryj=bez('o-pluco-lewe', *PL5, 'o-wciecie-sercowe')),
      'o-naczynia-pluc': dict(widok=[0, 5], ukryj=bez('o-naczynia-pluc', 'o-pien-plucny', 'o-t-plucna-prawa*', 'o-t-plucna-lewa*', 'o-z-plucna-gorna', 'o-z-plucna-dolna', 'o-naczynia-oskrzelowe*')), 'o-naczynia-plucne': dict(widok=[0, 5], ukryj=['o-zz-miedzyzrazikowe']), 'o-zz-plucne': dict(widok=[0, 5], ukryj=['o-zz-miedzyzrazikowe']), 'o-naczynia-chlonne-pluc': dict(widok=[20, 5], ukryj=LP_[:7]+['o-splot-plucny']),
      'o-oplucna': dict(widok=[24, 4], ukryj=bez('o-oplucna', 'o-oplucna-zebrowa', 'o-oplucna-przeponowa', 'o-oplucna-srodpiersiowa', 'o-osklepek-oplucnej'), szklo=['pluco', 'o-plat', 'o-s']), 'o-oplucna-scienna': dict(widok=[24, 4], ukryj=bez('o-oplucna-scienna', 'o-oplucna-zebrowa', 'o-oplucna-przeponowa', 'o-oplucna-srodpiersiowa', 'o-osklepek-oplucnej')),
      'o-granice-oplucnej': dict(widok=[12, 4], ukryj=['o-linia-przymostkowa', 'o-linia-sutkowa', 'o-linia-pachowa', 'o-linia-lopatkowa', 'o-linia-miedzygrzebieniowa'])}
for q in LINIE:      # kąty opłucnej biegną tuż przy liniach granicznych: pokazują się dopiero po wybraniu
    if q['i'].startswith('o-kat-') and q['i'] != 'o-kat-rozdwojenia': q['lt'] = 1
f = T3+'/odd/klatka.json'; json.dump(dict(v=1, e=R.json()+LINIE, b=b, pk=PK, sc=SC), open(f+'.tmp', 'w'), ensure_ascii=False, separators=(',', ':')); os.replace(f+'.tmp', f); pickle.dump({k: dict(v=o['v'], t=o['t']) for k, o in B.items() if k not in O}, open(T3+'/cache/odd_kl_dod.pkl', 'wb')); print(f, os.path.getsize(f)//1024, 'KB', round(time.time()-t0), 's')
