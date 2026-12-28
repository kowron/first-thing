"""Model oczodołu do ekranu oka: python3 oko/model/oczodol.py → oko/dane/oczodol.json. Kości, mięśnie, gruczoł, tarczki i bloczek: BodyParts3D 4.0 (CC BY 4.0), przeliczone na gałkę o promieniu 12 mm; osie nerwów z okolic atlasu (dane/nerwy/gotowe), osie naczyń z atlasu tętnic i żył. Tłuszcz, okostna, przegroda, powięzie i mięsień oczodołowy – z mapy ścian (kosc.py)."""
import base64, json, sys
from wspolne import *
from kosc import *
from miesnie import M as MIE, zmierz, gladko, RABEK
from scipy.ndimage import gaussian_filter, binary_closing, distance_transform_edt, zoom
sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'narzedzia')); ATLAS = Path(__file__).resolve().parents[2]
D = np.load(ROB/'mapa.npz') if (ROB/'mapa.npz').exists() else None
if D is None: _ro, _j = mapa(objetosc()); _R, _ok = przyjmij(_ro, _j); np.savez(ROB/'mapa.npz', R=_R, ok=_ok); D = np.load(ROB/'mapa.npz')
RO, JEST = D['R'], D['ok']; st = np.degrees; W = {'siatki': [], 'rurki': []}
def ro(Z, T):
    """promień ściany w kierunku T (rad) na poziomie Z"""
    i = np.clip((np.asarray(Z)-ZZ[0])/.5, 0, len(ZZ)-1); j = (np.asarray(T) % (2*np.pi))/(2*np.pi)*len(TT); return map_coordinates(np.concatenate([RO, RO[:, :1]], 1), [i, j], order=1, mode='nearest')
