#!/usr/bin/env python3
"""TKANKI: naturalne barwy struktur mózgowia i obraz powierzchni cięcia – przekrój ma wyglądać jak plaster prawdziwego mózgu, a nie jak kolorowanka (WIZJA.md, p. 20).

  barwa_tkanki('skorupa')     – naturalna barwa bryły z materiałem 'tkanka'
  obraz(pl, W)                – fotografia cięcia: jedno zdjęcie na cały przekrój, policzone z tych samych etykiet co pola (pola służą odtąd do dotykania i podświetlania)
  python3 narzedzia/mozgowie_tkanka.py czolowy=-10.5 -o /tmp/a.png      # sam obraz, bez atlasu – do strojenia

Co jest na obrazie: istota szara i biała w barwach świeżego preparatu, kora z jaśniejszą warstwą zewnętrzną, włókna istoty białej (biegną od ciała modzelowatego i torebki wewnętrznej ku korze), pęczki włókien w jądrach,
drobne przecięte naczynia, komory jako ciemne zagłębienia ze splotem naczyniówkowym, cienka linia opony na brzegu. Drobne ziarno i wilgotny połysk dodaje karta graficzna (silnik/src/tkanka.js)."""
import io, sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd, sparse as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
import mozgowie as M

WERSJA = __import__('hashlib').sha1(Path(__file__).read_bytes()).hexdigest()[:12]             # zmiana tego pliku robi zdjęcia od nowa
PX = .1                                                                      # mm na piksel obrazu
# ——— barwy tkanek: jedna tabela dla przekrojów i brył. Kolejność ma znaczenie tylko przy etykietach należących do kilku zbiorów (wygrywa pierwszy wiersz) ———
# nazwa: (rodzaj, barwa, etykiety albo zbiory wolumenu). Rodzaje: szara, kora, prazkowie (szara z pęczkami włókien), biala, zbita (gęste pęczki, najjaśniejsze), mieszana (pień), jama (komory)
TKANKI = {
    'istota czarna': ('szara', '#6A5650', ['substantia nigra']), 'jądro czerwienne': ('szara', '#D0957F', ['red nucleus']), 'jądro niskowzgórzowe': ('szara', '#AF8676', ['subthalamic nucleus']),
    'jądro ogoniaste': ('szara', '#AD8576', ['jądro ogoniaste']), 'skorupa': ('prazkowie', '#AB8273', ['skorupa']), 'jądro półleżące': ('szara', '#AE8778', ['nucleus accumbens']), 'pasma istoty szarej między jądrem ogoniastym a skorupą': ('szara', '#BD988A', ['pasma istoty szarej między jądrem ogoniastym a skorupą']),
    'gałka blada boczna': ('prazkowie', '#CBA290', ['external segment of globus pallidus']), 'gałka blada przyśrodkowa': ('prazkowie', '#D3AF9B', ['internal segment of globus pallidus']), 'gałka blada': ('prazkowie', '#CFA895', []),
    'przedmurze': ('szara', '#B08A7D', ['claustrum']), 'ciało migdałowate': ('szara', '#BF998B', ['ciało migdałowate', 'guzek migdałowaty']), 'istota bezimienna': ('szara', '#C8A797', ['istota bezimienna', 'istota dziurkowana przednia', 'basal forebrain']), 'jądro prążka krańcowego': ('szara', '#C2A091', ['bed nucleus of stria terminalis']), 'przegroda prawdziwa': ('szara', '#CDB09F', ['septal nuclei']),
    'jądra przednie wzgórza': ('szara', '#B58E7D', ['anterior nuclear complex of thalamus', 'lateral dorsal nucleus of thalamus']), 'jądro przyśrodkowe wzgórza': ('szara', '#B99281', ['mediodorsal nucleus of thalamus', 'midline nuclear complex', 'reuniens nucleus (medioventral nucleus) of thalamus']), 'jądro środkowo-pośrodkowe': ('szara', '#B8937F', ['centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus']),
    'poduszka wzgórza': ('szara', '#C09A88', ['pulvinar of thalamus']), 'uzdeczka': ('szara', '#C9A48F', ['habenular nuclei']), 'wzgórze': ('szara', '#C8A391', ['wzgórze']), 'warstwa niepewna': ('szara', '#D2B29F', ['zona incerta']),
    'jądro brzuszne przednie': ('szara', '#B38D7C', []), 'jądro brzuszne pośrednie': ('szara', '#D2B09E', []), 'jądro brzuszne tylno-boczne': ('szara', '#C09887', []), 'jądro brzuszne tylno-przyśrodkowe': ('szara', '#AB8471', []), 'jądro łukowate dodatkowe': ('szara', '#9F7967', []), 'jądro boczne tylne': ('szara', '#D8B8A6', []), 'jądro boczne grzbietowe': ('szara', '#BC9786', []), 'jądro siatkowate wzgórza': ('szara', '#D3B7A6', []),
    'jądro przykomorowe': ('szara', '#C89C8C', []), 'przysadka': ('szara', '#B87B69', []), 'wzgórki górne': ('mieszana', '#E1C9B6', []), 'wzgórki dolne': ('mieszana', '#E1C9B6', []), 'przegroda przezroczysta': ('zbita', '#EAD9CB', []), 'splot naczyniówkowy komory trzeciej': ('szara', '#B4685C', []), 'splot naczyniówkowy komory bocznej': ('szara', '#B4685C', []), 'tkanka naczyniówkowa komory trzeciej': ('szara', '#D9A79A', []), 'płat przedni przysadki': ('szara', '#B26F5D', []), 'płat tylny przysadki': ('szara', '#DCC4AE', []), 'lejek': ('szara', '#CBA896', []), 'szypuła przysadki': ('szara', '#CDAC9A', []), 'przepona siodła': ('zbita', '#E8DAD0', []),
    'jądro przednio-brzuszne': ('szara', '#B98F7E', []), 'jądro przednio-grzbietowe': ('szara', '#CBA594', []), 'jądro poduszki przyśrodkowe': ('szara', '#BD9583', []), 'jądro poduszki boczne': ('szara', '#D0AD9B', []), 'jądro poduszki dolne': ('szara', '#AC8674', []), 'jądro poduszki przednie': ('szara', '#C7A290', []), 'jądra pośrodkowe wzgórza': ('szara', '#D5B8A6', []), 'jądro łączące': ('szara', '#C6A491', []), 'warstwa obwodowa wzgórza': ('zbita', '#F6EBDE', []),
    'ciało kolankowate boczne': ('szara', '#B08B7D', ['dorsal lateral geniculate nucleus']), 'ciało kolankowate przyśrodkowe': ('szara', '#BC9887', ['medial geniculate nuclei']), 'podwzgórze': ('szara', '#C7A393', ['podwzgórze']), 'szyszynka': ('szara', '#B5836F', ['pineal body']),
    'hipokamp': ('szara', '#BF998B', ['hipokamp']), 'opuszka węchowa': ('szara', '#C5A08F', ['olfactory bulb', 'anterior olfactory nucleus']),
    'komora': ('jama', '#4A3532', ['komory', 'atrium of lateral ventricle']),
    'torebka wewnętrzna': ('zbita', '#F9EFE4', [f'{k} torebki wewnętrznej' for k in ('odnoga przednia', 'kolano', 'odnoga tylna', 'część nadsoczewkowa', 'część zasoczewkowa', 'część podsoczewkowa')]), 'ciało modzelowate': ('zbita', '#F9F0E5', ['corpus callosum']), 'sklepienie': ('zbita', '#F7ECDF', ['fornix']),
    'pęczki istoty białej': ('zbita', '#F5EADC', ['anterior commissure', 'mammillothalamic tract', 'optic tract', 'olfactory tract', 'prążek krańcowy', 'torebka zewnętrzna', 'torebka ostatnia', 'cerebral peduncle (crus cerebri)', 'blaszka rdzenna boczna jądra soczewkowatego', 'blaszka rdzenna przyśrodkowa jądra soczewkowatego', 'superior cerebellar peduncle (brachium conjunctivum)', 'middle cerebellar peduncle', 'inferior cerebellar peduncle']),
    'istota biała półkul': ('biala', '#F3E4D6', ['white matter of forebrain', 'wieniec promienisty', 'optic radiation', 'blaszka przytwierdzona']), 'istota biała móżdżku': ('biala', '#EEDECC', ['white matter of hindbrain']),
    'kora móżdżku': ('szara', '#C39B8B', ['móżdżek']), 'jądra móżdżku': ('szara', '#C5A290', ['cerebellar deep nuclei']), 'jądro oliwki': ('szara', '#BD9785', ['inferior olive']),
    'śródmózgowie': ('mieszana', '#D6BDA9', ['śródmózgowie', 'pretectal region']), 'most': ('mieszana', '#DCC6B2', ['most']), 'rdzeń przedłużony': ('mieszana', '#DDC8B4', ['rdzeń przedłużony']),
    'kora': ('kora', '#C6A194', ['kora']),
}
# powierzchnia pnia: włókna na wierzchu są jaśniejsze, wypukłości nad jądrami szarawe, bruzdy ciemne
TKANKI.update({k: ('mieszana', b, []) for b, L in {'#EDDCCB': ('piramida rdzenia przedłużonego', 'skrzyżowanie piramid', 'konar górny móżdżku', 'konar środkowy móżdżku', 'konar dolny móżdżku', 'pęczek skośny mostu', 'włókna łukowate zewnętrzne', 'prążki rdzenne komory czwartej', 'pęczek smukły', 'pęczek klinowaty', 'ramię wzgórka górnego', 'ramię wzgórka dolnego', 'wyniosłość piramidowa mostu', 'taśma komory czwartej', 'zasuwka', 'zasłona rdzeniowa górna', 'wędzidełko zasłony rdzeniowej górnej', 'sznur rozdzielający', 'nerw pośredni', 'korzenie czaszkowe nerwu dodatkowego', 'korzenie rdzeniowe nerwu dodatkowego', 'część większa nerwu trójdzielnego', 'część mniejsza nerwu trójdzielnego'),
    '#DEC4B1': ('oliwka', 'guzek jądra smukłego', 'guzek jądra klinowatego', 'guzek popielaty', 'sznur boczny', 'trójkąt wstęgi', 'trójkąt podszyszynkowy'), '#CDAA9A': ('istota dziurkowana tylna', 'dół międzykonarowy'), '#DFC3B2': ('dół równoległoboczny', 'część górna dołu równoległobocznego', 'część dolna dołu równoległobocznego'), '#E6CDBC': ('wyniosłość przyśrodkowa', 'wzgórek nerwu twarzowego', 'guzek słuchowy'), '#D9B9A6': ('pole przedsionkowe dołu równoległobocznego',), '#E9D3C2': ('trójkąt nerwu podjęzykowego',), '#BFA093': ('trójkąt nerwu błędnego',), '#C08E7C': ('pole najdalsze',), '#8D8A9C': ('miejsce sinawe', 'jądro miejsca sinawego'), '#C9A595': ('dołek górny', 'dołek dolny'),
    '#A07F6E': ('szczelina pośrodkowa przednia rdzenia przedłużonego', 'bruzda boczna przednia', 'bruzda boczna tylna', 'bruzda pośrodkowa tylna rdzenia przedłużonego', 'bruzda pośrednia tylna', 'bruzda podstawna', 'brzeg dolny mostu', 'brzeg górny mostu', 'granica mostu i konaru środkowego móżdżku', 'bruzda przyśrodkowa odnogi mózgu', 'bruzda boczna odnogi mózgu', 'bruzda podłużna blaszki pokrywy', 'bruzda poprzeczna blaszki pokrywy', 'bruzda graniczna', 'bruzda pośrodkowa dołu równoległobocznego')}.items() for k in L})
