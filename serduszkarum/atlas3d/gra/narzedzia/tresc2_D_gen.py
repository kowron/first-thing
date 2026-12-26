# -*- coding: utf-8 -*-
# Buduje gra/tresc2/karty_D.json i lista_D.json oraz sprawdza wymagania zlecenia KARTY2-D.
import json, os, re, sys, itertools

T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d'
S = '/tmp/claude-0/s/560123589124/scratchpad'
sys.path.insert(0, T3 + '/gra/narzedzia')
sys.dont_write_bytecode = True
from tresc2_D_karty import K

stare = json.load(open(T3 + '/gra/tresc/karty15_D.json', encoding='utf-8'))
lista = json.load(open(T3 + '/gra/tresc/lista15_D.json', encoding='utf-8'))
po_id = {c['id']: c for c in stare}
STARE_J = [c['id'] for c in stare if c['zr'] == 'J']

mapa = {o: n['glowna'] for n in K for o in n['zast']}
KOLEJNOSC = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin', 'str',
             'preparat', 'polacz', 'swiat', 'zast']
nowe = {}
for n in K:
    g = po_id[n['glowna']]
    c = dict(n)
    del c['glowna']
    c.update(id=g['id'], zr='J', kraina=g['kraina'], miejsce=g['miejsce'])
    pol = []
    for p in c.get('polacz', []):
        p = mapa.get(p, p)
        if p != c['id'] and p not in pol:
            pol.append(p)
    c['polacz'] = pol
    nowe[c['id']] = {key: c[key] for key in KOLEJNOSC if key in c}

# kolejność jak w starym pliku; karty Bochenka bez zmian
wynik = []
for c in stare:
    if c['zr'] == 'B':
        wynik.append(c)
    elif c['id'] in nowe:
        wynik.append(nowe[c['id']])

