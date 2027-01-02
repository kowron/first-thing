import json,sys
P=json.load(open('pytania_B.json'))
for q in P:
  if any(q['karta']==a for a in sys.argv[1:]):
    print('##',q['id'],q['typ'],'| ok',q['ok'],'| ef',q.get('ef'),'| str',q['str'],'| t',q['trud'],'|',' '.join(x[4:] for x in q['fakty']),{a:b for a,b in q.items() if a not in('id','karta','typ','p','odp','ef','ok','dlaczego','str','trud','fakty')} or '')
    print('  ',q['p'])
    for a,b in zip(q['odp'],q['dlaczego']): print('   -',a,'=>',b)
    if len(q['dlaczego'])!=len(q['odp']): print('   +',q['dlaczego'][len(q['odp']):])
