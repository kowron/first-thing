"""Wspólne dla okolic narządów zmysłów (tkanka zamiast szkła): siatka z pola odległości, uproszczenie z zachowaniem normalnych, zacienienie liczone promieniami, równe cięcie powierzchni na nazwane części."""
import sys; from pathlib import Path
sys.path[:0] = [str(Path(__file__).resolve().parents[2]/'narzedzia'), str(Path(__file__).resolve().parent)]
import numpy as np, scipy.ndimage as nd
from nerwy import zapisz_bryly, wczytaj_bryly, kotwice
from _miedzymozgowie import przytnij
BLEDNIK_KOSTNY = ['blednik-'+q for q in ('slimak', 'osklepek', 'zakret-podstawny', 'przedsionek', 'kanal-przedni', 'kanal-tylny', 'kanal-boczny', 'odnoga-wspolna', 'banka-przednia', 'banka-tylna', 'banka-boczna', 'wodociag')]          # ściana błędnika kostnego (buduje ją blednik.py, stoi też w okolicy ucha)
OBJ = '/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/isa_BP3D_4.0_obj_99/'           # siatki źródłowe ciała (potrzebne tylko do przeliczenia od nowa)
def obj(k):
    V, F = [], []
    for l in open(OBJ+k+'.obj', errors='ignore'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('f '): F.append([int(x.split('/')[0])-1 for x in l.split()[1:4]])
    return np.array(V), np.array(F)
def smin(a, b, k): h = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a, b, k): return -smin(-a, -b, k)
def linia(P, krok=.5):
    """gładka krzywa przez punkty (x, y, z[, promień…])"""
    from scipy.interpolate import CubicSpline
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, :3], axis=0), axis=1)+1e-6)]; return CubicSpline(d, P)(np.linspace(0, d[-1], max(3, int(d[-1]/krok)+1)))
class Siec:
    """regularna sieć punktów w mm: os – trzy osie (od, do), k – oczko; os2 – układ własny (funkcja do ciała)"""
    def __init__(s, x, y, z, k): s.k = k; s.o = [np.arange(a, b, k) for a, b in (x, y, z)]; s.p0 = np.array([a[0] for a in s.o]); s.ks = tuple(map(len, s.o))
    def punkty(s): return np.stack(np.meshgrid(*s.o, indexing='ij'), -1).reshape(-1, 3)
    def nad(s, F, P, rz=1): return nd.map_coordinates(F, ((np.asarray(P, float)-s.p0)/s.k).T, order=rz, mode='nearest')
    def siatka(s, d, poz=0., ile=None, najw=True, blad=None):
        """powierzchnia d = poz (d < poz to środek) z normalnymi z pola; ile – do ilu trójkątów uprościć"""
        from skimage.measure import marching_cubes; import fast_simplification as fs
        d = np.pad(d.astype('f4'), 1, constant_values=max(.5, poz+.5))
        if najw == 'duze': L, _ = nd.label(d < poz); q = np.bincount(L.ravel()); d = np.where((L > 0) & (q[L] < .04*q[1:].max()), poz+.3, d)
        elif najw: L, _ = nd.label(d < poz); d = np.where((L > 0) & (L != np.bincount(L.ravel())[1:].argmax()+1), poz+.3, d)
        v, t, _, _ = marching_cubes(d, poz); t = t[:, ::-1]
        if ile and len(t) > ile: v, t = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=int(ile), agg=6); v = v.astype(float)
        G = np.stack([nd.map_coordinates(g, v.T, order=1) for g in np.gradient(nd.gaussian_filter(d, .8))], 1); n = G/np.maximum(np.linalg.norm(G, axis=1), 1e-9)[:, None]
        v = v*s.k+s.p0-s.k; return v, zwrot(v, t, n), n
def zwrot(v, t, n):
    """trójkąty zwrócone tak jak normalne"""
    f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); z = np.einsum('ij,ij->i', f, n[t].mean(1)) < 0; t = np.array(t); t[z] = t[z][:, ::-1]; return t
def normalne(v, t):
    f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, k], f) for k in range(3)]; return n/np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
