"""listki stanu pytania jako obrazki CSS (bez SVG w każdym wierszu, żeby lista otwierała się szybko):
k – umiem (zielony z wyciętym ptaszkiem), m – do powtórki (bursztyn), n – nowe (obrys; maska), o – ogonek łączący listek z łodygą (maska)"""
L = 'M1.2 22C-1.5 12.3 3.7 1.2 22 .8 23.7 14.1 14.9 24.5 1.2 22Z'
CK = 'M5.9 12.5l3.5 3.5 6.5-7.1'
RP = 'M15.3 10.9a4.7 4.7 0 0 0-8.45-2.3l-.85 1M5.8 6.8v2.9h2.9M6.2 13.3a4.7 4.7 0 0 0 8.45 2.3l.85-1M15.7 17.4v-2.9h-2.9'


def _p(d, fill, dy=0, op=None):
    return "<path d='%s' fill='%s'%s%s/>" % (d, fill, " transform='translate(0 %s)'" % dy if dy else '', " opacity='%s'" % op if op else '')


def _s(d, w, c, dy=0):
    return "<path d='%s' fill='none' stroke='%s' stroke-width='%s' stroke-linecap='round' stroke-linejoin='round'%s/>" % (d, c, w, " transform='translate(0 %s)'" % dy if dy else '')


def listek(k):
    vb = '-1 -1 24 25'
    if k == 'k':
        b = _p(L, '#03150c', 1.3, .24) + _p(L, '#71b690', -.5) + _p(L, '#1a8a4c') + _s(CK, 2.9, '#0e4c2a', -.45) + _s(CK, 2.7, '#fffdf3', .35)
    elif k == 'm':
        b = _p(L, '#03150c', 1.3, .2) + _p(L, '#ffd97a', -.5) + _p(L, '#eeae1f') + _s(RP, 1.9, '#3d2a00')
    elif k == 'n':
        b = _s('M2 21.2C-.2 12.7 4.6 2.3 21.1 1.7 22.3 13.5 14.4 23.3 2 21.2Z', 1.9, '#000') + _s('M2.2 21C5.6 16.3 9 12.9 13.5 9.5', 1.5, '#000')
    else:
        vb = '-6 -1 29 31'
        b = _s('M2.6 20.7C2 22.2 1.1 23.4-.1 24.4', 2.3, '#000')
    s = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='%s'>%s</svg>" % (vb, b)
    return s.replace('#', '%23').replace('<', '%3C').replace('>', '%3E')
