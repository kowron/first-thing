# wykonywane z buduj.py (ma w zasięgu: C, J, fakty, pisz, slowa, H, T)
import random, re, collections
exec(open(os.path.join(H, 'pyt.py'), encoding='utf-8').read(), pns := {})
rnd = random.Random(16); LIT = 'ABCD'
def para(ix):
    ix = sorted(ix); return f'{LIT[ix[0]]} i {LIT[ix[1]]} są poprawne'
def zbior(etyk):
    if etyk.startswith('wszystkie są niepoprawne'): return set()
    if etyk.startswith('wszystkie są poprawne'): return {0, 1, 2, 3}
    a, b = re.match(r'([A-D]) i ([A-D]) są poprawne', etyk).groups(); return {LIT.index(a), LIT.index(b)}
def pref(v, why): return ('Prawda: ' if v else 'Fałsz: ') + why
Q = []; nr = collections.Counter(); blq = []; cel = 0
for q in pns['P']:
    c = C[q['k']]; kid = c['id']; nr[q['k']] += 1
    o = {'id': f"p-{kid[2:]}-{nr[q['k']]}", 'karta': kid, 'typ': q['typ'], 'p': q['p']}
    s = q['s']; t = q['typ']
    if t == 'kolokwium':
        prawdy = [i for i, x in enumerate(s) if x[1]]
        if len(prawdy) == 1:
            gdzie = cel % 4; cel += 1
            reszta = [x for x in s if not x[1]]; rnd.shuffle(reszta)
            s2 = reszta[:]; s2.insert(gdzie, s[prawdy[0]])
            inne = [p for p in ([0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3])]
            ef = [para(rnd.choice(inne)), 'wszystkie są niepoprawne']; ok = gdzie
        else:
            s2 = s[:]; rnd.shuffle(s2); pr = {i for i, x in enumerate(s2) if x[1]}
            if len(pr) == 0: ef = [para(rnd.choice([[0, 1], [1, 2], [2, 3], [0, 3]])), 'wszystkie są niepoprawne']; ok = 5
            elif len(pr) == 4: ef = ['wszystkie są poprawne', 'wszystkie są niepoprawne']; ok = 4
            elif len(pr) == 2:
                dobra = para(pr); zla = para(set(range(4)) - pr) if rnd.random() < .5 else 'wszystkie są niepoprawne'
                if rnd.random() < .5: ef = [dobra, zla]; ok = 4
                else: ef = [zla if zla != 'wszystkie są niepoprawne' else para(set(range(4)) - pr), dobra]; ok = 5
            else: blq.append((o['id'], 'trzy prawdziwe')); ef = list(q['ef']); ok = 0
        o['odp'] = [x[0] for x in s2]; o['ef'] = ef; o['ok'] = ok
        dl = [pref(x[1], x[2]) for x in s2]
        pr = {i for i, x in enumerate(s2) if x[1]}
        for j, e in enumerate(ef):
            z = zbior(e); tak = ok == 4 + j
            if tak != (z == pr): blq.append((o['id'], 'E/F niespójne', e, pr))
            if tak: dl.append('Prawda: ' + ('żadne z czterech zdań nie jest prawdziwe.' if not z else 'wszystkie cztery zdania są prawdziwe.' if len(z) == 4 else f'poprawne są właśnie zdania {" i ".join(LIT[i] for i in sorted(z))}.'))
            else: dl.append('Fałsz: ' + ('poprawne jest tylko zdanie ' + LIT[ok] + '.' if ok < 4 else f'poprawna jest odpowiedź {"EF"[ok - 4]}.'))
        o['dlaczego'] = dl
    elif t == 'ocen':
        s2 = s[:]; rnd.shuffle(s2)
        o['odp'] = [x[0] for x in s2]; o['ok'] = [x[1] for x in s2]; o['dlaczego'] = [pref(x[1], x[2]) for x in s2]
    elif t == 'roznica':
        s2 = s[:]; rnd.shuffle(s2)
        o['z'] = q['z']; o['odp'] = [x[0] for x in s2]; o['ok'] = [x[1] for x in s2]; o['dlaczego'] = [x[2][0].upper() + x[2][1:] for x in s2]
    elif t == 'wyjatek':
        gdzie = (nr_w := sum(1 for x in Q if x['typ'] == 'wyjatek')) % 4
        zly = s[q['ok']]; reszta = [x for i, x in enumerate(s) if i != q['ok']]; rnd.shuffle(reszta); reszta.insert(gdzie, zly)
        o['odp'] = [x[0] for x in reszta]; o['ok'] = gdzie; o['dlaczego'] = [x[1] for x in reszta]
    elif t == 'liczba':
        o['odp'] = [x[0] for x in s]; o['ok'] = q['ok']; o['dlaczego'] = [x[1] for x in s]
    elif t == 'kolejnosc':
        o['odp'] = list(s); o['ok'] = list(range(len(s))); o['dlaczego'] = [q['why']]
    o['str'] = q['str'] or c['str']; o['trud'] = q['trud']; o['fakty'] = [f'GH-{n:03d}' for n in q['f']]
    Q.append(o)
