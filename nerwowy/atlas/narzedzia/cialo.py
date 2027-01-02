"""Bryły ciała, po których prowadzimy nerwy – dokładnie te same siatki, które potem widać w atlasie.

Układ współrzędnych (mm): x+ = LEWA strona ciała, y− = PRZÓD, z = góra (stopy −78, czubek głowy 1641).
Kończyny są lustrzane (x → −x); rysujemy lewą stronę, prawa powstaje z odbicia.

    from cialo import *
    szukaj('ramien')                              # identyfikatory brył (id, nazwa, zakres x/y/z)
    v, t = siatka('kosc-ramienna')                # lewa (domyślnie) albo nieparzysta; siatka('kosc-ramienna', 'P') – prawa
    B = Bryla(['kosc-ramienna', 'lopatka'])       # zapytania o powierzchnię
    B.najblizej(P) → punkty, odległości (− = wewnątrz), normalne;   B.promien(p, kierunek) → trafienia
    os_naczynia('t-ramienna')                     # oś tętnicy albo żyły z gotowych atlasów (prowadnica dla nerwów)
"""
import json, os, re, subprocess, sys, functools
from pathlib import Path
import numpy as np

TU = Path(__file__).resolve().parent
ATLAS = TU.parent                                                   # nerwowy/atlas
REPO = ATLAS.parent.parent
SCRATCH = Path(os.environ.get('ATLAS_SCRATCH', '/tmp/claude-0/s/560123589124/scratchpad'))
ROB = Path(os.environ.get('ATLAS_ROB', SCRATCH/'nerw/atlas/silnik'))    # pliki pośrednie (poza repozytorium)
CIALA = ROB/'ciala'
PACZKI_STARE = REPO/'serduszkarum/atlas3d/cialo/wyjscie'                # bryły z dotychczasowych atlasów (tylko do czytania)
PACZKI = ['podstawa', 'narzady', 'miesnie-kg', 'miesnie-kd', 'miesnie-tulow', 'miesnie-glowa', 'mozg', 'zyly', 'zenskie']
DODATKOWE = ['odd-krtan', 'odd-glowa', 'pok-usta', 'pok-usta-2', 'pok-zeby', 'pok-otrzewna', 'pok-zoladek', 'pok-grube', 'pok-watroba']


def _rozkoduj(paczki):
    CIALA.mkdir(parents=True, exist_ok=True)
    brak = [p for p in paczki if not (CIALA/f'{p}.raw').exists()]
    if brak: subprocess.run(['node', str(TU/'rozkoduj.mjs'), str(PACZKI_STARE), str(CIALA), *brak], check=True)


@functools.lru_cache(None)
def paczka(n):
    """surowe tablice jednej paczki: poz, nor, idx, ao, go, kr, wl + spis obiektów"""
    _rozkoduj([n]); J = json.loads((CIALA/f'{n}.json').read_text()); b = np.memmap(CIALA/f'{n}.raw', 'u1', 'r'); k, m = J['n'], J['t']; o = 0; W = {}
    for naz, typ, ile, ks in (('poz', 'f4', k*3, 3), ('nor', 'f4', k*3, 3), ('idx', 'u4', m, 3), ('ao', 'u1', k, 0), ('go', 'u1', k, 0), ('kr', 'u1', k, 0)):
        d = np.dtype(typ).itemsize*ile; a = np.frombuffer(b[o:o+d], typ); W[naz] = a.reshape(-1, ks) if ks else a; o += d
    W['wl'] = np.frombuffer(b[o:o+k*4], 'u1').reshape(-1, 4) if J['wl'] else None; W['obiekty'] = J['obiekty']; return W


@functools.lru_cache(None)
def spis(dodatkowe=False):
    """{(id, strona): (paczka, opis)}; gdy to samo id jest w kilku paczkach, wygrywa wcześniejsza"""
    S = {}
    for p in PACZKI+(DODATKOWE if dodatkowe else []):
        for o in paczka(p)['obiekty']: S.setdefault((o['id'], o['str']), (p, o))
    return S


def _szukany(id, str_='L'):
    S = spis()
    for d in (False, True):
        S = spis(d)
        for s in (str_, 'S', 'L' if str_ != 'P' else 'P'):
            if (id, s) in S: return S[id, s]
    raise KeyError(f'nie ma bryły {id!r} – poszukaj: python3 narzedzia/punkt.py szukaj <fragment>')


def szukaj(wz, druk=True):
    """bryły, których id, nazwa polska albo łacińska pasuje do wzoru"""
    W = []
    for (i, s), (p, o) in spis(True).items():
        if re.search(wz, f"{i} {o['n']} {o.get('la') or ''}", re.I) and s != 'P':
            v = paczka(p)['poz'][o['w'][0]:o['w'][0]+o['w'][1]]; a, b = v.min(0), v.max(0); W.append((i, s, o['n'], p, [int(q) for q in np.r_[a, b].round()]))
    if druk:
        for w in W: print(f'{w[0]:34} {w[1]}  {w[2]:46} {w[3]:14} x {w[4][0]}…{w[4][3]}  y {w[4][1]}…{w[4][4]}  z {w[4][2]}…{w[4][5]}')
    return W


