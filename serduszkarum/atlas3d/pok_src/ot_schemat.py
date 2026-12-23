"""Otrzewna C: schematy (przekroje narząd–otrzewna, krezki pierwotne, warstwy ściany, sieć większa w przekroju strzałkowym)"""
from ot_sieci import *
PI = np.pi
def plaski(F, y, box, gr=3., krok=1.):
    """płytka o kształcie {F(x,z) > 0} w płaszczyźnie y"""
    return mapa(lambda x, z: 0*x+y, F, box, krok, gr)
def okrag(cx, cz, rx, rz=None): rz = rz or rx; return lambda x, z: (1-np.sqrt(((x-cx)/rx)**2+((z-cz)/rz)**2))*min(rx, rz)
def lamana(P, zam=False):
    Q_ = krzywa(np.c_[np.array(P, float), np.zeros(len(P))], .5)[:, :2]; T = cKDTree(Q_); return lambda x, z: T.query(np.c_[np.ravel(x), np.ravel(z)])[0].reshape(np.shape(x))
def pas(P, w): d = lamana(P); return lambda x, z: w/2-d(x, z)
i_ = lambda *F: (lambda x, z: np.minimum.reduce([f(x, z) for f in F])); u_ = lambda *F: (lambda x, z: np.maximum.reduce([f(x, z) for f in F])); n_ = lambda F: (lambda x, z: -F(x, z))
def luki(c, r, a0, a1, n=24): a = np.radians(np.linspace(a0, a1, n)); return np.c_[c[0]+r[0]*np.cos(a), c[1]+r[1]*np.sin(a)]
def wst2(P, w, gr, y, zam=False, krok=2.6):
    """wstęga wzdłuż łamanej P (x,z): szerokość w, grubość gr, w płaszczyźnie y"""
    Q_ = krzywa(np.c_[np.array(P, float), np.zeros(len(P))], .5)[:, :2]; n = max(3, int(np.linalg.norm(np.diff(Q_, axis=0), axis=1).sum()/krok)); Q_ = rown(Q_, n); T = np.gradient(Q_, axis=0)
    if zam: T[0] = T[-1] = Q_[1]-Q_[-2]
    T /= np.linalg.norm(T, axis=1)[:, None]; N = np.c_[-T[:, 1], T[:, 0]]; a, b = Q_+N*w/2, Q_-N*w/2; s = lambda q, d: np.c_[q[:, 0], np.full(len(q), y+d), q[:, 1]]; U = np.stack([s(a, -gr/2), s(b, -gr/2)], 1); V = np.stack([s(a, gr/2), s(b, gr/2)], 1); return plyta(U, V)
def pier(c, r1, r0, y, gr, n=44): q = luki(c, (.5*(r1[0]+r0[0]), .5*(r1[1]+r0[1])), 0, 360, 80); return wst2(q, r1[0]-r0[0], gr, y, True, 2*np.pi*r1[0]/n)
def panele(o=(0., -165., 772.), skala=1.4, z0=756.):
    """trzy przekroje poprzeczne: narząd na krezce (wewnątrz) – za otrzewną – przyrośnięty; kręgosłup u dołu ryciny"""
    G = []; y = o[1]
    for j, dx in enumerate((-60., 0., 60.)):
        c = (o[0]+dx, o[2]); box = (c[0]-29, c[0]+29, c[1]-29, c[1]+29); G.append(('sch-sciana', pier(c, (27, 24), (22.5, 19.5), y, 5.), 'miesien')); kr = okrag(c[0], c[1]-19, 7, 6.); G.append(('sch-kregi', plaski(kr, y, box, 5.6), 'kosc')); G.append(('sch-aorta', plaski(okrag(c[0], c[1]-11.4, 1.7), y, box, 6.), 'miazga')); r = (21.6, 18.6)
        if j == 0:
            g = (c[0], c[1]+3); L = [luki(c, r, -48, 228, 60), luki(g, (8.1, 8.1), -80, 260, 40)]; L += [np.vstack([L[0][0], [c[0]+7, c[1]-12.6], [c[0]+2.4, c[1]-9.4], [c[0]+1.4, c[1]-6.8], L[1][0]]), np.vstack([L[0][-1], [c[0]-7, c[1]-12.6], [c[0]-2.4, c[1]-9.4], [c[0]-1.4, c[1]-6.8], L[1][-1]])]; G.append(('sch-jelito-a', pier(g, (7.2, 7.2), (4.4, 4.4), y, 6., 30), 'jelito'));  G.append(('sch-naczynie', plaski(pas([(c[0], c[1]-10.6), (c[0], c[1]-7.6), (c[0], c[1]-4.4)], .9), y, box, 5.6), 'miazga'))
        elif j == 1: g = (c[0]+12, c[1]-9.5); L = [np.vstack([luki(c, r, 8, 236, 44), [c[0]-7, c[1]-11.6], [c[0], c[1]-9], [c[0]+4, c[1]-5], luki(g, (8.2, 6.2), 150, 20, 14), [c[0]+20.8, c[1]-2.4], [c[0]+21.4, c[1]+2.6]])]; G.append(('sch-nerka', plaski(okrag(*g, 7.2, 5.2), y, box, 6.), 'watroba'))
        else:
            g = (c[0]+12.5, c[1]-7.5); L = [np.vstack([luki(c, r, 16, 236, 44), [c[0]-7, c[1]-11.6], [c[0], c[1]-9.2], [c[0]+3, c[1]-9], luki(g, (7.2, 7.2), 205, 0, 18), [c[0]+20.4, c[1]+1.], [c[0]+20.8, c[1]+5.2]])]; G.append(('sch-jelito-c', pier(g, (6.4, 6.4), (3.8, 3.8), y, 6., 28), 'okreznica'))
            d0 = luki((c[0]+1, c[1]+1), (19.4, 17.6), -76, -20, 12); G.append(('sch-zlepienie', lacz([wst2(d0[k:k+2], 1.1, 6.2, y) for k in range(0, 12, 2)]), 'wiezadlo'))
        G.append(('sch-otrzewna-'+'abc'[j], lacz([wst2(q, 1.3, 6.6, y, krok=2.7) for q in L]), 'obszar'))
    return [(i, ((v-[0, o[1], o[2]])*[skala*.98, 1.2, skala]+[0, o[1], z0], t), b) for i, (v, t), b in G]
