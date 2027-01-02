"""Wycinanie preparatów z „Przewodnika do ćwiczeń z histologii” (CC BY 4.0) i spis gra/preparaty/spis.json.
Uruchomienie: python3 -I preparaty.py   (zdjęcia z PDF przez pdfimages w pełnej jakości, potem kadr i webp)."""
import glob, io, json, subprocess, tempfile, os
from PIL import Image

S = '/tmp/claude-0/s/560123589124/scratchpad'
PDF = S + '/zrodla_dod/przewodnik_histologia.pdf'
OUT = S + '/t3d/gra/preparaty'
AUT = 'M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch, „Przewodnik do ćwiczeń z histologii. Semestr I”, SUM Katowice 2023, CC BY 4.0, '
BARW = 'nie podano w przewodniku (barwy jak po hematoksylinie i eozynie)'
POW = 'nie podano w przewodniku, brak skali; '

# id, strona PDF, ramki wycięcia (piksele oryginału), opis
P = [
 dict(id='jelito-kosmki-krypty', pdf=19, ramki=[(47,46,2002,1366)], ryc='2a', pow='na oko małe (przegląd ściany)',
  t='Ściana jelita cienkiego: kosmki i krypty', narzad='jelito cienkie (przewodnik nie podaje odcinka)',
  co='Długie palczaste wypustki to kosmki, każdy pokryty jednym rzędem wysokich komórek z jądrami ustawionymi w równej linii. Między nasadami kosmków schodzą w dół krótkie cewki, czyli krypty, a pod nimi biegnie cienka, jaśniejsza warstwa mięśni. Po kosmkach razem z kryptami poznasz, że to jelito cienkie.',
  pasuje=['dwunastnica/kosmki','czcze/kosmki','czcze/krypty','krete/kosmki'], karty=['k-jc-kosmki','k-jc-powierzchnia','k-jc-krypty','k-d-tab-cienkie']),
 dict(id='nablonek-walcowaty-kubkowa', pdf=21, ramki=[(171,133,1959,1293)], ryc='2c', pow='na oko duże (pojedyncze komórki)',
  t='Nabłonek kosmka i komórka kubkowa', narzad='jelito cienkie (przewodnik nie podaje odcinka)',
  co='Nabłonek to jeden rząd wysokich, wąskich komórek z owalnymi jądrami bliżej podstawy; na ich szczytach widać gładki, różowy rąbek. Jasna, okrągła „bańka” wśród nich to komórka kubkowa wypełniona śluzem. Wnętrze kosmka wypełnia tkanka łączna z wieloma drobnymi, ciemnymi komórkami.',
  pasuje=['dwunastnica/nablonek','czcze/enterocyt','czcze/komorka-kubkowa','czcze/rdzen-kosmka','krete/nablonek'], karty=['k-jc-enterocyt','k-jc-mikrokosmki','k-jc-kubkowe','k-jc-rdzen','k-jc-sroodnablonkowe']),
 dict(id='nablonek-plaski-rogowka', pdf=33, ramki=[(175,133,1960,1288)], ryc='5c', pow='na oko duże',
  t='Nabłonek wielowarstwowy płaski nierogowaciejący (na rogówce)', narzad='ROGÓWKA OKA, nie przewód pokarmowy',
  co='UWAGA: to rogówka oka, nie przełyk ani jama ustna; pokazuje tylko ten sam typ nabłonka. Przy podstawie komórki są wysokie i stłoczone, ku powierzchni coraz bardziej płaskie, a jądra widać aż do samego wierzchu, więc nabłonek nie rogowacieje. W przełyku warstw jest więcej, a pod nabłonkiem nie ma takiej gładkiej różowej błony i równej tkanki jak w rogówce.',
  pasuje=['usta/policzek','gardlo/sluzowka','przelyk/nablonek','kanal/nablonek'], karty=['k-usta-nablonek','k-usta-sluzowka-wyscielajaca','k-gardlo-sluzowka','k-przelyk-nablonek','k-d-kanal']),
 dict(id='miesniowka-jelita-cienkiego', pdf=93, ramki=[(52,46,2026,1378)], ryc='15a', pow='na oko średnie',
  t='Dwie warstwy błony mięśniowej jelita cienkiego', narzad='jelito cienkie (przewodnik nie podaje odcinka)',
  co='Pośrodku leży warstwa okrężna przecięta wzdłuż komórek: długie wrzeciona z wydłużonymi jądrami. Nad nią warstwa podłużna przecięta w poprzek, więc te same komórki wyglądają jak drobne kółka. Na dole zdjęcia jest tkanka łączna z naczyniami i przekroje krypt; splot nerwowy między warstwami mięśni nie jest tu podpisany.',
  pasuje=['dwunastnica/miesniowka','czcze/miesniowka','czcze/podsluzowa','krete/miesniowka'], karty=['k-jc-miesniowa','k-jc-auerbach','k-jc-podsluzowa','k-d-sploty']),
 dict(id='miesnie-gladkie-komorki', pdf=95, ramki=[(178,133,1967,1285)], ryc='15c', pow='na oko duże (pojedyncze komórki)',
  t='Komórki mięśniowe gładkie z bliska', narzad='jelito cienkie; takie same komórki są w mięśniówce innych odcinków',
  co='Każda komórka ma kształt wrzeciona i jedno wydłużone, ciemne jądro w środku. Włókna leżą ciasno i równolegle, bez żadnego poprzecznego prążkowania. Po tym odróżnisz mięsień gładki od szkieletowego.',
  pasuje=['przelyk/miesnie-dol','dno-trzon/miesniowka','odzwiernik/zwieracz','czcze/miesniowka','kanal/zwieracz-wewnetrzny'], karty=['k-przelyk-miesnie-dol','k-zoladek-miesniowka','k-odzwiernik-zwieracz','k-jc-miesniowa','k-d-zwieracz-wew']),
 dict(id='miesnie-szkieletowe', pdf=99, ramki=[(173,130,1956,664),(173,768,1956,1290)], ryc='16c', pow='na oko duże',
  t='Mięsień szkieletowy wzdłuż i w poprzek', narzad='mięsień szkieletowy (przewodnik nie podaje, z jakiego narządu)',
  co='U góry włókna są przecięte wzdłuż: grube, równe pasma z delikatnym poprzecznym prążkowaniem i jądrami przy brzegu. U dołu te same włókna w poprzek wyglądają jak wielokątne pola z jądrami na obwodzie. Przewodnik nie mówi, że to język, przełyk czy zwieracz, pokazuje tylko ten rodzaj mięśnia.',
  pasuje=['usta/miesnie-jezyka','przelyk/miesnie-gora','przelyk/miesnie-srodek','kanal/zwieracz-zewnetrzny'], karty=['k-jezyk-miesnie','k-przelyk-miesnie-gora','k-przelyk-miesnie-srodek','k-d-zwieracz-zew']),
 dict(id='migdalek-krypta-grudki', pdf=159, ramki=[(47,46,2014,1373)], ryc='29a', pow='na oko małe (przegląd)',
  t='Migdałek: krypta i grudki chłonne', narzad='migdałek (opis w przewodniku dotyczy migdałków podniebiennych)',
  co='Pośrodku biegnie krypta: głębokie, kręte wgłębienie (jasne szczeliny) wysłane nabłonkiem wielowarstwowym płaskim, mocno nacieczonym limfocytami. Obok leżą okrągłe, gęsto upakowane grudki chłonne. To migdałek, nie jelito: przy kępkach Peyera i wyrostku można z niego brać tylko wygląd grudki.',
  pasuje=['gardlo/migdalek','gardlo/krypta-migdalka','krete/kepka-peyera','wyrostek/grudki'], karty=['k-gardlo-zapalenie','k-gardlo-migdalek-jezykowy','k-gardlo-sluzowka','k-jc-malt','k-d-wyrostek']),
 dict(id='gruczol-sluzowy-przy-migdalku', pdf=161, ramki=[(176,45,1957,1376)], ryc='29c', pow='na oko średnie',
  t='Gruczoł śluzowy obok migdałka', narzad='okolica migdałka (nie przełyk i nie warga)',
  co='Po prawej jest gruczoł śluzowy: odcinki wydzielnicze z bardzo jasną, jakby pienistą cytoplazmą i ciemnymi jądrami zepchniętymi na obwód. Po lewej, za pustą szczeliną, gęsta tkanka limfatyczna migdałka. Gruczoły śluzowe w innych miejscach wyglądają podobnie, ale to zdjęcie nie pochodzi z przełyku.',
  pasuje=['gardlo/migdalek','usta/gruczoly-wargowe','przelyk/gruczoly'], karty=['k-gardlo-zapalenie','k-usta-warga-wewnatrz','k-przelyk-gruczoly']),
 dict(id='tetnica-zyla', pdf=134, ramki=[(47,46,2015,1374)], ryc='24a', pow='na oko małe',
  t='Tętnice i żyła w luźnej tkance z tłuszczem', narzad='nieokreślony (przewodnik nie podaje, skąd pochodzą naczynia)',
  co='Tętnica ma grubą ścianę z okrężnie ułożonymi mięśniami i zachowuje kształt, żyła ma ścianę cienką, a światło szerokie i spłaszczone. Dookoła puste oczka komórek tłuszczowych i delikatne włókna tkanki łącznej. Przewodnik nie mówi, skąd to wycinek; nie jest to opisane jako krezka ani ściana jelita.',
  pasuje=['przelyk/przydanka','czcze/krezka','czcze/surowicza','okreznica/surowicza'], karty=['k-ogol-przydanka','k-ogol-krezka','k-ogol-surowicza','k-d-surowicza']),
]

