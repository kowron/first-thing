#!/usr/bin/env python3
"""Poprawki pól nacz w pok_dane po przeglądzie (idempotentne; puścić po każdym *_drzewo.py i cache/nacz/popraw.py): python3 pok_src/nacz_pola.py
  DODAJ_ – pnie na drodze od aorty, które mają być podpisane (uwaga 41), i brakujące gałęzie; USUN – pozycje spisu, których na modelu przy tym narządzie nie ma, bo biegną z dala od niego (zdanie w opisie zostaje)."""
import json, os; T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DODAJ_ = {  # (narząd, układ): [(id, przed którym id | None = na koniec)]
    ('p-watroba', 't'): ['pien-trzewny', 't-watrobowa-wspolna'], ('p-w-wneka', 't'): ['pien-trzewny', 't-watrobowa-wspolna'], ('p-pecherzyk-zolciowy', 't'): ['pien-trzewny', 't-watrobowa-wspolna', 't-watrobowa-wlasciwa', 't-watrobowa-wlasciwa--g-prawa'],
    ('p-drogi-zolciowe', 't'): ['pien-trzewny', 't-watrobowa-wspolna'], ('p-sledziona', 't'): ['pien-trzewny'], ('p-trzustka', 't'): ['pien-trzewny', 't-krezkowa-gorna'], ('p-dwunastnica', 't'): ['pien-trzewny', 't-watrobowa-wspolna'], ('p-wyrostek-robaczkowy', 't'): ['t-krezkowa-gorna'], ('p-pecherzyk-zolciowy', 'z'): ['z-wrotna']}
KONIEC = {('p-pecherzyk-zolciowy', 'z')}
USUN = {**{(o, 'z'): ['z-nk--przelykowe'] for o in ('p-przelyk', 'p-przelyk-czesc-piersiowa', 'p-przelyk-czesc-brzuszna', 'p-przelyk-sploty-zylne')}, ('p-jezyk', 'z'): ['z-twarzowa'], ('p-policzki', 'z'): ['z-poprzeczna-twarzy'], ('p-sl-podjezykowa', 'z'): ['z-podbrodkowa'], ('p-wargi', 'z'): ['z-podbrodkowa', 'z-szyjna-przednia'], ('p-warga-dolna', 'z'): ['z-podbrodkowa', 'z-szyjna-przednia'], ('p-dziasla', 'z'): ['z-jezykowa'], ('p-dziaslo-gorne', 'z'): ['z-jezykowa'], ('p-dziaslo-dolne', 'z'): ['z-jezykowa'],
        ('p-zwieracz-odbytu-zewnetrzny', 't'): ['t-kroczowa'], ('p-drogi-zolciowe', 't'): ['t-zoladkowo-dwunastnicza'], ('p-z-przewod-zolciowy', 't'): ['t-watrobowa-wlasciwa', 't-zoladkowo-dwunastnicza'], ('p-z-przewod-watrobowy', 'z'): ['z-wrotna'], ('p-z-przewod-zolciowy', 'z'): ['z-wrotna']}
ile = 0
def w(n):
    global ile; q = n.get('nacz')
    if q:
        for u in 'tz':
            k = (n['id'], u); L = list(q.get(u) or []); M = [x for x in DODAJ_.get(k, []) if x not in L]
            N = L+M if k in KONIEC else M+L; N = [x for x in N if x not in USUN.get(k, [])]
            if DODAJ_.get(k) and k not in KONIEC: N = DODAJ_[k]+[x for x in N if x not in DODAJ_[k]]
            if N and N != L: q[u] = N; ile += 1; print(n['id'], u, L, '→', N)
            elif not N: print('UWAGA', n['id'], u, 'lista byłaby pusta – zostaje', L)
    for c in n.get('c') or []: w(c)
for f in ('usta', 'zeby', 'zoladek', 'grube', 'watroba', 'otrzewna'):
    p = f'{T3}/pok_dane/{f}.json'; t = open(p, encoding='utf8').read(); d = json.loads(t); a = ile
    for n in (d if isinstance(d, list) else d.get('wezly') or d.get('drzewo')): w(n)
    if ile != a:
        ind = 1 if t[:40].count('\n ') else 0; open(p+'.tmp', 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, indent=ind) ); os.replace(p+'.tmp', p)
print('zmienione pola', ile)
