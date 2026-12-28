#!/usr/bin/env python3
"""Kolejka budowy wszystkich scen atlasu (okolice 3D i schematy).

Uruchomienie z katalogu atlasu:   python3 narzedzia/kolejka.py

Czyta:  dane/sceny_*.json, dane/rejestr_*.json (tylko czyta)
Pisze:  dane/kolejka.json, dane/kolejka.md, dane/kolejka_uwagi.md

Scena o tym samym identyfikatorze w kilku plikach to jedna pozycja. Braków w danych skrypt
nie uzupełnia po cichu: wypisuje ostrzeżenie (na ekran i do kolejka_uwagi.md).
Wynik zależy tylko od plików wejściowych: dwa uruchomienia dają to samo.
"""
import json
import re
import sys
from collections import Counter, OrderedDict
from pathlib import Path

ATLAS = Path(__file__).resolve().parent.parent
DANE = ATLAS / 'dane'

# ---------------------------------------------------------------------------- tabele do poprawiania

# kolejność światów w zestawieniach; świat spoza listy trafia na koniec (alfabetycznie)
SWIATY = ['obwodowy', 'pien', 'kresomozgowie', 'miedzymozgowie', 'drogi-opony', 'rdzen', 'mozdzek',
          'oko', 'ucho', 'smak-wech', 'skora']
SWIATY_ZMYSLOW = {'oko', 'ucho', 'smak-wech', 'skora'}

RODZINY = ['Splot', 'Drzewko nerwu', 'Droga', 'Przekrój', 'Tablica powierzchni', 'Mapa skóry',
           'Schemat połączeń', 'Drzewko naczyń', 'Tablica porównawcza', 'Obieg', 'Przekrój narządu']
OKOLICA = 'Okolica 3D'
NIEZNANA = 'do ustalenia'

# tylko oczywiste przypisania: wartość `forma` (małymi literami) -> rodzina
FORMA_RODZINA = {r.lower(): r for r in RODZINY}
FORMA_RODZINA.update({'drzewko': 'Drzewko nerwu', 'połączenia': 'Schemat połączeń'})

# gotowe schematy-wzory (WIZJA.md) i rodziny, które dzięki nim mają wzór – po powstaniu nowych dopisać tutaj
WZORY = {'s-splot-ramienny': 'Splot', 's-nerw-twarzowy': 'Drzewko nerwu', 's-droga-korowo-rdzeniowa': 'Droga'}
RODZINY_Z_WZOREM = set(WZORY.values())

PRACA = ['mała', 'średnia', 'duża']

# zdanie w `uwagi`, które mówi wprost, że scena służy też trybowi Zmysły (pliki bez pola `wspolny`)
TAKZE_ZMYSLY = r'W trybie „Zmysły” ta sama scena|służy trybowi Zmysły|[Ww]spóln\w+ (z trybem Zmysły|ze Zmysłami|z drogami nerwowymi i (ze )?Zmysłami)'

# zdania z pól `uwagi` i `tlo`, które mówią o zależności: (rodzaj, wzorzec)
ZALEZNOSCI = [
    ('brakuje płytki', r'Nowa płytka do|nie ma jeszcze w przekroje|trzeba dorysować|Czwartej płytki'),
    ('kolejność: co przed czym', r'[Nn]ajpierw one|przed nimi|budować po niej|[Bb]uduje się z (dwóch )?gotowych|Składa się z gotowych'),
    ('rozbudowa istniejącego', r'[Rr]ozbudow|[Nn]ie rysować od nowa|już istnieje'),
    ('zbudować raz', r'[Bb]uduje (się|go)( go)? raz|[Zz]budować raz|[Bb]udować raz|[Nn]arysować raz'),
    ('wspólny rysunek lub bryła', r'([Tt]en sam|[Tt]a sama|[Tt]e same|To samo) (rysunek|słupek|zarys|obrys|schemat|przekrój|bryła|płytki|cięcie|miejsce co)'
                                  r'|[Rr]ysunek (wspólny|podstawowy)|przełącznik wspólny|jedna płytka|Tę samą bryłę'
                                  r'|[Ww]spóln[aey] (z|ze) |Plansza wspólna|Wspólna granica'),
    ('korzysta z płytek przekroje.js', r'przekroje\.js'),
]

OSTRZEZENIA = []


def ostrzez(tekst):
    if tekst not in OSTRZEZENIA:
        OSTRZEZENIA.append(tekst)


# ---------------------------------------------------------------------------- wczytywanie

def czytaj(p):
    try:
        return json.loads(p.read_text(encoding='utf-8'))
    except (OSError, ValueError) as e:
        ostrzez(f'{p.name}: nie da się wczytać ({e}) – plik pominięty')
        return None


def lista(x):
    if x is None:
        return []
    return list(x) if isinstance(x, (list, tuple)) else [x]


def bez_powtorek(it):
    return list(OrderedDict.fromkeys(it))


def teksty(x):
    """wszystkie napisy z pola o dowolnym kształcie"""
    if isinstance(x, str):
        return [x]
    if isinstance(x, dict):
        return [t for v in x.values() for t in teksty(v)]
    if isinstance(x, (list, tuple)):
        return [t for v in x for t in teksty(v)]
    return []


def klucz_swiata(s):
    return (SWIATY.index(s), '') if s in SWIATY else (len(SWIATY), s)


