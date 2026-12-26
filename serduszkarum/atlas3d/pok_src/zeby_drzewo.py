# -*- coding: utf-8 -*-
"""Drzewo regionu „zeby” (zęby i ślinianki). Uruchom: python3 pok_src/zeby_drzewo.py → pok_dane/zeby.json (+ braki naczyń).
Treść: Bochenek t. III s. 38–99 i t. V; notatki Brzuszka zeby.md, slinianki.md. Współrzędne w „gdzie” = mm modelu (x+ lewa, y− przód, z góra)."""
import json, os
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def W(i, n, la, typ, s, opis, gdzie, en=None, c=None, **kw):
    w = {'id': i, 'n': n, 'la': la, 'en': en, 'typ': typ, 's': s, 'i': opis, 'gdzie': gdzie}
    w.update({k: v for k, v in kw.items() if v})
    if c: w['c'] = c
    return {k: v for k, v in w.items() if v is not None}

# ——— naczynia ———
def N(t, z, tt, zt, s): return {'t': t, 'z': z, 'tt': tt, 'zt': zt, 's': s}
ZGT = N(['t-zebodolowa-gorna-tylna', 't-podoczodolowa', 'tt-zebodolowe-gorne-przednie', 't-zebodolowa-dolna'],
        ['z-zebodolowe-gorne', 'z-zebodolowa-dolna', 'z-splot-skrzydlowy'],
        'Wszystkie zęby zaopatrują gałęzie tętnicy szczękowej: górne tylne – t. zębodołowa górna tylna, górne przednie – tt. zębodołowe górne przednie od t. podoczodołowej, dolne – t. zębodołowa dolna biegnąca w kanale żuchwy. Gałązki idą do zębodołów, ozębnej, dziąseł i przez otwór szczytowy do miazgi.',
        'Żyły towarzyszą tętnicom i uchodzą do splotu skrzydłowego.', 'III 80–81; V 298–299')
G_TYL = N(['t-zebodolowa-gorna-tylna'], ['z-zebodolowe-gorne', 'z-splot-skrzydlowy'],
          'T. zębodołowa górna tylna (od t. szczękowej) wchodzi w otwory na guzie szczęki i kanalikami w kości dochodzi do korzeni; zespala się z tt. zębodołowymi górnymi przednimi.',
          'Do żż. zębodołowych górnych i splotu skrzydłowego.', 'III 80–81; V 298')
G_PRZ = N(['t-podoczodolowa', 'tt-zebodolowe-gorne-przednie'], ['z-zebodolowe-gorne', 'z-splot-skrzydlowy'],
          'Tt. zębodołowe górne przednie odchodzą od t. podoczodołowej, biegną kanalikami ściany szczęki do korzeni i zespalają się z t. zębodołową górną tylną.',
          'Do splotu skrzydłowego.', 'III 81; V 299')
DOL = N(['t-zebodolowa-dolna'], ['z-zebodolowa-dolna', 'z-splot-skrzydlowy'],
        'T. zębodołowa dolna wchodzi otworem żuchwy do kanału żuchwy i na całej długości oddaje gałązki do zębów, zębodołów i dziąseł.',
        'Ż. zębodołowa dolna uchodzi do splotu skrzydłowego.', 'III 81; V 298')
GOR = N(['t-zebodolowa-gorna-tylna', 't-podoczodolowa', 'tt-zebodolowe-gorne-przednie'], ['z-zebodolowe-gorne', 'z-splot-skrzydlowy'],
        'Zęby tylne: t. zębodołowa górna tylna; przednie: tt. zębodołowe górne przednie od t. podoczodołowej. Zespalają się one w kanalikach ściany szczęki.',
        'Do splotu skrzydłowego.', 'III 80–81; V 298–299')

# ——— zęby stałe i mleczne (lewa strona; prawa z lustra) ———
def T(i, n, la, s, opis, gdzie, en, nacz, **kw): return W(i, n, la, 'zab', s, opis, gdzie, en, nacz=nacz, **kw)
siekacze = W('p-zb-siekacze', 'zęby sieczne', 'dentes incisivi', 'grupa', '54–56',
  'Siekacze mają koronę w kształcie dłuta z wąską krawędzią sieczną i jeden korzeń spłaszczony z boków. Powierzchnia wargowa jest prawie czworokątna i wypukła, językowa trójkątna, wklęsła, z guzkiem zębowym przy szyjce. Służą do odgryzania kęsów; w każdej ćwiartce są dwa.',
  'Po dwa zęby od linii pośrodkowej w każdej ćwiartce; widok od przodu i od strony jamy ustnej.', 'Incisor tooth', nacz=N(['tt-zebodolowe-gorne-przednie', 't-zebodolowa-dolna'], ['z-zebodolowe-gorne', 'z-zebodolowa-dolna'], 'Górne: tt. zębodołowe górne przednie; dolne: t. zębodołowa dolna.', 'Do splotu skrzydłowego.', 'III 81; V 298–299'), c=[
  T('p-zb-siekacz-gorny-przysrodkowy', 'siekacz górny przyśrodkowy', 'dens incisivus medialis superior', '55',
    'Największy z siekaczy, od przodu łopatowaty. Ma jeden stożkowaty korzeń, zwykle lekko odchylony w bok. Wyrzyna się w 7.–8. roku.', 'Baza: ząb w x −1…8, y −183…−170, z 1452–1479; pierwszy od linii pośrodkowej w łuku górnym.', '~Upper central incisor', G_PRZ),
  T('p-zb-siekacz-gorny-boczny', 'siekacz górny boczny', 'dens incisivus lateralis superior', '55',
    'Mniejszy i węższy od przyśrodkowego, z silniej wklęsłą powierzchnią podniebienną i czasem wielkim guzkiem zębowym, za którym może występować dołek – otwór ślepy.', 'Baza: x 6…16, y −181…−169, z 1452–1481; drugi od linii pośrodkowej.', '~Upper lateral incisor', G_PRZ),
  T('p-zb-siekacz-dolny-przysrodkowy', 'siekacz dolny przyśrodkowy', 'dens incisivus medialis inferior', '55–56',
    'Najmniejszy z siekaczy. Kąty krawędzi siecznej są po obu stronach ostre, a korzeń prawie pionowy, więc stronę zęba trudno rozpoznać. Styka się tylko z jednym zębem górnym – siekaczem przyśrodkowym.', 'Baza: x −1…5, y −179…−160, z 1428–1454; pierwszy w łuku dolnym.', '~Lower central incisor', DOL),
  T('p-zb-siekacz-dolny-boczny', 'siekacz dolny boczny', 'dens incisivus lateralis inferior', '55–56',
    'Większy od dolnego przyśrodkowego (odwrotnie niż w szczęce). Kąt boczny korony jest zaokrąglony, a korzeń zwykle odchylony w bok, więc widać cechę kąta i korzenia.', 'Baza: x 4…11, y −178…−161, z 1428–1454.', '~Lower lateral incisor', DOL),
  W('p-zb-zabki-sieczne', 'ząbki i listewki siekaczy', None, 'czesc', '54',
    'Na powierzchni wargowej świeżo wyrżniętego siekacza biegną trzy niskie listewki podłużne, a krawędź sieczna ma trzy stępione ząbki, które szybko się ścierają.', 'Na siekaczu górnym przyśrodkowym: 3 płytkie pionowe wały od przodu i 3 guzeczki na krawędzi.', '~Mamelons and ridges of incisor', alias=['ząbki sieczne']),
  W('p-zb-otwor-slepy-siekacza', 'otwór ślepy siekacza', 'foramen caecum', 'otwor', '55',
    'Głęboki dołek, który może występować na powierzchni podniebiennej górnego siekacza bocznego, między wielkim guzkiem zębowym a resztą korony. Zalegają w nim resztki pokarmu i łatwo zaczyna się próchnica.', 'Punkt na powierzchni podniebiennej p-zb-siekacz-gorny-boczny, tuż nad szyjką (widok od strony jamy ustnej, od dołu).', '~Blind foramen of lateral incisor')])
kly = W('p-zb-kly', 'kły', 'dentes canini', 'grupa', '56–57',
  'Najsilniejsze zęby jednokorzeniowe. Zamiast krawędzi siecznej mają wierzchołek żucia (dens cuspidatus): krótszy odcinek przyśrodkowy spotyka się w nim z dłuższym bocznym. Koronę mają grubą wargowo-językowo, z guzkiem zębowym od strony jamy ustnej.',
  'Po jednym w ćwiartce, trzeci od linii pośrodkowej, na zakręcie łuku.', 'Canine tooth', alias=['dens cuspidatus'], c=[
  T('p-zb-kiel-gorny', 'kieł górny', 'dens caninus superior', '56',
    'Najdłuższy ząb uzębienia (ok. 27 mm). Korona jest mniej więcej pięciokątna, a korzeń mocny, trójkątno-owalny, z podłużnymi rowkami i wierzchołkiem często zagiętym w bok lub ku tyłowi. Wyrzyna się w 11.–13. roku.', 'Baza: x 12…21, y −176…−167, z 1453–1485; korzeń sięga najwyżej ze wszystkich.', '~Upper canine', G_PRZ),
  T('p-zb-kiel-dolny', 'kieł dolny', 'dens caninus inferior', '57',
    'Ma węższą i dłuższą koronę oraz krótszy korzeń niż kieł górny. Korzeń jest owalny, spłaszczony z boków; szybko ściera się wierzchołek korony.', 'Baza: x 8…16, y −174…−158, z 1427–1454.', '~Lower canine', DOL),
  W('p-zb-wierzcholek-kla', 'wierzchołek żucia kła', None, 'czesc', '56',
    'Zamiast krawędzi siecznej kieł ma na wolnym końcu korony ostry wierzchołek (stąd dens cuspidatus). Ramię przyśrodkowe krawędzi jest krótsze od bocznego, a kąt boczny bardziej zaokrąglony.', 'Punkt na szczycie korony kła (dolny koniec górnego, górny koniec dolnego), widok od przodu.', '~Cusp of canine', alias=['wierzchołek żucia']),
  W('p-zb-grzebienie-kla', 'grzebienie kła', None, 'linia', '56',
    'Od wierzchołka kła górnego biegnie grzebień dzielący powierzchnię wargową na bardziej wypukłą część przyśrodkową i boczną; wyraźniejszy grzebień ma powierzchnia podniebienna.', 'Dwie linie od wierzchołka ku szyjce na p-zb-kiel-gorny (z przodu i od podniebienia).', '~Ridges of canine')])
