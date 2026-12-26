# -*- coding: utf-8 -*-
# dopiski: id -> [(nagłówek akapitu, zdanie dopisane na końcu)]; kr -> zamiany
p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
exec(s)
D = {
'k-przelyk-gruczoly': [('Gruczoły przełykowe', 'Są one właściwymi gruczołami ściany, w odróżnieniu od dużych skupisk leżących przy samym żołądku.')],
'k-przelyk-polykanie': [('Trzy odcinki', 'Podział dotyczy błony mięśniowej, a nie mięśniówki blaszki błony śluzowej, która w przełyku jest gładka.')],
'k-przelyk-refluks': [('Kiedy to choroba', 'Uszkodzenie nie jest więc jednorazowym oparzeniem, lecz skutkiem długotrwałego, powtarzającego się zarzucania.'), ('Szczegóły na kolokwium', 'Sama zgaga to jeszcze nie przełyk Barretta.')],
'k-wpust-granica': [('Ostra linia', 'To właśnie ta nagła zamiana pozwala w preparacie wskazać miejsce, gdzie kończy się jeden narząd, a zaczyna drugi.')],
'k-zoladek-nablonek': [('Przed czym chroni', 'Wrzody mogą powstać wszędzie tam, gdzie obrona ze śluzu i wodorowęglanów przegrywa z atakiem.')],
'k-dolki-zoladkowe': [('Studnie w nabłonku', 'W preparacie przekrojowym wyglądają jak wąskie, ustawione obok siebie wcięcia od strony światła.'), ('Od dołka do gruczołu', 'W dnie i trzonie to właśnie tych rurek jest w śluzówce najwięcej.')],
'k-szyjka-sluzowe': [('Dojrzewanie w drodze', 'Zanim trafią na powierzchnię, są więc jednocześnie zapasem następców i czynnymi komórkami wydzielniczymi.')],
'k-zoladek-ciesn': [('Jak pracują', 'Jedna komórka macierzysta stoi więc u początku całego nabłonka żołądka, od śluzowej powierzchni po komórki wydzielające kwas i enzymy.'), ('Szczegóły na kolokwium', 'Nazwy „cieśń” i „szyjka” wskazują ten sam wąski rejon.')],
'k-gruczoly-dna': [('Ile miejsca zajmują', 'Gruczoły są długie i cewkowe, a przez grubość blaszki właściwej przechodzą w całości.')],
'k-okladzinowa': [('Gdzie jej szukać', 'W przekroju szyjki komórki te widać na przemian z małymi komórkami śluzowymi.')],
'k-kanalik': [('Las mikrokosmków', 'W preparacie z mikroskopu elektronowego wygląda to jak gęsta szczotka wypełniająca jamę.'), ('Do czego to służy', 'Pompy te wyrzucają protony, z których w świetle powstaje kwas solny, więc im więcej błony, tym sprawniejsza produkcja.')],
'k-spoczynek-okladzinowej': [('W spoczynku', 'Aktywność komórki zmienia więc jej ultrastrukturę w sposób widoczny w mikroskopie elektronowym.'), ('Po sygnale', 'Po tej przebudowie komórka wygląda jak czynny narząd wydzielniczy z mnóstwem wypustek.')],
'k-kwas-etapy': [('Protony na zewnątrz', 'Energię dla tej pracy dają przede wszystkim liczne mitochondria.')],
'k-wymiennik': [('Antyport', 'Działa więc jak obrotowe drzwi, przez które w jedną stronę wychodzi zasadowy jon, a w drugą wchodzi chlorek.'), ('Po co to błonie śluzowej', 'Część tych jonów przechwytują jeszcze powierzchniowe komórki śluzowe i podnoszą nimi pH swojego śluzu.')],
'k-pobudzenie': [('Trzy włączniki', 'Komórka odbiera więc sygnały nerwowe i chemiczne jednocześnie.'), ('Skąd płyną hamulce', 'Sekretyna poza kwasem hamuje jeszcze opróżnianie żołądka, a GLP-1 tłumi głód.')],
'k-czynnik-wewnetrzny': [('Co je niszczy', 'Sam kwas też wtedy powstaje słabiej, bo produkuje go ta sama komórka.')],
'k-dokrewne-ec': [('W żołądku', 'Dno żołądka to więc miejsce, gdzie pojedyncze komórki serotoninowe kryją się na samym dole cewek.'), ('Szczegóły na kolokwium', 'Serotonina to 5-hydroksytryptamina – obie nazwy mogą pojawić się w odpowiedziach. Substancja P jest drugim produktem tych komórek, często pomijanym w zadaniach.'), ('Zasięg', 'Te same komórki opisuje się też jako enterochromafinowe, o czym mówi karta o nazwach.')],
'k-rakowiak': [('Skąd się bierze', 'Objawy rakowiaka to więc objawy przesadzonego działania zwykłego hormonu przewodu pokarmowego.'), ('Objawy z jelit', 'Ruch treści w jelicie jest wtedy szybszy niż zwykle.')],
'k-dokrewne-nazwy': [('Skąd barwy w nazwie', 'Nazwy mówią więc o tym, czym komórkę wykryto, a nie o tym, jaki hormon robi.'), ('APUD', 'Określenie to obejmuje dużą część komórek dokrewnych, a nie wyłącznie te z żołądka.')],
'k-gruczoly-odzwiernikowe': [('Miejsce', 'Na granicy z jelitem stoi zwieracz utworzony przez zgrubiałą środkową warstwę mięśniówki.')],
'k-dokrewne-typy': [('Kim są', 'Ich hormony wpływają na ruchy przewodu i wydzielanie soków.'), ('Typ otwarty', 'Wiadomość o składzie treści dociera do niej więc wprost ze światła.')],
'k-dwie-drogi': [('Co regulują', 'Te same sygnały pozwalają jednym odcinkom przewodu wpływać na pracę innych.'), ('Szczegóły na kolokwium', 'Skutki obejmują zarówno ruch, jak i wydzielanie – żadne z nich nie jest jedynym.')],
'k-dokrewne-g': [('Komórki G', 'Taki kontakt ze światłem pozwala im odbierać informacje o zawartości gruczołu.'), ('Komórki D', 'Jej hormon nie działa więc jak sygnał wysyłany daleko, lecz jak głos dla najbliższych sąsiadów.')],
'k-zoladek-wrzody': [('Czym jest', 'Śluzówkę przełyku, żołądka i jelita dzieli więc wspólne ryzyko, gdy przewaga jest po stronie czynników niszczących.'), ('Za dużo ataku', 'Wszystkie te przyczyny albo dodają agresji, albo osłabiają osłonę.')],
'k-zoladek-podsluzowka': [('Z czego jest', 'W małym powiększeniu widać ją jako jasne, luźne pole pod gęstą błoną śluzową.'), ('Fałdy', 'Są to fałdy błony śluzowej i podśluzowej, widoczne gołym okiem w pustym narządzie.'), ('Kto w niej mieszka', 'To ta sama warstwa, która wypełnia środek każdego fałdu.')],
'k-zoladek-miesniowka': [('Układ warstw', 'Ich rytmiczne skurcze mieszają treść, lecz o tym wiesz już ze szkoły.'), ('Zwieracz', 'W tym miejscu kończy się żołądek i zaczyna dwunastnica.'), ('Mięśniaki', 'Są to więc zmiany częste, choć łagodne.')],
'k-dokrewne-is': [('Dwie komórki jelita', 'Ich hormony wędrują następnie do narządów pomocniczych trawienia i do samego żołądka.'), ('Trzustka i pęcherzyk', 'Obie substancje dopasowują więc wydzielanie soków do tego, co trafiło do jelita.')],
'k-dokrewne-kmo': [('Komórki K', 'Znamy go także jako sygnał z jelita, który przygotowuje trzustkę na wchłanianie pokarmu.'), ('Komórki Mo', 'Jest to więc hormon od ruchu, podobnie jak serotonina z komórek EC.')],
'k-dokrewne-ln': [('Komórki L', 'Komórka L jest więc ciekawym przykładem: jeden typ komórki daje dwa różne hormony o częściowo wspólnym działaniu.'), ('Szczegóły na kolokwium', 'Peptyd YY wpływa na wodę i elektrolity w jelicie grubym, czyli w okrężnicy, a nie w żołądku.'), ('Komórki N', 'Z trzech wymienionych hormonów tylko neurotensyna ma jedno działanie.')],
}
for kid, lst in D.items():
    d = K[kid]; akapity = d['wi'].split('\n\n')
    for nag, zd in lst:
        idx = [i for i, a in enumerate(akapity) if a.split('\n')[0] == '## ' + nag]
        assert len(idx) == 1, (kid, nag, [a.split('\n')[0] for a in akapity])
        i = idx[0]; akapity[i] = akapity[i] + ' ' + zd
    nowy = '\n\n'.join(akapity)
    old = d['wi']
    # podmiana w źródle: akapit po akapicie
    for a, b in zip(old.split('\n\n'), akapity):
        if a != b:
            ta = a.split('\n', 1)[1]; tb = b.split('\n', 1)[1]
            assert s.count(ta) == 1, (kid, ta[:60], s.count(ta)); s = s.replace(ta, tb)
# kr
def r(a, b):
    global s
    assert s.count(a) == 1, (a, s.count(a)); s = s.replace(a, b)
r("kr='To duża, często piramidalna komórka z okrągłym jądrem pośrodku i mocno kwasochłonną cytoplazmą pełną mitochondriów.", "kr='To duża, owalna albo piramidalna komórka z okrągłym jądrem pośrodku i mocno kwasochłonną cytoplazmą, pełną mitochondriów.")
r("Przeciwnie działa cała grupa hormonów z przewodu pokarmowego.", "Przeciwnie, czyli jako hamulec, działa cała grupa hormonów z jelit, a somatostatyna wycisza sąsiednie komórki.")
r("Bez tej glikoproteiny witamina B12 słabo się wchłania i rozwija się niedokrwistość megaloblastyczna.", "Bez tej glikoproteiny witamina B12 słabo wchłania się w jelicie cienkim i rozwija się niedokrwistość megaloblastyczna.")
r("Mają zasadochłonną cytoplazmę z obfitą siateczką szorstką i ziarna przy szczycie.", "Mają zasadochłonną cytoplazmę z obfitą siateczką szorstką oraz ziarna zebrane przy szczycie.")
open(p, 'w', encoding='utf-8').write(s)