def cien(v, n, zasl, zasieg=9., ile=48, moc=1., od=.06):
    """odsłonięcie wierzchołków (1 – w pełni odsłonięty): promienie do zasl = [(v, t), …], zasłony dalsze niż zasieg liczą się coraz słabiej"""
    import trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
    V, T, o = [], [], 0
    for a, b in zasl: V.append(a); T.append(np.asarray(b)+o); o += len(a)
    R = RayMeshIntersector(trimesh.Trimesh(np.concatenate(V), np.concatenate(T), process=False)); rng = np.random.default_rng(1); S = np.zeros(len(v)); W = 0.
    for _ in range(ile):
        q = rng.normal(size=3); q /= np.linalg.norm(q); D = n+q*.98; D /= np.linalg.norm(D, axis=1)[:, None]; P = v+n*od; loc, ir, _t = R.intersects_location(P, D, multiple_hits=False); d = np.full(len(v), 1e9); np.minimum.at(d, ir, np.linalg.norm(loc-P[ir], axis=1)); S += np.where(d < zasieg, 1-d/zasieg*.7, 0); W += 1
    return np.clip(1-moc*S/W, 0, 1)
def czesci(v, t, n, pola, **D):
    """dzieli powierzchnię na nazwane części: pola = {nazwa: liczba w każdym wierzchołku}; wierzchołek należy do nazwy o największej liczbie, a granica biegnie równo między nimi. D – dodatkowe liczby w wierzchołkach (a, w). Zwraca {nazwa: dict(v, t, n, …)}"""
    nz = list(pola); F = np.stack([pola[k] for k in nz], 1); W = {}; ex = list(D); E = np.stack([D[k] for k in ex], 1) if ex else np.zeros((len(v), 0))
    for i, k in enumerate(nz):
        f = F[:, i]-np.delete(F, i, 1).max(1)
        if not (f > 0).any(): continue
        blisko = (f[t] > -1e9).any(1) & ((f[t] > 0).any(1)); q = przytnij(np.c_[v, E], t[blisko], f, np.c_[n, 0*E], 0.); x = np.asarray(q[0]); W[k] = dict(v=x[:, :3], t=np.asarray(q[1]), n=np.asarray(q[2])[:, :3]/np.maximum(np.linalg.norm(np.asarray(q[2])[:, :3], axis=1), 1e-9)[:, None], **{e: x[:, 3+j] for j, e in enumerate(ex)})
    return W
def rura(P, r, boki=16, spl=None, konce=True):
    """zamknięta rurka wzdłuż P (n×3) o promieniu r (liczba albo ciąg); spl – (kierunek, ile) spłaszczenie"""
    P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; r = np.broadcast_to(np.asarray(r, float), (len(P),)) if np.ndim(r) < 2 else np.asarray(r, float)
    a = np.cross(T[0], [0, 0, 1.] if abs(T[0][2]) < .9 else [0, 1., 0]); a /= np.linalg.norm(a); A = [a]
    for i in range(1, len(P)): a = A[-1]-T[i]*(A[-1]@T[i]); A.append(a/np.linalg.norm(a))
    A = np.array(A); B = np.cross(T, A); w = np.linspace(0, 2*np.pi, boki, endpoint=False); rr = r[:, None] if np.ndim(r) == 1 else r[:, :1]; rb = rr if np.ndim(r) == 1 else r[:, 1:2]
    V = P[:, None]+(A*rr)[:, None]*np.cos(w)[None, :, None]+(B*rb)[:, None]*np.sin(w)[None, :, None]; m = len(P); v = V.reshape(-1, 3); i = np.arange(m-1)[:, None]*boki; k = np.arange(boki)[None]; k2 = (k+1) % boki
    t = np.concatenate([np.stack([i+k, i+k2, i+boki+k], -1).reshape(-1, 3), np.stack([i+k2, i+boki+k2, i+boki+k], -1).reshape(-1, 3)]); n = (v-np.repeat(P, boki, 0)); n /= np.linalg.norm(n, axis=1)[:, None]
    if konce:
        o = len(v); v = np.r_[v, P[:1], P[-1:]]; n = np.r_[n, -T[:1], T[-1:]]; k = k[0]; k2 = k2[0]; t = np.r_[t, np.c_[np.full(boki, o), k2, k], np.c_[np.full(boki, o+1), (m-1)*boki+k, (m-1)*boki+k2]]
    return v, zwrot(v, t, n), n
def zloz(*L):
    """kilka siatek (v, t, n) jako jedna"""
    V, T, N, o = [], [], [], 0
    for v, t, n in L: V.append(v); T.append(np.asarray(t)+o); N.append(n); o += len(v)
    return np.concatenate(V), np.concatenate(T), np.concatenate(N)
