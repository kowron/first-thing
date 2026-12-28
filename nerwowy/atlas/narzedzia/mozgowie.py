#!/usr/bin/env python3
"""MÓZGOWIE: jedno źródło kształtów dla wszystkich okolic mózgowia, pnia i móżdżku.

Wolumen z podpisanymi strukturami (Allen Human Reference Atlas – 3D, 2020, CC BY 4.0; oczko 0,5 mm) ustawiony raz w głowie naszej postaci. Z niego biorą się i bryły, i przekroje, więc wszystko do siebie pasuje:
kora, istota biała, jądra, komory, móżdżek i pień – bez przesuwania czegokolwiek ręcznie.

  python3 narzedzia/mozgowie.py szukaj wzgórz          # jakie są etykiety (po polsku, łacinie albo angielsku), objętość i gdzie leżą
  python3 narzedzia/mozgowie.py przekroj czolowy=-4 -o /tmp/p.png      # szybki podgląd przekroju z podpisami (czolowy, poziomy, strzalkowy – mm od spoidła przedniego)

W pliku okolicy używa się tego przez Okolica: O.z_mozgowia(…), O.przekroj(…) – BRIEF_OKOLICA.md, rozdział „Okolica z brył”.

Układ mózgowia: x – od płaszczyzny pośrodkowej w bok (lewa strona ciała), y – ku PRZODOWI, z – ku górze, zero w spoidle przednim; płaszczyzna pozioma przechodzi przez oba spoidła, jak na rycinach. do_ciala() przelicza to na układ postaci.
"""
import functools, hashlib, json, os, pickle, subprocess, sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd, sparse as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cialo import ATLAS, ROB, SCRATCH

PLIK = ATLAS/'dane/nerwy/bryly/mozgowie_objetosc.npz'; OCZKO = .5; POCZ = np.array([0., -134., -72.])           # indeks → mm: POCZ + OCZKO·i
PAMIEC = ROB/'mozgowie'                                                      # policzone siatki (można skasować w każdej chwili)


# ——— wolumen i położenie w głowie ———
@functools.lru_cache(None)
def _w():
    z = np.load(PLIK, allow_pickle=False); return dict(E=z['E'], n=json.loads(str(z['nazwy'])), c=z['c'], lo=z['lo'], H=float(z['H']), N=z['N'].astype(int))
def etykiety():
    """{numer: {en, pl, la, mm3}}"""
    return {int(k): v for k, v in _w()['n'].items()}
@functools.lru_cache(None)
def _numery(): return {v['en']: k for k, v in etykiety().items()}
# często potrzebne zbiory etykiet; w wywołaniach można je podawać tak samo jak pojedynczą nazwę
ZBIORY = {
    'kora': lambda n: any(x in n for x in ('gyrus', 'gyri', 'lobule', 'operculum', 'planum', 'pole', 'cuneus', 'isthmus', 'insula', 'insular', 'piriform')) and 'hippocamp' not in n.split('(')[0].replace('parahippocampal', '').replace('cingulo-parahippocampal', ''),
    'wzgórze': lambda n: n in ('thalamus', 'pulvinar of thalamus', 'anterior nuclear complex of thalamus', 'lateral dorsal nucleus of thalamus', 'mediodorsal nucleus of thalamus', 'reuniens nucleus (medioventral nucleus) of thalamus', 'lateral posterior nucleus of thalamus', 'ventral anterior nucleus of thalamus', 'ventral lateral nucleus of thalamus', 'ventral posterior lateral nucleus', 'ventral posterior medial nucleus', 'centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus', 'midline nuclear complex', 'habenular nuclei'),
    'hipokamp': lambda n: n.endswith('of hippocampus'), 'komora boczna': lambda n: 'lateral ventricle' in n, 'jądro ogoniaste': lambda n: n.endswith('of caudate'), 'skorupa': lambda n: 'putamen' in n, 'gałka blada': lambda n: 'globus pallidus' in n,
    'ciało migdałowate': lambda n: n in ('amygdaloid complex', 'anterior amygdaloid area', 'central nuclear group', 'anterior cortical nucleus', 'posterior cortical nucleus', 'medial nucleus', 'amygdalohippocampal area', 'lateral nucleus', 'basolateral nucleus (basal nucleus)', 'basomedial nucleus (accessory basal nucleus)'),
    'podwzgórze': lambda n: 'HTH' in n or n == 'hypothalamus', 'móżdżek': lambda n: 'cerebell' in n and 'peduncle' not in n, 'komory': lambda n: 'ventricle' in n or n == 'cerebral aqueduct' or 'central canal' in n,
    'śródmózgowie': lambda n: n in ('midbrain tegmentum', 'red nucleus', 'substantia nigra', 'superior colliculus', 'inferior colliculus', 'cerebral peduncle (crus cerebri)', 'pretectal region', 'cerebral aqueduct', 'superior cerebellar peduncle (brachium conjunctivum)'),
    'most': lambda n: n in ('basilar part of pons', 'pontine tegmentum', 'middle cerebellar peduncle'), 'rdzeń przedłużony': lambda n: 'medulla oblongata' in n or n in ('inferior olive', 'inferior cerebellar peduncle'),
}
def numery(*nazwy):
    """nazwy etykiet albo zbiorów (ZBIORY) → numery; '-nazwa' wyłącza"""
    W, bez, N = [], set(), _numery()
    for x in nazwy:
        cel = bez.add if x.startswith('-') else W.append; x = x.removeprefix('-')
        L = [N[x]] if x in N else [k for n, k in N.items() if ZBIORY[x](n)] if x in ZBIORY else None
        if L is None: import difflib; raise KeyError(f'nie ma etykiety {x!r}; podobne: '+', '.join(difflib.get_close_matches(x, [*N, *ZBIORY], 6, .3)))
        for k in L: cel(k)
    return [k for k in dict.fromkeys(W) if k not in bez]
