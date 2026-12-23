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
    def na_pow(P, krok=1.5):
        P = krzywa(P, krok); 
        for _ in range(3): P = v[KT.query(P, k=5)[1]].mean(1); P = np.stack([gf1(P[:, c], 1.5, mode='nearest') for c in range(3)], 1)
        return P
    def rowki(i, L, w, gl, **k):      # rowek: łatka z podniesionymi brzegami i dnem przy powierzchni
        K = [cKDTree(na_pow(P)) for P in L]; d = np.min([q.query(v)[0] for q in K], 0); od = lambda a: .25+gl*np.clip(np.min([q.query(a)[0] for q in K], 0)/w, 0, 1)**2; latka(i, w-d, off=od, gest=1.3, okr=.02, n=1, **k)
    rowki('p-w-bruzdy-przeponowe', [[(-34, -186, 1158), (-33, -194, 1138), (-34, -198, 1112)], [(-50, -178, 1166), (-51, -190, 1144), (-52, -196, 1112)], [(-67, -168, 1168), (-70, -181, 1144), (-71, -185, 1110)]], 4.2, 1.5, tr=520, bl=.12, widok=[-22, 14])
    rowki('p-w-bruzdy-zebrowe', [[(-104, -100, 1128), (-101, -132, 1112), (-90, -160, 1094), (-76, -178, 1082)], [(-103, -92, 1100), (-101, -125, 1084), (-92, -150, 1068), (-82, -168, 1056)], [(-103, -112, 1150), (-96, -142, 1140), (-84, -164, 1126)]], 3.6, 1.1, tr=520, bl=.12, widok=[-62, 6])
    rowki('p-w-szczeliny-boczne', [[(-77, -178, 1060), (-76, -172, 1060), (-74, -160, 1064), (-70, -146, 1068)], [(-77, -178, 1060), (-79, -178, 1072), (-80, -176, 1084)], [(36, -192, 1094), (37, -184, 1108), (38, -174, 1122)], [(36, -194, 1092), (37, -198, 1106), (38, -197, 1118)]], 3.6, 1.6, tr=420, bl=.12, widok=[-8, -34])
    latka('p-w-pole-watrobowe', np.minimum.reduce([-low*14, (1127-z), (-178-y)*1.0, (1134-z)*.95-np.abs(x-2)+4]), tr=360, widok=[2, 6])
    bok = np.minimum.reduce([-low*14, (-66-x)*1.0, (-N[:, 0]-.42)*40, y+178, -52-y]); 
    for i, a, b, bb in (('p-w-odcinek-plucny', 1118, 1300, 'plat5'), ('p-w-odcinek-oplucnowy', 1061, 1118, 'plat4'), ('p-w-odcinek-przeponowy', 1000, 1061, 'plat2')): latka(i, np.minimum.reduce([bok, z-a, b-z]), bar=bb, tr=300, n=2, widok=[-84, 4])
    # ——— więzadło żyły głównej: płytka za żyłą, od brzegu do brzegu dołu
    c = np.array([[-15.5, -113.5], [-15.5, -115]]); zz = np.linspace(1101, 1181, 14); fi = np.radians(np.linspace(8, 172, 13)); U = np.stack([np.c_[np.full(13, -15.5)+14.2*np.cos(fi), -113.5-(q-1140)*.02+13.4*np.sin(fi)**.8, np.full(13, q)+1.5*np.sin(fi*3+q)] for q in zz]); V_ = U-np.stack([np.c_[np.cos(fi), np.sin(fi), 0*fi] for q in zz])*.9; B['p-w-wiezadlo-zyly-glownej'] = dict(zip('vt', plyta(U, V_)), i='p-w-wiezadlo-zyly-glownej', bar='blona', tr=None, p=3, lt=1, widok=[176, 8])
    def rura(i, P, r, krok=1.8, kol=None, bar='zolc', **k): Q = krzywa(P, krok) if len(P) > 2 else np.array(P, float); E.append(dict(i=i, P=Q, r=np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)), od=False, **({'kol': kol} if kol else {'bar': bar}), **{'p': 4, 'lt': 1, **k}))
    # ——— naczynia zbaczające w przyczepku i więzadle trójkątnym lewym
    A = W1[0]['p-w-przyczepek']['v']; sr = A.mean(0); os_ = np.linalg.svd(A-sr)[2]; k1 = os_[0]*np.sign(os_[0][0] or 1); k2 = os_[1]; e0 = sr-k1*9
    for s_ in (-1, 0, 1): p = e0+k2*s_*4; q = sr+k1*2+k2*s_*2.2; rura('p-w-naczynia-zbaczajace', [p, (p+q)/2+k2*.8*np.sin(s_*2+1), q], [.6, .5, .35], krok=1.4, widok=[56, 14]); rura('p-w-naczynia-zbaczajace', [q-k1*3, q+k1*.5+k2*(1.8 if s_ >= 0 else -1.8), q+k1*4+k2*(2.6 if s_ >= 0 else -2.6)], [.4, .32, .22], krok=1.2, widok=[56, 14]); rura('p-w-naczynia-zbaczajace', [q, q+k1*3-k2*.6, q+k1*5.4-k2*.9*(s_ or 1)], [.35, .28, .2], krok=1.2, widok=[56, 14])
    # ——— żyły wrotne dodatkowe
    vz, _ = siatka('Stomach'); kz = cKDTree(vz); cele = [(9, -128, 1128), (7, -136, 1121), (3, -143, 1113), (-5, -147, 1106), (-16, -149, 1101)]
    for n, (c_, m) in enumerate(zip(cele, [(20, -118, 1112), (19, -128, 1103), (17, -139, 1093), (12, -147, 1085), (2, -152, 1080)])): p = vz[kz.query(m)[1]]; c_ = np.array(c_, float); d = c_-p; rura('p-w-zz-zoladkowo-watrobowe', [p, p+d*.35+[1.2*np.sin(n), -1.5, .8], p+d*.72+[-1., .6*np.cos(n), .5], c_+d/np.linalg.norm(d)*4], [.75, .7, .6, .45], kol='z', widok=[34, -8])
    m = np.where((y > -80) & (z > 1100) & (z < 1160) & (low < 0) & (x < -34) & (x > -98))[0]; w = []
    for j in rng.permutation(m):
        if all(np.linalg.norm(v[j]-v[a]) > 17 for a in w): w.append(j)
        if len(w) > 7: break
    for n, j in enumerate(w): n_ = N[j]; b_ = np.cross(n_, [0, 0, 1.]); rura('p-w-zz-przeponowe', [v[j]+n_*11+b_*3*np.sin(n), v[j]+n_*4-b_*1.2, v[j]-n_*3, v[j]-n_*10+b_*3*np.cos(n*2)], [.7, .65, .55, .35], kol='z', widok=[-160, 14])
    for n, p in enumerate([(0, -160, 1186), (0, -186, 1172), (-1, -205, 1140)]): p = np.array(p, float); q = v[KT.query(p)[1]]; d = q-p; rura('p-w-zz-przeponowe', [p, p+d*.6+[.6, 0, 0], q+d/max(np.linalg.norm(d), 1)*7+[(-1)**n*3, 0, 0]], [.65, .55, .35], kol='z', widok=[-160, 14])
    P_ = W2[0]['p-pecherzyk-zolciowy']; vp, tp = P_['v'], P_['t']; Np = normalne(vp, tp); dw = probka(S, D, vp); m = np.where((dw < 2.6) & (Np[:, 2] > .55))[0]; w = []
    for j in rng.permutation(m):
        if all(np.linalg.norm(vp[j]-vp[a]) > 8.5 for a in w): w.append(j)
        if len(w) > 9: break
    for n, j in enumerate(w): n_ = Np[j]; b_ = np.array([np.sin(n*1.7), np.cos(n*1.7), 0]); rura('p-w-zz-pecherzykowe', [vp[j]-n_*.3-b_*4, vp[j]+n_*.6, vp[j]+n_*5+b_*1.4, vp[j]+n_*11+b_*4], [.45, .7, .6, .35], kol='z', widok=[-66, 12])
    zb = next(np.array(c_['os'], float).reshape(-1, 3)/20 for c_ in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c_['i'] == 'z-przypepkowe' and c_.get('cz') == 1); zb = zb[::-1] if zb[0, 2] > zb[-1, 2] else zb; rura('p-w-zyla-burowa', np.vstack([zb[(zb[:, 2] > 1006) & (zb[:, 2] < 1120)][::3], [(9.2, -174, 1123.5)], [(12, -167, 1131)], [(7, -157, 1137)], [(1, -151, 1133)]]), [1.0, 1.2, 1.4, 1.9], kol='z', krok=2.6, widok=[30, -8])
    # ——— pęcherzyk: kąt wątrobno-pęcherzykowy, wypuklenie szyjki, punkt na ścianie brzucha
    vor = (vp, tp, Np); latka('p-pz-wypuklenie', 6.6-np.linalg.norm(vp-[-49.6, -138.6, 1079.6], axis=1), vor, tr=160, n=2, o=.5, widok=[-86, 4]); up = (vp[:, 1] < -176) & (np.abs(dw-1.9) < 1.0) & (Np[:, 2] > 0); L = []
    for a in np.arange(-66, -39, 2.): m = np.where(up & (np.abs(vp[:, 0]-a) < 1.3))[0]; L.append(vp[m[np.argmin(vp[m, 1])]]+[0, -.6, .9]) if len(m) else None
    if len(L) > 4: L = np.stack([gf1(np.array(L)[:, c_], 1.4, mode='nearest') for c_ in range(3)], 1); LIN.append(dict(i='p-pz-kat', P=krzywa(L, 1.6), r=.8, l=1, p=3, widok=[-20, -4]))
    else: druk('kąt: za mało punktów', len(L))
    sk = Pow('Skin', lekko=60000); przod = lambda X_, Z_: next((p for p in sorted(sk.promien((X_, -150, Z_), (0, -1, 0)).tolist(), key=lambda p: p[1])), None)
    for i, X_, Z_, r, wd in (('p-pz-punkt', -47, 1043, 8, [-10, 2]), ('p-t-punkt-desjardinsa', -27, 1019, 8, [-6, 2])): p = przod(X_, Z_); PK.append(dict(i=i, x=[p[0], p[1]-1.5, p[2]], n=[0, -1, 0], r=r, p=3, lt=1, widok=wd)); druk(i, np.round(p))
    ptr = [(-92, 1176), (-60, 1186), (-10, 1180), (40, 1174), (80, 1163), (50, 1126), (0, 1088), (-50, 1056), (-92, 1036), (-103, 1070), (-106, 1125), (-92, 1176)]; Q = np.array([przod(a, b) for a, b in krzywa(np.c_[np.array(ptr, float), np.zeros(len(ptr))], 6.)[:, :2]]); Q = np.stack([gf1(Q[:, c_], 1.2, mode='wrap') for c_ in range(3)], 1); Q[-1] = Q[0]; LIN.append(dict(i='p-w-rzut-trojkat', P=Q+[0, -2, 0], r=1.3, l=1, p=3, widok=[-6, 4]))
    # ——— głębokie przewody błony śluzowej pęcherzyka: na krawędzi przekroju
    M = W2[0]['p-pz-sluzowka']; Vm, Tm = M['v'], M['t']; Pp, rp = pecherzyk(); Qp = krzywa(Pp, .8); ax = Pp[5]-Pp[1]; ns = np.cross(ax, [0, 0, 1.]); ns /= np.linalg.norm(ns); ns = ns if ns[0] > 0 else -ns; K = []; lq = dl(Qp)
    for n, s_ in enumerate(np.linspace(12, lq[-1]*.72, 9)):
        c_ = Qp[np.argmin(np.abs(lq-s_))]; T_ = Qp[min(np.argmin(np.abs(lq-s_))+3, len(Qp)-1)]-c_; T_ /= np.linalg.norm(T_); u = np.cross(ns, T_)*(1 if n % 2 else -1); m = np.where((np.abs((vp-c_)@T_) < 1.5) & ((vp-c_)@u > 0) & (np.abs((vp-c_)@ns) < 2.5))[0]
        if not len(m): continue
        R_ = np.median(np.linalg.norm(vp[m]-c_, axis=1)); p = lambda d: c_+u*(R_-d)+ns*-.05; K += [rurka(np.array([p(3.4), p(2.4), p(1.4)+T_*.5, p(.95)+T_*1.1]), np.array([.62, .42, .4, .5]), 9), elipsoida(p(.95)+T_*1.2, (.62, .62, .5), ns, 1)]
    B['p-pz-przewody-sluzowki'] = dict(zip('vt', lacz(K)), i='p-pz-przewody-sluzowki', bar='zolc', tr=520, bl=.05, p=2, lt=1, model='pech', widok=[-78, 6])
    # ——— otwarty odcinek przewodu żółciowego wspólnego: fałdy podłużne i gruczoły
    P0, r0 = W2[1][0]['P'], W2[1][0]['r']; a, b = tnij(P0, r0, .46, .70); a = rowno(a, .8); q = np.full(len(a), 2.5); T_ = np.gradient(a, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; k = np.array([-.35, -.93, .1]); E1 = k-T_*(T_@k)[:, None]; E1 /= np.linalg.norm(E1, axis=1)[:, None]; E2 = np.cross(T_, E1); f = np.linspace(-1.9, 1.9, 17)+np.pi; pz_ = lambda R_, f_: a[:, None]+R_*(np.cos(f_)[None, :, None]*E1[:, None]+np.sin(f_)[None, :, None]*E2[:, None]); B['rynienka-wspolnego'] = dict(zip('vt', plyta(pz_(2.95, f), pz_(2.45, f))), i=None, bar='zolc', tr=380, bl=.06, tlo=1); K = []
    for n, g_ in enumerate(np.linspace(-1.6, 1.6, 9)+np.pi): fa = g_+.07*np.sin(np.arange(len(a))*.35+n*2); P1 = a+2.28*(np.cos(fa)[:, None]*E1+np.sin(fa)[:, None]*E2); s0, s1 = (n*2) % 5, len(P1)-(n*3) % 6; w_ = np.sin(np.linspace(.15, np.pi-.15, s1-s0))**.4; K.append(rurka(P1[s0:s1:2], (.36*w_)[::2], 6))
    B['p-z-faldy-podluzne'] = dict(zip('vt', lacz(K)), i='p-z-faldy-podluzne', bar='sluzowka', tr=760, bl=.05, p=2, lt=1, widok=[-20, 4]); K = []
    for n in range(26): j = 2+int(rng.integers(len(a)-4)); g_ = np.pi+rng.uniform(-1.85, 1.85); d = np.cos(g_)*E1[j]+np.sin(g_)*E2[j]; K += [elipsoida(a[j]+d*(3.35+.25*rng.random()), (.5, .5, .62), d, 1), rurka(np.array([a[j]+d*3.1, a[j]+d*2.36]), np.array([.2, .14]), 5)]
    B['p-z-gruczoly'] = dict(zip('vt', lacz(K)), i='p-z-gruczoly', bar='gruczol', tr=900, bl=.05, p=2, lt=1, widok=[-20, 4])
    # ——— blaszka Treitza: płat tkanki łącznej tuż za trzustką
    Pt = W3[0]['p-trzustka']; vt, tt = Pt['v'], Pt['t']; Nt = normalne(vt, tt); fb = gladkie(Nt[:, 1]+.25*np.clip((vt[:, 0]+10)/50, -1, 1), tt, 25); latka('p-t-blaszka-treitza', fb-.05, (vt, tt, np.stack([gladkie(Nt[:, c_], tt, 25) for c_ in range(3)], 1)), bar='blona', o=2.4, tr=440, n=6, okr=.2, widok=[176, 6]); 
    # ——— zrazik: przewody początkowe i komórki Browicza-Kupffera
    c0 = np.array([-66., -150, 1112]); R_ = 11.; H_ = 15.
    for k_ in range(6):
        fk = np.radians(60*k_); n_ = np.array([np.cos(fk), np.sin(fk), 0]); b_ = np.array([-n_[1], n_[0], 0]); du = c0+n_*R_*1.05-b_*1.45
        for a_, zt in ((-.16, H_-1.6), (-.34, H_-3.2), (.12, H_-2.4)): p = c0+np.array([np.cos(fk+a_), np.sin(fk+a_), 0])*R_*.9+[0, 0, zt]; q = du+[0, 0, zt-1.2]; rura('p-zr-wstawki', [p, (p+q)/2+n_*.5, q], [.17, .24, .32], krok=.7, widok=[-14, 28])
    K = []; W_ = W3[0]['p-zr-wlosniczki']['v']; Tw = W3[0]['p-zr-wlosniczki']['t']
    for j in rng.permutation(len(W_)):
        rr = np.linalg.norm(W_[j, :2]-c0[:2])
        if 3.5 < rr < 9.6 and all(np.linalg.norm(W_[j]-q_) > 2.6 for q_ in K): K.append(W_[j])
        if len(K) > 41: break
    KB = []
    for n, p in enumerate(K): d = p-c0; d[2] = 0; d /= np.linalg.norm(d); KB += [elipsoida(p, (.3, .22, .52), d+[0, 0, .5*(-1)**n], 0)]
    B['p-zr-komorki-browicza'] = dict(zip('vt', lacz(KB)), i='p-zr-komorki-browicza', bar='nerw', tr=None, p=2, lt=1, widok=[-14, 28])
    # ——— pęcherzyk wydzielniczy otwarty od przodu i komórki śródpęcherzykowe
    C0 = np.array([30., -118, 1059])+[-13.5, -2.5, 6.5]; K = []; kier = np.array([.75, .1, -.55]); kier /= np.linalg.norm(kier)
    for q_ in [np.array([np.sqrt(1-h*h)*np.cos(2.4*i), h, np.sqrt(1-h*h)*np.sin(2.4*i)]) for i, h in enumerate(np.linspace(.97, -.12, 17))]:
        if q_@kier < .86: K.append(elipsoida(C0+q_*2.35, (.86, .86, 1.15), q_, 1))
    B['p-t-pecherzyk-otwarty'] = dict(zip('vt', lacz(K)), i='p-t-pecherzyki', bar='trzustka', tr=700, bl=.08, p=2, lt=1); K = [elipsoida(C0+kier*s_+w_, (.42, .3, .5), kier+w_, 1) for s_, w_ in ((.2, np.array([.1, -.3, .5])), (.9, np.array([-.3, -.35, -.2])), (1.5, np.array([.2, -.3, .35])), (.5, np.array([.5, -.35, -.25])), (-.4, np.array([0, -.3, 0])))]
    B['p-t-komorki-srodpecherzykowe'] = dict(zip('vt', lacz(K)), i='p-t-komorki-srodpecherzykowe', bar='sledziona', tr=None, p=2, lt=1, widok=[-8, 10]); B['wstawka-otwarta'] = dict(zip('vt', rurka(krzywa([C0+kier*1.6, C0+kier*4.4, C0+[6.5, 2.2, -7.2]], .9), np.linspace(.5, .62, len(krzywa([C0+kier*1.6, C0+kier*4.4, C0+[6.5, 2.2, -7.2]], .9))), 7)), i='p-t-wstawki', bar='blona', tr=None, p=2, lt=1)
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time; t0 = time.time(); W = [pickle.load(open(T3+f'/cache/pok_wt_{n}.pkl', 'rb')) for n in (1, 2, 3)]; X_ = licz_bo(*W); pickle.dump(X_, open(T3+'/cache/pok_wt_4.pkl', 'wb')); print(round(time.time()-t0), 's', len(X_[1]), 'rur'); [print('  ', k, len(o['t'])) for k, o in X_[0].items()]
