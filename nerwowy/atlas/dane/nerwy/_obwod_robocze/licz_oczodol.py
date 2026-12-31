"""Oczodół lewy otwarty od góry i z boku (t. V, s. 167–190): sklepienie i ściana boczna odcięte jedną skośną płaszczyzną, brzeg kości malowany (malarz_ciecia.py). Kości, mięśnie i gruczoł łzowy z otwartego modelu ciała (pełna siatka źródłowa, wygładzona), gałka oczna – kula z rogówką w tym samym miejscu; komórki sitowe i sieć naczyń na twardówce wymodelowane tutaj.
python3 licz_oczodol.py [katalog pośredni]"""
import sys; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, trimesh, fast_simplification as fs, cialo as C, licz_czaszka as LC
from scipy import ndimage as nd; from skimage import measure
from _bryly_wspolne import cien, zapisz_tk, obj; from malarz_ciecia import Ciecie, wielokaty, trojkaty, zapisz_obraz, miks, kl, gst
H = LC.H = .5; A0 = LC.A0 = np.array([-3., -192., 1484.]); N = LC.N = np.array([142, 236, 128]); X, Y, Z = LC.G = [A0[i]+H*np.arange(N[i]) for i in range(3)]; XX, YY, ZZ = X[:, None, None], Y[None, :, None], Z[None, None, :]
edt = lambda W: nd.distance_transform_edt(~W, sampling=H); dd = lambda W, g=.8: nd.gaussian_filter(np.where(W, -edt(~W), edt(W)).astype('f4'), g)
# płaszczyzna cięcia: przez punkt O, normalna w górę i w bok; e1 – ku bokowi w płaszczyźnie, e2 – ku tyłowi
KAT = np.radians(27); O = np.array([14., -140., 1531.]); NR = np.array([np.sin(KAT), 0, np.cos(KAT)]); E1 = np.array([np.cos(KAT), 0, -np.sin(KAT)]); E2 = np.array([0., 1, 0])
OBRYS = [(-14.5, -150), (-14.5, -120), (-13, -100), (-4, -87), (12, -82), (30, -84), (45, -93), (54, -108), (56, -126), (53, -146), (45, -161), (33, -170.5), (16, -176), (0, -178), (-10, -176), (-14.5, -166)]                    # brzeg preparatu (e1, y)
PX = .085; U0, V0, U1, V1 = -16., -180., 58., -80.
def pole_obrysu(u, v):
    from scipy.interpolate import splprep, splev; q = np.array(OBRYS+OBRYS[:1], float).T; c = np.array(splev(np.linspace(0, 1, 400), splprep(q, s=0, per=True)[0])).T; g = np.stack(np.meshgrid(np.arange(-40, 90, .5), np.arange(-200, -60, .5), indexing='ij'), -1); w = measure.points_in_poly(g.reshape(-1, 2), c).reshape(g.shape[:2]); f = nd.gaussian_filter((edt(w)-edt(~w)).astype('f4'), 1.5); return nd.map_coordinates(f, [(u+40)/.5, (np.broadcast_to(v, u.shape)+200)/.5], order=1, mode='nearest')
def siatka(F, ile, okruch=80):
    F = np.pad(np.clip(.5-F/(2*H), 0, 1), 1); v, t, _, _ = measure.marching_cubes(F, .5); m = trimesh.Trimesh(v, t, process=False); cz = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(t)); t = t[np.isin(cz, np.flatnonzero(np.bincount(cz) > okruch))]; v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=5); uz, ix = np.unique(t, return_inverse=True); v = v[uz].astype(float); t = ix.reshape(-1, 3)
    G = nd.gaussian_filter(F, .9); n = -np.stack([nd.map_coordinates(np.gradient(G, axis=i), v.T, order=1) for i in range(3)], 1); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; v = (v-1)*H+A0; f = v[t]; zl = np.einsum('ij,ij->i', np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]), n[t].mean(1)) < 0; t[zl] = t[zl][:, ::-1]; return dict(v=v, t=t, n=n)
