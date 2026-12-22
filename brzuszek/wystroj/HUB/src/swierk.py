# Świerk pod śniegiem. Łapa (gałąź ze śniegiem) jest symbolem; drzewo to piętra łap: boczne opadają na zewnątrz, przednie ku patrzącemu.
# Punkt (0,0) = podstawa pnia, drzewo rośnie w górę. fill = śnieg w świetle, color = śnieg w cieniu (klasa q: strona odwrócona od światła).
from pioro import *
def lapa(id, seed, L=50, n=4, gr=8.5):
    """gałąź od (0,0) w prawo i lekko w dół; n płatów śniegu, igły wystają spod spodu i na końcu"""
    r = random.Random(seed)
    os_ = lambda t: (L*t, 1.5+9*t**1.7)
    top = [(-3, -2)]+[(os_(t)[0], os_(t)[1]-gr*(1-t*.62)*(1+.10*r.uniform(-1, 1))) for t in (.08, .25, .45, .65, .83)]+[(L*1.0, os_(1)[1]-1.2)]
    dol, ig = [], []
    for k in range(n):                                       # od końca ku pniowi
        t1, t0 = 1-k/n, 1-(k+1)/n; z = (4.6+3.6*(1-t0))*(1+r.uniform(-.22, .22))
        for q in np.linspace(0, 1, 7)[:-1]:
            t = t1+(t0-t1)*q; e = math.sin(math.pi*q)**.7; dol.append((os_(t)[0]+e*1.2, os_(t)[1]+z*e*.8-.6))
    sn = Polygon([tuple(p) for p in line(spline(top, closed=False), 1)]+dol+[(-3, 2.5)]).buffer(-.35).buffer(.7).buffer(-.35)
    m = 17
    for k in range(m):                                       # igły: krótkie pęczki odchylone ku końcowi gałęzi
        t = 1-k/m; x, y = os_(t); d = (5.2+5*(1-abs(2*t-1)**2))*(1+r.uniform(-.25, .3)); ig += [(x+1.8+d*.55*t, y+d), (x-L/m*.55, y+1.6)]
    IG = Polygon([(-4, -1), (L*.5, -3), (L+1, os_(1)[1]-1), (L+7, os_(1)[1]+4.5), (L+1.5, os_(1)[1]+3)]+ig+[(-4, 5)]).buffer(0)
    C = sn.difference(affinity.translate(sn, -1.1, -3.3)).buffer(-.2).buffer(.3).intersection(sn)
    f_ = lambda g, e: dgeom(g, e, 40)
    Ls = LineString(IG.exterior.coords).simplify(.35); igd = 'M'+join([num(v) for v in Ls.coords[0]])+'l'+join([num(b[i]-a[i]) for a, b in zip(Ls.coords, list(Ls.coords)[1:-1]) for i in (0, 1)])+'z'
    return f'<g id="{id}"><path d="{igd}" fill="var(--n1)"/><path d="{f_(sn, .5)}"/><path d="{f_(unary_union([q for q in polys(C) if q.area > 1.2]), .5)}" fill="currentColor"/></g>'
