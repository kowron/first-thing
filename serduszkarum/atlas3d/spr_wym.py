"""Zasada użytkownika: każde naczynie wymienione w wymieniance – tętnica i żyła – musi być narysowane. Porównuje karty z drzewem danych i z narysowanymi naczyniami.
python3 spr_wym.py – tętnice i żyły; python3 spr_wym.py tetnice | zyly – jeden układ. Każdy brak = kod wyjścia 1, tak samo dla tętnic i żył."""
import sys,json,re,os,subprocess; sys.path.insert(0,'lib')
if not {'tetnice','zyly'}&set(sys.argv):
  w=0
  for u in ('tetnice','zyly'): print('── '+{'tetnice':'TĘTNICE','zyly':'ŻYŁY'}[u],flush=True); w|=subprocess.run([sys.executable,__file__,u]).returncode
  sys.exit(w)
Z='zyly' in sys.argv
if Z: os.environ['UKLAD']='z'
from tetnice import TT
W=json.load(open('/home/user/first-thing/serduszkarum/data/wym.json')); nar=set()
KAT='zyly' if Z else 'tetnice'
CZ={}      # narysowane części: id -> numery (cz)
for f in os.listdir(KAT):
  if f.endswith('.json') and not f.startswith('_'): 
    for c in json.load(open(KAT+'/'+f))['nacz']: nar.add(c['id']); CZ.setdefault(c['id'],set()).add(c['cz'])
def nm(s):
  s=s.lower(); s=re.sub(r'\([^)]*\)','',s); s=s.replace('gałązki','gg.').replace('gałązka','g.').replace('gałęzie','gg.').replace('gałąź','g.').replace('tętnice','tt.').replace('tętnica','t.').replace('żyły','żż.').replace('żyła','ż.').replace('mięśni ','').replace(' i ',' ')
  return re.sub(r'[^a-ząćęłńóśźż ]',' ',s).split()
