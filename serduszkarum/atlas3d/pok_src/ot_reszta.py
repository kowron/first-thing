"""Otrzewna B: więzadła śledziony, przestrzenie, zachyłki, miednica (męska i model żeński), przednia ściana, okolice"""
from ot_sieci import *; from ot_plachty import _mc
PT = np.load(T3+'/cache/pok_zol_petle.npz')['P']; PEP = 956.      # pępek
def tyl(x, z): return m2(yt, x, z)
def przod(x, z): return m2(gf(wyp(yp, yp < 50), 1.5), x, z)
def fald(A, B, srodek, wolny, gr=1., n=26, m=9, brzeg=None):
    """sierpowaty fałd: brzeg przyczepiony A–srodek–B, brzeg wolny A–wolny–B; brzeg = promień naczynia w wolnym brzegu"""
    A, B, s, w = (np.array(q, float) for q in (A, B, srodek, wolny)); luk = lambda q: rown(krzywa([A, .5*(A+q)+.18*(q-.5*(A+B)), q, .5*(B+q)+.18*(q-.5*(A+B)), B], .5), n); U0, U1 = luk(s), luk(w); u = np.linspace(0, 1, m)[:, None, None]; G = U0*(1-u)+U1*u; N = np.cross(np.gradient(G, axis=1), np.gradient(G, axis=0)); N = norma(gf(N, (1, 1, 0))); g = np.full(G.shape[:2], gr/2); g[:, 0] *= .4; g[:, -1] *= .4; q = plyta(G+N*g[..., None], G-N*g[..., None])
    if brzeg: R = np.sin(np.linspace(0, np.pi, n))**.4*brzeg+.12; q = lacz([q, rurka(U1, R, 7)])
    return q, U1
def kieszen(O, K, a, b, kon=.35, os_a=(1, 0, 0), wyg=0., n=16, m=22):
    """lejek: otwór w O (półosie a, b), ślepy koniec w K; os_a – kierunek półosi a"""
    O, K = np.array(O, float), np.array(K, float); k = norma(K-O); x = np.array(os_a, float); x = norma(x-k*(x@k)); y = np.cross(k, x); u = np.linspace(0, 1, n); s = np.sqrt(np.clip(1-u**2.6, 0, 1))*(1-(1-kon)*u*.5); f = np.linspace(0, 2*np.pi, m, endpoint=False); w = wyg*np.sin(np.pi*u); G = O+(K-O)*u[:, None, None]+(s*a)[:, None, None]*np.cos(f)[None, :, None]*x+(s*b)[:, None, None]*np.sin(f)[None, :, None]*y+w[:, None, None]*y; ot = G[0].copy(); return zamknij(G, True, O, K), np.vstack([ot, ot[:1]])
def poza(P, L, d=1.6):
    """wypycha punkty z narządów (lista Pw) na odległość d nad powierzchnię"""
    P = np.array(P, float)
    for _ in range(3):
        for q in L:
            a, _d, n = q.naj(P); s = np.einsum('ij,ij->i', P-a, n); z = s < d; P[z] = a[z]+n[z]*d
        P[1:-1] = (P[:-2]+2*P[1:-1]+P[2:])/4
    return P