# jądra pnia: przygaszona istota szara z lekkim odcieniem działania (ruchowe cieplejsze, czuciowe chłodniejsze), barwnikowe ciemne, czerwienne różowawe
TKANKI.update({k: ('szara', b, []) for b, L in {'#C08F7F': ('jądro nerwu podjęzykowego', 'jądro dwuznaczne', 'jądro nadrdzeniowe', 'jądro ruchowe nerwu trójdzielnego', 'jądro nerwu odwodzącego', 'jądro nerwu twarzowego', 'jądro główne nerwu okoruchowego', 'jądro środkowe nerwu okoruchowego', 'jądro ogonowe środkowe nerwu okoruchowego', 'jądro nerwu bloczkowego', 'grupy komórek jądra głównego nerwu okoruchowego'), '#BC9777': ('jądro dodatkowe nerwu okoruchowego', 'jądro ślinowe górne', 'jądro ślinowe dolne', 'jądro grzbietowe nerwu językowo-gardłowego', 'jądro grzbietowe nerwu błędnego', 'jądro pośrodkowe przednie'),
    '#B09A97': ('jądro pasma samotnego', 'jądro pasma rdzeniowego nerwu trójdzielnego', 'jądro czuciowe główne nerwu trójdzielnego', 'jądro pasma śródmózgowiowego nerwu trójdzielnego', 'jądro przedsionkowe przyśrodkowe', 'jądro przedsionkowe dolne', 'jądro przedsionkowe boczne', 'jądro przedsionkowe górne', 'jądro ślimakowe brzuszne', 'jądro ślimakowe grzbietowe'), '#BD9A87': ('jądro oliwki', 'jądro dodatkowe przyśrodkowe oliwki', 'jądro dodatkowe grzbietowe oliwki', 'jądra oliwki górnej', 'jądra mostu', 'jądro smukłe', 'jądro klinowate', 'jądro klinowate dodatkowe', 'jądro wzgórka dolnego', 'istota szara wzgórka górnego', 'jądro międzykonarowe', 'okolica przedpokrywowa', 'jądro śródmiąższowe'),
    '#B5917F': ('istota szara środkowa śródmózgowia',), '#C6A797': ('jądro olbrzymiokomórkowe', 'jądro boczne rdzenia przedłużonego', 'jądro blade szwu', 'jądro ciemne szwu', 'jądro pośrodkowe szwu', 'jądro grzbietowe szwu', 'jądro grzbietowe nakrywki', 'jądro brzuszne nakrywki', 'twór siatkowaty'), '#54443F': ('warstwa zbita istoty czarnej',), '#A0806F': ('warstwa siatkowata istoty czarnej', 'pole nakrywkowe brzuszne'), '#C98A78': ('część wielkokomórkowa jądra czerwiennego', 'część drobnokomórkowa jądra czerwiennego'), '#EADACB': ('wnęka jądra oliwki',)}.items() for k in L})
