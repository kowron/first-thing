/* ---------- część W: Wiaderko, strona pytania i całość strony ---------- */
/* listki stanu pytania (obrys – nowe, bursztynowy – do powtórki, zielony z wyciętym ptaszkiem – umiem) rysuje arkusz stylów: .w-d */
bzDot=function(id){var s=bzSt(id);return '<span class="d w-d'+(s==='n'?'':' '+s)+'"'+(s==='k'?' role="img" aria-label="umiem"':s==='m'?' role="img" aria-label="do powtórzenia"':'')+'></span>'};
/* narząd na gwieździe: listy warstw [motyw, x, y, skala, obrót] na gwieździe o promieniu 108 (ten sam zapis co miniatury WY.M w spisie treści).
   WDZ – działy pytań; WQM – które pytania mają własny narząd: rozdział notatek → pytania (miniatura rozdziału z WY.M, a gdy jej nie ma, z WMZ) */
var WDZ={ustna:[['m_zab',0,-20,.70]],przewod:[['zoladek',-9,-9,.80]],watroba:[['watroba',5,-1,.74]],otrzewna:[['siec',0,-13,.78]],'naczynia-pok':[['w_nacz',0,-9,.82]],nerka:[['nerka',6,0,.86]],meskie:[['pisanka_j',4,2,1.24]],zenskie:[['macica',0,-19,.47]],miednica:[['w_dno',-6,0,.80]]};
BZD.cats.forEach(function(c){if(!WDZ[c.id])WDZ[c.id]=WDZ[c.sys==='mp'?'nerka':'przewod']}); /* nowy dział w danych: gwiozda jest od razu, własny narząd można dopisać w WDZ */
var WMZ={'drogi-zolciowe':[['zolc',-3,-5,.72]],'jelito-cienkie':[['petle',2,-9,1.06]],'jelito-grube':[['petle',2,-11,.80],['grube',0,-8,.82]],nefron:'l_nefron',pecherz:'l_pecherz_t l_pecherz'}; /* napis = motywy z dodatku L, dopasowane do gwiozdy w wWpas */
var WQM={'jama-ustna':/szczelina|przedsionek|jama-ustna|warg|policzk/,zeby:/uzebieni|zeb[aoy]/,slinianki:/slinian/,jezyk:/jezyk/,podniebienie:/ciesn|migdal|podnieb/,gardlo:/gardl|trabki|lykani/,'przewod-ogolnie':/droga-pok|eponim/,przelyk:/przelyk/,'jelito-cienkie':/przejscia|dwunast|czcze|uchylek|mikrok|jelita-cienk/,'jelito-grube':/jelito-grube|jelita-grub|wyrost|okrezn|odbyt|katnic|zastawk/,'drogi-zolciowe':/zolci|dwunastnicz|oddiego/,trzustka:/trzustk/,'narzady-meskie':/najadrz|nasieniowod|plemnik|nasienn|powrozek|moszn|oslon|zstepow/,'meskie-zewnetrzne':/praci/,'drogi-moczowe':/kielich|moczowod|pecherz|cewk|cewnik|krokow/,'jajnik-jajowod':/jajnik|jajowod/,srom:/srom|lechtacz/,nefron:/nefron|cial[ek]+k?|tetniczki/,pecherz:/pecherz/};
/* które wzorce i w jakiej kolejności sprawdzać w danym dziale; działu nie ma na liście = zawsze jego własny narząd */
var WQD={ustna:['jama-ustna','zeby','slinianki','jezyk','podniebienie','gardlo'],przewod:['przewod-ogolnie','przelyk','jelito-cienkie','jelito-grube'],watroba:['drogi-zolciowe','trzustka'],otrzewna:['jelito-grube'],nerka:['nefron','pecherz','drogi-moczowe'],meskie:['narzady-meskie','meskie-zewnetrzne','drogi-moczowe'],zenskie:['jajnik-jajowod','srom']};
function wWpas(t){var K=t.split(' '),p,b,s;if(!K.every(function(k){return k in WY.P}))return null;p=WY.P[K[0]];b=p.b;s=1010/Math.max(Math.hypot((b[2]-b[0])/2,(b[3]-b[1])/2)*.94,(b[2]-b[0])/2,(b[3]-b[1])/2);
  return K.map(function(k){return [k,-(b[0]+b[2])/20*s,-(b[1]+b[3])/20*s,s,0]})}