def wiezadla():
    G = {}; Wk = lin('p-krzywizna-wieksza'); i = lambda p: int(np.argmin(np.linalg.norm(Wk-np.array(p), axis=1))); T_ = Pw(*narz('p-sledziona')); 
    kr = Wk[i([92, -107, 1138]):i([97, -157, 1085])]; kr = kr+[.6, .8, 0]; sl = np.array([[84, -84, 1112], [82.5, -90, 1104], [80.5, -95, 1094], [79, -99, 1085], [79, -106, 1074], [82, -114, 1065]], float); sl = T_.naj(sl)[0]
    Zo = Pw(*narz('p-zoladek')); k0, k1 = rown(kr, 26), rown(krzywa(sl, 1.), 26); G['zoladkowo-sledzionowe'] = plachta([poza(k0*(1-u)+k1*u+np.array([5., 3., 0])*np.sin(np.pi*u), [Zo, T_], 1.4) for u in np.linspace(0, 1, 7)], 1.1, 2.2)
    tl = np.array([[62, 0, 1116], [64, 0, 1104], [66, 0, 1092], [68, 0, 1080], [70, 0, 1070]], float); tl[:, 1] = tyl(tl[:, 0], tl[:, 2]); sl2 = sl[:5]+[0, 5, 0]; sl2 = T_.naj(sl2)[0]; nl = Pw(*zgrzej(*paczka('podstawa')['nerka', 'L'], 1e-3)); k0, k1 = rown(krzywa(tl, 1.), 24), rown(krzywa(sl2, 1.), 24); G['przeponowo-sledzionowe'] = plachta([poza(k0*(1-u)+k1*u+np.array([-2., -9., 0])*np.sin(np.pi*u), [T_, nl], 1.6) for u in np.linspace(0, 1, 7)], 1.2, 2.2)
    dn = np.array([[36, -101, 1138], [48, -97, 1147], [60, -97, 1151], [73, -101, 1149], [84, -106, 1144]], float); dn = Zo.naj(dn)[0]; pr = dn+[0, 12, 13.]; W = z_wok(C & (P_[..., 2] > 1100), 1., 1.); Pp = Pw(*lekko(*W, 6000)); pr = Pp.naj(pr)[0]; G['przeponowo-zoladkowe'] = plachta([pr, .5*(pr+dn)+[0, 3, 1], dn], 1.1, 2.4)
    kol = B['p-okreznica-poprzeczna'] | B['p-okreznica-zstepujaca']; kz = int((1046-S.x0[2])/H); yy_ = np.linspace(-152, -98, 28); xk = np.array([X[kol[:, int(round((q_-S.x0[1])/H)), kz-3:kz+3].any(1)].max() for q_ in yy_]); xs = np.array([X[C[:, int(round((q_-S.x0[1])/H)), kz]].max() for q_ in yy_]); xk = gf(xk.astype(float), 1.5)-3; xs = np.maximum(gf(xs.astype(float), 1.5)+1, xk+5)
    u_ = np.linspace(0, 1, 9)[:, None]; wc = 13*np.sin(np.pi*u_)*np.linspace(1, 0, 28)[None]**1.6; U = np.stack([xk*(1-u_)+xs*u_, yy_+wc, 1046.5+0*u_*yy_+2.5*np.sin(np.pi*u_)*0+3*u_], -1); G['przeponowo-okreznicze'] = plyta(U+[0, 0, .9], U-[0, 0, .9])
    # więzadło wątrobno-okrężnicze: od pęcherzyka do zgięcia prawego
    pg = Pw(*narz('p-pecherzyk-zolciowy')); a = pg.naj([[-68, -178, 1052], [-64, -162, 1060], [-56, -148, 1068]])[0]; ok = Pw(*narz('p-okreznica-poprzeczna')); b = ok.naj([[-78, -170, 1046], [-74, -150, 1052], [-66, -136, 1054]])[0]; k0, k1 = rown(krzywa(a, 1.), 16), rown(krzywa(b, 1.), 16); G['watrobno-okreznicze'] = plachta([poza(k0*(1-u)+k1*u+np.array([-9., -3., 2.])*np.sin(np.pi*u), [pg, ok], 1.) for u in np.linspace(0, 1, 6)], 1.2, 1.6)
    q, w = fald([-46, -128, 1066], [-56, -108, 1040], [-66, -104, 1062], [-54, -122, 1053], 1.3); G['dwunastniczo-nerkowe'] = q
    pb = Pw(*narz('p-watroba')); return G
