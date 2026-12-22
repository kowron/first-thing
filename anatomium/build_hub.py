# Składa podstrony Anatomium do hub/out/: wstawia „most” window.claude (podstrona w ramce korzysta z runtime strony głównej)
# i nadaje Brzuszkowi własne klucze zapisu (inaczej mieszałby się z Serduszkarum: oba silniki używały „naczyniarum”).
# Język nazw jest jeden dla całego Ciałka: działy w ramce czytają i zapisują „cialko:lang” (ustawia go strona główna),
# zamiast własnych kluczy (konczyny:lang, czaszkarum:lang, naczyniarum:lang). Samodzielne strony działów zostają bez zmian.
import os, re, json, shutil, sys
# Układ katalogów: <root>/anatomium (ten skrypt, src/tulow, src/czaszka), <root>/konczyny/site, <root>/serduszkarum/site, <root>/brzuszek/site
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(H); OUT = H + '/out'
BRIDGE = ('<script>/* Anatomium: w ramce użyj runtime strony głównej */try{var _p=window.parent;if(_p&&_p!==window&&_p.claude){'
          'try{Object.defineProperty(window,"claude",{value:_p.claude,configurable:true,writable:true})}catch(e){window.claude=_p.claude}}}catch(e){}</script>')

def put(rel, html, bridge=True):
    if bridge:
        m = re.search(r'<head[^>]*>', html, re.I)
        assert m, rel
        html = html[:m.end()] + BRIDGE + html[m.end():]
    p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(html)
    print('%-28s %8d B' % (rel, len(html.encode())))

def rd(p): return open(p, encoding='utf-8').read()

def lang(html, key, name, need=2):   # need: ile co najmniej wystąpień klucza (odczyt + zapis; Szpilki mają jedną stałą)
    n = html.count("'%s'" % key)
    assert n >= need, '%s: oczekiwano co najmniej %d wystąpień %s, jest %d' % (name, need, key, n)
    print('%s: język nazw %s -> cialko:lang (%d)' % (name, key, n))
    return html.replace("'%s'" % key, "'cialko:lang'")

k = rd(S + '/konczyny/site/index.html')
put('konczyny/index.html', lang(k, 'konczyny:lang', 'konczyny'))
shutil.copy(S + '/konczyny/site/fonts.css', OUT + '/konczyny/fonts.css')

put('tulow/index.html', rd(H + '/src/tulow/index.html'))
put('czaszka/index.html', lang(rd(H + '/src/czaszka/index.html'), 'czaszkarum:lang', 'czaszka'))
put('czaszka/szpilki.html', lang(rd(H + '/src/czaszka/szpilki.html'), 'czaszkarum:lang', 'szpilki', 1), bridge=False)
put('serduszkarum/index.html', lang(rd(S + '/serduszkarum/site/index.html'), 'naczyniarum:lang', 'serduszkarum'))
shutil.copy(S + '/serduszkarum/site/fonts.css', OUT + '/serduszkarum/fonts.css')
b = lang(rd(S + '/brzuszek/site/index.html'), 'naczyniarum:lang', 'brzuszek')   # przed zmianą przestrzeni nazw
n = b.count('naczyniarum'); b = b.replace('naczyniarum', 'brzuszek'); print('brzuszek: zmienione klucze', n)
put('brzuszek/index.html', b)
shutil.copy(S + '/brzuszek/site/fonts.css', OUT + '/brzuszek/fonts.css')
# ryciny notatek są w osobnych plikach (ryciny/<rozdział>.js) i doczytują się dopiero, gdy student do nich dojedzie
shutil.rmtree(OUT + '/brzuszek/ryciny', ignore_errors=True)
if os.path.isdir(S + '/brzuszek/site/ryciny'):
    shutil.copytree(S + '/brzuszek/site/ryciny', OUT + '/brzuszek/ryciny')
    print('brzuszek/ryciny: plików', len(os.listdir(OUT + '/brzuszek/ryciny')))
shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka
shutil.rmtree(OUT + '/img', ignore_errors=True); shutil.copytree(H + '/img', OUT + '/img')   # obrazki strony głównej (pejzaż i ilustracje kart; źródło: brzuszek/wystroj/HUB/src/obrazy.js)
