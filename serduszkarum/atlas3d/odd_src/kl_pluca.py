"""Bryły płuc i opłucnej regionu klatka: segmenty (własny podział według gałęzi oskrzeli i opisu w Bochenku), łatki powierzchni, wyciski, worek opłucnej, zachyłki.
bryly() -> {id obiektu: dict(v, t, id, s, bar, mat, tr)}  – siatki gęste, mm"""
from kl_pole import *
from scipy.spatial import cKDTree
# szczelina skośna jest skręcona (śmigło): na powierzchni żebrowej wg żeber (s. 154–155: wyrostek kolczysty Th3 → IV żebro → linia pachowa: 4. przestrzeń → sutkowa: 5. przestrzeń → przymostkowa: chrząstka VI), przyśrodkowo od górno-tylnego do dolnego brzegu wnęki (s. 105–106)
KNB = np.array([(-10, 1312), (-20, 1306), (-35, 1297), (-45, 1288), (-60, 1273), (-75, 1259), (-90, 1243), (-115, 1213), (-130, 1196), (-142, 1184), (-160, 1169.5), (-180, 1160), (-205, 1150)], float)[::-1]
KNP = np.array([(-10, 1312), (-20, 1306), (-35, 1296), (-45, 1285), (-60, 1267), (-70, 1250), (-85, 1223), (-100, 1204), (-115, 1191), (-130, 1181), (-142, 1175), (-160, 1165), (-180, 1156), (-205, 1146)], float)[::-1]
from scipy.interpolate import PchipInterpolator as _P
_fb, _fp = _P(KNB[:, 0], KNB[:, 1]), _P(KNP[:, 0], KNP[:, 1])
def _f(y, X): w = np.clip((np.abs(X)-45)/50., 0, 1); w = w*w*(3-2*w); p = _fp(y); return p+w*(_fb(y)-p)
def sk(X, Y, Z, z):
    """szczelina skośna (> 0 nad nią)"""
    y = np.clip(Y, -205, -10); m = (_f(np.clip(y+1, -205, -10), X)-_f(np.clip(y-1, -205, -10), X))/2; return (Z-_f(y, X)-2.0*np.sin(X/17.+Y/29.))/np.sqrt(1+m*m)
def poz(X, Y, Z):
    """szczelina pozioma (> 0 nad nią): pachowa środkowa IV przestrzeń, z przodu koniec mostkowy IV chrząstki żebrowej"""
    return Z-(1238+(Y+90)*.07)-2.2*np.sin(X/15.+Y/41.)
def podzial(X, Y, Z, z):
    """id segmentu -> pole (< 0 wewnątrz), bez granicy płuca"""
    s = 'l' if z > 0 else 'p'; x = X*z; f = sk(X, Y, Z, z); w1 = 2.2*np.sin(x/13.+Z/19.); w2 = 2.0*np.sin(Y/14.+x/21.); W = {}; M = np.maximum
    gor = -f; szcz = -(Z-1303-np.where(Y > -90, (Y+90)*(.5 if z > 0 else .33), (Y+90)*.18)-w2)/1.07; tyl = -(Y+85-(x-60)*.06-w1)      # szczytowy nad, tylny za
    if z < 0: h = poz(X, Y, Z); u = M(gor, -h); d = M(gor, h); b = -(x-70-(Y+140)*.10-w1); W['4'] = M(d, b); W['5'] = M(d, -b)
    else: j = Z-1252-(Y+90)*.13-w2; u = M(gor, -j); d = M(gor, j); b = -(Z-1219-(x-80)*.10-w2); W['4'] = M(d, b); W['5'] = M(d, -b)
    W['1'] = M(u, szcz); W['2'] = M(M(u, -szcz), tyl); W['3'] = M(M(u, -szcz), -tyl)
    g6 = -(Z-1219-(Y+60)*.10-w1); W['6'] = M(f, g6); dol = M(f, -g6); cx, cy = (50., -58.) if z < 0 else (70., -58.); a = np.degrees(np.arctan2(-(Y-cy), x-cx)) % 360; R = np.hypot(x-cx, Y-cy)    # 0 bok, 90 przód, 180 przyśrodkowo, 270 tył
    gr = {'9': (-46, 22), '8': (22, 88), '7': (88, 184), '10': (184, 314)} if z < 0 else {'9': (-48, 32), '8': (32, 126), '7': (126, 168), '10': (168, 312)}
    for k, (p, q) in gr.items(): c, r = (p+q)/2, (q-p)/2; e = np.abs((a-c+180) % 360-180)-r+4*np.sin(Z/17.+c); W[k] = M(dol, np.radians(np.clip(e, -60, 60))*R)
    return {f'o-s{k}-{s}': W[k] for k in sorted(W, key=int)}
