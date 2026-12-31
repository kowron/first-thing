"""Język – gdzie jest smak (t. V, s. 200–225, 375–377). Rzeźba własna (_jezyk_robocze) w miejscu i wielkości języka postaci: cztery rodzaje brodawek, bruzda graniczna, nasada; jedna brodawka okolona wycięta i przecięta w prawdziwej wielkości."""
from _wspolne import *
from nerwy import *
from _bryly_wspolne import wczytaj_tk, tk, plaster, lekka
A = {**wczytaj_tk('jezyk'), **wczytaj_tk('jezyk_brodawka')}; Q = np.load(Path(__file__).parent/'bryly/jezyk_przekroj.npz'); C0 = Q['srodek']
BLADY, CZERW, MIES, NERW = '#F0D6CC', '#B9524B', '#A9564B', '#EBD48E'
G = lambda *L: ['je-'+q for q in L]
GRZBIET = G('okolone', 'grzybowate', 'lisciaste', 'nitkowate', 'reszta', 'spod', 'naglosnia'); NERWY = G('n-jezykowy', 'n-ix'); A.update({'je-szk-nitkowate': lekka(A['je-nitkowate'], 9000), 'je-szk-reszta': lekka(A['je-reszta'], 9000)}); BLOK = G('blok', 'blok-brodawka'); WSZ = GRZBIET+NERWY+BLOK+G('szk-nitkowate', 'szk-reszta')
PUSTO = dict(kosc='brak', czaszka='brak', twarz='brak', kregoslup='brak', klatka='brak', miesien='brak', narzad='brak', naczynie='brak', mozg='brak', oko='brak', skora='brak', **{q: 'brak' for q in ('nerw-*', 'galezie-*', 'galaz-*', 'zwoj-*', 'opona-*', 'jezyk', 'zuchwa', 'lopatka', 'obojczyk')})
def tlo(*pelne, **k): return {**PUSTO, **dict.fromkeys(WSZ, 'brak'), **dict.fromkeys(pelne, 'pelny'), **{a.replace('_', '-'): v for a, v in k.items()}}
C = (0, -136, 1455)
O = Okolica('jezyk', 'Język – gdzie jest smak', widok=dict(cel=C, szer=96, wys=68, az=158, el=46, poziom=4, nazwa='z góry i z tyłu', kr='Język', tkanka=True, zmysl='smak', zostan=GRZBIET,
    glebokosc=[dict(id='brodawki', n='brodawki', start=True, tlo=tlo(*GRZBIET), podpisy=['brodawki okolone', 'brodawki grzybowate', 'brodawki nitkowate', 'brodawki liściaste']),
        dict(id='nerwy', n='nerwy', tlo=tlo(*NERWY, *G('okolone', 'grzybowate'), je_szk_nitkowate=.24, je_szk_reszta=.24, je_lisciaste=.5, je_spod=.2, je_naglosnia=.2), podpisy=['gałęzie językowe nerwu językowego', 'gałęzie językowe nerwu językowo-gardłowego', 'brodawki okolone', 'brodawki liściaste', 'brodawki grzybowate'])],
    tel=dict(cel=C, szer=62, wys=92), pion=dict(cel=C, szer=72, wys=88)), tlo=PUSTO)
def b(pl, k, c, c2=None, nowa=True, **kw): return tk(O, pl, 'je-'+k, A['je-'+k], c, c2, strona='S' if k not in ('n-jezykowy', 'n-ix') else 'L+P', nowa=nowa, **kw)
b('brodawki okolone', 'okolone', BLADY, CZERW, poziom=2)
b('brodawki grzybowate', 'grzybowate', BLADY, CZERW, poziom=3); b('brodawki liściaste', 'lisciaste', BLADY, CZERW, poziom=3, widok=[104, 16]); b('brodawki nitkowate', 'nitkowate', BLADY, CZERW, poziom=3)
b(None, 'reszta', BLADY, CZERW); b(None, 'szk-reszta', BLADY, CZERW); b(None, 'szk-nitkowate', BLADY, CZERW); b(None, 'spod', '#C98A7C', MIES); b(None, 'naglosnia', '#E9C6B8', '#C98A7E')
b('gałęzie językowe nerwu językowego', 'n-jezykowy', NERW, nowa=False); b('gałęzie językowe nerwu językowo-gardłowego', 'n-ix', '#DDA850', nowa=False)
b('brodawki okolone', 'blok-brodawka', '#E9BCB1', '#B9625A', nowa=False); b(None, 'blok', '#F0D3C8', '#BE6F67')
O.z_podstawy('kubki smakowe', poziom=4)                                                # kształt mają tylko na przekroju brodawki
ro = C0+Q['u']*1.38-Q['v']*.45; O.miejsce('rowek brodawki okolonej', tuple(float(x) for x in ro), prom=.35, poziom=4)
# ——— widoki ———
O.dodaj_widok('brzeg', 'brzeg języka', az=104, el=16, cel=(13.3, -130.2, 1458.5), szer=77.6, wys=56.9, tel=dict(cel=(17.2, -129.3, 1443.3), szer=76.6, wys=116.3), pion=dict(cel=(12.6, -130.4, 1460.8), szer=63.2, wys=113.1), niski=dict(cel=(13.6, -130.1, 1457.3), szer=90.5, wys=39.2), trwaly=1, gleb=False, tlo=tlo(*GRZBIET), podpisy=['brodawki liściaste', 'brodawki okolone', 'brodawki grzybowate', 'brodawki nitkowate'])
O.dodaj_widok('okolone', 'brodawki okolone', az=172, el=58, cel=(0, -127, 1463.5), szer=44, wys=31, gleb=False, tlo=tlo(*GRZBIET), podpisy=['brodawki okolone', 'rowek brodawki okolonej', 'brodawki nitkowate', 'brodawki grzybowate'], tel=dict(cel=(0, -127, 1463.5), szer=36, wys=54))
import io; from PIL import Image
ks_ = tuple(Q['ks']); nn = np.cross(Q['u'], Q['v']); nn = nn*np.sign(nn[0]); plaster(O, 'brodawka', Q['p0'], Q['u'], Q['v'], np.asarray(Image.open(io.BytesIO(Q['zdj'].tobytes())), 'f4')/255, {str(n): np.unpackbits(Q[f'm{i}'])[:ks_[0]*ks_[1]].reshape(ks_).astype(bool) for i, n in enumerate(Q['nazwy'])}, float(Q['px']), normalna=nn, spod=True)
cb = [round(float(x), 2) for x in C0-Q['v']*.95]; O.dodaj_widok('brodawka', 'jedna brodawka', az=76, el=17, cel=cb, szer=10, wys=6.7, gleb=False, plyta=1, tkanka=True, ciecie=dict(n=[round(float(x), 4) for x in nn], d=round(-float(nn@Q['p0']), 3)), tlo=tlo(*BLOK), podpisy=['brodawki okolone', 'kubki smakowe', 'rowek brodawki okolonej', 'gruczoły surowicze języka', 'gałęzie językowe nerwu językowo-gardłowego', 'brodawki nitkowate'], tel=dict(cel=cb, szer=8.8, wys=13))
if __name__ == '__main__':
    [w.update(dom=2) for k, w in O.B.items() if not w.get('wid')]; O.zapisz()
