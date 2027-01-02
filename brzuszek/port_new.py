"""Nowy wystrój („Wycinanki”, z innej sesji): zbudowana strona up/new.html -> tools/template.html + tools/fonts.css."""
import re, sys, shutil, os
N = open('../up/new.html', encoding='utf-8').read().split('\n')
shutil.copy('tools/template.html', 'work/template.pre_wycinanki.html'); shutil.copy('tools/fonts.css', 'work/fonts.pre_wycinanki.css')
# 1) czcionki: pierwszy <style>…</style>
i0 = N.index('<style>'); i1 = N.index('</style>')
fonts = '\n'.join(N[i0 + 1:i1]); assert fonts.count('@font-face') >= 6 and '<' not in fonts
open('tools/fonts.css', 'w', encoding='utf-8').write(fonts + '\n')
N[i0:i1 + 1] = ['<link rel="stylesheet" href="fonts.css">']
# 2) dane
names = ['CFG', 'GFX', 'DATASETS', 'BZE', 'BZD', 'WYE', 'WYD', 'NTD', 'ENM', 'APPD']
d0 = next(i for i, l in enumerate(N) if l.startswith('var CFG='))
for k, nm in enumerate(names): assert N[d0 + k].startswith('var %s=' % nm), (nm, N[d0 + k][:30])
N[d0:d0 + len(names)] = ['/*@@DATA@@*/']
# 3) znaczniki aplikacji
T = '\n'.join(N)
a = T.rfind('</style>'); T = T[:a] + '/*@@APPCSS@@*/\n' + T[a:]
m = '/* ---------- zdarzenia ---------- */'
if T.count(m) != 1: sys.exit('brak miejsca na APPJS: %d' % T.count(m))
T = T.replace(m, '/* ---------- aplikacje osadzone w notatkach (kod z tools/app_*.js) ---------- */\n/*@@APPJS@@*/\n\n' + m)
for mk in ('/*@@DATA@@*/', '/*@@APPCSS@@*/', '/*@@APPJS@@*/'): assert T.count(mk) == 1, mk
open('tools/template.html', 'w', encoding='utf-8').write(T)
print('template', len(T), 'fonts', len(fonts))
