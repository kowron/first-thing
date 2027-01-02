"""Składa gotową rycinę: trzy ujęcia + podpisy jako tekst (układ 380 jedn. szerokości, jak ryciny 2D serii).
  python podpisy.py <katalog z k_bok.png, k_przod.png, k_tyl.png> <jakość webp> [szerokość obrazu w pikselach]
Zapisuje w katalogu ryciny: przyusznica-3d.webp, przyusznica-3d_podpisy.json, przyusznica-3d.svg (napisy i odwołanie do obrazu).
Ostatnio: jakość 80, szerokość 1520 px. SVG i WebP idą razem do brzuszek/data/notatka/fig/. Renderów k_*.png nie ma w repozytorium (robi je scena.py, potem zloz.py).
Zrzuty PNG robi potem src/zrzut.js."""
import sys, os, json
import numpy as np
from PIL import Image
KAT = os.path.abspath(sys.argv[1]); JAK = int(sys.argv[2]) if len(sys.argv) > 2 else 80; SZ = int(sys.argv[3]) if len(sys.argv) > 3 else 1520
WY = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
W = 380

# ujęcie: gdzie zaczyna się obraz (y), wysokość obrazu, nagłówek (y)
UJ = {'bok': dict(y=108, h=310), 'przod': dict(y=446, h=240), 'tyl': dict(y=732, h=304)}
NAGL = [
    dict(y=20, t='Przyusznica lewa w przestrzeni', r=14, w=700),
    dict(y=66, t='Z boku', r=13, w=700), dict(y=80, t='część głęboka chowa się za gałęzią żuchwy', r=11.5, w=500, k=.8), dict(y=66, x=368, kot='end', t='← przód   tył →', r=11.5, w=500, k=.8),
    dict(y=440, t='Od przodu i z góry', r=13, w=700), dict(y=454, t='bez mięśni: gruczoł obejmuje tylny brzeg gałęzi żuchwy', r=11.5, w=500, k=.8), dict(y=440, x=368, kot='end', t='← gardło   bok →', r=11.5, w=500, k=.8),
    dict(y=712, t='Od tyłu i od strony gardła', r=13, w=700), dict(y=726, t='część głęboka w dole zażuchwowym; bez mięśni 7 i 8', r=11.5, w=500, k=.8), dict(y=712, x=368, kot='end', t='← tył   przód →', r=11.5, w=500, k=.8),
]
# podpisy wprost: ujęcie, tekst (wiersze), miejsce tekstu, wyrównanie, [początek linii, kropka na strukturze], obiekt pod kropką (do sprawdzenia)
P = [
    ('bok', ['łuk jarzmowy'], (158, 3), 'end', [(141, 8), (163, 37)], 'skron'),
    ('bok', ['tętnica skroniowa', 'powierzchowna'], (222, -9), 'middle', [(224, 9), (226, 30)], 'tetnica'),
    ('bok', ['przewód słuchowy', 'zewnętrzny'], (374, 14), 'end', [(296, 26), (268, 58)], None),
    ('bok', ['przewód', 'przyuszniczy'], (12, 72), 'start', [(84, 82), (92, 96)], 'przewod'),
    ('bok', ['mięsień', 'policzkowy'], (12, 229), 'start', [(48, 218), (58, 200)], 'policz'),
    ('bok', ['część', 'powierzchowna'], (210, 122), 'middle', None, 'slinianka'),
    ('bok', ['wyrostek', 'szyjny'], (217, 233), 'middle', None, 'slinianka'),
    ('przod', ['część głęboka'], (12, 92), 'start', [(94, 88), (141, 88)], 'slinianka'),
    ('przod', ['część', 'powierzchowna'], (285, 70), 'start', [(282, 72), (248, 80)], 'slinianka'),
    ('przod', ['gałąź żuchwy'], (12, 160), 'start', [(90, 155), (176, 140)], 'zuchwa'),
    ('przod', ['miejsce', 'mięśnia żwacza'], (285, 148), 'start', [(282, 146), (218, 122)], 'slinianka'),
    ('tyl', ['część głęboka'], (12, 152), 'start', [(94, 148), (130, 148)], 'slinianka'),
    ('tyl', ['część', 'powierzchowna'], (12, 206), 'start', [(97, 216), (139, 214)], 'slinianka'),
    ('tyl', ['tętnica', 'szczękowa'], (312, 66), 'start', [(309, 68), (250, 78)], 'tetnica'),
    ('tyl', ['wyrostek', 'ślinianki', '~częsty, prawie', '~do gardła'], (312, 106), 'start', [(309, 112), (200, 116)], 'slinianka'),
]
# numery: ujęcie, numer, środek kółka, (kropka na strukturze), obiekt
N = [
    ('bok', 1, (92, 248), None, 'nerw'), ('bok', 4, (132, 208), None, 'zwacz'), ('bok', 7, (308, 200), None, 'mostkowy'), ('bok', 9, (318, 92), None, 'skron'), ('bok', 8, (166, 300), (187, 280), 'dwubrz'), ('bok', 2, (214, 304), (227, 286), 'zyla'),
    ('tyl', 1, (92, 44), (113, 66), 'nerw'), ('tyl', 9, (72, 88), None, 'skron'), ('tyl', 10, (158, 22), (137, 66), 'skron'), ('tyl', 4, (207, 54), None, 'zwacz'), ('tyl', 5, (223, 98), None, 'zuchwa'), ('tyl', 6, (246, 176), None, 'skrzydlowy'), ('tyl', 3, (187, 210), None, 'tetnica'), ('tyl', 2, (134, 282), (165, 256), 'zyla'),
]
WSR = {1, 2, 3}         # żółte kółka: to, co przechodzi przez śliniankę (jak na przekroju 2D)
LEG = [   # kolumny legendy
    (12, [('h', 'W śliniance'), (1, ['nerw twarzowy']), (2, ['żyła zażuchwowa']), (3, ['tętnica szyjna', 'zewnętrzna']), ('h', 'Komora: ściana przednia'), (4, ['mięsień żwacz']), (5, ['gałąź żuchwy']), (6, ['mięsień skrzydłowy', 'wewnętrzny'])]),
    (196, [('h', 'Komora: ściana tylna'), (7, ['mięsień mostkowo-', 'obojczykowo-sutkowy']), (8, ['tylny brzusiec mięśnia', 'dwubrzuścowego']), (9, ['wyrostek sutkowaty']), ('h', 'Komora: ściana przyśrodkowa'), (10, ['wyrostek rylcowaty', 'z mięśniami'])]),
]
LEG_Y = 1062
TLO, INK, ZOL = 'var(--fig-bg,#fdfbf2)', 'currentColor', 'var(--fig-hi,#f4d35e)'

