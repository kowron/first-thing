# Warstwy tonów z gory.py -> ścieżki SVG (łamane, bez zaokrągleń: fasety jak cięte pędzlem)
from pioro import *
from scipy import ndimage
from skimage import measure
Q = np.load('czesci/gory.npz'); T, Z, HH, gx = Q['T'], Q['Z'], Q['HH'], Q['gx']; ST = gx[1]-gx[0]
Y0 = 206                                   # niżej i tak zasłania las
maska = ~np.isnan(T); T = np.nan_to_num(T, nan=0)
def wygladz(T):                            # łączymy drobiazg w plamy, zostawiając ostre krawędzie grani
    return ndimage.median_filter(T, (3, 3))
S = wygladz(T); PR = [.10, .36, .60, .80]
def region(m, amin, tol):
    m = m & maska; lab, n = ndimage.label(m); ar = ndimage.sum(m, lab, range(1, n+1)); m = np.isin(lab, 1+np.flatnonzero(ar*ST > amin))
    inv = maska & ~m; lab, n = ndimage.label(inv); ar = ndimage.sum(inv, lab, range(1, n+1)); m = m | np.isin(lab, 1+np.flatnonzero(ar*ST <= amin))
    f = ndimage.gaussian_filter(np.pad(m, 1).astype(float), .55); G = []
    for c in measure.find_contours(f, .5):
        if len(c) < 5: continue
        P = [(gx[0]+(x-1)*ST, y-1) for y, x in c]; G.append(P)
    ring = [Polygon(p).buffer(0) for p in G if len(p) > 3]; ring.sort(key=lambda g: -g.area); out = []
    return ring, G
def sciezka(m, amin=60, tol=1.15, d=0):
    _, G = region(m, amin, tol); o = []; cur = (0, 0); nv = 0
    for P in G:
        L = LineString(P); far = abs(L.centroid.x) > 800; q = list(L.simplify(tol*(1.7 if far else 1)).coords)
        if far and Polygon(P).area < 420: continue
        q = [(round(x, d), round(max(y, Y0), d)) for x, y in q]
        # obetnij to, co całe pod dolną linią
        if max(y for _, y in q) <= Y0+3: continue
        z = [q[0]]
        for p in q[1:]:
            if p != z[-1]: z.append(p)
        if z[0] == z[-1]: z.pop()
        # punkty współliniowe na dolnej linii
        w = [p for k, p in enumerate(z) if not (p[1] == Y0 and z[k-1][1] == Y0 and z[(k+1) % len(z)][1] == Y0)]
        if len(w) < 3 or Polygon(w).area < amin*.6: continue
        t = 'M'+join([num(w[0][0], d), num(-w[0][1], d)]); l = w[0]; f = True
        for p in w[1:]:
            a = join([num(p[0]-l[0], d), num(-(p[1]-l[1]), d)]); t += ('l' if f else ('' if a[0] == '-' else ' '))+a; f = False; l = p
        o.append(t+'z'); nv += len(w)
    return ''.join(o), nv
R = {}
R['cala'] = sciezka(maska, 400, .9)
R['cien'] = sciezka(S < PR[1], 150, 1.35)
R['gleb'] = sciezka(S < PR[0], 170, 1.35)
R['jasn'] = sciezka(S > PR[2], 150, 1.35)
R['blask'] = sciezka(S > PR[3], 180, 1.35)
if __name__ == '__main__':
    import pickle; pickle.dump(R, open('czesci/gory.pkl', 'wb'))
    print({k: (len(v[0]), v[1]) for k, v in R.items()}, sum(len(v[0]) for v in R.values()))
