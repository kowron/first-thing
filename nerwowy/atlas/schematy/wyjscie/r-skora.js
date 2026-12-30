(()=>{var p=Object.create;var i=Object.defineProperty;var d=Object.getOwnPropertyDescriptor;var g=Object.getOwnPropertyNames;var b=Object.getPrototypeOf,m=Object.prototype.hasOwnProperty;var h=(a,o)=>()=>{try{return o||a((o={exports:{}}).exports,o),o.exports}catch(r){throw o=0,r}};var j=(a,o,r,k)=>{if(o&&typeof o=="object"||typeof o=="function")for(let s of g(o))!m.call(a,s)&&s!==r&&i(a,s,{get:()=>o[s],enumerable:!(k=d(o,s))||k.enumerable});return a};var t=(a,o,r)=>(r=a!=null?p(b(a)):{},j(o||!a||!a.__esModule?i(r,"default",{value:a,enumerable:!0}):r,a));var e=h((x,n)=>{n.exports=self.AtlasSchematy.klocki});var w=t(e(),1),l=(0,w.narzad)({id:"s-skora-warstwy",tytul:"Skóra w przekroju",la:"cutis",temat:["skora","powloka-wspolna"],warstwy:`
    naskorek:
      warstwa-zrogowaciala 12 naskorek wlokna
      warstwa-jasna 6 szklo
      warstwa-ziarnista 8 skora kropki
      warstwa-kolczysta 16 skora komorki
      warstwa-podstawna 10 naskorek slupki fala
    skora-wlasciwa:
      warstwa-brodawkowa 20 laczna
      warstwa-podbrodawkowa 14 laczna wlokna
      warstwa-siateczkowata 56 laczna wlokna
    tkanka-podskorna 64 tluszcz zraziki
    powiez-powierzchowna 10 wlokno wlokna
  `,pola:[["wlosy","wlos",(0,w.pas)([[-32,-16],[-41,30],[-58,128]],[3,4,9])],["miesien-przywlosowy","miesien",(0,w.pas)([[22,70],[-2,98],[-42,122]],6)],["gruczoly-lojowe","gruczol",(0,w.elipsa)(-34,84,7,13,12),{wz:"zraziki"}],["gruczoly-potowe","gruczol",(0,w.pas)([[40,2],[36,30],[44,60],[38,100],[42,150],[32,166],[44,178],[56,166],[46,160]],5)]],dodaj:[["brodawki-skory",14,66]]});var z=t(e(),1),c=(0,z.obieg)({id:"s-skora-cieplo",tytul:"Skóra: ciepło i zimno",la:"cutis",temat:["klebki-naczyniowe-skory"],plynie:"tet",impuls:{napis:"Puść krew"},tabela:1,uklad:`
    ~c = w cieple: / splot rozszerzony | | ~z = w zimnie: / splot zwężony
    |
    | petle-naczyniowe-brodawek = pętle naczyniowe brodawek | wlokna-autonomiczne-skory = włókna autonomiczne skóry
    |
    tetnicza-siec-podbrodawkowa = tętnicza sieć podbrodawkowa | | splot-zylny-podbrodawkowy = splot żylny podbrodawkowy
    |
    |
    | gruczoly-potowe = gruczoły potowe |
    |
    |
    tetnicza-siec-skorna = tętnicza sieć skórna | klebki-naczyniowe-skory = kłębki naczyniowe skóry | zylna-siec-skorna = żylna sieć skórna
  `,polaczenia:`
    tetnicza-siec-skorna -> tetnicza-siec-podbrodawkowa
    tetnicza-siec-podbrodawkowa -> petle-naczyniowe-brodawek
    petle-naczyniowe-brodawek -> splot-zylny-podbrodawkowy [zyl]
    splot-zylny-podbrodawkowy -> zylna-siec-skorna [zyl]
    tetnicza-siec-skorna -> klebki-naczyniowe-skory
    klebki-naczyniowe-skory -> zylna-siec-skorna [zyl]
    tetnicza-siec-skorna -> gruczoly-potowe
    gruczoly-potowe -> splot-zylny-podbrodawkowy [zyl]
    wlokna-autonomiczne-skory -> splot-zylny-podbrodawkowy [wspol x1]
    wlokna-autonomiczne-skory -> gruczoly-potowe [wspol x1]
  `,grupy:{naskorek:["petle-naczyniowe-brodawek"]}});var y=t(e(),1),u=(0,y.naczynia)({id:"s-sutek-naczynia",tytul:"Sutek – krew i chłonka",la:"glandula mammaria",temat:["gruczol-sutkowy"],drzewo:`
    < galezie-sutkowe-gruczolu-sutkowego.1 = tt. międzyżebrowe          // trzy źródła
    < galezie-sutkowe-gruczolu-sutkowego.2 = t. piersiowa boczna
    < galezie-sutkowe-gruczolu-sutkowego.3 = t. piersiowa wewnętrzna
    galezie-sutkowe-gruczolu-sutkowego = gg. sutkowe > gruczoł, brodawka i otoczka
    splot-zylny-otoczki-brodawkowej = splot żylny otoczki [zyl]
    < drogi-odplywu-chlonki-z-sutka.1 = do węzłów pachowych               // cztery drogi; pierwsza główna
    < drogi-odplywu-chlonki-z-sutka.2 = do węzłów międzyżebrowych
    < drogi-odplywu-chlonki-z-sutka.3 = do węzłów mostkowych
    < drogi-odplywu-chlonki-z-sutka.4 = do węzłów międzypiersiowych
    drogi-odplywu-chlonki-z-sutka = drogi chłonki
      splot-chlonny-skorny-sutka = splot chłonny skórny
      splot-chlonny-gruczolowy-sutka = splot chłonny gruczołowy
  `,bez:{"nerwy-nadobojczykowe":"to nerwy, a drzewko naczyń rysuje krew i chłonkę – są na karcie gruczołu","galezie-sutkowe-boczne":"gałęzie nerwów, jak wyżej","galezie-sutkowe-przysrodkowe":"gałęzie nerwów, jak wyżej"},karty:{"gruczol-sutkowy":{opis:"Skórę sutka czują gałęzie nerwów nadobojczykowych i międzyżebrowych.",wiersze:[{znak:"czucie",tytul:"Nerwy skóry",lista:[["nerwy-nadobojczykowe","nerwy nadobojczykowe"],["galezie-sutkowe-boczne","gałęzie sutkowe boczne"],["galezie-sutkowe-przysrodkowe","gałęzie sutkowe przyśrodkowe"]].map(([a,o])=>({id:a,t:o})),otwarte:!0}]},"galezie-sutkowe-gruczolu-sutkowego":{opis:"Do gruczołu i do brodawki z otoczką, z trzech źródeł."},"drogi-odplywu-chlonki-z-sutka":{opis:"Główna droga prowadzi do węzłów pachowych; z międzypiersiowych chłonka też trafia do pachowych."}}});self.AtlasSchematy.dodaj([{...l,dane:{grupy:{naskorek:["warstwa-zrogowaciala","warstwa-jasna","warstwa-ziarnista","warstwa-kolczysta","warstwa-podstawna"],"warstwa-zrogowaciala":["warstwa-oddzielajaca-sie-naskorka","warstwa-zbita-naskorka"],"skora-wlasciwa":["warstwa-brodawkowa","warstwa-podbrodawkowa","warstwa-siateczkowata"],"gruczoly-potowe":["cialo-gruczolu-potowego","przewod-potowy","otwor-potowy"],wlosy:["lodyga-wlosa","korzen-wlosa"],"powloka-wspolna":["skora","tkanka-podskorna","przydatki-skory"],skora:["naskorek","skora-wlasciwa"],"przydatki-skory":["gruczoly-skory","wlosy","paznokcie"],"gruczoly-skory":["gruczoly-potowe","wielkie-gruczoly-klebkowate","gruczoly-lojowe","gruczol-sutkowy"],"wielkie-gruczoly-klebkowate":["gruczoly-pachowe","gruczoly-okoloodbytowe","gruczoly-rzeskowe","gruczoly-woskowinowe","gruczoly-przedsionkowe-nosa","gruczoly-otoczki"],"gruczol-sutkowy":["cialo-sutka","cialo-tluszczowe-sutka","brodawka-sutka","otoczka-brodawki-sutkowej"],"cialo-sutka":["platy-gruczolu-sutkowego"],"platy-gruczolu-sutkowego":["placiki-gruczolu-sutkowego"],paznokcie:["korzen-paznokcia","cialo-paznokcia","czesc-wolna-paznokcia"],"naczynia-skory":["sieci-tetnicze-skory","petle-naczyniowe-brodawek","sieci-zylne-skory","klebki-naczyniowe-skory","naczynia-chlonne-skory"],"sieci-tetnicze-skory":["tetnicza-siec-powieziowa","tetnicza-siec-skorna","tetnicza-siec-podbrodawkowa"],"sieci-zylne-skory":["splot-zylny-podbrodawkowy","zylna-siec-skorna"],"naczynia-chlonne-skory":["podnaskorkowa-siec-naczyn-limfatycznych-wlosowatych","gleboka-skorna-siec-naczyn-limfatycznych-wlosowatych","splot-limfatyczny-podskorny"],"nerwy-skory":["siec-nerwowa-podbrodawkowa","wlokna-autonomiczne-skory"]},struktury:{"warstwa-zrogowaciala":["warstwa zrogowaciała","stratum corneum",0,"n"],"warstwa-jasna":["warstwa jasna","stratum lucidum",0,"n",1],"warstwa-ziarnista":["warstwa ziarnista","stratum granulosum",0,"n",1],"warstwa-kolczysta":["warstwa kolczysta","stratum spinosum",0,"n"],"warstwa-podstawna":["warstwa podstawna","stratum basale",0,"n"],"warstwa-brodawkowa":["warstwa brodawkowa","stratum papillare",0,"n"],"warstwa-podbrodawkowa":["warstwa podbrodawkowa","stratum subpapillare",0,"n"],"warstwa-siateczkowata":["warstwa siateczkowata","stratum reticulare",0,"n"],"tkanka-podskorna":["tkanka podskórna","tela subcutanea",0,"n"],"powiez-powierzchowna":["powięź powierzchowna","fascia superficialis",0,"n"],wlosy:["włosy","pili",0,"n"],"miesien-przywlosowy":["m. przywłosowy","m. errector pili","w","n",1],"gruczoly-lojowe":["gruczoły łojowe","glandulae sebaceae",0,"o"],"gruczoly-potowe":["gruczoły potowe","glandulae sudoriferae","w","o"],"brodawki-skory":["brodawki skóry","papillae cutis",0,"n"],naskorek:["naskórek","epidermis",0,"n"],"skora-wlasciwa":["skóra właściwa","corium",0,"n"]}}},{...c,dane:{grupy:{"gruczoly-potowe":["cialo-gruczolu-potowego","przewod-potowy","otwor-potowy"],naskorek:["warstwa-zrogowaciala","warstwa-jasna","warstwa-ziarnista","warstwa-kolczysta","warstwa-podstawna"],"warstwa-zrogowaciala":["warstwa-oddzielajaca-sie-naskorka","warstwa-zbita-naskorka"]},struktury:{"petle-naczyniowe-brodawek":["pętle naczyniowe brodawek",0,0,"n"],"wlokna-autonomiczne-skory":["włókna autonomiczne skóry",0,"w","n",1],"tetnicza-siec-podbrodawkowa":["tętnicza sieć podbrodawkowa","rete arteriosum subpapillare",0,"n"],"splot-zylny-podbrodawkowy":["splot żylny podbrodawkowy","plexus venosus subpapillaris",0,"n"],"gruczoly-potowe":["gruczoły potowe","glandulae sudoriferae","w","o"],"tetnicza-siec-skorna":["tętnicza sieć skórna","rete arteriosum dermale",0,"n",1,["podściółka tłuszczowa","gruczoły potowe","mieszek włosa"]],"klebki-naczyniowe-skory":["kłębki naczyniowe skóry","glomera cutis",0,"n"],"zylna-siec-skorna":["żylna sieć skórna","plexus venosus dermalis",0,"n",1]}}},{...u,dane:{grupy:{"gruczol-sutkowy":["cialo-sutka","cialo-tluszczowe-sutka","brodawka-sutka","otoczka-brodawki-sutkowej"],"cialo-sutka":["platy-gruczolu-sutkowego"],"platy-gruczolu-sutkowego":["placiki-gruczolu-sutkowego"]},struktury:{"galezie-sutkowe-gruczolu-sutkowego.1":["gałęzie sutkowe 1","rr. mammarii",0,"t",2,0,"tet"],"galezie-sutkowe-gruczolu-sutkowego.2":["gałęzie sutkowe 2","rr. mammarii",0,"t",2,0,"tet"],"galezie-sutkowe-gruczolu-sutkowego.3":["gałęzie sutkowe 3","rr. mammarii",0,"t",2,0,"tet"],"galezie-sutkowe-gruczolu-sutkowego":["gałęzie sutkowe","rr. mammarii",0,"t",0,0,"tet"],"splot-zylny-otoczki-brodawkowej":["splot żylny otoczki brodawkowej","plexus venosus areolaris",0,"n"],"drogi-odplywu-chlonki-z-sutka.1":["drogi odpływu chłonki z sutka 1",0,0,"n",2,0,"chl"],"drogi-odplywu-chlonki-z-sutka.2":["drogi odpływu chłonki z sutka 2",0,0,"n",2,0,"chl"],"drogi-odplywu-chlonki-z-sutka.3":["drogi odpływu chłonki z sutka 3",0,0,"n",2,0,"chl"],"drogi-odplywu-chlonki-z-sutka.4":["drogi odpływu chłonki z sutka 4",0,0,"n",2,0,"chl"],"drogi-odplywu-chlonki-z-sutka":["drogi odpływu chłonki z sutka",0,0,"n",0,0,"chl"],"splot-chlonny-skorny-sutka":["splot chłonny skórny sutka",0,0,"n",0,0,"chl"],"splot-chlonny-gruczolowy-sutka":["splot chłonny gruczołowy sutka",0,0,"n",0,0,"chl"]}}}]);})();
