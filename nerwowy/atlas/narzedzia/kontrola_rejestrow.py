#!/usr/bin/env python3
"""Sprawdzian rejestrów struktur i plików scen – uruchamiać po każdej zmianie w dane/rejestr_*.json albo dane/sceny_*.json.

  python3 narzedzia/kontrola_rejestrow.py                 # wypisuje błędy i uwagi; kod wyjścia 1, gdy są błędy
  python3 narzedzia/kontrola_rejestrow.py --popraw        # przelicza to, co wynika z reszty (patrz niżej), i odświeża dane/rejestr_*.md
  python3 narzedzia/kontrola_rejestrow.py --liczby        # zestawienie: struktury, odsyłacze, okolice i schematy według fal
  python3 narzedzia/kontrola_rejestrow.py --dane KATALOG  # inny katalog z danymi (próba na kopii)

Co ma być prawdą:
  1. każdy identyfikator ma dokładnie jeden pełny wpis w całym atlasie, zgodny z nazwą polską;
  2. odsyłacz wskazuje istniejący pełny wpis we właściwym rejestrze i powtarza jego nazwę, łacinę i stronę;
  3. rodzic, części, okolica, sceny i wszystkie identyfikatory w polach wpisów i scen istnieją;
  4. scena wspólna ma jeden opis w pliku gospodarza; pozostałe pliki mają `plik_glowny`, `dopisane` i tę samą treść;
     widok (lista `widoki`) należy do jednej okolicy 3D, a okolica wymienia go w polu `widoki` (identyfikator „s-…”, a z polem `z_okolicy` – taki jak w pliku okolicy); scena wycofana (lista `wycofane`) ma powód i nikt jej nie wskazuje;
  5. pola mają wartości z jednego słownika i są opisane w `opis` swojego pliku;
  6. scena ma ryciny albo zdanie `uklad_z_opisu`.
`--popraw` liczy od nowa: `sceny`, `wspolne`, `kolej`, listy `odsylacze`, pole `widoki` przy okolicach, wspólną treść scen w plikach dopisujących, liczniki w `opis` i pliki .md.
Pełnych wpisów, opisów scen ani decyzji nie zmienia. Bez dodatkowych bibliotek."""
import argparse, json, re, sys, unicodedata
from collections import Counter, OrderedDict, defaultdict
from pathlib import Path

DANE = Path(__file__).resolve().parent.parent / 'dane'
SWIATY = ['obwodowy', 'pien', 'kresomozgowie', 'miedzymozgowie', 'drogi-opony', 'rdzen', 'mozdzek', 'oko', 'ucho', 'smak-wech', 'skora']
ZMYSLY = {'oko', 'ucho', 'smak-wech', 'skora'}
# świat → (nagłówek pliku .md, nazwa w polu `wspolne`, tom, którego nie powtarza się przy stronach)
NAZWY = {'obwodowy': ('obwodowy układ nerwowy', 'część obwodowa', 't. V'), 'pien': ('pień mózgu', 'pień mózgu', 't. IV'), 'kresomozgowie': ('kresomózgowie', 'kresomózgowie', 't. IV'), 'miedzymozgowie': ('międzymózgowie', 'międzymózgowie', 't. IV'),
         'drogi-opony': ('drogi nerwowe, naczynia, opony i płyn', 'drogi, naczynia i opony', 't. IV'), 'rdzen': ('rdzeń kręgowy i pojęcia ogólne', 'rdzeń kręgowy', 't. IV'), 'mozdzek': ('móżdżek i komora czwarta', 'móżdżek', 't. IV'), 'oko': ('narząd wzroku', 'zmysły', 't. V'),
         'ucho': ('narząd przedsionkowo-ślimakowy (ucho)', 'zmysły', 't. V'), 'smak-wech': ('czucie, smak i węch', 'zmysły', 't. V'), 'skora': ('powłoka wspólna (skóra i jej przydatki)', 'zmysły', 't. V')}

# ---------------------------------------------------------------------------- słowniki (nowe słowo dopisuje się tutaj świadomie)

