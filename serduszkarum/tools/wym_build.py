import json,re,sys
# karta: "> id | tytuł | co wymienić"                    – stara karta, zawsze z bazy (bz: 1)
#        "> id | tytuł | co wymienić | strony | znacznik" – strony -> pg (bez początkowego „s.”, strona dopisuje „s.” sama);
#        znacznik: „baza” -> bz: 1 (pytanie z bazy), „fakt” -> fk: 1 (karta teoretyczna, spoza bazy), puste -> wyliczenie spoza bazy;
#        dodatkowo „kolej” (samo albo po przecinku: „baza, kolej”) -> ko: 1 (dopisek „kolejność od początku”)
# pozycja: "pl | la | uwaga" -> [pl, la, uwaga]; ze znakiem „~” na początku = pozycja zmienna (niestała albo o różnym ujściu) -> [pl, la, uwaga, 1]; zmienne zawsze po stałych
src,out=sys.argv[1],sys.argv[2]
secs=[];deck=card=None
for ln,l in enumerate(open(src,encoding='utf-8'),1):
    l=l.rstrip('\n')
    if not l.strip() or l.startswith('#'): continue
    p=[x.strip() for x in l[1:].split('|')] if l[0] in '§@>' else [x.strip() for x in l.split('|')]
    if l[0]=='§':
        secs.append({'id':p[0],'name':p[1],'pc':p[2],'lead':p[3],'decks':[]})
    elif l[0]=='@':
        deck={'id':p[0],'name':p[1],'cards':[]}
        if len(p)>2 and p[2]: deck['la']=p[2]
        secs[-1]['decks'].append(deck)
    elif l[0]=='>':
        assert len(p) in (3,5),(ln,'karta: 3 albo 5 pól',l)
        card={'id':p[0],'t':p[1],'w':p[2]}
        if len(p)==5:
            zn=[x.strip() for x in p[4].split(',') if x.strip()]
            ko='kolej' in zn
            zn=[x for x in zn if x!='kolej']
            assert zn in ([],['baza'],['fakt']),(ln,'5. pole karty: „baza”, „fakt” albo puste, ewentualnie z „kolej”',l)
            pg=re.sub(r'^s\.\s*','',p[3])
            if pg: card['pg']=pg
            if zn==['baza']: card['bz']=1
            if zn==['fakt']: card['fk']=1
            if ko: card['ko']=1
        else:
            card['bz']=1
        card['items']=[]
        deck['cards'].append(card)
    else:
        zm=l[0]=='~'
        if zm: p[0]=p[0][1:].strip()
        assert len(p)==3 and p[0],(ln,l)
        assert zm or not (card['items'] and len(card['items'][-1])==4),(ln,'pozycja stała stoi za zmienną („~”)',card['id'],l)
        card['items'].append(p+[1] if zm else p)
cards=[c for s in secs for d in s['decks'] for c in d['cards']]
json.dump({'secs':secs},open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(cards),'cards',sum(len(c['items']) for c in cards),'items',sum(len(i)==4 for c in cards for i in c['items']),'zmiennych na',sum(any(len(i)==4 for i in c['items']) for c in cards),'kartach',sum(1 for c in cards if c.get('bz')),'z bazy',sum(1 for c in cards if c.get('fk')),'fakt')
