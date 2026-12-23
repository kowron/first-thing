p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def po(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,a+' '+b)
po("W przekroju szyjki komórki te widać na przemian z małymi komórkami śluzowymi.","Duże różowe profile wyraźnie odcinają się od sąsiadek o innym zabarwieniu.")
po("Komórka nie magazynuje więc gotowego kwasu w swoim wnętrzu.","Gotowy HCl trafia od razu do światła gruczołu, a stamtąd przez dołek na powierzchnię.")
po("Komórka odbiera więc sygnały nerwowe i chemiczne jednocześnie.","Parakrynnie znaczy tu, że nadawca sygnału siedzi w tej samej błonie śluzowej.")
po("Motylina i hormony komórek EC wpływają na ruchy jelit, a nie na wydzielanie kwasu.","Somatostatyna nie należy do włączników, jej rola to wyciszanie sąsiadek.")
po("Skutkiem takiego skurczu bywa uszkodzenie tkanek.","Mowa tu o naczyniach błony śluzowej, więc i szkody dotyczą przede wszystkim jej okolicy.")
po("Guz zachowuje tę zdolność, lecz wytwarza hormonu o wiele za dużo.","Komórki EC występują w żołądku oraz w jelicie cienkim i grubym, więc tam guz może mieć swój początek.")
po("Tuż poniżej biegnie blaszka mięśniowa błony śluzowej.","Długi dołek i krótsza, spiralna część wydzielnicza tworzą razem układ łatwy do zapamiętania.")
po("Znika wtedy gruba, lepka powłoka,","") if False else None
po("która normalnie dzieli nabłonek od kwaśnej i ocierającej się treści.","Jej źródłem są powierzchniowe komórki śluzowe wyściełające światło i dołki.")
po("Pod powierzchnią kryje się więc sporo komórek układu odpornościowego.","Razem z limfocytami sprawiają, że warstwa ta ma znaczącą liczbę komórek obronnych.")
po("Obniża on wydzielanie HCl, a jednocześnie pobudza wydzielanie insuliny.","Jedno działanie pobudza więc inny narząd, drugie hamuje żołądek.")
open(p,'w',encoding='utf-8').write(s)
