# -*- coding: utf-8 -*-
"""Buduje gra/tresc/lista16_W.json i karty16_W.json (wyspy trzustkowe, Junqueira rozdz. 20) i sprawdza: pokrycie, limity słów,
przepisywanie z książki, zderzenia id oraz zgodność z miejscami w gra/swiat/wyspa.js.
python3 -I gra/narzedzia/tresc16_W_gen.py"""
import glob
import json
import os
import re

TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
ksiazka = os.path.join(os.path.dirname(os.path.dirname(GRA)), 'zrodla_dod', 'junqueira.txt')


def wczytaj(nazwa):
    g = {}
    with open(os.path.join(TU, nazwa), encoding='utf-8') as fh:
        exec(compile(fh.read(), nazwa, 'exec'), g)
    return g


F = wczytaj('tresc16_W_fakty.py')['F']
K = wczytaj('tresc16_W_karty.py')['K']

lista = []
for i, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J16-W%03d' % i, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if karta is None:
        r['dlaczego'] = dlaczego or ''
    lista.append(r)

bledy, uwagi = [], []
ids = [k['id'] for k in K]
if len(ids) != len(set(ids)):
    bledy.append('powtórzone id kart')
# id z karty16_F celowo powtórzone (wersje rozszerzone); każde inne zderzenie to błąd
ZASTEPUJE = {'k-20-wyspy-gdzie', 'k-20-wyspa'}
obce = {}
for p in glob.glob(os.path.join(GRA, 'tresc', 'karty*.json')):
    if os.path.basename(p) == 'karty16_W.json':
        continue
    for k in json.load(open(p, encoding='utf-8')):
        obce[k['id']] = os.path.basename(p)
for i in ids:
    if i in obce:
        if i in ZASTEPUJE and obce[i] == 'karty16_F.json':
            uwagi.append('%s zastępuje szkic z %s' % (i, obce[i]))
        else:
            bledy.append('zderzenie id z %s: %s' % (obce[i], i))
for r in lista:
    if r['karta'] and r['karta'] not in ids:
        bledy.append('fakt %s -> brak karty %s' % (r['id'], r['karta']))
    if r['karta'] is None and (r['waga'] < 3 or not r['dlaczego']):
        bledy.append('fakt %s bez karty: waga %d' % (r['id'], r['waga']))


def slowa(t):
    return len([w for w in t.split() if re.search(r'\w', w)])


TYPY = {'sciana', 'gruczol', 'warstwa', 'komorka', 'zachylek', 'zwieracz', 'wejscie'}
for k in K:
    if k['miejsce']['typ'] not in TYPY:
        bledy.append('%s: zły typ miejsca %s' % (k['id'], k['miejsce']['typ']))
    n = slowa(k['kr'])
    if n > 35:
        bledy.append('%s kr %d słów' % (k['id'], n))
    if k['zr'] == 'J':
        n = slowa(k['wi'])
        if not 60 <= n <= 180:
            bledy.append('%s wi %d słów' % (k['id'], n))
        if not any(r['karta'] == k['id'] for r in lista):
            bledy.append('%s: karta J bez żadnego faktu z listy' % k['id'])
    for p in k.get('polacz', []):
        if p not in ids and p not in obce:
            bledy.append('%s polacz -> %s brak' % (k['id'], p))

# miejsca z krain wyspy: id, położenie s, świat i kraina muszą się zgadzać z kartami
t = open(os.path.join(GRA, 'swiat', 'wyspa.js'), encoding='utf-8').read()
m = re.search(r'export const L1 = (\d+), L2 = (\d+), L3 = (\d+)', t)
stale = dict(L1=int(m.group(1)), L2=int(m.group(2)), L3=int(m.group(3)))
naczynie_od = t.index('export const naczynie')
krainy = {}
for m in re.finditer(r"karta: '(k-20-[a-z0-9-]+)', s: ([^,}]+)", t):
    s = float(eval(m.group(2), {'__builtins__': {}}, stale))
    if m.start() > naczynie_od:
        swiat, kraina = 'naczynie-wyspy', 'naczynie-wyspy'
    else:
        swiat = 'wyspa'
        kraina = 'miedzy-pecherzykami' if s < stale['L1'] else 'wyspa-obwod' if s < stale['L1'] + stale['L2'] else 'wyspa-srodek'
    krainy[m.group(1)] = (s, swiat, kraina)
