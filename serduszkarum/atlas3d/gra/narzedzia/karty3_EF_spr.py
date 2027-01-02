#!/usr/bin/env python3
# KARTY3-EF: sprawdzian kart, faktów, pytań. Uruchom: python3 -I karty3_EF_spr.py
import json, os, re, sys
from collections import Counter, defaultdict

N = os.path.dirname(os.path.abspath(__file__))
TR = os.path.join(N, '..', 'tresc2')
S = os.path.abspath(os.path.join(N, '..', '..', '..'))
KSIAZKA = os.path.join(S, 'zrodla_dod', 'junqueira.txt')

def czytaj(p):
    return json.load(open(p, encoding='utf-8'))

bledy = []
def blad(x):
    bledy.append(x)

karty = czytaj(os.path.join(TR, 'karty_E.json')) + czytaj(os.path.join(TR, 'karty_F.json'))
stare = czytaj(os.path.join(N, 'karty_E.przed_karty3.json')) + czytaj(os.path.join(N, 'karty_F.przed_karty3.json'))
fakty = czytaj(os.path.join(TR, 'fakty_EF.json'))
J = [c for c in karty if c['id'].startswith('k-')]
J_id = {c['id'] for c in J}

def slowa(t):
    return len(re.findall(r'[^\s]+', t.replace('## ', '')))

def strony(s):
    out = []
    for a, b in re.findall(r'(\d+)(?:\s*[–-]\s*(\d+))?', s):
        a = int(a); b = int(b) if b else a
        out += [a, b]
    return out

# ---- karty
for c in J:
    i = c['id']
    nk = slowa(c['kr'])
    if not 25 <= nk <= 45: blad(f'{i}: kr ma {nk} słów')
    akap = c['wi'].split('\n\n')
    if not 2 <= len(akap) <= 5: blad(f'{i}: wi ma {len(akap)} akapitów')
    for a in akap:
        if not (a.startswith('## ') and '\n' in a): blad(f'{i}: akapit bez nagłówka: {a[:40]}')
    if not akap[-1].startswith('## Szczegóły na kolokwium'): blad(f'{i}: brak akapitu końcowego')
    tekst = ' '.join(a.split('\n', 1)[1] for a in akap)
    nw = slowa(tekst)
    if not 160 <= nw <= 380: blad(f'{i}: wi ma {nw} słów (bez nagłówków)')
    if not 3 <= len(c['punkty']) <= 6: blad(f'{i}: punkty {len(c["punkty"])}')
    for p in strony(c['str']):
        if not 314 <= p <= 372: blad(f'{i}: strona {p} spoza zakresu')
    if c.get('tab'):
        dl = {len(w) for w in c['tab']}
        if len(dl) != 1: blad(f'{i}: tab nierówny {dl}')
    for q in c.get('polacz', []):
        if q.startswith('k-16-') and q not in J_id: blad(f'{i}: polacz do nieistniejącej {q}')
if any('spoza' in json.dumps(c, ensure_ascii=False).lower() for c in karty): blad('słowo „spoza” w kartach')

# ---- zast komplet
us = czytaj(os.path.join(TR, 'usuniete_EF.json'))
zast_stare = set()
for c in stare:
    if c['id'].startswith('k-'):
        zast_stare |= {c['id'], *c.get('zast', [])}
zast_nowe = set()
for c in J:
    zast_nowe |= {c['id'], *c.get('zast', [])}
zast_us = set()
for u in us:
    zast_us |= {u['id'], *u.get('zast', [])}
    if u.get('temat_zyje_w') and u['temat_zyje_w'] not in J_id: blad(f"usunięte {u['id']}: temat_zyje_w {u['temat_zyje_w']} nie istnieje")
brak = zast_stare - zast_nowe - zast_us
if brak: blad(f'zast niekompletny: {sorted(brak)}')
if zast_us & {c['id'] for c in J}: blad('usunięta karta nadal istnieje')
for c in stare:
    if not c['id'].startswith('k-') and c not in karty: blad(f"tabliczka {c['id']} zmieniona")

