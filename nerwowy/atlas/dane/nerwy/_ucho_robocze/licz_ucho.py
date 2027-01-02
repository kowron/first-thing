"""Ucho od zewnątrz: skóra małżowiny i okolicy skroniowej (nazwane części), tkanka podskórna, chrząstka, przewód słuchowy, kość skroniowa → ../bryly/malzowina.npz. Uruchamiać z katalogu dane/nerwy/_ucho_robocze (ok. 3 min)."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *; import malzowina as Z
from scipy.spatial import cKDTree
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); S = Siec((Z.GX[0], Z.GX[-1]+1e-6), (Z.GY[0], Z.GY[-1]+1e-6), (Z.GZ[0], Z.GZ[-1]+1e-6), Z.K); f = ROB/'pole.npz'
if '--od-nowa' in sys.argv or not f.exists(): W = Z.pole(); np.savez(f, **{k: w.astype('f4') for k, w in W.items()})
W = np.load(f); d, F, ob, hx, blat = (W[k].astype('f4') for k in ('d', 'F', 'ob', 'hx', 'blat')); ks = d.shape; S.ks = ks; S.o = [Z.GX, Z.GY, Z.GZ]
P = S.punkty(); B = Z.do_ciala(P); obrot = lambda q: np.asarray(q)@Z.OSIE*1.
# wycinek: zaokrąglony wielokąt widziany z boku
SR, PA, PB = (-83.5, 1505.5), 36., 45.; pr = ((np.abs((B[:, 1]-SR[0])/PA)**2.7+np.abs((B[:, 2]-SR[1])/PB)**2.7)**(1/2.7)-1).reshape(ks)*36
wn = nd.distance_transform_edt(d < 0)*Z.K; wn = np.where(d < 0, np.minimum(wn, np.where(d > -1.2, -d, wn)), -np.abs(d)); wn = nd.gaussian_filter(wn.astype('f4'), .8)          # głębokość pod skórą
rng = np.random.default_rng(2); szum = lambda mm: (lambda q: q/q.std())(nd.zoom(nd.gaussian_filter(rng.normal(size=tuple(n//3+2 for n in ks)), mm/Z.K/3), 3, order=1)[:ks[0], :ks[1], :ks[2]]).astype('f4')
xb = B[:, 0].reshape(ks); GR = 1.55
k = Z.kanal(); dr, i = cKDTree(k[:, :3]).query(P, workers=-1); dk = (dr-k[i, 3]).reshape(ks); skora = smax(smax(d, wn-GR, .3), pr, .25); skora = smax(skora, np.where(dk < 5, 55.5-xb, -9), .2); v, t, n = S.siatka(skora, ile=64000); print('skóra', len(t))
# tkanka podskórna: zraziki na spodzie i na brzegu cięcia
gl = 6.2+.75*szum(1.3)+.5*szum(3.); gl = np.where((dk < 7) & (xb < 62), np.minimum(gl, 1.9), gl); tl = smax(smax(GR-.02-wn, wn-gl, .5), pr+.12+.28*np.abs(szum(1.1)), .3); tl = smax(tl, np.where(dk < 8, 57.6-xb, -9), .3); tv, tt, tn = S.siatka(tl, ile=22000); print('tłuszcz', len(tt))
# chrząstka: szkielet małżowiny (bez płatka) i rynienka przewodu – otwarta ku górze i tyłowi, z dwoma wcięciami
Y = P[:, 1].reshape(ks); X = P[:, 0].reshape(ks); w_ = B-Z.do_ciala(k[i, :3]); kat = np.degrees(np.arctan2(w_[:, 2], -w_[:, 1])).reshape(ks)                                        # 0 – ku przodowi, 90 – w górę
ch = blat+.95; ch = smax(ch, -13.2-.12*(X-4)-Y, 1.); ch = smax(ch, 1.05-dk, .5); xk = B[:, 0].reshape(ks); otw = np.minimum(np.abs((kat-(-75)+180) % 360-180)-118, 40)*k[i, 3].reshape(ks)*.0174
rynna = smax(smax(np.abs(dk-1.75)-.62, otw, .5), smax(xk-63.5, 53.6-xk, .3), .4); wc = [(60.2, .55), (57.2, .5)]
for x0, s0 in wc: rynna = smax(rynna, smax(s0-np.abs(xk-x0+.10*(B[:, 2].reshape(ks)-1497)), -8+np.abs(kat+20)*.12, .3)*1., .25)
ch = smin(ch, rynna, .9); cv, ct, cn = S.siatka(nd.gaussian_filter(ch.astype('f4'), .7), ile=30000); print('chrząstka', len(ct))
# światło przewodu od muszli do modelu
U = wczytaj_bryly('ucho', pelne=True)
def g(q): return {k: np.asarray(U[q][k], float) if k != 't' else np.asarray(U[q][k]) for k in 'vtn'}
# ——— do układu ciała ———
kier = lambda q: (lambda m: m/np.linalg.norm(m, axis=1)[:, None])((q/[Z.WASKO, 1, 1])@Z.OSIE)
np.savez(ROB/'pole2.npz', skora=skora.astype('f4'), tl=tl.astype('f4'), ch=ch.astype('f4'), wn=wn.astype('f4'), dk=dk.astype('f4'), pr=pr.astype('f4'))
v, n0, vl = Z.do_ciala(v), kier(n), v; tv, tn = Z.do_ciala(tv), kier(tn); cv, cn, cl = Z.do_ciala(cv), kier(cn), cv
kv = obj('FJ3281'); a = cien(v, n0, [(v, t)], 10, 64, 1.05); at = cien(tv, tn, [(tv, tt), (v, t)], 5, 32, .8); ac = cien(cv, cn, [(cv, ct)], 9, 48, 1.)
# ——— nazwane części skóry małżowiny ———
odl = lambda L: cKDTree(np.asarray(L)[:, :3]).query(vl, workers=-1)[0]; O_ = Z.OBRABEK; tyl = n[:, 2]; na = S.nad(np.broadcast_to(ob[..., None], ks), vl)
wt = lambda L: np.array(L, float)
czol = Z.gladka([(11.6, 31.0, 2.3), (17, 28.4, 2.2), (20.6, 23, 1.7), (21.9, 16, 1.5), (21.7, 9, 1.5), (20.2, 1.8, 1.7), (17.6, -5.2, 2.2), (15.0, -10.6, 2.7)])
sk = Z.gladka([(-6.8, 2.6, .8), (-5.4, .8, 2.3), (-3.7, -1.4, 3.5), (-3.0, -3.7, 3.7), (-3.7, -6.0, 2.9), (-4.9, -8.4, 1.6)]); pk = Z.gladka([(3.4, -13, 1.2), (5.0, -12.1, 2.6), (7.4, -11.5, 3.2), (10.2, -10.8, 3.2)])
dno = wt([(10.6, 9.6, -7.6), (7, 11.4, -7.9), (3, 12.2, -7.4), (-.4, 12.4, -6.0), (4.6, 8.0, -7.6), (9.4, 5.4, -7.6), (11.6, 2, -7.9), (.6, 9.4, -5.6), (9.4, -2.6, -9.0), (5.2, -3.6, -10.2), (1.4, -3.4, -11.4), (7.2, -6.6, -8.6), (3.2, -7.6, -9.0), (-.6, -6.6, -9.6), (10.6, -5.6, -7.0), (-1, 1.6, -11.0), (3.6, -1, -10.6), (12.6, 7, -6), (13, 0, -6), (12, -4, -5)])
troj = wt([(9.4, 21.6, 1.6), (6.4, 22.8, .7), (3.2, 23.6, -.1), (.2, 23.4, -.5), (6.8, 26.2, 1.0), (3.4, 27.0, .3), (9.2, 25.6, 2.0), (-1.4, 21.6, -.4), (7.6, 29.4, 1.7)])
pl = wt([(12, -17.6, 3.2), (8.4, -18.4, 3.5), (4.4, -19, 3.4), (.4, -19.6, 3.0), (9.6, -23, 3.0), (5, -24.4, 3.0), (.8, -24.4, 2.7), (-2.6, -23, 2.0), (-2.6, -19, 2), (5, -26, 1)]); plt_ = np.r_[pl, pl-[0, 0, 4]]
# krzywe i miejsca z promieniem: część należy do tej, do której jest najbliżej po odjęciu promienia
gz = n0@np.array([1., 0, 0]); tylna = np.where(tyl < -.05, (-.05-tyl)*7, tyl*-7-.35)+np.where(na < -1, 0, 0)
pola = {'malzowina-obrabek': 3.3-odl(np.r_[O_[20:-14, :3], O_[20:-14, :3]-[0, 0, 2.2]]), 'malzowina-odnoga-obrabka': 2.4-odl(O_[3:19]), 'malzowina-grobelka': 2.5-odl(np.r_[Z.TRZON[4:], Z.ODN_G, Z.ODN_D[:-4]]), 'malzowina-dol-trojkatny': 2.9-odl(troj), 'malzowina-czolenko': 1.7-odl(czol), 'malzowina-muszla': 3.6-odl(dno), 'malzowina-skrawek': 2.9-odl(np.r_[sk, sk-[1.8, 0, 1.2]]), 'malzowina-przeciwskrawek': 2.5-odl(pk), 'malzowina-platek': 3.4-odl(plt_), 'przewod-chrzestny-skora': 4.6-odl(k[14:])}
nad = np.where((n[:, 2] < -.12) | (na > .4), 9., 0)
for q in pola:
    if q not in ('malzowina-platek', 'malzowina-obrabek', 'przewod-chrzestny-skora'): pola[q] = pola[q]-nad
pola['malzowina-obrabek'] = pola['malzowina-obrabek']-np.where(tyl < -.45, 9, 0); pola['malzowina-tyl'] = np.where(tyl < .1, -1.2-tyl*3, -9.); wn_ = S.nad(wn, vl); Fz = nd.map_coordinates(F, ((vl[:, :2]-S.p0[:2])/Z.K).T, order=1); pod = (Fz-vl[:, 2] > 2.2) & (tyl > -.05) & (S.nad(dk, vl) > 1.2) & (vl[:, 0] > 6); pola['malzowina-tyl'] = np.where(pod, -9, pola['malzowina-tyl']); pola['skora-skroniowa'] = np.maximum(np.clip(na, -3, 3)*2.-1., np.where((wn_ > .9) | pod, 9., -9.))
from scipy.sparse import coo_matrix
kr_ = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); G_ = coo_matrix((np.ones(len(kr_)*2), (np.r_[kr_[:, 0], kr_[:, 1]], np.r_[kr_[:, 1], kr_[:, 0]])), shape=(len(v),)*2).tocsr(); G_.data[:] = 1; st_ = np.maximum(np.asarray(G_.sum(1)).ravel(), 1)
for q in pola:
    for _ in range(4): pola[q] = .4*pola[q]+.6*(G_@pola[q])/st_              # granice bez ząbków
E_ = dict(a=a, w=np.clip(.12+.32*np.clip(1-np.abs(S.nad(wn, vl-n*2.2)-1.2)/1.5, 0, 1)+.30*np.exp(-odl(np.r_[pl[:, :3], O_[20:, :3]])/4)+.10*rng.normal(size=1)*0, 0, 1))
C = czesci(v, t, n0, pola, **E_); [print(q, len(w['t'])) for q, w in C.items()]
cc = czesci(cv, ct, cn, {'malzowina-chrzastka': S.nad(dk, cl)+(cv[:, 0]-62.5)*1.5-1.2, 'przewod-chrzastka': -S.nad(dk, cl)-(cv[:, 0]-62.5)*1.5+1.2}, a=ac, w=np.clip(1.15-ac, 0, 1)*.8)
wyn = {**C, 'podskorna-skroniowa': dict(v=tv, t=tt, n=tn, a=at, w=np.clip((.75-at)*.8, 0, .6)), **cc}; zapisz_tk('malzowina', wyn)
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KOL = ['#D8A890', '#C98', '#E0B49A', '#B98', '#CDA38A', '#C08A74', '#E2BBA2', '#D59F84', '#E5B7A0', '#A97C68', '#D3A58D', '#DDB299']; KOL = [q if len(q) == 7 else '#'+''.join(c*2 for c in q[1:]) for q in KOL]
    L = [(w['v'], w['t'], KOL[i % 12]) for i, w in enumerate(C.values())]; ren(ROB/'c0.png', L+[(tv, tt, '#E6C77E')], 92, 2, (78, -82, 1506), 96, ao=10); ren(ROB/'c1.png', L+[(tv, tt, '#E6C77E')], 140, 12, (74, -82, 1506), 96, ao=10); ren(ROB/'c2.png', [(cv, ct, '#DCD6CF')], 92, 2, (78, -82, 1506), 96, ao=10); ren(ROB/'c3.png', L+[(tv, tt, '#E6C77E')], 260, 5, (70, -82, 1506), 96, ao=10)