BIALE = ('blaszka', 'torebk', 'pole forela', 'pola forela', 'warstwa obwodowa', 'wieniec', 'peczek', 'pęczek', 'droga', 'prążek', 'spoidło', 'promienistość')          # nowe etykiety (podział zrobiony w pliku okolicy): po nazwie wiadomo, że to istota biała
POWIERZCHNIE = {'kora': '#CFA898', 'mozdzek': '#C89E8D', 'pien': '#E3CDBA', 'komory': '#8A6A62'}                  # grupy wspólnej podstawy oglądane z zewnątrz (opona miękka na korze jest cieplejsza niż samo cięcie)
def rgb(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], 'f4')/255
def tabela():
    """numer etykiety → (rodzaj, barwa 0–1)"""
    T = {}
    for _, (rodz, b, e) in TKANKI.items():
        for k in (M.numery(*e) if e else []): T.setdefault(k, (rodz, rgb(b)))
    for k, v in M.etykiety().items():
        if k in T: continue
        n = (v.get('pl') or v['en']).lower(); biala = any(x in n for x in BIALE) or 'white matter' in n; T[k] = ('zbita', rgb('#F2E7D7')) if biala else ('szara', rgb('#C3A18F'))
    return T
RDZENIE = [('jądra ogoniastego', 'jądro ogoniaste'), ('ciała migdałowatego', 'ciało migdałowate'), ('migdałowat', 'ciało migdałowate'), ('torebki wewnętrznej', 'torebka wewnętrzna'), ('poduszki', 'poduszka wzgórza'), ('kolankowat', 'ciało kolankowate przyśrodkowe'), ('wzgórza', 'wzgórze'), ('podwzgórz', 'podwzgórze'), ('hipokamp', 'hipokamp'), ('kom', 'komora')]
def barwa_tkanki(nazwa, grupa=None, mat=None):
    """naturalna barwa bryły: grupa wspólnej podstawy (kora, pien…), potem nazwa z rejestru, na końcu materiał (włókna – istota biała, reszta – szara)"""
    if (nazwa or '').startswith('#'): return nazwa                                                              # barwa podana wprost (n='#…'): miękkie brzegi pól kory
    if mat == 'biala': return '#F0E1D0'
    if grupa in POWIERZCHNIE: return POWIERZCHNIE[grupa]
    n = (nazwa or '').lower(); w = TKANKI.get(n) or TKANKI.get(next((k for r, k in RDZENIE if r in n), None)) or next((w for k, w in TKANKI.items() if n.startswith(k) or n.endswith(k)), None)
    if mat in ('wlokna', 'pasmo') or (not w and any(x in n for x in BIALE)): return w[1] if w and w[0] in ('biala', 'zbita') else '#F4E9DA'
    return w[1] if w else '#C3A18F'