def maska(*nazwy): lut = np.zeros(256, bool); lut[numery(*nazwy)] = True; return lut[_w()['E']]

M = np.array([[1.0476, 0, 0], [0, -.98878, .28452], [0, .31526, .90498]]); T0 = np.array([-.65, -98.775, 1555.54]); AC = np.array([0., 2.5, -5.])          # wolumen (mm) → głowa: część prosta; AC – spoidło przednie w wolumenie
def _splajn(p):
    """gładka poprawka położenia w punktach p (układ postaci po części prostej)"""
    w = _w(); u = (p-w['lo'])/w['H']; i = np.floor(u).astype(int); f = u-i; n, c = w['N'], w['c']; B = [np.stack([(1-f[:, k])**3/6, (3*f[:, k]**3-6*f[:, k]**2+4)/6, (-3*f[:, k]**3+3*f[:, k]**2+3*f[:, k]+1)/6, f[:, k]**3/6], 1) for k in range(3)]; r = np.zeros_like(p)
    for x in range(4):
        for y in range(4):
            for z in range(4): j = np.clip(i+[x, y, z], 0, n-1); r += (B[0][:, x]*B[1][:, y]*B[2][:, z])[:, None]*c[j[:, 0]*n[1]*n[2]+j[:, 1]*n[2]+j[:, 2]]
    r[:, 0] *= 1-np.exp(-((p[:, 0]+.65)/6)**2); return r                       # płaszczyzna pośrodkowa zostaje na miejscu, więc połówki stykają się bez szpary
def _wol_do_ciala(p): p = np.asarray(p, 'f8'); s = np.sign(p[:, 0]); s[s == 0] = 1; q = np.abs(p[:, 0:1]); g = np.hstack([q, p[:, 1:]])@M.T+T0; g = g+_splajn(g); g[:, 0] = -.65+s*(g[:, 0]+.65); return g
def _cialo_do_wol(P, rundy=12):
    P = np.asarray(P, 'f8'); s = np.sign(P[:, 0]+.65); s[s == 0] = 1; C = P.copy(); C[:, 0] = -.65+np.abs(P[:, 0]+.65); g = C.copy()
    for _ in range(rundy): g = C-_splajn(g)
    q = (g-T0)@np.linalg.inv(M).T; q[:, 0] *= s; return q
def do_ciala(P):
    """punkty w układzie mózgowia (mm od spoidła przedniego: x w lewo, y do przodu, z w górę) → układ postaci"""
    P = np.atleast_2d(np.asarray(P, float)); return _wol_do_ciala(P+AC)
def do_mozgowia(P): return _cialo_do_wol(np.atleast_2d(P))-AC
def co_tu(P):
    """nazwy struktur w punktach podanych w układzie postaci"""
    E = _w()['E']; q = _cialo_do_wol(np.atleast_2d(P)); i = np.rint((np.abs(q*[1, 0, 0])+q*[0, 1, 1]-POCZ)/OCZKO).astype(int); ok = ((i >= 0) & (i < E.shape)).all(1); n = etykiety(); return [n[int(E[tuple(a)])]['en'] if o and E[tuple(a)] else '' for a, o in zip(i, ok)]


# ——— siatki ———
def _lap(f, n):
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); W = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)); W.data[:] = 1; return sp.diags(1/np.maximum(np.asarray(W.sum(1)).ravel(), 1))@W
def wygladz(v, f, ile=30, limit=.45, trzymaj=None):
    """wygładzenie bez kurczenia (Taubin); żaden punkt nie odchodzi dalej niż limit mm"""
    W = _lap(f, len(v)); o = v.copy()
    for _ in range(ile):
        for k in (.5, -.53): v = v+k*(W@v-v)
        d = v-o; v = o+d*np.minimum(1, limit/np.maximum(np.linalg.norm(d, axis=1), 1e-9))[:, None]
        if trzymaj is not None: v[trzymaj] = o[trzymaj]
    return v
def normalne(v, f):
    n = np.zeros_like(v, dtype='f8'); q = np.cross(v[f[:, 1]]-v[f[:, 0]], v[f[:, 2]]-v[f[:, 0]]); [np.add.at(n, f[:, k], q) for k in range(3)]; return n/np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]
def uprosc(v, f, ile, normy=None, waga=.3, grupa=None):
    """do ok. `ile` trójkątów z zachowaniem cieniowania (meshoptimizer). grupa: numer części dla każdego trójkąta – granice części zostają wspólne i ciągłe. Zwraca (v, f, n[, grupa])"""
    n = normalne(v, f) if normy is None else normy
    if grupa is not None: k = np.stack([f.ravel(), np.repeat(grupa, 3)], 1); u, i = np.unique(k, axis=0, return_inverse=True); v, n, f, gv = v[u[:, 0]], n[u[:, 0]], i.reshape(-1, 3), u[:, 1]
    p = PAMIEC/f'u{os.getpid()}'; PAMIEC.mkdir(parents=True, exist_ok=True); b = np.concatenate([v.astype('<f4').ravel(), n.astype('<f4').ravel()]).tobytes(); Path(f'{p}.bin').write_bytes(b+f.astype('<u4').tobytes()); Path(f'{p}.json').write_text(json.dumps([dict(v=[0, len(v)], t=[len(b), len(f)], bl=99., w=waga, min=float(ile/len(f)))]))
    subprocess.run(['node', str(Path(__file__).parent/'uprosc.mjs'), str(p)], check=True, cwd=ROB); t = np.frombuffer(Path(f'{p}.wyj.bin').read_bytes(), '<u4').reshape(-1, 3).astype('i8')
    for x in ('.bin', '.json', '.wyj.bin', '.wyj.json'): Path(f'{p}{x}').unlink()
    uz = np.unique(t); m = np.zeros(len(v), 'i8'); m[uz] = np.arange(len(uz)); w = (v[uz], m[t], n[uz]); return w if grupa is None else (*w, gv[uz][m[t][:, 0]])


