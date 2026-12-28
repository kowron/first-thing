"""Jama bębenkowa z wejściem do jamy sutkowej, jamą sutkową i ujściem trąbki: pole odległości wnętrza (ujemne = powietrze).

Ściana przyśrodkowa nie jest rysowana z ręki: to miejsce, w którym kończy się powietrze, a zaczyna kostna otoczka prawdziwego ślimaka, kanału nerwu twarzowego i kanału półkolistego bocznego.
Dlatego wzgórek leży tam, gdzie zakręt podstawny, a wyniosłości – tam, gdzie kanały. Położenie i proporcje według Bochenka, t. V, s. 407–413 i rycin 176–180.
"""
import numpy as np
from pole import smin, smax
N = np.array([-.62, .58, -.53]); N /= np.linalg.norm(N); U = np.array([.78, .39, -.49]); U -= N * (U @ N); U /= np.linalg.norm(U); W = np.cross(N, U); W = W if W[1] > 0 else -W       # błona bębenkowa: normalna ku jamie, w przód, w górę
def P(u, w, a): return U * u + W * w + N * a                                                      # punkt przy błonie: do przodu, w górę, w głąb
# punkty orientacyjne (mm, układ ucha), odczytane z siatek
OKR = np.array([-4.8, 1.29, -3.66]); OKR_N = np.array([-.68, -.66, .32])                           # okienko ślimaka i kierunek, w którym patrzy
STO = np.array([-4.02, 4.11, -2.68]); GLO = np.array([-1.95, 2.2, -.68]); STO_N = np.array([-.46, .537, -.707]); STO_D = np.array([.82, -.04, -.56])      # podstawa strzemiączka: środek, normalna ku przedsionkowi, długa oś w przód; głowa
KROT = np.array([-3.3, 3.99, 4.37])                                                                # koniec odnogi krótkiej kowadełka
PIR = [(-6.3, 1.0, 1.0), (-5.3, 1.35, .45), (-4.35, 1.62, .0)]                                      # wyniosłość piramidowa: od nerwu twarzowego ku szyjce strzemiączka
SLI = np.array([-1.35, 3.55, -2.75])                                                               # wyrostek ślimakowaty
TRAB = [(2.6, .4, -4.2), (5., -.6, -5.2), (7.6, -1.9, -6.1), (10.2, -3.3, -7.0)]                     # oś kostnej części trąbki
NAP = [(-1.0, 3.35, -3.05), (1.6, 2.7, -4.35), (4.4, 1.75, -5.6), (7.4, .45, -6.7), (10.4, -1.1, -7.8)]  # oś półkanału mięśnia napinacza
STRUNA = [(-6.9, -1.2, 3.3), (-5.2, -.4, 3.5), (-3.9, .35, 3.35)]                                    # kanalik struny od nerwu twarzowego do jamy
KSB = [(2.7, -4.2, -6.6), (4.0, -3.0, -6.65)]                                                               # kanaliki szyjno-bębenkowe: ściana przednia, u dołu, tuż przed kanałem tętnicy
JSUT = np.array([-9.6, 7.0, 6.9])                                                                   # środek jamy sutkowej
def zbuduj(K, F, kontrola=False):
    a = K.X * N[0] + K.Y * N[1] + K.Z * N[2]; u = K.X * U[0] + K.Y * U[1] + K.Z * U[2]; w = K.X * W[0] + K.Y * W[1] + K.Z * W[2]
    # 1. powietrze: część środkowa z zachyłkiem podbębenkowym, zachyłek nadbębenkowy, wejście, jama sutkowa, trąbka
    sr = K.elipsoida((-1.5, -.6, -2.2), (5.2, 5.9, 6.6)); dol = K.elipsoida((-.8, -3.9, -4.7), (4.6, 2.6, 3.1)); pow_ = smin(sr, dol, 1.2)
    nad = smin(K.elipsoida((-.6, 6.2, 1.6), (3.3, 2.75, 3.4)), K.elipsoida((-1.6, 5.8, 2.6), (3.2, 2.5, 3.0)), .8); pow_ = smin(pow_, nad, 1.0)
    pow_ = smin(pow_, K.rura([(-2.6, 6.2, 3.6), (-5.4, 6.15, 5.2), (-8.2, 6.5, 6.4)], [2.3, 2.25, 2.7]), .8); ant = K.elipsoida(JSUT, (4.1, 3.3, 3.3)); pow_ = smin(pow_, ant, .8)
    tr = K.rura(TRAB, [2.2, 1.85, 1.45, 1.0]); pow_ = smin(pow_, tr, 1.6); pow_ = smin(pow_, K.rura([(1.4, -4.7, -5.8), (3.9, -3.1, -5.35), (6.0, -1.5, -5.5)], [1.5, 1.5, 1.5]), .8)          # łagodne podejście z dna do ujścia trąbki
    # 2. granica boczna: płaszczyzna błony; nad nią łuska (ściana boczna zachyłka nadbębenkowego), pod nią kość bębenkowa
    nad_bl = np.clip((w - 4.6) / 1.2, 0, 1); pod_bl = np.clip((-w - 4.6) / 1.0, 0, 1); przod = np.clip((u - 3.6) / 1.4, 0, 1); tyl = np.clip((-u - 4.0) / 1., 0, 1)
    pow_ = smax(pow_, -a - 1.5 * nad_bl - 1.7 * pod_bl - 1.2 * tyl * nad_bl - 12 * przod - 6 * np.clip((K.X - 1.6) / 1.2, 0, 1) * np.clip((-1.2 - K.Y) / 1.0, 0, 1), .35); pow_ = smax(pow_, -6.25 - K.Y, .5)        # dno prawie płaskie: po nim się chodzi
    # 3. kość z przyśrodkowej: otoczki prawdziwych narządów
    wsl = np.minimum(F['Scala_Tympani'], F['Scala_Vestibuli']); koscs = K.gladko(wsl, .30) - .62; VII = K.gladko(F['Facial_Nerve'], .25) - .38
    kosc = smin(koscs, VII, .35); szyjna = K.gladko(F['Carotis'], .3) - .75; kosc = smin(kosc, szyjna, .5)
    glab = 5.9 - 1.5 * np.clip((u + .5) / 3, 0, 1); kosc = smin(kosc, np.where(u > 4, glab + 3 * (u - 4), glab) - a, .9)                                                                # dalej niż ok. 6 mm od błony nie ma już jamy (poza dołkami niżej)
    # wyniosłości i listwy
    pir = K.rura(PIR, [1.15, .82, .38]); kosc = smin(kosc, pir, .35)
    kosc = smin(kosc, K.rura([(-3.2, 1.0, -3.3), (-4.6, .2, -2.3), (-5.8, -.6, -1.2)], [.55, .42, .5]), .4)                       # podpora wzgórka: od wzgórka do tyłu i w dół
    kosc = smin(kosc, K.rura([(-3.3, 2.0, -3.1), (-4.5, 1.75, -1.7), (-5.2, 1.5, -.2)], [.5, .3, .5]), .3)                        # mostek wzgórka: od wzgórka ku wyniosłości piramidowej
    kosc = smin(kosc, K.kula((-4.7, -4.1, .4), 1.0), .8)                                                                       # wyniosłość rylcowata, w kącie między dnem a ścianą tylną
    # półkanał napinacza: kostna rynna nad trąbką, zakończona wyrostkiem ślimakowatym
    rynna = K.rura(NAP, [.95, 1.2, 1.25, 1.25, 1.25]); kosc = smin(kosc, rynna, .4); nadr = np.array(NAP) + (0, 1.5, -1.3); kosc = smin(kosc, K.rura(nadr, [.9, 1.7, 2.0, 2.0, 2.0]), .5); kosc = smin(kosc, K.rura([NAP[0], SLI, SLI + np.array([.32, -.02, .55])], [.75, .55, .42]), .25)
    J = smax(pow_, -kosc, .22)
    # 4. dołki i otwory wydrążone w kości
    J = smin(J, K.elipsoida(STO * .68 + GLO * .32, (1.15, 1.75, 1.25), os=osie_strz()), .35)                                       # dołek okienka przedsionka
    nisza = K.rura([OKR + OKR_N * .15, OKR + OKR_N * 1.0, OKR + OKR_N * 2.3 + np.array([.2, 0, .3])], [.98, 1.05, 1.5]); J = smin(J, nisza, .25)      # dołek okienka ślimaka
    J = smin(J, K.elipsoida((-5.35, .75, -1.35), (.95, .85, 1.05)), .4)                                                          # zatoka bębenkowa
    J = smin(J, K.elipsoida((-5.0, .9, 2.55), (1.15, 1.3, .8)), .4)                                                              # zatoka tylna, bocznie od wyniosłości piramidowej
    J = smin(J, K.elipsoida(KROT + np.array([-.35, -.25, .05]), (1.0, .75, .85)), .3)                                             # dół kowadełka
    kan = K.rura(NAP, [.42, .72, .8, .8, .8]); J = smin(J, smax(kan, K.X - 9.5, .1), .08)                                          # wnętrze półkanału
    J = smin(J, K.rura(STRUNA, [.22, .22, .3]), .1)                                                                              # otwór struny
    J = smin(J, K.rura([(2.2, 3.2, -.9), (3.4, 3.5, -1.3), (4.6, 3.6, -1.9)], [.45, .3, .25]), .15)                                 # szczelina skalisto-bębenkowa
    for q in KSB: J = smin(J, K.rura([q, np.array(q) + (1.1, .1, -1.5)], [.24, .2]), .1)             # kanaliki szyjno-bębenkowe
    J = smin(J, K.rura([(-1.9, -6.0, -5.2), (-2.3, -7.4, -5.4)], [.26, .22]), .1)                                                  # kanalik bębenkowy w dnie
    # wnętrze kości: nic nie wchodzi w błędnik, kanał nerwu ani tętnicę (choć ścianka bywa cienka jak papier)
    J = smax(J, -(K.gladko(wsl, .15) - .16), .08); J = smax(J, -(K.gladko(F['Facial_Nerve'], .2) - .16), .08)
    return J, dict(a=a, u=u, w=w, kosc=kosc, wsl=wsl, VII=VII)
def osie_strz():
    """osie okienka przedsionka: krótka, długa (w przód), w głąb"""
    z = STO_N / np.linalg.norm(STO_N); y = STO_D - z * (STO_D @ z); y /= np.linalg.norm(y); return np.array([np.cross(y, z), y, z])
