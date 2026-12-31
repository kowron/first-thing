#!/usr/bin/env python3
"""Podkłady schematów połączeń z wnętrza naszej postaci (BodyParts3D, CC BY 4.0): głowa przecięta pośrodku, tułów z kręgosłupem i aortą, klatka z sercem, miednica z boku, szyja z boku.
  python3 malarz/wnetrze.py glowa-srodek …    (bez nazw – spis)
Każdy podkład to kilka warstw w tym samym oknie; późniejsza leży na wierzchu, „blado” przygasza warstwę (0 – pełna barwa, 1 – sama kartka). Jednostki obrazu: mm × sk, środek w środku okna."""
import sys, time
from pathlib import Path
import numpy as np
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU.parent/'narzedzia'), str(TU/'malarz')]
import z_modelu as zm
from malarz import gauss, rgb

zm.MAT.update({'nerw': ('#8A6420', '#DDB65A', '#FBEBB4', .2, .6), 'wspol': ('#1E5E49', '#4FAE8E', '#B4E2D2', .2, .6), 'teczowka': ('#4A3A22', '#8A6E42', '#C2A673', .1, 1.4), 'tkanka': ('#A67F66', '#DEB79A', '#EFD2BB', .04, .9), 'mozg': ('#8A675C', '#CDA798', '#EAD2C5', .08, 1.4), 'biala': ('#A3927C', '#E6DAC6', '#F9F3E6', .08, 1.2), 'rdzen': ('#A08C68', '#E4D3AC', '#FAF1D8', .14, 1.), 'tetnica': ('#7A1A1E', '#C4423F', '#EC8B7E', .26, .6), 'zyla': ('#2B3A6E', '#5A73AE', '#9DB2DB', .2, .6),
    'gruczol': ('#96683E', '#D9A56E', '#F2D0A2', .10, 3.2), 'oko': ('#8E8E92', '#E3E3E2', '#FFFFFF', .4, .5), 'rogowka': ('#7FA0B0', '#C3DCE6', '#F4FBFD', .5, .3), 'serce': ('#6E2620', '#B8594A', '#DE9581', .16, 1.8), 'zoladek': ('#8A4A40', '#CF8C7A', '#ECB8A5', .16, 1.8), 'pluco': ('#96646A', '#D4A3A2', '#EDCAC4', .08, 2.2), 'krazek': ('#7E8E94', '#BFCDCF', '#E8EFEE', .1, 1.), 'jama': ('#2E1716', '#4A2A28', '#6A4540', .02, .8), 'nerka': ('#5E2620', '#9C4A40', '#C87E6E', .16, 1.), 'tchawica': ('#8E8478', '#D3CABB', '#F1EBDE', .14, 1.2)})
