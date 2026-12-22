# ---------- lista ----------
# gwiozda działu jako kwiat przy nagłówku i łodyga wzdłuż pytań
sub("""'"><h3><i class="cd"></i>'+esc(c.name)+'<small>'""","""'"><h3 class="w-h3"><i class="cd"></i>'+wGw(c.id,c.pc,'w-ini')+esc(c.name)+'<small>'""")
sub("""wprost analogiczne do pytań, które się powtarzały.</p>':'')+'<div class="lcard">'""","""wprost analogiczne do pytań, które się powtarzały.</p>':'')+'<i class="w-st" aria-hidden="true"></i><div class="lcard">'""")
sub("""<span class="fq fa">analogiczne</span>""","""<span class="fq fa">'+WAN+'analogiczne</span>""")
# pasek postępu: rozwinięta gwiozda – jeden ząbek to jedno pytanie (na telefonie dwa)
sub("""<div class="bar"><b style="width:'+(nu/N*100).toFixed(1)+'%"></b><i style="width:'+(nm/N*100).toFixed(1)+'%"></i></div>""","""<div class="bar">'+wPas(nu,nm,N)+'</div>""")
# spis działów z boku: małe gwiozdy zamiast listków
sub("""data-act="cat" data-v="'+x.c.id+'"><i></i><span>'""","""data-act="cat" data-v="'+x.c.id+'"><i>'+wGw(x.c.id,x.c.pc,'w-toc')+'</i><span>'""")
# opanowany cały dział i całe Wiaderko: licznik na wstędze; wejście do dyplomu w miejscu, w którym zwykle jest „do powtórzenia”
sub("""h+='<section class="lsec pc-'+c.pc+'" id="bzc-'""","""h+='<section class="lsec pc-'+c.pc+(x.k===x.qs.length?' w-cal':'')+'" id="bzc-'""")
sub("""lead+='<div class="bzp" role""","""lead+='<div class="bzp'+(nu===N?' w-cal':'')+'" role""")
sub("""'Do powtórzenia <b>'+nm+'</b></span>':'')+'</div>';
  var lastId""","""'Do powtórzenia <b>'+nm+'</b></span>':'')+'</div>'+(nu===N?'<button type="button" class="w-dyb" data-w="dyp">Pokaż dyplom</button>':'');
  var lastId""")
# plakat: pytania analogiczne to pytania dodatkowe
sub("""+(NA?'. '+(BZ.ord==='f'?'Na końcu każdego działu':'Między nimi')+' <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b>: nie padły w bazie, ale są odpowiednikami tych, które padały':'')""",
"""+(NA?'. Do tego'+(BZ.ord==='f'?', na końcu działów,':'')+' <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b>, które nie '+(NA===1?'padło w bazie, ale odpowiada':'padły w bazie, ale odpowiadają')+' tym, które padały':'')""")

# ---------- pytanie ----------
# koronka na brzegu paska z przyciskami
sub("""+'<div class="bzn"><button class="btn ghost" data-act="bzq\"""","""+'<div class="bzn"><i class="w-kr" aria-hidden="true"></i><button class="btn ghost" data-act="bzq\"""")
# nagroda: ten sam narząd co w nagłówku pytania; przy całym dziale napis jest na wstędze, więc bez osobnego komunikatu
sub("""var P=WY.P[M[0]],tr='translate('+M[1]*10+' '+M[2]*10+') rotate('+(M[4]||0)+') scale('+M[3]+')',bd='<g transform="'+tr+'">'+WY.inner(P,{t:t,sh:.55/M[3]})+'</g>',z=1.18/10;""","""var bd=wMotG(wMini(q),.767,{t:t,sh:.55}),z=1.18/10;""")
sub("""nagroda(BZQ[v]))setTimeout(function(){if($(""","""nagroda(BZQ[v]))setTimeout(function(){if(!nagroda.w&&$(""")
# pagina na końcu odpowiedzi
sub("""return ans+ownLeg(ans)})()+'</section>';""","""return ans+ownLeg(ans)})()+'</section>'+wFol(pos,inCat.length);""")

# ---------- całość ----------
# znak strony: w fasolce kiełkuje listek (okrągła kropka wyglądała jak oko)
sub("""<circle fill="var(--w5)" cx="19.800" cy="20.400" r="2.700"/></svg>',BUCKET=""","""<path fill="var(--w5)" d="M15.700 24.300C14.900 19.200 17.800 15.600 23.600 15.300 24.200 20.900 21.200 24.500 15.700 24.300Z"/></svg>',BUCKET=""")
# puste stany: puste wiaderko z tej samej wycinanki
sub("""class="bzsoon-i" aria-hidden="true">'+BUCKET+'</span>""","""class="bzsoon-i" aria-hidden="true">'+wWiad(BZS==='mp'?'w':'m')+'</span>""")
sub("""h||'<p class="nores">""","""h||wWiad(document.body.getAttribute('data-t')||'m')+'<p class="nores">""")
# barwy świata także na liście nazw i w nagłówkach bez własnej kompozycji
sub("""sn==='pyt'?document.body.getAttribute('data-t')||'m':'m'""","""/^(pyt|lista|og)$/.test(sn)?document.body.getAttribute('data-t')||'m':'m'""")
# stare ozdoby (ART, COMP) nie są już nigdzie używane: usunięte razem z kodem, który je ustawiał
def wytnij(a,b,nowe=''):
    global t
    if t.count(a)!=1: sys.exit('WYTNIJ: %d× %s'%(t.count(a),a[:90]))
    i=t.index(a);j=t.find(b,i+len(a))
    if j<0: sys.exit('WYTNIJ, brak końca: '+b[:90])
    t=t[:i]+nowe+t[j:]
wytnij("/* ---------- wycinanki: żywe formy roślinne w nagłówku (generowane;","/* ---------- WYCINANKA LUDOWA: narządy jako leluje")
wytnij("""  box.style.clipPath='';b.style.left=(-r.left)+'px';""","/* po doczytaniu krojów pisma wiersze","}\n")
wytnij("/* plakat sam pilnuje, żeby wycinanki nie wchodziły pod litery","function wyFit(still){","var WYF=null;\n")
wytnij("\n  if(!b.parentNode.classList.contains('pst'))return;wyPlan.n++;","function wyTiles(){","}\n")
wytnij("function wyComp(){","\n")
wytnij(",BUCKET='<svg viewBox=","\nvar LOGO=",";")
sub(""",full=lead.classList.contains('pst'),comp=wyComp(),box=b.firstChild;""",""",box=b.firstChild;""")
wytnij(""",ph=vw<700,bw=full?(ph?Math.max(300,""","""  var sn=wyScene();""",";\n")
wytnij(".wyp{position:absolute;overflow:visible;fill:var(--c);","@keyframes wy-sway{")
wytnij("@keyframes wy-grow{","@keyframes wy-bolus{")
wytnij("@keyframes wy-bolus{","\n","")
