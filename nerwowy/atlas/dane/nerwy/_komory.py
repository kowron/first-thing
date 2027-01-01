"""Wspólne dla okolic komór mózgowia: malowany przekrój pośrodkowy z otwartymi komorami (bryly/komory_posrodek) i kosmkowate sploty naczyniówkowe (bryly/komory_sploty). Liczą je skrypty z _komory_robocze/."""
from pathlib import Path
from nerwy import wczytaj_bryly, slug
from _bryly_wspolne import wczytaj_tk, tk
PLACIKI = {'jezyczek': 'języczek móżdżku', 'placik-srodkowy': 'płacik środkowy', 'czub': 'czub', 'spadzistosc': 'spadzistość', 'lisc': 'liść robaka', 'guz': 'guz robaka', 'piramida': 'piramida robaka', 'czopek': 'czopek', 'grudka': 'grudka'}
NAZWY = {'c-cialo-modzelowate': 'ciało modzelowate', 'c-sklepienie': 'sklepienie', 'c-przegroda': 'przegroda przezroczysta', 'c-spoidlo-przednie': 'spoidło przednie', 'c-blaszka-krancowa': 'blaszka krańcowa', 'c-skrzyzowanie': 'skrzyżowanie wzrokowe', 'c-plat-przedni': 'płat przedni przysadki', 'c-plat-tylny': 'płat tylny przysadki', 'c-szypula': 'szypuła przysadki', 'c-dno': 'guz popielaty', 'c-spoidlo-uzdeczek': 'spoidło uzdeczek', 'c-spoidlo-tylne': 'spoidło tylne', 'c-szyszynka': 'szyszynka', 'c-pokrywa': 'śródmózgowie', 'c-srodmozgowie': 'śródmózgowie', 'c-most': 'most', 'c-rdzen': 'rdzeń przedłużony', 'c-zaslona-gorna': 'zasłona rdzeniowa górna', 'c-zrost': 'zrost międzywzgórzowy',
         **{'m-'+k: n for k, n in PLACIKI.items()}, 'm-biel': 'drzewo życia', 's-wzgorze': 'część wzgórzowa ściany bocznej komory trzeciej', 's-podwzgorze': 'część podwzgórzowa ściany bocznej komory trzeciej', 's-bruzda': 'bruzda podwzgórzowa', 's-otwor': 'otwór międzykomorowy', 's-wejscie': 'wejście do wodociągu mózgu', 's-z-wzrokowy': 'zachyłek wzrokowy', 's-z-lejka': 'zachyłek lejka', 's-z-szyszynkowy': 'zachyłek szyszynkowy', 's-z-nadszyszynkowy': 'zachyłek nadszyszynkowy', 's-z-trojkatny': 'zachyłek trójkątny', 's-prazek': 'prążek rdzenny wzgórza', 's-uzdeczka': 'trójkąt uzdeczki', 's-komora-czwarta': 'komora czwarta', 's-wodociag': 'wodociąg mózgu', 's-velum': 'tkanka naczyniówkowa komory trzeciej', 's-sutkowate': 'ciała suteczkowate'}
SCIANY3 = ['s-wzgorze', 's-podwzgorze', 's-bruzda', 's-otwor', 's-wejscie', 's-z-wzrokowy', 's-z-lejka', 's-z-szyszynkowy', 's-z-nadszyszynkowy', 's-z-trojkatny', 's-prazek', 's-uzdeczka']
MOZDZEK = ['m-'+k for k in (*PLACIKI, 'biel')]; BIALE = ('modzelowate', 'sklepienie', 'spoidlo', 'skrzyz', 'biel', 'zaslona', 'sutkowate')
SPLOT, SPLOT2, KLEBEK = '#A04C46', '#D08A7E', '#96453F'                       # w głębi kosmków i na ich końcach
obraz_posrodka = lambda: (Path(__file__).parent/'bryly/komory_posrodek_obraz.webp').read_bytes()
def takze(O, id, *L):
    for pl in L: O.pola_ciecia.setdefault(slug(pl), [pl, []])[1].append(id)
