"""Zapis nerwów jednej okolicy. Każda okolica ma własny plik dane/nerwy/<okolica>.py, a w nim:

    from nerwy import *
    O = Okolica('konczyna_gorna', 'Kończyna górna')
    O.nerw('nerw pośrodkowy', od=['korzeń boczny nerwu pośrodkowego', 'korzeń przyśrodkowy nerwu pośrodkowego'],
           p=[naczynie('t-ramienna', .1, bok=3), naczynie('t-ramienna', .5, przod=4), pkt('nadklykiec-przysrodkowy', przod=20, bok=12), …],
           r=(2.2, 1.6), poziom=1, wlokna='rc', seg='C5–Th1', s='51–58', miesnie=['nawrotny-obly-ramienna', …])
    O.zapisz()

Wszystko w milimetrach, lewa strona ciała (x+ = lewa, y− = przód, z = góra); prawa powstaje z odbicia.
Punkty p to miejsca, przez które nerw przechodzi (4–12 wystarcza); między nimi idzie gładka krzywa. Funkcje niżej zwracają punkty zaczepione o model.
"""
import io, json, os, re, sys, unicodedata, functools
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cialo as C
from cialo import bryla, siatka, os_naczynia, na_osi, dlugosci, ATLAS, ROB, SCRATCH

DANE = ATLAS/'dane/nerwy'; GOTOWE = DANE/'gotowe'; NERWOWY = ATLAS.parent
# WSPÓLNE wyniki (GOTOWE) przebudowuje tylko osoba scalająca partię (zbuduj.py scal). Autor okolicy buduje u siebie: MOJE/<okolica>/ – tam trafiają wyniki jego pliku, a wszystko inne czyta ze wspólnych.
MOJE = SCRATCH/'nerw/atlas/okolice'
def katalog_autora(okolica): return Path(os.environ['ATLAS_WYJSCIE']) if os.environ.get('ATLAS_WYJSCIE') else MOJE/okolica
def pliki_gotowe(kat=None):
    """okolica → plik .json z gotowymi osiami: wspólne, a na nich nowsze własne z katalogu autora kat"""
    W = {f.stem: f for f in sorted(GOTOWE.glob('*.json'))}
    for f in sorted((Path(kat)/'gotowe').glob('*.json')) if kat else []:
        if f.stem not in W or f.stat().st_mtime >= W[f.stem].stat().st_mtime: W[f.stem] = f
    return dict(sorted(W.items()))
def zapisz_plik(f, tresc):
    """zapis w całości albo wcale: kto właśnie czyta ten plik, nie trafi na połowę"""
    t = f.with_name(f'.{f.name}.{os.getpid()}'); (t.write_bytes if isinstance(tresc, bytes) else t.write_text)(tresc); os.replace(t, f)


# ——— nazwy ———
def slug(t):
    t = t.replace('ł', 'l').replace('Ł', 'L').replace('–', '-'); t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower(); return re.sub(r'[^a-z0-9]+', '-', t).strip('-')


@functools.lru_cache(None)
def lacina():
    """nazwa polska → (łacina, tom, strona) z data/lacina_pelna.json"""
    W = {}
    for w in json.loads((NERWOWY/'data/lacina_pelna.json').read_text())['worlds']:
        for s in w['sections']:
            for i in s['items']: W.setdefault(i['pl'], (i['la'], i.get('tom', ''), i.get('s')))
    return W


@functools.lru_cache(None)
def rejestry():
    """id → wpis ze wszystkich rejestrów struktur (dane/rejestr_*.json – nowe dochodzą same). Ta sama struktura w kilku rejestrach: pełny wpis wygrywa z odsyłaczem,
    wpis własny ze wspólnym (`wspolne`), a z dwóch równych ten, który przewiduje bryłę 3D, ma niższy poziom i więcej scen. Lista scen jest sumą, pole `rejestr` mówi, skąd wpis pochodzi."""
    W = {}
    for f in sorted((ATLAS/'dane').glob('rejestr_*.json')):
        d = json.loads(f.read_text())
        for pole, pelny in (('struktury', 1), ('odsylacze', 0)):
            for q in d.get(pole) or []: W.setdefault(q['id'], []).append((pelny, f.stem.removeprefix('rejestr_'), q))
    R = {}
    for i, L in W.items():
        p, rej, q = max(L, key=lambda x: (x[0], not x[2].get('wspolne'), x[2].get('gdzie') in ('3d', 'oba'), -x[2].get('poziom', 9), len(x[2].get('sceny') or []), len(x[2])))
        if p: R[i] = {**q, 'rejestr': rej, 'sceny': list(dict.fromkeys([*(q.get('sceny') or []), *(s for x in L for s in x[2].get('sceny') or [])]))}
    return R
@functools.lru_cache(None)
def sceny():
    """id okolicy → scena 3D ze wszystkich dane/sceny_*.json; ta sama okolica w kilku plikach (np. cała postać): listy się łączą, podpisy na przemian. Pole `rejestr`: z którego pliku"""
    W = {}
    for f in sorted((ATLAS/'dane').glob('sceny_*.json')):
        for v in json.loads(f.read_text()).values():
            for q in v if isinstance(v, list) else []:
                if not (isinstance(q, dict) and q.get('forma') == '3d' and q.get('id')): continue
                if q['id'] in W: a = W[q['id']]; a['struktury'] = list(dict.fromkeys([*a.get('struktury', []), *q.get('struktury', [])])); A, B = a.get('podpisy', []), q.get('podpisy', []); a['podpisy'] = list(dict.fromkeys(x for k in range(max(len(A), len(B))) for L in (A, B) for x in L[k:k+1]))
                else: W[q['id']] = {**q, 'rejestr': f.stem.removeprefix('sceny_')}
    return W


SKROTY = [('nerwy ', 'nn. '), ('nerw ', 'n. '), ('gałęzie ', 'gg. '), ('gałąź ', 'g. '), ('zwoje ', 'zww. '), ('zwój ', 'zw. '), ('mięśnie ', 'mm. '), ('mięsień ', 'm. ')]
def skrot(t):
    for a, b in SKROTY:
        if t.startswith(a): return b+t[len(a):]
    return t


# ——— punkty zaczepione o model ———
KIER = dict(przod=(0, -1, 0), tyl=(0, 1, 0), bok=(1, 0, 0), przysr=(-1, 0, 0), gora=(0, 0, 1), dol=(0, 0, -1))
def przesun(p, **k):
    """przesun(p, przod=4, bok=2): przesunięcie w mm; kierunki: przod, tyl, bok (w lewo od środka ciała), przysr, gora, dol"""
    p = np.array(p, float)
    for n, v in k.items(): p = p+np.array(KIER[n], float)*v
    return p


@functools.lru_cache(None)
def _punkty(): return {k: v['p'] if isinstance(v, dict) else v for k, v in json.loads((DANE/'punkty.json').read_text()).items()} if (DANE/'punkty.json').exists() else {}
def pkt(nazwa, **k):
    """punkt orientacyjny z dane/nerwy/punkty.json (lista: python3 narzedzia/punkt.py lista)"""
    P = _punkty()
    if nazwa not in P: raise KeyError(f'nie ma punktu {nazwa!r}; podobne: '+', '.join(q for q in P if any(x in q for x in nazwa.split('-')))[:500])
    return przesun(P[nazwa], **k)