def plat_pole(X, Y, Z, z, nr):
    """płat wprost ze szczelin (< 0 wewnątrz): 1 górny, 2 środkowy, 3 dolny"""
    f = sk(X, Y, Z, z)
    if nr == 3: return f
    if z > 0: return -f
    h = poz(X, Y, Z); return np.maximum(-f, -h if nr == 1 else h)
WCIECIE = np.array([(1130, 36), (1160, 36), (1172, 37), (1180, 40), (1190, 49), (1200, 57), (1210, 58), (1220, 50), (1229, 34), (1238, 22), (1248, 19), (1262, 22), (1280, 20), (1292, 24), (1304, 32), (1380, 8)], float)      # brzeg przedni płuca lewego: z -> x (1–1,5 cm od linii granicznej opłucnej; s. 153); wcięcie sercowe na wysokości IV–V przestrzeni, poniżej język
BRZ_P = np.array([(1130, 16), (1180, 16), (1200, 14), (1230, 12.5), (1280, 12), (1292, 18), (1306, 26), (1322, 0), (1380, 0)], float)      # brzeg przedni płuca prawego: wzdłuż prawego brzegu mostka od II do VI chrząstki
def bez_wypustek(D, X, Y, Z, z):
    x = X*z; m = (x < 36) & (Z < 1172) & (Y > -66)      # wypustki między żebrami a kręgami przy podstawie: otwarcie kulą 8 mm
    K = D < -8
    from scipy.ndimage import distance_transform_edt as edt
    D = np.where(m, np.maximum(D, edt(~K)*2.-9.), D)
    return D
def wygladz_przykregowo(D, X, Y, Z, z):
    """dołki po głowach żeber i szczeliny między nimi przy kręgosłupie zasklepione, brzeg przedni bez guzków"""
    from scipy.ndimage import distance_transform_edt as edt, binary_closing as clo
    x = X*z; w = np.clip((54-x)/14., 0, 1)*np.clip((Y+76)/12., 0, 1); w = (w*w*(3-2*w)).astype('f4'); K = D < 0; r = np.any(w > 0, (1, 2)); i0, i1 = np.where(r)[0][[0, -1]]; i0, i1 = max(i0-8, 0), min(i1+9, len(r)); q = K[i0:i1]
    kc = clo(np.pad(q, 9), structure=np.ones((3, 3, 3), bool) & (np.add.outer(np.add.outer(np.abs(np.arange(3)-1), np.abs(np.arange(3)-1)), np.abs(np.arange(3)-1)) < 3), iterations=6)[9:-9, 9:-9, 9:-9]; d = np.where(kc, -edt(kc), edt(~kc))*2.; d = gf(np.clip(d, -14, 14).astype('f4'), 2.6)+.6; W_ = w[i0:i1]
    D = D.copy(); D[i0:i1] = D[i0:i1]*(1-W_)+W_*np.where(np.abs(D[i0:i1]) > 13.5, D[i0:i1], d)
    if z > 0: w = np.clip((46-x)/10., 0, 1)*np.clip((-128-Y)/10., 0, 1)*np.clip((Z-1232)/6., 0, 1); D = D*(1-w)+w*np.where(np.abs(D) > 15, D, gf(np.clip(D, -15, 15).astype('f4'), 1.8)-.5)
    return D
def domknij(D, X, Y, Z, z, r=6):
    """domknięcie szczelin pola przy kręgosłupie (kula ok. 2r mm)"""
    from scipy.ndimage import distance_transform_edt as edt, binary_closing as clo
    x = X*z; w = np.clip((60-x)/14., 0, 1)*np.clip((Y+76)/12., 0, 1); w = (w*w*(3-2*w)).astype('f4'); q = np.pad(D < 0, 9); kc = edt(edt(~q) <= r) > r; kc = kc[9:-9, 9:-9, 9:-9]; d = np.where(kc, -edt(kc), edt(~kc))*2.; d = gf(np.clip(d, -14, 14).astype('f4'), 1.6); return D*(1-w)+w*np.where(np.abs(D) > 13.5, D, d)
