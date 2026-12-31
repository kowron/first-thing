#!/usr/bin/env python3
"""Podkłady Mapy skóry z siatki skóry naszej postaci (BodyParts3D, CC BY 4.0): ciało z przodu i z tyłu, głowa z boku i z tyłu, ręka, stopa – w naturalnej barwie skóry, w miękkim świetle.
  python3 malarz/z_modelu.py cialo-przod …    (bez nazw – spis)
Zapisuje podklady/<id>.webp i plytki/wolumen/<id>.js z granicami obrazu i sylwetką (do przycinania pól)."""
import io, json, re, sys, time
from pathlib import Path
import numpy as np
from numba import njit
from scipy import ndimage as nd
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU.parent/'narzedzia'), str(TU/'malarz')]
import cialo, malarz
from malarz import gauss, mieszaj, rgb

# id: (skąd patrzymy: azymut 0 – od przodu, 90 – od lewej strony ciała, 180 – od tyłu; wysokość; obrót obrazu; okno w mm: środek i wymiary; jednostek na mm; co zostaje)
MAT = {'skora': ('#A8705A', '#DBA88C', '#F6DAC4', .10, 1.), 'kosc': ('#9C7F62', '#DCC8A6', '#F7ECD6', .05, 1.6), 'zeby': ('#A58E70', '#E6DAC0', '#FFFBF0', .32, .4), 'sluz': ('#8E3F3A', '#CE8076', '#EDB5A8', .26, 1.8), 'jezyk': ('#8A433E', '#C67A70', '#E5A99C', .16, 3.2), 'miesien': ('#6E2A24', '#B4564A', '#DB9282', .12, 2.4), 'opona': ('#937463', '#D8BFAE', '#F3E3D6', .20, 1.4), 'sciegno': ('#A08E78', '#DDD2BE', '#F8F2E6', .18, 1.), 'chrzastka': ('#8A9A9A', '#CDD8D4', '#EFF5F1', .2, .8)}
SK = [('skora', 'S', 'skora'), ('skora-krocze', 'S', 'skora')]; GLOWA = SK[:1]+[('malzowina-uszna', 'S', 'skora')]
LP = lambda m, *i: [(x, s, m) for x in i for s in 'LP']
WIDOKI = {
    'malzowina': dict(bryly=GLOWA, az=78, sr=(75, -86, 1508), okno=(78, 84), sk=2.6, zanik=9, tnij=lambda v: v[:, 0] > 20), 'jezyk-gora': dict(bryly=[('p-jezyk', 'S', 'jezyk'), ('o-naglosnia', 'S', 'sluz'), ('p-mieszki-jezykowe', 'S', 'jezyk')]+LP('sluz', 'p-migdalek-podniebienny', 'p-luk-jezykowo-podniebienny'), az=0, el=62, sr=(0, -136, 1452), okno=(62, 74), sk=2.8, zanik=0),
    'podniebienie': dict(bryly=[('p-podniebienie-twarde', 'S', 'sluz'), ('p-podniebienie-miekkie', 'S', 'sluz'), ('p-faldy-podniebienne', 'S', 'sluz')]+LP('zeby', 'zeby-gorne')+LP('sluz', 'p-migdalek-podniebienny', 'p-luk-jezykowo-podniebienny', 'p-luk-gardlowo-podniebienny'), az=0, el=-78, sr=(0, -142, 1470), okno=(72, 92), sk=2.4, zanik=0),
    'podstawa-czaszki': dict(dziury=0, obrot=180, bryly=[(x, 'S', 'opona') for x in ('kosc-czolowa', 'kosc-potyliczna', 'kosc-klinowa', 'kosc-sitowa')]+LP('opona', 'kosc-skroniowa', 'kosc-ciemieniowa'), az=0, el=89.5, sr=(0, -78, 1530), okno=(158, 208), sk=1.15, zanik=0, tnij=lambda v: v[:, 2] < 1556), 'przepona-dol': dict(bryly=[('przepona', 'S', 'miesien')], az=0, el=-62, sr=(0, -110, 1110), okno=(266, 230), sk=.85, zanik=0), 'przepona-gora': dict(bryly=[('przepona', 'S', 'miesien')], az=0, el=58, sr=(0, -110, 1110), okno=(266, 230), sk=.85, zanik=0),
    'cialo-przod': dict(az=0, sr=(0, -80, 780), okno=(700, 1760), sk=.2, gladko=[(0, 740, 105, 13)]), 'cialo-tyl': dict(az=180, sr=(0, -80, 780), okno=(700, 1760), sk=.2),
    'tulow-przod': dict(az=0, sr=(0, -80, 1150), okno=(520, 640), sk=.42), 'tulow-tyl': dict(az=180, sr=(0, -80, 1130), okno=(520, 660), sk=.42),
    'glowa-bok': dict(bryly=GLOWA, az=90, sr=(0, -90, 1530), okno=(290, 300), sk=.9, tnij=lambda v: v[:, 0] > -20, gladko=[(-84, 28, 26, 6)]), 'glowa-tyl': dict(bryly=GLOWA, az=180, sr=(0, -90, 1530), okno=(270, 300), sk=.9, gladko=[(24, 38, 40, 9), (70, 12, 30, 7)]),
    'piramida-tyl': dict(bryly=[('kosc-skroniowa', 'L', 'kosc')], az=212, el=14, sr=(43, -74, 1523), okno=(100, 84), sk=2.7, zanik=9, dziury=0), 'piramida-gora': dict(bryly=[('kosc-skroniowa', 'L', 'kosc')], az=0, el=76, sr=(43, -84, 1540), okno=(84, 92), sk=2.7, zanik=9, dziury=0),
    'piramida-dol': dict(bryly=[('kosc-skroniowa', 'L', 'kosc')], az=0, el=-86, sr=(44, -80, 1530), okno=(84, 92), sk=2.7, zanik=9, dziury=0),
    'szyja-przod': dict(az=0, sr=(0, -90, 1380), okno=(420, 230), sk=.7),
}
@njit(cache=True)
def _raster(P, Z, N, T, MT, H, W, dep, nor, mat):
    for t in range(len(T)):
        a, b, c = T[t]; x0, y0, x1, y1, x2, y2 = P[a, 0], P[a, 1], P[b, 0], P[b, 1], P[c, 0], P[c, 1]; D = (x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
        if abs(D) < 1e-9: continue
        for y in range(max(0, int(min(y0, y1, y2))), min(H, int(max(y0, y1, y2))+2)):
            for x in range(max(0, int(min(x0, x1, x2))), min(W, int(max(x0, x1, x2))+2)):
                u = ((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D; v = ((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D
                if u < -1e-6 or v < -1e-6 or u+v > 1+1e-6: continue
                z = Z[a]*(1-u-v)+Z[b]*u+Z[c]*v
                if z > dep[y, x]:
                    dep[y, x] = z; mat[y, x] = MT[t]
                    for k in range(3): nor[y, x, k] = N[a, k]*(1-u-v)+N[b, k]*u+N[c, k]*v

def gladz(v, t, n):
    """jeden podział siatki na cztery z wygładzeniem po normalnych (PN) – bez kanciastych krawędzi sylwetki"""
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, i = np.unique(e, axis=0, return_inverse=True); a, b = v[u[:, 0]], v[u[:, 1]]; na, nb = n[u[:, 0]], n[u[:, 1]]; d = b-a; m = (a+b)/2+(np.einsum('ij,ij->i', d, na)[:, None]*-na+np.einsum('ij,ij->i', d, nb)[:, None]*nb)*.125; nm = na+nb; nm /= np.maximum(np.linalg.norm(nm, axis=1), 1e-9)[:, None]; k = len(t); i = i.reshape(3, k)+len(v); A = np.stack
    return np.concatenate([v, m]), np.concatenate([A([t[:, 0], i[0], i[2]], 1), A([t[:, 1], i[1], i[0]], 1), A([t[:, 2], i[2], i[1]], 1), A([i[0], i[1], i[2]], 1)]), np.concatenate([n, nm])
def rura(id_, s_='L', gr=1., od=0., do=1., bok=14):
    """naczynie z osi i promieni jako siatka"""
    c, *_ = id_.split('@'); nr = int(_[0]) if _ else 0; P, r = cialo.os_naczynia(c, nr, s_); u = np.linspace(od, do, max(8, int(cialo.dlugosci(P)[-1]*(do-od)/1.6))); Q = cialo.na_osi(P, u); d = cialo.dlugosci(P); R = np.interp(u*d[-1], d, np.broadcast_to(r, (len(P),)) if np.ndim(r) else np.full(len(P), r))*gr
    T_ = np.gradient(Q, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); a = np.cross(T_, [0, 1, .01]); a /= np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-6); b = np.cross(T_, a); f = np.arange(bok)/bok*2*np.pi; v = (Q[:, None]+R[:, None, None]*(np.cos(f)[None, :, None]*a[:, None]+np.sin(f)[None, :, None]*b[:, None])).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(len(Q)-1), np.arange(bok), indexing='ij'); q = lambda x, y: (x*bok+y % bok).ravel(); t = np.concatenate([np.stack([q(i, j), q(i+1, j), q(i+1, j+1)], 1), np.stack([q(i, j), q(i+1, j+1), q(i, j+1)], 1)]); v = np.concatenate([v, Q[[0]], Q[[-1]]]); n0, n1 = len(v)-2, len(v)-1; e = (len(Q)-1)*bok; k = np.arange(bok)
    return v, np.concatenate([t, np.stack([np.full(bok, n0), (k+1) % bok, k], 1)*[1, 1, 1], np.stack([np.full(bok, n1), e+k, e+(k+1) % bok], 1)])
def z_osi(Q, r, bok=9):
    """nerw z osi (już gęstej) i promieni rozłożonych równo wzdłuż niej"""
    Q = np.asarray(Q, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]; R = np.interp(d, np.linspace(0, d[-1], len(np.atleast_1d(r))), np.atleast_1d(r)) if len(np.atleast_1d(r)) > 1 else np.full(len(Q), float(np.atleast_1d(r)[0])); T_ = np.gradient(Q, axis=0); T_ /= np.maximum(np.linalg.norm(T_, axis=1, keepdims=True), 1e-9); a = np.cross(T_, [.01, 1, .02]); a /= np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-6); b = np.cross(T_, a); f = np.arange(bok)/bok*2*np.pi
    v = (Q[:, None]+R[:, None, None]*(np.cos(f)[None, :, None]*a[:, None]+np.sin(f)[None, :, None]*b[:, None])).reshape(-1, 3); i, j = np.meshgrid(np.arange(len(Q)-1), np.arange(bok), indexing='ij'); q = lambda x, y: (x*bok+y % bok).ravel(); return v, np.concatenate([np.stack([q(i, j), q(i+1, j), q(i+1, j+1)], 1), np.stack([q(i, j), q(i+1, j+1), q(i, j+1)], 1)])
def nerwy(op, s_):
    """„plik|rodzaj,rodzaj|gr” – osie z dane/nerwy/gotowe (własne tory atlasu); gr – ile razy grubiej, żeby było je widać w małej skali"""
    pl, rodz, gr = (op.split('|')+['', '1'])[:3]; D = json.loads((TU.parent/'dane/nerwy/gotowe'/f'{pl}.json').read_text())['struktury']; V, T_, o = [], [], 0
    for q in D:
        if rodz and q.get('rodzaj') not in rodz.split(','): continue
        for k in q.get('krzywe') or []:
            if len(k['os']) < 2: continue
            O = np.array(k['os'], float)*([-1, 1, 1] if s_ == 'P' else [1, 1, 1]); v, t = z_osi(O, np.maximum(np.atleast_1d(k['r']), .35)*float(gr)); V.append(v); T_.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T_)
def zrob(id_):
    t0 = time.time(); w = WIDOKI[id_]; zapisz(id_, w, *maluj(w), t0)
def maluj(w):
    """jedna warstwa: (barwa, krycie, pikseli na mm). Bryła „~id” to naczynie z osi (rura); w['ciecie'] = x płaszczyzny strzałkowej: wszystko przed nią znika, a przecięte bryły dostają pełny przekrój (w kolejności listy, późniejsze na wierzchu)"""
    L_ = [(*(rura(i[1:], s_, *(w.get('rury') or {}).get(i, ())) if i[0] == '~' else nerwy(i[1:], s_) if i[0] == '@' else cialo.siatka(i, s_)), m_) for i, s_, m_ in w.get('bryly', SK)]; L_ = [(np.asarray(a), np.asarray(b), c) for a, b, c in L_]; od = np.cumsum([0]+[len(a[0]) for a in L_]); v = np.concatenate([a[0] for a in L_]).astype('f8'); t = np.concatenate([a[1]+o for a, o in zip(L_, od)]); MN = list(dict.fromkeys(a[2] for a in L_)); mv = np.concatenate([np.full(len(a[0]), MN.index(a[2])) for a in L_])
    import trimesh; q4 = np.c_[v.round(2), mv]; _, i1, i2 = np.unique(q4, axis=0, return_index=True, return_inverse=True); v, mv, t = v[i1], mv[i1], i2.reshape(-1)[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; n = np.asarray(trimesh.Trimesh(v, t, process=False).vertex_normals)
    if w.get('tnij'): ok = w['tnij'](v); t = t[ok[t].all(1)]
    if w.get('ciecie') is not None: ok = v[:, 0] <= w['ciecie']; t = t[ok[t].all(1)]
    n3 = np.c_[n, np.zeros(len(n))]; mt = mv[t[:, 0]]; v, t, n = gladz(v, t, n); mt = np.tile(mt, 4)
    if len(t) < 4e5: v, t, n = gladz(v, t, n); mt = np.tile(mt, 4)
    a, h = np.radians(w['az']), np.radians(w.get('el', 0)); k = np.array([np.sin(a)*np.cos(h), -np.cos(a)*np.cos(h), np.sin(h)]); prawo = np.array([np.cos(a), np.sin(a), 0.]); gora = np.cross(k, prawo); gora = gora if gora[2] >= 0 else -gora; r = np.radians(w.get('obrot', 0)); prawo, gora = prawo*np.cos(r)+gora*np.sin(r), gora*np.cos(r)-prawo*np.sin(r)
    S, G = w['okno']; s = np.array(w['sr'], float); bok = w.get('bok', 1080); px = bok/max(S, G); N = 2; W, H = int(S*px)*N, int(G*px)*N; q = v-s; P = np.stack([(q@prawo+S/2)*px*N, (G/2-q@gora)*px*N], 1); dep = np.full((H, W), -1e9); nor = np.zeros((H, W, 3)); mat = np.zeros((H, W), 'i4'); _raster(P, q@k, n, t.astype('i8'), mt, H, W, dep, nor, mat)
    if w.get('ciecie') is not None: pelne(w, L_, MN, s, k, prawo, gora, S, G, px*N, dep, nor, mat)
    if w.get('bryly') and w['bryly'][0][2] != 'skora': fl = (nor@k) < 0; nor[fl] *= -1
    m0 = dep > -1e8; m = nd.binary_fill_holes(m0) if w.get('dziury', 1) else m0; dz = m & ~m0
    if dz.any(): dep = np.where(dz, -1e9, dep); ix = nd.distance_transform_edt(~m0, return_indices=True)[1]; dep = np.where(dz, dep[tuple(ix)], dep); nor = np.where(dz[..., None], nor[tuple(ix)], nor)
    for (u0, w0, r0, sg) in w.get('gladko', []):                             # [środek u, w (mm od środka okna), promień, siła wygładzenia mm]
        yy, xx = np.mgrid[:H, :W]; d = np.hypot((xx/px/N-S/2-u0), (G/2-yy/px/N-w0)); wg = np.clip((r0-d)/(.35*r0), 0, 1); wg = wg*wg*(3-2*wg); s_ = sg*px*N; mm = gauss(m.astype('f8'), s_); nn = np.stack([gauss(nor[..., i]*m, s_) for i in range(3)], -1)/np.maximum(mm, .05)[..., None]; dd = gauss(np.where(m, dep, 0), s_)/np.maximum(mm, .05); nor = nor*(1-wg[..., None])+nn*wg[..., None]; dep = np.where(m, dep*(1-wg)+dd*wg, dep)
    rowki = np.zeros((H, W))
    for pkt, sz_, gl in w.get('bruzdy', []):                                   # bruzdy skóry: [punkty (u, w) mm od środka okna], szerokość mm, głębokość mm – prawdziwe wgłębienie w rzeźbie, płytsze przy końcach
        Q = np.array(pkt, float); s0 = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; from scipy.interpolate import make_interp_spline as sp_; Q = sp_(s0, Q, k=min(3, len(Q)-1))(np.linspace(0, s0[-1], int(s0[-1]*6)+4)) if len(Q) > 2 else Q[0]+(Q[1]-Q[0])*np.linspace(0, 1, int(s0[-1]*6)+4)[:, None]; cx, cy = (Q[:, 0]+S/2)*px*N, (G/2-Q[:, 1])*px*N; r_ = int(sz_*3.2*px*N)+2; x0, x1, y0, y1 = int(max(cx.min()-r_, 0)), int(min(cx.max()+r_, W)), int(max(cy.min()-r_, 0)), int(min(cy.max()+r_, H)); yy, xx = np.mgrid[y0:y1, x0:x1]; from scipy.spatial import cKDTree; d, i = cKDTree(np.c_[cx, cy]).query(np.c_[xx.ravel(), yy.ravel()]); u = i/(len(Q)-1); f = np.clip(np.minimum(u, 1-u)*3, 0, 1); f = f*f*(3-2*f); h_ = (gl*f*np.exp(-(d/(sz_*px*N))**2)).reshape(xx.shape); gy, gx = np.gradient(-h_*px*N); nl = np.linalg.norm(nor[y0:y1, x0:x1], axis=2, keepdims=True)+1e-9; nor[y0:y1, x0:x1] = nor[y0:y1, x0:x1]/nl-gx[..., None]*prawo+gy[..., None]*gora; rowki[y0:y1, x0:x1] = np.maximum(rowki[y0:y1, x0:x1], h_/gl*min(1, gl/.9))
    nl = np.maximum(np.linalg.norm(nor, axis=2), 1e-9); X, Y, Z = (nor@prawo)/nl, (nor@gora)/nl, np.clip((nor@k)/nl, 0, 1); dn = np.where(m, dep, dep[m].min())
    ao = np.zeros((H, W)); W_ = gauss(m.astype('f8'), 1)
    for sg, wa in ((6, .35), (18, .35), (50, .3)) if S > 200 else ((1.6, .35), (5, .35), (14, .3)): sp = sg*px*N/2/1.6; g = gauss(np.where(m, dn, 0), sp)/np.maximum(gauss(m.astype('f8'), sp), .05); ao += wa*np.clip((g-dn)/(sg*.8), -.5, 1.6)
    sz = lambda mm: (lambda a: (a-a.mean())/a.std())(gauss(np.random.default_rng(int(mm*10)).standard_normal((H, W)), mm*px*N/2.2)); L = np.array([-.45, .60, .66]); L /= np.linalg.norm(L); dif = X*L[0]+Y*L[1]+Z*L[2]; mk = np.clip((dif+.45)/1.45, 0, 1)
    BA = np.array([[rgb(MAT[m_][j]) for j in range(3)] for m_ in MN]); bl, zz = np.array([MAT[m_][3] for m_ in MN])[mat][..., None], np.array([MAT[m_][4] for m_ in MN])[mat][..., None]; ciem, sred, jas = BA[mat, 0], BA[mat, 1], BA[mat, 2]; kol = np.where((mk < .5)[..., None], ciem+(sred-ciem)*(mk*2)[..., None], sred+(jas-sred)*(mk*2-1)[..., None]); kol = kol*(1-.34*np.clip(ao, 0, 1)[..., None])+.05*np.clip(-ao, 0, .5)[..., None]; plam = .5*sz(26 if S > 120 else 9)+.5*sz(9 if S > 120 else 2.4); kol = kol*(1+zz*(.012*sz(1.6 if S > 120 else .5)+.014*plam)[..., None])+plam[..., None]*np.array([.010, -.004, -.004]); H_ = L+[0, 0, 1]; H_ /= np.linalg.norm(H_); sp = np.clip(X*H_[0]+Y*H_[1]+Z*H_[2], 0, 1)**22; kol = kol+bl*sp[..., None]; rim = (1-Z)**3; kol = kol*(1-.34*rowki[..., None])+rgb('#7E4334')*(.34*rowki)[..., None] if w.get('bruzdy') else kol; kol = kol*(1-.30*rim[..., None])+rgb('#8E5644')*(.30*rim)[..., None]
    kol = np.clip(kol, 0, 1); pol = lambda a: a.reshape(H//N, N, W//N, N, -1).mean((1, 3)); M_ = pol(m.astype('f8'))[..., 0]; C = pol(kol*m[..., None])/np.maximum(M_, 1e-3)[..., None]; H, W = M_.shape
    return C, M_, px
def pelne(w, L_, MN, s, k, prawo, gora, S, G, q, dep, nor, mat):
    from skimage.draw import polygon; import trimesh; c = w['ciecie']; H, W = dep.shape
    for j, (v, t, m_) in enumerate(L_):
        if v[:, 0].min() > c or v[:, 0].max() < c or m_ in w.get('bezCiecia', ()): continue
        v = np.asarray(v, float); _, i1, i2 = np.unique(v.round(2), axis=0, return_index=True, return_inverse=True); M = trimesh.Trimesh(v[i1], i2.reshape(-1)[t], process=False); X = M.section([1, 0, 0], [c+.003, 0, 0]); F = np.zeros((H, W), bool)
        if X is None: continue
        for P in X.discrete:
            if len(P) < 4: continue
            a = np.asarray(P)-s; y, x = polygon((G/2-a@gora)*q, (a@prawo+S/2)*q, (H, W)); F[y, x] ^= True
        dep[F] = (np.array([c, 0, 0])-s)@k+.01*j; nor[F] = k; mat[F] = MN.index(m_)
def zapisz(id_, w, C, M_, px, t0, skad='Skóra naszej postaci'):
    S, G = w['okno']; H, W = M_.shape
    # zanikanie tam, gdzie okno przecina ciało
    yy, xx = np.mgrid[:H, :W]; za = w.get('zanik', 26 if S < 700 else 0); f = np.ones_like(M_)
    if za:
        for d in (yy, H-1-yy, xx, W-1-xx): u = np.clip(d/(za*px), 0, 1); f = f*u*u*(3-2*u)
    A = M_*f; sk = w['sk']; mar = 9/sk; pp = int(mar*px); ob = np.zeros((H+2*pp+int(4/sk*px), W+2*pp, 4)); ob[pp:pp+H, pp:pp+W, :3] = C; ob[pp:pp+H, pp:pp+W, 3] = A; al = ob[..., 3].copy(); ci = gauss(al, 4/sk*px); dy = int(3/sk*px); ci = np.roll(ci, dy, 0); ci[:dy] = 0; ci = np.clip(ci*1.05, 0, 1)*.24*(1-al); na = al+ci; ob[..., :3] = np.where(na[..., None] > 1e-3, (ob[..., :3]*al[..., None]+rgb('#4A2E88')*ci[..., None])/np.maximum(na, 1e-3)[..., None], .85); ob[..., 3] = na
    from PIL import Image; im = Image.fromarray((np.clip(ob, 0, 1)*255+.5).astype('u1'), 'RGBA'); b = io.BytesIO(); im.save(b, 'WEBP', quality=82, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); g = [round(x, 1) for x in (-S/2*sk-9, -G/2*sk-9, S/2*sk+9, -G/2*sk-9+ob.shape[0]/px*sk)]
    # sylwetka
    from skimage import measure; import shapely as sh; D = []
    for c in measure.find_contours(np.pad(gauss(A, 1), 2), .5):
        if len(c) > 40: c = np.asarray(sh.LineString(c[:, ::-1]-2).simplify(.9).coords); D.append('M'+'L'.join(f'{round((x/px-S/2)*sk, 1):g} {round((y/px-G/2)*sk, 1):g}' for x, y in c)+'Z')
    (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/z_modelu.py – nie poprawiać ręcznie. {skad} (BodyParts3D, CC BY 4.0).\nexport default {{ id: {json.dumps(id_)}, zdjecie: {{ g: {json.dumps(g)} }}, bezOdbicia: 1, pole: {json.dumps([g[0]+9, g[1]+9, g[2]-9, g[3]-13])}, drogi: {{}}, pola: [], sylwetka: {json.dumps("".join(D))} }};\n')
    S_ = TU/'podklady/spis.json'; J = json.loads(S_.read_text()); J[id_] = dict(skrot='model', g=g, kb=round(len(b.getvalue())/1024, 1)); S_.write_text('{\n'+',\n'.join(json.dumps(k_)+': '+json.dumps(J[k_], separators=(',', ':'), ensure_ascii=False) for k_ in sorted(J))+'\n}\n'); print(f'  {id_}: {im.size}, {len(b.getvalue())/1024:.0f} KB, sylwetka {len("".join(D))/1024:.0f} KB, {time.time()-t0:.0f} s', flush=True)
if __name__ == '__main__':
    for x in sys.argv[1:] or print('\n'.join(WIDOKI)) or []: zrob(x)
