"""Bryły płuc i opłucnej regionu klatka: segmenty (własny podział według gałęzi oskrzeli i opisu w Bochenku), łatki powierzchni, wyciski, worek opłucnej, zachyłki.
bryly() -> {id obiektu: dict(v, t, id, s, bar, mat, tr)}  – siatki gęste, mm"""
from kl_pole import *
KN = np.array([(-10, 1312), (-20, 1305), (-35, 1296), (-45, 1284), (-60, 1267), (-75, 1246), (-90, 1222), (-115, 1195), (-130, 1173), (-142, 1166), (-160, 1158), (-180, 1150), (-205, 1140)], float)[::-1]
from scipy.interpolate import PchipInterpolator as _P
_f = _P(KN[:, 0], KN[:, 1])
def sk(X, Y, Z, z):
    """szczelina skośna (> 0 nad nią): z tyłu wyrostek kolczysty Th3, z przodu VI żebro w linii przymostkowej"""
    y = np.clip(Y, -205, -10); m = (_f(np.clip(y+1, -205, -10))-_f(np.clip(y-1, -205, -10)))/2; return (Z-_f(y)-2.2*np.sin(X/17.+Y/29.))/np.sqrt(1+m*m)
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
    gr = {'9': (-42, 24), '8': (24, 108), '7': (108, 186), '10': (186, 318)} if z < 0 else {'9': (-42, 30), '8': (30, 122), '7': (122, 174), '10': (174, 318)}
    for k, (p, q) in gr.items(): c, r = (p+q)/2, (q-p)/2; e = np.abs((a-c+180) % 360-180)-r+4*np.sin(Z/17.+c); W[k] = M(dol, np.radians(np.clip(e, -60, 60))*R)
    return {f'o-s{k}-{s}': W[k] for k in sorted(W, key=int)}
def plat_pole(X, Y, Z, z, nr):
    """płat wprost ze szczelin (< 0 wewnątrz): 1 górny, 2 środkowy, 3 dolny"""
    f = sk(X, Y, Z, z)
    if nr == 3: return f
    if z > 0: return -f
    h = poz(X, Y, Z); return np.maximum(-f, -h if nr == 1 else h)
WCIECIE = np.array([(1130, 34), (1160, 34), (1172, 36), (1184, 43), (1200, 52), (1214, 50), (1226, 36), (1238, 22), (1250, 16), (1380, 8)], float)      # brzeg przedni płuca lewego: z -> x; wcięcie sercowe na wysokości IV–V przestrzeni (s. 95, 152)
def bez_wypustek(D, X, Y, Z, z):
    x = X*z; m = (x < 36) & (Z < 1172) & (Y > -66)      # wypustki między żebrami a kręgami przy podstawie: otwarcie kulą 8 mm
    K = D < -8
    from scipy.ndimage import distance_transform_edt as edt
    D = np.where(m, np.maximum(D, edt(~K)*2.-9.), D)
    return D
def przytnij_przod(D, X, Y, Z, z, W):
    """brzeg przedni płuca lewego: cienki płat między sercem a ścianą klatki (baza ma tu serce tuż przy żebrach), od przodu ucięty linią brzegu z wcięciem sercowym"""
    if z < 0: return D
    pl = np.maximum.reduce([W['wn']+5.5, -W['wn']-14., 3.2-W['sciana'], *[q+0*W['wn'] for q in (np.interp(Z, *WCIECIE.T)-X, Y+118, np.abs(Z-1214)-44)]]); pl = gf(pl.astype('f4'), 1.); D = gmin(D, pl, 7.)
    g = (np.interp(Z, *WCIECIE.T)-X)*.9; return np.maximum(D, np.where(Y < -112, g, g-(Y+112)*.8))
PLATY = {'o-plat-gorny-p': (1, 2, 3), 'o-plat-srodkowy': (4, 5), 'o-plat-dolny-p': (6, 7, 8, 9, 10), 'o-plat-gorny-l': (1, 2, 3, 4, 5), 'o-plat-dolny-l': (6, 7, 8, 9, 10)}
def siec(S, F, skala=1.4, okr=.03): v, t = S.pow(gf(F.astype('f4'), .7)); v, t = bez_okruchow(v, t, okr); return wygladz(v, t, skala), t
def probka(S, F, P):
    """wartość pola w punktach (trójliniowo)"""
    from scipy.ndimage import map_coordinates as mc
    return mc(F.astype('f4'), ((np.asarray(P)-S.x0)/S.h).T, order=1, mode='nearest')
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
