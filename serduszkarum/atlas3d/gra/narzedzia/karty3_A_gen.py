# -*- coding: utf-8 -*-
# KARTY3-A: buduje karty_A.json, fakty_A.json, usuniete_A.json, pominiete_A.json, pytania_A.json i sprawdza je.
# Uruchomienie: python3 -I karty3_A_gen.py
import json, re, sys
from pathlib import Path
from collections import Counter, defaultdict

TU = Path(__file__).resolve().parent
sys.path.insert(0, str(TU))
from karty3_A_karty import K            # noqa: E402
from karty3_A_fakty import SPIS         # noqa: E402

T3 = TU.parent.parent
TR = T3 / 'gra' / 'tresc2'
S = T3.parent
KSIAZKA = S / 'zrodla_dod' / 'junqueira.txt'

# ---------------------------------------------------------------- stare karty (kopia sprzed przeróbki)
KOPIA = S / 'k3a' / 'karty_A.przed.json'
if not KOPIA.exists():
    KOPIA.parent.mkdir(exist_ok=True)
    KOPIA.write_bytes((TR / 'karty_A.json').read_bytes())
stare = json.loads(KOPIA.read_text(encoding='utf-8'))
po_id = {c['id']: c for c in stare}

USUNIETE_KARTY = {  # id -> (następca albo None, powód)
    'k-ogol-sklad': (None, 'temat z poziomu szkoły podstawowej (skład i czynności układu)'),
    'k-zab-budowa': ('k-zab-cement', 'korona, szyjka, korzeń to wiedza licealna; szkliwo, cement i szyjka przeszły do sąsiednich kart'),
    'k-gardlo-sluzowka': ('k-gardlo-migdalek-jezykowy', 'po usunięciu zdań spoza rozdziału zostało za mało; śluzówka wyściełająca jest w k-usta-sluzowka-wyscielajaca'),
    'k-ogol-miesniowka': ('k-ogol-uklad-jelitowy', 'warstwa okrężna i podłużna to wiedza licealna; reszta w karcie o splotach'),
    'k-ogol-warstwy': ('k-ogol-surowicza', 'cztery warstwy ściany to wiedza licealna; przydanka w karcie o surowiczej'),
    'k-zab-uzebienie': ('k-zab-rozwoj-dzwon', 'liczba i wzór zębów to wiedza ze szkoły; zawiązki i terminy wyrzynania przeszły do karty o zawiązkach'),
}
NASTEPCA = {k: v[0] for k, v in USUNIETE_KARTY.items()}

