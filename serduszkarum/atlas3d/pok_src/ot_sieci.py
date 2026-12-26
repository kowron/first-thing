"""Otrzewna A: worek, sieci, więzadła, torba sieciowa"""
from ot_plachty import *; from ot_plachty import _mc; import fast_simplification as _fs
Q = pickle.load(open(KO+'jama.pkl', 'rb')); B = pickle.load(open(KO+'wok.pkl', 'rb')); C, RP, WO, yt, yp, zd = (Q[k] for k in ('C', 'RP', 'W', 'yt', 'yp', 'zd')); P_ = S.punkty(); XX, ZZ = np.meshgrid(X, Z, indexing='ij')
JEL = B['p-jelito-czcze'] | B['p-jelito-krete']; DUO = B['p-dwunastnica']; WEW = np.logical_or.reduce([B[k] for k in ('p-zoladek', 'p-jelito-czcze', 'p-jelito-krete', 'p-jelito-slepe', 'p-okreznica-poprzeczna', 'p-okreznica-esowata', 'p-wyrostek-robaczkowy', 'p-watroba', 'p-pecherzyk-zolciowy', 'p-sledziona')]) | (DUO & (P_[..., 2] > 1052) & (P_[..., 1] < -128))
ymin = lambda m, d=99.: np.where(m.any(1), Y[m.argmax(1)], d); ymax = lambda m, d=-999.: np.where(m.any(1), Y[S.k[1]-1-m[:, ::-1].argmax(1)], d)
def wyp(f, ok, sig=0.):
    ix = edt(~ok, return_distances=False, return_indices=True); f = f[tuple(ix)]; return gf(f, sig) if sig else f
def Lx(P, i=0): P = P[np.argsort(P[:, i])]; return P
def lekko(v, t, ile):
    if len(t) <= ile: return v, t
    v, t = _fs.simplify(v.astype('f4'), t.astype('i4'), 1-ile/len(t)); return zgrzej(v.astype(float), t.astype('i8'), 1e-4)
def worek():
    v, t = lekko(*z_wok(WO, 1.6, 3., ile=26000), 26000); n = normalne(v, t); G = {}
    okno = np.minimum((1-(np.abs(v[:, 0]/90)**3.5+np.abs((v[:, 2]-982)/134)**3.5)**(1/3.5))*90, -(150+18*(1-np.clip(np.abs(v[:, 0])/90, 0, 1)**2))-v[:, 1]); a, b = przytnij(v, t, -okno); G['worek'] = (a, b); G['worek-caly'] = (v, t)
    vi, ti = przytnij(v-n*1.2, t, -okno); wg = bd(C, iterations=1) & (P_[..., 2] > 806); wg = gf(np.pad(wg, 6).astype('f4'), (3.4, 3.4, 4.)); q = lekko(*mc(.5-wg, H, S.x0-6*H, 5., 20000), 20000)      # otrzewna ścienna wygładzona: bez wypukleń od narządów zaotrzewnowych
    okn = lambda w: np.minimum((1-(np.abs(w[:, 0]/98)**3.2+np.abs((w[:, 2]-985)/146)**3.2)**(1/3.2))*90, -(118+26*(1-np.clip(np.abs(w[:, 0])/98, 0, 1)**2))-w[:, 1]); G['blaszka-scienna'] = grubo(*przytnij(q[0], q[1], -okn(q[0])), 1.8); G['jama-brzuszna'] = lekko(*z_wok(C & (P_[..., 2] > 866), 1.6, 3.), 16000); return G
