"""Żołądek: pole odległości z bazy + wcięcie wpustowe, wcięcie kątowe, rowek odźwiernika; krzywizny, współrzędne (g – ku odźwiernikowi, q – od krzywizny mniejszej do większej), światło z fałdami, model otwarty, warstwy mięśni."""
from zol_lib import *; import pickle; sys.path.insert(0, T3+'/odd_src')
W = norma(np.array([-.19, -.70, .69]))            # „ku przodowi i górze”: normalna płaszczyzny żołądka
PYL = np.array([-20.5, -150.2, 1066.6])          # odźwiernik (styk z dwunastnicą)
WPU = np.array([17.5, -116.5, 1118.5])           # wpust
def smax(a, b, k): return -gmin(-a, -b, k)
def elips(X, c, ax, os_): q = (X-np.asarray(c))@np.asarray(os_).T/np.asarray(ax); return (np.linalg.norm(q, axis=-1)-1)*min(ax)
def rama(z, x): z = norma(np.asarray(z, float)); x = np.asarray(x, float); x = norma(x-z*(x@z)); return np.stack([x, np.cross(z, x), z])
def pole(h=1.25):
    f = T3+f'/cache/pok_zol_pole_{h}.npz'; v, t = wczytaj('Stomach'); S = Siatka3(v.min(0)-14, v.max(0)+14, h); D = gf(S.odl(S.bryla(v, t)).astype('f4'), 1.2/h); return S, D
def krzywizny(v, t):
    """linie krzywizn na siatce: (mniejsza od wpustu do odźwiernika, większa od wcięcia wpustowego przez dno do odźwiernika)"""
    n = normalne(v, t); f = gladkie(n@W, t, 10); L = sorted(izolinie(v, t, f, 60), key=lambda x: -len(x[0])); P = L[0][0]; P = rowno(np.vstack([P, P[:1]]), 1.5)[:-1]; a = int(np.argmin(np.linalg.norm(P-WPU, axis=1))); b = int(np.argmin(np.linalg.norm(P-PYL, axis=1))); P = np.roll(P, -a, 0); b = (b-a) % len(P); A, B = P[:b+1], np.vstack([P[b:], P[:1]])[::-1]; A, B = (A, B) if len(A) < len(B) else (B, A); gl = lambda Q: np.vstack([Q[:1], g1(Q, 3, axis=0, mode='nearest')[1:-1], Q[-1:]]); return rowno(gl(A), 2.), rowno(gl(B), 2.)
