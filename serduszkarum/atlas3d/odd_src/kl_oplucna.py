"""Płuca (segmenty, łatki powierzchni, wyciski), worek opłucnej, zachyłki, śródpiersie, linie na powierzchniach."""
from kl_pluca import *
from kl_tchawica import plyta, lacz, rurka
from baza import krzywa, rowno
from scipy.ndimage import binary_closing as clo
from scipy.spatial import cKDTree
NARZ = {'o-bruzda-zgg': (-1, ['Superior vena cava']), 'o-bruzda-zrgp': (-1, ['Right brachiocephalic vein']), 'o-bruzda-tpp': (-1, ['Right subclavian artery']), 'o-bruzda-znp': (-1, ['Azygos vein']), 'o-bruzda-przelyk': (-1, ['Esophagus']), 'o-wglebienie-zgd': (-1, ['Inferior vena cava']),
        'o-bruzda-luk-aorty': (1, ['Arch of aorta']), 'o-bruzda-tpl': (1, ['Left subclavian artery']), 'o-bruzda-zrgl': (1, ['Left brachiocephalic vein']), 'o-bruzda-aorty-zstepujacej': (1, ['Descending thoracic aorta']), 'o-wycisk-sercowy': (0, ['Wall of ventricle', 'Wall of right atrium', 'Wall of left atrium'])}
# dolna linia graniczna opłucnej: kąt wokół osi (0, −100): −90 = mostek, 0 = bok, 90 = kręgosłup (s. 150–152)
KD = [(-90, 1182), (-80, 1181), (-70, 1174), (-64, 1150), (-57, 1117), (-53, 1101), (-49, 1098.5), (-44, 1094), (-38, 1085), (-28, 1071), (-15, 1061), (4, 1055), (25, 1046), (45, 1047), (61, 1054), (75, 1073), (84, 1086), (90, 1086)]
zdol = lambda X, Y, z: np.interp(np.degrees(np.arctan2(Y+100, np.abs(X))), *np.array(KD, float).T)-(4 if z > 0 else 0)
# przednie linie graniczne: z -> x (prawa, lewa); s. 149–151
ZP = [1166, 1176, 1184, 1190, 1200, 1212, 1222, 1230, 1250, 1270, 1283, 1292, 1300, 1308, 1318]; XPP = [-26, -20, -15, -12, -7, -3, 0, 1, 1.5, 1.5, 0, -8, -16, -23, -27]; XPL = [44, 41.5, 39, 37, 31, 21, 12, 5.5, 4.5, 4.5, 6, 12, 18, 23, 27]
xprz = lambda Z, z: np.interp(Z, ZP, XPL if z > 0 else XPP)
# brzeg dolny płuc w wydechu (s. 154): linia sutkowa – VI chrząstka, pachowa – VIII żebro, łopatkowa – X żebro, kręgosłup – wyrostek kolczysty Th10
KP = [(-90, 1188), (-77, 1187), (-64, 1164), (-50, 1145), (-36, 1133), (-15, 1122), (4, 1118), (25, 1109), (45, 1097), (61, 1095), (75, 1097), (90, 1098)]
# pasy bruzd na powierzchni śródpiersiowej płuca prawego (y, z) wg s. 93: nieparzysta łukowato nad wnęką i ku tyłowi od niej, przełyk między nią a wnęką i więzadłem płucnym
PASY = {'o-bruzda-znp': ([(-50, 1138), (-46, 1165), (-43, 1200), (-41.5, 1235), (-42.5, 1262), (-48, 1278), (-58, 1288), (-72, 1292.5), (-88, 1291.5), (-100, 1287)], 4.6), 'o-bruzda-przelyk': ([(-60.5, 1160), (-60, 1185), (-57.5, 1208), (-53.8, 1228), (-52.6, 1250), (-54.5, 1268), (-60, 1279)], 4.6)}
def pas(yy, zz, K, w):
    from baza import krzywa
    P = krzywa(np.c_[np.array(K, float), np.zeros(len(K))], 2.); return w-cKDTree(P[:, :2]).query(np.c_[yy, zz])[0]