def przestrzenie():
    """piętra, części, torby, jama miednicy, przestrzeń zaotrzewnowa, podotrzewnowa, przedpęcherzowa"""
    G = {}; x, y, z = P_[..., 0], P_[..., 1], P_[..., 2]; nk = Lx(lin('p-nasada-krezki-okr-poprzecznej')); zr = np.interp(X, nk[:, 0], nk[:, 2]); yr = np.interp(X, nk[:, 0], nk[:, 1]); tc = B['p-okreznica-poprzeczna'].any(1); okx = tc.any(1); zm = np.where(okx, [Z[t].mean() if t.any() else 0 for t in tc], 0); zm = gf(np.interp(X, X[okx], zm[okx]), 4); u = np.clip((y-yr[:, None, None])/(-186-yr[:, None, None]), 0, 1); gr = zr[:, None, None]*(1-u)+zm[:, None, None]*u
    trz = bd(B['p-watroba'] | B['p-zoladek'] | B['p-sledziona'] | B['p-pecherzyk-zolciowy'], iterations=2) & C; g = (WO & (z > gr)) | (trz & (z > gr-14)); d = WO & (z < gr) & ~trz; kr = lin('p-nasada-krezki'); kr = kr[np.argsort(kr[:, 2])]; gx = np.interp(z, kr[:, 2], kr[:, 0]); gx = np.where(z < kr[0, 2], kr[0, 0]-(kr[0, 2]-z)*.9, gx); gx = np.where(z > kr[-1, 2], kr[-1, 0], gx)
    wo = lambda m, ile=5000, s=1.3, w=3.: lekko(*z_wok(m, s, w), ile); d2 = d & (z > 866); G['pietro-gorne'] = wo(g); G['pietro-dolne'] = wo(d2); G['pietro-dolne-prawe'] = wo(d2 & (x < gx-1)); G['pietro-dolne-lewe'] = wo(d2 & (x > gx+1)); G['jama-miednicy'] = wo(WO & (z < 872), 3500); G['jama-wlasciwa'] = wo(WO, 8000)
    w = B['p-watroba']; blisko = edt(~w)*H; Cd = bd(C, iterations=2); inne = np.logical_or.reduce([B[k_] for k_ in ('p-zoladek', 'p-pecherzyk-zolciowy', 'p-okreznica-poprzeczna', 'p-sledziona', 'nerka')]); cz = Cd & ~w & ~bd(inne) & ~RP & (blisko < 5.5); G['torba-watrobna'] = wo(cz & (x < -6) & (z > 1048) & ((y < -150) | (x < -60) | (z > 1130)), 5200, 1., 2.); G['torba-przedzoladkowa'] = wo(Cd & ~w & ~B['p-zoladek'] & ~B['p-sledziona'] & (x > -2) & (z > 1062-.12*(x-20)) & (y < -122-.25*(x-60).clip(0)) & (edt(~(w | B['p-zoladek']))*H < 5.5), 5200, 1., 2.); G['szczelina'] = wo(Cd & ~w & (blisko < 5) & (z > 1110) & (y < -96) & (x < 60) & ((z > 1150) | (y < -165)), 4000, 1., 2.)
    # poza otrzewną
    r = (RP | (C & (y > yt[:, None, :]-5.5) & (np.abs(x) < 104) & (z < 1010))) & (z > 872) & (z < 1112); G['zaotrzewnowa'] = wo(r, 7000, 1.2, 3.); G['podotrzewnowa'] = wo(RP & (z <= 872) & (z > 790) & (y > -132) & (np.abs(x) < 78) & ~B['pecherz-moczowy'] & ~B['p-odbytnica'] & ~B['pecherzyk-nasienny'], 5200, 1., 2.)
    pe = B['pecherz-moczowy']; yb = np.where(pe.any(1), Y[pe.argmax(1)], 99.); yb = np.where(yb > 50, -108, yb); G['przedpecherzowa'] = wo(~pe & ~bd(B['kosci'] | np.logical_or.reduce(list(B['miesnie'].values()))) & (y < yb[:, None, :]) & (y > -140) & (np.abs(x) < 26) & (z > 788) & (z < 832) & (y > -118-.62*(z-796)), 1400, 1., 2.)
    za = int((1024-S.x0[2])/H); zb = int((1050-S.x0[2])/H); from scipy.ndimage import zoom; up = lambda m: zoom(gf(m[:, :, za:zb].astype('f4'), (.7, .7, .4)), 2, order=1) > .5; wn, wr = up(WEW), up(WO); d1 = edt(~wn); x1 = np.array([S.x0[0], S.x0[1], Z[za]]); h1 = np.array([(S.k[0]-1)*H/(wn.shape[0]-1), (S.k[1]-1)*H/(wn.shape[1]-1), (zb-za-1)*H/(wn.shape[2]-1)]); zi = np.arange(wn.shape[2])*h1[2]+Z[za]; pl = (zi > 1026.5) & (zi < 1044)
    def m1(m, ile): v, t = mc(.5-gf(np.pad(m & pl, 2).astype('f4'), .6), 1., np.zeros(3), .6, ile); return (v-2)*h1+x1, t
    G['jama-przekroj'] = m1(wr & (d1 > 1.6), 5200); G['trzewna-przekroj'] = m1((d1 > 0) & (d1 <= 1.9) & bd(wr, iterations=2), 6200); return G
    G['jama-przekroj'] = lekko(*z_wok(WO & ~bd(WEW, iterations=1) & (z > 1022) & (z < 1066), .8, 1.), 9000); G['trzewna-przekroj'] = lekko(*z_wok(bd(WEW, iterations=1) & C & (z > 1022) & (z < 1066), .8, 1.), 7000); return G
