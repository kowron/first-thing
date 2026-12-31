"""Podstawa czaszki z prawdziwymi otworami (t. V, s. 163–165, 244–246, 222; t. IV, s. 456): kości postaci złożone w jedną bryłę, sklepienie odpiłowane, szpary po rozłączonych kościach zamknięte, a kanały przeprowadzone wzdłuż nerwów, które przez nie idą. Wynik: bryly/obw_czaszka.npz.
Kształt kości – z modelu postaci; położenie otworów – z przebiegu nerwów w atlasie; szerokość otworów – z wiedzy ogólnej."""
import sys, json; from pathlib import Path
D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
import numpy as np, trimesh, fast_simplification as fs, cialo as C
from scipy import ndimage as nd; from skimage import measure
from _bryly_wspolne import cien, zapisz_tk
H = .5; A0 = np.array([-68., -182., 1470.]); N = np.array([272, 408, 168]); CIECIE = 1551.
KOSCI = [('kosc-klinowa', 'S'), ('kosc-skroniowa', 'L'), ('kosc-skroniowa', 'P'), ('kosc-potyliczna', 'S'), ('kosc-czolowa', 'S'), ('kosc-sitowa', 'S'), ('kosc-ciemieniowa', 'L'), ('kosc-ciemieniowa', 'P')]
def wypelnij(v, t):
    """wnętrze zamkniętej siatki na kratce: przecięcia pionowych prostych z trójkątami, parami"""
    p = (v-A0)/H; W = np.zeros(N, bool); prz = {}
    for a, b, c in p[t]:
        x0, y0 = np.ceil(np.minimum(np.minimum(a, b), c)[:2]-1e-9).astype(int); x1, y1 = np.floor(np.maximum(np.maximum(a, b), c)[:2]).astype(int); d = (b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d) < 1e-9 or x1 < x0 or y1 < y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1+1)+1e-4, np.arange(y0, y1+1)+1.7e-4, indexing='ij'); u = ((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d; w = ((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d; m = (u >= 0) & (w >= 0) & (u+w <= 1)
        for x, y, z in zip(X[m], Y[m], (a[2]+u*(b[2]-a[2])+w*(c[2]-a[2]))[m]): prz.setdefault((int(x), int(y)), []).append(z)
    for (x, y), L in prz.items():
        if not (0 <= x < N[0] and 0 <= y < N[1]): continue
        L.sort()
        for i in range(0, len(L)-1, 2): W[x, y, max(0, int(np.ceil(L[i]))):max(0, min(N[2], int(np.floor(L[i+1]))+1))] = True
    return W
def domknij(W, r, m=None):
    """zamyka szpary węższe niż 2r mm; m – tylko w tym pudełku (x0, x1, y0, y1, z0, z1; x – odległość od środka)"""
    d = nd.distance_transform_edt(~W, sampling=H) <= r; z = nd.distance_transform_edt(np.pad(d, 1, mode='edge'), sampling=H)[1:-1, 1:-1, 1:-1] > r
    if m is not None: z &= PUDLO(*m)
    return W | z
G = [A0[i]+H*np.arange(N[i]) for i in range(3)]
def PUDLO(x0, x1, y0, y1, z0, z1): x = np.abs(G[0]+.7); return ((x >= x0) & (x <= x1))[:, None, None] & ((G[1] >= y0) & (G[1] <= y1))[None, :, None] & ((G[2] >= z0) & (G[2] <= z1))[None, None, :]
def kanal(P, r):
    """przestrzeń wokół łamanej P, promień r mm (liczba albo ciąg); po obu stronach głowy"""
    W = np.zeros(N, bool)
    for zn in (1, -1):
        Q = np.array(P, float); Q[:, 0] = Q[:, 0] if zn > 0 else -1.4-Q[:, 0]; rr = np.broadcast_to(np.asarray(r, float), (len(Q),))
        for i in range(len(Q)-1):
            a, b = Q[i], Q[i+1]; R = max(rr[i], rr[i+1]); lo = np.maximum(0, np.floor((np.minimum(a, b)-R-A0)/H).astype(int)); hi = np.minimum(N, np.ceil((np.maximum(a, b)+R-A0)/H).astype(int)+1); X = np.stack(np.meshgrid(*[G[k][lo[k]:hi[k]] for k in range(3)], indexing='ij'), -1); ab = b-a; u = np.clip(((X-a)@ab)/max(ab@ab, 1e-9), 0, 1); d = np.linalg.norm(X-a-u[..., None]*ab, axis=-1); W[lo[0]:hi[0], lo[1]:hi[1], lo[2]:hi[2]] |= d <= rr[i]+u*(rr[i+1]-rr[i])
    return W
# przebieg nerwów przez podstawę czaszki – te same punkty prowadzą nerwy w okolicach (dane/nerwy/_obwod.py: DROGI)
from _obwod import DROGI, SKALISTA_DOLNA
def os_(id, okolica):
    for q in json.loads((D/f'gotowe/{okolica}.json').read_text())['struktury']:
        if q['id'] == id: return np.array(q['krzywe'][0]['os'], float)
if __name__ == '__main__':
    pl = Path(sys.argv[1])/'czaszka_surowa.npy'
    if pl.exists(): W = np.unpackbits(np.load(pl))[:np.prod(N)].reshape(N).astype(bool)
    else:
        W = np.zeros(N, bool)
        for i, s in KOSCI: v, t, _, _ = C._jedna(i, s); W |= wypelnij(np.asarray(v, float), np.asarray(t))
        np.save(pl, np.packbits(W))
    W = domknij(W, 1.); W = domknij(W, 2.2, (14, 60, -30, 25, 1476, 1530))        # szpary w szwach; w dole tylnym szersze
    # ściana między dołem ż. szyjnej a kanałem n. twarzowego: w modelu kości jej brakuje
    W |= kanal([(33.8, -79, 1504), (34.2, -79.6, 1497), (34.6, -79.8, 1489.5)], 3.9) | kanal([(40, -76.5, 1501), (40, -77, 1491)], 4.6); W = domknij(W, 1.2, (28, 48, -95, -62, 1486, 1506))
    K = kanal([(12, -115.5, 1531.6), (14.6, -120, 1529.2), (17, -124, 1527.2)], (2.7, 2.5, 2.7))                               # kanał wzrokowy
    K |= kanal([(15.6, -112, 1524.5), (18.5, -119, 1525.4), (21, -124, 1526)], 2.6) | kanal([(17, -113, 1529), (20.5, -119.5, 1528.8), (26, -125.5, 1530.2)], (2.4, 2.4, 1.5))                               # szczelina oczodołowa górna: szersza przyśrodkowo i niżej
    K |= kanal([(18.6, -106, 1519.2), (17.2, -114.5, 1519.4), (17.2, -121, 1519)], (2.6, 1.9, 2.1)) | kanal([(23.4, -99.5, 1511), (24.4, -101.2, 1506), (26.5, -103, 1501)], (3.4, 3.1, 3.3)) | kanal([(29.6, -96.2, 1511), (29.4, -96.6, 1503), (29.4, -97.4, 1495)], 1.25)                               # okrągły, owalny, kolcowy
    K |= kanal([(12.2, -78.2, 1506.6), (17, -80.6, 1508.3), (21.6, -84, 1510.2)], (3.1, 2.7, 2.2)) | kanal([(21.6, -84, 1510.2), *DROGI['nerw-twarzowy'][5:-3]], 1.05) | kanal(DROGI['nerw-twarzowy'][-6:-3], (1.2, 1.9, 2.6))                               # przewód słuchowy wewnętrzny, kanał n. twarzowego, otwór rylcowo-sutkowy
    K |= kanal([(19, -77.5, 1501.5), (24.5, -80.5, 1497), (27.5, -83.5, 1489)], 2.7) | kanal([(23, -74.6, 1500.5), (28, -77.6, 1496.5), (30, -82, 1488)], (3.2, 4., 4.4))                               # otwór szyjny: część przyśrodkowa węższa, boczna szersza
    K |= kanal(DROGI['nerw-podjezykowy'][:4], (2.3, 1.8, 1.8, 2.4)) | kanal([(13.4, -95.5, 1512), (12.4, -96.5, 1504), (12.2, -97, 1497)], 2.6)                               # kanał n. podjęzykowego, otwór poszarpany
    for id, ok, r in (('nerw-wzrokowy', 'oczodol', 2.2), ('nerw-okoruchowy', 'oczodol', 1.4), ('nerw-bloczkowy', 'oczodol', .9), ('nerw-odwodzacy', 'oczodol', 1.1), ('nerw-oczny', 'oczodol', 1.6), ('nerw-szczekowy', 'twarz_gleboka', 1.8), ('nerw-zuchwowy', 'twarz_gleboka', 2.3)): p = os_(id, ok); K |= kanal(p[::2], r+.25)
    for id in ('nerw-jezykowo-gardlowy', 'nerw-bledny', 'nerw-dodatkowy'): K |= kanal(DROGI[id], 1.35)
    K |= kanal(SKALISTA_DOLNA, 1.7)
    for x in (1.6, 3.4): K |= kanal([(x, y, 1534) for y in (-142,)]+[(x, -142, 1524)], .01)
    for j, y in enumerate(np.arange(-158, -134, 2.6)):                          # blaszka sitowa: dwa rzędy drobnych otworów po każdej stronie grzebienia koguciego
        for x in (2.1, 4.): K |= kanal([(x, y+(1.3 if x > 3 else 0), 1536), (x, y+(1.3 if x > 3 else 0), 1522)], .62)
    W &= ~K; W[:, :, int((CIECIE-A0[2])/H):] = False
    l, n = nd.label(W); ile = np.bincount(l.ravel()); ile[0] = 0; W = np.isin(l, np.flatnonzero(ile > 4000)); print('kawałków', n, [int(x) for x in np.sort(ile)[::-1][:5]])
    F = nd.gaussian_filter(W.astype('f4'), .85); F[:, :, int((CIECIE-A0[2])/H):] = 0; v, t, _, _ = measure.marching_cubes(F, .46); v = v*H+A0; t = t[:, ::-1] if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0 else t
    m = trimesh.Trimesh(v, t, process=False); cz = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(t)); ile = np.bincount(cz); t = t[np.isin(cz, np.flatnonzero(ile > 1500))]; print('przed uproszczeniem', len(t))
    v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=int(sys.argv[2]) if len(sys.argv) > 2 else 62000, agg=7); v = v.astype(float); uz, ix = np.unique(t, return_inverse=True); v, t = v[uz], ix.reshape(-1, 3)
    g = [nd.map_coordinates(nd.gaussian_filter(F, .8, order=[int(k == i) for k in range(3)]), ((v-A0)/H).T, order=1, mode='nearest') for i in range(3)]; n = -np.stack(g, 1); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    pila = (v[:, 2] > CIECIE-1.2) & (n[:, 2] > .55); n[pila] = (0, 0, 1); w = np.where(pila, 1., 0.); a = np.clip(cien(v, n, [(v, t)], zasieg=26., ile=72, moc=1., od=.5)*1.12, .10, 1)
    zapisz_tk('obw_czaszka', {'podstawa': dict(v=v, t=t, n=n, a=a, w=w)}, krok=.02)
