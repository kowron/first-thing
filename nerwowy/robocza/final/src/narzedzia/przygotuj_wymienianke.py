#!/usr/bin/env python3
"""Robi src/wym_dane.js z pliku w formacie wym.json (części → talie → karty), takim jak w Serduszkarum.
   Trzy części w kolejności: Ośrodkowy, Obwodowy, Narządy zmysłów.
   Pozycja karty: [nazwa polska, nazwa łacińska, uwaga, 1 jeśli niestała]. Znak talii albo karty można wskazać polem "znak" (nazwy w OPIS.md);
   bez niego strona dobiera znak po słowach z nazwy (SLOWA w znaki.js).
   python3 src/narzedzia/przygotuj_wymienianke.py <wym.json> [--przyklad]      (potem python3 zbuduj.py)"""
import json, sys
from pathlib import Path
SRC = Path(__file__).resolve().parents[1]
ZNAKI = {p.stem for p in (SRC/'grafika/znaki').glob('*.webp')}
dane = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
bledy, talie, karty, ids = [], 0, 0, set()
if len(dane['secs']) != 3: bledy.append(f'części jest {len(dane["secs"])}, a mają być trzy')
for c in dane['secs']:
    for t in c['decks']:
        talie += 1
        for x in [t, *t['cards']]:
            if x['id'] in ids: bledy.append(f'id „{x["id"]}” się powtarza')
            ids.add(x['id'])
            if x.get('znak') and x['znak'] not in ZNAKI: bledy.append(f'{x["id"]}: nie ma znaku „{x["znak"]}”')
        for k in t['cards']:
            karty += 1
            if not k.get('t') or not k.get('w'): bledy.append(f'karta {k["id"]}: brak „t” (tytuł) albo „w” (co wymienić)')
            if not any(not (len(p) > 3 and p[3]) for p in k['items']): bledy.append(f'karta {k["id"]}: nie ma ani jednej stałej pozycji')
if bledy: sys.exit('\n'.join(bledy))
(SRC/'wym_dane.js').write_text('/* Karty Wymienianki (format wym.json). Plik robi src/narzedzia/przygotuj_wymienianke.py. */\n'
    f'window.NERWOWY_WYM_PRZYKLAD = {"true" if "--przyklad" in sys.argv else "false"};\n'
    'window.NERWOWY_WYM = ' + json.dumps(dane, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(f'{len(dane["secs"])} części, {talie} talii, {karty} kart')
