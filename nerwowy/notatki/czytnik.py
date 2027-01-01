"""Czytanie źródeł notatek (FORMAT.md) i danych, do których się odwołują: baza pytań, okolice i schematy atlasu. Używają go zbuduj.py i sprawdz.py."""
import functools, html, json, re, subprocess, unicodedata
from pathlib import Path

TU = Path(__file__).resolve().parent; NERWOWY = TU.parent; ATLAS = NERWOWY/'atlas'; ROZDZIALY = TU/'rozdzialy'; RYCINY = TU/'ryciny'
CEL_RYCIN = 1.44                                            # rycin na 1000 słów: Brzuszek 1,15 i jeszcze o 25% więcej
POLA = {'plansza': {'okolica', 'widok', 'warstwa', 'nazwy', 'wyroznij', 'kadr', 'suwak', 'rozsun', 'kroki', 'kryte', 'napisy'}, 'schemat': {'schemat', 'wyroznij'}, 'obraz': {'noc'}}
NAZWISKA = re.compile(r'\b(boche[nń]\w*|reicher\w*|netter\w*|sobott\w*|krechowieck\w*|bajer\w*)\b', re.I)
LATA = re.compile(r'(?<![\d–-])(1[5-9]\d\d|20\d\d)(?![\d])|\b2\d/2\d\b')
ID = re.compile(r'^[a-z0-9]+(-[a-z0-9]+)*$')


def prosto(t): return ''.join(c for c in unicodedata.normalize('NFD', t.replace('ł', 'l').replace('Ł', 'L')) if not unicodedata.combining(c)).lower()
def slug(t): return re.sub(r'[^a-z0-9]+', '-', prosto(re.sub(r'<[^>]+>', '', t))).strip('-')[:60].strip('-')
def slowa(t): return len(re.findall(r'\w+', re.sub(r'<[^>]+>', ' ', t)))
def goly(h): return html.unescape(re.sub(r'<[^>]+>', '', h))


# ——— dane atlasu i bazy ———
@functools.lru_cache(None)
def baza():
    return {f"{d['kod']}-{p['numer']}": p for d in json.loads((NERWOWY/'data/baza.json').read_text())['dzialy'] for p in d['pytania']}

@functools.lru_cache(None)
def spis_atlasu():
    return json.loads((ATLAS/'silnik/paczki/spis.js').read_text().split('.push(', 1)[1].rsplit(')', 1)[0])[1]

@functools.lru_cache(None)
def okolice(): return spis_atlasu()['okolice']
@functools.lru_cache(None)
def struktury():
    sp = spis_atlasu(); return {**{s['id']: s for s in sp['st']}, **{g['id']: g for g in sp.get('gr') or []}}
@functools.lru_cache(None)
def bryly(): return {i for p in spis_atlasu()['paczki'].values() if p.get('typ') == 'bryly' for i in p.get('id') or []}
@functools.lru_cache(None)
def schematy():
    w = subprocess.run(['node', '-e', f"globalThis.self=globalThis;require({json.dumps(str(ATLAS/'schematy/wyjscie/spis.js'))});console.log(JSON.stringify(self.ATLAS_SCHEMATY))"], capture_output=True, text=True, check=True); return {s['id']: s for s in json.loads(w.stdout)}


# ——— tekst w wierszu ———
def spojniki(t):
    """jednoliterowe słowa nie zostają na końcu wiersza, myślnik trzyma się słowa przed nim"""
    t = t.replace(' – ', '\u00a0– ')
    for _ in 'ab': t = re.sub(r'(^|[\s(>„])([aiouwzAIOUWZ]) ', '\\1\\2\u00a0', t)
    return re.sub(r'(\d) (mm|cm|m|mg|ml|%)\b', '\\1\u00a0\\2', t)

