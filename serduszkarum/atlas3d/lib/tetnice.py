"""Tętnice 3D: osie z siatek bazy, własne przebiegi, zapis regionu, kontrola, składanie. Współrzędne jak w baza.py (mm, x+ = lewa strona ciała, y− = przód).
Wzór skryptu regionu (tetnice_src/<region>.py):
  from tetnice import *
  R = Region('kd')
  R.z_bazy('t-udowa', 'Left femoral artery', od='t-biodrowa-zewnetrzna')            # oś i promienie z siatki bazy; kierunek od rodzica (albo start=(x,y,z))
  R.dodaj('t-zstepujaca-kolana', [(x,y,z),…], r=(1.4,.7), od='t-udowa')               # własna oś przez punkty kontrolne (gładka krzywa); r: liczba, (początek,koniec) albo lista
  R.dodaj('tt-przeszywajace', …, cz=1)                                               # kilka naczyń o jednym id: cz=1,2,3…
  R.zapisz()
strona: 'L' (domyślnie; narysowana lewa, prawa powstaje przez lustro x→−x), 'S' = nieparzysta / pośrodkowa, 'P' = tylko prawa. lustro=False: lewa bez odbicia (gdy strony są naprawdę różne – wtedy osobno dodaj 'P')."""
import numpy as np, json, os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from baza import *
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
U = os.environ.get('UKLAD', 't')                                   # t = tętnice (domyślnie), z = żyły (import lib/zyly.py ustawia to sam)
KAT, PLIK, PRZ = {'t': ('tetnice', 'dane3d.json', 'przydzial.json'), 'z': ('zyly', 'dane3d_zyly.json', 'przydzial_zyly.json')}[U]
DRZ = json.load(open('/home/user/first-thing/serduszkarum/data/' + {'t': 'mapa_tetnic', 'z': 'mapa_zyl'}[U] + '.json')); TT = {}
def _w(n, od=None, r=None, gl=0):
    r = n.get('r', r); g = n.get('typ') == 'grupa'
    TT[n['id']] = dict(id=n['id'], n=n['n'], la=n.get('la'), od=od, r=r, gr=g, typ=n.get('typ'), u=n.get('u'), w=n.get('w'), gl=gl, i=n.get('i', ''), s=n.get('s', ''), zesp=n.get('zesp', []))
    for c in n.get('c', []): _w(c, od if g else n['id'], r, gl+(not g))
_w(DRZ['drzewo'] if isinstance(DRZ['drzewo'], dict) else DRZ['drzewo'][0])
if isinstance(DRZ['drzewo'], list):
    for _n in DRZ['drzewo'][1:]: _w(_n)
def gladz(P, r=None, s=1.):
    from scipy.ndimage import gaussian_filter1d as g
    P = np.array(P, float); Q = g(P, s, axis=0, mode='nearest') if len(P) > 4 else P; Q[0], Q[-1] = P[0], P[-1]
    return Q if r is None else (Q, g(np.array(r, float), s*1.5, mode='nearest') if len(P) > 4 else np.array(r, float))
