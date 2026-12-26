# -*- coding: utf-8 -*-
"""KARTY2-B: lista twierdzeń dodanych ponad Junqueirę (s. 314-335) – do kontroli merytorycznej."""
import json, pathlib
D = {
 'k-przelyk-wejscie': ['rak przełyku łatwiej nacieka sąsiednie narządy z braku surowiczej'],
 'k-przelyk-nablonek': ['zasadochłonna warstwa podstawna i złuszczanie', 'desmosomy, cytokeratyny, brodawki tkanki łącznej', 'mięśnie blaszki mięśniowej głównie podłużne', 'taki sam typ nabłonka: większość jamy ustnej i pochwa'],
 'k-przelyk-gruczoly': ['obraz komórki śluzowej i surowiczej w HE', 'gruczoły w podśluzówce typowo tylko w przełyku i dwunastnicy (Brunnera)', 'nabłonek przewodu; rola śliny'],
 'k-przelyk-polykanie': ['cechy włókna szkieletowego i gładkiego', 'nerw błędny i ośrodek połykania w rdzeniu przedłużonym', 'achalazja'],
 'k-przelyk-refluks': ['zwieracz czynnościowy + przepona; czynniki ryzyka', 'komórki kubkowe, błękit alcjanowy, dysplazja, rak gruczołowy'],
 'k-wpust-granica': ['linia Z i obraz endoskopowy', 'częste nadżerki tuż nad granicą', 'ciągłość blaszki mięśniowej'],
 'k-gruczoly-wpustowe': ['śluz jako bufor przed przełykiem', 'pojedyncze komórki dokrewne w gruczołach wpustowych'],
 'k-zoladek-witaj': ['amylaza unieczynniana przez kwas; denaturacja i działanie bakteriobójcze', 'wchłanianie alkoholu i leków', 'pojemność ponad 1 l; tłuste dania opóźniają opróżnianie'],
 'k-zoladek-warstwy': ['więzadła i sieci przy krzywiznach; fałdy jako zapas pojemności'],
 'k-zoladek-nablonek': ['PAS, obwódki zamykające, prostaglandyny, MUC5AC, gradient pH w żelu'],
 'k-zoladek-ciesn': ['figury podziału i wygląd komórek niezróżnicowanych', 'cytostatyki', 'metaplazja jelitowa'],
 'k-gruczoly-dna': ['obraz cewek na skrawku prostopadłym i skośnym; wąskie światło'],
 'k-zoladek-blaszka-wlasciwa': ['fibroblasty', 'rak śródśluzówkowy', 'grudki chłonne a H. pylori', 'skurcze blaszki mięśniowej opróżniają cewki'],
 'k-zoladek-podsluzowka': ['histamina i heparyna w komórkach tucznych', 'Meissner: wydzielanie i przepływ; neurony i glej w zwojach; nerw błędny/włókna współczulne', 'obrzęk, unoszenie polipa, znaczenie nacieku'],
 'k-zoladek-miesniowka': ['GIST i komórki Cajala (korekta zdania podręcznika o mięśniakach)'],
 'k-okladzinowa': ['mało szorstkiej siateczki', 'wypuklanie ku blaszce właściwej, wąski dostęp do światła', 'określenie „jajko sadzone”'],
 'k-kanalik': ['pompy H+/K+ w tubulowezykułach i powrót błony', 'filamenty aktynowe mikrokosmków'],
 'k-kwas-etapy': ['pH ok. 1–2', 'przypływ zasadowy (krew i mocz)', 'inhibitory pompy protonowej (omeprazol)'],
 'k-pobudzenie': ['receptory M3, CCK-B, H2; Ca2+ i cAMP; komórki ECL', 'blokery H2 (famotydyna)', 'fazy głowowa, żołądkowa, jelitowa'],
 'k-czynnik-wewnetrzny': ['kubilina, końcowy odcinek jelita krętego', 'megaloblasty, zapasy wątrobowe, objawy nerwowe', 'niedokrwistość złośliwa, przeciwciała, hipergastrynemia, leczenie', 'dieta wegańska, resekcja'],
 'k-glowna': ['pobudzenie: ACh, sekretyna, CCK, niskie pH; egzocytoza', 'zymogen chroni komórkę; lipaza kwasooporna'],
 'k-dokrewne-ec': ['guzy neuroendokrynne; zespół rakowiaka i przerzuty do wątroby', '5-HIAA; większość serotoniny organizmu z komórek EC', 'skupienie ziaren przy podstawie'],
 'k-dokrewne-nazwy': ['chromogranina A, synaptofizyna', 'brunatnienie z solami chromu'],
 'k-odzwiernik-zwieracz': ['gruczoły Brunnera, przerostowe zwężenie odźwiernika', 'porcjowanie i hamowanie opróżniania'],
 'k-gruczoly-odzwiernikowe': ['lizozym i peptydoglikan; rola MALT', 'MUC6; H. pylori w okolicy odźwiernika; wycinki'],
 'k-dokrewne-g': ['bodźce wydzielania gastryny; sprzężenie zwrotne', 'gastrinoma (Zollinger-Ellison)', 'troficzne działanie gastryny'],
 'k-dokrewne-typy': ['pochodzenie z komórek macierzystych nabłonka, nie z grzebienia nerwowego'],
 'k-zoladek-wrzody': ['nadżerka a wrzód; ureaza; ryzyko raka i chłoniaka MALT', 'COX; diagnostyka; krwawienie i perforacja'],
 'k-dokrewne-is': ['bodźce; pH ok. 4,5; pierwszy odkryty hormon; celiakia', 'wzajemne wzmacnianie, sytość przez nerw błędny, typ otwarty'],
 'k-dokrewne-kmo': ['efekt inkretynowy', 'wędrujący kompleks mioelektryczny co 90–120 min', 'erytromycyna'],
 'k-dokrewne-ln': ['hamulec krętniczy; hamowanie glukagonu', 'DPP-4, semaglutyd, operacje bariatryczne; bodźce komórek L'],
}
cel = pathlib.Path(__file__).resolve().parent.parent / 'tresc2'
K = {c['id'] for c in json.load(open(cel / 'karty_B.json', encoding='utf-8')) if c['zr'] == 'J'}
assert set(D) <= K, set(D) - K
json.dump([dict(karta=k, uwaga='wiedza ogólna, nie z Junqueiry s. 314–335 – do kontroli', twierdzenia=v) for k, v in D.items()],
          open(cel / 'spoza_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(D), 'kart z dopiskami;', sum(map(len, D.values())), 'pozycji')
