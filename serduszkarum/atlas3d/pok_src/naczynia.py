#!/usr/bin/env python3
"""Naczynia dorysowane dla atlasu układu pokarmowego → pok/naczynia.json {t:{e},z:{e},drzewo:{t,z},nacz}. python3 pok_src/naczynia.py [--siatki] [--tylko brzuch|glowa]; potem python3 silnik/zloz_pok.py"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from nacz_lib import *
import time; t0 = time.time(); T, Z = Uklad('t'), Uklad('z'); TU = os.path.dirname(os.path.abspath(__file__)); tylko = sys.argv[sys.argv.index('--tylko')+1] if '--tylko' in sys.argv else ''
for f in ('brzuch', 'glowa', 'opisy', 'ciecie'):
    if (f in ('opisy', 'ciecie') or not tylko or tylko == f) and os.path.exists(f'{TU}/nacz_{f}.py'): exec(compile(open(f'{TU}/nacz_{f}.py').read(), f'nacz_{f}.py', 'exec')); print('—', f, round(time.time()-t0, 1), 's')
W = dict(t=dict(e=T.wynik()), z=dict(e=Z.wynik()), drzewo=dict(t=T.drz, z=Z.drz), nacz=globals().get('NACZ_ORG', {})); f = T3+'/pok/naczynia.json'; json.dump(W, open(f+'.tmp', 'w'), ensure_ascii=False, allow_nan=False, separators=(',', ':')); os.replace(f+'.tmp', f)
for u in 'tz': E = W[u]['e']; print(u, 'zmienione', sum('zam' in e for e in E), 'nowe', sum('zam' not in e for e in E), 'węzły', len(W['drzewo'][u]))
print(os.path.getsize(f)//1024, 'KB', round(time.time()-t0, 1), 's')