# ---- fakty
for f in fakty:
    k = f['karta']
    if k not in ('pominięte', 'inna część') and k not in J_id: blad(f"{f['id']}: karta {k} nie istnieje")
    if f['poziom'] in ('P0', 'P1', 'P2') and k not in ('pominięte', 'inna część'): blad(f"{f['id']}: P0-P2 na karcie")
for i in J_id:
    if not any(f['karta'] == i for f in fakty): blad(f'{i}: karta bez faktów')
pom = czytaj(os.path.join(TR, 'pominiete_EF.json'))
pom_f = [x for p in pom for x in p['fakty']]
if sorted(pom_f) != sorted(f['id'] for f in fakty if f['karta'] == 'pominięte'): blad('pominiete_EF nie zgadza się ze spisem faktów')
for nz in ('ślinianki', 'trzustka'):
    a = [f for f in fakty if f['narzad'] == nz]
    p = [f for f in a if f['karta'] == 'pominięte']
    u = 100 * len(p) / len(a)
    print(f'{nz}: faktów {len(a)}, wyrzuconych {len(p)} ({u:.1f}%), w tym P0-P2 {sum(f["poziom"] in ("P0","P1","P2") for f in p)}; wagi na kartach {dict(sorted(Counter(f["waga"] for f in a if f["karta"]!="pominięte").items()))}')
    if not 18 <= u <= 30:  # FLAGI3-EF: było 20; dołożone fakty z flag (nukleazy, trypsyna, CCK)
        blad(f'{nz}: wyrzucone {u:.1f}%')

# ---- ciągi 6 słów z książki
def norm(t):
    t = t.lower()
    return re.findall(r'[0-9a-ząćęłńóśźż]+', t)
ksiazka = open(KSIAZKA, encoding='utf-8', errors='replace').read()
ksiazka = re.sub(r'-\n\s*', '', ksiazka)           # sklejenie przeniesień
strony_k = ksiazka.split('\f')
gr = set()
for p in range(314, 373):
    w = norm(strony_k[p + 11 - 1])
    for i in range(len(w) - 5):
        gr.add(' '.join(w[i:i + 6]))
def teksty_karty(c):
    yield c['t']; yield c['kr']; yield c['wi']
    for p in c['punkty']: yield p
    for r in (c.get('tab') or []):
        for x in r: yield x
    if c.get('klin'): yield c['klin']
def ciagi(t):
    w = norm(t)
    return [' '.join(w[i:i + 6]) for i in range(len(w) - 5) if ' '.join(w[i:i + 6]) in gr]
kop = [(c['id'], g) for c in J for t in teksty_karty(c) for g in ciagi(t)]
pytp = os.path.join(TR, 'pytania_EF.json')
pyt = czytaj(pytp) if os.path.exists(pytp) else []
for q in pyt:
    for t in [q['p'], *q['odp'], *q['dlaczego'], *q.get('ef', [])]:
        for g in ciagi(t): kop.append((q['id'], g))
if kop:
    blad(f'ciągi 6 słów z książki: {len(kop)}')
    for x in kop: print('  6sł', x)
for f in fakty:
    g = ciagi(f['fakt'])

