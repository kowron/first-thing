#!/usr/bin/env python3
"""Z jednej powierzchni półkuli (licz_kora.py) wycina zakręty, bruzdy, brzegi i pola ośrodków → bryly/kora.npz. Ok. 2 minut. Położenie pól: t. IV, ryc. 196, 198–200, 216–219, rysowane od nowa na zakrętach tej półkuli."""
from licz_kora import *
from scipy.spatial import cKDTree; from scipy.sparse import csr_matrix, csgraph
from nerwy import zapisz_bryly
D = np.load(ROB/'siatka.npz'); v, t, n, a0 = (D[k] for k in 'vtna'); GL0 = D['gl']; p = dict(zip(D['k'], D['p'])); X, Y, Z = v[:, 0]-X0, v[:, 1], v[:, 2]; B = {}; DR = cKDTree(v)
sg = lambda x: 1/(1+np.exp(-np.clip(x, -30, 30))); zp = lambda x, *P: np.interp(x, [q[0] for q in P], [q[1] for q in P]); mi = lambda *q: np.min(np.broadcast_arrays(*q), 0); mx = lambda *q: np.max(np.broadcast_arrays(*q), 0); K = lambda k: 'k-'+k if 'k-'+k in p else k
krawedzie = np.unique(np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1), axis=0); dl = np.linalg.norm(v[krawedzie[:, 0]]-v[krawedzie[:, 1]], axis=1); nv = len(v); SA = csr_matrix((np.ones(2*len(krawedzie)), (np.r_[krawedzie[:, 0], krawedzie[:, 1]], np.r_[krawedzie[:, 1], krawedzie[:, 0]])), (nv, nv)); st = np.asarray(SA.sum(1)).ravel()[:, None]
def gladz_(f, ile):
    f = np.asarray(f, float); f = f[:, None] if f.ndim == 1 else f
    for _ in range(ile): f = .5*f+.5*(SA@f)/st
    return f
ns = gladz_(n, 60); ns /= np.linalg.norm(ns, axis=1)[:, None]; nx, ny, nz = ns.T; GL = gladz_(GL0, 2)[:, 0]; wk = np.einsum('ij,ij->i', v-gladz_(v, 26), n); mow('normalne')          # wk < 0: zagłębienie
def rozdziel(skad, nowe, h, mm=1.):
    """część zakrętu `skad`, gdzie h > 0 (mm), przechodzi do `nowe`"""
    q = p[skad]*sg(h/mm); p[skad] = p[skad]-q; p[nowe] = p.get(nowe, 0)+q
# ——— podział zakrętów, których wolumen nie rozdziela ———
rozdziel('k-zakret-czolowy-gorny', 'k-zakret-czolowy-przysrodkowy', mi((-nx-.42)*9, 9-X)); rozdziel('k-biegun-czolowy', 'k-zakret-czolowy-przysrodkowy', mi((-nx-.55)*9, 6-X, 4.))
for q in ('k-zakrety-oczodolowe', 'k-czesc-trojkatna'): rozdziel(q, 'k-czesc-oczodolowa', mi((nx-.25)*14, zp(Y, (-150, 1566), (-131, 1562.5), (-119, 1562.5), (-112, 1558))-Z, Y+152, X-30))
rozdziel('k-zakret-potyliczny-gorny', 'k-zakret-potyliczny-srodkowy', mi(1556.5-Z, X-9)); rozdziel('k-zakret-potyliczny-dolny', 'k-zakret-potyliczny-srodkowy', Z-1544.5)
rozdziel('k-zakret-skroniowy-dolny', 'k-zakret-potyliczno-skroniowy-boczny', (-nz-.52)*12); rozdziel('k-pole-podspoidlowe', 'k-zakret-przykrancowy', Y+111.5)
hak = p['k-hak']; ok_, po = p['.ambiens gyrus'], p['.piriform cortex']+p['.lateral olfactory gyrus']; s_ = np.maximum(ok_+po, 1e-6); p['k-zakret-okalajacy'], p['k-zakret-polksiezycowaty'] = hak*ok_/s_, hak*po/s_; p['k-hak'] = 0*hak; rozdziel('k-zakret-hipokampa', 'k-hak', mi((-nx-.1)*7+zp(Z, (1526, -3), (1531, 3)), -92.5-Y, 24-X))
GK = [k for k in p if not k.startswith('.')]; Q = np.stack([p[k] for k in GK]); Q = gladz_(Q.T, 3).T; naj = np.sort(Q, 0)[-2:]; nr = Q.argmax(0); LAB = np.array(GK)[nr]; F = {k: np.where(nr == i, Q[i]-naj[0], Q[i]-naj[1]) for i, k in enumerate(GK)}
F = {k: q+.012 for k, q in F.items()}                       # sąsiednie zakręty zachodzą na siebie o włos, więc na stykach trzech nic nie prześwituje
def ao(w): d, i = DR.query(w, 3); q = 1/(d+.05); return (a0[i]*q).sum(1)/q.sum(1)
def dodaj(nz_, f, od=0.):
    f = np.asarray(f, float)
    if (f > 0).sum() < 3: print('PUSTE', nz_); return
    q = W.przytnij(v, t, f, n, od); B[nz_] = (*q[:3], ao(q[0]))
