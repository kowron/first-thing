#!/usr/bin/env python3
"""Czytanie podręcznika i porównanie z nim rozdziału notatek. Tekst książki NIE jest w repozytorium – leży w katalogu roboczym (zmienna KSIAZKA).

  python3 ksiazka.py czytaj osr 58 67                       cały tekst stron, z krótkimi wierszami; podpisy rycin oznaczone „Ryc.”
  python3 ksiazka.py szukaj osr "pęczek klinowaty" [od do]  na których stronach stoi dane słowo
  python3 ksiazka.py porownaj rozdzialy/12-rdzen.md [#id]   porównanie z książką według stron podanych w nagłówkach (albo --strony „osr 58–67; obw 3”)

Tomy: osr – ośrodkowy, obw – obwodowy i zmysły, nacz – naczyniowy (zatoki 468–473, szyszynka 56–59, przysadka 59–71), odd – opłucna 156–157.
porownaj wypisuje: nazwy łacińskie książki, których nie ma w rozdziale; łacinę rozdziału, której nie ma na tych stronach; ciągi 9 i więcej
słów takie jak w książce; wymiary, lata, słowa kliniczne; liczby, których nie ma na stronach; objętość. To lista do przejrzenia, a nie wyrok."""
import os, re, sys, difflib, unicodedata
D = os.environ.get('KSIAZKA', '/tmp/claude-0/s/560123589124/scratchpad/nerw/zrodla/tekst')
TOMY = {'III': 'nacz', 'IV': 'osr', 'V': 'obw'}      # tak tomy nazywają się w nagłówkach notatek

def strona(tom, n):
    p = f'{D}/{tom}_s{n:03d}.txt'
    return open(p, encoding='utf-8').read() if os.path.exists(p) else None

def zloz(t):
    """Skleja przeniesienia i wiersze w akapity; nic nie gubi."""
    t = re.sub(r'(\w)[-¬]\n\s*(\w)', r'\1\2', t); out = []
    for a in re.split(r'\n\s*\n', t):
        a = re.sub(r'\s+', ' ', a).strip()
        if a: out.append(a)
    return out

def zakres(s):
    """„osr 58–67, 75; obw 3–4” → [(tom, od, do)]"""
    Z = []
    for cz in s.split(';'):
        m = re.match(r'\s*(osr|obw|nacz|odd)?\s*(.*)', cz); tom = m[1] or (Z[-1][0] if Z else 'osr')
        for a, b in re.findall(r'(\d+)(?:\s*[–-]\s*(\d+))?', m[2]): Z.append((tom, int(a), int(b or a)))
    return Z

norm = lambda s: unicodedata.normalize('NFKD', s.lower().replace('ł', 'l')).encode('ascii', 'ignore').decode()
LAT = re.compile(r'(us|um|ae|a|is|es|ex|ix|or|on|en|i|x|ns|us|al|os|io|as|ar|ps|ur|ut)$')

def lacina_ksiazki(t):
    W = {}
    for m in re.finditer(r'\(([^()]{4,90})\)', t):
        x = re.sub(r'\b(ryc|str|patrz|p|tabl)\b.*', '', m[1]).strip(' ;,.!?')
        if re.search(r'[ąćęłńóśźż0-9]', x.lower()) or len(x) < 5: continue
        s = [q for q in re.findall(r'[A-Za-z]+', x) if q not in ('s', 'et', 'n', 'm', 'a', 'v')]
        if s and sum(bool(LAT.search(q.lower())) for q in s) >= len(s) * .7: W.setdefault(x, 0); W[x] += 1
    return W

PELNE = dict(n='nervus', nn='nervi', a='arteria', aa='arteriae', v='vena', vv='venae', m='musculus', mm='musculi', r='ramus', rr='rami')
SKR = re.compile(r'\b(nn?|aa?|vv?|mm?|rr?)\. ?', re.I)

def podobne(x, zbior, prog=.86):
    x = norm(SKR.sub(lambda m: PELNE[m[1].lower()] + ' ', x))
    if any(x in z for z in zbior): return True
    k = x.split()
    return any(difflib.SequenceMatcher(None, x, ' '.join(w)).ratio() >= prog for z in zbior for s in [z.split()] for w in [s[i:i + len(k)] for i in range(len(s) - len(k) + 1)] if w and w[0][:1] == k[0][:1])