def wiersz(t, blad, odn=None):
    """**pogrubienie**, *łacina*, ~~mały dopisek~~, [tekst](#id) → HTML"""
    out, stos, i = [], [], 0; t = spojniki(t)
    zn = {'**': ('<b>', '</b>'), '*': ('<i lang="la">', '</i>'), '~~': ('<small>', '</small>')}
    while i < len(t):
        if t[i] == '\\' and i + 1 < len(t): out.append(html.escape(t[i+1])); i += 2; continue
        m = re.match(r'\[([^\]]+)\]\(([a-z0-9_-]*)#([a-z0-9-]+)\)', t[i:])
        if m:
            if odn is not None: odn.append((m[2], m[3]))
            out.append(f'<a href="#" data-do="{m[2]}#{m[3]}">{wiersz(m[1], blad)}</a>'); i += m.end(); continue
        k = next((k for k in ('~~', '**', '*') if t.startswith(k, i)), None)
        if k:
            if stos and stos[-1] == k: stos.pop(); out.append(zn[k][1])
            elif k in stos: blad(f'skrzyżowane znaki {k}: „{t[:50]}…”'); return html.escape(t)
            else: stos.append(k); out.append(zn[k][0])
            i += len(k); continue
        out.append(html.escape(t[i], quote=False)); i += 1
    if stos: blad(f'niezamknięte {stos[-1]} w: „{t[:60]}…”'); return html.escape(t)
    return ''.join(out)