lt = nr[t]; dru = np.argsort(Q, 0)[-2][t]; mies = np.nonzero((lt != lt[:, :1]).any(1) & ~((np.array([len(set(q)) for q in lt]) == 2) & np.array([set(a_) <= set(b_) for a_, b_ in zip(dru, lt)])))[0]; wiek = np.where(lt[:, 1] == lt[:, 2], lt[:, 1], lt[:, 0])                   # pod szwami między zakrętami leży podszewka z całych trójkątów, więc nigdzie nie ma dziury
for i, k in enumerate(GK):
    nz_ = k if k != 'przekroj' else 'k-przekroj'; dodaj(nz_, F[k]); tp = t[mies[wiek[mies] == i]]
    if len(tp) and nz_ in B: u, inv = np.unique(tp, return_inverse=True); q = B[nz_]; B[nz_] = (np.r_[q[0], v[u]-n[u]*.07], np.r_[q[1], inv.reshape(-1, 3)+len(q[0])], np.r_[q[2], n[u]], np.r_[q[3], a0[u]])
mow('zakręty', len(GK))
# ——— bruzdy: wąski, ciągły pasek w dnie, na granicy dwóch zbiorów zakrętów ———
def granica(A_, B_, gdzie=None):
    """punkty na krawędziach siatki, w których zakręt ze zbioru A styka się z zakrętem ze zbioru B"""
    ia, ib = np.isin(LAB, [K(k) for k in A_]), np.isin(LAB, [K(k) for k in B_]); e = krawedzie; ok = (ia[e[:, 0]] & ib[e[:, 1]]) | (ib[e[:, 0]] & ia[e[:, 1]]); P = (v[e[ok, 0]]+v[e[ok, 1]])/2
    if gdzie is not None: P = P[gdzie(P)]
    return P, ia, ib
BR = {}
def pasek_z(nz_, P, r=9., gl=.75, waga=0.):
    """zapamiętuje przebieg bruzdy; bryły powstają na końcu: cała dolina od jednej wargi do drugiej, a na rozwidleniach każdy kawałek należy do najbliższego przebiegu"""
    if len(P) < 4: print('PUSTE', nz_); return
    BR[nz_] = (P, r, gl, waga)
