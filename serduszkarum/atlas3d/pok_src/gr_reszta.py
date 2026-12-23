"""Części okrężnicy (łatki, linie), krezki, odmiany położenia, węzły, punkty na skórze, wycinki ściany, sceny regionu grube."""
from gr_cewa import *; from nar_g import tasma, grubo, polacz, Pw, plachta; PI = np.pi
def sciana_tylna():
    v, t = [], []
    return Pw(*lacz([wczytaj(n) for n in ('Left iliacus', 'Left psoas major', 'Right iliacus', 'Right psoas major', 'Sacrum', 'Fifth lumbar vertebra', 'Fourth lumbar vertebra')]))
def z_przodu(W, x, z, od=1.5, y0=-190):
    """punkt tylnej ściany brzucha widziany od przodu w (x, z)"""
    q = W.rzut([x, y0, z], [0, 1, 0]); return (q[0] if len(q) else np.array([x, -60., z]))-[0, od, 0]
def czesci(E):
    R, B2, L_ = E['R'], E['B2'], E['L_']; W = E['W'] = sciana_tylna()
    def lt(i, a, b, w, mm, od=.55, k0=0., k1=2*PI, cel=420, m=37, **k): B2(i, *lata(a, b, k0, k1, od, m, 2.), 'obszar', cel=cel, bl=.6, lt=1, p=3, widok=w, sc=dict(mm=mm, **k))
    lt('p-slepe-dno', 1.5, 20, [-24, -12], 95, cel=300); lt('p-zgiecie-okreznicy-prawe', WST_K+2, ZGP_K-6, [-34, 10], 125); lt('p-zgiecie-okreznicy-lewe', POP_K+16, ZGL_K-6, [38, 12], 125)
    lt('p-okr-poprz-ustalona', ZGP_K-26, ZGP_K+24, [-22, 14], 140); lt('p-okr-poprz-ruchoma', ZGP_K+26, POP_K+30, [0, 14], 230, cel=700)
    lt('p-esica-bez-krezki', ZST_K+1, ZST_K+62, [26, 10], 130); lt('p-esica-ramie-okreznicze', ZST_K+1, ZST_K+118, [24, 16], 160, cel=520); lt('p-esica-ramie-odbytnicze', ZST_K+120, ESI_K-1, [-6, 38], 140, cel=520)
    # wypuklenia: łatki na poduszkach; wcięcia: linie w rowkach (okrężnica wstępująca od przodu)
    V = []
    for r, (k0, k1) in enumerate(((.16, 2*PI/3-.16), (2*PI/3+.16, 4*PI/3-.16), (4*PI/3+.16, 2*PI-.16))):
        for e in (WC[r],):
            for a, b in zip(e[:-1], e[1:]):
                if a > 8 and b < ZST_K+30: V.append(lata(a+2.6, b-2.6, k0+.07, k1-.07, .5, 7, 4.))
    B2('p-wypuklenia-okreznicy', *lacz(V), 'obszar', cel=5200, bl=.8, lt=1, p=3, widok=[-20, 8], sc=dict(mm=300))
    for r, (k0, k1) in enumerate(((.18, 2*PI/3-.18), (2*PI/3+.18, 4*PI/3-.18), (4*PI/3+.18, 2*PI-.18))):
        for e in WC[r]:
            if 60 < e < GR_P-6: k = np.linspace(k0, k1, 9); q, _ = na_pow(np.full(9, e)+1.1*np.sin(PI*(k-k0)/(k1-k0)*2+np.where(WC[r] == e)[0][0]*1.7), k, .45); L_('p-wciecia-polksiezycowate', q, .55, p=3, widok=[-30, 8], sc=dict(mm=130))
    # granica unaczynienia: 2/3 od prawej na okrężnicy poprzecznej
    s = GR_P+(GR_L-GR_P)*2/3; q, _ = na_pow(np.full(31, s), np.linspace(0, 2*PI, 31), 1.); L_('p-granica-unaczynienia', q, .9, p=2, widok=[14, 14], sc=dict(mm=230))
    # ——— krezka okrężnicy poprzecznej: od przedniego brzegu trzustki do taśmy krezkowej
    v, t = wczytaj('Pancreas'); N = []
    for x in np.linspace(-26, 62, 8): q = v[np.abs(v[:, 0]-x) < 7]; q = q[np.argsort(q[:, 2]*.55+q[:, 1]*1.)[:12]].mean(0); N.append([x, q[1]-1., q[2]])
    N = np.array(N); N[:, 1:] = g1(N[:, 1:], 1., axis=0, mode='nearest'); N = np.vstack([[-40, N[0, 1]+2, N[0, 2]-3], N, [74, N[-1, 1]+6, N[-1, 2]+3]]); N = rowno(krzywa(N, 1.), 2.); E['nasada_pop'] = N; L_('p-nasada-krezki-okr-poprzecznej', N, 1.1, p=2, widok=[4, 10], sc=dict(mm=230, szklo=['p-zoladek', 'p-trzustka', 'p-okreznica-poprzeczna']))
    def krezka(i, N, s0, s1, kat, wyp, w, mm, cel, gr=1.4, **k):
        s = np.linspace(s0, s1, 46); J, _ = na_pow(s, kat(s) if callable(kat) else np.full(len(s), kat), -.4); M = np.stack([np.interp(np.linspace(0, 1, 46), np.linspace(0, 1, len(N)), N[:, j]) for j in range(3)], 1); u = np.linspace(0, 1, 9); G = np.stack([M*(1-q)+J*q+np.asarray(wyp)[None]*np.sin(PI*q)*np.sin(PI*np.linspace(0, 1, 46))[:, None] for q in u], 1); n = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); B2(i, *plyta(G+n*gr/2, G-n*gr/2), 'krezka', cel=cel, bl=1.2, p=2, lt=0, widok=w, sc=dict(mm=mm, **k)); return G
    krezka('p-krezka-okreznicy-poprzecznej', N, ZGP_K+14, POP_K+34, 2*PI/3, [0, 0, -5.], [0, -14], 230, 760, szklo=['p-zoladek'], ukryj=E['CIEN'])
    # ——— krezka esicy: zygzakowata nasada (s. 286) na mięśniu biodrowym, lędźwiowym, na wysokości wzgórka i w dół do S2/S3
    K = [(96, 922), (94, 908), (86, 897), (72, 899), (56, 906), (42, 911), (30, 912), (22, 904), (15, 892), (8, 880), (1, 868)]; N2 = np.array([z_przodu(W, x, z, 2.) for x, z in K]); N2[-1] = P0[np.argmin(abs(S0-ESI_K))]+[0, 14.5, 2]; N2[-2] = (N2[-1]+N2[-3])/2+[0, 1., 1.]; N2 = rowno(krzywa(N2, 1.), 2.); E['nasada_es'] = N2; L_('p-nasada-krezki-esicy', N2, 1.1, p=2, widok=[14, 20], sc=dict(mm=170, szklo=['p-okreznica-esowata', 'p-krezka-okreznicy-esowatej'], ukryj=E['CIEN']))
    krezka('p-krezka-okreznicy-esowatej', N2, ZST_K+62, ESI_K-1, lambda s: np.interp(s, [ESI_K-55, ESI_K], [2*PI/3, PI-.42]), [0, 0, 5.], [8, 40], 170, 700, ukryj=E['CIEN'])
    # ——— krezka okrężnicy wstępującej i zstępującej, krezka jelita ślepego (odmiany): pas otrzewnej do tylnej ściany
    def pas(i, s0, s1, w, mm):
        s = np.linspace(s0, s1, 24); J, _ = na_pow(s, np.full(24, 2*PI/3), -.4); T_ = np.array([z_przodu(W, p[0]+(8 if p[0] < 0 else -8), p[2], .8) for p in J]); T_[:, 1] = np.maximum(T_[:, 1], J[:, 1]+7); T_[:, 1] = g1(T_[:, 1], 2); G = np.stack([J*(1-q)+T_*q for q in np.linspace(0, 1, 5)], 1); n = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); B2(i, *plyta(G+n*.6, G-n*.6), 'krezka', cel=260, bl=1., lt=1, p=3, widok=w, sc=dict(mm=mm))
    pas('p-krezka-jelita-slepego', 20, KON_SL-2, [140, 8], 110); pas('p-krezka-okr-wstepujacej', KON_SL+4, WST_K-6, [140, 8], 170); pas('p-krezka-okr-zstepujacej', ZGL_K, ZST_K-4, [-140, 8], 170)
def odmiany(E): pass
def sceny(E): pass