def _wytnij(m, polowa=False, brzeg=10):
    """wycinek maski z zapasem. Struktura przy płaszczyźnie pośrodkowej jest liczona razem ze swoim odbiciem; polowa=True – zamyka się tuż przed nią (półkula)"""
    if polowa: m = m.copy(); m[0] = False
    q = np.argwhere(m); lo = np.maximum(q.min(0)-brzeg, 0); hi = np.minimum(q.max(0)+brzeg+1, m.shape); s = m[tuple(slice(a, b) for a, b in zip(lo, hi))]; pos = q[:, 0].min() <= 1 and not polowa; k = 0 if lo[0] == 0 and pos else brzeg; s = np.pad(s, ((k, brzeg), (brzeg, brzeg), (brzeg, brzeg))); return s, lo-np.array([k, brzeg, brzeg]), pos
def pole(m, gladko=1.6):
    """gładkie pole maski: > 0 wewnątrz; objętość bryły się nie zmienia, znikają schodki wolumenu"""
    d = np.where(m, nd.distance_transform_edt(m)-.5, .5-nd.distance_transform_edt(~m)).astype('f4'); g = nd.gaussian_filter(np.clip(d, -6, 6), gladko); ile = int(m.sum()); k = np.partition(g.ravel(), g.size-ile)[g.size-ile] if 0 < ile < g.size else 0; return g-float(np.clip(k, -.9, .9))


def _zamek(klucz, licz):
    """policzone raz – wczytane z PAMIECI; zmiana wolumenu albo tego pliku unieważnia wynik"""
    k = hashlib.sha1(repr((klucz, PLIK.stat().st_size, int(PLIK.stat().st_mtime), _wersja())).encode()).hexdigest()[:16]; f = PAMIEC/f'{k}.pkl'
    if f.exists(): return pickle.loads(f.read_bytes())
    w = licz(); PAMIEC.mkdir(parents=True, exist_ok=True); t = f.with_suffix(f'.{os.getpid()}'); t.write_bytes(pickle.dumps(w)); os.replace(t, f); return w
@functools.lru_cache(None)
def _wersja(cz=0): return hashlib.sha1(Path(__file__).read_text().split('# ——— przekroje ———'+chr(10))[cz].encode()).hexdigest()


