"""Wspólne dla okolic półkul mózgu: powierzchnia kory z bryly/kora.npz (liczy ją _polkule_robocze/), grupy zakrętów, barwy i tło."""
from _wspolne import *
from nerwy import *
import mozgowie as M, mozgowie_tkanka as MT, _miedzymozgowie as W
from _pien import SCB, KIKUTY, NERWY
X0 = -.65; KORA = MT.POWIERZCHNIE['kora']; BRUZDA = KORA; DNO = '#9A6656'
B = wczytaj_bryly('kora', pelne=True)
k = lambda *L: ['k-'+q for q in L]
CZOLO = k('zakret-przedsrodkowy', 'zakret-czolowy-gorny', 'zakret-czolowy-srodkowy', 'czesc-wieczkowa', 'czesc-trojkatna', 'czesc-oczodolowa', 'wieczko-czolowe', 'zakret-czolowy-przysrodkowy', 'biegun-czolowy', 'zakret-prosty', 'zakrety-oczodolowe'); CIEM = k('zakret-zasrodkowy', 'wieczko-ciemieniowe', 'placik-ciemieniowy-gorny', 'zakret-nadbrzezny', 'zakret-katowy', 'przedklinek'); SKRON = k('zakret-skroniowy-gorny', 'zakret-skroniowy-srodkowy', 'zakret-skroniowy-dolny', 'zakrety-skroniowe-poprzeczne', 'zakret-potyliczno-skroniowy-boczny', 'zakret-wrzecionowaty'); POTYL = k('klinek', 'zakret-jezykowaty', 'zakret-potyliczny-gorny', 'zakret-potyliczny-srodkowy', 'zakret-potyliczny-dolny', 'biegun-potyliczny'); LIMB = k('zakret-obreczy', 'ciesn-zakretu-obreczy', 'zakret-hipokampa', 'hak', 'pole-podspoidlowe', 'zakret-przykrancowy', 'zakret-okalajacy', 'zakret-polksiezycowaty'); WSZYSTKIE = [*CZOLO, 'k-placik-okolosrodkowy', *CIEM, *SKRON, *POTYL, *LIMB, 'k-wyspa']
PRZYSR = k('zakret-czolowy-przysrodkowy', 'placik-okolosrodkowy', 'przedklinek', 'klinek', 'zakret-obreczy', 'ciesn-zakretu-obreczy', 'pole-podspoidlowe', 'zakret-przykrancowy'); DOLNA = k('zakret-prosty', 'zakrety-oczodolowe', 'zakret-wrzecionowaty', 'zakret-potyliczno-skroniowy-boczny', 'zakret-jezykowaty', 'zakret-hipokampa', 'hak', 'zakret-okalajacy', 'zakret-polksiezycowaty'); BOCZNA = [q for q in WSZYSTKIE if q not in PRZYSR+DOLNA and q not in ('k-wyspa', 'k-wieczko-czolowe', 'k-wieczko-ciemieniowe', 'k-zakrety-skroniowe-poprzeczne')]
# odcienie płatów: ta sama tkanka, cieplejsza i chłodniejsza; w widoku wchodzą w 42%
BP = {'czolo': '#D69A82', 'ciem': '#BB99AC', 'skron': '#C2AC82', 'potyl': '#9C9BB0', 'limb': '#DDBFAE'}
PLATY = {**dict.fromkeys(CZOLO, BP['czolo']), 'k-placik-okolosrodkowy': '#C98F8C', **dict.fromkeys(CIEM, BP['ciem']), **dict.fromkeys(SKRON, BP['skron']), **dict.fromkeys(POTYL, BP['potyl']), **dict.fromkeys(LIMB, BP['limb'])}
NIESTALE = ('bruzda-czolowa-przyposrodkowa', 'bruzda-czolowa-srodkowa', 'bruzda-promienista', 'bruzda-przekatna'); BRZEGI = ('brzeg-gorny-polkuli', 'brzeg-dolny-polkuli', 'brzeg-przysrodkowy-polkuli')
BRUZDY = [q for q in B if q.startswith(('bruzd', 'galaz-', 'czesc-podcz', 'czesc-brz', 'czesc-prz')) and q not in NIESTALE]
bez = lambda *L: dict.fromkeys(L, 'brak'); tak = lambda *L: dict.fromkeys(L, 'pelny')
# wszystko, co w środku mózgu ma swoje okolice i co tutaj zasłaniałoby albo przeciekało przez wspólne nazwy
CIETE = [q for p in sorted((Path(__file__).parent/'bryly').glob('glab_*.npz')) for q in wczytaj_bryly(p.stem) if q != 'okno-wyspa']                       # czyste cięcia półkuli (_glab.py) mają nazwę „kresomózgowie”, której nie ma w scenach innych okolic
WNETRZE = {**SCB, **bez(*CIETE, 'prog-w-oknie', 'wyspa-plat', *NERWY, 'rdzen-kregowy', 'rdzen-kregowy-poczatek', 'k-przekroj-rama', 'wzgorze-wlasna', 'wzgorze-z-zewnatrz', 'poduszka-z-zewnatrz', 'poduszka-wzgorza', 'polowa-*', 'pole-najdalsze-w-bryle', 'komora-trzecia', 'komora-trzecia-odlew', 'przegroda-blaszka', 'cialo-modzelowate', 'sklepienie', 'spoidlo-przednie', 'spoidlo-tylne', 'hipokamp', 'szyszynka')}
TLO = {**WNETRZE, 'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny', 'komory': 'brak', 'istota-biala': 'brak', **bez(*KIKUTY, *NIESTALE, *BRZEGI), 'pasmo-wzrokowe': 'pelny', 'skrzyzowanie-wzrokowe-wlasna': 'pelny', 'ciala-suteczkowate': 'pelny'}
def lata(O, pl, id, strona='L+P', n=None, **kw):
    """kawałek powierzchni kory pod nazwą pl; n – barwa wprost ('#…')"""
    b = B[id]; O.bryla(pl, b['v'], b['t'], n=b['n'], a=b['a'], bryla_=id, mat='mozg', strona=strona, czesc=True, zr='allen', **kw); O.B[id]['n'] = n or KORA
