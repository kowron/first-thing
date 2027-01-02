# -*- coding: utf-8 -*-
import json, re, sys
S = '/tmp/claude-0/s/560123589124/scratchpad/'
def norm(t):
    t = t.replace('­', '')
    t = re.sub(r'[-¬]\s*\n\s*', '', t)
    t = t.lower()
    return re.findall(r'[0-9a-ząćęłńóśźż]+', t)
pages = open(S + 'zrodla_dod/junqueira.txt', encoding='utf-8', errors='replace').read().split('\f')
book = []
for p in range(314, 373):
    book += norm(pages[p + 11 - 1]) + ['|']
G = set(tuple(book[i:i+6]) for i in range(len(book) - 5))
def check(text):
    out = []
    # w obrębie zdania
    for sent in re.split(r'(?<=[.!?])\s+|\n', text):
        w = norm(sent)
        for i in range(len(w) - 5):
            if tuple(w[i:i+6]) in G: out.append(' '.join(w[i:i+6]))
    return out
def teksty(k):
    yield 'kr', k['kr']
    yield 'wi', k.get('wi', '')
    for p in k.get('punkty', []): yield 'pkt', p
    for row in k.get('tab', []) or []:
        for c in row: yield 'tab', str(c)