NOWE_MIEJSCA = {  # skrót karty -> (kraina, opis spokojnego miejsca, co widać)
    'nitk':  ('las-brodawek', 'polana między kępami brodawek nitkowatych', 'Ostre, stożkowate, szarobiałe wieże brodawek nitkowatych dookoła, wyższe od maskotki; w górze ciepłe światło ust przez warstwę śliny.'),
    'kapel': ('las-brodawek', 'pod kapeluszem brodawki grzybowatej', 'Czerwona, lekko świecąca kopuła brodawki grzybowatej nad głową, obok równoległe grzbiety brodawek liściastych.'),
    'gdzk':  ('las-brodawek', 'pod kapeluszem brodawki grzybowatej', 'Na ścianach brodawek jasne pąki kubków z ciemnym otworem; na nitkowatych w tle ani jednego.'),
    'okol':  ('las-brodawek', 'zatoczka na dnie rowka brodawki okolonej', 'Okrągły kanion rowka; na dnie ujścia małych gruczołów, z których stale płynie czysta wydzielina; ściana usiana kubkami.'),
    'grzb':  ('las-brodawek', 'między pęczkami mięśni języka', 'Pęczki mięśni prążkowanych w trzech kierunkach, między nie wchodzi tkanka łączna blaszki właściwej; pęczki lekko drgają.'),
    'zak':   ('las-brodawek', 'między pęczkami mięśni języka', 'Spokojna kieszeń między pęczkami; niczego chorego w świecie nie pokazujemy, wystarczy karta.'),
    'dzw':   ('zawiazek-zeba', 'wśród rozproszonych komórek narządu szkliwotwórczego', 'Jasne, galaretowate wnętrze dzwonu z nielicznymi komórkami; za nabłonkiem zewnętrznym prześwituje mezenchyma.'),
    'amel':  ('zawiazek-zeba', 'nisza przy szczytach ameloblastów', 'Szpaler bardzo wysokich komórek z jądrami po jednej stronie i świecącymi ziarnistościami przy szczycie.'),
    'szkl':  ('zawiazek-zeba', 'próg gotowego szkliwa', 'Gładka, błyszcząca tafla gotowego szkliwa.'),
    'slup':  ('zawiazek-zeba', 'próg gotowego szkliwa', 'Równe, opalizujące kolumny pryzmatów błyszczące jak mokry kryształ.'),
    'warstw':('zawiazek-zeba', 'nisza przy szczytach ameloblastów', 'Długa szczelina między dwoma frontami: po jednej stronie pryzmaty, po drugiej różowa prezębina i twarda zębina.'),
    'poch':  ('zawiazek-zeba', 'brodawka zęba, przy naczyniu', 'Gęsta mezenchyma z naczyniami, nad nią szpaler odontoblastów.'),
    'odon':  ('zawiazek-zeba', 'brodawka zęba, przy naczyniu', 'Palisada wysokich komórek, każda ciągnie za sobą rosnącą wypustkę w świeżą prezębinę.'),
}
SWIAT_POPRAWKI = {
    'migd': 'Pagórkowaty teren korzenia języka z płaskimi guzkami; za nim widać wejście do gardła.',
}
NOWE_KARTY = {  # skrót -> (po której starej karcie, miejsce_zapasowe: kraina+miejsce starej karty, la, en)
    'kapel': ('k-jezyk-nitkowate', 'papillae fungiformes et foliatae', 'Fungiform and foliate papillae'),
    'gdzk':  ('k-jezyk-okolone', 'caliculi gustatorii', 'Distribution of taste buds'),
    'poch':  ('k-zab-rozwoj-warstwy', 'origo textuum dentis', 'Origin of tooth tissues'),
    'slup':  ('k-zab-szkliwo', 'prismata enameli', 'Enamel rods'),
}
LA_EN = {  # poprawki nazw, gdy temat karty się zmienił
    'grzb': ('musculi et mucosa linguae', 'Muscular core and surfaces of the tongue'),
    'migd': ('radix linguae et tonsilla lingualis', 'Root of tongue and lingual tonsil'),
    'dzw': ('germina dentium', 'Tooth germs and eruption'),
}
SKROT_ID = {v['id']: k for k, v in K.items()}

# ---------------------------------------------------------------- karty
def lancuch(x):
    while x in NASTEPCA:
        x = NASTEPCA[x]
        if x is None:
            return None
    return x

def karta_j(sk):
    k = K[sk]
    nid = k['id']
    if sk in NOWE_KARTY:
        po, la, en = NOWE_KARTY[sk]
        g = po_id[po]
        c = dict(id=nid, zr='J', kraina=g['kraina'], miejsce=dict(g['miejsce']))
        zast, pol = [], []
    else:
        g = po_id[nid]
        c = dict(id=nid, zr='J', kraina=g['kraina'], miejsce=dict(g['miejsce']))
        la, en = g.get('la'), g.get('en')
        zast = list(g.get('zast') or [])
        pol = []
        for x in g.get('polacz') or []:
            y = lancuch(x)
            if y and y != nid and y not in pol:
                pol.append(y)
    if sk in LA_EN:
        la, en = LA_EN[sk]
    c['t'] = k['t']
    if la: c['la'] = la
    if en: c['en'] = en
    c['kr'] = k['kr']
    c['wi'] = k['wi']
    c['punkty'] = k['punkty']
    if k.get('tab'): c['tab'] = k['tab']
    c['str'] = k['str']
    if pol: c['polacz'] = pol
    c['swiat'] = SWIAT_POPRAWKI.get(sk, g.get('swiat'))
    if sk in NOWE_MIEJSCA:
        kraina, opis, swiat = NOWE_MIEJSCA[sk]
        c['miejsce_stare'] = dict(kraina=c['kraina'], miejsce=c['miejsce'])
        c['kraina'] = kraina
        c['miejsce'] = dict(typ='spokojne', opis=opis)
        c['swiat'] = swiat
    c['zast'] = zast
    return c