KOR = gladz_(np.where(LAB == 'przekroj', -1., 1.), 1)[:, 0]*3
def doliny(nazwy, okruch=14):
    d = np.stack([cKDTree(BR[k][0]).query(v)[0]+BR[k][3] for k in nazwy]); s_ = np.sort(d, 0)[:2] if len(d) > 1 else np.stack([d[0], d[0]+99])
    for i, k in enumerate(nazwy):
        P, r, gl, _ = BR[k]; f = np.minimum(np.minimum(np.minimum(GL-gl, (r-d[i])*.5), KOR if k not in ('bruzda-hipokampa', 'bruzda-ciala-modzelowatego') else np.minimum(KOR+.5, 2)), np.where(d[i] <= s_[0]+1e-9, s_[1]-d[i], s_[0]-d[i])*.7)
        if (f > 0).sum() < 4: print('PUSTE', k); continue
        q = W.przytnij(v, t, f, n, .07); T = trimesh.Trimesh(q[0], q[1], process=False); C = trimesh.graph.connected_components(T.face_adjacency, nodes=np.arange(len(q[1]))); zost = np.concatenate([c for c in C if len(c) >= okruch] or [np.arange(len(q[1]))]); tt = q[1][zost]; u, inv = np.unique(tt, return_inverse=True); dd, ii = DR.query(q[0][u], 3); wg = 1/(dd+.05); gg = (GL[ii]*wg).sum(1)/wg.sum(1); B[k] = (q[0][u], inv.reshape(-1, 3), q[2][u], ao(q[0][u])*(1-.45*np.clip((gg-gl)/3.5, 0, 1)))                 # im głębiej, tym ciemniej; na wardze bruzdy barwa jest ta sama co na zakręcie, więc nie widać szwu
def bruzda(nz_, A_, B_, gdzie=None, **kw): pasek_z(nz_, granica(A_, B_, gdzie)[0], **kw)
Zg, Zs, Zd = 'zakret-czolowy-gorny', 'zakret-czolowy-srodkowy', ['czesc-wieczkowa', 'czesc-trojkatna', 'czesc-oczodolowa', 'wieczko-czolowe']; PRZ, ZAS, NAD, KAT, CG = 'zakret-przedsrodkowy', 'zakret-zasrodkowy', 'zakret-nadbrzezny', 'zakret-katowy', 'placik-ciemieniowy-gorny'; SKG, SKS, SKD, BOC, WRZ = 'zakret-skroniowy-gorny', 'zakret-skroniowy-srodkowy', 'zakret-skroniowy-dolny', 'zakret-potyliczno-skroniowy-boczny', 'zakret-wrzecionowaty'; PG, PS, PD, PB = 'zakret-potyliczny-gorny', 'zakret-potyliczny-srodkowy', 'zakret-potyliczny-dolny', 'biegun-potyliczny'; HE = 'zakrety-skroniowe-poprzeczne'; OPER = [PRZ, ZAS, NAD, *Zd, 'wieczko-ciemieniowe', 'wyspa']
bruzda('bruzda-srodkowa', [PRZ], [ZAS, 'wieczko-ciemieniowe']); bruzda('bruzda-przedsrodkowa', [PRZ], [Zg, Zs, 'czesc-wieczkowa', 'czesc-trojkatna']); bruzda('bruzda-czolowa-gorna', [Zg], [Zs]); bruzda('bruzda-czolowa-dolna', [Zs], ['czesc-wieczkowa', 'czesc-trojkatna', 'czesc-oczodolowa']); bruzda('bruzda-zasrodkowa', [ZAS], [CG, NAD]); bruzda('bruzda-srodciemieniowa', [CG], [NAD, KAT])
bruzda('bruzda-posrednia-pierwsza', [NAD], [KAT]); bruzda('bruzda-posrednia-druga', [KAT], [PG, PS, PD]); bruzda('bruzda-skroniowa-gorna', [SKG], [SKS, KAT]); bruzda('bruzda-skroniowa-dolna', [SKS], [SKD, PD, WRZ]); bruzda('bruzda-potyliczno-skroniowa', [WRZ], [BOC, SKD, PD]); bruzda('bruzda-potyliczna-gorna', [PG], [PS]); bruzda('bruzda-potyliczna-dolna', [PS], [PD]); bruzda('bruzda-polksiezycowata', [PB], [PS, PD])
bruzda('bruzda-potyliczna-poprzeczna', [CG], [PG, PS], lambda q: q[:, 0] > 17); bruzda('galaz-tylna-bruzdy-bocznej', OPER, [SKG, HE], lambda q: (q[:, 1] > -107) & (q[:, 0] > 44)); bruzda('galaz-wstepujaca-bruzdy-bocznej', ['czesc-trojkatna'], ['czesc-wieczkowa']); bruzda('galaz-przednia-bruzdy-bocznej', ['czesc-trojkatna'], ['czesc-oczodolowa']); bruzda('bruzda-boczna-pien', OPER+['zakrety-oczodolowe'], [SKG], lambda q: q[:, 1] < -106)
CP, PO, PK, KL, JE, OB, CI = 'zakret-czolowy-przysrodkowy', 'placik-okolosrodkowy', 'przedklinek', 'klinek', 'zakret-jezykowaty', 'zakret-obreczy', 'ciesn-zakretu-obreczy'; HI, HK = 'zakret-hipokampa', 'hak'
bruzda('bruzda-obreczy', [OB], [CP, Zg, PO, 'zakret-prosty', 'biegun-czolowy'], lambda q: ~((q[:, 2] < 1562) & (q[:, 1] < -110))); bruzda('czesc-podczolowa-bruzdy-obreczy', [OB, 'pole-podspoidlowe'], [CP, 'zakret-prosty', 'biegun-czolowy'], lambda q: (q[:, 2] < 1562) & (q[:, 1] < -118)); bruzda('czesc-brzezna-bruzdy-obreczy', [PO], [PK, CG]); bruzda('bruzda-okolosrodkowa', [PO], [CP, Zg]); bruzda('bruzda-podciemieniowa', [PK], [OB]); bruzda('bruzda-ciemieniowo-potyliczna', [PK, CG], [KL, PG], lambda q: q[:, 0] <= 17); bruzda('bruzda-ostrogowa', [KL, PK, OB], [JE]); bruzda('bruzda-ciala-modzelowatego', [OB], ['przekroj'], lambda q: (q[:, 2] > 1557) & (q[:, 0] < 9)); bruzda('bruzda-hipokampa', [HI, HK, CI], ['przekroj'], lambda q: q[:, 2] < 1550)
bruzda('bruzda-poboczna', [HI, JE], [WRZ], lambda q: q[:, 1] > -92); bruzda('czesc-przednia-bruzdy-pobocznej', [HI, HK], [WRZ, SKG], lambda q: q[:, 1] <= -92); bruzda('bruzda-przywechowa-przednia', ['pole-podspoidlowe'], [OB, CP, 'zakret-prosty']); bruzda('bruzda-przywechowa-tylna', ['pole-podspoidlowe'], ['zakret-przykrancowy', 'przekroj'])
bruzda('bruzda-okolna-wyspy', ['wyspa'], [q[2:] for q in GK if q.startswith('k-') and q != 'k-wyspa'])
# podział etykiet w zakrętach oczodołowych i na płacie skroniowym
def bruzda_et(nz_, L1, L2, gdzie, **kw):
    e = krawedzie; A_, B_ = sum(p[k] for k in L1), sum(p[k] for k in L2); g = A_-B_; ok = (g[e[:, 0]]*g[e[:, 1]] < 0) & gdzie[e[:, 0]] & (np.minimum(A_, B_)[e[:, 0]] > .12); pasek_z(nz_, (v[e[ok, 0]]+v[e[ok, 1]])/2, **kw)
