#!/usr/bin/env python3
"""Tablica „tchawica” (O3): tchawica i oskrzela główne od przodu i od tyłu, ściana w przekroju poprzecznym, rozdwojenie od góry. Bochenek t. IV s. 66–81 (ryc. 43, 45–47)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O3_wspolne import *
import _T7_wspolne as t7
H = 1120; K = {}; O = {}
SP = 41.; SPP = (262, 62+9.9*SP, (0, 0, 0)); ST = 35.; STT = (776, 70+1.2*ST, (0, 0, 0)); D = (0, 6.42, 3.05)
GR = -1.7                        # granica części szyjnej i piersiowej: otwór górny klatki piersiowej
C3 = os3(TCH, 200)
def przy(y): return tuple(np.array([np.interp(-y, -C3[:, 1], C3[:, k]) for k in range(3)]))
def tyl_sciany(pts, r, a0=139, od=0., n=80, gr=.02):
    """Pas ściany tylnej (między końcami chrząstek) jako osobna, cienka płytka; od = odsunięcie od rury (− = do środka)."""
    c = os3(pts, n); rr = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)+od; t, f, a = ramka(c); F = np.radians(np.linspace(a0, 360-a0, 30)); x, z = przekr(F); G = c[None]+(x[:, None, None]*a[None]+z[:, None, None]*f[None])*rr[None, :, None]; return plat(G, gr)
def odc(p, r, a, b, n=60):
    """Odcinek rury między ułamkami długości a i b."""
    c = os3(p, 200); q = np.linspace(a, b, 8); i = (q*199).astype(int); return [tuple(c[j]) for j in i], list(np.interp(q, np.linspace(0, 1, len(r)), r))
KIKUT = {'o-op-gorne-prawe': (0, 1), 'o-op-srodkowe': (0, .92), 'o-op-dolne-prawe': (0, .42), 'o-op-gorne-lewe': (0, 1), 'o-op-dolne-lewe': (0, .40)}
def galezie(s, tyl=False):
    for i in ('o-oskrzele-glowne-prawe', 'o-oskrzele-glowne-lewe'):
        p, r = B[i]; s.dodaj(i, cewa(p, r, 90, 72, otw=(0, 0)), SCI); s.dodaj(i+'#c', podkowy(p, r, .47 if 'prawe' in i else .46, .33, gr=.07, od=.62), SKRZ, fakt=.1)
        if tyl: q, w = odc(p, r, .14, 1); s.dodaj(i+'#b', tyl_sciany(q, w, 140, .03), BLON, wl=(14, .08, 1.0))
    for i, (a, b) in KIKUT.items():
        p, r = odc(*B[i], a, b); s.dodaj(i, cewa(p, r, 40, 60, pl=.2, otw=(0, 1)), SCI); s.dodaj(i+'#c', podkowy(p, r, .42, .28, gr=.05, plytki=True, seed=sum(map(ord, i)), od=.2), SKRZ, fakt=.1)
        e, t = np.array(p[-1]), np.array(p[-1])-np.array(p[-2]); s.dodaj(i+'#p', pierscien(e, t, r[-1]*.74, r[-1]*1.05, .2), ('#c98a7d', '#f2cfc2', '#fff3ec', '#7b463d')); s.dodaj('dno', pierscien(e-t/np.linalg.norm(t)*.02, t, .001, r[-1]*.78, .2), ('#2c1210', '#431c18', '#6d302a', '#200b0a'))
def ostroga(s):
    for z in (1, -1):
        s.dodaj('o-ostroga-tchawicy', rura([(z*x, y, w) for x, y, w in ((.76, -6.42, -.50), (.99, -6.55, .02), (.80, -6.80, .56), (.36, -7.08, .82), (.05, -7.26, .76))], [.13, .165, .175, .17, .15], 60, 20, .62), SKRZ, fakt=.1)
def scena_przod():
    s = Scena(); L = lambda m: m.ruch(d=D)
    s.dodaj('tarczowata', L(tarczowata()), **FC).dodaj('pierscieniowata', L(pierscieniowata()), **FC).dodaj('stozek', L(w_piersc_tarczowe()), SPREZ)
    v = np.linspace(0, 1, 12); F, V = np.meshgrid(np.radians(np.linspace(-150, 150, 90)), v, indexing='ij'); g = np.array(D)+np.stack([1.02*np.sin(F), np.full(F.shape, -2.45), 1.0*np.cos(F)], -1); q = np.array(przy(3.66)); d = q+np.stack([.93*np.sin(F), np.zeros(F.shape), .82*np.cos(F)], -1); s.dodaj('wpt', plat(g*(1-V[..., None])+d*V[..., None], .02), SPREZ)
    s.dodaj('o-tchawica', cewa(TCH, TCH_PR, 160, 90, otw=(1, 0)), SCI); s.dodaj('o-tchawica#c', podkowy(TCH, TCH_PR, .585, .37, gr=.085, do=10.46, od=.12), SKRZ, fakt=.1); galezie(s); ostroga(s)
    return s
def scena_blony():
    # błona oskrzelowo-osierdziowa: z powierzchni przedniej rozdwojenia i oskrzeli głównych ku dołowi
    g = [(-3.0, -9.75, -.05), (-2.1, -8.95, .30), (-1.0, -7.75, .72), (0, -7.25, .86), (1.1, -7.55, .66), (2.4, -8.6, .18), (3.5, -9.5, -.25)]; d = [(-2.5, -12.6, .75), (-1.8, -12.6, .85), (-.9, -12.6, .95), (0, -12.6, 1.0), (.9, -12.6, .95), (1.9, -12.6, .85), (2.7, -12.6, .7)]; a, b = os3(g, 70), os3(d, 70); v = np.linspace(0, 1, 40)[None, :, None]
    G = a[:, None]*(1-v)+b[:, None]*v; G[..., 0] *= 1-.12*np.sin(np.pi*v[..., 0]); G[..., 2] += .05*np.sin(np.linspace(0, 26, 70))[:, None]*np.sin(np.pi*v[..., 0]*.9); return Scena().dodaj('o-blona-oskrzelowo-osierdziowa', plat(G, .012), ('#a08a62', '#ead9b4', '#fffaea', '#85703f'), wl=(30, .22, .9))
OKN = (-3.0, -5.3)               # okno w błonie włóknistej ściany tylnej (y)
def scena_tyl():
    s = Scena(); C = os3(TCH, 200); od = lambda a, b: [tuple(q) for q in C[(C[:, 1] <= a) & (C[:, 1] >= b)][::4]]; r1 = lambda q: [float(np.interp(-v[1], np.linspace(-3.75, 6.9, 5), TCH_PR)) for v in q]
    s.dodaj('o-tchawica', cewa(TCH, TCH_PR, 160, 90, otw=(1, 0)), SCI); s.dodaj('o-tchawica#c', podkowy(TCH, TCH_PR, .585, .37, gr=.085, do=10.46, od=.12), SKRZ, fakt=.1); galezie(s, True); ostroga(s)
    # mięsień tchawiczy (poprzeczne pasma) widoczny w oknie błony włóknistej, przyczepia się do powierzchni wewnętrznej końców chrząstek
    q = od(.8, -6.5); s.dodaj('o-miesien-tchawiczy', tyl_sciany(q, r1(q), 131, .02), 'miesien', wl=(1.4, .42, 60))
    for a, b in ((.95, OKN[0]), (OKN[1], -6.9)):
        q = od(a, b); s.dodaj('o-sciana-bloniasta', tyl_sciany(q, r1(q), 137, .06), BLON, wl=(16, .10, 1.0))
    return s
# ------------------------------------------------------------------ przekrój ściany (półschemat jak s. 71–75)
PC = (770, 672); RX, RY = 122., 112.
def obw(F, r, w=0.):
    """Punkt obwodu: F = kąt od przodu (przód u góry), r = ułamek promienia; tył spłaszczony."""
    x, z = przekr(np.asarray(F, float)); return np.stack([PC[0]+RX*x*r, PC[1]-RY*z*r+8], -1)
def warstwa(r0, r1, a0=-180, a1=180, n=220, f0=None, f1=None):
    F = np.radians(np.linspace(a0, a1, n)); a, b = r0+(f0(F) if f0 else 0), r1+(f1(F) if f1 else 0); q = Polygon([tuple(p) for p in obw(F, a)]+[tuple(p) for p in obw(F[::-1], (b[::-1] if hasattr(b, '__len__') else b))]) if a1-a0 < 359 else Polygon([tuple(p) for p in obw(F, b)]).buffer(0).difference(Polygon([tuple(p) for p in obw(F, a)]).buffer(0)); return q.buffer(0)
def przekroj(P):
    faldy = lambda F: np.where(np.abs(F) > 2.36, .030*np.sin(F*26)+.012*np.sin(F*61), .007*np.sin(F*34)); P.cien(warstwa(0.01, 1.06), 6, 9, 10, .24)
    adv = lambda F: .018*np.sin(F*17)+.012*np.sin(F*29+1); a = warstwa(.985, 1.10, f1=adv); K['adv'] = a; P.bryla(a, ('#c2a56c', '#efdfb6', '#fdf7e2', '#927645'), r=6, wyp=.6, faktura=.9, ziarno=4, kontur=1)
    rnd = random.Random(4)
    for i in range(26):          # pasma luźnej tkanki
        f = rnd.uniform(-3.1, 3.1); c = [tuple(obw(np.array([f+d]), rnd.uniform(1.0, 1.08))[0]) for d in (0, .06, .12, .18)]; P.kreska(c, '#a4864f', 1, .5)
    K['nacz'] = []
    for f, r, pal in ((-1.9, 6, 'v'), (-2.05, 4.2, 'a'), (1.86, 5.6, 'v'), (2.02, 4, 'a'), (-.7, 3.4, 'a'), (.62, 4, 'v')):
        p = Point(*obw(np.array([f]), 1.052)[0]).buffer(r); P.bryla(p, ('#3e5180', '#8294bf', '#d5ddf0', '#2f3d63') if pal == 'v' else ('#8d2329', '#cf4a48', '#f3a698', '#611519'), r=2, kontur=.8); P.plama(p.buffer(-r*.38), '#2a2030', .7, .3); K['nacz'].append(p)
    fb = warstwa(.80, .99); K['fib'] = fb; P.bryla(fb, ('#a8895a', '#e6d3a8', '#fbf3dc', '#755b34'), r=5, wyp=.6, kontur=1, wlokna=[[tuple(q) for q in obw(np.linspace(f, f+.4, 8), rr)] for f, rr in [(rnd.uniform(-3.2, 3), rnd.uniform(.80, .985)) for _ in range(260)]], w_moc=.7)
    ch = warstwa(.838, .962, -133, 133).buffer(3.6).buffer(-3.6); q = warstwa(.838, .962, -133, 133); ch = q.buffer(-5).buffer(5); K['chr'] = ch
    P.bryla(ch, ('#7f9aa3', '#cddfe2', '#f6fdfc', '#4f6a75'), r=8, wyp=.8, kontur=1.3)
    if not P.sucho:
        for i in range(230):
            f, r = rnd.uniform(-2.26, 2.26), rnd.gauss(.90, .028)
            if .855 < r < .946: x, y = obw(np.array([f]), r)[0]; g = affinity.rotate(affinity.scale(Point(x, y).buffer(1), 2.3, 1.3), math.degrees(f)+90 if False else math.degrees(f)); P.plama(g, '#ffffff', .75); P.plama(affinity.scale(g, .5, .6), '#51707c', .8)
    sm = warstwa(.665, .802, f0=faldy); K['pods'] = sm; P.bryla(sm, ('#cf9a85', '#f4dbcb', '#fef4ec', '#a5705d'), r=5, wyp=.4, kontur=.8, faktura=.4, ziarno=5)
    # mięsień tchawiczy: między końcami chrząstek, przyczepiony do ich powierzchni wewnętrznej
    m = warstwa(.745, .822, 126, 234, 90); K['mie'] = m; P.bryla(m, 'miesien', r=5, kontur=1.1, wlokna=[[tuple(q) for q in obw(np.linspace(f, f+.5, 8), rr)] for f, rr in [(rnd.uniform(2.2, 3.7), rnd.uniform(.75, .818)) for _ in range(120)]], w_moc=1.)
    for i in (133, 227): P.bryla(Polygon([tuple(q) for q in obw(np.radians(np.linspace(i-5, i+5, 8)), .80)]+[tuple(q) for q in obw(np.radians(np.linspace(i+5, i-5, 8)), .86)]), 'miesien', r=2, kontur=.6)
    bl = warstwa(.615, .672, f0=faldy, f1=faldy); K['bls'] = bl; P.bryla(bl, ('#a8514a', '#e08f84', '#f9cfc4', '#7a332e'), r=3, kontur=1)
    sw = Polygon([tuple(p) for p in obw(np.linspace(-math.pi, math.pi, 500), .615+faldy(np.linspace(-math.pi, math.pi, 500)))]).buffer(0); K['sw'] = sw; P.plama(sw, '#fdf8ec', 1.); P.plama(sw, '#d9a79a', .28); P.dolek(sw, .34, 7, '#7a3a32')
    F = np.linspace(-math.pi, math.pi, 700); 
    if not P.sucho:
        for f in F[::3]: a, b = obw(np.array([f]), .612+faldy(np.array([f])))[0], obw(np.array([f+.004]), .596+faldy(np.array([f])))[0]; P.kreska([tuple(a), tuple((a+b)/2), tuple(b)], '#9a4a43', .8, .7, gladka=False)
    # gruczoły tchawicze: w tkance podśluzowej, w ścianie błoniastej także w mięśniówce i na zewnątrz od niej
    K['gru'] = []
    for f, r, sz in [(-2.0, .735, 7), (-1.45, .735, 7.5), (-.9, .735, 7), (-.35, .735, 7), (.25, .735, 7), (.8, .735, 7.5), (1.35, .735, 7), (1.9, .735, 7), (2.62, .70, 6), (-2.75, .70, 6), (2.9, .875, 6.5), (-3.05, .70, 6), (-2.7, .885, 6)]:
        x, y = obw(np.array([f]), r)[0]; e = obw(np.array([f]), .63)[0]; prz = szereg([(x, y), tuple((np.array([x, y])+e)/2), tuple(e)], [2.2, 1.7, 1.9], 1.); kul = [Point(x+math.cos(j*1.26+f)*sz*.75, y+math.sin(j*1.26+f)*sz*.6).buffer(sz*.52) for j in range(5)]
        P.bryla(prz, ('#a8743f', '#e6bd84', '#fbe8c6', '#74491f'), r=1.5, kontur=.7)
        for q in kul: P.bryla(q, ('#a8743f', '#e6bd84', '#fbe8c6', '#74491f'), r=3, kontur=.8); P.plama(Point(q.centroid).buffer(1), '#8a5a2c', .8)
        K['gru'].append(unary_union(kul+[prz]))
# ------------------------------------------------------------------ rozdwojenie w przekroju czołowym: połowa tylna od przodu
QC, QS = (778, 846), 50.
def rozdwojenie(P):
    f = lambda q: (QC[0]+q[0]*QS, QC[1]-(q[1]+5.0)*QS); os_ = {'t': ([(0, -4.2), (0, -5.6), (-.02, -7.2)], [1.0, 1.0, .98]), 'p': ([(-.22, -6.75), (-.95, -7.8), (-2.0, -8.9), (-2.9, -9.65)], [.84, .82, .78, .74]), 'l': ([(.14, -6.75), (1.25, -7.8), (2.55, -8.75), (3.1, -9.15)], [.74, .70, .66, .64])}
    k = lambda d, g=2: gladko(unary_union([szereg([f(q) for q in p], [(v+d)*QS for v in r]) for p, r in os_.values()]), g)
    ram = Polygon([f(q) for q in ((-2.95, -4.35), (3.3, -4.35), (3.3, -7.6), (2.45, -9.7), (.4, -9.9), (-1.75, -9.95), (-3.25, -8.55), (-2.95, -6.5))]); osg = Polygon(krzywa([f(q) for q in ((-.86, -8.75), (-.44, -8.16), (-.20, -7.80), (-.08, -7.42), (0, -7.36), (.08, -7.46), (.24, -7.84), (.52, -8.20), (.95, -8.66))], 1.)); K['r-osg'] = osg; zew, wl, bl = k(.12).union(osg.buffer(6)).intersection(ram), k(-.17).difference(osg.buffer(7)).buffer(-1.5).buffer(1.5).intersection(ram), k(-.10).difference(osg.buffer(3.4)).intersection(ram); K['r-zew'], K['r-wl'] = zew, wl
    P.bryla(zew, ('#a8895a', '#e6d3a8', '#fbf3dc', '#755b34'), r=5, kontur=1.3, cien=(5, 8, 9, .26)); P.bryla(bl, ('#a8514a', '#e08f84', '#f9cfc4', '#7a332e'), r=3, kontur=.9); P.bryla(wl, SLZ, r=26, wyp=-.8, kontur=.8)
    if not P.sucho:              # podłużne fałdy błony śluzowej ściany tylnej
        for d in (-.55, -.3, -.05, .2, .45):
            for nr_, sg in (('p', -1), ('l', 1)):
                pts, rr = os_[nr_]; c = [f((d, -4.4)), f((d, -5.6)), f((d*.8+sg*.18*(1 if d*sg > -.1 else .3), -6.7))]+[f((x+d*.62, y+d*.5*sg)) for x, y in pts[1:]]; c = [q for q in c]
                g = pas(krzywa(c), [1.9]*len(krzywa(c))).intersection(wl.buffer(-4)); P.plama(g, '#fbe0d6', .34, 1.4); P.plama(affinity.translate(g, 3.4, 1.6), '#8a3d36', .20, 1.6)
    # chrząstki w przecięciu ściany (co druga strona tak samo), ostatnia tworzy podłoże ostrogi
    K['r-chr'] = []
    def ch(q, kat, a=.15, b=.055): g = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1), a*QS, b*QS), kat), *f(q)); g = g.buffer(1); P.bryla(g, ('#7f9aa3', '#cddfe2', '#f6fdfc', '#4f6a75'), r=3, kontur=1); K['r-chr'].append(g)
    for y in (-4.65, -5.15, -5.65, -6.15):
        for z in (1, -1): ch((z*1.04, y), 90)
    for n, sg in (('p', -1), ('l', 1)):
        p, r = os_[n]; c = os3([(x, y, 0) for x, y in p], 60)[:, :2]; w = np.interp(np.linspace(0, 1, 60), np.linspace(0, 1, 4), r)
        for i in range(14, 58, 8):
            t = c[min(59, i+1)]-c[i-1]; t /= np.linalg.norm(t); nn = np.array([-t[1], t[0]])
            for z in (1, -1):
                q = c[i]+nn*z*(w[i]+.045)
                if zew.contains(Point(f(q)).buffer(3)) and wl.distance(Point(f(q))) < 17 and q[1] < -6.6 and (abs(q[0]) > .5 or q[1] < -8.4): ch(q, -math.degrees(math.atan2(t[1], t[0])))
    q = Polygon(krzywa([f(v) for v in ((-.34, -8.30), (-.12, -7.92), (-.04, -7.58), (.03, -7.58), (.14, -7.96), (.38, -8.34), (0, -8.40))], 1.)).buffer(1); P.bryla(q, ('#7f9aa3', '#cddfe2', '#f6fdfc', '#4f6a75'), r=4, kontur=1); K['r-chr'].append(q)       # ostatnia chrząstka tworzy podłoże ostrogi
    K['r-ost'] = osg.buffer(7).intersection(zew).intersection(Polygon([f(v) for v in ((-.62, -8.56), (-.62, -7.1), (.66, -7.1), (.66, -8.56))]))
    return f, wl
def podklad():
    P = t7.start(H, SZKIC, SUCHO); U = lambda *a, **k: O.__setitem__(a[0], ujecie3(P, 'tch_'+a[0], *a[1:], **k))
    U('przod', scena_przod, PRZOD, SPP, SP, (30, 40, 480, 960), wygas=dict(dol=26))
    U('blona', scena_blony, PRZOD, SPP, SP, (100, 700, 330, 290), cien_p=None, op=.62, wygas=dict(dol=70))
    U('tyl', scena_tyl, TYL, STT, ST, (560, 36, 430, 520), wygas=dict(gora=34, dol=26))
    przekroj(P); rozdwojenie(P); P.zapisz('tchawica'); return P
def tablica():
    T = Tablica('tchawica', 'Tchawica i oskrzela główne', H, 'tchawica', 'trachea', 'od przodu, od tyłu i w przekroju', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 555, H, 'strona prawa ciała po lewej', (262, 1080, 's')); T.widok('tyl', 'Od tyłu', 555, 0, 445, 548, 'strona lewa ciała po lewej; w ścianie okno', (890, 214, 'l')); T.widok('sciana', 'Ściana', 580, 548, 420, 240, 'przekrój, przód u góry', (606, 586, 'p')); T.widok('ostroga', 'Rozdwojenie', 580, 790, 420, 330, 'przekrój czołowy', (640, 1078, 'p'))
    TM = ('o-tchawica', 'o-tchawica#c', 'o-ostroga-tchawicy', 'o-sciana-bloniasta', 'o-miesien-tchawiczy')
    for w in ('przod', 'tyl'):
        o = O[w]; e = o.poz(); y = e[..., 1]; t = o.maska(*TM); kw = dict(w=w)
        ob(T, o, 'o-tchawica', t, z=3, **kw); ob(T, o, 'o-czesc-szyjna', t & (y > GR), z=4, **kw); ob(T, o, 'o-czesc-piersiowa', t & (y <= GR), z=4, **kw)
        ob(T, o, 'o-chrzastki-tchawicze', o.maska('o-tchawica#c', 'o-ostroga-tchawicy'), z=6, gl=.5, uprosc=.5, **kw)
        for i in ('o-oskrzele-glowne-prawe', 'o-oskrzele-glowne-lewe'): ob(T, o, i, o.maska(i, i+'#c', i+'#b'), z=4, **kw)
        for i in KIKUT: ob(T, o, i, o.maska(i, i+'#c', i+'#p'), z=4, p=2, **kw)
        g = o.obszar(o.id > 0).intersection(Point(o.na((0, -7.05, 0))).buffer(1.55*o.sk_cm)); T.obszar('o-rozdwojenie-tchawicy', g, z=5, **kw)
    o = O['przod']; e = o.poz(); m = o.maska('o-tchawica') & (e[..., 1] < 3.6) & (e[..., 1] > -6.35); ob(T, o, 'o-wiezadla-obraczkowe', m, z=6, w='przod', gl=.4, uprosc=.4, min_=6)
    b = O['blona']; T.obszar('o-blona-oskrzelowo-osierdziowa', b.obszar(b.id > 0), z=7, w='przod')
    # kąt rozdwojenia: łuk między osiami oskrzeli
    f = lambda x, y: o.na((x, y, 0)); a0, a1 = math.atan2(-1.0*2.35, -2.35), math.atan2(-2.9, 3.6); R_ = 2.55; c0 = (0, -6.75)
    T.linia('o-kat-rozdwojenia', [f(c0[0]+R_*math.cos(v), c0[1]+R_*math.sin(v)) for v in np.linspace(math.radians(-132), math.radians(-42), 9)], w='przod', z=9, rys=('#7a5a22', 2.4, 'kreski'))
    y = o.na(przy(GR))[1]; T.linia('o-czesc-piersiowa', [(SPP[0]-1.75*SP, y), (SPP[0]+1.75*SP, y)], w='przod', z=9, rys=('#7a5a22', 1.8, 'kreski'), gladka=False, p=2)
    o = O['tyl']; ob(T, o, 'o-sciana-bloniasta', o.maska('o-sciana-bloniasta', 'o-miesien-tchawiczy'), z=5, w='tyl'); ob(T, o, 'o-miesien-tchawiczy', o.maska('o-miesien-tchawiczy'), z=7, w='tyl')
    # ---- ściana
    w = 'sciana'; ob_ = lambda i, g, z, **k: T.obszar(i, g, w=w, z=z, **k); cal = unary_union([K['adv'], K['fib'], K['pods'], K['bls'], K['sw']]); ob_('o-tchawica', cal, 1)
    ob_('o-blona-zewnetrzna-tchawicy', K['adv'], 4); ob_('o-blona-wloknista-tchawicy', K['fib'], 4, pod=[K['mie']]); ob_('o-chrzastki-tchawicze', K['chr'], 6); ob_('o-sciana-bloniasta', warstwa(.60, 1.0, 136, 224, 80), 3); ob_('o-miesien-tchawiczy', K['mie'], 7)
    ob_('o-blona-sluzowa-tchawicy', unary_union([K['pods'], K['bls']]), 5, pod=[K['mie']]); ob_('o-gruczoly-tchawicze', K['gru'], 8, r=1); ob_('o-naczynia-tchawicy', K['nacz'], 8, r=2)
    # ---- rozdwojenie w przekroju czołowym
    w = 'ostroga'; ob_('o-rozdwojenie-tchawicy', K['r-zew'], 1); ob_('o-blona-sluzowa-tchawicy', K['r-wl'].buffer(3.5), 4, pod=[K['r-ost']]); ob_('o-chrzastki-tchawicze', [g for g in K['r-chr']], 6, r=1.5); ob_('o-ostroga-tchawicy', K['r-ost'], 7)
    fr = lambda q: (QC[0]+q[0]*QS, QC[1]-(q[1]+5.0)*QS); r_ = K['r-zew']; ob_('o-oskrzele-glowne-prawe', r_.intersection(Polygon([fr(q) for q in ((-.1, -8.0), (-1.15, -7.05), (-6, -7.05), (-6, -12), (-.1, -12))])), 3); ob_('o-oskrzele-glowne-lewe', r_.intersection(Polygon([fr(q) for q in ((.1, -8.0), (1.15, -7.05), (6, -7.05), (6, -12), (.1, -12))])), 3)
    # ---- podpisy
    a = lambda w, F: (lambda i, x, y, k, c, p=1, n=None: T.podpis(i, x, y, k, F(c) if F else c, p, n=n, w=w)); o = O['przod']; q = a('przod', lambda c: o.na(c) if len(c) == 3 else c)
    q('o-tchawica', 160, 420, 'p', (-.7, -.4, 2)); q('o-chrzastki-tchawicze', 366, 380, 'l', (.8, 1.28, 2.6)); q('o-wiezadla-obraczkowe', 366, 470, 'l', (.8, -.76, 2)); q('o-rozdwojenie-tchawicy', 372, 652, 'l', (.35, -6.75, .8))
    q('o-oskrzele-glowne-prawe', 116, 712, 'p', (-1.5, -8.15, .3)); q('o-oskrzele-glowne-lewe', 440, 776, 'l', (2.6, -8.45, .1)); q('o-kat-rozdwojenia', 262, 948, 's', (0, -9.30, 0)); q('o-blona-oskrzelowo-osierdziowa', 392, 1012, 'l', (2.0, -11.0, .8))
    q('o-czesc-szyjna', 160, 330, 'p', (-.8, 2.0, 2.6)); q('o-czesc-piersiowa', 160, 600, 'p', (-.8, -4.2, .8))
    q('o-op-gorne-prawe', 80, 770, 'p', (-3.4, -8.0, -.2), 2); q('o-op-srodkowe', 40, 940, 'p', (-4.5, -12.2, .6), 2); q('o-op-dolne-prawe', 130, 1010, 'l', (-4.2, -12.0, -1.6), 2); q('o-op-gorne-lewe', 510, 850, 'l', (5.2, -9.8, 0), 2); q('o-op-dolne-lewe', 500, 960, 'l', (4.9, -11.9, -1.5), 2)
    ot = O['tyl']; q = a('tyl', lambda c: ot.na(c)); q('o-sciana-bloniasta', 690, 130, 'p', (.35, -1.0, 1)); q('o-miesien-tchawiczy', 690, 252, 'p', (.3, -4.2, .2)); q('o-chrzastki-tchawicze', 860, 130, 'l', (-.98, -1.2, 1.6), 2); q('o-oskrzele-glowne-lewe', 640, 370, 'p', (2.4, -8.5, -1.0), 2); q('o-oskrzele-glowne-prawe', 936, 440, 'l', (-2.4, -9.6, -1.2), 2)
    X = lambda fi, r: tuple(obw(np.array([math.radians(fi)]), r)[0]); q = a('sciana', None)
    q('o-chrzastki-tchawicze', 908, 580, 'l', X(48, .90), 1, 'chrząstka tchawicza'); q('o-blona-zewnetrzna-tchawicy', 916, 626, 'l', X(78, 1.05)); q('o-blona-sluzowa-tchawicy', 916, 694, 'l', X(92, .64)); q('o-miesien-tchawiczy', 916, 762, 'l', X(152, .785)); q('o-gruczoly-tchawicze', 916, 660, 'l', X(70, .735)); q('o-blona-wloknista-tchawicy', 612, 730, 'p', X(-141, .975)); q('o-sciana-bloniasta', 720, 786, 'p', X(-168, .93), 2); q('o-naczynia-tchawicy', 640, 760, 'p', X(-117, 1.052), 2)
    q = a('ostroga', fr); q('o-ostroga-tchawicy', 850, 1072, 's', (0, -7.5)); q('o-chrzastki-tchawicze', 858, 822, 'l', (1.04, -4.65), 2); q('o-blona-sluzowa-tchawicy', 690, 870, 'p', (-.5, -5.6), 2); q('o-oskrzele-glowne-prawe', 610, 1000, 'p', (-2.0, -8.6), 2); q('o-oskrzele-glowne-lewe', 900, 920, 'l', (2.2, -8.0), 2)
    t = lambda n, x, y, k, c, la, p=2: T.napis_tla(n, x, y, k, c, la, p); of = O['przod'].na
    t('chrząstka tarczowata', 366, 170, 'l', of((1.2, 6.6, 4)), 'cartilago thyroidea', 1); t('chrząstka pierścieniowata', 366, 290, 'l', of((1.0, 4.45, 4)), 'cartilago cricoidea', 1); t('więzadło pierścienno-tchawicze', 160, 270, 'p', of((-.7, 3.75, 3)), 'ligamentum cricotracheale'); t('więzadło pierścienno-tarczowe', 366, 230, 'l', of((.1, 5.0, 4)), 'ligamentum cricothyroideum')
    t('tkanka podśluzowa', 640, 690, 'p', X(-100, .74), 'tela submucosa'); t('światło tchawicy', *X(0, .1), 's', X(0, .1), 'lumen')
    q_ = lambda *v: T.przejscie(*v); q_('krtan-chrzastki', 'o-chrzastka-pierscieniowata', 262, 36, 'g', 'Krtań'); q_('oskrzela', 'o-op-dolne-prawe', 70, 1000, 'd', 'Oskrzela'); q_('srodpiersie', 'o-srodpiersie', 70, 1084, 'p', 'Śródpiersie'); q_('naczynia-pluc', 'o-gg-oskrzelowe', 70, 1042, 'p', 'Naczynia')
    return T
if __name__ == '__main__':
    P = podklad()
    if '--png' in sys.argv: Image.fromarray((np.clip(P.im, 0, 1)*255).astype(np.uint8)).save(A+'/robocze/O3_c.png')
    tablica().zapisz()