# ——— sieć mniejsza
WAT = np.array([[15.5, -127, 1133], [14, -140, 1126], [6, -151.5, 1117], [-6, -153, 1108], [-17, -152, 1101], [-24, -148, 1099], [-31, -144, 1096]], float)      # przyczep na wątrobie (dno przewodu żylnego → wnęka)
def siec_mniejsza():
    M = lin('p-krzywizna-mniejsza'); M = M if np.linalg.norm(M[0]-[13, -127, 1118]) < 12 else M[::-1]; G = {}
    dol = np.vstack([[14.5, -121, 1121], M[2:-3:6]+[-.3, 0, 1.], [-21.5, -150, 1075.5], [-27, -146, 1073], [-33, -139, 1068], [-37, -131, 1062]]); n = 96; A = rown(krzywa(WAT, 1.), 400); D = rown(krzywa(dol, 1.), 400)
    ka = np.interp(np.linspace(0, 1, n), [0, .12, .45, .74, 1], [0, .10, .48, .78, 1]); kd = np.interp(np.linspace(0, 1, n), [0, .12, .45, .74, 1], [0, .12, .50, .80, 1]); a = A[(ka*399).astype(int)]; d = D[(kd*399).astype(int)]; w = np.linspace(0, 1, 26)[:, None, None]; U = a*(1-w)+d*w; wyb = np.sin(np.pi*w)*np.linalg.norm(d-a, axis=1)[None, :, None]*.06; U = U+wyb*np.array([.2, -.9, .3]); u = np.linspace(0, 1, n); G['U'] = U
    U = gf(U, (0, 1.5, 0), mode='nearest')
    def pas(u0, u1, w0=0., w1=1., gr=.9, od=0., fal=0.):
        i = np.linspace(u0*(n-1), u1*(n-1), max(8, int((u1-u0)*n*.8))); j = np.linspace(w0*25, w1*25, max(6, int((w1-w0)*22))); I, J = np.meshgrid(j, i, indexing='ij'); q = np.stack([_mc(U[..., k], [I, J], order=1, mode='nearest') for k in range(3)], -1); N = np.cross(np.gradient(q, axis=1), np.gradient(q, axis=0)); N = norma(N); N *= np.sign((N@np.array([0, -1., .2])).mean()); q = q+N*od
        if fal is not None and np.ndim(fal): pass
        g = gr/2*np.ones(q.shape[:2]); 
        if fal: g = g+fal*np.clip(np.sin(J*1.9+1.3*np.sin(I*.6))*np.sin(I*.9+J*.35), 0, 1)
        return plyta(q+N*g[..., None], q-N*g[..., None])
    G['siec-mniejsza'] = pas(0, .80, gr=1.); G['watrobno-zoladkowe'] = pas(0, .75, .02, .98, .9, 1.2); G['zbita'] = pas(.0, .36, .01, .99, 1.8, 1.5, 1.3); G['wiotka'] = pas(.37, .745, .02, .98, .6, 1.3); G['watrobno-przelykowe'] = pas(0, .085, .0, 1., 1.6, 1.4)
    # więzadło wątrobno-dwunastnicze: sznur wokół przewodu żółciowego (z prawej), tętnicy (z lewej), żyły wrotnej (z tyłu)
    zc = lin('p-z-przewod-zolciowy'); zc = zc[zc[:, 2] > 1050]; zc = np.vstack([zc[np.argsort(zc[:, 2])], lin('p-z-przewod-watrobowy')[np.argsort(lin('p-z-przewod-watrobowy')[:, 2])]]); vp = lin('p-w-zyla-wrotna', 0); vp = vp[vp[:, 2] > 1065]; ta = lin('p-w-tetnica-watrobowa', 0); s = Siatka3([-52, -166, 1040], [6, -104, 1122], 1.2); q = s.punkty(); D3 = gmin(gmin(kapsula(zc[::3], 6.2)(q), kapsula(vp[::3], 9.)(q), 6.), kapsula(np.vstack([[-14, -141, 1064], ta]), 5.4)(q), 7.); D3 = gmin(D3, kapsula([[-29, -138, 1060], [-26, -136, 1076], [-24, -145, 1098]], [6.6, 8, 7.])(q), 7.); D3 = gmin(D3, kapsula([[-24, -136, 1061], [-20, -136, 1078]], [6.5, 7.])(q), 7.)
    z0 = 1057+np.clip(-(q[..., 0]+24), 0, 9)*.35; D3 = np.maximum(D3, np.maximum(z0-q[..., 2], q[..., 2]-1107)); yo = np.interp(q[..., 2], [1060, 1075, 1090, 1107], [-132, -135, -141, -146]); D3 = np.maximum(D3, -np.maximum(np.maximum(1078-q[..., 2], q[..., 2]-1101), q[..., 1]-yo)); v, t = s.pow(gf(D3, .8)); G['watrobno-dwunastnicze'] = (wygladz(v, t, 2.), t); gd = Pw(*narz('p-dwunastnica')).rzut([-38., -136., 1120.], [0, 0, -1.])[0]; G['brzeg-wolny'] = np.array([gd+[0, 0, .8], gd+[2.2, -.8, 6], [-34.6, -139, 1093], [-34, -143, 1100], [-31.5, -146, 1106]]); G['triada'] = (zc, vp, ta)
    pz = np.array([[-60, -176, 1058], [-52, -160, 1064], [-44, -146, 1072]]); okr = lin('p-w-brzeg-przedni')
    return G
