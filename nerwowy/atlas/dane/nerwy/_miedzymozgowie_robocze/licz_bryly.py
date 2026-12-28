#!/usr/bin/env python3
"""Kształty zewnętrzne międzymózgowia dla okolic o-miedzymozgowie, o-podwzgorze i o-komora-trzecia → dane/nerwy/bryly/miedzymozgowie.npz (ok. minuty; uruchamia się raz, po zmianie kształtów).
Dwa źródła – wolumen mózgowia (wzgórze) i BodyParts3D 4.0 (podwzgórze, przysadka, komora trzecia, nadwzgórze) – liczone w jednej gęstej siatce (co 0,35 mm), więc bryły pasują do siebie i się nie przenikają."""
import sys, time
from podglad_siatek import *
from nerwy import gladz, krzywa, zapisz_bryly
import _miedzymozgowie as W
import cialo as C
from scipy import ndimage as nd
from scipy.spatial import cKDTree
import trimesh
t0 = time.time(); mow = lambda *a: print(f'{time.time()-t0:5.0f} s ', *a, flush=True)
K = .35; X0 = -.65; NX = 100; OY, OZ = np.arange(-118, -54, K), np.arange(1520, 1574, K); OX = X0+(np.arange(NX)+.5)*K          # lewa połowa; płaszczyzna pośrodkowa leży między komórkami
G = np.stack(np.meshgrid(OX, OY, OZ, indexing='ij'), -1); x, y, z = G[..., 0]-X0, G[..., 1], G[..., 2]; lus = lambda a: np.concatenate([a[::-1], a])
gs = lambda a, s: nd.gaussian_filter(lus(a.astype('f4')), s/K)[NX:]
def sdf(m, wyg=.45):
    """gładka odległość od brzegu maski w mm, dodatnia w środku; liczona razem z odbiciem"""
    q = lus(m); d = np.where(q, nd.distance_transform_edt(q)-.5, .5-nd.distance_transform_edt(~q)).astype('f4')*K; return nd.gaussian_filter(np.clip(d, -4, 4), wyg/K)[NX:]
def z_wolumenu():
    k = 6; g = G[::k, ::k, ::k].reshape(-1, 3); q = M._cialo_do_wol(g).reshape(*G[::k, ::k, ::k].shape); ix = np.stack(np.meshgrid(*[np.arange(n)/k for n in G.shape[:3]], indexing='ij')); return np.stack([nd.map_coordinates(q[..., a], ix, order=1, mode='nearest') for a in range(3)], -1)
def wol(*n, prog=.5): a = np.concatenate([(m := M.maska(*n).astype('f4'))[1:][::-1], m]); s = nd.gaussian_filter(a, 1.); i = (Q-np.array([-(m.shape[0]-1)*M.OCZKO, *M.POCZ[1:]]))/M.OCZKO; return nd.map_coordinates(s, np.moveaxis(i, -1, 0), order=1) > prog
def wypelnij(*f, odbij=False):
    """maska wnętrza zamkniętych siatek (promienie w bok, parzystość); odbij – siatka prawej strony użyta po lewej"""
    w = np.zeros(G.shape[:3], bool)
    for n in f:
        v, t = fj(n); v = v.copy()
        if odbij: v[:, 0] = 2*X0-v[:, 0]; t = t[:, ::-1]
        m = trimesh.Trimesh(v, t, process=True); Y, Z = np.meshgrid(OY, OZ, indexing='ij'); o = np.stack([np.full(Y.size, v[:, 0].min()-5), Y.ravel()+1e-4, Z.ravel()+1e-4], 1); p, r, _ = m.ray.intersects_location(o, np.tile([1., 0, 0], (len(o), 1)), multiple_hits=True); a = np.zeros(G.shape[:3], 'i2'); i = np.clip(np.ceil((p[:, 0]-OX[0])/K).astype(int), 0, NX); ok = i < NX; iy, iz = np.unravel_index(r, Y.shape); np.add.at(a, (i[ok], iy[ok], iz[ok]), 1); w |= np.cumsum(a, 0) % 2 == 1
    return w
def rura(P, r, sp=(1, 1, 1)):
    """odległość od krzywej (dodatnia w środku); r – promień, liczba albo (początek, koniec)"""
    P = krzywa(np.array(P, float), .4); d, i = cKDTree(P*sp).query(G.reshape(-1, 3)*sp, distance_upper_bound=8); i = np.minimum(i, len(P)-1); return (np.interp(i/(len(P)-1), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r))-np.minimum(d, 8)).reshape(G.shape[:3])