def wczytaj_sceny():
    wpisy, opisy = [], {}
    for p in sorted(DANE.glob('sceny_*.json'), key=lambda p: klucz_swiata(p.stem[6:])):
        d = czytaj(p)
        if d is None:
            continue
        if not isinstance(d, dict):
            ostrzez(f'{p.name}: nieznany układ pliku – pominięty')
            continue
        swiat = p.stem[6:]
        if swiat not in SWIATY:
            ostrzez(f'{p.name}: nowy świat „{swiat}” spoza listy SWIATY (stanie na końcu)')
        opisy[swiat] = d.get('opis') or {}
        if not opisy[swiat]:
            ostrzez(f'{p.name}: brak pola `opis`')
        widziane = set()
        for klucz, rodzaj in (('okolice3d', 'okolica 3D'), ('schematy', 'schemat')):
            if klucz not in d:
                ostrzez(f'{p.name}: brak listy `{klucz}`')
            for nr, s in enumerate(lista(d.get(klucz))):
                if not isinstance(s, dict) or not s.get('id'):
                    ostrzez(f'{p.name}: {klucz}[{nr}] bez `id` – pominięte')
                    continue
                if s['id'] in widziane:
                    ostrzez(f'{p.name}: `{s["id"]}` dwa razy w jednym pliku – liczony raz')
                    continue
                widziane.add(s['id'])
                for pole in ('tytul', 'forma', 'kolejnosc', 'praca', 'struktury', 'ryciny'):
                    if s.get(pole) in (None, '', []):
                        ostrzez(f'{p.name}: `{s["id"]}` bez pola `{pole}`')
                wpisy.append({'swiat': swiat, 'plik': p.name, 'rodzaj': rodzaj, 'nr': nr, 's': s})
        for k, v in d.items():
            if k not in ('opis', 'okolice3d', 'schematy') and isinstance(v, list) and any(isinstance(x, dict) and x.get('id') for x in v):
                ostrzez(f'{p.name}: lista `{k}` z polami `id` nie jest liczona (znane: okolice3d, schematy)')
        liczby = opisy[swiat].get('liczby') or {}
        for k in ('okolice3d', 'schematy'):
            if k in liczby and liczby[k] != len(lista(d.get(k))):
                ostrzez(f'{p.name}: `opis.liczby.{k}` = {liczby[k]}, a na liście jest {len(lista(d.get(k)))}')
    return wpisy, opisy


def wczytaj_rejestry():
    pelne, odsylacze = OrderedDict(), {}
    for p in sorted(DANE.glob('rejestr_*.json'), key=lambda p: klucz_swiata(p.stem[8:])):
        d = czytaj(p)
        if not isinstance(d, dict):
            continue
        if 'struktury' not in d:
            ostrzez(f'{p.name}: brak listy `struktury`')
        for x in lista(d.get('struktury')):
            if isinstance(x, dict) and x.get('id'):
                pelne.setdefault(x['id'], []).append((p.name, x))
        for x in lista(d.get('odsylacze')):
            i = x if isinstance(x, str) else x.get('id')
            if i:
                odsylacze.setdefault(i, []).append(p.name)
    return pelne, odsylacze


# ---------------------------------------------------------------------------- scalanie

def zdania(tekst):
    """dzieli na zdania, nie tnąc po skrótach (t. IV, s. 12, n. błędny)"""
    cz = re.split(r'(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ„`])', tekst.strip())
    wyn = []
    for z in cz:
        if wyn and re.search(r'(^|[\s(])(t|s|n|nn|m|mm|g|gg|ż|ok|np|tzw|ryc)\.$', wyn[-1]):
            wyn[-1] += ' ' + z
        elif z:
            wyn.append(z)
    return wyn


def wspomniane(tekst, znane, po_tytule, sam):
    w = [m for m in re.findall(r'(?<![\w-])([os]-[a-z0-9]+(?:-[a-z0-9]+)*)', tekst)]
    for t in re.findall(r'„([^”]+)”', tekst):
        if t in po_tytule:
            w.append(po_tytule[t])
    for m in w:
        if m not in znane:
            ostrzez(f'`{sam}`: w zależności wymieniona scena `{m}`, której nie ma w żadnym pliku')
    return [m for m in bez_powtorek(w) if m != sam and m in znane]


def glowny(wp):
    """wpis, z którego bierzemy tytuł i formę: wskazany przez `plik_glowny`, inaczej z dłuższą listą struktur"""
    for w in wp:
        pg = w['s'].get('plik_glowny')
        if pg:
            for v in wp:
                if v['plik'] == pg:
                    return v
            ostrzez(f'`{w["s"]["id"]}`: `plik_glowny` = {pg}, ale tam tej sceny nie ma')
    return sorted(wp, key=lambda v: (-len(lista(v['s'].get('struktury'))), klucz_swiata(v['swiat'])))[0]


def stan_sceny(ident, rodzaj, okolice_silnika):
    if ident in WZORY:
        return 'gotowa jako wzór'
    if rodzaj == 'okolica 3D':
        plik = ATLAS / 'dane' / 'nerwy' / (ident[2:].replace('-', '_') + '.py')
        return 'jest w postaci podstawowej' if ident in okolice_silnika or plik.exists() else 'do zrobienia'
    if (ATLAS / 'schematy' / 's' / f'{ident}.js').exists():
        ostrzez(f'`{ident}`: plik schematu już istnieje w schematy/s/, choć to nie wzór – stan „jest plik schematu”')
        return 'jest plik schematu'
    return 'do zrobienia'


def bryly_sceny(g, wp, pelne):
    for w in [g] + wp:
        b = w['s'].get('bryly')
        if isinstance(b, dict) and all(k in b for k in ('gotowe', 'częściowe', 'do zbudowania')):
            return OrderedDict((k, b[k]) for k in ('gotowe', 'częściowe', 'do zbudowania', 'miejsca do zaznaczenia') if k in b), 'plik scen'
    ident = g['s']['id']
    ostrzez(f'`{ident}`: brak pełnego pola `bryly` – policzone z pola `model` w rejestrach')
    c = Counter()
    for x in lista(g['s'].get('wlasne') or g['s'].get('struktury')):
        if x in pelne:
            r = pelne[x][0][1]
            if not r.get('grupa'):
                c[r.get('model')] += 1
    return OrderedDict([('gotowe', c['jest']), ('częściowe', c['częściowo']), ('do zbudowania', c['brak'])]), 'rejestry'


def prog(x, progi):
    """liczba progów, które x osiągnął"""
    return sum(1 for p in progi if x >= p)


