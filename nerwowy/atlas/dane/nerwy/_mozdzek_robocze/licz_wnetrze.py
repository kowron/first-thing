#!/usr/bin/env python3
"""Wnętrze móżdżku → bryly/mozdzek_wnetrze.npz: jądro zębate jako pofałdowany woreczek z wnęką, istota biała z blachami wchodzącymi w płaciki, poziomy przekrój przez jądra (po licz_mozdzek.py)."""
from licz_przekroj import *
ZEB = np.array([13.4, -53.6, 1509.8]); PR = np.array([5.4, 8.6, 4.5]); KA = np.radians(16)                                      # środek (x od linii pośrodkowej), półosie, skręt przodem ku środkowi
def zebate(x, y, z):
    """> 0 w blaszce jądra zębatego (mm od brzegu, w przybliżeniu)"""
    a, b, c = x-ZEB[0], y-ZEB[1], z-ZEB[2]; u = a*np.cos(KA)-b*np.sin(KA)*-1; w = -a*np.sin(KA)*1+b*np.cos(KA); r = np.sqrt((u/PR[0])**2+(w/PR[1])**2+(c/PR[2])**2)+1e-6; fi = np.arctan2(c/PR[2], u/PR[0]); la = np.arcsin(np.clip(w/PR[1]/r, -1, 1)); f = .125*np.sin(10*fi+11*la+1.4*np.sin(2*fi+la))*np.cos(la)**.35+.035*np.sin(5*fi-7*la); s = .46-np.abs(r-1-f)*4.6; wn = (-(u/PR[0])*.80-(w/PR[1])*.52+(c/PR[2])*.12)/r; return np.minimum(s, (.56-wn)*5)