przedtrz = W('p-zb-przedtrzonowe', 'zęby przedtrzonowe', 'dentes praemolares', 'grupa', '57–59',
  'Przejście od kłów do trzonowców: mają powierzchnię żucia z dwoma guzkami (zęby dwuguzkowe), policzkowym i językowym, rozdzielonymi podłużną bruzdą. Korzeń jest spłaszczony od przodu do tyłu, z rowkami, lekko pochylony ku tyłowi. Przecierają pokarm; w uzębieniu mlecznym ich nie ma.',
  'Czwarty i piąty ząb od linii pośrodkowej; oglądać z góry/dołu (powierzchnie żucia) i od policzka.', 'Premolar tooth', alias=['przedtrzonowce', 'zęby trzonowe małe', 'zęby dwuguzkowe', 'dentes bicuspidati'], c=[
  T('p-zb-przedtrzonowy-gorny-1', 'pierwszy ząb przedtrzonowy górny', 'dens praemolaris primus superior', '58',
    'Korona ma obwód czworokątny, wydłużony policzkowo-podniebiennie; guzek policzkowy jest wyższy od podniebiennego. Korzeń często dzieli się na policzkowy i podniebienny; kanały są zwykle dwa. Wyrzyna się w 9.–11. roku.', 'Baza: x 15…25, y −168…−159, z 1455–1483. Rozdwojony korzeń pokazać.', '~Upper first premolar', G_TYL),
  T('p-zb-przedtrzonowy-gorny-2', 'drugi ząb przedtrzonowy górny', 'dens praemolaris secundus superior', '58',
    'Oba guzki są mniej więcej równej wysokości. Korzeń jest zwykle pojedynczy, ale głęboko wyżłobiony.', 'Baza: x 18…28, y −161…−154, z 1456–1482.', '~Upper second premolar', G_TYL),
  T('p-zb-przedtrzonowy-dolny-1', 'pierwszy ząb przedtrzonowy dolny', 'dens praemolaris primus inferior', '58–59',
    'Obwód korony mniej więcej okrągły. Guzek językowy jest mały i niski, przez co ząb bywa podobny do kła; guzki często łączy grzebień szkliwa dzielący bruzdę na dołek przedni i tylny. Korzeń pojedynczy.', 'Baza: x 13…21, y −168…−153, z 1432–1455.', '~Lower first premolar', DOL),
  T('p-zb-przedtrzonowy-dolny-2', 'drugi ząb przedtrzonowy dolny', 'dens praemolaris secundus inferior', '58–59',
    'Większy od pierwszego, z silniej rozwiniętym guzkiem językowym, tylko nieco niższym od policzkowego. Ma jeden okrągławy, silniejszy korzeń.', 'Baza: x 16…24, y −161…−147, z 1432–1456.', '~Lower second premolar', DOL),
  W('p-zb-guzek-policzkowy', 'guzek policzkowy', None, 'czesc', '57',
    'Guzek powierzchni żucia leżący od strony policzka, w zębach przedtrzonowych górnych i dolnych; wyższy od językowego, tylko w drugim górnym równy. W zębach górnych zachodzi od zewnątrz na zęby dolne.', 'Na przedtrzonowcu, strona policzkowa powierzchni żucia.', '~Buccal cusp'),
  W('p-zb-guzek-jezykowy', 'guzek językowy (podniebienny)', None, 'czesc', '57',
    'Guzek od strony jamy ustnej, w zębach przedtrzonowych górnych i dolnych; odpowiednik guzka zębowego siekaczy i kłów. Guzek podniebienny zębów górnych wchodzi w zagłębienie między guzkami zębów dolnych.', 'Na przedtrzonowcu, strona językowa/podniebienna.', '~Lingual (palatal) cusp', alias=['guzek podniebienny']),
  W('p-zb-bruzda-przedtrzonowca', 'bruzda podłużna przedtrzonowca', None, 'bruzda', '57',
    'Biegnie równolegle do łuku zębowego między guzkami, a przy obu końcach rozdwaja się w małe ramiona. Bywa głęboka, z cienkim szkliwem na dnie – tu zwykle zaczyna się próchnica.', 'Linia na powierzchni żucia przedtrzonowca, widok od strony żucia.', '~Longitudinal fissure of premolar'),
  W('p-zb-listewki-brzezne', 'listewki brzeżne szkliwa', None, 'czesc', '57',
    'Dwa wały szkliwa, przedni i tylny, łączące guzek policzkowy z językowym i ograniczające bruzdę.', 'Dwie krawędzie z przodu i z tyłu powierzchni żucia przedtrzonowca.', '~Marginal ridges')])
def M(i, n, la, s, opis, gdzie, en, nacz): return T(i, n, la, s, opis, gdzie, en, nacz)
trzon = W('p-zb-trzonowe', 'zęby trzonowe', 'dentes molares', 'grupa', '59–63',
  'Mają najsilniejszą koronę z 3–5 guzkami (zęby wieloguzkowe) i 2–3 korzenie. Guzki zębów górnych i dolnych zazębiają się, co pozwala rozcierać i mleć pokarm; leżą najbliżej przyczepów mięśni żucia, więc powstaje tu największy ucisk. Komora leży głównie w szyjce i ma tyle uchyłków, ile guzków.',
  'Trzy ostatnie zęby każdej ćwiartki; oglądać z góry/dołu i od policzka.', 'Molar tooth', alias=['trzonowce', 'zęby trzonowe właściwe', 'zęby trzonowe wielkie', 'zęby wieloguzkowe', 'dentes multicuspidati'], c=[
  M('p-zb-trzonowy-gorny-1', 'pierwszy ząb trzonowy górny', 'dens molaris primus superior', '60–61',
    'Największy trzonowiec górny: korona romboidalna z czterema guzkami (największy przedni podniebienny, najmniejszy tylny podniebienny) i bruzdą w kształcie poziomej litery H. Trzy korzenie – dwa policzkowe i podniebienny – silnie się rozchodzą. Wyrzyna się w 6.–7. roku.', 'Baza: x 18…30, y −154…−143, z 1458–1482. Na wysokości tego i 2. trzonowca górnego jest dno zatoki szczękowej; na 2. górnym trzonowcu – brodawka przyusznicza.', '~Upper first molar', G_TYL),
  M('p-zb-trzonowy-gorny-2', 'drugi ząb trzonowy górny', 'dens molaris secundus superior', '61',
    'Często zanika w nim tylny guzek podniebienny i ma trzy guzki. Korzenie są słabsze, mniej rozbieżne i częściej zrośnięte niż w pierwszym. Na wysokości tego zęba uchodzi przewód przyuszniczy.', 'Baza: x 18…30, y −145…−135, z 1461–1484.', '~Upper second molar', G_TYL),
  M('p-zb-trzonowy-gorny-3', 'trzeci ząb trzonowy górny (ząb mądrości)', 'dens molaris tertius superior', '61',
    'Ząb zwykle zredukowany, najczęściej z trzema guzkami (dwa policzkowe i jeden podniebienny) i trzema korzeniami, które czasami zlewają się w jeden. Ma tylko jednego antagonistę. Wyrzyna się w 18.–35. roku.', 'BRAK W BAZIE – narysować: za 2. trzonowcem górnym, ok. x 19…29, y −136…−127, z 1464–1483; mniejszy od drugiego, korzeń stożkowaty.', '~Upper third molar', G_TYL),
  M('p-zb-trzonowy-dolny-1', 'pierwszy ząb trzonowy dolny', 'dens molaris primus inferior', '62–63',
    'Zwykle pięć guzków: trzy policzkowe i dwa językowe (mniejsze, ale wyższe); bruzdy tworzą krzyż, a tylne ramię obejmuje piąty guzek. Dwa korzenie, przedni i tylny, spłaszczone od przodu do tyłu i wyżłobione. Pierwszy wyrzynający się ząb stały.', 'Baza: x 16…29, y −154…−139, z 1439–1459.', '~Lower first molar', DOL),
  M('p-zb-trzonowy-dolny-2', 'drugi ząb trzonowy dolny', 'dens molaris secundus inferior', '63',
    'Korona prawie kwadratowa, najczęściej z czterema guzkami rozdzielonymi bruzdą w kształcie krzyża. Korzenie jak w pierwszym, częściej zrośnięte.', 'Baza: x 20…32, y −143…−126, z 1444–1463.', '~Lower second molar', DOL),
  M('p-zb-trzonowy-dolny-3', 'trzeci ząb trzonowy dolny (ząb mądrości)', 'dens molaris tertius inferior', '63',
    'Mniejszy od drugiego dolnego, ale większy od górnego zęba mądrości; zwykle cztery lub pięć guzków, korzenie bardzo często zlane. W rzadkich przypadkach obrastają kanał żuchwy z naczyniami i nerwem zębodołowym dolnym; usuwanie zęba grozi wtedy silnym krwotokiem.', 'BRAK W BAZIE – narysować: za 2. trzonowcem dolnym, ok. x 23…34, y −131…−114, z 1450–1467, lekko pochylony ku przodowi; w gałęzi/trzonie żuchwy.', '~Lower third molar', DOL),
  W('p-zb-madrosci', 'zęby mądrości', 'dentes sapientiae', 'grupa', '59, 61, 63',
    'Trzecie zęby trzonowe: ostatnie w łuku, zwykle zredukowane, wyrzynają się z dużym opóźnieniem albo wcale.', 'Grupa: oba trzecie trzonowce (górny i dolny) po obu stronach; bez własnej bryły.', 'Third molar tooth'),
  W('p-zb-guzek-carabellego', 'guzek Carabella', 'tuberculum anomale (Carabelli)', 'czesc', '60',
    'Dodatkowy mały guzek w przedniej części powierzchni podniebiennej pierwszego trzonowca górnego. Nie sięga powierzchni żucia; od przedniego guzka podniebiennego oddziela go łukowata bruzda.', 'Na stronie podniebiennej przedniego guzka p-zb-trzonowy-gorny-1, poniżej powierzchni żucia.', '~Cusp of Carabelli'),
  W('p-zb-bruzda-h', 'bruzda w kształcie litery H', None, 'bruzda', '60',
    'Układ bruzd pierwszego trzonowca górnego: poziomo położone H. Ramię poprzeczne przecina listewkę szkliwa łączącą guzek przedni podniebienny z tylnym policzkowym.', 'Linie na powierzchni żucia p-zb-trzonowy-gorny-1.', '~H-shaped fissure'),
  W('p-zb-listewka-skosna', 'listewka szkliwna trzonowca górnego', None, 'czesc', '60',
    'Skośny wał szkliwa między guzkiem przednim podniebiennym a tylnym policzkowym pierwszego trzonowca górnego.', 'Grzbiet na powierzchni żucia p-zb-trzonowy-gorny-1, przecięty ramieniem bruzdy H.', '~Oblique ridge'),
  W('p-zb-bruzda-krzyzowa', 'bruzda w kształcie krzyża', None, 'bruzda', '62–63',
    'Bruzdy trzonowców dolnych: ramię poprzeczne (policzkowo-językowe) i podłużne. Poprzeczne przechodzi na powierzchnie policzkową i językową.', 'Linie na powierzchni żucia p-zb-trzonowy-dolny-2.', '~Cruciform fissure'),
  W('p-zb-guzek-piaty', 'piąty (tylny) guzek', None, 'czesc', '62',
    'Najmniejszy guzek pierwszego trzonowca dolnego, na tylnym końcu powierzchni żucia, przesunięty policzkowo; obejmują go rozdwojone końce bruzdy podłużnej.', 'Tył powierzchni żucia p-zb-trzonowy-dolny-1.', '~Distal cusp (hypoconulid)'),
  W('p-zb-otwor-slepy-trzonowca', 'otwór ślepy trzonowca', 'foramen caecum', 'otwor', '62–63',
    'Małe wgłębienie na powierzchni policzkowej trzonowców dolnych, na końcu poprzecznego ramienia bruzdy; miejsce częstej próchnicy.', 'Punkt w połowie wysokości korony p-zb-trzonowy-dolny-1, od policzka.', '~Buccal pit', alias=['otwór ślepy zęba trzonowego']),
  W('p-zb-dolek-przedni', 'dołek przedni', 'fovea anterior', 'obszar', '63',
    'Mały dołek przy przednim brzegu korony, na końcu podłużnego ramienia bruzdy trzonowców dolnych.', 'Punkt na powierzchni żucia tuż za przednią krawędzią p-zb-trzonowy-dolny-1.', '~Anterior pit')])