def trud(p):
    n = p['liczba_struktur']
    praca = PRACA.index(p['praca']) if p['praca'] in PRACA else 1
    if p['rodzaj'] == 'okolica 3D':
        b = p['bryly']
        braki = b['do zbudowania'] + b['częściowe'] / 2
        skl = OrderedDict([('stan', 0 if p['stan'] != 'do zrobienia' else 1), ('struktury', prog(n, (41, 56))),
                           ('praca', praca), ('bryły', prog(braki, (5, 15, 30)))])
    else:
        r = p['rodzina']
        rodz = 0 if r in RODZINY_Z_WZOREM else 1 if r == 'Przekrój' and p['_plytka_jest'] else 2
        skl = OrderedDict([('rodzina', rodz), ('struktury', prog(n, (19, 29))), ('praca', praca),
                           ('od zera', 1 if any(z['rodzaj'] == 'brakuje płytki' for z in p['zaleznosci'] if 'ze_sceny' not in z) else 0)])
    s = sum(skl.values())
    return (1 if s <= 1 else 2 if s <= 3 else 3 if s == 4 else 4), skl


def zbuduj(wpisy, opisy, pelne):
    po_id = OrderedDict()
    for w in wpisy:
        po_id.setdefault(w['s']['id'], []).append(w)
    po_tytule = {}
    for i, wp in po_id.items():
        for w in wp:
            t = str(w['s'].get('tytul') or '')
            po_tytule.setdefault(t, i)
            po_tytule.setdefault(t.split(' – ')[0], i) if ' – ' in t else None

    przywolania = {}  # opis.schematy_w_innych_plikach
    for sw, op in opisy.items():
        for x in lista(op.get('schematy_w_innych_plikach')):
            if isinstance(x, dict) and x.get('id'):
                przywolania.setdefault(x['id'], []).append(sw)
                if x['id'] not in po_id:
                    ostrzez(f'sceny_{sw}.json: `opis.schematy_w_innych_plikach` wymienia `{x["id"]}`, której nie ma w żadnym pliku')

    okolice_silnika = set()
    if (DANE / 'nerwy' / 'okolice.json').exists():
        okolice_silnika = set(czytaj(DANE / 'nerwy' / 'okolice.json') or {})
    else:
        ostrzez('brak dane/nerwy/okolice.json – stan okolic ustalany tylko po plikach .py')

    poz = OrderedDict()
    for ident, wp in po_id.items():
        g = glowny(wp)
        kol_wp = [g] + [w for w in wp if w is not g]
        s = g['s']
        rodzaje = bez_powtorek(w['rodzaj'] for w in kol_wp)
        if len(rodzaje) > 1:
            ostrzez(f'`{ident}`: raz okolica, raz schemat – przyjęto {rodzaje[0]}')
        rodzaj = rodzaje[0]
        struktury = bez_powtorek(x for w in kol_wp for x in lista(w['s'].get('struktury')))
        fale = [w['s']['kolejnosc'] for w in kol_wp if isinstance(w['s'].get('kolejnosc'), int)]
        prace = [w['s']['praca'] for w in kol_wp if w['s'].get('praca') in PRACA]
        for w in kol_wp:
            if w['s'].get('praca') not in PRACA + [None]:
                ostrzez(f'`{ident}`: nieznana wielkość pracy „{w["s"]["praca"]}”')
        adnotacje = []
        if len(set(fale)) > 1:
            adnotacje.append('pliki podają różne fale: ' + ', '.join(f'{w["swiat"]} {w["s"].get("kolejnosc")}' for w in kol_wp) + ' – przyjęta najniższa')
        if len(set(prace)) > 1:
            adnotacje.append('pliki podają różną wielkość pracy: ' + ', '.join(f'{w["swiat"]} {w["s"].get("praca")}' for w in kol_wp) + ' – przyjęta największa')
        for w in kol_wp:
            if 'kolejnosc_w_pliku_glownym' in w['s']:
                adnotacje.append(f'sceny_{w["swiat"]}: w pliku głównym fala {w["s"]["kolejnosc_w_pliku_glownym"]}, tutaj {w["s"].get("kolejnosc")}')
            if w['s'].get('praca_uwaga'):
                adnotacje.append(f'{w["swiat"]}, o wielkości pracy: {w["s"]["praca_uwaga"]}')

        formy = bez_powtorek(w['s'].get('forma') for w in kol_wp if w['s'].get('forma'))
        if rodzaj == 'okolica 3D':
            rodzina = OKOLICA
            if any(str(f).lower() != '3d' for f in formy):
                ostrzez(f'`{ident}`: okolica z formą inną niż 3d: {formy}')
        else:
            trafione = bez_powtorek(FORMA_RODZINA[str(f).lower()] for f in formy if str(f).lower() in FORMA_RODZINA)
            rodzina = trafione[0] if len(trafione) == 1 else NIEZNANA
            if len(trafione) > 1:
                adnotacje.append('pliki przypisują różne rodziny: ' + ', '.join(trafione))
            elif trafione and str(s.get('forma')).lower() not in FORMA_RODZINA:
                adnotacje.append(f'rodzina z formy w drugim pliku (w głównym: „{s.get("forma")}”)')

        wspolny = bez_powtorek(x for w in kol_wp for x in lista(w['s'].get('wspolny')))
        for x in wspolny:
            if x not in SWIATY and x != 'zmysly':
                ostrzez(f'`{ident}`: nieznana wartość w `wspolny`: {x!r}')
        swiaty = [w['swiat'] for w in kol_wp] + [x for x in wspolny if x in SWIATY] + przywolania.get(ident, [])
        swiaty = sorted(set(swiaty), key=klucz_swiata)

        zm, un = False, False
        for w in kol_wp:
            t = w['s'].get('tryb')
            if t == 'zmysly':
                zm = True
            else:
                if t not in (None, 'uklad'):
                    ostrzez(f'`{ident}`: nieznany tryb „{t}”')
                if t is None and w['swiat'] in SWIATY_ZMYSLOW:
                    ostrzez(f'sceny_{w["swiat"]}.json: `{ident}` bez pola `tryb` – przyjęto „zmysły”, bo to plik zmysłu')
                    zm = True
                else:
                    un = True
        zm = zm or 'zmysly' in wspolny
        if not zm and any(re.search(TAKZE_ZMYSLY, t) for w in kol_wp for t in teksty(w['s'].get('uwagi'))):
            zm = True
            adnotacje.append('tryb „zmysły” dopisany na podstawie zdania w uwagach')
        tryb = 'oba' if zm and un else 'zmysły' if zm else 'układ nerwowy'

        ryciny = OrderedDict()
        for w in kol_wp:
            for r in lista(w['s'].get('ryciny')):
                ryciny.setdefault(json.dumps(r, ensure_ascii=False, sort_keys=True), r)
        strony = OrderedDict((w['swiat'], w['s']['strony']) for w in kol_wp if w['s'].get('strony'))

        p = OrderedDict([
            ('id', ident), ('rodzaj', rodzaj), ('tryb', tryb), ('swiat', g['swiat']), ('swiaty', swiaty),
            ('pliki', sorted((w['plik'] for w in kol_wp), key=lambda f: klucz_swiata(f[6:-5]))),
            ('tytul', s.get('tytul')), ('forma', s.get('forma')),
        ])
        if len(formy) > 1:
            p['formy_w_plikach'] = OrderedDict((w['plik'], w['s'].get('forma')) for w in kol_wp)
        p['rodzina'] = rodzina
        p['fala'] = min(fale) if fale else None
        p['praca'] = max(prace, key=PRACA.index) if prace else None
        p['liczba_struktur'] = len(struktury)
        if rodzaj == 'okolica 3D':
            p['bryly'], zr = bryly_sceny(g, kol_wp, pelne)
            if zr != 'plik scen':
                p['bryly_zrodlo'] = zr
        p['strony'] = strony or None
        p['ryciny'] = list(ryciny.values())
        p['stan'] = stan_sceny(ident, rodzaj, okolice_silnika)
        p['zaleznosci'] = []
        p['adnotacje'] = adnotacje
        p['_wp'] = kol_wp
        p['_struktury'] = struktury
        p['_plytka_jest'] = False
        poz[ident] = p

    zaleznosci(poz, opisy, po_tytule)

    for p in poz.values():
        p['trud'], p['trud_skladniki'] = trud(p)
    return poz