OC = np.isin(LAB, ['k-zakrety-oczodolowe', 'k-czesc-oczodolowa', 'k-zakret-prosty']); bruzda('bruzda-wechowa', ['zakret-prosty'], ['zakrety-oczodolowe']); bruzda_et('bruzda-oczodolowa-przysrodkowa', ['.medial orbital gyrus'], ['.anterior intermediate orbital gyrus', '.posterior intermediate orbital gyrus'], OC); bruzda_et('bruzda-oczodolowa-boczna', ['.lateral orbital gyrus'], ['.anterior intermediate orbital gyrus', '.posterior intermediate orbital gyrus'], OC); bruzda_et('bruzda-oczodolowa-poprzeczna', ['.anterior intermediate orbital gyrus'], ['.posterior intermediate orbital gyrus'], OC); bruzda('bruzdy-skroniowe-poprzeczne', [HE], [SKG])
mow('bruzdy z granic')
# ——— bruzdy niestałe: najgłębsza droga po powierzchni między dwoma punktami ———
def droga(PP, w=6., surowa=False):
    kos = np.exp(np.clip((wk[krawedzie[:, 0]]+wk[krawedzie[:, 1]])/2*1.4, -3, 3))*dl; G = csr_matrix((np.r_[kos, kos], (np.r_[krawedzie[:, 0], krawedzie[:, 1]], np.r_[krawedzie[:, 1], krawedzie[:, 0]])), (nv, nv)); I = [int(DR.query(q)[1]) for q in PP]; L = []
    for a_, b_ in zip(I[:-1], I[1:]):
        pr = csgraph.dijkstra(G, indices=a_, return_predecessors=True)[1]; w_ = [b_]
        while w_[-1] != a_: w_.append(pr[w_[-1]])
        L += w_[::-1]
    Pk = nd.gaussian_filter1d(v[L], 1.2, axis=0, mode='nearest')
    if surowa: return Pk
    return np.concatenate([Pk[:-1]+(Pk[1:]-Pk[:-1])*u for u in (0, .33, .66)])
