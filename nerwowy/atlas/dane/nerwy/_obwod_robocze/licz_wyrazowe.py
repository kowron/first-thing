"""Główne mięśnie wyrazowe po lewej stronie (t. V, s. 218–219: co zaopatrują gałęzie splotu przyuszniczego). Otwarty model ciała ich nie ma, więc są wymodelowane tutaj: płaskie pęczki położone na wygładzonej powierzchni czaszki, zębów, policzka i nosa. Przebieg i przyczepy – z wiedzy ogólnej.
python3 licz_wyrazowe.py [katalog pośredni] → bryly/wyrazowe.npz"""
import sys; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, cialo as C, licz_czaszka as LC; from scipy import ndimage as nd
from _bryly_wspolne import cien, normalne; from nerwy import krzywa
H = LC.H = 1.; A0 = LC.A0 = np.array([-8., -212., 1412.]); N = LC.N = np.array([96, 196, 196]); G = [A0[i]+H*np.arange(N[i]) for i in range(3)]; XX, YY, ZZ = G[0][:, None, None], G[1][None, :, None], G[2][None, None, :]
OKO = np.array([30.5, -153, 1518.5]); edt = nd.distance_transform_edt; gst = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((np.asarray(x, float)-a)/(b-a), 0, 1))
def powierzchnia(kat):
    pl = kat and Path(kat)/'twarz.npz'
    if pl and pl.exists(): return np.load(pl)['F'], np.load(pl)['W']
    W = np.zeros(N, bool)
    for i, s in C.spis(True):
        if s != 'P' and i in ('kosc-czolowa', 'kosc-ciemieniowa', 'kosc-skroniowa', 'kosc-klinowa', 'kosc-jarzmowa', 'kosc-nosowa', 'kosc-lzowa', 'szczeka', 'zuchwa', 'zeby-gorne', 'zeby-dolne', 'zwacz', 'policzkowy', 'skroniowy', 'chrzastki-nosa', 'o-nos-zewnetrzny'): v, t, *_ = C._jedna(i, s); W |= LC.wypelnij(np.asarray(v, float), np.asarray(t))
    W |= (XX-OKO[0])**2+(YY-OKO[1])**2+(ZZ-OKO[2])**2 < 13.6**2; W = np.concatenate([W[:0:-1][-20:], W]); W = np.pad(W, 12); Z = edt(edt(~W) <= 9) > 9; Z = Z[12:-12, 12:-12, 12:-12][20:]; F = nd.gaussian_filter((edt(~Z)-edt(Z)).astype('f4'), 1.7)
    if pl: np.savez_compressed(pl, F=F, W=Z)
    return F, Z
def pole(P): return nd.map_coordinates(FF, ((P.reshape(-1, 3)-A0)/H).T, order=1, mode='nearest').reshape(P.shape[:-1])
def grad(P): g = np.stack([nd.map_coordinates(q, ((P.reshape(-1, 3)-A0)/H).T, order=1, mode='nearest') for q in GF], 1).reshape(P.shape); return g/np.maximum(np.linalg.norm(g, axis=-1), 1e-6)[..., None]
def poloz(P, h):
    """przesuwa punkty na powierzchnię odległą o h mm od podłoża"""
    P = np.array(P, float); h = np.broadcast_to(h, P.shape[:-1])
    for _ in range(14): P -= .8*(pole(P)-h)[..., None]*grad(P)
    return P
