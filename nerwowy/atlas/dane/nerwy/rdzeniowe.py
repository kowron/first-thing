"""Nerwy rdzeniowe: 31 par – korzenie, zwoje, pnie i gałęzie grzbietowe (Bochenek, t. V, s. 10–23). Gałęzie brzuszne należą do okolic (sploty, nn. międzyżebrowe)."""
from _wspolne import *
from nerwy import *
O = Okolica('rdzeniowe', 'Nerwy rdzeniowe', scena='o-tulow')
v, _ = siatka('rdzen-kregowy'); _z = np.arange(1034, 1472, 8.); _y = np.array([v[np.abs(v[:, 2]-z) < 5, 1].mean() for z in _z]); _x = np.array([np.ptp(v[np.abs(v[:, 2]-z) < 5, 0])/2 for z in _z])
yr = lambda z: float(np.interp(z, _z, _y)); xr = lambda z: float(np.interp(z, _z, _x))
KANAL = ([820, 830, 844, 856, 868, 880, 892, 905, 915, 930, 975, 1010, 1036], [-2, -3, -3, -5, -11, -21, -31, -40, -46, -54, -69, -73, yr(1036)])     # środek kanału kręgowego i krzyżowego poniżej rdzenia
GRUB = dict(C1=.9, C2=1.3, C3=1.1, C4=1.2, C5=1.7, C6=1.9, C7=2., C8=1.9, Th1=1.5, L1=1.4, L2=1.6, L3=1.8, L4=2., L5=2.1, S1=2.1, S2=1.7, S3=1.3, S4=.9, S5=.7, Co=.5)
for p in POZIOMY:
    n, f, z0, g = NR[p], np.array(OTWOR[p], float), ODCINEK[p], GRUB.get(p, 1.15); kosc = p[0] == 'S' or p == 'Co'; ogon = z0 < 1130
    for co, dy, zn, la, wl in (('korzeń brzuszny', -1, 'brzuszny', 'radix ventralis', 'rw'), ('korzeń grzbietowy', 1, 'grzbietowy', 'radix dorsalis', 'c')):
        a = np.array([xr(z0)*(.62 if dy < 0 else .72), yr(z0)+dy*xr(z0)*.62, z0]); L = z0-f[2]; P = [a]
        if L > 22:                                                          # korzenie biegną w kanale w dół, obok rdzenia (niżej – ogon koński)
            for w in np.linspace(.18, .86, 3 if L < 90 else 6): z = z0-L*w; yk = yr(z) if z > 1036 else float(np.interp(z, KANAL[0], KANAL[1])); xk = min(7.2, xr(max(z, 1036))+1.6) if not ogon else 2.2+4.6*w; P.append(np.array([xk, yk+dy*(1.6 if not ogon else 1.), z]))
        elif L > 7: P.append(a*.4+f*.6+[-1.5, 0, 3])
        kon = f+[-1.5, .4*dy, .8]; P.append(kon-[4., 0, 0]+[0, dy*.7, 1.5]); P.append(kon)
        O.nerw(co, P, r=(g*.55, g*.62), poziom=4, cz=n, ozn=p, wlokna=wl, seg=p, s_='10, 13–14', nazwa=f'{co} nerwu {p}', omin=not kosc, w_kosci=[(0, 1)] if kosc else [], pewnosc='dobra' if not kosc else 'średnia', **({} if not kosc else dict(uw='kość krzyżowa modelu nie ma kanału krzyżowego; odcinek w kości prowadzony orientacyjnie')))
    w = na_osi(O.krzywa_('korzeń grzbietowy', n)[0], np.linspace(.0, 1, 40)); d = dlugosci(w); s0 = max(0, d[-1]-(6.5 if g > 1.4 else 5)); i = np.searchsorted(d, s0); G = np.vstack([na_osi(w, s0/d[-1]), w[i+1:]]); G = krzywa(G, 1) if len(G) > 2 else krzywa(np.linspace(w[-4], w[-1], 4), 1)
    gz = max(1.5, g*1.3); O.nerw('zwój rdzeniowy', G, r=[g*.62, gz*.85, gz, gz*.95, g*.75], poziom=3, cz=n, ozn=p, wlokna='c', seg=p, s_='10', nazwa=f'zwój rdzeniowy {p}', rodzaj='zwoj', omin=False, od=('korzeń grzbietowy', None, n), w_kosci=[(0, 1)] if kosc else [])
    k = np.array(WYJSCIE[p]); b = f+k*(6. if not kosc else 4.5)
    if p == 'C1': b = f+np.array([4, 0, -.3])
    O.nerw('pień nerwu rdzeniowego', [f+[-1.5, 0, .8], f+k*1.2, b], od=[('korzeń brzuszny', 1., n), ('korzeń grzbietowy', 1., n)], r=(g*.9, g), poziom=3, cz=n, ozn=p, wlokna='rcw', seg=p, s_='10, 14', nazwa=f'pień nerwu rdzeniowego {p}', omin=False)
# ——— gałęzie grzbietowe (s. 18–23) ———
def grzb(p, pkt_, r, **k):
    n = NR[p]; q = O._znajdz('pien-nerwu-rdzeniowego', n)['krzywe'][0]['os'][-1]; return O.nerw('gałąź grzbietowa nerwu rdzeniowego', pkt_, od=('pień nerwu rdzeniowego', .75, n), r=r, cz=n, ozn=p, seg=p, wlokna='rcw', nazwa=k.pop('nazwa', f'gałąź grzbietowa nerwu {p}'), poziom=k.pop('poziom', 4), **k)
for p in POZIOMY[3:20]:
    f = np.array(OTWOR[p], float); sz = p[0] == 'C'
    grzb(p, [f+[8, 6, -2], f+[11, 15, -6], f+[9 if sz else 13, 24, -12], f+[7 if sz else 14, 30 if not sz else 28, -20]], (.75, .4), s_='18, 22')
# trzy górne lędźwiowe dają nerwy skórne górne pośladków: schodzą skośnie, przechodzą nad grzebieniem biodrowym do skóry pośladka
for p, w in (('L1', (84, -30, 961)), ('L2', (70, -24, 957)), ('L3', (52, -11, 939))):
    f = np.array(OTWOR[p], float); n = NR[p]; g = grzb(p, [f+[9, 9, -3], f+[14, 20, -12], f+[17, 28, -22]], (.85, .6), s_='22')
    kon = na('skora', (w[0]+10, 10, w[2]-68), -3); O.nerw('nerwy skórne górne pośladków', [sr(f+[17, 28, -22], w, w=(.5, .5))+[0, 6, 0], w, przesun(w, tyl=11, dol=22, bok=3), kon], od=('gałąź grzbietowa nerwu rdzeniowego', 1., n), r=(.6, .35), cz=n, ozn=p, seg=p, wlokna='c', nazwa=f'nerw skórny górny pośladków ({p})', poziom=4, s_='22')
for p in ('L4', 'L5'):
    f = np.array(OTWOR[p], float); grzb(p, [f+[9, 10, -2], f+[13, 22, -8], f+[14, 32, -16]], (.7, .4), s_='22')
if __name__ == '__main__': O.zapisz()