def zarodek(o=(0., -165., 985.)):
    c = (o[0], o[2]); y = o[1]; box = (c[0]-36, c[0]+36, c[1]-38, c[1]+38); r = (26.6, 29.6); G = {}
    tlo = [('zar-sciana', pier(c, (33, 36), (27.5, 30.5), y, 5.), 'miesien'), ('zar-kregi', plaski(okrag(c[0], c[1]-30, 8, 7), y, box, 5.6), 'kosc'), ('zar-aorta', plaski(okrag(c[0], c[1]-20.5, 2.4), y, box, 6.), 'miazga'), ('zar-cewa', pier((c[0], c[1]-2), (6.2, 6.2), (3.4, 3.4), y, 6.4, 30), 'jelito'), ('zar-watroba', plaski(okrag(c[0], c[1]+14.5, 9.6, 6.2), y, box, 6.), 'watroba'), ('zar-otrzewna', lacz([wst2(luki(c, r, -52, 82, 40), 1.2, 6.2, y), wst2(luki(c, r, 98, 232, 40), 1.2, 6.2, y)]), 'obszar'), ('zar-naczynie', plaski(pas([(c[0], c[1]-20), (c[0], c[1]-9)], .9), y, box, 5.8), 'miazga')]
    G['grzbietowa'] = lacz([wst2(q, 1.5, 7., y, krok=1.4) for q in ([(c[0]+16, c[1]-23.6), (c[0]+7.6, c[1]-21.4), (c[0]+3.6, c[1]-16), (c[0]+2.2, c[1]-12), (c[0]+2.6, c[1]-8.6)], [(c[0]-16, c[1]-23.6), (c[0]-7.6, c[1]-21.4), (c[0]-3.6, c[1]-16), (c[0]-2.2, c[1]-12), (c[0]-2.6, c[1]-8.6)])]); G['brzuszna'] = lacz([wst2(q, 1.5, 7., y, krok=1.4) for q in ([(c[0]+2.4, c[1]+4.2), (c[0]+2.2, c[1]+7.6)], [(c[0]-2.4, c[1]+4.2), (c[0]-2.2, c[1]+7.6)], luki((c[0], c[1]+14.5), (10.6, 7.2), -76, 76, 24), luki((c[0], c[1]+14.5), (10.6, 7.2), 104, 256, 24), [(c[0]+2.4, c[1]+21.4), (c[0]+3.4, c[1]+29.4)], [(c[0]-2.4, c[1]+21.4), (c[0]-3.4, c[1]+29.4)])]); G['tlo'] = tlo; return G
def warstwy(o=(30., -170., 985.)):
    """powiększony wycinek ściany brzucha od strony jamy: otrzewna, tkanka podsurowicza z tłuszczem, powięź, mięśnie"""
    rg = np.random.default_rng(3); G = []; o = np.array(o)
    def w(i, x1, d0, d1, bar, fal=0., paski=0.):
        x = np.arange(-24, x1+.01, .8); z = np.arange(-16, 16.01, .8); A, C_ = np.meshgrid(x, z, indexing='ij'); f = fal*(np.sin(A*.7+1)*np.sin(C_*.8)+.5*np.sin(A*1.5+C_*.6))+(paski*np.abs(np.sin((A*.5+C_*.86)*1.1)) if paski else 0); U = np.stack([o[0]+A, o[1]+d0-f, o[2]+C_], -1); V = np.stack([o[0]+A, o[1]+0*A+d1, o[2]+C_], -1); G.append((i, plyta(U, V), bar))
    w('war-otrzewna', -9, 0, .9, 'chrzastka'); w('war-podsurowicza', 2, 1., 6., 'tluszcz', .55); w('war-powiez', 9, 6.05, 7., 'wiezadlo'); w('war-poprzeczny', 15, 7.05, 11., 'miesien', 0, .35); w('war-skosny-w', 20, 11.05, 15., 'miesien', 0, .3); w('war-skosny-z', 25, 15.05, 19., 'miesien', 0, .3)
    k = []; 
    for x in np.arange(-7, 1.5, 2.9):
        for z in np.arange(-13, 14, 3.4): r = rg.uniform(1.1, 1.8); k.append(elipsoida(o+[x+rg.uniform(-.6, .6), .7, z+rg.uniform(-.8, .8)], (r, r*.8, r*1.1), (0, 0, 1), 1))
    G.append(('war-grudki', lacz(k), 'tluszcz')); return G
