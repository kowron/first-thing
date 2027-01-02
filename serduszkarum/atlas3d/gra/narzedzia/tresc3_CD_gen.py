# Budowa gra/tresc2/karty_C.json, karty_D.json, fakty_CD.json, pytania_CD.json, pominiete_CD.json, usuniete_CD.json + sprawdzian.
import json, os, re, sys, collections
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU)
T2 = os.path.join(TU, '..', 'tresc2')
from tresc3_CD_fakty import FAKTY
from tresc3_CD_karty import K, USUNIETE
STARE = json.load(open(os.path.join(TU, 'tresc3_CD_karty_przed.json')))
STARE_PO = {k['id']: k for f in STARE for k in STARE[f]}

def zbuduj(n):
    stare_j = STARE_PO.get(n['id'])
    o = dict(id=n['id'], zr='J')
    o['kraina'] = n.get('kraina') or stare_j['kraina']
    o['miejsce'] = n.get('miejsce') or stare_j['miejsce']
    o['t'] = n['t']
    for p in ('la', 'en'):
        v = n.get(p) or (stare_j or {}).get(p)
        if v: o[p] = v.replace(' (Kerckringi)', '').replace(', linea pectinata', '').replace(', plicae transversales recti', '')
    o['kr'] = n['kr']; o['wi'] = n['wi'].strip(); o['punkty'] = n['p']
    if n.get('tab'): o['tab'] = n['tab']
    o['str'] = n['str']; o['polacz'] = n['polacz']
    if stare_j and stare_j.get('swiat'): o['swiat'] = stare_j['swiat']
    o['zast'] = n['zast']
    if n.get('kraina') and stare_j: o['kraina_dawna'] = stare_j['kraina']
    if n.get('gdzie_nowe'): o['gdzie_nowe'] = n['gdzie_nowe']
    if n.get('nowa'): o['nowa'] = True
    return o

WYN = {}
for f in 'CD':
    nowe = [n for n in K if n['plik'] == f]
    bochenek = [k for k in STARE[f] if k['zr'] != 'J']
    WYN[f] = [zbuduj(n) for n in nowe] + bochenek
    json.dump(WYN[f], open(os.path.join(T2, f'karty_{f}.json'), 'w'), ensure_ascii=False, indent=1)
JOT = {k['id']: k for f in WYN for k in WYN[f] if k['zr'] == 'J'}
json.dump(FAKTY, open(os.path.join(T2, 'fakty_CD.json'), 'w'), ensure_ascii=False, indent=1)
json.dump([dict(id=i, zast=z, powod=p, temat_zyje_w=g) for i, z, p, g in USUNIETE],
          open(os.path.join(T2, 'usuniete_CD.json'), 'w'), ensure_ascii=False, indent=1)
BL = []
def slowa(t): return len(re.findall(r'[0-9A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż²³⁺]+(?:[,.\-–][0-9A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)*', t))
for i, k in JOT.items():
    a = slowa(k['kr'])
    if not 25 <= a <= 45: BL.append(f'{i}: kr {a} slow')
    ak = [x for x in k['wi'].split('\n\n')]
    tresc = ' '.join('\n'.join(x.split('\n')[1:]) for x in ak)
    b = slowa(tresc)
    if not 160 <= b <= 380: BL.append(f'{i}: wi {b} slow')
    if not 2 <= len(ak) <= 5: BL.append(f'{i}: akapity {len(ak)}')
    if not all(x.startswith('## ') and '\n' in x for x in ak): BL.append(f'{i}: naglowki')
    if ak[-1].split('\n')[0] != '## Szczegóły na kolokwium': BL.append(f'{i}: ostatni akapit')
    if not 3 <= len(k['punkty']) <= 6: BL.append(f'{i}: punkty {len(k["punkty"])}')
    t = k.get('tab')
    if t and (len(t) > 5 or any(len(w) > 4 or len(w) != len(t[0]) for w in t)): BL.append(f'{i}: tabela')
    for s in re.findall(r'\d+', k['str']):
        if not 314 <= int(s) <= 372: BL.append(f'{i}: strona {s}')
    for z in k['polacz']:
        pass
    if 'spoza' in json.dumps({x: k[x] for x in ('t', 'kr', 'wi', 'punkty')}, ensure_ascii=False).lower(): BL.append(f'{i}: slowo spoza')
    fk = [f for f in FAKTY if f['karta'] == i]
    if not any(f['poziom'] in ('P3', 'P4') for f in fk): BL.append(f'{i}: brak faktow P3-P4')
