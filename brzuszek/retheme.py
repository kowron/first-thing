#!/usr/bin/env python3
"""Brzuszek: nowa kolorystyka szablonu (śliwka + brzoskwinia na różowym kremie).
   python3 -I work/retheme.py   (czyta tools/template.pre_theme.html, zapisuje tools/template.html)"""
import re, os, sys
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(B, 'tools', 'template.pre_theme.html')
dst = os.path.join(B, 'tools', 'template.html')
if not os.path.exists(src):
    import shutil; shutil.copy(dst, src)
t = open(src, encoding='utf-8').read()

# światy: m śliwka, t brzoskwinia, k miód, p pistacja, s mięta, w malina
W = {
 'm': dict(tis='#8d55a6', tis2='#c9a2d9', soft='#f4e8f8', deep='#5f3477', btn='#7e4898', btn2='#9159ab'),
 't': dict(tis='#cf6f48', tis2='#f1b090', soft='#fdeae0', deep='#95451e', btn='#b65a33', btn2='#c66b44'),
 'k': dict(tis='#bd8d27', tis2='#e6c877', soft='#f9efd2', deep='#7d5a0f', btn='#8c6614', btn2='#a17820'),
 'p': dict(tis='#6b8f45', tis2='#aecb8b', soft='#ebf3df', deep='#425e22', btn='#587835', btn2='#698a44'),
 's': dict(tis='#398a83', tis2='#8cc7bf', soft='#def1ee', deep='#215a55', btn='#2c7770', btn2='#3d8a82'),
 'w': dict(tis='#c04c78', tis2='#e79ab5', soft='#fbe5ec', deep='#882850', btn='#ab3c6b', btn2='#bd4f7e'),
}
OLD = {
 'm': dict(tis='#b5443a', tis2='#d98a74', soft='#f7e6e0', deep='#8e2f26', btn='#b5443a', btn2='#c25a4c'),
 't': dict(tis='#c0693f', tis2='#e8a47c', soft='#f9e9dd', deep='#8f4a27', btn='#a9572e', btn2='#bd6a3e'),
 'k': dict(tis='#b58a2e', tis2='#dcc07a', soft='#f6edd2', deep='#7f5c14', btn='#8d691a', btn2='#a27b24'),
 'p': dict(tis='#6d7a35', tis2='#a8b36a', soft='#eceedd', deep='#49531f', btn='#62702e', btn2='#74813a'),
 's': dict(tis='#4c7d74', tis2='#86b3a8', soft='#e0eee9', deep='#2f5650', btn='#43736a', btn2='#55857b'),
 'w': dict(tis='#86485f', tis2='#b98399', soft='#f3e3e8', deep='#5e2c41', btn='#86485f', btn2='#985a71'),
}
def must(old, new, count=None):
    global t
    n = t.count(old)
    if n == 0: sys.exit('NOT FOUND: ' + old[:80])
    if count is not None and n != count: sys.exit('COUNT %d != %d: %s' % (n, count, old[:80]))
    t = t.replace(old, new)

# 1) linie światów i :root (całe wiersze, jawnie)
for k in 'tkpsw':
    o, n = OLD[k], W[k]
    must('body[data-t="%s"]{--tis:%s;--tis2:%s;--tis-soft:%s;--tis-deep:%s;--btn:%s;--btn2:%s}' % (k, o['tis'], o['tis2'], o['soft'], o['deep'], o['btn'], o['btn2']),
         'body[data-t="%s"]{--tis:%s;--tis2:%s;--tis-soft:%s;--tis-deep:%s;--btn:%s;--btn2:%s}' % (k, n['tis'], n['tis2'], n['soft'], n['deep'], n['btn'], n['btn2']), 1)
must("--tis:#b5443a; --tis2:#d98a74; --tis-soft:#f7e6e0; --tis-deep:#8e2f26; --btn:#b5443a; --btn2:#c25a4c;",
     "--tis:%(tis)s; --tis2:%(tis2)s; --tis-soft:%(soft)s; --tis-deep:%(deep)s; --btn:%(btn)s; --btn2:%(btn2)s;" % W['m'], 1)
