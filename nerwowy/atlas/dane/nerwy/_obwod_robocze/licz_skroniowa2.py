"""Dalsze widoki kości skroniowej (t. V, s. 170–171, 199, 205, 215–217, 222–224, 229–230): ta sama prawdziwa kość co w licz_skroniowa.py, otwarta inaczej.
  b – ściana przyśrodkowa jamy bębenkowej od boku: wzgórek ze splotem bębenkowym, nerw bębenkowy w kanaliku, oba nerwy skaliste na przedniej powierzchni piramidy, gałąź uszna nerwu błędnego;
  v – piramida od tyłu i z góry: otwarty przewód słuchowy wewnętrzny, przedsionek i bańki z gałęziami nerwu przedsionka;
  d – dno przewodu słuchowego wewnętrznego na wprost, z przeciętymi nerwami.
Każdy preparat ma własny układ: s – w prawo, t – w górę, w – ku patrzącemu; powierzchnia cięcia to gładkie w = f(s, t), malowane tak jak w pierwszym widoku.
Najpierw: kosc.py --od-nowa (jak w licz_skroniowa.py), potem: python3 licz_skroniowa2.py [b] [v] [d] [--od-nowa]; na końcu wszystkie trzy składają się w bryly/skroniowa2.npz i skroniowa_obraz.webp"""
import pickle; from licz_skroniowa import *
import licz_skroniowa as L1
from uklad import ROB
KN = f'{ROB}/skroniowa_k.npy'
def kosc_():
    if not os.path.exists(KN): np.save(KN, L1.kosc())
    return np.load(KN)
class Uklad:
    def __init__(s, az, el): a, e = np.radians(az), np.radians(el); s.r = np.array([np.cos(a), np.sin(a), 0]); s.d = np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)]); u = np.cross(s.d, s.r); s.u = u if u[2] > 0 else -u; s.M = np.stack([s.r, s.u, s.d])
    def do(s, p): return np.asarray(p, float)@s.M.T                                # ciało → (s, t, w)
    def od(s, q): return np.asarray(q, float)@s.M