LISTY = ['okolice3d', 'widoki', 'schematy']                            # czwarta lista, `wycofane`, nie liczy się nigdzie: sceny odłożone, z powodem
FORMY = ['3d', 'widok', 'Splot', 'Drzewko nerwu', 'Droga', 'Przekrój', 'Przekrój narządu', 'Schemat połączeń', 'Drzewko naczyń', 'Obieg', 'Mapa skóry', 'Narząd', 'Mapa mięśni']      # dwie ostatnie: odmiany Mapy skóry (tabela FORMA_RODZINA w kolejka.py)
SLOWA = {
    'gdzie': ['3d', 'schemat', 'oba'],
    'model': ['jest', 'częściowo', 'brak', 'nie dotyczy'],
    'model_zrodlo': ['BP40', 'BP43', 'ZA', 'O3D', 'OE', 'AL', 'AAN', 'WL', 'WB', 'PW'],
    'wlokna': ['ruchowe', 'czuciowe', 'mieszane', 'współczulne', 'przywspółczulne', 'smakowe', 'węchowe'],
    'poziom': [1, 2, 3, 4], 'poziom_schemat': [1, 2, 3], 'plec': ['m', 'k'],
    'pietro': ['rdzeń przedłużony', 'most', 'śródmózgowie', 'międzymózgowie'],
    'czesc_ucha': ['ucho zewnętrzne', 'ucho środkowe', 'ucho wewnętrzne', 'całe ucho'],
    'rodzaj': [
        'bańka', 'biegun', 'blaszka', 'błona', 'brodawka', 'bruzda', 'brzeg', 'chrząstka', 'część', 'część błony', 'część gruczołu', 'część istoty szarej', 'część jądra', 'część komórki', 'część komory',
        'część konaru', 'część mięśnia', 'część mieszka', 'część mózgowia', 'część opony', 'część paznokcia', 'część pnia', 'część rdzenia', 'część rogu', 'część rozwojowa', 'część ściany', 'część splotu',
        'część torebki', 'część włosa', 'część zakrętu', 'człon łuku', 'dół', 'droga', 'droga płynu', 'fałd', 'gałąź', 'gałąź łącząca', 'granica', 'gruczoł', 'grupa', 'grupa blaszek', 'grupa błon',
        'grupa bruzd', 'grupa dróg', 'grupa jąder', 'grupa komór', 'grupa komórek', 'grupa konarów', 'grupa mięśni', 'grupa naczyń', 'grupa narządów', 'grupa nerwów', 'grupa odcinków', 'grupa opon',
        'grupa ośrodków', 'grupa pęcherzyków', 'grupa pęczków', 'grupa płacików', 'grupa płatów', 'grupa powięzi', 'grupa prążków', 'grupa przestrzeni', 'grupa receptorów', 'grupa słupów', 'grupa splotów',
        'grupa szczelin', 'grupa tętnic', 'grupa włókien', 'grupa wypustek', 'grupa zachyłków', 'grupa zakrętów', 'grupa zatok', 'grupa zbiorników', 'grupa zwojów', 'grupa żył', 'grzebień', 'istota biała',
        'istota szara', 'jądro', 'jama', 'jednostka', 'kaletka', 'kanał', 'kąt', 'kierunek', 'komora', 'komórki', 'komórki powietrzne', 'konar', 'koniec', 'kora', 'korzeń', 'kość', 'kryształki', 'krzywizna',
        'linia', 'łuk naczyń', 'łuk odruchowy', 'miejsce', 'miejsce połączeń', 'mięsień', 'mięsień gładki', 'nabłonek', 'naczynia', 'naczynia chłonne', 'narząd', 'nerw', 'neuron', 'odcinek', 'odnoga',
        'odruch', 'okolica kory', 'okostna', 'opona', 'oś', 'osłonka', 'ośrodek', 'ośrodek korowy', 'otwór', 'pasmo', 'pasmo włókien', 'paznokieć', 'pęcherzyk', 'pęczek', 'pętla', 'pień', 'pierścień',
        'pierścień naczyń', 'płacik', 'płat', 'płyn', 'płytka', 'podłoże', 'podział', 'podział kory', 'pojęcie', 'połączenie', 'pole', 'pole kory', 'pole skóry', 'pole zmysłowe', 'powierzchnia', 'powięź',
        'prążek', 'przegroda', 'przejście', 'przestrzeń', 'przewód', 'przyczep', 'ramię', 'receptor', 'róg', 'rozszerzenie', 'rynienka', 'ściana', 'ściana komory', 'ścięgno', 'sieć naczyń', 'sieć włókien',
        'składnik', 'skrzyżowanie', 'słup', 'splot', 'splot naczyniówkowy', 'splot żylny', 'spoidło', 'staw', 'szczelina', 'szew', 'sznur', 'tętnica', 'tkanka', 'tkanka chłonna', 'tłuszcz', 'torebka',
        'twór', 'typ neuronu', 'układ', 'warstwa', 'wcięcie', 'wiązka', 'wieczko', 'więzadło', 'włókna', 'włókna mięśniowe', 'włoski', 'włosy', 'wstęga', 'wyniosłość', 'wypustka', 'wypustka opony',
        'wyrostek', 'wzór listewek', 'zachyłek', 'zagłębienie', 'zakończenia nerwowe', 'zakręt', 'zatoka', 'zbiornik', 'złogi', 'zwój', 'żyła'],
}
SLOWA_SCEN = {'forma': FORMY, 'styl': ['powierzchnia', 'szkło', 'miejsca', 'pola', 'mięśnie według nerwu'], 'rodzaj': ['widok'], 'kolejnosc': [1, 2, 3], 'praca': ['mała', 'średnia', 'duża'], 'tryb': ['zmysly', 'uklad']}

# ---------------------------------------------------------------------------- pola

POLA_ID = ['czesci', 'skad', 'dokad', 'nerwy', 'miejsce', 'zawiera', 'unerwienie', 'laczy', 'zamyka', 'za_sciana', 'odpowiednik', 'lezy_w', 'uchodzi_do']      # w tych polach stoją same identyfikatory
ZAOPATRUJE_ID = {'ucho', 'skora'}                                        # tu `zaopatruje` to identyfikatory, w drogach i oku – słowa
OBOWIAZKOWE = ['id', 'pl', 'la', 'rodzic', 'kolej', 'rodzaj', 'strona', 'poziom', 'poziom_schemat', 'gdzie', 'okolica', 'sceny']
SCENA_OBOWIAZKOWE = ['id', 'tytul', 'forma', 'kolejnosc', 'praca', 'ryciny', 'podpisy', 'struktury']
WSPOLNA_TRESC = ['tytul', 'rodzaj', 'forma', 'styl', 'okolica', 'pokazuje', 'kolejnosc', 'praca', 'ryciny', 'strony', 'podpisy']      # w każdym pliku takie same jak u gospodarza
DO_SCEN = ['widoki', 'schematy', 'okolice', 'powiazane', 'schematy_z_innych_plikow', 'wspolna_bryla_z']
STRONA = r't\. (III|IV|V)( \(dawne wydanie\))?, s\. \d+(–\d+)?(, \d+(–\d+)?)*'

