"""Przycina kroje z paczek @fontsource-variable do potrzebnych znaków.
  python przygotuj_kroje.py <katalog node_modules/@fontsource-variable>
Paczki: ysabeau, atkinson-hyperlegible-next (obie na licencji SIL OFL 1.1)."""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
ZNAKI = ''.join(map(chr, range(32, 127))) + 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ\u00a0–—„”’…×‹›'
CEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kroje')
KROJE = {'ysabeau': ('Ysabeau', (200, 700)), 'atkinson-hyperlegible-next': ('Atkinson', (400, 700))}
for paczka, (nazwa, wght) in KROJE.items():
    for czesc in ('latin', 'latin-ext'):
        f = TTFont(f'{sys.argv[1]}/{paczka}/files/{paczka}-{czesc}-wght-normal.woff2'); f.flavor = None
        mam = [c for c in f.getBestCmap() if chr(c) in ZNAKI]
        o = subset.Options(); o.layout_features = ['kern', 'liga', 'lnum', 'pnum', 'tnum', 'mark', 'mkmk', 'ccmp', 'locl']; o.flavor = 'woff2'; o.hinting = False
        s = subset.Subsetter(o); s.populate(unicodes=mam); s.subset(f)
        f = instantiateVariableFont(f, {'wght': wght}); f.flavor = 'woff2'
        p = f'{CEL}/{nazwa}-{czesc}.woff2'; f.save(p); print(p, len(mam), os.path.getsize(p))

# Pochyły Ysabeau tylko do nazw łacińskich w odpowiedziach: same litery podstawowe.
f = TTFont(f'{sys.argv[1]}/ysabeau/files/ysabeau-latin-wght-italic.woff2'); f.flavor = None
o = subset.Options(); o.layout_features = ['kern', 'liga', 'ccmp']; o.flavor = 'woff2'; o.hinting = False
s = subset.Subsetter(o); s.populate(unicodes=[c for c in f.getBestCmap() if 32 <= c < 127 or c in (0xa0, 0x2013, 0x2026)]); s.subset(f)
f = instantiateVariableFont(f, {'wght': (400, 700)}); f.flavor = 'woff2'
p = f'{CEL}/Ysabeau-pochyly.woff2'; f.save(p); print(p, os.path.getsize(p))
