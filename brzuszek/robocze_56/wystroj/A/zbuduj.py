#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Składa A/template.html: baza (src/baza.html) + wycinanki (rys/okazy.py) + arkusz i kod wystroju (src/*). Użycie: python3 zbuduj.py [bez-rysunku]"""
import sys, os, json, subprocess, re
A = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(os.path.dirname(A)); S = os.path.join(A, 'src')
rd = lambda p: open(p, encoding='utf8').read()
if 'bez-rysunku' not in sys.argv:
    r = subprocess.run([sys.executable, 'okazy.py', 'okazy.json'], cwd=os.path.join(A, 'rys'), capture_output=True, text=True)
    if r.returncode: print(r.stderr[-3000:]); sys.exit(1)
T = rd(os.path.join(S, 'baza.html'))
def rep(old, new, n=1):
    global T
    c = T.count(old)
    if c != n: raise SystemExit('ŁATKA: oczekiwano %d×, jest %d×: %s' % (n, c, old[:110]))
    T = T.replace(old, new)
def cutout(a, b, new):
    """zamienia fragment od a (włącznie) do b (bez b)"""
    global T
    if T.count(a) != 1: raise SystemExit('ŁATKA: początek %d×: %s' % (T.count(a), a[:110]))
    i = T.index(a); j = T.index(b, i); T = T[:i] + new + T[j:]
ns = dict(rep=rep, cutout=cutout, rd=rd, S=S, json=json, re=re, A=A)
exec(compile(rd(os.path.join(S, 'latki.py')), 'latki.py', 'exec'), ns)
D = rd(os.path.join(A, 'rys', 'okazy.json'))
rep('/*ZI>*/{}/*<ZI*/', '/*ZI>*/' + D + '/*<ZI*/')
open(os.path.join(A, 'template.html'), 'w', encoding='utf8').write(T)
b = os.path.getsize(os.path.join(S, 'baza.html')); print('template.html: %.0f KB (+%.0f KB względem bazy; okazy %.0f KB)' % (len(T.encode()) / 1024, (len(T.encode()) - b) / 1024, len(D) / 1024))
r = subprocess.run([sys.executable, '-I', 'tools/build_site.py', '--data', 'przed/data', '--template', 'wystroj/A/template.html', '--out', 'wystroj/A/site'], cwd=W, capture_output=True, text=True)
print((r.stdout + r.stderr).strip().split('\n')[-1])