# polacz -> istniejace karty
WSZ = set(JOT)
for l in 'ABEFGH':
    try: WSZ |= {k['id'] for k in json.load(open(os.path.join(T2, f'karty_{l}.json')))}
    except Exception: pass
for f in WYN:
    WSZ |= {k['id'] for k in WYN[f]}
for i, k in JOT.items():
    for z in k['polacz']:
        if z not in WSZ: BL.append(f'{i}: polacz -> {z} nie istnieje')
# komplet zast
stare_id = set()
for f in STARE:
    for k in STARE[f]:
        if k['zr'] == 'J': stare_id |= {k['id'], *k.get('zast', [])}
nowe_z = collections.Counter(z for k in JOT.values() for z in k['zast'])
us_z = collections.Counter(z for u in USUNIETE for z in u[1])
brak = stare_id - set(nowe_z) - set(us_z)
if brak: BL.append(f'brak w zast: {sorted(brak)}')
podw = [z for z, c in (nowe_z + us_z).items() if c > 1]
if podw: BL.append(f'podwojne zast: {podw}')
obce = (set(nowe_z) | set(us_z)) - stare_id
if obce: BL.append(f'obce zast: {sorted(obce)}')
# fakty
for f in FAKTY:
    if f['karta'] not in ('pominięte', 'inna część') and f['karta'] not in JOT: BL.append(f"{f['id']}: karta {f['karta']} nie istnieje")
STAT = {}
for n in ('jelito cienkie', 'jelito grube', 'kanał odbytu'):
    a = [f for f in FAKTY if f['narzad'] == n]; pm = [f for f in a if f['karta'] == 'pominięte']
    p02 = sum(1 for f in pm if f['poziom'] in ('P0', 'P1', 'P2'))
    STAT[n] = (len(a), len(pm), round(100 * len(pm) / len(a), 1), p02)
    if not 20 <= STAT[n][2] <= 30: BL.append(f'{n}: pominiete {STAT[n][2]}%')
# ciagi 6 slow wspolne z ksiazka
def tok(t):
    t = re.sub(r'-\s*\n\s*', '', t)
    return re.findall(r'[0-9a-ząćęłńóśźż]+', t.lower())
ks = open('/tmp/claude-0/s/560123589124/scratchpad/zrodla_dod/junqueira.txt', encoding='utf-8').read().split('\f')
B6 = set()
for p in range(314, 373):
    w = tok(ks[p + 10])
    B6 |= {tuple(w[i:i+6]) for i in range(len(w) - 5)}
def wspolne(t):
    w = tok(t); return [' '.join(w[i:i+6]) for i in range(len(w) - 5) if tuple(w[i:i+6]) in B6]
def teksty(k):
    yield k['t']; yield k['kr']
    for a in k['wi'].split('\n\n'): yield '\n'.join(a.split('\n')[1:])
    yield from k['punkty']
    for w in k.get('tab', []): yield from w
for i, k in JOT.items():
    for t in teksty(k):
        for c in wspolne(t): BL.append(f'{i}: 6 slow z ksiazki: {c}')

# ---- pytania
PYT = []
try:
    from tresc3_CD_pytania import P as PY
except ImportError:
    PY = []