def lapa_przod(id, seed):
    """gałąź skierowana ku patrzącemu: krótka, opadająca, z trzema–czterema płatami śniegu i frędzlą igieł"""
    r = random.Random(seed); n = 4 if seed % 2 else 3; hw = 13
    yb = lambda u: 23-9*abs(u)**1.5
    top = [(-hw, yb(-1)-2), (-hw*.78, 3), (-hw*.42, -3.5), (-hw*.05, -6), (hw*.36, -4), (hw*.74, 2.5), (hw, yb(1)-2)]
    dol, ig = [], []
    for k in range(n):
        b, a = 1-2*k/n, 1-2*(k+1)/n; z = 5.5*r.uniform(.75, 1.25)
        for q in np.linspace(0, 1, 7)[:-1]: u = b+(a-b)*q; dol.append((u*hw, yb(u)-2+z*math.sin(math.pi*q)**.7))
    m = 13
    for k in range(m): u = 1-2*(k+.5)/m; d = 7.5*r.uniform(.75, 1.3)*(1-.35*abs(u)); ig += [(u*hw*1.08+u*3, yb(u)+d), ((u-1/m)*hw, yb(u)+.5)]
    sn = Polygon([tuple(p) for p in line(spline(top, closed=False), 1)]+dol).buffer(-.3).buffer(.6).buffer(-.3)
    IG = Polygon([(-hw*.9, 4), (0, -2), (hw*.9, 4)]+ig).buffer(0)
    C = sn.difference(affinity.translate(sn, -1.8, -3.4)).buffer(-.2).buffer(.3).intersection(sn); f_ = lambda g, e: dgeom(g, e, 40)
    Ls = LineString(IG.exterior.coords).simplify(.35); igd = 'M'+join([num(v) for v in Ls.coords[0]])+'l'+join([num(b[i]-a[i]) for a, b in zip(Ls.coords, list(Ls.coords)[1:-1]) for i in (0, 1)])+'z'
    return f'<g id="{id}"><path d="{igd}" fill="var(--n1)"/><path d="{f_(sn, .5)}"/><path d="{f_(unary_union([q for q in polys(C) if q.area > 1.2]), .5)}" fill="currentColor"/></g>'
KOP = '<path d="M-31 6C-25-3-14-6-5-10 5-13 14-7 21-4 27-1 31 2 34 6 14 10-14 10-31 6z" fill="var(--t2)"/><path d="M-31 6C-25-3-14-6-5-10 5-13 11-9 15-7 6-7-1-4-8 0-15 4-23 7-31 6z" fill="var(--t1)"/>'
def drzewo(H, W, n, seed, kat=30, L0=50):
    """<use>… łap; H wysokość, W zasięg najniższych gałęzi, n pięter"""
    r = random.Random(seed); o = []
    U = lambda x, y, a, s, lustro, ciemna, v: f'{v.upper() if ciemna else v}{num(x, 0)},{num(-y, 0)},{num(a, 0)},{"-" if lustro else ""}{num(s*100, 0)},{num(s*100*r.uniform(.92, 1.12), 0)}'
    for i in range(n, 0, -1):                                # od dołu ku górze; piętra gęstnieją ku czubkowi
        t = i/n; y = -H*(.965-.80*t**1.16); w = W*(.13+.87*t**.95); s = w/L0/1.06; a = kat+9*(1-t)
        o.append(U(-1, y, -a+r.uniform(-7, 7), s*r.uniform(.84, 1.12), True, False, r.choice('ab'))); o.append(U(1, y, a+r.uniform(-7, 7), s*r.uniform(.84, 1.12), False, True, r.choice('ab')))
        # przednie gałęzie: małe, wydłużone, w nierównych odstępach – bez par i bez symetrii
        m = 0 if i < 2 else 2 if i < 4 else 3 if i < 7 else 4; ks = list(range(m)); r.shuffle(ks)
        for k in ks:
            x = (-.56+1.12*(k+.5)/m+r.uniform(-.10, .10))*w; p = w/(33+9*m)*r.uniform(.72, 1.12)
            o.append(U(x, y+w*(.17-.17*abs(x)/w)+r.uniform(-.03, .05)*w, -x/w*34+r.uniform(-6, 6), p, r.random() < .5, x > w*.12, r.choice('cd')))
    c = Polygon([(0, -H*.97), (W*.17, -H*.62), (W*.42, -H*.07), (-W*.42, -H*.07), (-W*.17, -H*.62)])
    pien = f'<path d="M{num(-H*.018-1)} 1l{num(H*.006)} {num(-H*.12)}h{num(H*.024+2)}l{num(H*.006)} {num(H*.12)}z" fill="var(--n3)"/><path d="{dgeom(c, .8)}" fill="var(--n2)"/>'
    cz = f'<path d="M{num(-H*.010-.8)} {num(-H*.945)}Q{num(-H*.005)} {num(-H*.985)} 0 {num(-H*1.0)}Q{num(H*.007)} {num(-H*.985)} {num(H*.011+1)} {num(-H*.94)}q{num(-H*.010-1)} 3 {num(-H*.021-1.8)}-.5z"/>'
    return pien+f'<g data-lapy="{";".join(o)}"></g>'+cz+KOP
