#!/usr/bin/env python3
"""Szukanie punktów na ciele – parę sekund na polecenie.

  python3 narzedzia/punkt.py szukaj lopat                  # bryły, których nazwa zawiera „lopat”: identyfikator, nazwa, zakres x y z
  python3 narzedzia/punkt.py lista [fragment]              # gotowe punkty orientacyjne (kolce, guzki, otwory) do pkt('nazwa')
  python3 narzedzia/punkt.py najblizej 141,-95,1298        # co leży w tym miejscu: bryły, naczynia i nerwy z odległościami (− = punkt jest w środku bryły)
  python3 narzedzia/punkt.py profil dwuglowy-ramienia-dluga # przebieg bryły: środek i półgrubości na dziesięciu poziomach wzdłuż jej długości
  python3 narzedzia/punkt.py naczynie t-ramienna           # oś naczynia: ułamek długości, punkt, promień
  python3 narzedzia/punkt.py nerw nerw-posrodkowy          # oś gotowego nerwu: ułamek długości, punkt, promień
  python3 narzedzia/punkt.py szczelina ledzwiowy-wiekszy biodrowy 80,-100,880   # punkt między dwiema bryłami, najbliższy podanemu
  python3 narzedzia/punkt.py zbuduj                        # przelicza dane/nerwy/punkty.json z reguł na końcu tego pliku
Współrzędne w mm: x+ = lewa strona ciała, y− = przód, z = góra. Punkty orientacyjne są po lewej stronie.
--okolica oczodol: uwzględnia Twoje, jeszcze niescalone nerwy tej okolicy."""
import json, re, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cialo as C
from cialo import bryla, siatka, spis, dlugosci, na_osi, ATLAS

PLIK = ATLAS/'dane/nerwy/punkty.json'; OKOLICA = None
if '--okolica' in sys.argv: i = sys.argv.index('--okolica'); OKOLICA = sys.argv[i+1].removeprefix('o-').replace('-', '_'); del sys.argv[i:i+2]
f3 = lambda p: '('+', '.join(f'{v:.1f}' for v in p)+')'


def wszystkie_nerwy():
    from nerwy import katalog_autora, pliki_gotowe
    for n, f in pliki_gotowe(katalog_autora(OKOLICA) if OKOLICA else None).items():
        for q in json.loads(f.read_text())['struktury']: yield n, q


def najblizej(p, ile=9, zasieg=25.):
    p = np.array(p, float); W = []
    for (i, s), (pk, o) in spis().items():
        if s == 'P' and p[0] > 0 or s == 'L' and p[0] < 0: continue
        v = C._jedna(i, s)[0]; a, b = v.min(0), v.max(0)
        if (np.maximum(a-p, 0)+np.maximum(p-b, 0)).max() > zasieg: continue
        q, d, n = bryla(i, s if s != 'S' else 'L').najblizej([p])
        if abs(d[0]) < zasieg: W.append((d[0], o['g'], i, o['n'], q[0]))
    W.sort(key=lambda w: w[0]); print('bryły:')
    for d, g, i, n, q in W[:ile]: print(f'  {d:6.1f} mm  {i:34} {n:44} powierzchnia {f3(q)}')
    V = []
    for i, L in C._naczynia().items():
        for c in L:
            P = c['P'] if c['s'] != 'L' or p[0] > 0 or not c['lustro'] else c['P']*[-1, 1, 1]; D = np.linalg.norm(P-p, axis=1); j = int(D.argmin()); V.append((D[j]-c['r'][min(j, len(c['r'])-1)], i, c['cz'], dlugosci(P)[j]/dlugosci(P)[-1], P[j]))
    V.sort(key=lambda v: v[0]); print('naczynia (odległość od brzegu):')
    for d, i, cz, u, q in V[:5]: print(f"  {d:6.1f} mm  {i:34} u={u:.2f}{f' cz={cz}' if cz else ''}  {f3(q)}")
    N = []
    for ok, q in wszystkie_nerwy():
        for k, c in enumerate(q['krzywe']):
            P = np.array(c['os']); D = np.linalg.norm(P-p, axis=1); j = int(D.argmin()); u = dlugosci(P)[j]/dlugosci(P)[-1]; N.append((D[j]-np.interp(u, np.linspace(0, 1, len(c['r'])), c['r']), q['id'], q.get('cz'), k, u, ok))
    N.sort(key=lambda v: v[0]); print('nerwy (odległość od brzegu):')
    for d, i, cz, k, u, ok in N[:6]: print(f"  {d:6.1f} mm  {i}{f'#{cz}' if cz is not None else ''}{f' (odnoga {k})' if k else ''}  u={u:.2f}  [{ok}.py]")