def plucoD(S, W, X, Y, Z, z):
    """pole płuca (< 0 wewnątrz) z ostrym brzegiem dolnym wsuniętym w zachyłek i brzegiem przednim; do tego wnętrze klatki i odległość od jej ściany"""
    s = 'L' if z > 0 else 'P'; ins = (W['wn'] < -5) & (W['sciana'] > 2.2) & (W['kreg'] > 2.2); ins = clo(ins, iterations=6) & (W['wn'] < -5); gleb = edt(ins)*S.h; x = X*z
    zp = np.interp(np.degrees(np.arctan2(Y+100, np.abs(X))), *np.array(KP, float).T)-(4 if z > 0 else 0); klin = np.maximum.reduce([gleb-(3.+.17*np.clip(Z-zp, 0, 70)), np.where(ins, -3., 3.), zp-Z, Z-1216., 15-x, np.where((x < 40) & (Y > -150), -66-Y, -9.)]); klin = gf(klin.astype('f4'), 1.35)-.5
    D = wygladz_przykregowo(gmin(bez_wypustek(W['pl'+s], X, Y, Z, z), klin, 6.), X, Y, Z, z); return przytnij_przod(D, X, Y, Z, z, W).astype('f4'), ins, gleb
def licz(druk=print, strony=(('L', 1), ('P', -1))):
    S, W = pole(); X, Y, Z = np.meshgrid(*S.osie(), indexing='ij'); O = {}; LIN = {}; INF = {}
    W = {k: (v.astype('f4') if v.ndim == 3 else v) for k, v in W.items()}; org = {}
    for i, (z, n) in NARZ.items(): org[i] = np.clip(S.odl(np.logical_or.reduce([S.bryla(*wczytaj(x)) for x in n])), -60, 60).astype('f4')
    sc_all = np.minimum(W['sciana'], W['kreg'])
    def d(ob, s, v, t, i=None, bar='obszar', tr=400, **k): O[ob, s] = dict(v=v, t=t, i=i or ob, s=s, bar=bar, tr=tr, **k)
    def latka(ob, s, v, t, N, f, o=.9, okr=.12, tr=400, gl=8, **k):
        f = bez_wysp(gladkie(f, t, gl), t); a, b = przytnij(np.c_[v, N].astype(float) if False else v, t, f)
        if len(b) < 20: druk('PUSTA łatka', ob, s); return None
        a, b = bez_okruchow(a, b, okr); a = brzeg_gladki(a, b, v, N); from scipy.spatial import cKDTree; j = cKDTree(v).query(a, k=3)[1]; n = N[j].mean(1); n /= np.linalg.norm(n, axis=1)[:, None]; d(ob, s, a+n*o, b, tr=tr, n0=n, lt=k.pop('lt', 1), **k); return f
    for s, z in strony:
        D, ins, gleb = plucoD(S, W, X, Y, Z, z); np.save(T3+f'/cache/odd_kl_D{s}.npy', D); sm = s.lower(); vb = 90*z    # kierunek patrzenia na bok
        P = podzial(X, Y, Z, z); x = X*z
        for i, F in P.items(): k = int(i.split('-')[1][1:]); v, t = siec(S, np.maximum(D, F+.45)); d(i, s, v, t, bar=f'segment{k}', tr=1300, p=3, widok={6: [z*140, 8], 10: [z*150, 0], 2: [z*130, 12], 7: [z*-60, -8]}.get(k, [z*50, 6]))
        for i, L in PLATY.items():
            if i.endswith('srodkowy') and z > 0 or not i.endswith('srodkowy') and i[-1] != sm: continue
            nr = {'gorny': 1, 'srodkowy': 2, 'dolny': 3, 'srodkowy': 2}[i.split('-')[2]]; v, t = siec(S, np.maximum(D+.9, plat_pole(X, Y, Z, z, nr)+1.2), 1.9); d(i, s, v, t, bar=f'plat{nr if z < 0 else nr+3 if nr == 1 else 5}', tr=2000 if nr != 2 else 1200, p=1, widok=[z*40, 6])
        # ——— powierzchnie całego płuca
        v, t = siec(S, D, 2.2); N = normalne(v, t); q = lambda F: probka(S, F, v); dz, dk, dp, ds = q(W['sciana']), q(W['kreg']), q(W['przep']), q(W['srod']); xx, yy, zz = v.T; xx = xx*z; O['_pluco', s] = dict(v=v, t=t, N=N)
        zt_ = np.arange(1112, 1346, 6.); yt_ = np.array([(v[np.abs(zz-h) < 4][np.argmax((yy-.55*xx)[np.abs(zz-h) < 4])][1] if (np.abs(zz-h) < 4).any() else -20.) for h in zt_])
        nx = N[:, 0]*z; med = gladkie(np.minimum(ds, dk+1.5)-dz-7*nx+np.clip(yy+40, 0, 30)*.9, t, 10); baza = gladkie(dp-np.minimum(np.minimum(dz, ds), dk)+6*N[:, 2]+2, t, 10); base_ = -baza; m_ = np.maximum(-med, gladkie(np.minimum.reduce([(.1-nx)*14, (np.interp(zz, zt_, yt_)-3-yy)/2, (yy+75)/2, (42-xx)/2]), t, 14))        # > 0: podstawa / powierzchnia przyśrodkowa
        yk = -61
        latka('o-powierzchnia-zebrowa', s, v, t, N, np.minimum(-m_, -base_), tr=1100, p=2, widok=[z*80, 4]); latka('o-powierzchnia-srodpiersiowa', s, v, t, N, np.minimum(m_, -base_), tr=800, p=2, widok=[z*-90, 4]); latka('o-podstawa-pluca', s, v, t, N, base_, tr=600, p=2, widok=[z*30, -55])
        latka('o-czesc-kregowa', s, v, t, N, np.minimum(np.minimum(m_, -base_)/4, (yy-yk)/6), 1., .2, tr=350, widok=[z*-120, 4]); latka('o-czesc-srodpiersiowa-pluca', s, v, t, N, np.minimum(np.minimum(m_, -base_)/4, (yk-yy)/6), 1., tr=600, widok=[z*-70, 4])
        latka('o-szczyt-pluca', s, v, t, N, (zz-1322)/5, 1., tr=350, widok=[z*25, 20])
        c = np.array([0, -79, 1249 if z > 0 else 1251.]); he = 1-np.hypot((yy-c[1])/19, (zz-c[2])/25); hil = np.where(xx < 84, he*12, -9); fh = latka('o-wneka-pluca', s, v, t, N, hil, 1.2, tr=300, gl=5, widok=[z*-80, 4]); INF['wneka', s] = c
        for i, F in org.items():
            zi = NARZ[i][0]
            if zi and zi != z: continue
            a = q(F); g = {'o-wycisk-sercowy': 10.5, 'o-bruzda-przelyk': 13., 'o-bruzda-znp': 12.5, 'o-bruzda-tpl': 13., 'o-bruzda-tpp': 13., 'o-bruzda-zrgl': 17., 'o-bruzda-zrgp': 12.5, 'o-wglebienie-zgd': 17.}.get(i, 10.)
            f = g-a; inne = [q(org[j]) for j in org if j != i and NARZ[j][0] in (0, z)]; f = np.minimum(f, np.minimum.reduce(inne)-a+{'o-bruzda-znp': 3, 'o-bruzda-zrgl': 3, 'o-wglebienie-zgd': 9}.get(i, 1.)); f = np.minimum(f, np.where(nx < .45, 6., -6)); f = np.minimum(f, -np.maximum(fh, -8)+.5) if fh is not None and i not in ('o-wycisk-sercowy',) else f
            if i in PASY: f = np.minimum(pas(yy, zz, *PASY[i]), np.where((nx < .62) & (xx < 62), 6., -6)); f = np.minimum(f, -np.maximum(fh, -8)+.3)
            latka(i, s, v, t, N, f, 1.1, .2, tr=600 if i == 'o-wycisk-sercowy' else 260, gl=7, p=3, widok=[z*-75, 6])
        # powierzchnie międzypłatowe
        F0 = plat_pole(X, Y, Z, z, 3); v2, t2 = siec(S, np.maximum(D, F0+.45), 1.9); N2 = normalne(v2, t2); latka('o-powierzchnie-miedzyplatowe', s, v2, t2, N2, np.minimum(6-np.abs(sk(*v2.T, z))*2.5, -probka(S, D, v2)*1.5+.5), .3, tr=500, widok=[z*20, 30], sc=dict(szklo=[k for k in PLATY if 'dolny' not in k]+[f'o-s{k}-{sm}' for k in range(1, 6)]))
        # ——— linie na płucu
        LIN['sk', s] = izolinie(v, t, gladkie(sk(*v.T, z), t, 1)); 
        if z < 0: f = poz(*v.T); a = [p[sk(*p.T, z) > -.5] for p, _ in izolinie(v, t, gladkie(f, t, 1))]; LIN['poz', s] = [(p, False) for p in a if len(p) > 4]
        LIN['dolny', s] = izolinie(v, t, gladkie(base_, t, 16))
        LIN['przysr', s] = izolinie(v, t, np.where(base_ > -1, -3, m_))
        # brzeg tylny: najbardziej tylny zarys (gruby, zaokrąglony, w bruździe płucnej)
        zs = np.arange(max(1140, zz.min()+8), 1346, 5.); bt = np.array([v[np.abs(zz-h) < 4][np.argmax((yy-.55*xx)[np.abs(zz-h) < 4])] for h in zs]); bt[:, :2] = np.stack([np.convolve(np.pad(bt[:, k], 6, 'edge'), np.ones(13)/13, 'valid') for k in (0, 1)], 1); LIN['tylny', s] = [(bt, False)]
        # ——— opłucna
        d('o-oplucna-plucna', s, v+N*.6, t, bar='oplucna', tr=1400, p=3, lt=1, widok=[z*50, 6])
        zd = zdol(X, Y, z); zew = (W['przep'] > -3) | (gleb < 5)
        A = np.maximum(D-2.2, np.minimum(1.2-W['sciana'], D+1.)); RD = np.maximum.reduce([gleb-5.5-6.*np.clip((62-x)/18., 0, 1)*np.clip((Y+72)/14., 0, 1), np.where(ins, -3., 3.), (zd-Z), Z-1205., 17-x, np.where((x < 34) & (Y > -150), -74-Y, -9.)]); RD = np.maximum(domknij(RD, X, Y, Z, z, 6), zd-Z); RP = np.maximum.reduce([gleb-7., np.where(ins, -3., 3.), 1184.-Z, Z-1306., (Y+122), np.where(z > 0, xprz(Z, z)-X, X-xprz(Z, z))])
        for n, F in (('RD', RD), ('RP', RP)): INF[n, s] = F
        lA = gf(np.maximum(domknij(np.minimum(np.minimum(A, RD), RP), X, Y, Z, z, 9), zd-Z).astype('f4'), .8); vs, ts = S.pow(lA); vs, ts = bez_okruchow(vs, ts, .2); vs = wygladz(vs, ts, 2.6); Ns = normalne(vs, ts); qs = lambda F: probka(S, F, vs); O['_worek', s] = dict(v=vs, t=ts, N=Ns)
        a, b, p, r = qs(W['sciana']), qs(W['kreg']), qs(W['przep']), qs(W['srod']); xs, ys, zz2 = vs[:, 0]*z, vs[:, 1], vs[:, 2]; ns = Ns[:, 0]*z
        dol = gladkie(np.where(zz2 < 1230, np.minimum(np.minimum(a, r), b)-p-5*Ns[:, 2]+np.where((zz2 < 1190) & (Ns[:, 2] > .15), 6, 0)-np.where(Ns[:, 2] < -.2, 0, 5)*np.clip((8-a)/5, 0, 1), -8), ts, 18); deg_ = np.degrees(np.arctan2(ys+100, np.abs(xs))); c_ = (Ns[:, 0]*z*np.cos(np.radians(deg_))+Ns[:, 1]*np.sin(np.radians(deg_))); w_ = np.clip((np.interp(deg_, *np.array(KP, float).T)-6-zz2)/8., 0, 1); dol = gladkie(dol*(1-w_)+w_*(-9.*c_+1.5), ts, 8); osk = (zz2-1319)/4; kr = gladkie(np.minimum(np.minimum(np.minimum(a, r)-b, 7.), (.45-Ns[:, 1])*14), ts, 12); sr = gladkie(np.minimum(a, b+2)-r-4*ns, ts, 14); zeb = np.minimum.reduce([-dol, -osk, -np.maximum(kr, sr)])
        kw = dict(bar='oplucna', p=3, lt=0)
        latka('o-oplucna-zebrowa', s, vs, ts, Ns, zeb, .0, .06, tr=1300, gl=3, widok=[z*70, 5], **kw); latka('o-oplucna-przeponowa', s, vs, ts, Ns, np.minimum(dol, -osk), .0, .06, tr=700, gl=3, widok=[z*20, -50], **kw); latka('o-oplucna-srodpiersiowa', s, vs, ts, Ns, np.minimum.reduce([sr, sr-kr, -dol, -osk]), .0, .06, tr=700, gl=3, widok=[z*-80, 5], **kw); latka('o-osklepek-oplucnej', s, vs, ts, Ns, osk, .0, .06, tr=350, gl=2, widok=[z*30, 25], **kw)
        latka('o-oplucna-kregowa', s, vs, ts, Ns, np.minimum.reduce([kr, kr-sr, -dol, -osk]), .3, .06, tr=350, gl=3, bar='oplucna', p=3, widok=[z*-130, 5])
        latka('o-powiez-wewnatrzpiersiowa', s, vs, ts, Ns, np.minimum.reduce([-dol, -osk, -sr, (ys+88)/3]), 1.3, .06, tr=700, gl=3, bar='blona', p=4, widok=[z*70, 5]); latka('o-powiez-przeponowo-oplucnowa', s, vs, ts, Ns, np.minimum.reduce([dol, -osk, (ys+92)/3]), 1.1, .06, tr=450, gl=3, bar='blona', p=4, widok=[z*20, -50]); latka('o-blona-nadoplucnowa', s, vs, ts, Ns, np.minimum(osk-.8, (ys+80)/3), 1.4, .06, tr=250, gl=2, bar='blona', p=4, widok=[z*30, 25])
        LIN['kat-dol', s] = izolinie(vs, ts, dol); LIN['kat-sr', s] = izolinie(vs, ts, np.where(osk > 0, -4, sr))
        # jama opłucnej i zachyłki = to, czego płuco nie wypełnia
        for ob, F, tr, w, wk in (('o-zachylek-zebrowo-przeponowy', RD, 900, 1.2, [z*70, -5]), ('o-zachylek-zebrowo-srodpiersiowy-przedni', RP, 600, 1.2, [z*15, 5])):
            G = gf(np.maximum(F-1., -(D-2.6)).astype('f4'), 1.2 if 'zebrowo-sr' in ob else .6)-.2; v3, t3 = siec(S, G, 1.6, .5 if 'zebrowo-sr' in ob else .15); d(ob, s, v3, t3, bar='oplucna', tr=tr, bl=1.2, p=3, lt=1, widok=wk, sc=dict(szklo=list(k for k in PLATY)))
        G = np.maximum(np.maximum(np.minimum(RD, RP)-.8, -(D-2.6)), D-34.); v3, t3 = siec(S, gf(G.astype('f4'), .8), 1.6, .1); d('o-przestrzenie-dopelniajace', s, v3, t3, bar='obszar', tr=800, bl=1.4, p=3, lt=1, widok=[z*60, 0])
        d('o-jama-oplucnej', s, vs-Ns*.4, ts, bar='jama', tr=1000, bl=1., p=3, lt=1, widok=[z*50, 0])
        f = np.minimum.reduce([6-np.abs(sr-0), 5-np.abs(dol+2), (sr > -8)*12.-6]); ps_ = gladkie(np.minimum.reduce([a-r-2, b-r+9, xs-8.]), ts, 8); latka('o-zachylek-przeponowo-srodpiersiowy', s, vs, ts, Ns, np.minimum.reduce([5.5-np.abs(dol)*.8, ps_, (1216-zz2)/3]), .8, .2, tr=420, gl=4, bar='oplucna', p=3, widok=[z*-60, -25])
        f = np.minimum.reduce([5.5-np.abs(kr-sr)*.9, kr+6, sr+6, -dol, (1300 if z < 0 else 1290)-zz2, zz2-1120]); latka('o-zachylek-zebrowo-srodpiersiowy-tylny', s, vs, ts, Ns, f, .8, .15, tr=300, gl=4, bar='oplucna', p=3, widok=[z*-140, 5])
        druk(s, 'gotowe')
    return S, W, X, Y, Z, O, LIN, INF, org
def _jedna(a):
    r = licz(print, (a,)); return r[5], r[6]
PIK = T3+'/cache/odd_kl_opl.pkl'
def wszystko(od_nowa=False):
    """(bryły, linie) obu stron; z pamięci podręcznej, jeśli nowsza od źródeł"""
    import pickle; zr = [os.path.join(os.path.dirname(os.path.abspath(__file__)), f) for f in ('kl_pole.py', 'kl_pluca.py', 'kl_oplucna.py')]
    if not od_nowa and os.path.exists(PIK) and os.path.getmtime(PIK) > max(map(os.path.getmtime, zr)): return pickle.load(open(PIK, 'rb'))
    from multiprocessing import Pool; pole()
    with Pool(2) as p: A = p.map(_jedna, [('L', 1), ('P', -1)])
    O = {**A[0][0], **A[1][0]}; L = {**A[0][1], **A[1][1]}; pickle.dump((O, L), open(PIK+'.tmp', 'wb')); os.replace(PIK+'.tmp', PIK); return O, L
if __name__ == '__main__':
    import time; t0 = time.time(); O, LIN = wszystko('--od-nowa' in sys.argv); print(round(time.time()-t0), 's', len(O))