def maly(H, W, n, seed):
    """drobny świerk do lasu: trzy płaskie tony, kilkaset bajtów"""
    r = random.Random(seed); ig, sn, ci = [], [], []
    for i in range(n):
        t = (i+1)/n; y = -H+H*.92*t; w = W*t**.85*r.uniform(.92, 1.08); h = H*.92/n*1.7; j = lambda a=.12: r.uniform(-a, a)*w
        ig.append(Polygon([(0, y-h), (w*.55, y-h*.42), (w+j(), y+h*.10), (w*.72, y+h*.02), (w*.45+j(), y+h*.17), (w*.12, y+h*.04), (-w*.28+j(), y+h*.18), (-w*.62, y+h*.03), (-w+j(), y+h*.10), (-w*.55, y-h*.42)]))
        sn.append(Polygon([(0, y-h), (w*.50, y-h*.44), (w*.86, y-h*.07), (w*.52, y-h*.12), (w*.30, y-h*.02), (w*.02, y-h*.16), (-w*.28, y-h*.01), (-w*.55, y-h*.13), (-w*.86, y-h*.07), (-w*.50, y-h*.44)]))
        ci.append(Polygon([(0, y-h), (w*.50, y-h*.44), (w*.86, y-h*.07), (w*.52, y-h*.12), (w*.30, y-h*.02), (w*.10, y-h*.15), (w*.16, y-h*.5)]))
    ov = None; S_, C_ = [], []
    for g, s, c in zip(ig, sn, ci):
        S_.append(s if ov is None else s.difference(ov)); C_.append(c if ov is None else c.difference(ov)); ov = g if ov is None else ov.union(g)
    P = lambda g, a=1.2: ''.join('M'+join([num(v) for v in q.exterior.coords[0]])+'L'+join([num(v) for p in list(LineString(q.exterior.coords).simplify(.3).coords)[1:-1] for v in p])+'z' for q in polys(g) if q.area > a)
    return f'<path d="M-1.6 1v{num(-H*.12)}h3.2V1z{P(unary_union(ig))}" fill="var(--n1)"/><path d="{P(unary_union(S_))}" fill="var(--t2)"/><path d="{P(unary_union(C_))}" fill="var(--t3)"/>'
LAPY = lapa('lpa', 3, n=4)+lapa('lpb', 11, n=5, gr=7.6)+lapa_przod('lpc', 4)+lapa_przod('lpd', 7)
DRZEWA = {'swA': drzewo(310, 88, 11, 5), 'swB': drzewo(230, 78, 9, 8, 27), 'swC': drzewo(170, 54, 7, 12, 31), 'swD': maly(64, 17, 5, 3), 'swE': maly(54, 13, 4, 21), 'swF': maly(74, 18, 6, 8)}
SYM = LAPY+''.join(f'<g id="{k}" fill="var(--t1)" color="var(--t3)">{v}</g>' if k in ('swA', 'swB', 'swC') else f'<g id="{k}">{v}</g>' for k, v in DRZEWA.items())
if __name__ == '__main__':
    import kropki
    print('łapy', len(LAPY), {k: len(v) for k, v in DRZEWA.items()})
    open('t/sw.html', 'w').write(f'<style>:root{{--n1:#1d3f4a;--n2:#122c3c;--n3:#2b2433;--t1:#f3f6ff;--t2:#cdd8f1;--t3:#9fafdc;--t4:#7f91c8}}.q{{fill:var(--t2);color:var(--t4)}}body{{margin:0;background:#8c86ba}}</style><svg width="900" height="330" viewBox="0 0 900 330"><defs>{kropki.DEFS}{SYM}</defs><use href="#swA" x="110" y="320"/><use href="#swB" x="300" y="320"/><use href="#swC" x="440" y="320"/><use href="#swD" x="540" y="315"/><use href="#swE" x="590" y="315"/><use href="#swF" x="630" y="315"/><use href="#swA" transform="translate(760 320)scale(.5)"/><use href="#swC" transform="translate(840 320)scale(-.6 .6)"/><use href="#lpa" x="500" y="60" fill="#fff" color="#9fafdc"/><use href="#lpb" x="600" y="60" fill="#fff" color="#9fafdc"/></svg>')
