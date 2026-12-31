"""Trąbka słuchowa i mięśnie, które ją otwierają (t. V, s. 427–432). Trąbka, chrząstka, ściana gardła i mięśnie to własna rzeźba (_trabka_robocze) ustawiona między jamą bębenkową a gardłem postaci; kość rozcięta wzdłuż trąbki, bez szkła."""
from _wspolne import *
from nerwy import *
from _bryly_wspolne import wczytaj_tk, tk, plaster
A, W = wczytaj_tk('trabka'), wczytaj_tk('ucho_tkanka'); OE = 'openear'
KOSC, KOSC2, CHRZ, CHRZ2, SLUZ, SLUZ2, MIES = '#EADDC4', '#B98A66', '#DDE3DF', '#C3CCC8', '#DDA093', '#BE6E64', '#B9594D'
G = lambda *L: ['tr-'+q for q in L]
TRAB = G('rurka-kostna', 'blaszka-przysrodkowa', 'blaszka-boczna', 'bloniasta', 'sluzowka'); GARDLO = G('sciana', 'sciana-zewn', 'wal', 'zachylek', 'podniebienie', 'muszla'); NAP, DZW, TG = G('napinacz', 'napinacz-sciegno'), G('dzwigacz'), G('trabkowo-gardlowy'); MM = NAP+DZW+TG; KO = G('kosc'); JAMA = G('jama', 'blona', 'mloteczek', 'kowadelko', 'strzemiaczko'); TET = G('tetnica'); WSZ = TRAB+GARDLO+MM+KO+JAMA+TET
PUSTO = dict(kosc='brak', czaszka='brak', twarz='brak', kregoslup='brak', klatka='brak', miesien='brak', narzad='brak', naczynie='brak', mozg='brak', oko='brak', skora='brak', **{q: 'brak' for q in ('nerw-*', 'galezie-*', 'galaz-*', 'zwoj-*', 'splot-*', 'opona-*', 'ucho-kosc', 'tetnica-szyjna', 'tetnica-szyjna-wewnetrzna', 'lopatka', 'obojczyk')})
def tlo(*pelne, **k): return {**PUSTO, **dict.fromkeys(WSZ, 'brak'), **dict.fromkeys(pelne, 'pelny'), **{a.replace('_', '-'): v for a, v in k.items()}}
C = (15.5, -106, 1491)
POW = dict(barwa='#CFE3F2', noc='#D9ECFA', r=.42, ile=7, ms=5200, p=[[3, -119, 1482], [7, -118.2, 1483.8], [9.4, -116.6, 1485.6], [14.26, -110.4, 1491.4], [19.75, -103.4, 1497.6], [25.4, -96.2, 1502.9], [29, -91.6, 1505], [31.4, -88, 1507]])
O = Okolica('trabka_sluchowa', 'Trąbka słuchowa i mięśnie, które ją otwierają', widok=dict(cel=C, szer=62, wys=46, az=72, el=6, bok='L', prawa='brak', poziom=4, nazwa='od boku', kr='Trąbka słuchowa', tkanka=True, zostan=[k for k in WSZ if k not in TRAB[1:]], takze=['blona-bebenkowa', 'jama-bebenkowa', 'mloteczek', 'kowadelko', 'strzemiaczko', 'kosc-skroniowa', 'tetnica-szyjna-wewnetrzna'],
    glebokosc=[dict(id='miesnie', n='mięśnie', start=True, tlo=tlo(*TRAB, *GARDLO, *MM, *KO, *JAMA), podpisy=['część kostna trąbki słuchowej', 'mięsień napinacz podniebienia miękkiego', 'mięsień dźwigacz podniebienia miękkiego', 'mięsień trąbkowo-gardłowy', 'jama bębenkowa', 'błona bębenkowa']),
        dict(id='trabka', n='sama trąbka', tlo=tlo(*TRAB, *GARDLO, *KO, *JAMA), podpisy=['część kostna trąbki słuchowej', 'cieśń trąbki słuchowej', 'blaszka przyśrodkowa chrząstki trąbki słuchowej', 'blaszka boczna chrząstki trąbki słuchowej', 'blaszka błoniasta trąbki słuchowej', 'ujście bębenkowe trąbki słuchowej', 'jama bębenkowa', 'błona bębenkowa'])],
    tel=dict(cel=C, szer=48, wys=70), pion=dict(cel=C, szer=56, wys=66)), tlo=PUSTO)