kula = lambda c, r: 1-np.sqrt(sum(((q-a)/b)**2 for q, a, b in zip((x, y, z), c, np.broadcast_to(r, 3))))
def lacz(a, b, k=1.): h_ = np.clip(.5+.5*(a-b)/k, 0, 1); return b*(1-h_)+a*h_+k*h_*(1-h_)                 # miękkie połączenie dwóch brył
def siatka(f, ile, polowa=True, ruch=18, okruchy=.05):
    """powierzchnia f=0: lewa połowa (zamknięta) albo cała, z odbiciem"""
    from skimage import measure
    a = np.pad(f, 1, constant_values=-1.) if polowa else np.pad(lus(f), 1, constant_values=-1.)
    v, t, *_ = measure.marching_cubes(a.astype('f4'), 0.); t = t[:, ::-1]; L = trimesh.Trimesh(v, t, process=False).split(only_watertight=False); mx = max(len(q.faces) for q in L); L = [q for q in L if len(q.faces) > okruchy*mx]; o = np.cumsum([0]+[len(q.vertices) for q in L]); v = np.concatenate([q.vertices for q in L])-1; t = np.concatenate([q.faces+k for q, k in zip(L, o)])
    v = np.stack([X0+(v[:, 0]+.5-(0 if polowa else NX))*K, OY[0]+v[:, 1]*K, OZ[0]+v[:, 2]*K], 1)
    if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0: t = t[:, ::-1]
    v = M.wygladz(v, t, ruch, .3); n = M.normalne(v, t); return M.uprosc(v, t, ile, n) if len(t) > ile else (v, t, n)

Q = z_wolumenu(); mow('siatka obliczeniowa', G.shape); B = {}
# ——— komora trzecia i wzgórze ———
KM = wypelnij('FJ1730'); km = sdf(KM, .3); B['komora-trzecia-odlew'] = siatka(km, 5200, False)
ZR = ((y+91)/3.0)**2+((z-1554.2)/2.7)**2 < 1.05; mow('komora', KM.sum()*K**3)
WZ = wol('wzgórze', 'blaszka przytwierdzona', '-habenular nuclei'); wz = sdf(WZ, .7)
szpara = np.minimum(1.7+.05*np.clip(z-1560, 0, 9), 3.)-x; szp = np.maximum(szpara, km+.25); szp = np.where(z > 1558, np.maximum(szp, 2.6-x+.18*(z-1558)), szp)             # między wzgórzami zostaje szczelina komory
w1 = np.minimum(wz, -szp); w1 = lacz(w1, kula((8.0, -90.6, 1563.2), (3.9, 6.4, 3.9))*2.8, 2.4); w1 = np.minimum(w1, -szp); w1 = gs(w1, .35)                         # guzek przedni uwypuklony nad jądrami przednimi
v, t_, n = siatka(w1, 9000); KW = dict(guzek=3.9-np.linalg.norm((v-[7.4, -91.6, 1566.6])*[1, .6, 1], axis=1), poduszka=(v[:, 1]+73.5)*.9+(1553-v[:, 2])*.35)
B['wzg-guzek'] = W.przytnij(v, t_, KW['guzek'], n); B['wzg-poduszka'] = W.przytnij(v, t_, KW['poduszka'], n); B['wzg-reszta'] = W.przytnij(v, t_, -np.maximum(KW['guzek'], KW['poduszka']), n)
s_ = v.copy(); n_ = n.copy(); L_ = M._lap(t_, len(v))
for _ in range(140): n_ = L_@n_*.6+n_*.4
n_ /= np.linalg.norm(n_, axis=1)[:, None]; KIE = {'gorna': n_@np.array([-.1, .1, 1.]), 'przysrodkowa': n_@np.array([-1.05, 0, -.1]), 'dolna': n_@np.array([-.1, -.1, -1.])-.05, 'boczna': n_@np.array([1.05, 0, -.15])}
for k, q in KIE.items(): B['pow-'+k] = W.lupina(*W.przytnij(v, t_, q-np.max([w for j, w in KIE.items() if j != k], 0), n, .06), 1.3)
zr = np.minimum(1.35-np.sqrt(((y+91)/2.7)**2+((z-1554.2)/2.35)**2)*1.35, 3.2-x); B['zrost'] = siatka(gs(zr, .25), 700, False)
mow('wzgórze')
# blaszka przytwierdzona: cienki pasek na powierzchni górnej, od prążka krańcowego ku środkowi, zwęża się ku tyłowi
SK = W.linia('prążek krańcowy', lambda q: q[q[:, 2] > q[:, 2].max()-1.5].mean(0), z_od=4); SK = np.concatenate([[[7.6, -93.2, 1567.6]], SK[:-1]]); SK = krzywa(np.array(SK), .5); d_, i_ = cKDTree(SK).query(v); u_ = i_/(len(SK)-1); sz_ = np.interp(u_, [0, .08, .55, .92, 1], [2.2, 5.0, 3.6, 1.0, 0]); przy = (SK[i_]-v)@np.array([1., 0, .1]) > -.8
bl = W.przytnij(v, t_, np.minimum(sz_-d_, np.where(przy, 1., -1.)*np.maximum(d_, .3)), n, .6); B['blaszka-przytwierdzona'] = W.lupina(*bl, .4)
P_ = bl[0]; ty = np.linspace(P_[:, 1].min()+.5, P_[:, 1].max()-1.5, 16); TN = np.array([P_[k][np.argmin(P_[k][:, 0]+.35*P_[k][:, 2]*0)] for y0_ in ty if len(k := np.nonzero(np.abs(P_[:, 1]-y0_) < .9)[0])]); TN = gladz(krzywa(TN, .8), 3.); B['tasma-naczyniowkowa'] = (lambda q: q)(M.rury([(TN+[0, 0, .1], [.24, .24])], boki=6))
# prążek rdzenny: na krawędzi między powierzchnią górną i przyśrodkową wzgórza, od otworu międzykomorowego do trójkąta uzdeczki; taśma – jego ostry brzeg
def na_wzgorzu(y_, z_):
    """punkt powierzchni przyśrodkowej wzgórza na danym y i z"""
    j, k = int(round((y_-OY[0])/K)), int(round((z_-OZ[0])/K)); i = np.nonzero(w1[:, j, k] > 0)[0]; return np.array([OX[i[0]] if len(i) else np.nan, y_, z_])
