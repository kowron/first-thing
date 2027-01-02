"""WSPÓLNA PODSTAWA MÓZGOWIA: półkule podzielone na zakręty, istota biała, komory, wzgórze, spoidła, pień i móżdżek. Jedna dla wszystkich okolic mózgowia; w okolicy wystarczy widok=dict(podstawa=True, …).

Kształty: dane/nerwy/bryly/mozgowie_podstawa.npz (liczy je narzedzia/mozgowie_podstawa.py). Ten plik tylko nadaje im nazwy z rejestru, materiały i grupy do użycia w tlo=:
  kora – wszystkie zakręty · istota-biala – rdzeń półkuli · mozdzek · pien (śródmózgowie, odnogi, most, rdzeń przedłużony) · komory (wszystkie) · k-przekroj – ściana półkuli pośrodku, tam, gdzie obie się łączą
Bryły „k-…” to płaty jednej powierzchni: można je dowolnie łączyć i nazywać od nowa w swojej okolicy (O.z_podstawy)."""
from _wspolne import *
from nerwy import *
O = Okolica('mozgowie_podstawa', 'Wspólna podstawa mózgowia')
B = wczytaj_bryly('mozgowie_podstawa', pelne=True); P = dict(paczka='mozgowie')
kora = lambda i: O.bryla(None, **B[i], bryla_=i, mat='mozg', strona='L+P', czesc=True, grupa='kora', zr='allen', **P)

# zakręty: nazwa → płaty powierzchni
for nz, L in {
    'zakręt przedśrodkowy': ['k-zakret-przedsrodkowy'], 'zakręt czołowy górny': ['k-zakret-czolowy-gorny', 'k-biegun-czolowy'], 'zakręt czołowy środkowy': ['k-zakret-czolowy-srodkowy'], 'zakręt czołowy dolny': ['k-czesc-wieczkowa', 'k-czesc-trojkatna', 'k-wieczko-czolowe', 'k-czesc-oczodolowa'], 'zakręt czołowy przyśrodkowy': ['k-zakret-czolowy-przysrodkowy'], 'zakręt prosty': ['k-zakret-prosty'], 'zakręty oczodołowe': ['k-zakrety-oczodolowe'],
    'płacik okołośrodkowy': ['k-placik-okolosrodkowy'], 'zakręt zaśrodkowy': ['k-zakret-zasrodkowy', 'k-wieczko-ciemieniowe'], 'płacik ciemieniowy górny': ['k-placik-ciemieniowy-gorny'], 'zakręt nadbrzeżny': ['k-zakret-nadbrzezny'], 'zakręt kątowy': ['k-zakret-katowy'], 'przedklinek': ['k-przedklinek'],
    'zakręt skroniowy górny': ['k-zakret-skroniowy-gorny'], 'zakręt skroniowy środkowy': ['k-zakret-skroniowy-srodkowy'], 'zakręt skroniowy dolny': ['k-zakret-skroniowy-dolny'], 'zakręty skroniowe poprzeczne': ['k-zakrety-skroniowe-poprzeczne'], 'zakręt potyliczno-skroniowy przyśrodkowy': ['k-zakret-wrzecionowaty'],
    'klinek': ['k-klinek'], 'zakręt językowaty': ['k-zakret-jezykowaty'], 'zakręt potyliczny górny': ['k-zakret-potyliczny-gorny', 'k-biegun-potyliczny'], 'zakręt potyliczny dolny': ['k-zakret-potyliczny-dolny'], 'zakręt potyliczny środkowy': ['k-zakret-potyliczny-srodkowy'], 'zakręt potyliczno-skroniowy boczny': ['k-zakret-potyliczno-skroniowy-boczny'], 'zakręt przykrańcowy': ['k-zakret-przykrancowy'], 'zakręt okalający': ['k-zakret-okalajacy'], 'zakręt półksiężycowaty': ['k-zakret-polksiezycowaty'],
    'zakręt obręczy': ['k-zakret-obreczy', 'k-ciesn-zakretu-obreczy'], 'zakręt hipokampa': ['k-zakret-hipokampa', 'k-hak'], 'pole podspoidłowe': ['k-pole-podspoidlowe'], 'wyspa': ['k-wyspa'],
}.items(): [kora(i) for i in L]; O.z_podstawy(nz, *L)
O.bryla(None, **B['k-przekroj'], bryla_='k-przekroj', mat='biala', strona='L+P', czesc=True, grupa='kora', zr='allen', **P)

