#!/usr/bin/env python3
"""Móżdżek z własnej bryły ciała (BodyParts3D FJ1781, FJ1830): na jej kształt nałożone są szczeliny i drobne zakręty → bryly/mozdzek.npz.
Wszystkie szczeliny schodzą się przy konarze środkowym, więc położenie na korze opisuje kąt θ dokoła osi biegnącej od wierzchu komory czwartej w bok do konaru: 0° języczek, 90° szczyt, 180° szczelina pozioma, 280° grudka. Granice płacików są zapisane w tym kącie dla kilku odległości od linii środkowej (układ według rycin 130–135)."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
import numpy as np, trimesh, scipy.ndimage as nd; from skimage import measure; from scipy.spatial import cKDTree
import mozgowie as M, mozgowie_podstawa as MP; from cialo import SCRATCH
X0 = -.65; H = .4; O0 = np.array([X0-3*H, -74., 1482.]); N = (np.array([60., 68, 63])/H).astype(int); SIATKI = SCRATCH/'t3d/baza/isa_BP3D_4.0_obj_99'
# oś, do której zbiegają się szczeliny: |x| → (y, z)
OX = [0, 6, 12, 18, 24, 32, 40, 48, 56]; OY = [-53.5, -55.5, -60, -65, -68, -70, -67.5, -62.5, -56]; OZ = [1516.5, 1514.5, 1511.5, 1510, 1509, 1508.6, 1509.6, 1511, 1512.4]
# granice (stopnie): |x| → θ; kolejno od języczka do grudki
GX = [0, 5, 10, 16, 24, 32, 42, 54]
GR = {'przedsrodkowa': [40, 40, 42, 46, 50, 52, 54, 54], 'zasrodkowa': [66, 66, 68, 74, 78, 80, 82, 82], 'pierwsza': [121, 121, 120, 118, 112, 104, 100, 98], 'gorna-tylna': [151, 151, 152, 152, 150, 146, 140, 134], 'pozioma': [166, 168, 175, 178, 179, 179.5, 180, 180], 'dolna-tylna': [193, 195, 201, 203, 207, 209, 209, 209], 'dolna-przednia': [200, 202, 210, 213, 219, 226, 246, 270]}
VERMIS = {'zapiramidowa': 193, 'druga': 223, 'tylno-boczna': 280}
def kat(x, y, z):
    ax = np.abs(x); f = -(y-np.interp(ax, OX, OY)); v = z-np.interp(ax, OX, OZ); return np.mod(np.degrees(np.arctan2(v, f))+40, 360)-40, np.hypot(f, v)
def granica(n, x): return np.interp(np.abs(x), GX, GR[n])
def migdalek(x, th):
    """> 0 w migdałku: gładka granica od strony płacika dwubrzuścowego i dolinki"""
    ax = np.abs(x); g = np.interp(ax, [3, 6, 12, 17, 20, 22.5], [232, 227, 221, 222, 233, 300]); return np.minimum(np.minimum((th-g)/6, (ax-4.6)/1.2), (22.6-ax)/1.6)
PLACIKI_R = ['jezyczek', 'placik-srodkowy', 'czub', 'spadzistosc', 'lisc', 'guz', 'piramida', 'czopek', 'grudka']; PLACIKI_P = ['przewiazka', 'skrzydlo', 'czworoboczny', 'prosty', 'polksiezycowaty-gorny', 'polksiezycowaty-dolny', 'smukly', 'dwubrzuscowy', 'migdalek', 'klaczek']
def robak_pol(x, th, sdf_dol=None):
    """> 0 w robaku: na górze pas ok. 5 mm od linii środkowej, na dole dno dolinki"""
    sz = np.interp(th, [0, 60, 120, 165, 185, 230, 280, 320], [5.5, 5.6, 5.4, 4.4, 4.2, 4.6, 5.2, 7]); return sz-np.abs(x)
def podzial(p):
    """numer płacika w punktach p (układ ciała): 0–8 robak, 10–19 półkula"""
    x, y, z = p[:, 0]-X0, p[:, 1], p[:, 2]; th, R = kat(x, y, z); r = robak_pol(x, th) > 0
    g = [granica(n, x) for n in GR]; k = np.full(len(p), 0); v = [g[0], g[1], g[2], g[3], np.full(len(p), 166.), np.full(len(p), 193.), np.full(len(p), 223.), np.full(len(p), 280.)]
    for i, q in enumerate(v): k = np.where(th > q, i+1, k)
    h = np.full(len(p), 10)
    for i, q in enumerate(g): h = np.where(th > q, 11+i, h)
    h = np.where((h < 12) & (np.abs(x) > 23.5), 12, h); h = np.where(migdalek(x, th) > 0, 18, h); h = np.where(klaczek_sdf(x, y, z) > -.6, 19, h); return np.where(r, k, h)
def klaczek_sdf(x, y, z):
    ax = np.abs(x); c = [((22.5, -65.4, 1499.8), (5.6, 3.6, 2.7)), ((27, -64.2, 1501.6), (4.2, 3.2, 2.6)), ((18.4, -65.4, 1499), (3.6, 2.8, 2.2))]; f = None
    for q, r in c: e = np.sqrt(((ax-q[0])/r[0])**2+((y-q[1])/r[1])**2+((z-q[2])/r[2])**2); g = (1-e)*min(r); f = g if f is None else np.maximum(f, g)
    return f
def szum(s, r=3):
    los = np.random.default_rng(r); return nd.gaussian_filter(los.normal(0, 1, N).astype('f4'), s/H)*(s/H)**1.5*5.6
def pola():
    V, T, o = [], [], 0
    for f in ('FJ1781', 'FJ1830'): m = trimesh.load(SIATKI/f'{f}.obj', process=True); V.append(np.asarray(m.vertices)); T.append(np.asarray(m.faces)+o); o += len(V[-1])
    V, T = np.concatenate(V), np.concatenate(T); m = trimesh.Trimesh(V, T, process=False); G = np.zeros(N+np.array([30, 0, 0]), bool); O1 = O0-[30*H, 0, 0]
    q = m.voxelized(H).fill(); p = np.round((q.points-O1)/H).astype(int); p = p[((p >= 0) & (p < G.shape)).all(1)]; G[tuple(p.T)] = True; G = nd.binary_closing(G, iterations=2); G = nd.binary_fill_holes(G)
    s = (nd.distance_transform_edt(G)-nd.distance_transform_edt(~G))*H; return nd.gaussian_filter(s.astype('f4'), .9)[30:], m
if __name__ == '__main__':
    S0, SM = pola(); x, y, z = np.meshgrid(*[(O0[k]+H*np.arange(N[k])).astype('f4') for k in range(3)], indexing='ij'); x = x-X0; th, R = kat(x, y, z); th = th.astype('f4'); R = R.astype('f4'); print('pole', S0.shape, flush=True)
    # pole po odciętych konarach: duża płaska ściana bryły – zostaje gładka
    fn, fa, fc = SM.face_normals, SM.area_faces, SM.triangles_center; k = (fc[:, 0] > 5) & (fc[:, 0] < 20) & (fc[:, 1] < -62.2) & (fc[:, 2] > 1503) & (fc[:, 2] < 1519.5) & ((fn@np.array([-.39, -.92, .04]) > .97) | (fn@np.array([-.06, -.997, .01]) > .985)); los = np.random.default_rng(1)
    q_ = SM.triangles[k]; b_ = los.dirichlet([1, 1, 1], (len(q_), 60)); KON = np.einsum('ijk,ikl->ijl', np.repeat(b_[..., None, :], 1, 2)[:, :, 0], q_).reshape(-1, 3); print('konary', round(float(fa[k].sum()), 1), KON.min(0).round(1), KON.max(0).round(1)); TK = cKDTree(KON); pl = (np.abs(x) < 24) & (y < -58) & (z > 1499) & (z < 1523); dk = np.full(N, 9., 'f4'); dk[pl] = TK.query(np.c_[x[pl]+X0, y[pl], z[pl]])[0]; gladkie = np.clip((dk-1.)/1.2, 0, 1)
    KL = klaczek_sdf(x, y, z); wiry = szum(3.2, 5); drob = szum(1.6, 6); los_ = szum(6, 7)
    rob = robak_pol(x, th); mig = migdalek(x, th); wm = np.clip(mig*3+.5, 0, 1); wr = np.clip(rob*1.6+.5, 0, 1)
    row = lambda s, szer: np.exp(-(s/szer)**2); deg = np.pi/180; G_ = np.zeros(N, 'f4')
    # szczeliny między płacikami
    for n in GR: s = (th-granica(n, x)-.5*wiry)*deg*R; mask = np.where(rob > 0, 0 if n in ('dolna-tylna', 'dolna-przednia', 'pozioma') else 1, 1)*(1-wm)*np.clip((R-6)/6, 0, 1); G_ = np.maximum(G_, (3.4 if n in ('pierwsza', 'pozioma') else 2.6)*row(s, .46)*mask)
    for q in (166, 193, 223, 280): s = (th-q-.6*wiry)*deg*R; G_ = np.maximum(G_, 2.8*row(s, .42)*(rob > -.6))
    G_ = np.maximum(G_, 2.8*row(mig*4, .55)*(np.abs(x) > 5.6)*(th > 225)*(th < 325)); G_ = np.maximum(G_, 1.5*row(rob, .55)*np.interp(th, [30, 60, 150, 165], [0, 1, 1, .6]))
    # zakręty: równoległe blaszki, które w szerszym miejscu rozdwajają się
    f1 = th*deg*np.interp(np.abs(x), [0, 5, 6, 60], [15.5, 15.5, 15.5, 15.5])+.30*wiry+.05*drob+np.where(rob > 0, .5, 0); f1 = np.where(wm > .5, (y*.42+np.abs(x)*.30+z*.62)/1.55+.2*wiry, f1); f2 = f1*2; prof = lambda f: 1-np.abs(np.sin(np.pi*f))**.55; w2 = np.clip((R-25-5*los_)/7, 0, 1)*(1-wm)
    fol = prof(f1)*(1-w2)+np.maximum(prof(f1), prof(f2)*.92)*w2; f3 = np.clip((R-41-5*los_)/8, 0, 1)*(1-wm); fol = np.maximum(fol, prof(f1*3)*.0*f3); G_ = np.maximum(G_, (1.2+.2*drob)*fol*np.clip((R-4)/5, 0, 1))
    G_ *= gladkie*np.clip((KL+3.)/-1.2+1, 0, 1); liscie = prof((np.abs(x)*.9+z*.35)/1.5+.2*drob)*.7; F = np.maximum(S0-G_, KL-liscie)
    g = np.pad(np.minimum(F, (x+.0)*1.), 1, constant_values=-3.); g = nd.gaussian_filter(g.astype('f4'), .35); v, t, *_ = measure.marching_cubes(g, 0.); v = (v-1)*H+O0; m = trimesh.Trimesh(v, t, process=False); L = m.split(only_watertight=False); m = max(L, key=lambda q: len(q.faces)); v, t = np.asarray(m.vertices), np.asarray(m.faces); t = t if m.volume > 0 else t[:, ::-1]; v = M.wygladz(v, t, 1, .3); print('siatka', len(t), flush=True)
    np.savez_compressed(SCRATCH/'mm/mozdzek_pole.npz', F=F.astype('f4'), S0=S0, O0=O0, H=H, KON=KON)
    v[:, 0] = np.where(v[:, 0] < X0+.5, X0, v[:, 0]); srod = (v[t].max(1)[:, 0] < X0+.01); tc = t; t = t[~srod]; n = M.normalne(v, t); c = v[t].mean(1); kto = podzial(c); konar = TK.query(c)[0] < .75; kto = np.where(konar, 30, kto)
    kto = M._wygladz_podzial(v, t, kto) if hasattr(M, '_wygladz_podzial') else kto; ile = int(sys.argv[1]) if len(sys.argv) > 1 else 52000; a, b, c_, gg = M.uprosc(v, t, ile, n, waga=.35, grupa=kto); ao = MP.zaciemnienie({'x': dict(v=a, t=b, n=c_)}, sila=1.1, zasieg=7.)['x']; W = {}
    for i, nz in [*enumerate(PLACIKI_R), *((10+j, q) for j, q in enumerate(PLACIKI_P)), (30, 'pole-konarow')]:
        tt = b[gg == i]
        if len(tt) < 6: print('PUSTE', nz); continue
        u, inv = np.unique(tt, return_inverse=True); W[nz] = (a[u], inv.reshape(-1, 3), c_[u], ao[u]); print(nz, len(tt), a[u].min(0).round(), a[u].max(0).round())
    # lżejsza, zamknięta połowa do wspólnej podstawy i do cięcia pośrodkowego: ścianka na płaszczyźnie pośrodkowej jest osobną grupą
    nc = M.normalne(v, tc); la, lb, lc, lg = M.uprosc(v, tc, 13000, nc, waga=.35, grupa=(v[tc].max(1)[:, 0] < X0+.01).astype(int)); W['_lekki'] = (la, lb, lc, MP.zaciemnienie({'x': dict(v=la, t=lb, n=lc)}, sila=1.1, zasieg=7.)['x'])
    np.savez_compressed(D/'bryly/mozdzek.npz', **{f'{k}|{q}': np.asarray(w_, 'f4' if q != 't' else 'u4') for k, L in W.items() for q, w_ in zip('vtna', L)})
