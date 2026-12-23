p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def po(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,a+' '+b)
po("W tej grupie jest dużo komórek progenitorowych (przodków innych komórek) i jeszcze niedojrzałych komórek powierzchniowych.","To zaplecze dla nabłonka dołków.")
po("Czynnik powstaje w żołądku, a witamina wchłania się w jelicie cienkim.","Oba miejsca warto rozdzielać.")
po("Komórki G mają kontakt ze światłem, natomiast małe komórki z serotoniną w dnie żołądka siedzą przy podstawie gruczołów.","To dwa różne obrazy.")
po("Żadna z nich nie jest wymieniona jako hormon z żołądka.","Ich źródłem pozostaje jelito cienkie.")
po("Komórki te leżą w końcowych odcinkach jelit, daleko od żołądka, a mimo to ich hormony ograniczają wydzielanie jego kwasu.","Trzy hormony, jeden wspólny kierunek.")
open(p,'w',encoding='utf-8').write(s)