def profil(id):
    v, t = siatka(id); c = v.mean(0); w, E = np.linalg.eigh(np.cov((v-c).T)); os_ = E[:, 2]; os_ = os_ if os_[2] >= 0 else -os_; s = (v-c)@os_; print(f'{id}: długość {np.ptp(s):.0f} mm, oś {f3(os_)}, x {v[:, 0].min():.0f}…{v[:, 0].max():.0f}, y {v[:, 1].min():.0f}…{v[:, 1].max():.0f}, z {v[:, 2].min():.0f}…{v[:, 2].max():.0f}')
    for u in np.linspace(.03, .97, 10):
        q = s.min()+u*np.ptp(s); m = np.abs(s-q) < max(1.5, np.ptp(s)*.02)
        if m.sum() < 3: continue
        g = v[m]; k = g.mean(0); print(f'  {u:4.0%}  środek {f3(k)}  x {g[:, 0].min():.0f}…{g[:, 0].max():.0f}  y {g[:, 1].min():.0f}…{g[:, 1].max():.0f}  z {g[:, 2].min():.0f}…{g[:, 2].max():.0f}')
    for n, k in (('najbardziej z przodu', (0, -1, 0)), ('z tyłu', (0, 1, 0)), ('z boku', (1, 0, 0)), ('przyśrodkowo', (-1, 0, 0)), ('u góry', (0, 0, 1)), ('u dołu', (0, 0, -1))): print(f'  {n:21} {f3(v[(v@np.array(k)).argmax()])}')


def os_(P, r, n=11):
    for u in np.linspace(0, 1, n): print(f'  u={u:.2f}  {f3(na_osi(P, u))}  r={np.interp(u, np.linspace(0, 1, len(r)), r):.2f}')


# ——— reguły punktów orientacyjnych ———
def skraj(id, k, x=None, y=None, z=None, ile=6):
    """najdalszy punkt bryły w kierunku k (średnia kilku wierzchołków), opcjonalnie w oknie x/y/z"""
    v, _ = siatka(id); m = np.ones(len(v), bool)
    for o, w in enumerate((x, y, z)):
        if w: m &= (v[:, o] >= w[0]) & (v[:, o] <= w[1])
    g = v[m]; s = g@np.array(k, float); return g[np.argsort(-s)[:ile]].mean(0)
def z_nerwu(id, u=None, cz=None, **w):
    from nerwy import Okolica
    O = Okolica('_', '_'); P, _ = O.krzywa_(id, cz); return na_osi(P, u if u is not None else O.u(id, cz, **w))
