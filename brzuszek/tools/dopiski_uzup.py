# python3 tools/dopiski_uzup.py MAPA.json STARE_NOTATKI NOWE_NOTATKI – uruchomić zaraz po tools/dopiski_mapa.py, na ostatecznym tekście.
# Uzupełnia mapę tak, żeby każdy stary akapit i każdy bardzo stary klucz miał żywy cel: pary ręczne (początek starego -> początek nowego), potem najbliższy treścią akapit.
import sys,os,re,json,importlib.util
sys.dont_write_bytecode=True
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
spec=importlib.util.spec_from_file_location('dm',HERE+'dopiski_mapa.py'); dm=importlib.util.module_from_spec(spec); spec.loader.exec_module(dm)
plik=sys.argv[1]; A=dm.wczytaj(sys.argv[2]); B=dm.wczytaj(sys.argv[3]); M=json.load(open(plik))
R={ 'Gdy w jamie surowiczej moszny zbiera się dużo płynu':'Między blaszkami leży włosowata szczelina',
'Jeżeli wyrostek pochwowy nie zarośnie i łączy jamę':'Między blaszkami leży włosowata szczelina',
'Naczyniom towarzyszą sploty nerwowe':'nerwowy splot jądrowy',
'Wzwód prącia (erectio penis) polega na tym':'Wzwód prącia (erectio penis) polega',
'Do wypełnienia jamek muszą współdziałać':'Wzwód rozpoczyna się pod wpływem bodźca',
'Większość żył prącia ma zastawki':'Krew żylna odpływa z prącia trzema drogami',
'Gruczoł krokowy jest silnie umocowany; nawet':'Gruczoł krokowy jest silnie umocowany',
'Pęcherzyk dojrzewający otacza osłonka':'osłonka pęcherzyka (theca folliculi)',
'Od urodzenia aż do okresu dojrzałości':'U kobiety płciowo dojrzałej dojrzewanie pęcherzyka',
'Jajnik otrzymuje krew z dwóch źródeł':'Jajnik ma dwa źródła krwi',
'Na zaokrąglonym końcu odcinka pochwowego':'Pośrodku zaokrąglonego końca odcinka',
'Na położenie macicy wpływają':'Na położenie macicy działają te same',
'Dno zagłębienia odbytniczo-macicznego jest szczelinowate':'Samo dno zagłębienia jest szczelinowate',
'Moczowód przechodzi przez przymacicze tuż pod':'końcowy odcinek moczowodu',
'Razem z więzadłem obłym przez kanał pachwinowy':'Przez kanał pachwinowy przechodzą razem z nim',
'W szyjce pęczki biegną przeważnie okrężnie':'W szyjce błona mięśniowa',
'Błona mięśniowa – z mięśniówki gładkiej bogato przetkanej włóknami':'Błona mięśniowa – z mięśniówki gładkiej',
'Krocze (perineum) w ścisłym znaczeniu jest pomostem':'Krocze (perineum) w ścisłym znaczeniu',
'Miejsca zmniejszonej oporności to przede wszystkim':'Ściana miednicy, podobnie jak ściana brzucha',
'Ścianę przewodu najądrza otacza mięśniówka':'Cecha | Przewodziki odprowadzające | Przewód najądrza',
'Przestrzenie wypełnione tkanką wiotką':'Płyta naczyniowo-nerwowa zajmuje większą część jamy' }
st=lambda t:{w[:5] for w in re.findall(r'\w+',t.lower()) if len(w)>3}; n=0; nie=[]; uz=set()
for ch in [c for c in A if c in B]:
    N=[(k,t) for s in B[ch]['secs'] for k,t in dm.teksty(s)[0]]; NK={k for k,_ in N}; m=M['a'].setdefault(ch,{})
    for s in A[ch]['secs']:
        for k,t in dm.teksty(s)[0]:
            if k in NK or m.get(k) in NK: continue
            r=[v for a,v in R.items() if t.startswith(a)]; c=None
            if r:
                L=[q for q,u in N if u.startswith(r[0])]
                if L: c=L[0]; uz.add(r[0])
                else: nie.append(r[0])
            if not c:
                a=st(t); c=max(N,key=lambda q:len(a&st(q[1]))/max(6,len(a))+(.05 if q[0].split('~')[0]==s['id'] else 0)-.0004*len(st(q[1])))[0]
            m[k]=c; n+=1
    for k in list(m):   # bardzo stare klucze: stary -> poprzednia publikacja -> nowy
        v=m[k]; w=set()
        while v not in NK and v in m and v not in w: w.add(v); v=m[v]
        if v in NK: m[k]=v
        elif k not in NK: s0=v.split('~')[0]; q=[x for x,_ in N if x.split('~')[0]==s0]; m[k]=(q or [N[0][0]])[0]; print('najbliższy dział:',ch,k,'->',m[k])
json.dump(M,open(plik,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('dopisane pary:',n,'| ręczne użyte:',len(uz),'| ręczne bez trafienia:',nie)
