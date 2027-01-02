import json,sys
K=json.load(open('karty_B.json'))
for x in K:
  if x['id'] in sys.argv[1:]:
    print('#####',x['id'],{a:b for a,b in x.items() if a not in('id','tekst','punkty','tab','swiat')}.__repr__());
    print(x.get('tekst'));print('P:',x.get('punkty'));print('T:',x.get('tab'));print('S:',x.get('swiat'))
