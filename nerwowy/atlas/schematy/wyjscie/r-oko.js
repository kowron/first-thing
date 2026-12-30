(()=>{var S=Object.create;var k=Object.defineProperty;var V=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var G=Object.getPrototypeOf,K=Object.prototype.hasOwnProperty;var N=(a,e)=>()=>{try{return e||a((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var T=(a,e,n,w)=>{if(e&&typeof e=="object"||typeof e=="function")for(let z of A(e))!K.call(a,z)&&z!==n&&k(a,z,{get:()=>e[z],enumerable:!(w=V(e,z))||w.enumerable});return a};var r=(a,e,n)=>(n=a!=null?S(G(a)):{},T(e||!a||!a.__esModule?k(n,"default",{value:a,enumerable:!0}):n,a));var i=N((B,t)=>{t.exports=self.AtlasSchematy.klocki});var o=r(i(),1),s=(0,o.narzad)({id:"s-galka-przekroj",tytul:"Gałka oczna w przekroju",la:"bulbus oculi",temat:["galka-oczna","narzad-wzroku"],pola:[["nerw-wzrokowy","nerw",(0,o.pas)([[86,22],[124,32],[158,38]],22)],["komora-przednia-galki-ocznej","pl",[[-78,-56],[-100,-32],[-109,0],[-100,32],[-78,56],[-82,0]]],["cialo-szkliste","szklo",(0,o.elipsa)(12,0,66,74)],["twardowka","laczna",(0,o.pierscien)(0,0,92,100,-140,140)],["naczyniowka","naczyniowka",(0,o.pierscien)(0,0,86,92,-130,130)],["siatkowka","siatkowka",(0,o.pierscien)(0,0,79,86,-125,125)],["rogowka","szklo",(0,o.pas)([[-76,-62],[-104,-36],[-114,0],[-104,36],[-76,62]],7)],["komora-tylna-galki-ocznej","pl",[[-78,-50],[-68,-40],[-66,-30],[-76,-17]]],[null,"pl",[[-78,50],[-68,40],[-66,30],[-76,17]]],["cialo-rzeskowe","naczyniowka",[[-84,-58],[-66,-64],[-58,-46],[-70,-40]]],[null,"naczyniowka",[[-84,58],[-66,64],[-58,46],[-70,40]]],["teczowka","naczyniowka",(0,o.pas)([[-79,-52],[-80,-14]],[7,4])],[null,"naczyniowka",(0,o.pas)([[-79,52],[-80,14]],[7,4])],["soczewka","szklo",(0,o.elipsa)(-60,0,13,30)],["dolek-srodkowy","wl",(0,o.elipsa)(80,-16,3,7),{n:"dołek środkowy (od skroni)"}],["tarcza-nerwu-wzrokowego","nerw",(0,o.elipsa)(80,21,4,11),{n:"tarcza nerwu wzrokowego (od nosa)"}]],dodaj:[["rabek-zebaty",-46,-68],["zrenica",-80,0],["rabek-rogowki",-77,-63]],grupy:{"blona-wloknista-galki-ocznej":["twardowka","rogowka"],"blona-naczyniowa-galki-ocznej":["naczyniowka","cialo-rzeskowe","teczowka"],"zawartosc-galki-ocznej":["soczewka","cialo-szkliste","komora-przednia-galki-ocznej","komora-tylna-galki-ocznej"]}});var c=r(i(),1),l=(0,c.obieg)({id:"s-ciecz-wodnista",tytul:"Ciecz wodnista",la:"humor aquosus",temat:["ciecz-wodnista"],tabela:1,uklad:`
    wyrostki-rzeskowe = wyrostki rzęskowe | |
    |
    komora-tylna-galki-ocznej = komora tylna | zrenica = źrenica | komora-przednia-galki-ocznej = komora przednia
    |
    | | kat-teczowkowo-rogowkowy = kąt tęczówkowo-rogówkowy
    |
    teczowka = tęczówka | | siateczka-beleczkowa = siateczka beleczkowa
    |
    przestrzen-przynaczyniowkowa = przestrzeń przynaczyniówkowa | | zatoka-zylna-twardowki = zatoka żylna twardówki
    |
    | | zyly-wodne = żyły wodne
    |
    | | splot-nadtwardowkowy = splot nadtwardówkowy
    |
    | | zyly-rzeskowe-przednie = żyły rzęskowe przednie
  `,polaczenia:`
    wyrostki-rzeskowe -> komora-tylna-galki-ocznej : ciecz-wodnista [1]
    komora-tylna-galki-ocznej -> zrenica
    zrenica -> komora-przednia-galki-ocznej
    komora-przednia-galki-ocznej -> kat-teczowkowo-rogowkowy
    kat-teczowkowo-rogowkowy -> siateczka-beleczkowa
    siateczka-beleczkowa -> zatoka-zylna-twardowki
    zatoka-zylna-twardowki -> zyly-wodne
    zyly-wodne -> splot-nadtwardowkowy
    splot-nadtwardowkowy -> zyly-rzeskowe-przednie
    komora-przednia-galki-ocznej -> teczowka
    teczowka -> przestrzen-przynaczyniowkowa
    teczowka -> zyly-rzeskowe-przednie
  `,grupy:{"cialo-rzeskowe":["wyrostki-rzeskowe"],"obwodka-rzeskowa":["komora-tylna-galki-ocznej"],soczewka:["komora-tylna-galki-ocznej"],"komory-galki-ocznej":["komora-tylna-galki-ocznej","komora-przednia-galki-ocznej"],rogowka:["komora-przednia-galki-ocznej"],twardowka:["zatoka-zylna-twardowki"],"przestrzenie-kata-teczowkowo-rogowkowego":["kat-teczowkowo-rogowkowy"],"splot-srodtwardowkowy":["zatoka-zylna-twardowki"],"zatoki-teczowki":["teczowka"],"zyla-oczna-gorna":["zyly-rzeskowe-przednie"],"zyla-oczna-dolna":["zyly-rzeskowe-przednie"]}});var y=r(i(),1),p=(0,y.polaczenia)({id:"s-ruchy-galki",tytul:"Dokąd mięśnie kierują oko",la:"musculi bulbi",temat:["miesnie-galki-ocznej"],tabela:1,bezKoncow:1,umie:[],uklad:`
    ~med = przyśrodkowo | ~gora = w górę | ~bok = bocznie
    miesien-prosty-gorny = prosty górny / obraca do wewnątrz / n. okoruchowy | | miesien-skosny-dolny = skośny dolny / obraca na zewnątrz / n. okoruchowy
    |
    miesien-prosty-przysrodkowy = prosty przyśrodkowy / n. okoruchowy | biegun-przedni-galki-ocznej = biegun przedni | miesien-prosty-boczny = prosty boczny / n. odwodzący
    |
    miesien-prosty-dolny = prosty dolny / obraca na zewnątrz / n. okoruchowy | | miesien-skosny-gorny = skośny górny / obraca do wewnątrz / n. bloczkowy
    | ~dol = w dół |
  `,polaczenia:`
    biegun-przedni-galki-ocznej -> miesien-prosty-gorny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-przysrodkowy [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-dolny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-skosny-dolny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-prosty-boczny [ruch x3]
    biegun-przedni-galki-ocznej -> miesien-skosny-gorny [ruch x3]
  `,grupy:{"nerw-okoruchowy":["miesien-prosty-gorny","miesien-prosty-przysrodkowy","miesien-prosty-dolny","miesien-skosny-dolny"],"galaz-gorna-nerwu-okoruchowego":["miesien-prosty-gorny"],"galaz-dolna-nerwu-okoruchowego":["miesien-prosty-przysrodkowy","miesien-prosty-dolny","miesien-skosny-dolny"],"nerw-odwodzacy":["miesien-prosty-boczny"],"nerw-bloczkowy":["miesien-skosny-gorny"],"galka-oczna":["biegun-przedni-galki-ocznej"],"os-zewnetrzna-galki-ocznej":["biegun-przedni-galki-ocznej"]}});var d=r(i(),1),u=(0,d.naczynia)({id:"s-naczynia-powiek",tytul:"Tętnice powiek i spojówki",la:null,drzewo:`
    tetnica-oczna [1]
      tetnica-lzowa
        tetnice-powiekowe-boczne
          luk-powiekowy-gorny
            tetnice-spojowkowe-tylne
          luk-powiekowy-dolny
      tetnice-rzeskowe-przednie
        tetnice-spojowkowe-przednie
      tetnica-nadbloczkowa
        tetnice-powiekowe-przysrodkowe > łuki powiekowe
  `});var g=r(i(),1),m=(0,g.obieg)({id:"s-droga-lez",tytul:"Droga łez",la:"apparatus lacrimalis",temat:["narzad-lzowy","lzy"],uklad:`
    gruczol-lzowy
    worek-spojowkowy
    korytko-lzowe | jeziorko-lzowe | punkt-lzowy
    czesc-lzowa-miesnia-okreznego-oka | woreczek-lzowy |
    | przewod-nosowy-dolny |
  `,polaczenia:`
    gruczol-lzowy -> worek-spojowkowy : przewodziki-odprowadzajace-gruczolu-lzowego [1]
    worek-spojowkowy -> korytko-lzowe
    korytko-lzowe -> jeziorko-lzowe
    jeziorko-lzowe -> punkt-lzowy
    punkt-lzowy -> woreczek-lzowy : kanaliki-lzowe [1]
    czesc-lzowa-miesnia-okreznego-oka -> woreczek-lzowy [ruch]
    woreczek-lzowy -> przewod-nosowy-dolny : przewod-nosowo-lzowy [1]
  `,karty:{"czesc-lzowa-miesnia-okreznego-oka":{opis:"Skurcz przy mruganiu pompuje łzy do przewodu nosowo-łzowego. Gdy mięsień jest porażony, oko łzawi.",zrodlo:"t. V, s. 219"}}});var j=r(i(),1),b=(0,j.naczynia)({id:"s-naczynia-galki",tytul:"Naczynia gałki ocznej",la:null,drzewo:`
    tetnica-oczna [1]
      tetnica-srodkowa-siatkowki
      tetnice-rzeskowe-tylne-krotkie
        kolo-naczyniowe-nerwu-wzrokowego
      tetnice-rzeskowe-tylne-dlugie
        kolo-tetnicze-wieksze-teczowki
          kolo-tetnicze-mniejsze-teczowki
          tetnice-rzeskowe-wsteczne
      tetnice-rzeskowe-przednie > koło tętnicze większe
  `,bez:{"zyly-wirowate":"drzewko ma jedną barwę i jeden kierunek – żyły są na schemacie „Dokąd odpływa krew z oka”","zyla-srodkowa-siatkowki":"jak wyżej – żyły są na schemacie „Dokąd odpływa krew z oka”","zyly-rzeskowe-przednie":"jak wyżej – żyły są na schemacie „Dokąd odpływa krew z oka”"}});var h=r(i(),1),f=(0,h.polaczenia)({id:"s-nerwy-w-galce",tytul:"Nerwy w gałce ocznej",la:"nervi ciliares",temat:["galka-oczna"],tabela:1,uklad:`
    nerw-nosowo-rzeskowy = n. nosowo-rzęskowy | zwoj-rzeskowy = zwój rzęskowy |
    | |
    | |
    nerwy-rzeskowe-dlugie = nerwy rzęskowe długie | nerw-wzrokowy = nerw wzrokowy | nerwy-rzeskowe-krotkie = nerwy rzęskowe krótkie
    | |
    | | splot-naczyniowki = splot naczyniówki
    | |
    rogowka = rogówka | splot-rzeskowy = splot rzęskowy | miesien-zwieracz-zrenicy = zwieracz źrenicy
    | |
    | miesien-rzeskowy = mięsień rzęskowy | miesien-rozwieracz-zrenicy = rozwieracz źrenicy
  `,ramki:{naczyniowka:["splot-naczyniowki"],"cialo-rzeskowe":["splot-rzeskowy","miesien-rzeskowy"],teczowka:["miesien-zwieracz-zrenicy","miesien-rozwieracz-zrenicy"]},polaczenia:`
    nerwy-rzeskowe-dlugie -> nerw-nosowo-rzeskowy [czucie]
    nerwy-rzeskowe-krotkie -> zwoj-rzeskowy [czucie x1]
    zwoj-rzeskowy -> nerwy-rzeskowe-krotkie [przyw x3]
    rogowka -> splot-rzeskowy [czucie x3]
    splot-rzeskowy -> nerwy-rzeskowe-dlugie [czucie x2]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [przyw x3]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [wspol x2]
    nerwy-rzeskowe-dlugie -> splot-rzeskowy [wspol x1]
    nerwy-rzeskowe-krotkie -> splot-naczyniowki [wspol x1]
    splot-rzeskowy -> miesien-zwieracz-zrenicy [przyw x3]
    splot-rzeskowy -> miesien-rzeskowy [przyw x3]
    splot-rzeskowy -> miesien-rozwieracz-zrenicy [wspol x3]
  `,grupy:{"galka-oczna":["rogowka"],twardowka:["naczyniowka"],"przestrzen-przynaczyniowkowa":["naczyniowka"],"spojowka-galki-ocznej":["rogowka"],"korzen-czuciowy-zwoju-rzeskowego":["nerw-nosowo-rzeskowy"],"korzen-okoruchowy-zwoju-rzeskowego":["zwoj-rzeskowy"],"korzen-wspolczulny-zwoju-rzeskowego":["zwoj-rzeskowy"]}});var v=r(i(),1),x=(0,v.naczynia)({id:"s-tetnica-oczna",tytul:"Tętnica oczna i jej gałęzie",la:"arteria ophthalmica",drzewo:`
    < tetnica-szyjna-wewnetrzna
    tetnica-oczna
      kanal-wzrokowy
      tetnica-srodkowa-siatkowki
      tetnica-lzowa > gruczoł łzowy
        tetnice-powiekowe-boczne
      tetnice-rzeskowe-tylne-krotkie
      tetnice-rzeskowe-tylne-dlugie
      galezie-miesniowe-tetnicy-ocznej
        tetnice-rzeskowe-przednie
      tetnica-nadoczodolowa
      tetnica-sitowa-tylna
      tetnica-sitowa-przednia
      tetnica-nadbloczkowa
        tetnice-powiekowe-przysrodkowe
      tetnica-grzbietowa-nosa [pien]
  `});var D=r(i(),1),q=(0,D.naczynia)({id:"s-zyly-oczne",tytul:"Dokąd odpływa krew z oka",la:null,zyly:!0,drzewo:`
    zatoka-jamista
      zyla-srodkowa-siatkowki [1]
      zyla-oczna-gorna [pien]
        zyla-nosowo-czolowa [1]
        zyla-lzowa [1]
        zyly-wirowate
        zyly-rzeskowe-przednie
      zyla-oczna-dolna
  `,karty:{"zyly-wirowate":{opis:"Każda spływa do żyły ocznej po swojej stronie: górnej albo dolnej.",zrodlo:"t. V, s. 556",konce:!1},"zyly-rzeskowe-przednie":{opis:"Spływają i do górnej, i do dolnej ocznej.",zrodlo:"t. V, s. 557",konce:!1}}});self.AtlasSchematy.dodaj([{...s,dane:{grupy:{"narzad-wzroku":["oko","narzady-dodatkowe-oka"],oko:["galka-oczna","nerw-wzrokowy"],"narzady-dodatkowe-oka":["miesnie-galki-ocznej","powieki","spojowka","narzad-lzowy","powiezie-oczodolu"],"miesnie-galki-ocznej":["miesnie-proste-galki-ocznej","miesnie-skosne-galki-ocznej"],"miesnie-proste-galki-ocznej":["miesien-prosty-przysrodkowy","miesien-prosty-boczny","miesien-prosty-gorny","miesien-prosty-dolny"],"miesnie-skosne-galki-ocznej":["miesien-skosny-gorny","miesien-skosny-dolny"],powieki:["powieka-gorna","powieka-dolna"],spojowka:["spojowka-powiek","spojowka-galki-ocznej","sklepienie-spojowki"],"sklepienie-spojowki":["sklepienie-spojowki-gorne","sklepienie-spojowki-dolne"],"narzad-lzowy":["gruczol-lzowy","kanaliki-lzowe","woreczek-lzowy","przewod-nosowo-lzowy"],"gruczol-lzowy":["czesc-oczodolowa-gruczolu-lzowego","czesc-powiekowa-gruczolu-lzowego"],"powiezie-oczodolu":["okostna-oczodolu","przegroda-oczodolowa","pochewka-galki-ocznej","powiezie-miesniowe-oczodolu"],"sciana-galki-ocznej":["blona-wloknista-galki-ocznej","blona-naczyniowa-galki-ocznej","siatkowka"],"blona-wloknista-galki-ocznej":["rogowka","twardowka"],"blona-naczyniowa-galki-ocznej":["naczyniowka","cialo-rzeskowe","teczowka"],"obwodka-rzeskowa":["wlokna-obwodkowe"],"zawartosc-galki-ocznej":["ciecz-wodnista","soczewka","cialo-szkliste"],"komory-galki-ocznej":["komora-przednia-galki-ocznej","komora-tylna-galki-ocznej"]},struktury:{"nerw-wzrokowy":["n. wzrokowy","n. opticus","c","n"],"komora-przednia-galki-ocznej":["komora przednia","camera anterior bulbi",0,"n"],"cialo-szkliste":["ciało szkliste","corpus vitreum",0,"o"],twardowka:["twardówka","sclera","c","n"],naczyniowka:["naczyniówka","choroidea",0,"n"],siatkowka:["siatkówka","retina",0,"m"],rogowka:["rogówka","cornea","c","n"],"komora-tylna-galki-ocznej":["komora tylna","camera posterior bulbi",0,"n"],"cialo-rzeskowe":["ciało rzęskowe","corpus ciliare","cwp","n"],teczowka:["tęczówka","iris","cwp","n"],soczewka:["soczewka","lens",0,"o"],"dolek-srodkowy":["dołek środkowy","fovea centralis",0,"m"],"tarcza-nerwu-wzrokowego":["tarcza nerwu","discus n. optici",0,"m"],"rabek-zebaty":["rąbek zębaty","ora serrata",0,"n"],zrenica:["źrenica","pupilla",0,"m",1],"rabek-rogowki":["rąbek rogówki","limbus corneae",0,"n",1]}}},{...l,dane:{grupy:{"obwodka-rzeskowa":["wlokna-obwodkowe"],"komory-galki-ocznej":["komora-przednia-galki-ocznej","komora-tylna-galki-ocznej"]},struktury:{"wyrostki-rzeskowe":["wyrostki rzęskowe","processus ciliares",0,"n"],"komora-tylna-galki-ocznej":["komora tylna","camera posterior bulbi",0,"n"],zrenica:["źrenica","pupilla",0,"m"],"komora-przednia-galki-ocznej":["komora przednia","camera anterior bulbi",0,"n"],"kat-teczowkowo-rogowkowy":["kąt tęczówkowo-rogówkowy","angulus iridocornealis",0,"n"],teczowka:["tęczówka","iris","cwp","n",1],"siateczka-beleczkowa":["siateczka beleczkowa","reticulum trabeculare",0,"n"],"przestrzen-przynaczyniowkowa":["przestrzeń przynaczyniówkowa","spatium perichoroideale",0,"m",1],"zatoka-zylna-twardowki":["zatoka żylna","sinus venosus sclerae",0,"v",0,0,"zat"],"zyly-wodne":["żż. wodne",0,0,"v",0,0,"zyl"],"splot-nadtwardowkowy":["splot nadtwardówkowy","plexus episcleralis",0,"n",0,0,"zyl"],"zyly-rzeskowe-przednie":["żż. rzęskowe przednie","vv. ciliares anteriores",0,"v",0,0,"zyl"],"ciecz-wodnista":["ciecz wodnista","humor aquosus",0,"n"]}}},{...p,dane:{grupy:{"miesnie-galki-ocznej":["miesnie-proste-galki-ocznej","miesnie-skosne-galki-ocznej"],"miesnie-proste-galki-ocznej":["miesien-prosty-przysrodkowy","miesien-prosty-boczny","miesien-prosty-gorny","miesien-prosty-dolny"],"miesnie-skosne-galki-ocznej":["miesien-skosny-gorny","miesien-skosny-dolny"]},struktury:{"miesien-prosty-gorny":["m. prosty górny","m. rectus superior","r","o"],"miesien-skosny-dolny":["m. skośny dolny","m. obliquus inferior","r","o"],"miesien-prosty-przysrodkowy":["m. prosty przyśrodkowy","m. rectus medialis","r","o"],"biegun-przedni-galki-ocznej":["biegun przedni","polus anterior bulbi oculi",0,"n",1],"miesien-prosty-boczny":["m. prosty boczny","m. rectus lateralis","r","o"],"miesien-prosty-dolny":["m. prosty dolny","m. rectus inferior","r","o"],"miesien-skosny-gorny":["m. skośny górny","m. obliquus superior","r","o"]}}},{...u,dane:{grupy:{"gruczol-lzowy":["czesc-oczodolowa-gruczolu-lzowego","czesc-powiekowa-gruczolu-lzowego"]},struktury:{"tetnica-oczna":["t. oczna","a. ophthalmica",0,"t",1,["cała zawartość oczodołu","część jamy nosowej i zatok","powieki","czoło i nasada nosa"],"tet"],"tetnica-lzowa":["t. łzowa","a. lacrimalis",0,"t",0,["gruczoł łzowy","boczna część powiek"],"tet"],"tetnice-powiekowe-boczne":["tt. powiekowe boczne","aa. palpebrales laterales",0,"t",0,0,"tet"],"luk-powiekowy-gorny":["łuk powiekowy górny","arcus palpebralis superior",0,"n",0,["powieka górna i jej spojówka"]],"tetnice-spojowkowe-tylne":["tt. spojówkowe tylne","aa. conjunctivales posteriores",0,"t",0,["sklepienia i spojówka gałki"],"tet"],"luk-powiekowy-dolny":["łuk powiekowy dolny","arcus palpebralis inferior",0,"n",0,["powieka dolna i jej spojówka"]],"tetnice-rzeskowe-przednie":["tt. rzęskowe przednie","aa. ciliares anteriores",0,"t",0,["przednia część twardówki","ciało rzęskowe i tęczówka","spojówka przy rogówce"],"tet"],"tetnice-spojowkowe-przednie":["tt. spojówkowe przednie","aa. conjunctivales anteriores",0,"t",0,["spojówka przy rogówce"],"tet"],"tetnica-nadbloczkowa":["t. nadbloczkowa","a. supratrochlearis",0,"t",0,["czoło"],"tet"],"tetnice-powiekowe-przysrodkowe":["tt. powiekowe przyśrodkowe","aa. palpebrales mediales",0,"t",0,0,"tet"]}}},{...m,dane:{grupy:{"gruczol-lzowy":["czesc-oczodolowa-gruczolu-lzowego","czesc-powiekowa-gruczolu-lzowego"],"narzad-lzowy":["gruczol-lzowy","kanaliki-lzowe","woreczek-lzowy","przewod-nosowo-lzowy"]},struktury:{"gruczol-lzowy":["gruczoł łzowy","glandula lacrimalis","cpw","o"],"worek-spojowkowy":["worek spojówkowy","saccus conjunctivae",0,"m"],"korytko-lzowe":["korytko łzowe","rivus lacrimalis",0,"n"],"jeziorko-lzowe":["jeziorko łzowe","lacus lacrimalis",0,"n"],"punkt-lzowy":["punkt łzowy","punctum lacrimale",0,"m"],"czesc-lzowa-miesnia-okreznego-oka":["część łzowa m. okrężnego",0,0,"n"],"woreczek-lzowy":["woreczek łzowy","saccus lacrimalis","c","n"],"przewod-nosowy-dolny":["przewód nosowy dolny",0,0,"m"],"przewodziki-odprowadzajace-gruczolu-lzowego":["przewodziki","ductuli excretorii glandulae lacrimalis",0,"n"],"kanaliki-lzowe":["kanaliki łzowe","canaliculi lacrimales",0,"n"],"przewod-nosowo-lzowy":["przewód nosowo-łzowy","ductus nasolacrimalis","c","n"]}}},{...b,dane:{grupy:{"naczynia-krwionosne-siatkowki":["tetnica-srodkowa-siatkowki","tetniczka-skroniowa-siatkowki-gorna","tetniczka-skroniowa-siatkowki-dolna","tetniczka-nosowa-siatkowki-gorna","tetniczka-nosowa-siatkowki-dolna","tetniczka-gorna-plamki","tetniczka-dolna-plamki","zyla-srodkowa-siatkowki"],"naczynia-oka-i-oczodolu":["tetnica-oczna","zyla-oczna-gorna","zyla-oczna-dolna","zyla-srodkowa-siatkowki"]},struktury:{"tetnica-oczna":["t. oczna","a. ophthalmica",0,"t",1,["cała zawartość oczodołu","część jamy nosowej i zatok","powieki","czoło i nasada nosa"],"tet"],"tetnica-srodkowa-siatkowki":["t. środkowa siatkówki","a. centralis retinae",0,"t",0,["wewnętrzne warstwy siatkówki"],"tet"],"tetnice-rzeskowe-tylne-krotkie":["tt. rzęskowe tylne krótkie","aa. ciliares posteriores breves",0,"t",0,["naczyniówka","twardówka"],"tet"],"kolo-naczyniowe-nerwu-wzrokowego":["koło naczyniowe","circulus vasculosus n. optici",0,"n",0,["część nerwu wzrokowego","blaszka sitowa"]],"tetnice-rzeskowe-tylne-dlugie":["tt. rzęskowe tylne długie","aa. ciliares posteriores longae",0,"t",0,["ciało rzęskowe","tęczówka"],"tet"],"kolo-tetnicze-wieksze-teczowki":["koło tętnicze większe","circulus arteriosus iridis major",0,"n",0,["tęczówka","wyrostki rzęskowe"]],"kolo-tetnicze-mniejsze-teczowki":["koło tętnicze mniejsze","circulus arteriosus iridis minor",0,"n"],"tetnice-rzeskowe-wsteczne":["tt. rzęskowe wsteczne","aa. ciliares recurrentes",0,"t",0,["przednia część naczyniówki"],"tet"],"tetnice-rzeskowe-przednie":["tt. rzęskowe przednie","aa. ciliares anteriores",0,"t",0,["przednia część twardówki","ciało rzęskowe i tęczówka","spojówka przy rogówce"],"tet"]}}},{...f,dane:{struktury:{"nerw-nosowo-rzeskowy":["n. nosowo-rzęskowy","n. nasociliaris","c","n",1],"zwoj-rzeskowy":["zwój rzęskowy","ganglion ciliare","p","z"],"nerwy-rzeskowe-dlugie":["nn. rzęskowe długie","nn. ciliares longi","c","n"],"nerw-wzrokowy":["n. wzrokowy","n. opticus","c","n",1],"nerwy-rzeskowe-krotkie":["nn. rzęskowe krótkie","nn. ciliares breves","cpw","n"],"splot-naczyniowki":["splot naczyniówki","plexus gangliosus choroideae",0,"s"],rogowka:["rogówka","cornea","c","n"],"splot-rzeskowy":["splot rzęskowy","plexus gangliosus ciliaris","cwp","s"],"miesien-zwieracz-zrenicy":["zwieracz źrenicy","m. sphincter pupillae","p","n"],"miesien-rzeskowy":["m. rzęskowy","m. ciliaris","pw","n"],"miesien-rozwieracz-zrenicy":["rozwieracz źrenicy","m. dilator pupillae","w","n"],naczyniowka:["naczyniówka","choroidea",0,"n",1],"cialo-rzeskowe":["ciało rzęskowe","corpus ciliare","cwp","n",1],teczowka:["tęczówka","iris","cwp","n",1]}}},{...x,dane:{grupy:{"naczynia-oka-i-oczodolu":["tetnica-oczna","zyla-oczna-gorna","zyla-oczna-dolna","zyla-srodkowa-siatkowki"],"gruczol-lzowy":["czesc-oczodolowa-gruczolu-lzowego","czesc-powiekowa-gruczolu-lzowego"]},struktury:{"tetnica-szyjna-wewnetrzna":["t. szyjna wewnętrzna","a. carotis interna",0,"t",1,0,"tet"],"tetnica-oczna":["t. oczna","a. ophthalmica",0,"t",0,["cała zawartość oczodołu","część jamy nosowej i zatok","powieki","czoło i nasada nosa"],"tet"],"kanal-wzrokowy":["kanał wzrokowy",0,0,"m",1],"tetnica-srodkowa-siatkowki":["t. środkowa siatkówki","a. centralis retinae",0,"t",0,["wewnętrzne warstwy siatkówki"],"tet"],"tetnica-lzowa":["t. łzowa","a. lacrimalis",0,"t",0,["gruczoł łzowy","boczna część powiek"],"tet"],"tetnice-powiekowe-boczne":["tt. powiekowe boczne","aa. palpebrales laterales",0,"t",1,0,"tet"],"tetnice-rzeskowe-tylne-krotkie":["tt. rzęskowe tylne krótkie","aa. ciliares posteriores breves",0,"t",0,["naczyniówka","twardówka"],"tet"],"tetnice-rzeskowe-tylne-dlugie":["tt. rzęskowe tylne długie","aa. ciliares posteriores longae",0,"t",1,["ciało rzęskowe","tęczówka"],"tet"],"galezie-miesniowe-tetnicy-ocznej":["gałęzie mięśniowe","rr. musculares a. ophthalmicae",0,"t",0,["mięśnie gałki ocznej i dźwigacz powieki górnej"],"tet"],"tetnice-rzeskowe-przednie":["tt. rzęskowe przednie","aa. ciliares anteriores",0,"t",1,["przednia część twardówki","ciało rzęskowe i tęczówka","spojówka przy rogówce"],"tet"],"tetnica-nadoczodolowa":["t. nadoczodołowa","a. supraorbitalis",0,"t",0,["czoło","dźwigacz powieki górnej"],"tet"],"tetnica-sitowa-tylna":["t. sitowa tylna","a. ethmoidalis posterior",0,"t",0,["tylne komórki sitowe","jama nosowa u góry i z tyłu"],"tet"],"tetnica-sitowa-przednia":["t. sitowa przednia","a. ethmoidalis anterior",0,"t",0,["przednie komórki sitowe, zatoka czołowa","przednia część jamy nosowej"],"tet"],"tetnica-nadbloczkowa":["t. nadbloczkowa","a. supratrochlearis",0,"t",0,["czoło"],"tet"],"tetnice-powiekowe-przysrodkowe":["tt. powiekowe przyśrodkowe","aa. palpebrales mediales",0,"t",0,0,"tet"],"tetnica-grzbietowa-nosa":["t. grzbietowa nosa","a. dorsalis nasi",0,"t",0,["grzbiet i bok nosa"],"tet"]}}},{...q,dane:{grupy:{"naczynia-oka-i-oczodolu":["tetnica-oczna","zyla-oczna-gorna","zyla-oczna-dolna","zyla-srodkowa-siatkowki"],powieki:["powieka-gorna","powieka-dolna"],"gruczol-lzowy":["czesc-oczodolowa-gruczolu-lzowego","czesc-powiekowa-gruczolu-lzowego"]},struktury:{"zatoka-jamista":["zatoka jamista","sinus cavernosus",0,"v",0,0,"zat"],"zyla-srodkowa-siatkowki":["ż. środkowa siatkówki","v. centralis retinae",0,"v",0,0,"zyl"],"zyla-oczna-gorna":["ż. oczna górna","v. ophthalmica superior",0,"v",0,0,"zyl"],"zyla-nosowo-czolowa":["ż. nosowo-czołowa","v. nasofrontalis",0,"v",0,0,"zyl"],"zyla-lzowa":["ż. łzowa","v. lacrimalis",0,"v",0,0,"zyl"],"zyly-wirowate":["żż. wirowate","vv. vorticosae",0,"v",0,0,"zyl"],"zyly-rzeskowe-przednie":["żż. rzęskowe przednie","vv. ciliares anteriores",0,"v",0,0,"zyl"],"zyla-oczna-dolna":["ż. oczna dolna","v. ophthalmica inferior",0,"v",0,0,"zyl"]}}}]);})();
