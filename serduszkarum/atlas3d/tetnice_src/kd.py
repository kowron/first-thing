"""Region kd: tętnice kończyny dolnej (biodrowa zewnętrzna → palce stopy). Uruchom: python3 tetnice_src/kd.py && python3 lib/tetnice.py sprawdz kd
Punkty kontrolne zmierzone na przekrojach (tetnice_src/kd_przekroj.py); stopa w układzie własnym st(w,l,z) – kd_nar.py. Czego baza nie zgadzała się z książką – raporty/kd.md."""
from kd_nar import *
import numpy as np
# ═════════ PIEŃ: biodrowa zewnętrzna → udowa → podkolanowa → piszczelowa tylna → podeszwowa boczna → łuk podeszwowy (jedna krzywa)
BZ_ = [(33, -94, 902), (42, -85.5, 886), (50.5, -84, 870), (56.5, -90, 851), (58.5, -100, 838), (57.5, -112, 829)]
UD_ = [(57.5, -112, 829), (56, -122, 818), (54.5, -130, 804), (52, -136, 788), (50, -138.5, 768), (49.5, -138.5, 735), (50, -137.5, 700), (50.5, -133.5, 660), (49.5, -128, 620), (47, -118.5, 580), (46.5, -111, 543), (51.5, -104, 512), (57, -97, 491), (61, -91, 479)]
PK_ = [(61, -91, 479), (66.5, -82, 461), (71, -74.5, 444), (72.5, -67, 424), (70.5, -62.5, 402), (71.5, -61, 380), (75, -55, 357), (75.3, -50, 341), (77.2, -50, 330), (80, -53, 320), (84.2, -59.5, 311), (86.5, -64.5, 306)]
PT_ = [(86.5, -64.5, 306), (87, -62, 290), (83.5, -61, 275), (79.8, -63.5, 250), (74.3, -69, 210), (75, -63.5, 170), (72, -60.3, 130), (67.5, -57.3, 90), (64, -55.5, 60), (58.5, -56.8, 30), (56, -59.3, 10)]+ST((-26.5, 12.5, -2), (-29.4, 14.5, -14), (-30.2, 19, -25))
PB_ = ST((-30.2, 19, -25), (-28, 23, -33), (-23.5, 28.5, -41.5), (-18.7, 34.5, -48), (-14.5, 40, -53), (-7.5, 47.5, -55.8), (3, 58, -57), (11.5, 68, -58), (15.8, 76, -57.5), (15.5, 82.5, -55.5))
LP_ = ST((15.5, 82.5, -55.5), (12.8, 88.5, -53), (9, 95, -49.8), (5, 99.8, -46), (0, 101.8, -42.7), (-4.5, 102.2, -40.4), (-8.8, 101.8, -39.8), (-11.2, 101.3, -38.5))
o_bz, o_ud, o_pk, o_pt, o_pb, o_lp = lancuch(BZ_, UD_, PK_, PT_, PB_, LP_)
T = dict(gladka=False)
BZ = R.dodaj('t-biodrowa-zewnetrzna', o_bz, r=(4.8, 4.6), p=1, zr='baza', widok=[12, 8], **T)
UD = R.dodaj('t-udowa', o_ud, r=(4.6, 4.4, 4.2, 4., 3.8), p=1, zr='baza', widok=[8, 0], **T)
PK = R.dodaj('t-podkolanowa', o_pk, r=(3.8, 3.5, 3.4, 3.1), p=1, zr='baza', widok=[180, 0], **T)
PT = R.dodaj('t-piszczelowa-tylna', o_pt, r=(3.05, 2.6, 2.4, 2.1, 1.9), p=1, widok=[190, 0], **T)
PB = R.dodaj('t-podeszwowa-boczna', o_pb, r=(1.85, 1.6, 1.5, 1.35), p=2, widok=[180, -70], **T)
LP = R.dodaj('luk-podeszwowy', o_lp, r=(1.35, 1.1, 1.), p=2, widok=[180, -75], **T)
# ═════════ t. piszczelowa przednia (górny otwór błony międzykostnej → przednia powierzchnia błony → kość piszczelowa) → grzbietowa stopy → grzbietowa I śródstopia
PP_ = [(86.5, -64.5, 306), (91, -69.5, 303.5), (96, -74, 300), (99.8, -77.3, 293), (98.8, -77.4, 275), (98.7, -78.7, 250), (97, -79.7, 210), (93.7, -77.7, 170), (91.4, -75.7, 130), (89.8, -75, 90), (90.3, -78.5, 60), (90.7, -85.5, 30), (87.5, -96, 11)]
GS_ = [(87.5, -96, 11)]+ST((-6.5, 64, .8), (-9.5, 70, -4.8), (-11.5, 82, -10.3), (-12.8, 92, -14.6), (-12.7, 99.5, -20.5))
G1_ = ST((-12.7, 99.5, -20.5), (-11.9, 106, -26.8), (-12.3, 118, -33.6), (-12.9, 130, -44), (-13, 140, -51.5))
o_pp, o_gs, o_g1 = lancuch(PP_, GS_, G1_)
PPR = R.dodaj('t-piszczelowa-przednia', o_pp, r=(2.4, 2.2, 2.1, 1.9), p=1, widok=[30, 0], **T)
GS = R.dodaj('t-grzbietowa-stopy', o_gs, r=(1.9, 1.6, 1.35), p=2, zr='baza', widok=[15, 45], **T)
G1 = R.dodaj('t-grzbietowa-i-srodstopia', o_g1, r=(1.3, 1., .9, .8), p=3, widok=[15, 50], **T)
R.dodaj('g-podeszwowa-gleboka', ST((-12.7, 99.5, -20.5), (-12.2, 103, -26), (-11.8, 103.4, -32), (-11.2, 101.3, -38.5)), r=(1.15, 1.), p=3, zr='baza', widok=[60, 10])