def tekst(x, y, wiersze, r=12.5, w=650, kot='start', k=1., odst=14):
    s = f'font-size:{r}px;font-weight:{w};fill:{INK};paint-order:stroke;stroke:{TLO};stroke-width:3.4;stroke-linejoin:round' + (f';text-anchor:{kot}' if kot != 'start' else '') + (f';opacity:{k}' if k < 1 else '')
    if isinstance(wiersze, str): return f'<text x="{x:g}" y="{y:g}" style="{s}" xml:space="preserve">{wiersze}</text>'
    o = ''
    for i, t in enumerate(wiersze): o += f'<tspan x="{x:g}"' + (f' dy="{odst}"' if i else '') + (' style="font-size:11.5px;font-weight:500;opacity:.8"' if t[0] == '~' else '') + f'>{t.lstrip("~")}</tspan>'
    return f'<text x="{x:g}" y="{y:g}" style="{s}">{o}</text>'
def linia(a, b): return f'<path d="M{a[0]:g} {a[1]:g}L{b[0]:g} {b[1]:g}" style="fill:none;stroke:{TLO};stroke-width:3;stroke-linecap:round;opacity:.75"/><path d="M{a[0]:g} {a[1]:g}L{b[0]:g} {b[1]:g}" style="fill:none;stroke:{INK};stroke-width:1.2;stroke-linecap:round"/>'
def kropka(b): return f'<circle cx="{b[0]:g}" cy="{b[1]:g}" r="3.3" style="fill:{TLO}"/><circle cx="{b[0]:g}" cy="{b[1]:g}" r="2.2" style="fill:{INK}"/>'
def kolko(n, x, y): return f'<circle cx="{x:g}" cy="{y:g}" r="10" style="fill:{TLO};fill-opacity:.9"/><circle cx="{x:g}" cy="{y:g}" r="8.4" style="fill:{ZOL if n in WSR else TLO};stroke:{INK};stroke-width:1.2"/><text x="{x:g}" y="{y + 4.3:g}" style="font-size:12px;font-weight:750;fill:{INK};text-anchor:middle">{n}</text>'