if PY:
    licz = collections.Counter()
    cel = collections.Counter()
    for q in PY:
        licz[q['karta']] += 1
        q = dict(q); q['id'] = f"p-{q['karta'][2:]}-{licz[q['karta']]}"
        # rozstawienie wlasciwej odpowiedzi po roznych miejscach
        if q['typ'] in ('wyjatek', 'liczba') or (q['typ'] == 'kolokwium' and q['ok'] < 4):
            n = cel[q['typ']]; cel[q['typ']] += 1
            t = [2, 0, 3, 1, 3, 0, 2, 1][n % 8]; o = q['ok']
            q['odp'] = list(q['odp']); q['dlaczego'] = list(q['dlaczego'])
            q['odp'][o], q['odp'][t] = q['odp'][t], q['odp'][o]
            q['dlaczego'][o], q['dlaczego'][t] = q['dlaczego'][t], q['dlaczego'][o]
            q['ok'] = t
            if q['typ'] == 'kolokwium':
                L = 'ABCD'[t]
                q['dlaczego'][4] = f'Fałsz: poprawne jest tylko zdanie {L}.'
                q['dlaczego'][5] = f'Fałsz: zdanie {L} jest poprawne.' if 'niepoprawne' in q['ef'][1] else f'Fałsz: poprawne jest tylko zdanie {L}.'
        PYT.append({x: q[x] for x in ('id', 'karta', 'typ', 'p', 'z', 'odp', 'ef', 'ok', 'dlaczego', 'str', 'trud', 'fakty') if x in q})
    json.dump(PYT, open(os.path.join(T2, 'pytania_CD.json'), 'w'), ensure_ascii=False, indent=1)
    for i in JOT:
        if not 3 <= licz[i] <= 4: BL.append(f'{i}: pytan {licz[i]}')
        if not any(q['typ'] == 'kolokwium' and q['karta'] == i for q in PYT): BL.append(f'{i}: brak pytania kolokwium')
    miejsca = collections.defaultdict(collections.Counter)
    for q in PYT:
        i = q['id']; t = q['typ']
        if q['karta'] not in JOT: BL.append(f'{i}: karta')
        dl = q['dlaczego']
        def krotkie(z, co):
            if slowa(z) > 16: BL.append(f'{i}: {co} >16 slow ({slowa(z)}): {z}')
        krotkie(q['p'], 'p')
        for z in q['odp'] + q.get('ef', []): krotkie(z, 'odp')
        for z in dl: krotkie(z, 'dlaczego')
        if t == 'ocen':
            if not (len(q['odp']) == 4 and len(q['ok']) == 4 and all(isinstance(x, bool) for x in q['ok']) and len(dl) == 4): BL.append(f'{i}: format ocen')
            miejsca['ocen_prawd'][sum(q['ok'])] += 1
        elif t == 'kolokwium':
            if not (len(q['odp']) == 4 and len(q.get('ef', [])) == 2 and q['ok'] in range(6) and len(dl) == 6): BL.append(f'{i}: format kolokwium (dlaczego {len(dl)})')
            miejsca['kol'][q['ok']] += 1
        elif t == 'roznica':
            if not (len(q.get('z', [])) == 2 and 4 <= len(q['odp']) <= 6 and len(q['ok']) == len(q['odp']) == len(dl) and all(x in (0, 1, 2) for x in q['ok'])): BL.append(f'{i}: format roznica')
        elif t in ('wyjatek', 'liczba'):
            if not (len(q['odp']) == 4 and q['ok'] in range(4) and len(dl) == 4): BL.append(f'{i}: format {t}')
            miejsca[t][q['ok']] += 1
        elif t == 'kolejnosc':
            if not (len(q['odp']) >= 3 and len(dl) in (1, len(q['odp']))): BL.append(f'{i}: format kolejnosc')
        else:
            BL.append(f'{i}: typ {t}')
        if q['trud'] not in (1, 2, 3): BL.append(f'{i}: trud')
        for s in re.findall(r'\d+', q['str']):
            if not 314 <= int(s) <= 372: BL.append(f'{i}: strona {s}')
        razem = [q['p']] + q['odp'] + q.get('ef', []) + dl
        for z in razem:
            if 'spoza' in z.lower(): BL.append(f'{i}: slowo spoza')
            if re.search(r'\d\s?(nm|µm|mm|cm)\b|rycin', z): BL.append(f'{i}: rozmiar lub rycina: {z}')
            for c in wspolne(z): BL.append(f'{i}: 6 slow z ksiazki: {c}')
    # kazdy fakt wagi 1 w karcie ma pytanie
    spr = {x for q in PYT for x in q.get('fakty', [])}
    bez = [f['id'] for f in FAKTY if f['waga'] == 1 and f['karta'] in JOT and f['id'] not in spr]
    if bez: BL.append(f'fakty wagi 1 bez pytania ({len(bez)}): {bez}')
    zle = [x for x in spr if x not in {f['id'] for f in FAKTY}]
    if zle: BL.append(f'nieznane fakty w pytaniach: {zle}')
    for q in PYT:
        for x in q.get('fakty', []):
            f = next((f for f in FAKTY if f['id'] == x), None)
            if f and f['karta'] != q['karta'] and f['karta'] not in ('pominięte', 'inna część'):
                pass
    print('pytania', len(PYT), collections.Counter(q['typ'] for q in PYT), 'trud', collections.Counter(q['trud'] for q in PYT))
    print('miejsca odpowiedzi', {k: dict(sorted(v.items())) for k, v in miejsca.items()})

