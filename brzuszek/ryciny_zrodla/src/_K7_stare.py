"""Mostek do skryptów starych rycin (o3lib) dla poprawek zlecenia K7: prawdziwe szerokości napisów, zapis do wskazanego katalogu, wstawki z nowej biblioteki."""
import sys, os
sys.dont_write_bytecode = True
_R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(_R, 'stare_src'))
import o3lib
import _K7_wspolne as K
import re
o3lib.FIGDIR = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(os.path.dirname(_R), 'data/notatka/fig')
o3lib.tw = lambda t, fs=12.5, fw=650: K.szer(t, fs, fw) * .89
o3lib.measure = lambda items: [K.szer(*i) * .89 for i in items]


def krotko(svg):
    """ścieżki względne z 1 miejscem po przecinku, zaokrąglone końce raz na całą rycinę"""
    svg = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % K.krotka(m.group(1)), svg)
    if ';stroke-linecap:round;stroke-linejoin:round' in svg and '</defs>' in svg:
        i = svg.index('</defs>') + 7
        svg = svg[:i] + '<g style="stroke-linecap:round;stroke-linejoin:round">' + svg[i:].replace(';stroke-linecap:round;stroke-linejoin:round', '').replace('</svg>', '</g></svg>')
    return svg


class Wstawka(K.Svg):
    """Rysunek pomocniczy nową biblioteką; tekst() oddaje i czyści treść."""

    def tekst(self):
        t = '\n'.join(self.body)
        self.body.clear()
        return t
