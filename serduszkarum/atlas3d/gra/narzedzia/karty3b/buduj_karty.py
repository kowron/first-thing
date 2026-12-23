# -*- coding: utf-8 -*-
import json, copy
BAZA = '/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/'
NARZ = BAZA + 'narzedzia/karty3b/'
exec(open(NARZ + 'karty_tresc.py', encoding='utf-8').read())
old = json.load(open(NARZ + 'karty_B_oryg.json', encoding='utf-8'))
byid = {k['id']: k for k in old}
USUN = ['k-przelyk-wejscie', 'k-przelyk-nablonek', 'k-zoladek-witaj', 'k-zoladek-warstwy', 'k-zoladek-blaszka-wlasciwa', 'k-odzwiernik-zwieracz', 'k-dokrewne-nazwy']
PRZENIES = {'k-zoladek-nablonek': 'pod-sluzem', 'k-zoladek-ciesn': 'pod-sluzem', 'k-zoladek-wrzody': 'pod-sluzem',
  'k-okladzinowa': 'komorka-okladzinowa', 'k-kanalik': 'komorka-okladzinowa', 'k-kwas-etapy': 'komorka-okladzinowa', 'k-pobudzenie': 'komorka-okladzinowa', 'k-czynnik-wewnetrzny': 'komorka-okladzinowa',
  'k-dokrewne-ec': 'komorka-dokrewna', 'k-dokrewne-typy': 'komorka-dokrewna', 'k-dokrewne-is': 'komorka-dokrewna', 'k-dokrewne-kmo': 'komorka-dokrewna', 'k-dokrewne-ln': 'komorka-dokrewna'}
# nowe karty: id -> (po której, kraina, miejsce.typ, opis, la, en, polacz)
NOWE = {
 'k-dolki-zoladkowe': ('k-zoladek-nablonek', 'pod-sluzem', 'gruczol', 'Zejście ścianą dołka', 'foveolae gastricae', 'Gastric pits', ['k-zoladek-ciesn', 'k-gruczoly-dna']),
 'k-szyjka-sluzowe': ('k-dolki-zoladkowe', 'pod-sluzem', 'komorka', 'Półka w połowie dołka', 'mucocytus cervicalis', 'Mucous neck cell', ['k-zoladek-nablonek', 'k-zoladek-ciesn']),
 'k-spoczynek-okladzinowej': ('k-kanalik', 'komorka-okladzinowa', 'komorka', 'Pas pęcherzyków pod błoną kanalika', 'cellula parietalis', '~Resting and active parietal cell', ['k-kanalik']),
 'k-wymiennik': ('k-kwas-etapy', 'komorka-okladzinowa', 'komorka', 'Podstawa komórki przy naczyniu włosowatym', '', '~Basolateral anion exchange', ['k-kwas-etapy', 'k-zoladek-nablonek']),
 'k-rakowiak': ('k-dokrewne-ec', 'komorka-dokrewna', 'komorka', 'Obok jądra, nad ziarnistościami', 'carcinoidoma', 'Carcinoid tumour', ['k-dokrewne-ec']),
 'k-dwie-drogi': ('k-dokrewne-typy', 'komorka-dokrewna', 'komorka', 'Kieszeń w tkance łącznej przy naczyniu', '', '~Endocrine and paracrine secretion', ['k-dokrewne-typy']),
}
RODZIC = {'k-dolki-zoladkowe': 'k-zoladek-nablonek', 'k-szyjka-sluzowe': 'k-zoladek-ciesn', 'k-spoczynek-okladzinowej': 'k-kanalik', 'k-wymiennik': 'k-kwas-etapy', 'k-rakowiak': 'k-dokrewne-ec', 'k-dwie-drogi': 'k-dokrewne-typy'}

def wstaw(k, d):
    for p in ('t', 'kr', 'wi', 'punkty', 'str'): k[p] = d[p]
    if d.get('tab'): k['tab'] = d['tab']
    else: k.pop('tab', None)
    k.pop('klin', None)

nowe_po = {}
for i, v in NOWE.items(): nowe_po.setdefault(v[0], []).append(i)
out = []
def dodaj_nowa(i):
    po, kraina, typ, opis, la, en, pol = NOWE[i]
    m = copy.deepcopy(byid[RODZIC[i]]['miejsce']); m['typ'] = typ; m['opis'] = opis
    k = dict(id=i, zr='J', kraina=kraina, kraina_stara=byid[RODZIC[i]]['kraina'], miejsce=m, t='', la=la, en=en)
    wstaw(k, K[i]); k['polacz'] = pol
    out.append(k)
    for j in nowe_po.get(i, []): dodaj_nowa(j)
for o in old:
    i = o['id']
    if i in USUN: continue
    k = copy.deepcopy(o)
    if k['zr'] == 'J':
        wstaw(k, K[i])
        if i in PRZENIES: k['kraina_stara'] = o['kraina']; k['kraina'] = PRZENIES[i]
    if i == 'k-zoladek-miesniowka':
        z = byid['k-odzwiernik-zwieracz']
        k['kraina_stara'] = k['kraina']; k['kraina'] = z['kraina']; k['miejsce'] = copy.deepcopy(z['miejsce'])
    out.append(k)
    for j in nowe_po.get(i, []): dodaj_nowa(j)
assert set(K) == {k['id'] for k in out if k['zr'] == 'J'}, set(K) ^ {k['id'] for k in out if k['zr'] == 'J'}
# polacz: bez usuniętych
ids = {k['id'] for k in out}
POL = {'k-przelyk-gruczoly': ['k-wpust-granica'], 'k-przelyk-polykanie': ['k-przelyk-gruczoly'], 'k-wpust-granica': ['k-gruczoly-wpustowe'], 'k-zoladek-nablonek': ['k-zoladek-ciesn', 'k-szyjka-sluzowe'], 'k-gruczoly-dna': ['k-zoladek-ciesn', 'k-okladzinowa', 'k-glowna', 'k-dokrewne-ec']}
for k in out:
    if k['id'] in POL: k['polacz'] = POL[k['id']]
    if 'polacz' in k:
        k['polacz'] = [p for p in k['polacz'] if not p.startswith('k-zoladek-blaszka') and p not in USUN]
usun = []
for i in USUN:
    usun.append(i)
    for z in byid[i].get('zast', []):
        if z not in usun: usun.append(z)
json.dump(out, open(BAZA + 'tresc2/karty_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(usun, open(BAZA + 'tresc2/usuniete_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('kart', len(out), 'J', sum(k['zr'] == 'J' for k in out), 'usuniete', len(usun))
for k in out:
    if k['zr'] != 'J': continue
    w = k['wi']; n = len([x for x in w.replace('## ', '').split()]); hd = [a.split('\n')[0] for a in w.split('\n\n')]
    body = sum(len(a.split('\n', 1)[1].split()) for a in w.split('\n\n'))
    print('%-28s kr %2d  wi %3d (bez nagł. %3d)  akap %d  pkt %d  zast %d' % (k['id'], len(k['kr'].split()), n, body, len(hd), len(k['punkty']), len(k.get('zast', []))))