stale = W('p-zb-uzebienie-stale', 'zęby stałe', 'dentes permanentes', 'grupa', '40–42, 54–63',
  'Drugie pokolenie zębów: 32, po 8 w każdej ćwiartce (2 siekacze, kieł, 2 przedtrzonowe, 3 trzonowe). Wyrastają od 6. roku życia, częściowo na miejscu zębów mlecznych, częściowo za nimi. Dobrze rozwinięte są żółtawobiałe; dolne o odcień jaśniejsze od górnych.',
  'Widok główny: oba łuki z przodu i z boku; powierzchnie żucia w osobnej scenie z rozwartymi łukami.', 'Permanent teeth', c=[siekacze, kly, przedtrz, trzon], nacz=ZGT)

def Ml(i, n, la, opis, gdzie, en, nacz, s='63–66'): return T(i, n, la, s, opis, gdzie, en, nacz)
mleczne = W('p-zb-uzebienie-mleczne', 'zęby mleczne', 'dentes lactei', 'grupa', '40, 63–66',
  'Pierwsze pokolenie: 20 zębów (w ćwiartce 2 siekacze, kieł, 2 trzonowe; przedtrzonowych nie ma), wyrzynających się od 6. do 30. miesiąca i wypadających między 7. a 13. rokiem. Są mniejsze i delikatniejsze od stałych, niebieskawobiałe, ze zgrubiałym brzegiem szkliwa przy szyjce, stoją bardziej pionowo; przy wymianie ich korzenie zanikają.',
  'OSOBNY WIDOK (nie razem ze stałymi): dwa mniejsze łuki (ok. 0,75 wielkości łuku stałych), po 10 zębów; widok z przodu i od strony żucia. Kolejność wyrzynania: przyśrodkowe, boczne, trzonowy 1, kieł, trzonowy 2.',
  'Deciduous teeth', alias=['dentes decidui', 'dentes caduci'], nacz=ZGT, c=[
  Ml('p-zb-ml-siekacz-gorny-przysrodkowy', 'siekacz mleczny górny przyśrodkowy', 'dens incisivus medialis superior deciduus', 'Podobny do stałego, ale mniejszy, z dużym guzkiem zębowym i falistym brzegiem siecznym zamiast trzech ząbków. Korzeń lekko spłaszczony od przodu do tyłu. Wyrzyna się w 6.–9. miesiącu.', 'Widok mleczny: 1. ząb od linii pośrodkowej, łuk górny.', '~Deciduous upper central incisor', G_PRZ),
  Ml('p-zb-ml-siekacz-gorny-boczny', 'siekacz mleczny górny boczny', 'dens incisivus lateralis superior deciduus', 'Mniejszy od przyśrodkowego, z okrągłym korzeniem i wyraźną cechą krzywizny. Wyrzyna się w 8.–11. miesiącu.', 'Widok mleczny: 2. ząb, łuk górny.', '~Deciduous upper lateral incisor', G_PRZ),
  Ml('p-zb-ml-siekacz-dolny-przysrodkowy', 'siekacz mleczny dolny przyśrodkowy', 'dens incisivus medialis inferior deciduus', 'Mały siekacz z okrągłym korzeniem; zwykle pierwszy ząb, jaki się wyrzyna.', 'Widok mleczny: 1. ząb, łuk dolny.', '~Deciduous lower central incisor', DOL),
  Ml('p-zb-ml-siekacz-dolny-boczny', 'siekacz mleczny dolny boczny', 'dens incisivus lateralis inferior deciduus', 'Ma okrągły korzeń; cecha korzenia nie zawsze jest na nim widoczna.', 'Widok mleczny: 2. ząb, łuk dolny.', '~Deciduous lower lateral incisor', DOL),
  Ml('p-zb-ml-kiel-gorny', 'kieł mleczny górny', 'dens caninus superior deciduus', 'Podobny do stałego, z bardzo wyraźną cechą krzywizny; korzeń okrągły, pochylony ku pierwszemu trzonowcowi. Wyrzyna się dopiero po nim, w 16.–20. miesiącu.', 'Widok mleczny: 3. ząb, łuk górny.', '~Deciduous upper canine', G_PRZ),
  Ml('p-zb-ml-kiel-dolny', 'kieł mleczny dolny', 'dens caninus inferior deciduus', 'Podobny do stałego kła dolnego, z wyraźną cechą krzywizny. Korzeń okrągły, pochylony w kierunku pierwszego zęba trzonowego mlecznego.', 'Widok mleczny: 3. ząb, łuk dolny.', '~Deciduous lower canine', DOL),
  W('p-zb-ml-trzonowe', 'zęby trzonowe mleczne', 'dentes molares decidui', 'grupa', '66',
    'Stoją w miejscu przyszłych przedtrzonowców, ale przypominają trzonowce stałe. Korzenie silnie się rozchodzą, bo obejmują zawiązki zębów stałych; komora przechodzi w kanał bez wyraźnej granicy.', 'Widok mleczny: 4. i 5. ząb obu łuków.', '~Deciduous molar teeth', c=[
    Ml('p-zb-ml-trzonowy-gorny-1', 'pierwszy ząb trzonowy mleczny górny', 'dens molaris primus superior deciduus', 'Korona trójkątna jak przedtrzonowca albo czworokątna, bliższa trzonowcowi; przy szyjce ma guzek boczny. Trzy korzenie: podniebienny i dwa policzkowe. Wyrzyna się w 12.–16. miesiącu.', 'Widok mleczny: 4. ząb, łuk górny.', '~Deciduous upper first molar', G_TYL, s='66'),
    Ml('p-zb-ml-trzonowy-gorny-2', 'drugi ząb trzonowy mleczny górny', 'dens molaris secundus superior deciduus', 'Układem guzków i korzeni powtarza pierwszy stały trzonowiec górny; często ma guzek Carabella. Wyrzyna się w 20.–30. miesiącu.', 'Widok mleczny: 5. ząb, łuk górny.', '~Deciduous upper second molar', G_TYL, s='66'),
    Ml('p-zb-ml-trzonowy-dolny-1', 'pierwszy ząb trzonowy mleczny dolny', 'dens molaris primus inferior deciduus', 'Powierzchnia żucia czworokątna, wydłużona, z 4–5 guzkami (dwa językowe, 2–3 niższe policzkowe) i guzkiem bocznym. Dwa korzenie: przedni i tylny.', 'Widok mleczny: 4. ząb, łuk dolny.', '~Deciduous lower first molar', DOL, s='66'),
    Ml('p-zb-ml-trzonowy-dolny-2', 'drugi ząb trzonowy mleczny dolny', 'dens molaris secundus inferior deciduus', 'Prawie jak pierwszy stały trzonowiec dolny: pięć guzków (trzy policzkowe, dwa językowe) i dwa silnie rozbieżne korzenie.', 'Widok mleczny: 5. ząb, łuk dolny.', '~Deciduous lower second molar', DOL, s='66'),
    W('p-zb-guzek-boczny', 'guzek boczny zęba mlecznego', 'tuberculum molare', 'czesc', '66',
      'Tępa wyniosłość przy szyjce, na przedniej części powierzchni policzkowej pierwszych trzonowców mlecznych, górnego i dolnego. Na drugim trzonowcu mlecznym dolnym zaznacza się bardzo słabo.', 'Na ml-trzonowym 1 (górnym i dolnym), od policzka, z przodu przy szyjce.', '~Molar tubercle')])])