# ═════════ gałęzie t. biodrowej zewnętrznej
CI = json.load(open(T3+'/podglad/cialo_kd.json'))
import trimesh
def cialo(k): p = Pow.__new__(Pow); p.m = trimesh.Trimesh(np.array(CI[k]['v']).reshape(-1, 3), np.array(CI[k]['t']).reshape(-1, 3), process=False); return p
PROSTY, POPRZ, SKOSW = cialo('prosty-brzucha'), cialo('poprzeczny-brzucha'), cialo('skosny-wewnetrzny')
def tylprostego(x, z, o): return (x, float(PROSTY.promien((x, -60, z), (0, -1, 0))[0][1])+o, z)
ND = R.dodaj('t-nabrzuszna-dolna', [na(BZ, 836), (52.5, -108.5, 833.5), (48, -118, 835), (45, -131, 842), (43, -147, 855), (41, -160, 867)]+[tylprostego(x, z, o) for x, z, o in [(38.5, 884, 2.2), (37, 905, 2.), (36, 930, 1.6), (35, 955, .6), (34.3, 980, -1.5), (33.5, 1005, -2.2)]]+[(33, -196, 1024)], r=(1.6, 1.3, .65), p=2, zr='baza', widok=[15, 5])
galaz('t-nabrzuszna-dolna', ND, 895, [tylprostego(30, 912, 1.), tylprostego(24, 930, -1.), tylprostego(20.5, 952, -2.)], (.7, .4), 1)
galaz('t-nabrzuszna-dolna', ND, 925, [tylprostego(41, 940, .6), tylprostego(46.5, 958, -1.5), tylprostego(49, 978, -2.)], (.65, .4), 2)
galaz('t-nabrzuszna-dolna', ND, 968, [tylprostego(29.5, 982, -2.), tylprostego(25, 1000, -3.)], (.6, .4), 3)
GL = R.dodaj('t-nabrzuszna-dolna--g-lonowa', nad([na(ND, (51, -111, 834)), (47, -113, 825.5), (39, -117, 819), (29, -119, 813), (19, -114, 804), (10, -109.5, 795), (5, -108, 786)], KU, 1.2), r=(.8, .4), widok=[-20, 40])
galaz('t-nabrzuszna-dolna--g-lonowa', GL, (45, -114, 823), [(44.5, -106, 817), (42.5, -101.5, 809), (41, -99, 801)], (.6, .4), 1, KU, 1.)
R.dodaj('t-dzwigacza-jadra', [na(ND, (52, -109, 833)), (58, -115, 839), (64, -124, 840.5), (60, -136, 838), (47, -146.5, 829.5), (34, -151, 816), (26, -150, 796), (22, -146, 770), (22.5, -142.5, 742), (23, -140.5, 716)], r=(.7, .4), plec='m', widok=[15, 10])
R.dodaj('t-dzwigacza-jadra', [na(ND, (52, -109, 833)), (58, -115, 839), (64, -125, 840), (63.5, -138, 838), (59, -148, 831), (48, -155.5, 818), (38, -158.5, 806), (27, -157, 795), (17, -156, 785)], r=(.7, .4), cz=11, plec='k', widok=[15, 10])
OBG = R.dodaj('t-okalajaca-biodro-gleboka', nad([na(BZ, 834), (64.5, -115, 838.5), (76, -127.5, 848), (91, -135.5, 862), (107, -139, 877.5), (120, -137, 893), (122.5, -127, 906.5), (123.5, -113, 919), (124, -98, 933), (118, -83, 942), (106, -69, 947), (94, -60, 948)], KU, 1.6), r=(1.4, 1.1, .5), p=2, widok=[15, 20])
galaz('t-okalajaca-biodro-gleboka', OBG, (110, -139, 881), [(108.5, -146, 893), (107.5, -148.5, 906), (108, -143.6, 926), (105.5, -141, 944), (99, -146.8, 958), (92, -151, 972)], (.95, .4), 1)
galaz('t-okalajaca-biodro-gleboka', OBG, (124, -113, 919), [(116, -108, 922), (107, -100, 921), (98, -90, 917)], (.6, .4), 2, KU, 2.)

# ═════════ gałęzie skórne t. udowej
o = dict(p=3)
NP = R.dodaj('t-nabrzuszna-powierzchowna', pod_skora(krzywa([na(UD, 815), (56.5, -139, 812), (56, -151, 815.5), (54.5, -161, 826), (52, -170, 843), (49.5, -178, 862), (46.5, -184.5, 881), (42.5, -189.5, 902), (36.5, -193.5, 925), (29.5, -196.5, 947), (23.5, -198, 966)], 2.5), KU, 2.5), r=(.9, .45), zr='baza', widok=[8, 5], **o)
galaz('t-nabrzuszna-powierzchowna', NP, 873, [(54, -181, 884), (61.5, -181.5, 902), (66, -181.5, 922), (67, -182, 942)], (.6, .4), 1)
galaz('t-nabrzuszna-powierzchowna', NP, 910, [(32, -194.5, 921), (24, -197.5, 930), (15, -198.5, 936)], (.5, .4), 2)
OBP = R.dodaj('t-okalajaca-biodro-powierzchowna', pod_skora(krzywa([na(UD, 806), (59.5, -140.5, 804), (66, -151.5, 809), (77, -157.5, 820), (91, -159, 835.5), (105, -157, 852), (118, -152, 869), (127.5, -146.5, 884), (133, -140.5, 897)], 2.5), KU, 2.5), r=(.85, .4), widok=[25, 5], **o)
galaz('t-okalajaca-biodro-powierzchowna', OBP, (93, -159, 838), [(101, -158.5, 838), (112, -153, 841), (122, -145, 846)], (.5, .35), 1)
SZ = R.dodaj('tt-sromowe-zewnetrzne', pod_skora(krzywa([na(UD, 800), (49, -146, 800.5), (42.5, -151.5, 801), (33, -156, 802), (22.5, -158.5, 801), (12, -160.5, 797), (5.5, -161, 789)], 2.), KU, 2.), r=(.85, .4), cz=1, widok=[-5, 5], **o)
galaz('tt-sromowe-zewnetrzne', SZ, (30, -157, 802), [(26, -160, 809), (18, -163.5, 816), (9, -165.5, 820)], (.5, .35), 11)
SZ2 = R.dodaj('tt-sromowe-zewnetrzne', [na(UD, 779), (46, -148, 781), (39, -153.2, 780.5), (31, -150.5, 775.5), (24.5, -147, 766.5), (19, -145.5, 754.5), (16, -149, 740), (15.5, -154, 724), (16, -157, 709)], r=(.8, .4), cz=2, widok=[-5, 5], **o)

# rzepka: punkty na obwodzie i na przedniej powierzchni
vr = siatka('Left patella')[0].astype(float); cr = (vr.min(0)+vr.max(0))/2
def rzep(kat, o=1.7, y=-1.):
    """punkt na obwodzie rzepki: kat 0 = bocznie, 90 = góra, 180 = przyśrodkowo, 270 = wierzchołek"""
    d = np.array([math.cos(math.radians(kat)), 0, math.sin(math.radians(kat))]); u = vr-cr; q = u[abs(u@np.array([-d[2], 0, d[0]])) < 3.5]; return cr+d*((q@d).max()+o)+np.array([0, y, 0])
