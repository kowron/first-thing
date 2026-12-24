# ciągi 6 słów wspólne z Junqueirą (s. 314-372): python3 -I ngram.py [pokaż]
import json, re, os
H = os.path.dirname(os.path.abspath(__file__)); T = os.path.join(H, '..', '..', 'tresc2')
ks = open(os.path.join(H, '..', '..', '..', '..', 'zrodla_dod', 'junqueira.txt'), encoding='utf-8', errors='replace').read().split('\f')
def slowa(s): return re.findall(r'[0-9a-ząćęłńóśźż]+', re.sub(r'-\s*\n\s*', '', s.lower()))
def norm_str(s): return slowa(s)
ksiazka = slowa('\n'.join(ks[314 + 10:372 + 11]))
gr = {tuple(ksiazka[i:i + 6]) for i in range(len(ksiazka) - 5)}
def teksty(o):
    if isinstance(o, str): yield o
    elif isinstance(o, list):
        for x in o: yield from teksty(x)
ile = 0
for n in ('karty_G', 'karty_H', 'pytania_GH'):
    for c in json.load(open(os.path.join(T, n + '.json'), encoding='utf-8')):
        if c.get('zr') == 'B': continue
        for pole in ('t', 'kr', 'wi', 'punkty', 'tab', 'p', 'odp', 'dlaczego', 'ef'):
            for t in teksty(c.get(pole, [])):
                for zd in re.split(r'(?<=[.!?])\s+|\n', t):
                    w = slowa(zd)
                    for i in range(len(w) - 5):
                        if tuple(w[i:i + 6]) in gr:
                            ile += 1; print(n, c['id'], pole, '|', ' '.join(w[i:i + 6])); break
print('ciągów 6 słów (zdań z trafieniem):', ile)