def os_z_siatki(*nazwy, start=None, krok=3., min_gal=8.):
    """osie rur z siatki: lista [{os, r, od:(nr gałęzi, punkt) | None}], [0] = najdłuższa droga od początku; start = punkt, przy którym jest początek"""
    from scipy.spatial import cKDTree
    v0, t0 = siatka(*nazwy); a, b, c = (v0[t0[:, k]].astype(float) for k in range(3)); pole = np.linalg.norm(np.cross(b-a, c-a), axis=1)/2; rng = np.random.default_rng(1)
    N = int(np.clip(pole.sum()/.45, 1500, 16000)); q = rng.choice(len(t0), N, p=pole/pole.sum()); x, y = rng.random((2, N)); f = x+y > 1; x[f], y[f] = 1-x[f], 1-y[f]        # równomierna próbka powierzchni (siatki bazy są rzadkie i popękane)
    v = a[q]+(b[q]-a[q])*x[:, None]+(c[q]-a[q])*y[:, None]; rozst = np.sqrt(pole.sum()/N); krok = max(krok, rozst*2.2)
    dk, ik = cKDTree(v).query(v, k=9); E = np.c_[np.repeat(np.arange(N), 8), ik[:, 1:].ravel()]; w = dk[:, 1:].ravel(); m = w < rozst*3.2; E, w = np.sort(E[m], 1), w[m]+1e-6
    _, ix_ = np.unique(E, axis=0, return_index=True); E, w = E[ix_], w[ix_]; G = coo_matrix((np.r_[w, w], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N)).tocsr()
    nk, lab = connected_components(G); wyn = []
    for k in np.argsort(-np.bincount(lab)):
        I = np.where(lab == k)[0]
        if len(I) < 12: continue
        g = G[I][:, I]; p = v[I]
        if start is not None: a = int(np.argmin(np.linalg.norm(p-np.array(start, float), axis=1)))
        else: a = int(np.argmax(np.where(np.isfinite(d := dijkstra(g, indices=0)), d, -1)))
        d = dijkstra(g, indices=a); b = np.floor(d/krok).astype(int); C = g.tocoo(); m = b[C.row] == b[C.col]
        nw, wz = connected_components(coo_matrix((np.ones(m.sum()), (C.row[m], C.col[m])), shape=g.shape)); n = np.bincount(wz, minlength=nw)
        c = np.stack([np.bincount(wz, p[:, j], nw)/n for j in range(3)], 1); r = np.bincount(wz, np.linalg.norm(p-c[wz], axis=1), nw)/n; db = np.bincount(wz, d, nw)/n
        S = [set() for _ in range(nw)]
        for x, y in zip(wz[C.row[~m]], wz[C.col[~m]]): S[x].add(int(y)); S[y].add(int(x))
        kor = int(wz[a]); od = {kor: None}; q = [kor]                      # drzewo wszerz po warstwach
        for x in q:
            for y in sorted(S[x], key=lambda y: db[y]):
                if y not in od and n[y] >= 3: od[y] = x; q.append(y)
        dl = {kor: 0.}; 
        for x in q[1:]: dl[x] = dl[od[x]]+np.linalg.norm(c[x]-c[od[x]])
        uz = {}; baza0 = len(wyn)
        for l in sorted(dl, key=lambda x: -dl[x]):
            if l in uz: continue
            s = [l]; 
            while od[s[-1]] is not None and od[s[-1]] not in uz: s.append(od[s[-1]])
            rod = od[s[-1]]; s = s[::-1]; L = dl[s[-1]]-dl[s[0]]+(krok if rod is not None else 0)
            if L < min_gal and rod is not None: 
                continue
            nr = len(wyn); 
            for j, x in enumerate(s): uz[x] = (nr, j)
            P = c[s]; rr = np.maximum(r[s], .15)
            if len(P) > 3: rr[0], rr[-1] = rr[1], rr[-2]
            if rod is not None: P = np.vstack([c[rod], P]); rr = np.r_[rr[0], rr]
            else:
                if len(P) > 1:
                    k0 = P[0]-P[1]; P[0] = P[0]+k0/max(np.linalg.norm(k0), 1e-6)*min(rr[0], krok/2)
            if len(P) > 1:
                k1 = P[-1]-P[-2]; P[-1] = P[-1]+k1/max(np.linalg.norm(k1), 1e-6)*min(rr[-1], krok/2)
            if len(P) >= 2: P, rr = gladz(P, rr, 1.2)
            wyn.append(dict(os=P, r=rr, od=uz.get(rod) if rod is not None else None, dl=float(L)))
    return wyn
def po_powierzchni(P, S, odstep=1.5, iteracje=3):
    """odsuwa punkty osi leżące w bryłach S (Pow) lub bliżej niż odstep [mm] na zewnątrz; reszty nie rusza"""
    P = np.array(P, float)
    for _ in range(iteracje):
        p, d, n = S.najblizej(P); z = np.einsum('ij,ij->i', P-p, n); s = d*np.sign(z+1e-9); m = s < odstep; m[0] = False
        if not m.any(): break
        P[m] = p[m]+n[m]*odstep; P = gladz(P, None, .8)
    return P
def _r(r, n):
    r = np.atleast_1d(np.array(r, float)); return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
class Region:
    def __init__(s, nazwa): s.nazwa, s.n = nazwa, []
    def dodaj(s, id, P, r, od=None, strona='L', cz=0, lustro=True, zr='wlasne', gladka=True, krok=None, **k):
        assert id in TT, id; r0 = float(np.atleast_1d(r)[0]); krok = krok or min(4., max(1.2, r0*1.6)); P = krzywa(P, krok/2) if gladka else np.array(P, float); P = rowno(P, krok)
        s.n.append(dict(id=id, str=strona, cz=cz, od=od or TT[id]['od'], zr=zr, **({} if lustro else {'lustro': False}), **k, os=[round(float(x), 2) for x in P.ravel()], r=[round(float(x), 2) for x in _r(r, len(P))])); return P
    def z_bazy(s, id, *nazwy, od=None, start=None, r=None, obetnij=None, galaz=0, **k):
        """oś z siatki bazy; bez start początek = koniec bliższy osi rodzica (jeśli rodzic jest w tym regionie). r=mnożnik lub (pocz,koniec); obetnij=(od mm, do mm) wzdłuż osi"""
        if start is None:
            q = [c for c in s.n if c['id'] == (od or TT[id]['od'])]
            if q: v, _ = siatka(*nazwy); R = np.array(q[-1]['os']).reshape(-1, 3); D = np.linalg.norm(v[:, None, :]-R[None, ::2], axis=2).min(1); start = v[np.argmin(D)]
        g = os_z_siatki(*nazwy, start=start)[galaz]; P, rr = g['os'], g['r']
        if obetnij: d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = (d >= obetnij[0]) & (d <= (obetnij[1] or 1e9)); P, rr = P[m], rr[m]
        if r is not None: rr = rr*r if np.isscalar(r) else _r(r, len(P))
        return s.dodaj(id, P, rr, od=od, zr='baza', **k)
    def zapisz(s):
        f = f'{T3}/{KAT}/{s.nazwa}.json'; json.dump(dict(region=s.nazwa, nacz=s.n), open(f, 'w'), ensure_ascii=False, separators=(',', ':')); print(f, len(s.n), 'naczyń,', len({c['id'] for c in s.n}), 'id'); return f
