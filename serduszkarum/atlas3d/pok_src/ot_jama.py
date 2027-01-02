"""Jama brzuszna C (woksele), przestrzeń zaotrzewnowa RP, worek otrzewnej W oraz mapy: przód (yp), tył (yt) – cache/ot/jama.pkl"""
from ot_baza import *
from scipy.ndimage import grey_opening, grey_closing, gaussian_filter
def licz():
    B = pickle.load(open(KO+'wok.pkl', 'rb')); M = B['miesnie']; W = B['kosci'].copy()
    for v in M.values(): W |= v
    P = S.punkty(); X, Y, Z = S.osie(); yc = np.interp(Z, [742, 830, 880, 930, 1204], [-92, -95, -120, -150, -150]); nt = 256; th = np.linspace(0, 2*np.pi, nt, endpoint=False); r = np.arange(0, 190, 1.); G = np.zeros((nt, S.k[2]))
    for k in range(S.k[2]):
        x = r[:, None]*np.cos(th); y = yc[k]+r[:, None]*np.sin(th); i = np.clip(np.round((x-S.x0[0])/H).astype(int), 0, S.k[0]-1); j = np.clip(np.round((y-S.x0[1])/H).astype(int), 0, S.k[1]-1); w = W[i, j, k]; w[:6] = False; G[:, k] = np.where(w.any(0), r[w.argmax(0)], 189)
    T = np.tile(G, (3, 1)); T = grey_opening(T, size=(23, 1)); T2 = grey_opening(T, size=(1, 17)); lo = Z < 860; T = np.where(lo[None], np.minimum(T, T2), T); T = gaussian_filter(T, (3, 1.5)); G = T[nt:2*nt]
    d = P[..., 0]; e = P[..., 1]-yc; R_ = np.hypot(d, e); a = (np.arctan2(e, d) % (2*np.pi))/(2*np.pi)*nt; k = np.broadcast_to(np.arange(S.k[2]), R_.shape); a0 = np.floor(a).astype(int) % nt; u = a-np.floor(a); L = G[a0, k]*(1-u)+G[(a0+1) % nt, k]*u; lim = R_ < L+3
    lim &= P[..., 2] > 786
    f = lim & ~W; fr = edt(f)*H; g = fr > 3.5; l, n = label(g); c = np.bincount(l.ravel()); c[0] = 0; C = l == c.argmax(); C = edt(~C)*H < 4.2; C &= ~W
    org = np.logical_or.reduce([B[k] for k in POK if k != 'p-przelyk'])
    C |= bd(B['p-watroba']|B['p-sledziona']|B['p-zoladek'], iterations=1) & (P[..., 2] > 1050) & ~M['przepona']
    g_ = M['przepona']; zt = np.where(g_.any(2), Z[S.k[2]-1-g_[:, :, ::-1].argmax(2)], -1); srodek = edt(zt < 0, return_distances=False, return_indices=True); zt = zt[tuple(srodek)]; C &= P[..., 2] < np.where((zt > 1100)[..., None], zt[..., None], 1150)-1
    C |= bd(org | B['nerka'], iterations=1) & (P[..., 2] > 806) & (P[..., 2] < 1176)
    C = bc(np.pad(C, 6), iterations=3)[6:-6, 6:-6, 6:-6]; C = gf(C.astype('f4'), 1.3) > .5; l, n = label(C); C = l == np.bincount(l[l > 0]).argmax(); return B, C, W
