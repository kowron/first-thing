# lista: gwiozda działu jako kwiat przy nagłówku i łodyga wzdłuż pytań
sub("""'"><h3><i class="cd"></i>'+esc(c.name)+'<small>'""","""'"><h3><i class="cd"></i>'+wGw(c.id,c.pc,'w-ini')+esc(c.name)+'<small>'""")
sub("""wprost analogiczne do pytań, które się powtarzały.</p>':'')+'<div class="lcard">'""","""wprost analogiczne do pytań, które się powtarzały.</p>':'')+'<i class="w-st" aria-hidden="true"></i><div class="lcard">'""")
sub("""<span class="fq fa">analogiczne</span>""","""<span class="fq fa">'+WAN+'analogiczne</span>""")
# pasek postępu: rozwinięta gwiozda – jeden ząbek to jedno pytanie (na telefonie dwa)
sub("""<div class="bar"><b style="width:'+(nu/N*100).toFixed(1)+'%"></b><i style="width:'+(nm/N*100).toFixed(1)+'%"></i></div>""","""<div class="bar">'+wPas(nu,nm,N)+'</div>""")
# spis działów z boku: małe gwiozdy zamiast listków
sub("""data-act="cat" data-v="'+x.c.id+'"><i></i><span>'""","""data-act="cat" data-v="'+x.c.id+'"><i>'+wGw(x.c.id,x.c.pc,'w-toc')+'</i><span>'""")
# opanowany cały dział
sub("""h+='<section class="lsec pc-'+c.pc+'" id="bzc-'""","""h+='<section class="lsec pc-'+c.pc+(x.k===x.qs.length?' w-cal':'')+'" id="bzc-'""")
# pytanie: koronka na brzegu paska z przyciskami
sub("""+'<div class="bzn"><button class="btn ghost" data-act="bzq\"""","""+'<div class="bzn"><i class="w-kr" aria-hidden="true"></i><button class="btn ghost" data-act="bzq\"""")
# nagroda: ten sam narząd co w nagłówku pytania
sub("""var P=WY.P[M[0]],tr='translate('+M[1]*10+' '+M[2]*10+') rotate('+(M[4]||0)+') scale('+M[3]+')',bd='<g transform="'+tr+'">'+WY.inner(P,{t:t,sh:.55/M[3]})+'</g>',z=1.18/10;""","""var bd=wMotG(wMini(q),.767,{t:t,sh:.55}),z=1.18/10;""")
sub("""lead+='<div class="bzp" role""","""lead+='<div class="bzp'+(nu===N?' w-cal':'')+'" role""")