budowa = W('p-zb-budowa-zeba', 'budowa zęba', None, 'grupa', '40–41, 51–52',
  'Ząb ma koronę, szyjkę i korzeń. Trzy istoty twarde – szkliwo, zębina i kostniwo – otaczają komorę wypełnioną miazgą, a korzeń zawiesza w zębodole ozębna.',
  'MODEL W PRZEKROJU (powiększony, poza łukiem albo scena tnij): trzonowiec dolny dwukorzeniowy w zębodole, przekrój podłużny przednio-tylny, widok od policzka (ryc. 25 i 59); plus siekacz jako ząb jednokorzeniowy.', '~Structure of tooth', nacz=ZGT, c=[
  W('p-zb-korona', 'korona zęba', 'corona dentis', 'czesc', '40',
    'Górny, najgrubszy odcinek zęba wystający ponad dziąsło, pokryty szkliwem. Ma pięć wolnych powierzchni.', 'Część modelu przekrojowego ponad dziąsłem; też obszar na każdym zębie w łuku.', 'Crown of tooth'),
  W('p-zb-szyjka', 'szyjka zęba', 'collum dentis', 'czesc', '40–41',
    'Lekkie zwężenie na granicy korony i korzenia, wystające ponad zębodół i objęte dziąsłem. Na starość, przy cofaniu dziąsła, staje się widoczna.', 'Pierścień na granicy szkliwa i kostniwa, na wysokości brzegu dziąsła.', 'Neck of tooth'),
  W('p-zb-korzen', 'korzeń zęba', 'radix dentis', 'czesc', '40',
    'Najdłuższa część zęba, ukryta w zębodole i pokryta kostniwem. Jest pojedynczy albo rozdziela się na dwa lub trzy.', 'Wszystko poniżej szyjki (w szczęce – powyżej); w łuku widoczny po zdjęciu kości.', 'Root of tooth'),
  W('p-zb-wierzcholek-korzenia', 'wierzchołek korzenia', 'apex radicis dentis', 'czesc', '40',
    'Koniec korzenia, na którym otwiera się kanał. Wierzchołki korzeni trzonowców górnych leżą tuż przy zatoce szczękowej.', 'Koniec każdego korzenia.', 'Root apex'),
  W('p-zb-otwor-szczytowy', 'otwór szczytowy', 'foramen apicis dentis', 'otwor', '41',
    'Drobny otwór na wierzchołku korzenia, przez który do miazgi wchodzi zwykle jedna tętniczka i wychodzą żyły. Przy wierzchołku kanał może się dzielić na kilka ujść.', 'Otworek na końcu korzenia w modelu przekrojowym; wprowadzić naczynia.', 'Apical foramen'),
  W('p-zb-szkliwo', 'szkliwo', 'substantia adamantina', 'warstwa', '40–44, 52',
    'Pokrywa koronę i nadaje jej białą barwę. Najsilniej zmineralizowana i najtwardsza tkanka ustroju, najgrubsza na guzkach, zanikająca ku szyjce; starta nie odtwarza się.', 'Warstwa (bar szkliwo) nad zębiną korony, najgrubsza na guzkach, kończy się u szyjki.', 'Enamel'),
  W('p-zb-zebina', 'zębina', 'substantia eburnea', 'warstwa', '41, 52',
    'Gruba, jednolita istota twarda – odmiana tkanki kostnej – stanowiąca większość zęba i nadająca mu kształt. Twarda i bardzo sprężysta; po starciu szkliwa odsłania się jako brązowe pola.', 'Główna masa (bar zebina) pod szkliwem i kostniwem, wokół komory.', 'Dentine'),
  W('p-zb-kostniwo', 'kostniwo', 'substantia ossea', 'warstwa', '41, 52',
    'Cienka żółtawa warstwa o budowie podobnej do kości, pokrywająca szyjkę i korzeń aż do otworu szczytowego. Wnikają w nią włókna ozębnej.', 'Cienka powłoka (bar cement) korzenia; styka się ze szkliwem u szyjki.', 'Cement', alias=['cementum']),
  W('p-zb-komora', 'komora zęba', 'cavum dentis', 'jama', '41',
    'Jama wewnątrz zęba, najszersza w koronie i górnej części korzenia, zwężająca się ku wierzchołkowi w kanał. Wypełnia ją miazga.', 'Jama w przekroju zęba, kształtem powtarza koronę.', 'Pulp cavity', alias=['cavum pulpae', 'komora miazgi']),
  W('p-zb-uchylki-komory', 'uchyłki komory zęba', None, 'jama', '55–59',
    'Wypustki komory ku powierzchni żucia: tyle, ile guzków; w siekaczach trzy (ku krawędzi siecznej), w kłach jeden.', 'Rożki stropu komory pod guzkami modelu przekrojowego.', '~Pulp horns'),
  W('p-zb-kanal', 'kanał korzenia', 'canalis radicis dentis', 'przewod', '41',
    'Zwężona część komory w korzeniu; każdy korzeń ma własny kanał, a szerokie korzenie mogą mieć dwa, które łączą się lub rozszczepiają.', 'Wąski kanał w osi każdego korzenia, od komory do otworu szczytowego.', 'Root canal', alias=['przewód korzeniowy']),
  W('p-zb-miazga', 'miazga zęba', 'pulpa dentis', 'czesc', '41, 51',
    'Wiotka, silnie unaczyniona i unerwiona tkanka łączna wypełniająca komorę i kanały.', 'Wypełnienie komory i kanałów (bar miazga) z tętniczką i żyłkami od otworu szczytowego.', 'Dental pulp', nacz=N(['t-zebodolowa-gorna-tylna', 't-podoczodolowa', 'tt-zebodolowe-gorne-przednie', 't-zebodolowa-dolna'], ['z-splot-skrzydlowy'], 'Przez otwór szczytowy wchodzi zwykle jedna tętniczka, która rozgałęzia się w gęstą sieć.', 'Jedna lub kilka żył wychodzi tą samą drogą i uchodzi do splotu skrzydłowego.', 'III 51, 80–81')),
  W('p-zb-korzen-policzkowy-przedni', 'korzeń policzkowy przedni', None, 'czesc', '60–61',
    'Jeden z trzech korzeni trzonowców górnych, spłaszczony od przodu do tyłu i wyżłobiony; silniejszy od policzkowego tylnego. Jego kanał bardzo często jest rozdwojony.', 'p-zb-trzonowy-gorny-1: korzeń od strony policzka, z przodu.', '~Mesiobuccal root'),
  W('p-zb-korzen-policzkowy-tylny', 'korzeń policzkowy tylny', None, 'czesc', '60–61',
    'Słabszy z dwóch policzkowych korzeni trzonowców górnych; bywa zrośnięty z podniebiennym.', 'p-zb-trzonowy-gorny-1: od policzka, z tyłu.', '~Distobuccal root'),
  W('p-zb-korzen-podniebienny', 'korzeń podniebienny', None, 'czesc', '58, 60',
    'Najsilniejszy i najbardziej okrągły korzeń trzonowców górnych, po stronie podniebienia, z podłużnym rowkiem; ma go też rozdwojony pierwszy przedtrzonowiec górny.', 'p-zb-trzonowy-gorny-1: od strony podniebienia.', '~Palatal root'),
  W('p-zb-korzen-przedni', 'korzeń przedni (trzonowca dolnego)', None, 'czesc', '62–63',
    'Spłaszczony od przodu do tyłu i wyżłobiony korzeń trzonowców dolnych; u starszych w pierwszym trzonowcu ma zwykle dwa kanały.', 'p-zb-trzonowy-dolny-1: korzeń mezjalny.', '~Mesial root'),
  W('p-zb-korzen-tylny', 'korzeń tylny (trzonowca dolnego)', None, 'czesc', '62–63',
    'Słabszy od przedniego, silniej i równomierniej pochylony ku tyłowi; ma jeden kanał.', 'p-zb-trzonowy-dolny-1: korzeń dystalny.', '~Distal root'),
  W('p-zb-rowki-korzenia', 'rowki podłużne korzenia', None, 'bruzda', '54, 58',
    'Płytsze lub głębsze rowki na powierzchniach stycznych korzeni; w pierwszym przedtrzonowcu górnym mogą rozszczepić korzeń na dwa.', 'Linie na powierzchniach stycznych korzeni siekaczy, kłów i przedtrzonowców.', '~Longitudinal grooves of root')])