K = lambda m, s, *i: [(x, s, m) for x in i]
KR = lambda a, b: [f'kreg-{x}' for x in ('c1 c2 c3 c4 c5 c6 c7 th1 th2 th3 th4 th5 th6 th7 th8 th9 th10 th11 th12 l1 l2 l3 l4 l5'.split())[a:b]]
MOZG = K('mozg', 'P', *(f'zakret-{x}' for x in 'czolowy-gorny obreczy przedsrodkowy zasrodkowy wrzecionowaty przyhipokampowy skroniowy-dolny'.split()), 'placik-ciemieniowy-gorny', 'plat-potyliczny', 'zakrety-oczodolowe')+K('biala', 'S', 'cialo-modzelowate')
PIEN = K('mozg', 'P', 'istota-biala', 'jadro-ogoniaste', 'wzgorze', 'podwzgorze', 'hipokamp')+K('mozg', 'S', 'mozdzek', 'przysadka')+K('biala', 'S', 'srodmozgowie', 'most', 'rdzen-przedluzony')+K('biala', 'S', 'rdzen-kregowy')
CZASZKA = K('kosc', 'P', 'kosc-ciemieniowa', 'kosc-skroniowa', 'szczeka', 'kosc-podniebienna', 'kosc-nosowa', 'kosc-lzowa', 'kosc-jarzmowa')+K('kosc', 'S', 'kosc-czolowa', 'kosc-potyliczna', 'kosc-klinowa', 'kosc-sitowa', 'zuchwa', 'kosc-gnykowa')
SZYJA = K('krazek', 'S', 'krazki-szyjne')+K('kosc', 'S', *KR(0, 7))
USTA = K('sluz', 'P', 'o-malzowina-dolna', 'o-malzowina-srodkowa', 'o-malzowina-gorna')+K('sluz', 'S', 'p-podniebienie-twarde', 'p-podniebienie-miekkie', 'p-gardlo')+K('zeby', 'P', 'zeby-gorne', 'zeby-dolne')+K('jezyk', 'S', 'jezyk')+K('miesien', 'S', 'brodkowo-jezykowy')
SKORA = K('skora', 'S', 'skora')
ZEBRA = K('kosc', 'L', *(f'zebro-{i}' for i in range(1, 13)))+K('kosc', 'P', *(f'zebro-{i}' for i in range(1, 13)))
KREGOSLUP = K('kosc', 'S', *KR(0, 24), 'kosc-krzyzowa')+K('krazek', 'S', 'krazki-szyjne', 'krazki-piersiowe', 'krazki-ledzwiowe')+K('kosc', 'L', 'kosc-miedniczna')+K('kosc', 'P', 'kosc-miedniczna')
R_ = lambda *i: [('~'+x, s, 'tetnica') for x in i for s in 'LP']
AORTA = [('~'+x, 'L', 'tetnica') for x in ('aorta-piersiowa', 'aorta-brzuszna', 'pien-trzewny', 't-krezkowa-gorna', 't-krezkowa-dolna')]+R_('t-nerkowa', 't-biodrowa-wspolna', 't-biodrowa-wewnetrzna', 't-biodrowa-zewnetrzna')
LUK = [('~'+x, s, 'tetnica') for x, s in (('aorta-wstepujaca', 'L'), ('luk-aorty', 'L'), ('pien-ramienno-glowowy', 'L'), ('t-szyjna-wspolna', 'L'), ('t-szyjna-wspolna-prawa', 'P'), ('t-podobojczykowa', 'L'), ('t-podobojczykowa-prawa', 'P'))]
bok_ = lambda x: (lambda v: v[:, 0] > x)
P_ = {
    'glowa-srodek': dict(az=90, sr=(0, -92, 1516), okno=(262, 276), sk=1., warstwy=[
        dict(bryly=K('tkanka', 'S', 'skora')+[('malzowina-uszna', 'P', 'skora')], ciecie=0., dziury=0),
        dict(bryly=K('sluz', 'S', 'p-gardlo')+CZASZKA+SZYJA+USTA+MOZG+PIEN, ciecie=0., dziury=0)]),
    # oko, gruczoły i tętnica szyjna prawej połowy w tym samym oknie – kładzione na przekrój głowy
    'glowa-narzady': dict(az=90, sr=(0, -92, 1516), okno=(262, 276), sk=1., dziury=0, warstwy=[
        dict(bryly=[('~t-szyjna-wspolna', 'P', 'tetnica'), ('~t-szyjna-wewnetrzna', 'P', 'tetnica')]),
        dict(cien=2.5, bryly=K('oko', 'P', 'twardowka')+K('rogowka', 'P', 'rogowka')+K('biala', 'P', 'nerw-wzrokowy')+K('miesien', 'P', 'prosty-gorny-oka', 'prosty-dolny-oka')+K('gruczol', 'P', 'gruczol-lzowy', 'slinianka-przyuszna', 'slinianka-podzuchwowa', 'slinianka-podjezykowa'))]),
    'tulow-srodek': dict(az=0, sr=(0, -80, 1105), okno=(420, 690), sk=.4, bok=1400, dziury=0, warstwy=[
        dict(bryly=SKORA, blado=.42), dict(bryly=ZEBRA+K('kosc', 'L', 'obojczyk')+K('kosc', 'P', 'obojczyk'), tnij=lambda v: v[:, 1] > -128, blado=.30, cien=5), dict(bryly=KREGOSLUP, cien=4), dict(bryly=K('nerka', 'L', 'nerka')+K('nerka', 'P', 'nerka'), cien=4), dict(bryly=AORTA+LUK, cien=3)]),
    'klatka-serce': dict(az=0, sr=(4, -100, 1280), okno=(300, 290), sk=.95, dziury=0, warstwy=[
        dict(bryly=SKORA, blado=.45), dict(bryly=ZEBRA, tnij=lambda v: v[:, 1] > -128, blado=.38, cien=4), dict(bryly=KREGOSLUP, cien=3), dict(bryly=K('sluz', 'S', 'przelyk')+[('~aorta-piersiowa', 'L', 'tetnica')], cien=3), dict(bryly=K('tchawica', 'S', 'tchawica'), cien=3), dict(bryly=LUK+K('serce', 'S', 'komory-serca', 'przedsionek-lewy', 'przedsionek-prawy')+K('zyla', 'S', 'pien-plucny'), cien=4)]),
    'klatka-przelyk': dict(az=0, sr=(4, -80, 1240), okno=(290, 360), sk=.8, dziury=0, warstwy=[
        dict(bryly=SKORA, blado=.45), dict(bryly=ZEBRA, tnij=lambda v: v[:, 1] > -128, blado=.34, cien=4), dict(bryly=KREGOSLUP, cien=3), dict(bryly=[('~aorta-piersiowa', 'L', 'tetnica'), ('~aorta-brzuszna', 'L', 'tetnica'), ('~pien-trzewny', 'L', 'tetnica')], cien=3), dict(bryly=K('sluz', 'S', 'p-przelyk')+K('zoladek', 'S', 'p-zoladek'), cien=3), dict(bryly=K('tchawica', 'S', 'tchawica'), cien=3), dict(bryly=LUK[1:], cien=3)]),
    'brzuch-aorta': dict(az=0, sr=(0, -80, 995), okno=(330, 440), sk=.66, bok=1300, dziury=0, warstwy=[
        dict(bryly=SKORA, blado=.45), dict(bryly=ZEBRA, tnij=lambda v: v[:, 1] > -128, blado=.34, cien=4), dict(bryly=KREGOSLUP, cien=4), dict(bryly=K('nerka', 'L', 'nerka')+K('nerka', 'P', 'nerka')+K('gruczol', 'L', 'nadnercze')+K('gruczol', 'P', 'nadnercze'), cien=3), dict(bryly=AORTA+[('~t-watrobowa-wspolna', 'L', 'tetnica'), ('~t-sledzionowa', 'L', 'tetnica'), ('~t-zoladkowa-lewa', 'L', 'tetnica'), ('~t-odbytnicza-gorna', 'L', 'tetnica')], cien=3)]),
    # serce, żołądek i pęcherz w oknie „tulow-srodek” – kładzione na kręgosłup w przeglądzie układu autonomicznego
    'tulow-narzady': dict(az=0, sr=(0, -80, 1105), okno=(420, 690), sk=.4, dziury=0, warstwy=[
        dict(bryly=K('zoladek', 'S', 'p-zoladek', 'pecherz-moczowy')+K('serce', 'S', 'komory-serca', 'przedsionek-lewy', 'przedsionek-prawy')+LUK[:2]+K('zyla', 'S', 'pien-plucny'))]),
    'miednica-bok': dict(az=90, sr=(0, -75, 940), okno=(330, 380), sk=.74, dziury=0, warstwy=[
        dict(bryly=K('tkanka', 'S', 'skora', 'skora-krocze'), ciecie=0.), dict(bryly=K('kosc', 'S', *KR(17, 24), 'kosc-krzyzowa')+K('krazek', 'S', 'krazki-ledzwiowe', 'krazki-piersiowe')+K('kosc', 'P', 'kosc-miedniczna')+K('biala', 'S', 'rdzen-kregowy'), ciecie=0.), dict(bryly=K('sluz', 'S', 'p-odbytnica')+K('gruczol', 'S', 'prostata')+K('zoladek', 'S', 'pecherz-moczowy')+K('sluz', 'S', 'cewka-moczowa'), ciecie=0., cien=3)]),
    'szyja-bok': dict(az=90, sr=(0, -92, 1430), okno=(250, 290), sk=1., dziury=0, warstwy=[
        dict(bryly=[('skora', 'S', 'skora'), ('malzowina-uszna', 'S', 'skora')], tnij=bok_(-20), blado=.45, dziury=1), dict(bryly=K('krazek', 'S', 'krazki-szyjne')+K('kosc', 'S', *KR(0, 9))+K('kosc', 'L', 'zebro-1', 'obojczyk', 'kosc-skroniowa')+K('kosc', 'S', 'kosc-potyliczna', 'rekojesc-mostka'), cien=4, blado=.12), dict(bryly=K('chrzastka', 'S', 'o-chrzastka-tarczowata', 'o-chrzastka-pierscieniowata')+K('tchawica', 'S', 'tchawica')+K('miesien', 'L', 'mostkowo-tarczowy', 'mostkowo-gnykowy', 'tarczowo-gnykowy', 'brodkowo-gnykowy', 'lopatkowo-gnykowy')+K('kosc', 'S', 'kosc-gnykowa', 'zuchwa'), cien=4), dict(bryly=[('~t-szyjna-wspolna', 'L', 'tetnica'), ('~t-szyjna-wewnetrzna', 'L', 'tetnica'), ('~t-szyjna-zewnetrzna', 'L', 'tetnica')], cien=3)]),
}