def siatka(*nazwy, trojkaty=2400, gladko=1.6, okruchy=.04, obie=None, czesci=None, m=None, klucz=None):
    """zamknięta, gładka bryła z etykiet, w układzie postaci. Struktura przechodząca przez linię środkową wychodzi cała (strona 'S'), pozostałe – lewa (strona 'L+P').
    obie=False – sama lewa połowa, zamknięta przy linii środkowej (np. półkula). czesci={'głowa': ['head of caudate'], …} – ta sama powierzchnia podzielona na części ze wspólną granicą: zwraca {część: dict(v, t, n)}. m – własna maska zamiast nazw (wtedy podaj klucz). Zwraca dict(v, t, n, strona)"""
    kl = (nazwy, trojkaty, gladko, okruchy, obie, czesci and tuple((k, tuple(v)) for k, v in czesci.items()), klucz)
    if m is not None and klucz is None: raise ValueError('przy własnej masce podaj klucz= (nazwa wyniku w pamięci)')
    def licz():
        from skimage import measure
        ms = maska(*nazwy) if m is None else m() if callable(m) else m; s, o, pos = _wytnij(ms, obie is False); cala = pos
        if pos: s = np.concatenate([s[1:][::-1], s]); o = o-np.array([s.shape[0]//2, 0, 0])                                # lustro: liczymy na całości, a potem ewentualnie bierzemy połowę
        g = pole(s, gladko); v, f, *_ = measure.marching_cubes(g, 0.); f = f[:, ::-1]                                             # trójkąty na zewnątrz
        import trimesh; K = trimesh.Trimesh(v, f, process=False).split(only_watertight=False); mx = max(len(k.faces) for k in K); K = [k for k in K if len(k.faces) >= okruchy*mx]; v = np.concatenate([k.vertices for k in K]); od = np.cumsum([0]+[len(k.vertices) for k in K]); f = np.concatenate([k.faces+a for k, a in zip(K, od)])
        P = v*OCZKO+o*OCZKO+POCZ
        if np.einsum('ij,ij->i', P[f[:, 0]], np.cross(P[f[:, 1]], P[f[:, 2]])).sum() < 0: f = f[:, ::-1]
        w = wygladz(P, f, 24, .4)
        if czesci:
            nr = np.zeros(len(f), int); r = w[f].mean(1)-normalne(w, f)[f].mean(1)*.9; I = (np.abs(r*[1, 0, 0])+r*[0, 1, 1]-POCZ)/OCZKO; naj = np.full(len(f), -9., 'f4')
            for k, L in enumerate(czesci.values()): p = nd.gaussian_filter(maska(*L).astype('f4'), 1.6); q = nd.map_coordinates(p, I.T, order=1); lep = q > naj; nr[lep] = k; naj[lep] = q[lep]
            nr = _wygladz_podzial(w, f, nr)
        P = _wol_do_ciala(w); odwr = np.linalg.det(M) < 0; f = f[:, ::-1] if odwr else f; n = normalne(P, f)
        if not czesci: a, b, c = uprosc(P, f, trojkaty, n) if len(f) > trojkaty else (P, f, n); return dict(v=a, t=b, n=c, strona='S' if cala else 'L+P')
        a, b, c, g = uprosc(P, f, trojkaty, n, grupa=nr); return {k: _czesc(a, b, c, g == i, 'S' if cala else 'L+P') for i, k in enumerate(czesci) if (g == i).any()}
    return _zamek(('siatka',)+kl, licz)
def _czesc(v, f, n, ktore, strona): t = f[ktore]; uz = np.unique(t); m = np.zeros(len(v), 'i8'); m[uz] = np.arange(len(uz)); return dict(v=v[uz], t=m[t], n=n[uz], strona=strona, czesc=1)
def _wygladz_podzial(v, f, nr, rundy=10):
    """granice części bez ząbków: każdy trójkąt przyjmuje numer większości sąsiadów"""
    e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); t = np.tile(np.arange(len(f)), 3); o = np.lexsort((e[:, 1], e[:, 0])); e, t = e[o], t[o]; r = (e[1:] == e[:-1]).all(1); a, b = t[:-1][r], t[1:][r]; A = sp.csr_matrix((np.ones(2*len(a)), (np.r_[a, b], np.r_[b, a])), (len(f),)*2)+sp.eye(len(f))*.5; A = A@A
    for _ in range(rundy): H = A@sp.csr_matrix((np.ones(len(f)), (np.arange(len(f)), nr)), (len(f), nr.max()+1)); nr = np.asarray(H.argmax(1)).ravel()
    return nr


# ——— przekroje ———
def plaszczyzna(czolowy=None, poziomy=None, strzalkowy=None, pochyl=0., od_tylu=False):
    """cięcie jak na rycinach: czolowy/poziomy/strzalkowy = mm od spoidła przedniego (do przodu, w górę, w lewo). pochyl – stopnie (przekrój pnia: czolowy=…, pochyl=-90…). Zwraca dict(p, n, u, v, az, el) w układzie postaci; n pokazuje ku patrzącemu – ta strona znika.
    Czołowy ogląda się od przodu (od_tylu=True – od tyłu), poziomy od góry z czołem u góry obrazu, strzałkowy od strony przyśrodkowej na lewą półkulę"""
    J = lambda w: (lambda q: q/np.linalg.norm(q))(np.asarray(w, float)@M.T); r = np.radians(pochyl); obr = lambda w: np.array([w[0], w[1]*np.cos(r)-w[2]*np.sin(r), w[1]*np.sin(r)+w[2]*np.cos(r)])
    if czolowy is not None: s = -1 if od_tylu else 1; q, u, v = (0, czolowy, 0), (s, 0, 0), obr((0, 0, 1.))
    elif poziomy is not None: q, u, v = (0, 0, poziomy), (-1., 0, 0), obr((0, 1., 0))
    else: q, u, v = (strzalkowy, 0, 0), (0, -1., 0) if not od_tylu else (0, 1., 0), (0, 0, 1.)
    p = do_ciala([q])[0]; u, v = J(u), J(v); v = v-u*(u@v); v /= np.linalg.norm(v); n = np.cross(u, v); az = float(np.degrees(np.arctan2(n[0], -n[1]))) if np.hypot(*n[:2]) > .35 or poziomy is None else 180.; return dict(p=[round(float(x), 2) for x in p], n=[round(float(x), 4) for x in n], u=u, v=v, az=round(az, 1), el=round(float(np.degrees(np.arcsin(n[2]))), 1))


# pola na przekrojach, wspólne dla wszystkich okolic: nazwa z rejestru → (etykiety wolumenu, barwa). Ta sama struktura ma w całym atlasie ten sam kolor; z niej też bierze barwę O.z_mozgowia. Kolejność ma znaczenie: etykieta trafia do pierwszego pola, które ją wymienia
_t = lambda n, b: (f'{n} torebki wewnętrznej', ([f'{n} torebki wewnętrznej'], b))
POLA = dict([('jądro ogoniaste', (['jądro ogoniaste'], '#9A78EA')), ('skorupa', (['skorupa'], '#C584DF')), ('gałka blada boczna', (['external segment of globus pallidus'], '#F2AFD6')), ('gałka blada przyśrodkowa', (['internal segment of globus pallidus'], '#E584BC')), ('przedmurze', (['claustrum'], '#6F57CC')),
    ('jądro półleżące', (['nucleus accumbens'], '#7A70E2')), ('ciało migdałowate', (['ciało migdałowate', 'guzek migdałowaty'], '#A85BB0')), ('istota bezimienna', (['istota bezimienna'], '#CBB4EC')), ('pasma istoty szarej między jądrem ogoniastym a skorupą', (['pasma istoty szarej między jądrem ogoniastym a skorupą'], '#B07DE2')), ('jądro prążka krańcowego', (['bed nucleus of stria terminalis'], '#8A66CF')),
    _t('odnoga przednia', '#FFD56B'), _t('kolano', '#CC661C'), _t('odnoga tylna', '#F6B831'), _t('część nadsoczewkowa', '#FFEBAE'), _t('część zasoczewkowa', '#E28F1C'), _t('część podsoczewkowa', '#A3501F'), ('torebka zewnętrzna', (['torebka zewnętrzna'], '#F1BE4C')), ('torebka ostatnia', (['torebka ostatnia'], '#F7D98C')), ('wieniec promienisty', (['wieniec promienisty'], '#FBEBC4')), ('promienistość wzrokowa', (['optic radiation'], '#F8E3B0')),
    ('ciało modzelowate', (['corpus callosum'], '#F1BE4C')), ('sklepienie', (['fornix'], '#E9B048')), ('spoidło przednie', (['anterior commissure'], '#E9A92B')), ('pasmo wzrokowe', (['optic tract'], '#E9A92B')), ('prążek krańcowy', (['prążek krańcowy'], '#E09B2F')), ('pęczek suteczkowo-wzgórzowy', (['mammillothalamic tract'], '#F4CF7E')), ('odnogi mózgu', (['cerebral peduncle (crus cerebri)'], '#F0C469')),
    ('wzgórze', (['wzgórze'], '#8C8CEC')), ('ciało kolankowate boczne', (['dorsal lateral geniculate nucleus'], '#6E7BDD')), ('ciało kolankowate przyśrodkowe', (['medial geniculate nuclei'], '#9AA4F2')), ('jądro niskowzgórzowe', (['subthalamic nucleus'], '#B79BF0')), ('podwzgórze', (['podwzgórze'], '#D6B9EF')), ('pole przedwzrokowe', (['preoptic region of HTH'], '#D6B9EF')), ('szyszynka', (['pineal body'], '#D58FB4')),
    ('hipokamp', (['hipokamp'], '#B4A9F1')), ('wyspa', (['short insular gyri', 'long insular gyri', 'limen insula'], '#A58AD8')), ('przegroda prawdziwa', (['septal nuclei'], '#CDB8F0')),
    ('komora boczna', (['komora boczna'], '#7CC7DC')), ('komora trzecia', (['third ventricle'], '#5FB4D6')), ('wodociąg mózgu', (['cerebral aqueduct'], '#5FB4D6')), ('komora czwarta', (['fourth ventricle'], '#5FB4D6')),
    ('istota czarna', (['substantia nigra'], '#6B559F')), ('jądro czerwienne', (['red nucleus'], '#D891B6')), ('jądro oliwki', (['inferior olive'], '#B97BC6')), ('jądra móżdżku', (['cerebellar deep nuclei'], '#9A78EA')), ('konar górny móżdżku', (['superior cerebellar peduncle (brachium conjunctivum)'], '#F1BE4C')), ('konar środkowy móżdżku', (['middle cerebellar peduncle'], '#F7D98C')), ('konar dolny móżdżku', (['inferior cerebellar peduncle'], '#E09B2F')),
    ('śródmózgowie', (['śródmózgowie'], '#C9B6EE')), ('most', (['most'], '#C9B6EE')), ('rdzeń przedłużony', (['rdzeń przedłużony'], '#C9B6EE')), ('móżdżek', (['móżdżek'], '#C0ABE8'))])
def barwa(nazwa):
    """wspólna barwa struktury (None, gdy jej nie ma w POLA)"""
    return POLA.get(nazwa, (None, None))[1]


def przekroj(pl, spis, tlo=(('kora', ['kora']), ('istota-biala', None)), oczko=.25, gladko=.62, najmniej=1.2):
    """rysunek przekroju: dla każdej struktury jej pole na płaszczyźnie pl. spis: {nazwa: [etykiety]} od najważniejszej (ta sama etykieta trafia do pierwszej); tlo: reszta (None = wszystko, czego nikt nie wziął).
    Zwraca [dict(nazwa, str, v, t, pkt, obrys)] – płaskie siatki w układzie postaci, osobno lewa i prawa strona; struktury pośrodkowe w całości"""
    from skimage import measure
    import shapely as sh
    E = _w()['E']; et = etykiety(); p, n, u, v = (np.asarray(pl[k], float) for k in ('p', 'n', 'u', 'v')); R = np.array([-112., 112.]); U, V = np.meshgrid(np.arange(*R, oczko), np.arange(*R, oczko), indexing='ij'); P = p+U.reshape(-1, 1)*u+V.reshape(-1, 1)*v; q = _szybko(U, V, p, u, v, oczko); lewa = (P[:, 0] > -.65).reshape(U.shape)
    i = np.rint((np.abs(q*[1, 0, 0])+q*[0, 1, 1]-POCZ)/OCZKO).astype(int); ok = ((i >= 0) & (i < E.shape)).all(1); L = np.zeros(len(i), 'i4'); L[ok] = E[tuple(i[ok].T)]; L = L.reshape(U.shape); wziete = np.zeros(256, int); N = [None]
    for k, e in [*spis.items(), *tlo]:
        nr = [a for a in (numery(*e) if e is not None else [a for a in et if not wziete[a]]) if not wziete[a]]; wziete[nr] = len(N); N.append(k)
    K = wziete[L]; s = gladko/oczko; br = np.zeros(len(i), 'f4'); br[ok] = _bruzdy()[tuple(i[ok].T)]; br = nd.gaussian_filter(br.reshape(U.shape), .28/oczko)                 # linie bruzd, których brzegi się stykają
    Q = np.stack([nd.gaussian_filter((K == j).astype('f4'), s)*(1.22 if j == 0 else 1) for j in range(len(N))]);      # wąskie bruzdy zostają otwarte
    Q[0] += br*1.5; naj = np.sort(Q, 0)[-2:]; W = []
    cale = Q.argmax(0) > 0; kolo = np.hypot(*np.ogrid[-8:9, -8:9]) <= 1.9/oczko; kj = N.index('kora') if 'kora' in N else -1; szczel = nd.binary_closing(cale, kolo) & ~cale; dz, ile_ = nd.label(nd.binary_fill_holes(cale | szczel) & ~cale & ~szczel); szczel &= (bk := nd.distance_transform_edt(Q.argmax(0) != kj)*oczko) < 2.4; szczel |= (np.bincount(dz.ravel(), minlength=ile_+1)*oczko**2 < 40)[dz] & (dz > 0) & (bk < 5); szczel = nd.gaussian_filter(nd.binary_dilation(szczel, iterations=2).astype('f4'), 1.)-.5          # wąskie bruzdy (do 3,8 mm) i małe otwory: siatka kory przykrywa je, a na zdjęciu są ciemną szczeliną
    for j in range(1, len(N)):
        if (K == j).sum()*oczko**2 < najmniej: continue
        m = Q[j]-np.where(Q[j] >= naj[1], naj[0], naj[1])                                                          # > 0 tam, gdzie ta struktura wygrywa; sąsiednie granice wypadają w tym samym miejscu
        for strona, war in (('L', lewa), ('P', ~lewa)):
            pol = np.where(war, m, -1.); pel = np.where(war, np.maximum(m, szczel), -1.) if j == kj else None
            if (pol > 0).sum()*oczko**2 < najmniej: continue
            czesci = _wielokaty(pol, oczko); siatka_ = czesci if pel is None else _wielokaty(pel, oczko)
            if not czesci: continue
            vv, tt, o, pk, ob = [], [], 0, [], []
            for g in sorted(czesci, key=lambda g: -g.area): ob += [np.asarray(r.coords) for r in (g.exterior, *g.interiors)]; pk += _wnetrze(g, oczko)
            for g in sorted(siatka_, key=lambda g: -g.area):
                h = g.buffer(.15/oczko, join_style='mitre', mitre_limit=1.5); T = sh.constrained_delaunay_triangles(h if h.geom_type == 'Polygon' and h.is_valid else g);           # pola zachodzą na siebie, więc na styku nic nie prześwituje
                A = np.array([np.asarray(x.exterior.coords)[:3] for x in T.geoms])
                if not len(A): continue
                x, ix = np.unique(A.reshape(-1, 2).round(5), axis=0, return_inverse=True); vv.append(x); tt.append(ix.reshape(-1, 3)+o); o += len(x)
            f = lambda c: p+((c[:, :1]-1)*oczko+R[0])*u+((c[:, 1:2]-1)*oczko+R[0])*v; vv = np.concatenate(vv); tt = np.concatenate(tt); X = f(vv); zn = np.einsum('ij,j->i', np.cross(X[tt[:, 1]]-X[tt[:, 0]], X[tt[:, 2]]-X[tt[:, 0]]), n) < 0; tt[zn] = tt[zn][:, ::-1]; W.append(dict(nazwa=N[j], str=strona, v=X, t=tt, pkt=f(np.array(pk)), obrys=[f(c) for c in ob], pole=float(sum(g.area for g in czesci)*oczko**2)))
    return W
def _wielokaty(pol, oczko):
    """wielokąty (w pikselach) obszaru, w którym pole jest dodatnie"""
    from skimage import measure; import shapely as sh
    G = [sh.Polygon(c) for c in measure.find_contours(np.pad(pol, 1, constant_values=-1.), 0.) if len(c) > 8]; G = [g if g.is_valid else g.buffer(0) for g in G]; G = sorted((g for g in G if g.area*oczko**2 > .35), key=lambda g: -g.area); F = None
    for g in G: F = g if F is None else F.symmetric_difference(g)
    if F is None: return []
    F = F.simplify(.05/oczko*1.2).buffer(0); return [g for g in (F.geoms if hasattr(F, 'geoms') else [F]) if g.geom_type == 'Polygon' and g.area*oczko**2 > .35]
@functools.lru_cache(None)
def _bruzdy():
    """miejsca, w których stykają się dwa brzegi bruzdy: odległość od istoty białej ma tam grzbiet"""
    def licz(): kora = maska('kora'); d = nd.distance_transform_edt(kora | (_w()['E'] == 0)).astype('f4')*OCZKO; g = np.gradient(nd.gaussian_filter(d, .7), OCZKO); return kora & (np.sqrt(sum(x*x for x in g)) < .5) & (d > 1.5)
    return _zamek(('bruzdy', 2), licz)
def _szybko(U, V, p, u, v, oczko, co=12):
    """to samo co _cialo_do_wol dla punktów płaszczyzny, ale liczone co 3 mm i dopełnione gładką interpolacją"""
    x, y = U[:, 0], V[0]; kx, ky = np.arange(0, len(x)+co, co), np.arange(0, len(y)+co, co); X, Y = np.meshgrid(x[0]+kx*oczko, y[0]+ky*oczko, indexing='ij'); P = p+X.reshape(-1, 1)*u+Y.reshape(-1, 1)*v; s = np.where(P[:, 0] >= -.65, 1., -1.); q = _cialo_do_wol(np.stack([-.65+np.abs(P[:, 0]+.65), P[:, 1], P[:, 2]], 1), 9).reshape(*X.shape, 3)
    ix = np.stack(np.meshgrid(np.arange(len(x))/co, np.arange(len(y))/co, indexing='ij')).reshape(2, -1); W = np.stack([nd.map_coordinates(q[..., k], ix, order=1) for k in range(3)], 1); return W
def _wnetrze(g, oczko, ile=5):
    """miejsca na kropkę napisu: środki najgrubszych miejsc pola, od najlepszego"""
    from shapely.ops import polylabel
    import shapely as sh
    W = []; r = g
    for _ in range(ile):
        try: c = polylabel(r, 2.5)
        except Exception: break
        d = r.exterior.distance(c) if r.geom_type == 'Polygon' else 0; W.append((c.x, c.y)); r = r.difference(c.buffer(max(3.2*d, 14))); r = max(r.geoms, key=lambda q: q.area) if hasattr(r, 'geoms') and len(r.geoms) else r
        if r.is_empty or r.geom_type != 'Polygon' or r.area*oczko**2 < 2: break
    return W or [(g.representative_point().x, g.representative_point().y)]


def srodek(*nazwy, x=None, y=None, z=None, grub=1.):
    """środek struktury (albo jej plasterka na podanym x/y/z – mm w układzie mózgowia) w układzie postaci: punkt, przez który ma przejść droga"""
    q = np.argwhere(maska(*nazwy))*OCZKO+POCZ-AC
    for k, w in enumerate((x, y, z)):
        if w is not None: q = q[np.abs(q[:, k]-w) < grub]
    if not len(q): raise ValueError(f'{nazwy}: nic nie ma na tym poziomie')
    c = q.mean(0); return do_ciala([q[np.argmin(((q-c)**2).sum(1))]])[0]


def blaszka(*nazwy, od=(), grub=1.6, odstep=.3, najdalej=5., strona='bok', trojkaty=2600, gladko=1.3):
    """cienka, równa warstwa przylegająca do powierzchni struktury, od strony innej struktury (od=): np. torebka zewnętrzna na bocznej powierzchni skorupy. Do pokazania w bryłach; na przekrojach zostaje dokładny kształt z wolumenu"""
    def m():
        a, b = maska(*nazwy), maska(*od); s, o, _ = _wytnij(a, brzeg=16); lo = np.maximum(o, 0); w = tuple(slice(p, p+q) for p, q in zip(lo, np.array(s.shape)-(lo-o))); a, b = a[w], b[w]; da, ia = nd.distance_transform_edt(~a, return_indices=True); db = nd.distance_transform_edt(~b)*OCZKO; da = da*OCZKO; bok = np.indices(a.shape)[0]-ia[0] > .35*np.maximum(da/OCZKO, 1); g = nd.gaussian_filter(((db < najdalej) & (da < 4)).astype('f4'), 2.2) > .4; r = np.zeros(_w()['E'].shape, bool); r[w] = (da > odstep) & (da <= odstep+grub) & bok & g & ~b; return r
    return siatka(m=m, klucz=('blaszka', nazwy, od, grub, odstep, najdalej), trojkaty=trojkaty, gladko=gladko, okruchy=.2)
def srodek_rzutu(*nazwy):
    """(y, z) środka struktury w rzucie z boku, w układzie mózgowia"""
    q = np.argwhere(maska(*nazwy).any(0))*OCZKO+POCZ[1:]-AC[1:]; return q.mean(0)
def kat_wlokien(v, sr, od=-40., do=230.):
    """współrzędna włókien promienistych (w= w bryla): kąt wokół środka sr w rzucie z boku, 0–1"""
    q = do_mozgowia(v); k = np.degrees(np.arctan2(q[:, 2]-sr[1], -(q[:, 1]-sr[0]))); return (np.where(k < od, k+360, k)-od)/(do-od)
def wachlarz(arkusz, rdzen, sr, ile=150, od=-30., do=178., r=(.55, .2), rozchyl=6., luk=17., rng=7):
    """wieniec włókien biegnących promieniście od brzegu blaszki rdzen ku korze, po powierzchni arkusza (etykieta wolumenu, np. 'wieniec promienisty'): osie gotowe dla rury(). Włókna na przemian odchylają się ku ścianie przyśrodkowej i ku sklepistości półkuli, a ku końcowi opadają łukiem do przodu i do tyłu"""
    a, b = maska(*arkusz), maska(*rdzen); c = a | b; x = np.arange(c.shape[0])[:, None, None]; n = c.sum(0).astype('f4'); s = (c*x).sum(0).astype('f4'); X = nd.gaussian_filter(s, 5)/np.maximum(nd.gaussian_filter(n, 5), 1e-6)*OCZKO; A, B = nd.binary_opening(a.any(0), iterations=2), b.any(0); los = np.random.default_rng(rng); W = []
    for i, k in enumerate(np.linspace(od, do, ile)):
        ro = np.arange(4, 90, .5); k = np.radians(k+los.uniform(-.5, .5)-luk*np.cos(np.radians(k))*np.clip((ro-26)/50, 0, 1)**1.6); y, z = sr[0]-ro*np.cos(k), sr[1]+ro*np.sin(k); j = np.rint((np.stack([y, z], 1)+AC[1:]-POCZ[1:])/OCZKO).astype(int); ok = ((j >= 0) & (j < A.shape)).all(1); y, z, j, ro = y[ok], z[ok], j[ok], ro[ok]; wb = B[tuple(j.T)]; wa = A[tuple(j.T)]
        if not wb.any() or not wa.any(): continue
        p0 = np.nonzero(wb)[0].max(); p1 = np.nonzero(wa)[0].max()
        if p1-p0 < 10: continue
        p1 = int(p0+(p1-p0)*los.uniform(.9, 1.)); q = np.linspace(max(0, p0-6), p1, 9).astype(int); u = np.linspace(0, 1, 9); znak = 1 if i % 2 else -1; xx = X[tuple(j[q].T)]+znak*(rozchyl*u**2.2+.45); W.append((do_ciala(np.stack([xx, y[q], z[q]], 1)), np.linspace(r[0], r[1], 9)))
    return W
def rury(osie, r=None, boki=8, krok=1.2):
    """zamknięte rurki wzdłuż osi [(punkty, promienie), …] jako jedna siatka – drobne naczynia i pęczki, które nie są nerwami"""
    from nerwy import krzywa; V, T, o = [], [], 0; a = np.linspace(0, 2*np.pi, boki, endpoint=False)
    for P, rr in osie:
        P = krzywa(np.asarray(P, float), krok); R = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(rr))), np.atleast_1d(rr)) if r is None else np.full(len(P), r); X = np.gradient(P, axis=0); X /= np.maximum(np.linalg.norm(X, axis=1), 1e-9)[:, None]; n = np.cross(X[0], [.3, .5, .8]); m = len(P); W = []
        for i in range(m): n = n-X[i]*(n@X[i]); n /= max(np.linalg.norm(n), 1e-9); b = np.cross(X[i], n); W.append(P[i]+R[i]*(np.cos(a)[:, None]*n+np.sin(a)[:, None]*b))
        i, j = np.arange(m-1)[:, None]*boki, np.arange(boki)[None]; k = (j+1) % boki; F = [np.stack([i+j, i+k, i+boki+j], -1).reshape(-1, 3), np.stack([i+k, i+boki+k, i+boki+j], -1).reshape(-1, 3), np.stack([np.full(boki, m*boki), k[0], j[0]], 1), np.stack([np.full(boki, m*boki+1), (m-1)*boki+j[0], (m-1)*boki+k[0]], 1)]; V += [*W, P[:1]-X[0]*R[0]*.6, P[-1:]+X[-1]*R[-1]*.6]; T.append(np.concatenate(F)+o); o += m*boki+2
    v, t = np.concatenate(V), np.concatenate(T); return v, t, normalne(v, t)


