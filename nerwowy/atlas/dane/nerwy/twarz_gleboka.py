"""Szczęka, żuchwa i język – okolice głębokie twarzy (t. V, s. 180–207)."""
from _wspolne import *
from nerwy import *
from _obwod import CICHO, dodaj
from _bryly_wspolne import wczytaj_tk
from pathlib import Path
# lewa połowa głowy bez łuku jarzmowego i gałęzi żuchwy; kanał podoczodołowy i kanał żuchwy otwarte od boku. Bryły liczy _obwod_robocze/licz_szczeka.py
NG = ['nerw-trojdzielny', 'zwoj-troisty', 'nerw-szczekowy', 'nerw-jarzmowy', 'nerw-podoczodolowy', 'nerw-zuchwowy', 'galaz-oponowa-nerwu-zuchwowego', 'nerw-zebodolowy-dolny', 'nerw-brodkowy', 'nerw-jezykowy', 'nerw-policzkowy', 'nerw-uszno-skroniowy', 'nerw-zwaczowy', 'nerw-zuchwowo-gnykowy', 'zwoj-skrzydlowo-podniebienny']
O = Okolica('twarz_gleboka', 'Szczęka, żuchwa i język – okolice głębokie twarzy', widok=dict(kr='Szczęka i język', cel=(26, -128, 1478), szer=136, wys=128, tel=dict(cel=(26, -128, 1478), szer=165, wys=128), az=78, el=6, bok='L', naturalne=1, tkanka=True, gleb=False, trwaly=1, stoj=1, zostan=['szcz'], poziom=4, napisow=10,
    podpisy=['nerw szczękowy', 'nerw żuchwowy', 'nerw podoczodołowy', 'nerw językowy', 'nerw zębodołowy dolny', 'nerw policzkowy', 'nerw uszno-skroniowy', 'nerw jarzmowy', 'nerw żuchwowo-gnykowy', 'nerw żwaczowy', 'nerw bródkowy']),
    tlo={**CICHO, **dict.fromkeys(NG, 'pelny'), 'szcz': 'pelny', 'skrzydlowy-przysrodkowy': 'pelny', 'jezyk': 'pelny'})
b_ = wczytaj_tk('szczeka'); O.obraz((Path(__file__).parent/'bryly/szczeka_obraz.webp').read_bytes(), .2)
for k, c1, c2, mk in (('kosc', '#E6D9BF', '#C9A07E', .22), ('zuchwa', '#E6D9BF', '#C9A07E', .22), ('ciecie', '#E6D9BF', None, .4), ('zeby-g', '#EFE6D2', None, .9), ('zeby-d', '#EFE6D2', None, .9)): dodaj(O, None, 'szcz-'+k, b_[k], 'tkanka', c1, ['calosc'], 'szczeka', c2, grupa='szcz', strona='L', mk=mk)
M = O.z_modelu
# ——— V (s. 180–207) ———
ZT = (21, -87.5, 1517)
M('nerw szczękowy', ['Trunk of left maxillary nerve'], start=(21, -84, 1519), od=('nerw trójdzielny', 1.), r=(1.45, 1.25), poziom=2, wlokna='c', s_='190–196', seg='V', skr='n. szczękowy (V2)', obetnij=(7, 44))
O.nerw('nerw jarzmowy', [(18.6, -123, 1517.8), (21, -127, 1515.4), (24.6, -131.5, 1513.8), (29, -136.3, 1513), (33.6, -141.3, 1513.4), (37.6, -145.2, 1514.4), (41, -148.2, 1515), (44, -148.6, 1514.6)], od=('nerw szczękowy', .8), r=(.8, .6), poziom=3, wlokna='c', s_='190–191', seg='V', w_kosci=[(.9, 1)], omin=False)                    # szczelina oczodołowa dolna, ściana boczna oczodołu, otwór jarzmowo-oczodołowy
M('nerw żuchwowy', ['Left mandibular nerve'], start=(21, -84, 1519), od=('nerw trójdzielny', 1.), r=(1.6, 1.3), poziom=2, wlokna='rc', s_='198–207', seg='V', skr='n. żuchwowy (V3)', obetnij=(7, 22), miesnie=['zwacz', 'skroniowy', 'skrzydlowy-boczny', 'skrzydlowy-przysrodkowy', 'zuchwowo-gnykowy', 'dwubrzuscowy', 'naprezacz-podniebienia'])
O.nerw('gałąź oponowa nerwu żuchwowego', [(28, -99.5, 1499.5), (29.4, -97.2, 1501), (29.4, -96.5, 1506), (30.5, -96.5, 1511.5), (35, -100, 1513.5), (41, -105, 1518)], od=('nerw żuchwowy', .7), r=(.55, .35), w_kosci=[(.25, .55)], poziom=4, seg='V', s_='198', wlokna='c', omin=False)
M('nerw zębodołowy dolny', ['Trunk of left inferior alveolar nerve'], start=(38, -113, 1481), od=('nerw żuchwowy', 1.), r=(1.05, .7), poziom=2, wlokna='rc', s_='203–204', seg='V', w_kosci=[(.28, 1)])
M('nerw językowy', ['Trunk of left lingual nerve'], start=(37, -114, 1478), od=('nerw żuchwowy', 1.), r=(1.05, .6), poziom=2, wlokna='cs', s_='200–202', seg='V')
M('nerw policzkowy', ['Left buccal nerve'], start=(35, -108, 1496), od=('nerw żuchwowy', .6), r=(.75, .4), poziom=3, wlokna='c', s_='199–200', seg='V')
M('nerw żwaczowy', ['Left masseteric nerve'], start=(37, -110, 1493), od=('nerw żuchwowy', .65), r=(.7, .4), poziom=4, wlokna='r', s_='199', seg='V', miesnie=['zwacz'])
M('nerw żuchwowo-gnykowy', ['Trunk of left mylohyoid nerve'], start=(37, -111, 1473), od=('nerw zębodołowy dolny', .15), r=(.6, .4), poziom=4, wlokna='r', s_='204', seg='V', miesnie=['zuchwowo-gnykowy', 'dwubrzuscowy'], galezie=False)
if __name__ == '__main__': O.zapisz()
