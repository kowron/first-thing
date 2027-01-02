#!/usr/bin/env python3
"""Arkusz zbiorczy okolicy: jeden obrazek do sprawdzenia i do oddania (parę sekund, bez przeglądarki).

  python3 narzedzia/arkusz.py udo -o arkusz-udo.png            # cztery strony + spis struktur z numerami, stronami Bochenka i pewnością przebiegu
  python3 narzedzia/arkusz.py udo --bryly kosc,~miesien        # inne tło (jak w podglad.py)
Numery na widokach odpowiadają wierszom spisu. Czerwona kropka przy numerze: kontrola zgłasza błąd, pomarańczowa: uwagę."""
import argparse, json, sys, textwrap
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parent))
from rysunek import Widok
from podglad import barwa, dodaj_bryly
import kontrola
from kontrola import klucz, okolice, sprawdz
from nerwy import katalog_autora
from cialo import dlugosci


def kroj(w, gruby=False):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if gruby else ''),):
        if Path(f).exists(): return ImageFont.truetype(f, w)
    return ImageFont.load_default()


def main():
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); A.add_argument('okolica'); A.add_argument('-o', default=None); A.add_argument('--bryly', default='kosc'); A.add_argument('--az', default='0,90,180,-60'); A.add_argument('--px', type=int, default=640); a = A.parse_args()
    a.okolica = a.okolica.removeprefix('o-').replace('-', '_'); kontrola.KAT = katalog_autora(a.okolica); W = okolice(); D = W[a.okolica]; S = [q for q in D['struktury'] if q['krzywe'] or q.get('p')]; B, U, _, br = sprawdz(a.okolica, W); zle = {x.split(':')[0].split(' (')[0] for x in B}; uw = {x.split(':')[0].split(' (')[0] for x in U}
    P = np.concatenate([np.array(c['os']) for q in S for c in q['krzywe'] if c.get('strona', q['strona']) != 'P']+[np.zeros((0, 3))]); lo, hi = np.percentile(P, .5, axis=0)-12, np.percentile(P, 99.5, axis=0)+12; c = (lo+hi)/2; sz = max(hi[0]-lo[0], hi[1]-lo[1])*1.12; wy = (hi[2]-lo[2])*1.06; px = a.px; V = []
    for az in a.az.split(','):
        w = Widok(float(az), 0, c, max(sz, wy*.55), max(wy, sz*.8), px); dodaj_bryly(w, a.bryly)
        for i, q in enumerate(S, 1):
            for k, o in enumerate(q['krzywe']):
                if o.get('strona', q['strona']) != 'P': w.rura(np.array(o['os']), o['r'], barwa(q['id']+str(q.get('cz') or ''), q['rodzaj']), str(i) if k == 0 else None, .55)
            if q.get('p'): w.punkt(np.array(q['p']), str(i))
        V.append(w.obraz() if hasattr(w, 'obraz') else w.zloz())
    h = max(v.size[1] for v in V); szer = sum(v.size[0] for v in V)+8*(len(V)-1); kol = 3; wk = szer//kol; f, fb, wys = kroj(13), kroj(13, True), 17; wier = []
    for i, q in enumerate(S, 1):
        dl = max((dlugosci(np.array(o['os']))[-1] for o in q['krzywe']), default=0); t = f"{q.get('nazwa') or q['pl']} – {q.get('la') or '?'} · s. {q.get('s') or '?'} · p{q['poziom']} · {dl:.0f} mm"+(f" · od: {', '.join(z['id'] for z in q['od'][:2])}" if q.get('od') else '')+(f" · pewność: {q['pewnosc']}" if q.get('pewnosc') else '')+(f" · {q['uw']}" if q.get('uw') else ''); wier.append((i, klucz(q), textwrap.wrap(t, int(wk/7.4))))
    ile = sum(len(w[2]) for w in wier); na = ile//kol+3; O = Image.new('RGB', (szer, h+44+na*wys+30), 'white'); d = ImageDraw.Draw(O); d.text((10, 10), f"{D['nazwa']} ({a.okolica}.py) · {len(S)} struktur · błędy {len(B)} · uwagi {len(U)} · z rejestru brakuje {len(br)}", font=kroj(18, True), fill='#2A1A47'); x = 0
    for v in V: O.paste(v, (x, 40)); x += v.size[0]+8
    k = y = 0
    for i, kl, L in wier:
        if y+len(L) > na: k += 1; y = 0
        X, Y = k*wk+8, h+52+y*wys; b = '#D8402F' if kl in zle else '#E8902C' if kl in uw else '#8fae8b'; d.ellipse((X, Y+4, X+8, Y+12), fill=b); d.text((X+13, Y), f'{i}.', font=fb, fill='#2A1A47')
        for j, l in enumerate(L): d.text((X+42, Y+j*wys), l, font=f, fill='#2A1A47')
        y += len(L)
    wyj = a.o or f'arkusz-{a.okolica}.png'; O.save(wyj); print(wyj, O.size, f'błędy {len(B)}, uwagi {len(U)}')
if __name__ == '__main__': main()
