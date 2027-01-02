"""Podwzgórze i przysadka – jądra i drogi (t. IV, s. 287–298; ryc. 180–182). Jądra są małe i nie ma ich w wolumenie: położenie i wymiary według opisu i ryciny 180 (nadwzrokowe 6–8 mm, przykomorowe 7,5 × 4,5 × 1 mm, brzuszno-przyśrodkowe 4 × 3 mm), sprawdzone z położeniem tych jąder w otwartym modelu."""
from _wspolne import *
from nerwy import *
import mozgowie as M
import _miedzymozgowie as W
B = wczytaj_bryly('miedzymozgowie', pelne=True)

# ——— 1. kadr i tło ———
CALE = ('podwzgorze-calosc', 'skrzyzowanie-wzrokowe-wlasna', 'spoidlo-przednie', 'blaszka-krancowa', 'lejek', 'plat-przedni-przysadki', 'plat-tylny-przysadki', 'szypula-przysadki')          # całe bryły – tylko w widoku siodła
POL = {'polowa-skrzyzowania': ('skrzyżowanie wzrokowe', 'skrzyzowanie', 'wlokna'), 'polowa-spoidla-przedniego': ('spoidło przednie', 'spoidlo-przednie', 'wlokna'), 'polowa-blaszki-krancowej': ('blaszka krańcowa', 'blaszka-krancowa', 'wlokna'), 'polowa-lejka': ('lejek', 'lejek', 'jadro'), 'polowa-plata-przedniego': ('płat przedni przysadki', 'plat-przedni', 'jadro'), 'polowa-plata-tylnego': ('płat tylny przysadki', 'plat-tylny', 'jadro'), 'polowa-szypuly': ('szypuła przysadki', 'szypula', 'jadro'), 'polowa-podwzgorza': ('podwzgórze', 'podwzgorze', 'jadro')}          # lewe połowy przecięte pośrodku, jak na ryc. 180
MED = dict(prawa='brak', strona=0)
O = Okolica('podwzgorze', 'Podwzgórze i przysadka', widok=dict(
    podstawa=True, tkanka=True, kr='Podwzgórze', nazwa='całość', cel=(1, -89, 1545), szer=104, wys=64, az=284, el=6, poziom=4, takze=['listek-zewnetrzny-opony-twardej-mozgowia'], prawa='brak', glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['zakręt obręczy', 'przedklinek', 'płat czołowy', 'płat skroniowy', 'most', 'móżdżek']), dict(id='podwzgorze', n='podwzgórze', start=True)],
    tel=dict(cel=(1, -90, 1543), szer=72, wys=96), pion=dict(cel=(1, -89, 1544), szer=92, wys=84)),
    tlo={**dict.fromkeys(('mozdzek', 'pien', 'komory', 'cialo-modzelowate', 'sklepienie', 'hipokamp', 'wyspa', 'istota-biala', 'wzgorze-wlasna', 'poduszka-wzgorza', 'jadro-przednio-*', 'pole-przedwzrokowe', 'podwzgorze-gorna-czesc', 'guz-popielaty', 'przysadka', 'osrodek-*', 'droga-*', 'kosc-klinowa', 'siodlo-kosc', 'siodlo-podstawa',
         'tetnica-szyjna-wewnetrzna', 'zatoka-jamista', 'przepona-siodla', 'tetnica-przysadkowa-*', 'zyly-wrotne-przysadki', 'komora-trzecia', 'pasmo-wzrokowe', *CALE), 'brak'), **dict.fromkeys(POL, 'pelny'), 'kora': .05, 'polowa-podwzgorza': 'brak', 'ciala-suteczkowate': 'brak', 'podwzgorze-lozysko': 'pelny', 'pasmo-wzrokowe': 'pelny', 'wzgorze-z-zewnatrz': 'pelny', 'guzek-przedni-wzgorza': 'pelny'})
def b(pl, klucz, mat='jadro', strona='S', **kw): v, t, n = (B[klucz][k] for k in 'vtn'); return O.bryla(pl, v, t, n=n, mat=mat, strona=strona, **kw)

