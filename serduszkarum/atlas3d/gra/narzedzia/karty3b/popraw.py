# -*- coding: utf-8 -*-
# poprawki poziomów i przydziału po granica.md
exec(open('fakty.py', encoding='utf-8').read())
def zm(pocz, karta=None, poziom=None, waga=None):
    hit = [i for i, x in enumerate(F) if x[2].startswith(pocz)]
    assert len(hit) == 1, (pocz, len(hit))
    i = hit[0]; st, g, fk, w, p, k = F[i]
    F[i] = (st, g, fk, waga or w, poziom or p, karta or k)
P = 'pominięte'
# P2 wg granica.md
zm("Błonę śluzową przełyku pokrywa", P, "P2")
zm("W przełyku wyraźnie widać", "k-przelyk-gruczoly")
zm("Tylko dystalna część przełyku", "k-przelyk-gruczoly")
zm("Odcinek z błoną surowiczą", "k-przelyk-gruczoly")
zm("Reszta przełyku ma przydankę", "k-przelyk-gruczoly")
zm("CCK pobudza wydzielanie", P, "P2")
zm("Sekretyna pobudza wydzielanie", P, "P2")
zm("Gastryna pobudza wydzielanie kwasu", P, "P2")
zm("Komórki okładzinowe wydzielają też czynnik", P, "P2")
zm("Czynnik wewnętrzny jest niezbędny", P, "P2")
zm("Ziarnistości zawierają nieaktywne", P, "P2")
zm("Powierzchnię błony śluzowej żołądka pokrywa", P, "P2")
zm("Mięśniówka żołądka ma trzy", P, "P2")
# pepsyna i lipaza zostają na karcie komórki głównej
for t in ["Pepsyny to endoproteazy","Pepsyny mają największą","Komórki główne wytwarzają też lipazę","Lipaza żołądkowa trawi"]:
    zm(t, "k-glowna")
zm("Komórki wydzielnicze gruczołów są rozmieszczone", "k-gruczoly-dna")
zm("Wpust to wąska strefa", "k-wpust-granica")
zm("Wpust ma 1,5-3 cm", "k-wpust-granica")
for t in ["Rzadko je widać","Można je uwidocznić w TEM","Stąd nazwy: chromatofilne","Wykrywa się je immunohistochemicznie"]:
    zm(t, P)
for t in ["Większość przetwarza aminy","APUD oznacza","Są częścią rozproszonego układu"]:
    zm(t, "k-dokrewne-typy")
zm("Komórka typu zamkniętego (z gęstymi", P)
zm("Schemat: komórka G wydziela", P, "P2")
F.append(("348","podsumowanie s. 348: warstwy przewodu","Błona surowicza jest pokryta mezotelium (nabłonkiem surowiczym).",2,"P4","k-przelyk-gruczoly"))
F.append(("348","podsumowanie s. 348: przełyk","Za połączeniem nabłonek walcowaty wpukla się w blaszkę właściwą w liczne rozgałęzione gruczoły cewkowe.",2,"P4","k-wpust-granica"))
# --- po projekcie świata (nowe miejsca) i granicy v2
zm("Stąd nazwy: chromatofilne", "k-dokrewne-nazwy")
zm("Można je uwidocznić w TEM", "k-dokrewne-nazwy")
for t in ["Większość przetwarza aminy","APUD oznacza","Są częścią rozproszonego układu"]:
    zm(t, "k-dokrewne-nazwy")
zm("Schemat: komórka powierzchniowa daje zasadowy", P)
zm("Sekretyna pobudza wydzielanie", "k-dokrewne-is", "P3")
for t in ["Nabłonek wpukla się głęboko","Każdy dołek otwiera się","Dołki prowadzą do długich","Gruczoły powstają z rozgałęzień"]:
    zm(t, "k-dolki-zoladkowe")
for t in ["HCO3- jest transportowany z podstawnej","Komórki okładzinowe oddają wodorowęglany","HCO3- wychodzi z komórki w wymianie","HCO3- z podstawy komórki","Część HCO3- wychwytują"]:
    zm(t, "k-wymiennik")
for t in ["W komórce spoczynkowej pod błoną","W spoczynku krótkie kanaliki","Po stymulacji pęcherzyki wtapiają","Długa aktywność może zwiększać","Liczne mitochondria dają"]:
    zm(t, "k-spoczynek-okladzinowej")
for t in ["Rakowiaki to guzy","Objawy rakowiaka","Serotonina zwiększa motorykę","Przewlekle wysoka serotonina"]:
    zm(t, "k-rakowiak")
for t in ["Komórki enteroendokrynowe są też w śluzówce jelit","Po pobudzeniu uwalniają","Hormony te regulują perystaltykę","Regulują wydzielanie enzymów","Komórki DNES uwalniają hormony peptydowe"]:
    zm(t, "k-dwie-drogi")
zm("Część HCO3- wychwytują", "k-zoladek-nablonek")
for t in ["Na obrazie SEM dołki otaczają","Dołek rozgałęzia się na kilka"]:
    zm(t, "k-dolki-zoladkowe")
# --- procent pominiętych żołądka: obrazy mikroskopowe i nazewnictwo histochemiczne w całości
for t in ["Na obrazie SEM dołki otaczają","Dołek rozgałęzia się na kilka","Można je uwidocznić w TEM","Stąd nazwy: chromatofilne"]:
    zm(t, P)
for t in ["Większość przetwarza aminy","APUD oznacza","Są częścią rozproszonego układu"]:
    zm(t, "k-dokrewne-typy")
