#!/usr/bin/env python3
"""Sprawdza źródła notatek (FORMAT.md).
   python3 sprawdz.py [rozdzialy/10-rdzen.md …]      bez argumentów: wszystkie. Kod wyjścia 1 = są błędy
   python3 sprawdz.py --okolice|--schematy|--struktury|--baza [słowo]     ściągawki do wpisywania odwołań"""
import re, sys
from pathlib import Path
import czytnik as C

def sciaga(co, s):
    s = C.prosto(s); tr = lambda *t: s in C.prosto(' '.join(map(str, t)))
    if co == '--okolice':
        for k, o in C.okolice().items():
            if not tr(k, o.get('n')): continue
            print(f'\n{k}  {o.get("n")}' + ('  · rozsuwa' if o.get('rozsun') else '')); [print(f'    widok {w["id"]:<34} {w.get("n") or ""}' + ('  (bez warstw)' if w.get('gleb') is False else '')) for w in o.get('widoki') or []]
            if o.get('glebokosc'): print('    warstwy: ' + ' · '.join(f'{g["id"]} ({g.get("n")})' for g in o['glebokosc']))
            print('    nazwy: ' + ', '.join(o.get('pod') or []))
    elif co == '--schematy': [print(f'{k:<44} {q["tytul"]}  [{q["grupa"]}]') for k, q in C.schematy().items() if tr(k, q['tytul'], q['grupa'])]
    elif co == '--struktury': [print(f'{k:<50} {q.get("pl")} ({q.get("la") or "–"})  {q.get("okolica") or ""}') for k, q in C.struktury().items() if tr(k, q.get('pl'), q.get('la'))]
    elif co == '--baza': [print(f'{k:<6} {p["ile"]}×  {p["tresc"]}') for k, p in C.baza().items() if tr(k, p['tresc'])]

def main(a):
    if a and a[0].startswith('--'): return sciaga(a[0], ' '.join(a[1:])) or 0
    R = C.wczytaj(); gdzie = C.razem(R); wyb = {Path(x).stem for x in a}; zle = 0
    if wyb - {r.id for r in R}: print('nie ma rozdziału:', ', '.join(wyb - {r.id for r in R})); return 1
    for r in R:
        if wyb and r.id not in wyb: continue
        sl = sum(s['slow'] for s in r.sek); n = len(r.kol); z3 = sum(r.ryc[i]['r'] in ('plansza', 'schemat') for i in r.kol)
        for i, s in enumerate(r.sek):                                          # podrozdział ## razem ze swoimi ###
            if s['p'] == 2:
                G = [s] + next((r.sek[i+1:j] for j in range(i+1, len(r.sek)+1) if j == len(r.sek) or r.sek[j]['p'] == 2), []); ids = {x['id'] for x in G}
                if not any(x['ryc'] for x in G) and not any(ids & set(q['nalezy']) for q in r.ryc.values()): r.uwaga(s['nr'], f'podrozdział „{C.goly(s["t"])}” nie ma żadnej ryciny')
        for nn, l in r.wiersze:
            if re.search(r'\d\s*(mm|cm)\b', l): r.uwaga(nn, 'wymiar: ' + re.search(r'[\d,–-]+\s*(mm|cm)\b', l)[0])
        if sl and 1000*n/sl < C.CEL_RYCIN: r.uwaga(1, f'za mało rycin: {1000*n/sl:.2f} na 1000 słów, ma być co najmniej {C.CEL_RYCIN}'.replace('.', ','))
        print(f'\n{r.id}: {sl} słów, {len(r.sek)} podrozdziałów, {n} rycin ({1000*n/max(1, sl):.2f} na 1000 słów; z atlasu {100*z3//max(1, n)}%), pytań {sum(len(s["baza"]) for s in r.sek)}')
        for co, L in (('BŁĄD ', sorted(r.bledy)), ('uwaga', sorted(r.uwagi))): [print(f'  {co} w. {nn}: {t}') for nn, t in L]
        zle += len(r.bledy)
    dz = {r.dzial for r in R if not r.probny and (not wyb or r.id in wyb)}
    if not wyb:
        for d in sorted(dz):
            brak = [q for q in C.baza() if q.startswith(d) and q not in gdzie]
            if brak: print(f'\ndział {d}: bez miejsca w notatkach {len(brak)} pytań: ' + ' '.join(brak))
    print(f'\nbłędów: {zle}'); return 1 if zle else 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