NERW = lambda gr, *f: [(f'@{x}||{gr}', s, 'nerw') for x in f for s in 'LP']
MOZG_LP = [(i, s, 'mozg') for i, _, _ in MOZG[:-1] for s in 'LP']+[(f'zakret-{x}', s, 'mozg') for x in ('czolowy-srodkowy', 'czolowy-dolny', 'nadbrzezny', 'katowy', 'skroniowy-gorny', 'skroniowy-srodkowy') for s in 'LP']
P_['cialo-nerwy'] = dict(az=0, sr=(0, -80, 1205), okno=(560, 900), sk=.34, bok=1500, dziury=0, warstwy=[
    dict(bryly=SKORA+K('skora', 'S', 'skora-krocze'), blado=.40, gladko=[(0, 312, 100, 13)]), dict(bryly=NERW(1.5, 'splot_ramienny', 'ramie_i_przedramie', 'tulow', 'splot_ledzwiowo_krzyzowy', 'udo', 'twarz', 'szyja_splot_szyjny', 'szyja_gleboka'), cien=2.5), dict(bryly=K('rdzen', 'S', 'rdzen-kregowy')+[('@rdzeniowe||1.5', 'L', 'nerw'), ('@rdzeniowe||1.5', 'P', 'nerw')], cien=3), dict(bryly=[('@uklad_autonomiczny||1.7', 'L', 'wspol'), ('@uklad_autonomiczny||1.7', 'P', 'wspol')], cien=2.5), dict(bryly=MOZG_LP+K('mozg', 'S', 'mozdzek'), cien=5)])
