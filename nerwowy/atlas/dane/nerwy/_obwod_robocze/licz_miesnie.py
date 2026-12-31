"""Mięśnie dzielone między dwa nerwy: bryła postaci przecięta na części (t. V, s. 60, 66, 115, 128–132, 207, 219). Wynik: bryly/obw_miesnie.npz. Granica w brzuścu jest umowna – podręcznik mówi tylko, do których palców albo do której głowy idzie nerw."""
import sys; from pathlib import Path
sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'narzedzia')]
import numpy as np, trimesh, cialo as C
from _miedzymozgowie import przytnij
def wez(id):
    p, o = C._szukany(id, 'L'); q = C.paczka(p); a, n = o['w']; b, m = o['t']; return dict(v=np.array(q['poz'][a:a+n], float), n=np.array(q['nor'][a:a+n], float), a=np.array(q['ao'][a:a+n], float)/255, wl=np.array(q['wl'][a:a+n], float), t=(t := q['idx'].reshape(-1)[b:b+m].reshape(-1, 3).astype('i8')-a)[(q['poz'][a:a+n, 0][t] > -.65).all(1)] if id in C.OBIE_STRONY else q['idx'].reshape(-1)[b:b+m].reshape(-1, 3).astype('i8')-a)
def tnij(b, f):
    """dwie części: f > 0 i f < 0"""
    W = []
    for zn in (1, -1):
        X = np.c_[b['v'], b['a'], b['wl']]; r = przytnij(X, b['t'], f*zn, np.c_[b['n'], np.zeros((len(X), 5))], 0.); x = np.asarray(r[0]); n = np.asarray(r[2])[:, :3]; W.append(dict(v=x[:, :3], a=x[:, 3], wl=x[:, 4:8], n=n/np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None], t=np.asarray(r[1])))
    return W
def kawalki(b, f):
    """osobne kawałki siatki rozdzielone według f(środek)"""
    u, ix = np.unique(b['v'].round(2), axis=0, return_inverse=True); ix = ix.ravel(); k = trimesh.graph.connected_component_labels(trimesh.graph.face_adjacency(ix[b['t']]), node_count=len(b['t'])); W = ([], [])
    for i in range(k.max()+1): t = b['t'][k == i]; W[0 if f(b['v'][np.unique(t)].mean(0)) else 1].append(t)
    R = []
    for L in W: t = np.concatenate(L); uz, i = np.unique(t, return_inverse=True); R.append({**{x: b[x][uz] for x in ('v', 'n', 'a', 'wl')}, 't': i.reshape(-1, 3)})
    return R
W = {}
b = wez('zginacz-gleboki-palcow'); x, y, z = b['v'].T; zz = np.arange(820, 1020, 10); c = [np.median(x[np.abs(z-h) < 9]) for h in zz]; W['zginacz-gleboki-promieniowa'], W['zginacz-gleboki-lokciowa'] = tnij(b, x-np.interp(z, np.r_[660, 700, 740, 790, zz], np.r_[262, 259, 256, 253, c]))
b = wez('zginacz-krotki-kciuka'); d = np.array([.62, -.55, -.55]); s = b['v']@d; W['zginacz-krotki-kciuka-powierzchowna'], W['zginacz-krotki-kciuka-gleboka'] = tnij(b, s-np.median(s[np.unique(b['t'])]))
W['glistowate-reki-1-2'], W['glistowate-reki-3-4'] = kawalki(wez('glistowate-reki'), lambda c: c[0] > 261)
b = wez('przywodziciel-wielki'); x, y, z = b['v'].T; W['przywodziciel-wielki-kulszowa'], W['przywodziciel-wielki-zaslonowa'] = tnij(b, np.interp(z, [380, 420, 500, 600, 700, 780], [60, 52, 47, 47, 47, 44])-x)
b = wez('grzebieniowy'); x, y, z = b['v'].T; zz = np.arange(690, 810, 12); c = [np.median(x[np.abs(z-h) < 12]) for h in zz]; W['grzebieniowy-boczna'], W['grzebieniowy-przysrodkowa'] = tnij(b, x-np.interp(z, zz, c))
W['glistowate-stopy-1-2'], W['glistowate-stopy-3-4'] = kawalki(wez('glistowate-stopy'), lambda c: c[0] < 110)
W['zginacz-krotki-palucha-przysrodkowa'], W['zginacz-krotki-palucha-boczna'] = kawalki(wez('zginacz-krotki-palucha'), lambda c: c[0] < 84)
W['dwubrzuscowy-przedni'], W['dwubrzuscowy-tylny'] = kawalki(wez('dwubrzuscowy'), lambda c: c[1] < -105)
D = {}
for k, q in W.items(): D[k+'|v'], D[k+'|t'], D[k+'|n'], D[k+'|a'], D[k+'|wl'] = q['v'].astype('f4'), q['t'].astype('u2'), np.rint(q['n']*127).astype('i1'), np.rint(q['a']*255).astype('u1'), np.rint(np.clip(q['wl'], 0, 255)).astype('u1')
f = Path(__file__).resolve().parents[1]/'bryly/obw_miesnie.npz'; np.savez_compressed(f, **D); print({k: len(q['t']) for k, q in W.items()}, f.stat().st_size//1024, 'KB')