def zaleznosci(poz, opisy, po_tytule):
    def dodaj(ident, z):
        if not any(a['rodzaj'] == z['rodzaj'] and a['tekst'] == z['tekst'] and a.get('ze_sceny') == z.get('ze_sceny') for a in poz[ident]['zaleznosci']):
            poz[ident]['zaleznosci'].append(z)

    zwrotne = []
    for ident, p in poz.items():
        for w in p['_wp']:
            s = w['s']
            for pole in ('uwagi', 'tlo'):
                for t in teksty(s.get(pole)):
                    for zd in (zdania(t) if pole == 'uwagi' else [t]):
                        if ('przekroje.js' in zd and 'Nowa płytka' not in zd) or 'płytka co w' in zd:
                            p['_plytka_jest'] = True
                        for rodzaj, wz in ZALEZNOSCI:
                            if re.search(wz, zd) or (rodzaj == 'wspólny rysunek lub bryła' and 'płytka co w' in zd):
                                m = wspomniane(zd, poz, po_tytule, ident)
                                z = OrderedDict([('rodzaj', rodzaj), ('tekst', zd), ('plik', w['plik'])])
                                if m:
                                    z['sceny'] = m
                                dodaj(ident, z)
                                if rodzaj in ('zbudować raz', 'wspólny rysunek lub bryła', 'najpierw coś innego'):
                                    for inny in m:
                                        zwrotne.append((inny, rodzaj, zd, w['plik'], ident))
                                break
            if s.get('gotowe'):
                dodaj(ident, OrderedDict([('rodzaj', 'rozbudowa istniejącego'), ('tekst', f'już istnieje: {s["gotowe"]}'), ('plik', w['plik'])]))
            for inny in lista(s.get('wspolna_bryla_z')):
                if inny not in poz:
                    ostrzez(f'`{ident}`: `wspolna_bryla_z` wskazuje nieistniejącą scenę `{inny}`')
                    continue
                dodaj(ident, OrderedDict([('rodzaj', 'zbudować raz'), ('tekst', f'wspólna bryła z {inny}'), ('plik', w['plik']), ('sceny', [inny])]))
                zwrotne.append((inny, 'zbudować raz', f'wspólna bryła z {inny}', w['plik'], ident))
    for sw, op in opisy.items():
        t = op.get('wspolny_rysunek')
        for zd in re.split(r';\s+', t) if isinstance(t, str) else []:
            m = wspomniane(zd, poz, po_tytule, '')
            for ident in m:
                inne = [x for x in m if x != ident]
                dodaj(ident, OrderedDict([('rodzaj', 'wspólny rysunek lub bryła'), ('tekst', zd), ('plik', f'sceny_{sw}.json'), ('sceny', inne)]))
    for cel, rodzaj, zd, plik, zrodlo in zwrotne:
        dodaj(cel, OrderedDict([('rodzaj', rodzaj), ('tekst', zd), ('plik', plik), ('ze_sceny', zrodlo)]))


# ---------------------------------------------------------------------------- wynik: kolejka

def tabela(naglowek, wiersze):
    w = ['| ' + ' | '.join(str(x) for x in naglowek) + ' |', '|' + '---|' * len(naglowek)]
    w += ['| ' + ' | '.join(str(x).replace('|', '/') for x in r) + ' |' for r in wiersze]
    return '\n'.join(w)


def krzyz(poz, klucz, porzadek, nazwa, fale):
    """wiersze: wartości klucza; kolumny: fale"""
    obecne = [k for k in porzadek if any(klucz(p) == k for p in poz)]
    obecne += sorted({klucz(p) for p in poz} - set(porzadek), key=str)
    wier = []
    for k in obecne:
        g = [p for p in poz if klucz(p) == k]
        wier.append([k] + [sum(p['fala'] == f for p in g) for f in fale] + [len(g), sum(p['stan'] == 'gotowa jako wzór' for p in g)])
    wier.append(['**razem**'] + [sum(p['fala'] == f for p in poz) for f in fale] + [len(poz), sum(p['stan'] == 'gotowa jako wzór' for p in poz)])
    return tabela([nazwa] + [f'fala {f}' if f is not None else 'bez fali' for f in fale] + ['razem', 'w tym gotowe'], wier)