KAT_ = (4., 6.5, 18.)      # wcięcie kątowe: odsunięcie środka klina, półszerokość, głębokość [mm]
DW_ = norma(np.array([.24, -.40, -.88]))         # kierunek przełyku przy wpuście (ku żołądkowi)
LEWO = norma(np.cross(DW_, W)) if np.cross(DW_, W)[0] > 0 else -norma(np.cross(DW_, W))      # w płaszczyźnie żołądka, w lewo od przełyku
def zoladek(h=1.25, otw=False):
    S, D = pole(h); X = S.punkty(); v, t = S.pow(D); v = wygladz(v, t, 2.); M, G = krzywizny(v, t); s = dl(M); s /= s[-1]
    p = lambda u: np.array([np.interp(u, s, M[:, k]) for k in range(3)]); N = normalne(v, t); nn = lambda x: norma(N[cKDTree(v).query(x, k=12)[1]].mean(0))
    # lejek wpustu: prawy obwód przełyku przechodzi łagodnym łukiem w krzywiznę mniejszą
    a = (X-WPU)@DW_; r = np.linalg.norm(X-WPU-a[..., None]*DW_, axis=-1); lej = np.maximum(r-np.interp(a, [-6, 0, 5], [7.6, 8.0, 8.4]), np.maximum(-a-22., a-4)); D = gmin(D, lej, 5.); cW = np.where((r < 13) & (a < 0), -a-5.5, -9.)
    # wcięcie wpustowe: po lewej stronie wpustu, między przełykiem a dnem
    kw = WPU+LEWO*14.-DW_*9.; D = smax(D, -elips(X, kw, (5.6, 26., 12.), np.stack([LEWO, W, DW_])), 6.)
    # wcięcie kątowe: na krzywiźnie mniejszej, ku odźwiernikowi; klin wzdłuż W
    k = p(.555); nk = norma(np.array([-.62, .25, .62])); nk = norma(nk-W*(nk@W)); D = smax(D, -elips(X, k+nk*KAT_[0], (KAT_[1], 26., KAT_[2]), rama(nk, np.cross(W, nk))), 6.)
    # rowek odźwiernika i koniec żołądka
    T_ = norma(np.array([-.68, .68, .10])); a = (X-PYL)@T_; r = np.linalg.norm(X-PYL-a[..., None]*T_, axis=-1); from nar_g import kapsula
    D = gmin(D, kapsula([(-8.5, -163.5, 1064.8), (-16., -155.5, 1066.2), PYL, PYL+np.array([-.66, .74, .02])*20], [10.5, 9.4, 8.9, 9.2], 2.)(X), 3.); D = np.where(r < 24, D+1.3*np.exp(-(a+1.)**2/7.)*np.clip((24-r)/8, 0, 1), D); ciecie = np.maximum(np.where(r < 22, a-1.2, -9.), cW); D = D if otw else np.maximum(D, ciecie);
    return S, gf(D, .7/h), dict(kat=k-nk*(KAT_[2]-KAT_[0]-1.5), nkat=nk, wciecie=WPU+LEWO*13.5+DW_*2.5, T_pyl=T_, M=M, G=G, ciecie=ciecie)
def dopasuj(P, v, n, od=.35):
    """przenosi linię na powierzchnię (najbliższy punkt) i lekko nad nią"""
    for _ in range(2): j = cKDTree(v).query(P, k=5)[1]; P = v[j].mean(1); P = np.vstack([P[:1], g1(P, 1.6, axis=0, mode='nearest')[1:-1], P[-1:]])
    j = cKDTree(v).query(P, k=5)[1]; return P+norma(n[j].mean(1))*od
