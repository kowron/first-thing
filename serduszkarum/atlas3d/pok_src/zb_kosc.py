"""POK zeby 2/4: wyrostek zębodołowy szczęki i część zębodołowa żuchwy z prawdziwymi zębodołami (po korzeniach) → cache/pok_zb_kosc.pkl; model zęba w zębodole w przekroju i siekacze w zwarciu → cache/pok_zb_przekroj.pkl
  python3 pok_src/zb_kosc.py [kosc] [model] [siekacze]"""
import sys, os, time, pickle; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zb_zeby import *
D = pickle.load(open(PKL, 'rb')); F = {k: v for k, v in pickle.load(open(T3+'/cache/pok_zb_pola.pkl', 'rb')).items()}
class _S:
    def __init__(s, x0, h, k): s.x0, s.h, s.k = x0, h, k
def fz(k, P, brak=9.):
    """pole zęba k w punktach świata P[n,3]; poza pudełkiem – odległość od pudełka (dodatnia)"""
    x0, h, kk, f = F[k]; q = lok(D[k], P); lo = np.asarray(x0); hi = lo+(np.array(kk)-1)*h; u = np.clip(q, lo, hi); return probka(_S(lo, h, kk), f, u)+np.linalg.norm(q-u, axis=-1), q
def siatka_(S, G, s=.7, ile=5): v, t = S.pow(gf(np.asarray(G, 'f4'), s) if s else G); v, t = bez_okruchow(v, t, .02); return taubin(v, t, ile), t
def kosc():
    W = {}
    for l, nz, lo, hi in (('g', ['Left maxilla', 'Right maxilla'], (M, -188, 1454), (39, -119, 1494)), ('d', ['Mandible'], (M, -184, 1422), (44, -106, 1470))):
        t0 = time.time(); S = Siatka3(np.array(lo)-[2.1, 0, 0], hi, .35); P = S.punkty().reshape(-1, 3); K = np.logical_or.reduce([S.bryla(*wczytaj(n)) for n in nz]); f = np.clip(S.odl(K), -9, 9).ravel(); r = np.full(len(P), 30.); hb = np.full(len(P), 30.); dn = np.full(len(P), 30.); hk = np.full(len(P), 0.); bb = np.full(len(P), 0.)
        for n in NZ:
            q = fz(l+n, P)[0]; x = lok(D[l+n], P); op = D[l+n]['op']; dl = -F[l+n][0][2]-2.2; d2 = np.hypot(x[:, 0]/max(op['MD'], 2), x[:, 1]/max(op['BL'], 2)*.8)*4+np.maximum(0, -x[:, 2]-dl)*.5; m = d2 < dn; dn[m] = d2[m]; hb[m] = (x[:, 2]-op['A']*(np.clip(x[:, 0]/op['MD'], -1.1, 1.1)**2)*.9)[m]; hk[m] = dl; bb[m] = x[m, 1]; r = np.minimum(r, q)
            if n in ('i1',): x2 = P*[-1, 1, 1]+[LU, 0, 0]; r = np.minimum(r, fz(l+n, x2)[0])
        b = gmin(f, np.maximum(r-1.25, hb+1.2), 1.6)                        # ściana zębodołu wszędzie co najmniej 1 mm (wały zębodołowe)
        b = gx(b, hb+1.35, .8); zn = -1 if l == 'g' else 1; KO_ = np.array([D[l+n]['r'][0][(D[l+n]['r'][0][:, 2]*zn).argmin()] for n in NZ]); A_ = lambda q: np.c_[np.ones(len(q)), q[:, 1]+150, (q[:, 1]+150)**2]; w3 = np.linalg.lstsq(A_(KO_), KO_[:, 2]*zn, rcond=None)[0]; zap = float((A_(KO_)@w3-KO_[:, 2]*zn).max()); b = gx(b, (A_(P)@w3-zap-3.)-P[:, 2]*zn, 1.5)                                              # brzeg 1,3 mm pod szyjką; dół: 3,5 mm poniżej wierzchołków
        b = gx(gx(b, bb-8.5, 2), -bb-10.5, 2) if l == 'g' else b; OS3 = D[l+'m3']['o']-D[l+'m2']['o']; OS3 = OS3*[1, 1, 0]/np.linalg.norm(OS3[:2]); b = gx(b, (P-D[l+'m3']['o'])@OS3-(9.5 if l == 'g' else 10.5), 1.6)          # tylny koniec: równo za zębem mądrości
        dv, dt = pickle.load(open(T3+'/cache/us_pola.pkl', 'rb'))['W']['dziaslo-'+l][:2]; gu = S.odl(S.bryla(np.asarray(dv, 'f8'), np.asarray(dt, 'i8'))).ravel(); b = np.maximum(b, .28-np.maximum(gu, -3.))          # kość schodzi pod dziąsło, żeby nic go nie przebijało
        zeb = r-.16; b = np.maximum(b, -zeb); G = b.reshape(S.k).copy(); G[:6] = G[12:6:-1]          # lustro w linii pośrodkowej – bez szwu
        if l == 'g': pass
        v, t = siatka_(S, G, .6, 4); v, t = tnij(v, t, lambda P: M-P[:, 0]); sc = np.minimum(np.abs(probka(S, zeb.reshape(S.k), v)), 9); W[l] = (v, t, sc); print('kość', l, S.k, len(t), round(time.time()-t0, 1), 's', flush=True)
    pickle.dump(W, open(T3+'/cache/pok_zb_kosc.pkl', 'wb')); return W
