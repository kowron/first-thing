# podmiany w złożonym szablonie (część N) – wykonuje je zloz.py, w jego przestrzeni nazw (t – szablon, D – dane motywów, sub)
# 1. motywy zapisane zwięźle w kod.js nie powtarzają się w danych prototypu (motywy.json zostaje tylko jako źródło dla pozostałych części);
#    przy okazji znikają motywy, których nikt nie używa: miniatury prototypu zastąpione nowymi i nieużyte motywy z motywy.json
_nj=json.dumps(D,separators=(',',':'));_nr=t.replace(_nj,'');_np=open(B+'dod/N/robocze/pakuj_lista.txt',encoding='utf8').read().split()
_nm=json.load(open(B+'dod/N/motywy.json',encoding='utf8'))
_nu=[k for k in ('m_slin','m_luk') if k in D and _nr.count("'"+k+"'")<=1]+[k for k in _nm if "'"+k+"'" not in _nr]   # m_*: jedyne wystąpienie = dawny wpis w gen/str/mini.js
sub(_nj,json.dumps({k:v for k,v in D.items() if k not in _np and k not in _nu},separators=(',',':')))
# 2. rozkładanie nagłówka: narządy dodatku otwierają się po gwieździe i liściach, jak nerka w prototypie
sub("(J[q.k]||0)","(J[q.k]==null?260:J[q.k])")
# 3. koniec rozdziału i miniatury sąsiednich rozdziałów (kod_c.js)
sub("""+esc(pv.id)+'"><small>Poprzedni rozdział</small>""","""+esc(pv.id)+'">'+nMn(pv)+'<small>Poprzedni rozdział</small>""")
sub("""+esc(nx.id)+'"><small>Następny rozdział</small>""","""+esc(nx.id)+'">'+nMn(nx)+'<small>Następny rozdział</small>""")
sub("""+body+'<nav class="ntpn2" aria-label="Sąsiednie rozdziały">'""","""+body+nKon(c)+'<nav class="ntpn2" aria-label="Sąsiednie rozdziały">'""")
sub("""  var el=$('#nttn');if(el)el.innerHTML=ntCnt(c)}""","""  var el=$('#nttn');if(el)el.innerHTML=ntCnt(c);nPo(c,only)}""")
# 4. wnętrze rozdziału: reguły muszą stać po dotychczasowych regułach notatek, dlatego na końcu arkusza
sub("@media (prefers-reduced-motion:reduce){.ryc-w{animation:none}}\n</style>","@media (prefers-reduced-motion:reduce){.ryc-w{animation:none}}\n"+open(B+'dod/N/wnetrze.css',encoding='utf8').read()+"</style>")
