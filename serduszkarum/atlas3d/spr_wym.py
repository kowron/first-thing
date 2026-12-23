"""Zasada użytkownika: każda tętnica wymieniona w wymieniance musi być narysowana. Porównuje karty z drzewem danych i z narysowanymi naczyniami."""
import sys,json,re,os; sys.path.insert(0,'lib')
Z='zyly' in sys.argv
if Z: os.environ['UKLAD']='z'
from tetnice import TT
W=json.load(open('/home/user/first-thing/serduszkarum/data/wym.json')); nar=set()
KAT='zyly' if Z else 'tetnice'
for f in os.listdir(KAT):
  if f.endswith('.json') and not f.startswith('_'): nar|={c['id'] for c in json.load(open(KAT+'/'+f))['nacz']}
def nm(s):
  s=s.lower(); s=re.sub(r'\([^)]*\)','',s); s=s.replace('gałęzie','gg.').replace('gałąź','g.').replace('tętnice','tt.').replace('tętnica','t.').replace('żyły','żż.').replace('żyła','ż.').replace('mięśni ','').replace(' i ',' ')
  return re.sub(r'[^a-ząćęłńóśźż ]',' ',s).split()
lac=lambda s:re.sub(r'[^a-z ]','',re.sub(r'^(a|aa|v|vv|vena|venae|r|rr|arteria|arteriae|ramus|rami)\.? ','',(s or '').lower().replace('ae','e'))).strip()
N={}; L={}
for i,q in TT.items(): q['gr'] or N.setdefault(' '.join(nm(q['n'])),[]).append(i); q['gr'] or not lac(q['la']) or L.setdefault(lac(q['la']),[]).append(i)
brak=[];nn=[];ok=0;rows=[]
for s in W['secs']:
  for d in s['decks']:
    for c in d['cards']:
      if c.get('fk'): continue
      for it in c['items']:
        if not re.match(r'(żył|zatok|splot|sieć|łuk|spływ)' if Z else r'(tętnic|gałę|gałąź|pień|łuk|aorta|krąg|koło)',it[0].lower()): continue
        if s['id'] not in(('zyly','serce') if Z else ('tetnice','serce')): continue
        k=N.get(' '.join(nm(it[0]))) or L.get(lac(it[1]))
        k=k or {'tętnica podżebrowa':['t-podzebrowa'],'tętnica przeponowa':['t-przeponowa-dolna'],'tętnice biodrowe wspólne':['t-biodrowa-wspolna'],'żyły tarczowe dolne':['z-tarczowa-dolna'],'żyły biodrowe wspólne':['z-biodrowa-wspolna'],'żyły nerkowe':['z-nerkowa-prawa'],'żyła jądrowa albo jajnikowa prawa':['z-jadrowa-prawa'],'żyła podżebrowa prawa':['z-podzebrowa'],'żyła piersiowa wewnętrzna':['z-piersiowe-wewnetrzne'],'żyła płucna prawa górna':['z-plucna-gorna-prawa'],'żyła płucna prawa dolna':['z-plucna-dolna-prawa'],'żyła płucna lewa górna':['z-plucna-gorna-lewa'],'żyła płucna lewa dolna':['z-plucna-dolna-lewa']}.get(it[0].lower())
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
import collections; print(dict(collections.Counter(TT[x[2][0]]['r'] for x in nn)))
for x in nn:
  if True: print('  ',x)
print('NIE ZNALEZIONE po nazwie',len(brak)); 
for x in brak: print('  ',x)
