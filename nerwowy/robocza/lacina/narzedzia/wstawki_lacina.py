#!/usr/bin/env python3
"""Nakłada wstawki LACINA na świeżo skopiowane pliki wspólne (strona.html, skrypt.js, zbuduj.py). Drugie uruchomienie nic nie zmienia.
   python3 src/narzedzia/wstawki_lacina.py"""
from pathlib import Path
SRC = Path(__file__).resolve().parents[1]
def wstaw(plik, stare, nowe):
    t = plik.read_text(encoding='utf-8')
    if nowe in t: return print(f'{plik.name}: już jest')
    assert t.count(stare) == 1, f'{plik.name}: nie ma dokładnie jednego miejsca: {stare!r}'
    plik.write_text(t.replace(stare, nowe), encoding='utf-8'); print(f'{plik.name}: wstawione')
html, js, zb = SRC/'strona.html', SRC/'skrypt.js', SRC.parent/'zbuduj.py'
a = '<link rel="stylesheet" href="styl.css">'
wstaw(html, a, a + '\n<link rel="stylesheet" href="lacina.css"><!-- LACINA -->')
wstaw(html, '<button role="tab" id="z-lacina" aria-controls="p-pusto" aria-selected="false" tabindex="-1" data-pusto="W Łacinie jeszcze nic nie ma.">Łacina</button>',
            '<button role="tab" id="z-lacina" aria-controls="p-lacina" aria-selected="false" tabindex="-1">Łacina</button><!-- LACINA -->')
a = '<p></p><button type="button" class="przejdz" data-zakladka="z-baza">Otwórz Bazę</button></section>'
wstaw(html, a, a + '\n    <section id="p-lacina" role="tabpanel" aria-labelledby="z-lacina" hidden></section><!-- LACINA -->')
a = '<script src="skrypt.js"></script>'
wstaw(html, a, a + '\n<script src="lacina_dane.js"></script><!-- LACINA -->\n<script src="lacina.js"></script><!-- LACINA -->')
a = '    baza.hidden = !!pusto; panel.hidden = !pusto;\n'
wstaw(js, a, a + "    $('#p-lacina').hidden = z.id !== 'z-lacina'; if (z.id === 'z-lacina') baza.hidden = true;   // LACINA\n")
a = '''    html = re.sub(r'<script src="([^"]+)"></script>\''''
wstaw(zb, a, '''    html = re.sub(r'<link rel="stylesheet" href="lacina\\.css">', lambda m: f'<style>\\n{czytaj("lacina.css")}</style>', html)   # LACINA\n''' + a)