for nz_, PP in (('bruzda-czolowa-przyposrodkowa', [(14, -143, 1603), (17, -118, 1618), (17, -98, 1625)]), ('bruzda-czolowa-srodkowa', [(36, -146, 1583), (42, -128, 1594), (43, -112, 1602)]), ('bruzda-promienista', [(47, -135, 1577), (52, -124, 1569)]), ('bruzda-przekatna', [(56, -109, 1584), (56, -109, 1566)])): pasek_z(nz_, droga(PP))
# ——— brzegi półkuli: tam, gdzie powierzchnia się zagina ———
NIESTALE = ['bruzda-czolowa-przyposrodkowa', 'bruzda-czolowa-srodkowa', 'bruzda-promienista', 'bruzda-przekatna']; doliny([k for k in BR if k not in NIESTALE])
for k in NIESTALE: BR[k] = (BR[k][0], 1.6, .35, 0); doliny([k])
mow('doliny'); KORA = LAB != 'przekroj'
def brzeg(nz_, P):
    P = nd.gaussian_filter1d(np.array(P), 2.2, axis=0, mode='nearest'); q = M.rury([(P, [.5, .75, .75, .5])], boki=8, krok=1.); B[nz_] = (*q[:3], np.ones(len(q[0]))*.95)
def skrajny(maska, waga): i = np.nonzero(maska)[0]; return v[i[np.argmax(waga[i])]] if len(i) else None
bez0 = lambda L: [q for q in L if q is not None]; kat = np.degrees(np.arctan2(Z-1566, -(Y+78))) % 360; rr_ = np.hypot(Y+78, Z-1566)
brzeg('brzeg-gorny-polkuli', bez0([skrajny(KORA & (X < 11) & (np.abs(kat-u) < 2.2), rr_-X*.5) for u in np.linspace(348, 560, 80) % 360]))
for nz_, u0, u1 in (('brzeg-dolny-polkuli', -126, 4), ('brzeg-dolny~', -158, -131)): brzeg(nz_, bez0([skrajny(KORA & (np.abs(Y-u) < 1.6), X*.62-Z*.78) for u in np.linspace(u0, u1, int((u1-u0)/2.4))]))
B['brzeg-dolny-polkuli'] = tuple(np.r_[a_, b_+(len(B['brzeg-dolny-polkuli'][0]) if i == 1 else 0)] for i, (a_, b_) in enumerate(zip(B['brzeg-dolny-polkuli'], B.pop('brzeg-dolny~'))))
for i, (u0, u1) in enumerate(((-58, 6),)): brzeg('brzeg-przysrodkowy-polkuli', bez0([skrajny(KORA & (np.abs(Y-u) < 1.6), -X*.5-Z*.86) for u in np.linspace(u0, u1, 30)]))
mow('brzegi')
# ——— ośrodki kory: pole z miękkim brzegiem – rdzeń i trzy coraz bledsze obwódki ———
L_ = lambda *k: np.isin(LAB, [K(q) for q in k]); rng = np.random.default_rng(8); FA = rng.normal(0, .28, (7, 3)); FI = rng.uniform(0, 6.28, 7); fala = np.sin(v@FA.T+FI).sum(1)*.38
Y, Z = Y+1.9*fala, Z+1.5*fala                                   # granice pól falują, więc nie są liniami od linijki
def odl(P): return cKDTree(P).query(v)[0]
def pas_(V, T_, N, lo, hi=None):
    """część powierzchni, na której czwarta współrzędna (odległość w głąb pola) leży między lo a hi; dwa kolejne cięcia, więc pas jest ciągły nawet na dużych trójkątach"""
    q = W.przytnij(V, T_, V[:, 3]-lo, N, 0.); return q if hi is None or not len(q[1]) else W.przytnij(q[0], q[1], hi-q[0][:, 3], q[2], 0.)