MO = ['prosty-gorny-oka', 'prosty-dolny-oka', 'prosty-boczny-oka', 'prosty-przysrodkowy-oka', 'skosny-gorny-oka', 'skosny-dolny-oka']
P_['oko-miesnie'] = dict(az=0, sr=(32, -150, 1519), okno=(74, 62), sk=4.2, dziury=0, zanik=7, warstwy=[
    dict(bryly=K('kosc', 'S', 'kosc-czolowa', 'kosc-klinowa', 'kosc-sitowa')+K('kosc', 'L', 'szczeka', 'kosc-jarzmowa', 'kosc-nosowa', 'kosc-lzowa', 'kosc-podniebienna'), blado=.25), dict(bryly=K('miesien', 'L', *MO)+K('biala', 'L', 'nerw-wzrokowy')+K('oko', 'L', 'twardowka'), cien=1.6), dict(bryly=K('jama', 'L', 'soczewka')), dict(bryly=K('teczowka', 'L', 'teczowka')), dict(bryly=K('rogowka', 'L', 'rogowka'), krycie=.35)])

NOS = dict(az=90, sr=(0, -146, 1496), okno=(126, 88), sk=1.55, dziury=0, zanik=8, bok=1200)
P_['nos-boczna'] = dict(**NOS, warstwy=[dict(bryly=K('tkanka', 'S', 'skora'), ciecie=-2.), dict(bryly=CZASZKA+K('sluz', 'S', 'p-podniebienie-twarde', 'p-podniebienie-miekkie')+K('sluz', 'P', 'o-blona-sluzowa-jamy-nosowej')+K('zeby', 'P', 'zeby-gorne')+K('sluz', 'S', 'p-gardlo'), ciecie=-2.), dict(bryly=K('sluz', 'P', 'o-malzowina-dolna', 'o-malzowina-srodkowa', 'o-malzowina-gorna'), cien=1.4)])
P_['nos-przegroda'] = dict(**NOS, warstwy=[dict(bryly=K('tkanka', 'S', 'skora'), ciecie=0.), dict(bryly=CZASZKA+K('sluz', 'S', 'p-podniebienie-twarde', 'p-podniebienie-miekkie')+K('zeby', 'P', 'zeby-gorne')+K('sluz', 'S', 'p-gardlo'), ciecie=0.), dict(bryly=K('chrzastka', 'S', 'o-chrzastka-przegrody-nosa')+K('kosc', 'S', 'o-blaszka-pionowa', 'o-lemiesz'), cien=1.2)])