class Preparat:
    """jeden sposób otwarcia kości. box – wycinek ciała, H – oczko sieci, P – punkty powierzchni cięcia (s, t, w), okno – (s0, t0, s1, t1, mm na piksel), obrys – wielokąt (s, t), poza którym kości nie ma"""
    def __init__(s, k, az, el, box, H, P, okno, obrys=None, jamy=(), ile=90000, kanaly=(), wypelnij=(), gladz=.45, dopasuj=None):
        s.k, s.Q, s.box, s.H, s.okno, s.obr, s.jamy, s.ile, s.kanaly, s.wyp, s.dop = k, Uklad(az, el), box, H, okno, obrys, jamy, ile, kanaly, wypelnij, dopasuj; P = np.array(P, float); s.g = H; s.s0, s.t0 = okno[0]-3, okno[1]-3
        ss, tt = np.arange(s.s0, okno[2]+3, H), np.arange(s.t0, okno[3]+3, H); R = RBFInterpolator(P[:, :2]/10, P[:, 2], kernel='thin_plate_spline', smoothing=.004); s.F = nd.gaussian_filter(R(np.stack(np.meshgrid(ss, tt, indexing='ij'), -1).reshape(-1, 2)/10).reshape(len(ss), len(tt)), gladz/H).astype('f4'); s.Gs, s.Gt = np.gradient(s.F, H); s.GN = np.sqrt(1+s.Gs**2+s.Gt**2)
    def wf(s, F, a, b): return nd.map_coordinates(F, [(np.asarray(a)-s.s0)/s.H, (np.asarray(b)-s.t0)/s.H], order=1, mode='nearest')
    def f(s, a, b): return s.wf(s.F, a, b)
    def pole(s):
        """kość wycinka w gęstszej sieci; ściany jam policzone od nowa z siatek, więc brzegi cięcia są gładkie"""
        G = s.G = Grid(*s.box, s.H); K = kosc_(); k = nd.affine_transform(K, np.full(3, s.H/S.k), offset=(G.p0-S.p0)/S.k, output_shape=G.ks, order=1, mode='nearest').astype('f4'); B = lambda n, z=3.: nd.gaussian_filter(G.bryla(U[n]['v'], U[n]['t'], z), .25/s.H)
        bl = np.minimum.reduce([B(n) for n in ('schody-bebenka', 'schody-przedsionka', 'przedsionek', 'kanal-polkolisty-przedni', 'kanal-polkolisty-tylny', 'kanal-polkolisty-boczny', 'odnoga-wspolna-kanalow-polkolistych')]); X_ = G.os3()[0]; jm = np.where(X_ < 44, B('jama-bebenkowa'), 3.).astype('f4')
        k = smin(k, np.maximum(bl-.95, -bl), .3); k = smin(k, np.where(X_ < 44, jm-.9, 9).astype('f4'), .3)
        for p, r in s.wyp: k = smin(k, G.rura(p, r), .3)                            # zasypane resztki dawnych kanałów
        k = smax(k, -(bl+.04), .1); k = smax(k, -(jm-.24), .12)
        for p, r, z in s.kanaly: k = smax(k, -G.rura(p, r), z)
        s.polaJ = dict(jm=jm, bl=bl); return k.astype('f4')
    def licz(s):
        k = s.pole(); G = s.G; log('pole', G.ks); M = s.Q.M; o = G.os3(); a, b, w = ((M[i, 0]*o[0]+M[i, 1]*o[1]+M[i, 2]*o[2]).astype('f4') for i in range(3))
        if s.dop: k = s.dop(k, a, b, w)
        if s.obr is not None:
            from skimage.draw import polygon; px = .15; p = np.array(s.obr, float); m = np.zeros([int((q1-q0+6)/px) for q0, q1 in ((s.okno[0], s.okno[2]), (s.okno[1], s.okno[3]))], bool); q = polygon((p[:, 0]-s.s0)/px, (p[:, 1]-s.t0)/px, m.shape); m[q] = True; E = nd.gaussian_filter(((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*px).astype('f4'), 1.2/px); k = smax(k, nd.map_coordinates(E, [(a-s.s0)/px, (b-s.t0)/px], order=1, mode='nearest').astype('f4'), .6)
        h = ((w-s.f(a, b))/s.wf(s.GN, a, b)).astype('f4'); gs, gt, gn = s.wf(s.Gs, a, b), s.wf(s.Gt, a, b), s.wf(s.GN, a, b); q = np.maximum(k, h); v, t, n = siatka_z(G, q, None, najw='duze'); log('kość', len(t)); hv = G.nad(h, v); c = s.Q.do(v); nf = (np.stack([-s.wf(s.Gs, c[:, 0], c[:, 1]), -s.wf(s.Gt, c[:, 0], c[:, 1]), np.ones(len(v))], 1)/s.wf(s.GN, c[:, 0], c[:, 1])[:, None])@M
        ciete = (np.abs(hv[t]) < .28).all(1) & ((n[t]*nf[t]).sum(-1).mean(1) > .80); d = s.Q.d; kier = lambda D: D@d > .18          # tylko to, co widać od strony patrzącego (z zapasem na obracanie)
        w_ = widoczne(scena([(v, t)]), v, t, ile=260, kier=kier); w_ = poszerz(t, w_, len(v), 5); J = [G.nad(s.polaJ[j], v) for j in ('jm', 'bl')]; w_ |= ((J[0] < .8) & (hv < .1) & ((v-v.mean(0))@d > -22))[t].all(1); vv, tt, nn = wez(v, t, w_, n); log('widoczne', len(tt))
        vs, ts = fs.simplify(vv.astype('f4'), tt.astype('i4'), target_count=min(s.ile, len(tt)), agg=4) if len(tt) > s.ile else (vv, tt); vs = vs.astype(float); GR = np.gradient(nd.gaussian_filter(q, .9)); ns = np.stack([G.nad(g, vs) for g in GR], 1); ns /= np.maximum(np.linalg.norm(ns, axis=1), 1e-9)[:, None]; bh = np.abs(G.nad(h, vs)) < .3; kk = np.gradient(nd.gaussian_filter(k, .7)); nk = np.stack([G.nad(g, vs[bh]) for g in kk], 1); ns[bh] = nk/np.maximum(np.linalg.norm(nk, axis=1), 1e-9)[:, None]; ts = zwrot(vs, ts, ns); log('uproszczone', len(ts))
        U0, V0, U1, V1, PX = s.okno; P = Ciecie(U1-U0, V1-V0, PX, 31); x, z = P.X+U0, P.Y+V0; p = s.Q.od(np.stack([x, z, s.f(x, z)], -1).reshape(-1, 3)); w_sr = lambda F: G.nad(F, p, 1).reshape(P.ks).astype('f4'); poza = ((p < G.p0+.3) | (p > G.p0+(np.array(G.ks)-1)*G.k-.3)).any(1).reshape(P.ks)
        kc = np.where(poza, 3., w_sr(k)); np.savez(f'{ROB}/skr2_{s.k}.npz', v=vs, t=ts, n=ns, jm=G.nad(s.polaJ['jm'], vs), bl=G.nad(s.polaJ['bl'], vs), K=kc, JM=w_sr(s.polaJ['jm']), BL=w_sr(s.polaJ['bl'])); log('zapis')
        # mapa głębokości: w pierwszej powierzchni kości na linii patrzenia
        R = scena([(vs, ts)]); aa, bb = np.meshgrid(np.arange(U0, U1, .2), np.arange(V0, V1, .2), indexing='ij'); o_ = s.Q.od(np.stack([aa, bb, np.full(aa.shape, 200.)], -1).reshape(-1, 3)); loc, ir, _ = R.intersects_location(o_, np.tile(-d, (len(o_), 1)), multiple_hits=False); D = np.full(aa.size, np.nan); D[ir] = loc@d; D = D.reshape(aa.shape); i = nd.distance_transform_edt(np.isnan(D), return_distances=False, return_indices=True); np.save(f'{ROB}/skr2_{s.k}_glab.npy', D[tuple(i)])
    def na(s, P, nad=.05, gladz=1.2, krok=.2, pelne=()):
        """linia przez punkty (s, t) położona na kości; punkt (s, t, w) ma podaną głębokość"""
        D = s.__dict__.setdefault('_D', np.load(f'{ROB}/skr2_{s.k}_glab.npy')); g = lambda a, b: nd.map_coordinates(D, [(np.atleast_1d(a)-s.okno[0])/.2, (np.atleast_1d(b)-s.okno[1])/.2], order=1, mode='nearest'); Q = [(*p[:2], g(*p[:2])[0]+nad if len(p) < 3 else p[2]) for p in P]; L = linia(Q, krok); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.array(Q)[:, :2], axis=0), axis=1))]
        wol = np.zeros(len(L)); q = np.array([len(p) < 3 for p in P], float); wg = np.interp(np.linspace(0, d[-1], len(L)), d, q); wg = np.where(wg > .999, 1., 0.); w = g(L[:, 0], L[:, 1])+nad; L[:, 2] = np.where(wg > 0, w, L[:, 2]); L[:, 2] = nd.gaussian_filter1d(L[:, 2], gladz, mode='nearest'); return s.Q.od(L)
PREP = {}
def opisz(C, k, v, t, n): [print('  ', q, len(w['t'])) for q, w in C.items()]
# ————————————————————————————— b: jama bębenkowa od boku —————————————————————————————
QB = Uklad(50, 0); ob = lambda *P: linia([tuple(QB.od(p)) for p in P], .25)
NT0 = [(-50.5, 1487.2, 73.9), (-50.2, 1490, 73.9), (-49.9, 1493.4, 73.9), (-49.9, 1496.0, 74.2), (-49.85, 1497.5, 74.5)]                    # kanalik bębenkowy: od dołka skalistego do dna jamy
USZ = [(-46.4, 1492.4, 69.6), (-44.6, 1492.0, 72.6), (-42.6, 1491.2, 75.2), (-40.4, 1490.7, 76.9), (-38.4, 1490.7, 77.3), (-36.6, 1490.9, 78.2), (-34.8, 1491.4, 79.3)]          # kanalik sutkowy
def na_kosci(Q, P, nad=0., w=(60, 92)):
    """punkty (s, t) → (s, t, w) na powierzchni nieprzeciętej kości, patrząc wzdłuż w"""
    K = kosc_(); q = np.arange(w[1], w[0], -.05); R = []
    for a, b in P: m = S.nad(K, Q.od(np.c_[np.full(len(q), a), np.full(len(q), b), q])) < 0; R.append((a, b, q[int(np.argmax(m))]+nad))
    return R
