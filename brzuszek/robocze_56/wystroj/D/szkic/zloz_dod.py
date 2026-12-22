# (dołączane do zloz.py) miniatury w spisie treści i moment nagrody
mini=json.load(open(K+'mini.json'))
FN='''function ntMini(x,pc){var M=NTMI[x.id];if(!M)return '';var fr=M.e?' fill-rule="evenodd"':'',vb='<svg viewBox="0 0 100 116" preserveAspectRatio="none"><path'+fr+' d="'+M.o+'"/>';
  return '<span class="mi" aria-hidden="true" style="--m:'+(50-pc/2)+'%">'+vb+'</svg>'+vb+'<path class="ps" d="'+M.p+'"/></svg></span>'}
'''
sub("function ntPodr(n){","/* miniatury rozdziałów: o – obrys, p – deseń wnętrza; szew --m idzie w lewo z postępem */\nvar NTMI="+json.dumps(mini,separators=(',',':'))+";\n"+FN+"function ntPodr(n){")
sub("<span class=\"no\">'+ntChIdx(x)+'</span>","<span class=\"no\">'+ntChIdx(x)+'</span>'+ntMini(x,pc)+'")
sub("/* --- WYMIENIANKA: fiszki",open(K+'nagroda.js',encoding='utf8').read()+"/* --- WYMIENIANKA: fiszki")
sub("bzSave();bzQ(BZQ[v],true);toast(bt);break;","bzSave();bzQ(BZQ[v],true);if(BZ.u[v]&&nagroda(BZQ[v]))setTimeout(function(){toast(bt)},1980);else toast(bt);break;")