def tylna(maska, od=-.6, gr=.9, krok=3., box=(-116, 116, 872, 1064)): return mapa(lambda x, z: tyl(x, z)+od, maska, box, krok, gr)
def zachylki():
    G = {}; L = {}
    D = PT[:11]; T, A, B_ = ramki(D); G['czcze-poczatek'] = cewa(D, A, B_, np.full(len(D), 12.) if 0 else 11.5+.7*np.sin(np.arange(len(D))*.9))[1]; K = PT[-30:]; T, A, B_ = ramki(K); G['krete-koniec'] = cewa(K, A, B_, np.full(len(K), 10.5))[1]
    DJ = D[0]; k = {}      # okolica zgięcia dwunastniczo-czczego: część wstępująca leży przy x ≈ 13–25, na lewo od niej otrzewna ścienna
    yy = lambda x, z, d=0.: float(tyl(np.array([x]), np.array([z]))[0])-d
    a = [35, yy(35, 1016, 5), 1016]; k['p-zachylek-dwunastniczo-jelitowy-gorny'] = kieszen(a, [31, yy(31, 1036, 2), 1037], 7.5, 5., os_a=(1, 0, 0)); k['p-zachylek-dwunastniczo-jelitowy-dolny'] = kieszen([35, yy(35, 1004, 5), 1004], [29, yy(29, 974, 1), 974], 8.5, 5.5, os_a=(1, 0, 0)); k['p-zachylek-przydwunastniczy'] = kieszen([40, yy(40, 1000, 4), 990], [52, yy(52, 990, 1), 988], 9., 4., os_a=(0, 0, 1)); k['p-zachylek-naddwunastniczy'] = kieszen([12, yy(12, 1030, 5), 1030], [13, yy(13, 1050, 1), 1051], 6.5, 3.4, os_a=(1, 0, 0)); k['p-zachylek-zadwunastniczy'] = kieszen([26, -119, 996], [10, -118, 1030], 7.5, 3.6, os_a=(1, 0, .4))
    G['p-fald-dwunastniczo-jelitowy-gorny'], v1 = fald([24, yy(24, 1014, 8), 1016], [47, yy(47, 1012, 1), 1012], [36, yy(36, 1038, 0), 1037], [36, yy(36, 1022, 12), 1022], 1.1, brzeg=1.1); G['p-fald-dwunastniczo-jelitowy-dolny'], v2 = fald([24, yy(24, 1002, 8), 1003], [46, yy(46, 1006, 1), 1006], [34, yy(34, 976, 0), 978], [35, yy(35, 996, 12), 997], 1.1); G['p-fald-przydwunastniczy'], v3 = fald([43, yy(43, 1004, 1), 1003], [43, yy(43, 974, 1), 975], [55, yy(55, 989, 0), 989], [44, yy(44, 989, 9), 989], 1.1, brzeg=1.)
    # jelito ślepe: koniec krętego wchodzi od lewej na z ≈ 924
    e = PT[-1]; G['p-fald-kretniczo-katniczy-gorny'], _ = fald([-56, -122, 938], [-84, -141, 936], [-68, -118, 948], [-68, -139, 941], 1.1, brzeg=.9); k['p-zachylek-kretniczo-katniczy-gorny'] = kieszen([-63, -133, 938], [-79, -124, 942], 6., 5.5, os_a=(0, 0, 1)); G['p-fald-kretniczo-katniczy-dolny'], _ = fald([-54, -124, 914], [-80, -131, 893], [-72, -118, 911], [-62, -128, 897], 2.4); k['p-zachylek-kretniczo-katniczy-dolny'] = kieszen([-66, -118, 896], [-78, -110, 911], 7.5, 6., os_a=(1, 0, 0))
    k['p-dol-katniczy'] = kieszen([-92, -96, 868], [-93, -83, 916], 20, 5.5, os_a=(1, 0, 0), n=20, m=30); G['p-fald-katniczy'], _ = fald([-113, -120, 912], [-110, -100, 872], [-121, -108, 890], [-112, -118, 889], 1.3)
    for j, z in enumerate((898, 910, 921)): k[f'p-zachylki-zakatnicze-{j}'] = kieszen([-117, -101, z], [-111, -90, z+7], 3.4, 2.4, os_a=(0, 0, 1), n=9, m=12)
    for j, (x, s, zz) in enumerate(((-113, 1, (948, 975, 1003)), (112, -1, (950, 980, 1010)))):
        for l, z in enumerate(zz): y = yy(x-s*4, z)-3; k[f'p-zachylki-przyokreznicze-{j*3+l}'] = kieszen([x, y-5, z-3], [x+s*4, y+7, z+7], 4.5, 2.8, os_a=(0, 0, 1), n=9, m=12)
    es = lin('p-nasada-krezki-esicy'); w = es[np.argmax(es[:, 2]*(np.abs(es[:, 0]-42) < 16))]; w = np.array([w[0], min(w[1], yy(w[0], w[2], 3)), w[2]]); k['p-zachylek-miedzyesowaty'] = kieszen([w[0]-1, yy(w[0]-1, w[2]-14, 8), w[2]-14], [w[0], yy(w[0], w[2]+24, 2.5), w[2]+24], 9.5, 6., os_a=(1, 0, 0))
    lk = np.array([w+[x_, 0, -abs(x_)*1.05-1.5*(abs(x_) > 3)] for x_ in (-34, -22, -11, -4, 0, 4, 11, 22, 34)], float); lk[:, 1] = [yy(a_, c_, .5) for a_, _, c_ in lk]; G['krezka-esicy'] = plachta([krzywa(lk, 1.5), krzywa(lk, 1.5)+[0, -9, 1.], krzywa(lk, 1.5)+[0, -17, -3.]], 1.8, 1.8); G['wierzcholek'] = w
    k['p-zachylek-biodrowo-podpowieziowy'] = kieszen([57, yy(57, 890, 2), 890], [52, yy(52, 908, -5), 908], 6., 3.6, os_a=(1, 0, 0)); wl = Pw(*narz('p-watroba')); gw = lambda x, y, d: (lambda a_, n_: a_+n_*d)(wl.rzut([x, y, 1230.], [0, 0, -1.])[0], np.array([0, 0, 1.])); k['p-zachylek-przeponowo-watrobny'] = kieszen(gw(54, -152, 3.4), gw(40, -124, 3.), 9., 2.8, os_a=(1, .5, 0)); L = {i: q[1] for i, q in k.items()}; G.update({i: q[0] for i, q in k.items()}); G['otwory'] = L; G['zyla-krezkowa-dolna'] = v1; return G