baza = lambda x: re.split('[.#]', x)[0]
lista = lambda x: [] if x is None else x if isinstance(x, list) else [x]


def slug(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', t.lower().replace('ł', 'l')) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')


def odnosniki(s, swiat):
    """[(pole, identyfikator)] – wszystko, do czego odwołuje się wpis, oprócz scen"""
    W = [(k, x) for k in POLA_ID for x in lista(s.get(k))]
    if s.get('rodzic'): W.append(('rodzic', s['rodzic']))
    for q in s.get('neurony') or []: W += [(f'neurony.{k}', x) for k in ('cialo', 'wlokna') for x in lista(q.get(k))]
    for q in s.get('przebieg') or []: W += [('przebieg.przez', x) for x in lista(q.get('przez'))]
    if isinstance(s.get('skrzyzowanie'), dict): W += [('skrzyzowanie.gdzie', x) for x in lista(s['skrzyzowanie'].get('gdzie'))]
    if swiat in ZAOPATRUJE_ID: W += [('zaopatruje', x) for x in lista(s.get('zaopatruje'))]
    return W


def ze_sceny(s):
    """[(pole, identyfikator)] – struktury ze wszystkich pól sceny"""
    W = [(k, x) for k in ('struktury', 'podpisy', 'wlasne', 'przechodzace', 'dopisane') for x in lista(s.get(k))]
    for k in ('kroki', 'glebokosc'): W += [(k, x) for q in s.get(k) or [] if isinstance(q, dict) for x in lista(q.get('struktury'))]
    for q in s.get('pary') or []: W += [('pary', x) for x in [q['co'], *lista(q.get('z'))]]
    return W


class Dane:
    def __init__(self, kat):
        self.kat = Path(kat); self.B, self.U = [], []                    # błędy, uwagi
        self.R = {w: json.loads((self.kat / f'rejestr_{w}.json').read_text(encoding='utf-8')) for w in SWIATY}
        self.S = {w: json.loads((self.kat / f'sceny_{w}.json').read_text(encoding='utf-8')) for w in SWIATY}
        for p, zb in (('rejestr_', self.R), ('sceny_', self.S)):
            for f in sorted(self.kat.glob(p + '*.json')):
                if f.stem[len(p):] not in zb: self.B.append(('plik spoza listy światów', f'{f.name}: dopisać do SWIATY i NAZWY w tym skrypcie'))
        self.licz()

    def licz(self):
        self.pel = OrderedDict()                                          # id → [(świat, wpis)]
        for w in SWIATY:
            for s in self.R[w]['struktury']: self.pel.setdefault(s['id'], []).append((w, s))
        self.sc = OrderedDict()                                           # id sceny → [(świat, rodzaj listy, scena)]
        for w in SWIATY:
            for k in LISTY:
                for s in self.S[w].get(k) or []: self.sc.setdefault(s['id'], []).append((w, k, s))
        self.widoki = OrderedDict()                                       # okolica 3D → jej widoki, w kolejności fal
        for i, wp in sorted(self.sc.items(), key=lambda x: x[1][0][2].get('kolejnosc') or 9):
            if wp[0][1] == 'widoki': self.widoki.setdefault(wp[0][2].get('okolica'), []).append(i)
        self.gdzie = OrderedDict()                                        # struktura → {świat: [sceny]}
        for i, wp in self.sc.items():
            for w, _, s in wp:
                for x in s['struktury']:
                    L = self.gdzie.setdefault(baza(x), {}).setdefault(w, [])
                    if i not in L: L.append(i)

    def sceny_struktury(self, w, s):
        """okolica główna, potem sceny w dotychczasowej kolejności, potem nowe: najpierw z własnego pliku"""
        G = self.gdzie.get(s['id'], {}); sa = {x for L in G.values() for x in L}; sa |= {self.sc[x][0][2]['okolica'] for x in sa if self.sc[x][0][1] == 'widoki'}      # struktura widoku jest też w jego okolicy
        return [x for x in OrderedDict.fromkeys([s.get('okolica'), *lista(s.get('sceny')), *(x for u in [w, *(v for v in SWIATY if v != w)] for x in G.get(u, [])), *sorted(sa)]) if x in sa]

    def odsylacze(self, w):
        """odsyłacze, które powinny być w rejestrze świata: struktury ze scen i z pól wpisów, które nie mają tu pełnego wpisu"""
        wl = {s['id'] for s in self.R[w]['struktury']}; stare = OrderedDict((q['id'], q) for q in self.R[w].get('odsylacze') or []); ws, przy = OrderedDict(), OrderedDict()
        for k in LISTY:
            for s in self.S[w].get(k) or []:
                for x in OrderedDict.fromkeys(baza(x) for _, x in ze_sceny(s)):
                    if x not in wl: ws.setdefault(x, []).append(s['id'])
        for s in self.R[w]['struktury']:
            for _, x in odnosniki(s, w):
                x = baza(x)
                if x not in wl and s['id'] not in przy.setdefault(x, []): przy[x].append(s['id'])
        W = []
        for i in [x for x in stare if x in ws or x in przy] + [x for x in OrderedDict.fromkeys([*ws, *przy]) if x not in stare]:
            if i not in self.pel: continue                                # zgłasza to osobne sprawdzenie
            rw, p = self.pel[i][0]; q = stare.get(i, {}); n = OrderedDict(id=i, pl=p['pl'], la=p.get('la'), strona=p['strona'], rejestr=rw)
            n.update((k, v) for k, v in q.items() if k not in n and k not in ('sceny', 'przy'))
            if i in ws: n['sceny'] = ws[i]
            if i in przy: n['przy'] = przy[i]
            W.append(n)
        return W

    def wspolne(self):
        W = defaultdict(list)
        for w in SWIATY:
            for q in self.R[w].get('odsylacze') or []:
                n = NAZWY[w][1]
                if n not in W[q['id']]: W[q['id']].append(n)
        return W