SK_W = [(-51.0, 1511.8, 76.0), (-52.3, 1512.4, 76.2)]+na_kosci(QB, [(-54.4, 1512.4), (-57.2, 1512.2), (-60.4, 1511.2), (-64, 1509.6), (-67.6, 1507.6), (-70.2, 1505.4)])          # n. skalisty większy: od zwoju kolanka rozworem na przednią powierzchnię piramidy, bruzdą do jej szczytu
SK_M = [(-50.3, 1508.8, 76.7), (-51.3, 1509.7, 77.0), (-52.5, 1510.3, 77.1)]+na_kosci(QB, [(-54.4, 1510.4), (-57.4, 1509.6), (-60.8, 1508.4), (-64.2, 1506.6), (-67.4, 1504.4)])       # n. skalisty mniejszy: równolegle, bardziej bocznie
SZB = [[(-53.6, 1495.4, 74.6), (-52.8, 1497.0, 75.0), (-51.9, 1498.8, 74.8)], [(-54.2, 1497.6, 74.4), (-53.3, 1499.6, 75.2), (-52.3, 1501.6, 75.0)]]                              # kanaliki szyjno-bębenkowe: od t. szyjnej wewnętrznej do jamy
def prep_b():
    f7 = [tuple(x) for x in QB.do(L7[KOL-4:-14:14])]
    P = [*[(a, b, c-.1) for a, b, c in f7], *[(a, b, c-.05) for a, b, c in NT0[1:]], *[(a, b, c-.05) for a, b, c in USZ[2:-1]], *[q for l in SZB for q in l[:2]], *SK_M[:2], (-50.5, 1484, 73.6), (-54.2, 1484, 73.6), (-54.2, 1488, 73.0), (-54.2, 1492.5, 73.2), (-56.4, 1502.6, 81), (-61, 1500.4, 81.4), (-67, 1497.6, 81.6), (-72, 1496, 81.6), (-54, 1506.6, 80.2), (-58, 1505.4, 81), (-46.5, 1502, 77.2), (-53.4, 1513.4, 77.4), (-46, 1517, 77.4), (-58, 1518, 77.6), (-35, 1515, 78.4), (-27, 1512, 79.4), (-28, 1499, 79.4), (-31, 1486, 79.6), (-27, 1479, 80), (-45.5, 1487, 75.6), (-46, 1496, 75.6), (-62, 1492, 78), (-60, 1484, 75)]
    kan = [(ob(*NT0), .42, .1), (ob(*USZ), .42, .1), (L7[KOL-3:], np.interp(np.arange(len(L7)-KOL+3), [0, 8, len(L7)-KOL-40, len(L7)-KOL], [1.35, 1.25, 1.1, 1.4]), .15), (ob(*SK_W), .62, .25), (ob(*SK_M), .46, .2), *[(ob(*q), .30, .1) for q in SZB]]
    return Preparat('b', 50, 0, ((3, 54), (-112, -58), (1474, 1521)), .19, P, (-82., 1476., -22., 1521., .07), [(-90, 1474), (-90, 1525), (-27.5, 1525), (-24.5, 1519), (-24, 1492), (-26, 1485.5), (-31, 1482), (-38, 1481.4), (-45, 1474)], kanaly=kan, wypelnij=[(L7[KOL-30:KOL-9], 1.5), (L7[KOL+20:-44], 1.9), (ob(*NT0[2:]), 1.0), (ob(*USZ[3:]), 1.0)])
PREP['b'] = prep_b
# ————————————————————————————— v: gałęzie nerwu przedsionka, od tyłu i z góry —————————————————————————————
QV = Uklad(200, 38); BL = wczytaj_tk('blednik'); sr = lambda k: BL[k]['v'].mean(0)
PG0 = [(8.6, -75.9, 1512.3), (12, -77.1, 1512.0), (16, -78.5, 1511.6), (19.4, -79.6, 1511.5), (21.6, -80.3, 1511.6)]; PD0 = [(8.6, -75.6, 1509.3), (12, -76.9, 1509.1), (16, -78.1, 1509.0), (19.0, -79.0, 1509.1), (21.0, -79.9, 1509.0)]
GP = np.array([26.6, -81.2, 1512.0]); GAL = {
    'bankowy-przedni': [PG0[-1], (23.4, -80.9, 1512.0), (25.6, -81.2, 1512.3), (27.6, -81.5, 1512.5), tuple(sr('grzebien-przedni'))], 'bankowy-boczny': [PG0[-1], (23.4, -81.1, 1511.9), (25.6, -81.6, 1511.9), (28.0, -82.0, 1511.6), tuple(sr('grzebien-boczny'))],
    'lagiewkowy': [PG0[-1], (23.3, -80.8, 1511.3), (25.2, -81.1, 1510.6), (26.9, -81.5, 1509.7), tuple(sr('plamka-lagiewki')+[-.5, .2, 0])],
    'woreczkowy': [PD0[-1], (22.8, -80.6, 1508.9), (24.4, -81.5, 1508.3), tuple(sr('plamka-woreczka')+[-.1, 0, 0])], 'bankowy-tylny': [PD0[-2], (20.6, -78.7, 1508.1), (22.6, -78.1, 1507.2), (25.2, -78.0, 1506.9), tuple(sr('grzebien-tylny')+[-.2, .1, 0])]}
