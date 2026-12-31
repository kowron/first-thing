"""Głęboka okolica twarzy z boku (t. V, s. 190–207): lewa połowa czaszki bez łuku jarzmowego, z odciętą gałęzią żuchwy; otwarty od boku kanał podoczodołowy i kanał żuchwy. Kości z otwartego modelu ciała, okienka wzdłuż tych samych osi, którymi biegną nerwy; płaszczyzny cięcia malowane (malarz_ciecia.py).
python3 licz_szczeka.py [katalog pośredni] → bryly/szczeka.npz, szczeka_obraz.webp"""
import sys, json; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, trimesh, cialo as C, licz_czaszka as LC, licz_oczodol as LO; from scipy import ndimage as nd
from _bryly_wspolne import cien, zapisz_tk; from nerwy import krzywa; from malarz_ciecia import Ciecie, wielokaty, trojkaty, zapisz_obraz, kl, gst
H = LC.H = LO.H = .5; A0 = LC.A0 = LO.A0 = np.array([-3., -190., 1416.]); N = LC.N = LO.N = np.array([156, 246, 262]); X, Y, Z = LC.G = [A0[i]+H*np.arange(N[i]) for i in range(3)]; XX, YY, ZZ = X[:, None, None], Y[None, :, None], Z[None, None, :]; dd, edt = LO.dd, LO.edt
os_ = lambda id, ok: np.array(next(q for q in json.loads((D/f'gotowe/{ok}.json').read_text())['struktury'] if q['id'] == id)['krzywe'][0]['os'], float)
def okienko(P, r, k, gl=99.):
    """wszystko w bok od osi P w promieniu r + k·(odległość w bok), najwyżej gl mm – z boku widać dno kanału"""
    Q = krzywa(np.array(P, float), .7); yy, zz = np.meshgrid(Y, Z, indexing='ij'); d = np.stack([np.hypot(yy-q[1], zz-q[2]) for q in Q], -1).astype('f4'); W = np.full(N, 99., 'f4')
    for ix, x in enumerate(X):
        g = x-Q[:, 0]; ok = (g > -r*.6) & (g < gl)
        if ok.any(): W[ix] = (d[..., ok]-(r+k*np.maximum(g[ok], 0))).min(-1)
    return W
PX = .1
OBRYS = [(-196, 1500), (-190, 1522), (-172, 1534), (-140, 1538), (-108, 1535), (-86, 1524), (-75, 1506), (-74, 1488), (-80, 1468), (-84, 1440), (-100, 1410), (-150, 1405), (-196, 1420), (-202, 1460)]                    # brzeg preparatu (y, z): u góry i z tyłu równy łuk
def obrys():
    from scipy.interpolate import splprep, splev; from skimage import measure; q = np.array(OBRYS+OBRYS[:1], float).T; c = np.array(splev(np.linspace(0, 1, 400), splprep(q, s=0, per=True)[0])).T; yy, zz = np.meshgrid(Y, Z, indexing='ij'); w = np.pad(measure.points_in_poly(np.c_[yy.ravel(), zz.ravel()], c).reshape(yy.shape), 1, mode='edge'); return nd.gaussian_filter((edt(w)-edt(~w)).astype('f4'), 1.6)[1:-1, 1:-1]
def plat(F, usun, o, e1, e2, n, zakres, ziarno):
    """malowana ściana cięcia: przekrój pola F płaszczyzną (o, e1, e2) tam, gdzie po stronie n kość usunięto"""
    U0, U1, V0, V1 = zakres; P = Ciecie(U1-U0, V1-V0, PX, ziarno); a, b = P.X+U0, P.Y+V0; Q = np.array(o, float)+a[..., None]*np.array(e1, float)+b[..., None]*np.array(e2, float); f = lambda F, Q: nd.map_coordinates(F.astype('f4'), ((Q.reshape(-1, 3)-A0)/H).T, order=2, mode='nearest').reshape(a.shape)
    q = f(F, Q); u = f(usun, Q+np.array(n, float)*.9); P.kol[:] = (.86, .79, .66); P.klad(np.ones(P.ks), *P.kosc(q < 0, .9)); P.kol *= (1-.2*np.exp(-P.odl(q < 0)/.10))[..., None]; return P, np.minimum(-q+.08, -u+.3), (np.array(o, float), np.array(e1, float), np.array(e2, float), np.array(n, float), U0, V0)