def reguly():
    P, T, B, S, G, D = (0, -1, 0), (0, 1, 0), (1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1); W = {}
    def d(n, opis, f, pewny=True): W[n] = (opis, f, pewny)
    # kończyna górna
    d('wyrostek-barkowy', 'szczyt wyrostka barkowego łopatki', lambda: skraj('lopatka', B, z=(1318, 1400))); d('wyrostek-kruczy', 'koniec wyrostka kruczego', lambda: skraj('lopatka', P)); d('kat-dolny-lopatki', 'kąt dolny łopatki', lambda: skraj('lopatka', D)); d('kat-gorny-lopatki', 'kąt górny łopatki', lambda: skraj('lopatka', (-.6, 0, .8)))
    d('wciecie-lopatki', 'wcięcie łopatki (n. nadłopatkowy)', lambda: np.array([111, -57.5, 1322.8])); d('guzek-wiekszy-kosci-ramiennej', 'guzek większy', lambda: skraj('kosc-ramienna', B, z=(1290, 1340))); d('guzek-mniejszy-kosci-ramiennej', 'guzek mniejszy', lambda: skraj('kosc-ramienna', P, z=(1290, 1330)))
    d('nadklykiec-przysrodkowy-kosci-ramiennej', 'nadkłykieć przyśrodkowy kości ramiennej', lambda: skraj('kosc-ramienna', S, z=(1010, 1080))); d('nadklykiec-boczny-kosci-ramiennej', 'nadkłykieć boczny kości ramiennej', lambda: skraj('kosc-ramienna', B, z=(1010, 1080))); d('wyrostek-lokciowy', 'szczyt wyrostka łokciowego', lambda: skraj('kosc-lokciowa', T, z=(1000, 1080)))
    d('bruzda-nerwu-lokciowego', 'bruzda n. łokciowego (za nadkłykciem przyśrodkowym)', lambda: z_nerwu('nerw-lokciowy', z=1036)); d('bruzda-nerwu-promieniowego', 'bruzda n. promieniowego, środek trzonu', lambda: z_nerwu('nerw-promieniowy', z=1160))
    d('glowa-kosci-promieniowej', 'głowa kości promieniowej (środek)', lambda: C.siatka('kosc-promieniowa')[0][C.siatka('kosc-promieniowa')[0][:, 2] > C.siatka('kosc-promieniowa')[0][:, 2].max()-10].mean(0)); d('wyrostek-rylcowaty-promieniowy', 'wyrostek rylcowaty kości promieniowej', lambda: skraj('kosc-promieniowa', D)); d('wyrostek-rylcowaty-lokciowy', 'wyrostek rylcowaty kości łokciowej', lambda: skraj('kosc-lokciowa', D))
    d('kosc-grochowata', 'kość grochowata', lambda: C.siatka('kosc-grochowata')[0].mean(0)); d('kanal-nadgarstka', 'środek kanału nadgarstka (n. pośrodkowy)', lambda: z_nerwu('nerw-posrodkowy', .985))
    for i, n in enumerate(('II', 'III', 'IV', 'V'), 2): d(f'glowa-srodrecza-{i}', f'głowa kości śródręcza {n}', lambda i=i: skraj(f'kosc-srodrecza-{i}', D))
    # miednica i kończyna dolna
    d('kolec-biodrowy-przedni-gorny', 'kolec biodrowy przedni górny', lambda: skraj('kosc-miedniczna', P, z=(870, 920))); d('grzebien-biodrowy-szczyt', 'najwyższy punkt grzebienia biodrowego', lambda: skraj('kosc-miedniczna', G)); d('kolec-biodrowy-tylny-gorny', 'kolec biodrowy tylny górny', lambda: skraj('kosc-miedniczna', T, z=(895, 930))); d('guzek-lonowy', 'guzek łonowy', lambda: skraj('kosc-miedniczna', P, x=(8, 34), z=(785, 822)))
    d('kolec-kulszowy', 'szczyt kolca kulszowego (n. sromowy)', lambda: skraj('kosc-miedniczna', (-.5, .85, 0), z=(812, 828), x=(30, 60))); d('guz-kulszowy', 'dolny brzeg guza kulszowego', lambda: skraj('kosc-miedniczna', D, y=(-70, -20))); d('otwor-podgruszkowy', 'otwór podgruszkowy: miejsce wyjścia n. kulszowego', lambda: z_nerwu('nerw-kulszowy', z=823)); d('otwor-nadgruszkowy', 'otwór nadgruszkowy: miejsce wyjścia n. pośladkowego górnego', lambda: z_nerwu('nerw-posladkowy-gorny', x=60))
    d('kanal-zaslonowy', 'kanał zasłonowy (n. zasłonowy)', lambda: z_nerwu('nerw-zaslonowy', z=812)); d('rozstep-miesni', 'rozstęp mięśni pod więzadłem pachwinowym (n. udowy)', lambda: z_nerwu('nerw-udowy', z=836)); d('srodek-wiezadla-pachwinowego', 'środek więzadła pachwinowego', lambda: np.mean([skraj('wiezadlo-pachwinowe', G), skraj('wiezadlo-pachwinowe', D)], 0))
    d('kretarz-wiekszy', 'krętarz większy, brzeg boczny', lambda: skraj('kosc-udowa', B)); d('kretarz-mniejszy', 'krętarz mniejszy', lambda: skraj('kosc-udowa', (-.7, .7, 0), z=(735, 775))); d('nadklykiec-przysrodkowy-kosci-udowej', 'nadkłykieć przyśrodkowy kości udowej', lambda: skraj('kosc-udowa', S, z=(385, 440))); d('nadklykiec-boczny-kosci-udowej', 'nadkłykieć boczny kości udowej', lambda: skraj('kosc-udowa', B, z=(385, 430)))
    d('glowa-strzalki', 'szczyt głowy strzałki', lambda: skraj('strzalka', G)); d('szyjka-strzalki', 'szyjka strzałki – tu owija się n. strzałkowy wspólny', lambda: z_nerwu('nerw-strzalkowy-wspolny', z=330)); d('guzowatosc-piszczeli', 'guzowatość piszczeli', lambda: skraj('piszczel', P, z=(300, 350))); d('kostka-przysrodkowa', 'szczyt kostki przyśrodkowej', lambda: skraj('piszczel', D)); d('kostka-boczna', 'szczyt kostki bocznej', lambda: skraj('strzalka', D)); d('kanal-kostki-przysrodkowej', 'kanał kostki przyśrodkowej (n. piszczelowy)', lambda: z_nerwu('nerw-piszczelowy', z=5)); d('guz-pietowy', 'guz piętowy', lambda: skraj('kosc-pietowa', T)); d('guzowatosc-v-srodstopia', 'guzowatość V kości śródstopia', lambda: skraj('kosc-srodstopia-5', (.6, .8, 0)))
    for i, n in enumerate(('I', 'II', 'III', 'IV', 'V'), 1): d(f'glowa-srodstopia-{i}', f'głowa kości śródstopia {n}', lambda i=i: skraj(f'kosc-srodstopia-{i}', P))
    # czaszka i szyja
    d('wyrostek-sutkowaty', 'szczyt wyrostka sutkowatego', lambda: skraj('kosc-skroniowa', D, x=(30, 80), y=(-80, -30))); d('kat-zuchwy', 'kąt żuchwy', lambda: skraj('zuchwa', (.3, .6, -.75))); d('guzek-brodkowy', 'guzowatość bródkowa', lambda: skraj('zuchwa', P)); d('rog-wiekszy-kosci-gnykowej', 'koniec rogu większego kości gnykowej', lambda: skraj('kosc-gnykowa', T, x=(4, 40))); d('wynioslosc-krtaniowa', 'wyniosłość krtaniowa', lambda: skraj('chrzastka-tarczowata', P))
    for n, op, (i, w) in (('otwor-okragly', 'otwór okrągły (V₂)', ('nerw-szczekowy', dict(u=.35))), ('otwor-owalny', 'otwór owalny (V₃)', ('nerw-zuchwowy', dict(u=.5))), ('otwor-szyjny', 'otwór szyjny (IX, X, XI)', ('nerw-bledny', dict(z=1499))), ('otwor-rylcowo-sutkowy', 'otwór rylcowo-sutkowy (VII)', ('nerw-twarzowy', dict(z=1487))), ('kanal-nerwu-podjezykowego', 'kanał nerwu podjęzykowego (XII)', ('nerw-podjezykowy', dict(u=.06))), ('otwor-podoczodolowy', 'otwór podoczodołowy', ('nerw-podoczodolowy', dict(u=.72))), ('otwor-brodkowy', 'otwór bródkowy', ('nerw-brodkowy', dict(u=.05))), ('otwor-zuchwy', 'otwór żuchwy', ('nerw-zebodolowy-dolny', dict(u=.28))), ('kanal-wzrokowy', 'kanał wzrokowy (II)', ('nerw-wzrokowy', dict(u=.3)))): d(n, op, lambda i=i, w=w: z_nerwu(i, **w), False)
    sys.path.insert(0, str(ATLAS/'dane/nerwy')); from _wspolne import OTWOR
    for p, q in OTWOR.items(): d(f"otwor-{p.lower()}", f'otwór, którym wychodzi nerw {p}', lambda q=q: np.array(q, float))
    for i in range(1, 13): d(f'glowa-zebra-{i}', f'głowa żebra {i}, powierzchnia przednia', lambda i=i: skraj(f'zebro-{i}', (-.45, -.9, 0), x=(0, 26))); d(f'kat-zebra-{i}', f'kąt żebra {i} (najbardziej z tyłu)', lambda i=i: skraj(f'zebro-{i}', T))
    return W
