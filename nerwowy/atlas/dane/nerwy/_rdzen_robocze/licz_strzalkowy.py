#!/usr/bin/env python3
"""Zdjęcie cięcia pośrodkowego przez kręgosłup (x = linia pośrodkowa) → ../bryly/rdzen_strzalkowy.npz: trzony i wyrostki z kością gąbczastą, krążki, więzadła. Kanał jest pusty – widać przez niego jego prawą ścianę i cały rdzeń."""
import sys, io; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D/'_rdzen_robocze')]
from licz_kosci import *; from _rdzen_malarz import *; from PIL import Image
PX = .2; Y, Z = np.arange(-120, 12, PX), np.arange(783, 1486, PX); ks = (len(Y), len(Z)); YY, ZZ = np.meshgrid(Y, Z, indexing='ij'); rng = np.random.default_rng(3); X0_ = np.broadcast_to(x0(Z), ks); PT = np.c_[X0_.ravel(), YY.ravel(), ZZ.ravel()]
def pole(k, dod=None):
    S, F = sdf(k); m = (Z > S.o[2][0]) & (Z < S.o[2][-1]); d = np.full(ks, 9., 'f4'); q = PT.reshape(*ks, 3)[:, m]; F = F if dod is None else dod(S, F); d[:, m] = nd.map_coordinates(F, ((q-S.p0)/H).reshape(-1, 3).T, order=1, mode='constant', cval=9).reshape(q.shape[:2]); return d
K_ = {n: pole(k, (lambda S, F: smax(F, -kanal_krzyzowy(S), .6)) if n == 'sac' else None) for n, k in FJ.items()}; D_ = {n: pole(k) for n, k in KR.items()}
kosc, dysk = np.min(list(K_.values()), 0), np.min(list(D_.values()), 0); im = np.zeros((*ks, 3), 'f4')+rgb('#E9DFC9'); yo = ys(Z)[None]; przod = YY < yo
gl = nd.distance_transform_edt(kosc < 0)*PX; gd = nd.distance_transform_edt(dysk < 0)*PX; mk = kosc < 0; md = (dysk < 0) & ~mk
# krążek: odległość od brzegu w stosunku do środka, liczona osobno dla każdego
sr = np.zeros(ks, 'f4')
for n, d in D_.items():
    q = d < 0
    if q.any(): i, j = np.nonzero(q); y0, y1 = Y[i].min(), Y[i].max(); u = np.abs((YY-(y0*.44+y1*.56))/((y1-y0)/2)); zr = Z[j].mean(); c = np.polyfit(Y[i], Z[j], 1); h = np.abs(ZZ-np.polyval(c, YY))/max(2.5, (Z[j].max()-Z[j].min())/2.6); sr = np.where(q, np.clip(1.06-np.hypot(u, h*.75), 0, 1), sr)
mies(im, md*1., krazek(ks, PX, rng, gd, sr)); mies(im, mk*1., kosc_gabczasta(ks, PX, rng, gl, .95, kier=1))
# krążki trochę zachodzą pod blaszki graniczne: domknięcie szpar między trzonem a krążkiem
trzony = (mk | md) & przod; pelne = nd.binary_closing(np.pad(trzony, 30), iterations=9)[30:-30, 30:-30] & przod; szp = pelne & ~trzony; mies(im, szp*1., rgb('#D8CDB6'))
# więzadła: podłużne przednie i tylne wzdłuż trzonów, żółte między łukami, międzykolcowe i nadkolcowe między wyrostkami
dt = nd.distance_transform_edt(~pelne)*PX; wp = (dt < 1.5) & (dt > 0) & (Z[None] > 815) & (Z[None] < 1462); wp_ = wiezadlo(ks, PX, rng, 1.5-dt); mies(im, wp*1., wp_)

luk = np.zeros(ks, bool); NK = list(FJ)
for a, b in zip(NK, NK[1:]):
    pa, pb = ((K_[q] < 0) & (YY > yo+3) & (ZZ > 893) for q in (a, b))
    if not pa.any() or not pb.any(): continue
    ia, ib = np.argwhere(pa), np.argwhere(pb); r = lambda I, t: I[(I[:, 0] >= np.quantile(I[:, 0], t[0])) & (I[:, 0] <= np.quantile(I[:, 0], t[1]))]; import shapely as sh
    from skimage.draw import polygon2mask; h = sh.MultiPoint(np.r_[r(ia, (0, .90))[::7], r(ib, (0, .90))[::7]]).convex_hull
    if h.geom_type == 'Polygon': luk |= polygon2mask(ks, np.asarray(h.exterior.coords))
yk = np.full(len(Z), 99.)
for j in range(len(Z)):
    i = np.nonzero(mk[:, j] & (Y > ys(Z[j])+3))[0]; yk[j] = Y[i[0]] if len(i) else np.nan
ok = np.isfinite(yk); yk = np.interp(Z, Z[ok], yk[ok]); yk = nd.gaussian_filter1d(nd.minimum_filter1d(yk, int(14/PX)), 5/PX); yk = np.maximum(yk, ys(Z)+7.6)
luk &= ~mk & ~md & (YY > yk[None]) & (ZZ > 905); zol = luk & (YY < yk[None]+3.4); mk_ = luk & ~zol; mies(im, mk_*1., wiezadlo(ks, PX, rng, nd.distance_transform_edt(mk_)*PX, '#D9BFA6', kier=0)*(1+.05*szum2(ks, 2, PX, rng))[..., None]); mies(im, zol*1., wiezadlo(ks, PX, rng, nd.distance_transform_edt(zol)*PX, '#E6CE93'))
wsz = mk | md | szp | wp | luk; kr = nd.distance_transform_edt(wsz)*PX; im *= (1-.22*np.exp(-kr/.22))[..., None]; im = np.clip(im, 0, 1)
b = io.BytesIO(); Image.fromarray((im*255+.5).astype('u1')).save(b, 'WEBP', quality=93, method=5); MA = {'kosc': mk, 'krazek': md | szp, 'wiezadlo': wp | luk}
np.savez_compressed(D/'bryly/rdzen_strzalkowy.npz', zdj=np.frombuffer(b.getvalue(), 'u1'), p0=np.array([-.65+.02, Y[0], Z[0]]), px=PX, ks=ks, nazwy=np.array(list(MA)), **{f'm{i}': np.packbits(m) for i, m in enumerate(MA.values())}); print(len(b.getvalue())//1024, 'KB')
wz = im.copy(); wz[~wsz] = rgb('#5B4A6B'); Image.fromarray((wz.transpose(1, 0, 2)[::-1]*255).astype('u1')).save((lambda d: (d.mkdir(parents=True, exist_ok=True), d/'strz.png')[1])(Path(__import__('os').environ.get('ATLAS_ROB') or __import__('tempfile').gettempdir())/'rdzen'))
