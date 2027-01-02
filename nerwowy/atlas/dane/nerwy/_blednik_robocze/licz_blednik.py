"""Błędnik błoniasty zbudowany wewnątrz światła błędnika kostnego (te same kształty co w spacerze: ../bryly/ucho.npz): przewody półkoliste z bańkami, łagiewka, woreczek, przewód ślimakowy, przewód i worek śródchłonki, pola zmysłowe i nerwy → ../bryly/blednik.npz. Ok. 2 min."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[1]/'_powieki_robocze')]
from _bryly_wspolne import *; import trimesh, wspolne_siec as WS; from scipy.spatial import cKDTree
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(12); W = {}; U = {}
for k_, b_ in wczytaj_bryly('ucho', pelne=True).items():
    v_, t_ = np.asarray(b_['v'], float), np.asarray(b_['t'], int); t_ = t_ if np.einsum('ij,ij->i', v_[t_[:, 0]], np.cross(v_[t_[:, 1]], v_[t_[:, 2]])).sum() > 0 else t_[:, ::-1]; U[k_] = dict(v=v_, t=t_, n=normalne(v_, t_))
S = Siec((18.9, 36), (-89, -73.4), (1503.4, 1518.4), .1); P = S.punkty(); ks = S.ks
def pole(k, gl=.8): m = WS.wypelnij(S, trimesh.Trimesh(U[k]['v'], U[k]['t'], process=True)); return nd.gaussian_filter((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m)).astype('f4')*S.k, gl)
def dod(id, d, ile, zasieg=1.5, w=None, moc=.8, najw=True):
    v, t, n = S.siatka(d, ile=ile, najw=najw); W[id] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)], zasieg, 32, moc, od=.02), w=np.zeros(len(v)) if w is None else np.clip(w(v, n), 0, 1)); return W[id]
szum = lambda mm: (lambda q: q/q.std())(nd.zoom(nd.gaussian_filter(rng.normal(size=tuple(n//2+2 for n in ks)), mm/S.k/2), 2, order=1)[:ks[0], :ks[1], :ks[2]]).astype('f4')
fV, fT, fP = pole('schody-przedsionka'), pole('schody-bebenka'), pole('przedsionek'); fK = {k: pole(q) for k, q in (('przedni', 'kanal-polkolisty-przedni'), ('tylny', 'kanal-polkolisty-tylny'), ('boczny', 'kanal-polkolisty-boczny'), ('wspolna', 'odnoga-wspolna-kanalow-polkolistych'))}; wnetrze = np.minimum.reduce([fV, fP, *fK.values()])
def walek(L, sp=None):
    q = linia(L, .06); d, i = cKDTree(q[:, :3]).query(P, workers=-1); return (d-q[i, 3]).reshape(ks)
# ——— osie kanałów: środki przekrojów liczone po kącie wokół środka pętli ———
SRV = U['przedsionek']['v'].mean(0); OS = {}
for k, q in (('przedni', 'kanal-polkolisty-przedni'), ('tylny', 'kanal-polkolisty-tylny'), ('boczny', 'kanal-polkolisty-boczny')):
    v = U[q]['v']; c0 = v.mean(0); _, _, Vt = np.linalg.svd(v-c0, full_matrices=False); a, b, nn = Vt; x, y = (v-c0)@a, (v-c0)@b; A = np.c_[2*x, 2*y, np.ones(len(x))]; s = np.linalg.lstsq(A, x*x+y*y, rcond=None)[0]; c = c0+a*s[0]+b*s[1]; f = np.arctan2((v-c)@b, (v-c)@a); g = np.sort(f); przerwa = np.r_[np.diff(g), g[0]+2*np.pi-g[-1]]; st = g[(przerwa.argmax()+1) % len(g)]; f = np.mod(f-st, 2*np.pi); K = []
    for lo in np.linspace(0, f.max()-.12, 26):
        m = (f >= lo) & (f < lo+.16)
        if m.sum() > 6: r_ = np.linalg.norm((v[m]-c)-np.outer((v[m]-c)@nn, nn), axis=1); K.append([*v[m].mean(0), np.sqrt(max(.05, np.ptp(r_)*np.ptp((v[m]-c)@nn)))/2])
    K = np.array(K); K[:, :3] = nd.gaussian_filter1d(K[:, :3], 1., axis=0, mode='nearest'); K[:, 3] = nd.gaussian_filter1d(K[:, 3], 1., mode='nearest'); K = K[::-1] if K[-3:, 3].mean() > K[:3, 3].mean() else K; OS[k] = dict(K=K, c=c, n=nn); print(k, 'środek', c.round(1), 'oś', nn.round(2), 'promienie światła', K[[0, 2, 5, 13, -3, -1], 3].round(2))
# ——— przewody półkoliste: przy zewnętrznej ścianie kanału; na początku bańka ———
KIEL = np.array([28.35, -78.6, 1509.9]); LAG0 = np.array([28.2, -81.4, 1509.7]); BAN = {}; prz = {}
for k, o in OS.items():
    K = o['K']; kier = K[:, :3]-o['c']; kier /= np.linalg.norm(kier, axis=1)[:, None]; s = np.linspace(0, 1, len(K)); r = .30+.0*s; bk = np.exp(-((s-.055)/.055)**2); r = r+bk*np.clip(K[1, 3]*.80-.30, .3, .62); X = K[:, :3]+kier*(np.clip(K[:, 3]-r-.10, 0, .5)*(1-bk))[:, None]; L = [[*x, q] for x, q in zip(X, r)]; pocz = X[0]+(LAG0-X[0])*.42; kon = KIEL if k != 'boczny' else X[-1]+(LAG0+[.3, 1.6, -.1]-X[-1])*.6
    L = [[*pocz, .42]]+L[1:-1]+[[*kon, .36]]; prz[k] = np.maximum(walek(L), wnetrze+.03); BAN[k] = (X[1], K[min(4, len(K)-1), :3]-K[0, :3], r[1], kier[1], o['n'])
wsp = walek([[*KIEL, .40], [28.3, -79.2, 1509.8, .42], [28.1, -80.2, 1509.6, .55]])
el = lambda c, r, os_=None: (lambda q: (np.linalg.norm(q, axis=1).reshape(ks)-1)*min(r))(((P-c)@np.asarray(np.eye(3) if os_ is None else os_).T)/r)
obr = lambda a, b: (lambda x, y: np.array([x, y, np.cross(x, y)]))(np.array(a, float)/np.linalg.norm(a), (lambda y: y/np.linalg.norm(y))(np.array(b, float)-np.array(a, float)*(np.dot(a, b)/np.dot(a, a))))
lag = el(LAG0+[0, .1, .15], [1.05, 1.95, .95], obr([1, 0, .1], [.05, 1, -.05])); wor = el([26.75, -82.75, 1507.55], [.78, .98, .85], obr([1, 0, 0], [0, 1, -.35])); lag = np.maximum(smin(lag, wsp, .35), fP+.12); wor = np.maximum(wor, np.minimum(fP, fV)+.10)
dod('lagiewka', smin(lag, el(LAG0+[.55, -1.2, .75], [.62, .72, .55]), .4), 7000, w=lambda v, n: .25+.2*S.nad(szum(.5), v)); dod('woreczek', wor, 4000, w=lambda v, n: .25+.2*S.nad(szum(.5), v))
for k in OS: b = dod('przewod-'+k, prz[k], 5200, 1.2, w=lambda v, n: .22+.2*S.nad(szum(.5), v))
# bańki osobno (początek przewodu)
for k in OS:
    b = W['przewod-'+k]; x0, os_, r0, _, _ = BAN[k]; os_ = os_/np.linalg.norm(os_); s = (b['v']-x0)@os_; blisko = np.linalg.norm(b['v']-x0, axis=1) < 2.2; f = np.where(blisko, .95-s, -1.); C_ = czesci(b['v'], b['t'], b['n'], {'b': f, 'r': -f}, a=b['a'], w=b['w']); W['banka-'+k] = C_['b']; W['przewod-'+k] = C_['r']
# ——— przewód ślimakowy: klin przy ścianie zewnętrznej, między schodami ———
BAS, SZC = np.array([23.01, -84.63, 1508.9]), np.array([23.33, -87.28, 1508.95]); OSL = SZC-BAS; OSL /= np.linalg.norm(OSL)                    # podstawa i szczyt wrzecionka z modelu ucha
bv, bt = U['blaszka-spiralna-kostna']['v'], U['blaszka-spiralna-kostna']['t']; bv, bt = trimesh.remesh.subdivide_to_size(bv, bt, .16); h = (bv-BAS)@OSL; rd = bv-BAS-np.outer(h, OSL); r = np.linalg.norm(rd, axis=1); e1 = np.cross(OSL, [0, 0, 1.]); e1 /= np.linalg.norm(e1); e2 = np.cross(OSL, e1); th = np.arctan2(rd@e2, rd@e1)
T_ = cKDTree(np.c_[np.cos(th)*2.2, np.sin(th)*2.2, h*3.6, r*.40]); sasiedzi = T_.query_ball_point(T_.data, .70); rmin, rmax = np.array([np.percentile(r[i], 4) for i in sasiedzi]), np.array([np.percentile(r[i], 96) for i in sasiedzi]); fr = np.clip((r-rmin)/np.maximum(rmax-rmin, .25), 0, 1); szer = np.maximum(rmax-rmin, .25); print('szerokość blaszki', np.percentile(szer, [5, 50, 95]).round(2))
blisko = (np.minimum(fV, fT) < .35).ravel(); db, ib = np.full(len(P), 9.), np.zeros(len(P), int); q = cKDTree(bv).query(P[blisko], k=6, workers=-1); db[blisko] = q[0][:, 0]; frg = np.zeros(len(P)); frg[blisko] = fr[q[1]].mean(1); szg = np.full(len(P), 1.); szg[blisko] = szer[q[1]].mean(1); db, frg, szg = (x.reshape(ks).astype('f4') for x in (db, frg, szg)); frg, db = nd.gaussian_filter(frg, .8), nd.gaussian_filter(db, .7)
strV = fV < fT                                                                                 # po której stronie blaszki leżą schody przedsionka
hh = .05+np.clip((frg-.40)/.60, 0, 1)*.62*np.clip(szg/1.1, .62, 1.15); dc = np.where(strV, db-hh, db-.07); dc = np.maximum(dc, (.42-frg)*1.0); dc = np.maximum(dc, np.minimum(fV, fT)-.10); xs = P[:, 0].reshape(ks); dc = np.maximum(dc, xs-27.2); dod('przewod-slimakowy', nd.gaussian_filter(dc.astype('f4'), .7), 18000, 1.2, najw='duze', w=lambda v, n: np.clip(.15+.25*S.nad(szum(.35), v)+.5*(np.abs(S.nad(szum(.3), v)) < .12), 0, 1))
def sznur(lo, hi, r_, strona=0., xm=27.0):
    """wałek wzdłuż spirali: tam, gdzie położenie na szerokości blaszki mieści się między lo a hi"""
    c = bv[(fr > lo) & (fr < hi) & (bv[:, 0] < xm)]; from scipy.spatial import cKDTree as KD_; dr_ = KD_(c); g = dr_.query(c, k=14)[1]; c = c[g].mean(1); nV = np.array([np.sign((KD_(U['schody-przedsionka']['v']).query(c)[0]-KD_(U['schody-bebenka']['v']).query(c)[0]))]).T; d = np.full(len(P), 9.); d[blisko] = KD_(c).query(P[blisko], workers=-1)[0]; return d.reshape(ks)-r_
sp = np.maximum(sznur(.52, .68, .15), np.where(strV, db-.16, db-.03)); dod('narzad-spiralny', nd.gaussian_filter(sp.astype('f4'), .6), 7000, .8, najw='duze')
kosc_ = np.maximum(db-.115, frg-.50); kosc_ = np.maximum(kosc_, xs-27.8); dod('blaszka-kostna', nd.gaussian_filter(kosc_.astype('f4'), .5), 9000, 1.); m = WS.wypelnij(S, trimesh.Trimesh(U['wrzecionko']['v'], U['wrzecionko']['t'], process=True)); dod('wrzecionko', nd.gaussian_filter((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m)).astype('f4')*S.k, 1.), 4000, 1.5)
zs = sznur(-1, .07, .17, xm=26.6); perelki = .04*szum(.14); dod('zwoj-spiralny', nd.gaussian_filter((zs+perelki).astype('f4'), .5), 7000, .8, najw='duze')
# ——— połączenia: przewód łączący, łagiewkowo-woreczkowy, przewód i worek śródchłonki ———
def rurka(id, L, krok=.12, boki=12): q = linia(L, krok); v, t, n = rura(q[:, :3], q[:, 3], boki); W[id] = dict(v=v, t=t, n=n, a=np.full(len(v), .95), w=np.full(len(v), .2))
rurka('przewod-laczacy', [(26.5, -83.3, 1506.95, .15), (26.55, -83.75, 1506.45, .11), (26.2, -84.0, 1505.95, .11), (25.8, -84.1, 1505.6, .15)]); rurka('lagiewkowo-woreczkowy', [(27.75, -80.9, 1509.0, .10), (26.9, -80.3, 1508.9, .10), (26.35, -80.3, 1508.75, .11)]); rurka('srodchlonki-zatoka', [(26.6, -82.0, 1508.1, .12), (26.35, -81.2, 1508.5, .11), (26.35, -80.3, 1508.75, .13), (26.4, -79.2, 1509.2, .15), (25.9, -78.2, 1509.6, .13), (24.6, -77.6, 1509.5, .11), (23.2, -77.2, 1509.0, .12), (22.0, -76.4, 1508.5, .2)])
f_, g_ = np.meshgrid(np.linspace(0, 2*np.pi, 40, endpoint=False), np.linspace(.05, np.pi-.05, 22)); N = np.stack([np.cos(f_)*np.sin(g_), np.sin(f_)*np.sin(g_), np.cos(g_)], -1).reshape(-1, 3); i = np.arange(21*40).reshape(21, 40); j = np.roll(i, -1, 1); tk_ = np.concatenate([np.stack([i, j, i+40], -1).reshape(-1, 3), np.stack([j, j+40, i+40], -1).reshape(-1, 3)])
def elipsoida(id, c, r, os_, fal=0.): v = (N*r)*(1+fal*np.sin(6*N[:, :1]+4*N[:, 1:2]))@os_+c; n = (N/r)@os_; n /= np.linalg.norm(n, axis=1)[:, None]; W[id] = dict(v=v, t=zwrot(v, tk_, n), n=n, a=np.full(len(v), .95), w=np.full(len(v), .25)); return W[id]
elipsoida('worek-srodchlonki', np.array([21.0, -75.4, 1507.4]), [1.7, .45, 2.1], obr([.93, .33, 0], [-.33, .93, .05]), .04)
# ——— pola zmysłowe ———
elipsoida('plamka-lagiewki', LAG0+[.1, -.55, -.62], [.78, 1.05, .10], obr([1, 0, .12], [0, 1, -.1])); elipsoida('plamka-woreczka', np.array([26.2, -82.7, 1507.6]), [.09, .72, .55], obr([1, .1, 0], [-.1, 1, -.4]))
for k in OS:
    x0, os_, r0, kier, nn = BAN[k]; os_ = os_/np.linalg.norm(os_); kier = kier-os_*(kier@os_); kier /= np.linalg.norm(kier); pop = np.cross(os_, kier); O_ = np.array([os_, pop, kier]); elipsoida('grzebien-'+k, x0+os_*.05-kier*(r0*.55), [.16, r0*.80, r0*.42], O_); elipsoida('osklepek-'+k, x0+os_*.05+kier*(r0*.18), [.13, r0*.62, r0*.72], O_)
# ——— nerwy: gałązki do pól zmysłowych, zwój przedsionkowy, część ślimakowa ———
def peczek(id, L, ile, rw, r):
    P_ = linia(L, .2)[:, :3]; T = np.gradient(P_, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; A = np.cross(T, [0, .3, 1.]); A /= np.linalg.norm(A, axis=1)[:, None]; B_ = np.cross(T, A); s = np.linspace(0, 1, len(P_)); Q = []
    for i in range(ile): f = 2*np.pi*i/ile+s*1.2+rng.uniform(-.2, .2); g = np.interp(s, np.linspace(0, 1, len(r)), r)*rng.uniform(.55, .95); Q.append(rura(P_+(A*np.cos(f)[:, None]+B_*np.sin(f)[:, None])*g[:, None], rw, 6))
    v, t, n = zloz(*Q); W[id] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)], .8, 24, .8, od=.02))
ZW = np.array([21.6, -78.9, 1508.7]); elipsoida('zwoj-przedsionkowy', ZW, [1.3, .55, .62], obr([.86, -.45, .2], [.45, .86, 0]), .06); G = lambda *q: [ZW+[1.0, -.6, .25], *q]
bn = lambda k: BAN[k][0]-BAN[k][3]*(BAN[k][2]*.95)
peczek('nerw-lagiewkowy', G((24.6, -80.6, 1509.5), (26.4, -81.6, 1509.0), LAG0+[-.2, -.5, -.75]), 5, .07, (.14, .16, .3, .55)); peczek('nerw-bankowy-przedni', G((24.4, -81.0, 1510.3), (26.6, -82.6, 1510.6), bn('przedni')), 4, .06, (.1, .12, .15, .3)); peczek('nerw-bankowy-boczny', G((24.6, -80.8, 1510.0), (27.0, -82.4, 1510.0), bn('boczny')), 4, .06, (.1, .12, .15, .3))
peczek('nerw-woreczkowy', [ZW+[.9, -.4, -.35], (23.9, -80.4, 1507.9), (25.3, -82.0, 1507.5), (26.1, -82.7, 1507.6)], 4, .06, (.12, .13, .2, .4)); peczek('nerw-bankowy-tylny', [ZW+[.9, -.1, -.45], (24.0, -79.0, 1507.0), (26.4, -78.0, 1505.8), bn('tylny')], 4, .06, (.1, .11, .14, .3))
v = W['zwoj-spiralny']['v']; h = (v-BAS)@OSL; wl = []; idx = rng.choice(len(v), 150, replace=False)
for i in idx: p = v[i]; q0 = BAS+OSL*max(-1.7, h[i]-.9)+(p-BAS-OSL*h[i])*.30; q1 = BAS+OSL*-2.0+(p-BAS-OSL*h[i])*.22; wl.append(rura(linia([p, (p*.45+q0*.55), q0, q1], .22)[:, :3], .045, 4))
v, t, n = zloz(*wl); W['wlokna-slimakowe'] = dict(v=v, t=t, n=n, a=np.full(len(v), .85))
np.savez(ROB/'blednik_pola.npz', bv=bv, bt=bt, fr=fr, fV=fV, fT=fT, dc=dc.astype('f4'), sp=sp.astype('f4'), db=db, frg=frg, zs=zs.astype('f4'), BAS=BAS, OSL=OSL, p0=S.p0); zapisz_tk('blednik', W, .002); [print(q, len(w['t'])) for q, w in W.items()]
json_ = {k: [o['c'].tolist(), o['n'].tolist()] for k, o in OS.items()}; __import__('json').dump(json_, open(ROB/'blednik_osie.json', 'w'))
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KOL = {'przewod-slim': '#9FBAC6', 'przewod-': '#A9BFC6', 'banka': '#B6C9CC', 'lag': '#A9BFC6', 'wor': '#A9BFC6', 'srod': '#A9BFC6', 'narz': '#C9736A', 'plam': '#C9736A', 'grze': '#C9736A', 'oskl': '#E6D6C0', 'nerw': '#EBDCA8', 'zwoj': '#E4C98A', 'wlok': '#EBDCA8', 'blasz': '#EFE4CC', 'wrz': '#EFE4CC'}; kol = lambda q: next((x for y, x in KOL.items() if q.startswith(y)), '#ccc')
    L = lambda bez=(): [(b['v'], b['t'], kol(q)) for q, b in W.items() if not q.startswith(bez)]; c = (27, -81.4, 1509.8); ren(ROB/'q0.png', L(('wrz', 'blasz')), 60, 14, c, 20, ao=10); ren(ROB/'q1.png', L(('przewod-', 'banka', 'lag', 'wor', 'oskl')), 60, 14, c, 20, ao=10); ren(ROB/'q2.png', L(('blasz', 'wrz', 'wlok')), 200, 20, c, 20, ao=10); ren(ROB/'q3.png', [(b['v'], b['t'], kol(q)) for q, b in W.items() if q in ('blaszka-kostna', 'wrzecionko', 'zwoj-spiralny', 'narzad-spiralny', 'wlokna-slimakowe')], 40, 30, (23.6, -84.8, 1508.6), 10, ao=10)
