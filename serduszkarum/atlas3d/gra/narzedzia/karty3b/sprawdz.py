# -*- coding: utf-8 -*-
# Sprawdzian KARTY3-B
import json, re, collections
exec(open('/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/narzedzia/karty3b/ngram.py', encoding='utf-8').read())
T = S + 't3d/gra/tresc2/'
karty = json.load(open(T+'karty_B.json')); F = json.load(open(T+'fakty_B.json')); Q = json.load(open(T+'pytania_B.json'))
usun = json.load(open(T+'usuniete_B.json')); old = json.load(open(S+'t3d/gra/narzedzia/karty3b/karty_B_oryg.json'))
J = [k for k in karty if k['zr']=='J']; ids = {k['id'] for k in karty}
ma = lambda t: len([x for x in t.split() if re.search(r'\w', x)])
bledy = []
def bl(*a): bledy.append(' '.join(str(x) for x in a))
# 1 fakty z kartą
for f in F:
    if f['karta'] not in ('pominięte','inna część') and f['karta'] not in ids: bl('fakt bez karty', f['id'], f['karta'])
# 2 pominięte: procent wg narządu
nar = lambda f: None
start = next(i for i,f in enumerate(F) if f['fakt'].startswith('Przełyk to mięśniowa'))
zo = next(i for i,f in enumerate(F) if f['fakt'].startswith('Żołądek to bardzo poszerzona'))
def organ(f):
    if f['karta']=='inna część': return None
    t = f['gdzie'] + ' ' + f['fakt']
    st = int(f['str'])
    if f['karta'].startswith('k-przelyk'): return 'przełyk'
    if f['karta']=='pominięte':
        if st<=325 or 'przełyk' in f['fakt'].lower()[:60] or '15-12' in f['gdzie'] or '15-13' in f['gdzie'] or f['fakt'].startswith('Połykanie') or f['fakt'].startswith('Światło przełyku') or f['fakt'].startswith('Blaszka właściwa przełyku') or f['fakt'].startswith('Na przekroju poprzecznym błona') or f['fakt'].startswith('Błaszka mięśniowa błony śluzowej przełyku') or f['fakt'].startswith('Blaszka mięśniowa błony śluzowej przełyku'):
            if not f['fakt'].startswith('W połączeniu') : return 'przełyk'
        return 'żołądek'
    return 'żołądek'
c = collections.defaultdict(lambda: collections.Counter())
for f in F:
    o = organ(f)
    if not o: continue
    c[o]['razem'] += 1
    if f['karta']=='pominięte':
        c[o]['pom'] += 1; c[o]['pom_'+('niskie' if f['poziom'] in ('P0','P1','P2') else 'wysokie')] += 1
    elif f['poziom'] in ('P0','P1','P2'): bl('fakt P0-P2 przypisany do karty', f['id'])
for o,v in c.items():
    p = 100*v['pom']/v['razem']; print(o, dict(v), 'pominięte %.1f%%' % p)
    if not 20<=p<=30: bl('procent poza 20-30', o, p)
# 3 strony, 'spoza', klin, długości
for k in J:
    pages = []
    for a,b in re.findall(r'(\d+)(?:–(\d+))?', k['str']):
        pages += [int(a)] + ([int(b)] if b else [])
    if not all(314<=p<=372 for p in pages): bl('strona', k['id'], k['str'])
    if 'spoza' in json.dumps(k, ensure_ascii=False).lower(): bl('spoza', k['id'])
    if 'klin' in k: bl('klin', k['id'])
    if not 25<=ma(k['kr'])<=45: bl('kr', k['id'], ma(k['kr']))
    ak = k['wi'].split('\n\n')
    if not 2<=len(ak)<=5 or not all(a.startswith('## ') and '\n' in a for a in ak): bl('akapity', k['id'])
    if not 160<=sum(ma(a.split('\n',1)[1]) for a in ak)<=380: bl('wi', k['id'])
    if not 3<=len(k['punkty'])<=6: bl('punkty', k['id'])
    for p in k.get('polacz',[]):
        if p not in ids: bl('polacz do nieistniejącej', k['id'], p)
# 4 zast
przed = set()
for k in old: przed |= {k['id']} | set(k.get('zast',[]))
po = set(usun)
for k in karty:
    if k['id'] in {o['id'] for o in old}: po |= {k['id']} | set(k.get('zast',[]))
if przed - po: bl('brak w zast/usuniete', przed-po)
if set(usun) & ids: bl('usunięte nadal w kartach', set(usun)&ids)
for k in old:
    if k['id'] in ids and k.get('zast') != next(x for x in karty if x['id']==k['id']).get('zast'): bl('zmieniony zast', k['id'])
    if k['zr']=='B' and k != next(x for x in karty if x['id']==k['id']): bl('zmieniona karta Bochenka', k['id'])