# ——— rozdział ———
class Rozdzial:
    """wynik: id, t, sub, zrodlo, dzial, sek: [{id, p (poziom 2/3), t, s (strony), male, baza, tez, html, slow, nr}], ryc: {id: opis}, kol: [id rycin w kolejności], pojecia"""
    def __init__(R, plik):
        R.plik = Path(plik); R.id = R.plik.stem; R.probny = R.id.startswith('_'); R.bledy, R.uwagi = [], []; R.t = R.sub = R.zrodlo = R.dzial = ''; R.sek, R.ryc, R.kol, R.pojecia, R.odn, R.wiersze = [], {}, [], [], [], []; R.ids = {}; R.donikad = set()
        R.czytaj(R.plik.read_text(encoding='utf-8'))
    def blad(R, n, t): R.bledy.append((n, t))
    def uwaga(R, n, t): (n, t) in R.uwagi or R.uwagi.append((n, t))

    def naglowek(R, t, n):
        m = re.search(r'\s*\{#([^}]*)\}\s*$', t); id = None
        if m:
            id, t = m[1].strip(), t[:m.start()]
            if not ID.match(id): R.blad(n, f'złe id „{id}” (małe litery bez ogonków, cyfry, myślniki)')
        m = re.search(r'\s*\(((?:t\. [IVX]+, )?s\. [^)]*)\)\s*$', t); str_ = ''
        if m: str_, t = m[1], t[:m.start()]
        male = t.startswith('~ ');  t = t[2:] if male else t
        return t.strip(), str_, id, male

    def czytaj(R, tekst):
        S = None; W = []; lista = None; tab = None; akapit = None; ryc = None; male = False; maleOd = 0; tytul_tab = None; ost = None; malS = {2: False, 3: False}
        def B(n): return lambda t: R.blad(n, t)
        def w(t, n): return wiersz(t, B(n), R.odn_dodaj(n))
        def dodaj(h):
            if S is None: return
            S['_h'].append(h)
        def zamknij(n=None):
            nonlocal lista, tab, akapit, tytul_tab, ost
            if akapit is not None:
                kl, tr, nn = akapit; akapit = None; h = w(' '.join(tr), nn)
                if kl[0] == 'p': dodaj(f'<p{" class=male" if kl[1] or male else ""}>{h}</p>')
                else: dodaj(f'<aside class="nt-ramka {kl[0]}"><h4>{w(kl[1], nn)}</h4><p>{h}</p></aside>' if kl[1] else f'<aside class="nt-ramka {kl[0]}"><p>{h}</p></aside>')
                if slowa(h) > 130: R.uwaga(nn, f'akapit ma {slowa(h)} słów – podziel')
            if lista is not None: dodaj(R.lista_html(lista, male, w)); lista = None; ost = None
            if tab is not None: dodaj(R.tabela_html(tab, tytul_tab, male, w)); tab = None
            tytul_tab = None
        def zamknij_ryc():
            nonlocal ryc
            if ryc: R.rycina(ryc, B(ryc['n']), w); ryc = None
        for n, raw in enumerate(tekst.replace('\ufeff', '').split('\n'), 1):
            l = raw.rstrip().expandtabs(2)
            for m in LATA.finditer(re.sub(r'\bs\. [\d–, ]+', '', l)): R.blad(n, f'rok „{m[0]}”')
            for m in NAZWISKA.finditer(l): R.blad(n, f'nazwisko „{m[0]}”')
            if ryc:
                m = re.match(r'^ {2,}([a-z]+):\s*(.*)$', l)
                if m:
                    if m[1] in ryc['pola']: R.blad(n, f'pole „{m[1]}” podane dwa razy')
                    ryc['pola'][m[1]] = (m[2].strip(), n); continue
                zamknij_ryc()
            if not l.strip(): zamknij(); continue
            if l.startswith('#'):
                zamknij(); m = re.match(r'^(#{1,4}) (.+)$', l)
                if not m: R.blad(n, 'nagłówek: #, ##, ### albo ####, potem spacja'); continue
                if male: R.blad(maleOd, '@male bez @/male przed następnym nagłówkiem'); male = False
                p = len(m[1])
                if p == 1:
                    if R.t: R.blad(n, 'drugi tytuł rozdziału (#)')
                    R.t, _, R.sub = m[2].partition(' – '); continue
                t, str_, id, mal = R.naglowek(m[2], n)
                if p == 4:
                    if S is None: R.blad(n, '#### przed pierwszym ##')
                    dodaj(f'<h4>{w(t, n)}</h4>'); continue
                if p == 3 and not any(s['p'] == 2 for s in R.sek): R.blad(n, '### przed pierwszym ##')
                malS[p] = mal
                if p == 2: malS[3] = False
                t = w(t, n); id = id or slug(t)
                if id in R.ids: R.blad(n, f'id „{id}” już jest w wierszu {R.ids[id]} – dopisz własne {{#…}}')
                R.ids[id] = n; S = {'id': id, 'p': p, 't': t, 's': str_, 'male': mal or (p == 3 and malS[2]), 'baza': [], 'tez': [], '_h': [], 'nr': n, 'ryc': []}; R.sek.append(S); continue
            if l.startswith('@'):
                m = re.match(r'^@(/?[a-z-]+)(?:\s+(.*))?$', l); k, a = (m[1], (m[2] or '').strip()) if m else ('', ''); zamknij()
                if k in ('zrodlo', 'dzial'):
                    if S: R.blad(n, f'@{k} stoi na początku pliku, przed pierwszym ##')
                    if k == 'dzial' and a not in ('08', '09', '10'): R.blad(n, '@dzial: 08, 09 albo 10')
                    setattr(R, k, a)
                elif S is None: R.blad(n, f'@{k} przed pierwszym ##')
                elif k in ('baza', 'baza-tez'):
                    if k == 'baza' and S['_h']: R.blad(n, '@baza stoi zaraz pod nagłówkiem podrozdziału')
                    P = re.split(r'[\s,]+', a) if a else []
                    if not P: R.blad(n, f'@{k} bez numeru pytania')
                    for q in P:
                        if q not in baza(): R.blad(n, f'nie ma pytania „{q}” w bazie')
                        else: S['baza' if k == 'baza' else 'tez'].append(q)
                elif k == 'male':
                    if male: R.blad(n, f'@male w środku @male (otwarte w wierszu {maleOd})')
                    male, maleOd = True, n
                elif k == '/male':
                    if not male: R.blad(n, '@/male bez @male')
                    male = False
                elif k == 'tabela': tytul_tab = (a, n)
                elif k == 'pojecie':
                    gl, _, fo = a.partition('|'); f = [x.strip() for x in [gl, *fo.split(',')] if x.strip()]
                    if not f: R.blad(n, '@pojecie bez nazwy')
                    else: R.pojecia.append({'n': n, 'formy': f})
                elif k == 'rycina':
                    id, kr, pod = a.partition('|'); id = id.strip()
                    if not ID.match(id): R.blad(n, f'@rycina: złe id „{id}”'); continue
                    if kr: ryc = {'id': id, 'podpis': pod.strip(), 'pola': {}, 'n': n, 'sek': S['id']}
                    elif id not in R.ryc: R.blad(n, f'@rycina {id}: nie ma jeszcze takiej ryciny (pierwszy raz potrzebny jest podpis i opis)')
                    S['ryc'].append(id); dodaj(f'<figure class="nt-kot" data-r="{id}"{"" if kr else " data-znow"}></figure>')
                else: R.blad(n, f'nieznany znacznik @{k}')
                continue
            R.wiersze.append((n, l))
            if S is None: R.blad(n, 'tekst przed pierwszym ##'); continue
            if l.startswith('|'):
                if tab is None: tt = tytul_tab; zamknij(); tytul_tab = tt; tab = []
                if not l.endswith('|') or len(l) < 3: R.blad(n, 'wiersz tabeli kończy się kreską |'); continue
                k = [c.strip() for c in l[1:-1].split('|')]
                if len(tab) == 1 and all(re.match(r'^:?-+:?$', c) for c in k): continue
                if tab and len(k) != len(tab[0][0]): R.blad(n, f'wiersz tabeli ma {len(k)} komórek, nagłówek {len(tab[0][0])}'); continue
                if not tab and not 2 <= len(k) <= 5: R.blad(n, 'tabela ma 2–5 kolumn')
                tab.append((k, n)); continue
            m = re.match(r'^( *)(-|\d+\.) (.+)$', l)
            if m:
                if lista is None: zamknij(); lista = []
                g = len(m[1]) / 2; lic = m[2] != '-'; t = m[3].strip(); dr = t.startswith('~ '); t = t[2:].strip() if dr else t
                if g % 1 or (g and (ost is None or g > ost + 1)) or (not lista and g): R.blad(n, 'wcięcie listy: 2 spacje na poziom, najwyżej o jeden głębiej niż wiersz wyżej'); g = 0
                g = int(g); ost = g; lista.append({'g': g, 'lic': int(m[2][:-1]) if lic else 0, 't': t, 'dr': dr, 'n': n}); continue
            if lista and l.startswith('  '): lista[-1]['t'] += ' ' + l.strip(); continue
            if l.startswith('>'):
                m = re.match(r'^>([!?]) (?:\[([^\]]+)\] )?(.+)$', l)
                if m: zamknij(); akapit = (({'!': 'wazne', '?': 'czemu'}[m[1]], m[2] or ''), [m[3]], n); continue
                if akapit and akapit[0][0] != 'p' and re.match(r'^> .', l): akapit[1].append(l[2:]); continue
                R.blad(n, 'ramka zaczyna się od „>! ” albo „>? ”, dalsze wiersze od „> ”'); continue
            if l.startswith(' '): R.blad(n, 'wcięty wiersz, który do niczego nie należy'); continue
            if re.search(r'\w -( |$)', l): R.uwaga(n, 'myślnik „-” zamiast „–”')
            if akapit is not None and akapit[0][0] == 'p': akapit[1].append(l); continue
            zamknij(); m = l.startswith('~ '); akapit = (('p', m), [l[2:] if m else l], n)
        zamknij_ryc(); zamknij()
        if male: R.blad(maleOd, '@male bez @/male')
        if not R.t: R.blad(1, 'brak tytułu rozdziału (# …)')
        if not R.dzial: R.blad(1, 'brak @dzial')
        for s in R.sek: s['html'] = ''.join(s.pop('_h')); s['slow'] = slowa(s['html'] + ' ' + s['t'])
        for id, r in R.ryc.items():
            for d in r['nalezy']:
                if d not in R.ids: R.blad(r['n'], f'rycina {id}: nalezy – nie ma podrozdziału „{d}”')
        R.kol = list(dict.fromkeys(i for s in R.sek for i in s['ryc'] if i in R.ryc))

    def odn_dodaj(R, n):
        class L(list):
            def append(s, x): R.odn.append((n, *x))
        return L()

    def lista_html(R, L, male, w):
        out = []; otw = []                                                # otw: rodzaj listy na każdym otwartym poziomie
        licz = {}
        for i, e in enumerate(L):
            g = e['g']; rodz = 'ol' if e['lic'] else 'ul'
            while len(otw) > g + 1: out.append(f'</li></{otw.pop()}>'); licz.pop(len(otw) + 1, None)
            if len(otw) == g + 1:
                out.append('</li>')
                if otw[-1] != rodz: R.blad(e['n'], 'na jednym poziomie listy mieszają się „- ” i „1. ”')
            while len(otw) < g + 1: out.append(f'<{rodz}{" class=male" if male and not otw else ""}>'); otw.append(rodz); licz[len(otw)] = 0
            if e['lic']:
                licz[g+1] = licz.get(g+1, 0) + 1
                if e['lic'] != licz[g+1]: R.blad(e['n'], f'numeracja: jest {e["lic"]}., powinno być {licz[g+1]}.')
            out.append(f'<li{" class=dr" if e["dr"] else ""}>{w(e["t"], e["n"])}')
        while otw: out.append(f'</li></{otw.pop()}>')
        return ''.join(out)

    def tabela_html(R, T, tyt, male, w):
        gl, n0 = T[0]; out = [f'<div class="nt-tab{" male" if male else ""}"><table>']
        if tyt: out.append(f'<caption>{w(*tyt)}</caption>')
        if len(T) < 2: R.blad(n0, 'tabela ma sam nagłówek')
        out.append('<thead><tr>' + ''.join(f'<th>{w(c, n0)}</th>' for c in gl) + '</tr></thead><tbody>')
        for k, n in T[1:]:
            m = re.match(r'^((?:>|~(?!~)|\s)*)(.*)$', k[0]); g, dr = m[1].count('>'), m[1].count('~'); kl = ' '.join(x for x in (f'g{min(g, 3)}' if g else '', 'dr' if dr else '') if x)      # „> ~” i „~ >” znaczą to samo
            if g > 3 or dr > 1: R.blad(n, f'początek wiersza tabeli „{m[1].strip()}”: najwyżej „>>>” i jedna „~”')
            if any(re.match(r'(>|~(?!~))', c) for c in k[1:]): R.uwaga(n, 'znak „>” albo „~” działa tylko na początku pierwszej komórki wiersza')
            out.append(f'<tr{f" class=\"{kl}\"" if kl else ""}><th scope="row">{w(m[2], n)}</th>' + ''.join(f'<td>{w(c, n)}</td>' for c in k[1:]) + '</tr>')
        return ''.join(out) + '</tbody></table></div>'

    def rycina(R, r, blad, w):
        P = dict(r['pola']); id = r['id']; war = lambda k: P[k][0] if k in P else None
        def B(t, k=None): R.blad(P[k][1] if k in P else r['n'], f'rycina {id}: {t}')
        lista = lambda k: [x for x in re.split(r'[\s,]+', war(k) or '') if x]
        if id in R.ryc: B(f'opisana już w wierszu {R.ryc[id]["n"]}; drugi raz wystarczy „@rycina {id}”')
        if not r['podpis']: B('pusty podpis')
        pod = w(r['podpis'], r['n'])
        if 'lang="la"' not in pod: R.uwaga(r['n'], f'rycina {id}: podpis bez łaciny')
        rodz = war('rodzaj'); o = {'n': r['n'], 'r': rodz, 'podpis': pod, 'nalezy': list(dict.fromkeys([r['sek'], *lista('nalezy')]))}; R.ryc[id] = o
        if rodz not in POLA: B(f'rodzaj to plansza, schemat albo obraz, a jest „{rodz}”', 'rodzaj'); return
        for k in P:
            if k not in POLA[rodz] | {'rodzaj', 'nalezy'}: B(f'nieznane pole „{k}” (dla: {rodz})', k)
        if rodz == 'obraz':
            pl = next((RYCINY/f'{id}{e}' for e in ('.svg', '.webp') if (RYCINY/f'{id}{e}').exists()), None)
            if not pl: R.uwaga(r['n'], f'rycina {id}: nie ma jeszcze pliku ryciny/{id}.svg ani .webp – na stronie pusta ramka z podpisem'); o['brak'] = 1; return
            o['plik'] = pl.name
            if war('noc') not in (None, 'jasna'): B('noc: tylko „jasna”', 'noc')
            if war('noc'): o['jasna'] = 1
            if pl.suffix == '.webp':
                if pl.stat().st_size > 300*1024: B('obraz większy niż 300 KB')
                from PIL import Image; o['wym'] = list(Image.open(pl).size)
            else: R.svg(pl, id, o, B)
            return
        if rodz == 'schemat':
            o['id'] = war('schemat'); q = schematy().get(o['id'])
            if not q: B(f'nie ma schematu „{o["id"]}” (sprawdz.py --schematy słowo)', 'schemat'); return
            if re.search(r'\bpietra\s*[:,(]', (ATLAS/f'schematy/s/{o["id"]}.js').read_text()): o['wieza'] = 1                        # wieża przekrojów ma na stronie inny układ
            if war('wyroznij'):
                o['wyb'] = war('wyroznij')
                if o['wyb'] not in q['cele'] + q.get('temat', []): B(f'na schemacie {o["id"]} nie ma „{o["wyb"]}”', 'wyroznij')
            return
        ok = o['ok'] = war('okolica'); q = okolice().get(ok)
        if not q: B(f'nie ma okolicy „{ok}” (sprawdz.py --okolice słowo)', 'okolica'); return
        if q.get('tryb'): o['tryb'] = q['tryb']
        wid = {v['id']: v for v in q.get('widoki') or []}; wez = [g['id'] for g in q.get('glebokosc') or []]
        def sprW(x, k):
            if x not in wid: B(f'okolica {ok} nie ma widoku „{x}”; są: {", ".join(wid) or "żadnego"}', k); return False
            return True
        def sprG(x, k, v=None):
            W = [g['id'] for g in (wid.get(v) or {}).get('nic') or []] or wez
            v = v or next(iter(wid), None); m = [a for a, w in wid.items() if w.get('gleb') is not False]
            if (wid.get(v) or {}).get('gleb') is False: R.uwaga(P[k][1], f'rycina {id}: w widoku „{v}” warstwy nic nie zmieniają (suwak byłby martwy); działają w: {", ".join(m) or "żadnym"} – zmień pole widok albo daj krok „widok/warstwa”')
            if x not in W: B(f'okolica {ok} nie ma warstwy „{x}”; są: {", ".join(W) or "żadnej"}', k)
        if war('widok') and sprW(war('widok'), 'widok'): o['wid'] = war('widok')
        if war('warstwa'): o['war'] = war('warstwa'); sprG(o['war'], 'warstwa', o.get('wid'))
        for k, c in (('nazwy', 'naz'), ('wyroznij', 'wyb')):
            L = lista(k); zle = [x for x in L if x.split('#')[0] not in struktury()]
            if zle: B(f'nie ma w atlasie struktury: {", ".join(zle)}', k)
            if L: o[c] = L if k == 'nazwy' else L[0]
        if war('kadr'):
            o['kadr'] = {}
            for x in war('kadr').split():
                m = re.match(r'^(az|el|szer|wys)=(-?\d+(?:\.\d+)?)$', x)
                if m: o['kadr'][m[1]] = float(m[2])
                else: B(f'kadr: „{x}” – ma być np. az=200 el=10 szer=60', 'kadr')
        su = war('suwak'); cudz = lambda t: re.findall(r'[„"]([^”"]+)[”"]', t or '')
        for k, s in (('rozsun', 'rozsun'), ('kroki', 'warstwy'), ('kryte', 'krycie')):
            if k in P and su != s: B(f'pole „{k}” działa tylko z „suwak: {s}”', k)
        if war('napisy') and len(cudz(war('napisy'))) != 2: B('napisy: dwa teksty w cudzysłowach – początek i koniec suwaka', 'napisy')
        nap = cudz(war('napisy'))
        if su is None: return
        if su == 'rozsun':
            o['su'] = {'r': 'rozsun', 'n': nap or ['złożone', 'rozłożone']}
            if war('rozsun'):
                o['su']['b'] = {}
                for x in war('rozsun').split(';'):
                    m = re.match(r'^\s*([a-z0-9*-]+)\s*=\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*$', x)
                    if not m: B(f'rozsun: „{x.strip()}” – ma być bryła=x,y,z', 'rozsun')
                    elif m[1] not in bryly() and m[1] not in struktury(): B(f'rozsun: nie ma bryły ani struktury „{m[1]}”', 'rozsun')
                    else: o['su']['b'][m[1]] = [float(m[i]) for i in (2, 3, 4)]
            elif not q.get('rozsun'): B(f'okolica {ok} sama się nie rozsuwa – opisz przesunięcia polem „rozsun:”', 'suwak')
        elif su == 'warstwy':
            K = []
            for x in (war('kroki') or '').split(';'):
                m = re.match(r'^\s*(?:([a-z0-9-]+)/)?([a-z0-9-]*)\s*[„"]([^”"]+)[”"]\s*$', x)
                if not m or not (m[1] or m[2]): B(f'kroki: „{x.strip()}” – ma być np. szara „same słupy” albo widok/warstwa „nazwa”', 'kroki'); continue
                if m[1]: sprW(m[1], 'kroki')
                if m[2]: sprG(m[2], 'kroki', m[1] or o.get('wid'))
                K.append({'n': m[3], **({'wid': m[1]} if m[1] else {}), **({'war': m[2]} if m[2] else {})})
            if not 2 <= len(K) <= 6: B('suwak warstw ma 2–6 przystanków (pole „kroki:”)', 'kroki')
            o['su'] = {'r': 'warstwy', 'k': K}
        elif su == 'krycie':
            L = lista('kryte'); zle = [x for x in L if x not in bryly() and x not in struktury()]
            if zle or not L: B(f'kryte: nie ma bryły ani struktury: {", ".join(zle)}' if L else 'suwak krycia potrzebuje pola „kryte:”', 'kryte')
            o['su'] = {'r': 'krycie', 'n': nap or ['całość', 'odsłonięte'], 'b': list(dict.fromkeys(b for x in L for b in ([x] if x in bryly() else struktury().get(x, {}).get('bryly') or [x])))}
        else: B('suwak: rozsun, warstwy albo krycie', 'suwak')

    def svg(R, pl, id, o, B):
        t = pl.read_text(encoding='utf-8'); m = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', t)
        if not m: B('SVG bez viewBox="0 0 szer wys"'); return
        W, H = float(m[1]), float(m[2]); o['wym'] = [W, H]
        if not .95 <= W/H <= 1.8: R.uwaga(o['n'], f'rycina {id}: proporcje {W/H:.2f} (najlepiej 1–1,33)')
        for z in ('<script', 'font-family', '@import', '<foreignObject', 'javascript:'):
            if z in t: B(f'SVG: niedozwolone „{z}”')
        for h in re.findall(r'(?:href|src)="([^"]*)"', t) + re.findall(r'url\(([^)]*)\)', t):
            if not h.startswith('#'): B(f'SVG: odwołanie na zewnątrz „{h[:40]}”')
        for i in re.findall(r'\sid="([^"]*)"', t):
            if not i.startswith(id): B(f'SVG: id="{i}" ma się zaczynać od „{id}”')
        for s in re.findall(r'font-size[=:]\s*"?([\d.]+)', t):
            if float(s) < W/38 - .5: R.uwaga(o['n'], f'rycina {id}: napis {s} za mały (najmniej {W/38:.0f})'); break
        for x in re.findall(r'<text[^>]*>(.*?)</text>', t, re.S):
            if LATA.search(x) or NAZWISKA.search(x): B(f'SVG: rok albo nazwisko w napisie „{goly(x)[:40]}”')