def P(i, n, la, opis, gdzie, en, s='52–53', **kw): return W(i, n, la, 'powierzchnia', s, opis, gdzie, en, **kw)
pow_ = W('p-zb-powierzchnie', 'powierzchnie i cechy zębów', None, 'grupa', '52–54',
  'Korona ma sześć powierzchni: jedną łączącą się z korzeniem i pięć wolnych – żucia, zewnętrzną, wewnętrzną i dwie styczne. Kierunek ku linii pośrodkowej łuku to przyśrodkowy (mezialny), ku końcowi łuku – dalszy (dystalny).',
  'Pokazać na jednym łuku dolnym i górnym z góry/dołu oraz na powiększonym siekaczu i trzonowcu; obszary kolorowane łatkami.', '~Surfaces of tooth', c=[
  P('p-zb-pow-zucia', 'powierzchnia żucia', 'facies masticatoria', 'Zwrócona do zębów przeciwległych: z guzkami na przedtrzonowcach i trzonowcach, wierzchołkiem na kłach i krawędzią sieczną na siekaczach.', 'Górna strona koron dolnych, dolna górnych.', 'Occlusal surface of tooth'),
  W('p-zb-krawedz-sieczna', 'krawędź sieczna', None, 'brzeg', '52, 54', 'Wąska wolna krawędź siekaczy, którą odgryza się kęsy.', 'Linia na wolnym brzegu siekaczy.', '~Incisal edge'),
  P('p-zb-pow-zewnetrzna', 'powierzchnia zewnętrzna', 'facies externa', 'Zwrócona do przedsionka jamy ustnej; na siekaczach i kłach nazywa się wargową, na tylnych zębach policzkową.', 'Zewnętrzna strona całego łuku.', 'Vestibular surface of tooth', alias=['facies vestibularis']),
  P('p-zb-pow-wargowa', 'powierzchnia wargowa', 'facies labialis', 'Zewnętrzna powierzchnia siekaczy i kłów, zwrócona do warg.', 'Przód koron zębów 1–3.', 'Labial surface of tooth'),
  P('p-zb-pow-policzkowa', 'powierzchnia policzkowa', 'facies buccalis', 'Zewnętrzna powierzchnia przedtrzonowców i trzonowców, zwrócona do policzka.', 'Bok koron zębów 4–8 od zewnątrz.', 'Buccal surface of tooth'),
  P('p-zb-pow-wewnetrzna', 'powierzchnia wewnętrzna', 'facies interna', 'Zwrócona do jamy ustnej właściwej; na zębach górnych to powierzchnia podniebienna, na dolnych językowa.', 'Wewnętrzna strona obu łuków.', '~Internal surface of tooth', alias=['facies oralis']),
  P('p-zb-pow-podniebienna', 'powierzchnia podniebienna', 'facies palatina', 'Wewnętrzna powierzchnia zębów górnych, zwrócona do podniebienia.', 'Łuk górny od środka (widok od dołu i od tyłu).', 'Palatal surface of tooth'),
  P('p-zb-pow-jezykowa', 'powierzchnia językowa', 'facies lingualis', 'Wewnętrzna powierzchnia zębów dolnych, zwrócona do języka.', 'Łuk dolny od środka.', 'Lingual surface of tooth'),
  P('p-zb-pow-styczne', 'powierzchnie styczne', 'facies contactus', 'Dwie powierzchnie zwrócone do sąsiednich zębów; przy żuciu ścierają się w pólka tarcia.', 'Boki koron między sąsiadami; pokazać z rozsuniętym zębem.', 'Approximal surface of tooth'),
  P('p-zb-pow-przysrodkowa', 'powierzchnia przyśrodkowa', 'facies medialis', 'Powierzchnia styczna siekaczy i kłów zwrócona ku linii pośrodkowej łuku. Na siekaczach przechodzi w krawędź sieczną prawie pod prostym kątem.', 'Siekacze i kły: bok ku linii pośrodkowej.', 'Mesial surface of tooth'),
  P('p-zb-pow-przednia', 'powierzchnia przednia', 'facies anterior', 'Powierzchnia styczna przedtrzonowców i trzonowców zwrócona ku przodowi łuku.', 'Przedtrzonowce i trzonowce: przód korony.', 'Mesial surface of tooth'),
  P('p-zb-pow-boczna', 'powierzchnia boczna', 'facies lateralis', 'Powierzchnia styczna siekaczy i kłów zwrócona w bok, ku końcowi łuku. W krawędź sieczną przechodzi łagodnym, zaokrąglonym kątem.', 'Siekacze i kły: bok od linii pośrodkowej.', 'Distal surface of tooth'),
  P('p-zb-pow-dalsza', 'powierzchnia dalsza', 'facies distalis', 'Powierzchnia styczna przedtrzonowców i trzonowców zwrócona ku końcowi łuku, zwana też tylną.', 'Przedtrzonowce i trzonowce: tył korony.', 'Distal surface of tooth', alias=['powierzchnia tylna', 'facies posterior']),
  W('p-zb-guzek-zebowy', 'guzek zębowy', 'tuberculum dentale', 'czesc', '54–57', 'Tępe wzniesienie przy szyjce na powierzchni językowej siekaczy i kłów; bardzo silne na kle górnym, a na siekaczach mlecznych zawsze duże i niepodzielone. Może być pojedyncze albo podzielone na dwa lub trzy małe guzki.', 'Na powierzchni wewnętrznej kła i siekacza górnego, przy dziąśle.', '~Dental tubercle'),
  W('p-zb-cecha-krzywizny', 'cecha krzywizny', None, 'czesc', '53–54', 'Zewnętrzna powierzchnia korony jest silniej wypukła przyśrodkowo (z przodu), a płaska bocznie (z tyłu) – pozwala odróżnić ząb prawy od lewego.', 'Schemat: przekrój poziomy siekacza górnego przyśrodkowego (ryc. 39) – linia obwodu na zębie.', '~Sign of curvature'),
  W('p-zb-cecha-korzenia', 'cecha korzenia', None, 'czesc', '54', 'Korzeń nie jest prostym przedłużeniem korony: w zębach przednich odchyla się w bok, w tylnych ku tyłowi.', 'Oś korzenia kontra pionowa na siekaczu górnym od przodu (ryc. 40).', '~Sign of root'),
  W('p-zb-cecha-kata', 'cecha kąta', None, 'czesc', '54', 'Krawędź sieczna (wierzchołek kła) przechodzi w powierzchnię styczną przyśrodkową pod kątem ostrzejszym, a w boczną łukiem.', 'Dwa kąty korony siekacza górnego przyśrodkowego od strony wargowej (ryc. 41).', '~Sign of angle')])

osadzenie = W('p-zb-osadzenie', 'osadzenie zębów', None, 'grupa', '66–68',
  'Korzenie tkwią w nieco większych od siebie zębodołach. Ząb wisi tam na włóknach ozębnej, a szyjkę obejmuje napięte dziąsło z własnymi włóknami.',
  'Przekrój podłużny zęba w zębodole (ryc. 59) i łuk z odsłoniętymi korzeniami (ryc. 63).', '~Attachment of teeth', x=['p-dziasla', 'p-brodawki-miedzyzebowe'], nacz=ZGT, c=[
  W('p-zb-wyrostek-zebodolowy', 'wyrostek zębodołowy szczęki', 'processus alveolaris maxillae', 'kosc', '38', 'Łukowaty wyrostek obu szczęk z zębodołami dla zębów górnych.', 'Dolny brzeg szczęk (baza: maxilla, z poniżej ok. 1480) – szklisty, z zębodołami.', 'Alveolar process'),
  W('p-zb-czesc-zebodolowa', 'część zębodołowa żuchwy', 'pars alveolaris mandibulae', 'kosc', '38', 'Górny brzeg trzonu żuchwy z zębodołami dla zębów dolnych.', 'Górny brzeg trzonu żuchwy (baza: mandible), szklisty.', 'Alveolar part of mandible'),
  W('p-zb-zebodol', 'zębodół', None, 'jama', '66', 'Jamka w kości na korzeń, o kształcie odpowiadającym korzeniom i nieco od nich większa; między nią a korzeniem zostaje szczelina 0,1–0,3 mm.', 'Zagłębienia w wyrostku/części zębodołowej; w przekroju ścianka kostna wokół korzenia.', '~Tooth socket', alias=['zębodoły'], nacz=N(['t-zebodolowa-gorna-tylna', 'tt-zebodolowe-gorne-przednie', 't-zebodolowa-dolna'], ['z-zebodolowe-gorne', 'z-zebodolowa-dolna'], 'Gałązki tętnic zębodołowych zaopatrują ściany zębodołów po drodze do zębów.', 'Do splotu skrzydłowego.', 'III 81; V 298–299')),
  W('p-zb-wklinowanie', 'wklinowanie', 'gomphosis', 'czesc', '67', 'Rodzaj więzozrostu, w którym korzeń jest umocowany w zębodole za pomocą ozębnej; ząb zachowuje minimalną ruchomość.', 'To połączenie korzeń–zębodół w przekroju; punkt przy szczelinie.', 'Gomphosis'),
  W('p-zb-ozebna', 'ozębna', 'periodontium', 'blona', '41, 66–67', 'Łącznotkankowa okostna zębodołu wypełniająca szczelinę między korzeniem a kością. Jej włókna wiążą kostniwo ze ścianą zębodołu i tłumią nacisk przy żuciu.', 'Cienka warstwa (przesadzona do ok. 1 mm modelu) między korzeniem a ścianą zębodołu w przekroju.', 'Periodontium', alias=['okostna zębodołowa', 'periosteum alveolare'], nacz=ZGT),
  W('p-zb-wiezadlo-zebodolowo-zebowe', 'więzadło zębodołowo-zębowe', 'ligamentum alveolodentale', 'wiezadlo', '67', 'Zespół mocnych pęczków ozębnej: przy szyjce biegną od kości ku górze skośnie, niżej poziomo, a ku wierzchołkowi coraz stromiej w dół (opis dla zęba dolnego). Dzięki temu nacisk zamienia się w pociąganie kości i ząb jest sprężyście zawieszony.', 'Pasemka w przekroju ozębnej w trzech kierunkach (ryc. 59); wierzchołek prawie wolny od ucisku.', '~Alveolodental ligament', alias=['fibrae alveolodentales']),
  W('p-zb-wlokna-okrezne', 'włókna okrężne dziąsła', 'fibrae gingivales circulares', 'wiezadlo', '67', 'Włókna dziąsła obejmujące pierścieniem szyjkę zęba.', 'Pierścień wokół szyjki w modelu przekrojowym.', '~Circular gingival fibres'),
  W('p-zb-wlokna-dziaslowo-zebowe', 'włókna dziąsłowo-zębowe', 'fibrae gingivodentales', 'wiezadlo', '67', 'Biegną promieniście z dziąsła do szyjki zęba.', 'Pasemka od dziąsła do szyjki w przekroju.', '~Gingivodental fibres'),
  W('p-zb-wlokna-miedzyzebowe', 'włókna międzyzębowe', 'fibrae interdentales', 'wiezadlo', '67', 'Łączą szyjki sąsiednich zębów na ich powierzchniach stycznych.', 'Krótkie pasemka między szyjkami dwóch sąsiednich zębów.', '~Interdental (transseptal) fibres')])