def porownaj(plik, tylko=None, strony=None):
    zr = open(plik, encoding='utf-8').read(); Z = []; czesc = []; biore = tylko is None
    domysl = 'osr' if re.search(r'^@dzial 08', zr, re.M) else 'obw'
    for l in zr.split('\n'):
        m = re.match(r'(#{2,3}) (.*)', l)
        if m and tylko:
            if f'{{#{tylko}}}' in l: biore, poz = True, len(m[1])
            elif biore and len(m[1]) <= poz: biore = False
        if not biore: continue
        czesc.append(l)
        if m:
            for tt, q in re.findall(r'\((?:t\. ([IV]+), )?s\. ([^)]*)\)', l):      # „(s. 59–62)”, „(t. V, s. 369–375; t. IV, s. 86)”
                for cz in re.split(r'; (?=t\.)', (f't. {tt}, ' if tt else '') + f's. {q}'):
                    t2 = re.match(r't\. ([IV]+)', cz); Z += zakres((TOMY[t2[1]] if t2 else domysl) + ' ' + re.sub(r'.*?s\. ', '', cz))
    if strony: Z = zakres(strony)
    Z = [(t, n, n) for t, n in dict.fromkeys((t, n) for t, a, b in Z for n in range(a, b + 1))]
    if not Z: sys.exit('Nie znalazłem stron w nagłówkach – podaj --strony "osr 58–67".')
    K = ' '.join(re.sub(r'\s+', ' ', re.sub(r'(\w)[-¬]\n\s*(\w)', r'\1\2', strona(t, n) or '')) for t, a, b in Z for n in range(a, b + 1))
    t = '\n'.join(czesc); proza = '\n'.join(l for l in czesc if not re.match(r'@|  \w+:', l)); czysty = re.sub(r'[*#|>~_]|\{#[\w-]+\}|\]\([^)]*\)|\[', ' ', proza)
    sl = lambda q: re.findall(r'[a-ząćęłńóśźż0-9]+', q.lower()); nk, nn = len(sl(K)), len(sl(czysty)); ryc = len(re.findall(r'^@rycina \S+ \|', t, re.M))
    print(f'strony: {", ".join(f"{a} {b}" for a, b, c in Z)}\nksiążka {nk} słów (z podpisami i petitem) | rozdział {nn} słów ({100 * nn / max(nk, 1):.0f}%) | rycin {ryc} ({1000 * ryc / max(nn, 1):.2f} na 1000 słów)')
    R = lambda q: SKR.sub(lambda m: PELNE[m[1].lower()] + ' ', q)
    nl = [norm(R(x)) for x in re.findall(r'\*([^*\n]+)\*', re.sub(r'\*\*[^*]+\*\*', ' ', t))] + [norm(czysty)]; kl = [norm(K), norm(R(K))]
    brak = [x for x in lacina_ksiazki(K) if not podobne(x, nl)]
    print(f'\n1. Łacina książki, której nie ma w rozdziale ({len(brak)}) – świadomie pominięta czy zgubiona?'); print('   ' + '; '.join(brak))
    obce = [x for x in dict.fromkeys(re.findall(r'(?<!\*)\*([^*\n]+)\*(?!\*)', proza)) if not all(podobne(q.strip(), kl) for q in re.split(r'[,;]| s\. ', x) if q.strip())]
    print(f'\n2. Łacina rozdziału, której nie ma na tych stronach ({len(obce)}) – skąd?'); print('   ' + '; '.join(obce))
    B = sl(K); N = 9; G = {tuple(B[i:i + N]) for i in range(len(B) - N + 1)}; w = sl(czysty); i = 0; L = []
    while i <= len(w) - N:
        if tuple(w[i:i + N]) in G:
            j = i
            while j <= len(w) - N and tuple(w[j:j + N]) in G: j += 1
            L.append(' '.join(w[i:j + N - 1])); i = j + N - 1
        else: i += 1
    print(f'\n3. Ciągi {N}+ słów jak w książce ({len(L)}) – przerobić, chyba że to samo wyliczenie nazw:'); [print('   •', x[:200]) for x in L]
    print('\n4. Do usunięcia albo uzasadnienia:')
    for n, l in enumerate(czesc, 1):
        for naz, wz in (('wymiar', r'\d\s*(mm|cm|µm|g|kg|ml|mm²)\b|\b(milimetr|centymetr)'), ('rok', r'\b(1[89]|20)\d\d\b'), ('klinika/zmienność', r'(?i)\b(chor(oba|ob|eg|y|zy|ych)\b|porażeni|niedowład|zapaleni|operac|zabieg|nowotw|guz(a|y)? mózgu|u chorego|odmian|zmienno|węzł\w* chłonn|limf)')):
            m = re.search(wz, re.sub(r'\(s\. [^)]*\)', '', l))
            if m and not l.startswith(('@', '  ')): print(f'   {naz}: „{m[0]}” – {l.strip()[:110]}')
    lk = set(re.findall(r'\d+', K)); zle = [x for x in dict.fromkeys(re.findall(r'\b\d+\b', re.sub(r'(?m)^(@.*|  \w+:.*|#.*|\d+\. )', '', proza))) if x not in lk and int(x) > 2]
    print('\n5. Liczby z rozdziału, których nie ma na tych stronach:', ', '.join(zle) or 'brak')

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    if a[0] == 'czytaj':
        for n in range(int(a[2]), int(a[3] if len(a) > 3 else a[2]) + 1):
            t = strona(a[1], n); print(f'\n[{a[1]} {n}]' + ('' if t else ' (brak pliku)')); [print(x) for x in zloz(t or '')]
    elif a[0] == 'szukaj':
        od, do = (int(a[3]), int(a[4])) if len(a) > 4 else (1, 600)
        for n in range(od, do + 1):
            t = strona(a[1], n)
            if not t: continue
            t = ' '.join(zloz(t))
            for m in list(re.finditer(re.escape(norm(a[2])), norm(t)))[:3]: print(f'[{n}] …{t[max(0, m.start() - 70):m.end() + 90]}…')
    elif a[0] == 'porownaj':
        st = a[a.index('--strony') + 1] if '--strony' in a else None; i = next((x[1:] for x in a[2:] if x.startswith('#')), None); porownaj(a[1], i, st)
    else: sys.exit(__doc__)