def mapa_przodu():
    """sieć większa: y = g(x,z) – tuż przed okrężnicą poprzeczną i pętlami, za ścianą brzucha"""
    m = B['p-jelito-czcze'] | B['p-jelito-krete'] | B['p-okreznica-poprzeczna'] | B['p-jelito-slepe']*0 | B['p-okreznica-esowata']; yo = ymin(m); ok = yo < 50; y = wyp(yo, ok); y = minimum_filter(y, 7); y = gf(y, 3.); y = np.minimum(y, gf(np.where(ok, yo, y), .7))-1.6; w = wyp(yp, yp < 50); w = gf(w, 1.5); y3 = minimum_filter(np.where(ok, yo, 99.), 5)-1.8; y = np.maximum(y, w+1.); y = gf(y, 1.); return np.minimum(y, gf(np.minimum(y, y3), .5))
def siec_wieksza():
    g0 = mapa_przodu(); W_ = lin('p-krzywizna-wieksza'); W_ = W_[(W_[:, 2] < 1100)]; ks = Lx(W_); zx = lambda x: np.interp(x, ks[:, 0], ks[:, 2]); yx = lambda x: np.interp(x, ks[:, 0], ks[:, 1])
    xs = np.linspace(-26, 101, 60); gora = np.c_[xs, zx(xs)]; bok_l = [[101, 1062], [104, 1040], [104, 1010], [103, 975], [100, 940], [97, 905], [94, 880]]; rg = np.random.default_rng(7); xd = np.linspace(92, -78, 26); dol = np.c_[xd, 838+.0022*(xd-8)**2+7*np.sin(xd/13.)+6*np.sin(xd/5.3+1)-8*np.exp(-((xd-8)/30)**2)+8*np.exp(-((xd+70)/22)**2)]; bok_p = [[-82, 872], [-86, 905], [-90, 940], [-91, 975], [-88, 1003], [-78, 1026], [-58, 1044], [-38, 1056]]
    obr = np.vstack([gora, bok_l, dol, bok_p]); F = w_wiel(obr); G = {'obrys': obr}
    def y0(x, z): d = np.clip(zx(x)-z, 0, 60); y = m2(g0, x, z); q = sm(1, 20, d); return np.where((x > -26) & (x < 101), yx(x)*(1-q)+y*q, y)
    # płaciki tłuszczu wzdłuż naczyń sieciowych (biegną z góry na dół, rozgałęziają się)
    NA = []; 
    for x0 in np.linspace(-14, 90, 9):
        z = np.linspace(zx(x0)-6, 858+rg.uniform(-8, 12), 40); cel = x0*1.02-14*(1-(x0+14)/104)*2.2; x = np.linspace(x0, cel, 40)+3.2*np.sin(z/14+x0)+1.6*np.sin(z/6+x0*2); NA.append(np.c_[x, z])
        for k in (10, 18, 26, 32): s_ = rg.choice([-1, 1]); l = np.linspace(0, 1, 9); NA.append(np.c_[x[k]+s_*(3+9*l*rg.uniform(.7, 1.2)), z[k]-l*rg.uniform(12, 24)])
    pk = np.concatenate([rown(q, max(4, int(np.linalg.norm(np.diff(q, axis=0), axis=1).sum()/1.2))) for q in NA]); T = cKDTree(pk)
    def gruba(x, z): d = T.query(np.c_[x, z])[0]; pl = .5+.5*np.sin(x*.55+1.6*np.sin(z*.21))*np.sin(z*.5+1.2*np.sin(x*.3)); return .7+2.7*np.exp(-(d/3.0)**2)*(.5+.5*pl)+.35*pl
    def plat(maska, krok, od=0., k=1.):
        v, t = mapa(y0, maska, (-94, 107, 804, 1102), krok); d = np.clip(maska(v[:, 0], v[:, 2]), 0, 9); q = gruba(v[:, 0], v[:, 2])*sm(-.5, 5, d)*k+.35; n = normalne(v, t); n = n*np.sign((n[:, 1] < 0)-.5)[:, None]; m = len(v); a, b = v+n*(q*.9+od)[:, None], v-n*(q*.5-od)[:, None]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); Q_ = {(x, y) for x, y in e.tolist()}; Br = np.array([(x, y) for x, y in Q_ if (y, x) not in Q_], 'i8'); V = np.concatenate([a, b]); T_ = np.concatenate([t, t[:, ::-1]+m, np.c_[Br[:, 1], Br[:, 0], Br[:, 0]+m], np.c_[Br[:, 1], Br[:, 0]+m, Br[:, 1]+m]]); return (V, T_[:, ::-1]) if objetosc(V-V.mean(0), T_) < 0 else (V, T_)
    G['siec-wieksza'] = plat(F, 1.7); tc = B['p-okreznica-poprzeczna'];
    ok = tc.any(1).any(1); zt = np.where(ok, Z[S.k[2]-1-tc.any(1)[:, ::-1].argmax(1)], 0); zt = gf(np.interp(X, X[ok], zt[ok]), 3); F2 = lambda x, z: np.minimum(F(x, z)-1, z-np.interp(x, X, zt)+6); G['zoladkowo-okreznicze'] = plat(F2, 2.2, .5, .7); q = G['zoladkowo-okreznicze']; import trimesh as tm; q = max(tm.Trimesh(*q, process=False).split(only_watertight=False), key=lambda m: m.area); G['zoladkowo-okreznicze'] = (np.array(q.vertices), np.array(q.faces, 'i8'))
    br = np.vstack([bok_l[2:], dol, bok_p[:-1]]); br = krzywa(np.c_[br, 0*br[:, :1]], 2.)[:, :2]; G['brzeg'] = np.c_[br[:, 0], y0(br[:, 0], br[:, 1])-1.2, br[:, 1]]
    pl = []; 
    for q in NA[::2]:
        for k in rg.integers(2, len(q)-1, 2):
            x, z = q[k]+rg.uniform(-3, 3, 2)
            if z < 985 and F(np.array([x]), np.array([z]))[0] > 6: pl.append(elipsoida([x, y0(np.array([x]), np.array([z]))[0]-1.6, z], (1.5, .8, 1.3), (0, 0, 1), 1))
    G['plamy'] = lacz(pl); G['naczynia'] = [np.c_[q[:, 0], y0(q[:, 0], q[:, 1])-2.6, q[:, 1]] for q in NA if len(q) == 40 or q[0, 1] < 985]; G['y0'] = y0; G['NA'] = NA; return G
