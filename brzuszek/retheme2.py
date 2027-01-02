#!/usr/bin/env python3
"""Brzuszek, paleta 2: ciepły krem jak w Serduszkarum, akcent „morski atrament” (petrol), stonowane barwy światów.
   Zamienia wartości palety 1 (śliwka/brzoskwinia) na nowe w tools/template.html. Uruchomić raz: python3 -I work/retheme2.py"""
import re, os, sys, shutil
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'tools', 'template.html')
bak = os.path.join(B, 'work', 'template.pre_theme2.html')
if not os.path.exists(bak): shutil.copy(p, bak)
t = open(bak, encoding='utf-8').read()

OLD = {
 'm': ('#8d55a6', '#c9a2d9', '#f4e8f8', '#5f3477', '#7e4898', '#9159ab'),
 't': ('#cf6f48', '#f1b090', '#fdeae0', '#95451e', '#b65a33', '#c66b44'),
 'k': ('#bd8d27', '#e6c877', '#f9efd2', '#7d5a0f', '#8c6614', '#a17820'),
 'p': ('#6b8f45', '#aecb8b', '#ebf3df', '#425e22', '#587835', '#698a44'),
 's': ('#398a83', '#8cc7bf', '#def1ee', '#215a55', '#2c7770', '#3d8a82'),
 'w': ('#c04c78', '#e79ab5', '#fbe5ec', '#882850', '#ab3c6b', '#bd4f7e'),
}
NEW = {   # tis, tis2, soft, deep, btn, btn2
 'm': ('#1e6377', '#86b4c1', '#e0edf0', '#144858', '#1e6377', '#2b7b91'),   # morski atrament
 't': ('#bf6a3f', '#e6a57e', '#f8e9dc', '#8c4925', '#a8572e', '#bb6a3f'),   # terakota
 'k': ('#b0862c', '#dabf7c', '#f5ecd2', '#7a5914', '#8a6619', '#9f7924'),   # ochra
 'p': ('#6b7936', '#a7b26c', '#ebeedc', '#48521f', '#60702e', '#72803a'),   # oliwka
 's': ('#4a6a94', '#95acca', '#e3eaf3', '#2f4868', '#42608a', '#53719b'),   # stalowy błękit
 'w': ('#8a4a5d', '#bb8698', '#f3e4e8', '#5f2e41', '#86485c', '#98596e'),   # wino
}
HEX = {}
for k in OLD:
    for o, n in zip(OLD[k], NEW[k]): HEX[o] = n
HEX.update({
 '#fbf2ee': '#f4efe3', '#fffdfb': '#fffcf5', '#2d2030': '#20282c', '#665767': '#59605f', '#776878': '#666c6a',
 '#f0e1dd': '#e8dfcf', '#e3cfcd': '#d9cdb8', '#7a2a66': '#1b566b', '#f6e6f2': '#e0edf0', '#a66fc0': '#2f7f95',
})
BG = {
 'm': ('#d2e3e6', '#f3dfc2', '#e8e2cd'), 't': ('#f5d7c0', '#f2e2c2', '#dde6e1'), 'k': ('#f1e3b8', '#f5d9bf', '#dfe6dc'),
 'p': ('#dfe4c2', '#f0e4bf', '#d8e5de'), 's': ('#d4deed', '#f2e1c6', '#dce5df'), 'w': ('#ead0d7', '#f1dac6', '#dee3dd'),
}
RGB = {'70,36,66': '36,44,46', '255,252,250': '255,252,245', '227,207,205': '217,205,184', '251,242,238': '244,239,227',
       '253,247,244': '250,246,237', '240,225,221': '232,223,207', '95,52,119': '20,72,88'}

figline = re.search(r'^.*--fig-art:.*$', t, re.M).group(0)
t = t.replace(figline, '\x00FIG\x00')
miss = [o for o in HEX if not re.search(re.escape(o) + r'\b', t, re.I)]
for o, n in HEX.items(): t = re.sub(re.escape(o) + r'\b', '\x01' + n[1:], t, flags=re.I)   # \x01 = już zamienione (bez łańcuchów zamian)
t = t.replace('\x01', '#')
for k, (a, b, c) in BG.items():
    pat = re.compile(r'(<div class="w w-%s"><i class="b b1" style="--c:)#[0-9a-f]{6}("></i><i class="b b2" style="--c:)#[0-9a-f]{6}("></i><i class="b b3" style="--c:)#[0-9a-f]{6}' % k)
    if not pat.search(t): sys.exit('bg %s' % k)
    t = pat.sub(lambda m: m.group(1) + a + m.group(2) + b + m.group(3) + c, t)
for o, n in RGB.items(): t = re.sub(r'(rgba?\()' + re.escape(o) + r'\b', lambda m: m.group(1) + n, t)
t = t.replace("values='0 0 0 0 .46 0 0 0 0 .3 0 0 0 0 .44 0 0 0 .07 0'", "values='0 0 0 0 .42 0 0 0 0 .36 0 0 0 0 .28 0 0 0 .085 0'")
t = t.replace('\x00FIG\x00', figline)
t = t.replace('/* Brzuszek (rodzeństwo Serduszkarum). Różowy krem, śliwka jako akcent, brzoskwinia w tle; „światy” i kategorie',
              '/* Brzuszek (rodzeństwo Serduszkarum). Ciepły krem, „morski atrament” jako akcent; „światy” i kategorie')
t = t.replace('mają własne kolory (m śliwka, t brzoskwinia, k miód, p pistacja, s mięta, w malina). Łacina kursywą Fraunces w kolorze śliwki.',
              'mają własne stonowane kolory (m morski, t terakota, k ochra, p oliwka, s stalowy błękit, w wino). Łacina kursywą Fraunces w kolorze atramentu.')
open(p, 'w', encoding='utf-8').write(t)
print('ok; not found:', miss)