for i, (s, swiat, kraina) in sorted(krainy.items()):
    if i not in ids:
        bledy.append('miejsce z krain bez karty: ' + i)
        continue
    k = next(x for x in K if x['id'] == i)
    got = (k['miejsce']['s'], k['miejsce']['swiat'], k['kraina'])
    if got != (s, swiat, kraina):
        bledy.append('%s: w karcie %s, w krainie %s' % (i, got, (s, swiat, kraina)))
nowe = sorted(set(ids) - set(krainy))


# przepisywanie: ciągi >= 6 słów wspólne z tekstem stron pdf 366–370 (rozdz. 16) i 466–470 (rozdz. 20)
def norm(t):
    t = t.lower().replace('-\n', '')
    return re.findall(r'[a-ząćęłńóśźż0-9]+', t)


N = 6
kartki = open(ksiazka, encoding='utf-8', errors='replace').read().split('\f')
grams = set()
for od, do in ((365, 370), (465, 470)):
    ks = norm('\n'.join(kartki[od:do]))
    grams |= {tuple(ks[i:i + N]) for i in range(len(ks) - N + 1)}
kopie = []
teksty = [(k['id'], pole, k.get(pole, '')) for k in K for pole in ('t', 'kr', 'wi', 'swiat', 'klin')]
teksty += [(k['id'], 'tab', ' | '.join(' '.join(w) for w in k.get('tab', []))) for k in K]
teksty += [(k['id'], 'punkty', ' | '.join(k.get('punkty', []))) for k in K]
teksty += [(r['id'], 'fakt', r['fakt']) for r in lista]
for i_, pole, t_ in teksty:
    w = norm(t_)
    i = 0
    while i <= len(w) - N:
        if tuple(w[i:i + N]) in grams:
            j = i + N
            while j < len(w) and tuple(w[j - N + 1:j + 1]) in grams:
                j += 1
            kopie.append((i_, pole, ' '.join(w[i:j])))
            i = j
        else:
            i += 1

for nazwa, dane in (('lista16_W.json', lista), ('karty16_W.json', K)):
    with open(os.path.join(GRA, 'tresc', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)

n = len(lista)
pokryte = sum(1 for r in lista if r['karta'])
w = {x: (sum(1 for r in lista if r['waga'] == x), sum(1 for r in lista if r['waga'] == x and r['karta'])) for x in (1, 2, 3)}
J_ = [k for k in K if k['zr'] == 'J']
print('fakty %d, przypisane do kart %d (%.1f%%)' % (n, pokryte, 100 * pokryte / n))
print('waga: (wszystkie, z kartą)', w)
print('karty: %d (J %d, B %d)' % (len(K), len(J_), len(K) - len(J_)))
print('karty z polem swiat:', sum('swiat' in k for k in K))
print('nowe id spoza krain:', nowe)
print('słowa kr (min, max):', min(slowa(k['kr']) for k in K), max(slowa(k['kr']) for k in K), '| wi (min, śr, max):',
      min(slowa(k['wi']) for k in J_), round(sum(slowa(k['wi']) for k in J_) / len(J_)), max(slowa(k['wi']) for k in J_))
for k in K:
    print('  %-22s kr %2d  wi %3d  fakty %2d' % (k['id'], slowa(k['kr']), slowa(k['wi']), sum(r['karta'] == k['id'] for r in lista)))
for u in uwagi:
    print('UWAGA:', u)
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('  ', b)
print('PODEJRZANE O PRZEPISANIE (>=%d słów; karty i fakty):' % N, len(kopie))
for x in kopie:
    print('  ', x)