def zatkaj(im):
    """drobne prześwity między kośćmi a gruczołem (kartka widoczna w głębi) dostają spokojną barwę cienia"""
    from scipy.ndimage import label, binary_dilation
    a = np.asarray(im, float)/255; al = a[..., 3]; s = al.shape[1]/W; o = np.zeros(al.shape, bool); o[int(52*s):int(118*s), int(185*s):int(292*s)] = True; lb, n = label((al < .5) & o); m = np.zeros(al.shape, bool)
    for i in range(1, n + 1):
        if (lb == i).sum() < .004*al.size: m |= lb == i
    m = binary_dilation(m, iterations=5); t = np.array([0xb3, 0x93, 0x70])/255; o = a.copy(); o[m, :3] = a[m, :3]*al[m, None] + t*(1 - al[m, None]); o[m, 3] = 1; return Image.fromarray((o*255 + .5).astype(np.uint8), 'RGBA')
def rysy(im):
    """usuwa drobne ryski po rozpływającym się końcu tętnicy szczękowej (ujęcie od tyłu)"""
    from scipy.ndimage import median_filter
    A = np.array(im); s = A.shape[1]/W; o = np.s_[int(74*s):int(84*s), int(273*s):int(304*s)]; A[o] = np.stack([median_filter(A[o][..., i], int(3.2*s) | 1) for i in range(4)], -1); return Image.fromarray(A)
def dol(im, a, b):
    """miękkie wygaszenie brzegu obrazu: przy a pełny, przy b niewidoczny (jednostki ryciny od góry obrazu)"""
    A = np.array(im); y = np.arange(A.shape[0])/A.shape[1]*W; w = np.clip((b - y)/(b - a), 0, 1); A[..., 3] = (A[..., 3]*(w*w*(3 - 2*w))[:, None]).astype(np.uint8); return Image.fromarray(A)
def lekka(a, krok=2):
    """przezroczystość tania w zapisie i bez pasów: szum renderu w miękkich brzegach wygładzony, poziomy co 2, zapis bezstratny
    (alpha_quality=80 waży o połowę więcej, a 50–70 zostawia kilkanaście poziomów i na wygaszonych brzegach widać pionowe pasy)"""
    from scipy.ndimage import gaussian_filter
    al = a[..., 3].astype(float); g = gaussian_filter(al, 3); dy, dx = np.gradient(g); x = np.where(np.abs(dy) + np.abs(dx) < 4, g, al)
    x[x >= 251] = 255; x[x <= 3] = 0; m = (x > 0) & (x < 255); x[m] = np.round(x[m]/krok)*krok; o = a.copy(); o[..., 3] = np.clip(x, 0, 255).astype(np.uint8); return o
