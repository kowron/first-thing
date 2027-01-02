#!/usr/bin/env python3
"""Składa strony z katalogu src/ w samodzielne pliki (style, skrypty, kroje i grafiki w środku):
   strona.html → index.html, wzornik_strona.html → wzornik.html.      python3 zbuduj.py"""
import base64, re
from pathlib import Path
TU = Path(__file__).resolve().parent; SRC = TU/'src'
TYPY = {'.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml'}
def dane_uri(sciezka):
    p = SRC/sciezka; return f'data:{TYPY[p.suffix]};base64,' + base64.b64encode(p.read_bytes()).decode()
czytaj = lambda n: (SRC/n).read_text(encoding='utf-8')
def zloz(skad, dokad):
    html = czytaj(skad)
    css = re.sub(r'url\(((?:kroje|grafika)/[^)]+)\)', lambda m: f'url({dane_uri(m[1])})', czytaj('styl.css'))
    html = re.sub(r'<link rel="stylesheet" href="styl\.css">', lambda m: f'<style>\n{css}</style>', html)
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: f'<script>\n{czytaj(m[1])}</script>', html)
    html = re.sub(r'<!-- wstaw: (\S+) -->', lambda m: czytaj(m[1]), html)
    html = re.sub(r'src="(grafika/[^"]+)"', lambda m: f'src="{dane_uri(m[1])}"', html)
    zostalo = re.findall(r'(?:src|href)="(?!data:|#|\.\./index\.html)[^"]*"|https?://(?!www\.w3\.org)[^\s"\']+', html)
    assert not zostalo, f'{dokad}: zostały odwołania na zewnątrz: {zostalo}'
    (TU/dokad).write_text(html, encoding='utf-8'); print(f'{dokad}: {len(html.encode())/1024:.0f} KB')
zloz('strona.html', 'index.html')
if (SRC/'wzornik_strona.html').exists(): zloz('wzornik_strona.html', 'wzornik.html')
