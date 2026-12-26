# podmiany w złożonym szablonie (część L). Plik wykonuje zloz.py: sub(stary, nowy) – stary tekst musi wystąpić dokładnie raz
import re as _re
# „cienkie” i „trzustka” ma też dodatek N – razem na stronie wystarczy jeden zapis
if 'N' in DOD: t=_re.sub(r'/\*@L-WSPOLNE\*/.*?/\*@\*/','',t,flags=_re.S)
# plakat świata bierze barwy świata
sub("WY.need(pal);b.className='wyc wyl pal-'+pal;","if(sn.indexOf('sw-')===0&&!WYL.mut)pal=document.body.getAttribute('data-t')||'m';WY.need(pal);b.className='wyc wyl pal-'+pal;")
# fiszka: zamiast wielkiej litery w tle – leluja z gwiozdą zestawu (przód) i duża cicha gwiozda (tył); litera nachodziła na przypis i na pytanie
sub("""'<div class="face front">'+wm(c)""","""'<div class="face front">'+lPrzod(c)""")
sub("""'<div class="face back">'+wm(c)""","""'<div class="face back">'+lTyl()""")
sub("""'<div class="qcard">'+wm(c)+'<span class="lbl">'+(lat?(isF()?'Wybierz""","""'<div class="qcard">'+lBro(c)+'<span class="lbl">'+(lat?(isF()?'Wybierz""")
sub("""'<div class="qcard">'+wm(c)+'<span class="lbl">'+(lat?(isF()?'Napisz""","""'<div class="qcard">'+lBro(c)+'<span class="lbl">'+(lat?(isF()?'Napisz""")
# kafelki światów, działy, szufladka: gwiozdy i narządy zamiast ikon i kółek
sub("""'<span class="ic">'+m.ic+'</span><b>'""","""'<span class="ic">'+lKaf(k)+'</span><b>'""")
sub("""+ringSm(c.k/n)+'</button>'""","""+lRing(s,u)+'</button>'""")
t=_re.sub(r"var ZIC='<svg[^']*</svg>';","var ZIC='';",t)
# „cor” (serce) w próbce wpisywania pochodzi z innej strony – tu nerka
sub("""aria-hidden="true">cor<u></u>""","""aria-hidden="true">'+(isF()?'liver':'ren')+'<u></u>""")
# przypis bez powtórzonego „s. Bochenek, t. III, s. …”
sub("""'Bochenek · '+it.secs.map(function(s){return s.name+(s.src?', s.\\u00a0'+s.src.replace(/^s\\. /,''):'')}).join(' · ');""","""it.secs.map(function(s){return (/^Bochenek|^bajers/.test(s.src||'')?s.src:'Bochenek'+(s.src?', '+s.src:'')).replace(/\\bs\\. /g,'s.\\u00a0').replace(/–/g,'\\u2060–\\u2060')+'\u00a0· '+s.name}).join('\u00a0· ');""")
