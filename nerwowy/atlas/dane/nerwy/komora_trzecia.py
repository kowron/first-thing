"""Komora trzecia i nadwzgórze (t. IV, s. 267–272, 285; ryc. 170–172, 204). Pierwszy widok to połowa mózgowia przecięta pośrodku, jak na rycinie 172: patrzymy na ścianę boczną komory."""
from _wspolne import *
from nerwy import *
import mozgowie as M
import _miedzymozgowie as W
B = {**wczytaj_bryly('miedzymozgowie', pelne=True), **{k: w for k, w in wczytaj_bryly('pien', pelne=True).items() if k.startswith('pol-')}}

# ——— 1. kadr i tło ———
POL = {'polowa-podwzgorza': 'pelny', **dict.fromkeys(('polowa-skrzyzowania', 'polowa-spoidla-przedniego', 'polowa-blaszki-krancowej', 'polowa-lejka', 'polowa-plata-przedniego', 'polowa-plata-tylnego', 'polowa-szypuly'), 'pelny')}
CALE = ('skrzyzowanie-wzrokowe-wlasna', 'spoidlo-przednie', 'blaszka-krancowa', 'lejek', 'przysadka', 'podwzgorze-calosc', 'podwzgorze-gorna-czesc', 'guz-popielaty', 'szyszynka', 'spoidlo-tylne', 'cialo-modzelowate', 'sklepienie', 'pien', 'mozdzek', 'slup-sklepienia', 'czesc-ukryta-slupa-sklepienia')
NOWE = {'polowa-szyszynki': ('szyszynka', 'pol-szyszynka', 'jadro'), 'polowa-spoidla-tylnego': ('spoidło tylne', 'pol-spoidlo-tylne', 'wlokna'), 'polowa-ciala-modzelowatego': ('ciało modzelowate', 'pol-cialo-modzelowate', 'wlokna'), 'polowa-sklepienia': ('sklepienie', 'pol-sklepienie', 'wlokna'), 'polowa-srodmozgowia': ('śródmózgowie', 'pol-srodmozgowie', 'mozg'), 'polowa-mostu': ('most', 'pol-most', 'mozg'), 'polowa-rdzenia': ('rdzeń przedłużony', 'pol-rdzen-przedluzony', 'mozg'), 'polowa-mozdzku': ('móżdżek', 'pol-mozdzek', 'mozg'), 'polowa-stropu': ('tkanka naczyniówkowa komory trzeciej', 'pol-strop', 'jadro'), 'przegroda-blaszka': ('przegroda przezroczysta', 'pol-przegroda', 'mozg')}
WZG = {'wzgorze-wlasna': 'brak', 'poduszka-wzgorza': 'brak', 'wzgorze-z-zewnatrz': 'pelny', 'poduszka-z-zewnatrz': 'pelny', 'guzek-przedni-wzgorza': 'pelny'}
O = Okolica('komora_trzecia', 'Komora trzecia i nadwzgórze', widok=dict(
    podstawa=True, tkanka=True, kr='Komora trzecia', nazwa='ściana boczna', cel=(0, -86, 1552), szer=88, wys=54, az=277, el=5, poziom=4, bok='L', prawa='brak',
    tel=dict(cel=(0, -86, 1549), szer=62, wys=92), pion=dict(cel=(0, -86, 1552), szer=84, wys=70), glebokosc=[dict(id='kora', n='kora', tlo={'*': 'brak', 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny'}, podpisy=['zakręt obręczy', 'przedklinek', 'klinek', 'zakręt czołowy przyśrodkowy', 'płat czołowy', 'móżdżek', 'most']), dict(id='sciana', n='komora', start=True)]),
    tlo={**WZG, **POL, **dict.fromkeys(CALE, 'brak'), **dict.fromkeys(NOWE, 'pelny'), 'kora': 'pelny', 'k-przekroj': 'brak', 'polowa-mozdzku': 'brak', 'komora-czwarta': 'pelny', 'wodociag-mozgu': 'pelny',
         **dict.fromkeys(('hipokamp', 'wyspa', 'istota-biala', '*-komory-bocznej', 'komora-trzecia', 'komora-trzecia-odlew', 'zachylek-*', 'jadro-uzdeczki-*', 'tkanka-naczyniowkowa-komory-trzeciej', 'splot-naczyniowkowy-komory-bocznej', 'peczek-*', 'wzgorki-*', 'ramie-*', 'czesc-wzgorzowa-sciany-bocznej-komory-trzeciej', 'czesc-podwzgorzowa-sciany-bocznej-komory-trzeciej', 'narzad-*', 'pole-najdalsze', 'pole-najdalsze-w-bryle', 'ciala-suteczkowate', 'pasmo-wzrokowe'), 'brak'), 'ciala-suteczkowate': 'pelny', 'pole-przedwzrokowe': 'brak'})
def b(pl, klucz, mat='jadro', strona='S', **kw): v, t, n = (B[klucz][k] for k in 'vtn'); return O.bryla(pl, v, t, n=n, mat=mat, strona=strona, **kw)

# ——— 2. ściany komory ———
b('część wzgórzowa ściany bocznej komory trzeciej', 'sciana-wzgorzowa', strona='L+P', czesc=True, zr='allen', barwa='#E0B4A0'); b('część podwzgórzowa ściany bocznej komory trzeciej', 'sciana-podwzgorzowa', strona='L+P', czesc=True, zr='bp3d', barwa='#A98BC8')
b('bruzda podwzgórzowa', 'bruzda-podwzgorzowa', 'jadro', 'L+P', barwa='#4A2C30')
b('tkanka naczyniówkowa komory trzeciej', 'strop'); b('splot naczyniówkowy komory trzeciej', 'splot-trzeciej', czesc=True); b('splot naczyniówkowy komory bocznej', 'splot-bocznej', strona='L+P', czesc=True)
for id, (pl, k, mat) in NOWE.items(): v, t, n = (B[k][q] for q in 'vtn'); O.dolacz(pl, id, v, t, n=n, mat=mat, strona='L' if 'strop' in id else 'L+P', czesc=True, zr='wlasne' if 'strop' in id or 'przegr' in id else 'bp3d' if k not in ('pol-cialo-modzelowate', 'pol-sklepienie') else 'allen', barwa=M.barwa('szyszynka') if 'szyszynk' in id else None); O.B[id]['n'] = pl
v, t, n = M.rury([(np.array([(1.1, -95.8, 1561.2), (.75, -92, 1563.0), (.6, -86, 1563.8), (.6, -80, 1563.0), (.6, -75, 1559.4), (.5, -70.5, 1553.8), (.1, -65.5, 1551.4), (-.3, -61.5, 1552.6)]), [.28, .36, .42, .5])], boki=9); O.bryla('żyła wewnętrzna mózgu', v, t, n=n, mat='zyla', strona='L+P')          # biegnie w stropie komory, tuż przy płaszczyźnie pośrodkowej

# ——— 3. zachyłki: pola na odlewie komory ———
for nz, k, c in (('trójkątny', 'trojkatny', '#E9B4C8'), ('wzrokowy', 'wzrokowy', '#B7A8E8'), ('lejka', 'lejka', '#F0C9A0'), ('szyszynkowy', 'szyszynkowy', '#C9A0D8'), ('nadszyszynkowy', 'nadszyszynkowy', '#A9C4D8')): b(f'zachyłek {nz}', 'zach-'+k, 'plyn', czesc=True, zr='bp3d', barwa=c)
O.miejsce('zachyłek woreczkowy', (-.65, -97.0, 1541.2), prom=1.4, poziom=4, strona='S'); O.miejsce('wejście do wodociągu mózgu', (-.65, -76.2, 1545.4), prom=1.6, poziom=4, strona='S')

# ——— 4. nadwzgórze ———
for nz, c, r, k in (('jądro uzdeczki przyśrodkowe', (2.6, -73.0, 1550.0), (.75, 1.9, 1.15), '#E3A9BC'), ('jądro uzdeczki boczne', (4.3, -73.4, 1549.9), (1.2, 2.2, 1.45), '#9C7EC0')): v, t, n = W.bulka(c, r, (-.25, 1, -.35), rng=len(nz)); O.bryla(nz, v, t, n=n, mat='jadro', barwa=k, strona='L+P')
los = np.random.default_rng(3); v, t, n = M.rury([(np.array([(3.4, -74.2, 1548.8), (3.2, -77, 1545.4), (2.6, -81.5, 1542.4), (1.9, -86.5, 1539.8), (1.0, -90.4, 1537.6)])+los.normal(0, .28, 3), [.26, .2]) for _ in range(7)], boki=6, krok=.9); O.bryla('pęczek tyłozgięty', v, t, n=n, mat='wlokna', strona='L+P', czesc=True)
lin = lambda P, r=.2: M.rury([(np.array(P, float), [r*.7, r, r*.7])], boki=7, krok=.5)
for nz, P in (('bruzda uzdeczki', [(5.6, -76.6, 1552.4), (6.2, -74.2, 1551.4), (6.3, -71.8, 1549.8), (5.4, -70.2, 1548)]), ('bruzda podszyszynkowa', [(5.2, -70.0, 1547.3), (3.4, -69.2, 1546.4), (1.9, -68.9, 1545.4)])): v, t, n = lin(P); O.bryla(nz, v, t, n=n, mat='jadro', barwa='#3E2226', strona='L+P')
for nz, c, r, o in (('blaszka górna szyszynki', (-.65, -68.6, 1547.6), (1.7, 1.5, .28), (0, 1, -.3)), ('blaszka dolna szyszynki', (-.65, -70.4, 1545.5), (1.6, 1.7, .28), (0, 1, .15))): v, t, n = W.bulka(c, r, o, nier=.02); O.bryla(nz, v, t, n=n, mat='wlokna')
O.miejsce('guzek uzdeczki', (3.4, -73.6, 1551.9), prom=1.4, poziom=4)

# ——— 5. małe narządy pod wyściółką ———
for nz, c, r in (('narząd podsklepieniowy', (-.65, -98.9, 1561.6), 1.15), ('narząd przedwzrokowy', (-.65, -107.0, 1545.6), 1.1)): v, t, n = W.bulka(c, (r, r*1.1, r)); O.bryla(nz, v, t, n=n, mat='jadro', barwa='#C2456A', strona='S')
v, t, n = W.bulka((.35, -65.7, 1496.2), (.75, .8, 1.5)); O.dolacz('pole najdalsze', 'pole-najdalsze-w-bryle', v, t, n=n, mat='jadro', barwa='#C2456A', strona='L+P'); O.B['pole-najdalsze-w-bryle']['n'] = 'pole najdalsze'

# ——— 6. widoki ———
O.dodaj_widok('s-komora-trzecia-zachylki', 'zachyłki', az=290, el=7, cel=(0, -86, 1550), szer=66, wys=38, tel=dict(cel=(0, -86, 1548), szer=48, wys=70), tlo={'kora': .08, 'polowa-ciala-modzelowatego': 'brak', 'polowa-sklepienia': 'brak', 'komora-trzecia-odlew': 'pelny', 'zachylek-*': 'pelny', 'wzgorze-z-zewnatrz': 'brak', 'poduszka-z-zewnatrz': 'brak', 'guzek-przedni-wzgorza': 'brak', 'polowa-podwzgorza': 'brak', 'prazek-rdzenny-wzgorza': 'brak', 'tasma-wzgorza': 'brak', 'trojkat-uzdeczki': 'brak', 'bruzda-*': 'brak', 'polowa-stropu': 'brak', 'splot-naczyniowkowy-komory-trzeciej': 'brak', 'zyla-wewnetrzna-mozgu': 'brak', 'przegroda-blaszka': 'brak'}, gleb=False)
O.dodaj_widok('s-nadwzgorze', 'nadwzgórze', az=196, el=34, gleb=False, cel=(0, -72.5, 1551), szer=42, wys=25, tel=dict(cel=(0, -72.5, 1549), szer=29, wys=42), bok=None, prawa=None, tlo={**dict.fromkeys((*POL, *NOWE, 'komora-czwarta', 'wodociag-mozgu'), 'brak'), 'kora': .05, 'pien': 'pelny', 'szyszynka': 'pelny', 'spoidlo-tylne': 'pelny', 'wzgorki-*': 'pelny', 'ramie-*': 'pelny', 'trojkat-uzdeczki': .4, 'tkanka-naczyniowkowa-komory-trzeciej': 'brak', 'jadro-uzdeczki-*': 'pelny', 'splot-*': 'brak', 'zyla-*': 'brak', 'ciala-suteczkowate': 'brak', 'blaszka-gorna-szyszynki': 'pelny'},
              podpisy=['szyszynka', 'trójkąt uzdeczki', 'spoidło uzdeczek', 'spoidło tylne', 'prążek rdzenny wzgórza', 'jądra uzdeczki', 'poduszka wzgórza', 'wzgórki górne', 'zrost międzywzgórzowy', 'bruzda uzdeczki', 'bruzda podszyszynkowa', 'wzgórze', 'taśma wzgórza', 'guzek przedni wzgórza',
                       'ciało modzelowate', 'sklepienie', 'przegroda przezroczysta', 'śródmózgowie', 'most', 'rdzeń przedłużony', 'móżdżek', 'przysadka', 'płat przedni przysadki', 'płat tylny przysadki', 'szypuła przysadki'])          # druga linia: otoczenie, którego scena nie wymienia – bez tych nazw atlas nie pokazałby go w żadnym widoku
O.dodaj_widok('s-narzady-podwysciolkowe', 'narządy podwyściółkowe', gleb=False, az=277, el=4, cel=(0, -86, 1528), szer=138, wys=84, tel=dict(cel=(0, -84, 1527), szer=84, wys=126), tlo={'narzad-*': 'pelny', 'pole-najdalsze-w-bryle': 'pelny', 'polowa-mozdzku': 'pelny', 'bruzda-uzdeczki': 'brak', 'bruzda-podszyszynkowa': 'brak'},
              podpisy=['narząd podsklepieniowy', 'narząd przedwzrokowy', 'pole najdalsze', 'otwór międzykomorowy', 'blaszka krańcowa', 'splot naczyniówkowy komory trzeciej', 'komora czwarta', 'komora trzecia'])
O.dodaj_widok('strop', 'strop i splot', gleb=False, az=188, el=50, cel=(0, -82, 1558), szer=68, wys=40, tel=dict(cel=(0, -82, 1555), szer=46, wys=68), bok=None, prawa=None, tlo={**dict.fromkeys((*POL, *NOWE, 'komora-czwarta', 'wodociag-mozgu'), 'brak'), 'kora': .05, 'pien': 'pelny', 'szyszynka': 'pelny', 'wzgorki-*': 'pelny', 'polowa-stropu': 'pelny', 'splot-naczyniowkowy-komory-bocznej': 'pelny', 'splot-naczyniowkowy-komory-trzeciej': 'pelny', 'komora-trzecia-odlew': 'brak', 'bruzda-*': 'brak', 'zyla-wewnetrzna-mozgu': 'pelny'},
              podpisy=['tkanka naczyniówkowa komory trzeciej', 'splot naczyniówkowy komory trzeciej', 'żyła wewnętrzna mózgu', 'splot naczyniówkowy komory bocznej', 'taśma wzgórza', 'prążek rdzenny wzgórza', 'szyszynka', 'wzgórze', 'poduszka wzgórza', 'wzgórki górne'])
if __name__ == '__main__': O.zapisz()
