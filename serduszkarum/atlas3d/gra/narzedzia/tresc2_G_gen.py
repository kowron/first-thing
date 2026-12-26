# -*- coding: utf-8 -*-
# Generator gra/tresc2/karty_G.json i lista_G.json oraz sprawdzian (KARTY2-G).
import json, re, sys, itertools, os
BAZA = '/tmp/claude-0/s/560123589124/scratchpad'
T3 = BAZA + '/t3d'
sys.path.insert(0, T3 + '/gra/narzedzia')
from tresc2_G_karty import K

stare = json.load(open(T3 + '/gra/tresc/karty16_G.json', encoding='utf-8'))
lista = json.load(open(T3 + '/gra/tresc/lista16_G.json', encoding='utf-8'))
poid = {k['id']: k for k in stare}
P = 'k-16-'
mapa = {}
for n, v in K.items():
    for s in v[0]:
        assert P + s not in mapa, ('podwojnie', s)
        mapa[P + s] = P + n

nowe = {}
for n, (zast, t, la, en, strona, kr, wi, punkty, tab, klin) in K.items():
    w = poid[P + n]
    d = {'id': P + n, 'zr': 'J', 'kraina': w['kraina'], 'miejsce': w['miejsce'],
         't': t, 'la': la, 'en': en, 'kr': kr, 'wi': '\n\n'.join(wi), 'punkty': punkty}
    if tab: d['tab'] = tab
    if klin: d['klin'] = klin
    d['str'] = strona
    pol = []
    for z in [n] + [z for z in zast if z != n]:
        for p in poid[P + z].get('polacz', []):
            q = mapa.get(p, p)
            if q != P + n and q not in pol:
                pol.append(q)
    d['polacz'] = pol[:4]
    d['swiat'] = w['swiat']
    d['zast'] = [P + z for z in zast]
    for z in zast:
        assert poid[P + z]['kraina'] == w['kraina'], ('rozne krainy', n, z)
    nowe[P + n] = d

# kolejnosc jak w starym pliku; karty B bez zmian
wynik = []
for k in stare:
    if k['zr'] == 'B':
        wynik.append(k)
    elif k['id'] in nowe:
        wynik.append(nowe[k['id']])

# ---- lista faktow ----
INNE = {  # fakty, ktore ida gdzie indziej niz ich stara karta albo byly pominiete
    'J16-G099': 'siateczkowe',   # techniki barwienia
    'J16-G137': 'gwiazdziste',   # barwienie PT, skrawek
}
nl = []
for f in lista:
    f = dict(f)
    if f['id'] in INNE:
        f['karta'] = P + INNE[f['id']]
        f.pop('dlaczego', None)
    elif f['karta']:
        f['karta'] = mapa[f['karta']]
    nl.append(f)