def naczynie(id, u, cz=0, str_='L', **k):
    """punkt na osi tętnicy (t-…) albo żyły (z-…) w ułamku u jej długości, z przesunięciem"""
    return przesun(na_osi(os_naczynia(id, cz, str_)[0], u), **k)
def wzdluz(id, u0, u1, ile=4, cz=0, str_='L', **k):
    """kilka punktów wzdłuż naczynia, przesuniętych o to samo; przesunięcie może być parą (początek, koniec)"""
    U = np.linspace(u0, u1, ile); k = {n: np.linspace(*(v if isinstance(v, (tuple, list)) else (v, v)), ile) for n, v in k.items()}; return [naczynie(id, u, cz, str_, **{n: v[i] for n, v in k.items()}) for i, u in enumerate(U)]
def na(id, p, odstep=2., str_='L'):
    """najbliższy punkt powierzchni bryły (albo listy brył), odsunięty na zewnątrz o odstep mm"""
    q, d, n = bryla(tuple(id) if isinstance(id, list) else id, str_).najblizej([p]); n = n[0]; k = np.array(p, float)-q[0]; l = np.linalg.norm(k); k = (k/l if l > .2 else n)*(1 if d[0] >= 0 or l <= .2 else -1); return q[0]+k*odstep
def miedzy(a, b, p, ile=12):
    """punkt najbliższy p leżący w równej odległości od dwóch brył (szczelina między mięśniami)"""
    A, B = bryla(a), bryla(b); p = np.array(p, float)
    for _ in range(ile):
        qa, da, _ = A.najblizej([p]); qb, db, _ = B.najblizej([p]); p = p*.4+(qa[0]+qb[0])/2*.6
        if abs(da[0]-db[0]) < .15: break
    return p
def sr(*P, w=None): return np.average(np.array(P, float), 0, weights=w)


def odbicie(P):
    """prawa strona: tułów, szyja i głowa modelu mają płaszczyznę pośrodkową x = −0,65 mm, kończyny i miednica x = 0"""
    P = np.array(P, float); g = lambda a, b, x: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1)); w = (1-g(105, 150, np.abs(P[..., 0])))*g(950, 1010, P[..., 2]); P[..., 0] = -P[..., 0]-1.3*w; return P


# ——— krzywe ———
def krzywa(P, krok=1.5):
    """dośrodkowa krzywa Catmulla–Roma przez punkty, równe odstępy ok. krok mm"""
    P = np.array(P, float)
    if len(P) == 2: Q = np.linspace(P[0], P[1], 24)
    else:
        E = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]]); W = []
        for i in range(1, len(E)-2):
            a, b, c, d = E[i-1:i+3]; t1 = max(np.linalg.norm(b-a), 1e-6)**.5; t2 = t1+max(np.linalg.norm(c-b), 1e-6)**.5; t3 = t2+max(np.linalg.norm(d-c), 1e-6)**.5; t = np.linspace(t1, t2, max(4, int(np.linalg.norm(c-b)/krok*2)+1))[:-1, None]
            A1 = (t1-t)/t1*a+t/t1*b; A2 = (t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c; A3 = (t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d; B1 = (t2-t)/t2*A1+t/t2*A2; B2 = (t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3; W.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
        Q = np.vstack(W+[P[-1:]])
    d = dlugosci(Q); n = max(3, int(round(d[-1]/krok))+1); return np.stack([np.interp(np.linspace(0, d[-1], n), d, Q[:, k]) for k in range(3)], 1)
def gladz(P, s=2.):
    """wygładzenie krzywej z zachowaniem końców"""
    from scipy.ndimage import gaussian_filter1d
    if len(P) < 5: return P
    a, b = P[0], P[-1]; E = np.vstack([2*a-P[1:12][::-1], P, 2*b-P[-12:-1][::-1]]); Q = gaussian_filter1d(E, s, axis=0); k = len(P[1:12]); Q = Q[k:k+len(P)]; Q[0], Q[-1] = a, b; return Q
def najblizszy(P, p):
    """najbliższy punkt łamanej P do punktu p → (ułamek długości, punkt, odległość)"""
    A, B = P[:-1], P[1:]; w = np.clip(np.einsum('ij,ij->i', p-A, B-A)/np.maximum(np.einsum('ij,ij->i', B-A, B-A), 1e-9), 0, 1); X = A+(B-A)*w[:, None]; D = np.linalg.norm(X-p, axis=1); j = int(np.argmin(D)); d = dlugosci(P); return (d[j]+w[j]*(d[j+1]-d[j]))/d[-1], X[j], D[j]


# ——— kości: szybkie odległości z gęstej próbki powierzchni ———
class Sasiedztwo:
    """odległości ze znakiem od wszystkich kości i chrząstek naraz (− = w kości)"""
    def __init__(s, grupy=('kosc', 'chrzastka'), krok=1.0):
        f = ROB/('probka_'+'_'.join(grupy)+'.npz')
        if f.exists(): z = np.load(f, allow_pickle=True); s.p, s.n, s.o, s.id = z['p'], z['n'], z['o'], list(z['id'])
        else:
            V, N, O, s.id = [], [], [], []; rng = np.random.default_rng(3)
            for (i, st), (pk, o) in C.spis().items():
                if o['g'] not in grupy: continue
                v, t, n, _ = C._jedna(i, st); a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; pole = np.linalg.norm(np.cross(b-a, c-a), axis=1)/2; m = np.maximum(1, np.round(pole/krok**2).astype(int)); k = np.repeat(np.arange(len(t)), m); u = rng.random((2, len(k))); z = u.sum(0) > 1; u[:, z] = 1-u[:, z]
                V.append(a[k]+(b-a)[k]*u[0][:, None]+(c-a)[k]*u[1][:, None]); q = n[t[k, 0]]*(1-u.sum(0))[:, None]+n[t[k, 1]]*u[0][:, None]+n[t[k, 2]]*u[1][:, None]; N.append(q/np.maximum(np.linalg.norm(q, axis=1), 1e-6)[:, None]); O.append(np.full(len(k), len(s.id))); s.id.append(f'{i}|{st}')
            s.p, s.n, s.o = np.concatenate(V).astype('f4'), np.concatenate(N).astype('f4'), np.concatenate(O).astype('i4'); ROB.mkdir(parents=True, exist_ok=True); np.savez(f, p=s.p, n=s.n, o=s.o, id=np.array(s.id, object))
        s.k = cKDTree(s.p)
    def __call__(s, P, k=4):
        """(odległość ze znakiem, normalna na zewnątrz, nazwa bryły)"""
        d, i = s.k.query(np.atleast_2d(P), k=k); r = np.atleast_2d(P)[:, None]-s.p[i]; z = np.einsum('ijk,ijk->ij', r, s.n[i]); j = np.argmin(d, 1); a = np.arange(len(d)); zn = np.where(z.mean(1) < 0, -1, 1); n = s.n[i].mean(1); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-6)[:, None]
        return d[a, j]*zn, n, np.array([s.id[q] for q in s.o[i[a, j]]], object)
@functools.lru_cache(None)
def kosci(): return Sasiedztwo()


def omin_kosci(P, r, zapas=.6, w_kosci=(), rundy=14, sztywne=None):
    """odsuwa oś nerwu od kości tak, żeby cała rura leżała na zewnątrz; odcinki w_kosci (ułamki długości) zostają w kanałach kostnych"""
    P = P.copy(); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); u = dlugosci(P)/max(dlugosci(P)[-1], 1e-6); wolno = np.ones(len(P), bool)
    for a, b in w_kosci: wolno &= ~((u >= a-1e-6) & (u <= b+1e-6))
    if sztywne is not None: wolno &= ~sztywne
    for k in range(rundy):
        d, n, _ = kosci()(P); br = np.where(wolno, np.clip(r+zapas-d, 0, 6), 0)
        if br.max() < .15: break
        P = P+n*(br*.8)[:, None]; Q = gladz(P, 1.6); P = np.where((br > 0)[:, None], P*.6+Q*.4, Q)
    return P


@functools.lru_cache(None)
def skora_(): return Sasiedztwo(('skora',), 2.)
_KIER = np.array([[np.cos(a)*np.cos(b), np.sin(a)*np.cos(b), np.sin(b)] for b in (-.7, 0, .7) for a in np.arange(0, 6.28, 1.047)]+[[0, 0, 1], [0, 0, -1]], float)
def poza_skora(P, d=None):
    """które punkty są naprawdę na zewnątrz ciała: większość promieni z nich nie trafia w skórę (jamy nosa, ust i oczodół mają w siatce skóry własne ściany, więc sama odległość nie wystarcza)"""
    d = skora_()(P)[0] if d is None else d; W = np.zeros(len(P), bool); j = np.nonzero(d > .3)[0]
    if len(j): i = bryla('skora').m.ray.intersects_any(np.repeat(P[j], len(_KIER), 0), np.tile(_KIER, (len(j), 1))).reshape(len(j), -1); W[j] = i.mean(1) < .72
    return W
def pod_skore(P, r, zapas=.8, rundy=5):
    """wsuwa pod skórę to, co z niej wystaje"""
    r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r))
    for _ in range(rundy):
        d, n, _n = skora_()(P); m = poza_skora(P, d) | ((d > -(r+.2)) & (d <= .3)); br = np.where(m, np.clip(d+r+zapas, 0, 12), 0)
        if br.max() < .15: break
        P = P-n*(br*.9)[:, None]; Q = gladz(P, 1.4); P = np.where((br > 0)[:, None], P*.65+Q*.35, Q)
    return P