wynik, uzyte = [], set()
DODATKI = defaultdict(list)
for sk, (po, _, _) in NOWE_KARTY.items():
    DODATKI[po].append(sk)
for g in stare:
    if g['zr'] == 'B':
        wynik.append(g)
        continue
    if g['id'] in USUNIETE_KARTY:
        continue
    sk = SKROT_ID[g['id']]
    wynik.append(karta_j(sk)); uzyte.add(sk)
    for nsk in DODATKI.get(g['id'], []):
        wynik.append(karta_j(nsk)); uzyte.add(nsk)
assert uzyte == set(K), set(K) - uzyte

usuniete = []
for kid in USUNIETE_KARTY:
    for x in [kid] + list(po_id[kid].get('zast') or []):
        if x not in usuniete:
            usuniete.append(x)

# ---------------------------------------------------------------- fakty
NARZADY = {
    'ściana przewodu': 'warstwy sluzowka miesniowka sploty surowicza malt hirschsprung',
    'wstęp rozdziału': 'sklad czynnosci ryc1',
    'jama ustna i wargi': 'nablonek hsv zuj_wysc wargi czerwien',
    'język': 'jezbud brodawki ryc4 okolone ebner kubek komorki smaki zakazenia',
    'zęby i przyzębie': 'uzebienie kalendarz budowa miazga zebina odontoblasty wypustki czucie szkliwo ameloblasty rozwoj warstwy_z przyzebie cement ozebna kosc dziaslo choroby preparaty przekroj',
    'przełyk (inna część)': 'przelyk',
}
TEMAT_N = {t: n for n, v in NARZADY.items() for t in v.split()}
fakty = []
for i, l in enumerate(SPIS.strip().split('\n'), 1):
    st, temat, waga, poziom, sk, gdzie, fakt = l.split('|')
    karta = 'pominięte' if sk == 'X' else 'inna część' if sk == 'INNE' else K[sk]['id']
    fakty.append(dict(id=f'A-{i:03d}', str=int(st), fakt=fakt, gdzie=gdzie, waga=int(waga), poziom=poziom,
                      karta=karta, narzad=TEMAT_N[temat], temat=temat))

