# -*- coding: utf-8 -*-
"""KARTY2-E: scala karty Junqueiry czesci E (slinianki). Uruchom: python3 -I tresc2_E_gen.py"""
import json
import os
import sys

TU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TU)
sys.dont_write_bytecode = True
from tresc2_E_karty import NOWE  # noqa: E402

GRA = os.path.join(TU, '..')
STARE = json.load(open(os.path.join(GRA, 'tresc', 'karty16_E.json'), encoding='utf-8'))
LISTA = json.load(open(os.path.join(GRA, 'tresc', 'lista16_E.json'), encoding='utf-8'))
S = {c['id']: c for c in STARE}

# --- skladanie ---
NA_NOWE = {}
for nid, d in NOWE.items():
    for z in d['zast']:
        assert z not in NA_NOWE, ('podwojnie', z)
        NA_NOWE[z] = nid

KOL = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin',
       'str', 'preparat', 'polacz', 'swiat', 'zast']
wynik = []
for c in STARE:
    if c['zr'] != 'J':
        wynik.append(c)
        continue
    if c['id'] not in NOWE:
        assert c['id'] in NA_NOWE, ('zgubiona', c['id'])
        continue
    d = NOWE[c['id']]
    for z in d['zast']:
        assert S[z]['kraina'] == c['kraina'], ('rozne krainy', c['id'], z)
    polacz = []
    for z in [c['id']] + d['zast']:
        for p in S[z].get('polacz') or []:
            q = NA_NOWE.get(p, p)
            if q != c['id'] and q not in polacz:
                polacz.append(q)
    n = dict(d, id=c['id'], zr='J', kraina=c['kraina'], miejsce=c['miejsce'],
             preparat=c.get('preparat'), polacz=polacz[:4] or None, swiat=c.get('swiat'))
    wynik.append({k: n[k] for k in KOL})

# --- lista faktow ---
fakty = []
for f in LISTA:
    g = dict(f)
    if g.get('karta'):
        g['karta'] = NA_NOWE[g['karta']]
    fakty.append(g)