# ---------------------------------------------------------------------------- sprawdzanie

def sprawdz(D):
    b = lambda kat, t: D.B.append((kat, t)); u = lambda kat, t: D.U.append((kat, t))
    P = {i: wp[0][1] for i, wp in D.pel.items()}
    # 1. jeden pełny wpis
    for i, wp in D.pel.items():
        if len(wp) > 1: b('więcej niż jeden pełny wpis', f'`{i}`: {", ".join(w for w, _ in wp)}')
        if slug(wp[0][1]['pl']) != i: b('identyfikator niezgodny z nazwą', f'{wp[0][0]} `{i}`: „{wp[0][1]["pl"]}” dałoby `{slug(wp[0][1]["pl"])}`')
    nazwa = {}
    for i, s in P.items():
        if s['pl'].lower() in nazwa: b('ta sama nazwa pod dwoma identyfikatorami', f'„{s["pl"]}”: `{nazwa[s["pl"].lower()]}` i `{i}`')
        nazwa[s['pl'].lower()] = i
    WS = D.wspolne(); wyc = {}
    for w in SWIATY:
        for s in D.S[w].get('wycofane') or []:
            wyc[s['id']] = s
            if s['id'] in D.sc: b('scena wycofana, a stoi też na innej liście', f'{w} `{s["id"]}`')
            if s.get('rodzaj') != 'wycofana' or not s.get('powod'): b('scena wycofana bez oznaczenia albo powodu', f'{w} `{s["id"]}`')
            for k, x in ze_sceny(s):
                if baza(x) not in P: b('identyfikator, którego nie ma', f'{w} `{s["id"]}`.{k} → `{x}`')
    for w in SWIATY:
        R = D.R[w]; wl = {s['id']: s for s in R['struktury']}; od = OrderedDict()
        for q in R.get('odsylacze') or []:
            if q['id'] in od: b('odsyłacz dwa razy', f'{w} `{q["id"]}`')
            od[q['id']] = q
        # 2. odsyłacze
        for i, q in od.items():
            if i not in D.pel: b('odsyłacz donikąd', f'{w} `{i}`: nie ma pełnego wpisu w żadnym rejestrze'); continue
            rw, p = D.pel[i][0]
            if i in wl: b('odsyłacz do własnej struktury', f'{w} `{i}`')
            elif q.get('rejestr') != rw: b('odsyłacz do złego rejestru', f'{w} `{i}`: jest {q.get("rejestr")}, pełny wpis ma {rw}')
            for k in ('pl', 'la', 'strona'):
                if q.get(k) != p.get(k): b('odsyłacz różni się od pełnego wpisu', f'{w} `{i}`.{k}: „{q.get(k)}”, a w {rw} „{p.get(k)}”')
        ma = {q['id']: q for q in D.odsylacze(w)}
        for i in ma:
            if i not in od: b('brak odsyłacza', f'{w} `{i}`: jest w scenach albo polach wpisów, a nie ma ani wpisu, ani odsyłacza (--popraw)')
        for i, q in od.items():
            if i in D.pel and i not in wl:
                if i not in ma: b('zbędny odsyłacz', f'{w} `{i}`: nic się do niego nie odwołuje (--popraw)')
                elif (q.get('sceny') or [], q.get('przy') or []) != (ma[i].get('sceny') or [], ma[i].get('przy') or []): b('odsyłacz: nieaktualne `sceny` albo `przy`', f'{w} `{i}` (--popraw)')
        # 3. wpisy
        rodz = defaultdict(list)
        for s in R['struktury']:
            i = s['id']; rodz[s.get('rodzic')].append(s)
            for k in OBOWIAZKOWE:
                if k not in s or s[k] in ('', []) and k != 'sceny': b('brak pola we wpisie', f'{w} `{i}`: {k}')
            for pole, x in odnosniki(s, w):
                if baza(x) not in P: b('identyfikator, którego nie ma', f'{w} `{i}`.{pole} → `{x}`')
                elif baza(x) == i and not pole.startswith(('neurony', 'przebieg')): b('wpis wskazuje sam siebie', f'{w} `{i}`.{pole}')
            x, dr = s.get('rodzic'), {i}
            while x and x in P and x not in dr: dr.add(x); x = P[x].get('rodzic')
            if x in dr and x is not None: b('pętla w drzewie', f'{w} `{i}`')
            if bool(s.get('grupa')) != bool(s.get('czesci')): b('grupa bez części albo części bez grupy', f'{w} `{i}`')
            for k in ('strona', 'strona_dod'):
                if s.get(k) and not all(re.fullmatch(STRONA, c) for c in s[k].split('; ')): b('zapis strony', f'{w} `{i}`.{k}: „{s[k]}”')
            o = s.get('okolica')
            if o not in D.sc: b('okolica, której nie ma', f'{w} `{i}` → `{o}`')
            G = {x for L in D.gdzie.get(i, {}).values() for x in L}; rodz_scen = {D.sc[x][0][1] for x in G}
            if o in D.sc and o not in G and not any(x in G for x in D.widoki.get(o, [])): b('struktury nie ma na liście jej okolicy ani w jej widokach', f'{w} `{i}`: `{o}`')
            if not G: b('struktura bez sceny', f'{w} `{i}`')
            if lista(s.get('sceny')) != D.sceny_struktury(w, s): b('nieaktualne pole `sceny`', f'{w} `{i}` (--popraw)')
            trzyd = s.get('gdzie') in ('3d', 'oba'); ma = {(True, True): 'oba', (True, False): '3d', (False, True): 'schemat'}.get((bool(rodz_scen & {'okolice3d', 'widoki'}), 'schematy' in rodz_scen))
            if G and s.get('gdzie') != ma: b('pole `gdzie` niezgodne ze scenami', f'{w} `{i}`: jest „{s.get("gdzie")}”, ze scen wychodzi „{ma}”')
            if o in D.sc and (D.sc[o][0][1] != 'okolice3d') if trzyd else (o in D.sc and D.sc[o][0][1] != 'schematy'): b('okolica główna innego rodzaju niż `gdzie`', f'{w} `{i}`: `{o}`')
            if trzyd != (s.get('model') is not None): b('pole `model` niezgodne z `gdzie`', f'{w} `{i}`: gdzie={s.get("gdzie")}, model={s.get("model")}')
            if lista(s.get('wspolne')) != WS.get(i, []): b('nieaktualne pole `wspolne`', f'{w} `{i}`: jest {s.get("wspolne")}, z odsyłaczy wychodzi {WS.get(i, [])} (--popraw)')
            for k, sl in SLOWA.items():
                for x in lista(s.get(k)):
                    if x not in sl: b(f'słowo spoza słownika: {k}', f'{w} `{i}`: „{x}”')
        for r, L in rodz.items():
            if [s['kolej'] for s in sorted(L, key=lambda s: s['kolej'])] != list(range(1, len(L) + 1)): b('`kolej` rodzeństwa nie jest 1, 2, 3…', f'{w}, dzieci `{r}` (--popraw)')
        # 5. opis pól
        O = R['opis']; pola = O.get('pola') or {}; uz = {k for s in R['struktury'] for k in s}
        for k in sorted(uz - set(pola)): b('pole nieopisane w `opis`', f'rejestr_{w}.json: {k}')
        for k in sorted({k for q in od.values() for k in q} - {'id', 'pl', 'la', 'strona'}):
            if f'„{k}”' not in str(pola.get('odsylacze')): b('pole nieopisane w `opis`', f'rejestr_{w}.json, odsyłacze: {k}')
        if (O.get('liczba'), O.get('liczba_odsylaczy')) != (len(R['struktury']), len(od)): b('nieaktualny licznik w `opis`', f'rejestr_{w}.json (--popraw)')
        # sceny
        S = D.S[w]; O = S['opis']; pola = O.get('pola') or {}
        for k in sorted({k for l in [*LISTY, 'wycofane'] for s in S.get(l) or [] for k in s} - set(pola)): b('pole nieopisane w `opis`', f'sceny_{w}.json: {k}')
        if dict(O.get('liczby') or {}) | licznik_scen(S) != dict(O.get('liczby') or {}): b('nieaktualny licznik w `opis`', f'sceny_{w}.json (--popraw)')
        for x in [*(O.get('schematy_w_innych_plikach') or []), *(O.get('widoki_w_innych_plikach') or [])]:
            wp = {f'sceny_{v}.json': s for v, _, s in D.sc.get(x['id'], [])}
            if x.get('plik') not in wp: b('`schematy_w_innych_plikach` wskazuje zły plik', f'{w} `{x["id"]}` → {x.get("plik")}')
            elif any(x.get(k) != wp[x['plik']].get(k) for k in ('tytul', 'kolejnosc')): b('`schematy_w_innych_plikach`: inny tytuł albo fala', f'{w} `{x["id"]}`')
        juz = set()
        for l in LISTY:
            for s in S.get(l) or []:
                i = s['id']; st = s['struktury']
                if i in juz: b('scena dwa razy w jednym pliku', f'{w} `{i}`')
                juz.add(i)
                zly_id = i[:2] in ('o-', 's-') if l == 'widoki' and s.get('z_okolicy') else i[:2] != ('o-' if l == 'okolice3d' else 's-')      # widok z pliku okolicy ma jej identyfikator, bez „s-”
                if zly_id or (s.get('forma') == '3d') != (l == 'okolice3d') or (s.get('forma') == 'widok') != (l == 'widoki') or (s.get('rodzaj') == 'widok') != (l == 'widoki'): b('scena na złej liście', f'{w} `{i}`')
                if l == 'widoki' and (D.sc.get(s.get('okolica')) or [(0, 0)])[0][1] != 'okolice3d': b('widok bez okolicy 3D', f'{w} `{i}`: {s.get("okolica")}')
                if l == 'widoki' and not s.get('styl'): b('brak pola w scenie', f'{w} `{i}`: styl')
                if l == 'okolice3d' and lista(s.get('widoki')) != D.widoki.get(i, []): b('nieaktualne pole `widoki` przy okolicy', f'{w} `{i}` (--popraw)')
                for k in SCENA_OBOWIAZKOWE:
                    if s.get(k) in (None, '', []) and not (k == 'ryciny' and s.get('uklad_z_opisu')): b('brak pola w scenie', f'{w} `{i}`: {k}' + (' (albo `uklad_z_opisu`, gdy Bochenek nie ma ryciny)' if k == 'ryciny' else ''))
                for k, sl in SLOWA_SCEN.items():
                    if s.get(k) is not None and s[k] not in sl: b(f'słowo spoza słownika: {k}', f'{w} `{i}`: „{s[k]}”')
                for k in ('struktury', 'podpisy', 'wlasne', 'przechodzace', 'dopisane'):
                    if len(set(lista(s.get(k)))) != len(lista(s.get(k))): b('powtórka na liście sceny', f'{w} `{i}`.{k}')
                for k, x in ze_sceny(s):
                    if baza(x) not in P: b('identyfikator, którego nie ma', f'{w} `{i}`.{k} → `{x}`')
                    elif x not in st: b('struktura w polu sceny, a nie na jej liście', f'{w} `{i}`.{k}: `{x}`')
                if l == 'okolice3d':
                    if set(s['wlasne']) | set(s['przechodzace']) != set(st) or set(s['wlasne']) & set(s['przechodzace']): b('`wlasne` i `przechodzace` nie dzielą listy na dwie części', f'{w} `{i}`')
                for k in DO_SCEN:
                    for x in lista(s.get(k)):
                        if x not in D.sc: b('odwołanie do sceny, której nie ma', f'{w} `{i}`.{k} → `{x}`' + (' (wycofana)' if x in wyc else ''))
                        elif k in ('schematy', 'schematy_z_innych_plikow') and D.sc[x][0][1] != 'schematy': b('na liście schematów stoi coś innego', f'{w} `{i}`.{k} → `{x}`')
    # 4. sceny wspólne
    for i, wp in D.sc.items():
        gl = [(w, s) for w, _, s in wp if 'plik_glowny' not in s]
        if len(gl) != 1: b('scena wspólna: ma być jeden plik główny', f'`{i}`: bez pola `plik_glowny` są {", ".join(w for w, _ in gl) or "żadne"}'); continue
        gw, g = gl[0]; inne = [(w, s) for w, _, s in wp if s is not g]
        for w, s in inne:
            if s['plik_glowny'] != f'sceny_{gw}.json': b('scena wspólna: zły `plik_glowny`', f'{w} `{i}`: {s["plik_glowny"]}, a gospodarzem jest {gw}')
            for k in WSPOLNA_TRESC:
                if s.get(k) != g.get(k): b('scena wspólna: inna treść niż w pliku głównym', f'{w} `{i}`.{k} (--popraw bierze z {gw})')
            if [x for x in g['struktury'] if x not in s['struktury']] or set(s['struktury']) - set(g['struktury']) != set(s.get('dopisane') or []): b('scena wspólna: lista to nie „lista główna + dopisane”', f'{w} `{i}` (--popraw)')
            if w not in lista(g.get('wspolny')): b('scena wspólna: gospodarz nie wymienia pliku w `wspolny`', f'{gw} `{i}`: {w}')
    for i, wp in D.pel.items():
        s = wp[0][1]; o = s.get('okolica')
        if str(o)[:2] == 'o-' and o in D.sc and D.sc[o][0][1] == 'okolice3d' and any(i in x['struktury'] for _, _, x in D.sc[o]) and not any(i in x['wlasne'] for _, _, x in D.sc[o]): b('struktury nie ma we `wlasne` jej okolicy', f'{wp[0][0]} `{i}`: `{o}`')
    for i, wp in D.sc.items():
        if i[:2] == 'o-' and not any(P[baza(x)].get('model') in ('jest', 'częściowo') for _, _, s in wp for x in s['struktury'] if baza(x) in P): u('okolica bez żadnej gotowej bryły – wszystko do policzenia', f'`{i}`')
    for i, s in P.items():
        for n in lista(s.get('inne_pl')):
            j = nazwa.get(n.lower())
            if j and j != i: u('druga nazwa jest nazwą innej struktury (w szukaniu trafią obie)', f'„{n}”: druga nazwa `{i}`, nazwa `{j}`')
    # pliki .md
    for w in SWIATY:
        f = D.kat / f'rejestr_{w}.md'
        if not f.exists() or f.read_text(encoding='utf-8') != md(D, w): b('plik .md niezgodny z .json', f'{f.name} (--popraw)')