def drukowana(p): return p - 2

tmp = tempfile.mkdtemp(prefix='prep_', dir=S)
spis = []
for e in P:
    subprocess.run(['pdfimages', '-j', '-f', str(e['pdf']), '-l', str(e['pdf']), PDF, f"{tmp}/s{e['pdf']}"], check=True)
    src = max(glob.glob(f"{tmp}/s{e['pdf']}-*.jpg"), key=os.path.getsize)
    full = Image.open(src).convert('RGB')
    czesci = [full.crop(r) for r in e['ramki']]
    if len(czesci) == 1:
        im = czesci[0]
    else:
        W = max(c.width for c in czesci)
        im = Image.new('RGB', (W, sum(c.height for c in czesci) + 16 * (len(czesci) - 1)), 'white')
        y = 0
        for c in czesci:
            im.paste(c, (0, y)); y += c.height + 16
    im.thumbnail((1400, 1400), Image.LANCZOS)
    for q in range(90, 30, -3):
        b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
        if b.tell() <= 180000: break
    assert b.tell() <= 180000, e['id']
    open(f"{OUT}/{e['id']}.webp", 'wb').write(b.getvalue())
    zmiany = 'kadrowanie, zestawienie dwóch kadrów i zmniejszenie' if len(czesci) > 1 else 'kadrowanie i zmniejszenie'
    spis.append(dict(id=e['id'], plik=f"preparaty/{e['id']}.webp", t=e['t'], ryc=e['ryc'], strona=drukowana(e['pdf']), strona_pdf=e['pdf'],
        barwienie=BARW, powiekszenie=POW + e['pow'], narzad_na_zdjeciu=e['narzad'], co_widac=e['co'],
        pasuje_do=e['pasuje'], karty=e['karty'], podpis=AUT + zmiany, szer=im.width, wys=im.height))
    print(e['id'], im.size, b.tell(), 'q', q)
json.dump(spis, open(f'{OUT}/spis.json', 'w'), ensure_ascii=False, indent=1)
for f in glob.glob(tmp + '/*'): os.remove(f)
os.rmdir(tmp)
