"""środki przekrojów aorty z siatek bazy (płaszczyzny prostopadłe do przybliżonej osi)"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
import trimesh
def przekroje(M, os_, n_it=3, rmax=22):
    P = rowno(krzywa(os_, 2.), 6.)
    for it in range(n_it):
        T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; Q, R = P.copy(), np.full(len(P), np.nan)
        for i in range(len(P)):
            naj = None
            for m in M:
                s = m.section(plane_origin=P[i], plane_normal=T[i])
                if s is None: continue
                for e in s.discrete:
                    e = np.array(e); 
                    if len(e) < 5 or np.linalg.norm(e[0]-e[-1]) > 1: continue
                    a = np.cross(e[:-1]-P[i], e[1:]-P[i])@T[i]/2; A = abs(a.sum()); c = ((e[:-1]+e[1:]+P[i])/3*(a[:, None])).sum(0)/a.sum()
                    if np.linalg.norm(c-P[i]) < 16 and (naj is None or A > naj[0]): naj = (A, c)
            if naj: Q[i] = naj[1]; R[i] = np.sqrt(naj[0]/np.pi)
        P = Q; P[1:-1] = P[1:-1]*.6+(P[:-2]+P[2:])*.2
    return P, R
if __name__ == '__main__':
    M = [trimesh.Trimesh(*siatka(f), process=False) for f in ('FJ3413', 'FJ3411', 'FJ3427')]
    P, R = przekroje(M, [(17, -121, 1236), (13, -122, 1255), (7, -123, 1272), (4, -122, 1285), (10, -108, 1301), (18, -90, 1303), (24, -72, 1298), (24, -63, 1284), (20, -64, 1255), (19, -65, 1230), (16, -74, 1192), (13, -86, 1148), (12, -92, 1130), (10, -100, 1100)])
    for p, r in zip(P, R): print(p.round(1), None if np.isnan(r) else round(r, 1))