def pliki(probne=True): return [p for p in sorted(ROZDZIALY.glob('*.md'), key=lambda p: (p.name.startswith('_'), p.name)) if probne or not p.name.startswith('_')]
def wczytaj(probne=True): return [Rozdzial(p) for p in pliki(probne)]


def razem(R):
    """rozdziały próbne (_…) żyją osobno: nie zajmują pytań bazy ani odnośników prawdziwym"""
    _razem([r for r in R if r.probny]); return _razem([r for r in R if not r.probny])


def _razem(R):
    """sprawy między rozdziałami: pytanie oznaczone dwa razy (błąd); odnośniki do nienapisanych miejsc, pytania bez głównego miejsca, pojęcia przed definicją (uwagi)"""
    gdzie, sek, tez = {}, {r.id: set(r.ids) for r in R}, {}
    for r in R:
        for s in r.sek:
            for q in s['baza']:
                if q in gdzie: r.blad(s['nr'], f'pytanie {q} ma już @baza: {gdzie[q]}; tu daj @baza-tez')
                gdzie[q] = f'{r.id}#{s["id"]}'
            for q in s['tez']: tez.setdefault(q, []).append(r.id)
        for n, do, id in r.odn:
            if id not in sek.get(do or r.id, ()): r.uwaga(n, f'odnośnik do miejsca, którego jeszcze nie ma: {do}#{id} – na stronie zwykły tekst'); r.donikad.add(f'{do}#{id}')
    for q in tez:
        if q not in gdzie: next(r for r in R if r.id == tez[q][0]).uwaga(1, f'pytanie {q} ma na razie tylko @baza-tez; jedno miejsce musi mieć @baza')
    P = [(k, r, p) for k, r in enumerate(R) for p in r.pojecia]
    for k, r, p in P:
        wz = re.compile(r'(?<!\w)(' + '|'.join(re.escape(f) for f in p['formy']) + r')(?!\w)', re.I); ile = 0
        for q in R[:k+1]:
            for n, l in q.wiersze:
                if q is r and n >= p['n']: break
                if wz.search(re.sub(r'\[[^\]]+\]\([^)]*\)', '', l).replace('*', '')):
                    ile += 1
                    if ile <= 3: q.uwaga(n, f'„{p["formy"][0]}” użyte przed wyjaśnieniem ({r.id}, wiersz {p["n"]})')
    return gdzie