def mapaz(f, maska, box, krok=2., gr=0.):
    v, t = mapa(f, maska, box, krok); v = v[:, [0, 2, 1]]; t = t[:, ::-1]; return grubo(v, t, gr) if gr else (v, t)
def zmapa(M): return lambda x, y: _mc(np.asarray(M, 'f4'), np.stack([(np.asarray(x)-S.x0[0])/H, (np.asarray(y)-S.x0[1])/H]), order=1, mode='nearest')
def miednica():
    G = {}; x, y, z = P_[..., 0], P_[..., 1], P_[..., 2]; f = zmapa(zd); od = zmapa(np.where(B['p-odbytnica'][:, :, :70].any(2), 1., 0.)); el = lambda x, y: (1-np.sqrt((x/56)**2+((y+78)/50)**2))*40; G['miednica'] = mapaz(lambda x, y: np.minimum(f(x, y), 868), lambda x, y: np.minimum(el(x, y), (.45-od(x, y))*12), (-60, 60, -130, -22), 2.4, 1.1)
    P = np.array([[x_, -92+.004*x_*x_, 0] for x_ in np.linspace(-46, 46, 30)]); P[:, 2] = f(P[:, 0], P[:, 1])+1.2; G['fald-poprzeczny'] = tasma(P, [0, .3, 1.], [2., 7., 7.5, 7., 2.], [1.2, 3.4, 3.6, 3.4, 1.2], 10)
    odb = bd(B['p-odbytnica']); wo = lambda m, ile=1800: lekko(*z_wok(m, 1., 2.), ile); zf = zd[:, :, None]; G['odbytniczo-pecherzowe'] = wo((z > zf+1) & C & ~odb & ~bd(B['pecherz-moczowy']) & ((x/27)**2+((y+56)/21)**2 < 1) & (z < 843-.012*x*x-.02*(y+56)**2)); G['przyodbytnicze'] = wo((z > zf+1) & C & ~odb & (((np.abs(x)-29)/10)**2+((y+38)/20)**2 < 1) & (z < zf+17-.05*(y+38)**2*.4), 1800); return G