luki = [
  W('p-zb-luk-gorny', 'łuk zębowy górny', None, 'grupa', '38, 71–73', 'Szereg 16 zębów górnych w kształcie połowy elipsy; korony lekko pochylone na zewnątrz, więc łuk wierzchołków korzeni jest węższy niż łuk guzków i krawędzi.', 'Wszystkie zęby górne razem; widok od dołu.', 'Maxillary dental arch', nacz=GOR),
  W('p-zb-luk-dolny', 'łuk zębowy dolny', None, 'grupa', '38, 71–73', 'Szereg 16 zębów dolnych w kształcie paraboli; korony pochylone do wewnątrz, więc łuk wierzchołków korzeni jest szerszy niż łuk guzków.', 'Wszystkie zęby dolne; widok od góry.', 'Mandibular dental arch', nacz=DOL)]
zwarcie = W('p-zb-zwarcie', 'zwarcie zębów', 'occlusio dentis', 'grupa', '72–74, 84',
  'Wzajemne ustawienie zetkniętych zębów w spoczynku (w ruchu, na przykład przy żuciu, mówi się o zgryzie). Zęby górne wystają na zewnątrz poza dolne i są przesunięte ku tyłowi o część zęba, więc każdy styka się z dwoma przeciwległymi (antagonistą głównym i wtórnym); wyjątek to górny ząb mądrości i dolny siekacz przyśrodkowy. Postacie zwarcia: nożycowate, obcęgowate i dachówkowate oraz nieprawidłowe: tyłozwarcie, przodozwarcie, zwarcie otwarte i krzyżowe.',
  'Widok z boku i przekrój czołowy (ryc. 62–64): górne guzki policzkowe na zewnątrz dolnych, górne podniebienne w bruździe dolnych.', '~Dental occlusion', c=[
  W('p-zb-zwarcie-nozycowate', 'zwarcie nożycowate', 'psalidodontia', 'czesc', '73', 'Najczęstsze prawidłowe zwarcie: siekacze górne przykrywają od przodu dolne na 1–3 mm.', 'Przekrój strzałkowy przez siekacze.', '~Scissors bite'),
  W('p-zb-zwarcie-obcegowate', 'zwarcie obcęgowate', 'labidontia', 'czesc', '74', 'Prawidłowe, rzadsze: siekacze stykają się krawędziami jak obcęgi.', 'Schemat obok nożycowatego (przekrój siekaczy).', '~Edge-to-edge bite'),
  W('p-zb-zwarcie-dachowkowate', 'zwarcie dachówkowate', 'stegodontia', 'czesc', '74', 'Siekacze górne wychylają się płasko do przodu i przykrywają dolne jak dachówki. W Europie rzadkie, częstsze u Chińczyków i Japończyków (33%).', 'Przekrój siekaczy: górny wychylony do przodu.', '~Roof-like overbite'),
  W('p-zb-zgryz', 'zgryz', 'articulatio dentis', 'obszar', '72', 'Stosunek zębów szczęki i żuchwy w ruchu, na przykład podczas żucia; zwarcie jest stanem statycznym, zgryz dynamicznym. Na modelu zaznaczone są miejsca zębów dolnych, które przy żuciu trą o górne.', 'Pola styku na powierzchniach żucia zębów dolnych.', '~Articulation of teeth'),
  W('p-zb-antagonista-glowny', 'antagonista główny', None, 'czesc', '73', 'Ząb jednoimienny przeciwległej szczęki, z którym dany ząb styka się przy zwarciu. Na przykładzie kła górnego jest nim kieł dolny.', 'Kieł dolny pod kłem górnym.', '~Principal antagonist', alias=['antagonizm zębów']),
  W('p-zb-antagonista-wtorny', 'antagonista wtórny', None, 'czesc', '73', 'Trzeci ząb trójki współpracującej przy żuciu. Kieł górny leży między kłem dolnym a pierwszym przedtrzonowym dolnym, więc ten drugi jest jego antagonistą wtórnym. Tylko po jednym antagoniście mają górny ząb mądrości i dolny siekacz przyśrodkowy.', 'Pierwszy przedtrzonowy dolny.', '~Secondary antagonist'),
  W('p-zb-plaszczyzna-zucia', 'płaszczyzna żucia', None, 'obszar', '73', 'Płaszczyzna powierzchni żucia całego szeregu zębów górnych i dolnych; po obu stronach opada w kierunku języka.', 'Przezroczysta powierzchnia między łukami, scena czołowa.', '~Occlusal plane'),
  W('p-zb-szczeliny-miedzyzebowe', 'szczeliny międzyzębowe', 'trema', 'obszar', '71', 'Wąskie szczeliny między sąsiednimi koronami; pod nimi trójkątne przestrzenie wypełniają brodawki dziąsła. Uzębienie człowieka jest zamknięte – nie ma przerwy (diastemy).', 'Kreski między koronami od przodu.', '~Interdental spaces')])
wzor = W('p-zb-wzor', 'wzór zębowy', None, 'grupa', '42',
  'Zapis uzębienia literami łacińskimi i liczbami. Zęby stałe: I2 C1 P2 M3 (2-1-2-3) w każdej ćwiartce, razem 32; mleczne: id2 cd1 md2 (2-1-2), razem 20. W praktyce zęby numeruje się od 1 (siekacz przyśrodkowy) do 8.',
  'Widok obu łuków od strony żucia z numerami 1–8 przy zębach; bez własnej bryły.', '~Dental formula')

zeby = W('p-zeby', 'zęby', 'dentes', 'grupa', '38–84',
  'Dwa łukowate szeregi na granicy przedsionka i jamy ustnej właściwej, osadzone w wyrostkach zębodołowych szczęk i w żuchwie. Chwytają i rozdrabniają pokarm, biorą udział w mowie i są narządem czucia. Człowiek ma zęby różnego kształtu i dwa ich pokolenia: mleczne (20) i stałe (32).',
  'Łuki w bazie: z 1427–1485, y −183…−126; z człowieka: głowa od przodu i z boku, kość szklista.', 'Teeth', nacz=ZGT, x=['p-dziasla'], c=luki+[stale, mleczne, budowa, pow_, osadzenie, zwarcie, wzor])

# ——— ślinianki ———
NP = N(['t-szyjna-zewnetrzna', 't-uszna-tylna', 't-skroniowa-powierzchowna', 'gg-przyusznicze'], ['z-przyusznicze', 'z-twarzowa--gg-przyusznicze', 'z-zazuchwowa', 'z-twarzowa', 'z-szyjna-wewnetrzna'],
       'Gałązki t. szyjnej zewnętrznej, która przechodzi przez gruczoł, t. usznej tylnej (gałęzie gruczołowe) i t. skroniowej powierzchownej (gg. przyusznicze).', 'Do ż. zażuchwowej (twarzowej tylnej), która z ż. twarzową uchodzi do ż. szyjnej wewnętrznej.', 'III 88; V 294–295, 478–479')
NPS = N(['t-twarzowa', 't-twarzowa--gg-gruczolowe', 't-podbrodkowa', 't-jezykowa'], ['z-jezykowa', 'z-podbrodkowa', 'z-twarzowa'],
       'Gałązki t. twarzowej (w t. III: szczękowej zewnętrznej; gg. gruczołowe, częściowo od t. podbródkowej) i t. językowej. T. twarzowa żłobi bruzdę na gruczole.', 'Głównie do ż. językowej na powierzchni przyśrodkowej; także do ż. podbródkowej i twarzowej.', 'III 91; V 290, 478')
NPJ = N(['t-jezykowa', 't-podjezykowa'], ['z-podjezykowa', 'z-jezykowa', 'z-podbrodkowa'],
       'T. podjęzykowa od t. językowej.', 'Do ż. językowej; według t. V także przez ż. podbródkową do ż. twarzowej.', 'III 93; V 288, 478, 485')

