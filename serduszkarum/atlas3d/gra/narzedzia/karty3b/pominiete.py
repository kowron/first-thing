# -*- coding: utf-8 -*-
import json
T = '/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/tresc2/'
F = json.load(open(T+'fakty_B.json'))
pom = [f for f in F if f['karta']=='pominięte']
def pasuje(f, klucze): return any(f['fakt'].startswith(k) for k in klucze)
tematy = [
 ('przełyk', 'Czym jest przełyk: cewa, długość, transport do żołądka', 'P0–P2: wiedza szkolna.', ['Przełyk to mięśniowa cewa','U dorosłego','Przełyk transportuje']),
 ('przełyk', 'Nabłonek wielowarstwowy płaski nierogowaciejący jako typ wyściółki', 'P2 według granicy; w kartach najwyżej pół zdania.', ['Błonę śluzową przełyku pokrywa']),
 ('przełyk', 'Dowolny początek połykania', 'P2: wiedza licealna.', ['Połykanie zaczyna się']),
 ('przełyk', 'Wygląd przekroju przełyku na rycinie 15-12', 'Sam podpis ryciny, na kolokwium o to nie pytają.', ['Na przekroju poprzecznym błona','Światło przełyku','Blaszka właściwa przełyku','Blaszka mięśniowa błony śluzowej przełyku']),
 ('żołądek', 'Ogólne zadania, części i ściana żołądka', 'P0–P2: wstęp do rozdziału, znany ze szkoły.', ['Żołądek to bardzo','W żołądku trwa','Kwaśny sok i praca','W żołądku rozpoczyna','W żołądku enzym','Żołądek ma cztery','Fałdy spłaszczają','Ściana żołądka we wszystkich','Mięśniówka żołądka ma trzy','Rytmiczne skurcze']),
 ('żołądek', 'Szkolne podstawy wydzielania: HCl, pepsynogen i pepsyna, śluz, czynnik Castle’a, gastryna, CCK, Helicobacter, typ nabłonka', 'P1–P2 według granicy; w kartach tylko jako pół zdania wprowadzenia.', ['Jedną z przyczyn wrzodów','Powierzchnię błony śluzowej','Śluz chroni przed','Komórki okładzinowe wytwarzają kwas','Komórki okładzinowe wydzielają też','Czynnik wewnętrzny jest niezbędny','Ziarnistości zawierają','Pepsynogeny w kwaśnym','Pepsyny rozpoczynają','Gastryna pobudza','CCK pobudza']),
 ('żołądek', 'Blaszka właściwa i blaszka mięśniowa błony śluzowej żołądka', 'Powtórka ogólnego planu ściany przewodu (opisanego na początku rozdziału).', ['Blaszka właściwa żołądka','Blaszka mięśniowa (mięśnie']),
 ('żołądek', 'Obrazy ściany, dołków i gruczołów na rycinach 15-14 – 15-17 i 15-20', 'Same podpisy rycin (mikrofotografie, SEM, TEM, schemat); na kolokwium o to nie pytają.', ['Błona mięśniowa żołądka ma trzy warstwy (rycina)','Żołądek rozdrabnia','Fałdy żołądkowe mają','Nabłonek dołków i gruczołów','Ściana dna','Blaszka mięśniowa leży','Na obrazie SEM','Dołek rozgałęzia','Gruczoły żołądkowe dna','Schemat:','Na obrazie TEM','Komórka typu zamkniętego (z']),
 ('żołądek', 'Jak uwidacznia się komórki dokrewne i skąd nazwy chromatofilne i argentofilne', 'Temat poboczny (technika barwienia i historia nazw), najmniej ważny na kolokwium; APUD i DNES zostają.', ['Rzadko je widać','Można je uwidocznić','Stąd nazwy','Wykrywa się je']),
]
out=[]; uzyte=set()
for nar, t, powod, klucze in tematy:
    ids=[f['id'] for f in pom if pasuje(f, klucze) and f['id'] not in uzyte]
    uzyte|=set(ids)
    assert ids, t
    out.append(dict(narzad=nar, temat=t, powod=powod, fakty=ids))
brak=[(f['id'],f['fakt']) for f in pom if f['id'] not in uzyte]
assert not brak, brak
json.dump(out, open(T+'pominiete_B.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
for o in out: print(o['narzad'], len(o['fakty']), o['temat'][:70])
