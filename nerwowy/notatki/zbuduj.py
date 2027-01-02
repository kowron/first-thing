#!/usr/bin/env python3
"""Źródła notatek → pliki strony działu: ../robocza/final/notatki/ (spis.js, po jednym r-<rozdział>.js, ryciny).
   python3 zbuduj.py [--probny] [--bez-blednych] [--do KATALOG]
   --probny: razem z rozdziałami próbnymi (pliki zaczynające się od „_”). Błąd w źródłach zatrzymuje budowanie; --bez-blednych: pomija rozdziały z błędami i składa resztę."""
import gzip, hashlib, json, re, shutil, sys
import czytnik as C
CEL = C.NERWOWY/'robocza/final/notatki'

KARTKA = 'color:#1b2520;background:#fdfbf2;border-radius:14px;padding:6px;box-sizing:border-box'

def svg(r, id):
    t = (C.RYCINY/r.ryc[id]['plik']).read_text(encoding='utf-8'); t = re.sub(r'<\?xml.*?\?>|<!--.*?-->|<!DOCTYPE[^>]*>', '', t, flags=re.S); t = re.sub(r'>\s+<', '><', t).strip()
    if '--fig-' in t: t = t.replace('<svg', f'<svg style="{KARTKA}"', 1)                       # rycina w barwach Brzuszka: własna jasna kartka, ta sama w dzień i w nocy
    return re.sub(r'^<svg([^>]*?)\s(?:width|height)="[^"]*"', r'<svg\1', re.sub(r'^<svg([^>]*?)\s(?:width|height)="[^"]*"', r'<svg\1', t))

def main(a):
    DO = C.Path(a[a.index('--do') + 1]).resolve() if '--do' in a else CEL; R = C.wczytaj('--probny' in a); C.razem(R); zle = [(r.id, n, t) for r in R for n, t in r.bledy]
    if zle:
        [print(f'BŁĄD {i} w. {n}: {t}') for i, n, t in zle]
        if '--bez-blednych' not in a: return 1
        R = [r for r in R if not r.bledy]; print('pominięte rozdziały: ' + ', '.join(sorted({i for i, _, _ in zle}))); [r.donikad.clear() or r.uwagi.clear() for r in R]; C.razem(R)
    DO.mkdir(exist_ok=True, parents=True); [p.unlink() for p in DO.iterdir() if p.suffix in ('.js', '.webp')]; js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'); spis = []; pl = {}
    for r in R:
        ryc = {}
        for i in r.kol:
            q = {k: v for k, v in r.ryc[i].items() if k not in ('n', 'plik')}; f = r.ryc[i].get('plik', '')
            if f.endswith('.svg'): q['svg'] = svg(r, i)
            elif f: q['plik'] = f; shutil.copy(C.RYCINY/f, DO)
            ryc[i] = q
        for s in r.sek: s['html'] = re.sub(r'<a href="#" data-do="([^"]+)">(.*?)</a>', lambda m: m[2] if m[1] in r.donikad else m[0], s['html'])
        sek = [{k: s[k] for k in ('id', 'p', 't', 's', 'male', 'baza', 'tez', 'html') if s[k] or k in ('id', 'p')} for s in r.sek]
        pl[f'r-{r.id}.js'] = f'(self.NOTATKI_R=self.NOTATKI_R||{{}})[{js(r.id)}]={js({"sek": sek, "ryc": ryc, "kol": r.kol})};\n'
        spis.append({'id': r.id, 't': r.t, **({'sub': r.sub} if r.sub else {}), 'zrodlo': r.zrodlo, 'dzial': r.dzial, **({'probny': 1} if r.probny else {}), 'sek': [{'id': s['id'], 'p': s['p'], 't': C.goly(s['t']), **({'male': 1} if s['male'] else {}), **({'baza': s['baza']} if s['baza'] else {})} for s in r.sek]})
    w = hashlib.sha1(''.join(pl.values()).encode()).hexdigest()[:8]; pl['spis.js'] = f'self.NOTATKI_SPIS={js({"w": w, "r": spis})};\n'
    for n, t in pl.items(): (DO/n).write_text(t, encoding='utf-8'); print(f'{n}: {len(t.encode())/1024:.0f} KB, spakowane {len(gzip.compress(t.encode(), 9))/1024:.0f} KB')
    print(f'{len(R)} rozdziałów → {DO}'); return 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