function wMini(q){var K=WQD[q.cat]||[],i,M;for(i=0;i<K.length;i++)if(WQM[K[i]].test(q.id)){M=WY.M[K[i]]||WMZ[K[i]];if(typeof M==='string')M=wWpas(M);if(M&&M.every(function(m){return m[0] in WY.P}))return M}return WDZ[q.cat]}
function wMotG(M,z,o){return M.map(function(m){return '<g transform="translate('+(m[1]*10*z).toFixed(1)+' '+(m[2]*10*z).toFixed(1)+') rotate('+(m[4]||0)+') scale('+(m[3]*z).toFixed(3)+')">'+WY.inner(WY.P[m[0]],{t:o.t,sh:o.sh/(m[3]*z),lite:o.lite})+'</g>'}).join('')}
function wGwSt(id){return bzOrdQs(BZD.q.filter(function(q){return q.cat===id})).map(function(q){return bzSt(q.id)})}
function wGw(id,t,cls){return !WDZ[id]||(cls==='w-toc'&&innerWidth<1040)?'':'<span class="mi w-gw pal-'+t+' '+cls+'" data-g="'+id+'" aria-hidden="true"></span>'}
/* łodyga kończy się dokładnie przy ostatnim listku działu */
function wLod(){$$('.w-st',app).map(function(e){var r=$('.bzr:last-child',e.parentNode);return [e,r?r.offsetHeight/2-13:0]}).forEach(function(x){x[0].style.bottom=x[1]+'px'})}
window.addEventListener('resize',function(){clearTimeout(wLod.t);wLod.t=setTimeout(wLod,180)});
/* wnętrza gwiozd powstają po pokazaniu listy: od razu tylko te, które widać, reszta po kolei w wolnej chwili (lista otwiera się szybciej) */
function wDor(){wLod();var H=innerHeight,L=$$('.w-gw[data-g]',app);
  function f(e){e.innerHTML=wGwW(e.getAttribute('data-g'),/pal-(\w)/.exec(e.className)[1],e.classList.contains('w-ini'));e.removeAttribute('data-g')}
  L=L.filter(function(e){var r=e.getBoundingClientRect(),w=r.width&&r.top<H+60&&r.bottom>-60;if(w)f(e);return !w});
  function n(){var e=L.shift();if(!e||!e.isConnected)return;f(e);setTimeout(n,24)}
  if(L.length)setTimeout(n,260)}
function wGwW(id,t,ini){var M=WDZ[id],st=wGwSt(id),cal=ini&&st.every(function(x){return x==='k'});WY.need(t);
  return (cal?'<svg class="wym w-gr" viewBox="-1180 -1180 2360 2360">'+[[-440,24],[-130,8]].map(function(q){return '<g transform="translate('+q[0]+' 600) rotate('+q[1]+') scale(.52)">'+WY.inner(WY.P.w_wst,{t:t,sh:2.2,lite:1})+'</g>'}).join('')+'</svg>':'')+'<svg class="wym w-gs" viewBox="-1180 -1180 2360 2360">'+WY.sun({n:st.length,R:108,st:st,t:t,sh:1.7,lite:1})+'</svg><svg class="wym w-go" viewBox="-1180 -1180 2360 2360">'+wMotG(M,1,{t:t,sh:1.5,lite:1})+'</svg>'}
/* nagłówek strony pytania: gwiozda działu z narządem, o który pyta pytanie; po opanowaniu całego działu dostaje wstęgi */
wyPyt=function(){var q=BZQ[BZ.last];if(!q||!WDZ[q.cat])return null;WYQ=q;var z=1.155,st=wGwSt(q.cat),cal=st.every(function(x){return x==='k'}),
  L=[{k:'sun',R:120,x:0,y:0,d:.05}].concat(wMini(q).map(function(m,i){return {k:m[0],x:m[1]*z,y:m[2]*z,s:m[3]*z,r:m[4]||0,a:i?0:.7,T:12}})),W2=[{k:'w_wst',x:-40,y:58,s:.46,r:21,a:1.4,T:7,d:.02},{k:'w_wst',x:40,y:58,s:.46,r:-20,a:1.4,T:8,d:.02},{k:'w_wst',x:0,y:72,s:.54,r:1,a:1,T:9,d:.02}],bt=cal?190:127,
  C={L:L,top:-126,bot:bt,l:126,r:130,ax:'r',ay:'t',min:.27,pr:10};
  WY.S.pyt={t:C,k:{L:L,top:-126,bot:bt,l:126,r:150,ax:'r',ay:'t',pr:24,min:.32},w:cal?W2:null};return 'pyt'};
