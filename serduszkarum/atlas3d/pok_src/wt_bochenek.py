"""Region „watroba”: struktury z Bochenka, których zwykle nie ma w atlasach (węzły z pok_src/watroba_bo.py). licz_bo(W1, W2, W3) → (B, E, LIN, PK)"""
from wt_trzustka import *
def licz_bo(W1, W2, W3, druk=print):
    B, E, LIN, PK = {}, [], [], []; INF = W1[3]; v, t, N, D, low = INF['v'], INF['t'], INF['N'], INF['D'], INF['low']; x, y, z = v.T; KT = cKDTree(v); rng = np.random.default_rng(17)
    def latka(i, f, vtn=(v, t, N), bar='obszar', o=.8, tr=300, n=4, okr=.1, off=None, gest=None, **k):
        V, T_, N_ = vtn; f = gladkie(f, T_, n); a, b = przytnij(V, T_, f)
        if len(b) < 8: druk('PUSTA', i); return
        a, b = bez_okruchow(a, b, okr)
        if gest: a, b, _ = zagesc(a, b, gest)
        j = cKDTree(V).query(a, k=4)[1]; nn = N_[j].mean(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; h = o if off is None else off(a); B[i] = dict(v=a+nn*(h[:, None] if np.ndim(h) else h), t=b, i=i, bar=bar, tr=tr, **{'p': 3, 'lt': 1, **k})
    # bruzdy przeponowe i żebrowe: wyżłobione w bryle wątroby (wt_watroba.py); łatka leży na dnie rowka
    for i, wd in (('p-w-bruzdy-przeponowe', [-22, 14]), ('p-w-bruzdy-zebrowe', [-62, 6])):
        f = np.full(len(v), -9.)
        for P, w_ in INF['ro'][i]: d, j = cKDTree(P).query(v); f = np.maximum(f, w_[j]*.95-d)
        latka(i, f, o=.75, gest=1.3, okr=.02, n=2, tr=460, bl=.12, widok=wd)
    # pole wątrobowe: część powierzchni górnej między łukami żebrowymi, przeważnie płat lewy
    latka('p-w-pole-watrobowe', np.minimum.reduce([-low*14, (-172-y)*1.0, 1133-.95*np.maximum(x-14, 0)**1.0*.9-.9*np.maximum(-2-x, 0)-z, (x+17)*.8-np.maximum(z-1110, 0)*.3]), tr=420, n=30, widok=[4, 6])
    bok = np.minimum.reduce([-low*14, (-66-x)*1.0, (-N[:, 0]-.42)*40, y+178, -52-y]); 
    for i, a, b, bb in (('p-w-odcinek-plucny', 1118, 1300, 'plat5'), ('p-w-odcinek-oplucnowy', 1061, 1118, 'plat4'), ('p-w-odcinek-przeponowy', 1000, 1061, 'plat2')): latka(i, np.minimum.reduce([bok, z-a, b-z]), bar=bb, tr=300, n=2, widok=[-84, 4])
    # ——— więzadło żyły głównej: płytka za żyłą, od brzegu do brzegu dołu
    zg = next(np.array(c_['os'], float).reshape(-1, 3)/20 for c_ in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c_['i'] == 'z-glowna-dolna'); zz = np.linspace(1104, 1176, 16); o = np.argsort(zg[:, 2]); os_g = np.stack([np.interp(zz, zg[o, 2], zg[o, c_]) for c_ in range(2)], 1); U = []
    for q, z_ in zip(os_g, zz):      # od lewego do prawego brzegu dołu, tuż za żyłą
        pas = np.where((np.abs(z-z_) < 2.6) & (np.hypot(x-q[0], y-q[1]) < 34) & (y > q[1]-9))[0]; A_ = v[pas]; lb = A_[A_[:, 0] > q[0]]; pb = A_[A_[:, 0] <= q[0]]; f = lambda B_, zn: B_[np.argmax(B_[:, 1]-.55*zn*(B_[:, 0]-q[0]))][:2] if len(B_) else q+np.array([zn*14, 6.]); a_, b_ = f(lb, 1), f(pb, -1); U.append((a_, b_, q))
    Aa, Bb = (np.stack([gf1(np.array([u_[k_] for u_ in U])[:, c_], 2.2, mode='nearest') for c_ in range(2)], 1) for k_ in (0, 1)); t_ = np.linspace(0, 1, 15); W_ = []
    for a_, b_, q, z_ in zip(Aa, Bb, os_g, zz):
        P = a_*(1-t_)[:, None]+b_*t_[:, None]; P[:, 1] += np.sin(np.pi*t_)**.8*np.maximum(q[1]+14.4-P[:, 1].mean(), 1.); dd = P-q; l_ = np.linalg.norm(dd, axis=1); P = q+dd*(np.maximum(l_, 14.2)/l_)[:, None]; W_.append(np.c_[P, np.full(15, z_)+1.2*np.sin(t_*5+z_)])
    U = np.array(W_); srO = np.c_[os_g, zz][:, None]; K_ = U-srO; K_ /= np.linalg.norm(K_, axis=2)[..., None]; B['p-w-wiezadlo-zyly-glownej'] = dict(zip('vt', plyta(U+K_*.45, U-K_*.45)), i='p-w-wiezadlo-zyly-glownej', bar='blona', tr=480, p=3, lt=1, widok=[166, 6])
    def rura(i, P, r, krok=1.8, kol=None, bar='zolc', **k): Q = krzywa(P, krok) if len(P) > 2 else np.array(P, float); E.append(dict(i=i, P=Q, r=np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)), od=False, **({'kol': kol} if kol else {'bar': bar}), **{'p': 4, 'lt': 1, **k}))
    q = np.concatenate([[1046], np.linspace(1060, 1190, 28)]); B['zyla-glowna-tlo'] = dict(zip('vt', rurka(np.c_[np.interp(q, zg[o, 2], zg[o, 0]), np.interp(q, zg[o, 2], zg[o, 1]), q], np.full(len(q), 12.9), 26)), i='p-w-wiezadlo-zyly-glownej', bar='segment7', tr=420, bl=.2, p=3, lt=1); zl = next(np.array(c_['os'], float).reshape(-1, 3)/20 for c_ in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c_['i'] == 'z-watrobowe' and c_.get('cz') == 3); zl = zl[dl(zl) < 30]; B['zyla-watrobowa-lewa'] = dict(zip('vt', rurka(krzywa(zl, 2.), np.full(len(krzywa(zl, 2.)), 4.9), 16)), i='p-w-wiezadlo-zyly-glownej', bar='segment7', tr=160, p=3, lt=1)
    # ——— naczynia zbaczające w przyczepku i więzadle trójkątnym lewym
    A = W1[0]['p-w-przyczepek']['v']; sr = A.mean(0); os_ = np.linalg.svd(A-sr)[2]; k1 = os_[0]*np.sign(os_[0][0] or 1); k2 = os_[1]; e0 = sr-k1*9
    for s_ in (-1, 0, 1): p = e0+k2*s_*4; q = sr+k1*2+k2*s_*2.2; rura('p-w-naczynia-zbaczajace', [p, (p+q)/2+k2*.8*np.sin(s_*2+1), q], [.6, .5, .35], krok=1.4, widok=[56, 14]); rura('p-w-naczynia-zbaczajace', [q-k1*3, q+k1*.5+k2*(1.8 if s_ >= 0 else -1.8), q+k1*4+k2*(2.6 if s_ >= 0 else -2.6)], [.4, .32, .22], krok=1.2, widok=[56, 14]); rura('p-w-naczynia-zbaczajace', [q, q+k1*3-k2*.6, q+k1*5.4-k2*.9*(s_ or 1)], [.35, .28, .2], krok=1.2, widok=[56, 14])
    # ——— żyły wrotne dodatkowe
    def drz(i, P, r, galaz=(), **k):      # żyła od korzonków do ujścia w wątrobie: pień i korzonki
        rura(i, P, r, kol='z', **k); [rura(i, q_, [r[0]*.8, r[0]*.45], kol='z', krok=1.4, **k) for q_ in galaz]
    vz, tz = siatka('Stomach'); kz = cKDTree(vz); Nz = normalne(vz, tz); A3 = lambda *q_: np.array(q_, float); cele = [(10, -128, 1130), (7, -137, 1123), (3, -144, 1117), (-6, -147.5, 1112), (-17, -148, 1108)]
    for n, (c_, m) in enumerate(zip(cele, [(20, -118, 1116), (20, -128, 1105), (18, -139, 1094), (13, -147, 1086), (3, -152, 1080)])):
        j = kz.query(m)[1]; p = vz[j].astype(float)+Nz[j]*.6; c_ = A3(*c_); d = c_-p; bok_ = np.cross(d, [0, 1, 0.]); bok_ /= np.linalg.norm(bok_); T_ = p+d*.12; w_ = [T_, p+d*.35+bok_*2.4*np.sin(n*2+1), p+d*.6-bok_*2.2*np.cos(n), p+d*.85+bok_*1.2, c_+d/np.linalg.norm(d)*7]; k_ = []
        for s_ in (-1, 0, 1): q_ = p+A3(3.4*s_, -2.4+abs(s_)*2, 5*s_*(1 if n < 3 else .2)); jj = kz.query(q_)[1]; k_.append([T_, (T_+vz[jj])/2+Nz[jj]*1.2, vz[jj]+Nz[jj]*.7, vz[kz.query(vz[jj]+A3(4., -1.5+3*s_, 2.*s_))[1]]+Nz[jj]*.6])
        drz('p-w-zz-zoladkowo-watrobowe', w_, [.95, 1., 1.05, 1., .7], k_, widok=[22, -16])
    # przeponowe: korzonki na przeponie zbierają się i wchodzą w powierzchnię tylną oraz wzdłuż więzadła sierpowatego
    m = np.where((y > -86) & (z > 1100) & (z < 1164) & (low < .2) & (x < -32) & (x > -100) & (N[:, 1] > .45))[0]; w = []
    for j in rng.permutation(m):
        if all(np.linalg.norm(v[j]-v[a]) > 20 for a in w): w.append(j)
        if len(w) > 7: break
    for n, j in enumerate(w):
        n_ = N[j]; b_ = np.cross(n_, [0, 0, 1.]); b_ /= np.linalg.norm(b_); g_ = np.cross(b_, n_); ob_ = rng.uniform(-1.1, 1.1)+(np.pi if n % 3 == 2 else 0); b_, g_ = np.cos(ob_)*b_+np.sin(ob_)*g_, np.cos(ob_)*g_-np.sin(ob_)*b_; p0 = v[j]+n_*4.2; gal = []
        for s_ in (-1, 0, 1):
            e_ = [v[KT.query(v[j]+(b_*s_*(4.5+q_*.5)+g_*(q_+1.5*np.sin(n+s_)))*1.0)[1]] for q_ in (4, 8.5, 12+4*rng.random())]; e_ = [q_+N[KT.query(q_)[1]]*3.4 for q_ in e_]; gal.append([p0]+e_)
        drz('p-w-zz-przeponowe', [p0, v[j]+n_*1.5, v[j]-n_*4, v[j]-n_*11+b_*2.5], [1., 1.05, 1., .5], gal, widok=[-168, 16])
    SC_ = W1[0]['p-w-wiezadlo-sierpowate']['v']
    for n, (yy, zt, zk) in enumerate([(-150, 1186, 1176), (-176, 1177, 1164), (-196, 1156, 1143), (-206, 1128, 1118)]):
        g0 = SC_[np.argmin(np.abs(SC_[:, 1]-yy)*1.+np.abs(SC_[:, 2]-zt-4))].copy(); q = v[KT.query([0, yy+6, zk])[1]]; d = q-g0; l_ = np.linalg.norm(d); drz('p-w-zz-przeponowe', [g0+A3(.9, 0, 0), g0+d*.5+A3(1.1, 1.2*(-1)**n, 0), q+A3(.6, 0, 0), q+d/max(l_, 1)*8+A3((-1)**n*3, 0, 0)], [.7, .85, .8, .45], [[g0+A3(.9, 0, 0), g0-d/max(l_, 1)*2+A3(1, s_*3, s_*1.5)] for s_ in (-1, 1)], widok=[-168, 16])
    # pęcherzykowe głębokie: z powierzchni górnej wprost do dołu, z dolnej jednym–dwoma pniami na lewy brzeg
    P_ = W2[0]['p-pecherzyk-zolciowy']; vp, tp = P_['v'], P_['t']; Np = normalne(vp, tp); kp = cKDTree(vp); dw = probka(S, D, vp); m = np.where((dw < 2.6) & (Np[:, 2] > .55))[0]; w = []
    for j in rng.permutation(m):
        if all(np.linalg.norm(vp[j]-vp[a]) > 9.5 for a in w): w.append(j)
        if len(w) > 7: break
    na_p = lambda q_: (lambda j_: vp[j_]+Np[j_]*.55)(kp.query(q_)[1])
    for n, j in enumerate(w): n_ = Np[j]; b_ = np.array([np.sin(n*1.7), np.cos(n*1.7), 0]); drz('p-w-zz-pecherzykowe', [vp[j]+n_*.3, vp[j]+n_*5+b_*1.4, vp[j]+n_*11+b_*4], [.85, .85, .45], [[vp[j]+n_*.3, na_p(vp[j]+b_*3), na_p(vp[j]+b_*7+[1, 0, 0])]], widok=[34, 4])
    Pp, _ = pecherzyk(); Qp = krzywa(Pp[1:7], 1.); lq = dl(Qp)
    for sP, wej in ((.30, .34), (.72, .74)):      # dwa pnie: korzonki z dolnej, wolnej powierzchni
        c_ = Qp[np.argmin(np.abs(lq-lq[-1]*sP))]; e_ = Qp[np.argmin(np.abs(lq-lq[-1]*wej))]; luk = lambda f_, c0, R_=30: na_p(c0+R_*np.array([np.sin(np.radians(f_)), 0, np.cos(np.radians(f_))])*.9); T_ = np.array([luk(f_, e_) for f_ in (118, 100, 84, 70, 58)]); k_ = T_[-1]; pn = np.vstack([T_, k_+A3(2., .5, 5.), k_+A3(1., 1.5, 12.)]); gal = [[luk(f_, c0) for f_ in np.linspace(118, fk, 5)] for c0, fk in ((e_+A3(0, -11, -4), 196), (e_, 206), (e_+A3(0, 9, 4), 190))]; gal = [[T_[0]]+g_[1:] for g_ in gal]; drz('p-w-zz-pecherzykowe', pn, [1., 1.05, 1.1, 1.1, 1.05, .9, .5], gal, widok=[34, 4])
    zb = next(np.array(c_['os'], float).reshape(-1, 3)/20 for c_ in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c_['i'] == 'z-przypepkowe' and c_.get('cz') == 1); zb = zb[::-1] if zb[0, 2] > zb[-1, 2] else zb; rura('p-w-zyla-burowa', np.vstack([zb[(zb[:, 2] > 1006) & (zb[:, 2] < 1120)][::3], [(9.2, -174, 1123.5)], [(12, -167, 1131)], [(7, -157, 1137)], [(1, -151, 1133)]]), [1.0, 1.2, 1.4, 1.9], kol='z', krok=2.6, widok=[30, -8])
    # ——— pęcherzyk: kąt wątrobno-pęcherzykowy, wypuklenie szyjki, punkt na ścianie brzucha
    vor = (vp, tp, Np); latka('p-pz-wypuklenie', 6.6-np.linalg.norm(vp-[-49.6, -138.6, 1079.6], axis=1), vor, tr=160, n=2, o=.5, widok=[-86, 4]); up = (vp[:, 1] < -176) & (np.abs(dw-1.9) < 1.0) & (Np[:, 2] > 0); L = []
    for a in np.arange(-66, -39, 2.): m = np.where(up & (np.abs(vp[:, 0]-a) < 1.3))[0]; L.append(vp[m[np.argmin(vp[m, 1])]]+[0, -.6, .9]) if len(m) else None
    if len(L) > 4: L = np.stack([gf1(np.array(L)[:, c_], 1.4, mode='nearest') for c_ in range(3)], 1); LIN.append(dict(i='p-pz-kat', P=krzywa(L, 1.6), r=.8, l=1, p=3, widok=[-20, -4]))
    else: druk('kąt: za mało punktów', len(L))
    sk = Pow('Skin', lekko=60000); przod = lambda X_, Z_: next((p for p in sorted(sk.promien((X_, -150, Z_), (0, -1, 0)).tolist(), key=lambda p: p[1])), None)
    for i, X_, Z_, r, wd in (('p-pz-punkt', -50, 1045, 9, [0, 1]), ('p-t-punkt-desjardinsa', -28, 1021, 9, [0, 1])): p = przod(X_, Z_); PK.append(dict(i=i, x=[p[0], p[1]-1.5, p[2]], n=[0, -1, 0], r=r, p=3, lt=1, widok=wd)); druk(i, np.round(p))
    ptr = [(-92, 1176), (-60, 1186), (-10, 1180), (40, 1174), (80, 1163), (50, 1126), (0, 1088), (-50, 1056), (-92, 1036), (-103, 1070), (-106, 1125), (-92, 1176)]; Q = np.array([przod(a, b) for a, b in krzywa(np.c_[np.array(ptr, float), np.zeros(len(ptr))], 6.)[:, :2]]); Q = np.stack([gf1(Q[:, c_], 1.2, mode='wrap') for c_ in range(3)], 1); Q[-1] = Q[0]; LIN.append(dict(i='p-w-rzut-trojkat', P=Q+[0, -2, 0], r=1.3, l=1, p=3, widok=[-6, 4]))
    # ——— otwarty odcinek przewodu żółciowego wspólnego: fałdy podłużne i gruczoły
    P0, r0 = W2[1][0]['P'], W2[1][0]['r']; a, b = tnij(P0, r0, .46, .70); a = rowno(a, .8); q = np.full(len(a), 2.5); T_ = np.gradient(a, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; k = np.array([-.35, -.93, .1]); E1 = k-T_*(T_@k)[:, None]; E1 /= np.linalg.norm(E1, axis=1)[:, None]; E2 = np.cross(T_, E1); f = np.linspace(-1.9, 1.9, 17)+np.pi; pz_ = lambda R_, f_: a[:, None]+R_*(np.cos(f_)[None, :, None]*E1[:, None]+np.sin(f_)[None, :, None]*E2[:, None]); B['rynienka-wspolnego'] = dict(zip('vt', plyta(pz_(2.95, f), pz_(2.45, f))), i=None, bar='zolc', tr=380, bl=.06, tlo=1); K = []
    for n, g_ in enumerate(np.linspace(-1.6, 1.6, 9)+np.pi): fa = g_+.07*np.sin(np.arange(len(a))*.35+n*2); P1 = a+2.28*(np.cos(fa)[:, None]*E1+np.sin(fa)[:, None]*E2); s0, s1 = (n*2) % 5, len(P1)-(n*3) % 6; w_ = np.sin(np.linspace(.15, np.pi-.15, s1-s0))**.4; K.append(rurka(P1[s0:s1:2], (.36*w_)[::2], 6))
    B['p-z-faldy-podluzne'] = dict(zip('vt', lacz(K)), i='p-z-faldy-podluzne', bar='sluzowka', tr=760, bl=.05, p=2, lt=1, widok=[-20, 4]); K = []
    for n in range(15): j = 2+int(rng.integers(len(a)-4)); g_ = np.pi+rng.uniform(-1.85, 1.85); d = np.cos(g_)*E1[j]+np.sin(g_)*E2[j]; K += [elipsoida(a[j]+d*(3.12+.12*rng.random()), (.46, .46, .5), d, 1), rurka(np.array([a[j]+d*3.0, a[j]+d*2.36]), np.array([.2, .14]), 5)]
    B['p-z-gruczoly'] = dict(zip('vt', lacz(K)), i='p-z-gruczoly', bar='gruczol', tr=1000, bl=.03, p=2, lt=1, widok=[-20, 4])
    # ——— blaszka Treitza: płat tkanki łącznej tuż za trzustką
    Pt = W3[0]['p-trzustka']; vt, tt = Pt['v'], Pt['t']; Nt = normalne(vt, tt); fb = gladkie(Nt[:, 1]+.25*np.clip((vt[:, 0]+10)/50, -1, 1), tt, 25); latka('p-t-blaszka-treitza', fb-.05, (vt, tt, np.stack([gladkie(Nt[:, c_], tt, 25) for c_ in range(3)], 1)), bar='blona', o=2.4, tr=440, n=6, okr=.2, widok=[176, 6]); 
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time; t0 = time.time(); W = [pickle.load(open(T3+f'/cache/pok_wt_{n}.pkl', 'rb')) for n in (1, 2, 3)]; X_ = licz_bo(*W); pickle.dump(X_, open(T3+'/cache/pok_wt_4.pkl', 'wb')); print(round(time.time()-t0), 's', len(X_[1]), 'rur'); [print('  ', k, len(o['t'])) for k, o in X_[0].items()]
