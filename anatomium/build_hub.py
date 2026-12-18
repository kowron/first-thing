# Składa podstrony Anatomium do hub/out/: wstawia „most” window.claude (podstrona w ramce korzysta z runtime strony głównej)
# i nadaje Brzuszkowi własne klucze zapisu (inaczej mieszałby się z Serduszkarum: oba silniki używały „naczyniarum”).
import os, re, json, shutil, sys
# Układ katalogów: <root>/anatomium (ten skrypt, src/tulow, src/czaszka), <root>/serduszkarum/site, <root>/brzuszek/site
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

put('tulow/index.html', rd(H + '/src/tulow/index.html'))
put('czaszka/index.html', rd(H + '/src/czaszka/index.html'))
put('czaszka/szpilki.html', rd(H + '/src/czaszka/szpilki.html'), bridge=False)
put('serduszkarum/index.html', rd(S + '/serduszkarum/site/index.html'))
shutil.copy(S + '/serduszkarum/site/fonts.css', OUT + '/serduszkarum/fonts.css')
b = rd(S + '/brzuszek/site/index.html')
n = b.count('naczyniarum'); b = b.replace('naczyniarum', 'brzuszek'); print('brzuszek: zmienione klucze', n)
put('brzuszek/index.html', b)
shutil.copy(S + '/brzuszek/site/fonts.css', OUT + '/brzuszek/fonts.css')