# błędy bazowych brył: obie strony ciała w jednej bryle albo strony zamienione (nazwa „L” leży po prawej)
OBIE_STRONY = {'zginacz-krotki-kciuka'}; ZAMIENIONE = {'namiot-mozdzku', 'zwieracz-srodkowy-gardla'}
@functools.lru_cache(None)
def _jedna(id, str_):
    if id in ZAMIENIONE and str_ in 'LP': p, o = _szukany(id, 'P' if str_ == 'L' else 'L')
    else: p, o = _szukany(id, str_)
    q = paczka(p); v0, nv = o['w']; t0, nt = o['t']; v, t, n, a = np.array(q['poz'][v0:v0+nv], 'f4'), np.array(q['idx'].reshape(-1)[t0:t0+nt].reshape(-1, 3).astype('i8')-v0, 'i4'), np.array(q['nor'][v0:v0+nv], 'f4'), np.array(q['ao'][v0:v0+nv], 'f4')/255
    if id in OBIE_STRONY and str_ in 'LP': t = t[((v[:, 0]+.65)*(1 if str_ == 'L' else -1))[t].min(1) > 0]; uz = np.unique(t); m = np.zeros(len(v), 'i4'); m[uz] = np.arange(len(uz)); v, t, n, a = v[uz], m[t], n[uz], a[uz]
    return v, t, n, a


def grupa(g, str_='L', paczki=None):
    """identyfikatory brył jednej grupy: kosc, chrzastka, miesien, narzad, mozg, oko, skora, zyla, sciegno"""
    return [i for (i, s), (p, o) in spis().items() if o['g'] == g and (s == str_ or s == 'S') and (paczki is None or p in paczki)]


def siatka(id, str_='L'):
    """(wierzchołki, trójkąty) jednej bryły albo listy brył"""
    if isinstance(id, str): v, t, _, _ = _jedna(id, str_); return v, t
    V, T, o = [], [], 0
    for i in id: v, t = siatka(i, str_); V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)


class Bryla:
    """zapytania o powierzchnię jednej bryły albo kilku naraz"""
    def __init__(s, id, str_='L'):
        import trimesh; s.v, s.t = siatka(id, str_); s.m = trimesh.Trimesh(s.v, s.t, process=False); s.id = id
    def najblizej(s, P):
        """najbliższe punkty powierzchni, odległości ze znakiem (− = wewnątrz bryły) i normalne"""
        P = np.atleast_2d(np.asarray(P, float)); p, d, i = s.m.nearest.on_surface(P); n = s.m.face_normals[i]; r = P-p
        z = np.einsum('ij,ij->i', r, n); wn = s.wewnatrz(P); return p, np.where(wn, -d, d), n
    def wewnatrz(s, P):
        """głosowanie trzech promieni (siatki bywają nieszczelne)"""
        P = np.atleast_2d(np.asarray(P, float)); g = np.zeros(len(P), int)
        for k in ((.577, .577, .578), (-.7, .1, .7), (.05, -.9, .43)):
            ip = s.m.ray.intersects_location(P, np.tile(k, (len(P), 1)), multiple_hits=True)[1]; g += np.bincount(ip, minlength=len(P)) % 2
        return g >= 2
    def odleglosc(s, P): return s.najblizej(P)[1]
    def promien(s, p, k):
        """punkty przebicia od p w kierunku k, od najbliższego"""
        k = np.array(k, float); q, _, _ = s.m.ray.intersects_location([p], [k/np.linalg.norm(k)]); return q[np.argsort(np.linalg.norm(q-np.array(p), axis=1))]


@functools.lru_cache(None)
def bryla(id, str_='L'): return Bryla(list(id) if isinstance(id, tuple) else id, str_)


# ——— osie naczyń z gotowych atlasów ———
@functools.lru_cache(None)
def _naczynia():
    W = {}
    for u, k in (('t', 'tetnice'), ('z', 'zyly')):
        for f in sorted((REPO/'serduszkarum/atlas3d'/k).glob('*.json')):
            try: L = json.loads(f.read_text())['nacz']
            except Exception: continue
            for c in L: W.setdefault(c['id'], []).append(dict(s=c['str'], cz=c.get('cz', 0), od=c.get('od'), P=np.array(c['os'], float).reshape(-1, 3), r=np.array(c['r'], float), lustro=c.get('lustro', True)))
    return W


def os_naczynia(id, cz=0, str_='L'):
    """(oś [n,3] mm, promienie) tętnicy albo żyły; cz = numer egzemplarza, gdy naczyń o tym id jest kilka"""
    N = _naczynia(); L = N.get(id)
    if not L: raise KeyError(f'nie ma naczynia {id!r}; są np.: '+', '.join(k for k in N if any(x in k for x in id.split('-')[1:2]))[:600])
    c = next((q for q in L if q['cz'] == cz and q['s'] in (str_, 'S')), None) or next((q for q in L if q['cz'] == cz), None) or L[min(cz, len(L)-1)]
    P = c['P']; return (P*[-1, 1, 1] if (str_ == 'P' and c['s'] == 'L') or (str_ == 'L' and c['s'] == 'P') else P), c['r']


def dlugosci(P): return np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]


def na_osi(P, u):
    """punkt osi w ułamku u długości (0–1)"""
    d = dlugosci(P); s = np.clip(u, 0, 1)*d[-1]; return np.array([np.interp(s, d, P[:, k]) for k in range(3)]).T


if __name__ == '__main__': szukaj(sys.argv[1] if len(sys.argv) > 1 else '.')
