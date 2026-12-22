# Reszta serii 2 na 8 agentów (22.12, prośba użytkownika: więcej agentów do rycin) -> ryc/zlecenia2/K1.md … K8.md
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(H)
P = json.load(open(H + '/plan_surowy.json', encoding='utf-8'))
A = {a['id']: a for g in P for a in P[g]['audyt']}
GD = {}
for f in sorted(os.listdir(W + '/data/notatka')):
    if f.endswith('.md'):
        h2 = h3 = ''
        for l in open(W + '/data/notatka/' + f, encoding='utf-8'):
            if l.startswith('## '): h2, h3 = l[3:].strip(), ''
            elif l.startswith('### '): h3 = l[4:].strip()
            m = re.match(r'@fig (\S+) \| (.*)', l)
            if m: GD[m.group(1)] = (f[:-3], h2 + (' > ' + h3 if h3 else ''), m.group(2).strip())
SPR = {'zoladek', 'przelyk', 'gardlo', 'podniebienie', 'jelito-grube', 'watroba', 'drogi-zolciowe', 'otrzewna', 'drogi-moczowe', 'narzady-meskie', 'macica-pochwa'}
K = {
 'K1': ('Gardło w przekroju, połykanie, mięśnie zewnętrzne języka', ['gardlo-przekroj', 'gardlo-lykanie', 'jezyk-miesnie-zewn'], [],
        'Poprzednik zdążył zrobić wspólne kształty: `ryc/src/_P4_wspolne.py` i próbę głowy `ryc/src/_t_glowa.py`; jego dziennik: `przekazanie/P4.md`. Przekrój pośrodkowy głowy zrób raz porządnie i użyj we wszystkich trzech rycinach.'),
 'K2': ('Mięśnie gardła od tyłu, mięśnie podniebienia, ślinianki', ['gardlo-miesnie', 'podniebienie-miesnie', 'slinianki-polozenie'], [],
        'Wspólne kształty zaczęte przez poprzednika: `ryc/src/_P4_wspolne.py` (używa ich też K1 – nie zmieniaj, skopiuj do siebie to, co potrzebne); jego dziennik: `przekazanie/P4.md`.'),
 'K3': ('Dwunastnica, trzustka, tętnice jelita cienkiego', ['dwunastnica', 'trzustka', 'jelito-cienkie-tetnice'], [],
        'Poprzednik zaczął: `ryc/src/_P5_wspolne.py` (wspólne kształty) i `ryc/src/dwunastnica.py`; jego dziennik: `przekazanie/P5.md`. Dwunastnica i głowa trzustki mają we wszystkich trzech rycinach ten sam kształt i to samo położenie.'),
 'K4': ('Osłonki nerki, osłonki jądra, jajnik i jajowód', ['nerka-oslonki', 'oslonki-jadra', 'jajnik-jajowod'], [],
        'Przydatne pomocniki: `ryc/src/_P3_wspolne.py` (tłuszcz, mięśnie, pęczki, miednica) i gotowe ryciny `jadro-najadrze`, `wiezadlo-szerokie`, `macica-czesci` – wspólne narządy mają wyglądać tak samo.'),
 'K5': ('Jama ustna w przekroju czołowym, cieśń gardła, mięśnie wewnętrzne języka', ['jama-ustna-czolowy', 'ciesn-gardla', 'jezyk-miesnie-wewn'], [], ''),
 'K6': ('Wzór uzębienia, język od góry, droga żółci', ['wzor-uzebienia', 'jezyk-grzbiet', 'droga-zolci'], [],
        'Do drogi żółci: wątroba, pęcherzyk i dwunastnica w tym samym wyglądzie co na gotowych rycinach `watroba-dolna` (`ryc/src/_P2_watroba.py`) i `zyla-wrotna` (`ryc/src/_P1_wspolne.py`).'),
 'K7': ('Drogi moczowe, prącie, srom + cztery drobne poprawki', ['drogi-moczowe-schemat', 'pracie-przekroj', 'srom'], ['przelyk-zwezenia', 'czcze-krete', 'katnica-zastawka', 'drogi-zolciowe'], ''),
 'K8': ('Przepony miednicy, dno miednicy + cztery drobne poprawki', ['przepony-miednicy', 'dno-miednicy'], ['sciana-warstwy', 'zab-budowa', 'zrazik-krazenie', 'nerka-przekroj'],
        'Przydatne pomocniki: `ryc/src/_P3_wspolne.py` (mięśnie, pęczki, miednica).'),
}
done = ['zoladek-czesci', 'zoladek-sasiedztwo', 'zoladek-tetnice', 'zoladek-zyly', 'zyla-wrotna', 'otrzewna-strzalkowy', 'otrzewna-polozenie', 'jelito-grube-tetnice', 'odbytnica', 'watroba-dolna',
        'miednica-meska', 'miednica-zenska', 'macica-czesci', 'wiezadlo-szerokie', 'jadro-najadrze', 'nefron', 'przewod-schemat']
new = [i for v in K.values() for i in v[1]]; fix = [i for v in K.values() for i in v[2]]
assert sorted(new + done) == sorted(i for i in A if A[i]['decyzja'] == 'od_nowa') and len(new) == 23
assert sorted(fix) == sorted(i for i in A if A[i]['decyzja'] == 'poprawka')
for k, (t, L, F, u) in K.items():
    o = ['# Zlecenie %s – %s' % (k, t), '', 'Ryciny do narysowania od nowa (%d): %s.' % (len(L), ', '.join(L))]
    if F: o += ['Drobne poprawki istniejących rycin (%d): %s.' % (len(F), ', '.join(F))]
    if u: o += ['', '**Na start:** ' + u]
    ns = sorted({GD[i][0] for i in L + F} - SPR)
    if ns: o += ['', '**Uwaga:** rozdziały %s nie były jeszcze sprawdzane z książką. Każdy fakt z notatki, który rysujesz, potwierdź w tekście Bochenka; gdy się różnią, rysuj według książki i wypisz to w raporcie (`uwagi_do_notatki`).' % ', '.join('`%s`' % x for x in ns)]
    o += ['']
    for i in L:
        a = A[i]; c = GD[i]
        o += ['## %s' % i, '- **Rozdział:** `%s/data/notatka/%s.md`, stoi pod: %s' % (W, c[0], c[1]), '- **Obecny podpis:** ' + c[2],
              '- **Błędy starej wersji (nie powtórz ich):**'] + ['  - ' + b for b in a['bledy']] + ['- **Ocena starej:** ' + a['wyglad'], '', '**Specyfikacja nowej:** ' + a['co_zrobic'], '']
    if F:
        o += ['# Część druga: drobne poprawki dobrych rycin', '', 'Te ryciny zostają – popraw tylko to, co wypisano (skrypty starych rycin, jeśli są: `%s/ryc/stare_src/`; można też poprawić sam plik SVG w `%s/data/notatka/fig/`). Rysunku nie przerabiaj, wyglądu nie psuj.' % (W, W), '']
        for i in F:
            a = A[i]; c = GD[i]
            o += ['## %s (poprawka)' % i, '- **Rozdział:** `%s/data/notatka/%s.md`, stoi pod: %s' % (W, c[0], c[1]), '- **Obecny podpis:** ' + c[2], '- **Usterki:**'] + ['  - ' + b for b in a['bledy']] + ['', '**Co zrobić:** ' + a['co_zrobic'], '']
    open(H + '/zlecenia2/%s.md' % k, 'w', encoding='utf-8').write('\n'.join(o)); print(k, t, '|', len('\n'.join(o)), 'zn.')