# ---- pytania
if pyt:
    ids = [q['id'] for q in pyt]
    if len(set(ids)) != len(ids): blad('powtórzone id pytań')
    na = defaultdict(list)
    for q in pyt:
        na[q['karta']].append(q)
        t = q['typ']; o = q['odp']; ok = q['ok']; d = q['dlaczego']; i = q['id']
        if q['karta'] not in J_id: blad(f'{i}: zła karta')
        if t == 'ocen':
            if len(o) != 4 or len(ok) != 4 or not all(isinstance(x, bool) for x in ok) or len(d) != 4: blad(f'{i}: ocen źle')
        elif t == 'kolokwium':
            if len(o) != 4 or len(q.get('ef', [])) != 2 or not isinstance(ok, int) or not 0 <= ok <= 5 or len(d) != 6: blad(f'{i}: kolokwium źle')
        elif t == 'roznica':
            if not 4 <= len(o) <= 6 or len(q.get('z', [])) != 2 or len(ok) != len(o) or not all(x in (0, 1, 2) for x in ok) or len(d) != len(o): blad(f'{i}: roznica źle')
        elif t in ('wyjatek', 'liczba'):
            if len(o) != 4 or not isinstance(ok, int) or not 0 <= ok <= 3 or len(d) != 4: blad(f'{i}: {t} źle')
        elif t == 'kolejnosc':
            if ok != list(range(len(o))) or len(d) != len(o) or len(o) < 3: blad(f'{i}: kolejnosc źle')
        else:
            blad(f'{i}: nieznany typ {t}')
        if q.get('trud') not in (1, 2, 3): blad(f'{i}: trud')
        for x in [q['p'], *o, *q.get('ef', [])]:
            if len(x.split()) > 16: blad(f'{i}: zdanie ma {len(x.split())} słów: {x}')
        for x in d:
            if len(x.split()) > 16: blad(f'{i}: dlaczego ma {len(x.split())} słów: {x}')
        for p in strony(q['str']):
            if not 314 <= p <= 372: blad(f'{i}: strona {p}')
        for f in q['fakty']:
            ff = [x for x in fakty if x['id'] == f]
            if not ff or ff[0]['karta'] == 'pominięte': blad(f'{i}: fakt {f} zły')
    for c in J:
        q = na[c['id']]
        if not 3 <= len(q) <= 4: blad(f"{c['id']}: pytań {len(q)}")
        if not any(x['typ'] == 'kolokwium' for x in q): blad(f"{c['id']}: brak kolokwium")
    kryte = {f for q in pyt for f in q['fakty']}
    nk = [f for f in fakty if f['waga'] == 1 and f['karta'] not in ('pominięte', 'inna część') and f['id'] not in kryte]
    if nk:
        blad(f'fakty wagi 1 bez pytania: {len(nk)}')
        for f in nk: print('  bez pytania', f['id'], f['karta'], f['fakt'])
    # pytanie sprawdza tylko fakty swojej karty lub innej (ostrzeżenie)
    obce = [(q['id'], f) for q in pyt for f in q['fakty'] if next(x for x in fakty if x['id'] == f)['karta'] != q['karta']]
    typy = Counter(q['typ'] for q in pyt)
    kol = [q for q in pyt if q['typ'] == 'kolokwium']
    ef = sum(q['ok'] >= 4 for q in kol)
    print('pytań', len(pyt), dict(typy), 'trud', dict(sorted(Counter(q['trud'] for q in pyt).items())))
    print('kolokwium: ok', dict(sorted(Counter(q['ok'] for q in kol).items())), f'E/F {ef}/{len(kol)}={ef/len(kol):.0%}')
    for t in ('wyjatek', 'liczba'):
        print(t, 'ok', dict(sorted(Counter(q['ok'] for q in pyt if q['typ'] == t).items())))
    print('ocen: liczba prawdziwych', dict(sorted(Counter(sum(q['ok']) for q in pyt if q['typ'] == 'ocen').items())))
    print('fakty spoza własnej karty w pytaniach', len(obce), obce[:12])

dl = [slowa(' '.join(a.split('\n', 1)[1] for a in c['wi'].split('\n\n'))) for c in J]
print('kart J', len(J), 'wi słów', min(dl), '-', max(dl), 'kr', min(slowa(c['kr']) for c in J), '-', max(slowa(c['kr']) for c in J))
print('błędy:', len(bledy))
for b in bledy: print(' ', b)