PRAWE = {'t': {'t-podobojczykowa': 't-podobojczykowa-prawa', 't-szyjna-wspolna': 't-szyjna-wspolna-prawa'}, 'z': {'z-szyjna-wewnetrzna': 'z-szyjna-wewnetrzna-prawa', 'z-podobojczykowa': 'z-podobojczykowa-prawa', 'z-ramienno-glowowa-lewa': 'z-ramienno-glowowa-prawa', 'z-biodrowa-wspolna': 'z-biodrowa-wspolna-prawa', 'z-nerkowa-lewa': 'z-nerkowa-prawa', 'z-nadnerczowa-lewa': 'z-nadnerczowa-prawa', 'z-jadrowa-lewa': 'z-jadrowa-prawa', 'z-podzebrowa-lewa': 'z-podzebrowa', 'z-miedzyzebrowe-tylne-lewe': 'z-miedzyzebrowe-tylne', 'z-ledzwiowa-wstepujaca-lewa': 'z-ledzwiowa-wstepujaca-prawa'}}[U]          # rodzic po prawej stronie
def sklej(regiony=None, wyjscie=None, druk=True):
    """wszystkie regiony -> dane3d: prawe strony z lustra, początki dociągnięte do osi rodzica. Zwraca listę egzemplarzy {i,s,cz,od:[nr,ułamek]|None,os,r,dl}"""
    W, uw = [], []
    for f in sorted(os.listdir(T3+'/'+KAT)):
        if not f.endswith('.json') or (regiony and f[:-5] not in regiony): continue
        N = json.load(open(T3+'/'+KAT+'/'+f))['nacz']; praw = {(c['id'], c['cz']) for c in N if c['str'] == 'P'}
        for c in N:
            P = np.array(c['os'], float).reshape(-1, 3); W.append(dict(i=c['id'], s=c['str'], cz=c['cz'], rod=c['od'], P=P, r=np.array(c['r']), reg=f[:-5], zr=c.get('zr'), k={k: v for k, v in c.items() if k not in('id', 'str', 'cz', 'od', 'os', 'r', 'zr', 'lustro')}))
            if c['str'] == 'L' and c.get('lustro', True) and (c['id'], c['cz']) not in praw and c['id'] not in PRAWE: W.append(dict(W[-1], s='P', P=P*[-1, 1, 1], lus=1))
    ix = {}
    for n, c in enumerate(W): ix.setdefault((c['i'], c['s']), []).append(n)
    gl = lambda c: TT[c['i']]['gl']; por = sorted(range(len(W)), key=lambda n: gl(W[n]))
    for n in por:
        c = W[n]; rod = c['rod']; c['od'] = None
        while rod and TT[rod]['gr']: rod = TT[rod]['od']
        if not rod or TT[rod]['typ'] in('serce',): continue
        if c['s'] == 'P': rod = c['k'].get('odP') or PRAWE.get(rod, rod)                          # odP: po prawej uchodzi gdzie indziej niż po lewej
        K = ix.get((rod, c['s'])) or ix.get((rod, 'S')) or ix.get((rod, 'L')) or []
        if not K: uw.append(f"{c['i']} {c['s']}: brak rodzica {rod} w danych"); continue
        nb = None
        def _w_petli(k):                                                          # k jest tym samym naczyniem albo wyrasta z niego: podpięcie zrobiłoby pętlę
            for _ in range(60):
                if k == n: return True
                if not W[k].get('od'): return False
                k = W[k]['od'][0]
            return True
        K2 = [k for k in K if not _w_petli(k)]
        if not K2 and rod == c['i']:                                              # rozwidlenie bez egzemplarza głównego: rodzic z drzewa
            r2 = TT[rod]['od']
            while r2 and TT[r2]['gr']: r2 = TT[r2]['od']
            if r2 and TT[r2]['typ'] not in ('serce',):
                if c['s'] == 'P': r2 = PRAWE.get(r2, r2)
                K2 = [k for k in (ix.get((r2, c['s'])) or ix.get((r2, 'S')) or ix.get((r2, 'L')) or []) if not _w_petli(k)]
        if not K2: continue
        for k in K2:
            Q = W[k]['P']; A, B = Q[:-1], Q[1:]; u = np.clip(np.einsum('ij,ij->i', c['P'][0]-A, B-A)/np.maximum(np.einsum('ij,ij->i', B-A, B-A), 1e-9), 0, 1); X = A+(B-A)*u[:, None]; D = np.linalg.norm(X-c['P'][0], axis=1); j = int(np.argmin(D))
            if nb is None or D[j] < nb[0]: l = np.r_[0, np.cumsum(np.linalg.norm(B-A, axis=1))]; nb = (D[j], k, (l[j]+u[j]*(l[j+1]-l[j]))/l[-1], X[j])
        c['od'] = [nb[1], round(float(nb[2]), 4)]
        lim = 3+W[nb[1]]['r'].max()*1.5
        if nb[0] > lim and not c.get('lus'): uw.append(f"{c['i']} {c['s']}{c['cz'] or ''}: początek {nb[0]:.1f} mm od osi rodzica {rod}")
        if nb[0] > .05:                                                           # dociągnięcie z wygaszaniem na odcinku ~4×odległość
            d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c['P'], axis=0), axis=1))]; z = max(6., nb[0]*4); f = np.clip(1-d/z, 0, 1)**2; c['P'] = c['P']+(nb[3]-c['P'][0])*f[:, None]
    for c in W: c['k'].pop('odP', None)
    for c in W: c['dl'] = float(np.linalg.norm(np.diff(c['P'], axis=0), axis=1).sum())
    if druk:
        for u in uw: print('UWAGA', u)
    if wyjscie:
        json.dump(dict(v=1, e=[dict(i=c['i'], s=c['s'], **({'cz': c['cz']} if c['cz'] else {}), **({'od': c['od']} if c['od'] else {}), dl=round(c['dl'], 1), **c['k'], os=[int(round(x*20)) for x in c['P'].ravel()], r=[int(round(x*50)) for x in c['r']]) for c in W]), open(wyjscie, 'w'), ensure_ascii=False, separators=(',', ':')); print(wyjscie, len(W), 'egzemplarzy', os.path.getsize(wyjscie)//1024, 'KB')
    return W, uw
def sprawdz(region, kosci=True):
    """kontrola regionu: kompletność id, początki przy rodzicu, promienie, ostre załamania, wnikanie w kości"""
    N = json.load(open(f'{T3}/{KAT}/{region}.json'))['nacz']; W, uw = sklej(druk=False); jest = {c['id'] for c in N}; zle = [u for u in uw if u.split()[0] in jest]
    if os.path.exists(f'{T3}/{PRZ}'):
        br = [i for i in json.load(open(f'{T3}/{PRZ}')).get(region, []) if i not in jest]; zle += ['BRAK '+i for i in br]
    S = Pow(sorted(json.load(open(T3+'/klasy.json'))['B']), lekko=6000) if kosci else None
    for c in W:
        if c['i'] not in jest or c['s'] == 'P' and c.get('lus'): continue
        P, r = c['P'], c['r']; T = np.diff(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; k = np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i', T[1:], T[:-1]), -1, 1)))
        if len(k) and k.max() > 55: zle.append(f"{c['i']} {c['s']}{c['cz'] or ''}: załamanie {k.max():.0f}° w punkcie {P[int(k.argmax())+1].round()}")
        if c['od'] and r[0] > W[c['od'][0]]['r'].max()*1.05: zle.append(f"{c['i']}: grubsza ({r[0]:.1f}) niż rodzic {W[c['od'][0]]['i']}")
        if S is not None and not c['k'].get('w_kosci'):
            d = S.odleglosc(P[1:]); m = (d < -.3) & (d > -26)          # głębiej niż 26 mm „w kości” = fałszywe trafienie uproszczonej siatki (narządy brzucha)
            if m.mean() > .08: zle.append(f"{c['i']} {c['s']}{c['cz'] or ''}: {m.mean()*100:.0f}% osi wewnątrz kości (najgłębiej {-d.min():.1f} mm przy {P[1:][int(d.argmin())].round()}) – popraw albo oznacz w_kosci=True, jeśli biegnie w kanale")
    for z in zle: print('!', z)
    print(region, ':', len(N), 'naczyń, problemów:', len(zle)); return zle
if __name__ == '__main__':
    if sys.argv[1] == 'sprawdz': sprawdz(sys.argv[2])
    if sys.argv[1] == 'sklej': sklej(wyjscie=T3+'/'+PLIK)