os.makedirs(T3 + '/gra/tresc2', exist_ok=True)
json.dump(wynik, open(T3 + '/gra/tresc2/karty_G.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(nl, open(T3 + '/gra/tresc2/lista_G.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- sprawdzian ----
bledy = []
J = [k for k in wynik if k['zr'] == 'J']
starzyJ = [k['id'] for k in stare if k['zr'] == 'J']
licz = {}
for k in J:
    for z in k['zast']:
        licz[z] = licz.get(z, 0) + 1
for s in starzyJ:
    if licz.get(s, 0) != 1:
        bledy.append(('zast', s, licz.get(s, 0)))
ids = {k['id'] for k in wynik}
for f in nl:
    if f['waga'] in (1, 2) and f['karta'] not in ids:
        bledy.append(('fakt bez karty', f['id']))
    if f['karta'] and f['karta'] not in ids:
        bledy.append(('fakt: nieznana karta', f['id'], f['karta']))
slowa = lambda s: [w for w in s.split() if re.search(r'\w', w)]
dl = []
for k in J:
    a, b = len(slowa(k['kr'])), len(slowa(k['wi']))
    ak = len(k['wi'].split('\n\n'))
    dl.append((a, b, ak))
    if not 25 <= a <= 45: bledy.append(('kr', k['id'], a))
    if not 130 <= b <= 260: bledy.append(('wi', k['id'], b))
    if not 2 <= ak <= 4: bledy.append(('akapity', k['id'], ak))
    if not 3 <= len(k['punkty']) <= 6: bledy.append(('punkty', k['id']))
    for p in k['polacz']:
        if p not in ids: bledy.append(('polacz', k['id'], p))
    if k.get('tab') and len({len(r) for r in k['tab']}) != 1:
        bledy.append(('tab', k['id']))

# 6 slow wspolnych z ksiazka (cala Junqueira, z lepieniem przeniesien)
def norm(s):
    return re.findall(r'[0-9a-ząćęłńóśźż]+', s.lower())
surowy = open(BAZA + '/zrodla_dod/junqueira.txt', encoding='utf-8', errors='replace').read()
szostki = set()
for tekst in (surowy, re.sub(r'(\w)[-­]\s*\n+\s*(\w)', r'\1\2', surowy)):
    w = norm(tekst)
    szostki.update(tuple(w[i:i+6]) for i in range(len(w) - 5))
def pola(k):
    for p in ('t', 'kr', 'wi', 'klin'):
        if k.get(p):
            for ak in k[p].split('\n\n'): yield ak
    for x in k.get('punkty', []): yield x
    for r in k.get('tab', []): yield ' '.join(r)
wspolne = []
for k in J:
    for s in pola(k):
        w = norm(s)
        for i in range(len(w) - 5):
            if tuple(w[i:i+6]) in szostki:
                wspolne.append((k['id'], ' '.join(w[i:i+6])))
for x in wspolne: bledy.append(('6 slow', x))

# podobienstwo slow (rdzenie = 5 pierwszych liter, bez slow funkcyjnych)
STOP = set('''oraz albo jest jako przez który która które tego jego jej ich się nie tak też tylko więc bardzo przy pod nad bez dla jak czy gdy lub ale bo że to ten ta te tym tych tu tam już ma mają są być może mogą po od do na we ze za ku co im tej czym którym których między także jednak czyli nich nim nią go mu je niż gdzie kiedy spoza junqueiry np tzw'''.split())
def rdzenie(k):
    return {w[:5] for s in pola(k) for w in norm(s) if len(w) > 2 and w not in STOP}
R = {k['id']: rdzenie(k) for k in J}
par = []
for a, b in itertools.combinations(R, 2):
    j = len(R[a] & R[b]) / len(R[a] | R[b])
    o = len(R[a] & R[b]) / min(len(R[a]), len(R[b]))
    par.append((j, o, a, b))
for j, o, a, b in par:
    if j > 0.40: bledy.append(('podobne', a, b, round(j, 3)))

wagi = {w: (sum(1 for f in nl if f['waga'] == w and f['karta']), sum(1 for f in nl if f['waga'] == w)) for w in (1, 2, 3)}
print('karty J: %d -> %d (mniej o %.1f%%), karty B: %d' % (len(starzyJ), len(J), 100 * (1 - len(J) / len(starzyJ)), len(wynik) - len(J)))
print('fakty przypisane wg wagi (przyp., wszystkie):', wagi)
for i, nazwa in enumerate(('kr', 'wi', 'akapity')):
    v = [d[i] for d in dl]
    print(nazwa, 'min', min(v), 'max', max(v), 'srednio', round(sum(v) / len(v), 1))
sw = sum(len(slowa(k['wi'])) for k in stare if k['zr'] == 'J'); nw = sum(d[1] for d in dl)
print('slowa wi: stare', sw, 'nowe', nw, '| na karte', round(sw / len(starzyJ)), '->', round(nw / len(J)))
print('wspolne 6-slowne ciagi:', len(wspolne))
par.sort(reverse=True)
print('najbardziej podobne pary (Jaccard):', [(round(j, 3), a[5:], b[5:]) for j, o, a, b in par[:5]])
print('max pokrycie mniejszej karty:', [(round(o, 3), a[5:], b[5:]) for j, o, a, b in sorted(par, key=lambda x: -x[1])[:5]])
print('karty z tab:', sum(1 for k in J if k.get('tab')), '| z klin:', sum(1 for k in J if k.get('klin')), '| z dopiskiem spoza Junqueiry w wi:', sum(1 for k in J if 'Spoza Junqueiry:' in k['wi']))
print('BLEDY:', len(bledy))
for b in bledy: print('  ', b)