PRZ = Pow(['Left patella']); luk_rz = lambda a, b, n=5: [rzep(k) for k in np.linspace(a, b, n)]
def przod_rz(x, z, o=1.1): h = PRZ.promien((x, -200, z), (0, 1, 0)); return (x, float(h[0][1])-o, z)
# ═════════ t. głęboka uda i jej gałęzie
GU = R.dodaj('t-gleboka-uda', [na(UD, 788), (56.5, -133, 779), (64, -128.5, 766), (71, -124.8, 748), (75.5, -120.5, 730), (76.8, -109.8, 700), (77, -101.5, 662), (78, -96, 622), (76.8, -97.6, 582), (74.5, -96.8, 550), (74.3, -93.3, 531)], r=(3.5, 3.2, 2.7, 2.2, 1.6), p=1, widok=[20, 0])
KRZ = (112.5, -53, 747.5)                       # zespolenie: gałąź poprzeczna przednia, tylna, przeszywająca I
OB = R.dodaj('t-okalajaca-udo-boczna', [na(GU, (64, -128.5, 766)), (73, -127.5, 768.5), (84, -120.5, 769), (92, -111.5, 767), (99, -105, 759), (108, -101.5, 742), (118, -102.5, 720), (124.5, -105, 700), (132.5, -116, 660), (131, -127, 620), (129, -131.3, 580), (126, -130.2, 540), (119.8, -129.3, 510), (111.8, -124.5, 470), (105.7, -121.5, 448), (102.8, -118, 428), (101, -115, 410), rzep(48)], r=(2.3, 1.9, 1.5, 1.2, .8), p=2, zr='baza', widok=[35, 0])
galaz('t-okalajaca-udo-boczna', OB, (95, -108.5, 764), [(102, -102, 771), (108, -97, 782), (114, -95, 796), (121, -92, 812), (127, -88.5, 827), (131, -84, 841)], (1.3, .6), 1, KU, 1.6)
OBt = galaz('t-okalajaca-udo-boczna', OB, (97, -107, 762), [(106, -100.5, 760), (118, -97, 757.5), (131, -94, 755), (141.5, -86.5, 752), (143.5, -76, 750), (138.5, -64.5, 748.5), (128.5, -56, 748), KRZ], (1.2, .6), 2, KU, 1.7)
galaz('t-okalajaca-udo-boczna', OB, 690, [(134, -112, 684), (143, -106, 668), (148, -98, 645), (149, -92, 618)], (.95, .4), 3)
galaz('t-okalajaca-udo-boczna', OB, 640, [(121, -120, 628), (113, -121, 606), (109, -122, 580), (107, -121, 552)], (.9, .4), 4)
galaz('t-okalajaca-udo-boczna', OB, 712, [(116, -112, 700), (114.5, -122, 684), (118, -131, 662), (118.5, -138, 632)], (.9, .4), 5)
# s. 424, 426: z przyśrodkowego obwodu t. głębokiej, za t. i ż. udową, zakręt na górnym brzegu m. łonowego (tu podział), g. głęboka między nim a m. biodrowo-lędźwiowym
OP = R.dodaj('t-okalajaca-udo-przysrodkowa', [na(GU, (57.1, -132.6, 778)), (53, -129.6, 780.5), (50, -127.6, 786), (50.2, -125.4, 792.5), (53.2, -122.2, 798.5), (58.5, -118, 802.3), (64.5, -112.8, 801), (69.8, -107.5, 794.5), (73.2, -102.5, 785), (74.5, -94.5, 770), (77.5, -84, 764.5), (82, -73, 761.5), (87, -63.5, 763), (93.5, -58.3, 769), (101, -58.5, 777), (108, -61, 787), (112, -63, 795)], r=(2., 1.7, 1.4, .7), p=2, widok=[190, 0])
galaz('t-okalajaca-udo-przysrodkowa', OP, (50.6, -126, 794.5), [(46.6, -129.5, 793), (43.2, -135.2, 786), (42.8, -136.6, 774), (44.8, -129.5, 761.5), (45.5, -121.5, 747), (43.5, -114.3, 728), (40.5, -111, 706), (37, -109.3, 684)], (1.1, .5), 1)
galaz('t-okalajaca-udo-przysrodkowa', OP, (90, -60.5, 765), [(94, -56.8, 757), (102, -54.5, 751), KRZ], (1., .6), 2)
galaz('t-okalajaca-udo-przysrodkowa', OP, (108, -61, 787), [(108.5, -65, 798), (104, -64.5, 807), (98, -60, 815), (92, -56, 822)], (.7, .4), 3, KU, 1.2)
galaz('t-okalajaca-udo-przysrodkowa', OP, (80, -82, 761.5), [(70, -78, 752), (58, -76, 740), (48, -78, 722)], (.8, .4), 4)
# przeszywające: przy kresie chropawej na tył; łańcuch zespoleń w szczelinie między przywodzicielem wielkim a zginaczami
Z1 = (99, -69.5, 652); Z2 = (92.5, -68, 588)
P1 = R.dodaj('tt-przeszywajace', [na(GU, 692), (81.5, -100.5, 686), (87.5, -91.5, 679), (93.2, -82, 672), (97.5, -72.8, 665), Z1], r=(1.8, 1.5, 1.2), cz=1, p=2, widok=[195, 0])
P2 = R.dodaj('tt-przeszywajace', [na(GU, 632), (82, -91.5, 626), (87.5, -86, 619), (91.8, -79.5, 611), (93.3, -73, 601), Z2], r=(1.5, 1.3, 1.), cz=2, p=2, widok=[195, 0])
P3 = R.dodaj('tt-przeszywajace', [(74.3, -93.3, 531), (76.3, -88, 522), (79.5, -81.5, 513), (83, -74, 503), (86, -67.5, 491)], r=(1.55, 1.3, .9), cz=3, p=2, widok=[195, 0])
galaz('tt-przeszywajace', P1, (97.8, -72, 664), [(103, -66.5, 675), (107.5, -61, 694), (110.5, -57, 716), (113, -54, 737), KRZ], (1.1, .6), 11)
galaz('tt-przeszywajace', P1, Z1, [(96.5, -68.8, 635), (94.5, -69.2, 612), (92.8, -68.6, 596), Z2], (1., .8), 12)
galaz('tt-przeszywajace', P1, Z1, [(94, -61, 640), (87, -52, 622), (82, -45, 598), (79, -41, 572)], (.95, .45), 13)
galaz('tt-przeszywajace', P2, Z2, [(90.5, -67, 566), (88, -66.8, 540), (86.3, -67.5, 512), (86, -67.5, 491)], (.95, .75), 21)
galaz('tt-przeszywajace', P2, (93.3, -73, 601), [(84, -66.5, 590), (72, -62, 572), (60, -59, 550), (50, -57, 526)], (.9, .45), 22)
galaz('tt-przeszywajace', P2, (92, -79, 610), [(96, -80, 603), (99, -83.5, 595)], (.7, .5), 23, w_kosci=True)
galaz('tt-przeszywajace', P3, (86, -67.5, 491), [(90, -65.8, 474), (93, -66, 455), (94, -68.5, 436), (92.8, -71, 419)], (.8, .5), 31, KK, 1.4)
galaz('tt-przeszywajace', P3, (85.5, -68.5, 493), [(92, -60, 481), (97, -53, 464), (99, -50, 443)], (.8, .45), 32)

