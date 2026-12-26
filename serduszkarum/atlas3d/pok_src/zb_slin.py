"""POK zeby 3/4: ślinianki przyuszna (z częścią głęboką, wyrostkami), podszczękowa (z wyrostkiem górnym), podjęzykowa (większa, mniejsze), przewody, powięzie, komory → cache/pok_zb_slin.pkl (strona lewa)
Według Bochenka t. III s. 84–93; sąsiedzi (żuchwa, mięśnie, kości) z bazy i modeli ciała. Ujścia przewodów z pok/usta.json.   python3 pok_src/zb_slin.py"""
import sys, os, time, pickle, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zb_zeby import *; import modele; from modele import _elip, _wn_skora, _obj
def E(P, c, r, R=np.eye(3)): return _elip(P, c, R, r)
def pun(i, st='L'):
    d = json.load(open(T3+'/pok/usta.json')); return next(np.array(q['x'], float) for q in d['pk'] if q['i'] == i and q['s'] == st)
UJ_G = pun('p-brodawka-slinowa-gorna'); UJ_D = pun('p-brodawka-podjezykowa')
def odl_od(S, *x, wz=()):
    b = np.zeros(S.k, bool)
    for n in x: b |= S.bryla(*wczytaj(n))
    for v, t in wz: b |= S.bryla(np.asarray(v, 'f8'), np.asarray(t, 'i8'))
    return np.clip(S.odl(b), -9, 40).ravel()
def nie(f, *przeszk):
    for d, o in przeszk: f = np.maximum(f, o-d)
    return f
def zrazy(P, a, k, faza=0.):
    """zrazikowata powierzchnia: komórki o średnicy ok. 2,6/k mm, wypukłe w środku, z rowkami między nimi"""
    c = 2.9/k; lo, hi = P.min(0)-c, P.max(0)+c; r = np.random.default_rng(int(7+faza*10)); G = np.stack(np.meshgrid(*[np.arange(a_, b_, c) for a_, b_ in zip(lo, hi)], indexing='ij'), -1).reshape(-1, 3); G = G+r.uniform(-.38, .38, G.shape)*c; d, _ = cKDTree(G).query(P, k=2); return a*(1.15-1.9*np.clip((d[:, 1]-d[:, 0])/c, 0, .75))
def strona(P, f, v, t, prog=2.5):
    """+1 = pod mięśniem żuchwowo-gnykowym (bocznie i w dole), −1 = nad nim; liczone tylko tam, gdzie f < prog"""
    from scipy.spatial import cKDTree as K_; w = np.zeros(len(P)); m = f < prog; vv, tt, _ = zagesc(v, t, 1.); d, i = K_(vv).query(P[m]); q = P[m]-vv[i]; w[m] = np.sign(q@np.array([.62, .1, -.78])); return w
def wielokat(p, W):
    """odległość ze znakiem od wielokąta W (płasko)"""
    W = np.array(W, float); d = np.full(len(p), 1e9); w = np.zeros(len(p), bool)
    for a, b in zip(W, np.roll(W, -1, 0)): e = b-a; q = p-a; u = np.clip(q@e/(e@e), 0, 1); d = np.minimum(d, np.linalg.norm(q-u[:, None]*e, axis=1)); c = ((a[1] <= p[:, 1]) != (b[1] <= p[:, 1])); w ^= c & (p[:, 0] < a[0]+(p[:, 1]-a[1])*(b[0]-a[0])/np.where(abs(b[1]-a[1]) < 1e-9, 1e-9, b[1]-a[1]))
    return np.where(w, -d, d)