TEMATY_POMINIETE = [  # (nazwa, warunek na fakcie, powód)
    ('Wstęp rozdziału: skład układu, czynności, rycina 15-1', lambda f: f['narzad'] == 'wstęp rozdziału', 'wstęp do rozdziału i wiedza ze szkoły podstawowej'),
    ('Cztery warstwy ściany i warstwy okrężna/podłużna, schemat ryc. 15-2', lambda f: f['narzad'] == 'ściana przewodu' and f['temat'] in ('warstwy', 'miesniowka'), 'wiedza z liceum (rozszerzenie zna budowę ściany)'),
    ('Nabłonek i blaszka właściwa jako składniki śluzówki (sama definicja)', lambda f: f['temat'] == 'sluzowka', 'wiedza z liceum'),
    ('Flora jelitowa i odesłanie do rozdz. 14', lambda f: f['narzad'] == 'ściana przewodu' and f['temat'] in ('malt', 'sploty'), 'temat poboczny, rzadko pytany'),
    ('Zawieszenie żołądka i jelit z podpisu ryc. 15-2', lambda f: f['temat'] == 'surowicza', 'powtórka z podpisu ryciny'),
    ('Podstawy o nabłonku ust, ruchliwości warg i włośniczkach', lambda f: f['temat'] in ('nablonek', 'zuj_wysc', 'wargi', 'czerwien') and f['poziom'] in ('P0', 'P1', 'P2'), 'wiedza z liceum'),
    ('Porównanie z naskórkiem i opis przekroju wargi (mięśnie, gruczoły)', lambda f: f['temat'] in ('nablonek', 'wargi') and f['poziom'] not in ('P0', 'P1', 'P2'), 'powtórka i opis preparatu z ryc. 15-3'),
    ('Język jako mięsień, pięć smaków i co je wywołuje, rola węchu', lambda f: f['temat'] in ('jezbud', 'smaki') or (f['temat'] == 'kubek' and f['poziom'] == 'P2'), 'wiedza z liceum'),
    ('Powtórki z podpisów ryciny 15-4 (schemat, obraz kubka, aksony, tarcie, układ V)', lambda f: f['temat'] in ('ryc4', 'kubek', 'brodawki', 'okolone', 'komorki'), 'powtarza tekst główny, na kolokwium nie pytają o podpisy rycin'),
    ('Liczba i wzór zębów, korona-szyjka-korzeń, twardość szkliwa, fluor w paście, ból od zimna', lambda f: f['narzad'] == 'zęby i przyzębie' and f['poziom'] in ('P0', 'P1', 'P2'), 'wiedza z liceum'),
    ('Terminy wyrzynania poszczególnych zębów (ryc. 15-6a)', lambda f: f['temat'] == 'kalendarz', 'szczegółowy kalendarz z podpisu ryciny, poza testem'),
    ('Techniczne szczegóły preparatów i powtórki z podpisów rycin 15-6b–15-11', lambda f: f['narzad'] == 'zęby i przyzębie', 'powtórki, opisy barwień i technik; najmniej ważne na kolokwium'),
]
pom = []
zuzyte = set()
for nazwa, war, powod in TEMATY_POMINIETE:
    ids = [f['id'] for f in fakty if f['karta'] == 'pominięte' and f['id'] not in zuzyte and war(f)]
    zuzyte.update(ids)
    if ids:
        pom.append(dict(temat=nazwa, powod=powod, fakty=ids))
reszta = [f for f in fakty if f['karta'] == 'pominięte' and f['id'] not in zuzyte]