ST = [na_wzgorzu(a, b) for a, b in ((-96.6, 1557.4), (-94, 1559.6), (-90, 1560.9), (-86, 1561.3), (-82, 1560.8), (-78.5, 1559), (-75.6, 1555.8))]; ST = np.array([p for p in ST if p[0] == p[0]]); print('prążek', ST.round(1).tolist())
ST = np.concatenate([ST, [[3.2, -73.2, 1552.2], [2.6, -71.2, 1549.6], [1.6, -69.9, 1548.2]]]); st = rura(ST, (.75, .95)); B['prazek-rdzenny'] = siatka(gs(st, .2), 1500)
TS = ST[:-1]+np.array([-.55, .1, .62]); B['tasma-wzgorza'] = siatka(rura(TS, .3), 900)
uz = np.maximum(sdf(wol('habenular nuclei'), .4)+.35, kula((4.4, -73.4, 1549.6), (2.9, 3.4, 2.3))*2.2); uz = np.minimum(uz, .1-km); B['trojkat-uzdeczki'] = siatka(gs(uz, .3), 1300)
B['spoidlo-uzdeczek'] = siatka(gs(np.maximum(rura([(2.9, -71.4, 1548.9), (1.4, -69.8, 1548.0), (X0, -69.3, 1547.7)], (.75, .85)), sdf(wypelnij('FJ1743'), .2)-9), .15), 700, False)
SZ = wypelnij('FJ1795'); sz = sdf(SZ, .35); B['szyszynka'] = siatka(sz, 1500, False); B['spoidlo-tylne'] = siatka(sdf(wypelnij('FJ1799'), .3), 900, False)
def z_siatki(f, ile, odsun=0., gl=8): v, t = fj(f); v, t = (lambda m: (np.asarray(m.vertices), np.asarray(m.faces)))(trimesh.Trimesh(v, t, process=True)); v = M.wygladz(v, t, gl, .3); n = M.normalne(v, t); v = v+n*odsun; return M.uprosc(v, t, ile, n) if len(t) > ile else (v, t, n)
def lewa(*f): return next(q for q in f if fj(q)[0][:, 0].mean() > X0)
for nz, f in (('wzgorki-gorne', ('FJ1779', 'FJ1826')), ('wzgorki-dolne', ('FJ1762', 'FJ1810')), ('ramie-wzgorka-gornego', ('FJ1735', 'FJ1736')), ('ramie-wzgorka-dolnego', ('FJ1761', 'FJ1809'))): B[nz] = z_siatki(lewa(*f), 600, .34)
mow('nadwzgórze i wzgórki')
# ——— podwzgórze ———
PW = wypelnij('FJ1760') | wypelnij('FJ1808', odbij=True); GP = wypelnij('FJ1780'); PR = wypelnij('FJ1796'); CS = wypelnij('FJ1768') | wypelnij('FJ1815', odbij=True)
lk = rura([(X0, -100.8, 1540.6), (X0, -102.0, 1537), (X0, -103.0, 1533.6), (X0, -103.8, 1531.4)], (3.0, 1.25)); pr = np.minimum(sdf(PR, .4), 1533.2-z); pr = lacz(pr, np.minimum(rura([(X0, -103.0, 1534.5), (X0, -104.0, 1529)], (1.15, 1.5)), 1533.3-z), .5); cs = sdf(CS, .35)
pw = lacz(lacz(sdf(PW, .5), sdf(GP, .4), 1.2), lk, 1.); lej = np.minimum(np.minimum(lacz(pw, lk, .6), 1538.6-z+.25*(y+101.5)), z-1533.3); lej = np.minimum(lej, 3.4-np.hypot(x, (y+102.2+.28*(z-1536)))); pw = np.minimum(np.minimum(pw, -lej-.02), -(cs-.1)); pw = np.minimum(pw, -(pr+.05)); SW = wypelnij('FJ1771') | wypelnij('FJ1818') | wypelnij('FJ1771', odbij=True) | wypelnij('FJ1818', odbij=True); sw = sdf(SW, .5); pw = np.minimum(pw, -(sw+.05))
v, t_, n = siatka(pw, 5600, False); B['podwzgorze-calosc'] = (v, t_, n); g_ = np.minimum(np.minimum(1544.2-v[:, 2]-.12*np.abs(v[:, 0]-X0), (v[:, 1]+104.2)*.8), -n[:, 2]*3+1.2); B['guz-popielaty'] = W.przytnij(v, t_, g_, n); B['podwzgorze'] = W.przytnij(v, t_, -g_, n)
B['lejek'] = siatka(gs(lej, .2), 1100, False); B['ciala-suteczkowate'] = siatka(np.minimum(cs+.15, x-.05), 1500)
# przysadka: płat tylny – mniejszy, zaokrąglony, z tyłu i pośrodku; reszta to płat przedni, szypuła – zwężona część u góry (ryc. 180)
szy = np.minimum(np.minimum(pr, z-1530.2), 1.75-np.hypot(x, y+103.5+.25*(z-1532))); pt = np.minimum(np.minimum(pr, 4.1-np.sqrt((x/1.3)**2+((y+102.4))**2+((z-1527.2)/1.05)**2)), -szy-.06); pp = np.minimum(np.minimum(pr, -pt-.06), -szy-.06)
B['przysadka'] = siatka(pr, 2600, False); B['plat-przedni'] = siatka(gs(pp, .15), 2400, False); B['plat-tylny'] = siatka(gs(pt, .15), 1300, False); B['szypula'] = siatka(gs(szy, .15), 500, False)
bk = np.minimum(np.minimum(.5-np.abs((y+109.3)-(z-1541.5)*.36)*.95, np.interp(z, [1541, 1552], [3.4, .9])-x), np.minimum(z-1541, 1552.3-z)); B['blaszka-krancowa'] = siatka(gs(bk, .15), 900, False)
# lewe połowy przecięte w płaszczyźnie pośrodkowej (przekrój jak na ryc. 172 i 180)
sp = sdf(wypelnij('FJ1734'), .3)
for k, q, ile in (('skrzyzowanie', sw, 1200), ('spoidlo-przednie', sp, 700), ('blaszka-krancowa', gs(bk, .15), 500), ('lejek', gs(lej, .2), 700), ('plat-przedni', gs(pp, .15), 1500), ('plat-tylny', gs(pt, .15), 900), ('szypula', gs(szy, .15), 350), ('podwzgorze', np.minimum(pw, -(km+.15)), 3600), ('spoidlo-tylne', sdf(wypelnij('FJ1799'), .3), 500), ('szyszynka', sz, 900)): B['pol-'+k] = siatka(q, ile)
# korzenie pasma wzrokowego: końcowy odcinek dzieli się na pasmo do ciała kolankowatego bocznego i przyśrodkowego
B['korzen-boczny'] = siatka(rura([(23.2, -85.5, 1540.0), (24.2, -81.5, 1540.6), (23.6, -78, 1541.8)], (1.5, 1.3)), 700); B['korzen-przysrodkowy'] = siatka(rura([(22.6, -84.5, 1538.7), (21.2, -80.5, 1537.8), (18.6, -77.6, 1539.0), (16.8, -75.8, 1540.6)], (1.25, .95)), 800); mow('podwzgórze i przysadka')
# ——— komora trzecia: zachyłki, ściany, strop ———
v, t_, n = B['komora-trzecia-odlew']; yy, zz = v[:, 1], v[:, 2]
for k, q in {'trojkatny': np.minimum(-101.4-yy, zz-1552.6), 'wzrokowy': np.minimum(-101.6-yy, 1549.6-zz), 'lejka': np.minimum(1541.6-zz, 101.6+yy+3), 'szyszynkowy': np.minimum(np.minimum(yy+72.6, 1547.0-zz), 9), 'nadszyszynkowy': np.minimum(yy+70.8, zz-1547.4)}.items():
    q = q if k != 'lejka' else np.minimum(1541.8-zz, yy+103.4)
    if (q > 0).sum() > 4: B['zach-'+k] = W.przytnij(v, t_, q, n, .1)
    else: print('PUSTY zachyłek', k)
