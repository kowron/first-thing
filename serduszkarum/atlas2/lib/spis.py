#!/usr/bin/env python3
"""Tworzy A/tablice/spis.json: które id należy (głównie) do której tablicy. Dziedziczy się w dół drzewa; głębszy wpis wygrywa.
Zmiana przydziału = poprawka tutaj i ponowne uruchomienie."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlaslib import drzewo, A
# tablice: (id, nazwa, okolica); NZ – nazwa tej samej tablicy w trybie Żyły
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
# ---------------------------------------------------------------- żyły (układ 'z'): na tablicach tętnic (<t>.zyly.json) i pięciu nowych
TAB_Z = [('zatoki','Zatoki opony twardej','glowa'),('nieparzyste','Żyła nieparzysta','klatka'),('wrotna','Żyła wrotna','brzuch'),('zyly-kg','Żyły powierzchowne kończyny górnej','kg'),('zyly-kd','Żyły powierzchowne kończyny dolnej','kd')]
NZ = {'szczekowa':'Splot skrzydłowy','aorta-piersiowa':'Żyła główna górna','aorta-brzuszna':'Żyła główna dolna','pien-trzewny':'Żyła śledzionowa i żołądkowe','krezkowe':'Żyły krezkowe'}
PZ = {'z-przedsionek-prawy':'serce','z-glowna-gorna':'aorta-piersiowa','z-szyjna-wewnetrzna':'szyja','z-zatoki':'zatoki','z-gorne-zyly-mozgu':'mozg','z-wielka-mozgu':'mozg','z-gorne-mozdzku':'zatoki','z-srodkowa-powierzchowna-mozgu':'mozg',
 'z-oczna-gorna':'oczodol','z-oczna-dolna':'oczodol','z-srodkowa-siatkowki':'oczodol','z-blednika':'ucho','z-splot-kanalu-podjezykowego':'zatoki','z-kanalika-slimaka':'ucho','z-twarzowa':'glowa-bok','z-podniebienna-zewnetrzna':'jezyk-gardlo','z-rylcowo-sutkowa':'ucho',
 'z-szczekowe':'szczekowa','z-klinowo-podniebienna':'jama-nosowa','z-gardlowe':'jezyk-gardlo','z-jezykowa':'jezyk-gardlo','z-podobojczykowa':'szyja','z-uszna-tylna':'glowa-bok','z-potyliczna':'glowa-bok',
 'z-pachowa':'pacha','z-odpromieniowa':'zyly-kg','z-piersiowo-barkowa':'pacha','z-splot-otoczki':'klatka-przod','z-piersiowo-nabrzuszne':'klatka-przod','z-ramienne':'ramie','z-odlokciowa':'zyly-kg','z-promieniowe':'przedramie','z-lokciowe':'przedramie','z-luk-dloniowy-gleboki':'reka','z-luk-dloniowy-powierzchowny':'reka',
 'z-rg--szyjne':'szyja','z-piersiowe-wewnetrzne':'klatka-przod','z-osierdziowo-przeponowe':'klatka-przod','z-miedzyzebrowa-gorna-lewa':'nieparzyste','z-nieparzysta':'nieparzyste','z-miedzyzebrowe-tylne--gg-grzbietowe':'rdzen',
 'z-glowna-dolna':'aorta-brzuszna','z-wrotna':'wrotna','z-krezkowa-gorna':'krezkowe','z-zoladkowo-sieciowa-prawa':'pien-trzewny','z-trzustkowo-dwunastnicza-dolna':'pien-trzewny','z-km-g--trzustkowe':'pien-trzewny','z-sledzionowa':'pien-trzewny','z-krezkowa-dolna':'krezkowe',
 'z-zoladkowa-lewa':'pien-trzewny','z-zoladkowa-prawa':'pien-trzewny','z-przedodzwiernikowa':'pien-trzewny','z-tdg-tylna':'pien-trzewny','z-splot-wiciowaty':'pachwina',
 'z-biodrowa-wspolna-prawa':'aorta-brzuszna','z-biodrowa-wspolna':'miednica-meska','z-sromowa-wewnetrzna':'krocze','z-maciczne':'miednica-zenska','z-biodrowa-zewnetrzna':'pachwina','z-udowa':'udo','z-nabrzuszna-powierzchowna':'pachwina','z-okalajaca-biodro-powierzchowna':'pachwina','z-sromowe-zewnetrzne':'pachwina',
 'z-odpiszczelowa':'zyly-kd','z-podkolanowa':'kolano','z-odstrzalkowa':'zyly-kd','z-piszczelowe-przednie':'podudzie','z-grzbietowe-stopy':'stopa','z-piszczelowe-tylne':'podudzie','z-podeszwowe-przysrodkowe':'stopa','z-podeszwowe-boczne':'stopa'}
# ---------------------------------------------------------------- układ oddechowy ('o'): tablice <t>.odd.json
TAB_O = [('odd-calosc','Drogi oddechowe i płuca','odd'),('nos','Nos zewnętrzny','nos'),('jama-nosowa-sciany','Ściany jamy nosowej','nos'),('zatoki-nosa','Zatoki przynosowe','nos'),('krtan-chrzastki','Chrząstki krtani','krtan'),('krtan-wiezadla','Połączenia krtani','krtan'),('krtan-jama','Jama krtani','krtan'),('krtan-miesnie','Mięśnie krtani','krtan'),
 ('tchawica','Tchawica i oskrzela główne','tchawica'),('oskrzela','Drzewo oskrzelowe','tchawica'),('pluco-prawe','Płuco prawe','pluca'),('pluco-lewe','Płuco lewe','pluca'),('segmenty','Segmenty płuc','pluca'),('naczynia-pluc','Naczynia i węzły płuc','pluca'),('oplucna','Opłucna','oplucna'),('granice-oplucnej','Granice płuc i opłucnej','oplucna'),('srodpiersie','Śródpiersie','srodpiersie')]
PO = {'o-uklad-oddechowy':'odd-calosc','o-nos-zewnetrzny':'nos','o-jama-nosowa':'jama-nosowa-sciany','o-zatoki-przynosowe':'zatoki-nosa','o-gardlo':'jama-nosowa-sciany','o-czesc-ustna-gardla':'krtan-jama','o-czesc-krtaniowa-gardla':'krtan-jama',
 'o-krtan':'krtan-chrzastki','o-polaczenia-chrzastek-krtani':'krtan-wiezadla','o-jama-krtani':'krtan-jama','o-miesnie-krtani':'krtan-miesnie','o-naczynia-krtani':'krtan-miesnie','o-tchawica':'tchawica','o-oskrzela-glowne':'tchawica','o-drzewo-oskrzelowe':'oskrzela',
 'o-pluca':'pluco-prawe','o-pluco-lewe':'pluco-lewe','o-wycisk-sercowy':'pluco-lewe','o-segmenty':'segmenty','o-zraziki-plucne':'oskrzela','o-przegrody-miedzyzrazikowe':'oskrzela','o-naczynia-pluc':'naczynia-pluc','o-naczynia-chlonne-pluc':'naczynia-pluc',
 'o-oplucna':'oplucna','o-przestrzenie-dopelniajace':'granice-oplucnej','o-krezka-pluca':'pluco-prawe','o-granice-oplucnej':'granice-oplucnej','o-srodpiersie':'srodpiersie'}
PO.update({'o-s%d-%s' % (n, s): 'segmenty' for s in 'pl' for n in range(1, 11) if not (s == 'l' and n in ())})
# O1: przegroda nosa i przedsionek razem na ścianach jamy nosowej; ujścia pod małżowinami na zatoki-nosa (ściana boczna po odcięciu małżowin)
PO.update({i: 'jama-nosowa-sciany' for i in ('o-chrzastka-przegrody-nosa','o-chrzastka-przylemieszowa','o-przedsionek-nosa','o-czesc-ustna-gardla')})
PO.update({i: 'zatoki-nosa' for i in ('o-otwor-nosowo-lzowy','o-fald-lzowy','o-zachylek-przedni','o-puszka-sitowa','o-wyrostek-haczykowaty','o-rozwor-polksiezycowaty','o-lejek-sitowy','o-ciemiaczka-nosowe','o-otwor-komorek-sitowych-tylnych','o-rozwor-szczekowy','o-przewod-wspolny')})
# struktury oddechowe tylko z opisem (nie muszą mieć rysunku); rodzic narysowanych części też nie wymaga własnego kształtu
BEZ = ['o-naczynia-nosa-zewnetrznego', 'o-naczynia-jamy-nosowej', 'o-naczynia-tchawicy']

D = drzewo(); ids = {}; P = {**P, **PZ, **PO}
bl = [i for i in list(P)+BEZ if i not in D]; assert not bl, bl
def w(i, t):
    t = P.get(i, t); ids[i] = t
    for c in D[i]['c']: w(c, t)
for k in ('serce', 'z-przedsionek-prawy', 'o-uklad-oddechowy'): w(k, None)
# węzły porządkujące drzewo (bez własnego naczynia) – nie wymagają rysunku
GR = [i for i, d in D.items() if (d['ukl'] == 't' and (d.get('typ') in ('grupa', 'dzial') or (not d.get('la') and d['c']))) or (d['ukl'] == 'z' and d.get('typ') == 'grupa')] + BEZ
tab = {t: dict(n=n, okolica=o) for t, n, o in TAB+TAB_Z+TAB_O}
for t in tab:
    u = ''.join(k for k in 'tzo' if any(b == t and D[i]['ukl'] == k and i not in GR for i, b in ids.items()))
    tab[t]['u'] = 'tz' if t == 'calosc' else u
    if t in NZ: tab[t]['nz'] = NZ[t]
if not set(P.values()) <= set(tab): raise SystemExit('nieznane tablice: %s' % (set(P.values())-set(tab)))
json.dump(dict(v=2, tablice=tab, id=ids, grupy=GR), open(A+'/tablice/spis.json', 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    from collections import Counter
    for u, nz in (('t', 'tętnice'), ('z', 'żyły'), ('o', 'oddechowy')):
        c = Counter(b for i, b in ids.items() if D[i]['ukl'] == u); print('%s: %d id;' % (nz, sum(c.values())), ', '.join('%s %d' % (t, c[t]) for t in tab if c[t]))
    if '-v' in sys.argv: print('grupy:', GR)
