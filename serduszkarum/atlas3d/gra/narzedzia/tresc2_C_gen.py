# KARTY2-C: sklada gra/tresc2/karty_C.json i lista_C.json, potem sprawdza.  Uruchom: python3 -I tresc2_C_gen.py
import json, os, re, sys
TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
S = os.path.dirname(os.path.dirname(GRA))
ns = {}
exec(open(os.path.join(TU, 'tresc2_C_karty.py'), encoding='utf-8').read(), ns)
N, NOWE_FAKTY, STRONY, DOPISANE = ns['N'], ns['NOWE_FAKTY'], ns['STRONY'], ns['DOPISANE']

stare = json.load(open(os.path.join(GRA, 'tresc', 'karty15_C.json'), encoding='utf-8'))
lista = json.load(open(os.path.join(GRA, 'tresc', 'lista15_C.json'), encoding='utf-8'))
S_J = {c['id']: c for c in stare if c['zr'] == 'J'}
nowe = {k['id']: k for k in N}
mapa = {s: k['id'] for k in N for s in k['zast']}

KOL = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin', 'str', 'preparat', 'polacz', 'swiat', 'zast']
def zbuduj(k):
    p = S_J[k['miejsce_z']]
    c = dict(k)
    c.pop('miejsce_z')
    c['zr'] = 'J'
    c['kraina'] = p['kraina']
    c['miejsce'] = p['miejsce']
    return {x: c[x] for x in KOL if x in c}

# kolejnosc: jak na trasie (wg starego pliku); karta B bez zmian
wynik, dodane = [], set()
for c in stare:
    if c['zr'] == 'B':
        wynik.append(c)
    elif c['id'] in nowe and c['id'] not in dodane:
        wynik.append(zbuduj(nowe[c['id']])); dodane.add(c['id'])

fakty = []
for f in lista:
    g = dict(f)
    if g.get('karta') in mapa: g['karta'] = mapa[g['karta']]
    if g['id'] in STRONY: g['str'] = STRONY[g['id']]
    if g['id'] in DOPISANE:
        g['karta'] = DOPISANE[g['id']]; g.pop('dlaczego', None)
    fakty.append(g)
nr = max(int(f['id'].split('C')[1]) for f in lista)
for i, (st, tekst, waga, karta, gdzie) in enumerate(NOWE_FAKTY, 1):
    fakty.append({'id': 'J15-C%03d' % (nr + i), 'str': st, 'fakt': tekst, 'waga': waga, 'karta': karta, 'gdzie': gdzie})

os.makedirs(os.path.join(GRA, 'tresc2'), exist_ok=True)
for n, d in (('karty_C.json', wynik), ('lista_C.json', fakty)):
    with open(os.path.join(GRA, 'tresc2', n), 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=1); fh.write('\n')

# ================= SPRAWDZIAN =================
bledy = []
J = [c for c in wynik if c['zr'] == 'J']
B = [c for c in wynik if c['zr'] == 'B']
# 1. zast: kazda stara J dokladnie raz; ta sama kraina; id wsrod scalonych; B bez zmian
licz = {}
for c in J:
    for s in c['zast']:
        licz[s] = licz.get(s, 0) + 1
        if s not in S_J: bledy.append('zast nieznane ' + s)
        elif S_J[s]['kraina'] != c['kraina']: bledy.append('inna kraina %s w %s' % (s, c['id']))
    if c['id'] not in c['zast']: bledy.append('id spoza zast ' + c['id'])
for s in S_J:
    if licz.get(s) != 1: bledy.append('stara %s w zast %s razy' % (s, licz.get(s, 0)))
if B != [c for c in stare if c['zr'] == 'B']: bledy.append('karty B zmienione')
ids = [c['id'] for c in wynik]
if len(ids) != len(set(ids)): bledy.append('powtorzone id')
# 2. fakty
ids_J = {c['id'] for c in J}
w12 = [f for f in fakty if f['waga'] in (1, 2)]
zle = [f['id'] for f in w12 if f.get('karta') not in ids_J]
if zle: bledy.append('fakty wagi 1/2 bez karty: %s' % zle)
for f in fakty:
    if f.get('karta') and f['karta'] not in ids_J: bledy.append('fakt z martwa karta ' + f['id'])
# kazda nowa karta przejmuje fakty swoich starych
for f in lista:
    if f.get('karta'):
        g = next(x for x in fakty if x['id'] == f['id'])
        if f['karta'] not in nowe[g['karta']]['zast']: bledy.append('fakt przeniesiony ' + f['id'])