# ——— 2. jądra: trzy grupy ———
PRZ, SRO, TYL, BOC = '#E39AB4', '#8F7CCB', '#6B5AA6', '#CDB8E6'
def jadro(nz, *K, barwa, rng=1, **kw): v, t, n = W.zlacz(*[W.bulka(*k[:2], **{'os_': k[2] if len(k) > 2 else (0, 1, 0), 'rng': rng+i}) for i, k in enumerate(K)]); return O.bryla(nz, v, t, n=n, mat='jadro', barwa=barwa, strona='L+P', czesc=len(K) > 1, **kw)
jadro('jądro nadwzrokowe', ((5.2, -101.9, 1543.6), (1.25, 3.6, .95), (.72, .69, .10)), barwa=PRZ)
jadro('jądro przykomorowe', ((1.7, -100.4, 1549.0), (.62, 2.2, 3.7), (0, .97, -.22)), barwa='#D77F9F', rng=4)
jadro('jądro skrzyżowania', ((1.2, -104.6, 1543.9), (1.0, 1.35, .95)), barwa='#F0B9CC', rng=7)
jadro('jądro przednie podwzgórza', ((3.3, -101.9, 1547.0), (1.15, 1.7, 2.2)), barwa='#EBAFC2', rng=9)
jadro('jądro lejka', ((.9, -100.9, 1540.0), (.95, 1.9, 1.5)), barwa='#7A66BE', rng=11); jadro('jądro brzuszno-przyśrodkowe', ((2.5, -98.9, 1542.9), (1.35, 2.0, 1.5)), barwa=SRO, rng=13); jadro('jądro grzbietowo-przyśrodkowe', ((2.2, -97.4, 1546.4), (1.25, 1.75, 1.5)), barwa='#A595DB', rng=15)
jadro('jądro guzowo-suteczkowe', ((5.4, -95.7, 1542.4), (1.35, 3.5, 1.7), (-.2, 1, .25)), barwa='#9C8AD3', rng=17); jadro('jądra boczne guza', ((5.0, -99.6, 1540.1), (.8, 1.25, .75)), ((5.6, -97.0, 1539.6), (.75, 1.2, .7)), barwa='#6F5CB4', rng=19); jadro('jądro okołosklepieniowe', ((3.9, -98.2, 1547.6), (.95, 1.2, 1.5)), barwa='#B7A8E4', rng=23)
jadro('jądra przedsuteczkowe', ((2.0, -97.3, 1541.2), (.8, .95, .7)), ((2.4, -95.6, 1544.4), (.85, 1.0, .7)), barwa='#8373B8', rng=25); jadro('pole tylne podwzgórza', ((2.3, -93.6, 1547.2), (1.35, 2.6, 2.0), (0, 1, .25)), barwa='#5E4C96', rng=27)
jadro('jądro suteczkowe przyśrodkowe', ((1.35, -93.9, 1540.7), (1.45, 1.75, 1.85)), barwa=TYL, rng=29); jadro('jądro suteczkowe boczne', ((3.25, -93.9, 1541.8), (.6, 1.0, .9)), barwa='#4E3E86', rng=31)
jadro('pole boczne podwzgórza', ((6.4, -98.2, 1546.6), (1.0, 4.4, 2.0)), barwa=BOC, rng=33)
jadro('pole przedwzrokowe przyśrodkowe', ((1.4, -105.0, 1547.8), (.85, 1.35, 2.7), (0, 1, .25)), barwa='#E9C7D2', rng=35); jadro('pole przedwzrokowe boczne', ((3.5, -104.8, 1547.6), (.9, 1.4, 2.6), (0, 1, .25)), barwa='#DDB3C4', rng=37)

CZ = {'część wzrokowa podwzgórza': ('jadro-nadwzrokowe', 'jadro-przykomorowe', 'jadro-skrzyzowania', 'jadro-przednie-podwzgorza'), 'część guzowa podwzgórza': ('jadro-lejka', 'jadro-brzuszno-przysrodkowe', 'jadro-grzbietowo-przysrodkowe', 'jadro-guzowo-suteczkowe', 'jadra-boczne-guza', 'jadro-okolosklepieniowe'), 'część suteczkowa podwzgórza': ('jadro-suteczkowe-przysrodkowe', 'jadro-suteczkowe-boczne', 'jadra-przedsuteczkowe', 'pole-tylne-podwzgorza'),
      'część przyśrodkowa podwzgórza': ('jadro-przykomorowe', 'jadro-skrzyzowania', 'jadro-przednie-podwzgorza', 'jadro-lejka', 'jadro-brzuszno-przysrodkowe', 'jadro-grzbietowo-przysrodkowe', 'jadra-przedsuteczkowe', 'pole-tylne-podwzgorza'), 'część boczna podwzgórza': ('pole-boczne-podwzgorza', 'jadro-nadwzrokowe', 'jadro-guzowo-suteczkowe', 'jadra-boczne-guza')}