def prep_v():
    o = QV.do(OS); q = lambda p, d=0.: tuple(QV.do(p)+[0, 0, d]); G = {k: linia(w, .3) for k, w in GAL.items()}
    P = [*[q(p, -.3) for p in OS[:6]], *[q(p, .05) for k in ('bankowy-przedni', 'lagiewkowy') for p in G[k][2:-8:4]], *[q(p, .05) for p in G['bankowy-tylny'][3:-3:4]], *[q(p, .2) for p in G['woreczkowy'][4:-3:4]], q(sr('lagiewka'), -.2), q(sr('banka-przedni'), .1), q(sr('banka-tylny'), .1), q(sr('banka-boczny'), .5), q(sr('przewod-tylny'), -1.5),
         (21, 1242, 871), (14, 1246, 867.5), (7.5, 1247.5, 864.5), (1, 1249.5, 863.5), (-6, 1248, 863.5), (-9, 1242, 863.5), (-9, 1235, 863.5), (-2, 1234.5, 863), (4, 1234, 864), (10, 1234, 867), (17, 1231, 871)]
    kan = [(linia(OS[1:], .25), np.interp(np.arange(len(linia(OS[1:], .25))), [0, 50, 75, 90], [3.3, 3.0, 2.6, 2.3]), .3)]+[(G[k], r, .1) for k, r in (('bankowy-przedni', .48), ('bankowy-boczny', .45), ('lagiewkowy', .5), ('woreczkowy', .45), ('bankowy-tylny', .40))]
    return Preparat('v', 200, 38, ((0, 42), (-94, -60), (1492, 1523)), .16, P, (-14., 1226., 27., 1254., .055), [(-9.5, 1236), (-8.5, 1244), (-6, 1251), (2, 1256), (30, 1256), (30, 1224), (14, 1226), (2, 1230), (-7, 1232)], ile=62000, kanaly=kan)
PREP['v'] = prep_v
# ————————————————————————————— d: dno przewodu słuchowego wewnętrznego na wprost —————————————————————————————
QD = Uklad(252, 6); DNO = 112.6; POLA = {'vii': (72.35, 1508.25, 1.02, 3.), 'slimak': (72.3, 1505.35, 1.28, .9), 'gorne': (69.75, 1508.05, 1.08, .9), 'dolne': (70.0, 1505.75, .86, .8), 'pojedynczy': (68.75, 1504.55, .40, 2.)}          # pola dna: środek (s, t), promień, głębokość
def dno(k, a, b, w):
    R = np.hypot(a-71.05, b-1506.8).astype('f4'); k = smin(k, np.maximum(R-4.2, w-DNO).astype('f4'), .25); k = smax(k, -np.maximum(R-2.95-.10*np.clip(w-DNO, 0, 4), DNO-w).astype('f4'), .5)
    k = smin(k, np.maximum(np.maximum(np.abs(b-1506.78)-.20, R-3.3), w-DNO-.55).astype('f4'), .35); k = smin(k, np.maximum(np.maximum(np.abs(a-71.02)-.14, 1506.78-b), np.maximum(R-3.3, w-DNO-.38)).astype('f4'), .3)          # grzebień poprzeczny i niższy pionowy
    for x, y, r, g in POLA.values(): k = smax(k, -np.maximum(np.hypot(a-x, b-y)-r, DNO-g-w).astype('f4'), .22)
    return k.astype('f4')
def prep_d():
    P = [(a, b, 117.2+.05*(a-71)) for a in np.arange(58, 86, 4.) for b in np.arange(1494, 1522, 4.)]
    return Preparat('d', 252, 6, ((8, 36), (-100, -62), (1494, 1523)), .13, P, (59., 1496., 84., 1520., .035), [(64.2, 1504), (63.6, 1509), (65, 1516), (70, 1523), (78, 1523), (79.6, 1512), (79, 1505.4), (76.4, 1501.8), (71, 1500.2), (66.4, 1501.2)], ile=40000, dopasuj=dno)
