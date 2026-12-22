"""składa ../wnetrze.css z robocze/wnetrze.src.css: wstawia koronki i winiety jako data-URI (rysowane tym samym warsztatem co motywy).
   Znaczniki: @@RAMA(papier,kreska)  @@LAMOWKA(kolor)  @@ZABKI(kolor)  @@SCIEG(kolor)  @@WINIETA(liść,łodyga,pąk,obwódka)  @@PLATEK(kolor)"""
import re, os
from n_wspolne import *
H = os.path.dirname(os.path.abspath(__file__))
C = lambda c: c.replace('#', '%23')

def uri(w, h, body, k=3, vb=None):
    """k – zagęszczenie: przeglądarka rysuje obraz w ramce raz, więc rozmiar własny musi starczyć ekranom o gęstości 3"""
    return "url(\"data:image/svg+xml,%%3Csvg xmlns='http://www.w3.org/2000/svg' width='%g' height='%g' viewBox='%s'%%3E%s%%3C/svg%%3E\")" % (w * k, h * k, vb or '0 0 %g %g' % (w, h), body.replace('<', '%3C').replace('>', '%3E').replace('"', "'"))

def sciezka(g, k=10, tol=.05):
    d = ''.join(ring_d(r, tol, k) for r in rings_of(g, .05))
    return re.sub(r'O(-?\d+) ?(-?\d+) (\d+)', lambda m: 'M%d %da%s %s 0 1 0 %d 0a%s %s 0 1 0-%d 0z' % (int(m[1]) - int(m[3]), int(m[2]), m[3], m[3], 2 * int(m[3]), m[3], m[3], 2 * int(m[3])), d)

kolko = lambda x, y, r: 'M%g %ga%g %g 0 1 0 %g 0a%g %g 0 1 0-%g 0z' % (round(x - r, 2), round(y, 2), r, r, 2 * r, r, r, 2 * r)

def RAMA(papier, kreska):
    """papierowa podkładka z koronkowym brzegiem (border-image 12/12px, wystaje 7px): ząbek co 10 px, dziurka w każdym"""
    s, r, m = 10, 5.4, 1.6; h = round(math.sqrt(r * r - 25), 2); c = [m + r, m + r + s, m + r + 2 * s]; q = round(5 + h, 2); A = 'a5.4 5.4 0 '
    d = 'M%g %g' % (c[0] + 5, round(c[0] - h, 2)) + A + '0 1 10 0' + A + '1 1 %g %g' % (q, q) + A + '0 1 0 10' + A + '1 1-%g %g' % (q, q) + A + '0 1-10 0' + A + '1 1-%g-%g' % (q, q) + A + '0 1 0-10' + A + '1 1 %g-%gz' % (q, q)
    H_ = ''.join(kolko(x, y, 1.15) for x, y in ((c[1], c[0] - 1.7), (c[1], c[2] + 1.7), (c[0] - 1.7, c[1]), (c[2] + 1.7, c[1]), (c[0] - 1.3, c[0] - 1.3), (c[2] + 1.3, c[0] - 1.3), (c[0] - 1.3, c[2] + 1.3), (c[2] + 1.3, c[2] + 1.3)))
    return uri(34, 34, '<path d="%s" transform="translate(0 1.1)" fill="%s" fill-opacity=".55"/><path fill-rule="evenodd" d="%s%s" fill="%s"/><path d="%s" fill="none" stroke="%s" stroke-width=".9"/>' % (d, C(kreska), d, H_, C(papier), d, C(kreska)))

def LAMOWKA(kol):
    """koronkowa lamówka lewego brzegu ramki: pasek i ząbki do środka (kafel 12×10, powtarzany w pionie; pusta kolumna z obu stron, żeby przeciwległy brzeg nie przebijał cienką linią)"""
    h = round(math.sqrt(5.4 ** 2 - 25), 2)
    return uri(12, 10, '<path fill-rule="evenodd" d="M1 0h%ga5.4 5.4 0 0 1 0 10h-%gz%s" fill="%s"/>' % (round(2.6 + h, 2), round(2.6 + h, 2), kolko(5.5, 5, 1.15), C(kol)))

def ZABKI(kol):
    """ząbki zwisające z nagłówka tabeli (kafel 10×8, pusty wiersz u góry i u dołu)"""
    return uri(10, 8, '<path fill-rule="evenodd" d="M0 1h10a5 5 0 0 1-10 0z%s" fill="%s"/>' % (kolko(5, 2.9, 1.05), C(kol)))

def SCIEG(kol):
    """ścieg: migdałowe nacięcia w linii (kafel 14×4)"""
    return uri(14, 4, '<path d="M2 2q5-2.6 10 0q-5 2.6-10 0z" fill="%s"/>' % C(kol))

def WINIETA(lisc, lodyga, pak, obw):
    """winieta między podrozdziałami: dwie gałązki i pąk lelui (132×20)"""
    G = [ribbon(curve('8,0 26,-1.6 46,1.4 63,0'), lambda t: 1.7 - .9 * t, n=24)]; p = Path(curve('8,0 26,-1.6 46,1.4 63,0'))
    for i in range(5):
        t = .10 + i * .185; x, y, a = p.at(p.L * t); k = 1 - .12 * i
        for sd in (1, -1): G.append(T(leaf(10.6 * k, 5 * k, .46), x, y, a + sd * 44))
    x, y, a = p.at(p.L); G.append(T(leaf(5.4, 2.8, .46), x, y, a)); L = both(U(G))
    b = sym('0,-8.6! 3.4,-4.4 4.2,0 2.8,4.6 0,6.6'); c = both(T(leaf(9, 4.4, .5), 1.4, 4.8, -38)); pk = U(b, c)
    return uri(132, 20, '<g transform="scale(.1)"><path d="%s" fill="%s"/><path d="%s" fill="%s"/><path fill-rule="evenodd" d="%s" fill="%s"/></g>' % (sciezka(L), C(lisc), sciezka(soft(pk.buffer(1.3), .4)), C(obw), sciezka(cut(pk, dr(8, 2.4, 0, 3.6, -90))), C(pak)), 3, '-66 -10 132 20')

s = open(H + '/wnetrze.src.css', encoding='utf8').read()
s = re.sub(r'@@([A-Z]+)\(([^)]*)\)', lambda m: globals()[m[1]](*m[2].split(',')), s)
open(H + '/../wnetrze.css', 'w', encoding='utf8').write(s); print('wnetrze.css %.1f KB' % (len(s.encode()) / 1024))