if __name__ == '__main__':
    kat = Path(sys.argv[1]) if len(sys.argv) > 1 else None; pl = kat and kat/'szczeka.npz'; KOSCI = ('kosc-klinowa', 'kosc-sitowa', 'kosc-podniebienna', 'szczeka', 'kosc-lzowa', 'kosc-nosowa', 'kosc-czolowa', 'kosc-jarzmowa', 'kosc-skroniowa', 'zuchwa', 'kosc-potyliczna')
    if pl and pl.exists(): W = dict(np.load(pl))
    else:
        W = {n: np.zeros(N, bool) for n in KOSCI}
        for i, s in C.spis(True):
            if i in W and s != 'P': v, t, *_ = C._jedna(i, s); W[i] |= LC.wypelnij(np.asarray(v, float), np.asarray(t))
        if pl: np.savez_compressed(pl, **W)
    zu = W.pop('zuchwa'); B = LC.domknij(np.logical_or.reduce(list(W.values())), 1.1); TZ = 'twarz_gleboka'
    K = np.zeros(N, bool)
    for id, ok, r in (('nerw-szczekowy', TZ, 1.9), ('nerw-zuchwowy', TZ, 2.4), ('nerw-podoczodolowy', 'twarz', 1.7), ('nerw-jarzmowy', TZ, 1.1)): K |= LC.kanal(os_(id, ok)[::2], r)
    K |= LC.kanal([(23.4, -99.5, 1511), (24.4, -101.2, 1506), (26.5, -103, 1501)], (3.4, 3.1, 3.3)) | LC.kanal([(18.6, -106, 1519.2), (17.2, -114.5, 1519.4), (17.2, -121, 1519)], (2.6, 1.9, 2.1))                    # otwór owalny i okrągły
    PO, Z2, ZD = os_('nerw-podoczodolowy', 'twarz'), os_('nerw-szczekowy', TZ), os_('nerw-zebodolowy-dolny', TZ); kb = ZD[(ZD[:, 2] < 1462)]
    # ——— co zdjęto ———
    luk = np.maximum.reduce([(33.5+.10*(ZZ-1500)-XX)*np.ones(N, 'f4'), (YY+99)*np.ones(N, 'f4'), (-146-YY)*np.ones(N, 'f4'), (1478-ZZ)*np.ones(N, 'f4'), (ZZ-1513)*np.ones(N, 'f4')]).astype('f4')          # łuk jarzmowy (dodatnie – poza zdjętą częścią)
    ok_v2 = okienko(np.vstack([Z2[Z2[:, 1] < -110], PO[PO[:, 1] > -160]]), 2.3, .22).astype('f4'); usC = np.minimum(luk, ok_v2);                    
    ram = ((1467.+.30*(YY+110))-ZZ).astype('f4')*np.ones(N, 'f4'); ram = np.maximum(ram, (-143-YY)*np.ones(N, 'f4')); ok_z = okienko(kb, 1.9, .30).astype('f4')                    # gałąź żuchwy odcięta skośnie, kanał żuchwy otwarty od boku
    OBR = np.maximum(obrys()[None], -.4-XX); czK, zuK = np.maximum(dd(B, .75), -dd(K, .7)), dd(zu, .75); f1 = np.maximum(np.maximum(czK, -usC), OBR); f2 = np.maximum(np.maximum(zuK, -np.minimum(ram, ok_z)), -.4-XX); f2 = np.maximum(f2, -dd(LC.kanal(kb[::2], 1.25), .5))
    A, M = LO.siatka(f1.astype('f4'), 34000), LO.siatka(f2.astype('f4'), 14000)
    # ——— malowane ściany ———
    s = .30/np.hypot(1, .30); c = 1/np.hypot(1, .30)
    plany = [plat(czK, luk, (0, -99, 0), (1, 0, 0), (0, 0, 1), (0, -1, 0), (30, 74, 1476, 1515), 31), plat(czK, luk, (0, -146, 0), (1, 0, 0), (0, 0, 1), (0, 1, 0), (30, 66, 1476, 1515), 32), plat(zuK, ram, (0, -110, 1467), (1, 0, 0), (0, c, s), (0, -s, c), (18, 62, -36, 30), 33),
        plat(czK, luk, (33.5, -122, 1496), (0, 1, 0), (.0995, 0, .995), (.995, 0, -.0995), (-24, 24, -19, 18), 34)]
    R = zapisz_obraz(D/'bryly/szczeka_obraz.webp', [p[0] for p in plany]); V, T, NN, U, o = [], [], [], [], 0
    for (P, m, (O_, e1, e2, n, U0, V0)), r in zip(plany, R):
        W2 = wielokaty(m, U0, V0, PX, najm=1.5); print('ściana', [round(q.area, 1) for q in W2])
        if not W2: continue
        p2, t = trojkaty(W2); v = O_+p2[:, :1]*e1+p2[:, 1:]*e2+n*.12; f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]])@n < 0; t[f] = t[f][:, ::-1]; V.append(v); T.append(t+o); NN.append(np.tile(n, (len(v), 1))); U.append(np.c_[r[0]+(p2[:, 0]-U0)*r[2], r[1]+(p2[:, 1]-V0)*r[3]]); o += len(v)
    smp = lambda F, b: nd.map_coordinates(F, ((b['v']-A0)/H).T, order=1); A['w'] = gst(1.1, .3, np.abs(smp(usC, A)))*gst(-.6, -1.4, smp(czK, A)); M['w'] = gst(1.1, .3, np.abs(smp(np.minimum(ram, ok_z), M)))*gst(-.6, -1.4, smp(zuK, M))                                        # w okienkach gąbczaste wnętrze jest ciemniejsze
    out = {'kosc': A, 'zuchwa': M, 'ciecie': dict(v=np.concatenate(V), t=np.concatenate(T), n=np.concatenate(NN), u=np.concatenate(U))}
    for k, id in (('zeby-g', 'zeby-gorne'), ('zeby-d', 'zeby-dolne')): v, t = C._jedna(id, 'L')[:2]; m = trimesh.Trimesh(np.asarray(v, float), np.asarray(t), process=False); m.merge_vertices(merge_norm=True, merge_tex=True, digits_vertex=2); out[k] = dict(v=np.asarray(m.vertices), t=np.asarray(m.faces), n=np.asarray(m.vertex_normals))
    wsz = [(b['v'], b['t']) for k, b in out.items() if k != 'ciecie']
    for k, b in out.items(): b['a'] = np.clip(cien(b['v'], b['n'], wsz, zasieg=18., ile=64, od=.35)*1.15, .18, 1); print(k, len(b['t']), 'trójkątów')
    zapisz_tk('szczeka', out, krok=.02)
