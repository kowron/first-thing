"""Region „watroba”: trzustka (części, powierzchnie, brzegi, bruzdy, przewody, model miąższu), śledziona, zrazik wątroby (model powiększony). licz_trz() → (B, E, LIN, PK)"""
from wt_zolc import *
OST = [(-36, -127, 1032), (-29, -132, 1042), (-20, -136, 1047), (-10, -139, 1049), (0, -138, 1051), (10, -134, 1054), (20, -127, 1057), (30, -118, 1059), (40, -111, 1061.5), (50, -106, 1064), (60, -103, 1067), (70, -99, 1071.5)]      # oś: głowa → ogon
def atlas(plik, i, cz=None):
    for c in json.load(open(T3+'/'+plik))['e']:
        if c['i'] == i and (cz is None or c.get('cz', 0) == cz): return np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50
def licz_trz(druk=print):
    B, E, LIN, PK = {}, [], [], []
    # ——— TRZUSTKA: bryła z bazy, wygładzona, z bruzdami naczyń śledzionowych i guzem sieciowym
    h = .9; vb, tb = wczytaj('Parenchyma of pancreas'); G = Siatka3(vb.min(0)-6, vb.max(0)+6, h); P_ = G.punkty(); g = P_.reshape(-1, 3); D = gf(G.odl(G.bryla(vb, tb)).astype('f4'), 1.1)
    guz = np.sqrt((((g-[8, -138.5, 1062])/[14, 8.5, 10.5])**2).sum(1)).reshape(G.k)-1; D = gmin(D, guz*8, 11.)
    def rowek(P, r, o): P = krzywa(P, 1.5); d = cKDTree(P).query(g)[0].reshape(G.k); return d-(np.median(r)+o)
    zs, rz = atlas('dane3d_zyly.json', 'z-sledzionowa', 1); ts, rt = atlas('dane3d.json', 't-sledzionowa'); mt = ts[:, 0] < 34; mz = (zs[:, 0] > 4)
    for P, r in ((zs[mz], rz[mz]), (ts[mt & (ts[:, 0] > 9)], rt[mt & (ts[:, 0] > 9)])): D = gmax(D, -rowek(P, r, .5), 1.6)
    for i_, pl in (('z-wrotna', 'dane3d_zyly.json'), ('z-krezkowa-gorna', 'dane3d_zyly.json'), ('t-krezkowa-gorna', 'dane3d.json')): P, r = atlas(pl, i_, 0); m = (P[:, 2] > 1008) & (P[:, 2] < 1086); Q = krzywa(P[m], 1.5); r = float(np.median(r[m])); K = np.concatenate([Q+[0, d, 0] for d in np.arange(0, 22, 1.5)])[np.concatenate([Q[:, 2] > 1036 for d in np.arange(0, 22, 1.5)])]; K2 = np.concatenate([Q-[0, d, 0] for d in np.arange(0, 22, 1.5)])[np.concatenate([Q[:, 2] <= 1036 for d in np.arange(0, 22, 1.5)])]; K = np.vstack([K, K2]); D = gmax(D, -(cKDTree(K).query(g)[0].reshape(G.k)-(r+.4)).astype('f4'), 2.)
    P, r = krzywa(WSP[3:], 1.), 2.4; D = gmax(D, -np.where(P_[..., 2] < 1056, rowek(P, [r], .4), 9), 1.2)      # rowek przewodu żółciowego wspólnego z tyłu głowy
    rng = np.random.default_rng(8); v, t = G.pow(gf(D, 1.25)); v, t = bez_okruchow(v, t, .1); v = wygladz(v, t, .9); N = normalne(v, t); druk('trzustka cm3', round(objetosc(v-v.mean(0), t)/1000))
    # zrazikowa powierzchnia: drobne pagórki
    K = [];
    for j in rng.permutation(len(v)):
        if all(np.linalg.norm(v[j]-v[a]) > 5.2 for a in K): K.append(j)
    d2 = np.sort(cKDTree(v[K]).query(v, k=2)[0], 1); v = v-N*(np.exp(-((d2[:, 1]-d2[:, 0])/1.1)**2)*.5)[:, None]; N = normalne(v, t); x, y, z = v.T; B['p-trzustka'] = dict(v=v, t=t, i='p-trzustka', bar='trzustka', tr=3100, p=1, lt=0, widok=[-6, 8], bl=.3); gl = lambda f, n=4: gladkie(f, t, n)
    def latka(i, f, bar='obszar', o=.55, tr=380, n=5, okr=.12, wys=60, **k):
        f = bez_wysp(gl(f, n), t, wys); a, b = przytnij(v, t, f)
        if len(b) < 10: druk('PUSTA', i); return f
        a, b = bez_okruchow(a, b, okr); a = brzeg_gladki(a, b, v, N, 8); j = cKDTree(v).query(a, k=3)[1]; nn = N[j].mean(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; B[i] = dict(v=a+nn*o, t=b, i=i, bar=bar, tr=tr, n0=nn, **{'p': 3, 'lt': 1, **k}); return f
    os_ = krzywa(OST, 1.5); lo = dl(os_); j = cKDTree(os_).query(v)[1]; s_ = lo[j]; sx = np.interp([-14, 6, 48], os_[:, 0], lo)      # granice: głowa/szyjka, szyjka/trzon, trzon/ogon (położenie osi)
    dol = (z < 1046-.0*x) & (x < 8); gz = np.where(z < 1030.5, 9., -(s_-sx[0]))
    latka('p-t-glowa', gz, 'plat1', tr=900, widok=[-14, 4], p=2, okr=.3); latka('p-t-szyjka', np.minimum(-gz, sx[1]-s_), 'plat2', tr=320, widok=[-4, 10], p=2, okr=.3); latka('p-t-trzon', np.minimum(s_-sx[1], sx[2]-s_), 'plat3', tr=750, widok=[8, 10], p=2, okr=.3); latka('p-t-ogon', s_-sx[2], 'plat4', tr=500, widok=[30, 10], p=2, okr=.3)
    latka('p-t-wyrostek-haczykowaty', np.minimum.reduce([x+20.5, (1030.5-z)*1.5, 8-0*x]), tr=420, o=.75, widok=[-8, -8])
    # powierzchnie trzonu: przekrój trójścienny; kierunki normalnych względem osi
    tr_ = np.minimum(s_-sx[1]-1, sx[2]-s_+14)/3.; T_ = np.gradient(os_, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; tl = np.cross(T_, [0, 0, 1.]); tl /= np.linalg.norm(tl, axis=1)[:, None]; tl = np.where(tl[:, 1:2] < 0, -tl, tl); gora = np.cross(tl, T_); gora = np.where(gora[:, 2:] < 0, -gora, gora); a_ = np.degrees(np.arctan2(np.einsum('ij,ij->i', N, gora[j]), np.einsum('ij,ij->i', N, -tl[j])))      # 0 = wprost do przodu, 90 = w górę
    a_ = gl(np.unwrap(np.radians(a_-0), period=2*np.pi)*0+a_, 0); ca, sa = gl(np.cos(np.radians(a_)), 10), gl(np.sin(np.radians(a_)), 10); a_ = np.degrees(np.arctan2(sa, ca)); przod = np.minimum(a_+24, 104-a_)/18; dolna = np.minimum(-24-a_, a_+118)/18; tyl_ = -np.maximum(przod, dolna)
    latka('p-t-powierzchnia-przednia', np.minimum(przod, tr_), tr=560, widok=[2, 18]); latka('p-t-powierzchnia-dolna', np.minimum(dolna, tr_), tr=420, widok=[10, -48]); latka('p-t-powierzchnia-tylna', np.minimum(tyl_, tr_), tr=560, widok=[178, 6]); latka('p-t-guz-sieciowy', np.minimum(9.5-np.linalg.norm((v-[7, -145, 1066])/[1., 1.2, 1], axis=1), a_+25), tr=200, o=.8, widok=[-2, 28])
    def linia(i, P, r=.65, gl_=3., o=.8, **k): P = rowno(P, 2.4); P = np.stack([gf1(P[:, c], gl_, mode='nearest') for c in range(3)], 1); q = cKDTree(v).query(P, k=4)[1]; n = N[q].mean(1); n /= np.linalg.norm(n, axis=1)[:, None]; P = P+n*(np.einsum('ij,ij->i', v[q].mean(1)-P, n)+o)[:, None]; LIN.append(dict(i=i, P=P, r=r, **{'l': 1, 'p': 3, **k}))
    for i, kat, w in (('p-t-brzeg-gorny', 100, [0, 40]), ('p-t-brzeg-przedni', -24, [4, -14]), ('p-t-brzeg-dolny', -118, [178, -30])):
        L = [];
        for u in np.arange(sx[1]-6, sx[2]+10, 3.):
            m = np.abs(s_-u) < 2.2; c = np.radians(kat); k_ = np.where(m)[0]; jj = np.argmin(np.abs(lo-u)); d = np.cos(c)*(-tl[jj])+np.sin(c)*gora[jj]; L.append(v[k_[np.argmax((v[k_]-os_[jj])@d)]])
        linia(i, L, widok=w)
    L = []      # wcięcie: dolny brzeg szyjki → dno wcięcia → górny brzeg wyrostka haczykowatego
    for X_ in np.arange(9, -16, -2.): m = np.where((np.abs(x-X_) < 1.6) & (z > 1027+max(0, X_)*.2) & (y < -126))[0]; L.append(v[m[np.argmin(z[m])]]) if len(m) else None
    L2 = []
    for X_ in np.arange(-15, 1, 2.): m = np.where((np.abs(x-X_) < 1.6) & (z < 1027.5))[0]; L2.append(v[m[np.argmax(z[m]-.1*np.abs(y[m]+132))]]) if len(m) else None
    LIN.append(dict(i='p-t-wciecie', P=rowno(krzywa(np.stack([gf1(np.array(L+L2)[:, c], 1.1, mode='nearest') for c in range(3)], 1)+[.3, -.6, 0], 2.), 2.), r=.8, l=1, p=2, widok=[-8, 0]))
    zs2 = zs[(zs[:, 0] > 8) & (zs[:, 0] < 74)]; ts2 = ts[(ts[:, 0] > 8) & (ts[:, 0] < 30)]
    latka('p-t-bruzda-zyly', np.where(np.sin(np.radians(a_)) > -.95, 3.1-cKDTree(krzywa(zs2, 1.)).query(v)[0]+np.interp(x, zs2[:, 0], np.interp(np.arange(len(zs2)), np.arange(len(rz)), rz)), -5), o=.6, tr=360, wys=20, okr=.05, widok=[178, 10]); latka('p-t-bruzda-tetnicy', gl(3.0-cKDTree(krzywa(ts2, 1.)).query(v)[0]+3., 12), o=.8, tr=240, wys=20, okr=.3, widok=[172, 24])
    # ——— przewody: od ujścia ku ogonowi
    def rura(i, P, r, krok=2.4, od=None, **k): P = np.array(P, float); Q = krzywa(P, krok); l = dl(Q)/dl(Q)[-1]; R_ = np.interp(l, np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); E.append(dict(i=i, P=Q, r=R_, od=od, bar='trzustka', **k)); return len(E)-1
    GL = [(-48.5, -117.4, 1019.3), (-46.6, -118.2, 1019.4), (-43.6, -119.6, 1020), (-39, -122, 1022.4), (-34.6, -126, 1026.6), (-30.4, -130, 1032), (-26, -132.6, 1037), (-20, -134.8, 1041.4), (-13, -136.4, 1045), (-6, -136, 1047.6), (1, -135, 1049.4), (8, -133, 1052.6), (14, -130, 1054.2), (20, -125.6, 1057.4), (27, -119.6, 1057.8), (33, -115, 1060.4), (39, -111, 1060.8), (46, -107.6, 1063.4), (53, -104.8, 1064.4), (60, -102.6, 1066.6), (66, -100.4, 1069)]
    n0 = rura('p-t-przewod-trzustkowy', GL, [1.1, 1.7, 1.95, 1.9, 1.75, 1.6, 1.5, 1.4, 1.3, 1.2, 1.1, 1.], p=2, od=False, widok=[-4, 8]); P0 = E[n0]['P']; Lc = dl(P0); inn = lambda p: probka(G, D, np.atleast_2d(p))[0]
    dod = [(-47, -121, 1045), (-43, -121.4, 1044.6), (-38, -122.4, 1043.6), (-33, -124.8, 1042.4), (-28, -128.6, 1040.8), (-24.6, -132.6, 1038.4)]; m = np.argmin(np.linalg.norm(P0-dod[-1], axis=1)); dod[-1] = tuple(P0[m]); n1 = rura('p-t-przewod-dodatkowy', dod[::-1], [.72, .7, .65, .6, .5], od=[n0, round(float(Lc[m]/Lc[-1]), 4)], p=2, widok=[-10, 6]); P1 = E[n1]['P']; cz = 0
    for u, zn, dlg, od_, kier in [(q, 1 if n % 2 else -1, None, 'g', None) for n, q in enumerate(np.linspace(26, Lc[-1]-3, 21))]:      # większe dopływy pionowo: z góry na dół i od dołu ku górze
        m = np.argmin(np.abs(Lc-u)); p = P0[m]; T1 = P0[min(m+2, len(P0)-1)]-P0[max(m-2, 0)]; T1 /= np.linalg.norm(T1); K_ = np.array([.0, .12*np.sin(u), zn])+T1*.42; K_ /= np.linalg.norm(K_); q = [p]
        for s1 in range(1, 12):
            c = p+K_*s1*1.7+np.array([.5, .7, 0])*np.sin(s1*.9+u)*.5
            if inn(c) > -1.6: break
            q.append(c)
        if len(q) > 2: rura('p-t-doplywy', q, [.62, .5, .3], krok=2.2, od=[n0, round(float(Lc[m]/Lc[-1]), 4)], cz=cz, p=4, lt=1, widok=[-4, 8]); cz += 1
    for q in ([(-33, -124.8, 1042.4), (-34, -129, 1048), (-35, -132, 1053)], [(-38, -122.4, 1043.6), (-40, -127, 1040), (-40, -131, 1036)], [(-28, -128.6, 1040.8), (-24, -132, 1031), (-17, -132.5, 1024), (-9, -133, 1021)]): m = np.argmin(np.linalg.norm(P1-q[0], axis=1)); q[0] = tuple(P1[m]); l1 = dl(P1); rura('p-t-przewod-dodatkowy', q, [.5, .42, .3], krok=2.4, od=[n1, round(float(l1[m]/l1[-1]), 4)], cz=cz, p=3); cz += 1
    a, b = tnij(P0, E[n0]['r'], 1.4/Lc[-1], 6./Lc[-1]); a = rowno(a, 1.); q = np.interp(np.linspace(0, 1, len(a)), np.linspace(0, 1, len(b)), b); T1 = np.gradient(a, axis=0); k = []
    for c, kk, r_ in zip(a, T1, q): kk = kk/np.linalg.norm(kk); xx = np.cross(kk, [.2, .9, .3]); xx /= np.linalg.norm(xx); yy = np.cross(kk, xx); f = np.linspace(0, 2*np.pi, 15)[:-1]; w = np.linspace(0, 2*np.pi, 6)[:-1]; e = np.cos(f)[:, None]*xx+np.sin(f)[:, None]*yy; V = c+(r_+.5+.42*np.cos(w))[None, :, None]*e[:, None]+(.45*np.sin(w))[None, :, None]*kk; I = np.arange(70).reshape(14, 5); aa, bb, cc, dd = I, np.roll(I, -1, 0), np.roll(np.roll(I, -1, 0), -1, 1), np.roll(I, -1, 1); k.append((V.reshape(-1, 3), np.concatenate([np.c_[aa.ravel(), bb.ravel(), cc.ravel()], np.c_[aa.ravel(), cc.ravel(), dd.ravel()]])))
    B['p-t-zwieracz'] = dict(zip('vt', lacz(k)), i='p-t-zwieracz', bar='miesien', tr=None, p=4, lt=0, widok=[-14, -6])
    # ——— model miąższu: przewodzik ze wstawkami, pęcherzyki wydzielnicze i wysepka (powiększenie)
    C0 = np.array([30., -118, 1059]); pe, dr = [], []; pien = krzywa([C0+(-15, 0, -9), C0+(-7, -.5, -4.5), C0+(0, 0, -1.5), C0+(6, .5, 1)], 1.2); dr.append((pien, [1.35, 1.2, .95])); r1 = np.random.default_rng(12); cen = []
    for n in range(9):
        p = pien[int(np.interp(n, [0, 8], [3, len(pien)-1]))]; f = n*2.4; K_ = np.array([.55 if n > 5 else .15, .8*np.sin(f), .95*np.cos(f)]); K_ /= np.linalg.norm(K_); e = p+K_*(5.6+(n % 3)*.9); dr.append((krzywa([p, p+K_*2.6+[.4, .2, 0], e], .9), [.62, .42, .34])); L2 = [(e, K_)]
        for w in (1, -1):
            K2 = K_+w*np.cross(K_, [1, .2, .1])*.9; K2 /= np.linalg.norm(K2); q = p+K_*3.4; e2 = q+K2*4.6
            if any(np.linalg.norm(e2+K2*1.9-a) < 3.3 for a in cen+[e_+k_*1.9 for e_, k_ in L2]) or np.linalg.norm(e2+K2*1.9-C0-[11, -3, 6]) < 7: continue
            dr.append((krzywa([q, q+K2*2, e2], .9), [.42, .34, .3])); L2.append((e2, K2))
        for e, K2 in L2:
            c = e+K2*1.9
            if any(np.linalg.norm(c-a) < 3.3 for a in cen) or np.linalg.norm(c-C0-[11, -3, 6]) < 7: continue
            cen.append(c); pe.append((c, K2))
    kul = []; import trimesh; ico = trimesh.creation.icosphere(subdivisions=3); fb = np.array([[np.sqrt(1-q*q)*np.cos(2.4*i), q, np.sqrt(1-q*q)*np.sin(2.4*i)] for i, q in enumerate(np.linspace(-.93, .93, 15))])
    for c, K2 in pe:      # pęcherzyk: wieniec stożkowatych komórek wokół końca wstawki
        d = ico.vertices; ko = np.sort(np.arccos(np.clip(d@fb.T, -1, 1)), 1); rr_ = 2.0-.55*np.clip(1-(ko[:, 1]-ko[:, 0])/.42, 0, 1)**2; kul.append((c+d*rr_[:, None], np.array(ico.faces, 'i8')))
    B['p-t-pecherzyki'] = dict(zip('vt', lacz(kul)), i='p-t-pecherzyki', bar='trzustka', tr=3300, bl=.3, p=2, lt=1, widok=[-8, 10]); B['p-t-wstawki'] = dict(zip('vt', lacz([rurka(P, np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r), 6) for P, r in dr])), i='p-t-wstawki', bar='blona', tr=1100, bl=.08, p=2, lt=1, widok=[-8, 10])
    cw = C0+[11, -3, 6]; kw = []; fib = lambda n: np.array([[np.sqrt(1-q*q)*np.cos(2.4*i), q, np.sqrt(1-q*q)*np.sin(2.4*i)] for i, q in enumerate(np.linspace(-.97, .97, n))])
    for R_, n in ((4.4, 46), (2.6, 14)): kw += [elipsoida(cw+f*R_*[1, .85, .95]+r1.normal(0, .12, 3), (.98,)*3, f, 1) for f in fib(n)]
    kw.append(elipsoida(cw, (3.1, 2.8, 3.), (0, 0, 1), 2)); B['p-t-wysepki'] = dict(zip('vt', lacz(kw)), i='p-t-wysepki', bar='gruczol', tr=1900, bl=.2, p=2, lt=1, widok=[-8, 10])
    # ——— ŚLEDZIONA
    v, t = wczytaj('Spleen'); v, t, n0_ = zagesc(v, t, 2.); wa = np.full(len(v), .03); wa[:n0_] = 1; v = wygladz(v, t, 2., wa); N = normalne(v, t); x, y, z = v.T; druk('śledziona cm3', round(objetosc(v-v.mean(0), t)/1000)); B['p-sledziona'] = dict(v=v, t=t, i='p-sledziona', bar='sledziona', tr=1400, p=1, lt=0, widok=[60, 8]); gl = lambda f, n=4: gladkie(f, t, n)
    d_ = lambda *q: Pow(list(q)).najblizej(v)[1]; dz, dn, dt, do = d_('Stomach'), d_('Left kidney'), d_('Parenchyma of pancreas'), d_('Transverse colon', 'Descending colon'); srod = np.array([40., -95, 1080]); ku = srod-v; ku /= np.linalg.norm(ku, axis=1)[:, None]; trz = gl(np.einsum('ij,ij->i', N, ku), 30); WN = np.array([p for p in (np.array(c['os'], float).reshape(-1, 3)/20 for c in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c['i'] == 'z-sledzionowa' and c.get('cz') in (2, 3, 4, 5, 6, 7)) for p in p]); dw = cKDTree(WN).query(v)[0]
    latka('p-s-powierzchnia-przeponowa', -trz*10+.6, tr=520, widok=[96, 8], okr=.3); kon = np.array([p[np.argmin(cKDTree(v).query(p)[0])] for p in (np.array(c['os'], float).reshape(-1, 3)/20 for c in json.load(open(T3+'/dane3d_zyly.json'))['e'] if c['i'] == 'z-sledzionowa' and c.get('cz') in (2, 3, 4, 5, 6, 7))]); kon = kon[np.argsort(-kon[:, 2])]; ku_ = np.polyfit(kon[:, 2], kon[:, 0], 1), np.polyfit(kon[:, 2], kon[:, 1], 1); hz = np.linspace(kon[:, 2].min()-2, kon[:, 2].max()+4, 30); WL = np.c_[np.polyval(ku_[0], hz), np.polyval(ku_[1], hz), hz]; WL = v[cKDTree(v).query(WL)[1]]; WL = np.stack([gf1(WL[:, c], 4, mode='nearest') for c in range(3)], 1); wn = latka('p-s-wneka', gl(4.6-cKDTree(WL).query(v)[0], 6), tr=240, wys=30, okr=.3, o=.9, widok=[-50, 4]); latka('p-s-pole-zoladkowe', np.minimum.reduce([trz*12, 9-dz+.0*y, (dn-dz)*.7, -wn]), tr=320, widok=[-30, 8]); latka('p-s-powierzchnia-nerkowa', np.minimum.reduce([trz*12, 13-dn, (dz-dn)*.7, -wn]), tr=260, widok=[-120, 2]); latka('p-s-pole-trzustkowe', np.minimum(trz*12, 6.-dt), tr=140, wys=6, o=1.1, widok=[-40, -8]); latka('p-s-koniec-dolny', np.percentile(z, 1)+9-z, tr=160, widok=[70, -20])
    # brzegi śledziony: granica powierzchni przeponowej i trzewnej, część przednia (ostry) i tylna (tępy)
    q = max(izolinie(v, t, trz-.02, 60), key=lambda a: len(a[0]))[0]; q = rowno(q, 2.5)[:-1]; q = np.stack([gf1(q[:, c], 5.5, mode='wrap') for c in range(3)], 1); g1, d1 = q[np.argmax(q[:, 2]+.35*q[:, 1])], q[np.argmin(q[:, 2]+.35*q[:, 1])]; ia, ib = np.argmin(np.linalg.norm(q-g1, axis=1)), np.argmin(np.linalg.norm(q-d1, axis=1)); ia, ib = sorted((ia, ib)); L1, L2 = q[ia:ib+1], np.vstack([q[ib:], q[:ia+1]]); L1, L2 = (L1, L2) if L1[:, 1].mean() < L2[:, 1].mean() else (L2, L1); linia('p-s-brzeg-przedni', L1[2:-2], .8, widok=[20, 6], p=3); linia('p-s-brzeg-tylny', L2[2:-2], .8, widok=[150, 6], p=3)
    # ——— ZRAZIK (model powiększony ok. 12×), w płacie prawym
    c0 = np.array([-66., -150, 1112]); R = 11.; H_ = 15.; W6 = lambda k, rr=R: c0+np.array([rr*np.cos(np.radians(60*k)), rr*np.sin(np.radians(60*k)), 0]); w0 = [-14, 28]; rng = np.random.default_rng(21); hexr = lambda f: R*np.cos(np.radians(30))/np.cos((f % np.radians(60))-np.radians(30))*.94
    okno = lambda f: ((np.degrees(f)+360) % 360 > 222) & ((np.degrees(f)+360) % 360 < 318)      # wycinek od przodu odsłania oś
    f = np.linspace(0, 2*np.pi, 73)[:-1]; ob = np.minimum(hexr(f), R*.93); zz = [-H_, -H_+.8, -2.4, -1.6]; sk = [.94, 1, 1, .95]; V = np.concatenate([c0+np.c_[ob*s*np.cos(f), ob*s*np.sin(f), 0*f+z_] for s, z_ in zip(sk, zz)]+[c0+[[0, 0, zz[0]], [0, 0, zz[-1]]]]); I = np.arange(72); J = (I+1) % 72; F = [np.r_[np.c_[I+72*k, J+72*k, J+72*(k+1)], np.c_[I+72*k, J+72*(k+1), I+72*(k+1)]] for k in range(3)]+[np.c_[J, I, 0*I+288], np.c_[I+216, J+216, 0*I+289]]; B['p-zr-zrazik'] = dict(v=V, t=np.concatenate(F), i='p-zr-zrazik', bar='watroba', tr=None, p=2, lt=1, widok=w0)
    bel, kan, wl = [], [], []; NP = 30
    for n in range(NP):
        f0 = 2*np.pi*(n+.5)/NP; f1 = 2*np.pi*n/NP; ro = min(float(hexr(np.array(f0))), R*.93)
        rr = np.linspace(2.3 if n % 2 else 3.6, ro, 7); fala = .055*np.sin(rr*1.1+n*1.9)*(rr/R); ff = f0+fala; g_ = np.array([np.interp(rr, [2, R], [.17, .52])]).ravel(); hz = H_-1.2-6.4*okno(np.array(f0))*1.+.35*np.sin(n*2.1); zd_ = -1.7
        os1 = c0+np.c_[rr*np.cos(ff), rr*np.sin(ff), 0*rr]; bo = np.c_[-np.sin(ff), np.cos(ff), 0*ff]; za = np.linspace(zd_, hz, 4)
        U = np.stack([os1+bo*g_[:, None]*(1-.18*np.cos(a*2.2+n))+[0, 0, a] for a in za], 1); V_ = np.stack([os1-bo*g_[:, None]*(1-.18*np.cos(a*2.2+n))+[0, 0, a] for a in za], 1); bel.append(plyta(U, V_))
        for a in (hz-.02,): kan.append((os1[::-1]+[0, 0, a], .17))
        ro2 = min(float(hexr(np.array(f1))), R*.93); hz2 = min(H_-1.9, H_-1.9-6.4*okno(np.array(f1))); 
        for a in np.linspace(1.2, hz2, 3 if okno(np.array(f1)) else 4): r_ = np.linspace(ro2+.3, 1.5, 6); f2 = f1+.05*np.sin(r_*1.1+n*1.9+.5)*(r_/R); wl.append((c0+np.c_[r_*np.cos(f2), r_*np.sin(f2), 0*r_+a+.7*np.sin(r_*.8+n)*.6], a))
    B['p-zr-beleczki'] = dict(zip('vt', lacz(bel)), i='p-zr-beleczki', bar='watroba', tr=None, p=2, lt=1, widok=w0)
    n0_ = len(E)
    def naczynie(i, P, r, kol=None, krok=2., od=False, **k): Q = krzywa(P, krok) if len(P) > 2 else np.array(P, float); E.append(dict(i=i, P=Q, r=np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)), od=od, **({'kol': kol} if kol else {'bar': 'zolc'}), **{'p': 3, 'lt': 1, 'widok': w0, **k})); return len(E)-1
    zc = naczynie('p-zr-zyla-srodzrazikowa', [c0+[0, 0, H_-2.6], c0+[.1, 0, 5], c0+[0, 0, -6], c0+[0, 0, -H_-2.2]], [.9, 1.35, 1.6, 1.8], 'z')
    for k in range(4): f_ = k*1.57+.4; naczynie('p-zr-zyla-srodzrazikowa', [c0+[2.4*np.cos(f_), 2.4*np.sin(f_), H_-1.4], c0+[1.2*np.cos(f_), 1.2*np.sin(f_), H_-2.2], c0+[0, 0, H_-3.4]], [.35, .5, .7], 'z', krok=.8, cz=k+1)
    naczynie('p-zr-zyla-podzrazikowa', [c0+[-19, 5, -H_-5.6], c0+[-9, 2, -H_-4.6], c0+[0, 0, -H_-4.], c0+[10, -1.5, -H_-4.8], c0+[20, -3.5, -H_-6.2]], [2., 2.3, 2.6, 2.8, 3.], 'z', krok=2.6)
    cz = [0]*4; tk = []
    for k in (0, 1, 2, 3, 4, 5):
        c = W6(k, R*1.05); n_ = (c-c0)/np.linalg.norm(c-c0); b_ = np.array([-n_[1], n_[0], 0]); gz_, dz_ = np.array([0, 0, H_+1.2]), np.array([0, 0, -H_-1.])
        naczynie('p-zr-zyla-miedzyzrazikowa', [c+n_*.9+dz_, c+n_*1.05+[0, 0, 0], c+n_*.9+gz_], [1.15, 1.05, .9], 'z', krok=5, cz=cz[0]); cz[0] += 1; naczynie('p-zr-tetnica-miedzyzrazikowa', [c+b_*1.35-n_*.1+dz_, c+b_*1.45-n_*.1, c+b_*1.35-n_*.1+gz_], [.5, .45, .4], 't', krok=5, cz=cz[1]); cz[1] += 1; naczynie('p-zr-przewod-miedzyzrazikowy', [c-b_*1.4-n_*.1+dz_, c-b_*1.5-n_*.1, c-b_*1.4-n_*.1+gz_], [.62, .58, .5], None, krok=5, cz=cz[2]); cz[2] += 1
        for s1 in (1, -1):      # gałązki po powierzchni bocznej zrazika
            for a in (4.5, 10.5) if not okno(np.array(np.radians(60*k+s1*14))) else (2.2,): kk = c+n_*.5+[0, 0, a]; e = c0+(W6(k+s1, R*1.0)-c0)*.42+(W6(k, R*1.0)-c0)*.58+[0, 0, a+.8]; naczynie('p-zr-zyla-miedzyzrazikowa', [kk, kk+(e-kk)*.5-n_*.2, e], [.5, .4, .28], 'z', krok=1.6, cz=cz[0]); cz[0] += 1
        m = 13; f_ = np.linspace(0, 2*np.pi, m+1)[:-1]; e = np.stack([n_*(1.5*np.cos(f_)+.45)[:, None]+b_*(2.45*np.sin(f_)*(1+.22*np.cos(f_)))[:, None]], 0)[0]; Z = np.array([-H_, -H_*.5, -.5]); V = np.concatenate([c+e+[0, 0, a] for a in Z]); I = np.arange(m); J = (I+1) % m; tk.append((np.vstack([V, c+[0, 0, Z[0]], c+[0, 0, Z[-1]]]), np.concatenate([np.r_[np.c_[I+m*q_, J+m*q_, J+m*(q_+1)], np.c_[I+m*q_, J+m*(q_+1), I+m*(q_+1)]] for q_ in range(2)]+[np.c_[J, I, 0*I+3*m], np.c_[I+2*m, J+2*m, 0*I+3*m+1]])))
    B['p-zr-tkanka'] = dict(zip('vt', lacz(tk)), i='p-zr-tkanka', bar='blona', tr=None, p=2, lt=1, widok=w0)
    V_, T_, q_ = [], [], 0
    B['p-zr-wlosniczki'] = dict(zip('vt', lacz([rurka(P[::1], np.linspace(.36, .52, len(P)), 4) for P, a in wl])), i='p-zr-wlosniczki', bar='sledziona', tr=3600, bl=.05, p=2, lt=1, widok=w0); B['p-zr-kanaliki'] = dict(zip('vt', lacz([rurka(P, np.full(len(P), r), 4) for P, r in kan])), i='p-zr-kanaliki', bar='zolc', tr=1100, bl=.05, p=2, lt=1, widok=w0)
    return B, E, LIN, PK
if __name__ == '__main__':
    import pickle, time; t0 = time.time(); W = licz_trz(); pickle.dump(W, open(T3+'/cache/pok_wt_3.pkl', 'wb')); print(round(time.time()-t0), 's'); [print('  ', k, len(o['t'])) for k, o in W[0].items()]