def licznik_scen(S):
    return {'okolice3d': len(S['okolice3d']), 'widoki': len(S.get('widoki') or []), 'schematy': len(S['schematy']), 'w_tym_z_innych_plikow': sum('plik_glowny' in s for s in S['schematy']), 'wycofane': len(S.get('wycofane') or [])}


# ---------------------------------------------------------------------------- to, co wynika z reszty

def wstaw(s, pole, wart, po):
    """zmienia pole na miejscu, a nowe wstawia za pierwszym znalezionym z listy `po`"""
    if pole in s: s[pole] = wart; return
    k = list(s); j = next((k.index(p) + 1 for p in po if p in k), len(k)); stare = dict(s); s.clear()
    for a in [*k[:j], pole, *k[j:]]: s[a] = wart if a == pole else stare[a]


def popraw(D):
    for i, wp in D.sc.items():
        gl = [(w, s) for w, _, s in wp if 'plik_glowny' not in s]
        if len(gl) != 1: continue
        g = gl[0][1]
        for w, _, s in wp:
            if s is g: continue
            for k in WSPOLNA_TRESC:
                if k in g: s[k] = json.loads(json.dumps(g[k]))
            s['struktury'] = [*s['struktury'], *(x for x in g['struktury'] if x not in s['struktury'])]; s['dopisane'] = [x for x in s['struktury'] if x not in g['struktury']]
    D.licz()
    for i, wp in D.sc.items():
        for _, l, s in wp:
            if l != 'okolice3d': continue
            if D.widoki.get(i): wstaw(s, 'widoki', D.widoki[i], ['struktury'])
            else: s.pop('widoki', None)
    for w in SWIATY: D.R[w]['odsylacze'] = D.odsylacze(w)
    WS = D.wspolne()
    for w in SWIATY:
        rodz = defaultdict(list)
        for s in D.R[w]['struktury']:
            s['sceny'] = D.sceny_struktury(w, s); rodz[s.get('rodzic')].append(s)
            if WS.get(s['id']): wstaw(s, 'wspolne', WS[s['id']], ['nerwy', 'dokad', 'skad', 'wlokna', 'okolica'])
            else: s.pop('wspolne', None)
        for L in rodz.values():
            for n, s in enumerate(sorted(L, key=lambda s: s['kolej']), 1): s['kolej'] = n
        O = D.R[w]['opis']; wstaw(O, 'liczba', len(D.R[w]['struktury']), ['zrodlo', 'co']); wstaw(O, 'liczba_odsylaczy', len(D.R[w]['odsylacze']), ['liczba']); D.S[w]['opis'].setdefault('liczby', {}).update(licznik_scen(D.S[w]))
    D.licz()
    for w in SWIATY:
        for p, X in (('rejestr', D.R), ('sceny', D.S)): zapisz(D.kat / f'{p}_{w}.json', tekst(X[w]))
        zapisz(D.kat / f'rejestr_{w}.md', md(D, w))