def b(pl, k, c, c2=None, nowa=True, **kw): return tk(O, pl, 'tr-'+k, A['tr-'+k], c, c2, nowa=nowa, **kw)
# ——— trąbka ———
b('część kostna trąbki słuchowej', 'rurka-kostna', '#E9DBBE', '#CDAA82', poziom=3); b('blaszka przyśrodkowa chrząstki trąbki słuchowej', 'blaszka-przysrodkowa', CHRZ, CHRZ2, poziom=4); b('blaszka boczna chrząstki trąbki słuchowej', 'blaszka-boczna', CHRZ, CHRZ2, poziom=4); b('blaszka błoniasta trąbki słuchowej', 'bloniasta', '#DFBCAA', '#CB9A88', poziom=4)
O.z_podstawy('część chrzęstna trąbki słuchowej', *TRAB[1:4], poziom=3); b(None, 'sluzowka', SLUZ, SLUZ2)
# ——— gardło i podniebienie ———
b('wał trąbkowy', 'wal', SLUZ, SLUZ2, poziom=4, widok=[282, 8]); b('zachyłek gardłowy', 'zachylek', SLUZ, SLUZ2, poziom=4, widok=[282, 8]); b(None, 'sciana', SLUZ, SLUZ2); b(None, 'sciana-zewn', '#DDC4AC', '#C98F80'); b(None, 'podniebienie', '#DFA698', '#B9675C'); b(None, 'muszla', '#D6968A', '#AE5A52')
# ——— mięśnie z włókien ———
b('mięsień napinacz podniebienia miękkiego', 'napinacz', MIES, mat='pasmo', poziom=3); b('mięsień napinacz podniebienia miękkiego', 'napinacz-sciegno', '#EDE5D4', mat='pasmo', nowa=False); b('mięsień dźwigacz podniebienia miękkiego', 'dzwigacz', '#AE5044', mat='pasmo', poziom=3); b('mięsień trąbkowo-gardłowy', 'trabkowo-gardlowy', '#BE6A5C', mat='pasmo', poziom=3)
# ——— kość rozcięta wzdłuż trąbki, ucho środkowe, tętnica ———
b('kość skroniowa', 'kosc', KOSC, '#A9704E', nowa=False)
for k, z, pl, c, c2 in (('jama', 'jama', 'jama bębenkowa', '#C98C80', None), ('blona', 'blona-bebenkowa', 'błona bębenkowa', '#DCD5CE', '#CF8F82'), ('mloteczek', 'mloteczek', 'młoteczek', '#EADBBF', None), ('kowadelko', 'kowadelko', 'kowadełko', '#EADBBF', None), ('strzemiaczko', 'strzemiaczko', 'strzemiączko', '#EADBBF', None), ('tetnica', 'tetnica-szyjna', 'tętnica szyjna wewnętrzna', '#B4473E', None)): tk(O, pl, 'tr-'+k, W[z], c, c2, zr=OE, nowa=False)
# ——— miejsca ———
for pl, p, r, poz in [('ujście bębenkowe trąbki słuchowej', (25.4, -96.2, 1502.9), 2.4, 3), ('cieśń trąbki słuchowej', (18.4, -105.2, 1496.1), 1.4, 3), ('ujście gardłowe trąbki słuchowej', (7.4, -118.0, 1484.4), 3.6, 3)]: O.miejsce(pl, p, prom=r, poziom=poz, **({'widok': [282, 8]} if 'gardłowe' in pl else {}))
# ——— widoki ———
O.dodaj_widok('gardlo', 'od gardła', az=282, el=8, cel=(8, -113, 1481.5), szer=82, wys=60, gleb=False, tlo=tlo(*TRAB, *GARDLO, *KO), podpisy=['ujście gardłowe trąbki słuchowej', 'wał trąbkowy', 'zachyłek gardłowy', 'część chrzęstna trąbki słuchowej'], tel=dict(cel=(8, -114, 1481), szer=72, wys=88))
O.dodaj_widok('podstawa', 'od dołu', az=196, el=-34, cel=(15, -108, 1488), szer=54, wys=40, gleb=False, tlo=tlo(*TRAB, *MM, *KO, *TET, *G('podniebienie')), podpisy=['część chrzęstna trąbki słuchowej', 'część kostna trąbki słuchowej', 'mięsień napinacz podniebienia miękkiego', 'mięsień dźwigacz podniebienia miękkiego', 'mięsień trąbkowo-gardłowy', 'tętnica szyjna wewnętrzna'], tel=dict(cel=(15, -108, 1487), szer=44, wys=64))
import io; from PIL import Image
Q = np.load(Path(__file__).parent/'bryly/trabka_przekroj.npz')
def prz(id, wid, n_, **kw):
    q = lambda k: Q[f'{id}|{k}']; ks_ = tuple(q('ks')); nn = np.cross(q('u'), q('v')); nn = nn*np.sign(nn@np.array(n_, float)); plaster(O, wid, q('p0'), q('u'), q('v'), np.asarray(Image.open(io.BytesIO(q('zdj').tobytes())), 'f4')/255, {str(n): np.unpackbits(q(f'm{i}'))[:ks_[0]*ks_[1]].reshape(ks_).astype(bool) for i, n in enumerate(q('nazwy'))}, float(q('px')), normalna=nn, spod=True)
    O.dodaj_widok(wid, gleb=False, plyta=1, tkanka=True, ciecie=dict(n=[round(float(x), 4) for x in nn], d=round(-float(nn@q('p0')), 3)), **kw)
prz('wzdluz', 'wzdluz', (-1, .8, 0), n='przekrój wzdłuż', az=236, el=4, cel=(17, -107, 1488), szer=66, wys=48, strumien=POW, tlo=tlo(*GARDLO, *JAMA, *G('sluzowka')), podpisy=['część kostna trąbki słuchowej', 'część chrzęstna trąbki słuchowej', 'ujście bębenkowe trąbki słuchowej', 'ujście gardłowe trąbki słuchowej', 'cieśń trąbki słuchowej', 'mięsień dźwigacz podniebienia miękkiego', 'jama bębenkowa', 'chrząstka trąbki słuchowej'], tel=dict(cel=(17, -107, 1486), szer=50, wys=70))
prz('poprzek', 'poprzek', (-1, -1, -1), n='przekrój w poprzek', az=-36, el=-26, cel=(13.6, -111.2, 1490.6), szer=33, wys=25, tlo=tlo(*TRAB, *MM), podpisy=['chrząstka trąbki słuchowej', 'blaszka błoniasta trąbki słuchowej', 'mięsień napinacz podniebienia miękkiego', 'mięsień dźwigacz podniebienia miękkiego', 'wał trąbkowy', 'część chrzęstna trąbki słuchowej'], tel=dict(cel=(13.6, -111.2, 1490.6), szer=26, wys=38))
if __name__ == '__main__':
    [w.update(dom=2) for k, w in O.B.items() if not w.get('wid')]; O.zapisz()