GLOWNA = [[9, 1064], [9, 1088], [13, 1110], [24, 1121], [44, 1126], [60, 1122], [68, 1108], [70, 1090], [66, 1074], [54, 1062], [36, 1052], [18, 1048]]
def torba(SM):
    """torba sieciowa: przestrzeń za żołądkiem, siecią mniejszą i płatem ogoniastym, przed otrzewną tylną; lekko rozdęta"""
    zol = B['p-zoladek']; U = SM['U'].reshape(-1, 3); sieć = np.full(XX.shape, -999.); i = np.round((U-S.x0)/H).astype(int); np.maximum.at(sieć, (i[:, 0], i[:, 2]), U[:, 1]); og = B['p-watroba'] & (P_[..., 0] > -36) & (P_[..., 0] < 13) & (P_[..., 1] > -146) & (P_[..., 2] > 1096)
    fr = np.maximum.reduce([ymax(zol), sieć, ymax(og)]); ok = fr > -900; fr = gf(wyp(fr, ok), 1.4); ty = gf(yt, 1.); mid = np.minimum((fr+ty)/2, ty-2.4); pol = np.clip((ty-fr)/2, 2.6, 7.); ty2 = np.minimum(ty-.6, mid+pol); fr2 = np.minimum(ty2-5.2, fr+.4)
    f0 = lambda x, z: m2(fr2, x, z); f1 = lambda x, z: m2(ty2, x, z)
    obr = [[-27, 1077], [-28, 1086], [-24, 1094], [-16, 1099], [-9, 1108], [-7, 1125], [-6, 1145], [1, 1157], [10, 1155], [14, 1140], [18, 1126], [30, 1122], [48, 1128], [64, 1126], [76, 1112], [79, 1096], [77, 1082], [70, 1072], [58, 1064], [44, 1057], [30, 1050], [14, 1044], [0, 1046], [-8, 1056], [-13, 1066], [-20, 1071]]; F = w_wiel(obr, 4.); G = {'obrys': obr, 'f0': f0, 'f1': f1, 'F': F}; box = (-32, 84, 1036, 1162); G['torba'] = warstwa_y(f0, f1, F, box, 2.2)
    cz = dict(przedsionek=lambda x, z: np.minimum(6-x, 1108-z), glowna=w_wiel(GLOWNA, 4.), sledzionowy=lambda x, z: x-63, gorny=lambda x, z: np.minimum(z-1109, 19-x)); G['cz'] = {k: warstwa_y(lambda x, z: f0(x, z)-.4, lambda x, z: f1(x, z)+.4, lambda x, z, f=f: np.minimum(F(x, z), f(x, z)), box, 2.2) for k, f in cz.items()}
    G['sciana-przednia'] = mapa(lambda x, z: f0(x, z)-1.2, F, box, 3., .7); G['sciana-tylna'] = mapa(lambda x, z: f1(x, z)+.8, F, box, 3., .7); return G