# ═════════ kolano: gałęzie i sieć stawowa z siecią rzepki
ZK = R.dodaj('t-zstepujaca-kolana', [na(UD, 503), (49, -104.3, 491), (43.7, -105, 477), (41.5, -108, 462), (42.5, -111, 446), (45, -112.8, 428), (50, -113.6, 411), rzep(140)], r=(1.5, 1.2, .7), zr='baza', p=2, widok=[-55, 0])
galaz('t-zstepujaca-kolana', ZK, 478, [(38, -99, 466), (32, -92, 454), (26, -87.8, 440), (22.8, -87, 424), (23, -88, 404), (26.5, -88.5, 380), (31.5, -89.3, 354), (39, -92.5, 330), (47.5, -95.5, 306), (55.5, -98, 283)], (.95, .4), 1)
zs = R.n[-1]; zs['os'] = np.round(np.vstack([zs['os'][:3], pod_skora(np.array(zs['os']).reshape(-1, 3), KK, 1.2)[1:]]), 2).ravel().tolist()
galaz('t-zstepujaca-kolana', ZK, 472, [(39.8, -101, 458), (38.5, -98.5, 440), (36.5, -95, 420), (35.5, -91, 407), (36.1, -90.8, 399)], (.85, .5), 2, KK, 1.5)
GP = R.dodaj('t-gorna-przysrodkowa-kolana', nad([na(PK, 424), (66, -69, 423.5), (55, -70.5, 420), (44, -74, 416), (36.5, -79.5, 409), (34.2, -87, 402), (38, -95, 396), (46, -103, 392), (55, -109.5, 389.5), rzep(165)], KK, 1.5), r=(1.2, 1., .7), p=3, zr='baza', widok=[215, 5])
GB = R.dodaj('t-gorna-boczna-kolana', nad([na(PK, 417), (79, -68, 418.5), (88, -69.5, 420), (97, -70.5, 417.5), (105, -74.5, 412), (109.5, -81, 405), (110.5, -89.5, 399.5), (108, -99, 395.5), (105, -106.5, 392.5), rzep(20)], KK, 1.5), r=(1.35, 1.1, .75), p=3, zr='baza', widok=[145, 5])
SK = R.dodaj('t-srodkowa-kolana', [na(PK, 392), (72.8, -66, 389.5), (75, -71.5, 385.5), (77, -78, 381), (78.5, -85, 377.5), (80, -92, 375)], r=(1.05, .8, .45), p=3, zr='baza', widok=[180, 15])
galaz('t-srodkowa-kolana', SK, (75.5, -73, 384.5), [(73.8, -76, 381.5), (72.8, -81, 379), (73, -86.5, 377)], (.6, .35), 1)
galaz('t-srodkowa-kolana', SK, (77, -78, 381), [(81.5, -80.5, 377), (84, -85, 373.5), (83.5, -90, 371)], (.6, .35), 2)
DP = R.dodaj('t-dolna-przysrodkowa-kolana', nad([na(PK, 351), (70, -56.3, 348.5), (62.5, -58.5, 345), (55, -60, 341.5), (47.5, -65, 338.5), (43.3, -74, 337), (44, -84, 337.5), (49, -93.5, 340.5), (56, -102.5, 345.5), (63, -109.5, 352.5), rzep(210)], KK, 1.5), r=(1.15, .95, .65), p=3, zr='baza', widok=[215, 0])
KKP = Pow(['re:^Left (femur|tibia|fibula|patella)$', 'Left popliteus'], lekko=12000)
DB = R.dodaj('t-dolna-boczna-kolana', nad([na(PK, 345), (81, -49.3, 349), (88.5, -47.8, 353.5), (97, -49.3, 359), (104.5, -53.5, 363.5), (109.5, -59, 366.5), (112, -67, 367), (112, -76, 366.5), (110.7, -86, 366), (107.7, -96, 366.5), (103.5, -104.5, 369), rzep(330)], KKP, 1.3), r=(1.05, .9, .6), p=3, zr='baza', widok=[150, 0])
def do_rz(id, G, kat1, kat2, r, cz): return galaz(id, G, rzep(kat1), luk_rz(kat1+(kat2-kat1)*.22, kat2), r, cz, krok=1.5)
do_rz('t-gorna-przysrodkowa-kolana', GP, 165, 92, (.7, .55), 1); do_rz('t-gorna-przysrodkowa-kolana', GP, 165, 210, (.65, .55), 2)
do_rz('t-gorna-boczna-kolana', GB, 20, 92, (.72, .55), 1); do_rz('t-gorna-boczna-kolana', GB, 20, -30, (.68, .55), 2)
do_rz('t-dolna-przysrodkowa-kolana', DP, 210, 270, (.62, .5), 1); do_rz('t-dolna-boczna-kolana', DB, 330, 270, (.6, .5), 1)
S0 = przod_rz(cr[0]+.5, cr[2]+3)
for id, G, kat, pts, cz in [('t-gorna-przysrodkowa-kolana', GP, 165, [(66.5, 390.5), (70.5, 389), (75.5, 387)], 3), ('t-gorna-boczna-kolana', GB, 20, [(97, 391.5), (93.5, 390), (88, 387.5)], 3), ('t-dolna-przysrodkowa-kolana', DP, 210, [(71.5, 374), (77, 379)], 2), ('t-dolna-boczna-kolana', DB, 330, [(91.5, 374.5), (86.5, 379.5)], 2)]:
    galaz(id, G, rzep(kat), [przod_rz(x, z) for x, z in pts]+[S0], (.5, .38), cz, krok=1.5)
