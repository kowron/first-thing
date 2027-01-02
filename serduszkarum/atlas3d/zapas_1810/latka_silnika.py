#!/usr/bin/env python3
"""Łatka silnika do unaczynienia (dwa miejsca, idempotentna): python3 cache/nacz/latka_silnika.py [katalog atlas3d_src] – listy „-…” (ukryte przy tym narządzie) i „~…” (dopiero w zbliżeniu) z naczynia.json"""
import sys, os
K = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/silnik/atlas3d_src'; ile = 0
for f, a, b in (('pok.js', "    for (const n of [...g.zb, ...g.dr]) { g.wid.add(n);", "    const lista = z => { const q = (o.gal || []).find(x => x[0] === z), W = new Set(); if (q) for (const c of q.slice(1).split(';')) { const [i, s, l] = c.split('|'), Z = new Set(l.split(',').map(Number)); for (const n of this.A.poId.get(i) || []) if (E[n].str === s && Z.has(E[n].cz || 0)) W.add(n); } return W; }; for (const n of lista('-')) { g.zb.delete(n); g.dr.delete(n); } g.blisko = lista('~'); for (const x of [...g.gal]) if (x[0] === '-' || x[0] === '~') g.gal.delete(x);       // przy narządzie tylko naczynia, które do niego dochodzą (nacz_ciecie.py); część gęstych tętniczek dopiero w zbliżeniu\n"),
                 ('main.js', "if (this.org) g = this.org.zb.has(n) || rola ? 1 : 0;", " if (this.org && g && this.org.blisko && this.org.blisko.has(n) && !this.zlC[n]) g = ogr((lm - Math.log(this.org.m0) - .16) / .22, 0, 1);")):
    p = K+'/'+f; s = open(p, encoding='utf8').read()
    if b.strip()[:60] in s: print(f, 'już jest'); continue
    if s.count(a) != 1: raise SystemExit(f'{f}: nie znajduję miejsca')
    s = s.replace(a, b+a if f == 'pok.js' else a+b); open(p, 'w', encoding='utf8').write(s); ile += 1; print(f, 'wstawione')
