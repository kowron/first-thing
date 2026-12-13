import json,sys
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
        card={'id':p[0],'t':p[1],'w':p[2],'items':[]}
        deck['cards'].append(card)
    else:
        assert len(p)==3,(ln,l)
        card['items'].append(p)
json.dump({'secs':secs},open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(sum(len(d['cards']) for s in secs for d in s['decks']),'cards',sum(len(c['items']) for s in secs for d in s['decks'] for c in d['cards']),'items')