# ---------- fakty dopisane przy scalaniu (przy każdym: skąd pochodzi)
DOPISANE = [
    # (karta, str, waga, fakt, z_ksiazki)
    ('k-d-gruczoly', '334', 2, 'Komórki L (jelito kręte i grube): GLP-1 pobudza wydzielanie insuliny, peptyd YY zwiększa wchłanianie wody i elektrolitów i hamuje wydzielanie kwasu.', True),
    ('k-d-wyrostek', '333', 2, 'Komórki EC wydzielają serotoninę i substancję P, zwiększające motorykę jelit; z nich powstają rakowiaki.', True),
    ('k-d-sploty', '340–341', 2, 'Splot Meissnera leży w błonie podśluzowej, splot Auerbacha między warstwami błony mięśniowej; mięśnie śluzówki poruszają kosmki i przepływ chłonki.', True),
    ('k-d-panetha', '338', 2, 'Komórki Panetha: kwasochłonne ziarnistości z lizozymem, fosfolipazą A2 i defensynami; leżą poniżej komórek macierzystych.', True),
    ('k-d-panetha', '340', 2, 'Komórki nabłonka jelita cienkiego złuszczają się ze szczytów kosmków w ciągu tygodnia, miliardami dziennie.', True),
    ('k-d-tab-cienkie', '342', 2, 'Śluz gruczołów Brunnera ma pH 8,1–9,3, zobojętnia treść z żołądka i daje warunki enzymom trzustkowym.', True),
    ('k-d-tab-cienkie', '342', 2, 'Choroba Leśniowskiego-Crohna: najczęściej jelito kręte i okrężnica, może obejmować wszystkie warstwy; ból, krwawienie, złe wchłanianie, biegunka.', True),
    ('k-d-tab-cienkie', '335', 2, 'Celiakia: reakcja immunologiczna na gluten niszczy kosmki i upośledza wchłanianie.', True),
    ('k-d-tab-przelyk', '325–326', 2, 'Przełyk ma ok. 25 cm; surowicza tylko na dystalnym odcinku 1–2 cm w jamie otrzewnej; refluks może prowadzić do przełyku Barretta.', True),
    ('k-d-b12', '326', 2, 'B12 jest kofaktorem syntezy DNA; jej niedobór obniża proliferację erytroblastów (niedokrwistość megaloblastyczna).', True),
    ('k-d-jezyk-rogi', '319', 2, 'Okolone: 8–12, średnica 1–3 mm, ok. 250 kubków na bocznej powierzchni; gruczoły von Ebnera płuczą rów i wydzielają lipazę.', True),
    ('k-d-jezyk-rogi', '321', 3, 'Leukoplakia boków języka może być związana z wirusem Epsteina-Barr; pleśniawki wywołuje Candida albicans.', True),
    ('k-d-zeby', '321–322', 2, 'Zębina: 70% hydroksyapatytu, kolagen I i proteoglikany; prezębina mineralizuje po ok. dobie; szkliwo 96% hydroksyapatytu, bez kolagenu.', True),
    # poza Junqueirą (wiedza podręcznikowa: fizjologia, patologia) – do weryfikacji
    ('k-d-zastawka', '-', 2, 'Zastawka krętniczo-kątnicza: rozluźniana przez perystaltykę i odruch żołądkowo-krętniczy, domykana przez rozdęcie kątnicy; chroni przed rozrostem bakteryjnym.', False),
    ('k-d-sluzowka', '-', 2, 'Komórki Panetha w lewej okrężnicy to zwykle metaplazja w przewlekłym zapaleniu.', False),
    ('k-d-wyrostek', '-', 2, 'Wyrostek ma pełną warstwę podłużną; zapalenie potwierdzają neutrofile w błonie mięśniowej; zespół rakowiaka zwykle przy przerzutach do wątroby.', False),
    ('k-d-tasmy', '-', 3, 'Skurcze masowe i odruch żołądkowo-okrężniczy.', False),
    ('k-d-warstwy', '-', 3, 'Okrężnica wstępująca i zstępująca są z tyłu pokryte przydanką; skręt przyczepki sieciowej daje ostry ból.', False),
    ('k-d-gruczoly', '-', 2, 'Mucyna MUC2; egzocytozę nasila acetylocholina; podziałami w krypcie steruje szlak Wnt.', False),
    ('k-d-kolonocyt', '-', 2, 'ENaC (nasilany aldosteronem), wymiennik Na+/H+, Na+/K+-ATPaza, wymiana Cl-/HCO3-; maślan paliwem kolonocytów.', False),
    ('k-d-malt', '-', 2, 'Komórki plazmatyczne wydzielają dimeryczną IgA przenoszoną przez nabłonek receptorem pIgR; ropnie kryptowe.', False),
    ('k-d-rak', '-', 2, 'Sekwencja APC–KRAS–TP53; polipowatość rodzinna; rak wewnątrzśluzówkowy okrężnicy praktycznie nie daje przerzutów.', False),
    ('k-d-uchylki', '-', 2, 'Uchyłki rzekome w miejscach wejścia tętniczek prostych, najczęściej w esicy; powikłania: ropień, perforacja, krwawienie.', False),
    ('k-d-odbytnica', '-', 2, 'Odruch defekacji S2–S4; choroba Hirschsprunga (brak zwojów), rozpoznawana z biopsji z błoną podśluzową.', False),
    ('k-d-kanal', '-', 2, 'Linia grzebieniasta: endoderma/ektoderma, czucie trzewne/somatyczne, odpływ wrotny/systemowy; rak płaskonabłonkowy i HPV.', False),
    ('k-d-slupy', '-', 2, 'Żylaki wewnętrzne zwykle niebolesne, zewnętrzne bolesne; prawidłowe poduszki naczyniowe uszczelniają kanał.', False),
    ('k-d-zwieracz-wew', '-', 2, 'Zwieracz wewnętrzny toniczny; zewnętrzny z nerwu sromowego; odruch odbytniczo-odbytowy z udziałem NO.', False),
    ('k-d-sploty', '-', 2, 'Odruch perystaltyczny: ACh i substancja P powyżej, NO i VIP poniżej; komórki Cajala.', False),
    ('k-d-zeby', '-', 3, 'Dentinogenesis imperfecta: mutacje DSPP lub kolagenu I.', False),
]
lista_n = []
for f in lista:
    g = dict(f)
    if g.get('karta') in mapa:
        if mapa[g['karta']] != g['karta']:
            g['karta_stara'] = g['karta']
        g['karta'] = mapa[g['karta']]
    lista_n.append(g)