MATERIALY = {'tkanka', 'mozg', 'rdzen', 'jadro', 'biala', 'wlokna', 'pasmo', 'plyn', 'opona'}                  # bryły o tych materiałach dostają naturalną barwę w okolicy albo widoku z tkanka=True
def barwa_bryly(nazwa, grupa=None, mat=None, akcent=None):
    """barwa bryły 3D z tkanki: naturalna z domieszką jej akcentu (jądra 28%, włókna 12%) – dość, żeby dwa sąsiednie szare jądra się nie zlały, a za mało na kolorowankę"""
    n = barwa_tkanki(nazwa, grupa, mat)
    if not akcent or grupa in POWIERZCHNIE: return n
    k = .12 if mat in ('wlokna', 'pasmo', 'biala') else .28; return '#%02X%02X%02X' % tuple(int(round(255*v)) for v in rgb(n)*(1-k)+rgb(akcent)*k)


# ——— szumy ———
def szum(ks, mm, rng):
    """gładki szum o wielkości plamek mm, odchylenie 1"""
    k = max(1, mm/PX/2.2); z = max(1, int(k)); m = [int(np.ceil(s/z))+8 for s in ks]; a = nd.gaussian_filter(rng.standard_normal(m).astype('f4'), k/z); a = nd.zoom(a, z, order=1)[:ks[0], :ks[1]] if z > 1 else a[:ks[0], :ks[1]]; return (a-a.mean())/a.std()
def smugi(sz, dx, dy, dl, kroki=22):
    """szum rozciągnięty wzdłuż kierunku (dx, dy) na ±dl mm – włókna"""
    X, Y = np.meshgrid(*[np.arange(s, dtype='f4') for s in sz.shape], indexing='ij'); w = sz.copy(); n = np.ones_like(sz); h = dl/PX/kroki
    for zn in (1, -1):
        x, y = X.copy(), Y.copy(); px = py = None
        for i in range(kroki):
            ix, iy = np.clip(x+.5, 0, sz.shape[0]-1).astype('i4'), np.clip(y+.5, 0, sz.shape[1]-1).astype('i4'); a, b = dx[ix, iy], dy[ix, iy]
            if px is not None: s = np.sign(a*px+b*py); s[s == 0] = 1; a, b = a*s, b*s                                              # kierunek bez zwrotu
            px, py = a, b; x += zn*h*a; y += zn*h*b; g = 1-(i/kroki)**2; w += g*nd.map_coordinates(sz, [x, y], order=1, mode='reflect'); n += g
    w /= n; return (w-w.mean())/w.std()


