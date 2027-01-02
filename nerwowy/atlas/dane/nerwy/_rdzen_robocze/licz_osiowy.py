#!/usr/bin/env python3
"""Zdjęcie przekroju poprzecznego przez kręgosłup szyjny na wysokości otworu nerwu C6 → ../bryly/rdzen_osiowy.npz oraz całe kręgi C5–C7 pod nim → ../bryly/rdzen_kregi_cale.npz. Kość z tych samych pól co bryły; opony, jama nadtwardówkowa z tłuszczem i żyłami, korzenie w pochewce, zwój i więzadło ząbkowane według opisu (t. IV, s. 445–454, 461, 470)."""
import sys, io; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D/'_rdzen_robocze')]
from licz_kosci import *; from _rdzen_malarz import *; from licz_przekroje import przekroj, zapisz; from _rdzen_korzenie import *; from _bryly_wspolne import szum2, smin
from PIL import Image; from skimage.draw import polygon2mask
Z0, PX = 1400.6, .05; U = np.arange(-36, 36, PX); V = np.arange(-30, 40, PX); ks = (len(U), len(V)); UU, VV = np.meshgrid(U, V, indexing='ij'); rng = np.random.default_rng(4); S2 = lambda mm: szum2(ks, mm, PX, rng); t0, e0 = (q[0] for q in rama(Z0)); PT = P(Z0, 0, 0)+UU[..., None]*np.array([1., 0, 0])+VV[..., None]*e0
def pole(k): S, F = sdf(k); q = ((PT-S.p0)/H).reshape(-1, 3).T; return nd.map_coordinates(F, q, order=1, mode='constant', cval=6).reshape(ks)
K_ = {n: pole(FJ[n]) for n in ('c5', 'c6')}; dysk = pole(KR['c5']); kosc = np.minimum(K_['c5'], K_['c6']); kosc = (kosc+kosc[::-1]*0)
im = np.zeros((*ks, 3), 'f4')+rgb('#E9DFC9'); M_ = {}; au = np.abs(UU); zn = np.where(UU >= 0, 1, -1)
cc = lambda q, r=0: 1/(1+np.exp(np.clip((q-r)/.035, -60, 60)))                                 # miękki brzeg
# ——— tło: tkanka łączna przy kręgu, żeby otwory międzykręgowe nie były puste ———
f = O_['C6']; loc = lambda p: np.array([p[0]+.65, (np.asarray(p, float)-P(Z0, 0, 0))@e0]); fo = loc(f); k = np.array(WYJ['C6']); g = 1.65
d, a_w, b_w = (float(q) for q in worek(Z0)); xx, vv = UU/a_w, (VV-d)/b_w; ds = (np.hypot(xx, vv)-1)*np.minimum(a_w, b_w)
kan = (np.hypot(UU/13.4, (VV-1.2)/10.6)-1)*11.5                               # kanał kręgowy
def kaps(p, q, r0, r1=None):
    """odległość od odcinka p–q o promieniu od r0 do r1, po obu stronach ciała"""
    p, q = np.asarray(p, float), np.asarray(q, float); w = np.clip(((au-p[0])*(q-p)[0]+(VV-p[1])*(q-p)[1])/((q-p)@(q-p)), 0, 1); return np.hypot(au-p[0]-w*(q-p)[0], VV-p[1]-w*(q-p)[1])-(r0+(r1-r0 if r1 is not None else 0)*w), w