przyusz = W('p-sl-przyuszna', 'ślinianka przyuszna', 'glandula parotis', 'gruczol', '84–88',
  'Największa ślinianka (20–30 g), szarożółta, miękka, o wydzielinie czysto surowiczej. Leży z boku głowy przed uchem i mięśniem mostkowo-obojczykowo-sutkowym: częścią powierzchowną na gałęzi żuchwy i mięśniu żwaczu, częścią głęboką w dole zażuchwowym. Przechodzą przez nią, od głębi: t. szyjna zewnętrzna, żyła zażuchwowa i nerw twarzowy.',
  'BRAK W BAZIE (nie ma też żwacza ani m. policzkowego) – narysować: płat trójkątny na bocznej stronie gałęzi żuchwy i za nią (żuchwa w bazie: x do 53, y do −90, z 1422–1506), ok. x 45–62, y −120…−75; podstawa ku łukowi jarzmowemu (z ok. 1505), wierzchołek przy kącie żuchwy (z ok. 1445); widok z boku + przekrój poziomy (ryc. 74).', 'Parotid gland', alias=['przyusznica'], nacz=NP, c=[
  W('p-sl-przy-powierzchowna', 'część powierzchowna przyusznicy', 'pars superficialis', 'czesc', '84–85', 'Spłaszczona, trójkątna, leży na gałęzi żuchwy i tylnym odcinku żwacza; podstawa sięga prawie do łuku jarzmowego.', 'Zewnętrzny płat na żwaczu i gałęzi żuchwy.', 'Superficial part of parotid gland'),
  W('p-sl-przy-wyrostek-szyjny', 'wyrostek szyjny przyusznicy', 'processus cervicalis', 'czesc', '85', 'Dolny wierzchołek części powierzchownej, schodzący do okolicy kąta żuchwy, gdzie nieraz styka się ze ślinianką podszczękową.', 'Dolny koniec płata przy kącie żuchwy.', '~Cervical process'),
  W('p-sl-przy-gleboka', 'część głęboka przyusznicy (wyrostek zażuchwowy)', 'processus retromandibularis', 'czesc', '85', 'Część ukryta w dole zażuchwowym, za gałęzią żuchwy. Przy otwieraniu ust kąt żuchwy uciska ją i jakby masuje.', 'Klin w głąb za tylnym brzegiem gałęzi żuchwy, do wyrostka rylcowatego.', 'Deep part of parotid gland'),
  W('p-sl-przy-wyrostek-gardlowy', 'wyrostek przygardłowy przyusznicy', None, 'czesc', '86', 'Przyśrodkowa wypustka części głębokiej, często sięgająca prawie do bocznej ściany gardła w przestrzeni przygardłowej.', 'Języczek od części głębokiej przyśrodkowo, między wyrostkiem rylcowatym a m. skrzydłowym przyśrodkowym; widoczny w przekroju poziomym.', '~Pharyngeal process of parotid gland', x=['p-przestrzen-przygardlowa']),
  W('p-sl-dol-zazuchwowy', 'dół zażuchwowy', 'fossa retromandibularis', 'obszar', '85–86', 'Zagłębienie mieszczące część głęboką przyusznicy: z przodu gałąź żuchwy i m. skrzydłowy przyśrodkowy, z tyłu wyrostek sutkowaty i m. mostkowo-obojczykowo-sutkowy, od góry przewód słuchowy zewnętrzny.', 'Obszar za gałęzią żuchwy pod uchem; pokazać po zdjęciu gruczołu.', '~Retromandibular fossa'),
  W('p-sl-torebka', 'torebka przyusznicy (powięź przyuszniczo-żwaczowa)', 'fascia parotideomasseterica', 'blona', '86–87', 'Dość mocna powięź obejmująca gruczoł i przechodząca ku przodowi na żwacz; wysyła przegrody dzielące go na zraziki. Przy przewodzie słuchowym jest bardzo cienka.', 'Szklista powłoka wokół gruczołu przechodząca na żwacz.', '~Parotid fascia'),
  W('p-sl-komora', 'komora przyusznicy', None, 'obszar', '87', 'Przestrzeń ograniczona torebką, w przekroju poziomym czworokątna: ściana przednia – żwacz, gałąź żuchwy i m. skrzydłowy przyśrodkowy; tylna – m. mostkowo-obojczykowo-sutkowy i tylny brzusiec dwubrzuścowego; przyśrodkowa – wyrostek rylcowaty z mięśniami; boczna – cienka powięź pod skórą. Od dołu przegroda oddziela ją od komory ślinianki podszczękowej.', 'Scena przekroju poziomego na wysokości z ok. 1480 (ryc. 74): cztery ściany, w środku gruczoł z t. szyjną zewnętrzną (najgłębiej), żyłą zażuchwową (bocznie) i nerwem twarzowym.', '~Parotid bed'),
  W('p-sl-splot-przyuszniczy', 'splot przyuszniczy', 'plexus parotideus', 'czesc', '87', 'Rozgałęzienia nerwu twarzowego w miąższu gruczołu, najbardziej powierzchowne; rozchodzą się od okolicy małżowiny, dlatego przyusznicy nie można usunąć bez ich uszkodzenia.', 'Kilka promienistych pasm od tyłu ku przodowi w gruczole; tylko po wybraniu.', 'Parotid plexus'),
  W('p-sl-przewod-przyuszniczy', 'przewód ślinianki przyusznej', 'ductus parotideus', 'przewod', '87–88', 'Przewód Stenona, 3–5 cm długości i 2–4 mm grubości. Z przedniego brzegu gruczołu biegnie po żwaczu ok. 1 cm pod łukiem jarzmowym, zagina się w głąb przed poduszeczką tłuszczową, przebija skośnie m. policzkowy i uchodzi w przedsionku na brodawce ślinowej górnej (papilla salivaris superior), na wysokości 2. zęba trzonowego górnego.', 'Rura r ok. 1,5 mm, oś zaczyna się w UJŚCIU: ok. (32, −140, 1467), policzkowo od p-zb-trzonowy-gorny-2 (przyjąć punkt p-brodawka-slinowa-gorna z pok/usta.json, gdy jest) → przez policzek na żwacz → przedni brzeg gruczołu, ok. 1 cm pod łukiem jarzmowym.', 'Parotid duct', x=['p-brodawka-slinowa-gorna', 'p-m-policzkowy', 'p-poduszeczka-tluszczowa'], alias=['przewód przyuszniczy', 'przewód Stenona'], nacz=NP),
  W('p-sl-przyuszna-dodatkowa', 'ślinianka przyuszna dodatkowa', 'glandula parotis accessoria', 'gruczol', '88', 'Kilka–kilkanaście małych zrazików o budowie przyusznicy, leżących osobno przy przewodzie na żwaczu.', 'Mała grudka nad przewodem przyuszniczym na żwaczu, przed gruczołem.', 'Accessory parotid gland')])
podsz = W('p-sl-podszczekowa', 'ślinianka podszczękowa', 'glandula submaxillaris', 'gruczol', '88–92',
  'Ślinianka (10–15 g) o kształcie trójściennego graniastosłupa, twardsza od przyusznicy, wyczuwalna od skóry i z jamy ustnej; mieszana, głównie surowicza. Leży w tylnej części trójkąta podżuchwowego pod m. żuchwowo-gnykowym; wyrostek górny wraz z przewodem okrąża tylny brzeg tego mięśnia.',
  'Baza: left submandibular gland x 14…30, y −142…−119, z 1438–1461. Widok od dołu-boku i od wewnątrz (ryc. 75); przekrój czołowy (ryc. 76).', 'Submandibular gland', alias=['ślinianka podżuchwowa', 'glandula submandibularis'], nacz=NPS, x=['p-m-zuchwowo-gnykowy', 'p-brodawka-podjezykowa'], c=[
  W('p-sl-pods-glowna', 'część główna ślinianki podszczękowej', None, 'czesc', '89, 91', 'Większa część gruczołu, leżąca pod m. żuchwowo-gnykowym; duża może sięgać na tylny brzusiec dwubrzuścowego i róg większy kości gnykowej, do wyrostka szyjnego przyusznicy.', 'Bryła bazy poniżej m. żuchwowo-gnykowego.', '~Superficial part of submandibular gland'),
  W('p-sl-pods-wyrostek-gorny', 'wyrostek górny ślinianki podszczękowej', None, 'czesc', '91', 'Wypustka wnikająca nad m. żuchwowo-gnykowy do okolicy podjęzykowej; przylega do tylnego końca ślinianki podjęzykowej. Razem z nią tworzy masę w kształcie leżącej litery U wokół tylnego brzegu mięśnia.', 'Języczek od gruczołu zawinięty wokół tylnego brzegu m. żuchwowo-gnykowego ku przodowi, do tylnego końca podjęzykowej.', '~Deep part of submandibular gland'),
  W('p-sl-pow-gorno-boczna', 'powierzchnia górno-boczna', None, 'powierzchnia', '89–90', 'Przylega wprost do żuchwy poniżej kresy żuchwowo-gnykowej i nie ma tu mocniejszej osłonki; t. twarzowa żłobi w niej bruzdę.', 'Łatka od strony żuchwy.', '~Superolateral surface'),
  W('p-sl-pow-dolno-boczna', 'powierzchnia dolno-boczna', None, 'powierzchnia', '89–90', 'Pokryta blaszką zewnętrzną powięzi szyi, m. szerokim szyi i skórą; zstępuje po niej ż. twarzowa.', 'Łatka od dołu i z boku.', '~Inferolateral surface'),
  W('p-sl-pow-przysrodkowa', 'powierzchnia przyśrodkowa', None, 'powierzchnia', '90', 'Przylega do m. żuchwowo-gnykowego i gnykowo-językowego; leży na niej zwykle ż. językowa. Wychodzi z niej przewód.', 'Łatka od strony dna jamy ustnej.', '~Medial surface'),
  W('p-sl-trojkat-podzuchwowy', 'trójkąt podżuchwowy', 'trigonum submandibulare', 'obszar', '88–89', 'Pole szyi między brzegiem żuchwy a oboma brzuścami m. dwubrzuścowego; w jego tylnej części leży ślinianka podszczękowa.', 'Obszar trójkątny pod żuchwą; widok od dołu.', 'Submandibular triangle'),
  W('p-sl-komora-podszczekowa', 'komora ślinianki podszczękowej', None, 'obszar', '90', 'Komora kostno-włóknista: od góry i z boku trzon żuchwy, od dołu i przyśrodkowo dwie blaszki powięzi powierzchownej szyi, które tworzą torebkę gruczołu.', 'Przekrój czołowy (ryc. 76): żuchwa u góry, dwie blaszki powięzi schodzące do kości gnykowej.', '~Submandibular space'),
  W('p-sl-blaszka-zewnetrzna', 'blaszka zewnętrzna powięzi szyi', 'lamina externa fasciae colli superficialis', 'blona', '89–90', 'Blaszka rozdwojonej nad kością gnykową powięzi powierzchownej, pokrywająca dolno-boczną powierzchnię ślinianki.', 'Cienka płachta od kości gnykowej do brzegu żuchwy, na zewnątrz gruczołu.', '~External layer of submandibular fascia'),
  W('p-sl-blaszka-wewnetrzna', 'blaszka wewnętrzna powięzi szyi', 'lamina interna fasciae colli superficialis', 'blona', '90–91', 'Druga, cienka blaszka wyścielająca przyśrodkową powierzchnię gruczołu; ma szczelinę na tylnym brzegu m. żuchwowo-gnykowego.', 'Płachta między gruczołem a mm. żuchwowo-gnykowym i gnykowo-językowym.', '~Internal layer of submandibular fascia'),
  W('p-sl-szczelina-komory', 'szczelina komory podszczękowej', None, 'otwor', '90–91', 'Otwór w blaszce wewnętrznej między mm. żuchwowo-gnykowym i gnykowo-językowym, łączący komorę z okolicą podjęzykową; przechodzą nią wyrostek górny i przewód.', 'Przy tylnym brzegu m. żuchwowo-gnykowego, tam gdzie przewód przechodzi nad mięsień.', '~Gap of submandibular space'),
  W('p-sl-dolek-podszczekowy', 'dołek podszczękowy', 'fovea submaxillaris', 'obszar', '90', 'Płytki wycisk ślinianki na wewnętrznej powierzchni trzonu żuchwy, poniżej kresy żuchwowo-gnykowej.', 'Łatka na wewnętrznej ścianie żuchwy przy gruczole (od wewnątrz, żuchwa szklista).', 'Submandibular fossa'),
  W('p-sl-przewod-podszczekowy', 'przewód ślinianki podszczękowej', 'ductus submaxillaris', 'przewod', '91', 'Przewód Whartona, 5–6 cm, o cienkiej ścianie. Z przyśrodkowej powierzchni gruczołu zagina się wokół tylnego brzegu m. żuchwowo-gnykowego, biegnie do przodu nad nim, przyśrodkowo od ślinianki podjęzykowej, i uchodzi na brodawce podjęzykowej, zwykle razem z przewodem podjęzykowym większym.', 'Rura r ok. 1 mm; oś od UJŚCIA na brodawce (ok. (3, −160, 1446), za siekaczem dolnym przyśrodkowym, obok wędzidełka języka; przyjąć punkt p-brodawka-podjezykowa z pok/usta.json, gdy jest) ku tyłowi i w bok, między podjęzykową a mm. języka, wokół mięśnia do gruczołu.', 'Submandibular duct', x=['p-brodawka-podjezykowa'], alias=['przewód Whartona'], nacz=NPS)])
