"""Zasada użytkownika: każda tętnica wymieniona w wymieniance musi być narysowana. Porównuje karty z drzewem danych i z narysowanymi naczyniami."""
import sys,json,re,os; sys.path.insert(0,'lib')
from tetnice import TT
W=json.load(open('/home/user/first-thing/serduszkarum/data/wym.json')); nar=set()
for f in os.listdir('tetnice'):
  if f.endswith('.json') and not f.startswith('_'): nar|={c['id'] for c in json.load(open('tetnice/'+f))['nacz']}
def nm(s):
  s=s.lower(); s=re.sub(r'\([^)]*\)','',s); s=s.replace('gałęzie','gg.').replace('gałąź','g.').replace('tętnice','tt.').replace('tętnica','t.').replace('mięśni ','').replace(' i ',' ')
  return re.sub(r'[^a-ząćęłńóśźż ]',' ',s).split()
lac=lambda s:re.sub(r'[^a-z ]','',re.sub(r'^(a|aa|r|rr|arteria|arteriae|ramus|rami)\.? ','',(s or '').lower().replace('ae','e'))).strip()
N={}; L={}
for i,q in TT.items(): q['gr'] or N.setdefault(' '.join(nm(q['n'])),[]).append(i); q['gr'] or not lac(q['la']) or L.setdefault(lac(q['la']),[]).append(i)
brak=[];nn=[];ok=0;rows=[]
for s in W['secs']:
  for d in s['decks']:
    for c in d['cards']:
      if c.get('fk'): continue
      for it in c['items']:
        if not re.match(r'(tętnic|gałę|gałąź|pień|łuk|aorta|krąg|koło)',it[0].lower()): continue
        if s['id'] not in('tetnice','serce'): continue
        k=N.get(' '.join(nm(it[0]))) or L.get(lac(it[1]))
        k=k or {'tętnica podżebrowa':['t-podzebrowa'],'tętnica przeponowa':['t-przeponowa-dolna'],'tętnice biodrowe wspólne':['t-biodrowa-wspolna']}.get(it[0].lower())
        kr=N.get(' '.join(nm(c['t']))) or []
        def przodek(i):
          r=set()
          while i: r.add(i); i=TT[i]['od']
          return r
        if k and re.match('gał',it[0].lower()): # ogólne nazwy gałęzi muszą należeć do tętnicy z karty
          k2=[x for x in k if any(z in przodek(x) for z in kr)]
          if kr: k=k2
        if not k: brak.append((c['id'],c['t'],it[0],it[1],it[2]))
        elif not any(x in nar for x in k): nn.append((c['t'],it[0],k))
        else: ok+=1
print('narysowane',ok); print('są w danych, jeszcze bez rysunku 3D',len(nn)); 
import collections; print({k:v for k,v in collections.Counter(TT[x[2][0]]['r'] for x in nn).items()})
for x in nn:
  if TT[x[2][0]]['r'] not in('kd','miednica'): print('  ',x)
print('NIE ZNALEZIONE po nazwie',len(brak)); 
for x in brak: print('  ',x)