# bruzdy skóry z bliska: dolna część twarzy i szyja z profilu (chrząstka tarczowata prześwieca, przed nią kaletka), dłoń z bruzdami stawowymi
B_ = lambda sz, gl, sk, *P: ([((x-sk[0])/3.18, (sk[1]-y)/3.18) for x, y in P], sz, gl)
def kaletka(u, w, a, b, kat):
    """płaski woreczek z mazią: cienka jasna ściana, w środku przejrzysty płyn"""
    def po(C, A, px, S, G):
        H, W = A.shape; yy, xx = np.mgrid[:H, :W]; X, Y = xx/px-S/2-u, G/2-yy/px-w; c, s = np.cos(np.radians(kat)), np.sin(np.radians(kat)); d = np.hypot((X*c+Y*s)/a, (Y*c-X*s)/b); m = np.clip((1-d)*min(a, b)*px+.5, 0, 1); sc = np.exp(-((1-d)*min(a, b)/.55)**2); h = np.sqrt(np.clip(1-d*d, 0, 1)); sw = np.clip(.55+.5*(-(X*c+Y*s)/a*.5+(Y*c-X*s)/b*.6), 0, 1); q = np.array(rgb('#7FA9BE'))*(1-sw[..., None])+np.array(rgb('#E4F2F4'))*sw[..., None]; q = q*(1-.75*sc[..., None])+np.array(rgb('#F3E2C6'))*(.75*sc)[..., None]; q = q+.5*np.exp(-(((X+a*.3)/(a*.28))**2+((Y-b*.35)/(b*.22))**2))[..., None]; ci = np.clip(gauss(m, .9*px), 0, 1)*(1-m)*.5; C = C*(1-ci[..., None])+np.array(rgb('#5A2A22'))*ci[..., None]; k = m*(.86+.14*sc); return C*(1-k[..., None])+np.clip(q, 0, 1)*k[..., None], np.maximum(A, m)
    return po
def rzesy(C, px, S, G):
    """rzęsy zamkniętej powieki: krótkie, cienkie, podwinięte"""
    from PIL import Image, ImageDraw; H, W = C.shape[:2]; I = Image.new('L', (W*3, H*3)); d = ImageDraw.Draw(I); r = np.random.default_rng(4); f = lambda x, y: ((x-361)/4.9+S/2, G/2-(513-y)/4.9)
    for t in np.linspace(.04, .8, 17):
        x, y = 214+112*t, 135+21*np.sin(np.pi*min(1, t*.94+.05)); l = (19-9*t)*r.uniform(.85, 1.15); P = [(x-l*.62*u**.8, y+l*.62*u-l*.22*u*u) for u in np.linspace(0, 1, 8)]
        for (a, b), w in zip(zip(P, P[1:]), np.linspace(2.6, .9, 7)): p, q = f(*a), f(*b); d.line([(p[0]*px*3, p[1]*px*3), (q[0]*px*3, q[1]*px*3)], fill=255, width=max(1, int(w*px*3*.13)))
    k = (np.asarray(I.resize((W, H), Image.LANCZOS))/255*.8)[..., None]; return C*(1-k)+np.array(rgb('#4A2E26'))*k
