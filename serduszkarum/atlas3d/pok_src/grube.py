"""POK grube: jelito ślepe, wyrostek, okrężnica, odbytnica → pok/grube.json + cialo/wyjscie/pok-grube.json (całe części, taśmy, przyczepki) i pok-grube-2.json (części, wnętrza, warstwy, odmiany, otoczenie)
  python3 pok_src/grube.py     (ok. 20 s; oś: gr_os.py, powierzchnia: gr_cewa.py, wnętrza: gr_wnetrza.py, odbytnica: gr_odbyt.py, reszta: gr_reszta.py)"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gr_cewa import *; import nar_p; from nar_p import Region; from nar_g import tasma, grubo, polacz, Pw; import pickle
t0 = time.time(); R = Region('grube'); D2 = R.paczka(2); G = {}; PI = np.pi
def B1(ob, v, t, bar, **k): G[ob, 'S'] = dict(v=v, t=t); R.bryla(k.pop('i', ob), 'S', v, t, bar, ob=ob, **k)
# limity trójkątów drugiej paczki (region ≤ 75 tys.)
CEL = dict([q.split(':') for q in '''odb-otw-sluzowka:3050 slepe-otw-sluzowka:2150 okr-otw-sluzowka:1650 p-odb-sluzowa:700 p-wypuklenia-okreznicy:1350 posladki:700 p-faldy-polksiezycowate:900 p-dzwigacz-odbytu:760 zastawka-otw:1100 zast-sluzowka:720 zast-podsluzowa:560 p-zwieracz-zastawki-okreznicy:560 zast-podluzna:340 zast-surowicza:300 zast-okrezna-okr:200 zwieracz-zastawki-lata:130 p-okr-sluzowa:560 p-okr-okrezna:420 p-okr-podsluzowa:420 p-okr-surowicza:260 p-okr-podluzna:260
p-zgiecie-okreznicy-prawe:640 p-zgiecie-okreznicy-lewe:640 p-dol-kulszowo-odbytniczy:560 p-wciecia-polksiezycowate:640 p-zwieracz-odbytu-trzeci:380 p-pierscien-odbytniczy:480 p-pas-skorny:460 sasiad-krokowy:640 sasiad-pochwa:620 sasiad-pecherz:330 sasiad-cewka:360 sasiad-guziczny:300 p-kieszonki-morgagniego:240 p-wyrostek-sluzowa:460 p-wyrostek-surowicza:260 p-wyrostek-podluzna:300 p-wyrostek-okrezna:300 p-wyrostek-podsluzowa:280 p-wyrostek-surowicza-lata:120 p-wyrostek-podluzna-lata:120 p-wyrostek-okrezna-lata:120 p-wyrostek-podsluzowa-lata:120 p-wyrostek-sluzowa-lata:140
p-okr-poprz-ruchoma:460 p-okr-poprz-ustalona:360 p-odb-miedniczna:380 p-esica-bez-krezki:360 p-esica-ramie-okreznicze:420 p-esica-ramie-odbytnicze:400 p-krezka-okreznicy-poprzecznej:560 p-krezka-okreznicy-esowatej:520 p-krezka-jelita-slepego:280 p-krezeczka-wyrostka:300 sasiad-t-biodrowe:300 sasiad-kr-okr:200 p-faldy-kolodbytowe:340 p-zatoki-odbytnicze:360 p-slupy-odbytnicze:480 p-pas-faldow-odbytniczych:320 p-pas-posredni:300 p-powiez-srodmiedniczna:460 p-przegroda-odbytniczo-pecherzowa:300 p-przegroda-odbytniczo-pochwowa:240 slepe-otw-miesnie:700 okr-otw-miesnie:540 p-tasma-swobodna-lata:270 p-tasma-krezkowa-lata:270 p-tasma-sieciowa-lata:270 p-m-odbytniczo-guziczny:260 p-m-odbytniczo-pecherzowy:220 p-zw-zewn-podskorna:520 zw-podskorna-skrzyzowanie:300 p-zw-zewn-gleboka:500 p-zw-zewn-powierzchowna:560 p-m-marszczacy-skore-odbytu:900 p-faldziki-polksiezycowate:400 krete-koniec:500 p-slepe-dno:480 p-warga-gorna-zastawki:300 p-warga-dolna-zastawki:300 p-fald-poprzeczny-gorny:420 p-fald-kohlrauscha:440 p-fald-poprzeczny-dolny:420 p-gruczoly-kolodbytowe:500 p-klebki-zylne:700 p-wyrostek-poloz-1:310 p-wyrostek-poloz-2:310 p-wyrostek-poloz-3:310 p-wyrostek-poloz-4:310 p-wyrostek-poloz-5:310'''.split()])
def B2(ob, v, t, bar, **k): G[ob, 'S'] = dict(v=v, t=t); k.update(cel=int(CEL[ob])) if ob in CEL else 0; D2.bryla(k.pop('i', ob), 'S', v, t, bar, ob=ob, **k)
def L_(i, P, r=.7, **k): k.setdefault('lt', 1); R.linia(i, 'S', P, r, **k)
def wid(k): k = norma(np.asarray(k, float)); return [int(round(np.degrees(np.arctan2(k[0], -k[1])))), int(round(np.clip(np.degrees(np.arcsin(k[2])), -50, 60)))]
SZK = ['watroba', 'zoladek', 'trzustka', 'dwunastnica', 'jelito']      # sąsiedzi przygaszeni
JEL = ['p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca', 'p-okreznica-esowata', 'p-odbytnica']; CIEN = ['p-jelito-czcze', 'p-jelito-krete']
# ——————————————————————————————— A. CAŁE CZĘŚCI (widać na całej postaci)
for i, a, b, cel, w, mm in (('p-jelito-slepe', 0, KON_SL, 1150, [-28, 6], 120), ('p-okreznica-wstepujaca', KON_SL, GR_P, 1950, [-24, 6], 190), ('p-okreznica-poprzeczna', GR_P, GR_L, 2850, [0, 12], 260), ('p-okreznica-zstepujaca', GR_L, ZST_K, 1750, [24, 6], 190), ('p-okreznica-esowata', ZST_K, ESI_K, 1850, [14, 24], 180), ('p-odbytnica', ESI_K, ODBYT, 1050, [62, 4], 170)):
    B1(i, *odcinek(a, b, 45, 1.6 if b < ESI_K-1 else 2.), 'okreznica', cel=cel, bl=.95, p=1, widok=w, sc=dict(mm=mm))
from gr_popr import *; KZ0 = 2*PI/3; _b, _n = na_pow([OR_S], [OR_K], 0); BIEGUN = _b[0]; BN = _n[0]; print('ujście wyrostka', BIEGUN.round(1))      # początek wyrostka
# wyrostek w położeniu typowym: za końcem jelita krętego, przed naczyniami biodrowymi, zwisa nad brzegiem miednicy małej
WY_OS = krzywa(np.vstack([[BIEGUN-BN*1.2, BIEGUN+BN*4+[0, 1, -1.5]], [(-62.5, -95.5, 889), (-54, -94, 883), (-46, -96, 876.5), (-39, -95.5, 868), (-33.5, -91, 858), (-30.5, -86.5, 849), (-29.2, -82.5, 841.5)]]), 1.); WY_R = np.interp(np.linspace(0, 1, len(WY_OS)), [0, .04, .12, .5, .9, .97, 1], [4.6, 4.1, 3.6, 3.5, 3.6, 3.1, 1.2]); print('wyrostek', round(dl(WY_OS)[-1]), 'mm')
WV, WT = rurka(rowno(WY_OS, 2.6), np.interp(np.linspace(0, 1, len(rowno(WY_OS, 2.6))), np.linspace(0, 1, len(WY_R)), WY_R), 10); WT = WT[~(WT == len(WV)-2).any(1)]      # początek otwarty: łączy się z jelitem ślepym
B1('p-wyrostek-robaczkowy', WV, WT, 'okreznica', cel=620, bl=.3, p=1, widok=[-14, 18], sc=dict(mm=120))
# taśmy: wstążki na powierzchni, zbiegają się w biegunie dna; ku dołowi esicy coraz szersze, na odbytnicy dwa pasma
SLP = Pw(*odcinek(0, KON_SL+20, 45, 1.2)); TAS = {}
for i, k in KT.items():
    s = np.concatenate([np.arange(1.2, 24, 3.4), np.arange(26, WST_K+8, 9.), np.arange(WST_K+10, ZGP_K, 6.), np.arange(ZGP_K+2, POP_K+20, 9.), np.arange(POP_K+22, ZGL_K-4, 6.), np.arange(ZGL_K, ZST_K+34, 9.), np.arange(ZST_K+40, ESI_K+1, 5.4)]); kk = np.full(len(s), k)
    if k: kk = np.sign(k)*np.interp(s, [ESI_K-55, ESI_K], [abs(k), PI-.42])
    s = s[s >= 46]; kk = kk[-len(s):]; q_ = np.linspace(0, 1, 15)[:-1]; k0_ = k % (2*PI) if i != 'p-tasma-swobodna' else 0.; P, n = na_pow(np.r_[OR_S+.5+(45-OR_S)*q_+(-13*np.sin(PI*q_) if k == 0 else 0), s], np.r_[OR_K+(k0_-OR_K)*sm(0, 1, q_), kk], .3)      # u dołu wszystkie trzy zbiegają się u nasady wyrostka
    p_, _, n_ = SLP.naj(P[:15]); P[:15] = p_+n_*.3; n[:15] = n_; P[0] = P[1]*.4+(BIEGUN+BN*2.2)*.6; s = np.r_[2.+44*q_, s]; w = SZ_T(s)*np.clip(.45+s/30, 0, 1); TAS[i] = (P, n, w)
    for nr, (a, b) in enumerate(((0, GR_P), (GR_P, GR_L), (GR_L, ZST_K), (ZST_K, ESI_K+2)), 1):      # odcinki: ślepe i wstępująca, poprzeczna, zstępująca, esowata – sceny pokazują tylko potrzebne
        q = np.arange(max(0, np.searchsorted(s, a, 'right')-1), min(len(s), np.searchsorted(s, b)+1)); B1(f'{i}-{nr}', *tasma(P[q], n[q], w[q], 1.5, 5), 'wiezadlo', i=i, cel=99999, bl=.1, p=2, widok={'p-tasma-swobodna': [0, 4], 'p-tasma-krezkowa': [172, 8], 'p-tasma-sieciowa': [-8, 40]}[i], sc=dict(mm=330, pokaz=JEL, ukryj=CIEN+['p-przyczepki-sieciowe']))
# przyczepki sieciowe: kropelkowate zraziki przy taśmach, końce we wcięciach
def kropla(p, d, w, l, r, zg=.35):
    """zrazik tłuszczu: od p w kierunku d (opada ku w), długość l, promień r"""
    d = norma(d); Q = np.array([p-d*1.2, p+d*l*.35+w*l*zg*.12, p+d*l*.68+w*l*zg*.5, p+d*l*.9+w*l*zg]); return rurka(Q, np.array([.55, .9, 1., .42])*r, 6)
Z = {1: [], 2: [], 3: [], 4: []}; rg = np.random.default_rng(5)
for a, b, L in ((14, GR_P-12, (0., 1.72)), (GR_P+14, GR_L-26, (0.,)), (GR_L+12, ESI_K-14, (0., 1.72))):
    for j, kz in enumerate(L):
        rz = WC[0 if (kz == 0 and j == 0) else 0]; q = rz[(rz > a) & (rz < b)]
        for s in q[(j % 2)::2 if len(L) > 1 else 1]:
            zn = 1 if kz else (1 if rg.random() < .6 else -1); kk = (kz if kz else 0)+zn*rg.uniform(.16, .3); P, n = na_pow([s], [kk], 0); g = np.array([0, -.1, -1.]); nr = 1 if s < GR_P else 2 if s < GR_L else 3 if s < ZST_K else 4; l_, r_ = rg.uniform(7.5, 11.5), rg.uniform(2.6, 3.8); Z[nr].append(kropla(P[0], n[0]+g*.35, g, l_, r_)); P2, n2 = na_pow([s+rg.uniform(-4, 4)], [kk+zn*.12], 0); Z[nr].append(kropla(P2[0], n2[0]+g*.2, g, l_*.62, r_*.8))      # zrazik dwupłatowy
for nr in Z: B1(f'p-przyczepki-sieciowe-{nr}', *polacz(*Z[nr]), 'tluszcz', i='p-przyczepki-sieciowe', cel=len(Z[nr])*22, bl=.6, p=2, widok=[8, 8], sc=dict(mm=330, pokaz=JEL+[f'p-tasma-{x}-{q}' for x in ('swobodna', 'krezkowa', 'sieciowa') for q in range(1, 5)], ukryj=CIEN))
for i, (P, n, w) in TAS.items():      # po wyborze taśma świeci na całej długości
    q = np.stack([P+n*1.05+np.cross(n, norma(np.gradient(P, axis=0)))*w[:, None]*x for x in (.5, .17, -.17, -.5)], 1); v, t = siatka_g(q); t = t if np.einsum('ij,ij->', normalne(v, t), np.repeat(n, 4, 0)) > 0 else t[:, ::-1]; B2(i+'-lata', v, t, 'obszar', i=i, cel=420, bl=.3, lt=1, p=2)
TAO = lambda *nr: [f'p-tasma-{x}-{q}' for x in ('swobodna', 'krezkowa', 'sieciowa') for q in nr]; PSO = lambda *nr: [f'p-przyczepki-sieciowe-{q}' for q in nr]
E = dict(R=R, B1=B1, B2=B2, L_=L_, WY_OS=WY_OS, WY_R=WY_R, BIEGUN=BIEGUN, BN=BN, TAS=TAS, wid=wid, SZK=SZK, JEL=JEL, CIEN=CIEN, G=G, TAO=TAO, PSO=PSO)
import gr_reszta, gr_wnetrza, gr_odbyt
gr_reszta.czesci(E); gr_wnetrza.dodaj(E); gr_odbyt.dodaj(E); gr_reszta.odmiany(E); gr_reszta.sceny(E)
import grube_drzewo; porzadek(R, grube_drzewo.KORZENIE, gr_reszta.WOLNE); pickle.dump(G, open(T3+'/cache/pok_gr.pkl', 'wb')); print('geometria', round(time.time()-t0), 's'); R.zapisz(); print('razem', round(time.time()-t0), 's')