def zenska():
    """model pomocniczy miednicy żeńskiej: narządy z paczki „zenskie” i otrzewna rozpięta nad nimi"""
    z_ = lambda i, s='S': zgrzej(*paczka('zenskie')[i, s], 1e-3); G = {}; N = {}
    for i, st in (('macica-trzon', 'S'), ('szyjka-macicy', 'S'), ('pochwa', 'S'), ('pecherz-moczowy', 'S'), ('odbytnica', 'S'), ('jajnik', 'L'), ('jajnik', 'P'), ('jajowod', 'L'), ('jajowod', 'P'), ('wiezadlo-szerokie', 'L'), ('wiezadlo-szerokie', 'P')): N[i, st] = z_(i, st)
    G['N'] = N; wm = {k: wok(*v) for k, v in N.items()}; gz = lambda m: np.where(m.any(2), Z[S.k[2]-1-m[:, :, ::-1].argmax(2)], -99.); XY = np.meshgrid(X, Y, indexing='ij'); ma = wm['macica-trzon', 'S'] | wm['szyjka-macicy', 'S']; pech = gz(wm['pecherz-moczowy', 'S']); odb = wm['odbytnica', 'S']
    # dno: zagłębienie odbytniczo-maciczne sięga tylnego sklepienia pochwy (z ≈ 812), pęcherzowo-maciczne płytsze (z ≈ 834)
    F = np.where(XY[1] > -72, 812+np.clip(np.abs(XY[0])-14, 0, 60)*.42+np.clip(XY[1]+42, 0, 50)*1.1, 832+np.clip(np.abs(XY[0])-22, 0, 60)*.12); sz = np.maximum(gz(wm['wiezadlo-szerokie', 'L']), gz(wm['wiezadlo-szerokie', 'P'])); ja = np.maximum(gz(wm['jajowod', 'L']), gz(wm['jajowod', 'P'])); F = np.maximum.reduce([F, pech+1.5, gz(ma)+1.5]); F = gf(F, 1.1); F = np.maximum(F, gz(ma)+1); f = zmapa(gf(F, .7)); jo = zmapa(gf(np.where(odb[:, :, :66].any(2), 1., 0.), .5)); el = lambda x, y: (1-np.sqrt((x/60)**2+((y+80)/54)**2))*40; G['zenska-otrzewna'] = mapaz(f, lambda x, y: np.minimum(el(x, y), (.4-jo(x, y))*12), (-62, 62, -136, -24), 2.2, 1.1); zf = gf(F, .7)[:, :, None]
    x, y, z = P_[..., 0], P_[..., 1], P_[..., 2]; wo = lambda m, ile=1500: lekko(*z_wok(m, 1., 2.), ile); wsz = np.logical_or.reduce(list(wm.values())); 
    zmi = np.where(ma.any(2), Z[ma.argmax(2)], 999.); G['pecherzowo-maciczne'] = wo((z > pech[:, :, None]+1) & (z > 822) & (z < np.minimum(zmi, 852)[:, :, None]-1) & ((zmi < 900) | (XY[1] < -100))[:, :, None] & ~wsz & ((x/24)**2+((y+94)/24)**2 < 1)); G['odbytniczo-maciczne'] = wo((z > zf+1) & ~bd(ma | odb) & (np.abs(x) < 24) & (y > -74) & (y < -30) & (z < 842))
    fo = [fald([s*11, -64, 826], [s*25, -30, 836], [s*27, -48, 822], [s*13, -46, 836], 1.6)[0] for s in (1, -1)]; G['odbytniczo-maciczny'] = fo
    # więzadło szerokie: od brzegu macicy do ściany miednicy; górny brzeg = jajowód
    G['szerokie'] = []; G['krezka-jajowodu'] = []; G['krezka-macicy'] = []; G['krezka-jajnika'] = []; G['wieszadlowe'] = []
    for s, st in ((1, 'L'), (-1, 'P')):
        jv = N['jajowod', st][0]; jx = np.linspace(26, 58, 12); gor = np.array([jv[np.abs(jv[:, 0]*s-q) < 3.5].mean(0) for q in jx]); gor = np.vstack([[s*20, -88, 858], gor, ]); gor = gf(gor, (1, 0)); jn = N['jajnik', st][0].mean(0); dol = np.array([[s*13, -70, 816], [s*26, -70, 812], [s*42, -68, 816], [s*58, -64, 826]], float); a = rown(krzywa(gor, 1.), 30); b = rown(krzywa(dol, 1.), 30); u = np.linspace(0, 1, 18)[:, None, None]; U = a*(1-u)+b*u; U[..., 1] += (np.sin(np.pi*u)*-1.5)[..., 0]
        def pas(i0, i1, od, gr): q = U[i0:i1]; n = norma(gf(np.cross(np.gradient(q, axis=1), np.gradient(q, axis=0)), (1, 1, 0))); n = n*np.sign(n[..., 1:2].mean()); q = q+n*od; return plyta(q+n*gr/2, q-n*gr/2)
        G['szerokie'].append(pas(0, 18, 0, 1.4)); G['krezka-jajowodu'].append(pas(1, 7, 0, 2.2)); G['krezka-macicy'].append(pas(7, 18, 0, 2.2)); q = U[7, 9:21]; e = rown(np.array([jn+[-s*3, -4, 9], jn+[0, -4, 0], jn+[s*3, -4, -9]]), 12); G['krezka-jajnika'].append(plachta([q, .5*(q+e)+[0, 0, .5], e], 1.3, 1.2)); 
        G['wieszadlowe'].append(plachta([krzywa([jn+[s*2, 1, 12], jn+[s*9, 4, 22], jn+[s*17, 8, 36]], 1.), krzywa([jn+[s*5, 3, 7], jn+[s*14, 6, 16], jn+[s*24, 10, 32]], 1.)], 1.6, 1.4))
    return G