def tekst(d):
    """układ plików: `opis` z wcięciami, potem po jednym wpisie w wierszu"""
    cz = [' "opis": ' + json.dumps(v, ensure_ascii=False, indent=1).replace('\n', '\n ') if k == 'opis' else f' "{k}": [\n' + ',\n'.join('  ' + json.dumps(x, ensure_ascii=False) for x in v) + '\n ]' for k, v in d.items()]
    return '{\n' + ',\n'.join(cz) + '\n}\n'


def zapisz(f, t):
    if not f.exists() or f.read_text(encoding='utf-8') != t: f.write_text(t, encoding='utf-8'); print('zapisano', f.name)


def md(D, w):
    """rejestr jako drzewo do czytania"""
    R = D.R[w]; nag, _, tom = NAZWY[w]; L = R['struktury']; wl = {s['id'] for s in L}; dz = defaultdict(list)
    for s in L: dz[s['rodzic'] if s.get('rodzic') in wl else None].append(s)
    for x in dz.values(): x.sort(key=lambda s: s['kolej'])
    ile = lambda s: 1 + sum(ile(x) for x in dz[s['id']])
    strona = lambda t: '; '.join(c.replace(tom + ', ', '', 1) if c.startswith(tom + ', ') else c for c in t.split('; '))

    def wiersz(s, gl):
        c = [s['pl'] + (f' – *{s["la"]}*' if s.get('la') else ''), strona(s['strona']), f'p{s["poziom"]}', {'oba': '3D+S', '3d': '3D', 'schemat': 'S'}[s['gdzie']]]
        if s.get('warstwa') is not None: c.append(f'warstwa {s["warstwa"]}')
        if s.get('wlokna'): c.append(', '.join(s['wlokna']))
        if s.get('segmenty'): c.append(str(s['segmenty']))
        if s.get('seria'): c.append(f'×{len(s["seria"])}')
        if s.get('plec'): c.append({'m': 'tylko mężczyźni', 'k': 'tylko kobiety'}[s['plec']])
        if s.get('nazwa_spoza_podrecznika'): c.append('nazwa spoza podręcznika')
        if s.get('grupa'): c.append('nazwa zbiorcza')
        elif s.get('model'): c.append({'jest': 'bryła jest', 'częściowo': 'bryła częściowa', 'brak': 'bryły brak', 'nie dotyczy': 'miejsce'}[s['model']])
        return '  ' * gl + '- ' + ' · '.join([*c, f'`{s["id"]}`'])

    def drzewo(s, gl=0):
        W = [wiersz(s, gl)]
        for x in dz[s['id']]: W += drzewo(x, gl + 1)
        return W
    od = R.get('odsylacze') or []
    m = [f'# Rejestr struktur: {nag}', '', f'{len(L)} struktur z pełnym wpisem – to samo co w `rejestr_{w}.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_{w}.json`' + (' (tryb Zmysły)' if w in ZMYSLY else '') + f'. Na końcu odsyłacze ({len(od)}): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.', '',
         f'Jak czytać wiersz: nazwa polska – *łacińska* · strona ({"tom " + tom[3:]} Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie. „3D” obejmuje też widoki okolic.', '',
         'Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.', '', '| Część | struktur |', '|---|---|']
    cz, tr, drobne = [], [], [s for s in dz[None] if ile(s) < 5]
    for s in dz[None]:
        if s in drobne: continue
        cz.append(f'| {s["pl"]} | {ile(s)} |')
        if ile(s) > max(40, len(L) / 2):                                   # jedno wielkie drzewo: gałęzie główne dostają własne nagłówki
            tr += [f'## {s["pl"]}', '', wiersz(s, 0), *(y for x in dz[s['id']] if ile(x) < 5 for y in drzewo(x, 1)), '']
            for x in dz[s['id']]:
                if ile(x) >= 5: cz.append(f'| – {x["pl"]} | {ile(x)} |'); tr += [f'### {x["pl"]}', '', *drzewo(x), '']
        else: tr += [f'## {s["pl"]}', '', *drzewo(s), '']
    if drobne: cz.append(f'| pozostałe | {sum(map(ile, drobne))} |'); tr += ['## pozostałe', '', *(y for s in drobne for y in drzewo(s)), '']
    m += [*cz, '', *tr]
    if od:
        m += ['## Odsyłacze', '', 'Pełny wpis jest w rejestrze podanym w nagłówku.', '']
        for v in SWIATY:
            x = [q for q in od if q['rejestr'] == v]
            if x: m += [f'### {NAZWY[v][0]}: `rejestr_{v}.json` ({len(x)})', '', *(f'- {q["pl"]}' + (f' – *{q["la"]}*' if q.get('la') else '') + f' · {q["strona"]} · `{q["id"]}`' for q in x), '']
    return '\n'.join(m).rstrip() + '\n'


