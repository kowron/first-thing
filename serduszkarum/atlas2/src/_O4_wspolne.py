"""Wspólne dla zlecenia O4: geometria obu płuc w cm (a = od przodu ku tyłowi 0..16, z = od szczytu w dół 0..25)
i malarz tkanki płucnej (rzeźba: rowki i wgłębienia liczone w mapie wysokości, siatka zrazików)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
import atlaslib as al
from atlaslib import *
from atlaslib import _hex, _smo
import shapely

PLUCO  = ('#8d5a5c', '#d8a39d', '#f8ddd5', '#5f3438')
PLUCO2 = ('#87575c', '#cf9a98', '#f3d5cf', '#5a3238')      # płat dolny – odrobinę chłodniejszy
PLUCO3 = ('#91605b', '#ddac9f', '#fae2d6', '#643a37')      # płat środkowy / języczek – cieplejszy
OPLUCNA = ('#a98f86', '#ecdcd0', '#fffaf3', '#775b52')
T_PL = ('#4d5c86', '#97a5cb', '#dfe6f5', '#39456b')        # tt. płucne (krew odtlenowana)
Z_PL = ('#96423f', '#d67f76', '#f8cfc4', '#6b2c2c')        # żż. płucne (krew utlenowana)
OSK  = ('#93a0a0', '#d9e0da', '#fbfdf8', '#5f6d6c')
WEZEL = ('#4a5148', '#8d968a', '#cfd6c9', '#343a33')

# ---------------------------------------------------------------- malarz
def _linie_maska(P, linie, ok, sz, ss=2):
    X0, Y0, X1, Y1 = ok; k = P.sk
    im = Image.new('L', ((X1-X0)*ss, (Y1-Y0)*ss), 0); d = ImageDraw.Draw(im)
    for ln in linie:
        d.line([((x*k-X0)*ss, (y*k-Y0)*ss) for x, y in ln], fill=255, width=max(1, int(round(sz*k*ss))), joint='curve')
    return np.asarray(im.reduce(ss), np.float32)/255

_siatki = {}
def siatka(g, d, seed=3, luz=2):
    """Krawędzie wielobocznych pól (zraziki) o średnicy ok. d jednostek w obrębie g."""
    key = (tuple(round(v) for v in g.bounds), d, seed)
    if key in _siatki: return _siatki[key]
    rnd = random.Random(seed); x0, y0, x1, y1 = g.buffer(d).bounds; pts = []
    ny = int((y1-y0)/(d*.87))+2; nx = int((x1-x0)/d)+2
    for j in range(ny):
        for i in range(nx):
            pts.append((x0+(i+.5*(j % 2)+rnd.uniform(-.34, .34))*d, y0+(j+rnd.uniform(-.34, .34))*d*.87))
    e = shapely.voronoi_polygons(MultiPoint(pts), only_edges=True)
    ls = [list(l.coords) for l in (e.geoms if hasattr(e, 'geoms') else [e])]
    out = []
    for l in ls:
        q = zageszcz(l, d*.2)
        out.append([(x+rnd.uniform(-1, 1)*d*.035, y+rnd.uniform(-1, 1)*d*.035) for x, y in q])
    _siatki[key] = out
    return out

def tkanka(P, g, paleta=PLUCO, r=40, wyp=1., rowki=(), misy=(), walki=(), zrazik=24, siatka_op=.34, drobna=.16, seed=3, plamy=1.4, calosc=None, rb=8,
           cien=None, kontur=1.4, konturop=.8, op=1., ciemno=(), faktura=.10, cienie_misy=.22):
    """Kawałek płuca: bryła z prawdziwą rzeźbą. rowki=[(punkty|kształt, szerokość, głębokość)], misy=[(kształt, rozmycie, głębokość)] – wgłębienia,
    walki=[(kształt, rozmycie, wysokość)] – uwypuklenia; zrazik – średnica pól siatki zrazików; ciemno=[(kształt, rozmycie, moc)] – przyciemnienie."""
    if P.sucho or g.is_empty: return
    if cien: P.cien(g, *cien)
    ok = P._okno(g, 3); X0, Y0, X1, Y1 = ok; k = P.sk
    if X1 <= X0 or Y1 <= Y0: return
    m = P.maska(g, ok); R = max(1., r*k)
    def kop(s, wieksze=0):
        u = np.clip(2*al.rozmyj(m, s)-1, 0, 1); return np.sqrt(np.clip(1-(1-u)**2, 0, 1))
    if calosc is None: h = (kop(R*.62)*.55+kop(R*.3)*.30+kop(R*.12)*.15)*R*.62*wyp
    else:       # duża krągłość liczona z całego płuca, przy szczelinach tylko własny, mały brzeg płata
        mc, m = m, None
        m = P.maska(calosc, ok); h = (kop(R*.62)*.55+kop(R*.3)*.30+kop(R*.12)*.15)*R*.62*wyp; m = mc
        rs = rb*k; h = h+(kop(rs*.6)*.7+kop(rs*.25)*.3)*rs*.62
    h = al.rozmyj(h, max(.7, (R if calosc is None else rb*k)*.04))
    glab = np.zeros_like(m)
    dno = np.zeros_like(m)          # rowki nie sumują się na skrzyżowaniach: liczy się głębszy
    for q, sz, gl in rowki:
        ks = q if hasattr(q, 'bounds') else pas(krzywa(q), [sz*.42]*len(krzywa(q)))
        w = al.rozmyj(P.maska(ks, ok), sz*.36*k); w2 = np.clip(w*1.12, 0, 1); w2 = w2*w2*(3-2*w2)
        dno = np.maximum(dno, w2*gl*k); glab = np.maximum(glab, w2*min(1, gl/20)*.8)
    h = h-al.rozmyj(dno, 2.5*k)
    for q, rz, gl in misy:
        w = al.rozmyj(P.maska(q, ok), rz*k); w = w*w*(3-2*w); h = h-w*gl*k; glab = np.maximum(glab, w*min(1, gl/60)*.6)
    for q, rz, gl in walki:
        w = al.rozmyj(P.maska(q, ok), rz*k); h = h+w*gl*k
    # zraziki: delikatne poduszeczki między przegrodami i ciemniejsza sieć barwnika
    ls = siatka(g, zrazik, seed); sm = _linie_maska(P, ls, ok, 1.15); sn = _linie_maska(P, siatka(g, zrazik*.36, seed+1), ok, .55)
    nier = np.clip(.62+P._szum(m.shape, zrazik*2.6*k)*.42, .12, 1.15)
    h = h-al.rozmyj(sm, 1.5*k)*1.5*k*nier-al.rozmyj(sn, .8*k)*.35*k
    if faktura: h = h+P._szum(m.shape, 7*k)*faktura*k
    gy, gx = np.gradient(h); nz = 1/np.sqrt(gx*gx+gy*gy+1)
    S_ = al.SWIATLO; dif = np.clip((-gx*S_[0]-gy*S_[1]+S_[2])*nz, 0, 1)
    t = (dif-S_[2])*1.15+.52+P._szum(m.shape, 30*k)*.028*plamy+np.clip(.55-nz, 0, 1)*.2
    t = t-glab*cienie_misy
    for q, rz, mo in ciemno: t = t-al.rozmyj(P.maska(q, ok), rz*k)*mo
    c0, c1, c2, ck = (_hex(c) for c in paleta)
    x = (t-.5)*2; t = .5+.5*x/(1+np.abs(x)**2.6)**(1/2.6)          # miękkie nasycenie – cień nigdy nie robi płaskiej plamy
    t = np.clip(t, 0, 1)[..., None]
    kol = np.where(t < .5, c0+(c1-c0)*_smo(t, 0, .5), c1+(c2-c1)*_smo(t, .5, 1.))
    pig = np.clip(al.rozmyj(sm, .5*k)*siatka_op*nier+al.rozmyj(sn, .3*k)*drobna*nier, 0, .6)[..., None]
    kol = kol*(1-pig)+_hex('#6a4a55')*pig
    if kontur:
        e = np.clip(2*al.rozmyj(m, max(.7, kontur*k*.8))-1, 0, 1); a = (1-_smo(e, .0, .62))*konturop
        a = np.clip(a*np.clip(1.15-1.1*(dif-S_[2]+.25), .45, 1.15), 0, 1)[..., None]; kol = kol*(1-a)+ck*a
    al_ = (m*op)[..., None]; fr = P.im[Y0:Y1, X0:X1]; fr[:] = fr*(1-al_)+kol*al_

def szczelina(P, pts, sz=3.4, w=None):
    """Szczelina międzypłatowa: ciemna szpara z miękkim zagłębieniem po obu stronach i jasnym brzegiem dolnym."""
    if P.sucho: return
    c = krzywa(pts); g = pas(c, [sz*.9]*len(c)); cn = lambda q: q if w is None else q.intersection(w)
    P.plama(cn(g.buffer(sz*1.2)), '#6d3f45', .30, sz*1.1)
    P.plama(cn(affinity.translate(pas(c, [sz*.35]*len(c)), sz*.55, sz*.8)), '#fff1e8', .55, .8)
    n = len(c); r = [sz*.5*(.55+.45*math.sin(math.pi*min(1, max(0, (i+.5)/n)))) for i in range(n)]
    P.plama(cn(pas(c, r)), '#4a2228', .92, .35)

def rura_przekroj(P, x, y, rx, ry, kat=0, paleta=T_PL, scianka=3.2, dno='#2c3557', cien=True):
    """Przecięte naczynie we wnęce: krótki kołnierz ściany, światło z głębią."""
    e = affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 48), rx, ry), kat); e = affinity.translate(e, x, y)
    P.bryla(e, paleta, r=scianka*1.6, wyp=1.3, kontur=1.2, cien=(3, 5, 4, .42) if cien else None)
    i = affinity.scale(e, 1-scianka/rx, 1-scianka/ry)
    if P.sucho: return e
    P.plama(i, dno, .96, .5)
    P.plama(affinity.translate(affinity.scale(i, .72, .66), rx*.10, ry*.16), paleta[1], .55, min(rx, ry)*.22)
    P.dolek(i, .55, min(rx, ry)*.30, '#1d1626')
    return e

def oskrzele_przekroj(P, x, y, rx, ry, kat=0, plytki=9, luk=(0, 360)):
    """Przecięte oskrzele: gruba jasna ściana z płytkami (podkową) chrząstki, wewnątrz różowa błona śluzowa z podłużnymi fałdami."""
    T = lambda g: affinity.translate(affinity.rotate(g, kat, origin=(0, 0)), x, y)
    e = T(affinity.scale(Point(0, 0).buffer(1, 48), rx, ry))
    P.bryla(e, ('#a79a8c', '#e9dfd0', '#fffaf0', '#6d5f55'), r=6, wyp=1.1, kontur=1.3, cien=(3, 5, 4, .42))
    if P.sucho: return e
    gr = min(rx, ry)*.17
    a0, a1 = luk; n = plytki
    for i in range(n):
        s = a0+(a1-a0)*(i+.10)/n; f = a0+(a1-a0)*(i+.90)/n
        pts = [((rx-gr*.95)*math.cos(math.radians(s+(f-s)*j/8)), (ry-gr*.95)*math.sin(math.radians(s+(f-s)*j/8))) for j in range(9)]
        P.bryla(T(pas(pts, [gr*.42]*len(pts))), 'chrzastka', r=gr*.5, kontur=.9)
    w = T(affinity.scale(Point(0, 0).buffer(1, 48), rx-gr*1.75, ry-gr*1.75))
    P.bryla(w, ('#a45c55', '#dd9f92', '#f5cdbf', '#7b3d39'), r=gr*.7, kontur=.8)
    d = T(affinity.scale(Point(0, 0).buffer(1, 48), rx-gr*2.7, ry-gr*2.7))
    P.plama(d, '#40171c', .95, .8); P.plama(affinity.translate(affinity.scale(d, .62, .6), rx*.07, ry*.12), '#8c4a47', .6, rx*.14)
    P.dolek(d, .5, rx*.2, '#1a0a0c')
    return e

def wezel(P, x, y, r, kat=0, sp=.72):
    g = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 24), r, r*sp), kat), x, y)
    P.bryla(g, WEZEL, r=r*.8, wyp=1.1, kontur=.9, faktura=.18, ziarno=3, cien=(2, 3, 2.5, .32)); return g

# ---------------------------------------------------------------- geometria w cm: (a, z)
class PL: pass

R = PL()        # płuco prawe – niższe i szersze
R.obrys = [(8.9, 0), (11.4, .75), (13.4, 2.7), (14.8, 5.8), (15.7, 10), (16.0, 15), (15.9, 20), (15.3, 23.4), (14.1, 24.5), (11.6, 24.3), (8.6, 23.4), (5.6, 22.5), (2.9, 21.9),
           (1.0, 21.0), (.4, 19.2), (.45, 16.2), (.95, 12.8), (1.9, 9.4), (3.2, 6.2), (4.9, 3.1), (6.7, .85)]
R.skosna_b = [(14.9, 6.0), (13.2, 8.2), (11.0, 10.7), (8.6, 13.4), (6.5, 16.3), (4.8, 19.3), (3.6, 22.1)]
R.pozioma_b = [(8.6, 13.4), (6.6, 13.45), (4.4, 13.7), (2.4, 14.1), (.72, 14.5)]

L = PL()        # płuco lewe – wyższe i węższe, wcięcie sercowe i języczek
L.obrys = [(9.0, 0), (11.4, .8), (13.3, 2.8), (14.7, 6.0), (15.6, 10.2), (15.9, 15.5), (15.8, 21), (15.2, 24.6), (13.9, 25.6), (11.4, 25.3), (8.4, 24.4), (5.4, 23.6), (2.9, 23.3), (1.3, 22.7),
           (1.05, 21.4), (2.0, 20.0), (2.75, 18.4), (2.7, 16.6), (1.75, 14.9), (1.1, 13.4), (1.15, 11.4), (2.0, 8.8), (3.3, 5.9), (4.9, 3.0), (6.8, .85)]
L.skosna_b = [(14.8, 6.1), (13.1, 8.4), (10.9, 11.2), (8.8, 14.2), (6.9, 17.4), (5.3, 20.6), (4.2, 23.4)]

def tnij(g, *linie):
    """Dzieli kształt liniami; zwraca listę części od największej."""
    from shapely.ops import split
    cz = [g]
    for ln in linie:
        q = []
        for c in cz: q += [x for x in split(c, LineString(ln)).geoms]
        cz = q
    return sorted(cz, key=lambda c: -c.area)

def czesc_z(cz, p):
    """Część zawierająca punkt p."""
    return min(cz, key=lambda c: c.distance(Point(p)))

def przedluz(c, d=30):
    """Wydłuża linię na obu końcach o d (żeby na pewno przecięła obrys)."""
    a, b = c[0], c[1]; l = math.dist(a, b) or 1; p = (a[0]+(a[0]-b[0])/l*d, a[1]+(a[1]-b[1])/l*d)
    a, b = c[-1], c[-2]; l = math.dist(a, b) or 1; q = (a[0]+(a[0]-b[0])/l*d, a[1]+(a[1]-b[1])/l*d)
    return [p]+list(c)+[q]

def zebra_odcisk(T, a0, a1, z0, n, krok, spad, sz, gl):
    """Słabe skośne pasma odpowiadające przestrzeniom międzyżebrowym (ku przodowi w dół)."""
    out = []
    for i in range(n):
        z = z0+i*krok
        out.append(([T((a1+(a0-a1)*t, z+spad*t-1.0*math.sin(math.pi*t)*.6)) for t in (0, .25, .5, .75, 1)], sz, gl))
    return out

def obrys_od(g, p, q, przez):
    """Odcinek obrysu kształtu między punktami p i q, ten, który przechodzi bliżej punktu przez."""
    c = list(g.exterior.coords)[:-1]; n = len(c); i, j = (min(range(n), key=lambda k: math.dist(c[k], v)) for v in (p, q))
    a = [c[(i+k) % n] for k in range((j-i) % n+1)]; b = [c[(i-k) % n] for k in range((i-j) % n+1)]
    return min((a, b), key=lambda l: LineString(l).distance(Point(przez)) if len(l) > 1 else 1e9)

def soczewka(c, t0, t1, d):
    """Rozchylenie szczeliny: (cała soczewka, strona lewa/dolna, strona prawa/górna, linia dna) – d = największa połowa szerokości."""
    n = len(c); i0, i1 = int(t0*(n-1)), int(t1*(n-1)); L_, P_, S_ = [], [], []
    for i in range(i0, i1+1):
        a, b = c[max(0, i-2)], c[min(n-1, i+2)]; l = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l; e = d*math.sin(math.pi*(i-i0)/(i1-i0))**.8
        L_.append((c[i][0]+nx*e, c[i][1]+ny*e)); P_.append((c[i][0]-nx*e, c[i][1]-ny*e)); S_.append((c[i][0]-nx*e*.35, c[i][1]-ny*e*.35))
    return Polygon(L_+P_[::-1]).buffer(0), Polygon(L_+S_[::-1]).buffer(0), Polygon(S_+P_[::-1]).buffer(0), S_

def rozchylona(P, cal, a, b, dno, g):
    """Powierzchnie międzypłatowe w rozchylonej szczelinie: gładkie, bez rysunku zrazików; dno w głębi."""
    if P.sucho: return
    P.plama(cal.buffer(1.2), '#4a2228', .75, 1.2)
    P.bryla(a, ('#8f555a', '#d49a98', '#f4cfc9', '#5f3438'), r=9, wyp=.7, kontur=.8)
    P.bryla(b, ('#6d3c43', '#a96f72', '#cf9a98', '#4c272d'), r=9, wyp=.7, kontur=.8)
    P.plama(pas(dno, [2.6*math.sin(math.pi*min(1, max(0, (i+.5)/len(dno))))+.3 for i in range(len(dno))]), '#33141b', .8, 1.6)

def dziel(g, linie, pkt):
    """Podział kształtu wieloma liniami (mogą się spotykać w środku). pkt = {nazwa: punkt wewnątrz}; skrawki dołącza do najbliższego sąsiada."""
    from shapely.ops import polygonize
    cz = [c for c in polygonize(unary_union([g.boundary]+[LineString(przedluz(list(l), 2.5)) for l in linie])) if g.buffer(.5).contains(c.representative_point()) and c.area > 1e-6]
    out = {}
    for n, p in pkt.items():
        i = min(range(len(cz)), key=lambda i: cz[i].distance(Point(p))) if cz else None
        if i is None or cz[i].distance(Point(p)) > 1: print('  PODZIAŁ: segment %s – punkt poza wolnymi polami (linia nie domyka?)' % n, [round(c.area) for c in cz]); continue
        out.setdefault(n, []).append(cz.pop(i))
    for c in cz:
        n = max(out, key=lambda n: max(c.buffer(.6).intersection(q).area for q in out[n])); out[n].append(c)
    return {n: unary_union([q.buffer(.05) for q in v]).intersection(g) for n, v in out.items()}

def modul(nazwa, **zm):
    """Wczytuje skrypt innej tablicy (kształty) z podmienionym układem współrzędnych."""
    import importlib.util
    sp = importlib.util.spec_from_file_location('o4_'+nazwa.replace('-', '_'), os.path.dirname(os.path.abspath(__file__))+'/'+nazwa+'.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    for k, v in zm.items(): setattr(m, k, v)
    m.ksztalty(); return m
