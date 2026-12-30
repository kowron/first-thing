(()=>{var I=Object.create;var i=Object.defineProperty;var q=Object.getOwnPropertyDescriptor;var S=Object.getOwnPropertyNames;var V=Object.getPrototypeOf,A=Object.prototype.hasOwnProperty;var T=(o,a)=>()=>{try{return a||o((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var X=(o,a,t,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of S(a))!A.call(o,n)&&n!==t&&i(o,n,{get:()=>a[n],enumerable:!(r=q(a,n))||r.enumerable});return o};var e=(o,a,t)=>(t=o!=null?I(V(o)):{},X(a||!o||!o.__esModule?i(t,"default",{value:o,enumerable:!0}):t,o));var z=T((O,y)=>{y.exports=self.AtlasSchematy.klocki});var w=e(z(),1),l=(0,w.naczynia)({id:"s-tetnice-rdzenia",tytul:"Tętnice rdzenia",la:null,drzewo:`
    tetnica-kregowa
      tetnica-rdzeniowa-tylna
        galaz-zespalajaca-lukowata
        wieniec-naczyniowy
      tetnica-rdzeniowa-przednia
        tetnica-koncowa
    galezie-rdzeniowe
      galaz-przednia-kanalu-kregowego [1]
      galaz-tylna-kanalu-kregowego [1]
      tetnica-korzeniowa-przednia
        tetnica-korzeniowa-wielka
      tetnica-korzeniowa-tylna
  `});var k=e(z(),1),s=(0,k.naczynia)({id:"s-zyly-rdzenia",tytul:"Żyły rdzenia",la:null,zyly:!0,drzewo:`
    sploty-zylne-kregowe-zewnetrzne
      sploty-zylne-kregowe-wewnetrzne
        zyly-korzeniowe-przednie [miejsce]
        zyly-korzeniowe-tylne [miejsce]
        zyly-rdzeniowe-zewnetrzne
          zyly-rdzeniowe-wewnetrzne
            zyly-srodkowe-rdzenia-kregowego
            zyly-obwodowe-rdzenia-kregowego
        zyla-korzeniowa-wielka [1]
  `});var p=e(z(),1),d=(0,p.naczynia)({id:"s-tetnice-mozgowia-drzewko",tytul:"Tętnice mózgowia",la:null,drzewo:`
    tetnica-szyjna-wewnetrzna
      tetnica-oczna [1]
      tetnica-laczaca-tylna
      tetnica-naczyniowkowa-przednia
      tetnica-srodkowa-mozgu [pien]
      tetnica-przednia-mozgu
        tetnica-laczaca-przednia [1]
    tetnica-kregowa
      tetnica-rdzeniowa-tylna [1]
      tetnica-dolna-tylna-mozdzku
      tetnica-rdzeniowa-przednia [1]
      tetnica-podstawna [pien]
        tetnica-dolna-przednia-mozdzku
          tetnica-blednika [1]
        galezie-do-mostu
        tetnica-gorna-mozdzku
        tetnica-tylna-mozgu
  `});var c=e(z(),1),m=(0,c.naczynia)({id:"s-zyly-glebokie",tytul:"Żyła wielka mózgu",la:"venae cerebri",zyly:!0,drzewo:`
    zatoka-prosta
      zatoka-strzalkowa-dolna [1]
      zyla-wielka-mozgu [pien]
        zyla-podstawna
        plat-ciala-modzelowatego = płat ciała modzelowatego [miejsce]
        zyla-wewnetrzna-mozgu [pien]
          zyla-przegrody-przezroczystej
          zyla-wzgorzowo-prazkowiowa
          otwor-miedzykomorowy [miejsce]
          zyla-naczyniowkowa
  `});var g=e(z(),1),u=(0,g.obieg)({id:"s-odplyw-zylny",tytul:"Odpływ krwi z mózgu",la:"sinus durae matris",temat:["zyly-mozgowia"],plynie:"zyl",tabela:1,uklad:`
    zyly-gorne-mozgu = żyły górne mózgu | zyla-wielka-mozgu = żyła wielka mózgu | zyly-mozdzku = żyły móżdżku
    |
    zatoka-strzalkowa-gorna = zatoka strzałkowa górna | zatoka-prosta = zatoka prosta | zyly-dolne-mozgu = żyły dolne mózgu
    |
    | splyw-zatok = spływ zatok | zyla-oczna-gorna = żyła oczna górna
    |
    |
    | zatoka-poprzeczna-opony-twardej = zatoka poprzeczna | zatoka-jamista = zatoka jamista
    |
    |
    | zatoka-esowata = zatoka esowata | zatoka-skalista-dolna = zatoka skalista dolna
    |
    zyly-wypustowe = żyły wypustowe | zyla-szyjna-wewnetrzna = żyła szyjna wewnętrzna |
  `,ramki:{"zatoki-grupy-gornej":["zatoka-strzalkowa-gorna","zatoka-prosta","splyw-zatok","zatoka-poprzeczna-opony-twardej","zatoka-esowata"],"zatoki-grupy-dolnej":["zatoka-jamista","zatoka-skalista-dolna"]},polaczenia:`
    zyly-gorne-mozgu -> zatoka-strzalkowa-gorna
    zyla-wielka-mozgu -> zatoka-prosta
    zyly-mozdzku -> zatoka-prosta
    zatoka-strzalkowa-gorna -> splyw-zatok
    zatoka-prosta -> splyw-zatok
    splyw-zatok -> zatoka-poprzeczna-opony-twardej
    zatoka-poprzeczna-opony-twardej -> zatoka-esowata
    zatoka-esowata -> zyla-szyjna-wewnetrzna
    zyly-dolne-mozgu -> zatoka-poprzeczna-opony-twardej
    zyla-oczna-gorna -> zatoka-jamista
    zatoka-jamista -> zatoka-skalista-dolna
    zatoka-jamista -> zatoka-esowata : zatoka-skalista-gorna
    zatoka-skalista-dolna -> zyla-szyjna-wewnetrzna
    zatoka-esowata -> zyly-wypustowe
  `,grupy:{"zyly-mozgowia":["zyly-gorne-mozgu","zyly-dolne-mozgu","zyla-wielka-mozgu","zyly-mozdzku"],"zyly-srodkoscia":["zyly-wypustowe"],"zatoki-opony-twardej":["zatoki-grupy-gornej","zatoki-grupy-dolnej"],"splot-podstawny":["zatoka-skalista-dolna"],"sploty-zylne-kregowe-wewnetrzne":["zatoka-skalista-dolna"]}});var j=e(z(),1),v=(0,j.naczynia)({id:"s-zatoki-uklad",tytul:"Zatoki opony twardej",la:"sinus durae matris",zyly:!0,drzewo:`
    zyla-szyjna-wewnetrzna
      zatoki-brzezne [1]
        zatoka-potyliczna
      zatoka-esowata
        zatoka-skalista-gorna
        zatoka-poprzeczna-opony-twardej [miejsce]
        splyw-zatok [pien]
          zatoka-strzalkowa-gorna
          zatoka-prosta
            zatoka-strzalkowa-dolna
            zyla-wielka-mozgu [1]
      zatoka-skalista-dolna
        zatoka-jamista
          zatoka-klinowo-ciemieniowa
          zatoki-miedzyjamiste
          zyla-oczna-gorna [1]
    sploty-zylne-kregowe-wewnetrzne [1]
      splot-podstawny
  `});var b=e(z(),1),f=(0,b.naczynia)({id:"s-splyw-zatok",tytul:"Spływ zatok",la:"confluens sinuum",zyly:!0,drzewo:`
    < zatoka-poprzeczna-opony-twardej = z. poprzeczna prawa
    < zatoka-poprzeczna-opony-twardej = z. poprzeczna lewa
    < zatoka-potyliczna
    splyw-zatok
      zatoka-strzalkowa-gorna
      zatoka-prosta
  `,karty:{"splyw-zatok":{opis:"W pełni wykształcony rzadko (ok. 10%). Zatoka strzałkowa górna często skręca w jedną z poprzecznych, częściej w prawą."}}});var h=e(z(),1),x=(0,h.obieg)({id:"s-krazenie-plynu",tytul:"Płyn mózgowo-rdzeniowy",la:"liquor cerebrospinalis",temat:["plyn-mozgowo-rdzeniowy"],tabela:1,uklad:`
    splot-naczyniowkowy-komory-bocznej = splot naczyniówkowy komory bocznej | komora-boczna = komory boczne |
    splot-naczyniowkowy-komory-trzeciej = splot naczyniówkowy komory trzeciej | komora-trzecia = komora trzecia |
    splot-naczyniowkowy-komory-czwartej = splot naczyniówkowy komory czwartej | komora-czwarta = komora czwarta | kanal-srodkowy-rdzenia-kregowego = kanał środkowy
    |
    |
    jama-podpajeczynowkowa-rdzenia-kregowego = jama podpajęczynówkowa rdzenia | zbiornik-mozdzkowo-rdzeniowy = zbiornik móżdżkowo-rdzeniowy | jama-podpajeczynowkowa = jama podpajęczynówkowa
    |
    | zatoka-strzalkowa-gorna = zatoka strzałkowa górna | ziarnistosci-pajeczynowki = ziarnistości pajęczynówki
  `,polaczenia:`
    splot-naczyniowkowy-komory-bocznej -> komora-boczna
    splot-naczyniowkowy-komory-trzeciej -> komora-trzecia
    splot-naczyniowkowy-komory-czwartej -> komora-czwarta
    komora-boczna -> komora-trzecia : otwor-miedzykomorowy [1]
    komora-trzecia -> komora-czwarta : wodociag-mozgu [1]
    komora-czwarta -> kanal-srodkowy-rdzenia-kregowego
    komora-czwarta -> zbiornik-mozdzkowo-rdzeniowy : otwor-posrodkowy-komory-czwartej [1]
    komora-czwarta -> jama-podpajeczynowkowa : otwory-boczne-komory-czwartej [1]
    zbiornik-mozdzkowo-rdzeniowy -> jama-podpajeczynowkowa-rdzenia-kregowego
    zbiornik-mozdzkowo-rdzeniowy -> jama-podpajeczynowkowa
    jama-podpajeczynowkowa -> ziarnistosci-pajeczynowki
    ziarnistosci-pajeczynowki -> zatoka-strzalkowa-gorna
  `,grupy:{"jama-podpajeczynowkowa-mozgowia":["jama-podpajeczynowkowa"],"zbiorniki-podpajeczynowkowe":["zbiornik-mozdzkowo-rdzeniowy","jama-podpajeczynowkowa"],"zbiornik-mostu":["jama-podpajeczynowkowa"],"komory-mozgowia":["komora-boczna","komora-trzecia","komora-czwarta"],"sploty-naczyniowkowe":["splot-naczyniowkowy-komory-bocznej","splot-naczyniowkowy-komory-trzeciej","splot-naczyniowkowy-komory-czwartej"]}});self.AtlasSchematy.dodaj([{...l,dane:{grupy:{"naczynia-rdzenia-kregowego":["tetnice-rdzenia-kregowego","zyly-rdzenia-kregowego"],"tetnice-rdzenia-kregowego":["tetnice-rdzeniowe","galezie-rdzeniowe"],"tetnice-rdzeniowe":["tetnica-rdzeniowa-przednia","tetnica-rdzeniowa-tylna"],"zyly-rdzenia-kregowego":["zyly-rdzeniowe-wewnetrzne","zyly-rdzeniowe-zewnetrzne","zyly-korzeniowe-przednie","zyly-korzeniowe-tylne"],"zyly-rdzeniowe-wewnetrzne":["zyly-srodkowe-rdzenia-kregowego","zyly-obwodowe-rdzenia-kregowego"]},struktury:{"tetnica-kregowa":["t. kręgowa","a. vertebralis",0,"t",0,0,"tet"],"tetnica-rdzeniowa-tylna":["t. rdzeniowa tylna","a. spinalis posterior",0,"t",0,0,"tet"],"galaz-zespalajaca-lukowata":["g. zespalająca łukowata","r. anastomoticus arcuatus",0,"t",0,0,"tet"],"wieniec-naczyniowy":["wieniec naczyniowy","vasocorona",0,"t",0,0,"tet"],"tetnica-rdzeniowa-przednia":["t. rdzeniowa przednia","a. spinalis anterior",0,"t",0,["rogi przednie i większość istoty szarej (gałęziami środkowymi)","w rdzeniu przedłużonym piramidy i okolica pośrodkowa"],"tet"],"tetnica-koncowa":["t. końcowa","a. terminalis",0,"t",0,0,"tet"],"galezie-rdzeniowe":["gg. rdzeniowe","rr. spinales",0,"t",0,0,"tet"],"galaz-przednia-kanalu-kregowego":["gałąź przednia","r. anterior canalis vertebralis",0,"t",1,0,"tet"],"galaz-tylna-kanalu-kregowego":["gałąź tylna","r. posterior canalis vertebralis",0,"t",1,0,"tet"],"tetnica-korzeniowa-przednia":["t. korzeniowa przednia","a. radicularis anterior",0,"t",0,0,"tet"],"tetnica-korzeniowa-wielka":["t. korzeniowa wielka","a. radicularis magna",0,"t",0,0,"tet"],"tetnica-korzeniowa-tylna":["t. korzeniowa tylna","a. radicularis posterior",0,"t",0,0,"tet"]}}},{...s,dane:{grupy:{"zyly-rdzeniowe-wewnetrzne":["zyly-srodkowe-rdzenia-kregowego","zyly-obwodowe-rdzenia-kregowego"],"zyly-rdzenia-kregowego":["zyly-rdzeniowe-wewnetrzne","zyly-rdzeniowe-zewnetrzne","zyly-korzeniowe-przednie","zyly-korzeniowe-tylne"],"opona-twarda-rdzenia-kregowego":["blaszka-zewnetrzna-opony-twardej","blaszka-wewnetrzna-opony-twardej"]},struktury:{"sploty-zylne-kregowe-zewnetrzne":["sploty żylne zewnętrzne","plexus venosi vertebrales externi",0,"n",0,0,"zyl"],"sploty-zylne-kregowe-wewnetrzne":["sploty żylne wewnętrzne","plexus venosi vertebrales interni",0,"n",0,0,"zyl"],"zyly-korzeniowe-przednie":["żż. korzeniowe przednie","vv. radiculares anteriores",0,"v",0,0,"zyl"],"zyly-korzeniowe-tylne":["żż. korzeniowe tylne","vv. radiculares posteriores",0,"v",0,0,"zyl"],"zyly-rdzeniowe-zewnetrzne":["żż. rdzeniowe zewnętrzne","vv. spinales externae",0,"v",0,0,"zyl"],"zyly-rdzeniowe-wewnetrzne":["żż. rdzeniowe wewnętrzne","vv. spinales internae",0,"v",0,0,"zyl"],"zyly-srodkowe-rdzenia-kregowego":["żyły środkowe","vv. centrales medullae spinalis",0,"v",0,0,"zyl"],"zyly-obwodowe-rdzenia-kregowego":["żyły obwodowe","vv. periphericae medullae spinalis",0,"v",0,0,"zyl"],"zyla-korzeniowa-wielka":["ż. korzeniowa wielka","v. radicularis magna",0,"v",0,0,"zyl"]}}},{...d,dane:{grupy:{"naczynia-mozgowia":["tetnice-mozgowia","zyly-mozgowia"],"tetnice-mozgowia":["tetnica-szyjna-wewnetrzna","tetnica-kregowa"],"zyly-mozgowia":["zyly-mozgu","zyly-mozdzku"],"zyly-mozgu":["zyly-glebokie-mozgu","zyly-powierzchowne-mozgu"],"zyly-glebokie-mozgu":["zyla-wewnetrzna-mozgu","zyla-wielka-mozgu"],"zyly-powierzchowne-mozgu":["zyly-gorne-mozgu","zyly-dolne-mozgu","zyly-zespalajace","zyla-podstawna"],"zyly-dolne-mozgu":["zyla-przednia-mozgu","zyla-srodkowa-gleboka-mozgu","zyla-srodkowa-powierzchowna-mozgu"],"zyly-zespalajace":["zyla-zespalajaca-gorna","zyla-zespalajaca-dolna"],"zyly-mozdzku":["zyly-gorne-przysrodkowe-mozdzku","zyly-gorne-boczne-mozdzku","zyly-dolne-mozdzku"]},struktury:{"tetnica-szyjna-wewnetrzna":["t. szyjna wewnętrzna","a. carotis interna",0,"t",0,0,"tet"],"tetnica-oczna":["t. oczna","a. ophthalmica",0,"t",1,["cała zawartość oczodołu","część jamy nosowej i zatok","powieki","czoło i nasada nosa"],"tet"],"tetnica-laczaca-tylna":["t. łącząca tylna","a. communicans posterior",0,"t",0,0,"tet"],"tetnica-naczyniowkowa-przednia":["t. naczyniówkowa przednia","a. choroidea anterior",0,"t",0,["splot komory bocznej","odnoga tylna torebki wewnętrznej","ogon jądra ogoniastego"],"tet"],"tetnica-srodkowa-mozgu":["t. środkowa mózgu","a. cerebri media",0,"t",0,["większość powierzchni górno-bocznej","wyspa","jądra podstawne i torebka wewnętrzna"],"tet"],"tetnica-przednia-mozgu":["t. przednia mózgu","a. cerebri anterior",0,"t",0,["powierzchnia przyśrodkowa płata czołowego i ciemieniowego","pas przy górnym brzegu półkuli"],"tet"],"tetnica-laczaca-przednia":["t. łącząca przednia","a. communicans anterior",0,"t",1,0,"tet"],"tetnica-kregowa":["t. kręgowa","a. vertebralis",0,"t",0,0,"tet"],"tetnica-rdzeniowa-tylna":["t. rdzeniowa tylna","a. spinalis posterior",0,"t",1,0,"tet"],"tetnica-dolna-tylna-mozdzku":["t. dolna tylna móżdżku","a. cerebelli inferior posterior",0,"t",0,["rdzeń przedłużony","korzenie nerwów IX i X","móżdżek (tylna część powierzchni dolnej)","splot naczyniówkowy komory czwartej"],"tet"],"tetnica-rdzeniowa-przednia":["t. rdzeniowa przednia","a. spinalis anterior",0,"t",1,["rogi przednie i większość istoty szarej (gałęziami środkowymi)","w rdzeniu przedłużonym piramidy i okolica pośrodkowa"],"tet"],"tetnica-podstawna":["t. podstawna","a. basilaris",0,"t",0,0,"tet"],"tetnica-dolna-przednia-mozdzku":["t. dolna przednia móżdżku","a. cerebelli inferior anterior",0,"t",0,["most","korzenie nerwów VI VII i VIII","móżdżek (przednia część powierzchni dolnej)","splot naczyniówkowy komory czwartej"],"tet"],"tetnica-blednika":["t. błędnika","a. labyrinthi",0,"t",1,["błędnik błoniasty"],"tet"],"galezie-do-mostu":["gg. do mostu","rr. ad pontem",0,"t",0,["most"],"tet"],"tetnica-gorna-mozdzku":["t. górna móżdżku","a. cerebelli superior",0,"t",0,["most","konar mózgu","wzgórek dolny","móżdżek (powierzchnia górna) z konarami i jądrami"],"tet"],"tetnica-tylna-mozgu":["t. tylna mózgu","a. cerebri posterior",0,"t",0,["płat potyliczny","dolna powierzchnia płata skroniowego","wzgórze"],"tet"]}}},{...m,dane:{grupy:{"zyly-mozgu":["zyly-glebokie-mozgu","zyly-powierzchowne-mozgu"],"zyly-glebokie-mozgu":["zyla-wewnetrzna-mozgu","zyla-wielka-mozgu"],"zyly-powierzchowne-mozgu":["zyly-gorne-mozgu","zyly-dolne-mozgu","zyly-zespalajace","zyla-podstawna"],"zyly-dolne-mozgu":["zyla-przednia-mozgu","zyla-srodkowa-gleboka-mozgu","zyla-srodkowa-powierzchowna-mozgu"],"zyly-zespalajace":["zyla-zespalajaca-gorna","zyla-zespalajaca-dolna"],"jadro-ogoniaste":["glowa-jadra-ogoniastego","trzon-jadra-ogoniastego","ogon-jadra-ogoniastego"]},struktury:{"zatoka-prosta":["zatoka prosta","sinus rectus",0,"v",0,0,"zat"],"zatoka-strzalkowa-dolna":["zatoka strzałkowa dolna","sinus sagittalis inferior",0,"v",1,0,"zat"],"zyla-wielka-mozgu":["ż. wielka mózgu","v. cerebri magna",0,"v",0,0,"zyl"],"zyla-podstawna":["ż. podstawna","v. basalis",0,"v",0,0,"zyl"],"plat-ciala-modzelowatego":["płat","splenium corporis callosi",0,"n"],"zyla-wewnetrzna-mozgu":["ż. wewnętrzna mózgu","v. cerebri interna",0,"v",0,0,"zyl"],"zyla-przegrody-przezroczystej":["ż. przegrody przezroczystej","v. septi pellucidi",0,"v",0,0,"zyl"],"zyla-wzgorzowo-prazkowiowa":["ż. wzgórzowo-prążkowiowa","v. thalamostriata",0,"v",0,0,"zyl"],"otwor-miedzykomorowy":["otwór międzykomorowy","foramen interventriculare",0,"m"],"zyla-naczyniowkowa":["ż. naczyniówkowa","v. choroidea",0,"v",0,0,"zyl"]}}},{...u,dane:{grupy:{"zyly-dolne-mozgu":["zyla-przednia-mozgu","zyla-srodkowa-gleboka-mozgu","zyla-srodkowa-powierzchowna-mozgu"],"zyly-mozdzku":["zyly-gorne-przysrodkowe-mozdzku","zyly-gorne-boczne-mozdzku","zyly-dolne-mozdzku"],"zatoki-grupy-gornej":["zatoka-strzalkowa-gorna","zatoka-strzalkowa-dolna","zatoka-prosta","zatoka-poprzeczna-opony-twardej","zatoka-esowata","zatoka-potyliczna","splyw-zatok"],"zatoki-grupy-dolnej":["zatoka-jamista","zatoki-miedzyjamiste","zatoka-klinowo-ciemieniowa","zatoka-skalista-gorna","zatoka-skalista-dolna","splot-podstawny"],"zyly-mozgowia":["zyly-mozgu","zyly-mozdzku"],"zyly-mozgu":["zyly-glebokie-mozgu","zyly-powierzchowne-mozgu"],"zyly-glebokie-mozgu":["zyla-wewnetrzna-mozgu","zyla-wielka-mozgu"],"zyly-powierzchowne-mozgu":["zyly-gorne-mozgu","zyly-dolne-mozgu","zyly-zespalajace","zyla-podstawna"],"zyly-zespalajace":["zyla-zespalajaca-gorna","zyla-zespalajaca-dolna"],"zatoki-opony-twardej":["zatoki-grupy-gornej","zatoki-grupy-dolnej"]},struktury:{"zyly-gorne-mozgu":["żż. górne mózgu","vv. cerebri superiores",0,"v",0,0,"zyl"],"zyla-wielka-mozgu":["ż. wielka mózgu","v. cerebri magna",0,"v",0,0,"zyl"],"zyly-mozdzku":["żż. móżdżku","vv. cerebelli",0,"v",0,0,"zyl"],"zatoka-strzalkowa-gorna":["zatoka strzałkowa górna","sinus sagittalis superior",0,"v",2,0,"zat"],"zatoka-prosta":["zatoka prosta","sinus rectus",0,"v",2,0,"zat"],"zyly-dolne-mozgu":["żż. dolne mózgu","vv. cerebri inferiores",0,"v",0,0,"zyl"],"splyw-zatok":["spływ zatok","confluens sinuum",0,"v",0,0,"zat"],"zyla-oczna-gorna":["ż. oczna górna","v. ophthalmica superior",0,"v",0,0,"zyl"],"zatoka-poprzeczna-opony-twardej":["zatoka poprzeczna","sinus transversus durae matris",0,"v",2,0,"zat"],"zatoka-jamista":["zatoka jamista","sinus cavernosus",0,"v",0,0,"zat"],"zatoka-esowata":["zatoka esowata","sinus sigmoideus",0,"v",0,0,"zat"],"zatoka-skalista-dolna":["zatoka skalista dolna","sinus petrosus inferior",0,"v",2,0,"zat"],"zyly-wypustowe":["żż. wypustowe","vv. emissariae",0,"v",0,0,"zyl"],"zyla-szyjna-wewnetrzna":["ż. szyjna wewnętrzna","v. jugularis interna",0,"v",0,0,"zyl"],"zatoki-grupy-gornej":["zatoki grupy górnej",0,0,"n",0,0,"zat"],"zatoki-grupy-dolnej":["zatoki grupy dolnej",0,0,"n",0,0,"zat"],"zatoka-skalista-gorna":["zatoka skalista górna","sinus petrosus superior",0,"v",2,0,"zat"]}}},{...v,dane:{grupy:{"zatoki-opony-twardej":["zatoki-grupy-gornej","zatoki-grupy-dolnej"],"zatoki-grupy-gornej":["zatoka-strzalkowa-gorna","zatoka-strzalkowa-dolna","zatoka-prosta","zatoka-poprzeczna-opony-twardej","zatoka-esowata","zatoka-potyliczna","splyw-zatok"],"zatoki-grupy-dolnej":["zatoka-jamista","zatoki-miedzyjamiste","zatoka-klinowo-ciemieniowa","zatoka-skalista-gorna","zatoka-skalista-dolna","splot-podstawny"]},struktury:{"zyla-szyjna-wewnetrzna":["ż. szyjna wewnętrzna","v. jugularis interna",0,"v",0,0,"zyl"],"zatoki-brzezne":["zatoki brzeżne","sinus marginales",0,"v",1,0,"zat"],"zatoka-potyliczna":["zatoka potyliczna","sinus occipitalis",0,"v",0,0,"zat"],"zatoka-esowata":["zatoka esowata","sinus sigmoideus",0,"v",0,0,"zat"],"zatoka-skalista-gorna":["zatoka skalista górna","sinus petrosus superior",0,"v",0,0,"zat"],"zatoka-poprzeczna-opony-twardej":["zatoka poprzeczna","sinus transversus durae matris",0,"v",0,0,"zat"],"splyw-zatok":["spływ zatok","confluens sinuum",0,"v",0,0,"zat"],"zatoka-strzalkowa-gorna":["zatoka strzałkowa górna","sinus sagittalis superior",0,"v",0,0,"zat"],"zatoka-prosta":["zatoka prosta","sinus rectus",0,"v",0,0,"zat"],"zatoka-strzalkowa-dolna":["zatoka strzałkowa dolna","sinus sagittalis inferior",0,"v",0,0,"zat"],"zyla-wielka-mozgu":["ż. wielka mózgu","v. cerebri magna",0,"v",1,0,"zyl"],"zatoka-skalista-dolna":["zatoka skalista dolna","sinus petrosus inferior",0,"v",0,0,"zat"],"zatoka-jamista":["zatoka jamista","sinus cavernosus",0,"v",0,0,"zat"],"zatoka-klinowo-ciemieniowa":["zatoka klinowo-ciemieniowa","sinus sphenoparietalis",0,"v",0,0,"zat"],"zatoki-miedzyjamiste":["zatoki międzyjamiste","sinus intercavernosi",0,"v",0,0,"zat"],"zyla-oczna-gorna":["ż. oczna górna","v. ophthalmica superior",0,"v",1,0,"zyl"],"sploty-zylne-kregowe-wewnetrzne":["sploty żylne wewnętrzne","plexus venosi vertebrales interni",0,"n",1,0,"zyl"],"splot-podstawny":["splot podstawny","plexus basilaris",0,"n",0,0,"zyl"]}}},{...f,dane:{struktury:{"zatoka-poprzeczna-opony-twardej":["zatoka poprzeczna","sinus transversus durae matris",0,"v",0,0,"zat"],"zatoka-potyliczna":["zatoka potyliczna","sinus occipitalis",0,"v",0,0,"zat"],"splyw-zatok":["spływ zatok","confluens sinuum",0,"v",0,0,"zat"],"zatoka-strzalkowa-gorna":["zatoka strzałkowa górna","sinus sagittalis superior",0,"v",0,0,"zat"],"zatoka-prosta":["zatoka prosta","sinus rectus",0,"v",0,0,"zat"]}}},{...x,dane:{grupy:{"jama-podpajeczynowkowa":["jama-podpajeczynowkowa-rdzenia-kregowego","jama-podpajeczynowkowa-mozgowia"],"komora-boczna":["rog-przedni-komory-bocznej","czesc-srodkowa-komory-bocznej","trojkat-komory-bocznej","rog-tylny-komory-bocznej","rog-dolny-komory-bocznej"],"zbiorniki-podpajeczynowkowe":["zbiornik-mozdzkowo-rdzeniowy","zbiornik-podstawny"],"zbiornik-podstawny":["zbiornik-mostu","zbiornik-miedzykonarowy","zbiornik-skrzyzowania","zbiornik-blaszki-krancowej"],"komory-mozgowia":["komora-boczna","komora-trzecia","wodociag-mozgu","komora-czwarta"],"sploty-naczyniowkowe":["splot-naczyniowkowy-komory-bocznej","splot-naczyniowkowy-komory-trzeciej","splot-naczyniowkowy-komory-czwartej"]},struktury:{"splot-naczyniowkowy-komory-bocznej":["splot naczyniówkowy","plexus choroideus ventriculi lateralis",0,"n"],"komora-boczna":["komora boczna","ventriculus lateralis",0,"n"],"splot-naczyniowkowy-komory-trzeciej":["splot naczyniówkowy","plexus choroideus ventriculi tertii",0,"n",1],"komora-trzecia":["komora trzecia","ventriculus tertius",0,"n"],"splot-naczyniowkowy-komory-czwartej":["splot naczyniówkowy","plexus choroideus ventriculi quarti",0,"n",1],"komora-czwarta":["komora czwarta","ventriculus quartus",0,"n"],"kanal-srodkowy-rdzenia-kregowego":["kanał środkowy","canalis centralis medullae spinalis",0,"m",1],"jama-podpajeczynowkowa-rdzenia-kregowego":["jama podpajęczynówkowa",0,0,"m",1],"zbiornik-mozdzkowo-rdzeniowy":["zbiornik móżdżkowo-rdzeniowy","cisterna cerebellomedullaris",0,"n"],"jama-podpajeczynowkowa":["jama podpajęczynówkowa","cavum subarachnoideale",0,"m"],"zatoka-strzalkowa-gorna":["zatoka strzałkowa górna","sinus sagittalis superior",0,"v",1,0,"zat"],"ziarnistosci-pajeczynowki":["ziarnistości pajęczynówki","granulationes arachnoideales",0,"n"],"otwor-miedzykomorowy":["otwór międzykomorowy","foramen interventriculare",0,"m"],"wodociag-mozgu":["wodociąg mózgu","aqueductus cerebri",0,"m"],"otwor-posrodkowy-komory-czwartej":["otwór pośrodkowy","apertura mediana ventriculi quarti",0,"m"],"otwory-boczne-komory-czwartej":["otwory boczne","aperturae laterales ventriculi quarti",0,"m"]}}}]);})();