# ---------------------------------------------------------------------------- zestawienie

def liczby(D):
    """tabela: świat, wpisy, odsyłacze, okolice i schematy według fal, widoki; scena wspólna liczy się raz, u gospodarza"""
    gosp = {i: next(w for w, _, s in wp if 'plik_glowny' not in s) for i, wp in D.sc.items()}; suma = defaultdict(list)
    f = lambda L: f'{len(L)} ({"/".join(str(sum(s["kolejnosc"] == n for s in L)) for n in (1, 2, 3))})'
    print('| świat | pełne wpisy | odsyłacze | okolice 3D (fale 1/2/3) | widoki | schematy (fale 1/2/3) | wycofane |\n|---|---|---|---|---|---|---|')
    for w in SWIATY:
        x = {l: [s for s in D.S[w].get(l) or [] if gosp[s['id']] == w] for l in LISTY}; x['wycofane'] = D.S[w].get('wycofane') or []
        for l, L in x.items(): suma[l] += L
        print(f'| {w} | {len(D.R[w]["struktury"])} | {len(D.R[w]["odsylacze"])} | {f(x["okolice3d"])} | {len(x["widoki"])} | {f(x["schematy"])} | {len(x["wycofane"])} |')
    print(f'| **razem** | {sum(len(R["struktury"]) for R in D.R.values())} | {sum(len(R["odsylacze"]) for R in D.R.values())} | {f(suma["okolice3d"])} | {len(suma["widoki"])} | {f(suma["schematy"])} | {len(suma["wycofane"])} |')