if __name__ == '__main__':
    from zol_podglad import rysuj; G = worek(); SM = siec_mniejsza(); SW = siec_wieksza(); TB = torba(SM); pickle.dump(dict(worek=G, sm={k: v for k, v in SM.items()}, sw={k: v for k, v in SW.items() if k != 'y0'}, tb={k: TB[k] for k in ('torba', 'cz', 'sciana-przednia', 'sciana-tylna')}), open(KO+'sieci.pkl', 'wb'), -1); print({k: len(v[1]) for q in (G, SM, SW) for k, v in q.items() if isinstance(v, tuple) and len(v) == 2 and np.ndim(v[1]) == 2})
    N = lambda i, k, o=1: (*narz(i), k, o); wd = T3+'/podglad/pz/'; os.makedirs(wd, exist_ok=True)
    rysuj(wd+'ot1.png', [N('p-zoladek', 'e59a86'), N('p-dwunastnica', 'e8a58c'), N('p-okreznica-poprzeczna', 'c99a78'), N('p-jelito-czcze', 'e8a58c'), N('p-jelito-krete', 'd98f86'), N('p-okreznica-wstepujaca', 'c99a78'), N('p-okreznica-zstepujaca', 'c99a78'), N('p-okreznica-esowata', 'c99a78'), (*SW['siec-wieksza'], 'ecc874', 1), (*SM['siec-mniejsza'], 'f0dca0', 1), (*SM['watrobno-dwunastnicze'], 'f0b050', 1)], ['0,8,0,-150,990,340', '40,10,0,-150,990,340'], 640)
    rysuj(wd+'ot2.png', [N('p-trzustka', 'e8b96a'), N('p-dwunastnica', 'e8a58c'), N('p-sledziona', '8a4a78'), (*TB['torba'], '6fd0dc', 1), (*SM['watrobno-dwunastnicze'], 'f0b050', 1)], ['0,8,20,-130,1090,180', '180,10,20,-130,1090,180', '90,0,20,-130,1090,180'], 480)
    rysuj(wd+'ot3.png', [(*G['blaszka-scienna'], '8fd0d8', 1)], ['0,8,0,-130,980,440', '150,8,0,-130,980,440', '90,0,0,-130,980,440'], 480)