def siatka_lekka(klucz, poziom='m', strona='L'):
    """gotowa siatka ze zbioru `lekkie` (S/nerw/atlas/zrodla_modeli/lekkie: Allen, Harvard AAN), dosunięta tak samo jak wolumen. Zwykle wystarcza siatka(); to jest dla brył spoza wolumenu, np. drobnych jąder pnia. klucz – pole „klucz” w spis.json; strona='S' – bryła pośrodkowa w całości"""
    kat = SCRATCH/'nerw/atlas/zrodla_modeli/lekkie'; f = next(kat.glob(f'*/{klucz}_{poziom}.obj')); v, t = [], []
    for w in f.read_text().splitlines():
        if w[:2] == 'v ': v.append([float(x) for x in w.split()[1:4]])
        elif w[:2] == 'f ': t.append([int(x.split('/')[0])-1 for x in w.split()[1:4]])
    v, t = np.array(v), np.array(t); s = v[t][:, :, 0].mean(1); t = t[s > -.7] if strona == 'L' else t[s < -.7] if strona == 'P' else t; uz = np.unique(t); m = np.zeros(len(v), int); m[uz] = np.arange(len(uz)); v, t = v[uz], m[t]
    C = v.copy(); z = np.where(v[:, 0] < -.7, -1, 1); C[:, 0] = -.65+np.abs(v[:, 0]+.7); g = C+_splajn(C); g[:, 0] = -.65+z*(g[:, 0]+.65); return dict(v=g, t=t, n=normalne(g, t), strona={'L': 'L+P', 'P': 'P'}.get(strona, 'S'), zr='aan' if 'aan' in f.parent.name else 'allen')