wi = [slowa(' '.join('\n'.join(x.split('\n')[1:]) for x in k['wi'].split('\n\n'))) for k in JOT.values()]
print('karty J', len(JOT), 'C', sum(1 for n in K if n['plik'] == 'C'), 'D', sum(1 for n in K if n['plik'] == 'D'), 'nowe', sum(1 for n in K if n.get('nowa')),
      'wi slow min/sr/max', min(wi), sum(wi) // len(wi), max(wi), 'usuniete', len(USUNIETE))
print('fakty', len(FAKTY), dict(collections.Counter('pominięte' if f['karta'] == 'pominięte' else 'inna część' if f['karta'] == 'inna część' else 'w kartach' for f in FAKTY)))
print('narzad: (faktow, pominietych, %, z tego P0-P2)', STAT)
print('BŁĘDY:', len(BL))
for b in BL: print(' ', b)

# ---- lista wyrzuconych tematow
TEMATY = [
 ('jelito cienkie', 'Wstęp i ogólny plan jelita cienkiego: długość, trzy odcinki, do czego służy', 'Wiedza ze szkoły (P0–P2).', [19,20,21,62,279]),
 ('jelito cienkie', 'Fałdy, kosmki i mikrokosmki „zwiększają powierzchnię”; samo istnienie lakteala', 'Licealne rozszerzenie (P1–P2); w kartach najwyżej pół zdania.', [37,44,46,57]),
 ('jelito cienkie', 'Cztery warstwy ściany, warstwa okrężna i podłużna, perystaltyka', 'Wiedza licealna (P2).', [43,48,49,161]),
 ('jelito cienkie', 'Trawienie i wchłanianie na poziomie matury: co tną enzymy, cukry i aminokwasy do krwi, micele, chylomikrony do limfy', 'Wiedza licealna (P1–P2).', [65,66,67,69,71,72,79]),
 ('jelito cienkie', 'Ogólna rola komórek kubkowych i śluzu (ochrona, zwilżanie, zobojętnianie)', 'Wiedza licealna (P2).', [89,92,155,156]),
 ('jelito cienkie', 'Rozmiary: kosmki, mikrokosmki, micele, chylomikrony', 'Na kolokwium o rozmiary nie pytają.', [28,53,73,117]),
 ('jelito cienkie', 'Obraz z mikroskopu elektronowego przerobu tłuszczu, schemat tętniczki i żyłki, barwienia zdjęć', 'Same podpisy rycin, temat poboczny.', [110,111,112,153,199]),
 ('jelito cienkie', 'Budowa błony surowiczej jelita cienkiego (mezotelium, krezka)', 'Powtórka: błonę surowiczą opracowuje część A.', [165,166,197]),
 ('jelito grube', 'Wstęp: czynność, podział na części, kątnica, zastawka krętniczo-kątnicza', 'Wiedza ze szkoły (P0–P2).', [179,180,181,182,217,218,286]),
 ('jelito grube', 'Śluz, wyrostek jako narząd limfatyczny, błonnik, cztery warstwy', 'Wiedza licealna (P2).', [194,204,212,219,232]),
 ('jelito grube', 'Pochodzenie nazwy haustra, opisy przekrojów i barwień okrężnicy', 'Ciekawostka i podpisy rycin, najmniej ważne.', [188,254,259]),
 ('jelito grube', 'Etykiety anatomiczne ryciny: zgięcia, krezki, tętnice krezkowe', 'Anatomia z podpisów ryciny, nie histologia.', [223]),
 ('kanał odbytu', 'Zastawka odbytu, mięsień dźwigacz odbytu, eponim słupów', 'Same etykiety i nazwa zwyczajowa, temat poboczny.', [224,228]),
 ('kanał odbytu', 'Położenie i długość kanału, wydalanie przez skurcz mięśni', 'Wiedza szkolna i rozmiar.', [225,229,243]),
 ('kanał odbytu', 'Limfocyty w blaszce właściwej przy granicy nabłonków', 'Drobiazg tylko z podpisu ryciny.', [265]),
]
ids = [f'CD-{n:03d}' for _, _, _, L in TEMATY for n in L]
pom = [f['id'] for f in FAKTY if f['karta'] == 'pominięte']
json.dump([dict(narzad=n, temat=t, powod=p, fakty=[f'CD-{x:03d}' for x in L]) for n, t, p, L in TEMATY],
          open(os.path.join(T2, 'pominiete_CD.json'), 'w'), ensure_ascii=False, indent=1)
print('pominiete: tematow', len(TEMATY), '| fakty bez tematu:', sorted(set(pom) - set(ids)), '| w temacie, a nie pominiete:', sorted(set(ids) - set(pom)), '| powtorzone:', len(ids) - len(set(ids)))