def rachunek(wpisy, poz):
    pliki = bez_powtorek(w['plik'] for w in wpisy)
    w = []
    for f in pliki:
        o = sum(x['plik'] == f and x['rodzaj'] == 'okolica 3D' for x in wpisy)
        s = sum(x['plik'] == f and x['rodzaj'] == 'schemat' for x in wpisy)
        w.append([f, o, s, o + s])
    o, s = sum(x[1] for x in w), sum(x[2] for x in w)
    w.append(['**suma wpisów w plikach**', o, s, o + s])
    po = Counter(len(p['_wp']) for p in poz.values())
    nad = {r: sum(len(p['_wp']) - 1 for p in poz.values() if p['rodzaj'] == r) for r in ('okolica 3D', 'schemat')}
    w.append(['powtórki (ta sama scena w kolejnym pliku)', -nad['okolica 3D'], -nad['schemat'], -(nad['okolica 3D'] + nad['schemat'])])
    wo = sum(p['rodzaj'] == 'okolica 3D' for p in poz.values())
    w.append(['**pozycje w kolejce**', wo, len(poz) - wo, len(poz)])
    zgadza = o - nad['okolica 3D'] == wo and s - nad['schemat'] == len(poz) - wo
    if not zgadza:
        ostrzez('RACHUNEK SIĘ NIE ZGADZA: suma wpisów minus powtórki ≠ liczba pozycji')
    opis = ', '.join(f'{n} scen w {k} plikach' for k, n in sorted(po.items()) if k > 1)
    return tabela(['plik', 'okolice 3D', 'schematy', 'razem'], w) + f'\n\nPowtórki: {opis or "brak"}. Rachunek: {o + s} − {nad["okolica 3D"] + nad["schemat"]} = {len(poz)}.'


WZOR_TRUDU = """**`trud` 1–4** to suma punktów z cech, które da się policzyć z plików:

| cecha | schemat | okolica 3D |
|---|---|---|
| wzór / stan | rodzina z gotowym wzorem (__WZORY__) 0 · „Przekrój” z płytką, która już jest w `przekroje.js` 1 · każda inna rodzina i „do ustalenia” 2 | jest w postaci podstawowej 0 · do zrobienia 1 |
| liczba struktur | do 18: 0 · 19–28: 1 · od 29: 2 | do 40: 0 · 41–55: 1 · od 56: 2 |
| praca według autora | mała 0 · średnia 1 · duża 2 | mała 0 · średnia 1 · duża 2 |
| budowanie od zera | brak potrzebnej płytki przekroju (zapisany w pliku) +1 | bryły do zbudowania + połowa częściowych: poniżej 5: 0 · od 5: 1 · od 15: 2 · od 30: 3 |

Suma 0–1 → **trud 1**, 2–3 → **2**, 4 → **3**, 5 i więcej → **4**. Schemat z `trud` 1 jest więc zawsze w rodzinie z gotowym wzorem albo na gotowej płytce."""