def strzalkowy(x0=14.):
    """sieć większa i zachyłek dolny w przekroju strzałkowym (rozsunięte blaszki); płaty szerokości 16 mm"""
    ix = int(round((x0-S.x0[0])/H)); sl = lambda i: np.argwhere(B[i][ix])*H+[S.x0[1], S.x0[2]]; ok = sl('p-okreznica-poprzeczna'); zo = sl('p-zoladek'); W_ = lin('p-krzywizna-wieksza'); W_ = W_[W_[:, 2] < 1100]; j = np.argmin(np.abs(W_[:, 0]-x0)); kw = W_[j, 1:]; g0 = mapa_przodu(); y0 = lambda z: float(m2(g0, np.array([x0]), np.array([z]))[0])
    oc = ok.mean(0); oy, od, og = ok[:, 0].min(), ok[:, 1].min(), ok[:, 1].max(); tr = lin('p-nasada-krezki-okr-poprzecznej'); t = tr[np.argmin(np.abs(tr[:, 0]-x0)), 1:]; dol = 836.
    P1 = [[kw[0]+1, kw[1]-1], [min(kw[0], oy)-4, kw[1]-14], [oy-7, oc[1]]]+[[y0(z)-4.6, z] for z in np.arange(od-16, dol+8, -18)]+[[y0(dol)-3.6, dol+2], [y0(dol)-.4, dol-1.5]]
    P2 = [[y0(dol)+3, dol+2]]+[[y0(z)+1.6, z] for z in np.arange(dol+14, od-10, 18)]+[[oy-1.4, od+3], [oy-1.6, oc[1]], [oy+5, og-1], [oc[0]+4, og+2.4], [.5*(oc[0]+t[0])+6, .5*(og+t[1])+2], [t[0]+1, t[1]+1]]
    def wst(P, gr, sz=16.): Q_ = krzywa(np.c_[0*np.array(P)[:, :1], np.array(P)], 1.5); return Q_, tasma(Q_+[x0, 0, 0], [1., 0, 0], gr, sz, 12)
    q1, a = wst(P1, 2.6); q2, b = wst(P2, 2.6); z1 = q1[q1[:, 2] > od-14]; z2 = q2[(q2[:, 2] > od-14)]; ob_ = np.vstack([z1[:, 1:], z2[:, 1:]]); kon = np.vstack([ob_, ])
    F = w_wiel(np.vstack([z1[::3, 1:], z2[::3, 1:]])); G = {'przednia': a, 'tylna': b}
    v, t_ = plaski(lambda x, z: F(x, z)-.9, 0., (-200, -120, od-20, 1070), 13., 1.2); G['zachylek'] = (np.c_[x0+v[:, 1], v[:, 0], v[:, 2]], t_[:, ::-1]); G['x0'] = x0; return G
if __name__ == '__main__':
    G = dict(panele=panele(), zarodek=zarodek(), warstwy=warstwy(), strz=strzalkowy()); pickle.dump(G, open(KO+'schemat.pkl', 'wb'), -1); from zol_podglad import rysuj; wd = T3+'/podglad/pz/'; KB = nar_g.BAR; KB = dict(KB, jelito='e8a58c', okreznica='c99a78', watroba='9a4a34', miazga='d8574e', tluszcz='f0d489'); f = lambda L: [(*q, KB.get(b, 'cccccc'), 1) for i, q, b in L]
    rysuj(wd+'os1.png', f(G['panele']), ['0,12,0,-165,985,200'], 900); z = G['zarodek']; rysuj(wd+'os2.png', f(z['tlo'])+[(*z['grzbietowa'], '2a6fdb', 1), (*z['brzuszna'], 'e07a1f', 1)], ['0,10,0,-165,985,90'], 460); rysuj(wd+'os3.png', f(G['warstwy']), ['-25,18,30,-165,985,64'], 460)
    st = G['strz']; N = lambda i, k: (*przytnij(narz(i)[0], narz(i)[1], 14-narz(i)[0][:, 0]), k, 1); rysuj(wd+'os4.png', [N('p-zoladek', 'e59a86'), N('p-okreznica-poprzeczna', 'c99a78'), N('p-trzustka', 'e8b96a'), N('p-dwunastnica', 'e8a58c'), N('p-jelito-czcze', 'e8a58c'), N('p-jelito-krete', 'd98f86'), (*st['przednia'], 'ecc874', 1), (*st['tylna'], 'b98f2c', 1), (*st['zachylek'], '5fc0e0', 1)], ['90,0,0,-150,970,260', '60,8,0,-150,970,260'], 560)