def zbuduj():
    W = {}
    for n, (op, f, pewny) in reguly().items():
        try: W[n] = dict(p=[round(float(v), 1) for v in f()], opis=op, **({} if pewny else {'uwaga': 'z przebiegu nerwu, sprawdzić na kości'}))
        except Exception as e: print('  POMINIĘTY', n, '–', str(e)[:90])
    PLIK.write_text('{\n'+',\n'.join(f'{json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in W.items())+'\n}\n'); print(f'{len(W)} punktów → {PLIK.relative_to(ATLAS)}')


if __name__ == '__main__':
    a = sys.argv[1:] or ['pomoc']; co, r = a[0], a[1:]
    if co == 'szukaj': C.szukaj(r[0])
    elif co == 'lista':
        for k, v in json.loads(PLIK.read_text()).items():
            if not r or r[0] in k or r[0] in v['opis']: print(f"{k:42} {f3(v['p']):26} {v['opis']}{'  ('+v['uwaga']+')' if v.get('uwaga') else ''}")
    elif co == 'najblizej': najblizej([float(v) for v in r[0].split(',')], *(int(v) for v in r[1:2]))
    elif co == 'profil': profil(r[0])
    elif co == 'naczynie':
        for c in C._naczynia().get(r[0], []): print(r[0], c['s'], f"cz={c['cz']}", f"{dlugosci(c['P'])[-1]:.0f} mm"); os_(c['P'], c['r'])
        if r[0] not in C._naczynia(): print('są np.:', ', '.join(k for k in C._naczynia() if r[0].split('-')[-1][:5] in k)[:900])
    elif co == 'nerw':
        for ok, q in wszystkie_nerwy():
            if q['id'] == r[0].split('#')[0] and ('#' not in r[0] or str(q.get('cz')) == r[0].split('#')[1]):
                for k, c in enumerate(q['krzywe']): print(f"{q['id']}{'#'+str(q['cz']) if q.get('cz') is not None else ''} krzywa {k} ({c.get('strona', q['strona'])}), {dlugosci(np.array(c['os']))[-1]:.0f} mm, plik {ok}.py"); os_(np.array(c['os']), c['r'])
    elif co == 'szczelina':
        from nerwy import miedzy; print(f3(miedzy(r[0], r[1], [float(v) for v in r[2].split(',')])))
    elif co == 'zbuduj': zbuduj()
    else: print(__doc__)
