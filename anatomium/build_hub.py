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

# Spokój w tle: ozdoby poruszają się kilka sekund po wejściu albo kliknięciu i zastygają (ciągły ruch dużych rysunków zacina telefony).
# Zatrzymuje się tylko samo kołysanie; animacje wejścia (drugie i dalsze na liście) działają bez zmian. Pływające plamy tła stają po 2 s na stałe.
CISZA = ('<style>.mx-cisza .wyq{animation-play-state:paused,running,running!important}.mx-cisza .logo .lf,.mx-plamy .b1,.mx-plamy .b2,.mx-plamy .b3{animation-play-state:paused!important}</style>'
         '<script>(function(){var r=document.documentElement,t;function g(){clearTimeout(t);r.classList.remove("mx-cisza");t=setTimeout(function(){r.classList.add("mx-cisza")},6000)}'
         'g();addEventListener("click",g,true);addEventListener("hashchange",g);setTimeout(function(){r.classList.add("mx-plamy")},2000)})()</script>')
def cisza(html, name):
    i = html.find('</head>')
    assert i > 0, name
    return html[:i] + CISZA + html[i:]

def lang(html, key, name, need=2):   # need: ile co najmniej wystąpień klucza (odczyt + zapis; Szpilki mają jedną stałą)
    n = html.count("'%s'" % key)
    assert n >= need, '%s: oczekiwano co najmniej %d wystąpień %s, jest %d' % (name, need, key, n)
    print('%s: język nazw %s -> cialko:lang (%d)' % (name, key, n))
    return html.replace("'%s'" % key, "'cialko:lang'")

k = rd(S + '/konczyny/site/index.html')
put('konczyny/index.html', lang(k, 'konczyny:lang', 'konczyny'))
shutil.copy(S + '/konczyny/site/fonts.css', OUT + '/konczyny/fonts.css')

put('tulow/index.html', rd(H + '/src/tulow/index.html'))
put('czaszka/index.html', cisza(lang(rd(H + '/src/czaszka/index.html'), 'czaszkarum:lang', 'czaszka'), 'czaszka'))
put('czaszka/szpilki.html', lang(rd(H + '/src/czaszka/szpilki.html'), 'czaszkarum:lang', 'szpilki', 1), bridge=False)
put('serduszkarum/index.html', cisza(lang(rd(S + '/serduszkarum/site/index.html'), 'naczyniarum:lang', 'serduszkarum'), 'serduszkarum'))
shutil.copy(S + '/serduszkarum/site/fonts.css', OUT + '/serduszkarum/fonts.css')
# tablice atlasu (atlas/<tablica>.json i .webp) doczytują się na żądanie
shutil.rmtree(OUT + '/serduszkarum/atlas', ignore_errors=True)
if os.path.isdir(S + '/serduszkarum/site/atlas'):
    shutil.copytree(S + '/serduszkarum/site/atlas', OUT + '/serduszkarum/atlas')
    print('serduszkarum/atlas: plików', len(os.listdir(OUT + '/serduszkarum/atlas')))
b = lang(rd(S + '/brzuszek/site/index.html'), 'naczyniarum:lang', 'brzuszek')   # przed zmianą przestrzeni nazw
n = b.count('naczyniarum'); b = b.replace('naczyniarum', 'brzuszek'); print('brzuszek: zmienione klucze', n)
put('brzuszek/index.html', cisza(b, 'brzuszek'))
shutil.copy(S + '/brzuszek/site/fonts.css', OUT + '/brzuszek/fonts.css')
# ryciny notatek są w osobnych plikach (ryciny/<rozdział>.js) i doczytują się dopiero, gdy student do nich dojedzie
shutil.rmtree(OUT + '/brzuszek/ryciny', ignore_errors=True)
if os.path.isdir(S + '/brzuszek/site/ryciny'):
    shutil.copytree(S + '/brzuszek/site/ryciny', OUT + '/brzuszek/ryciny')
    print('brzuszek/ryciny: plików', len(os.listdir(OUT + '/brzuszek/ryciny')))
# atlas 3D układu pokarmowego: narządy i opisy (silnik, ciało i naczynia bierze z serduszkarum/atlas/3d/)
shutil.rmtree(OUT + '/brzuszek/atlas', ignore_errors=True)
if os.path.isdir(S + '/brzuszek/site/atlas'):
    shutil.copytree(S + '/brzuszek/site/atlas', OUT + '/brzuszek/atlas')
    print('brzuszek/atlas: plików', len(os.listdir(OUT + '/brzuszek/atlas')))
shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka
shutil.rmtree(OUT + '/brzuszek/gra', ignore_errors=True)      # gra „Spacer po przewodzie pokarmowym”
if os.path.isdir(S + '/brzuszek/site/gra'):
    shutil.copytree(S + '/brzuszek/site/gra', OUT + '/brzuszek/gra')
shutil.rmtree(OUT + '/img', ignore_errors=True); shutil.copytree(H + '/img', OUT + '/img')   # obrazki strony głównej (pejzaż i ilustracje kart; źródło: brzuszek/wystroj/HUB/src/obrazy.js)
# dane i skrypty Czaszki i Tułowia idą wprost ze źródeł
shutil.copy(H + '/src/czaszka/data.json', OUT + '/czaszka/data.json')
for f in os.listdir(H + '/src/tulow'):
    if f != 'index.html': shutil.copy(H + '/src/tulow/' + f, OUT + '/tulow/' + f)
