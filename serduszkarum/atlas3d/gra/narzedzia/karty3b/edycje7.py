p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def po(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,a+' '+b)
po("Ich wydzielina jest gruba, trzyma się komórek i ma dużą lepkość.","Same komórki tworzą jeden walcowaty rząd, wpuklający się w blaszkę właściwą.")
po("Zajmują szyjkę gruczołów żołądkowych.","Są jednym z czterech głównych typów komórek tych gruczołów.")
po("Kiedy coś ją pobudzi do produkcji kwasu, te podłużne zbiorniki błony zlewają się z powierzchnią komórki.","Powstają wtedy głębokie wpuklenia błony szczytowej, otwarte do światła gruczołu.")
po("Pierwszy to serotonina, inaczej 5-hydroksytryptamina. Drugi to substancja P.","Jak inne hormony układu rozproszonego mogą działać z bliska albo przez krew.")
po("Siedzą pojedynczo, rozproszone między innymi komórkami nabłonka.","Należą do rozproszonego układu dokrewnego DNES.")
po("Kłopot nie polega na nowym, obcym związku, lecz na tym, że zwykłego hormonu jest o wiele za dużo.","Te komórki leżą w żołądku oraz w obu jelitach i poza serotoniną dają substancję P.")
po("Komórka S uwalnia sekretynę.","Jedne i drugie siedzą w nabłonku pojedynczo, nie tworząc osobnego gruczołu.")
po("Wytwarzają neurotensynę, której tabela przypisuje jedno działanie: zmniejszanie wydzielania kwasu solnego.","To hamulec z dalszych odcinków niż komórki K z dwunastnicy i jelita czczego.")
open(p,'w',encoding='utf-8').write(s)
