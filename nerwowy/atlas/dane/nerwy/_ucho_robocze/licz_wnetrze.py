"""Ucho środkowe i wewnętrzne jako narząd, a nie odlew: przewód słuchowy, błona bębenkowa, jama, kosteczki, ściana błędnika kostnego, nerwy, kość skroniowa → część ../bryly/ucho_tkanka.npz.
Kształty te same co w spacerze (../bryly/ucho.npz); tu dochodzi ściana kostna (ok. 0,35 mm od światła), nazwany podział, normalne i zacienienie. Ok. minuty."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'oko/model')]
from _bryly_wspolne import *; import malzowina as Z; import trimesh, wspolne as OK_
from scipy.spatial import cKDTree
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); W = {}
U = {}
for k_, b_ in wczytaj_bryly('ucho', pelne=True).items():
    v_, t_ = np.asarray(b_['v'], float), np.asarray(b_['t'], int); t_ = t_ if np.einsum('ij,ij->i', v_[t_[:, 0]], np.cross(v_[t_[:, 1]], v_[t_[:, 2]])).sum() > 0 else t_[:, ::-1]; U[k_] = dict(v=v_, t=t_, n=normalne(v_, t_))
def pole(nazwy, h, zap, gl=1.):
    """odległość ze znakiem od wspólnej powierzchni kilku zamkniętych brył (ujemna w środku)"""
    V = np.concatenate([U[k]['v'] for k in nazwy]); a, b = V.min(0)-zap, V.max(0)+zap; S = Siec(*[(x, y) for x, y in zip(a, b)], h); G = OK_.Siec(a, b, h); m = np.zeros(S.ks, bool)
    for k in nazwy: q = G.wypelnij(trimesh.Trimesh(U[k]['v'], U[k]['t'], process=True)); m |= q[:S.ks[0], :S.ks[1], :S.ks[2]]
    d = (nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*h; return S, nd.gaussian_filter(d.astype('f4'), gl)
def dod(id, v, t, n, zasl=None, zasieg=5., moc=1., w=None, **kw): W[id] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)]+(zasl or []), zasieg, 40, moc), **({} if w is None else {'w': w}), **kw)
# ——— błędnik kostny: ściana wokół światła, podzielona na części ———
CZ = {'slimak': ('schody-bebenka', 'schody-przedsionka', 'wrzecionko'), 'przedsionek': ('przedsionek',), 'kanal-przedni': ('kanal-polkolisty-przedni',), 'kanal-tylny': ('kanal-polkolisty-tylny',), 'kanal-boczny': ('kanal-polkolisty-boczny',), 'odnoga-wspolna': ('odnoga-wspolna-kanalow-polkolistych',)}
S, d = pole([k for L in CZ.values() for k in L], .16, 1.6, .9); v, t, n = S.siatka(d, .38, ile=30000)
sl = U['schody-przedsionka']; odl = {q: np.min([cKDTree(U[k]['v']).query(v)[0] for k in L], 0) for q, L in CZ.items()}; odl['przedsionek'] -= .15
okn = U['wiezadlo-pierscieniowate-strzemiaczka']['v'].mean(0); a = cien(v, n, [(v, t)], 4, 48, 1.); w = np.clip(.35*(1-a)+.25*np.clip(1-np.linalg.norm(v-okn, axis=1)/2.5, 0, 1), 0, 1)
for q, b in czesci(v, t, n, {k: -x for k, x in odl.items()}, a=a, w=w).items(): W['blednik-'+q] = b
BL = [(v, t)]
# ——— kosteczki, stawy, mięśnie, więzadła ———
KOS = ('mloteczek', 'kowadelko', 'strzemiaczko'); zas = [(U[k]['v'], U[k]['t']) for k in KOS]+BL
for k in KOS+('miesien-napinacz-blony-bebenkowej', 'miesien-strzemiaczkowy', 'struna-bebenkowa', 'blona-bebenkowa-wtorna', 'wiezadlo-pierscieniowate-strzemiaczka', 'staw-kowadelkowo-mloteczkowy', 'staw-kowadelkowo-strzemiaczkowy', 'nerw-strzemiaczkowy'): b = U[k]; W[k] = dict(v=b['v'], t=b['t'], n=b['n'], a=cien(b['v'], b['n'], zas, 3, 32, .9))
# ——— błona bębenkowa: perłowa, z różowym brzegiem i częścią wiotką u góry; pępek wciągnięty ———
b = U['blona-bebenkowa']; v, t, n = b['v'], b['t'], b['n']; sr = v.mean(0); q = v-sr; _, _, Vt = np.linalg.svd(q-q.mean(0), full_matrices=False); r = np.linalg.norm(q-np.outer(q@Vt[2], Vt[2]), axis=1); R = np.percentile(r, 96); w = np.clip((r/R-.80)/.22, 0, 1)**1.5*.8; w = np.maximum(w, np.clip((v[:, 2]-(v[:, 2].max()-2.0))/1.1, 0, 1)*.8); W['blona-bebenkowa'] = dict(v=v, t=t, n=n, a=np.ones(len(v))*.97, w=w)
b = U['pierscien-wloknisto-chrzastkowy']; W['pierscien'] = dict(v=b['v'], t=b['t'], n=b['n'], a=np.ones(len(b['v']))*.9)
# ——— przewód: skóra wyściełająca światło (bez denek), część kostna i chrzęstna ———
b = U['przewod-sluchowy-zewnetrzny']; v, t, n = b['v'], b['t'], b['n']; dt = cKDTree(U['blona-bebenkowa']['v']).query(v)[0]; f = np.minimum(dt-.55, 56.35-v[:, 0]); q = przytnij(v, t, f, n, 0.); v, t, n = [np.asarray(x) for x in q]; n = normalne(v, zwrot(v, t, n)); t = zwrot(v, t, n); os_ = np.array([[31, -87.9, 1503.2], [34, -87.8, 1505.1], [37, -87.5, 1504.1], [40, -87.7, 1503.5], [43, -87.5, 1503], [46, -88.2, 1502.5], [49, -88.8, 1501.4], [52, -88, 1501], [56.4, -86, 1501.5]])
gl_ = np.clip((v[:, 0]-29)/27, 0, 1); a = .42+.45*gl_
KAN = czesci(v, t, n, {'przewod-kostny': 50.6-v[:, 0], 'przewod-chrzestny': v[:, 0]-50.6}, a=a, w=np.clip(1.1-gl_*1.3, 0, 1))
def dwustronna(b, g=.28):
    """cienka ścianka widoczna z obu stron: wewnętrzna w świetle przewodu i zewnętrzna o g mm dalej"""
    m = len(b['v']); return dict(v=np.r_[b['v'], b['v']+b['n']*g], n=np.r_[-b['n'], b['n']], t=np.r_[np.asarray(b['t'])[:, ::-1], np.asarray(b['t'])+m], a=np.r_[b['a'], b['a']*0+.9], w=np.r_[b['w'], b['w']*0+.35])
for q, x in KAN.items(): W[q] = dwustronna(x)
# ——— jama bębenkowa i jama sutkowa (błona śluzowa) ———
S, d = pole(['jama-bebenkowa'], .22, 1.2, 1.); v, t, n = S.siatka(d, .0, ile=12000); q = przytnij(v, t, cKDTree(U['blona-bebenkowa']['v']).query(v)[0]-.62, n, 0.); v, t, n = (np.asarray(x) for x in q); a = np.full(len(v), .8)          # od strony błony bębenkowej ściany nie ma
for q, x in czesci(v, t, n, {'jama': np.minimum(-81.6-v[:, 1]+.5*(v[:, 2]-1510), v[:, 1]+95.4), 'jama-sutkowa': v[:, 1]+81.6-.5*(v[:, 2]-1510), 'jama-ujscie': -95.4-v[:, 1]}, a=a).items(): W[q] = x
# ——— nerwy i tętnica ———
nv = U['nerw-twarzowy']; pocz = np.array([25.5, -87.6, 1511.3]); VII = linia([(8.5, -76.8, 1505.6), (13, -78.6, 1507), (18, -81.2, 1508.8), (21.4, -84, 1510.4), (23.8, -86.8, 1511.3), (25.9, -87.4, 1511.4)], .7); W['nerw-vii'] = dict(zip('vtn', zloz(rura(VII, np.linspace(.85, .75, len(VII)), 10), (nv['v'], nv['t'], nv['n']))))
def peczek(P, r, ile, rw, ziarno):
    """wiązka włókienek skręconych wokół osi"""
    rng = np.random.default_rng(ziarno); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; A = np.cross(T, [0, 0, 1.]); A /= np.linalg.norm(A, axis=1)[:, None]; B = np.cross(T, A); L = []; s = np.linspace(0, 1, len(P)); r = np.broadcast_to(r, (len(P),))
    for i in range(ile): f = 2*np.pi*i/max(1, ile-(ile > 6))+rng.uniform(-.2, .2)+s*1.4; q = 0 if ile > 6 and i == ile-1 else rng.uniform(.72, .95); L.append(rura(P+(A*np.cos(f)[:, None]+B*np.sin(f)[:, None])*(q*(r-rw*.6))[:, None], rw*rng.uniform(.85, 1.1), 7))
    return zloz(*L)
SLI = linia([(8, -73.4, 1503.4), (13, -76, 1504.6), (18, -79.6, 1506.3), (21.4, -82.3, 1507.6), (22.7, -83.6, 1508.3)], .7); PRZ = linia([(8, -72.2, 1504.8), (13, -74.6, 1506.2), (18, -77.4, 1507.8), (22.2, -79.6, 1508.9), (25.4, -80.6, 1509.2)], .7)
W['nerw-viii-slimakowy'] = dict(zip('vtn', peczek(SLI, np.linspace(1.35, 1.0, len(SLI)), 8, .58, 1))); W['nerw-viii-przedsionkowy'] = dict(zip('vtn', peczek(PRZ, np.linspace(1.35, .95, len(PRZ)), 8, .58, 2)))
for q in ('nerw-vii', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy'): b = W[q]; b['a'] = cien(b['v'], b['n'], [(W[k]['v'], W[k]['t']) for k in ('nerw-vii', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy')]+BL, 3, 32, 1.)
S, d = pole(['tetnica-szyjna-wewnetrzna'], .4, 1.5, 1.6); v, t, n = S.siatka(d, 0, ile=5000); W['tetnica-szyjna'] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)], 6, 32))
# ——— kość skroniowa: cała, z prawdziwymi otworami (światło przewodu i jamy wycięte) ———
v, t = obj('FJ3281'); m = trimesh.Trimesh(v, t, process=True); a_, b_ = m.bounds; h = .55; S = Siec(*[(x-2, y+2) for x, y in zip(a_, b_)], h); G = OK_.Siec(a_-2, b_+2, h); q = G.wypelnij(m)[:S.ks[0], :S.ks[1], :S.ks[2]]; d = (nd.distance_transform_edt(~q)-nd.distance_transform_edt(q))*h
P = S.punkty(); wyc = np.full(len(P), 99.); 
for k in ('przewod-sluchowy-zewnetrzny', 'jama-bebenkowa'): m2 = trimesh.Trimesh(U[k]['v'], U[k]['t'], process=True); mk = G.wypelnij(m2)[:S.ks[0], :S.ks[1], :S.ks[2]].ravel(); dd = (nd.distance_transform_edt(~mk.reshape(S.ks))-nd.distance_transform_edt(mk.reshape(S.ks))).ravel()*h; wyc = np.minimum(wyc, dd-.38)                          # kość odsunięta od światła o grubość wyściółki
por = linia([(48, -88.6, 1501.6, 3.9), (52, -88, 1501, 4.4), (56, -86.4, 1501.3, 5.2), (61, -85.4, 1501.3, 6.6)], .6); dp, ip = cKDTree(por[:, :3]).query(P); wyc = smin(wyc, dp-por[ip, 3], .8); wew = linia([(6, -71.5, 1503.2, 3.6), (10, -74, 1504.4, 3.0), (16, -78, 1506.4, 2.5), (20.5, -81, 1508, 2.2)], .5); dp, ip = cKDTree(wew[:, :3]).query(P); wyc = smin(wyc, dp-wew[ip, 3], .8)
d = smin(d, ((np.linalg.norm((P-[22.5, -82.5, 1511.5])/[4.6, 6.2, 4], axis=1)-1)*4).reshape(S.ks), 1.); d = smax(nd.gaussian_filter(d.astype('f4'), .8), -wyc.reshape(S.ks), .6); np.savez(ROB/'kosc_pole.npz', d=d.astype('f4'), p0=S.p0, k=h); v, t, n = S.siatka(d, 0, ile=26000); W['kosc-skroniowa'] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)], 12, 48, 1.))
W['kosc-skroniowa']['w'] = np.clip((.9-W['kosc-skroniowa']['a'])*1.1, 0, .8); [W[k].update(w=np.clip((.95-W[k]['a'])*.9, 0, .7)) for k in KOS]; zapisz_tk('ucho_tkanka', W); [print(q, len(w['t'])) for q, w in W.items()]
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KOL = {'kosc': '#E8DAC0', 'blednik': '#EFE6D2', 'blona': '#D8CFCB', 'przew': '#D9A48E', 'nerw': '#EADBA6', 'jama': '#D79A8E', 'tetn': '#B8453E', 'mies': '#A8534A'}; kol = lambda q: next((x for y, x in KOL.items() if q.startswith(y)), '#F2E7CF')
    L = lambda bez: [(w['v'], w['t'], kol(q)) for q, w in W.items() if not q.startswith(bez)]
    ren(ROB/'w0.png', L(('kosc', 'jama')), 25, 8, (32, -82, 1505), 62, ao=12); ren(ROB/'w1.png', [(W['kosc-skroniowa'][q] if q != 'c' else '#E8DAC0') for q in 'vtc'] and [(W['kosc-skroniowa']['v'], W['kosc-skroniowa']['t'], '#E8DAC0')], 92, 5, (45, -82, 1508), 110, ao=12); ren(ROB/'w2.png', L(('kosc', 'jama')), 200, 12, (24, -80, 1507), 50, ao=12); ren(ROB/'w3.png', [(W['kosc-skroniowa']['v'], W['kosc-skroniowa']['t'], '#E8DAC0')], 215, 25, (35, -82, 1508), 110, ao=12)