def warstwy(S, P, ks, okno=None, gr=1.45, kan=None):
    """pola warstw zębów ks w punktach P (świat): szkliwo, zębina, kostniwo, komora (z kanałami) – wszystkie SDF (− wewnątrz); u = wysokość nad szyjką najbliższego zęba, f = pole zęba"""
    f = np.full(len(P), 30.); u = np.full(len(P), 0.); nr = np.zeros(len(P), int); X = np.zeros_like(P)
    for i, k in enumerate(ks): q, x = fz(k, P); m = q < f; f[m] = q[m]; X[m] = x[m]; nr[m] = i; u[m] = (x[:, 2]-szyjka(D[k]['op'], x))[m]
    hk = np.array([D[k]['op']['hk'] for k in ks])[nr]; w = u/hk; th = gr*np.clip(u/hk, 0, 1)**.55*(1+.15*np.clip(w-.6, 0, .4)); ce = .24*np.clip(-u/1.5, 0, 1)+.10*np.clip(-u/9, 0, 1)
    zeb = np.where(u > 0, f+th, f+ce); return dict(f=f, u=u, nr=nr, X=X, zeb=zeb, szk=np.maximum(np.maximum(f-.1*np.clip(u/1.2, 0, 1), -zeb), -u), cem=np.maximum(np.maximum(f, -zeb), u))
