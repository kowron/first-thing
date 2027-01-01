"""Barwa bryły 3D z tkanki: naturalna barwa struktury (mozgowie_tkanka.py) z lekkim przesunięciem w stronę jej akcentu.

Akcent (barwa= w pliku okolicy albo M.POLA) to barwa podświetlenia po wyborze. W spoczynku bryła ma wyglądać jak tkanka, więc z akcentu zostaje głównie jasność – dwa sąsiednie jądra się nie zlewają, ale żadne nie jest fioletowe ani różowe.
Osobny plik, bo każda zmiana w mozgowie_tkanka.py liczy od nowa wszystkie zdjęcia przekrojów."""
import numpy as np
import mozgowie_tkanka as MT

# bryły oglądane z bliska w całości potrzebują innej barwy niż ta sama struktura na przekroju
WLASNE = {'jądro czerwienne': '#BE9684', 'część wielkokomórkowa jądra czerwiennego': '#B89080', 'część drobnokomórkowa jądra czerwiennego': '#C4A090',
          'wzgórki górne': '#DDC4B1', 'wzgórki dolne': '#E0C8B5', 'ciało kolankowate boczne': '#CBAA99', 'ciało kolankowate przyśrodkowe': '#D2B3A1', 'jądro główne ciała kolankowatego bocznego': '#CBAA99', 'jądro ciała kolankowatego przyśrodkowego': '#D2B3A1',
          'płat przedni przysadki': '#C39F90', 'przysadka': '#C39F90', 'szyszynka': '#C9A08E', 'istota czarna': '#756159', 'warstwa zbita istoty czarnej': '#6E5B54', 'podwzgórze': '#D9C0AF'}
M_ = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]); BIEL = np.array([.9505, 1, 1.089])


def lab(h):
    c = np.array([int(h[i:i+2], 16) for i in (1, 3, 5)])/255; c = np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4); x = M_@c/BIEL; f = np.where(x > .008856, np.cbrt(x), 7.787*x+16/116); return np.array([116*f[1]-16, 500*(f[0]-f[1]), 200*(f[1]-f[2])])
def hex_(q):
    y = (q[0]+16)/116; f = np.array([y+q[1]/500, y, y-q[2]/200]); x = np.where(f**3 > .008856, f**3, (f-16/116)/7.787)*BIEL; c = np.clip(np.linalg.solve(M_, x), 0, 1); c = np.where(c <= .0031308, c*12.92, 1.055*c**(1/2.4)-.055); return '#%02X%02X%02X' % tuple(int(round(255*v)) for v in c)


def barwa_bryly(nazwa, grupa=None, mat=None, akcent=None, jasnosc=6., odcien=2.2):
    """jasnosc, odcien – najwyżej o tyle (w jednostkach Lab) akcent przesuwa jasność i odcień szarej struktury; włókna i narządy z materiałem 'tkanka' mają barwy dobrane wprost, więc zostają"""
    wl = WLASNE.get((nazwa or '').lower())
    if not wl and (mat in ('tkanka', 'wlokna', 'pasmo', 'biala') or not akcent or grupa in MT.POWIERZCHNIE or (nazwa or '').startswith('#')): return MT.barwa_bryly(nazwa, grupa, mat, akcent)
    n = lab(wl or MT.barwa_tkanki(nazwa, grupa, mat))
    if not wl and n[0] > 48: n[0] += (80-n[0])*.46; n[1:] *= .74                        # bryła w świetle atlasu wychodzi ciemniejsza i mocniej nasycona niż ta sama barwa na zdjęciu przekroju
    if not akcent: return hex_(n)
    d = (lab(akcent)-n)*.28; d[0] = np.clip(d[0], -jasnosc, jasnosc); k = np.hypot(*d[1:]); d[1:] *= min(1, odcien/max(k, 1e-6)); return hex_(n+d)