lac=lambda s:re.sub(r'[^a-z ]','',re.sub(r'^(a|aa|v|vv|vena|venae|r|rr|arteria|arteriae|ramus|rami)\.? ','',(s or '').lower().replace('ae','e'))).strip()
# To, co na karcie nazywa się inaczej niż w atlasie albo jest tam częścią większego naczynia: (karta, pozycja) -> [(id w atlasie, numery części „cz” ze skryptów regionów albo None = całe naczynie)].
# Sprawdzian wymaga, żeby każda z tych części była naprawdę narysowana.
INNE={
 ('s-twl','gałązka do ściany aorty'):[('t-wiencowa-lewa',(1,))], ('s-twl','gałązka do uszka lewego'):[('t-wiencowa-lewa',(2,))],
 ('s-twl','gałązki prawe'):[('g-miedzykomorowa-przednia',(1,3,5,6,7))], ('s-twl','gałązka stożka tętniczego'):[('g-miedzykomorowa-przednia',(1,))], ('s-twl','gałązki lewe'):[('g-miedzykomorowa-przednia',(8,12,17))],
 ('s-twl','gałązki wstępujące (przedsionkowe)'):[('g-okalajaca',(5,6,7))], ('s-twl','gałązki zstępujące (komorowe)'):[('g-okalajaca',(1,2,3,4))],
 ('s-twpg','gałązki wstępujące (przedsionkowe)'):[('t-wiencowa-prawa',(18,19,20))], ('s-twpg','gałązka do węzła zatokowo-przedsionkowego'):[('t-wiencowa-prawa',(18,))],
 ('s-twpg','gałązki zstępujące (komorowe)'):[('t-wiencowa-prawa',(3,6,11))], ('s-twpg','gałązka stożka tętniczego prawego'):[('t-wiencowa-prawa',(1,))],
 ('s-twpg','gałązki boczne, prawe i lewe'):[('g-miedzykomorowa-tylna',(1,2,3,4,5,6,7))],
 ('s-twp','gałąź będąca przedłużeniem pnia'):[('t-wiencowa-prawa',(0,11))], ('s-twpg','gałąź będąca przedłużeniem pnia'):[('t-wiencowa-prawa',(0,11))],      # odcinek pnia za odejściem g. międzykomorowej tylnej
 ('s-pp','żyła brzeżna prawa'):[('z-przednie-serca',(3,))], ('z-vcs','żyła tarczowa najniższa prawa'):[('z-tarczowe-najnizsze',None)], ('z-vcs','żyła piersiowa wewnętrzna prawa'):[('z-piersiowe-wewnetrzne',None)],
 ('z-brc','żyła międzyżebrowa górna'):[('z-miedzyzebrowa-gorna-lewa',None),('z-miedzyzebrowa-gorna-prawa',None)], ('z-szyjna-gl','żyły głębokich mięśni karku'):[('z-szyjna-gleboka',(1,2,3))],
 ('z-watrobowe','żyła wątrobowa prawa'):[('z-watrobowe',(1,))], ('z-watrobowe','żyła wątrobowa lewa'):[('z-watrobowe',(2,3))], ('z-watrobowe','żyły płata ogoniastego'):[('z-watrobowe',(29,30,31))],
 ('z-nerkowe','żyła jądrowa albo jajnikowa lewa'):[('z-jadrowa-lewa',None)], ('z-nerkowe','żyła przeponowa dolna lewa'):[('z-przeponowe-dolne',None)],
 ('z-bwsp','żyła lędźwiowa wstępująca'):[('z-ledzwiowa-wstepujaca-lewa',None),('z-ledzwiowa-wstepujaca-prawa',None)], ('z-bz','żyła zasłonowa'):[('z-zaslonowe',None)],
 ('z-kg','łuki żylne grzbietowe palców'):[('z-grzbietowe-srodrecza',(26,27,28,29))], ('z-kg','łuki żylne dłoniowe palców'):[('z-miedzyglowowe-reki',None)], ('z-kg','sieć żylna skórna dłoni'):[('z-posrodkowa-przedramienia',(32,33,40,41,42,43))],
 ('z-sm','żyły powierzchowne stopy'):[('z-siec-grzbietowa-stopy',(12,13,14))], ('z-sm','żyły powierzchowne przednio-przyśrodkowej strony goleni'):[('z-odpiszczelowa',(2,21,3))], ('z-sm','żyły powierzchowne przedniej strony uda'):[('z-odpiszczelowa',(1,11,12))],
 ('z-az','gałązka od żyły głównej dolnej albo nerkowej'):[('z-nerkowa-prawa',(30,))],
 ('z-sp','żyły powierzchowne tylno-bocznej strony goleni'):[('z-odstrzalkowa',(1,2))], ('z-sledz','żyły wnęki śledziony'):[('z-sledzionowa',(2,3,4,5,6,7))],
 # karty z 26.12 (wieczór). „Łuk żylny podeszwowy” (głęboki) i „łuk żylny podeszwowy skórny” mają w książce tę samą łacinę, „żyły przeszywające” – tę samą nazwę w czterech miejscach: dlatego wprost
 ('t-gleb-ram','gałązki do mięśnia trójgłowego'):[('t-gleboka-ramienia',(11,12,13))], ('t-gleb-ram','gałąź naramienna'):[('t-gleboka-ramienia--g-naramienna',None)],
 ('t-gleb-uda','tętnica przeszywająca pierwsza'):[('tt-przeszywajace',(1,))], ('t-gleb-uda','tętnica przeszywająca druga'):[('tt-przeszywajace',(2,))], ('t-gleb-uda','tętnica przeszywająca trzecia'):[('tt-przeszywajace',(3,))],
 ('z-kd-pow','łuk żylny podeszwowy skórny'):[('z-luk-podeszwowy-skorny',None)], ('z-kd-gl','łuk żylny podeszwowy'):[('z-luk-podeszwowy',None)], ('z-kd-pow','żyły międzygłowowe'):[('z-miedzyglowowe-stopy',None)], ('z-kd-pow','żyły grzbietowe palców'):[('z-grzbietowe-palcow-stopy',None)],
 ('z-kd-gl','żyły przeszywające (stopa)'):[('z-przeszywajace-stopy',None)], ('z-kd-gl','żyły przeszywające (udo)'):[('z-przeszywajace-uda',(1,2,3))], ('z-kg-gl','żyły przeszywające'):[('z-przeszywajace-reki',None)],
 ('z-kg-gl','żyły towarzyszące tętnicom grzbietu ręki'):[('z-promieniowe',(40,41,42))], ('z-kg-gl','żyły wsteczne promieniowe i łokciowe'):[('z-wsteczne-promieniowe',None),('z-wsteczne-lokciowe',None)], ('z-kg-gl','żyły mięśniowe'):[('z-ramienne',(31,32,33,34,35,36))],
 ('z-odprom','żyły powierzchowne przedramienia, ramienia i barku'):[('z-odpromieniowa',(2,3,4,5))], ('z-odprom','zespolenie z żyłą szyjną zewnętrzną'):[('z-zespolenie-szyjno-odpromieniowe',None)], ('z-odlok','żyły powierzchowne przedramienia'):[('z-odlokciowa',(2,3))],
 ('z-zesp-gd','żyła lędźwiowa wstępująca'):[('z-ledzwiowa-wstepujaca-lewa',None),('z-ledzwiowa-wstepujaca-prawa',None)], ('z-zesp-gd','sploty żylne kręgowe'):[('z-sploty-kregowe-wewnetrzne',None),('z-sploty-kregowe-zewnetrzne',None)]}
# pozycje, które tylko brzmią jak naczynie
NIE_NACZYNIE={('s-twp','pień i odnoga prawa pęczka'),('s-osierdzie','zatoka poprzeczna osierdzia'),('s-osierdzie','zatoka skośna osierdzia')}
N={}; L={}
for i,q in TT.items(): q['gr'] or N.setdefault(' '.join(nm(q['n'])),[]).append(i); q['gr'] or not lac(q['la']) or L.setdefault(lac(q['la']),[]).append(i)
brak=[];nn=[];ok=0;rows=[]
for s in W['secs']:
  for d in s['decks']:
    for c in d['cards']:
      if c.get('fk'): continue
      for it in c['items']:
        if not re.match(r'(żył|zatok|splot|sieć|łuk|spływ|gałąz|zespol)' if Z else r'(tętnic|gałę|gałąź|gałąz|pień|łuk|aorta|krąg|koło)',it[0].lower()): continue
        if s['id'] not in(('zyly','serce') if Z else ('tetnice','serce')): continue
        if (c['id'],it[0]) in NIE_NACZYNIE or Z and c['id'].startswith('s-tw'): continue      # s-tw…: tętnice wieńcowe
        x=INNE.get((c['id'],it[0]))
        if x and (x[0][0][:2]=='z-')==Z:
          if all(i in CZ and (q is None or set(q)<=CZ[i]) for i,q in x): ok+=1
          else: nn.append((c['t'],it[0],[i for i,_ in x]))
          continue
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
sys.exit(1 if nn or brak else 0)