def lekka(b, ile):
    """uproszczona kopia gotowej bryły na szklane tło: przy kryciu 0,1–0,25 różnicy nie widać, a szkło rysuje się kilka razy, więc pełna warstwa kosztuje tablet najwięcej"""
    import fast_simplification as fs; from scipy.spatial import cKDTree; v, t = fs.simplify(np.asarray(b['v'], 'f4'), np.asarray(b['t'], 'i4'), target_count=ile, agg=6); f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); n = np.zeros(v.shape); [np.add.at(n, t[:, i], f) for i in range(3)]
    return {**b, 'v': v.astype(np.asarray(b['v']).dtype), 't': t.astype(np.asarray(b['t']).dtype), 'n': (n/np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]).astype('f4'), **{x: np.asarray(b[x])[cKDTree(b['v']).query(v)[1]] for x in ('a', 'w') if b.get(x) is not None}}
def tk(O, pl, id, b, barwa, barwa2=None, strona='L+P', zr='wlasne', nowa=True, grupa=None, mat='tkanka', mk=None, **kw):
    """bryła z tkanki o podanej barwie; b – dict(v, t, n, a, w[, u]) albo (v, t[, n]); mk – wilgotność (.05 sucha kość, 1 zwykła). nowa=False – kolejny kształt struktury, która już ma nazwę (O.dolacz)"""
    if not isinstance(b, dict): b = dict(zip('vtn', b))
    barwa2 = barwa2 if 'w' in b else None; d = {k: b[k] for k in 'nawu' if k in b and (k != 'w' or barwa2 or mat == 'pasmo')}; d.update({} if mk is None else {'mk': mk}); id_ = id
    if nowa: O.bryla(pl, b['v'], b['t'], bryla_=id_, mat=mat, strona=strona, czesc=True, zr=zr, barwa2=barwa2, grupa=grupa, **d, **kw)
    else: O.dolacz(pl, id_, b['v'], b['t'], mat=mat, strona=strona, czesc=True, zr=zr, barwa2=barwa2, grupa=grupa, **d)
    O.B[id_].update(n=barwa, **({'nazwa': pl} if pl else {}))
    if k_ := kotwice(np.asarray(b['v'], float), np.asarray(b['t']), b.get('n'), drobna=True): O.B[id_]['kt'] = k_
    return id_
def czysta(b):
    """bez trójkątów zerowych i nieużytych wierzchołków"""
    v, t = np.asarray(b['v'], float), np.asarray(b['t'], int); ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]) & (np.linalg.norm(np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]), axis=1) > 1e-9); t = t[ok]; uz, i = np.unique(t, return_inverse=True); return {**{k: np.asarray(w)[uz] for k, w in b.items() if k != 't'}, 't': i.reshape(-1, 3)}
def zapisz_tk(plik, B, krok=.004):
    """{id: dict(v, t, n, a[, w])} → bryly/<plik>.npz (liczby całkowite, spakowane)"""
    D = {}; B = {k: czysta(b) for k, b in B.items()}
    for k, b in B.items():
        v = np.asarray(b['v'], float); o = np.rint(v.mean(0)/krok)*krok; q = np.rint((v-o)/krok); D[k+'|v'] = q.astype('i2' if np.abs(q).max() < 32000 else 'i4'); D[k+'|o'] = np.array([*o, krok]); D[k+'|t'] = np.asarray(zwrot(v, b['t'], np.asarray(b['n'])), 'u2' if len(v) < 65536 else 'u4'); D[k+'|n'] = np.rint(np.asarray(b['n'])*127).astype('i1')
        for e in 'aw':
            if e in b: D[f'{k}|{e}'] = np.rint(np.clip(b[e], 0, 1)*255).astype('u1')
        if 'u' in b: D[k+'|u'] = np.rint(np.clip(b['u'], 0, 1)*65535).astype('u2')          # miejsce na malowanym obrazie okolicy (O.obraz)
    f = Path(__file__).resolve().parent/'bryly'/f'{plik}.npz'; np.savez_compressed(f, **D); print(f'{f.name}: {len(B)} brył, {sum(len(b["t"]) for b in B.values())} trójkątów, {f.stat().st_size/1024:.0f} KB')
def wczytaj_tk(plik):
    z = np.load(Path(__file__).resolve().parent/'bryly'/f'{plik}.npz'); return {k[:-2]: {'v': z[k]*z[k[:-2]+'|o'][3]+z[k[:-2]+'|o'][:3], 't': z[k[:-2]+'|t'].astype('u4'), 'n': z[k[:-2]+'|n']/127., **{e: z[f'{k[:-2]}|{e}']/255. for e in 'aw' if f'{k[:-2]}|{e}' in z.files}, **({'u': z[k[:-2]+'|u']/65535.} if k[:-2]+'|u' in z.files else {})} for k in z.files if k.endswith('|v')}