PREP['d'] = prep_d
# ————————————————————————————— malowanie i składanie —————————————————————————————
def maluj2(p, czesci_, N, obce=(), krata=.27, kost=1.15, komorki=None, zasieg=7., ile=64, opona=None):
    """malowane cięcie, części kości według pól czesci_(E, v, n) → {nazwa: liczba}, zacienienie. Zwraca (bryły, płótno, cięcie z położeniem na płótnie)"""
    E = np.load(f'{ROB}/skr2_{p.k}.npz'); U0, V0, U1, V1, PX = p.okno; P = Ciecie(U1-U0, V1-V0, PX, 31+ord(p.k)); x, z = P.X+U0, P.Y+V0; k, jm, bl = E['K'], E['JM'], E['BL']; m = k < 0
    zb = kost+5.*gst(2.95, 2.0, bl); b, h = P.kosc(m, zb); b = b*.80+np.array([.885, .815, .69], 'f4')*.20; h = .62+(h-.62)*.85; P.kol[:] = (.72, .56, .47); P.h[:] = .4; P.klad(np.ones(P.ks), b, h); P.klad(gst(2.6, .4, bl)*m*.55, '#F4EDDC'); d = P.odl(m)
    P.klad(gst(.34, .10, np.where(jm < 1.2, d, 9.))*m*.85, '#CF9086', .62); P.klad(gst(.20, .05, np.where((jm >= 1.2) & (bl > .8) & (komorki(x, z) if komorki else False), d, 9.))*m*.6, '#D9A491', .6); P.kol *= (1-.18*np.exp(-d/.09))[..., None]
    s = krata; a_, b_ = np.arange(U0+.2, U1-.2, s), np.arange(V0+.2, V1-.2, s); nx, nz = len(a_), len(b_); GX, GZ = np.meshgrid(a_, b_, indexing='ij'); F = -nd.map_coordinates(k, [(GX-U0)/PX-.5, (GZ-V0)/PX-.5], order=1).ravel(); q = np.stack([GX.ravel(), GZ.ravel(), p.f(GX, GZ).ravel()], 1); i = (np.arange(nx-1)[:, None]*nz+np.arange(nz-1)[None]).ravel(); t = np.concatenate([np.c_[i, i+nz, i+nz+1], np.c_[i, i+nz+1, i+1]]); t = t[(F[t] > 0).any(1)]
    g = p.wf(p.GN, GX, GZ).ravel(); nn = np.stack([-p.wf(p.Gs, GX, GZ).ravel()/g, -p.wf(p.Gt, GX, GZ).ravel()/g, 1/g], 1); w = przytnij(q, t, F+.05, nn, 0.); v, t, nn = np.asarray(w[0], float), np.asarray(w[1], int), np.asarray(w[2], float); nn /= np.linalg.norm(nn, axis=1)[:, None]; v[:, 2] += .015; t = zwrot(v, t, nn)
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); _, i_, il = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); e = e[i_[il == 1]]; m_ = len(v); br = np.unique(e); na = np.full(m_, -1); na[br] = np.arange(len(br)); d_ = v[e[:, 1]]-v[e[:, 0]]; zw = np.cross(d_, nn[e[:, 0]]); nb = np.zeros((len(br), 3)); [np.add.at(nb, na[e[:, j]], zw) for j in (0, 1)]; nb /= np.maximum(np.linalg.norm(nb, axis=1), 1e-9)[:, None]; L_ = len(br); a1, b1 = na[e[:, 0]], na[e[:, 1]]; gl = s*1.25
    t = np.concatenate([t, np.c_[m_+a1, m_+L_+a1, m_+b1], np.c_[m_+b1, m_+L_+a1, m_+L_+b1]]); pl = np.concatenate([v, v[br]-nb*.10, v[br]-nb*.16])[:, :2]; v = np.concatenate([v, v[br], v[br]-nn[br]*gl-nb*gl*.5]); nz_ = nn[br]*.75+nb*.65; nz_ /= np.linalg.norm(nz_, axis=1)[:, None]; nn = np.concatenate([nn, nz_, nz_]); CI = dict(v=p.Q.od(v), n=p.Q.od(nn)); CI['t'] = zwrot(CI['v'], t, CI['n']); log(p.k, 'cięcie', len(t))
    E = dict(E)
    for _ in range(2 if p.k == 'd' else 0):                                     # dno przewodu: gęstsza siatka, żeby granice pól były równe
        from trimesh.remesh import subdivide; c = p.Q.do(E['v'])[E['t']].mean(1); c = (np.abs(c[:, 2]-DNO) < 1.1) & (np.hypot(c[:, 0]-71.05, c[:, 1]-1506.8) < 3.2); v, t, A = subdivide(E['v'], E['t'], face_index=np.nonzero(c)[0], vertex_attributes={q: E[q].reshape(len(E['v']), -1) for q in ('n', 'jm', 'bl')}); E.update(v=v, t=t, n=A['n']/np.linalg.norm(A['n'], axis=1)[:, None], jm=A['jm'].ravel(), bl=A['bl'].ravel())
    c = p.Q.do(E['v']); nf = np.stack([-p.wf(p.Gs, c[:, 0], c[:, 1]), -p.wf(p.Gt, c[:, 0], c[:, 1]), np.ones(len(c))], 1)/p.wf(p.GN, c[:, 0], c[:, 1])[:, None]; hv = (c[:, 2]-p.f(c[:, 0], c[:, 1]))/p.wf(p.GN, c[:, 0], c[:, 1]); E['v'] = E['v']-(nf*gst(-.10, -.03, hv)[:, None]*.07)@p.Q.M          # dno pod malowanym cięciem cofnięte, żeby nie przebijało
    v, t, n = E['v'], E['t'], E['n']
    pola = {q: np.clip(f, -3, 3) for q, f in {'kosc': np.zeros(len(v)), **czesci_(E, v, n)}.items()}; C_ = czesci(v, t, n, pola); opisz(C_, p.k, v, t, n)
    C_['kosc'] = jako(zloz(tuple(C_['kosc'][e] for e in 'vtn'), podklad(v, t, n, pola, p.f(p.Q.do(v)[:, 0], p.Q.do(v)[:, 1])-p.Q.do(v)[:, 2])))
    al = [(b['v'], b['t']) for b in (*C_.values(), CI, *N.values(), *obce)]; R = scena(al); out = {}
    for q, b in {**C_, **N}.items():
        a = cienie(R, b['v'], b['n'], zasieg, ile); c = {**{e: b[e] for e in 'vtn'}, 'a': np.clip(.20+.84*a, 0, 1) if q in C_ else np.clip((.34 if p.k != 'd' else .52)+.70*a, 0, 1)}
        if q in C_: c['w'] = np.clip((.80-a)*1.1+.06*szum_pow(b['v'], 3., 4), 0, .9)
        elif 'w' in b: c['w'] = b['w']
        out[q] = c
    CI['a'] = np.clip(.42+.60*cienie(scena([(b['v'], b['t']) for b in (*N.values(), *obce)]+[(CI['v'], CI['t'])]), CI['v'], CI['n'], zasieg*.7, 48), 0, 1); CI['pl'] = pl-[U0, V0]; out['ciecie'] = CI; return out, P
rl = lambda P, r, boki=8: jako(rura(P, r, boki))
def wiele(*L): return jako(zloz(*[tuple(q[e] for e in 'vtn') for q in L]))
def elipsa(c, e1, r1, r2, r3=None, poz=3):
    from trimesh.creation import icosphere; I = icosphere(poz, 1.); m = np.asarray(I.vertices); e1 = np.array(e1, float); e1 /= np.linalg.norm(e1); e2 = np.cross(e1, [0, 0, 1.] if abs(e1[2]) < .9 else [0, 1., 0]); e2 /= np.linalg.norm(e2); e3 = np.cross(e1, e2); v = np.asarray(c, float)+m@np.stack([e1*r1, e2*r2, e3*(r3 or r2)]); t = np.asarray(I.faces); return dict(v=v, t=t, n=normalne(v, t))
def na_rurze(L, r, fi0, skret, ile, s0=0., s1=1.):
    """falista nić na powierzchni naczynia o osi L"""
    from rurki import ramka; T, A, B = ramka(L); u = np.linspace(0, 1, len(L)); f = fi0+skret*u+.35*np.sin(u*ile*6.28+fi0); j = (u >= s0) & (u <= s1); return (L+(A*np.cos(f)[:, None]+B*np.sin(f)[:, None])*r)[j]