P_['twarz-profil'] = dict(az=90, sr=(0, -150, 1450), okno=(134, 196), sk=1.35, dziury=0, zanik=9, bok=1300, warstwy=[dict(dziury=1, bryly=K('skora', 'S', 'skora'), tnij=lambda v: v[:, 0] > -20, gladko=[(-22, 74, 24, 5)], bruzdy=[([((x-361)/4.9, (513-y)/4.9) for x, y in P], sz, gl) for sz, gl, *P in ((2.1, 1.7, (204, 322), (226, 352), (250, 392), (266, 440), (268, 500)), (2., 1.7, (192, 551), (222, 545), (250, 556), (270, 590)), (.7, 1.3, (212, 134), (246, 153), (284, 152), (326, 128)), (1.2, .9, (214, 120), (248, 104), (288, 103), (334, 124)), (1.5, .8, (218, 164), (252, 184), (294, 181), (336, 156)))]), dict(bryly=K('chrzastka', 'S', 'chrzastka-tarczowata')+K('kosc', 'S', 'kosc-gnykowa'), krycie=.8, blado=.12, cien=3)], po=lambda C, A, px, S, G: kaletka(25., -40.5, 2.7, 7., -16)(rzesy(C, px, S, G), A, px, S, G))
P_['dlon-bruzdy'] = dict(az=0, sr=(275, -120, 745), okno=(134, 214), sk=1.25, bok=1300, zanik=9, warstwy=[dict(dziury=1, bryly=SKORA, tnij=lambda v: v[:, 0] > 150, bruzdy=[B_(1.1, 1.3, (1318.5, 350), *P) for P in (
    ((1383, 331), (1345, 300), (1305, 262), (1275, 220), (1262, 188)), ((1386, 340), (1335, 326), (1275, 318), (1218, 324)), ((1149, 372), (1200, 360), (1250, 358), (1300, 372), (1327, 404)))]+[B_(.8, 1., (1318.5, 350), *P) for P in (
    ((1143, 414), (1168, 421), (1193, 423)), ((1201, 444), (1232, 452), (1262, 454)), ((1272, 455), (1303, 457), (1334, 448)), ((1344, 450), (1378, 445), (1406, 424)), ((1362, 533), (1395, 524), (1426, 508)), ((1364, 538), (1396, 529), (1427, 513)), ((1390, 590), (1420, 580), (1445, 565)), ((1280, 538), (1312, 537), (1343, 530)), ((1281, 543), (1313, 542), (1343, 535)), ((1290, 596), (1320, 595), (1349, 586)), ((1200, 520), (1232, 523), (1263, 519)), ((1200, 525), (1232, 528), (1263, 524)), ((1207, 571), (1232, 573), (1259, 569)), ((1135, 480), (1162, 487), (1188, 489)), ((1135, 485), (1162, 492), (1187, 494)), ((1131, 526), (1152, 532), (1172, 534)), ((1411, 386), (1446, 374), (1476, 352)), ((1394, 342), (1415, 318), (1437, 286)), ((1159, 176), (1240, 173), (1300, 160), (1344, 142)), ((1158, 152), (1240, 150), (1295, 138), (1337, 120)))])])

def zrob(id_):
    t0 = time.time(); w = P_[id_]; C = A = None
    for q in w['warstwy']:
        c, a, px = zm.maluj({**{k: v for k, v in w.items() if k != 'warstwy'}, **q}); a = a*q.get('krycie', 1.)
        b = q.get('blado', 0.); c = c*(1-b)+np.array(rgb('#F4EEF2'))*b
        if C is None: C, A = c, a; continue
        if q.get('cien'): s = np.clip(gauss(a, q['cien']*px)*1.1, 0, 1)*(1-a)*.45; C = C*(1-s[..., None])+rgb('#4A2838')*s[..., None]
        n = a+A*(1-a); C = (c*a[..., None]+C*(A*(1-a))[..., None])/np.maximum(n, 1e-3)[..., None]; A = n
    if w.get('po'): C, A = w['po'](C, A, px, *w['okno'])
    zm.zapisz(id_, w, C, A, px, t0, 'Wnętrze naszej postaci')
if __name__ == '__main__':
    for x in sys.argv[1:] or print('\n'.join(P_)) or []: zrob(x)
