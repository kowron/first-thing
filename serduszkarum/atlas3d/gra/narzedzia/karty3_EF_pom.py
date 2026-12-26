#!/usr/bin/env python3
# KARTY3-EF: listy pominiętych tematów i usuniętych kart. Uruchom po karty3_EF_fakty.py: python3 -I karty3_EF_pom.py
import json, os
N = os.path.dirname(os.path.abspath(__file__)); TR = os.path.join(N, '..', 'tresc2')
F = json.load(open(os.path.join(TR, 'fakty_EF.json'), encoding='utf-8'))
pom = [f for f in F if f['karta'] == 'pominięte']
TEMATY = [
 ('ślinianki', 'Ogólne zadania śliny i ślinianek: smarowanie, amylaza, lizozym, egzokrynność, trzy pary, enzymy surowiczych, mucyny smarują', 'Wiedza ze szkoły (P1–P2); w kartach najwyżej pół zdania.',
  ['Główne zadanie ślinianek', 'Amylaza śliny', 'wydzielają lizozym jako', 'Ślina pochodzi z gruczołów', 'Są trzy pary dużych', 'Komórki surowicze wydzielają enzymy', 'Mucyny dają ślinie']),
 ('ślinianki', 'Sterowanie ślinieniem na poziomie matury i położenie przyusznicy przy uchu', 'Wiedza licealna (P2); zostały tylko szczegóły o objętości i składzie śliny.',
  ['pobudza autonomiczny układ', 'Pobudzenie przywspółczulne wywołuje', 'Pobudzenie współczulne hamuje', 'Hamowanie współczulne daje', 'Przyusznice leżą na policzku']),
 ('ślinianki', 'Zrąb dużych ślinianek: torebka, miąższ w płacikach, przegrody', 'Wstęp o ogólnym planie gruczołu; najmniej różnicuje odpowiedzi.',
  ['dużą śliniankę otacza torebka', 'Miąższ to jednostki', 'Płaciki oddzielają']),
 ('ślinianki', 'Naczynia i nerwy gruczołu: wnęka i splot wokół płacików', 'Temat poboczny; zostały włośniczki dostarczające płyn.',
  ['wchodzą przez wnękę', 'bogaty splot']),
 ('ślinianki', 'Przebieg przewodów i mięśnie okolicy z ryciny 16-1', 'Same opisy ryciny; na kolokwium o nie nie pytają.',
  ['przez mięsień żwacz', 'ma kilka przewodów', 'mięsień żuchwowo-gnykowy']),
 ('ślinianki', 'Wygląd preparatów z mikrofotografii: komórki tłuszczowe, barwienie HE, drobne przewody, mięśnie języka, chromatyna', 'Same podpisy rycin; na kolokwium o nie nie pytają.',
  ['skondensowaną chromatynę', 'często zawiera komórki tłuszczowe', 'Na mikrofotografiach przyusznicy', 'W HE pęcherzyki surowicze', 'odprowadzają wydzielinę z płacika', 'W preparacie podjęzykowej']),
 ('ślinianki', 'Termoregulacja u zwierząt i ogólnik o „innych białkach ochronnych”', 'Ciekawostka i ogólnik bez treści do sprawdzenia.',
  ['chłodzi ciało', 'inne białka ochronne']),
 ('trzustka', 'Podstawy z liceum: gruczoł mieszany, enzymy i zobojętnianie kwasu, zymogeny z liceum, enteropeptydaza i trypsyna, sok do dwunastnicy, kształt', 'Wiedza ze szkoły (P0–P2); w kartach najwyżej pół zdania.',
  ['gruczołem mieszanym', 'narządem wydłużonym', 'Enzymy trawienne wytwarzają', 'bezpośrednio do dwunastnicy', 'zobojętnia kwaśną', 'Enzymy trzustki to proteazy', 'nieczynne zymogeny: trypsynogen', 'przecina trypsynogen', 'uruchamia kaskadowo']),
 ('trzustka', 'Przewody i ujścia z ryciny 16-7: dwa przewody, bańka przy brodawce większej, zgięcie dwunastniczo-czcze', 'Opisy ryciny (anatomia), poboczne wobec histologii.',
  ['dwa przewody trzustkowe', 'schodzą się w bańce', 'zgięcie dwunastniczo']),
 ('trzustka', 'Drobiazgi o wyspach i tkance łącznej z rycin i powtórki: wielkość wysp, otoczenie wysp, fibroblasty, tkanka łączna z przewodami', 'Powtórki i podpisy rycin; wyspy to temat innego rozdziału.',
  ['Wyspy mają różną wielkość', 'Wyspy są otoczone', 'mało tkanki łącznej', 'która tworzy też torebkę']),
]
out, wziete = [], []
for narzad, temat, powod, frag in TEMATY:
    ids = []
    for fr in frag:
        t = [f['id'] for f in pom if fr in f['fakt'] and f['narzad'] == narzad]
        assert len(t) == 1, (fr, t)
        ids += t
    wziete += ids
    out.append({'narzad': narzad, 'temat': temat, 'powod': powod, 'fakty': ids})
assert sorted(wziete) == sorted(f['id'] for f in pom), set(f['id'] for f in pom) ^ set(wziete)
json.dump(out, open(os.path.join(TR, 'pominiete_EF.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

S = {}
for X in 'EF':
    for c in json.load(open(os.path.join(N, f'karty_{X}.przed_karty3.json'), encoding='utf-8')):
        S[c['id']] = c
U = [
 ('k-16-torebka-slinianek', 'temat mało ważny na kolokwium (ogólny zrąb gruczołu)', 'k-16-przewody-slinianek'),
 ('k-16-sluz-mucyny', 'powtórka: mucyny są w karcie o komórce śluzowej, ślinotok w karcie o suchości', 'k-16-komorki-sluzowe'),
 ('k-20-wyspy-gdzie', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
 ('k-20-wyspa', 'rozdz. 20, poza zakresem gry; o wyspach z rozdz. 16 mówi karta trzustki', 'k-16-trzustka'),
 ('k-20-komorki-a', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
 ('k-20-komorki-d', 'rozdz. 20; zostaje somatostatyna z tab. 15-1 w karcie trzustki', 'k-16-trzustka'),
 ('k-20-komorki-b', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
 ('k-20-naczynia-wyspy', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
 ('k-20-hormony-wyspy', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
 ('k-20-krew-z-wyspy', 'rozdz. 20, poza zakresem gry', 'k-16-trzustka'),
]
us = [{'id': i, 'zast': S[i].get('zast', [i]), 'powod': p, 'temat_zyje_w': t} for i, p, t in U]
json.dump(us, open(os.path.join(TR, 'usuniete_EF.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('pominięte tematy', len(out), 'faktów', len(wziete), 'usunięte karty', len(us))