def iso(S, f, s=.8, ile=8, okr=.05, poziom=0.): v, t = S.pow(gf(f.reshape(S.k).astype('f4'), s), poziom); v, t = bez_okruchow(v, t, okr); return taubin(v, t, ile), t
def przyuszna():
    t0 = time.time(); S = Siatka3([22, -138, 1432], [72, -66, 1512], .6); P = S.punkty().reshape(-1, 3); X, Y, Z = P.T; sk = gf(_wn_skora(S), 2.).ravel(); zw = modele.zwacz('L'); sp = modele.skrzydlowy_przysrodkowy('L'); B = {}
    ko = odl_od(S, 'Mandible', 'Left temporal bone', 'Left zygomatic bone'); mi = odl_od(S, 'Left sternocleidomastoid', 're:^Left digastric$', 'Left stylohyoid', 'Left styloglossus' if pliki('Left styloglossus') else 'Left stylohyoid', wz=[zw[:2], sp[:2]])
    tr = wielokat(P[:, 1:], [(-125, 1499), (-104, 1501.5), (-84, 1503), (-80, 1488), (-88, 1462), (-99, 1447), (-109, 1450), (-118, 1475)])                     # część powierzchowna: trójkąt podstawą do łuku jarzmowego
    f = gx(tr, sk+2.0, 2.5); f = gx(f, 41-X, 3)
    gl = E(P, (46, -88, 1476), (11, 9.5, 21)); gar = kapsula([(44, -88, 1477), (36, -94, 1478), (29.5, -99, 1478.5)], [7.5, 5.2, 2.6])(P); szy = kapsula([(51, -98, 1455), (48, -103, 1445), (45, -108, 1439)], [6.5, 5, 2.8])(P)
    f = gmin(gmin(gmin(f, gl, 5), gar, 3), szy, 4); zr = zrazy(P, .75, .62); f = f+zr; f = nie(f, (ko, .7), (mi, .35)); f = np.maximum(f, sk+1.8+.8*zr)
    # ku przodowi od tylnego brzegu gałęzi żuchwy gruczoł leży tylko na żwaczu, nie między nim a kością
    mv_ = wczytaj('Mandible')[0]; mv_ = mv_[mv_[:, 0] > 36]; zz_ = np.arange(1440, 1497, 3.); ty_ = gf1(np.array([mv_[abs(mv_[:, 2]-q) < 3][:, 1].max() for q in zz_]), 1.); bz_ = S.bryla(np.asarray(zw[0], 'f8'), np.asarray(zw[1], 'i8')); pod = np.maximum.accumulate(bz_[::-1], 0)[::-1] & (Y < np.interp(Z, zz_, ty_)-1.).reshape(S.k); f = nie(f, (np.clip(S.odl(pod), -9, 40).ravel(), .3))
    d_ = np.clip(S.odl((f+1.5 < 0).reshape(S.k)), -9, 9).ravel(); f = np.maximum(f, gf(d_.reshape(S.k), .8).ravel()-1.9)          # bez cienkich strzępów: zostaje to, co ma co najmniej 3 mm grubości
    sc = Pw(*siatka('Left superior pharyngeal constrictor')) if False else None
    v, t = iso(S, f, .9, okr=.2); print('przyuszna cm3', round(objetosc(v, t)/1000, 1), len(t), round(time.time()-t0, 1), 's'); B['przyuszna'] = (v, t); fp = f
    # dodatkowa: kilka zrazików nad przewodem na żwaczu
    # torebka: powierzchnia 1 mm nad gruczołem, przechodzi ku przodowi na żwacz
    tb = gmin(f, odl_od(S, wz=[zw[:2]])-.2+np.maximum(0, 1452-Z)*.6+np.maximum(0, Z-1494)*.6+np.maximum(0, -128-Y)*.5, 2.5)-1.1; v2, t2 = iso(S, tb, 1., 10); v2, t2 = tnij(v2, t2, lambda q: 43-q[:, 0]+np.clip((-88-q[:, 1])*0, 0, 9)); k_, l = skladowe(v2, t2); c = np.bincount(l, minlength=k_); B['torebka'] = zwarta(v2, t2[c[l] == c.max()])
    # dół zażuchwowy i komora: przestrzeń zajmowana przez część głęboką
    dz = np.maximum(np.maximum(E(P, (45, -88, 1477), (17, 12, 24)), sk+2.4), np.maximum(X-57, 34-X)); dz = gx(dz, np.interp(Z, zz_, ty_)-1.-Y, 1.5)          # dopiero za tylnym brzegiem gałęzi żuchwy, nie na jej powierzchni bocznej
    mt_ = odl_od(S, 'Left sternocleidomastoid', wz=[sp[:2]]); scm = S.bryla(*wczytaj('Left sternocleidomastoid')); zas = np.maximum.accumulate(scm, 1); dz = nie(dz, (ko, .3), (mt_, .3), (np.clip(S.odl(zas), -9, 40).ravel(), .3)); v3, t3 = iso(S, dz, 1.); k_, l = skladowe(v3, t3); c = np.bincount(l, minlength=k_); B['dol'] = zwarta(v3, t3[c[l] == c.max()])
    km = np.maximum(gmin(f, dz, 2)-.4, sk+1.8); km = nie(km, (ko, .15), (mi, .05)); B['komora'] = iso(S, km, .9)
    B['_zw'] = zw[:2]; B['_sp'] = sp[:2]; return B
