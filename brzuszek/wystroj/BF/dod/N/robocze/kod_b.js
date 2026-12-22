/* ---------- NOTATKI: miniatury spisu treści ----------
   WY.M[<id rozdziału>] = [[motyw, x, y, skala, obrót, przemalowanie na limonkowym papierze], …] na serwetce o promieniu 108; płatki serwetki = postęp rozdziału.
   Rozdział powtórzony w całości: serwetka z limonkowego papieru, wszystkie płatki nacięte i dwie wstążki, jak przy łowickiej gwieździe. */
var nMi;
(function(){
  var M={
   'przewod-ogolnie':[['zoladek',9,-47,.52],['petle',2,36,.53],['grube',0,42,.58]],
   'jama-ustna':[['usta',0,2,.80]],
   zeby:[['m_zab',0,-18,.66]],
   slinianki:[['slinianki',0,-90,.94]],
   jezyk:[['m_jezyk',0,-8,.78]],
   podniebienie:[['podniebienie',0,-2,.74]],
   gardlo:[['gardlo',0,-6,.68]],
   przelyk:[['przelyk',-50,-76,.86,-34]],
   zoladek:[['zoladek',-4,2,.86]],
   'jelito-cienkie':[['cienkie',0,8,.64]],
   'jelito-grube':[['grube',0,-6,.76]],
   watroba:[['watroba',0,0,.78]],
   'drogi-zolciowe':[['pecherzyk',-8,-68,.80]],
   trzustka:[['trzustka',-10,4,.66]],
   otrzewna:[['siec',0,-12,.74]],
   nerka:[['nerka',2,0,.84,0,{5:6}]],
   'drogi-moczowe':[['moczowody',8,4,.62]],
   'narzady-meskie':[['jadro',5,-86,.80]],
   'meskie-zewnetrzne':[['przekroj',0,-2,.80]],
   'jajnik-jajowod':[['jajnik',-3,-16,.70]],
   'macica-pochwa':[['macica',0,-22,.52]],
   srom:[['srom',0,-1,.72]],
   'dno-miednicy':[['dno',0,-2,.74]]
  };
  Object.keys(M).forEach(function(k){WY.M[k]=M[k]});
  var VB=' viewBox="-1180 -1180 2360 2360">',T=0;
  /* wstążka: pasek papieru z wcięciem na końcu */
  function wst(x,a,c,L){return '<g transform="translate('+x+' 640) rotate('+a+')">'+WY.layer(c,'M-190 0h380v'+L+'l-190 -150l-190 150z',{t:'m',sh:1.6,lite:1},1)+'</g>'}
  /* płatki z procentu: 24, ostatni nacina się dopiero przy pełnych stu */
  function zPc(p){var n=24,k=p>=100?n:Math.min(n-1,Math.ceil(p/100*n)),st=[],i;for(i=0;i<n;i++)st.push(i<k?'k':'n');return {n:n,st:st,all:p>=100}}
  /* p – procent albo {n, st, all}: płatki podane wprost (koniec rozdziału: płatek = podrozdział) */
  function wnetrze(id,p){var q=p.st?p:zPc(p);
    return (q.all?'<svg class="wym mi-w"'+VB+wst(-330,16,3,860)+wst(330,-16,2,860)+'</svg>':'')
      +'<svg class="wym mi-s"'+VB+WY.sun({n:q.n,R:108,st:q.st,t:'m',sh:1.7,c:q.all?5:4,lite:1})+'</svg><svg class="wym mi-o"'+VB
      +(WY.M[id]||[]).map(function(m){return '<g transform="translate('+m[1]*10+' '+m[2]*10+')'+(m[4]?' rotate('+m[4]+')':'')+' scale('+m[3]+')">'+WY.inner(WY.P[m[0]],{t:'m',sh:1.5/m[3],lite:1,rc:q.all&&m[5]})+'</g>'}).join('')+'</svg>'}
  nMi=wnetrze;
  /* pierwsze wiersze od razu, reszta po kilka, gdy lista już stoi (miejsce jest zarezerwowane, więc nic nie skacze); miniatury ukryte czekają, aż będzie je widać */
  function reszta(){var L=$$('.mi[data-n]').filter(function(e){return e.offsetParent});
    L.slice(0,3).forEach(function(e){e.innerHTML=wnetrze(e.getAttribute('data-n'),+e.getAttribute('data-p'));e.removeAttribute('data-n');e.classList.add('n-wch')});T=L.length>3?setTimeout(reszta,30):0}
  ntMini=function(x,pc,lz){if(!WY.M[x.id])return '';var od=lz||ntChIdx(x)>7;if(od&&!T)T=setTimeout(reszta,lz?420:120);
    return '<span class="mi'+(pc>=100?' n-go':'')+'" aria-hidden="true"'+(od?' data-n="'+x.id+'" data-p="'+pc+'">':'>'+wnetrze(x.id,pc))+'</span>'};
  window.addEventListener('resize',function(){if(!T)T=setTimeout(reszta,300)});
})();