def przytnij_przod(D, X, Y, Z, z, W):
    """brzeg przedni płuca lewego: cienki płat między sercem a ścianą klatki (baza ma tu serce tuż przy żebrach), od przodu ucięty linią brzegu z wcięciem sercowym"""
    K = BRZ_P if z < 0 else WCIECIE; xb = np.interp(Z, *K.T)
    if z > 0: pl = np.maximum.reduce([W['wn']+4.5, 2.7-W['sciana'], W['sciana']-13.5, -3.2-W['srod'], *[q+0*W['wn'] for q in (xb-X, Y+118, 1168-Z, Z-1302)]]); pl = gf(pl.astype('f4'), .8)-.4; D = gmin(D, pl, 6.)
    g = (xb-X*z)*.9; return np.maximum(D, np.where(Y < -112, g, g-(Y+112)*.8))
PLATY = {'o-plat-gorny-p': (1, 2, 3), 'o-plat-srodkowy': (4, 5), 'o-plat-dolny-p': (6, 7, 8, 9, 10), 'o-plat-gorny-l': (1, 2, 3, 4, 5), 'o-plat-dolny-l': (6, 7, 8, 9, 10)}
def siec(S, F, skala=1.4, okr=.03): v, t = S.pow(gf(F.astype('f4'), .7)); v, t = bez_okruchow(v, t, okr); return wygladz(v, t, skala), t
def probka(S, F, P):
    """wartość pola w punktach (trójliniowo)"""
    from scipy.ndimage import map_coordinates as mc
    return mc(np.asarray(F, 'f4'), ((np.asarray(P)-S.x0)/S.h).T, order=1, mode='nearest')
def przytnij(v, t, f):
    """część siatki, gdzie f > 0; brzeg gładki (cięcie trójkątów po izolinii)"""
    v = np.asarray(v, float); f = np.where(np.abs(f) < 1e-6, 1e-6, f); V = [v]; n = len(v); T = []; pam = {}; q = [n]
    dod = []
    def e(a, b):
        k = (a, b) if a < b else (b, a)
        if k not in pam: u = f[a]/(f[a]-f[b]); pam[k] = q[0]; q[0] += 1; dod.append(v[a]+(v[b]-v[a])*u)
        return pam[k]
    p = f[t] > 0; c = p.sum(1); T.append(t[c == 3])
    N = []
    for i in np.where((c == 1) | (c == 2))[0]:
        a, b, d = t[i]
        for _ in range(3):
            if c[i] == 1 and f[a] > 0 or c[i] == 2 and f[a] < 0: break
            a, b, d = b, d, a
        x, y = e(a, b), e(a, d)
        if c[i] == 1: N.append((a, x, y))
        else: N += [(x, b, d), (x, d, y)]
    v2 = np.concatenate([v, np.array(dod).reshape(-1, 3)]); t2 = np.concatenate([T[0], np.array(N, 'i8').reshape(-1, 3)]); return zwarta(v2, t2)