def przednia():
    """przednia ściana od tyłu: fałdy i dołki; grzbiety na mapie przodu"""
    NB = [];
    for f, s in (('Left inferior epigastric artery', 1), ('Right inferior epigastric artery', -1)): a, _ = wczytaj(f); z = np.arange(826, 938, 6.); NB.append(np.array([a[np.argsort(np.abs(a[:, 2]-q))[:14]].mean(0) for q in z]))
    nb = lambda x, z, s: np.interp(z, NB[0 if s > 0 else 1][:, 2], NB[0 if s > 0 else 1][:, 0]); bo = lambda z: np.interp(z, [815, 835, 870, 910, PEP], [30, 27.5, 20, 11, 2.5]); az = lambda z: sm(PEP+4, PEP-14, z)
    ob_ = lambda z: sm(806, 822, z)
    def grz(x, z, s=None): return 7.*np.exp(-(x/2.6)**2)*az(z)+6.*(np.exp(-((x-bo(z))/2.6)**2)+np.exp(-((x+bo(z))/2.6)**2))*az(z)*sm(PEP, PEP-40, z)+4.6*(np.exp(-((x-nb(x, z, 1))/4.2)**2)+np.exp(-((x-nb(x, z, -1))/4.2)**2))*sm(936, 905, z)
    def dol(x, z): return -3.2*(np.exp(-((np.abs(x)-14)/6)**2-((z-836)/12)**2)+1.2*np.exp(-((np.abs(x)-38)/6)**2-((z-835)/13)**2)+1.2*np.exp(-((np.abs(x)-72)/10)**2-((z-842)/14)**2))
    baza_ = lambda x, z: przod(x, z)+1.; Y0 = lambda x, z: baza_(x, z)+grz(x, z)+dol(x, z); F = w_wiel([[-94, 858], [-70, 834], [-46, 822], [-20, 818], [20, 818], [46, 822], [70, 834], [94, 858], [100, 900], [98, 975], [-98, 975], [-100, 900]]); box = (-102, 102, 812, 978); G = {'sciana': mapa(Y0, F, box, 1.9, 1.2)}
    pas = lambda mk, k=1.3, od=.9: mapa(lambda x, z: Y0(x, z)+od, lambda x, z: np.minimum(F(x, z)-1, mk(x, z)), box, k, .9)
    G['posrodkowy'] = pas(lambda x, z: np.minimum(3.6-np.abs(x), PEP-1-z)); G['boczny'] = pas(lambda x, z: np.minimum(3.6-np.abs(np.abs(x)-bo(z)), PEP-8-z)); G['nabrzuszny'] = pas(lambda x, z: np.minimum(5.2-np.minimum(np.abs(x-nb(x, z, 1)), np.abs(x-nb(x, z, -1))), 930-z)); el = lambda cx, cz, a, b: lambda x, z: (1-np.sqrt(((np.abs(x)-cx)/a)**2+((z-cz)/b)**2))*min(a, b)
    G['nadpecherzowy'] = pas(el(14, 838, 8, 15), 1.5); G['przysrodkowy'] = pas(el(37.5, 836, 6.5, 13), 1.5); G['dol-boczny'] = pas(el(70, 848, 14, 16), 1.5); G['naczynia'] = NB; G['wiezadla-boczne'] = [np.array([[s*bo(z), float(Y0(np.array([s*bo(z)]), np.array([z]))[0])-3.4, z] for z in np.linspace(828, PEP-4, 24)]) for s in (1, -1)]; return G