def szum2(ks, mm, px, rng):
    """gładki szum na obrazie: plamki wielkości mm, odchylenie 1"""
    k = max(.6, mm/px/2.2); z = max(1, int(k)); a = nd.gaussian_filter(rng.standard_normal([int(np.ceil(s/z))+8 for s in ks]).astype('f4'), k/z); a = nd.zoom(a, z, order=1)[:ks[0], :ks[1]] if z > 1 else a[:ks[0], :ks[1]]; return (a-a.mean())/a.std()
rgb = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], 'f4')/255
def plaster(O, wid, p0, u, v, zdj, pola, px, normalna=None, jakosc=88, uprosc=.7, nazwy={}, spod=False):
    """powierzchnia cięcia widoku ze zdjęciem policzonym przy budowaniu: zdj – obraz (kolumny wzdłuż u, wiersze wzdłuż v, 3 barwy 0–1), pola – {nazwa: maska}: każda wycina ze zdjęcia swój kawałek i daje się dotknąć; poza maskami nic nie ma (widać, co leży głębiej)"""
    import io, mozgowie as M; from PIL import Image; from nerwy import slug; import shapely as sh
    p0, u, v = (np.asarray(x, float) for x in (p0, u, v)); nn = np.cross(u, v) if normalna is None else np.asarray(normalna, float); rr = lambda x: [round(float(t), 4) for t in x]; b = io.BytesIO(); Image.fromarray((np.clip(zdj, 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1')).save(b, 'WEBP', quality=jakosc, method=6)
    O.ZDJ[wid] = dict(webp=b.getvalue(), p0=rr(p0), u=rr(u), v=rr(v), szer=round(zdj.shape[0]*px, 3), wys=round(zdj.shape[1]*px, 3)); f = lambda c: p0+((c[:, :1]-1+.5)*px)*u+((c[:, 1:2]-1+.5)*px)*v; ile = {}
    if spod: pola = {'_spod': np.logical_or.reduce([m if m.dtype == bool else m > 0 for m in pola.values()]), **pola}                    # całe zdjęcie pod polami: drobiny mniejsze od progu nie zostawiają dziur
    for nr, (nz, m) in enumerate(pola.items(), -1 if spod else 0):                             # próg wielkości pola liczy się w pikselach (oc), więc drobne pola na dużym powiększeniu nie znikają
        oc = max(px, .07); cz = M._wielokaty(np.where(m, 1., -1.) if m.dtype == bool else m, oc); vv, tt, pk, o, pow_ = [], [], [], 0, 0.
        for q in sorted(cz, key=lambda q: -q.area):
            q = q.simplify(uprosc).buffer(0); q = max(q.geoms, key=lambda s: s.area) if q.geom_type != 'Polygon' else q
            if q.is_empty or q.area < 40: continue
            pow_ += q.area; pk += M._wnetrze(q, oc); A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(q).geoms]); x, ix = np.unique(A.reshape(-1, 2).round(4), axis=0, return_inverse=True); vv.append(x); tt.append(ix.reshape(-1, 3)+o); o += len(x)
        if not vv: continue
        X = f(np.concatenate(vv)); tt = np.concatenate(tt); zn = np.einsum('ij,j->i', np.cross(X[tt[:, 1]]-X[tt[:, 0]], X[tt[:, 2]]-X[tt[:, 0]]), nn) < 0; tt[zn] = tt[zn][:, ::-1]; h = .02*nr; bi = f"{O.scena[2:]}/{wid}/{slug(nz)}"
        m_ = m if m.dtype == bool else m > 0; c_ = zdj[m_].mean(0); c_ = np.clip(c_.mean()+(c_-c_.mean())*2.1, 0, 1); ak = '#%02X%02X%02X' % tuple(int(round(255*float(x))) for x in c_)          # akcent po wybraniu: własna barwa tkanki, tylko pełniejsza
        O.B[bi] = dict(barwa=ak, v=(X+nn*h).astype('f4'), t=tt.astype('u4'), mat='ciecie', strona='L+P' if 0 else 'S', blad=0., n=nazwy.get(nz, nz), zr='wlasne', wid=wid, cz=1, pk=[[round(float(t), 1) for t in q_] for q_ in f(np.array(pk))+nn*h] if pk else [], wys=h, pole=float(pow_*px*px)); O.PL[bi] = dict(n=np.tile(nn.astype('f4'), (len(X), 1))); ile.setdefault(nazwy.get(nz, nz), []).append(bi)
    O.przek = getattr(O, 'przek', {}); [O.przek.setdefault(slug(k), [k, []])[1].extend(L_) for k, L_ in ile.items() if k[0] != '_']; return b.getbuffer().nbytes                    # nazwa od podkreślnika – pole bez podpisu i bez karty (tkanka tła)