def _potencjal(dziedz, zero, jeden):
    """gładkie pole od 0 (skąd wychodzą włókna) do 1 (kora) wewnątrz istoty białej; brzegi jąder i komór włókien nie przepuszczają. Siatka co 0,5 mm"""
    nr = -np.ones(dziedz.shape, int); w = np.argwhere(dziedz); nr[dziedz] = np.arange(len(w)); z, j = zero[dziedz], jeden[dziedz]; I, J, D, b = [], [], np.zeros(len(w)), np.zeros(len(w))
    for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        q = np.clip(w+d, 0, np.array(dziedz.shape)-1); s = nr[tuple(q.T)]; ok = s >= 0; I.append(np.nonzero(ok)[0]); J.append(s[ok]); D[ok] += 1
    st = z | j; D = np.where(st, 1, np.maximum(D, 1e-3)+1e-4); I, J = np.concatenate(I), np.concatenate(J); k = ~st[I]; A = sp.csr_matrix((-np.ones(k.sum()), (I[k], J[k])), (len(w),)*2)+sp.diags(D); b[j & ~z] = 1; b[~st] = .5e-4
    from scipy.sparse.linalg import spsolve; r = np.zeros(dziedz.shape, 'f4'); r[dziedz] = spsolve(A.tocsc(), b); return r


def _etykiety_na_plaszczyznie(pl, lo, ks):
    p, u, v = (np.asarray(pl[k], float) for k in 'puv'); o = p+lo[0]*u+lo[1]*v; a = [np.arange(s)*PX for s in ks]; U, V = np.meshgrid(*a, indexing='ij'); q = M._szybko(U, V, o, u, v, PX, 30); i = np.rint((np.abs(q*[1, 0, 0])+q*[0, 1, 1]-M.POCZ)/M.OCZKO).astype(int); E = M._w()['E']; ok = ((i >= 0) & (i < E.shape)).all(1); L = np.zeros(len(i), 'i4'); L[ok] = E[tuple(i[ok].T)]; return L.reshape(ks), (o[0]+U*u[0]+V*v[0])+.65


def _dlugie(m, ile=26): e, n = nd.label(m, np.ones((3, 3))); return (np.bincount(e.ravel()) >= ile)[e] & m
def _wolumen_na_plaszczyznie(B, pl, lo, ks):
    p, u, v = (np.asarray(pl[k], float) for k in 'puv'); o = p+lo[0]*u+lo[1]*v; a = [np.arange(s)*PX for s in ks]; U, V = np.meshgrid(*a, indexing='ij'); q = M._szybko(U, V, o, u, v, PX, 30); return nd.map_coordinates(B.astype('f4'), ((np.abs(q*[1, 0, 0])+q*[0, 1, 1]-M.POCZ)/M.OCZKO).T, order=1).reshape(ks)
