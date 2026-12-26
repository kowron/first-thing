"""składa dodatek W ze źródeł: src/*.js -> kod.js, src/styl.css + koronki -> styl.css (mask-border w zmiennych); potem zwykłe: python3 zloz.py W"""
import os, sys, re, glob, json
H = os.path.dirname(os.path.abspath(__file__)) + '/..'
sys.path.insert(0, H + '/gen')
from koronka import ramka, rama
from galazka import galazka
from listki import listek
import pak
D = json.load(open(H + '/gen/motywy_w.json', encoding='utf8'))
MOT = '/* motywy części W w zapisie zwartym (gen/pak.py), rozwijane przy pierwszym użyciu */\n' + pak.JS.replace('lRoz', 'wRoz') + "\n(function(){var M={" + ','.join("%s:'%s'" % (n, pak.motyw(v)) for n, v in D.items()) + "};Object.keys(M).forEach(function(k){Object.defineProperty(WY.P,k,{configurable:true,enumerable:true,get:function(){var v=wRoz(M[k]);Object.defineProperty(WY.P,k,{value:v,writable:true,configurable:true,enumerable:true});return v}})})})();\n"
k = MOT + '\n'.join(open(f, encoding='utf8').read().rstrip() for f in sorted(glob.glob(H + '/src/*.js'))) + '\n'
open(H + '/kod.js', 'w', encoding='utf8').write(k)
print('kod.js', len(k.encode()))
s = open(H + '/src/styl.css', encoding='utf8').read()


def kor(m):
    a = [float(x) for x in m[2].split(',')]
    S, W, svg = (rama if m[1] == 'RAMA' else ramka)(*a)
    print(m[1], m[2], 'wycinek %g' % S, len(svg))
    return 'url("data:image/svg+xml,' + svg + '")'


s = re.sub(r'/\*@@(KORONKA|RAMA)\(([\d.,]+)\)\*/', kor, s)
s = re.sub(r'/\*@@LISTEK\((\w)\)\*/', lambda m: 'url("data:image/svg+xml,' + listek(m[1]) + '")', s)
s = s.replace('/*@@GALAZKA*/', 'url("data:image/svg+xml,' + galazka() + '")')
s = re.sub(r'@MASKA\{([^}]*)\}', lambda m: '-webkit-mask:%s;mask:%s' % (m[1], m[1]), s)
open(H + '/styl.css', 'w', encoding='utf8').write(s)
print('styl.css', len(s.encode()))