# gg. mięśniowe górne: z bliższego odcinka do końców zginaczy uda; boczna zespala się z łańcuchem tt. przeszywających
o_mg = dict(p=3, widok=[180, 5]); PRZ31 = np.array([c for c in R.n if c['id'] == 'tt-przeszywajace' and c['cz'] == 31][0]['os']).reshape(-1, 3)
MGp = R.dodaj('t-podkolanowa--gg-miesniowe-gorne', [na(PK, 470), (60.5, -79, 466), (56, -70.5, 458.5), (51.5, -63.5, 447), (46.5, -59, 432), (41, -57.5, 414)], r=(1., .75, .4), cz=1, **o_mg)
MGb = R.dodaj('t-podkolanowa--gg-miesniowe-gorne', [na(PK, 456), (73.5, -74.5, 454), (80, -68, 454), (86.5, -65, 457), na(PRZ31, 463)], r=(1., .8, .55), cz=2, **o_mg)
galaz('t-podkolanowa--gg-miesniowe-gorne', MGp, (52.5, -65, 450), [(48.5, -59, 456), (45, -54.5, 467), (42.5, -50, 481)], (.6, .36), 3, p=4)
galaz('t-podkolanowa--gg-miesniowe-gorne', MGb, (80, -68, 454), [(86, -61.5, 447), (92.5, -57.5, 435), (98, -56, 419), (103, -57, 404)], (.75, .38), 4, p=4)
galaz('t-podkolanowa--gg-miesniowe-gorne', MGb, (76, -72, 454), [(77, -62.5, 460), (79.5, -53.5, 470), (81.5, -47, 484)], (.6, .36), 5, p=4)
# tt. łydkowe między głowami m. brzuchatego
L1 = R.dodaj('tt-lydkowe', [na(PK, 388), (67.8, -55.5, 377), (64, -49, 362), (60, -43, 342), (56.5, -38.5, 318), (53.5, -36, 290), (51.5, -33.5, 258)], r=(1.4, 1.1, .5), cz=1, p=2, widok=[180, 0])
L2 = R.dodaj('tt-lydkowe', [na(PK, 381), (69.8, -54, 371), (69.3, -45.5, 360), (72.5, -38, 346), (80, -33, 327), (86.5, -30, 304), (90.5, -28, 280), (92.5, -26.5, 250)], r=(1.4, 1.1, .5), cz=2, p=2, widok=[180, 0])
galaz('tt-lydkowe', L1, 335, [(52, -39, 322), (45, -36.5, 302), (40.5, -35, 278), (38, -35, 252)], (.8, .4), 11)
galaz('tt-lydkowe', L1, 300, [(59, -31, 285), (61, -28, 262), (60.5, -26.5, 238)], (.7, .4), 12)
galaz('tt-lydkowe', L2, 330, [(89, -33, 316), (98.5, -34, 298), (104.5, -34, 274), (107, -33.5, 250)], (.8, .4), 21)
galaz('tt-lydkowe', L2, 296, [(82, -25.5, 282), (78, -23, 260), (76.5, -22, 236)], (.7, .4), 22)
galaz('tt-lydkowe', L2, 358, [(69, -35, 347), (67.7, -26, 330), (66.5, -20.5, 306), (66.5, -17, 278), (67.5, -15, 250)], (.65, .35), 23)

# ═════════ gałęzie t. piszczelowej przedniej
WT = R.dodaj('t-wsteczna-piszczelowa-tylna', nad([na(PPR, (91.5, -70, 303.2)), (94, -67.8, 309), (96, -67, 320), (96.8, -67.8, 333), (98.5, -66, 344), (101, -60, 353), (104, -54.5, 361), na(DB, (105, -53, 364))], KK, 1.), r=(.75, .45), p=4, widok=[165, 0])
WP = R.dodaj('t-wsteczna-piszczelowa-przednia', nad([na(PPR, 292.5), (103, -81.5, 299), (104.5, -88, 311), (103.5, -95.5, 325), (104, -102.5, 339), (104.8, -106.5, 352), (103, -108, 362), rzep(322)], KK, 1.5), r=(1.05, .6), p=3, zr='baza', widok=[45, 0])
galaz('t-wsteczna-piszczelowa-przednia', WP, 330, [(98.5, -106.5, 337), (93.5, -112.5, 344), (88.5, -115.8, 351), rzep(275)], (.6, .4), 1, KK, 1.5)
galaz('t-wsteczna-piszczelowa-przednia', WP, 338, [(108.5, -96, 348), (112, -87, 357), na(DB, (110.7, -86, 366))], (.6, .4), 2, KK, 1.5)
gm = dict(p=4)
for cz, (z, P) in enumerate([(268, [(102, -84, 264), (105.5, -92, 254), (107, -97, 240), (106.5, -99, 224)]), (252, [(103.5, -75, 248), (109.5, -71, 238), (114.5, -65, 224), (116.5, -60, 206)]), (222, [(100, -86, 216), (103, -93, 204), (103.5, -96, 188), (101.5, -96, 172)]), (204, [(101.5, -76, 199), (107, -72, 189), (110, -68.5, 174), (110, -65, 156)]), (176, [(97, -83.5, 170), (99.5, -88.5, 158), (99.5, -90, 143), (97, -89, 128)]), (146, [(96, -73, 141), (101, -70.5, 131), (104.5, -68, 117), (104, -67, 101)]), (112, [(92.7, -79.5, 106), (93.5, -83.5, 96), (92.5, -86, 84), (90.8, -87, 72)])]):
    R.dodaj('t-piszczelowa-przednia--gg-miesniowe', [na(PPR, z)]+P, r=(.8, .4), cz=cz+1, widok=[40, 0], **gm)
R.dodaj('t-piszczelowa-przednia--gg-miesniowe', [na(PPR, 238), (96.3, -75.5, 233.5), (93, -71.5, 230), (89.5, -67, 226), (87.5, -62.5, 219), (86.5, -58, 208)], r=(.65, .4), cz=8, widok=[60, 0], **gm)

# ═════════ t. strzałkowa: na m. piszczelowym tylnym → kanał między nim a zginaczem długim palucha → bocznie od ścięgna Achillesa
SZL = [na(PT, 254), (84.5, -61.2, 243), (89, -59.7, 228), (91.5, -60.6, 208), (93.2, -64.3, 186), (93.4, -65.7, 165), (91.6, -67.3, 130), (90.2, -67.5, 90), (89.6, -65.2, 60), (85.8, -59.8, 31), (81.3, -50.5, 11), st(5.6, 6.5, -4)]
SR = R.dodaj('t-strzalkowa', SZL, r=(2.4, 2.1, 1.8, 1.6, 1.2), p=1, widok=[165, 0])
OF = R.dodaj('t-odzywcza-strzalki', [na(SR, 197), (94.3, -61.3, 190), (96.3, -59.8, 182), (99.5, -59.5, 173), (101, -59.5, 160), (100.5, -59.5, 142)], r=(.65, .4), w_kosci=True, p=4, widok=[165, 0])
PRZ_ = R.dodaj('g-przeszywajaca', nad([na(SR, 54), (91.3, -68, 49), (93.2, -72, 43), (95.3, -75.6, 33), (98.2, -76.5, 21), (101.2, -74, 11), (102.3, -71, 1.5)], KSK, 1.2), r=(1.05, .55), p=3, widok=[40, 5])                     # kończy się na t. kostkowej przedniej bocznej
LA = R.dodaj('g-laczaca', nad([na(SR, 38), (82, -60.6, 32), (75, -60.6, 28), (67, -60, 26.5), na(PT, 29)], KSK, 1.1), r=(.95, .85), p=3, widok=[180, 0])
KB = R.dodaj('g-kostki-bocznej', nad([na(SR, 20), (87.5, -51.5, 13), (93.5, -50, 6), (99.5, -52.5, 0), (103.2, -58.5, -5), (103.8, -65, -6)], KSK, 1.4), r=(.8, .5), p=3, widok=[130, 0])
galaz('g-kostki-bocznej', KB, (99.5, -52.5, 0), [(100, -53.5, -10), (98, -57.5, -19)], (.5, .35), 1, KSK, 1.4)
PPT = [('t-strzalkowa--gg-pietowe', 1, SR, [(7.8, 7.5, -16), (8.8, 7, -28), (8.2, 4, -40), (5, 0, -51), (0, -3, -59)]), ('t-strzalkowa--gg-pietowe', 2, SR, [(8.5, 11.5, -13), (11.3, 18, -23), (12.3, 24, -33.5), (13.5, 32, -44)]), ('t-strzalkowa--gg-pietowe', 3, SR, [(3.5, 1.5, -12), (-1.5, -5, -23), (-6.5, -10.5, -34), (-11, -13.5, -43)])]
for id, cz, G, P in PPT: R.dodaj(id, pod_skora(nad([na(G, st(5.6, 6.5, -4))]+ST(*P), KS, 1.5), KS, 1.5), r=(.85, .4), cz=cz, p=3, widok=[140, 0])