def obraz(pl, W, ziarno=7, jakosc=86):
    """zdjęcie przekroju. Zwraca dict(webp=bajty, p0, u, v, szer, wys): piksel (0,0) leży w punkcie p0, obraz rozciąga się o szer mm wzdłuż u i o wys mm wzdłuż v"""
    from PIL import Image, ImageDraw; import shapely as sh
    p, u, v, n = (np.asarray(pl[k], float) for k in 'puvn'); rzut = lambda X: np.stack([(X-p)@u, (X-p)@v], 1); R = [(w['nazwa'], [rzut(np.asarray(o)) for o in w['obrys']]) for w in W]; X = np.concatenate([o for _, L in R for o in L]); lo = X.min(0)-2.; ks = tuple(np.ceil((X.max(0)+2.-lo)/PX).astype(int)); rng = np.random.default_rng(ziarno)
    L, boczne = _etykiety_na_plaszczyznie(pl, lo, ks); T = tabela(); poz = abs(n[2]) > .7                                      # przekrój poziomy: torebka wewnętrzna przecięta w poprzek włókien
    # cała powierzchnia cięcia – z obrysów pól, żeby brzeg obrazu był dokładnie brzegiem siatki
    im = Image.new('1', (ks[0]*2, ks[1]*2)); a = np.zeros((ks[1]*2, ks[0]*2), bool)
    for _, O in R:
        q = Image.new('1', im.size); [ImageDraw.Draw(q).polygon([tuple(x) for x in (o-lo)/PX*2], fill=1) for o in O[:1]]; z = np.asarray(q).copy()
        for o in O[1:]: q = Image.new('1', im.size); ImageDraw.Draw(q).polygon([tuple(x) for x in (o-lo)/PX*2], fill=1); z ^= np.asarray(q)
        a |= z
    plaster = nd.binary_closing(np.pad(a, 4), iterations=2)[4:-4, 4:-4].T; plaster = plaster[::2, ::2] & plaster[1::2, 1::2]; dz, ile = nd.label(nd.binary_fill_holes(plaster) & ~plaster); plaster |= (np.bincount(dz.ravel(), minlength=ile+1)*PX*PX < 2.5)[dz] & (dz > 0)                  # drobne luki między etykietami to nie otwory
    # wagi etykiet: miękkie przejścia ok. 0,4 mm, bez schodków wolumenu
    N = [int(k) for k in np.unique(L) if k]; S = .52/PX; suma = np.zeros(ks, 'f4'); kol = np.zeros((*ks, 3), 'f4'); rodz = {}; najw = np.zeros(ks, 'f4'); kto = np.zeros(ks, 'i4')
    for k in N:
        m = L == k; s = nd.find_objects(m.astype("u1"))[0]; r = int(4*S)+2; s = tuple(slice(max(0, x.start-r), min(t, x.stop+r)) for x, t in zip(s, ks)); g = nd.gaussian_filter(m[s].astype('f4'), S); b = g > najw[s]; najw[s][b] = g[b]; kto[s][b] = k; w = np.clip(g, 0, 1)**3; ro = T[k][0]; wj = w*(1e-3 if ro == 'jama' else 1); suma[s] += wj; kol[s] += wj[..., None]*T[k][1]; rodz.setdefault(ro, np.zeros(ks, 'f4'))[s] += w
    d, ix = nd.distance_transform_edt(suma < 1e-4, return_indices=True); kol = kol[tuple(ix)]; suma_ = suma[tuple(ix)]; kto = kto[tuple(ix)]; sr = np.maximum(sum(rodz.values())[tuple(ix)], 1e-9); rodz = {k: w[tuple(ix)]/sr for k, w in rodz.items()}; kol /= suma_[..., None]; W_ = lambda *r: sum((rodz.get(k, 0) for k in r), np.zeros(ks, 'f4'))
    biala, zbita, szara, kora, prazk, miesz, jama = (W_(k) for k in ('biala', 'zbita', 'szara', 'kora', 'prazkowie', 'mieszana', 'jama')); wm = np.clip(biala+zbita, 0, 1); gm = np.clip(szara+kora+prazk, 0, 1)
    # bruzdy, których brzegi się stykają, i szczelina podłużna: cienka ciemna linia opony, a po obu jej stronach warstwa zewnętrzna kory
    from skimage.morphology import skeletonize
    br = nd.gaussian_filter(_wolumen_na_plaszczyznie(M._bruzdy(), pl, lo, ks), 3.2); br = _dlugie(skeletonize((br > .33) & (kora > .5))) | ((np.abs(boczne+.28*np.interp(np.arange(ks[1])*PX, np.arange(0, ks[1]*PX+9, 5), rng.standard_normal(len(np.arange(0, ks[1]*PX+9, 5))))[None]) < PX*.6) & (kora > .6) & plaster); styk = plaster & ~br
    d_out = nd.distance_transform_edt(styk)*PX; brs = np.exp(-(nd.distance_transform_edt(~br)*PX/.16)**2)*plaster; d_wm = nd.distance_transform_edt(wm < .5)*PX

    # istota biała przechodzi w siebie bez granic (torebka wewnętrzna → wieniec promienisty, ciało modzelowate → półkula); w głębi jest najjaśniejsza
    b_ = wm > .5; sz_ = nd.gaussian_filter(b_.astype('f4'), 15)+1e-4; kw = np.stack([nd.gaussian_filter(kol[..., i]*b_, 15)/sz_ for i in range(3)], -1); kol = kol*(1-wm[..., None])+(.72*kw+.28*kol)*wm[..., None]; zb = np.clip(nd.gaussian_filter(zbita*b_, 9)/(nd.gaussian_filter(b_.astype('f4'), 9)+1e-4), 0, 1)*wm; biala, zbita = wm-zb, zb
    # włókna: kierunek z pola potencjału (od ciała modzelowatego i torebki ku korze)
    c = 5; m = lambda x: x[::c, ::c]; num = lambda *e: np.isin(m(kto), M.numery(*e)); dz = m(wm) > .5; TOR = TKANKI['torebka wewnętrzna'][2]; cc = num('corpus callosum'); tor = num(*TOR, 'cerebral peduncle (crus cerebri)'); linia = np.abs(m(boczne)) < 1.2; zero = cc & (linia if abs(n[0]) < .7 else True)
    if poz: zero |= tor
    elif tor.any(): vv = np.argwhere(tor)[:, 1]; zero |= tor & (np.arange(tor.shape[1])[None] < vv.min()+8)
    kr = nd.binary_dilation(m(kora) > .5, iterations=1) & dz; zero &= dz; pot = _potencjal(dz, zero, kr & ~zero) if zero.any() and kr.any() else np.zeros(dz.shape, 'f4')
    j = nd.distance_transform_edt(~dz, return_indices=True)[1]; pot = nd.gaussian_filter(pot[tuple(j)], 1.6); gx, gy = np.gradient(pot); g = np.stack([gx*gx-gy*gy, 2*gx*gy]); g /= np.maximum(np.hypot(*g), 1e-9); g = nd.gaussian_filter(g, (0, 2.2, 2.2)); kat = np.arctan2(g[1], g[0])/2; duzy = lambda x: nd.zoom(x, c, order=1)[:ks[0], :ks[1]]
    dopas = lambda x: np.pad(x, [(0, max(0, t-s)) for s, t in zip(x.shape, ks)], mode='edge')[:ks[0], :ks[1]]; cx, sx = dopas(duzy(np.cos(2*kat))), dopas(duzy(np.sin(2*kat))); kat = np.arctan2(sx, cx)/2; dx, dy = np.cos(kat).astype('f4'), np.sin(kat).astype('f4')
    f1 = smugi(szum(ks, .22, rng), dx, dy, 5.); f2 = smugi(szum(ks, .7, rng), dx, dy, 9.); poprz = szum(ks, .35, rng) if poz else None
    if poz: tt = nd.gaussian_filter(np.isin(kto, M.numery(*TOR)).astype('f4'), 6); f1 = f1*(1-tt)+poprz*tt; f2 = f2*(1-tt)
    # pęczki włókien w skorupie i gałce bladej: zbiegają się ku torebce wewnętrznej (przyśrodkowo i ku górze)
    jadra = prazk > .5; h1 = np.zeros(ks, 'f4')
    if jadra.any():
        dt = nd.gaussian_filter(nd.distance_transform_edt(~np.isin(kto, M.numery(*TOR))).astype('f4'), 14); gx, gy = np.gradient(dt); q = np.maximum(np.hypot(gx, gy), 1e-6); h1 = smugi(szum(ks, .42, rng), gx/q, gy/q, 2.6)

    # ——— składanie: jasność i odcień w świetle ekranu ———
    lum = np.ones(ks, 'f4'); duze, sred, drob = szum(ks, 9, rng), szum(ks, 2.4, rng), szum(ks, .3, rng)
    lum += biala*(.013*f1+.012*f2)+zbita*(.021*f1+.013*f2)+wm*(.010*sred+.016*duze-.030*dopas(duzy(pot))*(1-zbita)+.010*drob)+gm*(.020*drob+.020*sred+.018*duze)+miesz*(.022*f1+.02*sred)
    lum += prazk*.045*np.clip(h1-.55, 0, 2.2)                                                                                 # jasne pęczki w jądrach
    # kora: jaśniejsza warstwa zewnętrzna, ciemniejszy środek, delikatne pasmo Baillargera; ku istocie białej przechodzi miękko
    t = np.clip(d_out/np.maximum(d_out+d_wm, .3), 0, 1); prof = .055*np.exp(-(t/.16)**2)-.045*np.exp(-((t-.42)/.20)**2)+.028*np.exp(-((t-.64)/.055)**2)-.02*np.exp(-((t-.82)/.10)**2); lum += kora*prof*(1+.35*sred)
    # przyciemnienie przy oponie i w głębi bruzd; blask tuż pod brzegiem robi krawędź cięcia
    lum *= 1-.20*np.exp(-d_out/.45)-.10*np.exp(-d_out/2.2)*np.clip(kora+gm, 0, 1)
    # miękki cień istoty szarej przy granicy z białą (plaster nie jest idealnie równy: istota biała lekko wystaje)
    lum -= gm*(.05*np.exp(-d_wm/.5)+.11*np.exp(-((d_wm-.12)/.16)**2)*(1-.7*kora)); d_gm = nd.distance_transform_edt(gm < .5)*PX; lum += wm*.018*np.exp(-d_gm/.8)
    wa, wb = (nd.gaussian_filter(np.isin(kto, M.numery(*e)).astype('f4'), 3) for e in (['anterior nuclear complex of thalamus', 'mediodorsal nucleus of thalamus', 'midline nuclear complex'], ['wzgórze', '-anterior nuclear complex of thalamus', '-mediodorsal nucleus of thalamus', '-midline nuclear complex'])); bl = np.clip(wa*wb*4, 0, 1)**5*(.62+.25*sred); kol = kol*(1-.55*np.clip(bl, 0, 1)[..., None])+rgb('#EBD8C9')*.55*np.clip(bl, 0, 1)[..., None]                  # blaszka rdzenna wewnętrzna wzgórza
    kol = kol*(1+(lum[..., None]-1)*np.array([.86, 1, 1.14], 'f4')); roz = np.array([.030, -.004, -.018], 'f4'); kol += (gm*(.35*sred+.45*duze)*.35+wm*.22*duze)[..., None]*roz                    # plamy cieplejsze i chłodniejsze
    # drobne przecięte naczynia: punkty i krótkie kreski wzdłuż włókien
    pow_ = plaster & (jama < .2) & (d_out > 1.); K = np.argwhere(pow_); ile = int(len(K)*PX*PX/26); kr_ = np.zeros(ks, 'f4'); X, Y = np.meshgrid(np.arange(-12, 13), np.arange(-12, 13), indexing='ij')
    for x, y in K[rng.integers(0, len(K), ile)]:
        if not (14 < x < ks[0]-14 and 14 < y < ks[1]-14): continue
        r = rng.lognormal(np.log(.115), .38)/PX; dl = r*rng.choice([1, 1, 1.4, 3.2, 6], p=[.55, .25, .13, .05, .02]); a, b = dx[x, y], dy[x, y]; q = np.sqrt(((X*a+Y*b)/dl)**2+((-X*b+Y*a)/r)**2); s = (slice(x-12, x+13), slice(y-12, y+13)); moc = rng.uniform(.2, .7)*(1 if wm[x, y] > .5 else .6); kr_[s] = np.maximum(kr_[s], moc*np.clip(1.5-q, 0, 1))
    kol = kol*(1-kr_[..., None])+rgb('#7E3B33')*kr_[..., None]
    # opona miękka na brzegu cięcia
    op = np.exp(-((d_out-.10)/.13)**2)*(.75+.25*np.clip(sred, -1, 1)); kol = kol*(1-.42*op[..., None])+rgb('#8E5A4E')*.42*op[..., None]; kol = kol*(1-.8*brs[..., None])+rgb('#6B4038')*.8*brs[..., None]

    # bruzdy: w głąb szczeliny coraz ciemniej
    d_in = nd.distance_transform_edt(~plaster)*PX; gl_ = np.clip(d_in/.75, 0, 1)[..., None]; szcz = rgb('#80574C')*(1-gl_)+rgb('#3E2724')*gl_; na = np.clip(d_in/PX, 0, 1)[..., None]; kol = kol*(1-na)+szcz*(1+.06*sred[..., None])*na

    # komory: wgłębienie, w którym widać oświetloną dolną ścianę i cień pod górną; na dnie splot naczyniówkowy
    J = jama > .5
    if J.any():
        dj = nd.distance_transform_edt(J)*PX; g = np.stack(np.gradient(nd.gaussian_filter(dj, 5))); g /= np.maximum(np.hypot(*g), 1e-6); sw = np.clip(.45+.75*(g[0]*-.35+g[1]*.94), 0, 1); sc = np.exp(-dj/1.5); wn = rgb('#3B2826')+(rgb('#B58E80')-rgb('#3B2826'))*np.clip(sc*(.12+.88*sw)+.05*sred, 0, 1)[..., None]
        zr = np.isin(kto, M.numery('fornix', 'prążek krańcowy', 'wzgórze', 'hipokamp')) & (jama < .5); ds = nd.distance_transform_edt(~zr)*PX; bok = np.isin(kto, M.numery('komora boczna', 'atrium of lateral ventricle')); trz = np.isin(kto, M.numery('third ventricle')); kep = szum(ks, 1.7, rng); lob = szum(ks, .75, rng); at = np.isin(kto, M.numery('atrium of lateral ventricle')) & J
        if at.any() and poz:                                                # kłębek splotu w trójkącie komory bocznej
            for lab in range(1, nd.label(at)[1]+1): c_ = nd.label(at)[0] == lab; q = np.unravel_index(np.argmax(np.where(c_, dj, 0)), ks); Q = np.hypot(*np.meshgrid(np.arange(ks[0])-q[0], np.arange(ks[1])-q[1], indexing='ij'))*PX; ds = np.minimum(ds, Q*1.0-.6)
        sp_ = 1/(1+np.exp(-((3.1+.9*kep-ds)*2.6))); sp_ *= np.where(bok, 1, 0)*np.clip((dj-.25)/.4, 0, 1); sp_ = nd.gaussian_filter(sp_.astype('f4'), .8)
        gl = szum(ks, .62, rng); g2 = np.stack(np.gradient(nd.gaussian_filter(gl, 1.2))); blk = np.clip(.5+2.1*(g2[0]*-.5+g2[1]*.85), 0, 1); spl = rgb('#6B3230')+(rgb('#CF9184')-rgb('#6B3230'))*np.clip(.28+.30*gl*.5+.55*(blk-.35)+.1*lob, 0, 1)[..., None]
        cs = np.clip(nd.gaussian_filter(sp_, 6)*1.2, 0, 1); wn *= 1-.35*(cs*(1-sp_))[..., None]; wn = wn*(1-sp_[..., None])+spl*sp_[..., None]; ej = np.clip(nd.gaussian_filter(J.astype('f4'), .9), 0, 1)[..., None]; kol = kol*(1-ej)+wn*ej
        rab = np.exp(-(nd.distance_transform_edt(~J)*PX/.45)**2)*(1-J); kol = kol*(1+.045*rab[..., None])
    kol = np.clip(kol, 0, 1); im = Image.fromarray((kol.transpose(1, 0, 2)[::-1]*255+.5).astype('u1')); b = io.BytesIO(); im.save(b, 'WEBP', quality=jakosc, method=6); o = p+lo[0]*u+lo[1]*v; r = lambda x: [round(float(t), 4) for t in x]
    return dict(webp=b.getvalue(), p0=r(o), u=r(u), v=r(v), szer=round(ks[0]*PX, 2), wys=round(ks[1]*PX, 2), im=im)


if __name__ == '__main__':
    import re, time; A = sys.argv[1:]; o = A[A.index('-o')+1]; a = {m[1]: float(m[2]) for x in A if (m := re.match(r'(czolowy|poziomy|strzalkowy|pochyl)=(-?[\d.]+)', x))}; t = time.time(); pl = M.plaszczyzna(**a); W = M.przekroj(pl, {k: list(w[0]) for k, w in M.POLA.items()}); w = obraz(pl, W); w['im'].save(o); print(o, w['im'].size, f"{len(w['webp'])/1024:.0f} KB, {time.time()-t:.1f} s")