def bez(b, zle): t = b['t'][~zle]; uz, ix = np.unique(t, return_inverse=True); return {**{k: w[uz] for k, w in b.items() if k != 't'}, 't': ix.reshape(-1, 3)}
def gladka(kod, ile, oczko=.3, g=1.3, grub=.12):
    """pełna siatka źródłowa → gładka bryła (przez pole odległości, lekko pogrubiona, żeby cienkie ścięgna nie zniknęły)"""
    v, t = obj(kod); lo = v.min(0)-2; n = np.ceil((v.max(0)-lo+2)/oczko).astype(int); s = LC.H, LC.A0, LC.N; LC.H, LC.A0, LC.N = oczko, lo, n; W = LC.wypelnij(v, t); LC.H, LC.A0, LC.N = s; P, _ = trimesh.sample.sample_surface(trimesh.Trimesh(v, t, process=False), 60000, seed=1); q = np.rint((P-lo)/oczko).astype(int); W[tuple(np.clip(q, 0, n-1).T)] = True
    F = nd.gaussian_filter((nd.distance_transform_edt(~W)-nd.distance_transform_edt(W)).astype('f4')*oczko, g)-grub; v, t, _, _ = measure.marching_cubes(F, 0.); m = trimesh.Trimesh(v, t, process=False); cz = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(t)); t = t[cz == np.bincount(cz).argmax()]; v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=5); uz, ix = np.unique(t, return_inverse=True); v = v[uz].astype(float); t = ix.reshape(-1, 3)
    G = np.stack([nd.map_coordinates(np.gradient(nd.gaussian_filter(F, 1.), axis=i), v.T, order=1) for i in range(3)], 1); G /= np.maximum(np.linalg.norm(G, axis=1), 1e-9)[:, None]; v = v*oczko+lo; f = v[t]; zl = np.einsum('ij,ij->i', np.cross(f[:, 1]-f[:, 0], f[:, 2]-f[:, 0]), G[t].mean(1)) < 0; t[zl] = t[zl][:, ::-1]; return dict(v=v, t=t, n=G)