must("--paper:#f4efe5; --surface:#fffcf6; --glass:rgba(255,252,245,.78);", "--paper:#fbf2ee; --surface:#fffdfb; --glass:rgba(255,252,250,.8);", 1)
must("--ink:#2a2420; --ink2:#665b51; --ink3:#766a5f; --line:#e8dfd0; --line2:#d9ccb8;", "--ink:#2d2030; --ink2:#665767; --ink3:#776878; --line:#f0e1dd; --line2:#e3cfcd;", 1)
must("--latin:#7b2433; --latin-soft:#f5e5e5;", "--latin:#7a2a66; --latin-soft:#f6e6f2;", 1)
must("--sh1:0 1px 2px rgba(54,38,26,.05),0 8px 22px -14px rgba(54,38,26,.22);", "--sh1:0 1px 2px rgba(70,36,66,.05),0 8px 22px -14px rgba(70,36,66,.24);", 1)
must("--sh2:0 2px 6px rgba(54,38,26,.04),0 22px 44px -22px rgba(54,38,26,.34);", "--sh2:0 2px 6px rgba(70,36,66,.04),0 22px 44px -22px rgba(70,36,66,.34);", 1)
must("@property --tis{syntax:'<color>';inherits:true;initial-value:#b5443a}", "@property --tis{syntax:'<color>';inherits:true;initial-value:%s}" % W['m']['tis'], 1)
must("@property --tis2{syntax:'<color>';inherits:true;initial-value:#d98a74}", "@property --tis2{syntax:'<color>';inherits:true;initial-value:%s}" % W['m']['tis2'], 1)
must("@property --tis-soft{syntax:'<color>';inherits:true;initial-value:#f7e6e0}", "@property --tis-soft{syntax:'<color>';inherits:true;initial-value:%s}" % W['m']['soft'], 1)
must("@property --tis-deep{syntax:'<color>';inherits:true;initial-value:#8e2f26}", "@property --tis-deep{syntax:'<color>';inherits:true;initial-value:%s}" % W['m']['deep'], 1)
must("body{--eng:color-mix(in srgb,var(--tis-deep) 46%,#2a2420)}", "body{--eng:color-mix(in srgb,var(--tis-deep) 46%,#2d2030)}", 1)
must('<meta name="theme-color" content="#f4efe5">', '<meta name="theme-color" content="#fbf2ee">', 1)

# 2) JS: PAL
must("var PAL = {m:{c:'#b5443a',cs:'#f7e6e0'},t:{c:'#c0693f',cs:'#f9e9dd'},k:{c:'#b58a2e',cs:'#f6edd2'},p:{c:'#6d7a35',cs:'#eceedd'},s:{c:'#4c7d74',cs:'#e0eee9'},w:{c:'#86485f',cs:'#f3e3e8'}};",
     "var PAL = {" + ",".join("%s:{c:'%s',cs:'%s'}" % (k, W[k]['tis'], W[k]['soft']) for k in 'mtkpsw') + "};", 1)

# 3) tło: mgiełki światów
BG = {
 'm': ('#ead2f1', '#fbd9c6', '#f6d5e0'),
 't': ('#fbd6c2', '#f7e3c4', '#f4d3dc'),
 'k': ('#f5e5b6', '#fbdcc8', '#ecdcef'),
 'p': ('#dcebc8', '#f6e7c2', '#e2ecda'),
 's': ('#cfe9e4', '#e6dcf0', '#f8ddd0'),
 'w': ('#f6cfdc', '#f9dccb', '#e7d6ee'),
}
for k, (a, b, c) in BG.items():
    pat = re.compile(r'<div class="w w-%s"><i class="b b1" style="--c:#[0-9a-f]{6}"></i><i class="b b2" style="--c:#[0-9a-f]{6}"></i><i class="b b3" style="--c:#[0-9a-f]{6}"></i></div>' % k)
    if not pat.search(t): sys.exit('bg %s not found' % k)
    t = pat.sub('<div class="w w-%s"><i class="b b1" style="--c:%s"></i><i class="b b2" style="--c:%s"></i><i class="b b3" style="--c:%s"></i></div>' % (k, a, b, c), t)

# 4) pozostałe literały (poza wierszem --fig-*)
figline = re.search(r'^.*--fig-art:.*$', t, re.M).group(0)
t = t.replace(figline, '\x00FIG\x00')
HEX = {
 '#b5443a': W['m']['tis'], '#8e2f26': W['m']['deep'], '#d98a74': W['m']['tis2'], '#f7e6e0': W['m']['soft'], '#c4574b': '#a66fc0',
 '#7b2433': '#7a2a66', '#2a2420': '#2d2030', '#f4efe5': '#fbf2ee', '#fffcf6': '#fffdfb',
 '#e8dfd0': '#f0e1dd', '#d9ccb8': '#e3cfcd',
}
for k in 'tkpsw':
    for f in ('tis', 'tis2', 'soft', 'deep'):
        HEX[OLD[k][f]] = W[k][f]
for o, n in HEX.items():
    t = re.sub(re.escape(o) + r'\b', n, t, flags=re.I)
RGB = {
 '255,252,245': '255,252,250', '54,38,26': '70,36,66', '217,204,184': '227,207,205', '244,239,229': '251,242,238',
 '250,246,238': '253,247,244', '60,40,20': '70,36,66', '232,223,208': '240,225,221', '142,47,38': '95,52,119',
}
for o, n in RGB.items():
    t = re.sub(r'(rgba?\()' + re.escape(o) + r'\b', lambda m: m.group(1) + n, t)
t = t.replace('\x00FIG\x00', figline)
# ziarno tła: cieplejsze brązy -> śliwkowy
t = t.replace("values='0 0 0 0 .5 0 0 0 0 .38 0 0 0 0 .28 0 0 0 .09 0'", "values='0 0 0 0 .46 0 0 0 0 .3 0 0 0 0 .44 0 0 0 .07 0'")
open(dst, 'w', encoding='utf-8').write(t)
print('ok', len(t))