def bez_wysp(f, t, ile=260):
    """małe dziury i okruchy podziału (wyspy o jednym znaku) przyłączone do otoczenia"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    f = np.array(f, float); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); p = f > 0; m = p[e[:, 0]] == p[e[:, 1]]; n, l = cc(coo_matrix((np.ones(m.sum()), (e[m, 0], e[m, 1])), shape=(len(f),)*2), False); c = np.bincount(l); z = c[l] < ile
    if (p & ~z).any(): f[z] = np.where(p[z], -.4, .4)
    return f
def brzeg_gladki(a, t, v, N, ile=14):
    """wygładza brzeg łatki wzdłuż pętli brzegowych i dociąga go z powrotem do powierzchni v (normalne N)"""
    from scipy.spatial import cKDTree
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, c = np.unique(e, axis=0, return_counts=True); b = u[c == 1]
    if not len(b): return a
    s = {}
    for i, j in b: s.setdefault(int(i), []).append(int(j)); s.setdefault(int(j), []).append(int(i))
    k = np.array([i for i in s if len(s[i]) == 2]); n = np.array([s[i] for i in k]); a = np.array(a, float); T = cKDTree(v)
    for it in range(ile):
        a[k] = .4*a[k]+.3*(a[n[:, 0]]+a[n[:, 1]])
        if it % 4 == 3 or it == ile-1: j = T.query(a[k])[1]; m = N[j]; a[k] -= m*np.einsum('ij,ij->i', a[k]-v[j], m)[:, None]
    return a
def izolinie(v, t, f, min_dl=15.):
    """łamane f = 0 na siatce, od najdłuższej"""
    f = np.where(np.abs(f) < 1e-6, 1e-6, f); p = f[t] > 0; c = p.sum(1); sas = {}; pt = {}
    for i in np.where((c == 1) | (c == 2))[0]:
        k = []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            a, b = int(t[i, a]), int(t[i, b])
            if (f[a] > 0) != (f[b] > 0):
                q = (min(a, b), max(a, b)); k.append(q)
                if q not in pt: u = f[a]/(f[a]-f[b]); pt[q] = v[a]+(v[b]-v[a])*u
        sas.setdefault(k[0], []).append(k[1]); sas.setdefault(k[1], []).append(k[0])
    L = []; byl = set()
    for st in sorted(sas, key=lambda q: len(sas[q])):
        if st in byl: continue
        l = [st]; byl.add(st)
        while True:
            n = [q for q in sas[l[-1]] if q not in byl]
            if not n: break
            l.append(n[0]); byl.add(n[0])
        P = np.array([pt[q] for q in l]); zam = len(l) > 3 and l[0] in sas[l[-1]]
        if zam: P = np.vstack([P, P[:1]])
        d = np.linalg.norm(np.diff(P, axis=0), axis=1).sum()
        if d > min_dl: L.append((d, P, zam))
    return [(P, z) for d, P, z in sorted(L, key=lambda a: -a[0])]
def gladkie(f, t, ile=6):
    import swiatlo
    return swiatlo.rozmyj(np.asarray(f, float), t, ile, .6)
def odsun(v, t, n0, o): return v+n0*o

SEG_T = {'o-tps-szczytowa-p': 1, 'o-tps-przednia-p': 3, 'o-tps-tylna-gorna-p': 2, 'o-tps-tylna-dolna-p': 2, 'o-tps-boczna': 4, 'o-tps-przysrodkowa': 5, 'o-tps-szczytowa-l': 1, 'o-tps-tylna-l': 2, 'o-tps-przednia-zstepujaca': 3, 'o-tps-przednia-boczna': 3, 'o-tps-jezyczka-gorna': 4, 'o-tps-jezyczka-dolna': 5, 'o-tps-gorna-pd': 6, 'o-tps-podst-przysrodkowa': 7, 'o-tps-podst-przednia': 8, 'o-tps-podst-boczna': 9, 'o-tps-podst-tylna': 10}
def nr_seg(i): return int(i.split('-')[1][2:]) if i.startswith('o-os') and i[4].isdigit() else SEG_T.get(i)
def wsun(R, S, D_, zapas=2.4):
    """gałęzie segmentowe (oskrzela i tętnice) wsunięte do własnego segmentu, a wszystkie gałęzie obwodowe – pod powierzchnię płuca; dzieci idą za rodzicami"""
    from kl_rury import dl, gladz
    ST = {}
    for n, c in enumerate(R.L):
        z = 1 if c['s'] == 'L' else -1; P = np.array(c['P'], float); ST[n] = P.copy(); k = nr_seg(c['i']); obw = k or c['i'].startswith(('o-zms', 'o-zpd', 'o-tps-plata'))
        l = dl(P); L_ = max(l[-1], 1e-6)
        if c['od']:      # początek na (przesuniętej) osi rodzica
            r_, u = c['od']; q = R.L[r_]['P']; s = dl(q); g = np.array([np.interp(u*s[-1], s, q[:, a]) for a in range(3)]); e = g-P[0]; d = np.linalg.norm(e)
            if d > .3 and ((ST[r_].shape != q.shape) or np.abs(ST[r_]-q).max() > .3): P = P+e*(np.clip(1-l/max(10., 3.*d), 0, 1)**2)[:, None]
        if obw and len(P) > 3:
            D = D_[c['s']]; zap = zapas+c['r']; w0 = np.clip((l-6)/12., 0, 1); w1 = np.clip((l/L_-(.18 if c['cz'] else .3))/.25, 0, 1); ks = f"o-s{k}-{c['s'].lower()}" if k else None
            def pole_(Q):
                a = np.where(w0 > 0, probka(S, D, Q)+zap, -9.)
                if ks: a = np.maximum(a, np.where(w1 > 0, podzial(*Q.T, z)[ks]+zapas-.8, -9.))
                return a
            for it in range(70):
                f = pole_(P)
                if f.max() <= .05: break
                G = np.stack([pole_(P+np.eye(3)[a]*1.5)-pole_(P-np.eye(3)[a]*1.5) for a in range(3)], 1); G /= np.maximum(np.linalg.norm(G, axis=1), 1e-6)[:, None]; w = np.maximum(w0*(f > 0), 0)
                if ks: w = np.maximum(w, w1*(f > 0))
                m = -G*(np.clip(f, 0, 1.6)*w)[:, None]; m = np.apply_along_axis(lambda x: np.convolve(np.pad(x, 2, 'edge'), [.1, .22, .36, .22, .1], 'valid'), 0, m); m[0] = 0; P = P+m
            if len(P) > 6: K = P.copy(); P = gladz(P, None, 1.); P[0] = K[0]
        c['P'] = P

def rozsun(R):
    """tętnice i żyły odsunięte od oskrzeli (bez przenikania); wygładzone, początek i koniec swobodny"""
    from kl_rury import dl, gladz
    def gest(P, r): l = dl(P); u = np.linspace(0, l[-1], max(4, int(l[-1]/1.2))); return np.stack([np.interp(u, l, P[:, a]) for a in range(3)], 1), np.interp(u, l, r)
    A = {s: [gest(c['P'], c['r']) for c in R.L if not c['k'].get('kol') and not c['k'].get('l') and c['s'] in (s, 'S') and c['i'] != 'o-korzen-pluca'] for s in 'LP'}; T = {s: (cKDTree(np.vstack([a for a, _ in A[s]])), np.vstack([a for a, _ in A[s]]), np.concatenate([b for _, b in A[s]])) for s in A}; n = 0
    for c in R.L:
        if c['k'].get('kol') not in ('t', 'z') or c['i'] in ('o-gg-oskrzelowe-tylne', 'o-gg-oskrzelowe-przednie', 'o-zz-oskrzelowe', 'o-naczynia-tchawicy', 'o-pien-plucny') or c['s'] not in A: continue
        P = np.array(c['P'], float); r = c['r']; t, X, q = T[c['s']]; rr = np.minimum(r, 9.4); byl = False
        for gl_ in (1.7, .9, .5):      # odsunięcie i wygładzenie na przemian, coraz łagodniej
            for it in range(40):
                d, j = t.query(P, k=16); g = q[j]+rr[:, None]-d; k = g.argmax(1); g = g[np.arange(len(P)), k]; e = P-X[j[np.arange(len(P)), k]]; e /= np.maximum(np.linalg.norm(e, axis=1), 1e-6)[:, None]
                if g.max() < .25: break
                m = e*np.clip(g, 0, 1.2)[:, None]*.7; m = np.apply_along_axis(lambda x: np.convolve(np.pad(x, 2, 'edge'), [.12, .22, .32, .22, .12], 'valid'), 0, m) if len(P) > 4 else m; P = P+m
            if not it: break
            byl = True
            if len(P) > 6: P0 = P[0].copy(); P = gladz(P, None, gl_); P[0] = P0
        n += byl
        c['P'] = P; c['r'] = np.where(r > 9.4, 9.4+(r-9.4)*.5, r)
    for c in R.L:      # początki gałęzi z powrotem na osiach (przesuniętych) rodziców
        if not c['od'] or c['k'].get('kol') not in ('t', 'z'): continue
        r_, u = c['od']; q = R.L[r_]['P']; l = dl(q); g = np.array([np.interp(u*l[-1], l, q[:, a]) for a in range(3)]); P = np.array(c['P'], float); e = g-P[0]; d = np.linalg.norm(e)
        if d > .1: l = dl(P); c['P'] = P+e*(np.clip(1-l/max(8., 2.5*d), 0, 1)**2)[:, None]
    return n