for nz, L in CZ.items(): O.z_podstawy(nz, *L)

# ——— 3. otoczenie, przysadka ———
v, t, n = (B['podwzgorze-calosc'][k] for k in 'vtn'); O.dolacz('podwzgórze', 'podwzgorze-calosc', v, t, n=n, mat='jadro', strona='S', zr='bp3d'); O.B['podwzgorze-calosc']['n'] = 'podwzgórze'
def lozysko(h=.3):
    """tkanka podwzgórza rozcięta tak, że jądra leżą w niej do połowy: lewa połowa podwzgórza z ciałem suteczkowatym, zebrana od strony komory do głębokości najbliższych jąder"""
    import trimesh; from scipy import ndimage as nd; from skimage import measure
    J_ = np.concatenate([O.B[q]['v'][::3] for q in O.B if q.startswith(('jadr', 'pole-'))]); lo, hi = np.array([-1.6, -113., 1534.]), np.array([12., -88., 1555.]); N = np.ceil((hi-lo)/h).astype(int); G = np.stack(np.meshgrid(*[lo[i]+h*np.arange(N[i]) for i in range(3)], indexing='ij'), -1); ile = np.zeros(N)
    for k in ('pol-podwzgorze', 'ciala-suteczkowate'): m = trimesh.Trimesh(B[k]['v'], B[k]['t']); m.merge_vertices(); ile = np.maximum(ile, m.contains(G.reshape(-1, 3)).reshape(N))
    for q in [q for q in O.B if q.startswith(('jadr', 'pole-'))]:                                             # drobny zapas tkanki dookoła każdego jądra
        d = cKDTree(O.B[q]['v']).query(G.reshape(-1, 3), distance_upper_bound=1.8)[0].reshape(N); ile = np.maximum(ile, d < 1.25)
    ile = nd.binary_closing(np.pad(ile > 0, 8), iterations=5)[8:-8, 8:-8, 8:-8]; yz = G[0, :, :, 1:].reshape(-1, 2); wagi = np.exp(-((yz[:, None]-J_[None, :, 1:])**2).sum(-1)/(2*1.1**2))+1e-9; gl = nd.gaussian_filter(((wagi*J_[None, :, 0]).sum(1)/wagi.sum(1)).reshape(N[1:]), 1.2)
    s_ = nd.gaussian_filter((ile & (G[..., 0] > gl[None]-.25)).astype('f4'), 1.5); v, t, *_ = measure.marching_cubes(np.pad(s_, 1), .5); v = (v-1)*h+lo; t = t[:, ::-1]
    if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0: t = t[:, ::-1]
    return M.uprosc(v, t, 5200, M.normalne(v, t))[:3]
