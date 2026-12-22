# Seria 3: 48 nowych rycin, 16 zleceń po 3, od najczęstszych pytań -> ryc/zlecenia3/T01…T16.md
import json,os
H=os.path.dirname(os.path.abspath(__file__));W=os.path.dirname(H)
P=json.load(open(H+'/plan_surowy.json',encoding='utf-8'));N={}
for g in P:
    for x in P[g]['nowe']:
        i='okolica-podjezykowa' if x['id']=='dno-jamy-ustnej' and g=='R1' else x['id']
        if x['waznosc']==1 and i not in('cewka-meska','cewka-krzywizny'):N[i]=x
Z={'T01':('Pień trzewny, więzadła żołądka, tętnice dwunastnicy','pien-trzewny zoladek-wiezadla dwunastnica-tetnice'),
'T02':('Naczynia odbytnicy i zespolenia wrotne','odbytnica-tetnice odbytnica-zyly przelyk-zespolenie'),
'T03':('Powrózek nasienny i jądro','powrozek-przekroj jadro-z-zewnatrz jadro-naczynia'),
'T04':('Wątroba od przodu, od tyłu, wnęka','watroba-przod watroba-tylna wneka-twory'),
'T05':('Więzadła i naczynia macicy','wiezadla-macicy macica-naczynia przymacicze-moczowod'),
'T06':('Nasieniowód i zstępowanie jądra','nasieniowod-przebieg nasieniowod-banka jadro-zstepowanie'),
'T07':('Nerka i moczowód','nerka-worek nerka-tetnice moczowod-przebieg'),
'T08':('Otrzewna','narzady-otrzewna-mapa przyczepy-krezek torba-sieciowa'),
'T09':('Gardło','gardlo-zwieracze-bok gardlo-od-tylu gardlo-tetnice'),
'T10':('Okrężnica i odbytnica','okreznica-cechy okreznica-przebieg odbytnica-strzalkowa'),
'T11':('Trzustka, wyciski wątroby, pęcherzyk','trzustka-sasiedztwo watroba-wyciski pecherzyk-budowa'),
'T12':('Pęcherz, cewka żeńska, położenie macicy','pecherz-miesniowka cewka-zenska macica-polozenie'),
'T13':('Język i jajnik','jezyk-brodawki jezyk-tetnice jajnik-przekroj'),
'T14':('Podniebienie i dno jamy ustnej','podniebienie-od-dolu dno-jamy-ustnej okolica-podjezykowa'),
'T15':('Przedsionek, warga, zęby','przedsionek-przod warga-przekroj zeby-ksztalt'),
'T16':('Trąbka, kieszonki, przestrzeń zaotrzewnowa','ujscie-trabki kieszonki-skrzelowe przestrzen-zaotrzewnowa')}
U=[i for _,s in Z.values() for i in s.split()];assert len(U)==len(set(U))==48 and set(U)==set(N),set(N)^set(U)
for k,(t,s) in Z.items():
    o=['# Zlecenie %s – %s'%(k,t),'','Nowe ryciny (3): '+s.replace(' ',', ')+'.','Notatki były poprawiane po napisaniu specyfikacji: gdy nagłówek albo fakt się różni, rozstrzyga obecny tekst notatki i Bochenek.','']
    for i in s.split():
        x=N[i];o+=['## %s – NOWA'%i,'- **Rozdział:** `%s/data/notatka/%s.md`, nagłówek: %s'%(W,x['rozdzial'],x['naglowek']),'- **Tytuł:** '+x['tytul'],'- **Myśl:** '+x['mysl'],'- **Strony Bochenka:** '+x['strony'],'- **Pomaga przy pytaniach:** '+x['pytania'],'',x['specyfikacja'],'']
    open(H+'/zlecenia3/%s.md'%k,'w',encoding='utf-8').write('\n'.join(o))
print('ok',len(U))