def model():
    """trzonowiec dolny I (w środku) z sąsiadami, przekrój przednio-tylny; zostaje połowa językowa, widok od policzka (ryc. 25, 59)"""
    GO = .45; t0 = time.time(); z = D['dm1']; op = z['op']; dl = -F['dm1'][0][2]-2.2; S = Siatka3([-13.2, -8.4, -dl-4.6], [12.8, .6, 9.2], .16); Q = S.punkty().reshape(-1, 3); P = swiat(z, Q); W = warstwy(S, P, ['dp2', 'dm1', 'dm2']); zm = dict(o=np.array([24., -147, 1452]), R=np.array([[0, -1., 0], [1, 0, 0], [0, 0, 1]])); f, u, nr, X = W['f'], W['u'], W['nr'], W['X']; m, b, h = Q.T; cie = b      # b < 0 zostaje
    # komora i kanały trzonowca
    dzi = np.maximum(f+2.95, np.maximum(u-3.3, -u-2.6)); PU = gf(dzi.reshape(S.k), 2.6).ravel()+.05; x0, hh, kk, f1 = F['dm1']; O = []; ax = [x0[i]+np.arange(kk[i])*hh for i in range(3)]
    for i in range(kk[2]):
        hz = ax[2][i]
        if hz > -3.2 or hz < -dl+.35: continue
        w = f1[:, :, i] < 0; import scipy.ndimage as nd; L, n = nd.label(w); 
        for j in range(1, n+1):
            a = L == j
            if a.sum()*hh*hh < .25: continue
            A = np.argwhere(a); O.append((ax[0][0]+A[:, 0].mean()*hh, ax[1][0]+A[:, 1].mean()*hh, hz))
    O = np.array(O); kan = []
    for s in (1, -1):
        q = O[(O[:, 0] > np.median(O[:, 0])) == (s > 0)]; q = q[np.argsort(-q[:, 2])]; q = q[q[:, 2] < -3.6]; q[:, 1] = np.clip(q[:, 1], -.35, -.15); q[:, 0] = gf1(q[:, 0], 6); st = np.array([[q[0, 0]*.75, -.25, -1.2]]); kon = q[-1:]+(q[-1:]-q[-6:-5])*.5; K = rowno(krzywa(np.concatenate([st, q[::7], q[-1:], kon]), .4), .5); kan.append(K)
        PU = gmin(PU, kapsula(K, np.interp(np.linspace(0, 1, len(K)), [0, .12, .55, .93, 1], [1.0, .62, .46, .26, .30]))(Q), .5)
    rog = []
    for gm, gb, hh_ in op['G']:
        if gb > 0: continue
        A = np.array([gm*.62, -.35, 1.0]); B = np.array([gm*.92, max(gb*.35, -1.2), hh_-2.7]); rog.append((A, B)); PU = gmin(PU, kapsula([A, (A+B)/2, B], [.75, .42, .13])(Q), .4)
    for K in (0,):          # rożek piątego guzka i przedni policzkowy leżą po stronie odciętej – zaznaczone na przekroju
        for gm in (op['G'][0][0], op['G'][2][0]): A = np.array([gm*.6, -.1, 1.]); B = np.array([gm*.90, -.1, 3.9]); rog.append((A, B)); PU = gmin(PU, kapsula([A, (A+B)/2, B], [.7, .40, .13])(Q), .35)
    zeb = np.maximum(np.maximum(W['zeb'], -PU), cie); szk = np.maximum(W['szk'], cie); cem = np.maximum(np.maximum(W['cem'], -PU), cie); pu = np.maximum(np.maximum(PU, f-.05), b-.45*0-(.34))           # miazga lekko wystaje przed przekrój
    D2 = np.sort(np.stack([fz(k, P)[0] for k in ('dp2', 'dm1', 'dm2')]), 0); sz = .16-(D2[1]-D2[0]); szk, zeb, cem = [np.maximum(g, np.where(u > -1.5, sz, -9)) for g in (szk, zeb, cem)]          # szczelina w punkcie styku
    um = np.where(np.abs(m) > 0, u, u); bok = np.maximum(np.maximum(np.abs(m+.2)-12.6, -b-7.6-.12*np.minimum(h, 0)), -(h+dl+3.8)); D2 = np.sort(np.stack([fz(k, P)[0] for k in ('dp2', 'dm1', 'dm2')]), 0); mz = np.exp(-(D2[0]+D2[1])/3.2)       # blisko dwóch zębów naraz = przegroda międzyzębowa
    grz = -1.7+.9*np.clip(1-(D2[0]+D2[1])/7, 0, 1); hu = np.where(D2[0] < 6, np.where(u > -9, u, h), h); kos = np.maximum(np.maximum(GO-f, hu-grz), bok); kos = gx(kos, np.sqrt(np.maximum(0, -b-5.2)**2+np.maximum(0, hu-grz+2.4)**2)-2.4, .3); ozb = np.maximum(np.maximum(np.maximum(f-GO, -f), hu-grz), np.maximum(cie, bok))
    kos = np.maximum(kos, cie); dg = .75+2.3*np.clip(1-(D2[0]+D2[1])/3.6, 0, 1)-.9*np.clip((f-1.2)/3, 0, 1); boczek = np.maximum(np.maximum(np.abs(m+.2)-12.6, -b-8.3), cie); dzs = np.maximum(np.maximum(-(f-.05), hu-dg), boczek); dzs = np.maximum(dzs, -np.minimum(np.maximum(hu-grz, -(b+7.6+.12*np.minimum(h, 0))), 9)); dzs = np.maximum(dzs, -(h+5.2+.5*np.sin(m)*0)); dzs = gx(dzs, np.sqrt(np.maximum(0, -b-6.4)**2+np.maximum(0, hu-dg+1.9)**2)-1.9, .3)
    sam = lambda g, k: np.maximum(g, np.where(nr == k, -9, 9))           # tylko ząb nr k
    G = dict(szkliwo=szk, zebina=zeb, kostniwo=cem, miazga=pu, kosc=kos, ozebna=ozb, dziaslo=dzs); R_ = {}
    for k, g in G.items():
        g = np.maximum(g, np.abs(m+.2)-12.6); v, t = siatka_(S, g.reshape(S.k), .35 if k in ('kostniwo', 'ozebna', 'szkliwo') else .5, 2); q = v[:, 1] > (-.12 if k != 'miazga' else 9); v[q, 1] = 0; R_[k] = (swiat(zm, v), t); print(k, len(t), flush=True)
    # osobno ząb środkowy: korona/szyjka/korzeń biorą się z całego zęba; włókna na przekroju
    np.savez(T3+'/cache/pok_zb_modelsdf.npz', f=f.reshape(S.k).astype('f4'), u=u.reshape(S.k).astype('f4'), nr=nr.reshape(S.k).astype('i1'), D2=D2[1].reshape(S.k).astype('f4'), x0=S.x0, h=S.h, dl=dl)
    komora = np.maximum(PU, np.maximum(-u-2.9, cie)); v, t = siatka_(S, np.where(nr == 1, np.maximum(np.maximum(PU, f-.1), cie), 9).reshape(S.k), .5, 2); v[v[:, 1] > -.12, 1] = 0; R_['jama'] = (swiat(zm, v), t)
    for k, g in (('korona', -u+.02), ('szyjka', np.maximum(u-.05, -u-1.5)), ('korzen', u+1.45), ('wierzcholek', h-np.where(m > np.interp(h, np.sort(kan[0][:, 2]), .5*(kan[0][np.argsort(kan[0][:, 2]), 0]+np.interp(np.sort(kan[0][:, 2]), np.sort(kan[1][:, 2]), kan[1][np.argsort(kan[1][:, 2]), 0]))), kan[0][-1, 2], kan[1][-1, 2])-2.3)): v, t = siatka_(S, np.maximum(np.maximum(np.where(nr == 1, f-.12, 9), g), cie).reshape(S.k), .4, 2); v[v[:, 1] > -.12, 1] = 0; R_[k] = (swiat(zm, v)+[.16, 0, 0], t)
    R_['_'] = dict(kan=[swiat(zm, K) for K in kan], rog=[(swiat(zm, A), swiat(zm, B)) for A, B in rog], z=zm, dl=dl, z0=dict(o=z['o'], R=z['R'])); print('model', round(time.time()-t0, 1), 's', S.k); return R_