from scipy.spatial import cKDTree
v, t, n = lozysko(); O.dolacz('podwzgórze', 'podwzgorze-lozysko', v, t, n=n, mat='jadro', strona='L+P'); O.B['podwzgorze-lozysko']['n'] = 'podwzgórze'
P = dict(zr='bp3d'); b('płat przedni przysadki', 'plat-przedni', barwa='#D08E86', **P); b('płat tylny przysadki', 'plat-tylny', barwa='#EAD2C0', **P); b('szypuła przysadki', 'szypula', barwa='#C99AD8', **P)
for id, (pl, k, mat) in POL.items(): v, t, n = (B['pol-'+k][q] for q in 'vtn'); O.dolacz(pl, id, v, t, n=n, mat=mat, strona='L+P', zr='bp3d', barwa={'płat przedni przysadki': '#D08E86', 'płat tylny przysadki': '#EAD2C0'}.get(pl)); O.B[id]['n'] = pl
def rurki(nz, L, mat='wlokna', boki=7, krok=.7, **kw): v, t, n = M.rury(L, boki=boki, krok=krok); return O.bryla(nz, v, t, n=n, mat=mat, czesc=True, **{'strona': 'L+P', **kw})
rurki('słup sklepienia', [([(1.7, -93.5, 1566), (1.9, -98.5, 1564), (2.2, -101.8, 1559.5), (2.6, -102.4, 1555.5)], [1.25, 1.2, 1.15])], boki=12); rurki('część ukryta słupa sklepienia', [([(2.6, -102.3, 1555.6), (3.2, -101.2, 1551), (3.9, -98.6, 1547), (3.8, -96.2, 1543.6), (3.0, -94.6, 1541.9)], [1.1, .95, .8])], boki=12)
q = krzywa([(2.2, -93.6, 1542.4), (2.9, -92.9, 1544.8), (3.4, -92.2, 1546.6)], .5); rurki('pęczek suteczkowy główny', [(q, [.95, .9])], boki=12); rurki('pęczek suteczkowo-nakrywkowy', [(np.array([(3.4, -92.3, 1546.4), (4.0, -89.6, 1546.6), (4.6, -85.5, 1544.4), (4.8, -80.5, 1541), (4.4, -76, 1537)])+[0, 0, d], [.42, .32]) for d in (-.35, .35)])

# ——— 4. drogi do przysadki (akson po aksonie, przez lejek) i naczynia ———
los = np.random.default_rng(8); roz = lambda P_, s: [np.array(P_, float)+los.normal(0, s, 3)*[1, 1, .7]*np.clip(np.abs(np.linspace(-1, 1, len(P_)))[:, None], .35, 1) for _ in range(7)]
LEJ, DOL = [(1.0, -101.6, 1538.6), (.2, -102.6, 1535.2), (-.1, -103.2, 1531.8)], [(.2, -102.6, 1528.6), (.6, -102.0, 1526.4)]
rurki('droga nadwzrokowo-przysadkowa', [(q, [.2, .16]) for q in roz([(6.6, -100.6, 1543.8), (4.6, -102.3, 1542.6), (2.4, -102.3, 1540.8), *LEJ, *DOL], .45)], boki=5); rurki('droga przykomorowo-przysadkowa', [(q, [.2, .16]) for q in roz([(1.7, -100.4, 1550), (2.2, -101.8, 1546), (2.3, -102.2, 1542.4), *LEJ, *DOL], .4)], boki=5, barwa='#D9A86C'); rurki('droga guzowo-przysadkowa', [(q, [.18, .14]) for q in roz([(1.0, -100.8, 1540.2), (.7, -101.5, 1538), (.2, -102.4, 1535.4), (0, -103, 1533.6)], .4)], boki=5, barwa='#C27F5C')
rurki('tętnica przysadkowa górna', [([(12.8, -111.8, 1529.3), (9.3, -108.5, 1532.2), (5.5, -105, 1534.9), (2.4, -103.9, 1536)], [.42, .3]), ([(12.6, -110.6, 1529.8), (9, -106.4, 1533), (5.4, -102.6, 1536.2), (2.6, -101.4, 1537.2)], [.4, .28])], 'naczynie', zr='bp43'); rurki('tętnica przysadkowa dolna', [([(13.2, -105.9, 1521.7), (8.5, -103.5, 1523.5), (4.8, -103.1, 1524.5), (1.9, -101.8, 1526)], [.5, .32])], 'naczynie', zr='bp43')
rurki('żyły wrotne przysadki', [([(1.5*np.cos(a)-.65, -103+1.4*np.sin(a), 1536), (1.35*np.cos(a)-.65, -104+1.3*np.sin(a), 1533), (2.3*np.cos(a)-.65, -105.6+1.6*np.sin(a), 1529.4)], [.2, .26]) for a in np.linspace(-2.6, .2, 6)], 'zyla', strona='S')
def naczyn(id, a=0., b_=1., cz=0): P_, r = os_naczynia(id, cz); u = np.linspace(0, 1, len(P_)); k = (u >= a) & (u <= b_); return P_[k], np.asarray(r)[k]
rurki('tętnica szyjna wewnętrzna', [naczyn('t-szyjna-wewnetrzna', .6, 1.)], 'naczynie', boki=14); rurki('zatoka jamista', [naczyn('z-zatoka-jamista', cz=i) for i in range(15)], 'zyla', boki=8)
v, t, n = W.pierscien((-.65, -105.2, 1533.0), 8.5, 6.2, 1.9, .45, falda=.6); O.bryla('przepona siodła', v, t, n=n, mat='opona', strona='S')