def main():
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    A.add_argument('--popraw', action='store_true', help='przelicz pola wynikowe i pliki .md'); A.add_argument('--liczby', action='store_true'); A.add_argument('--dane', default=str(DANE)); A.add_argument('--ile', type=int, default=12, help='ile przykładów każdego błędu wypisać (0 – wszystkie)')
    a = A.parse_args(); D = Dane(a.dane)
    if a.liczby: liczby(D); return 0
    if a.popraw: popraw(D); D = Dane(a.dane)
    sprawdz(D)
    for naz, X in (('BŁĄD', D.B), ('UWAGA', D.U)):
        g = OrderedDict()
        for k, t in X: g.setdefault(k, []).append(t)
        for k, L in g.items():
            print(f'{naz} {k} ({len(L)})'); n = a.ile or len(L); [print('   ', t) for t in L[:n]]
            if len(L) > n: print(f'    … i {len(L) - n} dalszych (--ile 0 wypisze wszystkie)')
    print(f'{len(D.pel)} struktur z pełnym wpisem, {sum(len(R.get("odsylacze") or []) for R in D.R.values())} odsyłaczy, {len(D.sc)} scen ({", ".join(str(sum(wp[0][1] == l for wp in D.sc.values())) + " " + n for l, n in (("okolice3d", "okolic 3D"), ("widoki", "widoków"), ("schematy", "schematów")))}) · błędów: {len(D.B)} · uwag: {len(D.U)}')
    return 1 if D.B else 0


if __name__ == '__main__':
    sys.exit(main())