# 3. dlugosci
slowa = lambda t: len([w for w in t.split() if re.search(r'\w', w)])
dl = []
for c in J:
    k, w, p = slowa(c['kr']), slowa(c['wi']), len(c['wi'].split('\n\n'))
    dl.append((c['id'], k, w, p, len(c['punkty'])))
    if not 25 <= k <= 45: bledy.append('kr %s %d' % (c['id'], k))
    if not 130 <= w <= 260: bledy.append('wi %s %d' % (c['id'], w))
    if not 2 <= p <= 4: bledy.append('akapity %s %d' % (c['id'], p))
    if not 3 <= len(c['punkty']) <= 6: bledy.append('punkty %s %d' % (c['id'], len(c['punkty'])))
    if 'tab' in c and len({len(r) for r in c['tab']}) != 1: bledy.append('tab ' + c['id'])
    for x in c.get('polacz', []):
        if x not in ids_J and not x.startswith('k-dokrewne') or x == c['id']: bledy.append('polacz %s -> %s' % (c['id'], x))
if len({c['t'] for c in J}) != len(J): bledy.append('powtorzone tytuly')
# 4. ciagi 6 slow wspolne z ksiazka (caly Junqueira)
def tokeny(t): return re.findall(r'[0-9a-ząćęłńóśźż]+', t.lower())
ks = open(os.path.join(S, 'zrodla_dod', 'junqueira.txt'), encoding='utf-8').read()
warianty = [re.sub(r'(\w)-[ \t]*\n\s*(\w)', r'\1\2', ks), ks]   # z polaczonym przenoszeniem i bez
NG = set()
for v in warianty:
    t = tokeny(v)
    NG.update(tuple(t[i:i + 6]) for i in range(len(t) - 5))
def teksty(c):
    for x in ('t', 'kr', 'klin', 'swiat'):
        if c.get(x): yield x, c[x]
    for a in c['wi'].split('\n\n'): yield 'wi', a
    for a in c['punkty']: yield 'punkty', a
    for r in c.get('tab', []): yield 'tab', ' '.join(r)
wsp = []
for c in J:
    for pole, t in teksty(c):
        tk = tokeny(t)
        wsp += [(c['id'], pole, ' '.join(tk[i:i + 6])) for i in range(len(tk) - 5) if tuple(tk[i:i + 6]) in NG]
for x in wsp: bledy.append('6 slow z ksiazki: %s %s: %s' % x)
# 5. podobienstwo slow (Jaccard na rdzeniach 5-literowych, bez slow pomocniczych)
STOP = set('i oraz a ale albo lub w we z ze na do od po pod nad przez przy dla o u to te ta ten tej tym tych jest są się nie jak co czy który która które których czyli więc bo że ich jej jego go je ma mają może mogą tu tam też także już tylko bardzo dalej gdy kiedy zanim aż im tak taki takie ten sam sama same przed za między ku bez'.split())
def zbior(c):
    return {w[:5] for w in tokeny(' '.join(t for p, t in teksty(c) if p != 'swiat')) if w not in STOP and len(w) > 2}
Z = {c['id']: zbior(c) for c in J}
pary = sorted(((len(Z[a] & Z[b]) / len(Z[a] | Z[b]), a, b) for i, a in enumerate(Z) for b in list(Z)[i + 1:]), reverse=True)
for s, a, b in pary:
    if s > 0.40: bledy.append('podobne %.2f %s %s' % (s, a, b))

print('karty J: %d -> %d (-%.1f%%); karty B: %d; razem %d -> %d' % (len(S_J), len(J), 100 * (1 - len(J) / len(S_J)), len(B), len(stare), len(wynik)))
for kr in ('dwunastnica', 'czcze', 'krete'):
    print('  %s J: %d -> %d' % (kr, sum(c['kraina'] == kr for c in S_J.values()), sum(c['kraina'] == kr for c in J)))
for w in (1, 2, 3):
    a = [f for f in fakty if f['waga'] == w]
    print('  fakty waga %d: %d/%d z karta' % (w, sum(bool(f.get('karta')) for f in a), len(a)))
print('  fakty razem: %d (w tym nowe %d)' % (len(fakty), len(NOWE_FAKTY)))
sr = lambda x: sum(x) / len(x)
print('  slowa kr: %d-%d (sr %.0f); wi: %d-%d (sr %.0f)' % (min(d[1] for d in dl), max(d[1] for d in dl), sr([d[1] for d in dl]), min(d[2] for d in dl), max(d[2] for d in dl), sr([d[2] for d in dl])))
st = [c for c in S_J.values()]
print('  slowa kr+wi lacznie: stare %d -> nowe %d; z punktami i tabelami: stare %d -> nowe %d' % (
    sum(slowa(c['kr']) + slowa(c.get('wi', '')) for c in st), sum(d[1] + d[2] for d in dl),
    sum(slowa(' '.join([c['kr'], c.get('wi', '')] + [' '.join(r) for r in c.get('tab', [])])) for c in st),
    sum(slowa(' '.join([c['kr'], c['wi']] + c['punkty'] + [' '.join(r) for r in c.get('tab', [])])) for c in J)))
print('  wspolne 6-gramy z ksiazka: %d; najwyzsze podobienstwo pary: %.2f (%s / %s)' % (len(wsp), pary[0][0], pary[0][1], pary[0][2]))
print('BLEDY: %d' % len(bledy))
for b in bledy: print('  -', b)
sys.exit(1 if bledy else 0)
