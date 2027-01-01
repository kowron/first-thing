"""Kość skroniowa lewa otwarta wzdłuż nerwu twarzowego (t. V, s. 170–172, 214–217, 222–224): prawdziwa kość z tomografii ucha OpenEar z dorzeźbioną łuską (_ucho_robocze/preparat/kosc.py), rozcięta gładko wygiętą powierzchnią y = f(x, z), która idzie środkiem przewodu słuchowego wewnętrznego, przez kolanko, ścianę jamy bębenkowej, kanał nerwu aż do otworu rylcowo-sutkowego, a dalej środkiem przewodu słuchowego zewnętrznego i wyrostka sutkowatego. Powierzchnia cięcia jest malowana (malarz_ciecia.py), nerwy leżą w otwartych kanałach.
Najpierw: python3 ../_ucho_robocze/preparat/kosc.py --od-nowa (ok. 1 min; katalog UCHO_ROB), potem: python3 licz_skroniowa.py"""
import sys, os; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent), str(D/'_ucho_robocze/preparat')]
import numpy as np, scipy.ndimage as nd, fast_simplification as fs; from scipy.interpolate import RBFInterpolator, RegularGridInterpolator; from scipy.spatial import cKDTree
ARG = sys.argv[1:]; sys.argv = sys.argv[:1]; from siec import *; from kosc import S, X, Y, Z, U, H, piana; from widocznosc import scena, widoczne, poszerz, wez, cienie, szum_pow; from rurki import wiazka, zlacz, jako, pusta, OS, pien, rr
from _bryly_wspolne import cien, zapisz_tk, rura, zloz, czesci, przytnij, zwrot, normalne, wczytaj_tk; from malarz_ciecia import Ciecie, zapisz_obraz, miks, kl, gst
log = lambda *a: print(f'{time.time()-T0:6.1f}', *a, flush=True)
# ——— oś nerwu twarzowego: przewód słuchowy wewnętrzny → odcinek błędnikowy → kolanko → ściana jamy bębenkowej → w dół do otworu rylcowo-sutkowego (kanał z tomografii) ———
OS[0] = (4.2, -75.55, 1510.85)          # nerwy w przewodzie ucięte bliżej kości niż w preparacie ucha
N7 = [(4.2, -76.5, 1512.05), (6., -77., 1512.), (10, -78.8, 1511.9), (14, -80.3, 1511.8), (17, -81.1, 1511.8), (20, -82.2, 1511.9), (22.6, -83.9, 1512.), (24.2, -86., 1511.9), (25.5, -87.6, 1511.6), (27., -87.4, 1511.2), (28.8, -86.2, 1510.4), (30.5, -84.3, 1509.1), (31.9, -82.5, 1507.5), (33.1, -80.8, 1505.1), (33.7, -79.8, 1502.4), (33.9, -79.5, 1499.4), (34.2, -79.7, 1496), (34.8, -79.9, 1492.8), (35.7, -80.2, 1490), (36.8, -81.4, 1487.2), (38.6, -83.4, 1484.6), (40.8, -85.6, 1483.)]
L7 = linia(N7, .25); KOL = int(np.argmin(np.linalg.norm(L7-[25.5, -87.6, 1511.6], axis=1)))
# ——— powierzchnia cięcia ———
_c = [*[(x, z, y-.15) for x, y, z in N7[:-2]], *[(x, z, y-.4) for x, y, z in OS[:4] for z in (z-2.2,)],
      (4, 1517.5, -84), (12, 1518, -84.5), (20, 1517, -85.5), (4, 1503.5, -86), (10, 1504, -86.5), (17, 1504, -87), (6, 1497, -88), (16, 1497, -88), (20.6, 1509.3, -84.4), (21.2, 1506.6, -85.4), (23.6, 1509, -85.2), (25.6, 1509.6, -85.6), (22, 1505, -86), (26, 1505.5, -86), (28.5, 1501.5, -87), (27, 1496.5, -88), (33, 1514.5, -86), (40, 1515, -87),
      (39, 1504, -87.2), (44, 1503, -87.6), (50, 1502.5, -88), (57, 1502, -88), (46, 1510, -87.4), (56, 1512, -87.4), (58, 1522, -87), (61, 1535, -87), (65, 1552, -87), (41, 1498.4, -86), (48, 1497.4, -86), (42, 1494, -81.5), (44, 1489, -79.6), (47, 1484, -79), (50, 1478, -79), (54, 1488, -80), (55, 1495, -83.5), (31.4, 1492.5, -88.5), (30, 1488, -92), (28.6, 1480, -96), (27, 1468, -100), (20, 1488, -92), (41, 1478, -82)]