def pila(x): x = x % 2; return np.where(x < 1, x, 2-x)          # włókna w shaderze są gęste na odcinku 0–1, więc szeroki mięsień dostaje kilka takich odcinków
def platek(S, U, Q, h, th, sciegno, ziarno, peczki=9, zam=False):
    """S, U – siatka (wzdłuż włókien 0–1, w poprzek −1–1), Q – punkty wyjściowe; brzegi schodzą do podłoża, wierzch ma podłużne pęczki"""
    r = np.random.default_rng(ziarno); fa = r.uniform(0, 6.28, 4); x = U*peczki+.5*np.sin(S*5+fa[0]); pe = .5+.5*np.cos(x*np.pi+fa[1]+.8*np.sin(U*3+fa[2])); pr = np.clip(1-np.abs(U)**3.2, 0, 1)**.55; T = poloz(Q, h-.7+(th+.7)*pr*(.80+.20*pe)); a, b = S.shape; i, j = np.meshgrid(np.arange(a-1), np.arange(b-1), indexing='ij'); q = lambda i, j: (i*b+j).ravel(); t = np.concatenate([np.c_[q(i, j), q(i+1, j), q(i+1, j+1)], np.c_[q(i, j), q(i+1, j+1), q(i, j+1)]]); v = T.reshape(-1, 3); n = grad(v); f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); zl = np.einsum('ij,ij->i', f, n[t[:, 0]]) < 0; t[zl] = t[zl][:, ::-1]; nn = normalne(v, t)
    if zam: k = np.r_[0:b], np.r_[(a-1)*b:a*b]; s = nn[k[0]]+nn[k[1]]; s /= np.linalg.norm(s, axis=1)[:, None]; nn[k[0]] = nn[k[1]] = s
    wz = .5-.5*np.cos(2*np.pi*S) if zam else S; return dict(v=v, t=t, n=nn, wl=np.clip(np.c_[wz.ravel(), pila((.5+.5*U)*max(1, peczki//6)).ravel(), (.5+.25*np.sin(S*3+U*2)).ravel(), sciegno.ravel()]*255, 0, 255))
def pasmo(P, w, h, th, sc=(.06, .08), nu=34, nv=13, zi=1, skos=0., luk=0.):
    """płaskie pasmo wzdłuż łamanej P o połowie szerokości w (ciąg wzdłuż długości); sc – jaka część długości na obu końcach jest ścięgnem"""
    P = poloz(np.array(P, float), h); K = krzywa(P, .5); K = poloz(K[np.linspace(0, len(K)-1, nu).round().astype(int)], h); K = nd.gaussian_filter1d(K, 1.5, axis=0, mode='nearest'); st = np.gradient(K, axis=0); st /= np.linalg.norm(st, axis=1)[:, None]; b = np.cross(grad(K), st); b /= np.linalg.norm(b, axis=1)[:, None]; s = np.linspace(0, 1, nu); u = np.linspace(-1, 1, nv); ww = np.interp(s, np.linspace(0, 1, len(w)), w); ww = nd.gaussian_filter1d(ww, 2, mode='nearest'); S, U = np.meshgrid(s, u, indexing='ij'); S2 = np.clip(S+skos*U*(1-S), 0, 1); Q = K[:, None]+b[:, None]*(U*ww[:, None])[..., None]
    if luk: k_ = S*(1-luk*np.abs(U)**2.4)*(nu-1); Q = np.stack([nd.map_coordinates(Q[..., i], [k_, np.broadcast_to(np.arange(nv), k_.shape)], order=1) for i in range(3)], -1)          # górny brzeg łukiem
    pal = .5*np.sin(U*13+zi)+.3*np.sin(U*29+zi*3)+.2*np.sin(U*47+zi); d0, d1 = sc[0]*(1.25+.7*pal), sc[1]*(1.25+.7*np.roll(pal, 3, 1)); g = np.maximum(gst(d0+.05, d0*.2, S), gst(1-d1-.05, 1-d1*.2, S)) if max(sc) > 0 else 0*S; kon = np.minimum(gst(0, .06, S), gst(1, .94, S)); return platek(S, U, Q, h, th*(.35+.65*kon), .52*g, zi, max(4, int(round(2*np.mean(w)/1.5))))
def pierscien(C_, e1, e2, wew, zew, h, th, kat=(0, 360), nu=72, nv=15, zi=1, wych=0.):
    """mięsień okrężny: włókna biegną dokoła szpary; wew, zew – półosie (na bok, do środka, w górę, w dół)"""
    f = np.radians(np.linspace(*kat, nu)); S, U = np.meshgrid(np.linspace(0, 1, nu), np.linspace(-1, 1, nv), indexing='ij'); R = (.5+.5*U)**.9; c, s = np.cos(f), np.sin(f); pol = lambda q: (np.where(c > 0, q[0], q[1]), np.where(s > 0, q[2], q[3])); (a0, b0), (a1, b1) = pol(wew), pol(zew); A, B = a0[:, None]*(1-R)+a1[:, None]*R, b0[:, None]*(1-R)+b1[:, None]*R; Q = np.array(C_, float)+(A*c[:, None])[..., None]*np.array(e1)+(B*s[:, None])[..., None]*np.array(e2)
    return platek(S, U, Q, h, th, 0*S, zi, 8, zam=kat[1]-kat[0] == 360)
if __name__ == '__main__':
    F0, Z_ = powierzchnia(sys.argv[1] if len(sys.argv) > 1 else None); FF = F0; GF = np.gradient(nd.gaussian_filter(F0, 1.5)); O = np.array([0, 0, 1.])
    n0 = np.array([.42, -.9, .02]); e1 = np.cross(O, n0); e1 *= np.sign(e1[0]); e1 /= np.linalg.norm(e1)
    M = {}
    x = np.linspace(-1, 1, 21); M['czolowy'] = pasmo([(26, -181, 1535), (27.5, -183, 1551), (29, -180, 1571), (31, -172, 1592), (33, -159, 1611)], (24, 25.5, 27, 27.5, 26), 1.7, 2.3, (.03, .30), 50, 111, 1, luk=.24)
    M['okrezny-oka'] = pierscien(OKO+n0*14, e1, O, (14, 13.5, .12, .15), (28, 19, 21.5, 21.5), 2.3, 1.7, zi=2, nu=84, nv=19)
    M['nosowy'] = pasmo([(17, -175, 1484), (13.5, -184, 1492), (8, -190, 1501), (1.2, -193, 1507)], (3.6, 4.4, 5.5, 5), .9, 1., (.05, .16), 22, 11, 3)
    M['dzwigacz-wargi-skrzydla'] = pasmo([(12.5, -173, 1519), (14.5, -177, 1502), (15.5, -180, 1486), (12, -186, 1466)], (2.2, 2.8, 3.4, 3.2), 1.6, 1.3, (.05, 0), 34, 11, 4)
    M['dzwigacz-wargi'] = pasmo([(29, -166, 1507), (24.5, -171, 1490), (18, -180, 1477), (12, -185, 1463)], (6.6, 6, 5, 4.2), 1.5, 1.5, (.04, 0), 30, 13, 5)
    M['jarzmowy-mniejszy'] = pasmo([(42, -154, 1504), (34, -163, 1488), (24, -174, 1474), (17, -181, 1463)], (2.2, 2.6, 2.6, 2.4), 2.4, 1.3, (.05, 0), 30, 9, 6)
    M['jarzmowy-wiekszy'] = pasmo([(51, -143, 1502), (43, -152, 1486), (34, -163, 1470), (26, -171, 1460), (19, -178, 1457)], (3.2, 4, 4, 3.8, 3), 2.9, 1.8, (.06, 0), 34, 11, 7)
    M['obnizacz-wargi'] = pasmo([(19, -163, 1427), (15, -171, 1436), (10, -179, 1446), (8, -183, 1455)], (6, 6.4, 6.4, 6), 1.3, 1.4, (.04, 0), 24, 13, 8)
    M['obnizacz-kata'] = pasmo([(27, -156, 1425), (28.5, -161, 1435), (28.5, -166, 1447), (26, -171, 1456), (20, -177, 1459)], (9.5, 7.6, 5, 3.8, 3), 2.7, 1.6, (.04, 0), 28, 13, 9)
    M['brodkowy'] = pasmo([(5.5, -176, 1441), (6, -178, 1433), (7, -175, 1424)], (3.2, 4.6, 5.4), 1.2, 1.9, (.06, .04), 20, 11, 10)
    M['okrezny-ust'] = pierscien((0, -188, 1457), (1., 0, 0), O, (23, 23, .12, .15), (34, 34, 13, 12.5), 3.2, 2.6, (-90, 90), 52, 15, 11)
    b = M['okrezny-ust']; b['v'][:, 0] = np.maximum(b['v'][:, 0], 0); b['v'][:15, 0] = b['v'][-15:, 0] = 0
    wsz = [(b['v'], b['t']) for b in M.values()]; from skimage import measure; v, t, _, _ = measure.marching_cubes(np.pad(F0, 1, constant_values=9.), .0, step_size=2); wsz.append((v-1+A0, t)); Dn = {}
    for k, b in M.items():
        b['a'] = np.clip(cien(b['v'], b['n'], wsz, zasieg=9., ile=48, od=.35)*1.15, .3, 1); print(k, len(b['t']), b['v'].min(0).round(), b['v'].max(0).round())
        Dn.update({f'{k}|v': b['v'].astype('f4'), f'{k}|t': b['t'].astype('u2'), f'{k}|n': np.rint(b['n']*127).astype('i1'), f'{k}|a': np.rint(b['a']*255).astype('u1'), f'{k}|wl': np.rint(b['wl']).astype('u1')})
    np.savez_compressed(D/'bryly/wyrazowe.npz', **Dn); print('wyrazowe.npz', sum(len(b['t']) for b in M.values()), 'trójkątów')