def main():
    kod = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scena.py'), encoding='utf-8').read()
    nazwy = [k for k in ('zuchwa', 'zeby', 'szczeka', 'skron', 'chrzastka', 'zwacz', 'skrzydlowy', 'mostkowy', 'dwubrz', 'rylcgn', 'ryljez', 'rylgar', 'policz')] + ['slinianka']
    NRY = {k: i for i, k in enumerate(nazwy, 1)} | dict(tetnica=30, zyla=31, nerw=32, przewod=33)
    e = []; js = dict(viewBox=[W, 0], obraz='przyusznica-3d.webp', uwaga='jednostki: szerokość ryciny = 380; ujecia – prostokąty kolejnych części obrazu (leżą w nim jedna pod drugą)', ujecia={}, naglowki=[], podpisy=[], numery=[], legenda=[])
    # obraz: trzy ujęcia jedno pod drugim, tak jak na rycinie (przerwy wycięte)
    H0 = sum(u['h'] for u in UJ.values()); arkusz = Image.new('RGBA', (SZ, round(H0*SZ/W)), (253, 251, 242, 0)); y0 = 0; ID = {}
    for k, u in UJ.items():
        im = Image.open(f'{KAT}/k_{k}.png').convert('RGBA'); im = im.resize((SZ, round(im.height*SZ/im.width)), Image.LANCZOS); im = zatkaj(im) if k == 'bok' else dol(im, 196, 238) if k == 'przod' else dol(rysy(im), 20, 1); arkusz.paste(im, (0, round(y0*SZ/W))); u['w_obrazie'] = y0; y0 += u['h']; js['ujecia'][k] = u; ID[k] = np.load(f'{KAT}/{k}_id.npz')['id']
    a = lekka(np.array(arkusz)); a[a[..., 3] == 0] = (253, 251, 242, 0); arkusz = Image.fromarray(a); f = f'{WY}/przyusznica-3d.webp'; arkusz.save(f, quality=JAK, method=6, alpha_quality=100); print('obraz', arkusz.size, os.path.getsize(f)//1024, 'KB')
    uri = 'przyusznica-3d.webp'      # obraz to osobny plik obok SVG (kontrakt: BRIEF_RYCINY.md, „Rycina z renderem”)
    def pod(k, x, y):
        d = ID[k]; s = d.shape[1]/W; i, j = int(y*s), int(x*s); return {n for n, v in NRY.items() if v in set(np.unique(d[max(i - 3, 0):i + 4, max(j - 3, 0):j + 4]).tolist())}
    # jeden obraz użyty trzy razy, za każdym razem przycięty do swojego ujęcia (bez zagnieżdżonych <svg>; identyfikatory z przedrostkiem ryciny, jak w kontrakcie strony)
    e = ['<defs>' + f'<image id="przyusznica-3d-obraz" href="{uri}" x="0" y="0" width="{W}" height="{H0}"/>' + ''.join(f'<clipPath id="przyusznica-3d-{k}"><rect x="0" y="{u["w_obrazie"]}" width="{W}" height="{u["h"]}"/></clipPath>' for k, u in UJ.items()) + '</defs>']
    e += [f'<g transform="translate(0 {u["y"] - u["w_obrazie"]})"><g clip-path="url(#przyusznica-3d-{k})"><use href="#przyusznica-3d-obraz"/></g></g>' for k, u in UJ.items()]
    # klucz barw pod tytułem
    for x, h, o, t in ((18, '#efd994', '#8a6a2a', 'część powierzchowna'), (166, '#d89a45', '#6f4614', 'część głęboka')): e.append(f'<circle cx="{x}" cy="38" r="6" style="fill:{h};stroke:{o};stroke-width:1.2"/>' + tekst(x + 11, 42.2, t))
    js['klucz_barw'] = [dict(barwa='#efd994', tekst='część powierzchowna'), dict(barwa='#d89a45', tekst='część głęboka')]
    for y in (422, 694, 1040): e.append(f'<path d="M12 {y}h356" style="fill:none;stroke:{INK};stroke-width:.8;opacity:.28"/>')
    for n in NAGL: e.append(tekst(n.get('x', 12), n['y'], n['t'], n['r'], n['w'], n.get('kot', 'start'), n.get('k', 1.))); js['naglowki'].append(dict(x=n.get('x', 12), y=n['y'], tekst=n['t'], rozmiar=n['r']))
    L, K, T = [], [], []
    for uj, w, (x, y), kot, lin, ob in P:
        dy = UJ[uj]['y']
        if lin:
            p, q = [(a, b + dy) for a, b in lin]; L.append(linia(p, q)); K.append(kropka(q)); jest = pod(uj, *lin[1])
            if ob and ob not in jest: print('UWAGA: kropka', w, 'leży na', jest, 'zamiast', ob)
        T.append(tekst(x, y + dy, w, kot=kot)); js['podpisy'].append(dict(ujecie=uj, tekst=' '.join(t.lstrip('~') for t in w), wiersze=[t.lstrip('~') for t in w], x=x, y=round(y + dy, 1), wyrownanie=kot, kropka=[lin[1][0], lin[1][1] + dy] if lin else None, linia_od=[lin[0][0], lin[0][1] + dy] if lin else None))
    for uj, n, (x, y), kr, ob in N:
        dy = UJ[uj]['y']; jest = pod(uj, *(kr or (x, y)))
        if ob not in jest: print('UWAGA: numer', n, uj, 'leży na', jest, 'zamiast', ob)
        if kr: L.append(linia((x, y + dy), (kr[0], kr[1] + dy))); K.append(kropka((kr[0], kr[1] + dy)))
        T.append(kolko(n, x, y + dy)); js['numery'].append(dict(ujecie=uj, numer=n, x=x, y=y + dy, kropka=[kr[0], kr[1] + dy] if kr else None))
    e += L + K + T; ymax = 0
    for x, poz in LEG:
        y = LEG_Y
        for n, w in poz:
            if n == 'h': y += 4 if y > LEG_Y else 0; e.append(tekst(x, y, w, 12.5, 700)); y += 19; js['legenda'].append(dict(naglowek=w)); continue
            e.append(kolko(n, x + 8.4, y - 4.3)); e.append(tekst(x + 23, y, w)); y += 6 + 14*len(w); js['legenda'].append(dict(numer=n, tekst=' '.join(w).replace('- ', '-')))
        ymax = max(ymax, y)
    H = round(ymax - 6); js['viewBox'][1] = H
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">\n<title>Ślinianka przyuszna lewa w przestrzeni, trzy ujęcia: z boku, od przodu i z góry, od tyłu i od strony gardła</title>\n' + '\n'.join(e) + '\n</svg>\n'
    open(f'{WY}/przyusznica-3d.svg', 'w', encoding='utf-8').write(svg); json.dump(js, open(f'{WY}/przyusznica-3d_podpisy.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('wysokość', H)
main()
