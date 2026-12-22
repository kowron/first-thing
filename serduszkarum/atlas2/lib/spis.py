#!/usr/bin/env python3
"""Tworzy A/tablice/spis.json: które id należy (głównie) do której tablicy. Dziedziczy się w dół drzewa; głębszy wpis wygrywa.
Zmiana przydziału = poprawka tutaj i ponowne uruchomienie."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlaslib import drzewo, A
TAB = [('calosc','Całość','calosc'),('serce','Serce','klatka'),('aorta-piersiowa','Łuk aorty i aorta piersiowa','klatka'),('klatka-przod','Przednia ściana klatki piersiowej','klatka'),('szyja','Szyja','glowa'),('glowa-bok','Głowa z boku','glowa'),('jezyk-gardlo','Język i gardło','glowa'),('szczekowa','Tętnica szczękowa','glowa'),('jama-nosowa','Jama nosowa i podniebienie','glowa'),('ucho','Ucho i kanały kości skroniowej','glowa'),('mozg','Mózgowie','glowa'),('oczodol','Oczodół','glowa'),('rdzen','Rdzeń kręgowy','glowa'),('pacha','Bark i dół pachowy','kg'),('ramie','Ramię i łokieć','kg'),('przedramie','Przedramię','kg'),('reka','Ręka','kg'),('aorta-brzuszna','Aorta brzuszna','brzuch'),('pien-trzewny','Pień trzewny','brzuch'),('krezkowe','Tętnice krezkowe','brzuch'),('miednica-meska','Miednica męska','miednica'),('miednica-zenska','Miednica żeńska','miednica'),('krocze','Krocze i prącie','miednica'),('pachwina','Pachwina i przednia ściana brzucha','kd'),('udo','Udo','kd'),('kolano','Kolano','kd'),('podudzie','Podudzie','kd'),('stopa','Stopa','kd')]
P = {'serce':'serce','luk-aorty':'aorta-piersiowa','t-szyjna-wspolna':'szyja','t-szyjna-wspolna-prawa':'aorta-piersiowa','t-podobojczykowa-prawa':'aorta-piersiowa',
 't-jezykowa':'jezyk-gardlo','t-twarzowa':'glowa-bok','t-podniebienna-wstepujaca':'jezyk-gardlo','g-migdalkowa':'jezyk-gardlo','galaz-przysrodkowa':'jezyk-gardlo','t-bebenkowa-dolna':'ucho','t-oponowa-tylna':'jezyk-gardlo',
 'galezie-tylne':'glowa-bok','t-rylcowo-sutkowa':'ucho','galezie-koncowe':'glowa-bok','t-szczekowa':'szczekowa','t-bebenkowa-przednia':'ucho','t-bebenkowa-gorna':'ucho','g-skalista':'ucho','t-uszna-gleboka':'ucho','t-kanalu-skrzydlowego':'ucho',
 't-podniebienna-zstepujaca':'jama-nosowa','t-klinowo-podniebienna':'jama-nosowa','t-szyjna-wewnetrzna':'szyja','g-szyjno-bebenkowa':'ucho','t-szyjna-wewn--g-kanalu-skrzydlowego':'ucho','gg-zatoki-jamistej':'mozg','t-laczaca-tylna':'mozg','t-naczyniowkowa':'mozg','t-srodkowa-mozgu':'mozg','kolo-tetnicze-mozgu':'mozg','t-przednia-mozgu':'mozg','t-oczna':'oczodol',
 't-podobojczykowa':'szyja','t-podstawna':'mozg','t-blednika':'ucho','t-dolna-tylna-mozdzku':'mozg','g-oponowa':'mozg','gg-rdzeniowe':'rdzen','t-rdzeniowa-tylna':'rdzen','t-rdzeniowa-przednia':'rdzen','t-piersiowa-wewnetrzna':'klatka-przod','t-miedzyzebrowa-najwyzsza':'szyja',
 't-pachowa':'pacha','t-ramienna':'ramie','t-promieniowa':'przedramie','t-lokciowa':'przedramie','t-wsteczna-promieniowa':'ramie','t-wsteczna-lokciowa':'ramie','t-miedzykostna-wsteczna':'ramie',
 't-promieniowa--g-dloniowa-nadgarstka':'reka','g-dloniowa-powierzchowna':'reka','t-promieniowa--g-grzbietowa-nadgarstka':'reka','t-grzbietowa-i-srodrecza':'reka','t-glowna-kciuka':'reka','luk-dloniowy-gleboki':'reka','t-lokciowa--g-dloniowa-nadgarstka':'reka','g-dloniowa-gleboka':'reka','t-lokciowa--g-grzbietowa-nadgarstka':'reka','luk-dloniowy-powierzchowny':'reka',
 'aorta-piersiowa':'aorta-piersiowa','g-grzbietowa':'rdzen','aorta-brzuszna':'aorta-brzuszna','pien-trzewny':'pien-trzewny','t-krezkowa-gorna':'krezkowe','t-krezkowa-dolna':'krezkowe','t-trzustkowo-dwunastnicza-dolna':'pien-trzewny',
 't-biodrowa-wspolna':'miednica-meska','t-sromowa-wewnetrzna':'krocze','t-biodrowa-zewnetrzna':'pachwina','t-udowa':'udo','t-nabrzuszna-powierzchowna':'pachwina','t-okalajaca-biodro-powierzchowna':'pachwina','tt-sromowe-zewnetrzne':'pachwina','t-zstepujaca-kolana':'kolano','t-podkolanowa':'kolano',
 't-piszczelowa-przednia':'podudzie','t-wsteczna-piszczelowa-tylna':'kolano','t-wsteczna-piszczelowa-przednia':'kolano','t-piszczelowa-tylna':'podudzie','g-okalajaca-strzalke':'kolano','t-grzbietowa-stopy':'stopa','t-podeszwowa-przysrodkowa':'stopa','t-podeszwowa-boczna':'stopa'}
D = drzewo(); ids = {}; bl = [i for i in P if i not in D]; assert not bl, bl
def w(i, t):
    t = P.get(i, t); ids[i] = t
    for c in D[i]['c']: w(c, t)
w('serce', None)
# węzły porządkujące drzewo (bez własnego naczynia) – nie wymagają rysunku
GR = [i for i, d in D.items() if d.get('typ') in ('grupa', 'dzial') or (not d.get('la') and d['c'])]
json.dump(dict(v=1, tablice={t: dict(n=n, okolica=o) for t, n, o in TAB}, id=ids, grupy=GR), open(A+'/tablice/spis.json', 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    from collections import Counter
    c = Counter(ids.values()); print(len(ids), 'id;', ', '.join('%s %d' % (t, c.get(t, 0)) for t, _, _ in TAB)); print('typy:', Counter(str(d.get('typ')) for d in D.values())); print('grupy:', GR)