# siodło: prawdziwa kość z naszej czaszki (_miedzymozgowie_robocze/licz_siodlo.py), naczynia i opona w barwach tkanki
for k_, b_ in wczytaj_bryly('siodlo', pelne=True).items(): O.dolacz('listek zewnętrzny opony twardej mózgowia', k_, b_['v'], b_['t'], n=b_['n'], a=b_['a'], mat='tkanka', strona='S', czesc=True, zr='bp3d' if k_ == 'siodlo-kosc' else 'wlasne'); O.B[k_].update(n='#E2D3B9', barwa='#E2D3B9', cichy=1, dom=2)
for k_, kol in {'tetnica-szyjna-wewnetrzna': '#C4232B', 'tetnica-przysadkowa-gorna': '#C4232B', 'tetnica-przysadkowa-dolna': '#C4232B', 'zatoka-jamista': '#3C5AA6', 'zyly-wrotne-przysadki': '#3C5AA6', 'przepona-siodla': '#DCCBC0'}.items():
    for q_ in [q for q in O.B if q == k_ or q == k_+'-wlasna']: O.B[q_].update(mat='tkanka', barwa=kol, n=kol)

# ——— 5. ośrodki: miejsca czynności bez ostrych granic (s. 293–296) ———
for nz, c, r, k in (('ośrodek głodu', (6.0, -96.4, 1545.2), (1.5, 2.4, 2.0), '#B98A5A'), ('ośrodek pragnienia', (6.0, -101.4, 1546.8), (1.4, 2.2, 2.0), '#8FA3C8'), ('ośrodek nasycenia', (2.4, -98.6, 1542.9), (1.7, 2.4, 1.9), '#B9A0DC'), ('ośrodek chroniący przed przegrzaniem', (2.5, -104.3, 1549.6), (1.7, 2.2, 2.2), '#E3A07C'), ('ośrodek chroniący przed oziębieniem', (2.4, -93.6, 1547.0), (1.8, 2.8, 2.3), '#7C6FA8'), ('ośrodek przywspółczulny podwzgórza', (2.4, -101.4, 1545.4), (1.7, 1.9, 1.8), '#D98AA8'), ('ośrodek płciowy', (2.0, -106.6, 1544.8), (1.5, 1.7, 2.0), '#C76E8C')): v, t, n = W.bulka(c, r, nier=.12, rng=len(nz)); O.bryla(nz, v, t, n=n, mat='jadro', barwa=k, strona='L+P')

# ——— 6. widoki ———
GR = {**dict.fromkeys(('jadro-nadwzrokowe', 'jadro-przykomorowe', 'jadro-skrzyzowania', 'jadro-przednie-podwzgorza'), '#D08F76'), **dict.fromkeys(('jadro-lejka', 'jadro-brzuszno-przysrodkowe', 'jadro-grzbietowo-przysrodkowe', 'jadro-guzowo-suteczkowe', 'jadra-boczne-guza', 'jadro-okolosklepieniowe'), '#B08F6E'), **dict.fromkeys(('jadra-przedsuteczkowe', 'pole-tylne-podwzgorza', 'jadro-suteczkowe-przysrodkowe', 'jadro-suteczkowe-boczne'), '#9A8578')}          # trzy grupy jąder: cieplejsza, ochrowa i ciemniejsza odmiana tej samej tkanki
O.dodaj_widok('s-podwzgorze-jadra', 'jądra', gleb=False, az=276, el=4, cel=(1, -95, 1544), szer=66, wys=40, tel=dict(cel=(1, -95, 1541), szer=44, wys=62), pion=dict(cel=(1, -95, 1543), szer=58, wys=56), **MED, barwy=GR, podpisy=['jądro nadwzrokowe', 'jądro przykomorowe', 'jądro skrzyżowania', 'jądro lejka', 'jądro brzuszno-przyśrodkowe', 'jądro grzbietowo-przyśrodkowe', 'jądra ciała suteczkowatego', 'pole tylne podwzgórza', 'jądro przednie podwzgórza', 'jądro guzowo-suteczkowe', 'jądra przedsuteczkowe', 'jądra boczne guza', 'pole boczne podwzgórza', 'spoidło przednie', 'skrzyżowanie wzrokowe', 'jądro okołosklepieniowe', 'wzgórze', 'guzek przedni wzgórza'])
O.dodaj_widok('s-podwzgorze-czynnosci', 'czynności', gleb=False, az=286, el=6, cel=(1, -95, 1545), szer=66, wys=40, pion=dict(cel=(1, -95, 1543), szer=58, wys=56), tel=dict(cel=(1, -95, 1542), szer=44, wys=62), **MED, tlo={'kora': .05, 'mozdzek': 'brak', 'pien': 'brak', 'jadro-*': 'brak', 'jadra-*': 'brak', 'pole-*': 'brak', 'osrodek-*': 'pelny', '*slup*': 'brak', 'peczek-*': 'brak'},
              barwy={'osrodek-glodu': '#C29F68', 'osrodek-pragnienia': '#8C9C94', 'osrodek-nasycenia': '#D9C3A4', 'osrodek-chroniacy-przed-przegrzaniem': '#C07C66', 'osrodek-chroniacy-przed-oziebieniem': '#968F8C', 'osrodek-przywspolczulny-podwzgorza': '#CF8F86', 'osrodek-plciowy': '#A06E62'})