# wnętrze
O.bryla('istota biała półkul', **B['istota-biala'], bryla_='istota-biala', mat='biala', strona='L+P', zr='allen', czesc=True, paczka='mozgowie-istota-biala')
S = dict(zr='allen', paczka='mozgowie-srodek')
for nz, sk in (('róg przedni komory bocznej', None), ('część środkowa komory bocznej', None), ('trójkąt komory bocznej', None), ('róg tylny komory bocznej', None), ('róg dolny komory bocznej', None)): O.bryla(nz, **B[slug(nz)], mat='plyn', strona='L+P', czesc=True, grupa='komory', **S)
O.bryla('komora trzecia', **B['komora-trzecia'], mat='plyn', strona='S', barwa='#5FB4D6', grupa='komory', **S)
O.bryla('wzgórze', **B['wzgorze'], mat='jadro', barwa='#8C8CEC', strona='L+P', czesc=True, **S); O.bryla('poduszka wzgórza', **B['poduszka-wzgorza'], mat='jadro', barwa='#8C8CEC', strona='L+P', czesc=True, **S)
O.bryla('ciało modzelowate', **B['cialo-modzelowate'], mat='wlokna', strona='S', **S); O.bryla('hipokamp', **B['hipokamp'], mat='jadro', barwa='#B4A9F1', strona='L+P', **S); O.bryla('sklepienie', **B['sklepienie'], mat='wlokna', strona='S', prazki='przod-tyl', barwa='#FFE9C2', **S); O.bryla('spoidło przednie', **B['spoidlo-przednie'], mat='wlokna', strona='S', **S)

# z brył naszej postaci (BodyParts3D 4.0): pień, móżdżek i to, do czego dochodzą nerwy
N = dict(zr='bp3d', paczka='mozgowie-pien')
O.bryla('śródmózgowie', **B['srodmozgowie'], mat='mozg', strona='S', grupa='pien', **N); O.bryla('odnogi mózgu', **B['odnogi-mozgu'], mat='mozg', strona='L+P', grupa='pien', **N); O.bryla('most', **B['most'], mat='mozg', strona='S', grupa='pien', **N); O.bryla('rdzeń przedłużony', **B['rdzen-przedluzony'], mat='mozg', strona='S', grupa='pien', **N)
O.bryla(None, **B['mozdzek'], bryla_='mozdzek-bryla', mat='mozg', strona='S', grupa='mozdzek', **N); O.z_podstawy('móżdżek', 'mozdzek-bryla', strona='S', poziom=1); O.bryla('komora czwarta', **B['komora-czwarta'], mat='plyn', strona='S', barwa='#7FD0E2', grupa='komory', **N); O.bryla('wodociąg mózgu', **B['wodociag-mozgu'], mat='plyn', strona='S', barwa='#5FB4D6', grupa='komory', **N)
O.bryla('pasmo wzrokowe', **B['pasmo-wzrokowe'], mat='wlokna', strona='L+P', prazki='przod-tyl', **N); O.bryla('skrzyżowanie wzrokowe', **B['skrzyzowanie-wzrokowe'], mat='wlokna', strona='S', prazki='przod-tyl', **N)
# lekka szklana skorupa (bryly/szklo.npz, liczy _drogi_robocze/licz_szklo.py): tło po wybraniu struktury – silnik podmienia nią blade bryły podstawy – i szkło w okolicach dróg
for i, b in wczytaj_bryly('szklo', pelne=True).items(): O.bryla(None, **b, bryla_=i, mat='mozg', strona='L+P' if i == 'szklo-kora' else 'S', grupa=i, zr='allen' if i == 'szklo-kora' else 'bp3d', paczka='mozgowie' if i == 'szklo-kora' else 'mozgowie-pien', czesc=True)
if __name__ == '__main__': O.zapisz()