def markdown(poz, wpisy):
    P = list(poz.values())
    fale = sorted({p['fala'] for p in P}, key=lambda f: (f is None, f or 0))
    nr = {p['id']: n for n, p in enumerate(P, 1)}
    ok = [p for p in P if p['rodzaj'] == 'okolica 3D']
    sch = [p for p in P if p['rodzaj'] == 'schemat']
    m = ['# Kolejka budowy scen atlasu', '',
         'Plik generowany: `python3 narzedzia/kolejka.py` (z katalogu atlasu). Nie poprawiać ręcznie. Pełne dane: `kolejka.json`; niezgodności do rewizji: `kolejka_uwagi.md`.', '',
         f'**{len(P)} pozycji: {len(ok)} okolic 3D i {len(sch)} schematów.** Gotowe jako wzór: {sum(p["stan"] == "gotowa jako wzór" for p in P)}; '
         f'okolice w postaci podstawowej: {sum(p["stan"] == "jest w postaci podstawowej" for p in P)}; do zrobienia od początku: {sum(p["stan"] == "do zrobienia" for p in P)}.',
         '', '## Rachunek', '', rachunek(wpisy, poz), '']
    m += ['## Świat × fala', '', 'Scena wspólna liczy się raz, w świecie głównym (`swiat`).', '']
    for tyt, g in (('Okolice 3D', ok), ('Schematy', sch)):
        m += [f'### {tyt}', '', krzyz(g, lambda p: p['swiat'], SWIATY, 'świat', fale), '']
    m += ['## Rodzina × fala', '', krzyz(P, lambda p: p['rodzina'], [OKOLICA] + RODZINY + [NIEZNANA], 'rodzina', fale), '']
    m += ['## Tryb', '', tabela(['tryb', 'okolice 3D', 'schematy'], [[t, sum(p['tryb'] == t for p in ok), sum(p['tryb'] == t for p in sch)] for t in ('układ nerwowy', 'zmysły', 'oba')]), '']

    m += ['## Trud', '', WZOR_TRUDU.replace('__WZORY__', ', '.join(sorted(RODZINY_Z_WZOREM))), '', '### Rozkład', '']
    m += [tabela(['trud', 'okolice 3D', 'schematy', 'razem'] + [f'fala {f}' for f in fale],
                 [[t, sum(p['trud'] == t for p in ok), sum(p['trud'] == t for p in sch), sum(p['trud'] == t for p in P)]
                  + [sum(p['trud'] == t and p['fala'] == f for p in P) for f in fale] for t in (1, 2, 3, 4)]), '']
    m += [krzyz(P, lambda p: p['trud'], [1, 2, 3, 4], 'trud', fale), '']
    m += ['### Po 10 przykładów z każdej klasy', '', 'Wybrane równo z całej klasy (po identyfikatorze), bez gotowych wzorów. „pkt” = punkty w kolejności z tabeli wzoru.', '']
    for t in (1, 2, 3, 4):
        g = sorted((p for p in P if p['trud'] == t and p['stan'] != 'gotowa jako wzór'), key=lambda p: (p['rodzaj'], p['id']))
        n = min(10, len(g))
        prz = [g[(2 * i + 1) * len(g) // (2 * n)] for i in range(n)]
        m += [f'#### trud {t} ({sum(p["trud"] == t for p in P)} pozycji)', '',
              tabela(['id', 'rodzina', 'praca', 'struktur', 'bryły do zbud. / częśc.', 'pkt', 'tytuł'],
                     [[f'`{p["id"]}`', p['rodzina'], p['praca'], p['liczba_struktur'],
                       f'{p["bryly"]["do zbudowania"]} / {p["bryly"]["częściowe"]}' if 'bryly' in p else '–',
                       '+'.join(str(v) for v in p['trud_skladniki'].values()), p['tytul']] for p in prz]), '']

    wsp = [p for p in P if len(p['swiaty']) > 1 or p['tryb'] == 'oba']
    m += ['## Sceny wspólne dla kilku światów', '',
          f'{len(wsp)} scen należy do co najmniej dwóch światów (pliki, pole `wspolny`, `opis.schematy_w_innych_plikach`) albo do obu trybów; '
          f'{sum(len(p["pliki"]) > 1 for p in P)} z nich ma wpis w więcej niż jednym pliku. Każdą buduje się raz.', '',
          tabela(['id', 'fala', 'trud', 'świat główny', 'pozostałe światy', 'tryb', 'wpis w plikach'],
                 [[f'`{p["id"]}`', p['fala'], p['trud'], p['swiat'], ', '.join(x for x in p['swiaty'] if x != p['swiat']) or '–', p['tryb'], len(p['pliki'])]
                  for p in sorted(wsp, key=lambda p: (-len(p['pliki']), -len(p['swiaty']), p['id']))]), '']

    zal = [p for p in P if any(z['rodzaj'] != 'korzysta z płytek przekroje.js' for z in p['zaleznosci'])]
    m += ['## Zależności zapisane w plikach', '', 'Zdania przepisane z pól `uwagi`, `tlo`, `gotowe`, `wspolna_bryla_z` i `opis.wspolny_rysunek`. „← ze sceny” = zdanie stoi przy innej scenie, ale tej dotyczy.', '']
    for r, _ in ZALEZNOSCI:
        if r == 'korzysta z płytek przekroje.js':
            continue
        g = [(p, z) for p in zal for z in p['zaleznosci'] if z['rodzaj'] == r]
        if not g:
            continue
        m += [f'### {r} ({len({p["id"] for p, _ in g})} scen)', '']
        m += [f'- `{p["id"]}`{" ← ze sceny `" + z["ze_sceny"] + "`" if "ze_sceny" in z else ""}: {z["tekst"]}' for p, z in sorted(g, key=lambda x: (x[0]['id'], x[1]['tekst']))]
        m += ['']

    m += ['## Kolejka', '', 'Porządek: fala, potem okolice przed schematami, świat, miejsce w pliku. Zależności przy pozycji – w `kolejka.json`.', '']
    for f in fale:
        g = [p for p in P if p['fala'] == f]
        m += [f'### Fala {f} ({len(g)})', '',
              tabela(['nr', 'id', 'świat', 'rodzina', 'forma', 'trud', 'praca', 'struktur', 'stan', 'zależne od / wspólne z', 'tytuł'],
                     [[nr[p['id']], f'`{p["id"]}`', p['swiat'], p['rodzina'], p['forma'], p['trud'], p['praca'], p['liczba_struktur'], p['stan'],
                       ', '.join(f'`{x}`' for x in bez_powtorek(x for z in p['zaleznosci'] for x in z.get('sceny', []) + ([z['ze_sceny']] if 'ze_sceny' in z else []) if x != p['id'])) or '–',
                       p['tytul']] for p in g]), '']
    return '\n'.join(m).rstrip() + '\n'


# ---------------------------------------------------------------------------- wynik: uwagi

def rdzenie(t):
    return {w[:5] for w in re.findall(r'[a-ząćęłńóśźż]+', str(t).lower()) if len(w) > 2}


def jaccard(a, b):
    return len(a & b) / len(a | b) if a | b else 0.0


def kody(it):
    return ', '.join(f'`{x}`' for x in it) or '–'


def uwagi(poz, opisy, pelne, odsylacze):
    P = list(poz.values())
    wiele = [p for p in P if len(p['_wp']) > 1]
    m = ['# Niezgodności do rewizji', '', 'Plik generowany przez `narzedzia/kolejka.py`. Rejestry i pliki scen nie są przez skrypt zmieniane.', '']

    def rozne(pole, naglowek, f=lambda s, pole: s.get(pole)):
        g = [p for p in wiele if len({json.dumps(f(w['s'], pole), ensure_ascii=False) for w in p['_wp']}) > 1]
        m.extend([f'## {naglowek} ({len(g)})', ''])
        for p in g:
            m.append(f'- `{p["id"]}`: ' + ' · '.join(f'{w["swiat"]}: {f(w["s"], pole)}' for w in p['_wp']))
        m.extend(['' if g else 'Brak.\n'])
        return len(g)

    ile = OrderedDict()
    ile['tytuł'] = rozne('tytul', 'Ten sam identyfikator, różny tytuł')
    ile['fala'] = rozne('kolejnosc', 'Ten sam identyfikator, różna fala')
    ile['forma'] = rozne('forma', 'Ten sam identyfikator, różna forma')
    ile['praca'] = rozne('praca', 'Ten sam identyfikator, różna wielkość pracy')

    g = [p for p in wiele if len({frozenset(lista(w['s'].get('struktury'))) for w in p['_wp']}) > 1]
    ile['struktury'] = len(g)
    m += [f'## Ten sam identyfikator, różna lista struktur ({len(g)})', '', 'W kolejce stoi suma list. „dopisane” = różnica zapowiedziana w pliku polem `dopisane`.', '']
    for p in g:
        a = p['_wp'][0]
        for w in p['_wp'][1:]:
            x, y = lista(a['s'].get('struktury')), lista(w['s'].get('struktury'))
            ax, ay = [i for i in x if i not in y], [i for i in y if i not in x]
            zap = set(lista(a['s'].get('dopisane'))) | set(lista(w['s'].get('dopisane')))
            niezap = [i for i in ax + ay if i not in zap]
            m.append(f'- `{p["id"]}` – {a["swiat"]} {len(x)}, {w["swiat"]} {len(y)}, razem {p["liczba_struktur"]}'
                     f'{"; różnica w całości zapowiedziana (dopisane)" if not niezap else ""}')
            if niezap:
                if ax:
                    m.append(f'  - tylko w {a["swiat"]} ({len(ax)}): {kody(ax)}')
                if ay:
                    m.append(f'  - tylko w {w["swiat"]} ({len(ay)}): {kody(ay)}')
    m.append('')

    # odwołania z opisu do innych plików
    zle = []
    for sw, op in opisy.items():
        for x in lista(op.get('schematy_w_innych_plikach')):
            if not isinstance(x, dict) or not x.get('id'):
                continue
            i = x['id']
            if i not in poz:
                zle.append(f'- {sw} → `{i}`: nie ma takiej sceny w żadnym pliku')
                continue
            w = {v['plik']: v['s'] for v in poz[i]['_wp']}
            if x.get('plik') not in w:
                zle.append(f'- {sw} → `{i}`: opis wskazuje {x.get("plik")}, scena jest w {", ".join(w)}')
                continue
            s = w[x['plik']]
            for pole in ('tytul', 'kolejnosc'):
                if x.get(pole) is not None and x[pole] != s.get(pole):
                    zle.append(f'- {sw} → `{i}`: {pole} w opisie „{x[pole]}”, w {x["plik"]} „{s.get(pole)}”')
    m += [f'## `opis.schematy_w_innych_plikach` niezgodny ze wskazanym plikiem ({len(zle)})', ''] + (zle or ['Brak.']) + ['']

    zerw = []
    for p in P:
        for w in p['_wp']:
            for pole in ('schematy', 'okolice', 'powiazane', 'schematy_z_innych_plikow', 'wspolna_bryla_z'):
                for x in teksty(w['s'].get(pole)):
                    if re.fullmatch(r'[os]-[a-z0-9-]+', x) and x not in poz:
                        zerw.append(f'- {w["swiat"]} `{p["id"]}`.{pole} → `{x}`')
    for i, wp in pelne.items():
        for plik, r in wp:
            for x in lista(r.get('sceny')):
                if isinstance(x, str) and x not in poz:
                    zerw.append(f'- {plik} `{i}`.sceny → `{x}`')
    ile['zerwane'] = len(zerw)
    m += [f'## Odwołania do scen, których nie ma ({len(zerw)})', ''] + (zerw or ['Brak.']) + ['']

    # to samo pod różnymi identyfikatorami
    kand = []
    zb = {p['id']: set(p['_struktury']) for p in P}
    for n, a in enumerate(P):
        for b in P[n + 1:]:
            if a['rodzaj'] != b['rodzaj']:
                continue
            A, B = zb[a['id']], zb[b['id']]
            js = jaccard(A, B) if min(len(A), len(B)) >= 5 else 0.0
            jt = jaccard(rdzenie(a['tytul']), rdzenie(b['tytul']))
            zawiera = len(A & B) / min(len(A), len(B)) if a['swiat'] != b['swiat'] and min(len(A), len(B)) >= 10 else 0.0
            glowa = str(a['tytul']).split(' – ')[0].lower() == str(b['tytul']).split(' – ')[0].lower()
            ji = jaccard(rdzenie(a['id'][2:].replace('-', ' ')), rdzenie(b['id'][2:].replace('-', ' ')))
            if js >= 0.55 or zawiera >= 0.65 or ((glowa or jt >= 0.6 or ji >= 0.66) and js >= 0.15):
                kand.append((max(js, jt, 1.0 if glowa else 0.0), js, a, b, len(A & B), glowa))
    kand.sort(key=lambda k: (-k[1], -k[0], k[2]['id'], k[3]['id']))
    ile['podobne'] = len(kand)
    m += [f'## Sceny wyglądające na to samo pod różnymi identyfikatorami – kandydaci ({len(kand)})', '',
          'Wykryte po liście struktur: wspólne / wszystkie ≥ 55%; albo w różnych światach ≥ 65% krótszej listy; albo podobny tytuł lub identyfikator i ≥ 15% wspólnych. To tylko podejrzenia: do rozstrzygnięcia, w kolejce stoją osobno.', '',
          tabela(['scena A', 'scena B', 'światy', 'wspólne struktury', 'udział', 'tytuły'],
                 [[f'`{a["id"]}` ({a["liczba_struktur"]})', f'`{b["id"]}` ({b["liczba_struktur"]})', f'{a["swiat"]} / {b["swiat"]}', w, f'{round(js * 100)}%',
                   f'{a["tytul"]} ‖ {b["tytul"]}'] for _, js, a, b, w, _ in kand]), '']

    dek = []
    for p in P:
        for z in p['zaleznosci']:
            if 'ze_sceny' not in z and z['rodzaj'] in ('wspólny rysunek lub bryła', 'zbudować raz') and z.get('sceny'):
                dek.append(f'- `{p["id"]}` ↔ {kody(z["sceny"])}: {z["tekst"]}')
    dek = sorted(set(dek))
    m += [f'## Osobne identyfikatory, o których pliki same mówią, że to wspólny rysunek lub bryła ({len(dek)})', ''] + (dek or ['Brak.']) + ['']

    # struktury
    uzyte = OrderedDict()
    for p in P:
        for w in p['_wp']:
            for pole in ('struktury', 'wlasne', 'przechodzace'):
                for x in lista(w['s'].get(pole)):
                    if isinstance(x, str):
                        uzyte.setdefault(x, set()).add(p['id'])
    uzyte_baza = set(uzyte) | {x.split('.')[0] for x in uzyte}
    sieroty = OrderedDict()
    for i, wp in pelne.items():
        if i not in uzyte_baza:
            sieroty.setdefault(wp[0][0], []).append(i)
    n = sum(len(v) for v in sieroty.values())
    ile['sieroty'] = n
    m += [f'## Struktury rejestrów, które nie należą do żadnej sceny ({n})', '']
    m += [f'- {plik} ({len(v)}): {kody(v)}' for plik, v in sieroty.items()] or ['Brak.']
    m.append('')

    znane = lambda x, zb_: x in zb_ or x.split('.')[0] in zb_
    nigdzie = sorted(x for x in uzyte if not znane(x, pelne) and not znane(x, odsylacze))
    tylko = sorted(x for x in uzyte if not znane(x, pelne) and znane(x, odsylacze))
    ile['nigdzie'], ile['tylko_odsylacz'] = len(nigdzie), len(tylko)
    m += [f'## Identyfikatory użyte w scenach, których nie ma w żadnym rejestrze ({len(nigdzie)})', '', 'Ani pełnego wpisu, ani odsyłacza.', '']
    m += [f'- `{x}` – w {kody(sorted(uzyte[x]))}' for x in nigdzie] or ['Brak.']
    m += ['', f'## Identyfikatory znane tylko z odsyłaczy, bez pełnego wpisu w żadnym rejestrze ({len(tylko)})', '']
    m += [f'- `{x}` – odsyłacz w {", ".join(sorted(set(odsylacze.get(x) or odsylacze.get(x.split(".")[0]))))}; w {len(uzyte[x])} scenach, np. {kody(sorted(uzyte[x])[:3])}' for x in tylko] or ['Brak.']
    m.append('')

    du = OrderedDict()
    for p in P:
        if p['rodzina'] == NIEZNANA:
            du.setdefault(' + '.join(sorted({str(w['s'].get('forma')) for w in p['_wp']})), []).append(p['id'])
    n = sum(len(v) for v in du.values())
    ile['do_ustalenia'] = n
    m += [f'## Formy bez oczywistej rodziny ({n} scen)', '', tabela(['forma', 'liczba scen', 'sceny'], [[f, len(v), kody(v)] for f, v in sorted(du.items(), key=lambda x: (-len(x[1]), x[0]))]), '']
    m += [f'## Ostrzeżenia skryptu ({len(OSTRZEZENIA)})', ''] + ([f'- {x}' for x in OSTRZEZENIA] or ['Brak.'])
    return '\n'.join(m).rstrip() + '\n', ile


# ---------------------------------------------------------------------------- całość

def main():
    wpisy, opisy = wczytaj_sceny()
    if not wpisy:
        sys.exit('brak scen w dane/sceny_*.json')
    pelne, odsylacze = wczytaj_rejestry()
    poz = zbuduj(wpisy, opisy, pelne)
    poz = OrderedDict(sorted(poz.items(), key=lambda kv: (kv[1]['fala'] is None, kv[1]['fala'] or 0, kv[1]['rodzaj'] != 'okolica 3D',
                                                           klucz_swiata(kv[1]['swiat']), kv[1]['_wp'][0]['nr'], kv[0])))
    md = markdown(poz, wpisy)
    uw, ile = uwagi(poz, opisy, pelne, odsylacze)
    czyste = [OrderedDict((k, v) for k, v in p.items() if not k.startswith('_')) for p in poz.values()]
    for nr, p in enumerate(czyste, 1):
        p['kolej'] = nr
        p.move_to_end('kolej', last=False)
    naglowek = OrderedDict([
        ('co', 'kolejka budowy scen atlasu; plik generowany przez narzedzia/kolejka.py – nie poprawiać ręcznie'),
        ('pola', OrderedDict([('kolej', 'miejsce w kolejce'), ('swiat', 'świat główny (z którego pliku tytuł i forma)'), ('swiaty', 'wszystkie światy, które z niej korzystają'),
                              ('fala', 'najniższa z podanych'), ('praca', 'największa z podanych'), ('liczba_struktur', 'suma list z plików, bez powtórek'),
                              ('trud', '1–4, wzór w kolejka.md'), ('trud_skladniki', 'punkty za cechy'), ('zaleznosci', 'zdania z plików; ze_sceny = zapisane przy innej scenie')])),
        ('liczby', OrderedDict([('pozycje', len(czyste)), ('okolice3d', sum(p['rodzaj'] == 'okolica 3D' for p in czyste)),
                                ('schematy', sum(p['rodzaj'] == 'schemat' for p in czyste))])),
        ('zrodla', bez_powtorek(w['plik'] for w in wpisy)),
    ])
    js = '{\n"opis": ' + json.dumps(naglowek, ensure_ascii=False) + ',\n"kolejka": [\n' + ',\n'.join(json.dumps(p, ensure_ascii=False) for p in czyste) + '\n]\n}\n'
    (DANE / 'kolejka.json').write_text(js, encoding='utf-8')
    (DANE / 'kolejka.md').write_text(md, encoding='utf-8')
    (DANE / 'kolejka_uwagi.md').write_text(uw, encoding='utf-8')

    for x in OSTRZEZENIA:
        print('UWAGA:', x, file=sys.stderr)
    print(f'{len(wpisy)} wpisów w {len(bez_powtorek(w["plik"] for w in wpisy))} plikach -> {len(czyste)} pozycji '
          f'({naglowek["liczby"]["okolice3d"]} okolic 3D, {naglowek["liczby"]["schematy"]} schematów); ostrzeżeń: {len(OSTRZEZENIA)}')
    print('fale:', dict(sorted(Counter(p['fala'] for p in czyste).items(), key=str)))
    print('trud:', dict(sorted(Counter(p['trud'] for p in czyste).items())))
    print('rodziny:', dict(Counter(p['rodzina'] for p in czyste).most_common()))
    print('niezgodności:', dict(ile))


if __name__ == '__main__':
    main()