if __name__ == '__main__':
    A = sys.argv[1:]
    if not A or A[0] == 'szukaj':
        import unicodedata; b = lambda t: unicodedata.normalize('NFKD', t.lower().replace('ł', 'l')).encode('ascii', 'ignore').decode(); wz = b(' '.join(A[1:]))
        for z in ZBIORY:
            if wz in b(z): print(f'  zbiór „{z}”: '+', '.join(etykiety()[k]['en'] for k in numery(z))[:300])
        for k, v in etykiety().items():
            if wz in b(f"{v['en']} {v['pl']} {v['la']}"): c = srodek(v['en']).round(); print(f"  {v['en']:58} {v['pl'] or '–':44} {v['mm3']:>7} mm³ (obie strony)  środek {tuple(int(x) for x in c)}")
    elif A[0] == 'przekroj':
        import re; from PIL import Image, ImageDraw; o = A[A.index('-o')+1] if '-o' in A else str(PAMIEC/'przekroj.png'); a = {m[1]: float(m[2]) for x in A if (m := re.match(r'(czolowy|poziomy|strzalkowy|pochyl)=(-?[\d.]+)', x))}; W = przekroj(plaszczyzna(**a), {v['pl'] or v['en']: [v['en']] for v in etykiety().values() if 'gyr' not in v['en'] and 'white matter' not in v['en']}); pl = plaszczyzna(**a); k = 5; im = Image.new('RGB', (1000, 1000), '#F6F2FB'); d = ImageDraw.Draw(im); f = lambda X: [tuple(q) for q in np.stack([(X-pl['p'])@pl['u']*k+500, 500-(X-pl['p'])@pl['v']*k], 1)]; rng = np.random.default_rng(4)
        for w in sorted(W, key=lambda w: -w['pole']): c = (252, 248, 240) if w['nazwa'] == 'istota-biala' else (190, 178, 214) if w['nazwa'] == 'kora' else tuple(int(x) for x in rng.integers(110, 235, 3)); [d.polygon(f(w['v'][t]), fill=c) for t in w['t']]
        for w in W:
            if w['str'] == 'L' and w['nazwa'] not in ('kora', 'istota-biala'): x, y = f(w['pkt'][:1])[0]; d.text((x, y), w['nazwa'][:30], fill=(40, 20, 80))
        im.save(o); print(o)