def zapisz_bryly(okolica, B, krok=.01):
    """własne siatki okolicy jako źródło w repozytorium: dane/nerwy/bryly/<okolica>.npz. B: {nazwa: (wierzchołki, trójkąty[, normalne, zacienienie 0–1])}, krok – dokładność w mm. Zapisuje się raz, po policzeniu; plik okolicy tylko je wczytuje"""
    f = DANE/'bryly'/f'{okolica}.npz'; f.parent.mkdir(exist_ok=True); D = {}
    for n, (v, t, *r) in B.items():
        v = np.asarray(v, 'f8'); o = v.mean(0); q = np.rint((v-o)/krok); D[f'{n}|v'] = q.astype('i2' if np.abs(q).max() < 32000 else 'i4'); D[f'{n}|t'] = np.asarray(t, 'u2' if len(v) < 65536 else 'u4'); D[f'{n}|o'] = np.array([*o, krok])
        if len(r) and r[0] is not None: D[f'{n}|n'] = np.rint(np.asarray(r[0])*127).astype('i1')
        if len(r) > 1 and r[1] is not None: D[f'{n}|a'] = np.rint(np.clip(r[1], 0, 1)*255).astype('u1')
    b = io.BytesIO(); np.savez_compressed(b, **D); zapisz_plik(f, b.getvalue()); print(f'{f}: {len(B)} brył, {f.stat().st_size/1024:.0f} KB'); return f
def wczytaj_bryly(okolica, pelne=False):
    """{nazwa: (v, t)} z dane/nerwy/bryly/<okolica>.npz; pelne=True: {nazwa: dict(v, t, n, a)} – razem z zapisanymi normalnymi i zacienieniem"""
    z = np.load(DANE/'bryly'/f'{okolica}.npz'); N = [k[:-2] for k in z.files if k.endswith('|v')]; W = {k: (z[f'{k}|v']*z[f'{k}|o'][3]+z[f'{k}|o'][:3], z[f'{k}|t'].astype('u4')) for k in N}
    return W if not pelne else {k: dict(v=v, t=t, n=z[f'{k}|n']/127. if f'{k}|n' in z.files else None, a=z[f'{k}|a']/255. if f'{k}|a' in z.files else None) for k, (v, t) in W.items()}


@functools.lru_cache(None)
def bryly_ciala(): return {i for i, _ in C.spis(True)}


