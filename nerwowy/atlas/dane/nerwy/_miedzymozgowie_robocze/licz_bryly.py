#!/usr/bin/env python3
"""Kształty zewnętrzne międzymózgowia dla okolic o-miedzymozgowie, o-podwzgorze i o-komora-trzecia → dane/nerwy/bryly/miedzymozgowie.npz (ok. minuty; uruchamia się raz, po zmianie kształtów).
Dwa źródła – wolumen mózgowia (wzgórze) i BodyParts3D 4.0 (podwzgórze, przysadka, komora trzecia, nadwzgórze) – liczone w jednej gęstej siatce (co 0,35 mm), więc bryły pasują do siebie i się nie przenikają."""
import sys, time
from podglad_siatek import *
from nerwy import krzywa, zapisz_bryly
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
w1 = np.minimum(wz, -szp); w1 = gs(w1, .35); B['wzgorze-cale'] = siatka(w1, 9000)
zr = np.minimum(1.35-np.sqrt(((y+91)/2.7)**2+((z-1554.2)/2.35)**2)*1.35, 3.2-x); B['zrost'] = siatka(gs(zr, .25), 700, False)
np.savez_compressed('/tmp/claude-0/s/560123589124/scratchpad/mm/pola.npz', w1=w1.astype('f4'), km=km.astype('f4')); mow('wzgórze')
# ——— podwzgórze ———
PW = wypelnij('FJ1760') | wypelnij('FJ1808', odbij=True); GP = wypelnij('FJ1780'); PR = wypelnij('FJ1796'); CS = wypelnij('FJ1768') | wypelnij('FJ1815', odbij=True); LK = wypelnij('FJ1764')
pr = sdf(PR, .4); cs = sdf(CS, .35); pw = lacz(sdf(PW, .5), sdf(GP, .4), 1.2); pw = np.minimum(pw, -(pr+.05)); pw = np.minimum(pw, -(cs-.1))
B['podwzgorze-cale'] = siatka(pw, 5200, False); B['ciala-suteczkowate'] = siatka(np.minimum(cs+.15, x-.05), 1500); B['przysadka-cala'] = siatka(pr, 2600, False); mow('podwzgórze')
np.savez_compressed('/tmp/claude-0/s/560123589124/scratchpad/mm/pola2.npz', pw=pw.astype('f4'), pr=pr.astype('f4'), cs=cs.astype('f4'))
for k, (v, t, n) in B.items(): print(f'   {k:28}{len(t):6}  {v.min(0).round(1)} {v.max(0).round(1)}')
if __name__ == '__main__': zapisz_bryly('miedzymozgowie', B)