def nerwy_b(p):
    N = {}; na = p.na; r_ = lambda P, a, b=None, boki=8, **k: rl(na(P, **k), np.linspace(a, b or a, len(na(P, **k))), boki); from rurki import ICA, ZE
    i = ICA[(ICA[:, 2] > 1478.5)]; i = i[:int(np.argmin(np.abs(QB.do(i)[:, 0]+65.5)))]; N['tetnica'] = pusta(i, 2.95, .2, boki=28, konce=(1, 0), falo=.015); zz = ZE[ZE[:, 2] > 1479.5]; zz = zz[len(zz)-34:]; N['zyla'] = pusta(zz[:, :3], zz[:, 3], .12, boki=28, konce=(0, 1), falo=.02)
    N['splot-tetnicy'] = wiele(*[rl(na_rurze(i, 3.02, f, s_, n_, 0, .62), .15, 6) for f, s_, n_ in ((.3, 2.2, 3), (1.5, -1.6, 2.4), (2.7, 1.9, 2.8), (3.9, -2.1, 3.1), (5.1, 1.5, 2.2), (.9, -2.4, 2.6))])
    # nerw językowo-gardłowy ze zwojem dolnym: między tętnicą a żyłą
    IX = ob((-50.6, 1493.0, 68.5), (-50.7, 1490.6, 71.2), (-50.7, 1487.6, 74.0), (-51.0, 1484, 75.9), (-51.8, 1480.4, 76.9)); N['ix'] = wiazka(IX[::-1], np.linspace(.78, .8, len(IX)), 5, .13); j = int(np.argmin(np.abs(IX[:, 2]-1487.2))); N['zwoj-ix'] = elipsa(IX[j], IX[j+2]-IX[j-2], 1.7, 1.12)
    N['bebenkowy'] = r_([tuple(QB.do(IX[j])+[.1, .6, .2]), (-50.3, 1489.4, 74.0), (-50.1, 1491.4, 73.9), (-49.9, 1493.6, 73.9), (-49.9, 1495.8, 74.2), (-49.85, 1497.4, 74.4), (-49.7, 1499.0), (-49.6, 1500.6)], .27, .22)
    PL = [([(-49.6, 1500.4), (-49.2, 1502.6), (-49.0, 1504.6), (-49.4, 1506.6), (-50.2, 1508.6)], .20), ([(-49.5, 1501.6), (-51.2, 1502.6), (-52.0, 1504.4), (-51.4, 1506.2), (-49.6, 1506.9)], .15), ([(-49.3, 1502.2), (-47.4, 1502.9), (-46.4, 1504.4), (-47.2, 1506.2), (-49.2, 1506.4)], .15), ([(-51.9, 1504.2), (-50.4, 1504.0), (-49.0, 1504.5), (-47.6, 1504.3), (-46.5, 1504.6)], .12), ([(-51.3, 1502.7), (-50.2, 1503.9), (-50.2, 1505.6), (-49.5, 1506.6)], .09)]; N['splot'] = wiele(*[r_(a, b, boki=7) for a, b in PL])
    N['galezie-bebenkowe'] = wiele(*[r_(a, .12, .06, 6) for a in ([(-47.4, 1502.9), (-46, 1502.4), (-44.6, 1501.8), (-43.4, 1501.4)], [(-49.5, 1501.2), (-48, 1500.2), (-46.4, 1499.6), (-44.8, 1499.8)], [(-46.4, 1504.4), (-45, 1504.6), (-43.6, 1504.2)], [(-47.2, 1506.2), (-46.3, 1507.2), (-45.9, 1507.9)], [(-46.4, 1499.6), (-45.4, 1498.8), (-44.0, 1498.6)], [(-49.6, 1500.0), (-50.6, 1499.2), (-51.4, 1499.2)])])
    N['galaz-trabkowa'] = r_([(-52.0, 1504.4), (-53.2, 1504.0), (-54.2, 1503.4), (-55.6, 1502.6), (-57.2, 1502.1), (-59.0, 1501.2), (-60.6, 1500.3)], .15, .08, 7)
    N['szyjno-bebenkowe'] = wiele(r_([(-54.6, 1494.6, 76.0), (-53.6, 1495.4, 75.2), (-52.8, 1497.0, 75.0), (-51.9, 1498.8, 74.9), (-51.5, 1500.4), (-51.2, 1502.6)], .14), r_([(-55.2, 1496.4, 75.4), (-54.2, 1497.6, 75.1), (-53.3, 1499.6, 75.3), (-52.6, 1501.6, 75.2), (-52.3, 1503.0), (-52.0, 1504.4)], .14))
    M_ = ob(*SK_M); N['skalisty-mniejszy'] = rl(M_+QB.d*.10, np.linspace(.27, .22, len(M_)), 9); W_ = ob(*SK_W); N['skalisty-wiekszy'] = rl(W_+QB.d*.10, np.linspace(.46, .36, len(W_)), 12)
    N['laczaca'] = rl(ob((-50.5, 1511.3, 77.3), (-50.9, 1510.6, 77.5), (-51.4, 1509.9, 77.3)), .15, 7); zw = L7[KOL]; N['zwoj'] = elipsa(zw+[-.2, -.55, .15], (.75, .3, -.1), 1.7, 1.12)
    u2 = L7[KOL:]; N['twarzowy'] = wiazka(u2[:-8][::-1], np.linspace(1.0, .80, len(u2)-8), 6, .12, 1.8, od=.5)
    US = ob(*USZ, (-33.4, 1492.2, 80.8), (-32.4, 1493.4, 82.4)); N['uszna-x'] = rl(US, np.linspace(.27, .22, len(US)), 9)
    # nerw m. napinacza: od przodu (od strony zwoju usznego) na brzeg mięśnia
    T = wczytaj_tk('ucho_tkanka')['miesien-napinacz-blony-bebenkowej']; c = QB.do(T['v']); q = przytnij(T['v'], T['t'], -51.2-c[:, 0], T['n'], 0.); N['napinacz'] = zlacz(dict(v=np.asarray(q[0]), t=np.asarray(q[1]), n=np.asarray(q[2])/np.linalg.norm(q[2], axis=1)[:, None]), (lambda m: elipsa(m, (1, 0, 0), .42, .42, poz=2))(T['v'][np.abs(c[:, 0]+51.2) < .35].mean(0)))          # brzusiec; ścięgno odcięte, żeby nie zasłaniało splotu
    wm = lambda a, b: float(c[np.argsort(np.hypot(c[:, 0]-a, c[:, 1]-b))[:6], 2].max())+.10; nm = lambda *Q: ob(*[(a, b, w[0] if w else wm(a, b)) for a, b, *w in Q])
    N['napinacza'] = wiele(rl(nm((-69.5, 1497.9, 82.6), (-66, 1499.8, 83.0), (-62.6, 1502.0, 82.8), (-60.2, 1503.2, 82.0), (-58.4, 1503.9), (-56.6, 1504.6)), np.linspace(.24, .15, len(nm((-69.5, 1497.9, 82.6), (-66, 1499.8, 83.0), (-62.6, 1502.0, 82.8), (-60.2, 1503.2, 82.0), (-58.4, 1503.9), (-56.6, 1504.6)))), 8), rl(nm((-60.2, 1503.2, 82.0), (-58.6, 1503.2), (-57.0, 1503.6)), .12, 6), rl(nm((-58.4, 1503.9), (-56.8, 1505.2), (-55.2, 1505.6)), .11, 6))
    return N