E = np.array([a_w*.93, -1.2]); G0, G1 = np.array([12.2, -4.0]), np.array([17.4, -6.4]); N1 = np.array([22.5, -9.4]); BR, GT = np.array([34., -19.]), np.array([30.5, 2.4]); szc = kaps(E-[2.6, 0], G0, 2.9, 3.0)[0]; otw = smin(kan, smin(kaps(E, G1, 5.2, 5.0)[0], kaps(G1, N1+[2, -1], 5.0, 4.2)[0], 1.), 1.5)
tl = (otw < 0) & (kosc > 0) & (dysk > 0); wz = (kosc < 0) | (dysk < 0); W_ = tl.copy()
# ——— kość i krążek ———
mk = kosc < 0; gl = nd.distance_transform_edt(mk)*PX; mies(im, mk*1., kosc_gabczasta(ks, PX, rng, gl, .80)); md = (dysk < 0) & ~mk; gd = nd.distance_transform_edt(md)*PX; mies(im, md*1., krazek(ks, PX, rng, gd, np.clip(gd/7, 0, 1)))
szpara = nd.binary_closing(np.pad(mk | md, 30), iterations=12)[30:-30, 30:-30] & ~mk & ~md & (otw > 0); mies(im, szpara*1., rgb('#D9D3C8')); 
# więzadło żółte wyściela tylną ścianę kanału, więzadło podłużne tylne – przednią
wy = (otw < 0) & (otw > -1.0) & (VV > 3.5) & (au < 11) & ~mk; wt = (otw < 0) & (otw > -.8) & (VV < -6) & (au < 8) & ~mk
# ——— jama nadtwardówkowa: tłuszcz, w nim sploty żylne ———
mies(im, tl*1., tluszcz(ks, PX, rng, 1.05)); mies(im, wy*1., rgb('#E3CB90')*(1+.04*S2(.4))[..., None]); mies(im, wt*1., rgb('#EDE4D2')*(1+.03*S2(.4))[..., None]); ZY = np.zeros(ks, bool)
def zyla(cu, cv, ru, rv, kat=0., strony=(1, -1), barwa='#566C9F', sciana='#3A4C78'):
    c, s = np.cos(np.radians(kat)), np.sin(np.radians(kat)); m = np.zeros(ks, bool)
    for q in strony: x, y = UU*q-cu, VV-cv; e = np.hypot((x*c+y*s)/ru, (-x*s+y*c)/rv)+.05*S2(.8); mies(im, cc((e-1)*min(ru, rv)), sciana); mies(im, cc((e-1)*min(ru, rv), -.16), rgb(barwa)*(1+.10*np.clip(1-e, 0, 1)+.03*S2(.3))[..., None]); m |= e < 1
    return m
for q in ((7.2, -7.2, 1.55, .85, 18), (3.6, -8.1, 1.3, .62, 5), (10.6, -4.6, .9, 1.2, 30), (9.2, 6.2, 1.15, .75, -40), (5.4, 8.6, 1.3, .62, -18), (1.6, 9.6, .85, .5, -4), (12.4, 1.2, .8, 1.25, 0)): ZY |= zyla(*q)
# ——— opona twarda z pochewką korzeniową ———
poch = smin(kaps(E-[2.2, -.2], G0, 2.75, 2.9)[0], smin(kaps(G0, G1, 2.9, 3.35)[0], kaps(G1, N1, 3.35, 1.95)[0], .8), .8); op = smin(ds, poch, 1.1)+.05*S2(1.3); GR = .46; wn = op < -GR; op_m = (op < 0) & ~wn; f1 = S2(.10); mies(im, cc(op), rgb('#D8CDC2')*(1+.045*np.sin(op/.075)+.02*f1)[..., None]); mies(im, cc(op, -GR), rgb('#C6D3E2')*(1+.012*S2(1.2))[..., None])          # jama podpajęczynówkowa: płyn
paj = np.abs(op+GR+.16); mies(im, np.exp(-(paj/.055)**2)*.85, '#8FA0B8')
# beleczki
bl = np.minimum(np.abs(S2(.75)), np.abs(S2(.62)*1.1+.2)); mies(im, np.clip(1-bl/.10, 0, 1)*.55*(op < -GR-.2)*(op > -4.2), '#F4F6FA')
# ——— korzenie, zwój, pień i gałęzie ———
def nerw(L, barwa='#F0E4C8', pecz=.42):
    q = np.min([kaps(a, b, r, s)[0] for a, b, r, s in L], 0)+.03*S2(.6); w = szum2(ks, pecz, PX, rng); kr = np.clip(1-np.abs(w)/.22, 0, 1); mies(im, cc(q), rgb(barwa)*(1+.02*S2(.2)-.035*kr-.10*np.exp(-np.clip(-q, 0, 9)/.12))[..., None]); return q < 0