# 5 pytania
per = collections.Counter(q['karta'] for q in Q); kol = collections.Counter(q['karta'] for q in Q if q['typ']=='kolokwium')
for k in J:
    if not 3<=per[k['id']]<=4: bl('liczba pytań', k['id'], per[k['id']])
    if not kol[k['id']]: bl('brak kolokwium', k['id'])
if len({q['id'] for q in Q}) != len(Q): bl('powtórzone id pytań')
poz = collections.defaultdict(collections.Counter); ocen_true = collections.Counter()
for q in Q:
    n = len(q['odp']); t = q['typ']; ok = q['ok']
    if len(q['dlaczego']) != n: bl('dlaczego', q['id'])
    if t=='ocen':
        if n!=4 or len(ok)!=4 or not all(isinstance(x,bool) for x in ok): bl('ok ocen', q['id'])
        ocen_true[sum(ok)] += 1
    elif t=='kolokwium':
        if n!=4 or len(q['ef'])!=2 or ok not in range(6): bl('ok kol', q['id'])
        poz[t][ok] += 1
        praw = [i for i,d in enumerate(q['dlaczego']) if d.startswith('Prawda')]
        if ok < 4 and praw != [ok]: bl('kol: prawdziwe', q['id'], praw, ok)
        if ok == 5 and praw: bl('kol: F a jest prawdziwa', q['id'], praw)
        if ok == 4:
            e = q['ef'][0]
            lit = sorted('ABCD'[i] for i in praw)
            if e == 'wszystkie są poprawne': ok_e = len(praw) == 4
            else: ok_e = e.startswith('%s i %s' % tuple(lit)) if len(lit) == 2 else False
            if not ok_e: bl('kol: E niezgodne', q['id'], e, lit)
        if ok == 5 and q['ef'][1] != 'wszystkie są niepoprawne': bl('kol: F niezgodne', q['id'], q['ef'])
    elif t=='roznica':
        if not 4<=n<=6 or len(ok)!=n or not all(x in (0,1,2) for x in ok) or len(q['z'])!=2: bl('ok roznica', q['id'])
    elif t in ('wyjatek','liczba'):
        if n!=4 or ok not in range(4): bl('ok', q['id'])
        poz[t][ok] += 1
    elif t=='kolejnosc':
        if ok != list(range(n)) or n<3: bl('ok kolejnosc', q['id'])
    if not 1<=q['trud']<=3: bl('trud', q['id'])
    teksty_q = [q['p']] + q['odp'] + q['dlaczego'] + q.get('ef',[])
    for x in teksty_q:
        for zd in re.split(r'(?<=[.!?])\s+', x):
            if ma(zd)>16: bl('zdanie >16', q['id'], ma(zd), zd)
        if check(x): bl('ciąg 6 słów', q['id'], check(x))
    if 'spoza' in json.dumps(q, ensure_ascii=False).lower(): bl('spoza', q['id'])
    for fx in q['fakty']:
        f = next((z for z in F if z['id']==fx), None)
        if f is None: bl('zły fakt', q['id'], fx)
for k in J:
    for w,tx in teksty(k):
        if check(tx): bl('ciąg 6 słów', k['id'], w, check(tx))
# 6 fakty wagi 1
spr = set(x for q in Q for x in q['fakty'])
w1 = [f for f in F if f['waga']==1 and f['karta'] in ids]
braki = [f['id']+' '+f['karta']+' '+f['fakt'][:60] for f in w1 if f['id'] not in spr]
for b in braki: bl('waga 1 bez pytania', b)
# pytanie odnosi się do faktów swojej karty?
for q in Q:
    obce = [x for x in q['fakty'] if next(z for z in F if z['id']==x)['karta'] != q['karta']]
    if obce and len(obce)==len(q['fakty']): bl('pytanie tylko z obcych faktów', q['id'], obce)
    elif obce: print('  uwaga, fakty spoza karty', q['id'], [(x, next(z for z in F if z['id']==x)['karta']) for x in obce])
print('karty J', len(J), 'Bochenek', len(karty)-len(J), '| pytania', len(Q), dict(collections.Counter(q['typ'] for q in Q)))
print('pozycje', {k: dict(v) for k,v in poz.items()}, '| E/F w kolokwium', poz['kolokwium'][4]+poz['kolokwium'][5], 'z', sum(poz['kolokwium'].values()))
print('ocen: ile prawdziwych', dict(ocen_true))
print('fakty', len(F), 'wg wagi', dict(collections.Counter(f['waga'] for f in F)), 'poziomy', dict(collections.Counter(f['poziom'] for f in F)))
print('fakty w kartach', sum(f['karta'] in ids for f in F), 'pominięte', sum(f['karta']=='pominięte' for f in F), 'inna część', sum(f['karta']=='inna część' for f in F), '| waga1 w kartach', len(w1))
w = [sum(ma(a.split('\n',1)[1]) for a in k['wi'].split('\n\n')) for k in J]
print('wi słów min/śr/max', min(w), sum(w)//len(w), max(w), '| usunięte id', len(usun))
print('BŁĘDY', len(bledy))
for b in bledy: print(' -', b)
