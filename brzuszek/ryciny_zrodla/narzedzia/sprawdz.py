# Kontrola formatu jednej paczki: python3 tools/sprawdz.py C11
# Buduje próbną stronę (Twoja paczka w nowej wersji, reszta w starej), wypisuje błędy formatu, brakujące angielskie nazwy,
# zmienione nagłówki, ryciny, żarty i metryczki pytań. Nie zmienia żadnych plików roboczych.
import re, os, sys, json, shutil, subprocess, difflib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from paczki import P, N
W = os.path.dirname(HERE)
k = sys.argv[1] if len(sys.argv) > 1 else ''
if k not in P: sys.exit('podaj paczkę: ' + ' '.join(P))
p = P[k]
rd = lambda f: open(f, encoding='utf-8').read()
bad = []; info = []
def blk(s): return {re.match(r'=== (\S+)', b).group(1): b for b in re.split(r'^(?==== )', s, flags=re.M) if b.startswith('=== ')}
T = '/tmp/claude-0/s/560123589124/scratchpad/work/brz/chk_%s' % k
shutil.rmtree(T, ignore_errors=True); os.makedirs(T + '/data/notatka')
for f in ('lacina.json', 'en_terms.json'): shutil.copyfile(W + '/data/' + f, T + '/data/' + f)
os.symlink(W + '/data/notatka/fig', T + '/data/notatka/fig')
for f in os.listdir(W + '/przed/data/notatka'):
    if f.endswith('.md'):
        src = W + ('/data/notatka/' if f[:-3] in p['rozdzialy'] else '/przed/data/notatka/') + f
        shutil.copyfile(src, T + '/data/notatka/' + f)
order = json.load(open(W + '/odp/_kolejnosc.json')); D = {}
for q in P: D.update(blk(rd(W + ('/odp/' if q == k else '/przed/odp/') + q + '.md')))
now = blk(rd(W + '/odp/%s.md' % k)); old = blk(rd(W + '/przed/odp/%s.md' % k))
new_ids = [x[0] for x in N.get(k, [])]
for q in old:
    if q not in now: bad.append('brak pytania z bazy: ' + q); D[q] = old[q]
for q in now:
    if q not in old and q not in new_ids: bad.append('pytanie spoza planu: %s (dozwolone nowe: %s)' % (q, new_ids))
meta = lambda b: {m.group(1): m.group(2).strip() for m in re.finditer(r'^(t|cat|pri|grp): ?(.*)$', b, re.M)}
for q in old:
    if q in now and meta(old[q]) != meta(now[q]): bad.append('zmieniona metryczka (t/cat/pri/grp) pytania %s' % q)
for nid, tyt, cat, ana, po in N.get(k, []):
    if nid not in now: info.append('nowe pytanie jeszcze nienapisane: ' + nid); continue
    m = meta(now[nid])
    if m.get('cat') != cat or m.get('pri') != '0' or not m.get('grp', '').startswith('Analogiczne do: '): bad.append('%s: metryczka ma być cat: %s, pri: 0, grp: Analogiczne do: …' % (nid, cat))
# żarty (życzenie użytkownika – muszą zostać co do słowa)
for z in json.load(open('/home/user/first-thing/brzuszek/wiaderko/zarty.json', encoding='utf-8')):
    if z['q'] in old and z['line'].strip() not in (now.get(z['q']) or ''): bad.append('zniknął albo zmienił się żart w pytaniu %s: „%s…”' % (z['q'], z['line'].strip()[:50]))
allq = [q for q in order] + [q for q in new_ids if q in now]
open(T + '/data/bazum_src.md', 'w', encoding='utf-8').write(rd(W + '/odp/_head.md') + '\n' + '\n'.join(D[q] for q in allq))
r = subprocess.run([sys.executable, '-I', HERE + '/build_site.py', '--data', T + '/data', '--out', T + '/site'], capture_output=True, text=True)
if r.returncode: bad.append('BŁĄD FORMATU: ' + (r.stderr.strip() or r.stdout.strip()[-400:]))
else:
    O = r.stdout.split('\n'); on = False; miss = []
    for l in O:
        m = re.match(r'^  (\S+): (.*)$', l)
        if l.startswith('Latin terms in Bazum'): on = True; continue
        if on and m and m.group(1) in now: miss.append('%s: %s' % (m.group(1), m.group(2)))
        if on and not l.startswith('  '): on = False
        m = re.match(r'^  \[(.*?)\] (\d+): (.*)$', l)
        if m and any(c in m.group(1) for c in p['rozdzialy']): miss.append('%s: %s' % (m.group(1), m.group(3)))
        if l.startswith('WARNINGS'): info.append(l)
        if any(('notatka/%s.md' % c) in l for c in p['rozdzialy']) or any(l.strip().startswith(q + ':') and 'no ' in l for q in now): info.append('ostrzeżenie: ' + l.strip())
    if miss: info.append('łacina bez angielskiego (NIE uzupełniaj – zrobi to osobny agent):\n    ' + '\n    '.join(miss))
H = lambda s: [(m.group(1), re.sub(r'\s*\(s\.[^)]*\)\s*$', '', m.group(2)).strip()) for m in re.finditer(r'^(#{1,4}) (.*)$', s, re.M)]
for c in p['rozdzialy']:
    a, b = rd(W + '/przed/data/notatka/%s.md' % c), rd(W + '/data/notatka/%s.md' % c)
    ha, hb = H(a), H(b)
    for x in ha:
        if x not in hb: info.append('[%s] nagłówek zmieniony albo usunięty: %s %s' % (c, x[0], x[1]))
    for x in hb:
        if x not in ha: info.append('[%s] nagłówek nowy: %s %s' % (c, x[0], x[1]))
    fa, fb = re.findall(r'^@fig (\S+)', a, re.M), re.findall(r'^@fig (\S+)', b, re.M)
    if [f for f in fa if f not in fb]: bad.append('[%s] zniknęła linia @fig: %s' % (c, [f for f in fa if f not in fb]))
    la, lb = [l for l in a.split('\n') if l.strip()], [l for l in b.split('\n') if l.strip()]
    ch = sum(1 for l in lb if l not in set(la)); info.append('[%s] linii zmienionych/nowych: %d z %d; słów: %d → %d' % (c, ch, len(lb), len(a.split()), len(b.split())))
info.append('odpowiedzi: słów %d → %d; pytań %d → %d' % (sum(len(x.split()) for x in old.values()), sum(len(x.split()) for x in now.values()), len(old), len(now)))
for x in now.values():
    for l in x.split('\n'):
        if re.search(r'mój skan|moim skanie|w dopisku|wpisz swoje', l): info.append('zwrot do usunięcia („mój skan”, „w dopisku”): ' + l.strip()[:110])
print('PACZKA', k, '–', p['tytul'])
print('\n'.join('  · ' + i for i in info))
print('BŁĘDY (%d):' % len(bad) if bad else 'FORMAT OK'); print('\n'.join('  ! ' + b for b in bad))
shutil.rmtree(T, ignore_errors=True)
sys.exit(1 if bad else 0)