im_r, MR, lo, rd = przekroj(Z0, PX, zapas=.2, wlasne=False); a, b = (float(x) for x in ab(Z0)); ub, uk = float(UB(Z0)), float(UK(Z0)); vt = b*np.sqrt(1-(ub/a)**2); vp = -b*np.sqrt(1-(uk/a)**2)
kb = nerw([((uk, vp+.1), (uk+1.9, -5.2), .30, .55), ((uk+1.9, -5.2), (E[0]-.6, -3.3), .55, .80), ((E[0]-.6, -3.3), (G0[0]+1, G0[1]-2.1), .80, .82), ((G0[0]+1, G0[1]-2.1), (G1[0], G1[1]-2.75), .82, .80), ((G1[0], G1[1]-2.75), N1-[.4, .3], .80, .95)])
kg = nerw([((ub, vt-.15), (ub+2.2, 4.1), .34, .70), ((ub+2.2, 4.1), (E[0]-.4, .9), .70, .95), ((E[0]-.4, .9), (G0[0]-.2, G0[1]+1.0), .95, 1.1)], '#F3E9D2')
zg, _w = kaps(G0+[1.0, .55], G1+[-.2, .55], 1.75, 2.05); zg = zg+.05*S2(.8); ziar = S2(.17); mies(im, cc(zg), rgb('#D3A97C')*(1+.05*ziar+.03*S2(.8)-.10*np.exp(-np.clip(-zg, 0, 9)/.18))[..., None]); mies(im, cc(zg)*np.clip(ziar-.9, 0, 1)*.5, '#8E5F3C')
pn = nerw([(G1+[1.6, .1], N1, 1.25, 1.5), (N1, N1+[2.6, -1.5], 1.5, 1.45), (N1+[2.6, -1.5], BR, 1.45, 1.35)]); gt = nerw([(N1+[.8, .2], (26.4, -5.4), .8, .8), ((26.4, -5.4), GT, .8, .7)], '#EFE1C4')
# przegroda międzykorzeniowa opony
pr = kaps((E[0]+1.2, -1.6), (G0[0]+2.6, G0[1]-1.25), .30, .10)[0]; mies(im, cc(pr), rgb('#D8CDC2'))
# ——— więzadło ząbkowane i przegroda tylna ———
wzb = kaps((a-.1, .1), (a_w-.35, d-.1), .13, .16)[0]; mies(im, cc(wzb), rgb('#F7F4EC')); mies(im, cc(np.abs(wzb)-.03)*.35, '#A9A196'); prt = np.where((VV > b-.1) & (VV < d+b_w-GR-.1), np.abs(UU+.10*np.sin(VV*2.1)), 9); mies(im, np.exp(-(prt/.075)**2)*.8, '#9AA3B2')
# ——— rdzeń ———
i, j = int(round((lo[0]-U[0])/PX)), int(round((lo[1]-V[0])/PX)); s = (slice(i, i+rd.shape[0]), slice(j, j+rd.shape[1])); al = nd.gaussian_filter(rd.astype('f4'), .7)[..., None]; im[s] = im[s]*(1-al)+im_r*al; RD = np.zeros(ks, bool); RD[s] = rd; dr = nd.distance_transform_edt(~RD)*PX; mies(im, np.exp(-((dr-.06)/.06)**2)*.75, '#B98A7A')
# ——— naczynia ———
def tetn(cu, cv, r, strony=(1, -1), sc='#B93A3A', sw='#8A2A2A'): return zyla(cu, cv, r, r*.94, 0, strony, sw, sc)
TK = tetn(17.0, -13.4, 2.05); mies(im, cc(np.hypot(au-17.0, VV+13.4)-1.45)*1., rgb('#7E1C1F')*(1+.03*S2(.4))[..., None]); zyla(20.4, -12.6, 1.5, .9, 60); zyla(14.2, -11.6, 1.1, .7, 20)
TP = tetn(.12, -b-.55, .36, (1,)); TT = tetn(ub+.85, vt+.10, .27); zyla(.4, b+.62, .42, .32, 0, (1,)); zyla(.9, -b-.42, .22, .20, 0, (1,))
cal = mk | md | szpara | tl | (op < 0) | nd.binary_erosion(pn | gt, iterations=1) | TK | (np.hypot(au-17.0, VV+13.4) < 2.05) | wy | wt; ot = np.zeros(ks, bool)
zy_ = np.zeros(ks, bool)
for q in ((20.4, -12.6, 1.5, .9, 60), (14.2, -11.6, 1.1, .7, 20)): c, sn = np.cos(np.radians(q[4])), np.sin(np.radians(q[4])); x, y = au-q[0], VV-q[1]; zy_ |= np.hypot((x*c+y*sn)/q[2], (-x*sn+y*c)/q[3]) < 1
cal |= zy_; kr = nd.distance_transform_edt(cal)*PX; im *= (1-.20*np.exp(-kr/.14))[..., None]; im = np.clip(im, 0, 1); wew = op < -GR
M_ = {'_kosc': mk | md | szpara | wy | wt, 'jama nadtwardówkowa': tl & (op > 0), 'jama podpajęczynówkowa rdzenia kręgowego': wew & ~RD, 'pochewka korzeniowa': (op < 0) & (op > -GR) & (ds > .2), 'opona twarda rdzenia kręgowego': (op < 0) & (op > -GR) & (ds <= .2), 'pajęczynówka rdzenia kręgowego': wew & (op > -GR-.34), 'sploty żylne kręgowe wewnętrzne': ZY & (op > 0), 'pień nerwu rdzeniowego': (pn | gt) & (op > -GR), 'zwój rdzeniowy': zg < 0, 'korzeń brzuszny': kb & ~RD, 'korzeń grzbietowy': kg & ~RD & ~(zg < 0), 'więzadło ząbkowane': (wzb < .16) & ~RD, 'przegroda tylna': (prt < .22) & wew & ~RD, 'opona miękka rdzenia kręgowego': (dr < .22) & (nd.distance_transform_edt(RD)*PX < .28), 'rdzeń kręgowy': RD & (nd.distance_transform_edt(RD)*PX > .28), 'tętnica rdzeniowa przednia': np.hypot(UU-.12, VV+b+.55) < .55, 'tętnica rdzeniowa tylna': np.hypot(au-ub-.85, VV-vt-.1) < .45, 'tętnica kręgowa': np.hypot(au-17.0, VV+13.4) < 2.05, '_zyly': zy_}
W = {}; zapisz(W, 'os', im, {k: m & cal for k, m in M_.items()}, P(Z0, U[0], V[0]), (1, 0, 0), e0, PX); np.savez_compressed(D/'bryly/rdzen_osiowy.npz', **W); print(len(W['os|zdj'])//1024, 'KB')
wzz = im.copy(); wzz[~cal] = rgb('#ECE8F4'); Image.fromarray((wzz.transpose(1, 0, 2)*255).astype('u1')).save((lambda d: (d.mkdir(parents=True, exist_ok=True), d/'os.png')[1])(Path(__import__('os').environ.get('ATLAS_ROB') or __import__('tempfile').gettempdir())/'rdzen'))
if 'kregi' in sys.argv:
    G = {}
    for n in ('c5', 'c6', 'c7'):
        for m, k in ((n, FJ[n]), ('kr-'+n, KR[n])): S, F = sdf(k); v, t, n_ = S.siatka(F.copy(), 0., 2400 if m == n else 400, 'duze'); G['c-'+m] = dict(v=v, t=t, n=n_)
    zapisz_tk('rdzen_kregi_cale', G, krok=.01)
