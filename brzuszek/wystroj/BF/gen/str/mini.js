/* miniatury w spisie treści: narząd na papierowej serwetce; płatki serwetki nacinają się wraz z postępem, a gotowy rozdział dostaje żywy, limonkowy papier */
WY.M={'przewod-ogolnie':[['zoladek',9,-47,.52],['petle',2,36,.53],['grube',0,42,.58]],'jama-ustna':[['m_luk',0,14,.86]],'zeby':[['m_zab',0,-18,.66]],'slinianki':[['m_slin',0,6,.70]],'jezyk':[['m_jezyk',0,-8,.76]]};
function ntMini(x,pc){var M=WY.M[x.id];if(!M)return '';var n=24,k=pc>=100?n:Math.min(n-1,Math.ceil(pc/100*n)),st=[],i;for(i=0;i<n;i++)st.push(i<k?'k':'n');
  return '<span class="mi" aria-hidden="true"><svg class="wym mi-s" viewBox="-1180 -1180 2360 2360">'+WY.sun({n:n,R:108,st:st,t:'m',sh:1.7,c:pc>=100?5:4,lite:1})+'</svg><svg class="wym mi-o" viewBox="-1180 -1180 2360 2360">'
    +M.map(function(q){return '<g transform="translate('+q[1]*10+' '+q[2]*10+') scale('+q[3]+')">'+WY.inner(WY.P[q[0]],{t:'m',sh:1.5/q[3],lite:1})+'</g>'}).join('')+'</svg></span>'}