# ---------------------------------------------------------------- zapis
def zapisz(nazwa, obj):
    (TR / nazwa).write_text(json.dumps(obj, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

zapisz('karty_A.json', wynik)
zapisz('fakty_A.json', [{k: v for k, v in f.items() if k != 'temat'} for f in fakty])
zapisz('usuniete_A.json', usuniete)
zapisz('pominiete_A.json', pom)

print('kart razem', len(wynik), 'J', sum(c['zr'] == 'J' for c in wynik), 'B', sum(c['zr'] == 'B' for c in wynik))
print('usunięte id', usuniete)
print('faktów', len(fakty), 'pominięte', sum(f['karta'] == 'pominięte' for f in fakty), 'bez powodu', [r['fakt'][:30] for r in reszta])
for n in NARZADY:
    R = [f for f in fakty if f['narzad'] == n]
    x = [f for f in R if f['karta'] == 'pominięte']
    low = [f for f in x if f['poziom'] in ('P0', 'P1', 'P2')]
    print(f'  {n}: faktów {len(R)}, wyrzucone {len(x)} ({len(x)/len(R):.0%}), w tym P0-P2 {len(low)}')

# ---------------------------------------------------------------- pytania
from karty3_A_pytania import Q   # noqa: E402

FA = {int(f['id'][2:]): f for f in fakty}
LITERY = 'ABCD'
EF_TEKST = {'AB': 'A i B są poprawne', 'AC': 'A i C są poprawne', 'AD': 'A i D są poprawne', 'BC': 'B i C są poprawne',
            'BD': 'B i D są poprawne', 'CD': 'C i D są poprawne', 'ALL': 'wszystkie są poprawne', 'NONE': 'wszystkie są niepoprawne'}
EF_ZBIOR = {k: ({0, 1, 2, 3} if k == 'ALL' else set() if k == 'NONE' else {LITERY.index(x) for x in k}) for k in EF_TEKST}
BLEDY = []

def blad(x):
    BLEDY.append(x)

def strony(ids):
    s = sorted({FA[i]['str'] for i in ids if FA[i]['str'] < 348}) or sorted({FA[i]['str'] for i in ids})
    return str(s[0]) if len(s) == 1 else f'{s[0]}–{s[-1]}'

TRUD3 = {('kolokwium', x) for x in 'czer nab wys nitk gdzk kubek kom zak szkl slup dzw poch cem zebi sluz suro malt hirs szcz'.split()}
TRUD3 |= {('liczba', x) for x in 'gdzk szkl zebi dzw'.split()}
pytania, pokryte, licz_karta = [], set(), Counter()
obr_kol = obr_wyj = 0
for q in Q:
    sk, typ = q['k'], q['typ']
    kid = K[sk]['id']
    licz_karta[kid] += 1
    qid = f"p-{kid[2:]}-{licz_karta[kid]}"
    o = dict(id=qid, karta=kid, typ=typ, p=q['p'])
    fakty_q = []
    if typ in ('ocen', 'kolokwium'):
        z = [list(x) for x in q['z']]
        for x in z:
            fakty_q += x[3]
        T = {i for i, x in enumerate(z) if x[1]}
        if typ == 'ocen':
            o['odp'] = [x[0] for x in z]
            o['ok'] = [bool(x[1]) for x in z]
            o['dlaczego'] = [x[2] for x in z]
        else:
            e, f = q['ef']
            if len(T) == 1:            # pojedyncza poprawna: ustawiamy ją kolejno na A, B, C, D
                cel = obr_kol % 4; obr_kol += 1
                prawda = z.pop(T.pop()); z.insert(cel, prawda); T = {cel}
                ok = cel
                if EF_ZBIOR[e] == T or EF_ZBIOR[f] == T:
                    blad(f'{qid}: E/F też pasuje')
            else:
                pas = [i for i, c in ((4, e), (5, f)) if EF_ZBIOR[c] == T]
                if len(pas) != 1:
                    blad(f'{qid}: brak jednej najlepszej odpowiedzi, prawdziwe {sorted(T)}, ef {e},{f}')
                    ok = -1
                else:
                    ok = pas[0]
            o['odp'] = [x[0] for x in z]
            o['ef'] = [EF_TEKST[e], EF_TEKST[f]]
            o['ok'] = ok
            dl = [x[2] for x in z]
            for kod in (e, f):
                if EF_ZBIOR[kod] == T:
                    dl.append('Właśnie te zdania są prawdziwe.' if kod != 'NONE' else 'Żadne zdanie A–D nie jest prawdziwe.')
                elif kod == 'NONE':
                    dl.append('Przynajmniej jedno zdanie jest prawdziwe.')
                elif kod == 'ALL':
                    dl.append('Nie wszystkie cztery zdania są prawdziwe.')
                else:
                    zle = [LITERY[i] for i in sorted(EF_ZBIOR[kod] - T)]
                    brak = [LITERY[i] for i in sorted(T - EF_ZBIOR[kod])]
                    dl.append(f'Zdanie {zle[0]} jest fałszywe.' if zle else f'Prawdziwe jest też zdanie {brak[0]}.')
            o['dlaczego'] = dl
    elif typ == 'roznica':
        o['z'] = list(q['para'])
        o['odp'] = [x[0] for x in q['z']]
        o['ok'] = [x[1] for x in q['z']]
        o['dlaczego'] = [x[2] for x in q['z']]
        for x in q['z']:
            fakty_q += x[3]
    elif typ == 'wyjatek':
        z = list(q['z'])
        cel = obr_wyj % 4; obr_wyj += 1
        zla = z.pop(q['ok']); z.insert(cel, zla)
        o['odp'] = [x[0] for x in z]
        o['ok'] = cel
        o['dlaczego'] = [x[1] for x in z]
        for x in z:
            fakty_q += x[2]
    else:
        o['odp'] = q['odp']
        o['ok'] = q['ok'] if typ == 'liczba' else list(range(len(q['odp'])))
        o['dlaczego'] = q['dl']
        fakty_q += q['f']
    zle_f = [i for i in fakty_q if i not in FA]
    if zle_f:
        blad(f'{qid}: nie ma faktów {zle_f}'); fakty_q = [i for i in fakty_q if i in FA]
    o['str'] = strony(fakty_q)
    # trud 3: odpowiedzi różnią się jednym słowem lub liczbą
    o['trud'] = 3 if (typ, sk) in TRUD3 else q['trud']
    o['fakty'] = [f'A-{i:03d}' for i in sorted(set(fakty_q))]
    pytania.append(o)
    pokryte.update(fakty_q)
    for i in fakty_q:
        if FA[i]['karta'] != kid:
            o.setdefault('_obce', []).append(i)

obce = [(o['id'], o.pop('_obce')) for o in pytania if '_obce' in o]
zapisz('pytania_A.json', pytania)

def slow(t):
    return len([x for x in t.split() if any(c.isalnum() for c in x)])

for o in pytania:
    for t in [o['p']] + o['odp'] + o['dlaczego']:
        if slow(t) > 16:
            blad(f"{o['id']}: zdanie {slow(t)} słów: {t}")
    if o['typ'] == 'ocen' and len(o['odp']) != 4: blad(o['id'] + ' ocen != 4')
    if o['typ'] in ('wyjatek', 'liczba') and len(o['odp']) != 4: blad(o['id'] + ' odp != 4')
    if o['typ'] == 'roznica' and not 4 <= len(o['odp']) <= 6: blad(o['id'] + ' roznica 4-6')

for c in wynik:
    if c['zr'] != 'J':
        continue
    n = licz_karta[c['id']]
    if not 3 <= n <= 4: blad(f"{c['id']}: pytań {n}")
    if not any(o['karta'] == c['id'] and o['typ'] == 'kolokwium' for o in pytania): blad(f"{c['id']}: brak pytania kolokwium")

w1 = [i for i, f in FA.items() if f['waga'] == 1 and f['karta'] not in ('pominięte', 'inna część')]
brak = [i for i in w1 if i not in pokryte]
drop_uzyte = [i for i in pokryte if FA[i]['karta'] == 'pominięte']
print('pytań', len(pytania), dict(Counter(o['typ'] for o in pytania)), 'trud', dict(sorted(Counter(o['trud'] for o in pytania).items())))
print('fakty wagi 1:', len(w1), 'bez pytania:', len(brak))
for i in brak: print('   brak', i, FA[i]['karta'], FA[i]['fakt'])
print('pytania z faktami pominiętymi:', [(i, FA[i]['fakt']) for i in drop_uzyte])
print('fakty spoza karty pytania:')
for qid, ids in obce:
    print('  ', qid, [(i, FA[i]['karta'], FA[i]['fakt'][:45]) for i in ids])
print('ocen: liczba prawdziwych', sorted(Counter(sum(o['ok']) for o in pytania if o['typ'] == 'ocen').items()))
kol = [o['ok'] for o in pytania if o['typ'] == 'kolokwium']
print('kolokwium ok:', sorted(Counter(kol).items()), 'E/F:', sum(k >= 4 for k in kol), 'z', len(kol))
print('wyjatek ok:', sorted(Counter(o['ok'] for o in pytania if o['typ'] == 'wyjatek').items()), 'liczba ok:', sorted(Counter(o['ok'] for o in pytania if o['typ'] == 'liczba').items()))
print('BŁĘDY', len(BLEDY))
for b in BLEDY: print('  ', b)