podj = W('p-sl-podjezykowa', 'ślinianka podjęzykowa', 'glandula sublingualis', 'gruczol', '92–93',
  'Najmniejsza z dużych ślinianek (3–5 g), mieszana, głównie śluzowa. Leży pod błoną śluzową dna jamy ustnej na m. żuchwowo-gnykowym, przy trzonie żuchwy po obu stronach spojenia; wydłużona od przodu do tyłu, bez mocnej torebki. Jej górny brzeg unosi fałd podjęzykowy.',
  'Baza: left sublingual gland x 7…20, y −164…−141, z 1441–1454. Widok od góry po uniesieniu języka i od wewnątrz.', 'Sublingual gland', nacz=NPJ, x=['p-fald-podjezykowy', 'p-brodawka-podjezykowa', 'p-okolica-podjezykowa'], c=[
  W('p-sl-podj-wieksza', 'ślinianka podjęzykowa większa', 'glandula sublingualis major', 'gruczol', '92', 'Główny gruczoł w przedniej części; tym większy, im mniej jest gruczołów małych. Ma jeden przewód większy.', 'Przednia większa bryła.', '~Major sublingual gland'),
  W('p-sl-podj-mniejsze', 'ślinianki podjęzykowe mniejsze', 'glandulae sublinguales minores', 'gruczol', '92', '5–20 małych, prawie czysto śluzowych gruczołków z własnymi przewodami, bocznie i ku tyłowi od większej.', 'Grudki w tylnej i bocznej części, pod fałdem.', '~Minor sublingual glands'),
  W('p-sl-przewody-podj-mniejsze', 'przewody podjęzykowe mniejsze', 'ductus sublinguales minores', 'przewod', '93', 'Krótkie przewody gruczołków, uchodzące szeregiem wzdłuż wolnego brzegu fałdu podjęzykowego.', 'Kilka krótkich rurek r 0,3 mm w górę z grudek do grzbietu fałdu (oś od ujścia).', 'Minor sublingual ducts', x=['p-fald-podjezykowy']),
  W('p-sl-przewod-podj-wiekszy', 'przewód podjęzykowy większy', 'ductus sublingualis major', 'przewod', '93', 'Przewód Bartholina z gruczołu większego; uchodzi na brodawce podjęzykowej razem z przewodem podszczękowym albo tuż obok.', 'Rura r 0,6 mm od ujścia na brodawce (obok p-sl-przewod-podszczekowy) do przedniego gruczołu.', 'Major sublingual duct', x=['p-brodawka-podjezykowa']),
  W('p-sl-dolek-podjezykowy', 'dołek podjęzykowy', 'fovea sublingualis', 'obszar', '92', 'Nieznaczne wgłębienie na wewnętrznej powierzchni trzonu żuchwy, w którym leży ślinianka podjęzykowa.', 'Łatka na żuchwie od wewnątrz, nad przednią częścią kresy żuchwowo-gnykowej.', 'Sublingual fossa')])
slin = W('p-slinianki', 'gruczoły ślinowe', 'glandulae salivales', 'grupa', '84, 98–99',
  'Do jamy ustnej uchodzą trzy pary dużych ślinianek – przyuszne, podszczękowe i podjęzykowe – oraz liczne małe (wargowe, policzkowe, trzonowe, językowe, podniebienne). Wydzielają 1–1,5 l śliny na dobę, która zwilża i zlepia kęsy, chroni błonę śluzową i rozpoczyna trawienie skrobi.',
  'Widok z boku: trzy ślinianki z przewodami i ujściami; żuchwa szklista.', 'Salivary glands', x=['p-gruczoly-wargowe', 'p-gruczoly-policzkowe', 'p-gruczoly-trzonowe', 'p-gruczoly-jezyka', 'p-gruczoly-podniebienne'],
  nacz=N(['t-szyjna-zewnetrzna', 'gg-przyusznicze', 't-skroniowa-powierzchowna', 't-twarzowa', 't-jezykowa', 't-podjezykowa'], ['z-zazuchwowa', 'z-jezykowa', 'z-twarzowa'], 'Przyusznica od t. szyjnej zewnętrznej i skroniowej powierzchownej, podszczękowa od t. twarzowej i językowej, podjęzykowa od t. podjęzykowej.', 'Z przyusznicy do ż. zażuchwowej, z dwóch pozostałych głównie do ż. językowej; ostatecznie do ż. szyjnej wewnętrznej.', 'III 88–93'), c=[przyusz, podsz, podj])

# powierzchnie: wargowa i policzkowa to nazwy zewnętrznej, podniebienna i językowa – wewnętrznej, cztery dalsze – stycznych (s. 52–53) [poprawka rysownika]
def _szukaj(q, i):
    if q['id'] == i: return q
    for c in q.get('c', []):
        r = _szukaj(c, i)
        if r: return r
_pw = _szukaj(zeby, 'p-zb-powierzchnie')
for _r, _d in (('zewnetrzna', ('wargowa', 'policzkowa')), ('wewnetrzna', ('podniebienna', 'jezykowa')), ('styczne', ('przysrodkowa', 'przednia', 'boczna', 'dalsza'))):
    _q = _szukaj(_pw, 'p-zb-pow-'+_r); _dz = [_szukaj(_pw, 'p-zb-pow-'+x) for x in _d]; _q['c'] = _dz; _pw['c'] = [c for c in _pw['c'] if c not in _dz]
_bu = _szukaj(zeby, 'p-zb-budowa-zeba'); _kt = [c for c in _bu['c'] if c['id'] in ('p-zb-korzen-policzkowy-przedni', 'p-zb-korzen-policzkowy-tylny', 'p-zb-korzen-podniebienny', 'p-zb-korzen-przedni', 'p-zb-korzen-tylny')]; _ro = _szukaj(_bu, 'p-zb-rowki-korzenia'); _bu['c'] = [c for c in _bu['c'] if c not in _kt and c is not _ro]; _szukaj(zeby, 'p-zb-trzonowe')['c'] += _kt; _pw['c'].append(_ro)
_tr, _ma = _szukaj(zeby, 'p-zb-trzonowe'), _szukaj(zeby, 'p-zb-madrosci'); _ma['c'] = [c for c in _tr['c'] if c['id'] in ('p-zb-trzonowy-gorny-3', 'p-zb-trzonowy-dolny-3')]; _tr['c'] = [c for c in _tr['c'] if c not in _ma['c']]
json.dump({'wezly': [zeby, slin]}, open(T3+'/pok_dane/zeby.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
# braki naczyń (dopisz, nie nadpisuj cudzych)
B = [{'id': 't-twarzowa--gg-gruczolowe', 'n': 'gg. gruczołowe t. twarzowej', 'la': 'rami glandulares', 'od': 't-twarzowa', 's': 'V 290', 'opis': '3–4 gałązki (częściowo od t. podbródkowej) do ślinianki podszczękowej.'},
     {'id': 't-zebodolowa-dolna--gg-zebowe', 'n': 'gg. zębowe t. zębodołowej dolnej', 'la': 'rami dentales', 'od': 't-zebodolowa-dolna', 's': 'III 81; V 298', 'opis': 'Liczne krótkie gałązki wzdłuż kanału żuchwy do zębodołów, dziąseł i przez otwory szczytowe do miazgi każdego korzenia zębów dolnych.'},
     {'id': 't-zebodolowa-gorna-tylna--gg-zebowe', 'n': 'gg. zębowe t. zębodołowej górnej tylnej', 'la': 'rami dentales', 'od': 't-zebodolowa-gorna-tylna', 's': 'III 81; V 298', 'opis': 'Kanalikami szczęki do korzeni górnych trzonowców i przedtrzonowców.'},
     {'id': 'tt-zebodolowe-gorne-przednie--gg-zebowe', 'n': 'gg. zębowe tt. zębodołowych górnych przednich', 'la': 'rami dentales', 'od': 'tt-zebodolowe-gorne-przednie', 's': 'III 81; V 299', 'opis': 'Do korzeni górnych siekaczy i kłów; zespalają się z tylnymi.'}]
f = T3+'/pok_dane/naczynia_braki.json'; L = json.load(open(f, encoding='utf8')); mam = {q['id'] for q in L}; nowe = [q for q in B if q['id'] not in mam]
if nowe: json.dump(L+nowe, open(f, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
