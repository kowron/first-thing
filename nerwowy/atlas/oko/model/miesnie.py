"""Mięśnie oczodołu jako przekroje wzdłuż osi, zmierzone na siatkach BodyParts3D: [punkt osi, kierunek szerokości, połowa szerokości, połowa grubości]. Ścięgna mięśni prostych są cofnięte na odległości z rejestru (5,5 · 6,5 · 7 · 7,7 mm od rogówki)."""
from wspolne import *
from scipy.interpolate import splprep, splev
RABEK = .515                                                          # kąt brzegu rogówki od przedniego bieguna (jak w oko/src/oko.js)
M = {  # mięsień: siatka, punkty prowadzące (układ ciała), koniec na gałce w mm od rogówki
 'miesien-prosty-przysrodkowy': ('FJ1308', [(15, -121, 1527), (13, -140, 1523), (17, -160, 1518)], 5.5),
 'miesien-prosty-dolny': ('FJ1295', [(15, -120, 1526), (22, -138, 1512), (28.5, -159, 1505)], 6.5),
 'miesien-prosty-boczny': ('FJ1304', [(18, -120, 1527), (32, -135, 1522), (42, -157, 1518)], 7.),
 'miesien-prosty-gorny': ('FJ1323', [(14, -122, 1530), (22, -140, 1532), (29, -160, 1530)], 7.7),
 'miesien-dzwigacz-powieki-gornej': ('FJ1306', [(14, -120, 1531), (22, -140, 1535), (30, -158, 1534), (31, -165, 1524)], None),
 'miesien-skosny-gorny': ('FJ1322', [(13, -122, 1530), (12, -145, 1532), (13.5, -164, 1534), (24, -158, 1533), (36, -147, 1526)], None),
 'miesien-skosny-dolny': ('FJ1294', [(14, -164, 1505), (28, -157, 1503.5), (40, -144, 1512), (40.5, -141, 1518)], None)}
def gladko(P, n, s=0.): t, _ = splprep(np.array(P).T, s=s, k=min(3, len(P)-1)); return np.array(splev(np.linspace(0, 1, n), t)).T
def zmierz(id, n=30):
    f, prow, mm = M[id]; m = siatka(f); q = trimesh.sample.sample_surface_even(m, 9000, seed=1)[0]; L = gladko(uklad(prow), 200)
    for r in range(4):
        d = np.linalg.norm(q[:, None]-L[None], axis=2); i = d.argmin(1); b = np.clip((i/200*n).astype(int), 0, n-1); W = [q[b == k].mean(0) for k in range(n) if (b == k).sum() > 12]
        e0, e1 = q[i <= i.min()+4].mean(0), q[i >= i.max()-4].mean(0); L = gladko(np.vstack([e0, W[1:-1], e1]), 200, s=n*.05)
    T = np.gradient(L, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; R = []; ost = None
    for k in np.linspace(0, 199, n).astype(int):
        w = q[np.abs((q-L[k]) @ T[k]) < 1.1]; w = w[np.linalg.norm(w-L[k], axis=1) < 16]-L[k]; w -= np.outer(w @ T[k], T[k])
        if len(w) < 8: continue
        ev, E = np.linalg.eigh(w.T @ w); u = E[:, 2]; u = u if ost is None or u @ ost > 0 else -u; ost = u; v = np.cross(T[k], u); a, c = w @ u, w @ v; sr = (np.percentile(a, 98)+np.percentile(a, 2))/2*u+(np.percentile(c, 98)+np.percentile(c, 2))/2*v; R.append([*(L[k]+sr), *u, (np.percentile(a, 98)-np.percentile(a, 2))/2, (np.percentile(c, 98)-np.percentile(c, 2))/2])
    return np.array(R)
if __name__ == '__main__':
    for i in M:
        R = zmierz(i); d = np.linalg.norm(R[:, :3], axis=1); a = np.degrees(np.arccos(R[:, 2]/d)); print(i, len(R)); print('  od środka gałki', d.round(1).tolist()); print('  kąt od przodu', a.round().astype(int).tolist()); print('  szer', (2*R[:, 6]).round(1).tolist()); print('  grub', (2*R[:, 7]).round(1).tolist())