def ost(id, cz): return np.array([c for c in R.n if c['id'] == id and c['cz'] == cz][0]['os']).reshape(-1, 3)
PIETA = st(-11, -15.5, -52); g_ = ost('t-strzalkowa--gg-pietowe', 1)
galaz('t-strzalkowa--gg-pietowe', g_, st(8, 3.5, -42), ST((3, -7.5, -46.5), (-4, -13.5, -50))+[PIETA], (.55, .4), 4, KS, 1.4)
# ═════════ gałęzie t. piszczelowej tylnej
R.dodaj('g-okalajaca-strzalke', nad([na(PT, 297), (91.5, -57, 298), (97, -52.5, 301), (104, -51.3, 306), (110.5, -54, 312), (113.8, -60, 320), (114.8, -67, 331), (113.5, -72, 347), na(DB, (112, -72, 367))], KK, 1.5), r=(.9, .45), p=3, widok=[150, 0])
OTI = R.dodaj('t-odzywcza-piszczeli', [na(PT, 268), (79.5, -66.5, 262), (77.3, -72.5, 254.5), (78, -77.5, 246.5), (80, -82.5, 237), (81, -87, 223), (81, -89.5, 205)], r=(.85, .45), w_kosci=True, p=4, widok=[180, 0])
KP = R.dodaj('g-kostki-przysrodkowej', nad([na(PT, 14), (53.5, -63, 9.5), (49, -68, 6), (44.8, -74, 3), (42.8, -82, 1), (43.5, -88.5, .5)], KSK, 1.2), r=(.75, .5), p=3, widok=[-110, 0])
galaz('g-kostki-przysrodkowej', KP, (44.8, -74, 3), [(43.6, -75.5, -5), (45, -80, -11.5)], (.5, .35), 1, KSK, 1.3)
kon = st(-30, 17.8, -22.5)
for cz, P in enumerate([[(-30, 14.5, -31), (-29.5, 9.5, -41), (-28.8, 4, -50), (-25, -2, -58)], [(-31, 18, -33), (-29.5, 17, -45), (-28.5, 14, -56)], [(-27.5, 9.5, -24), (-26, 2.5, -29), (-22, -5.5, -35), (-16, -11.5, -41), (-11, -13.5, -43)]]):
    R.dodaj('t-piszczelowa-tylna--gg-pietowe', pod_skora(nad([na(PT, kon)]+ST(*P), KS, 1.5), KS, 1.5), r=(.8, .4), cz=cz+1, p=3, widok=[-130, -5])
galaz('t-piszczelowa-tylna--gg-pietowe', ost('t-piszczelowa-tylna--gg-pietowe', 1), st(-29.5, 8, -44), ST((-27.5, -3, -47.5), (-20.5, -11.5, -51))+[PIETA], (.55, .4), 4, KS, 1.4)
for cz, (z, P) in enumerate([(284, [(83.5, -54, 277), (83, -48, 264), (82.5, -44.5, 246)]), (236, [(71, -60.5, 229), (66, -55, 216), (62, -51.5, 198)]), (218, [(80, -68, 212), (85, -69, 201), (87.5, -69.5, 186)]), (192, [(71, -71.5, 186), (69.5, -76, 176), (69, -77.5, 162)]), (182, [(76.5, -59.5, 175), (79.5, -54, 163), (81, -50, 148)]), (138, [(67, -58, 131), (62, -55.5, 119), (58, -52.5, 104)]), (116, [(76, -60, 110), (82, -59.5, 100), (85, -59.5, 88)])]):
    R.dodaj('t-piszczelowa-tylna--gg-miesniowe', [na(PT, z)]+P, r=(.8, .4), cz=cz+1, widok=[185, 0], **gm)

# ═════════ okolica kostek z przodu
KPB = R.dodaj('t-kostkowa-przednia-boczna', nad([na(PPR, 25), (94.5, -84.5, 21), (98, -80.5, 14.5), (100.8, -75.5, 7), (102.5, -70, 0), (103.8, -65, -6)], KSK, 1.4), r=(1., .55), p=3, widok=[50, 10])
galaz('t-kostkowa-przednia-boczna', KPB, (101, -75.5, 7), [st(12, 47, -8), st(12, 49, -18), st(12.5, 53, -25)], (.55, .35), 1, KSK, 1.3)
KPP = R.dodaj('t-kostkowa-przednia-przysrodkowa', nad([na(PPR, 14), (80.5, -97, 9.5), (71, -97, 6.5), (61, -96.5, 4), (52, -94, 2.5), (46.5, -91, 1.5), (43.5, -88.5, .5)], KSK, 1.4), r=(.9, .5), p=3, widok=[-20, 15])

# ═════════ grzbiet stopy
def gora(w, l, o=1.4):
    """punkt tuż nad kośćmi stopy (rzut z góry); w szczelinie – wysokość sąsiadów"""
    for dw, dl in [(0, 0)]+[(i*j, k) for i in (1.5, 3, 4.5) for j in (-1, 1) for k in (0, -3, 3)]:
        h = KS.promien(st(w+dw, l+dl, 60), (0, 0, -1))
        if len(h): return st(w, l, float(h[0][2])+o)
    raise ValueError((w, l))