v, t_, n = siatka(w1, 9000); zs = np.interp(v[:, 1], ST[::-1, 1][np.argsort(ST[::-1, 1])], ST[::-1, 2][np.argsort(ST[::-1, 1])]); B['sciana-wzgorzowa'] = W.przytnij(v, t_, np.minimum(np.minimum(5.2-v[:, 0], zs-.6-v[:, 2]), -n[:, 0]*3-.6), n, .07)
v, t_, n = B['pol-podwzgorze']; B['sciana-podwzgorzowa'] = W.przytnij(v, t_, np.minimum(np.minimum(v[:, 0]-X0-.25, 3.4-v[:, 0]), -n[:, 0]*3-.9), n, .07)
def sciana(y_, z_):
    j, k = int(round((y_-OY[0])/K)), int(round((z_-OZ[0])/K)); i = np.nonzero(km[:, j, k] > 0)[0]; return np.array([OX[i[-1]]+.35 if len(i) else X0+1.4, y_, z_])
BP = np.array([sciana(a, b) for a, b in ((-98.4, 1556.2), (-95.5, 1552.6), (-92, 1549.9), (-88, 1548.6), (-84, 1547.8), (-80, 1546.8), (-76.8, 1545.6))]); print('bruzda podwzgórzowa', BP.round(1).tolist()); BP[:, 0] = nd.gaussian_filter1d(BP[:, 0], 1.); B['bruzda-podwzgorzowa'] = M.rury([(BP, [.2, .34, .34, .2])], boki=8)
# strop: tkanka naczyniówkowa rozpięta między taśmami wzgórza, od otworów międzykomorowych do szyszynki; pod nią dwa rzędy kosmków
U = krzywa(TS, .6); U = U[U[:, 1] < -70.5]; ile = 13; sz = np.linspace(-1, 1, ile); zw = np.clip((U[:, 1]-U[0, 1])/7, .12, 1)[:, None]; hx = (U[:, 0]-X0)[:, None]; PX = X0+hx*sz*zw; PZ = U[:, 2][:, None]+.35+.5*(1-sz**2)*zw+.1*np.sin(sz*9+U[:, 1][:, None]*1.7); V_ = np.stack([PX, np.repeat(U[:, 1:2], ile, 1), PZ], -1)
def plat(V_, gr=.4): a, c = V_.shape[:2]; i = np.arange((a-1)*c).reshape(a-1, c)[:, :-1].ravel(); T = np.concatenate([np.stack([i, i+1, i+c], 1), np.stack([i+1, i+c+1, i+c], 1)]); v = V_.reshape(-1, 3); n = M.normalne(v, T); T, n = (T, n) if n[:, 2].mean() > 0 else (T[:, ::-1], -n); return W.lupina(v, T, n, gr)
B['strop'] = plat(V_); B['pol-strop'] = plat(V_[:, ile//2:])
los = np.random.default_rng(2); KS = []
for i, p in enumerate(krzywa(U*[1, 1, 1], .62)):
    for d in (0, 1): KS.append(W.bulka((X0+min(1.0, (p[0]-X0)*.55)*np.clip((p[1]-U[0, 1])/5, .3, 1)+los.normal(0, .16), p[1]+los.normal(0, .2), p[2]-.35-.55*d+los.normal(0, .15)), (.42, .5, .5), nier=.3, rng=i*2+d, poziom=1))
B['splot-trzeciej'] = W.zlacz(*KS); SB = krzywa(np.concatenate([TN[::-1][::3] if TN[0, 1] > TN[-1, 1] else TN[::3], [[17.5, -63.6, 1558.0], [21.6, -61.6, 1551.5]]]), .62)
B['splot-bocznej'] = W.zlacz(*[W.bulka(p+los.normal(0, .5, 3)+[0, 0, .75], np.array([.62, .7, .7])*los.uniform(.7, 1.15), nier=.3, rng=i, poziom=1) for i, p in enumerate(np.repeat(SB, 3, 0))]); B['otwor-miedzykomorowy'] = siatka(sdf(wypelnij('FJ1752'), .3), 500)
# lewe połowy brył wspólnej podstawy, przecięte pośrodku (ryc. 172)
from nerwy import wczytaj_bryly
PP = wczytaj_bryly('mozgowie_podstawa', pelne=True)
def pol(k):
    v, t = np.asarray(PP[k]['v'], float), np.asarray(PP[k]['t']); u, ix = np.unique(v.round(3), axis=0, return_inverse=True); m = trimesh.Trimesh(u, ix.ravel()[t], process=True); m = max(m.split(only_watertight=False), key=lambda q: len(q.faces)) if k == 'cialo-modzelowate' else m
    V, N = W.przytnij(m.vertices, m.faces, m.vertices[:, 0]-X0)[:2]; a = (V, N, M.normalne(V, N)); s = m.section((1, 0, 0), (X0+1e-3, 0, 0)); import shapely as sh
    if s is None: return a
    P = [sh.Polygon(np.asarray(d)[:, 1:]).buffer(0) for d in s.discrete if len(d) > 3]; F = None
    for g in sorted(P, key=lambda g: -g.area): F = g if F is None else F.symmetric_difference(g)
    G_ = [g for g in (F.geoms if hasattr(F, 'geoms') else [F]) if g.geom_type == 'Polygon' and g.area > .3]; Q_, R_, o = [], [], 0
    for g in G_: T = sh.constrained_delaunay_triangles(g); A = np.array([np.asarray(q.exterior.coords)[:3] for q in T.geoms]); Q_.append(A.reshape(-1, 2)); R_.append(np.arange(len(A)*3).reshape(-1, 3)+o); o += len(A)*3
    q, r = np.concatenate(Q_), np.concatenate(R_); q, j = np.unique(q.round(4), axis=0, return_inverse=True); r = j.ravel()[r]; v = np.column_stack([np.full(len(q), X0), q]); nn = np.cross(v[r[:, 1]]-v[r[:, 0]], v[r[:, 2]]-v[r[:, 0]])[:, 0] > 0; r[nn] = r[nn][:, ::-1]; return W.zlacz(a, (v, r, np.tile([-1., 0, 0], (len(v), 1))))
for k in ('cialo-modzelowate', 'sklepienie', 'mozdzek'): B['pol-'+k] = pol(k)
# pień: z gęstych siatek źródłowych, na większej i rzadszej siatce, z wydrążonym wodociągiem i komorą czwartą
PWs = pw.copy(); K = .45; NX = 52; OY, OZ = np.arange(-101, -48, K), np.arange(1462, 1549, K); OX = X0+(np.arange(NX)+.5)*K; G = np.stack(np.meshgrid(OX, OY, OZ, indexing='ij'), -1); x, y, z = G[..., 0]-X0, G[..., 1], G[..., 2]
dwa = lambda *f: np.any([wypelnij(q, odbij=o) for q in f for o in (False, True)], 0)
def pelna(m): c = nd.binary_closing(lus(np.pad(m, ((0, 0), (4, 4), (4, 4)))), iterations=3); return nd.binary_fill_holes(c)[NX:, 4:-4, 4:-4]
KO = np.maximum(sdf(dwa('FJ1738'), .3), sdf(dwa('FJ1731'), .3)); KO = np.maximum(KO, rura([(X0, -76.8, 1545.8), (X0, -73, 1539.5), (X0, -72.6, 1533), (X0, -73.4, 1528)], (1.0, .9)))
SRM, MOS, RDZ = pelna(dwa('FJ1770', 'FJ1762', 'FJ1779', 'FJ1774')), pelna(dwa('FJ1775')), pelna(dwa('FJ1769')); MOS &= ~SRM; RDZ &= ~MOS & ~SRM; sr_, mo_, rd_ = (np.minimum(sdf(m, .5), -KO-.05) for m in (SRM, MOS, RDZ))
for k, q, ile in (('srodmozgowie', sr_, 3000), ('most', mo_, 3200), ('rdzen-przedluzony', rd_, 2600)): B['pol-'+k] = siatka(q, ile)
j = int(round((1496.5-OZ[0])/K)); p_ = np.nonzero((rd_[1, :, j] > 0))[0]; print('dno komory czwartej przy z 1496,5: y =', OY[p_[-1]].round(1), ' przód', OY[p_[0]].round(1))
mow('komora')
# przegroda przezroczysta: cienka blaszka między ciałem modzelowatym a sklepieniem
kr = .5; gy, gz = np.arange(-132, -52, kr), np.arange(1545, 1585, kr); YZ = np.stack(np.meshgrid(gy, gz, indexing='ij'), -1).reshape(-1, 2)
import shapely as sh
def cien(k, do=9.): v, t = B[k][:2]; T = v[t]; T = T[T[:, :, 0].min(1) < X0+do]; return sh.contains_xy(sh.union_all([sh.Polygon(q[:, 1:]).buffer(.05) for q in T]), YZ[:, 0], YZ[:, 1]).reshape(len(gy), len(gz))
cc, fo, th = cien('pol-cialo-modzelowate', 1.5), cien('pol-sklepienie', 7), cien('wzg-reszta', 6) | cien('pol-spoidlo-przednie', 2); m = np.zeros_like(cc); gr_ = {}
for i in range(len(gy)):
    c = np.nonzero(cc[i])[0]
    if not len(c): continue
    sk = np.split(c, np.nonzero(np.diff(c) > 2)[0]+1); gora = sk[-1][0]; dolne = [q[-1] for q in sk[:-1]]+[np.nonzero(fo[i])[0].max(initial=-1), np.nonzero(th[i])[0].max(initial=-1) if not fo[i].any() else -1]; d = max(q for q in dolne) if max(dolne) >= 0 else None
    if d is not None and gora-d > 1 and gy[i] < -72: gr_[i] = (d, gora)
for i in range(min(gr_), max(gr_)+1): d, gora = (int(round(np.interp(i, sorted(gr_), [gr_[q][o] for q in sorted(gr_)]))) for o in (0, 1)); m[i, d:gora+1] = True
m = nd.binary_opening(nd.binary_closing(np.pad(m, 4), iterations=2), iterations=2); from skimage import measure
g_ = nd.gaussian_filter(m.astype('f4'), 1.2); V3 = np.stack([np.zeros_like(g_)-.2, g_-.5, g_-.5, np.zeros_like(g_)-.2]); v, t_, *_ = measure.marching_cubes(V3, 0.); v = np.column_stack([X0+.15+v[:, 0]*.3, gy[0]+(v[:, 1]-4)*kr, gz[0]+(v[:, 2]-4)*kr])
if np.einsum('ij,ij->i', v[t_[:, 0]], np.cross(v[t_[:, 1]], v[t_[:, 2]])).sum() < 0: t_ = t_[:, ::-1]
B['pol-przegroda'] = M.uprosc(v, t_, 1200)
for k, (v, t, n) in B.items(): print(f'   {k:28}{len(t):6}  {v.min(0).round(1)} {v.max(0).round(1)}')
if __name__ == '__main__': zapisz_bryly('miedzymozgowie', B)