def wszystko():
    from skimage.graph import MCP_Geometric
    S, D, I = zoladek(1.25); v, t = S.pow(D); v, t = bez_okruchow(v, t); v = wygladz(v, t, 1.5); n = normalne(v, t); M = dopasuj(I['M'], v, n); G_ = dopasuj(I['G'], v, n); Z = dict(v=v, t=t, n=n, obj=round(objetosc(v, t)/1000), S=(S.x0, S.k, S.h), D=D.astype('f4'), I=I, M=M, G=G_)
    # g: odległość wewnątrz żołądka od odźwiernika [mm]
    B = D < -.3; X = S.punkty(); k = np.argwhere(B); k0 = tuple(k[np.argmin(np.linalg.norm(k*S.h+S.x0-PYL+I['T_pyl']*3, axis=1))]); g, _ = MCP_Geometric(np.where(B, 1., -1)).find_costs([k0]); g = np.where(np.isfinite(g), g*S.h, np.nan); ok = np.isfinite(g); from scipy.ndimage import distance_transform_edt as edt; ix = edt(~ok, return_distances=False, return_indices=True); g = gf(g[tuple(ix)], 1.2); Z['g'] = g.astype('f4'); gv = probka(S, g, v)
    dM, dG = cKDTree(I['M']).query(v)[0], cKDTree(I['G']).query(v)[0]; q = dM/(dM+dG+1e-6); f = gladkie(n@W, t, 8); Z.update(gv=gv, qv=q, fv=f)
    # ——— części
    kat = I['kat']; j = int(.765*(len(I['G'])-1)); Gk = I['G'][j]; Z['Gk'] = Gk; os_ = norma(Gk-kat); nk = norma(np.cross(W, os_)); nk = nk if nk@(PYL-kat) > 0 else -nk; F_od = (v-kat)@nk      # > 0: część odźwiernikowa
    up = norma(np.array([0, 0, 1.])-W*W[2]); F_dno = (v-I['wciecie'])@up-1.; rw = np.linalg.norm(v-WPU-DW_*4, axis=1); F_wp = np.minimum(25-rw, -F_dno+2); F_wp = np.minimum(25-rw, 6-F_dno*.8)
    F_an = np.minimum(np.where(gv < 60, 34-gv, -1), 9)
    m = lambda *a: np.minimum.reduce(a); L = {}
    L['p-zoladek-sciana-przednia'] = (f-.02, [4, 26]); L['p-zoladek-sciana-tylna'] = (-f-.02, [184, -18])
    F_od = np.minimum(F_od, 100-gv); Z['F_od'] = F_od; L['p-zoladek-czesc-odzwiernikowa'] = (F_od, [-6, 14]); L['p-zoladek-czesc-zstepujaca'] = (-F_od, [12, 16]); L['p-dno-zoladka'] = (m(F_dno, rw-13, (v-WPU)@LEWO-8), [14, 22]); L['p-zoladek-czesc-wpustowa'] = (F_wp, [-20, 12])
    Gc = I['G'][max(0, j-3)]; kol = 27-np.linalg.norm(np.cross(v-Gc, np.broadcast_to(W, v.shape)), axis=1); L['p-kolano-zoladka'] = (m(kol, q*100-38), [8, 10]); L['p-trzon-zoladka'] = (m(-F_od, -F_dno, rw-25), [12, 16]); L['p-jama-odzwiernika'] = (F_an, [-20, 14])
    # ——— pola styczne (sąsiedzi z bazy)
    def od(*x):
        V_ = []
        for y in x: a_, b_ = wczytaj(y); V_.append(zagesc(a_, b_, 3.)[0])
        return cKDTree(np.concatenate(V_)).query(v)[0]
    N_ = dict(w=['re:^(Left|Right|Caudate|Quadrate).*lobe.*liver|^Liver$|hepatic segment|^Parenchyma of liver'], p=['Diaphragm'], s=['Spleen'], t=['Parenchyma of pancreas'], n=['FJ3145'], o=['Transverse colon'])
    dd = {}
    for k_, x in N_.items():
        fl = [y for z_ in x for y in pliki(z_)]
        if not fl: fl = [y for y, z_ in PLIKI.items() if re_.search('liver', z_[0], re_.I)] if k_ == 'w' else fl
        if fl: dd[k_] = gladkie(od(*fl), t, 10)
        print('  sąsiad', k_, len(fl), None if k_ not in dd else np.round(np.percentile(dd[k_], [1, 10, 50]), 1))
    ng = pliki('Left adrenal gland'); dn = np.minimum(dd['n'], gladkie(od(*ng), t, 10)) if ng else dd['n']
    up_ = (v@up); ft = -f; war = dict(t=dd['t'], n=dn+3, s=dd['s']+1+np.maximum(0, .66-q)*60+np.maximum(0, v[:, 2]-1128)*.8, o=dd['o']+2, p=dd['p']+3); 
    pola = np.stack([war[k_] for k_ in 'tnsop'], 1); naj = np.sort(pola, 1); 
    for i, k_ in (('p-pole-trzustkowe', 't'), ('p-pole-nerkowe', 'n'), ('p-pole-sledzionowe', 's'), ('p-pole-okreznicze', 'o')):
        inne = np.min(np.stack([war[z_] for z_ in 'tnsop' if z_ != k_], 1), 1); L[i] = (gladkie(m(inne-war[k_], 24-war[k_], ft*30-3), t, 14), [184, -18] if k_ != 's' else [120, 5])
    # ściana przednia: wątroba od krzywizny mniejszej; pole wolne – trójkąt między brzegiem wątroby a lewym łukiem żebrowym
    luk = np.interp(v[:, 0], [-20, 0, 20, 45, 70, 95], [1112, 1112, 1096, 1072, 1048, 1020]); zeb = v[:, 2]-luk; wat = gladkie((0.56-q)*70+np.clip(20-dd['w'], -6, 6)+np.clip((58-gv)*1.3, 0, 45), t, 8); Fw = m(wat, f*40-1.5); Fwol = m(-wat-1., f*40-1.5, 34-zeb-.6*np.maximum(v[:, 0]-40, 0)*.9); Fp = m(-wat-1., f*40-1.5, -(34-zeb-.6*np.maximum(v[:, 0]-40, 0)*.9)-1)
    L['p-pole-watrobowe'] = (gladkie(Fw, t, 12), [-6, 24]); L['p-pole-wolne'] = (gladkie(Fwol, t, 12), [8, 14]); L['p-pole-przeponowe'] = (gladkie(Fp, t, 12), [24, 26]); L['p-przestrzen-traubego'] = (gladkie(m(-wat-1., f*40-1.5, (1117-v[:, 2])*.8), t, 12), [12, 14])
    # siodło dna: trójkąt na ścianie tylnej między wpustem a dnem
    rs = v-(WPU+LEWO*17-DW_*5); ls, us = rs@LEWO, rs@(-DW_); L['p-siodlo-dna'] = (gladkie(m(us+7, 13-ls-.55*us, ls+9-.35*us, ft*30-1), t, 3), [175, 5]); Z['laty'] = L
    # obszary gruczołów – na śluzówce (model otwarty); tu tylko funkcje
    Z['F'] = dict(od=(kat, nk), dno=(I['wciecie'], up), Gk=Gk)
    # ——— linie i punkty
    LN = {}; LN['p-krzywizna-mniejsza'] = (M[2:-1], .95, [-28, 34]); LN['p-krzywizna-wieksza'] = (G_[int(np.argmin(np.linalg.norm(G_[:40]-I['wciecie'], axis=1)))+1:-1], .95, [28, 8])
    gw = lambda P: (lambda Q: np.vstack([Q, Q[:1]]))(g1(rowno(P, 1.5)[:-1], 2.5, axis=0, mode='wrap'))
    pier = lambda c, T_, od_: gw(min((P for P, z_ in izolinie(v+n*od_, t, (v-c)@T_, 20) if z_ or np.linalg.norm(P[0]-P[-1]) < 4), key=lambda P: np.linalg.norm(rowno(P, 1.5).mean(0)-c)))
    LN['p-wpust'] = (pier(WPU+DW_*1.0, DW_, .4), .8, [-12, 14]); LN['p-odzwiernik'] = (pier(PYL-I['T_pyl']*1.2, I['T_pyl'], .6), .8, [-30, 14]); sr = lambda a_: v[np.abs(gv-a_) < 1.5].mean(0); LN['p-bruzda-posrednia'] = (pier(sr(35), norma(sr(44)-sr(26)), .35), .8, [-20, 14]); Z['linie'] = LN
    up_t = v[np.argmax(v[:, 2])]; dn_t = v[np.argmin(v[:, 2])]; siod = lambda c, sz_, od_: np.array([(lambda q: q+norma(n[cKDTree(v).query(q, k=5)[1]].mean(0))*od_)(v[cKDTree(v).query(c+W*u_-od_z*(u_/sz_)**2, k=4)[1]].mean(0)) for u_ in np.linspace(-sz_, sz_, 15) for od_z in [0.]]); wyg = lambda P: rowno(np.vstack([P[:1], g1(P, 1.2, axis=0, mode='nearest')[1:-1], P[-1:]]), 1.5)
    LN['p-wciecie-katowe'] = (wyg(siod(kat, 13., .45)), 1., [-14, 26]); LN['p-wciecie-wpustowe'] = (wyg(siod(I['wciecie'], 11., .45)), 1., [2, 30]); Z['punkty'] = {'p-biegun-gorny': (up_t+[0, 0, .5], [0, 0, 1], 5., [14, 30]), 'p-biegun-dolny': (dn_t-[0, 0, .5], [0, 0, -1], 5., [8, -12])}
    # ——— nerwy błędne na ścianach żołądka
    P3 = __import__('baza').Pow; import trimesh; Tm = trimesh.Trimesh(v, t, process=False)
    def na(P, od_=1.2, st=1): P = rowno(krzywa(P, 3.), 4.); P = P+W*st*14*np.sin(np.pi*np.linspace(0, 1, len(P)))[:, None]*(1 if od_ < 1 else .3); a_, _, fi = Tm.nearest.on_surface(P); a_ = a_+Tm.face_normals[fi]*od_; return np.vstack([a_[:1], g1(a_, 1.2, axis=0, mode='nearest')[1:-1], a_[-1:]])
    def pq(u, qq, str_):
        """punkt ściany: u – ułamek drogi wpust→odźwiernik wzdłuż krzywizny mniejszej, qq – odsunięcie ku większej"""
        a_ = np.array([np.interp(u, dl(I['M'])/dl(I['M'])[-1], I['M'][:, k_]) for k_ in range(3)]); b_ = np.array([np.interp(u, dl(I['G'])/dl(I['G'])[-1], I['G'][:, k_]) for k_ in range(3)]); return a_*(1-qq)+b_*qq+W*str_*30
    for k_, st in (('nerw_l', 1), ('nerw_p', -1)):
        wej = WPU-W*st*-7.5-DW_*4; gl = na([wej+DW_*2, pq(.10, .10, st), pq(.30, .10, st), pq(.52, .09, st), pq(.72, .14, st)], 1.2, st); Z[k_] = [gl]+[na([gl[int(len(gl)*a_)], pq(b_, .22, st), pq(c_, qe, st)], .9, st) for a_, b_, c_, qe in ((.08, .30, .38, .42), (.30, .34, .46, .46), (.52, .46, .58, .46), (.74, .62, .70, .5), (.95, .78, .84, .5))]
    Z['rzut'] = None; return Z