class Struktura(dict): pass
# okolica mózgowia (podstawa=True): co widać, dopóki autor nie powie inaczej. Grupy brył podstawy: kora (zakręty), istota-biala, mozdzek, pien, komory
def kotwice(v, t, n=None, ile=14, drobna=False):
    """miejsca na kropkę napisu dla płata większej powierzchni (zakręt, część jądra): daleko od brzegu, żeby kropka nie siadła na granicy z sąsiadem. Zwraca [x, y, z, kierunek powierzchni ×9]"""
    from scipy.spatial import cKDTree
    if n is None: n = np.zeros_like(v); f = np.cross(v[t[:, 1]]-v[t[:, 0]], v[t[:, 2]]-v[t[:, 0]]); [np.add.at(n, t[:, k], f) for k in range(3)]; n = n/np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    e = np.sort(t.astype('i8')[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2), 1); N = len(v)+1; u, ile_ = np.unique(e[:, 0]*N+e[:, 1], return_counts=True); g = u[ile_ == 1]; b = np.unique(np.r_[g//N, g % N])
    if not len(b): return None
    uz = np.unique(t); P = v[uz]; d = cKDTree(v[b]).query(P)[0]; W = []
    r = float(np.ptp(P, axis=0).max()); dokl, prog = (2, min(1., .04*r)) if drobna and r < 40 else (None, 1.)              # drobna=True (okolice zmysłów): kropka z dokładnością do setnych, bo zaokrąglenie do milimetra przesuwa ją na sąsiada
    while len(W) < ile and d.max() > prog: i = int(d.argmax()); W.append([round(float(x), dokl) if k < 3 else int(round(float(x))) for k, x in enumerate((*P[i], *(np.asarray(n)[uz[i]]*9)))]); d = np.minimum(d, .6*np.linalg.norm(P-P[i], axis=1))
    return W or None
PODSTAWA_WIDOK = {}
PODSTAWA_TLO = {**dict.fromkeys(('czaszka', 'twarz', 'kregoslup', 'klatka', 'lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi', 'mozg', 'oko', 'skora'), 'brak'), 'kora': .15, 'mozdzek': .2, 'pien': .28}


# barwy przekroju, gdy autor nie podał innych: kora ametystowa, istota biała porcelanowa, komory z wody
CIECIE = {'kora': '#B9A3E3', 'istota-biala': '#FBF5EA'}


class Okolica:
    def __init__(s, plik, nazwa, widok=None, scena=None, tlo=None):
        """plik – nazwa pliku bez .py (= identyfikator okolicy z dane/sceny_*.json bez „o-”, z podkreśleniami) · widok – kamera okolicy: dict(cel=(x, y, z), szer=mm, wys=mm, az=stopnie (0 przód, 90 lewa strona ciała), el=stopnie (+ z góry), poziom=3 – gdy od razu mają być widoczne także struktury poziomu 3, np. w ręce, strona=1/-1/0 – gdzie stoją napisy, tel=/pion= – poprawki na telefon i ekran pionowy) · tlo – co z ciała widać inaczej niż zwykle, np. dict(klatka=.22, miesien='brak'): 'pelny', liczba 0–1 (szkło), 'brak'. podstawa=True – okolica mózgowia: wspólne półkule, pień, móżdżek i komory zamiast dawnego mózgowia i czaszki. Pozostałe pola: BRIEF_OKOLICA.md"""
        if widok and widok.get('podstawa'): widok, tlo = PODSTAWA_WIDOK | widok, PODSTAWA_TLO | (tlo or {})
        s.plik, s.nazwa, s.S, s.uw = plik, nazwa, [], []; s.kat = None if os.environ.get('ATLAS_SCALANIE') else katalog_autora(plik); s._obce = None; s.pola = {}; s.B = {}; s.widok = {**widok, **({'tlo': tlo} if tlo else {}), 'widoki': []} if widok else None; s.PL = {}; s.ZDJ = {}; s.scena = scena or 'o-'+plik.replace('_', '-')
    # rodzice: najpierw w tej okolicy, potem w gotowych plikach pozostałych
    def _znajdz(s, id, cz=None):
        L = [q for q in s.S if q['id'] == id and (cz is None or q.get('cz') == cz)]
        if L: return L[0]
        if s._obce is None:
            s._obce = {}
            for n, f in pliki_gotowe(s.kat).items():
                if n != s.plik:
                    for q in json.loads(f.read_text())['struktury']: s._obce.setdefault((q['id'], q.get('cz')), q)
        return s._obce.get((id, cz)) or next((q for k, q in s._obce.items() if k[0] == id and cz is None), None)
    def krzywa_(s, id, cz=None, k=0, str_='L'):
        """oś (n×3) i promienie gotowej struktury – do prowadzenia kolejnych nerwów obok niej"""
        q = s._znajdz(slug(id), cz)
        if q is None: raise KeyError(f'{id} (cz={cz}) jeszcze nie istnieje')
        c = q['krzywe'][k]; P = np.array(c['os'], float); return P, np.array(c['r'], float)
    def przy(s, id, u, cz=None, k=0, **kw):
        """punkt na innym nerwie (ułamek długości) z przesunięciem"""
        return przesun(na_osi(s.krzywa_(id, cz, k)[0], u), **kw)
    def u(s, id, cz=None, k=0, **os_):
        """ułamek długości nerwu, w którym przechodzi przez podaną współrzędną, np. od=('nerw kulszowy', O.u('nerw kulszowy', z=600)); przy kilku przejściach bierze pierwsze"""
        P = s.krzywa_(id, cz, k)[0]; (n, w), = os_.items(); a = P[:, 'xyz'.index(n)]-w; i = np.nonzero(np.sign(a[:-1]) != np.sign(a[1:]))[0]; d = dlugosci(P)
        if not len(i): return float(d[np.argmin(np.abs(a))]/d[-1])
        i = i[0]; return float((d[i]+(d[i+1]-d[i])*a[i]/(a[i]-a[i+1]))/d[-1])
    def _zaczep(s, x):
        """'nazwa' | ('nazwa', u) | ('nazwa', u, cz) → (id, cz, u)"""
        if isinstance(x, str): return slug(x), None, None
        x = list(x)+[None]*(3-len(x)); return slug(x[0]), x[2], x[1]
    def nerw(s, pl, p=None, od=None, do=None, r=1.5, poziom=2, rodzaj=None, wlokna=None, seg=None, s_=None, cz=None, la=None, id=None, nazwa=None, skr=None, strona='L+P', w_kosci=(), omin=True, styk=None, styk_do=None, miesnie=(), skora=None, widok=None, uw=None, pewnosc=None, **kw):
        """pl: nazwa z lacina.json · p: punkty · od: skąd odchodzi (nazwa, (nazwa, ułamek) albo (nazwa, ułamek, cz); lista = kilka początków) · do: z czym się łączy na końcu
        r: promień mm (liczba, (początek, koniec) albo lista) · poziom 1–4 · wlokna: r ruchowe, c czuciowe, w współczulne, p przywspółczulne, s smakowe · seg: korzenie · s_: strona Bochenka (t. o obwodowym układzie)
        strona: 'L+P' (odbicie), 'S' nieparzysta, 'L' albo 'P' – tylko jedna · w_kosci: [(u0,u1)] odcinki w kanałach kostnych · styk: 'styczne' (domyślnie) albo 'proste' odejście od rodzica · pewnosc: 'dobra' | 'średnia' | 'słaba' + uw: czego nie da się potwierdzić"""
        la0, tom, st0 = lacina().get(pl, (None, 'obw', None)); id = id or slug(pl); wr = rejestry().get(id); la0 = la0 or (wr or {}).get('la'); q = Struktura(id=id, pl=pl, la=la or la0, rodzaj=rodzaj or zgadnij_rodzaj(pl), poziom=poziom, strona=strona)
        for k, v in dict(cz=cz, nazwa=nazwa, skr=skr, wlokna=wlokna, seg=seg, s=s_ or (str(st0) if st0 else None), miesnie=list(miesnie) or None, skora=skora, widok=widok, uw=uw, pewnosc=pewnosc, **kw).items():
            if v is not None: q[k] = v
        if la is None and la0 is None and wr is None: s.uw.append(f'{pl}: nazwy nie ma w lacina.json ani w rejestrze')
        O = [s._zaczep(x) for x in (od if isinstance(od, list) else [od] if od else [])]; D = [s._zaczep(x) for x in (do if isinstance(do, list) else [do] if do else [])]; q['od'] = [dict(id=i, **({'cz': c} if c is not None else {})) for i, c, _ in O]; q['krzywe'] = []; s.S.append(q)
        if p is not None: s._krzywa(q, p, r, O, D, w_kosci, omin, styk, styk_do, str_='P' if strona == 'P' else 'L')
        return q
    def prawa(s, q, p, r=None, od=None, do=None, para=0, w_kosci=(), omin=True, styk=None, styk_do=None):
        """osobny przebieg po prawej stronie ciała (gdy strony się różnią, np. n. błędny); q – struktura narysowana wcześniej po lewej; punkty podaje się w prawdziwych współrzędnych (x ujemne)"""
        q['strona'] = 'L' if q['strona'] == 'L+P' else q['strona']; O = [s._zaczep(x) for x in (od if isinstance(od, list) else [od] if od else [])]; D = [s._zaczep(do)] if do else []
        s._krzywa(q, p, r if r is not None else q['krzywe'][para]['r'], O, D, w_kosci, omin, styk, styk_do, str_='P'); q['krzywe'][-1].update(strona='P', para=para); return q
    def zwoj(s, pl, na_, u=None, dl=8., r=2., cz_na=None, k=0, strony=None, ksztalt=(.5, .86, 1., .9, .55), **kw):
        """zwój (wrzecionowate zgrubienie) na gotowym nerwie: na_ – nazwa nerwu, u – ułamek długości (np. O.u('pień współczulny', z=1358)), dl – długość mm, r – największy promień"""
        P = s.krzywa_(na_, cz_na, k)[0]; d = dlugosci(P); a, b = (max(0, min(d[-1]-1, u*d[-1]-dl/2)), min(d[-1], max(1, u*d[-1]+dl/2))); G = na_osi(P, np.linspace(a, b, 9)/d[-1]); kw.setdefault('omin', False); kw.setdefault('rodzaj', 'zwoj'); return s.nerw(pl, G, od=(na_, a/d[-1], cz_na), r=[r*q for q in ksztalt], styk='proste', **kw)
    def z_modelu(s, pl, nazwy, start=None, od=None, do=None, r=None, zr='bp43', galezie=True, obetnij=None, min_gal=8., krok=2.5, str_='L', omin=False, gladko=2.2, dodaj=(), koniec=None, **kw):
        """nerw z osi otwartego modelu (modele_obce.py): nazwy – lista siatek; start – punkt, przy którym nerw się zaczyna; r – jak w nerw() (domyślnie z modelu); galezie – odgałęzienia siatki jako odnogi;
        obetnij=(mm od początku, mm od końca); dodaj – punkty dokładane przed początkiem; koniec – punkt, przy którym kończy się główna oś (domyślnie najdłuższa droga)"""
        import modele_obce as M
        v, t = getattr(M, zr)(*nazwy); G = M.osie(v, t, start, krok, min_gal, koniec); G = [h for h in G if h['kaw'] == 0]; g = G[0]; P = gladz(krzywa(g['os'], 1.5), gladko); rr = np.interp(np.linspace(0, 1, 12), np.linspace(0, 1, len(g['r'])), g['r'])
        if obetnij: d = dlugosci(P); m = (d >= obetnij[0]) & (d <= d[-1]-obetnij[1]); P = P[m]
        P = P[::2] if len(P) > 8 else P; P = np.vstack([*[np.asarray(x, float)[None] for x in dodaj], P]) if len(dodaj) else P
        q = s.nerw(pl, P, od=od, do=do, r=r if r is not None else rr, zr=zr, strona=kw.pop('strona', 'L+P' if str_ == 'L' else str_), omin=omin, **kw); O0 = np.array(q['krzywe'][0]['os'])
        if galezie:
            for h in G[1:]:
                if h['od'] is None: continue                                    # osobne kawałki siatki trzeba dodać jawnie
                Q = gladz(krzywa(h['os'], 1.5), 1.6); Q = Q[::2] if len(Q) > 8 else Q; u, X, _ = min((najblizszy(np.array(c['os']), Q[0])+(k,) for k, c in enumerate(q['krzywe'])), key=lambda a: a[2])[:3]; s.odnoga(q, Q[1:], od=(pl, None, kw.get('cz')), r=(max(.35, h['r'][0]*.85), max(.3, h['r'][-1]*.7)), omin=omin)
        return q
    def odnoga(s, q, p, r=.8, od=None, do=None, w_kosci=(), omin=True, styk=None, styk_do=None):
        """dodatkowa gałązka tej samej struktury (ta sama nazwa); od domyślnie = główna krzywa struktury: od=ułamek jej długości"""
        O = [(q['id'], q.get('cz'), od)] if od is None or isinstance(od, (int, float)) else [s._zaczep(od)]; D = [s._zaczep(do)] if do else []; s._krzywa(q, p, r, O, D, w_kosci, omin, styk, styk_do, sam=od is None or isinstance(od, (int, float))); return q
    def _krzywa(s, q, p, r, O, D, w_kosci, omin, styk, styk_do, sam=False, str_='L'):
        P = np.array([np.asarray(x, float) for x in p]); r = np.atleast_1d(np.array(r, float)); zap = []; W = None
        for (id, cz, u), pocz in [(x, True) for x in O]+[(x, False) for x in D]:
            R = q if sam and pocz else s._znajdz(id, cz)
            if R is None or not R['krzywe']: s.uw.append(f"{q['pl']}: brak {'rodzica' if pocz else 'celu'} {id}" + (f' cz {cz}' if cz else '')); continue
            naj = None
            for k, c in enumerate(R['krzywe']):                                   # do której krzywej rodzica najbliżej
                cs = c.get('strona', R['strona'])
                if cs != 'S' and str_ == 'P' and cs == 'L' or str_ == 'L' and cs == 'P': continue
                Q = np.array(c['os'], float); Q = odbicie(Q) if str_ == 'P' and cs == 'L+P' else Q; uu, X, d = najblizszy(Q, P[0 if pocz else -1])
                if naj is None or d < naj[3]: naj = [k, uu, X, d, Q, np.array(c['r'], float)]
            if naj is None: s.uw.append(f"{q['pl']}: {id} nie ma krzywej po stronie {str_}"); continue
            k, uu, X, d, Q, rr = naj
            if u is not None: uu, X = float(u), na_osi(Q, u)
            zap.append(dict(pocz=pocz, id=R['id'], cz=R.get('cz'), k=k, u=round(float(uu), 4), X=X, Q=Q, r=float(np.interp(uu, np.linspace(0, 1, len(rr)), rr)), d=d))
        Z0 = [z for z in zap if z['pocz']]; Z1 = [z for z in zap if not z['pocz']]
        # kilka początków (pień z dwóch korzeni): początek zostaje tam, gdzie wskazuje pierwszy punkt; jeden początek: gałąź wychodzi z osi rodzica stycznie do niego
        def wejscie(P, z, styk):
            T = na_osi(z['Q'], min(1, z['u']+.004))-na_osi(z['Q'], max(0, z['u']-.004)); T /= max(np.linalg.norm(T), 1e-9); kon = z['u'] > .985 or z['u'] < .015; X = z['X']; m = 0 if np.linalg.norm(P[0]-X) > 1.2*z['r']+.5 else 1; reszta = P[m:]
            if not len(reszta): return P
            k = reszta[0]-X; l = np.linalg.norm(k); zn = 1 if k@T >= -.2*l else -1
            if styk == 'proste' or l < 1: return np.vstack([X, reszta])
            a = min(max(2.2*z['r'], 2.5), l*.42); pop = k-T*(k@T); pop /= max(np.linalg.norm(pop), 1e-9)
            return np.vstack([X, X+T*zn*a+pop*(.25 if kon and zn > 0 else .55)*min(z['r'], a*.6), reszta])
        if len(Z0) == 1: P = wejscie(P, Z0[0], styk)
        if len(Z1) == 1: P = wejscie(P[::-1], Z1[0], styk_do)[::-1]
        K = krzywa(P)
        if omin:
            sz = np.zeros(len(K), bool); d = dlugosci(K); sz[0] = sz[-1] = True
            K = omin_kosci(K, r, w_kosci=w_kosci, sztywne=sz)
        if q['rodzaj'] != 'zwoj': K = pod_skore(K, r)
        c = dict(os=[[round(float(v), 2) for v in w] for w in K], r=[round(float(v), 3) for v in (r if len(r) > 1 else np.repeat(r, 2))]); 
        for z, pole in [(z, 'od') for z in Z0]+[(z, 'do') for z in Z1]: c.setdefault(pole, []).append({k: z[k] for k in ('id', 'cz', 'k', 'u') if z[k] is not None})
        if w_kosci: c['kosc'] = [list(w) for w in w_kosci]
        q['krzywe'].append(c)
    KARTA = dict(skad=70, porusza=60, czuje=60, pobudza=90, uszkodzenie=90, opis=140, uwaga=140, strony=30)       # pole → najwięcej znaków (WIZJA, p. 10)
    def karta(s, pl, cz=None, **k):
        """treść karty struktury – tylko to, czego nie ma w rejestrze; każde zdanie z Bochenka: skad='pęczek tylny splotu ramiennego', porusza='mięśnie tylne ramienia i przedramienia' (pełna lista mięśni dochodzi sama ze scen),
        czuje='tył ramienia i przedramienia', droga=['w jamie pachowej – za tętnicą pachową', …] (3–6 punktów, każdy do 90 znaków), uszkodzenie='ręka opadająca – nie da się …', pobudza, opis, uwaga, strony='72–82'"""
        q = next((x for x in s.S if x['id'] == slug(pl) and (cz is None or x.get('cz') == cz)), None)
        if q is None: s.uw.append(f'karta „{pl}”: nie ma takiej struktury w tej okolicy'); return
        for n, v in k.items():
            if n not in s.KARTA and n not in ('droga', 'miesnie'): s.uw.append(f'karta „{pl}”: nieznane pole {n}'); continue
            for x in v if isinstance(v, (list, tuple)) else [v]:
                if len(x) > s.KARTA.get(n, 90): s.uw.append(f'karta „{pl}”: {n} ma {len(x)} znaków, zmieści się {s.KARTA.get(n, 90)}: „{x[:40]}…”')
        q['karta'] = {n: list(v) if isinstance(v, tuple) else v for n, v in k.items() if v}
    def pole(s, nazwa, kreski, obok=(), s_=None, opis=None):
        """obszar unerwienia skóry, malowany po wyborze nerwu (nerw wskazuje go przez skora=[nazwa]). kreski: [(początek, koniec, promień mm), …] – „pociągnięcia pędzla” blisko skóry, lewa strona;
        obok: nazwy sąsiednich pól – granica biegnie w połowie między nimi, więc pola nie zachodzą na siebie"""
        s.pola[nazwa] = dict(k=[[round(float(v), 1) for v in (*a, *b, r)] for a, b, r in kreski], obok=list(obok), **({'s': s_} if s_ else {}), **({'opis': opis} if opis else {}))
    def bryla(s, pl, v, t, mat='mozg', strona='S', poziom=2, blad=0., id=None, la=None, s_=None, barwa=None, zr='wlasne', prazki=None, n=None, a=None, w=None, czesc=False, bryla_=None, grupa=None, paczka=None, barwa2=None, wl=None, tylko=None, nm=None, u=None, mk=None, **kw):
        """struktura z własną bryłą (jądro, zwój o nieregularnym kształcie, przewód…): v – wierzchołki n×3 w mm, t – trójkąty (zwrócone na zewnątrz), mat – materiał z wyglad.js (mozg, rdzen, jadro – emalia, wlokna – złoto z prążkami, plyn, opona, oko, narzad, kosc, chrzastka, miesien, naczynie, zyla), barwa – własny odcień '#RRGGBB' (np. jądro: WIZJA, p. 2),
        strona 'L+P' – podana lewa, prawa powstaje z odbicia; blad – o ile mm wolno uprościć siatkę. prazki='przod-tyl' – materiał wlokna z włóknami biegnącymi z przodu do tyłu (domyślnie góra–dół i w bok), zr – 'za', 'bp43' albo 'o3d', gdy siatka pochodzi z otwartego modelu (osobna paczka z licencją). Trzeba, żeby siatka była zamknięta i bez śmieci (sprawdza kontrola.py).
        n, a – gotowe normalne i zacienienie (0–1) wierzchołków; w – dla mat='pasmo': liczba 0–1 w każdym wierzchołku, stała wzdłuż włókna (włókna = linie równej wartości); z barwa2='#…' (mat='tkanka') w miesza dwie barwy na jednej bryle: 0 – barwa, 1 – barwa2 (skóra i czerwień warg, mięsień i ścięgno); czesc=True – to tylko płat większej powierzchni (np. zakręt), więc nie musi być zamknięta; grupa – nazwa zbioru brył, którego można użyć w tlo= (np. 'kora');
        tylko=['s-…'] – bryła istnieje wyłącznie w tych widokach swojej okolicy (mapa skóry, mięśnie według nerwów): gdzie indziej jej nie ma, nie wczytuje się i nie liczy przy wyborze struktury; nm – nazwa samej bryły (mięśnia), podpisywana po wybraniu nerwu; mat='pole' – pole na skórze: barwa – odcień nerwu, barwa2 – skóra, w – odległość od granicy pola (1 = 20 mm); mat='miesien-tk' – mięsień jako tkanka, wl – cztery liczby 0–255 w wierzchołku: trzy współrzędne włókna i udział ścięgna;
        u – (mat='tkanka') położenie każdego wierzchołka na malowanym obrazie okolicy, 0–1 od lewego dolnego rogu; obraz podaje O.obraz(); mk – wilgotność: .05 sucha kość, 1 zwykła, 1.5 śluzówka"""
        wr = rejestry().get(id or slug(pl or '')); la0, tom, st0 = lacina().get(pl, (None, 'obw', None)); i = id or slug(pl or ''); v, t = np.asarray(v, 'f4'), np.asarray(t, 'u4'); b = bryla_ or (i+'-wlasna' if i in bryly_ciala() else i)                                        # w modelu ciała jest już bryła o tej nazwie (np. dawna, uproszczona rogówka): obie istnieją obok siebie, w tej okolicy widać własną
        if np.einsum('ij,ij->i', v[t[:, 0]].astype('f8'), np.cross(v[t[:, 1]].astype('f8'), v[t[:, 2]].astype('f8'))).sum() < 0 and not czesc: t = t[:, ::-1]                 # trójkąty zwrócone do środka
        s.B[b] = dict(v=v, t=t, mat=mat, strona=strona, blad=blad, n=pl, zr=zr, **{k: w for k, w in dict(barwa=barwa, barwa2=barwa2, gr=grupa, paczka=paczka, cz=1 if czesc else None, kt=kotwice(v, t, n) if czesc else None, prz=1 if prazki == 'przod-tyl' else None, tylko=list(tylko) if tylko else None, nm=nm, obr=1 if u is not None else None, mk=mk).items() if w}); s.PL[b] = {k: np.asarray(w, 'u1' if k == 'wl' else 'f4') for k, w in dict(n=n, a=a, w=w, wl=wl, u=u).items() if w is not None}
        if pl is None: return b                                             # sama bryła, bez nazwy
        q = Struktura(id=i, pl=pl, la=la or la0 or (wr or {}).get('la'), rodzaj=kw.pop('rodzaj', 'bryla'), poziom=poziom, strona=strona, bryly=[b], od=[dict(id=slug(x)) for x in kw.pop('od_', [])], krzywe=[], **({'barwa': barwa} if barwa else {}), **({'prz': 1} if prazki == 'przod-tyl' else {}), **({'s': st} if (st := s_ or (wr or {}).get('strona') or (st0 and str(st0))) else {}), **{k: w for k, w in kw.items() if w is not None}); s.S.append(q); return q

    # ——— bryły mózgowia: wszystko z jednego wolumenu (narzedzia/mozgowie.py) ———
    def z_mozgowia(s, pl, *etykiety, trojkaty=2400, gladko=1.6, mat='jadro', obie=None, okruchy=.04, **kw):
        """struktura z wolumenu mózgowia: O.z_mozgowia('przedmurze', 'claustrum', barwa='#7E63C9'). etykiety – nazwy z „mozgowie.py szukaj …” (kilka = jedna bryła); bez etykiet – etykieta o tej samej nazwie. trojkaty – ile najwyżej; gladko – 1 cienkie blaszki, 1.6 jądra, 2 duże gładkie bryły. Barwa – wspólna z M.POLA, gdy jej nie podasz. Pozostałe pola jak w bryla()"""
        import mozgowie as M; kw.setdefault('barwa', M.barwa(pl) if mat in ('jadro', 'pasmo') else None); b = M.siatka(*(etykiety or [pl]), trojkaty=trojkaty, gladko=gladko, obie=obie, okruchy=okruchy); return s.bryla(pl, b['v'], b['t'], n=b['n'], mat=mat, strona=b['strona'], zr='allen', **kw)
    def z_lekkiej(s, pl, klucz, poziom='m', strona='L', mat='jadro', poziom_=3, **kw):
        """struktura z gotowej siatki zbioru `lekkie` (drobne jądra pnia, których nie ma w wolumenie): O.z_lekkiej('jądro grzbietowe szwu', 'dr', strona='S', barwa='#…'). klucz – z lekkie/spis.json; poziom – dokładność s/m/d; poziom_ – poziom struktury, gdy nie ma jej w rejestrze"""
        import mozgowie as M; b = M.siatka_lekka(klucz, poziom, strona); return s.bryla(pl, b['v'], b['t'], n=b['n'], mat=mat, strona=b['strona'], zr=b['zr'], poziom=poziom_, **kw)
    def czesci_z_mozgowia(s, czesci, trojkaty=4000, gladko=1.6, mat='jadro', barwa=None, wlokna_=None, **kw):
        """jedna gładka powierzchnia podzielona na nazwane części: {'głowa jądra ogoniastego': ['head of caudate'], …}; barwa – jedna albo {część: barwa}; wlokna_ – funkcja wierzchołki → współrzędna włókien (mat='pasmo')"""
        import mozgowie as M; W = M.siatka(*[e for L in czesci.values() for e in L], trojkaty=trojkaty, gladko=gladko, czesci=czesci); kw.setdefault('grupa', slug(next(iter(czesci))).split('-', 1)[-1]+'-calosc'); return [s.bryla(k, b['v'], b['t'], n=b['n'], czesc=True, mat=mat, strona=b['strona'], zr='allen', barwa=barwa.get(k) if isinstance(barwa, dict) else barwa, w=wlokna_(b['v']) if wlokna_ else None, **kw) for k, b in W.items()]
    def droga(s, pl, pasma, r=1., **kw):
        """droga nerwowa z kilku równoległych pasm (złote nici). pasma – lista przebiegów; punkt: (x, y, z) w układzie mózgowia (mm od spoidła przedniego: w lewo, do przodu, w górę) albo gotowy punkt z M.srodek('etykieta', z=…). r – promień pasma: liczba albo (początek, koniec)"""
        import mozgowie as M; X = [[q if isinstance(q, np.ndarray) else M.do_ciala([q])[0] for q in P] for P in pasma]; q = s.nerw(pl, X[0], r=r, omin=False, **{'rodzaj': 'droga', **kw})
        for P in X[1:]: s._krzywa(q, P, np.atleast_1d(np.array(r, float)), [], [], (), False, None, None)
        return q
    def z_podstawy(s, pl, *bryly, **kw):
        """nazwa dla brył wspólnej podstawy (zakręty 'k-…', 'istota-biala', 'mozdzek'… – spis: dane/nerwy/mozgowie_podstawa.py); kształt już jest, dochodzi podpis i karta"""
        return s._nazwa(pl, bryly, **kw)
    def _nazwa(s, pl, bryly, strona='L+P', poziom=2, id=None, la=None, s_=None, **kw):
        i = id or slug(pl); wr = rejestry().get(i) or {}; la0, tom, st0 = lacina().get(pl, (None, 'obw', None)); q = Struktura(id=i, pl=pl, la=la or la0 or wr.get('la'), rodzaj='bryla', poziom=poziom, strona=strona, bryly=list(bryly), od=[], krzywe=[], **({'s': st} if (st := s_ or wr.get('strona') or (st0 and str(st0))) else {}), **{k: v for k, v in kw.items() if v is not None}); s.S.append(q); return q

    def dolacz(s, pl, bryla_, v, t, **kw):
        """dodatkowa bryła struktury, która ma już kształt gdzie indziej (np. w podstawie): inny jej obraz potrzebny tylko w tej okolicy – widać ją dopiero, gdy ktoś poda ją w tlo="""
        s.bryla(None, v, t, bryla_=bryla_, **kw); s.pola_ciecia = getattr(s, 'pola_ciecia', {}); s.pola_ciecia.setdefault(slug(pl), [pl, []])[1].append(bryla_)
    def obraz(s, webp, rz=.25):
        """malowany obraz kładziony na bryły tej okolicy, które mają podane u= (jeden na okolicę): barwa tkanki, a w kanale alfa rzeźba powierzchni o wysokości rz mm. webp – gotowy plik (bajty)"""
        s.ZDJ['_obraz'] = dict(webp=bytes(webp), p0=[0, 0, 0], u=[1, 0, 0], v=[0, 1, 0], szer=1, wys=1, rz=rz)
    # ——— widoki okolicy ———
    def dodaj_widok(s, id, n=None, **pola):
        """nazwane spojrzenie na okolicę, wybierane jednym dotknięciem. id – identyfikator z listy `widoki` w plikach scen ('s-…'; wtedy podpisy i struktury biorą się stamtąd) albo własny; n – krótka nazwa na przełącznik (do 24 znaków).
        Pola (wszystko, czego nie podasz, jest takie jak w okolicy): az, el, cel, szer, wys, strona, tel, pion – kadr; tlo – co widać inaczej; barwy – {bryła, struktura albo grupa: '#barwa'} tylko w tym widoku (pola kory, płaty móżdżku); gleb – węzeł nici głębokości albo False (bez nici); podpisy – kolejność nazw; poziom, prawa, rozsun. Pierwszy widok na liście to zawsze zwykły widok okolicy: jego nazwę podaje się w widok=dict(nazwa=…)"""
        s.widok['widoki'].append({'id': id, **({'n': n} if n else {}), **pola})
    def przekroj(s, id, n, czolowy=None, poziomy=None, strzalkowy=None, pochyl=0., podpisy=None, pola=None, bez=(), od_tylu=False, tlo=None, obrot=(13, 5), szer=None, wys=None, cel=None, **widok):
        """widok z płaszczyzną cięcia: bryły przed nią znikają, a na niej pojawia się rysunek przekroju (policzony z wolumenu, więc zgadza się z bryłami). czolowy / poziomy / strzalkowy – mm od spoidła przedniego: do przodu, w górę, w lewo; pochyl – odchylenie w stopniach.
        Pola są gotowe i wspólne dla wszystkich okolic (M.POLA w mozgowie.py), kora i istota biała dochodzą same. Powierzchnia cięcia wygląda jak prawdziwa tkanka (mozgowie_tkanka.py); barwa przy polu to akcent, który widać dopiero po dotknięciu struktury. pola – własne, dokładniejsze: {'jądra poduszki': (['pulvinar of thalamus'], '#7C7CE0'), …}, mają pierwszeństwo przed wspólnymi; bez – których wspólnych nie rysować. podpisy – kolejność nazw. obrot – o ile stopni patrzymy z boku i z góry (lekki skos, żeby było widać głębię)."""
        import mozgowie as M, mozgowie_tkanka as MT; pl = M.plaszczyzna(czolowy, poziomy, strzalkowy, pochyl, od_tylu); P_ = {**(pola or {}), **{k: w for k, w in M.POLA.items() if k not in bez and k not in (pola or {})}}; spis, barwy = {k: list(w[0]) for k, w in P_.items()}, {k: w[1] for k, w in P_.items()}; W = M._zamek(('przekroj', repr(pl), repr(spis), M._wersja(1)), lambda: M.przekroj(pl, spis)); s.ZDJ[id] = M._zamek(('zdjecie', repr(pl), repr(spis), M._wersja(1), MT.WERSJA), lambda: {k: w for k, w in MT.obraz(pl, W).items() if k != 'im'}); nn = np.array(pl['n']); pod, X = [], []; ile = {}
        kolory = {'kora': 'kora', 'istota-biala': 'biala'}
        for w in sorted(W, key=lambda w: w['nazwa'] != 'istota-biala'):
            nz, st = w['nazwa'], w['str']; i = slug(nz); b = f"{s.scena[2:]}/{id}/{i}" + ('/p' if st == 'P' else ''); wys_ = 0. if nz == 'istota-biala' else .06; X.append(w['v']); v = w['v']+nn*wys_
            s.B[b] = dict(v=v.astype('f4'), t=w['t'].astype('u4'), mat='ciecie', strona=st, blad=0., n=nz, zr='allen', wid=id, cz=1, barwa=barwy.get(nz) or CIECIE[nz] if nz in barwy or nz in CIECIE else None, pk=[[round(float(x), 1) for x in p+nn*wys_] for p in w['pkt']], wys=wys_, pole=w['pole']); s.PL[b] = dict(n=np.tile(nn.astype('f4'), (len(v), 1)))
            if nz in spis: ile.setdefault(nz, []).append(b)
        s.przek = getattr(s, 'przek', {}); [s.przek.setdefault(slug(k), [k, []])[1].extend(L) for k, L in ile.items()]; X = np.concatenate(X); u, v = (X-pl['p'])@pl['u'], (X-pl['p'])@pl['v']; sr = np.array(pl['p'])+pl['u']*(u.min()+u.max())/2+pl['v']*(v.min()+v.max())/2; od = X-sr
        s.widok['widoki'].append({'id': id, 'n': n, 'ciecie': dict(n=pl['n'], d=round(float(-nn@pl['p']), 2)), 'plyta': 1, 'cel': [round(float(x), 1) for x in (sr if cel is None else cel)], 'szer': szer or round(float(np.ptp(u))*1.04, 0), 'wys': wys or round(float(np.ptp(v))*1.2, 0), 'az': round(pl['az']+obrot[0], 1), 'el': round(min(88., max(-88., pl['el']+obrot[1])), 1), 'gleb': False, 'tkanka': True, 'tlo': {'skora': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny', **(tlo or {})}, 'pod': [slug(x) for x in (podpisy or spis)], **widok})
    def gotowa(s, pl, bryly, strona='L+P', poziom=2, id=None, la=None, s_=None, **kw):
        """nazwa dla brył, które już są w modelu ciała (części mózgowia, kość, mięsień): dzięki temu można je podpisać i wybrać. bryly – identyfikatory z „punkt.py szukaj”; same bryły pokazuje ich warstwa (pole tlo okolicy)"""
        from cialo import spis
        wr = rejestry().get(id or slug(pl)); la0, tom, st0 = lacina().get(pl, (None, 'obw', None)); nie = [b for b in bryly if not any(i == b for i, _ in spis())]
        if nie: s.uw.append(f"{pl}: w modelu nie ma brył {', '.join(nie)}")
        q = Struktura(id=id or slug(pl), pl=pl, la=la or la0 or (wr or {}).get('la'), rodzaj='bryla', poziom=poziom, strona=strona, bryly=list(bryly), od=[dict(id=slug(x)) for x in kw.pop('od_', [])], krzywe=[], **({'s': s_ or str(st0)} if s_ or st0 else {}), **{k: v for k, v in kw.items() if v is not None}); s.S.append(q); return q
    def miejsce(s, pl, p, prom=6., poziom=3, strona='L+P', od=None, la=None, id=None, s_=None, **kw):
        """miejsce bez własnej bryły (otwór, kanał, trójkąt, przestrzeń): podpis z kropką w punkcie p, prom – wielkość kółka w mm"""
        wr = rejestry().get(id or slug(pl)); la0, tom, st0 = lacina().get(pl, (None, 'obw', None)); q = Struktura(id=id or slug(pl), pl=pl, la=la or la0 or (wr or {}).get('la'), rodzaj='miejsce', poziom=poziom, strona=strona, p=[round(float(v), 1) for v in p], prom=prom, od=[dict(id=slug(od))] if od else [], krzywe=[], **({'s': s_ or str(st0)} if s_ or st0 else {}), **{k: v for k, v in kw.items() if v is not None}); s.S.append(q); return q
    def zapisz(s, druk=True):
        do = s.kat/'gotowe' if s.kat else GOTOWE; do.mkdir(parents=True, exist_ok=True); f, g = do/f'{s.plik}.json', do/f'{s.plik}.npz'
        for i, (pl, L) in getattr(s, 'przek', {}).items():                   # pole na przekroju należy do tej samej struktury co bryła; struktura z innej okolicy (np. wzgórze) dostaje je przez spis „pola”
            q = next((q for q in s.S if q['id'] == i and q.get('cz') is None), None)
            if q is not None: m = q.get('bryly') or []; q['bryly'] = m+[b for b in L if b not in m]
            else: s.pola_ciecia = getattr(s, 'pola_ciecia', {}); s.pola_ciecia.setdefault(i, [pl, []])[1].extend(L)
        if s.B: b = io.BytesIO(); np.savez_compressed(b, opis=json.dumps({i: {k: w for k, w in b_.items() if k not in ('v', 't')} for i, b_ in s.B.items()}, ensure_ascii=False), **{f'{i}|{k}': b_[k] for i, b_ in s.B.items() for k in 'vt'}, **{f'{i}|{k}': w for i, D in s.PL.items() for k, w in D.items()}, **({'zdjecia': json.dumps({k: {x: y for x, y in w.items() if x != 'webp'} for k, w in s.ZDJ.items()}), **{f'zdjecie|{k}': np.frombuffer(w['webp'], 'u1') for k, w in s.ZDJ.items()}} if s.ZDJ else {})); zapisz_plik(g, b.getvalue())
        else: g.unlink(missing_ok=True)
        wd = {k: v for k, v in s.widok.items() if k != 'widoki' or v} if s.widok else None; ci = getattr(s, 'pola_ciecia', {}); zapisz_plik(f, '{"okolica":%s,"nazwa":%s,"widok":%s,"pola":%s,%s"struktury":[\n%s\n]}\n' % (json.dumps(s.scena), json.dumps(s.nazwa, ensure_ascii=False), json.dumps(wd, ensure_ascii=False), json.dumps(s.pola, ensure_ascii=False), '"ciecia":%s,' % json.dumps(ci, ensure_ascii=False) if ci else '', ',\n'.join(json.dumps(q, ensure_ascii=False, separators=(',', ':')) for q in s.S)))
        if druk:
            print(f"{s.plik}: {len(s.S)} struktur, {sum(len(q['krzywe']) for q in s.S)} krzywych → {f}")
            for u in s.uw: print('  UWAGA', u)
        return f


def zgadnij_rodzaj(pl):
    for a, b in (('nerw', 'nerw'), ('gał', 'galaz'), ('korze', 'korzen'), ('zwoj', 'zwoj'), ('zwój', 'zwoj'), ('splot', 'splot'), ('pień', 'pien'), ('pni', 'pien'), ('pęcz', 'peczek'), ('część', 'czesc'), ('pętl', 'petla')):
        if pl.startswith(a): return b
    return 'nerw'
