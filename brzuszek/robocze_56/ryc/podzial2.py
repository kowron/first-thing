# Seria 2: 40 starych rycin do narysowania od nowa, 8 zleceń -> ryc/zlecenia2/P1.md … P8.md
# P1–P3 to rozdziały już sprawdzone z Bochenkiem i tematy najczęstszych pytań (ruszają pierwsze).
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
Z = {
 'P1': ('Żołądek, jego naczynia i żyła wrotna', ['zoladek-czesci', 'zoladek-sasiedztwo', 'zoladek-tetnice', 'zoladek-zyly', 'zyla-wrotna']),
 'P2': ('Otrzewna, jelito grube, wątroba od dołu', ['otrzewna-strzalkowy', 'otrzewna-polozenie', 'jelito-grube-tetnice', 'odbytnica', 'watroba-dolna']),
 'P3': ('Miednica męska i żeńska, macica, jądro', ['miednica-meska', 'miednica-zenska', 'macica-czesci', 'wiezadlo-szerokie', 'jadro-najadrze']),
 # P4 i P5 = najtrudniejsze zestawy (ruszają od razu); P6–P8 = lżejsze, na znak użytkownika
 'P4': ('Gardło, podniebienie, ślinianki, mięśnie języka', ['gardlo-przekroj', 'gardlo-lykanie', 'gardlo-miesnie', 'podniebienie-miesnie', 'slinianki-polozenie', 'jezyk-miesnie-zewn']),
 'P5': ('Dwunastnica, trzustka, tętnice jelita cienkiego, nerka, osłonki jądra, jajnik', ['dwunastnica', 'trzustka', 'jelito-cienkie-tetnice', 'nerka-oslonki', 'oslonki-jadra', 'jajnik-jajowod']),
 'P6': ('Jama ustna, zęby, język od góry, cieśń gardła', ['jama-ustna-czolowy', 'wzor-uzebienia', 'jezyk-grzbiet', 'jezyk-miesnie-wewn', 'ciesn-gardla']),
 'P7': ('Schematy: przewód pokarmowy, droga żółci, nefron, drogi moczowe', ['przewod-schemat', 'droga-zolci', 'nefron', 'drogi-moczowe-schemat']),
 'P8': ('Prącie, srom, dno miednicy', ['pracie-przekroj', 'srom', 'przepony-miednicy', 'dno-miednicy']),
}
ids = [i for _, L in Z.values() for i in L]
od = [i for i in A if A[i]['decyzja'] == 'od_nowa']
assert len(ids) == len(set(ids)) == 40 and set(ids) == set(od), (len(ids), set(od) ^ set(ids))
os.makedirs(H + '/zlecenia2', exist_ok=True)
for k, (t, L) in Z.items():
    if k in ('P1', 'P2', 'P3') and os.path.exists(H + '/zlecenia2/%s.md' % k): continue    # już w robocie
    o = ['# Zlecenie %s – %s' % (k, t), '', 'Ryciny do narysowania od nowa (%d): %s.' % (len(L), ', '.join(L)), '']
    for i in L:
        a = A[i]; c = GD[i]
        o += ['## %s' % i, '- **Rozdział:** `%s/data/notatka/%s.md`, stoi pod: %s' % (W, c[0], c[1]), '- **Obecny podpis:** ' + c[2],
              '- **Błędy starej wersji (nie powtórz ich):**'] + ['  - ' + b for b in a['bledy']] + ['- **Ocena starej:** ' + a['wyglad'], '', '**Specyfikacja nowej:** ' + a['co_zrobic'], '']
    open(H + '/zlecenia2/%s.md' % k, 'w', encoding='utf-8').write('\n'.join(o))
    print(k, t, '|', ', '.join(L), '| rozdziały:', ', '.join(sorted({GD[i][0] for i in L})))