def czesci_b(E, v, n):
    d = lambda P: cKDTree(P).query(v)[0]; c = QB.do(v); W_, M_ = ob(*SK_W), ob(*SK_M); i0 = int(np.argmin(np.abs(L7[:, 0]-21.4))); wn = c[:, 0] > -53.6; cw, cm = QB.do(W_)[:, 0], QB.do(M_)[:, 0]; kom = (c[:, 0] > -37.5) & (c[:, 2] < p_f(c)-.5) & (E['jm'] > .9)
    gd = lambda P, s0, s1: d(P[(QB.do(P)[:, 0] > s0) & (QB.do(P)[:, 0] <= s1)])
    return {'jama': .75-E['jm'], 'kanal': 1.5-d(L7[KOL-4:-34]), 'bruzda-w': .80-gd(W_, -70, -55.2), 'rozwor-w': .95-gd(W_, -55.2, -52.6), 'bruzda-m': .66-gd(M_, -67, -55.2), 'rozwor-m': .80-gd(M_, -55.2, -52.2), 'kanalik': np.where(c[:, 1] < 1496.9, .62-d(ob(*NT0[1:])), -9), 'komorki': np.where(kom, .5, -9.)}
p_f = None
def nerwy_v(p):
    N = {}; G = {k: linia(w, .2) for k, w in GAL.items()}; g1, g2 = linia(PG0, .3), linia(PD0, .3); s = lambda L, a, b: np.interp(np.linspace(0, 1, len(L)), [0, .8, 1], [a, a, b])
    N['stem'] = zlacz(wiazka(g1, s(g1, .98, .62), 7, .14, .9, od=1.), wiazka(g2, s(g2, .94, .56), 7, .14, .8, od=2.)); e1 = g1[-8]-g1[-16]; c1, c2 = g1[int(len(g1)*.66)], g2[int(len(g2)*.66)]; N['zwoj'] = wiele(elipsa(c1, e1, 2.15, 1.20, 1.12), elipsa(c2, e1, 1.95, 1.14, 1.06), elipsa((c1+c2)/2, e1, 1.35, .62, .95))
    n1 = 12; N['galaz-gorna'] = wiazka(np.r_[g1[-9:-1], G['bankowy-przedni'][:n1]], np.linspace(.68, .52, n1+8), 5, .12); N['galaz-dolna'] = wiazka(np.r_[g2[-10:-1], G['woreczkowy'][:5]], np.linspace(.60, .40, 14), 5, .12)
    for k, r in (('bankowy-przedni', .26), ('bankowy-boczny', .24), ('lagiewkowy', .30), ('woreczkowy', .30), ('bankowy-tylny', .23)): L = G[k][2:]; N[k] = zlacz(rl(L, np.linspace(r, r*.85, len(L)), 9), *[rl(linia([tuple(L[-9]), tuple(L[-4]+o), tuple(L[-1]+np.array(o)*2.2)], .15), r*.42, 6) for o in ((0, .16, .12), (.12, -.14, .05), (-.1, .03, -.16))])
    for k, ile in (('lagiewka', 2600), ('woreczek', 1200), ('banka-przedni', 900), ('banka-tylny', 800), ('banka-boczny', 900), ('przewod-przedni', 2200), ('przewod-tylny', 2400), ('przewod-boczny', 2000)):
        q = BL[k]; a, t = fs.simplify(np.asarray(q['v'], 'f4'), np.asarray(q['t'], 'i4'), target_count=ile, agg=4); a = a.astype(float); N['b-'+k] = dict(v=a, t=t, n=normalne(a, t))
    return N
def czesci_v(E, v, n):
    O_ = linia(OS[1:], .25); dp, i = cKDTree(O_).query(v); wn = (n*(O_[i]-v)).sum(1)/np.maximum(dp, 1e-6); return {'jama': .75-E['jm'], 'przewod-wewn': np.where((wn > .25) & (v[:, 0] < 24), 4.4-dp, -9.), 'blednik': np.where(v[:, 0] > 23.6, .55-E['bl'], -9.)}
