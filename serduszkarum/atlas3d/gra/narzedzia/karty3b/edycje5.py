p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r("wydłużone pęcherzyki łączą się z błoną komórkową.","te podłużne zbiorniki błony zlewają się z powierzchnią komórki.")
r("Uwolnione jony dostają się do miejscowego płynu śródmiąższowego (między komórkami tkanki łącznej)","Uwolnione jony trafiają do okolicznego płynu śródmiąższowego (między komórkami tkanki łącznej)")
r("Wśród nich rozproszone są enteroendokrynowe komórki G.","Pojedynczo tkwią między nimi komórki G, należące do układu dokrewnego.")
r("Również wydziela na drodze endokrynnej lub parakrynnej.","Jej hormon też może działać przez krew albo z bliska.")
r("na wydzielanie enzymów trawiennych, wody i elektrolitów (rozpuszczonych jonów) oraz na uczucie sytości.","na to, ile wypływa enzymów, wody i elektrolitów (rozpuszczonych jonów), a także na uczucie sytości.")
r("Drugi mechanizm to słabsze wytwarzanie lub wydzielanie śluzu i jonów wodorowęglanowych.","Drugi mechanizm polega na tym, że śluzu i HCO3- powstaje albo wypływa zbyt mało.")
r("Stanowią najczęstszy rodzaj guzów nowotworowych żołądka i jelita cienkiego i mogą dorastać do dużych rozmiarów.","W żołądku i jelicie cienkim żaden inny typ nowotworu nie trafia się częściej, a mięśniaki potrafią urosnąć bardzo duże.")
r("Wyniki sekcji zwłok sugerują, że błona mięśniowa żołądka może je zawierać nawet u połowy ludzi po pięćdziesiątce.","Wyniki sekcji zwłok wskazują, że po pięćdziesiątce nawet co druga osoba może je mieć w mięśniówce żołądka.")
open(p,'w',encoding='utf-8').write(s)