def ulamek(v, t, M, G):
    """0 na krzywiźnie mniejszej, 1 na większej – ułamek drogi po powierzchni"""
    from wlokna import _graf, _odl
    A = _graf(v, t); r = []
    for L in (M, G): i = np.unique(cKDTree(v).query(rowno(L, 1.))[1]); r.append(gladkie(_odl(A, i), t, 14))
    return r[0]/(r[0]+r[1]+1e-6), r[0]
def sciany(Z, h=1.0):
    """śluzówka z fałdami, mięśniówka, zwieracz, bańka powietrzna; model otwarty = tylna połowa (przód zdjęty)"""
    S, D, I = zoladek(h, True); X = S.punkty(); k = (D > -19) & (D < 2.5); x = X[k]; hq, hM = ulamek(Z['v'], Z['t'], I['M'], I['G']); dq, jq = cKDTree(Z['v']).query(x, k=4); wq = 1/(dq+.4); q_h = (hq[jq]*wq).sum(1)/wq.sum(1); dM_ = (hM[jq]*wq).sum(1)/wq.sum(1); cie = I['ciecie'][k]; S0 = Siatka3(Z['S'][0], np.array(Z['S'][0])+1, Z['S'][2]); S0.k = Z['S'][1]; g = probka(S0, Z['g'], x); d1, i1 = cKDTree(I['M']).query(x); d2, i2 = cKDTree(I['G']).query(x); q = d1/(d1+d2+1e-6); mid = (d2*(I['M'][i1]@W)+d1*(I['G'][i2]@W))/(d1+d2+1e-6); c = x@W-mid; a = (x-PYL)@I['T_pyl']; ra = np.linalg.norm(x-PYL-a[:, None]*I['T_pyl'], axis=1); py = np.exp(-((a+3.2)/3.2)**2)*(ra < 22); st = np.sign(c)
    sm = lambda a_, b_, y: np.clip((y-a_)/(b_-a_), 0, 1)**2*(3-2*np.clip((y-a_)/(b_-a_), 0, 1))
    wm = 1.7+.8*sm(60, 25, g)+1.7*py; ws = 1.7+.4*sm(60, 25, g)-.2*py
    # fałdy: 8–10 na ścianę, wężykowate, najwyższe przy krzywiźnie mniejszej, ku większej niższe i połączone skośnymi mostkami (s. 236)
    q0 = q; q = q_h; rng = np.random.default_rng(4); fa = rng.uniform(0, 6.28, 12); fal = lambda k_, l: np.sin(x@np.array(l)*k_+fa[int(k_*100) % 12]); gg = g+6*fal(.05, [.6, .5, .6])
    faza = (q-.12)/.108+.16*np.sin(gg/8.5+q*7+st*1.3)*sm(.10, .3, q)+.09*np.sin(gg/4.1+q*13)+.12*sm(.35, .7, q)*np.sin(gg/13.+q*21); fold = np.abs(np.cos(np.pi*faza))**2.4*sm(3.5, 7.5, dM_)
    H = np.interp(q, [0, .12, .3, .55, .8, 1], [6.2, 6.2, 5.8, 5.0, 4.4, 3.8]); dno = (x-I['wciecie'])@norma(np.array([0, 0, 1.])-W*W[2]); H = H*np.interp(dno, [0, 14, 34], [1, .85, .62])*np.interp(g, [4, 10, 26, 55], [0, .30, .50, 1.])*np.interp(np.linalg.norm(x-WPU, axis=1), [15, 36], [.10, 1])
    most = np.abs(np.cos(np.pi*(g/21.+q*5.3*st+.25*np.sin(q*24))))**7*sm(.30, .55, q)*.62; fold = np.maximum(fold, most*(1-.3*fold)); wys = H*fold*sm(1.5, 6.5, np.abs(c))
    F = lambda f: (lambda A: (A.__setitem__(k, f), A)[1])(np.full(S.k, 9., 'f4')); d = D[k]
    zew = np.full(S.k, 9., 'f4'); W1 = np.maximum(d, -d-wm); W2 = np.maximum(d+wm+.02, -d-(wm+ws+wys)); wn = d+wm+ws+wys      # wnętrze (światło) < 0
    otw = np.maximum(c-1., cie); r = {}
    def sm_(f, skala, tr, lam=.55): A = np.full(S.k, 6., 'f4'); A[k] = np.clip(f, -6, 6); v, t = S.pow(gf(A, lam)); v, t = bez_okruchow(v, t, .02); return wygladz(v, t, skala), t
    r['miesnie'] = sm_(np.maximum(W1, otw), .7, 0); r['sluzowka'] = sm_(np.maximum(W2, otw), .55, 0)
    zw = np.maximum(W1, np.abs(a+3.5)-5.); zw = np.maximum(np.maximum(zw, ra-19), cie); r['zwieracz'] = sm_(zw, .6, 0)
    b_ = np.maximum(gf(np.clip(D, -12, 9)+4.6, 1.6/h), 1137-X[..., 2]); v, t = S.pow(b_); r['banka'] = (wygladz(*bez_okruchow(v, t), 1.5), t) if False else (lambda q_: (wygladz(*q_, 1.5), q_[1]))(bez_okruchow(v, t))
    # pola na śluzówce modelu otwartego
    v, t = r['sluzowka']; dm, im = cKDTree(I['M']).query(v); dg, ig = cKDTree(I['G']).query(v); qv = dm/(dm+dg+1e-6); gv = probka(S0, Z['g'], v); av = (v-PYL)@I['T_pyl']; Dv = probka(S, D, v); wew = Dv+2.6+.8*sm(60, 25, gv)+1.5*np.exp(-((av+3.2)/3.2)**2); kat, nk = Z['F']['od']; odz = (v-kat)@nk; rw = np.linalg.norm(v-WPU, axis=1); m = np.minimum; wn_ = np.clip(-Dv-(1.7+.8*sm(60, 25, gv)+1.7*np.exp(-((av+3.2)/3.2)**2))-.55, -2, 2)*2; od_ = m(odz-7*np.clip(qv-.3, 0, 1), 100-gv); gl = lambda F_: rozmyte(bez_wysp(gladkie(F_, t, 3), t, 700), v, 3.)
    r['laty'] = {'p-droga-zoladkowa': (gl(m(m(14.5-np.minimum(cKDTree(Z['M']).query(v)[0], np.linalg.norm(v-I['kat'], axis=1)-1), wn_), m(gv-8, rw-8))), [-10, 30]), 'p-gruczoly-wpustowe': (rozmyte(bez_wysp(m(m(20-rw, np.clip((-Dv-2.1)*3, -3, 3)), (v-WPU)@DW_+1.5), t, 1500), v, 4.5, 3), [0, 30]), 'p-gruczoly-dna': (gl(m(m(rw-20, wn_), -od_-1)), [6, 26]), 'p-gruczoly-odzwiernikowe': (gl(m(m(od_, wn_), gv-6)), [-10, 24]), 'p-zastawka-odzwiernika': (m(m(5.2-np.abs(av+3.6), wn_+.2), 16-np.linalg.norm(v-PYL, axis=1)), [-20, 28]), 'p-fald-wpustowy': (m(m(9.5-np.linalg.norm(v-(I['wciecie']+DW_*5), axis=1), wn_), 9.), [-10, 34])}
    r['S'] = (S.x0, S.k, S.h); return r
