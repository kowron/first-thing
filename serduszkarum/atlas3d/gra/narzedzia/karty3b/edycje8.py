p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def po(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,a+' '+b)
po("Inaczej jest w odźwierniku, gdzie część komórek dokrewnych, w tym komórki G, sięga światła gruczołu.","Dzięki temu te dwie okolice żołądka łatwo sobie przeciwstawić na teście.")
po("Serotonina w normalnych warunkach zwiększa motorykę jelit.","Motoryka to ruchy ściany, które przesuwają i mieszają treść.")
po("To hamulec z dalszych odcinków niż komórki K z dwunastnicy i jelita czczego.","Poza hamowaniem kwasu tabela nie podaje dla neurotensyny niczego, co by pobudzała.")
open(p,'w',encoding='utf-8').write(s)