_c = np.array(_c, float); _f = RBFInterpolator(_c[:, :2]/10, _c[:, 2], kernel='thin_plate_spline', smoothing=.004)
gx, gz = S.o[0], S.o[2]; FF = nd.gaussian_filter(_f(np.stack(np.meshgrid(gx, gz, indexing='ij'), -1).reshape(-1, 2)/10).reshape(len(gx), len(gz)), .45/H).astype('f4'); fc = RegularGridInterpolator((gx, gz), FF, bounds_error=False, fill_value=None); f_ = lambda x, z: fc(np.stack([np.clip(x, gx[0], gx[-1]), np.clip(z, gz[0], gz[-1])], -1)); GFx, GFz = np.gradient(FF, H); GN = np.sqrt(1+GFx**2+GFz**2)
# obrys kości widzianej z boku (y, z): brzeg łuski, wcięcie ciemieniowe, tylny brzeg części sutkowej
OBRYS = [(-122, 1522), (-112, 1528), (-98, 1531.4), (-84, 1531.2), (-73, 1528.8), (-64, 1524.6), (-58, 1519.6), (-55.4, 1515.4), (-56.6, 1512), (-56, 1505), (-59, 1495.6), (-64.6, 1486), (-71, 1476), (-90, 1464), (-122, 1464)]
def pole_obrysu():
    from skimage.draw import polygon; y, z = S.o[1], S.o[2]; p = np.array(OBRYS, float); m = np.zeros((len(y)+80, len(z)+80), bool); a = polygon((p[:, 0]-y[0])/H+40, (p[:, 1]-z[0])/H+40, m.shape); m[a] = True; return nd.gaussian_filter(((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*H).astype('f4'), 1.2/H)[40:-40, 40:-40]
def kanalik():
    """oś struny bębenkowej w kości, tuż przy powierzchni cięcia"""
    c = np.array(CHORDA); return linia([*np.c_[c[:, 0], f_(c[:, 0], c[:, 1])-.12, c[:, 1]].tolist(), (35.0, -80.4, 1503.2)], .25)
def kosc():
    """pole kości przed rozcięciem: kanał nerwu, kanalik struny i nerwu skalistego, naturalny brzeg łuski"""
    q = np.load(f'{ROB}/kosc_{H}.npz'); k, E = q['k'], q['E']; Es = nd.gaussian_filter(E, 1.7/H); w = gst(45, 49, X)*gst(-86, -82, Y)*gst(1524, 1518, Z); gl = np.maximum(np.minimum(k, np.maximum(Es, -(Es+1.1))), Es); k = (k*(1-w)+gl*w).astype('f4')          # boczna powierzchnia: bez smug z brzegu tomografii
    i = slice(0, int(17/H)); m = k[i] < 0; r = int(round(1.4/H)); m = nd.binary_closing(np.pad(m, 8), nd.generate_binary_structure(3, 1), iterations=r)[8:-8, 8:-8, 8:-8]; g = nd.gaussian_filter(((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*H).astype('f4'), .6/H); w = gst(16.5, 12.5, X[i])*gst(1507.4, 1505.4, Z); k[i] = k[i]*(1-w)+g*w; k = smax(k, (7.4+.10*(Y+86)-X).astype('f4')+.0*Z, 1.6)          # szczyt piramidy: gładki, bez poszarpanych komórek
    ob = pole_obrysu()[None]; k = smax(k, np.where(X > 44, ob, -9.).astype('f4'), .6); i0 = int(np.argmin(np.abs(L7[:, 0]-20.6))); k = smax(k, -S.rura(L7[i0:], np.interp(np.arange(len(L7)-i0), [0, 30, KOL-i0, len(L7)-i0-40, len(L7)-i0], [1.0, .95, 1.35, 1.12, 1.5])), .15); k = smax(k, -S.rura(kanalik(), .40), .1); return smax(k, -S.rura(NSW[:, :3], .62), .15).astype('f4')
NSW = linia([(25.4, -87.9, 1511.8), (24.4, -89.4, 1512.7), (22.6, -91.2, 1513.0), (20.4, -92.7, 1512.7), (18.2, -94, 1511.6)], .25)
def bryly():
    """etap 1: rozcięta kość (to, co widać) i pola na powierzchni cięcia → ROB"""
    k = kosc(); cz = f'{ROB}/skroniowa_etap.npz'; h = ((FF[:, None, :]-Y)/GN[:, None, :]).astype('f4'); a = np.maximum(k, h)
    B = lambda n, z=2.5: S.bryla(U[n]['v'], U[n]['t'], z); jm, ew = np.where(X < 44, B('jama-bebenkowa', 3.), 3.).astype('f4'), B('przewod-sluchowy-zewnetrzny', 3.); bl = np.minimum.reduce([B(n, 3.) for n in ('schody-bebenka', 'schody-przedsionka', 'przedsionek', 'kanal-polkolisty-przedni', 'kanal-polkolisty-tylny', 'kanal-polkolisty-boczny', 'odnoga-wspolna-kanalow-polkolistych')]); log('pola')
    v, t, n = siatka_z(S, a, None, najw='duze'); log('kość', len(t)); hv = S.nad(h, v); nf = np.stack([S.nad(np.broadcast_to(q[:, None, :], S.ks), v) for q in (GFx/GN, -1/GN, GFz/GN)], 1); ciete = (np.abs(hv[t]) < .30).all(1) & ((n[t]*nf[t]).sum(-1).mean(1) > .80)
    w = widoczne(scena([(v, t)]), v, t, ile=240); w = poszerz(t, w, len(v), 6); w |= ((S.nad(jm, v) < .9) | ((S.nad(bl, v) < .6) & (v[:, 0] < 29)))[t].all(1) & ~ciete; vv, tt, nn = wez(v, t, w, n); log('widoczne', len(tt), 'cięte', ciete.sum()); ILE = 96000
    vs, ts = fs.simplify(vv.astype('f4'), tt.astype('i4'), target_count=ILE, agg=4); vs = vs.astype(float); GR = np.gradient(nd.gaussian_filter(a, .9)); ns = np.stack([S.nad(q, vs) for q in GR], 1); ns /= np.maximum(np.linalg.norm(ns, axis=1), 1e-9)[:, None]; bh = np.abs(S.nad(h, vs)) < .4; kk = np.gradient(nd.gaussian_filter(k, .7)); nk = np.stack([S.nad(q, vs[bh]) for q in kk], 1); ns[bh] = nk/np.maximum(np.linalg.norm(nk, axis=1), 1e-9)[:, None]; ts = zwrot(vs, ts, ns); log('uproszczone', len(ts))          # przy samym cięciu normalna ściany, nie zaokrąglonego rogu siatki
    np.savez(cz, v=vs, t=ts, n=ns, fp=np.stack([S.nad(F, vs) for F in (jm, ew, bl)], 1)); PLA = dict(k=k, jm=jm, ew=ew, bl=bl)
    # ——— siatka i pola na powierzchni cięcia ———
    U0, V0, U1, V1, PX = OKNO; P = Ciecie(U1-U0, V1-V0, PX, 31); x, z = P.X+U0, P.Y+V0; y = f_(x, z); q = np.stack([x, y, z], -1).reshape(-1, 3); pr = {n_: S.nad(F, q, 1).reshape(P.ks).astype('f4') for n_, F in PLA.items()}; np.savez(f'{ROB}/skroniowa_ciecie.npz', **pr, y=y); log('pola cięcia')
CHORDA = [(34.35, 1494.6), (35.7, 1496.8), (36.1, 1499.6), (35.6, 1502.0)]          # kanalik struny bębenkowej: odchodzi tuż nad otworem rylcowo-sutkowym i wraca ku górze (x, z na powierzchni cięcia)
def pien0(dy, dz, zb, koniec):
    """jak pien() z preparatu ucha, tylko kończy się wcześniej – na dnie przewodu, przed ślimakiem"""
    k = np.array([zb, zb*1.02, zb*1.1, .75, .9]); return linia(np.r_[OS[:5]+np.c_[0*k, dy*k, dz*k], koniec], .6)
def nerwy():
    """nerwy w otwartych kanałach: {klucz: dict(v, t, n[, w])}"""
    N = {}; W = wczytaj_tk('ucho_tkanka'); s7 = np.arange(len(L7)); r7 = np.interp(s7, [0, 60, KOL-14, KOL, KOL+16, len(L7)-60, len(L7)-22, len(L7)], [.92, .86, .72, .86, .80, .84, 1.08, 1.0]); a, b = KOL-7, KOL+9
    a, b = KOL-12, KOL+15; c7 = wiazka(L7, r7, 6, .12, 1.8, od=.5); nr = np.minimum(np.arange(len(c7['v']))//30, 10**6); nr[len(L7)*30:] = 0; q = nr[c7['t']].min(1)
    for nz_, m in (('vii-poczatek', q < a), ('kolanko', (q >= a) & (q < b)), ('_reszta', q >= b)): N[nz_] = {**dict(zip('vtnw', (lambda g: (g[0], g[1], g[2], g[3]))(wez(c7['v'], c7['t'], m, c7['n'], c7['w']))))}          # jeden ciągły nerw, podzielony na nazwane odcinki
    q = N.pop('_reszta')
    K = L7[-1]; G1 = linia([tuple(L7[-6]), tuple(K+[1.6, -1.7, -.4]), (45.6, -90.2, 1482.8), (49.4, -93.4, 1484.6)], .3); G2 = linia([tuple(L7[-6]), tuple(K+[1.4, -1.6, -1.3]), (44.6, -89.4, 1479.2), (47.4, -92.2, 1475.4)], .3); N['vii-kanal'] = zlacz(q, *[jako(rura(g, np.linspace(.74, .56, len(g)), 12)) for g in (G1, G2)])
    N['uszny-tylny'] = jako(rura(linia([(35.9, -80.4, 1489.4), (37.6, -82.6, 1488.4), (39.6, -84.6, 1488.8), (41.6, -86.0, 1490.4)], .3), .40, 10)); N['dwubrzuscowa'] = jako(rura(linia([(36.2, -80.8, 1488.6), (36.6, -81.2, 1485.4), (36.4, -80.8, 1481.4)], .3), .38, 10))
    # zwój kolanka: wrzecionowate zgrubienie na szczycie zgięcia, z niego nerw skalisty większy
    from trimesh.creation import icosphere; I = icosphere(3, 1.); m = np.asarray(I.vertices); e1 = np.array([.75, .30, -.1]); e1 /= np.linalg.norm(e1); e2 = np.cross(e1, [0, 0, 1.]); e2 /= np.linalg.norm(e2); e3 = np.cross(e1, e2); v = np.array([25.3, -88.15, 1511.75])+m@np.stack([e1*1.75, e2*1.12, e3*1.12]); N['zwoj-kolanka'] = dict(v=v, t=np.asarray(I.faces), n=normalne(v, np.asarray(I.faces)))
    N['skalisty-wiekszy'] = jako(rura(NSW, np.linspace(.46, .38, len(NSW)), 12)); N['posredni'] = jako(rura(pien(-1.45, .1, 1.0, [(22.8, -84.4, 1510.9), (24.1, -86.3, 1511.0), (25.1, -87.6, 1511.3)]), .27, 9))
    N['struna'] = jako(zloz(rura(kanalik(), .27, 9), tuple(W['struna-bebenkowa'][q_] for q_ in 'vtn')))
    N['strzemiaczkowy'] = jako(rura(linia([(33.4, -80.6, 1503.4), (32.9, -81.1, 1504.3), (32.2, -81.4, 1505.2)], .2), .22, 8))
    SLI = pien0(-1.0, -1.15, .8, [(21.0, -82.6, 1509.2), (21.9, -83.6, 1509.1)]); PG = pien(1.05, 1.0, .8, [(24.4, -81.4, 1511.0), (26.4, -81.6, 1510.9)]); PD = pien(1.1, -1.1, .8, [(24.2, -80.9, 1508.5), (26.0, -81.6, 1507.9)]); N['slimakowy'] = wiazka(SLI, rr(SLI, 1.18, 1.1), 9, .13); N['przedsionkowy'] = zlacz(wiazka(PG, rr(PG, .98, .84), 7, .14, .9, od=1.), wiazka(PD, rr(PD, .96, .74), 7, .14, .8, od=2.)); b_ = wczytaj_tk('ucho_preparat')['blona']; g = przytnij(np.c_[b_['v'], b_.get('w', np.zeros(len(b_['v'])))], b_['t'], b_['v'][:, 1]+87.4+.35*(b_['v'][:, 2]-1505), np.c_[b_['n'], np.zeros(len(b_['v']))], 0.); N['blona'] = dict(v=np.asarray(g[0])[:, :3], w=np.asarray(g[0])[:, 3], t=np.asarray(g[1]), n=np.asarray(g[2])[:, :3]/np.maximum(np.linalg.norm(np.asarray(g[2])[:, :3], axis=1), 1e-9)[:, None])          # przednia część błony bębenkowej zdjęta: widać rękojeść młoteczka i strunę
    # nerw przewodu słuchowego zewnętrznego: gałązka po górnej ścianie, od granicy części chrzęstnej do błony, i gałąź błony bębenkowej na jej powierzchni bocznej
    V_ = U['przewod-sluchowy-zewnetrzny']['v']; kr = np.array([0, .62, .78]); P = []
    for x in (50.6, 48, 45, 42, 39, 36.6): m = V_[np.abs(V_[:, 0]-x) < .6]; c = m.mean(0); q = m[int(np.argmax(((m-c)/np.linalg.norm(m-c, axis=1)[:, None])@kr))]; P.append((x, *(q+kr*.28)[1:]))
    g = linia([(53.4, P[0][1]-1.2, P[0][2]+.5), (52, P[0][1]-.4, P[0][2]+.3), *P], .3); N['przewodu-zewn'] = jako(rura(g, np.linspace(.20, .15, len(g)), 8)); d_ = N['blona']; z_ = lambda y, z: d_['v'][int(np.argmin(np.hypot(d_['v'][:, 1]-y, d_['v'][:, 2]-z)-.0*d_['v'][:, 0]))]+[.16, 0, 0]
    gal = lambda L, r: rura(linia(L, .2), r, 6); G = [tuple(z_(y, z)) for y, z in ((-85.4, 1507.4), (-85.6, 1506.2), (-85.9, 1504.9), (-86.1, 1503.6))]; N['galaz-blony'] = jako(gal([P[-1], tuple(np.array(P[-1])*.45+np.array(G[0])*.55+[.1, 0, .1]), *G], .14))
    return N
def podklad(v, t, n, pola, glebia, ile=.035):
    """pasek tej samej powierzchni tuż pod granicami nazwanych części: na stykach nie widać włosowatych szpar"""
    k = np.argmax(np.stack(list(pola.values()), 1), 1); w = poszerz(t, (k[t] != k[t[:, :1]]).any(1), len(v), 2) & (glebia[t] > .3).all(1); return wez(v-n*ile, t, w, n)
def maluj(zapis=True):
    """etap 2: malowanie cięcia, siatka cięcia, nerwy, części kości, zacienienie → bryly/skroniowa.npz, skroniowa_obraz.webp"""
    U0, V0, U1, V1, PX = OKNO; P = Ciecie(U1-U0, V1-V0, PX, 31); x, z = P.X+U0, P.Y+V0; Q = np.load(f'{ROB}/skroniowa_ciecie.npz'); k, jm, ew, bl = (Q[q] for q in ('k', 'jm', 'ew', 'bl')); m = k < 0
    zb = .62+.35*gst(1512, 1524, z)*gst(50, 56, x)+5.*gst(2.95, 2.0, bl)+1.2*gst(1.6, .6, ew)+.55*gst(37, 41, x)*gst(1502, 1497, z); b, h = P.kosc(m, zb); b = b*.80+np.array([.885, .815, .69], 'f4')*.20; h = .62+(h-.62)*.85; P.kol[:] = (.72, .56, .47); P.h[:] = .4; P.klad(np.ones(P.ks), b, h)
    kap = gst(2.6, .4, bl)*m; P.klad(kap*.55, '#F4EDDC'); d = P.odl(m)                         # torebka kostna błędnika: najbielsza, bez jamek
    P.klad(gst(.34, .10, np.where(jm < 1.2, d, 9.))*m*.85, '#CF9086', .62); P.klad(gst(.50, .14, np.where((ew < 1.1) & (x > 34), d, 9.))*m*.9, '#DDAE98', .6); kom = (jm >= 1.2) & (ew >= 1.1) & (bl > .8) & (x > 33) & (z < 1517); P.klad(gst(.20, .05, np.where(kom, d, 9.))*m*.6, '#D9A491', .6)          # błona śluzowa jamy bębenkowej i komórek, skóra przewodu
    P.kol *= (1-.18*np.exp(-d/.09))[..., None]
    # siatka cięcia: gęsta krata przycięta polem kości
    s = .29; gx_, gz_ = np.arange(U0+.2, U1-.2, s), np.arange(V0+.2, V1-.2, s); nx, nz = len(gx_), len(gz_); GX, GZ = np.meshgrid(gx_, gz_, indexing='ij'); F = -nd.map_coordinates(k, [(GX-U0)/PX-.5, (GZ-V0)/PX-.5], order=1).ravel(); v = np.stack([GX, f_(GX, GZ), GZ], -1).reshape(-1, 3); i = np.arange(nx-1)[:, None]*nz+np.arange(nz-1)[None]; i = i.ravel(); t = np.concatenate([np.c_[i, i+nz, i+nz+1], np.c_[i, i+nz+1, i+1]]); t = t[(F[t] > 0).any(1)]
    nn = np.stack([(q / GN)[tuple(np.clip(np.rint((v[:, [0, 2]]-[gx[0], gz[0]])/H).astype(int), 0, np.array(FF.shape)-1).T)] for q in (GFx, -np.ones_like(FF), GFz)], 1); w = np.asarray(przytnij(v, t, F+.05, nn, 0.), dtype=object); v, t, nn = np.asarray(w[0], float), np.asarray(w[1], int), np.asarray(w[2], float); t = zwrot(v, t, nn); v[:, 1] -= .015
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); u_, i_, il = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); e = e[i_[il == 1]]; m_ = len(v); br = np.unique(e); na = np.full(m_, -1); na[br] = np.arange(len(br)); d_ = v[e[:, 1]]-v[e[:, 0]]; zw = np.cross(d_, nn[e[:, 0]]); nb = np.zeros((len(br), 3)); [np.add.at(nb, na[e[:, q_]], zw) for q_ in (0, 1)]; nb /= np.maximum(np.linalg.norm(nb, axis=1), 1e-9)[:, None]; L_ = len(br); a_, b_ = na[e[:, 0]], na[e[:, 1]]          # brzeg cięcia zawinięty w głąb: bez szpar między cięciem a ścianami jam
    t = np.concatenate([t, np.c_[m_+a_, m_+L_+a_, m_+b_], np.c_[m_+b_, m_+L_+a_, m_+L_+b_]]); v = np.concatenate([v, v[br], v[br]-nn[br]*.34-nb*.16]); nz = nn[br]*.75+nb*.65; nz /= np.linalg.norm(nz, axis=1)[:, None]; nn = np.concatenate([nn, nz, nz]); CI = dict(v=v, t=t, n=nn, p=np.concatenate([v[:m_], v[br]-nb*.10, v[br]-nb*.16])); log('cięcie', len(t))
    # części kości
    E = np.load(f'{ROB}/skroniowa_etap.npz'); v, t, n = E['v'], E['t'], E['n']; ij = tuple(np.clip(np.rint((v[:, [0, 2]]-[gx[0], gz[0]])/H).astype(int), 0, np.array(FF.shape)-1).T); gn = GN[ij]; glebia = (v[:, 1]-f_(v[:, 0], v[:, 2]))/gn; v = v+np.stack([-GFx[ij]/gn, 1/gn, -GFz[ij]/gn], 1)*(gst(.10, .03, glebia)*.07)[:, None]          # kość pod malowanym cięciem cofnięta o włos, żeby nie przebijała
    jmv, ewv, blv = E['fp'].T; d7 = cKDTree(L7[int(np.argmin(np.abs(L7[:, 0]-21.4))):-34]).query(v)[0]; OP = linia(OS[1:], .25); dp, ip = cKDTree(OP).query(v); wn = (n*(OP[ip]-v)).sum(1)/np.maximum(dp, 1e-6)
    K_ = nd.map_coordinates(np.load(f'{ROB}/kosc_{H}.npz')['E'], ((v-S.p0)/H).T, order=1); pola = {'kosc': np.full(len(v), 0.), 'jama': .75-np.where(v[:, 0] < 43, jmv, 9.), 'przewod-zewn': .95-np.where((v[:, 0] > 33.5) & (v[:, 0] < 51), ewv, 9.), 'kanal': 1.5-d7, 'slimak': .5-np.where((v[:, 0] < 28.9) & (v[:, 1] < -80), blv, 9.), 'przewod-wewn': np.where((wn > .25) & (v[:, 0] < 24), 4.6-dp, -9.), 'komorki': np.where((K_ < -1.5) & (ewv > 1.6) & (v[:, 0] > 35) & (v[:, 2] < 1515) & (v[:, 2] < 1476+90), np.minimum(-K_-1.1, 2.), -9.)}
    for q in pola: pola[q] = np.clip(pola[q], -3, 3)
    pola['komorki'] = np.minimum(pola['komorki'], .6); C_ = czesci(v, t, n, pola); C_['kosc'] = jako(zloz(tuple(C_['kosc'][e] for e in 'vtn'), podklad(v, t, n, pola, glebia))); [print(q, len(w['t'])) for q, w in C_.items()]
    N = nerwy(); W = wczytaj_tk('ucho_tkanka'); kost = [(W[q]['v'], W[q]['t']) for q in ('mloteczek', 'kowadelko', 'strzemiaczko')]; al = [(b_['v'], b_['t']) for b_ in (*C_.values(), CI, *N.values())]+kost; R = scena(al); out = {}
    for q, b_ in {**C_, **N}.items():
        a_ = cienie(R, b_['v'], b_['n'], 9., 64); c = {**{e: b_[e] for e in 'vtn'}, 'a': np.clip(.20+.84*a_, 0, 1) if q in C_ else np.clip(.34+.70*a_, 0, 1)}
        if q in C_: c['w'] = np.clip((.80-a_)*1.1+.06*szum_pow(b_['v'], 3., 4), 0, .9)
        elif 'w' in b_: c['w'] = b_['w']
        out[q] = c
    CI['pl'] = CI['p'][:, [0, 2]]-[U0, V0]; CI['a'] = np.clip(.42+.60*cienie(scena([(b_['v'], b_['t']) for b_ in N.values()]+kost+[(CI['v'], CI['t'])]), CI['v'], CI['n'], 6., 48), 0, 1); out['ciecie'] = CI
    if not zapis: return out, P          # obraz okolicy jest wspólny: z dalszymi widokami składa go licz_skroniowa2.py
    R_ = zapisz_obraz(D/'bryly/skroniowa_obraz.webp', [P], 80)[0]; CI['u'] = np.c_[R_[0]+CI['pl'][:, 0]*R_[2], R_[1]+CI['pl'][:, 1]*R_[3]]; zapisz_tk('skroniowa', out, krok=.005)
OKNO = 2., 1476., 68., 1552., .08
if __name__ == '__main__':
    if not os.path.exists(f'{ROB}/skroniowa_ciecie.npz') or '--od-nowa' in ARG: bryly()
    maluj()