def siekacze():
    """siekacze przyśrodkowe lewe rozcięte strzałkowo; zostaje część przyśrodkowa, widok od lewej (ryc. 62)"""
    W = {}
    for k, xc in (('gi1', None), ('di1', None)):
        z = D[k]; op = z['op']; x0, h, kk, f = F[k]; S = Siatka3(x0, np.asarray(x0)+(np.array(kk)-1)*h, .16); Q = S.punkty().reshape(-1, 3); P = swiat(z, Q); w = warstwy(S, P, [k], gr=1.05 if k[0] == 'g' else .85); f, u = w['f'], w['u']; dl = -x0[2]-2.2; c = -Q[:, 0]+0*Q[:, 0]      # zostaje m > 0 (przyśrodkowo)
        ax = [x0[i]+np.arange(kk[i])*h for i in range(3)]; O = []; f1 = F[k][3]
        for i in range(0, kk[2], 6):
            hz = ax[2][i]; a = f1[:, :, i] < 0
            if a.sum() < 6 or hz > op['hk']-3.4: continue
            A = np.argwhere(a); O.append((0, ax[1][0]+A[:, 1].mean()*h, hz))
        O = np.array(O)[::-1]; O[:, 1] = gf1(O[:, 1], 1.5); K = rowno(krzywa(np.concatenate([O, O[-1:]+(O[-1:]-O[-2:-1])*.8]), .4), .5); n = len(K); PU = kapsula(K, np.interp(np.linspace(0, 1, n), [0, .14, .30, .6, .94, 1], [.12, .42, .62, .42, .20, .24]))(Q); PU = gmin(PU, np.maximum(f+1.9, np.maximum(u-op['hk']*.62, -u-1.5)), .4)
        G = dict(szkliwo=np.maximum(w['szk'], c), zebina=np.maximum(np.maximum(w['zeb'], -PU), c), kostniwo=np.maximum(np.maximum(w['cem'], -PU), c), miazga=np.maximum(PU, c-.25))
        for n_, g in G.items(): v, t = siatka_(S, g.reshape(S.k), .35, 2); q = v[:, 0] < (.12 if n_ != 'miazga' else -9); v[q, 0] = 0; v = swiat(z, v); W[k[0]+n_] = (v, t if np.linalg.det(z['R']) > 0 else t[:, ::-1])
        W['_'+k[0]] = dict(o=z['o'], R=z['R'], hk=op['hk'])
    print('siekacze gotowe'); return W
if __name__ == '__main__':
    a = sys.argv[1:] or ['kosc', 'model', 'siekacze']; p = T3+'/cache/pok_zb_przekroj.pkl'; W = pickle.load(open(p, 'rb')) if os.path.exists(p) else {}
    if 'kosc' in a: kosc()
    if 'model' in a: W['model'] = model()
    if 'siekacze' in a: W['siekacze'] = siekacze()
    pickle.dump(W, open(p, 'wb'))
