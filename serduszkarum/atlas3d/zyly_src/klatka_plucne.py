"""żyły płucne (krew utlenowana, kol=1): pień w ścianie lewego przedsionka → wnęka → dopływy segmentowe z siatek bazy; s. 459–460"""
from klatka_nar_z import *
_PL = json.load(open(T3+'/podglad/zkl/plucne.json')); KZ_ = dict(kol=1, strona='S', lustro=False, zr='baza')
PNI = {'z-plucna-gorna-prawa': ([(-9, -91, 1238.5)], (8.8, 8.3, 7.2, 6.2, 5.2, 4.4), [-60, 5]), 'z-plucna-dolna-prawa': ([(-3, -82, 1224.5)], (7, 6.8, 6.2, 5.2, 4.2), [-150, 5]),
       'z-plucna-gorna-lewa': ([(28, -90, 1254)], (7.5, 7.2, 6.2, 5.4, 4.6, 3.9, 3.3, 2.8), [60, 5]), 'z-plucna-dolna-lewa': ([(31, -80.5, 1232)], (6.5, 6.3, 5.4, 4.5, 3.7, 3), [140, 5])}
TCH_ = Pow(['Left main bronchus', 'Right main bronchus proper'], lekko=12000)
for i, (doj, r, wi) in PNI.items():
    zn = -1 if 'prawa' in i else 1; pp = np.array(_PL[i]['pien']); B = np.vstack([doj, pp[1:]]); B = uloz(krzywa(B, 2.), r, TCH_, .2, .3, 10, 5., bez=('g-okalajaca', 'gg-przelykowe', 'gg-osierdziowe', 't-wiencowa-prawa')); B = odpetlij(gladz(B, None, 2.)); R.dodaj(i, B, r, p=1, krok=2.5, widok=wi, **KZ_)
    N, RR = [], []; baza_ = (oska(R.n[-1]), np.array(R.n[-1]['r'])); pom = {}
    for n, g in enumerate(_PL[i]['seg']):
        if n and g['f'] == _PL[i]['seg'][n-1]['f'] and i.endswith('gorna-prawa'): pom[n] = 1; N.append(None); RR.append(None); continue          # pętla siatki FJ3032 – pominięta
        G, rg = baza_ if g['rod'] < 0 else (N[g['rod']], RR[g['rod']]); P = np.array(g['os']); l = luk(G); D = np.linalg.norm(G-P[0], axis=1); D[l < (9 if g['rod'] < 0 else 3)] = 1e9; j = max(1, int(D.argmin()))
        P = P[np.linalg.norm(P-G[j], axis=1) > max(4., rg[j]*1.05)]; rs = np.array(g['r']); r0 = min(rs[:4].mean()*1.12, rg[j]*.8); r1 = max(.6, min(rs[-3:].mean()*.6, r0*.55))
        if len(P) < 3 or luk(P)[-1] < 7: pom[n] = 1; N.append(None); RR.append(None); continue
        Q = np.vstack([G[j], P]); rq = (r0, r0*.82, r0*.6, r1); Q = uloz(krzywa(Q, 2.), rq, [KOSCI if zn > 0 else KOSCI_P], 2.4, .3, 10, rg[j]*1.1, bez=('g-okalajaca', 'gg-przelykowe', 'gg-osierdziowe'), g=.9); Q[0] = G[j]; Q = odpetlij(gladz(Q, None, 1.2)); Q[0] = G[j]
        R.dodaj(i, Q, rq, od=i, cz=n+1, krok=3., p=3 if r0 > 2.4 else 4, **KZ_); N.append(oska(R.n[-1])); RR.append(np.array(R.n[-1]['r']))
    for n, g in enumerate(_PL[i]['seg']):
        if g['rod'] in pom and n not in pom: print('UWAGA płucna', i, n, 'rodzic pominięty')