def owal(x, y, z, c, r): return (1-np.sqrt(((x-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2))*min(r)
def czopowate(x, y, z): return np.maximum(owal(x, y, z, (8.0, -55.4, 1511.4), (1.5, 4.6, 1.7)), owal(x, y, z, (8.6, -51, 1511.8), (1.1, 3.2, 1.2)))
def kulkowate(x, y, z): return np.maximum.reduce([owal(x, y, z, c, (1.35, 1.45, 1.35)) for c in ((5.4, -56.4, 1511.9), (5.1, -53.2, 1512.5), (5.6, -50.2, 1512.3))])
def wierzchu(x, y, z): return owal(x, y, z, (2.3, -51.8, 1514.6), (1.65, 3.3, 1.8))
JAD = {'zebate': zebate, 'czopowate': czopowate, 'kulkowate': kulkowate, 'wierzchu': wierzchu}
if __name__ == '__main__':
    out = {}
    def siatka(f, lo, hi, kr, ile, gladko=4):
        g = [np.arange(a, b, kr) for a, b in zip(lo, hi)]; X = np.meshgrid(*g, indexing='ij'); v, t, *_ = measure.marching_cubes(np.pad(f(*X).astype('f4'), 1, constant_values=-1), 0.); v = (v-1)*kr+np.array(lo)+[X0, 0, 0]; m_ = trimesh.Trimesh(v, t, process=False); v, t = np.asarray(m_.vertices), np.asarray(m_.faces); t = t if m_.volume > 0 else t[:, ::-1]; v = M.wygladz(v, t, gladko, .35); n = M.normalne(v, t); return M.uprosc(v, t, ile, n)[:3] if len(t) > ile else (v, t, n)
    for k, lo, hi, kr, ile in (('zebate', (5, -65, 1503), (21, -42, 1517), .16, 15000), ('czopowate', (5.6, -62, 1508), (11, -46, 1515), .25, 900), ('kulkowate', (3, -59, 1509), (8, -47, 1515), .22, 1200), ('wierzchu', (.2, -56, 1512), (4.6, -47, 1517.4), .22, 700)): v, t, n_ = siatka(JAD[k], lo, hi, kr, ile, 3); out.update({k+'|v': v, k+'|t': t, k+'|n': n_, k+'|a': MP.zaciemnienie({'x': dict(v=v, t=t, n=n_)}, sila=1.2, zasieg=5.)['x']}); print(k, len(t), v.min(0).round(1), v.max(0).round(1), flush=True)
    # istota biała: ciało rdzenne i blachy w środku każdego płacika
    S0 = Z['S0']; x, y, z = np.meshgrid(*[(O0[k]+H*np.arange(N[k])).astype('f4') for k in range(3)], indexing='ij'); x = x-X0; tt, RR = kat(x, y, z); g_ = [granica(n_, x) for n_ in GR]; rob = robak_pol(x, tt); gr_ = [np.full(N, 30.), *g_, np.full(N, 300.)]; W3 = nd.gaussian_filter(S0, 1.6)-8.2; dg = np.pi/180
    for i in range(len(gr_)-1):
        s_ = np.abs(tt-.5*(gr_[i]+gr_[i+1]))*dg*RR; W3 = np.maximum(W3, np.minimum(np.minimum(S0-2.4, np.clip(1.15-.02*RR, .55, 1.15)-s_), np.abs(x)-1))
    for q in (.27, .73):
        for i in (3, 4): s_ = np.abs(tt-(gr_[i]+q*(gr_[i+1]-gr_[i])))*dg*RR; W3 = np.maximum(W3, np.minimum(np.minimum(S0-2.6, .6-s_), np.abs(x)-7))
    W3 = np.minimum(nd.gaussian_filter(W3, .6), x+.01); v, t, *_ = measure.marching_cubes(np.pad(W3.astype('f4'), 1, constant_values=-1), 0.); v = (v-1)*H+O0; m_ = trimesh.Trimesh(v, t, process=False); L = m_.split(only_watertight=False); m_ = max(L, key=lambda q: len(q.faces)); v, t = np.asarray(m_.vertices), np.asarray(m_.faces); t = t if m_.volume > 0 else t[:, ::-1]; v = M.wygladz(v, t, 4, .35); v[:, 0] = np.where(v[:, 0] < X0+.5, X0, v[:, 0]); n_ = M.normalne(v, t); a_, b_, c_ = M.uprosc(v, t, 26000, n_)[:3]; out.update({'rdzen|v': a_, 'rdzen|t': b_, 'rdzen|n': c_, 'rdzen|a': MP.zaciemnienie({'x': dict(v=a_, t=b_, n=c_)}, sila=1.2, zasieg=8.)['x']}); print('rdzen', len(b_), flush=True)
    # przekrój prawie poziomy przez jądra i konary
    ZP = lambda y_: 1511.2+(y_+53)*-.10; h2 = .1; oo = np.array([0., -70.]); nn_ = (np.array([55., 60])/h2).astype(int); XX, Y2 = np.meshgrid(oo[0]+(np.arange(nn_[0])+.5)*h2, oo[1]+(np.arange(nn_[1])+.5)*h2, indexing='ij'); Z2 = ZP(Y2); c_ = np.stack([(XX+X0-O0[0])/H, (Y2-O0[1])/H, (Z2-O0[2])/H]); ff = nd.map_coordinates(Z['F'], c_, order=3); s0 = nd.map_coordinates(nd.gaussian_filter(S0, 1.5), c_, order=1); mm = ff > 0; lb, _ = nd.label(mm); mm = lb == np.argmax(np.bincount(lb.ravel())[1:])+1; TK_ = cKDTree(Z['KON'])
    dkon = np.full(mm.shape, 9.); q_ = (XX > 2) & (XX < 26) & (Y2 < -52); dkon[q_] = TK_.query(np.c_[XX[q_]+X0, Y2[q_], Z2[q_]])[0]; jad = np.maximum.reduce([f_(XX, Y2, Z2) for f_ in JAD.values()]); rd = mm & ((s0 > 11) | (nd.distance_transform_edt(jad < 0)*h2 > 0) & False | (nd.distance_transform_edt(~(jad > 0))*h2 < 2.2) | (owal(XX, Y2, Z2, (14, -59, 1511), (7.5, 9, 9)) > 0) & (dkon < 14)); rd = nd.binary_closing(rd, iterations=12) & mm; rd = rd | (mm & (XX < 3.4) & (np.abs(Y2+48.5) < 5)); rd = nd.gaussian_filter(rd.astype('f4'), 6) > .5; rd &= mm
    br = mm & ~nd.binary_erosion(mm, iterations=2); P_ = np.argwhere(br & (XX > .6) & (dkon > 3.2)); P_ = P_[np.argsort(np.arctan2(P_[:, 1]*h2-15, P_[:, 0]*h2-12))]; U = oo+(P_+.5)*h2; wyb = [0]; 
    for i in range(1, len(U)):
        if min(np.linalg.norm(U[i]-U[j]) for j in wyb) > 5.2: wyb.append(i)
    dr_, ix = nd.distance_transform_edt(~rd, return_indices=True); PN = []
    for j in wyb:
        i_ = tuple(P_[j]); k_ = np.array([ix[0][i_], ix[1][i_]]); a0, b0 = oo+(k_+.5)*h2, U[j]; l_ = np.linalg.norm(b0-a0)
        if l_ < 3.2: continue
        bok_ = np.array([-(b0-a0)[1], (b0-a0)[0]])/l_*l_*.07*(1 if j % 2 else -1); PN.append(np.array([a0-(b0-a0)/l_*.6, .5*(a0+b0)+bok_, b0-(b0-a0)/l_*1.5]))
    dp = np.stack([cKDTree(np.c_[np.interp(np.linspace(0, 2, 60), [0, 1, 2], p[:, 0]), np.interp(np.linspace(0, 2, 60), [0, 1, 2], p[:, 1])]).query(np.c_[XX.ravel(), Y2.ravel()])[0].reshape(XX.shape) for p in PN]); kt = dp.argmin(0); SE = {f's{i}': ((kt == i) & mm, [p]) for i, p in enumerate(PN)}; print('pnie', len(PN), flush=True)
    bi, sz_, _, B_ = przekroj(mm, SE, rd, h2, oo, rng=5); G2 = na_siatke(mm, ff, bi, sz_, B_, h2, oo, lambda u, v_, d: np.c_[u+X0, v_, ZP(v_)-d], {'kora': np.ones(mm.shape)}, krok=.2, ile=.6, nz='poziomy')
    for k, (v, t) in G2.items(): t = t if np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])[:, 2].sum() > 0 else t[:, ::-1]; out['pz-'+k+'|v'] = v; out['pz-'+k+'|t'] = t
    for k, f_ in JAD.items():                                                 # jądra na płaszczyźnie przekroju
        kr = .14; I, J = np.meshgrid(np.arange(1, 24, kr), np.arange(-66, -42, kr), indexing='ij'); V = np.c_[I.ravel(), J.ravel(), 0*I.ravel(), f_(I, J, ZP(J)).ravel()]; n1 = I.shape[1]; K = np.arange(I.size).reshape(I.shape); a, b, c, d = (q.ravel() for q in (K[:-1, :-1], K[1:, :-1], K[1:, 1:], K[:-1, 1:])); T_ = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)]); N_ = np.zeros_like(V); N_[:, 2] = 1
        if (V[:, 3] > 0).sum() < 8: print('nie przecina', k); continue
        q = przytnij(V, T_, V[:, 3], N_, 0.); P3 = np.c_[q[0][:, :2], np.zeros(len(q[0]))]; a_, b_, _c = M.uprosc(P3, q[1], max(60, len(q[1])//5), np.tile([0, 0, 1.], (len(P3), 1)), waga=0)[:3]; out['pj-'+k+'|v'] = np.c_[a_[:, 0]+X0, a_[:, 1], ZP(a_[:, 1])+.04]; out['pj-'+k+'|t'] = b_; print('pj', k, len(b_))
    np.savez_compressed(D/'bryly/mozdzek_wnetrze.npz', **{k: np.asarray(w, 'f4' if not k.endswith('|t') else 'u4') for k, w in out.items()})
    from PIL import Image; im = np.where(mm[..., None], np.where((bi > 0)[..., None], kol('#F6ECDD'), np.where((B_ < .38)[..., None], kol('#B08474'), kol('#C9A496'))), 238); im = np.where((sz_ > 0)[..., None] & mm[..., None], kol('#6E4A42'), im); im = np.where((jad > 0)[..., None] & mm[..., None], kol('#A8806E'), im); Image.fromarray(im.transpose(1, 0, 2)[::-1].astype('u1')).resize((1100, 1200)).save(SCRATCH/'mm/drzewo2.png')