pisz('pytania_GH.json', Q)

ids = {e['id']: e for e in fakty}
for o in Q:
    for x in [o['p']] + o['odp']:
        if slowa(x) > 16: blq.append((o['id'], 'ponad 16 słów', x))
    n = len(o['odp']); d = o['dlaczego']
    if o['typ'] != 'kolejnosc' and len(d) != n + len(o.get('ef', [])): blq.append((o['id'], 'dlaczego', len(d)))
    if o['typ'] in ('ocen', 'roznica', 'kolejnosc') and len(o['ok']) != n: blq.append((o['id'], 'ok'))
    if o['typ'] in ('wyjatek', 'liczba') and not (n == 4 and 0 <= o['ok'] < 4): blq.append((o['id'], 'ok 4'))
    if o['typ'] == 'ocen' and n != 4: blq.append((o['id'], 'ocen ma nie 4'))
    if o['typ'] == 'roznica' and (not 4 <= n <= 6 or any(len(z) > 25 for z in o['z'])): blq.append((o['id'], 'roznica', n, o['z']))
    for f in o['fakty']:
        if f not in ids: blq.append((o['id'], 'brak faktu', f))
na = collections.Counter(o['karta'] for o in Q)
for c in J:
    if not 3 <= na[c['id']] <= 4: blq.append((c['id'], 'pytań', na[c['id']]))
    if not any(o['karta'] == c['id'] and o['typ'] == 'kolokwium' for o in Q): blq.append((c['id'], 'bez kolokwium'))
spr = {f for o in Q for f in o['fakty']}
nieob = [e['id'] + ' ' + e['fakt'][:60] for e in fakty if e['waga'] == 1 and e['karta'].startswith('k-') and e['id'] not in spr]
kol = [o for o in Q if o['typ'] == 'kolokwium']
print('pytań', len(Q), dict(collections.Counter(o['typ'] for o in Q)))
print('kolokwium: dobra odpowiedź', dict(sorted(collections.Counter('ABCDEF'[o['ok']] for o in kol).items())), f"E/F {sum(o['ok'] > 3 for o in kol)} z {len(kol)}")
print('wyjątek/liczba: miejsca', {t: dict(sorted(collections.Counter(o['ok'] for o in Q if o['typ'] == t).items())) for t in ('wyjatek', 'liczba')})
print('oceń: ile prawdziwych', dict(sorted(collections.Counter(sum(o['ok']) for o in Q if o['typ'] == 'ocen').items())))
print('trud', dict(sorted(collections.Counter(o['trud'] for o in Q).items())), '| zdania oceń T/F', sum(sum(o['ok']) for o in Q if o['typ'] == 'ocen'), '/', sum(4 - sum(o['ok']) for o in Q if o['typ'] == 'ocen'))
print('fakty wagi 1 bez pytania:', len(nieob)); [print('  ', x) for x in nieob]
print('BŁĘDY PYTAŃ:', len(blq)); [print('  ', b) for b in blq[:40]]