def pole_k(nz_, m, brzeg_=1.3, pas=3, ciasno=None):
    """m – które wierzchołki należą do pola; brzeg: odległość od granicy ze znakiem, lekko falująca"""
    e = krawedzie; ok = m[e[:, 0]] != m[e[:, 1]]; d = odl((v[e[ok, 0]]+v[e[ok, 1]])/2)*np.where(m, 1, -1); d = gladz_(d, 6)[:, 0]+.02; V4, N4 = np.c_[v, d, a0], np.c_[n, 0*d, 0*d]
    for i in range(pas+1):
        q = pas_(V4, t, N4, brzeg_*i, brzeg_*(i+1) if i < pas else None)
        if len(q[1]): B[f'{nz_}~{i+1}' if i < pas else nz_] = (q[0][:, :3]+q[2][:, :3]*.09, q[1], q[2][:, :3], q[0][:, 4])
Pc = granica([PRZ], [ZAS, 'wieczko-ciemieniowe'])[0]; dc = odl(Pc); lc = p['.paracentral lobule, caudal part'] > p['.paracentral lobule, rostral part']; prz = L_(PRZ); pol4 = (prz & (dc < zp(Z, (1562, 3.5), (1580, 5.5), (1600, 10), (1622, 22)))) | (L_(PO) & ~lc); pole_k('pierwotna-kora-ruchowa', pol4)
pole_k('kora-przedruchowa', (prz & ~pol4) | (L_(Zg) & (Y > -96)) | (L_(Zs) & (Y > -97) & (Z > 1592))); pole_k('dodatkowe-pole-ruchowe', L_(CP) & (Y > -94) & (Z > 1601)); pole_k('korowy-osrodek-spojrzenia-w-bok', L_(Zs) & (Y < -99) & (Y > -115) & (Z > 1593))
pole_k('asocjacyjna-kora-czolowa', (L_(Zg, Zs, 'biegun-czolowy') & (Y < -120)) | (L_(CP) & (Y < -128))); pole_k('osrodek-ruchowy-mowy', L_('czesc-wieczkowa', 'wieczko-czolowe') | (L_('czesc-trojkatna') & (Y > -124)))
pole_k('pierwotna-kora-czuciowa', (L_(ZAS) & (Z > 1570)) | (L_(PO) & lc)); pz = odl(granica([ZAS], [CG, NAD])[0]); pole_k('wtorna-kora-czuciowa', L_(CG) | (L_(NAD) & (pz < 9) & (Z > 1578))); pole_k('drugie-przedstawicielstwo-czuciowe', L_('wieczko-ciemieniowe', NAD, ZAS) & (Z < 1570) & (Y > -80) & (Y < -58), pas=2); pole_k('kora-smakowa', L_('wieczko-ciemieniowe', ZAS) & (Z < 1571) & (Y <= -80), pas=2)
kon = v[np.argmax(np.where(L_(PB), Y, -999))]; do = np.minimum(odl(granica([KL], [JE], lambda q: q[:, 1] > -36)[0]), np.linalg.norm(v-kon, axis=1)-5); pot = L_(KL, JE, PB, PG, PS, PD, WRZ, PK, KAT) & (Y > -46); pole_k('pole-prazkowe', pot & (do < 5.5)); pole_k('pole-przyprazkowe', pot & (do >= 5.5) & (do < 14) & (Y > -40)); pole_k('pole-okoloprazkowe', pot & (do >= 14) & (do < 27) & (Y > -36) & ~L_(KAT))
pole_k('pierwotna-kora-sluchowa', L_(HE), pas=2); pole_k('wtorne-pole-sluchowe', L_(SKG) & (Y > -92) & (Y < -64) & (Z > 1545)); pole_k('osrodek-czuciowy-mowy', (L_(SKG) & (Y >= -64)) | (L_(SKS) & (Y > -56) & (Z > 1545))); pole_k('asocjacyjna-kora-cps', L_(KAT) | (L_(NAD) & (Y > -52) & (pz > 9)) | (L_(SKS) & (Y > -70) & (Y < -28) & (Z <= 1545)))
pole_k('kora-wyspowa', L_('wyspa'), pas=2); pole_k('pierwotna-kora-wechowa', L_('zakret-okalajacy', 'zakret-polksiezycowaty'), pas=1); pole_k('pole-srodwechowe', L_(HI, HK) & (Y < -84), pas=2)
# ——— węchomózgowie na podstawie: płatki tej samej powierzchni i pasma leżące na niej ———
def platek(nz_, f): q = W.przytnij(np.c_[v, a0], t, f, np.c_[n, 0*a0], 0.); B[nz_] = (q[0][:, :3]+q[2][:, :3]*.1, q[1], q[2][:, :3], q[0][:, 3])
Y, Z = v[:, 1], v[:, 2]; el = lambda cx, cy, rx, ry, k_=0.: 1-np.hypot(((X-cx)*np.cos(k_)+(Y-cy)*np.sin(k_))/rx, (-(X-cx)*np.sin(k_)+(Y-cy)*np.cos(k_))/ry); spod = (.15-nz)*2; blisko = mi((Z-1533)*.5, (1548-Z)*.5, spod)
platek('istota-dziurkowana', mi(el(16, -108, 6.5, 3.2, -.25), blisko)); platek('zakret-przekatny', mi(el(13, -103.6, 6.5, 1.5, -.25), blisko)); platek('trojkat-wechowy', mi(el(11.5, -113.4, 4.2, 2.4), blisko)); platek('prog-wyspy', mi(p['.limen insula']-.3, 9.))
hk = np.isin(LAB, ['k-hak']); fh = np.where(hk, 1., -1.); fh = gladz_(fh, 2)[:, 0]; platek('zakret-hakowy', mi(fh, -99.6-Y)); platek('rabek-haka', mi(fh, Y+99.5, -98.1-Y)); platek('zakret-srodrabkowy', mi(fh, Y+98))
kr = lambda PP, r: M.rury([(droga(PP, surowa=True)+np.array([0, 0, -.35]), r)], boki=9, krok=.7)
for nz_, PP, r in (('prazek-wechowy-boczny', [(11.5, -113.4, 1539), (19, -111, 1540), (25.5, -108.5, 1542), (20, -105, 1539), (15.5, -103, 1536.5)], [.7, .6, .5, .45, .35]), ('prazek-wechowy-przysrodkowy', [(11, -113.6, 1539), (6, -113, 1541.5), (2, -112, 1545)], [.65, .5, .3]), ('prazek-wechowy-posredni', [(12, -113, 1539.5), (13.5, -109, 1541.5)], [.4, .3])): q = kr(PP, r); B[nz_] = (*q[:3], np.ones(len(q[0]))*.95)
P_ = granica(['zakret-okalajacy'], ['zakret-polksiezycowaty'])[0]; platek('bruzda-polpierscienna', .8-odl(P_)) if len(P_) > 3 else print('PUSTE półpierścienna')
for k in ('k-wyspa', 'k-zakrety-skroniowe-poprzeczne', 'k-wieczko-ciemieniowe', 'k-wieczko-czolowe'): B[k] = (*B[k][:3], np.maximum(B[k][3], .5))                  # schowane w bruździe bocznej: widać je dopiero po odcięciu wieczka, wtedy są w świetle
for k in B:
    if k.split('~')[0] in ('kora-wyspowa', 'pierwotna-kora-sluchowa', 'kora-smakowa', 'drugie-przedstawicielstwo-czuciowe'): B[k] = (*B[k][:3], .55+.45*B[k][3])
mow('pola'); zapisz_bryly('kora', {k: q for k, q in B.items()}); print({k: len(q[1]) for k, q in B.items()})
