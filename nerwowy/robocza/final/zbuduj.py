#!/usr/bin/env python3
"""Składa strony z katalogu src/ w samodzielne pliki (style, skrypty, kroje i grafiki w środku):
   strona.html → index.html, wzornik_strona.html → wzornik.html.      python3 zbuduj.py"""
import base64, json, re
from pathlib import Path
TU = Path(__file__).resolve().parent; SRC = TU/'src'
TYPY = {'.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml'}
def dane_uri(sciezka):
    p = SRC/sciezka; return f'data:{TYPY[p.suffix]};base64,' + base64.b64encode(p.read_bytes()).decode()
def czytaj(n):
    t = (SRC/n).read_text(encoding='utf-8')
    if n == 'znaki.css':                                  # duże znaki: jedna reguła na plik; arkusz małych: liczba kolumn i rzędów
        a = json.loads(czytaj('grafika/znaki_male.json')); t += f":root {{ --kolumn: {a['kolumn']}; --rzedow: {a['rzedow']}; }}\n"
        t += ''.join(f'.zd-{p.stem} {{ background-image: url(grafika/znaki/{p.name}); }}\n' for p in sorted((SRC/'grafika/znaki').glob('*.webp')))
    if n == 'znaki.js': t = re.sub(r'/\*ARKUSZ\*/.*?/\*ARKUSZ\*/', lambda m: czytaj('grafika/znaki_male.json'), t, flags=re.S)
    return t
def zloz(skad, dokad, bez=()):
    html = czytaj(skad)
    def css(n):                                          # na stronie, która nie ma skryptów, zostają tylko te duże znaki, których naprawdę używa
        t = czytaj(n)
        if n != 'znaki.css' or 'src="znaki.js"' in html: return t
        t = re.sub(r'\.zd-(\S+) \{[^}]*\}\n', lambda m: m[0] if f'zd-{m[1]}"' in html else '', t)
        return t if 'class="zn' in html else re.sub(r'(?m)^\.zn \{.*\n', '', t)
    def styl(m): return '<style>\n' + re.sub(r'url\(((?:kroje|grafika)/[^)]+)\)', lambda u: f'url({dane_uri(u[1])})', css(m[1])) + '</style>'
    html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)">', styl, html)
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: f'<script>\n{czytaj(m[1])}</script>', html)
    html = re.sub(r'<!-- wstaw: (\S+) -->', lambda m: czytaj(m[1]), html)
    html = re.sub(r'src="(grafika/[^"]+)"', lambda m: f'src="{dane_uri(m[1])}"', html)
    zostalo = re.findall(r'(?:src|href)="(?!data:|#|\.\./index\.html|atlas-wzor/index\.html(?:\?m=noc)?")[^"]*"|https?://(?!www\.w3\.org)[^\s"\']+', html)
    assert not zostalo, f'{dokad}: zostały odwołania na zewnątrz: {zostalo}'
    (TU/dokad).write_text(html, encoding='utf-8'); print(f'{dokad}: {len(html.encode())/1024:.0f} KB')
zloz('strona.html', 'index.html')
if (SRC/'wzornik_strona.html').exists(): zloz('wzornik_strona.html', 'wzornik.html')