def okolice():
    v, t = paczka('podstawa')['skora', 'S']; m = (np.abs(v[t].mean(1)[:, 0]) < 150) & (v[t].mean(1)[:, 1] < -90) & (v[t].mean(1)[:, 2] > 900) & (v[t].mean(1)[:, 2] < 1190); u, t2 = np.unique(t[m], return_inverse=True); v = v[u]; t = t2.reshape(-1, 3); v, t = zagesc(v, t, 6.)[:2]; n = normalne(v, t); v = v+n*1.5
    x, z = v[:, 0], v[:, 2]; luk = lambda x: np.interp(np.abs(x), [0, 12, 30, 55, 80, 105, 130], [1128, 1118, 1088, 1056, 1030, 1012, 1000]); d = z-luk(x); G = {}; m = np.minimum; Fn = m(m(-d*.7-1.5, z-988), 84-np.abs(x)); Fp = lambda s: m(m(d*.7-1.5, s*x-16), m(1122-z, m(138-s*x, n[:, 1]*-60-6))); w = 1-np.sqrt((x/58)**2+((z-955)/33)**2); G['nadpepcze'] = (v, t, Fn); G['podzebrze-prawe'] = (v, t, Fp(-1)); G['podzebrze-lewe'] = (v, t, Fp(1)); G['pepkowa'] = (v, t, w*30)
    return {k: grubo(*przytnij(a, b, gladkie(f, b, 2)), 1.) for k, (a, b, f) in G.items()}
def polozenia():
    G = {}; of = lambda *i: lacz([(lambda q: (q[0]+normalne(*q)*.5, q[1]))(narz(k)) for k in i]); G['wewnatrz'] = [('zoladek', of('p-zoladek')), ('watroba', of('p-watroba')), ('sledziona', of('p-sledziona')), ('jelito', of('p-jelito-czcze', 'p-jelito-krete')), ('grube', of('p-jelito-slepe', 'p-wyrostek-robaczkowy', 'p-okreznica-poprzeczna', 'p-okreznica-esowata'))]
    v, t = narz('p-dwunastnica'); f = np.maximum(1052-v[:, 2], v[:, 1]+128); f = gladkie(f, t, 2); a, b = przytnij(v+normalne(v, t)*.5, t, f); G['wtornie'] = [('dwunastnica', (a, b)), ('trzustka', of('p-trzustka')), ('okreznica', of('p-okreznica-wstepujaca', 'p-okreznica-zstepujaca'))]; g, h = przytnij(v+normalne(v, t)*.5, t, -f); G['wewnatrz'].append(('opuszka', (g, h)))
    pd = lambda i, s: (lambda q: (q[0]+normalne(*q)*.5, q[1]))(zgrzej(*paczka('podstawa' if i == 'nerka' else 'narzady')[i, s], 1e-3)); G['zewnatrz'] = [(i, lacz([pd(i, 'L'), pd(i, 'P') if (i, 'P') in paczka('podstawa' if i == 'nerka' else 'narzady') else pd(i, 'L')])) for i in ('nerka', 'nadnercze', 'moczowod')]; return G
if __name__ == '__main__':
    import time; W = {}; A = pickle.load(open(KO+'reszta.pkl', 'rb')) if os.path.exists(KO+'reszta.pkl') else {}
    for n_ in (sys.argv[1:] or ['wiezadla', 'przestrzenie', 'zachylki', 'miednica', 'zenska', 'przednia', 'okolice', 'polozenia']): t0 = time.time(); A[n_] = globals()[n_](); print(n_, round(time.time()-t0, 1), 's', {k: len(v[1]) for k, v in A[n_].items() if isinstance(v, tuple) and np.ndim(v[1]) == 2}); pickle.dump(A, open(KO+'reszta.pkl', 'wb'), -1)