import re as re_
if __name__ == '__main__':
    Z = wszystko(); v, t, n = Z['v'], Z['t'], Z['n']; Z['sciany'] = sciany(Z); pickle.dump(Z, open(T3+'/cache/pok_zol_brzuch.pkl', 'wb')); print('objętość', Z['obj']); from zol_podglad import rysuj; ve, te = wczytaj('Esophagus'); vd, td = wczytaj('Duodenum'); KOL = ['e4572e', 'f3a712', '7cb518', '2a9d8f', '3a86ff', '8338ec', 'd6538f', '9c6644', '5fa8d3', 'c9ada7']
    def gr(ids): return [(v, t, 'd9a090', 1)]+[(*przytnij(v+n*.5, t, Z['laty'][i][0]), KOL[j], 1) for j, i in enumerate(ids)]
    ln = [(*rurka(P, r, 6), '2050c0', 1) for P, r, w in Z['linie'].values()]+[(*rurka(P, .9, 6), 'e0b020', 1) for k in ('nerw_l', 'nerw_p') for P in Z[k]]+[(*elipsoida(x, (3, 3, 3)), '208040', 1) for x, *_ in Z['punkty'].values()]
    w3 = ['0,10,35,-140,1095,150', '-15,40,35,-140,1095,150', '180,-15,35,-140,1095,150']; r = Z['sciany']; print({k: len(r[k][1]) for k in ('miesnie', 'sluzowka', 'zwieracz', 'banka')})
    rysuj(T3+'/podglad/pz/zol2.png', gr(['p-zoladek-czesc-odzwiernikowa', 'p-dno-zoladka', 'p-zoladek-czesc-wpustowa', 'p-trzon-zoladka'])+ln+[(ve, te, 'c8a090', 1)], w3, 600); rysuj(T3+'/podglad/pz/zol3.png', gr([i for i in Z['laty'] if 'pole' in i or 'siodlo' in i or 'kolano' in i or 'jama' in i][:10]), w3, 600)
    n2 = normalne(*r['sluzowka']); rysuj(T3+'/podglad/pz/zol4.png', [(*r['miesnie'], 'b04a40', 1), (*r['sluzowka'], 'eaa39a', 1)], ['-10,34,35,-140,1095,150', '10,15,35,-140,1095,150', '-10,34,-5,-150,1072,60'], 700)
    rysuj(T3+'/podglad/pz/zol5.png', [(*r['miesnie'], 'b04a40', 1), (*r['sluzowka'], 'eaa39a', 1)]+[(*przytnij(r['sluzowka'][0]+n2*.3, r['sluzowka'][1], F), KOL[j], 1) for j, (F, w) in enumerate(r['laty'].values())], ['-10,34,35,-140,1095,150', '-10,34,-5,-150,1072,60'], 700)