def podszczekowa():
    S = Siatka3([1, -170, 1414], [50, -94, 1470], .5); P = S.punkty().reshape(-1, 3); X, Y, Z = P.T; ko = odl_od(S, 'Mandible', 'FJ3201'); my = odl_od(S, 'Left mylohyoid'); in_ = odl_od(S, 'Left hyoglossus', 're:^Left digastric$', 'Left stylohyoid', 'Left genioglossus', 'Left geniohyoid', wz=[modele.skrzydlowy_przysrodkowy('L')[:2]]); sk = _sk_dol(S); B = {}
    baz = odl_od(S, 'Left submandibular gland'); k = np.array([[1, -.18, .30], [.18, 1, .12], [-.30, -.05, 1]]); f = gmin(E(P, (27, -123.5, 1436.5), (11.5, 20, 14.5), k), baz+.5, 4); f = gmin(f, E(P, (31, -110, 1441), (7, 10, 10)), 4)
    zr = zrazy(P, .65, .75, 1.); f = f+zr; f = nie(f, (ko, .45), (my, .4), (in_, .4)); f = np.maximum(f, sk+3.4+.8*zr)
    mv, mt = wczytaj('Left mylohyoid'); st_ = strona(P, f, mv, mt); fm = np.where((st_ < 0) & (Y < -120.5) & (X < 30), np.maximum(f, 1.), f); v, t = iso(S, fm, .8); print('podszczękowa cm3', round(objetosc(v, t)/1000, 1), len(t)); B['glowna'] = (v, t)
    # wyrostek górny: ponad m. żuchwowo-gnykowym, wokół jego tylnego brzegu, do ślinianki podjęzykowej
    w = kapsula([(25.5, -120.5, 1447), (22.5, -122.5, 1453.5), (19.5, -128, 1455), (17.8, -134, 1453.5), (16.6, -139.5, 1451.5)], [5.2, 4.6, 3.8, 3.0, 1.9])(P)+zrazy(P, .5, .95, 2.); w = nie(w, (ko, .4), (my, .35), (in_, .3)); w = np.where((strona(P, w, mv, mt) > 0) & (Y < -124), np.maximum(w, 1.), w); v, t = iso(S, w, .7, okr=.2); B['wyrostek'] = (v, t); fc = gmin(fm, w, 1.5); fc = nie(fc, (ko, .4), (my, .35), (in_, .3)); v, t = iso(S, fc, .7); print('podszczękowa z wyrostkiem cm3', round(objetosc(v, t)/1000, 1), len(t)); B['podszczekowa'] = (v, t)
    # podjęzykowa: na m. żuchwowo-gnykowym, pod błoną śluzową dna; większa z przodu
    bj = odl_od(S, 'Left sublingual gland'); os_ = [(7.2, -160.5, 1445.5), (9.5, -156, 1447), (12.4, -150.5, 1448.6), (15.2, -145, 1449.6), (16.8, -141, 1450.4)]; j = gmin(kapsula(krzywa(os_, .8), np.interp(np.linspace(0, 1, len(krzywa(os_, .8))), [0, .25, .6, 1], [3.4, 5.6, 5.0, 3.4]))(P), bj, 2.); jz = np.array([4., -160, 1452]); dno = Z-(1455.0+.0*X)
    j = np.maximum(j, dno)+zrazy(P, .45, 1.1, .5); j = nie(j, (ko, .4), (my, .3), (in_, .3)); j = np.maximum(j, -(w-.3)); v, t = iso(S, j, .7, okr=.2); print('podjęzykowa cm3', round(objetosc(v, t)/1000, 1), len(t)); B['podjezykowa'] = (v, t); B['wieksza'] = iso(S, np.maximum(j, (Y+151.5)+.8*(X-11)*.4), .6, okr=.2)
    # mniejsze: 9 gruczołków bocznie i ku tyłowi, przy górnym brzegu
    G = []; pw = Pw(v, t); L = []
    for i, u in enumerate(np.linspace(.18, .97, 9)):
        K = krzywa(os_, .5); c = K[int(u*(len(K)-1))]+np.array([1.4, 0, 0]); q = pw.rzut(c+[0, 0, 12], [0, 0, -1]); z = q[0][2] if len(q) else c[2]+3; c = np.array([c[0]+.5*(i % 2)-.2, c[1], z-.5]); G.append((c, 1.55+.25*(i % 3 == 0))); L.append(c)
    g = np.full(len(P), 9.)
    for c, r in G: g = np.minimum(g, E(P, c, (r*.95, r*1.05, r)))
    B['mniejsze'] = iso(S, g+zrazy(P, .15, 2.2), .4, 3, .01); B['_mn'] = np.array(L); B['_os_j'] = np.array(os_)
    f9 = f; km = nie(np.maximum(f-1.3, sk+3), (ko, .1), (my, .1), (in_, .1)); B['komora'] = iso(S, km, .8); return B
def _sk_dol(S):
    """odległość pod skórą liczona od dołu (z)"""
    v, t = _obj('FJ2810'); v, t = zgrzej(v, t.astype('i8')); from modele import scena; sc = scena(v, t); P = S.punkty().reshape(-1, 3); h = sc.run((P*[1, 1, 0]+[0, 0, 1380]).astype('f4'), np.tile(np.array([0, 0, 1], 'f4'), (len(P), 1)), query='DISTANCE'); z = np.where(h > 1e4, 1405., 1380+h); return z-P[:, 2]
if __name__ == '__main__':
    B = {'pu_'+k: v for k, v in przyuszna().items()}; B.update({'po_'+k: v for k, v in podszczekowa().items()}); pickle.dump(B, open(T3+'/cache/pok_zb_slin.pkl', 'wb')); print({k: v[0].min(0).round().tolist()+v[0].max(0).round().tolist() for k, v in B.items() if isinstance(v, tuple)})