def dolacz(O, pl, id, strona='L+P', n=None, **kw):
    b = B[id]; O.dolacz(pl, id, b['v'], b['t'], n=b['n'], a=b['a'], mat='mozg', strona=strona, czesc=True, zr='allen', **kw); O.B[id]['n'] = n or KORA
def mieszaj(a, b, u): a, b = MT.rgb(a), MT.rgb(b); return '#%02X%02X%02X' % tuple(int(round(255*x)) for x in a*(1-u)+b*u)
def zbior(O, pl, *id, **kw): O.z_podstawy(pl, *id, **kw)
# cięcie pośrodkowe: połówki przecięte dokładnie pośrodku (okolica komory trzeciej) i cztery części ciała modzelowatego (okolica półkuli od środka)
POLOWY = ('polowa-podwzgorza', 'polowa-skrzyzowania', 'polowa-spoidla-przedniego', 'polowa-blaszki-krancowej', 'polowa-lejka', 'polowa-plata-przedniego', 'polowa-plata-tylnego', 'polowa-szypuly', 'polowa-szyszynki', 'polowa-spoidla-tylnego', 'polowa-sklepienia', 'polowa-srodmozgowia', 'polowa-mostu', 'polowa-rdzenia', 'polowa-mozdzku'); MOZDZ = ('pm-rzezba', 'pm-biel', 'pm-kora', 'pm-ziarnista', 'pm-dno'); MOZG = ('polowa-srodmozgowia', 'polowa-mostu', 'polowa-rdzenia', 'polowa-mozdzku', *MOZDZ); MODZ = ('dziob-ciala-modzelowatego', 'kolano-ciala-modzelowatego', 'pien-ciala-modzelowatego', 'plat-ciala-modzelowatego')
CIECIE = {**TLO, **bez('mozdzek', 'pien', 'k-przekroj', 'skrzyzowanie-wzrokowe-wlasna', 'pasmo-wzrokowe', 'blaszka-krancowa', 'lejek', 'przysadka', 'podwzgorze-calosc', 'podwzgorze-gorna-czesc', 'guz-popielaty', 'czesc-ukryta-slupa-sklepienia', 'zachylek-*', 'jadro-uzdeczki-*', 'pole-przedwzrokowe', 'otwor-*', 'polowa-ciala-modzelowatego', 'splot-*', 'tkanka-*', 'polowa-stropu', 'slup-sklepienia', 'polowa-mozdzku'), **tak(*[q for q in POLOWY if q != 'polowa-mozdzku'], *MOZDZ, *MODZ, 'wzgorze-z-zewnatrz', 'poduszka-z-zewnatrz', 'komora-czwarta', 'wodociag-mozgu', 'przegroda-blaszka', 'ciala-suteczkowate')}
CI_NAZWY = ['ciało modzelowate', 'wzgórze', 'sklepienie', 'podwzgórze', 'śródmózgowie', 'most', 'rdzeń przedłużony', 'móżdżek', 'komora czwarta', 'wodociąg mózgu', 'spoidło przednie', 'spoidło tylne', 'szyszynka', 'ciała suteczkowate', 'skrzyżowanie wzrokowe', 'blaszka krańcowa', 'poduszka wzgórza', 'przegroda przezroczysta', 'przysadka', 'lejek']
