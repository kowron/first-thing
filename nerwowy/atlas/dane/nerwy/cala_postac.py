"""Mapy skóry całej postaci: pola nerwów skórnych (t. V, s. 19–24, 91–95, 156–157) i dermatomy (s. 154–160). Kamera i nazwy całej postaci są w okolice.json; tutaj tylko dwa widoki, do których prowadzi węzeł „skóra” nici głębokości.
Płaty skóry liczy _obwod_robocze/licz_skora.py (cialo, dermatomy) z granic opisanych w pola.py."""
from _wspolne import *
from nerwy import *
from _obwod import *
O = Okolica('cala_postac', 'Skóra całego ciała – pola nerwów i segmentów', widok=dict(cel=(0, -90, 785), szer=900, wys=1790, az=26, el=4))
KADR = dict(cel=(0, -90, 760), szer=760, wys=1830, el=2, strona=0, przez=.92)
V = {f'pole-skory-nerwu-{k}': b for k, b in (('ocznego', B1), ('szczekowego', S1), ('zuchwowego', B2))}; TRO = {k: 'nerw-trojdzielny' for k in V}                 # na całej postaci trzy pola twarzy mają wspólną nazwę: nerw trójdzielny
mapa_skory(O, 'obw_cialo', 's-skora-calego-ciala', {**V, 'nerw-uszno-skroniowy': B2, 'galaz-uszna-nerwu-blednego': '#8A5FC0', 'nerw-potyliczny-wiekszy': S1, 'nerw-potyliczny-trzeci': B3, 'nerw-potyliczny-mniejszy': B4, 'nerw-uszny-wielki': S2, 'nerw-poprzeczny-szyi': S4, 'nerwy-nadobojczykowe': B4,
    'galezie-skorne-przednie-nerwow-miedzyzebrowych': S4, 'galezie-skorne-boczne-piersiowe': B1, 'galezie-skorne-boczne-brzuszne': S5, 'galezie-skorne-przysrodkowe-galezi-grzbietowych': S1, 'galezie-skorne-boczne-galezi-grzbietowych': B2, 'nerw-biodrowo-podbrzuszny': B2, 'nerw-biodrowo-pachwinowy': S2, 'nerw-sromowy': B3,
    'galaz-skorna-boczna-nerwu-biodrowo-podbrzusznego': S4, 'nerwy-skorne-gorne-posladkow': S1, 'nerwy-skorne-srodkowe-posladkow': B1, 'nerwy-skorne-dolne-posladkow': B2,
    'nerw-skorny-boczny-ramienia': B2, 'nerw-skorny-tylny-ramienia': S2, 'nerw-skorny-przysrodkowy-ramienia': S1, 'nerw-miedzyzebrowo-ramienny': S4, 'nerw-skorny-przysrodkowy-przedramienia': B1, 'nerw-skorny-boczny-przedramienia': S1, 'nerw-skorny-tylny-przedramienia': B3, 'nerw-posrodkowy': B2, 'nerw-lokciowy': S2, 'galaz-powierzchowna-nerwu-promieniowego': S5, 'galaz-grzbietowa-reki': B5,
    'nerw-skorny-boczny-uda': B2, 'nerw-skorny-tylny-uda': S2, 'galaz-udowa-nerwu-plciowo-udowego': B4, 'galezie-skorne-przednie-nerwu-udowego': S1, 'galaz-skorna-nerwu-zaslonowego': B3, 'nerw-udowo-goleniowy': B1, 'nerw-skorny-boczny-lydki': S2, 'nerw-skorny-przysrodkowy-lydki': S5, 'nerw-strzalkowy-powierzchowny': S4, 'nerw-strzalkowy-gleboki': B3, 'nerw-lydkowy': B2, 'galezie-pietowe-przysrodkowe': S1, 'nerw-podeszwowy-przysrodkowy': B4, 'nerw-podeszwowy-boczny': S2}, 'skora-cc', inaczej=TRO)
O.widok['takze'] = [k for k in wczytaj_tk('obw_cialo') if k[0] != '_' and k not in TRO]+['nerw-trojdzielny']                    # wybrany nerw zostaje na mapie: należy do tej okolicy, a widok stoi (stoj=1) i tylko podświetla pole
O.dodaj_widok('s-skora-calego-ciala', 'nerwy skóry', stoj=1, az=20, tlo={**CICHO, 'skora-cc': 'pelny'}, zostan=['skora-cc'], napisow=18, **KADR)
# ——— dermatomy: każdy segment to jedna pozycja serii; część tylna pasa (gałęzie grzbietowe) i przednia to osobne bryły, więc cały obszar gałęzi grzbietowych też da się wskazać ———
TON = {**dict(C2=B4, C3=B2, C4=B4, C5=B3, C6=B4, C7=B3, C8=B1), **{f'Th{i}': (S1, S3, S4)[i % 3] for i in range(1, 13)}, **dict(L1=B4, L2=B3, L3=B1, L4=B4, L5=B3), **{f'S{i}': (S2, S4, S3)[i % 3] for i in range(1, 6)}}
D = wczytaj_tk('obw_dermatomy'); W = 's-dermatomy'; juz = {}
for k, b in D.items():
    if k[0] == '_': continue
    s, _, tyl = k.partition('|'); id = f"derm-{s.lower()}{'-tyl' if tyl else ''}"; cz = NR[s]
    if s not in juz: dodaj(O, 'dermatomy', id, b, 'pole', TON[s], [W], 'skora-dm', SKORA, grupa='skora-dm', ile=40, nowa=dict(poziom=2, rodzaj='pole', cz=cz, ozn=s, nazwa=f'dermatom {s}', skr=s, seg=s)); q = juz[s] = O.S[-1]; q['strN'] = 'P' if s[:2] == 'Th' and s != 'Th1' or s in ('C3', 'L1', 'S3', 'S4', 'S5') else 'L'; q['od'] = [dict(id=i, cz=cz) for i in ('galaz-brzuszna-nerwu-rdzeniowego', 'galaz-grzbietowa-nerwu-rdzeniowego')]+([dict(id='nerwy-miedzyzebrowe', cz=cz-8)] if s[:2] == 'Th' and cz-8 < 12 else [])
    else: dodaj(O, None, id, b, 'pole', TON[s], [W], 'skora-dm', SKORA, grupa='skora-dm', ile=30); juz[s]['bryly'].append(id); O.B[id]['nazwa'] = 'dermatomy'
for k in ('_twarz', '_ucho'): dodaj(O, None, 'derm'+k.replace('_', '-'), D[k], 'tkanka', SKORA, [W], 'skora-dm', grupa='skora-dm')
kreska(O, 'linia graniczna dermatomów', 'obw_dermatomy', '_graniczna', W, 'skora-dm', nowa=dict(poziom=2, rodzaj='linia')); kreska(O, 'linia szczytowo-uszno-bródkowa', 'obw_dermatomy', '_linia', W, 'skora-dm')
O.dodaj_widok(W, 'dermatomy', az=16, tlo={**CICHO, 'skora-dm': 'pelny'}, zostan=['skora-dm'], napisow=30, podpisy=['dermatomy', 'linia graniczna dermatomów', 'linia szczytowo-uszno-bródkowa'], **KADR)
if __name__ == '__main__': O.zapisz()
