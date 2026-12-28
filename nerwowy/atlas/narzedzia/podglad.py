#!/usr/bin/env python3
"""Podgląd okolicy z kilku stron (parę sekund, bez przeglądarki).

  python3 narzedzia/podglad.py konczyna_gorna                                  # cała okolica z przodu, z boku, z tyłu
  python3 narzedzia/podglad.py konczyna_gorna --kadr 190,-75,1200,260 --az 0,90,180,270 --el 10 --bryly kosc,ramienny,trojglowy --id promieniow
  python3 narzedzia/podglad.py konczyna_gorna --przekroj z=1200 --kadr 185,-70,1200,110      # przekrój z nazwami mięśni, naczyń i nerwów
  python3 narzedzia/podglad.py --nerw nerw-promieniowy --wzdluz 5              # przekroje prostopadłe do nerwu w pięciu miejscach
--kadr x,y,z,szer[,wys] (mm) · --bryly: grupy (kosc, miesien, narzad…) albo fragmenty id; z „~” na początku = półprzezroczyste · --obok: pokaż też inne okolice (domyślnie tylko rodzice) · -o plik.png"""
import argparse, colorsys, json, re, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from rysunek import *
from cialo import ROB, ATLAS, spis
from nerwy import katalog_autora, odbicie, pliki_gotowe
KAT = None                                                                 # katalog autora (S/nerw/atlas/okolice/<okolica>), gdy podgląd dotyczy jednej okolicy


def wczytaj(okolice=None):
    S = []
    for n, f in pliki_gotowe(KAT).items():
        if okolice is None or n in okolice: S += [dict(q, okolica=f.stem) for q in json.loads(f.read_text())['struktury']]
    return S


def barwa(id, rodzaj='nerw'):
    """stała, dobrze odróżnialna barwa z identyfikatora"""
    h = sum(ord(c)*(i*7+3) for i, c in enumerate(id)) % 997/997; s, v = (.85, .85) if rodzaj != 'zwoj' else (.6, .7); return colorsys.hsv_to_rgb(h, s, v)


def dodaj_nerwy(w, S, nazwy=True, str_='L', filtr=None):
    for q in S:
        if filtr and not re.search(filtr, q['id']+(f"#{q.get('cz')}" if q.get('cz') else '')): continue
        for k, c in enumerate(q['krzywe']):
            for st in (('L', 'P') if str_ == 'LP' else (str_,)):
                cs = c.get('strona', q['strona'])
                if cs in ('L', 'P') and cs != st or cs == 'S' and st == 'P': continue
                P = np.array(c['os'], float); P = odbicie(P) if st == 'P' and cs == 'L+P' else P; w.rura(P, c['r'], barwa(q['id'], q['rodzaj']), (q.get('skr') or skr(q)) if nazwy and k == 0 and st != 'P' else None, .55)


def skr(q):
    t = q['pl']
    for a, b in (('nerwy ', 'nn. '), ('nerw ', 'n. '), ('gałęzie ', 'gg. '), ('gałąź ', 'g. '), ('zwój ', 'zw. '), ('korzeń ', 'k. ')):
        if t.startswith(a): t = b+t[len(a):]; break
    return t+(f" {q['ozn']}" if q.get('ozn') else '')


def dodaj_bryly(w, opis, str_='L'):
    for b in opis.split(','):
        d = b.startswith('~'); b = b.lstrip('~')
        if not b: continue
        ids = b if b in BARWY else sorted({i for (i, s) in spis() if b in i}); w.bryly(ids, duch=.12 if d else None, obie=str_ != 'L')


def main():
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); A.add_argument('okolice', nargs='*'); A.add_argument('--kadr'); A.add_argument('--az', default='0,90,180'); A.add_argument('--el', type=float, default=0); A.add_argument('--bryly', default='kosc'); A.add_argument('--id'); A.add_argument('--przekroj', action='append'); A.add_argument('--nerw'); A.add_argument('--wzdluz', type=int, default=0); A.add_argument('--px', type=int, default=640); A.add_argument('--kol', type=int); A.add_argument('--obok', action='store_true'); A.add_argument('--bez-nazw', action='store_true'); A.add_argument('--strony', default='L'); A.add_argument('--wyjscie', help='katalog autora, jeśli inny niż zwykły'); A.add_argument('-o', default=str(ROB/'zrzuty/podglad.png'))
    a = A.parse_args(); global KAT; a.okolice = [o.removeprefix('o-').replace('-', '_') for o in a.okolice]; KAT = Path(a.wyjscie) if a.wyjscie else katalog_autora(a.okolice[0]) if len(a.okolice) == 1 else None; W = wczytaj(); S = [q for q in W if not a.okolice or q['okolica'] in a.okolice or a.obok]; F = a.id
    if a.nerw: N = [q for q in W if re.search(a.nerw, q['id'])]; assert N, 'nie ma takiego nerwu'
    P = np.concatenate([np.array(c['os']) for q in (N if a.nerw else [q for q in S if (not F or re.search(F, q['id'])) and (not a.okolice or q['okolica'] in a.okolice)]) for c in q['krzywe']]); lo, hi = P.min(0), P.max(0)
    if a.kadr: k = [float(v) for v in a.kadr.split(',')]; c, sz, wy = k[:3], k[3], k[4] if len(k) > 4 else k[3]
    else: c = (lo+hi)/2; sz = max(hi[0]-lo[0], hi[1]-lo[1])*1.15+30; wy = (hi[2]-lo[2])*1.08+20
    V = []
    if a.wzdluz:
        c0 = np.array(N[0]['krzywe'][0]['os'])
        for u in np.linspace(.04, .96, a.wzdluz):
            i = int(u*(len(c0)-1)); w = Przekroj(punkt=c0[i], wzdluz=c0[min(i+2, len(c0)-1)]-c0[max(i-2, 0)], szer=sz if a.kadr else 60, px=a.px, tytul=f"{N[0]['pl']}: {u:.0%} długości ({c0[i][0]:.0f}, {c0[i][1]:.0f}, {c0[i][2]:.0f})"); [w.nerw(np.array(k['os']), k['r'], skr(q), tuple(int(v*255) for v in barwa(q['id']))) for q in S if not F or re.search(F, q['id']) for k in q['krzywe']]; V.append(w)
    elif a.przekroj:
        for z in a.przekroj:
            os_, p = z.split('='); j = 'xyz'.index(os_); o = [k for k in range(3) if k != j]; w = Przekroj(os_, float(p), (c[o[0]], c[o[1]]), sz, a.px)
            for q in S:
                if F and not re.search(F, q['id']): continue
                for k in q['krzywe']: w.nerw(np.array(k['os']), k['r'], skr(q), tuple(int(v*255) for v in barwa(q['id'])))
            V.append(w)
    else:
        for az in a.az.split(','): w = Widok(float(az), a.el, c, sz, wy, a.px); dodaj_bryly(w, a.bryly, a.strony); dodaj_nerwy(w, S, not a.bez_nazw, a.strony, F); V.append(w)
    arkusz(V, a.o, kol=a.kol or min(3, len(V))); print(a.o)
if __name__ == '__main__': main()