def wlokna(b, os_, przyczep, czolo=6., tyl=3.):
    """współrzędne włókna (wzdłuż osi, w poprzek, w głąb) i udział ścięgna przy obu końcach; os_ – łamana wzdłuż mięśnia"""
    P = np.array(os_, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; T = np.linspace(0, d[-1], 200); Q = np.stack([np.interp(T, d, P[:, i]) for i in range(3)], 1); Q = nd.gaussian_filter1d(Q, 6, axis=0, mode='nearest'); i = np.argmin(((b['v'][:, None]-Q[None])**2).sum(-1), 1); s = T[i]; st = np.gradient(Q, axis=0)[i]; st /= np.linalg.norm(st, axis=1)[:, None]; r = b['v']-Q[i]
    w = np.cross(st, przyczep if przyczep is not None else [0, 0, 1.]); w /= np.linalg.norm(w, axis=1)[:, None]; h = np.cross(w, st); sk = lambda a: (a-a.min())/max(np.ptp(a), 1e-6); x = np.einsum('ij,ij->i', r, w); sz = nd.maximum_filter1d(np.array([np.abs(x[np.abs(i-k) < 5]).max(initial=.5) for k in range(200)]), 9); sc = np.maximum(gst(d[-1]-czolo-1.5, d[-1]-czolo+2, s+.8*np.sin(x*2.3)), gst(tyl+1.5, tyl-1, s)); return np.c_[sk(s), .5+.5*x/sz[i], sk(np.einsum('ij,ij->i', r, h)), sc]*255
if __name__ == '__main__':
    kat = Path(sys.argv[1]) if len(sys.argv) > 1 else None; pl = kat and kat/'oczodol.npz'; KOSCI = ('kosc-klinowa', 'kosc-sitowa', 'kosc-podniebienna', 'szczeka', 'kosc-lzowa', 'kosc-nosowa', 'kosc-czolowa', 'kosc-jarzmowa', 'kosc-skroniowa')
    if pl and pl.exists(): W = dict(np.load(pl))
    else:
        W = {n: np.zeros(N, bool) for n in KOSCI}
        for i, s in C.spis(True):
            if i in W and s != 'P': v, t, *_ = C._jedna(i, s); W[i] |= LC.wypelnij(np.asarray(v, float), np.asarray(t))
        if pl: np.savez_compressed(pl, **W)
    B = np.logical_or.reduce(list(W.values())); B = LC.domknij(B, 1.2)
    K = LC.kanal([(12, -115.5, 1531.6), (14.6, -120, 1529.2), (17, -124, 1527.2)], (2.7, 2.5, 2.7)) | LC.kanal([(15.6, -112, 1524.5), (18.5, -119, 1525.4), (21, -124, 1526)], 2.6) | LC.kanal([(17, -113, 1529), (20.5, -119.5, 1528.8), (26, -125.5, 1530.2)], (2.4, 2.4, 1.5))                    # kanał wzrokowy, szczelina oczodołowa górna – jak w podstawie czaszki
    for id, r in (('nerw-wzrokowy', 2.2), ('nerw-okoruchowy', 1.4), ('nerw-bloczkowy', .9), ('nerw-odwodzacy', 1.1), ('nerw-oczny', 1.6), ('nerw-lzowy', .8), ('nerw-czolowy', 1.1), ('nerw-nosowo-rzeskowy', 1.)): K |= LC.kanal(LC.os_(id, 'oczodol')[::2], r+.2)
    # komórki sitowe: pęcherzyki powietrzne z cienkimi przegrodami między oczodołem a jamą nosa
    pkt = np.random.default_rng(7).uniform((3.5, -160, 1505), (13.5, -124, 1534), (400, 3)); wyb = []
    for p in pkt:
        if all(np.linalg.norm((p-q)*[1.3, 1, 1.1]) > 7.4 for q in wyb): wyb.append(p)
    from scipy.spatial import cKDTree; g = np.stack(np.meshgrid(X, Y, Z, indexing='ij'), -1); dst = cKDTree(np.array(wyb)*[1.3, 1, 1.1]).query(g.reshape(-1, 3)*[1.3, 1, 1.1], k=2)[0]; KOM = ((dst[:, 1]-dst[:, 0])/2).reshape(N); sit = LC.domknij(W['kosc-sitowa'], 2.5) & (XX > 2.6); gs = edt(~(sit | W['kosc-lzowa'])); B |= sit; KOM = nd.gaussian_filter(np.maximum(.55-KOM, .75-gs).astype('f4'), .9)
    ko = np.maximum(np.maximum(dd(B, .75), -KOM), -dd(K, .7)); u = (XX-O[0])*E1[0]+(ZZ-O[2])*E1[2]; h = (XX-O[0])*NR[0]+(ZZ-O[2])*NR[2]; OBR = np.stack([pole_obrysu(u[:, 0], np.full(u[:, 0].shape, y)) for y in Y], 1); DN = 1494.-ZZ
    pelny = np.maximum(np.maximum(ko, OBR), DN).astype('f4'); A = siatka(np.maximum(pelny, np.broadcast_to(h, N)), 34000); hv = (A['v']-O)@NR; A = bez(A, (np.abs(hv[A['t']]) < .28).all(1) & ((A['n'][A['t']]@NR).mean(1) > .75))
    A['w'] = gst(.9, .2, nd.map_coordinates(np.abs(KOM), ((A['v']-A0)/H).T, order=1))
    # ——— malowanie cięcia ———
    P = Ciecie(U1-U0, V1-V0, PX, 21); a, b = P.X+U0, P.Y+V0; Q = O+a[..., None]*E1+np.stack([0*b, b-O[1], 0*b], -1); q = nd.map_coordinates(pelny, ((Q.reshape(-1, 3)-A0)/H).T, order=3, mode='nearest').reshape(a.shape); km = nd.map_coordinates(KOM, ((Q.reshape(-1, 3)-A0)/H).T, order=1, mode='nearest').reshape(a.shape)
    P.kol[:] = (.86, .79, .66); P.klad(np.ones(P.ks), *P.kosc(q < 0, .9)); P.klad(gst(.55, .2, km)*(q < 0)*.7, '#CF9C8B', .5); P.kol *= (1-.2*np.exp(-P.odl(q < 0)/.10))[..., None]
    # ——— gałka oczna: twardówka z naczyniami, tęczówka i źrenica (obraz w układzie biegunowym rozłożonym na kwadrat) ———
    SR, R = np.array([30.2, -152.2, 1518.4]), 12.1; os_oka = np.array([-.03, -1., -.02]); os_oka /= np.linalg.norm(os_oka); ea = np.cross(os_oka, [0, 0, 1.]); ea /= np.linalg.norm(ea); eb = np.cross(ea, os_oka)
    G = Ciecie(30, 30, .06, 22); gx, gy = G.X-15, G.Y-15; rr = np.hypot(gx, gy)*12.; fi = np.arctan2(gy, gx)                    # rr – kąt od bieguna przedniego w stopniach (15 mm = 180°)
    kol = miks('#EDE5D6', '#D9C6B0', kl(.35+.2*G.szum(5.)+.1*G.szum(1.)+.35*gst(80, 150, rr))); kol = miks(kol, '#E3B9A8', gst(34, 60, rr)*gst(110, 70, rr)*.35)
    from PIL import Image, ImageDraw; I = Image.new('L', tuple(2*k for k in G.ks)); d = ImageDraw.Draw(I); r_ = np.random.default_rng(3)
    for k in range(26):
        f, z, gw = r_.uniform(0, 2*np.pi), r_.uniform(120, 150), r_.uniform(.5, 1.)
        while z > 38: f2 = f+r_.normal(0, .035); z2 = z-1.6; c = lambda f, z: [(np.cos(f)*z/12+15)*2/G.px, (np.sin(f)*z/12+15)*2/G.px]; d.line([*c(f, z), *c(f2, z2)], fill=int(255*gw*min(1, (z-30)/45)), width=3 if z > 90 else 2); f, z = f2, z2
    na = nd.gaussian_filter(np.asarray(I.resize(G.ks, Image.BOX), 'f4').T/255, .6); kol = miks(kol, '#B5524A', na*.62)
    pr = np.sin(fi*61+2*G.szum(.5))*.5+np.sin(fi*37+G.szum(.8))*.5; te = miks('#7E6A52', '#4E3E30', kl(.45+.28*pr+.5*gst(24, 30, rr)-.5*gst(17, 13, rr))); kol = miks(kol, te, gst(31., 29., rr)); kol = miks(kol, '#0F0C0D', gst(12., 11., rr)); kol = miks(kol, '#8E8478', np.exp(-((rr-31)/1.8)**2)*.6); G.kol = np.clip(kol, 0, 1); G.h = (.5+.03*G.szum(.6)+.10*na)*(gst(26, 34, rr))+.5*(1-gst(26, 34, rr)); G.h = G.h.astype('f4')
    m = trimesh.creation.icosphere(4, 1.); n = m.vertices; th = np.degrees(np.arccos(np.clip(n@os_oka, -1, 1))); pr_ = R+1.9*np.cos(np.radians(np.clip(th*90/31, 0, 90)))**1.; v = SR+n*pr_[:, None]; m2 = trimesh.Trimesh(v, m.faces, process=False); fi = np.arctan2(n@eb, n@ea); u2 = np.c_[np.cos(fi)*th/12+15, np.sin(fi)*th/12+15]/30; OKO = dict(v=v, t=np.asarray(m.faces), n=np.asarray(m2.vertex_normals), pol=u2)
    out = {'kosc': A}; MN = {}
    KODY = {'prosty-gorny': ('FJ1323', 1500, [(17, -121, 1530), (24, -140, 1531.5), (29, -161, 1528)]), 'prosty-dolny': ('FJ1295', 1500, [(17, -119.5, 1526), (24, -138, 1508), (29, -160, 1507)]), 'prosty-boczny': ('FJ1304', 1500, [(18.5, -119.5, 1527), (36, -138, 1520), (41, -159, 1518)]), 'prosty-przysrodkowy': ('FJ1308', 1400, [(15.5, -121, 1527.5), (14, -140, 1523), (18, -161, 1518)]), 'skosny-gorny': ('FJ1322', 1800, [(14.5, -122.5, 1530), (12.5, -145, 1532.5), (13, -164.5, 1533.4), (22, -160, 1532), (33, -152, 1531)]), 'skosny-dolny': ('FJ1294', 1300, [(14, -165, 1505), (26, -157, 1504.5), (41, -143, 1516)]), 'dzwigacz-powieki': ('FJ1306', 1800, [(16.5, -120, 1531), (21, -140, 1535.5), (27, -158, 1533), (28, -165, 1522)])}
    for k, (kod, ile, os_) in KODY.items(): b_ = gladka(kod, ile); b_['wl'] = wlokna(b_, os_, None if 'boczny' not in k and 'przysr' not in k else np.array([1., 0, 0]), *{'skosny-gorny': (24, 2), 'dzwigacz-powieki': (11, 3), 'skosny-dolny': (2.5, 1)}.get(k, (6, 3))); MN[k] = b_
    out['gruczol'] = gladka('FJ1299', 1500, g=1.7); out['bloczek'] = gladka('FJ1329', 500, .22); out['pierscien'] = gladka('FJ1291', 900, .22)
    out['oko'] = {k: OKO[k] for k in 'vtn'}; wsz = [(b['v'], b['t']) for b in (*out.values(), *MN.values())]
    for k, b in {**out, **MN}.items(): b['a'] = np.clip(cien(b['v'], b['n'], wsz, zasieg=16., ile=64, od=.3)*1.15, .18, 1); print(k, len(b['t']), 'trójkątów')
    R_ = zapisz_obraz(D/'bryly/oczodol_obraz.webp', [P, G]); p2, t = trojkaty(wielokaty(-q+.03, U0, V0, PX)); v = O+p2[:, :1]*E1+np.c_[np.zeros(len(p2)), p2[:, 1]-O[1], np.zeros(len(p2))]+NR*.05; f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])@NR < 0; t[f] = t[f][:, ::-1]
    wsz = [(b['v'], b['t']) for k, b in (*out.items(), *MN.items()) if k != 'kosc']; nn = np.tile(NR, (len(v), 1)); out['ciecie'] = dict(v=v, t=t, n=nn, a=np.clip(cien(v, nn, wsz, zasieg=16., ile=64, od=.1)*1.1, .3, 1), u=np.c_[R_[0][0]+(p2[:, 0]-U0)*R_[0][2], R_[0][1]+(p2[:, 1]-V0)*R_[0][3]])
    out['oko']['u'] = np.c_[R_[1][0]+OKO['pol'][:, 0]*30*R_[1][2], R_[1][1]+OKO['pol'][:, 1]*30*R_[1][3]]; zapisz_tk('oczodol', out, krok=.01); np.savez_compressed(D/'bryly/oczodol_miesnie.npz', **{f'{k}|{x}': np.asarray(b[x], 'f4') if x == 'v' else b[x].astype('u2') if x == 't' else np.rint(b[x]*127).astype('i1') if x == 'n' else np.rint(b[x]*255).astype('u1') if x == 'a' else np.clip(np.rint(b[x]), 0, 255).astype('u1') for k, b in MN.items() for x in ('v', 't', 'n', 'a', 'wl')})