def przeciety(L, R, n, ziarno):
    """nerw przecięty w poprzek: osłonka lekko żłobiona wzdłuż, a na przekroju jaśniejsze pęczki. w: 0 – osłonka, 1 – pęczek"""
    from rurki import ramka; from scipy.spatial import cKDTree; q = wiazka(L, R, n, .07, .5, 48); j = len(L)*48; m = q['t'].max(1) < j; T, A, B = ramka(L); r = R[0]; t0 = q['t'][m]; out = [dict(v=q['v'][:j], t=t0, n=q['n'][:j], w=.10+0*q['w'][:j])]; rng = np.random.default_rng(ziarno)
    f = np.linspace(0, 2*np.pi, 48, endpoint=False); ring = q['v'][:48]; v = np.r_[ring, [L[0]-T[0]*.02]]; k = np.arange(48); nn = np.tile(-T[0], (49, 1)); tt = zwrot(v, np.c_[k, (k+1) % 48, np.full(48, 48)], nn); out.append(dict(v=v, t=tt, n=nn, w=np.full(49, .30)))
    C = [(0, 0)]; il = max(5, int(n*.8)); C += [(.60*np.cos(x), .60*np.sin(x)) for x in np.arange(il)*2*np.pi/il+rng.uniform(0, 1)]; C = np.array(C)+rng.uniform(-.035, .035, (len(C), 2)); rd = .5*cKDTree(C).query(C, k=2)[0][:, 1]*.90
    for (x, y), ro in zip(C*r, np.minimum(rd, .97-np.hypot(*C.T))*r):
        c = L[0]-T[0]*.035+A[0]*x+B[0]*y; g = np.linspace(0, 2*np.pi, 18, endpoint=False); o = c+(A[0]*np.cos(g)[:, None]+B[0]*np.sin(g)[:, None])*ro; v = np.r_[o+T[0]*.03, c[None]+(o-c)*.86, c[None]-T[0]*.015]; k = np.arange(18); k2 = (k+1) % 18; tt = np.r_[np.c_[k, k2, 18+k], np.c_[k2, 18+k2, 18+k], np.c_[18+k, 18+k2, np.full(18, 36)]]; ob1 = (o-c)/ro; nn = np.r_[ob1*.7-T[0]*.7, ob1*.15-T[0], -T[0][None]]; nn /= np.linalg.norm(nn, axis=1)[:, None]; out.append(dict(v=v, t=zwrot(v, tt, nn), n=nn, w=np.r_[np.full(18, .5), np.ones(19)]))
    return zlacz(*out)
def nerwy_d(p):
    N = {}
    def pien_(k, r, dl, n, kier, od=0.): x, y, r0, g = POLA[k]; L = QD.od(linia([(x+kier[0], y+kier[1], DNO+dl), (x+kier[0]*.35, y+kier[1]*.35, DNO+dl*.5), (x, y, DNO-.1), (x, y, DNO-g-.3)], .12)); R = np.interp(np.linspace(0, 1, len(L)), [0, .5, .8, 1], [r, r, r*.95, r*.84]); return przeciety(L, R, n, int(od*4)+3)
    N['vii'] = pien_('vii', .70, 3.3, 8, (-.25, -.1), .5); N['posredni'] = rl(QD.od(linia([(71.15, 1507.45, DNO+2.9), (71.35, 1507.6, DNO+1.4), (71.62, 1507.72, DNO+.1), (71.75, 1507.8, DNO-1.2)], .12)), .20, 9); N['slimakowy'] = pien_('slimak', .92, 2.9, 9, (-.3, .25)); N['gorna'] = pien_('gorne', .78, 2.5, 8, (.25, -.15), 1.); N['dolna'] = pien_('dolne', .62, 2.1, 7, (.2, .15), 2.)
    x, y, *_ = POLA['pojedynczy']; q = QD.od(linia([(69.85, 1506.0, DNO+1.9), (69.2, 1505.1, DNO+1.1), (x+.05, y+.1, DNO+.3), (x, y, DNO-1.4)], .1)); N['tylny'] = rl(q, .23, 10); return N
def czesci_d(E, v, n):
    c = QD.do(v); gl = DNO+.25-c[:, 2]; f = lambda k, d=.22: np.minimum(POLA[k][2]+d-np.hypot(c[:, 0]-POLA[k][0], c[:, 1]-POLA[k][1]), gl); R = np.hypot(c[:, 0]-71.05, c[:, 1]-1506.8); gr = np.minimum(.42-np.abs(c[:, 1]-1506.78), 2.75-R)
    return {'pole-vii': f('vii'), 'pole-slimaka': f('slimak'), 'pole-gorne': f('gorne'), 'pole-dolne': f('dolne'), 'otwor-pojedynczy': f('pojedynczy', .15), 'grzebien': gr, 'przewod-wewn': np.minimum(np.minimum(3.9-R, 117.1-c[:, 2]), .03)}
def zloz_wszystko():
    """trzy nowe preparaty i pierwszy widok na jednym obrazie okolicy"""
    global p_f; PU = wczytaj_tk('ucho_tkanka'); SK = L1.maluj(False); out, plotna, UU = {}, [SK[1]], {}
    for k, ner, cz, ob_, kw in (('b', nerwy_b, czesci_b, [PU['strzemiaczko']], dict(komorki=lambda x, z: x > -38)), ('v', nerwy_v, czesci_v, [SK[0][q] for q in ('vii-poczatek', 'kolanko', 'slimakowy', 'posredni')], dict(krata=.24, kost=.9, zasieg=5.)), ('d', nerwy_d, czesci_d, [], dict(krata=.17, kost=.8, zasieg=3.5))):
        p = PREP[k](); p_f = lambda c, p=p: p.f(c[:, 0], c[:, 1]); q, P = maluj2(p, cz, ner(p), [dict(v=w['v'], t=w['t']) for w in ob_], **kw); plotna.append(P); UU[k] = q['ciecie']; out.update({f'{k}-{e}': w for e, w in q.items()}); log(k, 'gotowe', sum(len(w['t']) for w in q.values()))
    R = zapisz_obraz(D/'bryly/skroniowa_obraz.webp', plotna, 80); u = lambda r, pl: np.c_[r[0]+pl[:, 0]*r[2], r[1]+pl[:, 1]*r[3]]
    SK[0]['ciecie']['u'] = u(R[0], SK[0]['ciecie'].pop('pl')); zapisz_tk('skroniowa', SK[0], krok=.005)
    for r, k in zip(R[1:], UU): UU[k]['u'] = u(r, UU[k].pop('pl'))
    zapisz_tk('skroniowa2', out, krok=.004)
if __name__ == '__main__':
    for k in [q for q in ARG if q in PREP] or PREP:
        p = PREP[k]()
        if '--od-nowa' in ARG or not os.path.exists(f'{ROB}/skr2_{k}.npz'): p.licz()
    if not [q for q in ARG if q in PREP]: zloz_wszystko()