def posrodek(O, przed, bez=(), bryly=None, nowe={}):
    """malowany przekrój pośrodkowy w okolicy O; przed – początek identyfikatorów (w każdej okolicy inny), bez – których części nie brać, nowe – nazwy, których okolica jeszcze nie ma: {część: poziom}. Zwraca {część: identyfikator}"""
    B = bryly or wczytaj_tk('komory_posrodek'); W = {}
    for k, pl in NAZWY.items():
        if k in bez or k not in B: continue
        sciana = k[0] == 's'; c = '#EBDCC8' if any(q in k for q in BIALE) else '#C99F90'; W[k] = tk(O, pl, przed+k, B[k], c, strona='S', nowa=k in nowe, mk=1.25 if sciana else .8, **({'poziom': nowe[k]} if k in nowe else {})); O.B[W[k]]['dom'] = 3
    O.pola_ciecia = getattr(O, 'pola_ciecia', {}); [takze(O, W[k], 'komora trzecia') for k in SCIANY3 if k in W]; [takze(O, W[k], 'móżdżek') for k in MOZDZEK if k in W]
    return W
def splot(O, pl, id, klucz, strona='L+P', nowa=False, c=None, **kw):
    """kosmkowaty splot naczyniówkowy (część z komory_sploty)"""
    tk(O, pl, id, wczytaj_tk('komory_sploty')[klucz], c or SPLOT, SPLOT2, strona=strona, nowa=nowa, mk=1.3, **kw); return id
# ——— komora czwarta z bliska (bryly/komory_czwarta) ———
DNO = {'bruzda-posrodkowa': 'bruzda pośrodkowa dołu równoległobocznego', 'wynioslosc': 'wyniosłość przyśrodkowa', 'wzgorek-twarzowy': 'wzgórek nerwu twarzowego', 'trojkat-podjezykowy': 'trójkąt nerwu podjęzykowego', 'trojkat-bledny': 'trójkąt nerwu błędnego', 'sznur': 'sznur rozdzielający', 'pole-najdalsze': 'pole najdalsze', 'pole-przedsionkowe': 'pole przedsionkowe dołu równoległobocznego', 'guzek-sluchowy': 'guzek słuchowy', 'dolek-dolny': 'dołek dolny', 'dolek-gorny': 'dołek górny', 'miejsce-sinawe': 'miejsce sinawe', 'bruzda-graniczna': 'bruzda graniczna', 'prazki': 'prążki rdzenne komory czwartej', 'gora': 'część górna dołu równoległobocznego', 'dol': 'część dolna dołu równoległobocznego'}
UKLAD = lambda: dict(__import__('numpy').load(Path(__file__).parent/'bryly/komory_czwarta_uklad.npz'))
obraz_czwartej = lambda: (Path(__file__).parent/'bryly/komory_czwarta_obraz.webp').read_bytes(); obraz_dna = lambda: (Path(__file__).parent/'bryly/komory_dno_obraz.webp').read_bytes()
def dno(O, przed, wspolny=False):
    """dno komory czwartej jako jedna rzeźba podzielona na nazwane pola; wspolny – obraz okolicy to komory_czwarta_obraz (dno jest na nim obok przekroju), inaczej komory_dno_obraz"""
    import numpy as np; B = wczytaj_tk('komory_czwarta'); a = UKLAD()['dno']; W = {}
    for k, pl in DNO.items():
        if 'd-'+k not in B: continue
        b = B['d-'+k]; b = {**b, 'u': np.asarray(b['u'])*a[2:]+a[:2]} if wspolny else b; W[k] = tk(O, pl, przed+k, b, {'miejsce-sinawe': '#93929C', 'trojkat-bledny': '#B28A78', 'pole-najdalsze': '#B87E70', 'prazki': '#F3E7D5', 'sznur': '#EFE2D0'}.get(k, '#D9B7A6'), strona='S', nowa=False, mk=1.3); O.B[W[k]]['dom'] = 3
    for k, id in W.items(): takze(O, id, 'dół równoległoboczny')
    return W
def posrodek4(O, przed, bez=()):
    """dolna część przekroju pośrodkowego (móżdżek, pień, komora czwarta) na wspólnym obrazie komory czwartej"""
    import numpy as np; a = UKLAD()['posrodek']; B = wczytaj_tk('komory_posrodek'); C = {}
    for k in ('m-'+q for q in (*PLACIKI, 'biel')): C[k] = B[k]
    for k in ('c-pokrywa', 'c-srodmozgowie', 'c-most', 'c-rdzen', 'c-zaslona-gorna', 's-komora-czwarta', 's-wodociag'): C[k] = B[k]
    for b in C.values(): b['u'] = np.asarray(b['u'])*a[2:]*a[:2]
    return posrodek(O, przed, bez, C)
