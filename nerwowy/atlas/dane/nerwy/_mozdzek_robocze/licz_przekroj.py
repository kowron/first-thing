#!/usr/bin/env python3
"""Przekrój pośrodkowy robaka z drzewem życia → bryly/mozdzek_przekroj.npz (po licz_mozdzek.py)."""
from licz_mozdzek import *; from drzewo import *
h = .08; Z = np.load(SCRATCH/'mm/mozdzek_pole.npz'); F = Z['F']; o0 = np.array([-66., 1490.]); n = (np.array([52., 54])/h).astype(int); YY, ZZ = np.meshgrid(o0[0]+(np.arange(n[0])+.5)*h, o0[1]+(np.arange(n[1])+.5)*h, indexing='ij')
f = nd.map_coordinates(nd.gaussian_filter1d(F, 1., axis=0), np.stack([np.full(YY.shape, (X0+1.2-O0[0])/H), (YY-O0[1])/H, (ZZ-O0[2])/H]), order=3); m = f > 0; lb, k = nd.label(m); m = lb == np.argmax(np.bincount(lb.ravel())[1:])+1; m = nd.binary_fill_holes(m); th, R = kat(0*YY, YY, ZZ); G_ = [-60, 40, 66, 121, 151, 166, 193, 223, 280, 400]
C0 = np.array([-47.5, 1515.8]); rdz = ((YY-C0[0])/4.8)**2+((ZZ-C0[1]+.12*(YY-C0[0]))/2.1)**2 < 1; Q = {'jezyczek': [[(-51.5, 1516.8), (-56, 1519), (-61.5, 1521.6)]], 'placik-srodkowy': [[(-50, 1517), (-54, 1522), (-59.6, 1528)]], 'czub': [[(-48, 1517), (-50, 1524), (-49.5, 1531), (-47, 1537)], [(-49.8, 1524), (-54, 1529), (-56, 1532)], [(-49.6, 1529), (-45, 1534), (-43.6, 1537)]], 'spadzistosc': [[(-45, 1516.8), (-40, 1523), (-35, 1530), (-33.6, 1533.6)]], 'lisc': [[(-43.4, 1516), (-35, 1520), (-27, 1525)]], 'guz': [[(-43, 1515.4), (-34, 1515.6), (-24.6, 1516.4)], [(-35, 1515.6), (-29, 1512.6), (-24.6, 1510.6)]], 'piramida': [[(-44, 1514.4), (-38, 1509), (-31, 1503), (-29, 1501)]], 'czopek': [[(-46.6, 1514), (-45, 1508), (-45.6, 1501.6), (-46.6, 1498)], [(-45.2, 1505), (-40, 1500.6), (-38.6, 1498.6)], [(-45.6, 1501), (-52, 1498.6)]], 'grudka': [[(-50.4, 1514.4), (-54, 1509.6), (-58.6, 1504.4)]]}
SEK = {nz: ((th > G_[i]) & (th <= G_[i+1]) & m, [np.array(p) for p in Q[nz]]) for i, nz in enumerate(PLACIKI_R)}
from _miedzymozgowie import przytnij
kol = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], float)
def na_siatke(m, f, biel, sz, B, h, o0, na3, dziel, krok=.16, ile=1., nz='rob'):
    """gładkie płatki przekroju: biel, dwie warstwy kory i dno szczelin. na3 – (u, v) → punkty 3D, dziel – {nazwa: pole > 0} dla kory"""
    n = (np.array(f.shape)*h/krok).astype(int); I, J = np.meshgrid(np.arange(n[0]), np.arange(n[1]), indexing='ij'); u = o0[0]+I*krok; v = o0[1]+J*krok; c = np.stack([(u.ravel()-o0[0])/h-.5, (v.ravel()-o0[1])/h-.5]); p = lambda A: nd.map_coordinates(A.astype('f4'), c, order=1, mode='nearest'); K = I*n[1]+J; a, b, d, e = (q.ravel() for q in (K[:-1, :-1], K[1:, :-1], K[1:, 1:], K[:-1, 1:])); t = np.concatenate([np.stack([a, b, d], 1), np.stack([a, d, e], 1)]); F_ = np.stack([p(np.clip(f, -1, 1)), p(np.clip(biel, -1, 1)), p(np.clip(sz, -1, 1)), p(np.clip(B, -1, 2)), *[p(q) for q in dziel.values()]], 1); V = np.c_[u.ravel(), v.ravel(), 0*u.ravel(), F_]; N_ = np.zeros_like(V); N_[:, 2] = 1
    tnij = lambda q, g: przytnij(q[0], q[1], g(q[0]), q[2], 0.) if (g(q[0]) > 0).any() else (q[0][:0], q[1][:0], q[2][:0]); q0 = tnij((V, t, N_), lambda P: P[:, 3]); W_ = {}; W_['dno'] = tnij(q0, lambda P: P[:, 5]+.03); r = tnij(q0, lambda P: -P[:, 5]); W_['biel'] = tnij(r, lambda P: P[:, 4]); g = tnij(r, lambda P: -P[:, 4]); zi = tnij(g, lambda P: .38-P[:, 6]); dr = tnij(g, lambda P: P[:, 6]-.38)
    for i, k in enumerate(dziel): W_['ziarnista-'+k] = tnij(zi, lambda P: P[:, 7+i]); W_['drobinowa-'+k] = tnij(dr, lambda P: P[:, 7+i])
    G = {}
    for k, q in W_.items():
        if len(q[1]) < 8: continue
        v2, t2 = q[0][:, :2], q[1]; P3 = np.c_[v2, np.zeros(len(v2))]; a_, b_, c_ = M.uprosc(P3, t2, max(60, int(len(t2)*(.16 if k in ('dno', 'biel') else .2)*ile)), np.tile([0, 0, 1.], (len(P3), 1)), waga=0)[:3]; G[k] = (na3(a_[:, 0], a_[:, 1], .45 if k == 'dno' else 0.), b_)
    print(nz, {k: len(q[1]) for k, q in G.items()}, sum(len(q[1]) for q in G.values())); return G
if __name__ == '__main__':
    biel, sz, kk, B = przekroj(m, SEK, rdz, h, o0); pas = lambda i: np.minimum(th-G_[i], G_[i+1]-th)
    W = na_siatke(m, f, biel, sz, B, h, o0, lambda u, v, d: np.c_[np.full(len(u), X0+d), u, v], {nz: pas(i) for i, nz in enumerate(PLACIKI_R)}, ile=.55); out = {}
    for k, (v, t) in W.items(): t = t if np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])[:, 0].sum() < 0 else t[:, ::-1]; out[k+'|v'] = v.astype('f4'); out[k+'|t'] = t.astype('u4')
    np.savez_compressed(D/'bryly/mozdzek_przekroj.npz', **out)
    from PIL import Image; im = np.where(m[..., None], np.where((biel > 0)[..., None], kol('#F6ECDD'), np.where((B < .38)[..., None], kol('#B08474'), kol('#C9A496'))), 238); im = np.where((sz > 0)[..., None] & m[..., None], kol('#6E4A42'), im); Image.fromarray(im.transpose(1, 0, 2)[::-1].astype('u1')).resize((1300, 1350)).save(SCRATCH/'mm/drzewo.png')