def mapy(B, C):
    """worek otrzewnej: tył yt(x,z), przód yp(x,z), dno miednicy zd(x,y)"""
    X, Y, Z = S.osie(); P = S.punkty(); XX, ZZ = np.meshgrid(X, Z, indexing='ij'); duzo = 99.
    rmin = lambda m: np.where(m.any(1), Y[m.argmax(1)], duzo); rmax = lambda m: np.where(m.any(1), Y[S.k[1]-1-m[:, ::-1].argmax(1)], -999.)
    ys, yp = rmax(C), rmin(C); D = B['p-dwunastnica'].copy(); D &= ~((P[..., 2] > 1052) & (P[..., 1] < -128)); retro = {k: B[k] for k in ('nerka', 'nadnercze', 'aorta', 'zyla-glowna', 'moczowod', 'p-trzustka', 'p-okreznica-wstepujaca', 'p-okreznica-zstepujaca')}; retro['p-dwunastnica'] = D
    m = np.logical_or.reduce(list(retro.values())) & C & (P[..., 2] > 860); y = np.minimum(ys, rmin(m)-1.5); y = np.where(C.any(1), y, np.nan)
    ok = np.isfinite(y); ix = edt(~ok, return_distances=False, return_indices=True); y = y[tuple(ix)]; y = grey_opening(y, size=(5, 5)); y = np.minimum(gf(y, 2.2), y+2.5); yt = gf(np.minimum(y, np.where(ok, np.minimum(ys, rmin(m)-1), 99)), .8)
    XY = np.meshgrid(X, Y, indexing='ij'); q = B['pecherz-moczowy']; zq = np.where(q.any(2), Z[S.k[2]-1-q[:, :, ::-1].argmax(2)], -99); F = 823+np.clip(np.clip(np.abs(XY[0])-18, 0, 99)**1.25*.28, 0, 13)+np.clip(XY[1]+46, 0, 60)*.9; je = B['p-jelito-krete']|B['p-jelito-czcze']|B['p-okreznica-esowata']; zj = np.where(je.any(2), Z[je.argmax(2)], 999.); F = np.maximum(F, zq+2.); F = np.where(XY[1] < -118, np.maximum(F, 806), F); F = np.where((XY[1] < -112) & (np.abs(XY[0]) < 40), np.maximum(F, 812), F); F = np.where(XY[1] < -114, np.minimum(F, np.maximum(minimum_filter(zj, 5)-3, 806)), F); zd = np.maximum(gf(F, 2.), np.where(edt(zq < 0) < 3.2, gf(zq[tuple(edt(zq < 0, return_distances=False, return_indices=True))], .8)+2.6, -99))-10*np.exp(-((XY[1]+52)/7.)**2)*np.exp(-(XY[0]/25)**4)
    RP = C & ((P[..., 1] > yt[:, None, :]) | (P[..., 2] < zd[:, :, None])); RP &= ~bd(B['p-sledziona'] | B['p-watroba'], iterations=1) | (P[..., 2] < 900); RP &= ~((P[..., 1] > yt[:, None, :]) & (P[..., 2] < 868) & (P[..., 2] > zd[:, :, None]) & (P[..., 1] < -20)); 
    l, n = label(RP); cc = np.bincount(l.ravel()); cc[0] = 0; RP = np.isin(l, np.where(cc > .03*cc.max())[0]) & (l > 0); Wo = C & ~RP; l, n = label(be(Wo)); cc = np.bincount(l.ravel()); cc[0] = 0; Wo = bd(l == cc.argmax()) & Wo
    return dict(C=C, RP=RP, W=Wo, yt=yt, yp=yp, ys=ys, zd=zd, retro=m)
if __name__ == '__main__':
    import sys; sys.path.insert(0, KO); B, C, W = licz(); Q = mapy(B, C); pickle.dump(Q, open(KO+'jama.pkl', 'wb'), -1); print({k: int(v.sum()*8/1000) for k, v in Q.items() if v.ndim == 3}); print('jama brzuszna', int(C.sum()*8/1000), 'cm3'); np.save(KO+'C.npy', C); org = np.logical_or.reduce([B[k] for k in POK]); print({k: round(float((B[k] & ~C).sum()/B[k].sum()), 2) for k in POK+['nerka', 'nadnercze', 'pecherz-moczowy', 'aorta', 'zyla-glowna', 'moczowod']})
    from rys import kaf; m = np.logical_or.reduce(list(B['miesnie'].values())); kaf([(Q['RP'], (150, 110, 40)), (Q['W'], (60, 120, 140)), (m, (140, 60, 60)), (B['kosci'], (200, 200, 190)), (be(org), (210, 180, 60)), (org & Q['RP'], (240, 140, 30)), (B['nerka'], (80, 160, 80)), (B['pecherz-moczowy'], (200, 200, 60)), ((org|B['nerka']) & ~C, (255, 0, 255))], wyj='ot_c.png')