for i, (karta, strona, waga, fakt, zk) in enumerate(DOPISANE, start=len(lista) + 1):
    lista_n.append({'id': 'J15-D%03d' % i, 'str': strona, 'fakt': fakt, 'waga': waga, 'karta': karta,
                    'gdzie': 'dopisane w KARTY2-D (Junqueira)' if zk else 'dopisane w KARTY2-D (spoza Junqueiry, do weryfikacji)'})

os.makedirs(T3 + '/gra/tresc2', exist_ok=True)
json.dump(wynik, open(T3 + '/gra/tresc2/karty_D.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(lista_n, open(T3 + '/gra/tresc2/lista_D.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ============================ SPRAWDZIAN ============================
bledy = []
J = [c for c in wynik if c['zr'] == 'J']
B = [c for c in wynik if c['zr'] == 'B']
print('karty J: stare %d, nowe %d (mniej o %.1f%%); karty B: %d' % (
    len(STARE_J), len(J), 100 * (1 - len(J) / len(STARE_J)), len(B)))
if [c for c in stare if c['zr'] == 'B'] != B:
    bledy.append('karty B zmienione')

zast = [o for c in J for o in c['zast']]
brak = set(STARE_J) - set(zast)
dubl = {o for o in zast if zast.count(o) > 1}
obce = set(zast) - set(STARE_J)
print('zast: %d pozycji, brak=%s, powtórzone=%s, obce=%s' % (len(zast), sorted(brak), sorted(dubl), sorted(obce)))
if brak or dubl or obce:
    bledy.append('zast')
for c in J:
    if c['id'] not in c['zast']:
        bledy.append('id spoza zast: ' + c['id'])
    for o in c['zast']:
        if po_id[o]['kraina'] != c['kraina']:
            bledy.append('różne krainy: %s %s' % (c['id'], o))

idki = {c['id'] for c in wynik}
for waga in (1, 2, 3):
    w = [f for f in lista_n if f['waga'] == waga]
    prz = [f for f in w if f.get('karta')]
    tu = [f for f in prz if f['karta'] in idki]
    print('fakty waga %d: %d, przypisane %d (w części D %d, w kartach innych części %d)' % (
        waga, len(w), len(prz), len(tu), len(prz) - len(tu)))
    if waga < 3 and len(prz) != len(w):
        bledy.append('nieprzypisane fakty wagi %d' % waga)
for f in lista_n:
    if f.get('karta') and f['karta'].startswith('k-d-') and f['karta'] not in idki:
        bledy.append('fakt wskazuje na usuniętą kartę: %s %s' % (f['id'], f['karta']))


def slowa(s):
    return re.findall(r'[^\W_]+', s.lower())


kr_n, wi_n = [], []
for c in J:
    a, b = len(c['kr'].split()), len(c['wi'].split())
    ak = c['wi'].count('\n\n') + 1
    kr_n.append(a)
    wi_n.append(b)
    if not 25 <= a <= 45:
        bledy.append('kr %s: %d słów' % (c['id'], a))
    if not 130 <= b <= 260:
        bledy.append('wi %s: %d słów' % (c['id'], b))
    if not 2 <= ak <= 4:
        bledy.append('wi %s: %d akapitów' % (c['id'], ak))
    if not 3 <= len(c['punkty']) <= 6:
        bledy.append('punkty %s: %d' % (c['id'], len(c['punkty'])))
    if 'tab' in c and len({len(r) for r in c['tab']}) != 1:
        bledy.append('tab %s: nierówne wiersze' % c['id'])
    for p in c['polacz']:
        if p.startswith('k-d-') and p not in idki or p.startswith('k-boch-d-') and p not in idki:
            bledy.append('polacz %s -> %s nie istnieje' % (c['id'], p))
print('kr: %d–%d słów (śr. %.0f); wi: %d–%d słów (śr. %.0f)' % (
    min(kr_n), max(kr_n), sum(kr_n) / len(kr_n), min(wi_n), max(wi_n), sum(wi_n) / len(wi_n)))


def teksty(c):
    out = [c.get(k, '') for k in ('t', 'kr', 'wi', 'klin', 'swiat')]
    out += c.get('punkty', [])
    for r in c.get('tab', []):
        out.append(' '.join(r))
    return [x for x in out if x]


stare_J_txt = sum(len((po_id[i]['kr'] + ' ' + po_id[i].get('wi', '')).split()) for i in STARE_J)
nowe_J_txt = sum(len((c['kr'] + ' ' + c['wi']).split()) for c in J)
print('słów w kr+wi: stare %d, nowe %d (%+.0f%%); średnio na kartę %.0f -> %.0f' % (
    stare_J_txt, nowe_J_txt, 100 * (nowe_J_txt / stare_J_txt - 1),
    stare_J_txt / len(STARE_J), nowe_J_txt / len(J)))

# 6 słów wspólnych z książką (z dzieleniem wyrazów i bez)
ks = open(S + '/zrodla_dod/junqueira.txt', encoding='utf-8', errors='replace').read()
szost = set()
for wariant in (ks, re.sub(r'-\s*\n\s*', '', ks)):
    w = slowa(wariant)
    szost.update(tuple(w[i:i + 6]) for i in range(len(w) - 5))
traf = []
for c in J:
    for t in teksty(c):
        w = slowa(t)
        for i in range(len(w) - 5):
            if tuple(w[i:i + 6]) in szost:
                traf.append((c['id'], ' '.join(w[i:i + 6])))
print('ciągi 6 słów wspólne z książką: %d' % len(traf))
for x in traf:
    print('   ', x)
if traf:
    bledy.append('6-gramy')

STOP = set('''oraz który która które jest jako albo lecz więc przez przy nad pod dla ich jego jej się nie tak też tylko
także gdy czy bez ale już jeszcze tutaj tam tym tej ten ta to są ma mają może jak po na do od ze za we z w i a o u
tu niż bo więcej mniej między także czyli np m.in każdy każda każde sam sama samo'''.split())


def zbior(c):
    txt = ' '.join([c['t'], c['kr'], c.get('wi', '')] + c.get('punkty', []))
    return {s[:6] for s in slowa(txt) if len(s) > 2 and s not in STOP}


pary = []
for a, b in itertools.combinations(wynik, 2):
    x, y = zbior(a), zbior(b)
    jac = len(x & y) / len(x | y)
    nak = len(x & y) / min(len(x), len(y))
    pary.append((jac, nak, a['id'], b['id'], a['zr'] + b['zr']))
jj = [p for p in pary if p[4] == 'JJ']
print('podobieństwo słów (rdzenie 6 liter), pary J–J: max Jaccard %.1f%% (%s, %s), max udział w krótszej %.1f%% (%s, %s)' % (
    100 * max(jj)[0], max(jj)[2], max(jj)[3],
    100 * max(jj, key=lambda p: p[1])[1], max(jj, key=lambda p: p[1])[2], max(jj, key=lambda p: p[1])[3]))
print('pary (wszystkie) z Jaccard > 40%%: %d' % sum(p[0] > 0.4 for p in pary))
print('pary J–J z udziałem w krótszej > 40%%: %d' % sum(p[1] > 0.4 for p in jj))
for p in pary:
    if p[0] > 0.4:
        bledy.append('podobne %s %s' % (p[2], p[3]))
tytuly = [c['t'] for c in wynik]
if len(set(tytuly)) != len(tytuly):
    bledy.append('powtórzone tytuły')
print('tabele: %d, z polem klin: %d; fakty dopisane: %d z Junqueiry, %d spoza' % (
    sum('tab' in c for c in J), sum('klin' in c for c in J),
    sum(x[4] for x in DOPISANE), sum(not x[4] for x in DOPISANE)))
print('BŁĘDY:', bledy if bledy else 'brak')
