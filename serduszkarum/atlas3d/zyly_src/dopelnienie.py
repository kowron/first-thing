"""Region „dopelnienie” (26.12): pięć żył z wymienianki, których brakowało na modelu. Uruchom: python3 zyly_src/dopelnienie.py → zyly/dopelnienie.json
Osobny plik, żeby nie przeliczać gotowych regionów. Ujścia leżą dokładnie w wierzchołkach żył z zyly/*.json; źródło: Bochenek t. V, s. 458, 493, 507, 524, 536, 540–542.
Splot pochwowy (miednica.py) ma teraz korzeń w PO1 – tam, gdzie zaczyna się pierwsza ż. pochwowa."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *
R = Region('dopelnienie'); _G = {}
def gotowa(id, st, cz=0):
    if not _G:
        for f in sorted(os.listdir(T3+'/zyly')):
            if f.endswith('.json') and f != 'dopelnienie.json':
                for c in json.load(open(T3+'/zyly/'+f))['nacz']: _G[c['id'], c['str'], c['cz']] = (np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float))
    return _G[id, st, cz]
def ujscie(id, st, p, cz=0):
    """wierzchołek osi gotowej żyły najbliższy punktowi p"""
    P, _ = gotowa(id, st, cz); return P[np.linalg.norm(P-np.array(p, float), axis=1).argmin()]
def droga(*q): return np.vstack([np.atleast_2d(np.array(x, float)) for x in q])
def przy_tet(id, st, cz, rz, kier, od=0, odstep=.35):
    A, ra = tetnica(id, st, cz); return obok(A[od:], ra[od:], rz, kier, odstep=odstep)
def zyla(id, P, r, od, **k): P = gladz(rowno(krzywa(P, 1.), 1.2), None, 1.6); return R.dodaj(id, P, r, od=od, gladka=False, krok=min(3., max(1.3, float(np.atleast_1d(r)[0])*1.5)), **k)

# ═════════ Ż. PRZEPONOWA (s. 507): przy t. przeponowej górnej prawej, na górnej powierzchni części lędźwiowej przepony, do ż. nieparzystej. Lewej książka przy ż. nieparzystej krótkiej nie wymienia
A, _ = tetnica('tt-przeponowe-gorne', 'P', 0); i = int(np.argmin(abs(A[:, 0]+21.5))); KP = (-.5, -.5, .75)
V = przy_tet('tt-przeponowe-gorne', 'P', 0, .95, KP, i)
PRZ = zyla('z-przeponowa', droga(ujscie('z-nieparzysta', 'S', (-14, -83.4, 1151)), (-16.6, -82, 1152.6), V[2:]), (1.1, 1.05, .9, .7, .5), 'z-nieparzysta', strona='P', cz=0, lustro=False, p=3, widok=[205, 25])
V = przy_tet('tt-przeponowe-gorne', 'P', 1, .7, (-.75, -.45, .5), 6)
zyla('z-przeponowa', droga(PRZ[np.linalg.norm(PRZ-(V[0]+[2, -2, 1]), axis=1).argmin()], V[2:]), (.75, .65, .45), 'z-przeponowa', strona='P', cz=1, lustro=False, p=4)

# ═════════ Ż. MIĘDZYŻEBROWA NAJWYŻSZA (s. 493): z 1. przestrzeni przy t. międzyżebrowej najwyższej (pod nią i przed nią; nad tętnicą leży tam gałąź ż. międzyżebrowej górnej), nad osklepkiem opłucnej, pod t. podobojczykową i przyśrodkowo od m. pochyłego przedniego do ż. podobojczykowej
V = przy_tet('t-miedzyzebrowa-najwyzsza', 'L', 1, 1., (0, .25, -1), 7)
zyla('z-miedzyzebrowa-najwyzsza', droga(ujscie('z-podobojczykowa', 'L', (40, -111.3, 1348.4)), (41.4, -105, 1346.4), (42.2, -98.5, 1347), (41.8, -93.4, 1348.8), (43.2, -92, 1346.6), (46, -92.2, 1342.2), (49.4, -93.6, 1337.6), (53, -96, 1332.6), V[16:-3]), (1.6, 1.5, 1.4, 1.25, 1., .6), 'z-podobojczykowa', cz=0, p=3, widok=[25, 50])

# ═════════ ŻŻ. POCHWOWE (s. 536): ze splotu pochwowego do ż. biodrowej wewnętrznej i do żż. macicznych
PO1, PO2 = [tuple(x) for x in json.load(open(T3+'/zyly_src/_pochwowe.json'))]
zyla('z-pochwowe', droga(ujscie('z-biodrowa-wewnetrzna', 'L', (36.2, -46, 848)), (37.4, -46.6, 841), (36.6, -48.4, 832), (32.6, -50.4, 822), (25.6, -52.4, 812.5), PO1), (1.9, 1.75, 1.6, 1.4, 1.2), 'z-biodrowa-wewnetrzna', cz=0, plec='k', p=2, widok=[-60, 12])
zyla('z-pochwowe', droga(ujscie('z-maciczne', 'L', (29, -66, 827.8), 20), (28.6, -64.6, 823), (25.4, -63.2, 817), PO2), (1.3, 1.2, 1.1), 'z-maciczne', cz=1, plec='k', p=3)

# ═════════ ŻŻ. ODŻYWCZE PISZCZELI (s. 524): z kości do ż. odpiszczelowej na goleni; pierwsza kanałem odżywczym, przy t. odżywczej piszczeli
V = przy_tet('t-odzywcza-piszczeli', 'L', 0, .7, (-1, .2, 0), 18, .3)
zyla('z-odzywcze-piszczeli', droga(ujscie('z-odpiszczelowa', 'L', (32, -77.5, 268)), (38, -72, 268), (49, -66.5, 266), (61, -65, 262.5), (71, -67, 258.5), V[3:]), (1.15, 1.1, 1., .85, .6), 'z-odpiszczelowa', cz=0, w_kosci=True, p=3, widok=[-60, 6])
for c, (zu, Q) in enumerate(((226, [(42, -87, 226), (52, -92.5, 222), (62, -93, 217), (68.4, -91, 213), (74, -91, 209), (78, -92, 203)]), (172, [(48.5, -85, 171), (57, -90, 167.5), (64.5, -91.5, 163), (70, -92, 158.5), (75, -93.5, 152)])), 1):
    zyla('z-odzywcze-piszczeli', droga(ujscie('z-odpiszczelowa', 'L', (40, -82, zu)), Q), (1., .95, .85, .55), 'z-odpiszczelowa', cz=c, w_kosci=True, p=3)

# ═════════ Ż. PĘPKOWA (s. 458, 540, 542): przebieg płodowy – od pępka dolnym brzegiem więzadła sierpowatego i szczeliną więzadła obłego do lewej gałęzi ż. wrotnej; tuż obok żż. przypępkowych
OBLE = [(-1.6, -189, 1098), (-6.2, -194.8, 1084), (-7.4, -199.4, 1060), (-6.4, -198.6, 1025), (-4.6, -194.6, 992), (-3.7, -190, 974), (-1.8, -186, 962.5)]
zyla('z-pepkowa', droga(ujscie('z-wrotna--g-lewa', 'S', (13.8, -170, 1128), 1), (8, -171.6, 1120.6), (2.6, -179, 1111.4), OBLE), (2.3, 2.2, 2.1, 2., 1.9), 'z-wrotna--g-lewa', strona='S', cz=0, p=2, widok=[30, 0])

# ═════════ ŻŻ. MIĘŚNIOWE RAMIENIA (s. 491; dopływy żż. ramiennych bez osobnej nazwy): przy gg. mięśniowych t. ramiennej
def z_brzegu(id, st, p, czs=(0, 1)):
    """najbliższy wierzchołek osi spośród kilku części"""
    C = [ujscie(id, st, p, c) for c in czs]; return min(C, key=lambda q: np.linalg.norm(q-np.array(p, float)))
for c in range(1, 7):
    V = przy_tet('t-ramienna--gg-miesniowe', 'L', c, .75, (0, -.2, 1), 3); s = z_brzegu('z-ramienne', 'L', V[0]); k = dict(odP='z-ramienna-wspolna') if s[2] > 1141 else {}
    zyla('z-ramienne', droga(s, V[1:]), (.85, .75, .45), 'z-ramienne', cz=30+c, p=4, **k)
# ═════════ ŻŻ. WSTECZNE promieniowe i łokciowe (s. 490): do spływu w zgięciu łokciowym
for id, t, od, cz2, kier in (('z-wsteczne-promieniowe', 't-wsteczna-promieniowa', 'z-promieniowe', 1, (.6, -.5, .2)), ('z-wsteczne-lokciowe', 't-wsteczna-lokciowa', 'z-lokciowe', 1, (-.3, .4, -.8))):
    V = przy_tet(t, 'L', 0, .95, kier, 4); s = z_brzegu(od, 'L', V[0]); W0 = zyla(id, droga(s, V[1:]), (1.2, 1.05, .85, .5), od, cz=0, p=3, widok=[40, 0] if 'prom' in id else [-60, 5])
    V = przy_tet(t, 'L', cz2, .7, kier, 3); zyla(id, droga(W0[np.linalg.norm(W0-V[0], axis=1).argmin()], V[1:]), (.8, .7, .45), id, cz=1, p=4)
# ═════════ drobne żyły towarzyszące tętnicom głębokim grzbietu ręki (s. 490, bez nazwy): częściowo do żż. promieniowych
V = przy_tet('t-promieniowa--g-grzbietowa-nadgarstka', 'L', 0, .6, (0, -.3, 1), 3); G0 = zyla('z-promieniowe', droga(z_brzegu('z-promieniowe', 'L', V[0]), V[1:]), (.75, .65, .5), 'z-promieniowe', cz=40, p=4)
for c in (1, 2, 3):
    V = przy_tet('tt-grzbietowe-srodrecza', 'L', c, .5, (1, 0, .1), 2)
    if c < 3: zyla('z-promieniowe', droga(G0[np.linalg.norm(G0-V[0], axis=1).argmin()], V[1:]), (.55, .5, .36), 'z-promieniowe', cz=40+c, p=4)
R.zapisz()