GO = lambda P, o=1.4: [gora(w, l, o) for w, l in P]
koniec5 = gora(24.3, 79)
BS = R.dodaj('t-boczna-stepu', nad([na(GS, st(-6.5, 64, .8)), st(-2.5, 66.5, -6)]+GO([(2.5, 68.5), (8, 70), (13.5, 72), (19, 75)])+[koniec5], KS, 1.4, 1.5), r=(1.2, 1., .7), p=3, zr='baza', widok=[40, 40])
galaz('t-boczna-stepu', BS, gora(8, 70), GO([(9.5, 77), (12, 84), (13.5, 89.5)]), (.55, .4), 1, KS, 1.3, 1.5)
galaz('t-boczna-stepu', BS, gora(13.5, 72), [st(18, 68, -33), st(19, 62.5, -39.5), st(18, 56, -44)], (.55, .4), 2, KS, 1.3, 1.5)
LU = R.dodaj('t-lukowata', nad([na(GS, st(-12.6, 91.5, -14.3)), st(-9.5, 95.5, -17)]+GO([(-5, 98), (.5, 98.6), (6, 96.5), (11, 93), (16, 88.5), (20.5, 84)], 1.3)+[koniec5], KS, 1.3, 1.5), r=(1.25, 1.1, .75), p=3, zr='baza', widok=[25, 55])
galaz('t-lukowata', LU, gora(.5, 98.6), GO([(1, 91.5), (2, 84.5), (3.5, 77), (3.5, 69.3)]), (.5, .4), 1, KS, 1.3, 1.5)
for cz, (l0, P) in enumerate([(68, [(-16, 67.5), (-22, 66), (-28, 64.5)]), (78, [(-18, 78), (-24.5, 77.5), (-29.5, 76)]), (88, [(-18.5, 89), (-24.5, 89.5), (-29, 89)])]):
    s = GS[np.argmin(abs((GS-C0)@L_-l0))]; G = R.dodaj('tt-przysrodkowe-stepu', nad([s]+GO(P, 1.3)+[st(P[-1][0]-3.8, P[-1][1]-1, (-20, -25, -32)[cz])], KS, 1.3, 1.5), r=(.75, .4), cz=cz+1, p=3, widok=[-30, 35])
R.dodaj('g-zatoki-stepu', [na(GS, st(-5.8, 62.5, 2.5)), st(-2.2, 60, -5), st(-1.6, 56, -13.5), st(-4, 50.5, -21), st(-9, 44, -25.3), st(-14, 38.5, -22.7), st(-18, 33, -21.3), st(-22, 28.5, -22.8), st(-26.3, 24, -24.3), na(PT, st(-30, 18.5, -24))], r=(.8, .5), w_kosci=True, p=4, widok=[70, 10])
# przestrzenie międzykostne: środek szczeliny między kośćmi śródstopia
def sr(n, l):
    """środek n-tej przestrzeni międzykostnej na odległości l: (w, z grzbiet, z podeszwa)"""
    A = []
    for k in (n, n+1):
        u = (MT[k].v-C0); q = u[abs(u@L_-l) < 3.5]; w = q@W_; A.append((w.min(), w.max(), q[:, 2].max(), q[:, 2].min()))
    return (A[0][1]+A[1][0])/2, (A[0][2]+A[1][2])/2, (A[0][3]+A[1][3])/2
def rozw(i, dl): a = PP[i].p(.03, 1, dl); b = PP[i+1].p(.03, -1, dl); return (a+b)/2-L_*5
RG, RP = [rozw(i, -.55) for i in range(4)], [rozw(i, .75) for i in range(4)]
GM = {}
for n, lk in [(1, 97), (2, 94), (3, 88)]:
    w0 = sr(n, lk+9)[0]; s = LU[np.argmin(abs((LU-C0)@W_-w0))]; P = [s]
    for l in ((107, 117, 128, 138) if n < 3 else (97, 106, 115, 124)): w, g, d = sr(n, l); P.append(st(w, l, g-(1.8 if l < 110 else 2.6)))
    GM[n] = R.dodaj('tt-grzbietowe-srodstopia', miekko(nad(P+[RG[n]], KS, 1., 1.5)), r=(.85, .65), cz=n+1, p=3, widok=[25, 55])
rG = (.6, .5, .35)
def grzb(i, bok): k = PP[i]; m = PS[i] or PD[i]; return k.bok(bok, -.65, 1.2)+[m.p(.12, bok*.85, -.85, 1.1), m.p(.4, bok*.55, -1., 1.1)]
cz = 1
galaz_g = dict(p=4, widok=[20, 55])
R.dodaj('tt-grzbietowe-palcow-stopy', pod_skora(krzywa([na(G1, st(-12.4, 121, -36)), st(-15.5, 126, -39.5), st(-21, 130.5, -40.3), st(-27.5, 135, -42.8), st(-33, 141, -49.5)]+PP[0].bok(-1, -.5, 1.3)+[PD[0].p(.2, -.9, -.6, 1.2)], 1.5), KG, 1.3), r=rG, cz=1, od='t-grzbietowa-i-srodstopia', **galaz_g)
for i, bok in ((0, 1), (1, -1)):
    cz += 1; R.dodaj('tt-grzbietowe-palcow-stopy', pod_skora(krzywa([G1[-1], (G1[-1]+RG[0])/2, RG[0]]+grzb(i, bok), 1.5), KG, 1.3), r=rG, cz=cz, od='t-grzbietowa-i-srodstopia', **galaz_g)
for n in (1, 2, 3):
    for i, bok in ((n, 1), (n+1, -1)): cz += 1; R.dodaj('tt-grzbietowe-palcow-stopy', pod_skora(krzywa([RG[n]]+grzb(i, bok), 1.5), KG, 1.3), r=rG, cz=cz, od='tt-grzbietowe-srodstopia', **galaz_g)
R.dodaj('tt-grzbietowe-palcow-stopy', pod_skora(krzywa([na(BS, koniec5)]+[MT[4].p(t, 1, -.45, 1.5) for t in (.35, .6, .85)]+grzb(4, 1), 1.5), KG, 1.3), r=(.5, .35), cz=10, od='t-boczna-stepu', **galaz_g)

