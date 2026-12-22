# Eksport gotowych ilustracji i napisu do czesci/*.svg (raz; potem składacz czyta same pliki)
import kropki, re, sys
def w(n, s): open(f'czesci/{n}', 'w').write(s); print(f'{n:18s}{len(s.encode()):8d}')
w('kropki.svg', kropki.DEFS)
want = sys.argv[1:] or ['konczyny', 'tulow', 'czaszka', 'serce', 'brzuszek', 'napis']
for n in want:
    if n == 'napis':
        import napis; w('napis.svg', napis.SVG); continue
    m = __import__('art_'+n); o = getattr(m, 'OVER', '')
    w(f'art_{n}.svg', m.BASE+(''.join(o) if isinstance(o, list) else o))