# fakty dolozone przy scalaniu (strona, waga, karta, tresc) - wszystkie z Junqueiry
DODANE = [
    ('260', 2, 'slina-czynnosc', 'Lizozym niszczy ściany bakterii przez rozkład peptydoglikanu; laktoferyna wiąże żelazo potrzebne bakteriom.'),
    ('97', 3, 'torebka-slinianek', 'W gruczole przewód biegnie w łącznotkankowych przegrodach i wielokrotnie się rozgałęzia.'),
    ('89', 2, 'przewody-slinianek', 'Nabłonek wielowarstwowy sześcienny jest rzadki; występuje m.in. w przewodach ślinianek i gruczołów potowych.'),
    ('91', 3, 'przewody-slinianek', 'W nabłonku wielorzędowym wszystkie komórki stoją na blaszce podstawnej, jądra leżą na różnej wysokości, nie wszystkie sięgają światła.'),
    ('371', 2, 'przewody-slinianek', 'Kolejność przewodów: wstawki, prążkowane, międzypłacikowe, wewnątrzpłatowe, międzypłatowe, końcowe.'),
    ('97', 2, 'przewody-prazkowane', 'Obwódki zamykające hamują dyfuzję i wsteczny transport jonów między komórkami; Cl- podąża biernie, utrzymując równowagę.'),
    ('356', 2, 'wstawka-slinianki', 'Komórki śródpęcherzykowe na początku wstawki są swoiste dla trzustki.'),
    ('356', 3, 'wstawka-slinianki', 'Wstawki trzustki wydzielają obfity płyn z HCO3-, zobojętniający kwaśną treść z żołądka.'),
    ('84', 2, 'komorka-prazkowana', 'Połączenia ścisłe zawierają klaudyny i okludynę.'),
    ('100', 2, 'komorka-prazkowana', 'Obwódki zwierające i desmosomy (kadheryny), hemidesmosomy (integryny) i połączenia komunikacyjne (koneksyny) tworzą zestaw połączeń nabłonka.'),
    ('97', 1, 'mitochondria-prazkow', 'Pompy Na+/K+ korzystają z ATP z mitochondriów leżących między fałdami podstawnymi.'),
    ('97', 3, 'mitochondria-prazkow', 'Stężenie Na+ w komórce to 5-15 mmol/l wobec ok. 140 mmol/l w płynie pozakomórkowym.'),
    ('38', 2, 'komorki-surowicze', 'Sekrecja regulowana: ziarna uwalniane egzocytozą po sygnale metabolicznym, hormonalnym lub nerwowym; zagęszczenie nawet do 200 razy.'),
    ('95', 2, 'komorki-surowicze', 'Komórki surowicze mają rozwinięty aparat Golgiego i ziarnistości różnej dojrzałości; wydzielają merokrynowo.'),
    ('356', 2, 'slinianka-przyuszna', 'Trzustka przypomina przyuszną, ale nie ma przewodów prążkowanych; przyuszna nie ma wysp dokrewnych.'),
    ('96', 2, 'mioepitelialne', 'Komórki mioepitelialne zawierają filamenty aktynowe i miozynowe.'),
    ('96', 3, 'mioepitelialne', 'Hemidesmosomy wiążą je z błoną podstawną, a desmosomy i połączenia komunikacyjne z innymi komórkami.'),
    ('102', 3, 'mioepitelialne', 'Komórki mioepitelialne uwidacznia barwienie przeciwciałami przeciw aktynie.'),
    ('356', 3, 'mioepitelialne', 'Pęcherzyki trzustki nie mają komórek mioepitelialnych.'),
    ('112', 3, 'iga-slina', 'Plazmocyt: duży, owalny, zasadochłonna cytoplazma, okrągłe jądro z heterochromatyną na obwodzie; pochodzi od limfocytu B.'),
    ('289', 3, 'iga-slina', 'IgA stanowi 10-15% immunoglobulin osocza; w wydzielinach jest dimerem z łańcuchem J i komponentą sekrecyjną.'),
    ('316', 2, 'iga-slina', 'Kompleks IgA z komponentą sekrecyjną jest odporny na proteolizę.'),
    ('199', 2, 'unerwienie-slinianek', 'Neurony przedzwojowe: przywspółczulne w śródmózgowiu, rdzeniu przedłużonym i krzyżowym, współczulne w piersiowo-lędźwiowym; zwoje przywspółczulne przy narządach.'),
    ('372', 2, 'unerwienie-slinianek', 'Pobudzenie przywspółczulne ślinianek zwiększa przede wszystkim objętość wydzieliny.'),
    ('372', 3, 'suchosc-w-ustach', 'Przypadek: suchość w ustach, ANA i RF, naciek niszczący pęcherzyki i przewody prążkowane; najbardziej zaburzone wchłanianie Na+.'),
    ('371', 2, 'slina-sklad', 'Komórki surowicze tworzą okrągłe lub owalne pęcherzyki, a śluzowe wydłużone cewki.'),
    ('102', 2, 'komorki-sluzowe', 'Komórki śluzowe ślinianek są zwykle większe od surowiczych; cytoplazmę wypełnia mucynogen.'),
    ('102', 3, 'komorki-sluzowe', 'Siateczka szorstka i aparat Golgiego wytwarzają silnie glikozylowane białka wiążące wodę.'),
    ('287', 3, 'slinianka-podszczekowa', 'Lizozym wytwarzają neutrofile i komórki barier nabłonkowych.'),
    ('338', 3, 'slinianka-podszczekowa', 'Komórki Panetha wydzielają lizozym, fosfolipazę A2 i defensyny.'),
    ('371', 2, 'slinianka-podjezykowa', 'Niektóre cewki ślinianki podjęzykowej mają półksiężyce surowicze.'),
    ('319', 2, 'male-slinianki', 'Surowicza wydzielina gruczołów von Ebnera płucze kubki smakowe brodawek okolonych (8-12, 1-3 mm, przed bruzdą graniczną).'),
    ('319', 3, 'male-slinianki', 'Wydzielina gruczołów von Ebnera i innych drobnych zawiera lipazę, która zapobiega hydrofobowemu osadowi utrudniającemu smak.'),
    ('326', 2, 'slina-czynnosc', 'Trawienie węglowodanów zaczęte przez amylazę ślinową trwa jeszcze w żołądku.'),
    ('93', 3, 'glowne-gruczoly-slinowe', 'Nabłonek nierogowaciejący zachowuje jądra w warstwie powierzchniowej; występuje w jamie ustnej, przełyku, pochwie i kanale odbytu.'),
    ('415', 3, 'przewody-prazkowane', 'Przewody gruczołów potowych też odzyskują Na+; wadliwy kanał CFTR (mukowiscydoza) daje słony pot.'),
    ('84', 3, 'komorka-prazkowana', 'Enterotoksyna C. perfringens wiąże klaudyny i powoduje przeciek płynu; H. pylori zaburza połączenia ścisłe przez ZO-1.'),
    ('24', 3, 'mitochondria-prazkow', 'Kanały (np. akwaporyny) i nośniki bierne nie zużywają energii; pompy przenoszą wbrew gradientowi kosztem ATP.'),
    ('34', 3, 'komorki-surowicze', 'Zasadochłonność RER wynika z polirybosomów; gładka siateczka nie barwi się zasadochłonnie.'),
    ('289', 3, 'iga-slina', 'IgG 75-85% (monomer), IgM 5-10% (pentamer), IgE śladowo na komórkach tucznych i bazofilach.'),
    ('199', 3, 'unerwienie-slinianek', 'Zwoje przywspółczulne zwykle nie mają wyraźnej torebki; autonomiczny układ działa na mięśnie gładkie, serce i gruczoły.'),
    ('206', 3, 'slinianka-podjezykowa', 'Włókna mięśni szkieletowych mają jądra na obwodzie, pod sarkolemą.'),
    ('95', 2, 'sluz-mucyny', 'Mucyny wypłukują się w rutynowej preparatyce; pozostałe oligosacharydy barwią się metodą PAS.'),
    ('102', 2, 'slina-sklad', 'Cewki śluzowe mają większe światło niż pęcherzyki surowicze.'),
]
nr = max(int(f['id'].split('E')[1]) for f in LISTA)
for i, (s, w, k, t) in enumerate(DODANE, 1):
    assert 'k-16-' + k in NOWE, k
    fakty.append({'id': 'J16-E%03d' % (nr + i), 'str': s, 'fakt': t, 'waga': w,
                  'karta': 'k-16-' + k, 'gdzie': 'dodane przy scalaniu kart (KARTY2-E)'})

WYJ = os.path.join(GRA, 'tresc2')
os.makedirs(WYJ, exist_ok=True)
for nazwa, dane in (('karty_E.json', wynik), ('lista_E.json', fakty)):
    with open(os.path.join(WYJ, nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)
print('karty:', len(wynik), 'J:', sum(c['zr'] == 'J' for c in wynik), 'fakty:', len(fakty))