def biegun(P): A = os_(P[..., 2]); x, y = P[..., 0]-A[..., 0], P[..., 1]-A[..., 1]; return np.hypot(x, y), np.arctan2(y, x) % (2*np.pi)
BAJTY = []
def platy(a): a = np.asarray(a, np.int32); z = ((a << 1) ^ (a >> 31)).astype(np.uint32); BAJTY.extend([(z & 255).astype('u1').tobytes(), (z >> 8 & 255).astype('u1').tobytes()]); assert z.max(initial=0) < 65536
def siec(id, m, **k):
    """zapis siatki: punkty co 1/400 mm ułożone blisko siebie, różnice między kolejnymi, osobno młodsze i starsze bajty – tak gzip pakuje najlepiej"""
    v = np.round(np.asarray(m.vertices)*400).astype(np.int32); f = np.asarray(m.faces).astype(np.int64); uv = k.pop('uv', None); obw = k.get('obw')
    if not obw:                                                          # kolejność punktów wzdłuż krzywej Mortona (mięśni nie ruszamy: ich kolejność mówi, gdzie na długości leży punkt)
        q = ((v-v.min(0))*1023//max(1, np.ptp(v, 0).max())).astype(np.int64); kod = np.zeros(len(v), np.int64)
        for b in range(10):
            for o in range(3): kod |= (q[:, o] >> b & 1) << (3*b+o)
        por = np.argsort(kod, kind='stable'); nr = np.empty(len(v), np.int64); nr[por] = np.arange(len(v)); v = v[por]; f = nr[f]; uv = None if uv is None else np.asarray(uv)[por]
    naj = f.argmin(1); f = np.stack([f[np.arange(len(f)), (naj+i) % 3] for i in range(3)], 1); f = f[np.lexsort((f[:, 2], f[:, 1], f[:, 0]))]
    for o in range(3): platy(np.diff(v[:, o], prepend=0))
    platy(np.diff(f[:, 0], prepend=0)); platy(f[:, 1]-f[:, 0]); platy(f[:, 2]-f[:, 0])
    if uv is not None: u = np.round(np.clip(uv, 0, 1)*255).astype('u1'); BAJTY.extend([u[:, 0].tobytes(), u[:, 1].tobytes()])
    W['siatki'].append(dict(id=id, n=len(v), t=len(f), **({'uv': 1} if uv is not None else {}), **k)); print(f"{id:46} {len(v):6} punktów {len(f):6} trójkątów"); return m
def rurka(id, P, r, **k): W['rurki'].append(dict(id=id, P=np.round(np.asarray(P), 2).tolist(), r=[round(float(x), 3) for x in np.atleast_1d(r)], **k))
# ——— kości: skorupa dokoła jamy; część nad mięśniami i od strony skroni osobno (do zdjęcia)
def kosci():
    U = binary_closing(np.pad(objetosc(), 3), iterations=2)[3:-3, 3:-3, 3:-3]; P = SI.punkty(); r, t = biegun(P); R = ro(P[..., 2], t); g = st(t); U = U | ((r > R) & (r < R+1.3) & ((g < 56) | (g > 292)) & (P[..., 2] > -25) & (P[..., 2] < 9)); zew = 4.4+1.2*np.sin(3*t)*np.sin(P[..., 2]*.3); pole = np.minimum(odleglosc(U, SI.h), np.minimum(R+zew-r, np.minimum(P[..., 2]+33.5, 17.6-P[..., 2])))
    d = lambda a, b: np.minimum((g-a), (b-g))*np.pi/180*np.maximum(r, 4); okno = d(50, 224)                    # dodatnie: w wycinku do zdjęcia
    pole = gaussian_filter(np.clip(pole, -2, 2), .7)
    for id, w, ile in (('oczodol', -okno, 17000), ('oczodol-sklepienie', okno-.02, 6000)): m = SI.powierzchnia(np.minimum(pole, np.clip(w, -2, 2))); cz = sorted(m.split(only_watertight=False), key=lambda c: -c.area); m = trimesh.util.concatenate([c for c in cz if c.area > .12*cz[0].area]); m = trimesh.smoothing.filter_taubin(m, iterations=8); siec(id, upros(m, ile), mat='kosc' if id == 'oczodol' else 'okno')
# ——— mięśnie: przekroje → gładka bryła; koniec na twardówce spłaszcza się w ścięgno
def kula(r, a, f): a, f = np.radians(a), np.radians(f); return np.array([r*np.sin(a)*np.cos(f), r*np.sin(a)*np.sin(f), r*np.cos(a)])
def bryla(id, S, sc, n=26, m=60):
    """S: [x y z ux uy uz a b] wzdłuż mięśnia; sc: [ułamek długości, udział mięśnia 0–1]"""
    S = np.asarray(S, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(S[:, :3], axis=0), axis=1))]; d /= d[-1]; x = np.linspace(0, 1, m); G = np.stack([np.interp(x, d, gaussian_filter(np.pad(S[:, i], 3, mode='edge'), .8, mode='nearest')[3:-3]) for i in range(8)], 1); L = gladko(S[:, :3], 400, s=len(S)*.02); dl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; G[:, :3] = np.stack([np.interp(x, dl/dl[-1], L[:, i]) for i in range(3)], 1)
    T = np.gradient(G[:, :3], axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; V, UV = [], []
    for k in range(m):
        c, t, u, a, b = G[k, :3], T[k], G[k, 3:6], G[k, 6], G[k, 7]; u = u-t*(u @ t); u /= np.linalg.norm(u); R = np.linalg.norm(c); dd = c/R; v = np.cross(t, u); v = v if v @ dd > 0 else -v; kr = np.clip((20-R)/4, 0, 1); ko = np.sqrt(np.clip(1-(2*x[k]-1)**30, 0, 1)) if k in (0, m-1) else 1
        for j in range(n):
            f = 2*np.pi*j/n; e = lambda q, w: np.sign(q)*abs(q)**w; p, q = a*e(np.cos(f), .72), b*e(np.sin(f), .85); pl = c+u*p+v*q; fi = p/R; kul = (R+q)*(np.cos(fi)*dd+np.sin(fi)*(u-dd*(u @ dd))/max(np.linalg.norm(u-dd*(u @ dd)), 1e-6)); V.append(pl*(1-kr)+kul*kr); UV.append((abs(1-2*j/n), np.interp(x[k], *zip(*sc))))
    F = [(k*n+j, k*n+(j+1) % n, (k+1)*n+j) for k in range(m-1) for j in range(n)]+[(k*n+(j+1) % n, (k+1)*n+(j+1) % n, (k+1)*n+j) for k in range(m-1) for j in range(n)]
    for k, zn in ((0, -1), (m-1, 1)): i = len(V); V.append(np.mean(V[k*n:k*n+n], 0)); UV.append((0, np.interp(x[k], *zip(*sc)))); F += [(i, k*n+j, k*n+(j+1) % n)[::zn] for j in range(n)]
    g = trimesh.Trimesh(np.array(V), F, process=False)
    if g.volume < 0: g.faces = g.faces[:, ::-1]
    g.sek = G; return g, np.array(UV)
def odsun(S, zapas=.12, dod=None):
    """nic nie wchodzi w gałkę: środek przekroju nie bliżej niż promień 12 + połowa grubości; dod(kąt od przodu, kąt dokoła) – miejsce na to, co leży pod spodem"""
    for q in S:
        R = np.linalg.norm(q[:3]); a = np.degrees(np.arccos(q[2]/R)); f = np.degrees(np.arctan2(q[1], q[0])) % 360; mi = 12+zapas+q[7]+(dod(a, f) if dod else 0)
        if R < mi: q[:3] *= mi/R
    return S
def miesnie():
    Bm = {}
    for id, mm in (('miesien-prosty-przysrodkowy', 5.5), ('miesien-prosty-dolny', 6.5), ('miesien-prosty-boczny', 7.), ('miesien-prosty-gorny', 7.7)):
        S = zmierz(id, 36); kon = RABEK+mm/12; a = np.arccos(S[:, 2]/np.linalg.norm(S[:, :3], axis=1)); S = S[(a > kon) | (np.arange(len(S)) < 20)]; i = np.arange(len(S)); w = np.clip((i-len(S)+9)/8, 0, 1); S[:, 7] = S[:, 7]*(1-w)+.16*w; S[:, 6] = np.maximum(S[:, 6], 1.7)*1.04; S[:, 6] = S[:, 6]*(1-w)+4.9*w
        F = {'miesien-prosty-przysrodkowy': 0, 'miesien-prosty-dolny': 270, 'miesien-prosty-boczny': 180, 'miesien-prosty-gorny': 90}[id]; k = kula(12.28, np.degrees(kon), F); u = np.cross(k, [0, 0, 1.]); u /= np.linalg.norm(u); u = u if u @ S[-1, 3:6] > 0 else -u; ost = S[-1].copy(); S = np.vstack([S[:-1], [*(ost[:3]*.5+kula(12.3, np.degrees(kon)+9, F)*.5), *u, 4.9, .2], [*k, *u, 5.0, .14]])
        dod = (lambda a, f: 1.15*np.exp(-((a-104)/13)**2)) if id.endswith('gorny') else (lambda a, f: 0.); S = odsun(S, dod=dod); Bm[id] = bryla(id, S, [(0, .1), (.10, .75), (.2, 1), (.74, 1), (.86, .35), (.93, 0), (1, 0)])
    # dźwigacz: nad prostym górnym, z przodu szerokie, cienkie ścięgno do tarczki
    g = Bm['miesien-prosty-gorny'][0].sek; P, u = [], np.array([1., 0, 0]); 
    for Z, y, x, a, b in ((-28.6, 10.6, 13.4, 1.5, .5), (-24, 12.4, 11.6, 1.9, .8), (-18, 14.9, 9.2, 2.9, 1.05), (-12, 16.4, 6.8, 3.7, 1.1), (-6, 17.2, 4.6, 4.3, 1.0), (-1, 17.0, 3.0, 5.2, .75), (4, 15.8, 1.6, 7.0, .42), (8, 13.6, .7, 8.8, .3), (11.2, 10.6, .3, 10.2, .24), (13.2, 7.6, 0, 10.8, .2)): P.append([x, y, Z, *u, a, b])
    Bm['miesien-dzwigacz-powieki-gornej'] = bryla('', P, [(0, .1), (.08, .8), (.2, 1), (.52, 1), (.66, .3), (.74, 0), (1, 0)], n=34)
    # skośny górny: brzusiec przy ścianie górno-przyśrodkowej, okrągłe ścięgno przez bloczek, zawraca pod prostym górnym za równik
    S = zmierz('miesien-skosny-gorny', 30)[:7]; B = uklad([13.3, -163.8, 1534.0]); tn = [np.r_[S[i, :3], S[i, 3:6], S[i, 6]*.92, S[i, 7]*1.0] for i in range(6)]; u = S[5, 3:6]
    e = S[5, :3]; tn += [np.r_[e*(1-q)+B*q+np.array([.5, .5, 0])*np.sin(np.pi*q), u, a, b] for q, a, b in ((.25, 2.0, 1.5), (.5, 1.45, 1.2), (.72, .85, .8), (.88, .62, .6))]; tn.append(np.r_[B, u, .6, .55])
    for r, a, f, w, b in ((19.6, 66, 53, .62, .5), (16.4, 74, 61, .75, .42), (14.0, 82, 71, 1.2, .34), (12.75, 90, 83, 2.0, .28), (12.42, 98, 96, 2.9, .24), (12.36, 106, 111, 3.7, .2), (12.3, 113, 124, 4.3, .16)): p = kula(r, a, f); tn.append(np.r_[p, 0, 0, 0, w, b])
    tn = np.array(tn); n0 = len(tn)-7
    for i in range(n0, len(tn)): t = tn[min(i+1, len(tn)-1), :3]-tn[i-1, :3]; q = np.cross(t, tn[i, :3]); q /= np.linalg.norm(q); tn[i, 3:6] = q if q @ tn[i-1, 3:6] > 0 else -q
    Bm['miesien-skosny-gorny'] = bryla('', tn, [(0, .1), (.08, 1), (.40, 1), (.52, .1), (.58, 0), (1, 0)], m=90)
    # skośny dolny: od dna oczodołu z przodu, pod prostym dolnym, za równik od strony skroni
    S = []
    for r, a, f, w, b in ((22.6, 57, 321, 1.6, .9), (20.2, 60, 315, 2.4, 1.15), (17.9, 65, 306, 3.1, 1.3), (16.3, 72, 295, 3.5, 1.35), (15.4, 80, 283, 3.7, 1.3), (15.0, 88, 270, 3.8, 1.2), (14.2, 97, 256, 3.9, 1.1), (13.4, 107, 241, 4.1, .9), (12.75, 118, 225, 4.4, .6), (12.4, 127, 211, 4.7, .32), (12.3, 133, 201, 4.8, .18)): S.append(np.r_[kula(r, a, f), 0, 0, 0, w, b])
    S = np.array(S)
    for i in range(len(S)): t = S[min(i+1, len(S)-1), :3]-S[max(i-1, 0), :3]; q = np.cross(t, S[i, :3]); q /= np.linalg.norm(q); S[i, 3:6] = q
    Bm['miesien-skosny-dolny'] = bryla('', S, [(0, .2), (.08, 1), (.72, 1), (.88, .3), (.95, 0), (1, 0)])
    G = Bm['miesien-skosny-gorny'][0].sek; d = np.linalg.norm(G[:, :3]-uklad([13.3, -163.8, 1534.0]), axis=1).argmin(); G = G[d-5:d+13].copy(); G[:, 6] += .30; G[:, 7] += .30; siec('pochewka-maziowa-bloczkowa', bryla('', G, [(0, 0), (1, 0)], n=18, m=30)[0], mat='blona')          # osłonka ścięgna przy bloczku
    for id, (g, uv) in Bm.items(): siec(id, g, uv=uv, mat='miesien', obw=len(g.vertices)//len(g.sek), od={'miesien-skosny-gorny': .60, 'miesien-skosny-dolny': .30}.get(id, .62))
    return Bm
# ——— pozostałe bryły z modelu
def reszta():
    for id, f, ile, mat in (('gruczol-lzowy', 'FJ1299', 3000, 'gruczol'), ('bloczek', 'FJ1329', 900, 'chrzastka'), ('pierscien-sciegnisty-wspolny', 'FJ1291', 1500, 'sciegno'), ('tarczka-gorna', 'FJ1324', 2200, 'chrzastka'), ('zwoj-rzeskowy', 'FJ1288', 700, 'zwoj')): siec(id, upros(siatka(f), ile), mat=mat)
# ——— osie nerwów i naczyń
def osie():
    from cialo import _naczynia, os_naczynia; N = _naczynia(); G = {}
    for q in json.loads((ATLAS/'dane/nerwy/gotowe/oczodol.json').read_text())['struktury']:
        if q['id'] in ('nerw-okoruchowy', 'galaz-gorna-nerwu-okoruchowego', 'galaz-dolna-nerwu-okoruchowego', 'nerw-bloczkowy', 'nerw-odwodzacy', 'nerw-czolowy', 'nerw-lzowy', 'nerw-nosowo-rzeskowy'):
            for k in q['krzywe']: P = uklad(k['os']); w = (P[:, 2] > -36) & (P[:, 2] < 14); rurka(q['id'], P[w], np.array(k['r'])*K*1.05, mat='nerw')
    TE = {'tetnica-oczna': ('t-oczna', None), 'galezie-miesniowe-tetnicy-ocznej': ('gg-miesniowe', range(1, 8)), 'tetnica-lzowa': ('t-lzowa', (0, 1, 2)), 'tetnica-nadoczodolowa': ('t-nadoczodolowa', None), 'tetnica-sitowa-tylna': ('t-sitowa-tylna', None), 'tetnica-sitowa-przednia': ('t-sitowa-przednia', None), 'tetnica-nadbloczkowa': ('t-nadbloczkowa', None), 'tetnica-grzbietowa-nosa': ('t-grzbietowa-nosa', None), 'tetnica-srodkowa-siatkowki': ('t-srodkowa-siatkowki', (0,)), 'tetnice-rzeskowe-tylne-krotkie': ('tt-rzeskowe-tylne-dlugie-i-krotkie', range(1, 15)), 'zyla-oczna-gorna': ('z-oczna-gorna', None), 'zyla-oczna-dolna': ('z-oczna-dolna', range(0, 8)), 'zyla-srodkowa-siatkowki': ('z-srodkowa-siatkowki', (0,))}
    for id, (n, cz) in TE.items():
        for q in N[n]:
            if q['s'] == 'P' or (cz is not None and q['cz'] not in cz) or (cz is None and q['cz'] != 0): continue
            P = uklad(q['P']); w = (P[:, 2] > -36) & (P[:, 2] < 21) & (P[:, 1] < 27) & (P[:, 0] < 23); w[:] = w & (np.cumsum(~w) == np.cumsum(~w)[w.argmax()]) if w.any() else w
            if w.sum() < 3: continue
            r = np.interp(np.linspace(0, 1, w.sum()), np.linspace(0, 1, len(q['r'])), q['r'])*K*(.80 if id[0] == 'z' else 1); rurka(id, P[w], r[::max(1, len(r)//6)], mat='zyla' if id[0] == 'z' else 'tetnica')
# ——— osłony: okostna, tłuszcz, przegroda, powięzie, mięsień oczodołowy, obrysy szczelin
def scianka(z, t, od=.35): r = ro(z, t)-od; A = os_(z); return np.stack([A[..., 0]+r*np.cos(t), A[..., 1]+r*np.sin(t), z], -1)
def arkusz(P, maska=None):
    n, m = P.shape[:2]; i = np.arange(n*m).reshape(n, m); a, b, c, d = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(); F = np.concatenate([np.stack([a, b, c], 1), np.stack([c, b, d], 1)])
    if maska is not None: q = maska.ravel(); F = F[q[F].all(1)]
    g = trimesh.Trimesh(P.reshape(-1, 3), F, process=False); u = np.unique(F); mp = np.zeros(n*m, int); mp[u] = np.arange(len(u)); return trimesh.Trimesh(P.reshape(-1, 3)[u], mp[F], process=False), u
def brzeg():
    """gdzie z przodu kończy się ściana: Z dla każdego θ"""
    w = np.array([ZZ[np.where(JEST[:, j] & (ZZ < 17.2))[0].max()] for j in range(len(TT))]); w = median_filter(w, 9, mode='wrap'); return gaussian_filter(w, 2, mode='wrap')
def oslony(Bm):
    from skimage.measure import find_contours; bz = brzeg(); zb = lambda t: np.interp(np.degrees(t) % 360, np.degrees(TT), bz, period=360); T = np.radians(np.linspace(226, 408, 74)); s = np.linspace(0, 1, 46); Zm = -27+s[:, None]*(zb(T)[None]-.6+27); m, _ = arkusz(scianka(Zm, np.broadcast_to(T, Zm.shape))); siec('okostna-oczodolu', m, mat='blona')
    # szczeliny: obszary bez kości na mapie ścian
    wyn = {}
    for id, (t0, t1), (z0, z1) in (('szczelina-oczodolowa-gorna', (120, 200), (-32, -15)), ('szczelina-oczodolowa-dolna', (212, 285), (-30, -3))):
        okn = np.zeros_like(JEST); okn[np.ix_((ZZ >= z0) & (ZZ <= z1), (np.degrees(TT) >= t0) & (np.degrees(TT) <= t1))] = 1; b = gaussian_filter((~JEST & okn).astype(float), .9); K_ = max(find_contours(b, .42), key=len); zz, tt = np.interp(K_[:, 0], range(len(ZZ)), ZZ), np.radians(K_[:, 1]*3); q = scianka(zz, tt, -.1); print(id, 'obrys', len(q), q.min(0).round(1), q.max(0).round(1)); L = gladko(np.vstack([q[:-3:4], q[:1]]), 60, s=2.); rurka(id, L, [.32], mat='obrys', zamk=1); wyn[id] = (b, zz, tt)
    b = wyn['szczelina-oczodolowa-dolna'][0]; n0 = zoom(b, 2, order=1); Zf, Tf = np.meshgrid(np.linspace(ZZ[0], ZZ[-1], n0.shape[0]), np.linspace(TT[0], TT[-1], n0.shape[1]), indexing='ij'); m, u = arkusz(scianka(Zf, Tf, -.25+.0*Zf), n0 > .34); siec('miesien-oczodolowy', m, mat='miesien', uv=np.stack([np.sin(Tf.ravel()[u]*40)*.5+.5, np.ones(len(u))], 1))
    # przegroda: od brzegu oczodołu do tarczek; mięsień okrężny przed nią, tylko wycinek
    T = np.radians(np.linspace(232, 404, 64)); s = np.linspace(0, 1, 16)[:, None]; A = scianka(zb(T), T, .2)[None]; Bt = np.stack([13.2*np.cos(T)+.5, np.where(np.sin(T) > 0, 9.6, 6.8)*np.sin(T)+1., 11.6-1.6*np.cos(T)**2], -1)[None]; P = A*(1-s[..., None])+Bt*s[..., None]; P[..., 2] += 1.8*np.sin(np.pi*s); m, _ = arkusz(P); siec('przegroda-oczodolowa', m, mat='blona')
    T = np.radians(np.linspace(238, 398, 90)); s = np.linspace(0, 1, 30)[:, None]; B0 = np.stack([14.2*np.cos(T)+.5, np.where(np.sin(T) > 0, 5.0, 3.6)*np.sin(T)+1.2, 13.9-2.4*np.cos(T)**2], -1)[None]; B1 = np.stack([26*np.cos(T)+1, 22*np.sin(T)+1.5, 13.5-6.5*np.maximum(0, -np.cos(T))], -1)[None]; P = B0*(1-s[..., None])+B1*s[..., None]; P[..., 2] += 3.4*np.sin(np.pi*np.minimum(1, s*1.15))*(1-.4*s); m, u = arkusz(P); siec('miesien-okrezny-oka', m, mat='miesien', uv=np.stack([np.repeat(s[:, 0], len(T))[u], np.ones(len(u))], 1))
    # powięzie: cewki na mięśniach prostych bocznym i przyśrodkowym razem z ich pasmami do kości
    L = [siatka('FJ1284'), siatka('FJ1292')]
    for id in ('miesien-prosty-boczny', 'miesien-prosty-przysrodkowy', 'miesien-prosty-dolny'): G = Bm[id][0].sek.copy(); i0, i1 = int(len(G)*(.60 if id.endswith('boczny') else .42)), int(len(G)*.82); G = G[i0:i1]; G[:, 6] = G[:, 6]*1.06+.35; G[:, 7] += .42; L.append(bryla('', G, [(0, 0), (1, 0)], n=26, m=24)[0])
    siec('powiezie-miesniowe-oczodolu', trimesh.util.concatenate([upros(q, 1500) for q in L]), mat='blona')
    # tłuszcz: wszystko między ścianami a mięśniami, nerwem i gałką; górna połowa zdjęta, żeby było widać obie warstwy
    H = Siec([-24, -19, -27], [21, 15, 11], .42); P = H.punkty(); r, t = biegun(P); f = np.minimum(ro(P[..., 2], t)-.55-r, 13.0-0*r); f = np.minimum(f, np.minimum(P[..., 2]+25.5, zb(t)-2.4-P[..., 2])); f = np.minimum(f, np.linalg.norm(P, axis=-1)-13.05)
    for g, _ in Bm.values(): f = np.minimum(f, -odleglosc(H.wypelnij(g), H.h)-.30)
    f = np.minimum(f, -odleglosc(H.wypelnij(siatka('FJ1299')), H.h)-.3); N = np.array(NERW); from scipy.spatial import cKDTree; Ng = gladko(N, 200); f = np.minimum(f, cKDTree(Ng).query(P)[0]-2.45)
    rng = np.random.default_rng(3); pk = rng.uniform(H.a-2, [23, 17, 13], (900, 3)); D2 = cKDTree(pk).query(P, k=2)[0]; rowek = np.exp(-(D2[..., 1]-D2[..., 0])/.32); ax = np.stack([np.interp(P[..., 2], Ng[::-1, 2], Ng[::-1, i]) for i in (0, 1)], -1); ciecie = -((P[..., 0]-ax[..., 0])*-.62+(P[..., 1]-ax[..., 1])*.785)+.1+1.0*np.exp(-((D2[..., 0])/1.6)**2);          # przekrój wzdłuż nerwu, zwrócony ku górze i skroni
    f = np.minimum(f, ciecie)-.42*rowek; m = H.powierzchnia(gaussian_filter(np.clip(f, -2, 2), .55), .06); cz = sorted(m.split(only_watertight=False), key=lambda c: -c.area); m = trimesh.util.concatenate([c for c in cz if c.area > 14]); siec('cialo-tluszczowe-oczodolu', upros(m, 21000), mat='tluszcz')
# nerw wzrokowy: od tarczy (3 mm ku nosowi, 0,7 mm w górę) łagodnym łukiem do kanału wzrokowego
NERW = [(3.18, .74, -10.7), (4.4, .7, -14.0), (6.2, 1.4, -18.0), (8.6, 3.6, -22.4), (11.2, 6.6, -26.6), (14.4, 9.6, -31.0), (18.2, 12.6, -35.6)]
if __name__ == '__main__':
    kosci(); Bm = miesnie(); reszta(); osie(); rurka('nerw-wzrokowy', gladko(NERW, 50), [1.5], mat='nerwII'); oslony(Bm); import gzip; W['b'] = base64.b64encode(gzip.compress(b''.join(BAJTY), 9, mtime=0)).decode(); f = DANE/'oczodol.json'; f.write_text(json.dumps(W, ensure_ascii=False, separators=(',', ':'))); print(f, f.stat().st_size//1024, 'KB, spakowane', len(gzip.compress(f.read_bytes()))//1024, 'KB; rurek', len(W['rurki']))