# ═════════ podeszwa
PM = R.dodaj('t-podeszwowa-przysrodkowa', [PT[-1]]+ST((-28.6, 25, -32), (-26.5, 33.5, -38.5), (-24.5, 45, -42.8), (-23.6, 56, -44.3), (-23.4, 64, -45)), r=(1.75, 1.4, 1.3, 1.25), p=2, zr='baza', widok=[-150, -55])
SP = R.dodaj('t-podeszwowa-przysrodkowa--g-powierzchowna', pod_skora(nad([PM[-1]]+ST((-26.5, 69, -41.8), (-31.5, 75.5, -41.2), (-35, 84, -43.3), (-36, 96, -46), (-36.8, 108, -49.5), (-37.5, 120, -54), (-38, 132, -58.5), (-37.2, 142, -62), (-36, 150, -64.5)), KS, 1.5), KS, 1.6), r=(.85, .45), p=3, zr='baza', widok=[-110, -25])
PG = R.dodaj('t-podeszwowa-przysrodkowa--g-gleboka', [PM[-1]]+ST((-20.5, 72, -47.6), (-19, 82, -50), (-18.8, 94, -53.2), (-19.8, 106, -57), (-21, 118, -62), (-22.5, 128, -67)), r=(1.1, .95), p=3, widok=[180, -75])
# gg. tylne łuku: w kierunku bliższym, po podeszwowej stronie kości klinowatych i sześciennej
for cz, (w0, P, B_) in enumerate([(8.5, [(8.2, 88.5, -51.5), (7, 80.5, -53), (4.5, 72.5, -52.5), (2.5, 64, -50)], [(11.5, 78, -54), (14, 71, -52)]), (1.5, [(.6, 94.5, -45.8), (-2, 86, -45.5), (-3.8, 77.5, -43.5), (-4.8, 69, -40)], [(2.5, 79.5, -46.5), (4, 73, -47)]), (-7, [(-8.6, 94, -43), (-11.2, 86, -45), (-14.5, 78, -45), (-18, 70, -43)], [(-9, 79, -42), (-9.5, 72, -39)])], 1):
    G = R.dodaj('luk-podeszwowy--gg-tylne', nad([LP[np.argmin(abs((LP-C0)@W_-w0))]]+ST(*P), KS, 1.1, 1.5), r=(.65, .38), cz=cz, p=4, widok=[185, -80])
    galaz('luk-podeszwowy--gg-tylne', G, st(*P[1]), ST(*B_), (.45, .35), 10+cz, KS, 1.1, 1.5, p=4)
lad = dict(widok=[185, -80])
MP = {}
for n, (l0, P) in enumerate([(None, [(-11.3, 108, -42.5), (-12, 118, -47.6), (-12.8, 129, -56), (-13.4, 137.5, -61.8)]), (2.3, [(3, 109, -45), (4, 118, -48), (3.8, 129, -54.7), (2.9, 138, -61)]), (8.5, [(12, 105, -52), (14, 115, -54.6), (14.6, 125, -57.5), (15, 133, -62.6)]), (13.2, [(18, 98, -56.8), (20.8, 108, -59), (23.6, 117, -60.8), (26, 124, -62.8)])]):
    s = LP[-1] if l0 is None else LP[np.argmin(abs((LP-C0)@W_-l0))]; MP[n] = R.dodaj('tt-podeszwowe-srodstopia', miekko(nad([s]+ST(*P)+[RP[n]], KS, 1.1, 1.5)), r=(.95, .8), cz=n+1, p=3, zr='baza', **lad)
galaz('t-podeszwowa-przysrodkowa--g-gleboka', PG, st(-22.5, 128, -67), [st(-19.5, 132.5, -70), st(-16.5, 136.5, -69.3), na(MP[0], st(-13.4, 139, -63))], (.75, .65), 1, KG, 1.)
def pods(i, bok):
    """bok palca od strony podeszwowej aż na środek opuszki (obie tętnice palca zespalają się tam)"""
    k, m, d = PP[i], PS[i], PD[i]; P = k.bok(bok, .55, 1.4)+([m.p(.5, bok, .5, 1.9)] if m is not None else [])
    return P+[d.p(.15, bok, .5, 1.3), d.p(.55, bok*.95, .6, 2.), d.p(.88, bok*.75, .75, 1.6), d.p(1., bok*.35, .85, 1.3)+d.a*1.3, d.p(1., 0, .85, 1.3)+d.a*1.8]
rP = (.75, .62, .4); cz = 0
for n in range(4):
    for i, bok in ((n, 1), (n+1, -1)): cz += 1; R.dodaj('tt-podeszwowe-palcow', pod_skora(krzywa([RP[n]]+pods(i, bok), 1.5), KG, 1.3), r=rP, cz=cz, p=4, **lad)
R.dodaj('tt-podeszwowe-palcow', pod_skora(krzywa([PG[-1]]+ST((-26.5, 133, -69.2), (-32, 138.5, -68.7))+[PP[0].p(.05, -1, .75, 1.8)]+pods(0, -1), 1.5), KG, 1.3), r=rP, cz=9, p=4, od='t-podeszwowa-przysrodkowa--g-gleboka', **lad)
R.dodaj('tt-podeszwowe-palcow', pod_skora(krzywa([PB[-1]]+ST((21.5, 88, -60), (28, 98, -65), (34, 110, -68.5), (39.5, 123, -69.5))+pods(4, 1), 1.5), KG, 1.3), r=rP, cz=10, p=4, od='t-podeszwowa-boczna', **lad)
# gg. przeszywające: tylne II–IV (bliższe części przestrzeni) i przednie I–IV (dalsze)
cz = 0
for n in (1, 2, 3):
    l = (107, 105, 99)[n-1]; a = MP[n][np.argmin(abs((MP[n]-C0)@L_-l))]; b = GM[n][np.argmin(abs((GM[n]-C0)@L_-l-1))]; w = sr(n, l)[0]; m = (a+b)/2; m = m+W_*(w-(m-C0)@W_); cz += 1
    R.dodaj('luk-podeszwowy--gg-przeszywajace', [a, a*.6+m*.4, m, b*.6+m*.4, b], r=(.65, .5), cz=cz, p=4, od='tt-podeszwowe-srodstopia', widok=[70, 5])
for n in (0, 1, 2, 3):
    l = (136, 137, 131, 122)[n]; G = G1 if n == 0 else GM[n]; a = MP[n][np.argmin(abs((MP[n]-C0)@L_-l))]; b = G[np.argmin(abs((G-C0)@L_-l-1))]; m = (a+b)/2; cz += 1
    R.dodaj('luk-podeszwowy--gg-przeszywajace', [a, m+L_*1.2, b], r=(.5, .4), cz=cz, p=4, od='tt-podeszwowe-srodstopia', widok=[70, 5])
for c in [c for c in R.n if c['id'].endswith('--gg-miesniowe') and (c['id'], c['cz']) != ('t-piszczelowa-przednia--gg-miesniowe', 8)]:
    P = np.array(c['os']).reshape(-1, 3); j = int(len(P)*.42); k = P[-1]-P[j]; b = np.cross(k, [P[0][0]-85, P[0][1]+75, 0]); b /= max(np.linalg.norm(b), 1e-6); b = b*(1 if c['cz'] % 2 else -1); n = np.linalg.norm(k); c_ = c['id'], P, P[j], list(pod_skora([P[j]+k*.35+b*n*.14, P[j]+k*.7+b*n*.22, P[j]+k*.92+b*n*.25], KK, 1.8))
    galaz(*c_, (.5, .35), 20+c['cz'], p=4)
from k3_odsun import kikuty; kikuty(R)
R.zapisz()