O.dodaj_widok('drogi', 'drogi do przysadki', gleb=False, az=284, el=5, cel=(1, -97, 1540), szer=66, wys=42, pion=dict(cel=(1, -97, 1539), szer=58, wys=58), tel=dict(cel=(1, -97, 1538), szer=44, wys=64), **MED, tlo={'jadra-*': 'brak', 'pole-*': 'brak', 'jadro-*': 'brak', **dict.fromkeys(('jadro-nadwzrokowe', 'jadro-przykomorowe', 'jadro-lejka', 'droga-*-przysadkowa'), 'pelny'), 'podwzgorze-lozysko': 'brak', 'polowa-podwzgorza': .18, 'polowa-lejka': .22, 'polowa-szypuly': .22, 'polowa-plata-tylnego': .5, '*slup*': 'brak', 'peczek-*': 'brak'},
              podpisy=['droga nadwzrokowo-przysadkowa', 'droga przykomorowo-przysadkowa', 'droga guzowo-przysadkowa', 'jądro nadwzrokowe', 'jądro przykomorowe', 'jądro lejka', 'płat tylny przysadki', 'płat przedni przysadki', 'lejek', 'skrzyżowanie wzrokowe'])
O.dodaj_widok('przysadka', 'przysadka i siodło', gleb=False, az=148, el=46, cel=(0, -101, 1524), szer=104, wys=68, pion=dict(cel=(0, -102, 1524), szer=90, wys=92), tel=dict(cel=(0, -102, 1524), szer=74, wys=98), prawa=None, strona=0, tlo={'jadro-*': 'brak', 'jadra-*': 'brak', 'pole-*': 'brak', '*slup*': 'brak', 'peczek-*': 'brak', 'podwzgorze-calosc': 'brak', 'podwzgorze-lozysko': 'brak', 'ciala-suteczkowate': 'brak', 'spoidlo-przednie': 'brak', 'blaszka-krancowa': 'brak', **dict.fromkeys(POL, 'brak'), 'wzgorze-z-zewnatrz': 'brak', 'guzek-przedni-wzgorza': 'brak', **dict.fromkeys(CALE[1:], 'pelny'), 'spoidlo-przednie': 'brak', 'blaszka-krancowa': 'brak', **dict.fromkeys(('tetnica-szyjna-wewnetrzna', 'zatoka-jamista', 'przepona-siodla', 'tetnica-przysadkowa-*', 'zyly-wrotne-przysadki', 'siodlo-kosc', 'siodlo-podstawa'), 'pelny'), 'pasmo-wzrokowe': 'brak'},
              podpisy=['płat przedni przysadki', 'płat tylny przysadki', 'lejek', 'przepona siodła', 'tętnica szyjna wewnętrzna', 'zatoka jamista', 'tętnica przysadkowa górna', 'żyły wrotne przysadki', 'tętnica przysadkowa dolna', 'skrzyżowanie wzrokowe', 'szypuła przysadki'])
if __name__ == '__main__': O.zapisz()
