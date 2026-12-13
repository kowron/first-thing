/* ===== Mapa żył – rysunek (ręcznie ułożone współrzędne), w tym samym rysunku co tętnice (te same ramki: body, A…K, kończyny).
   Układ jak w app_mapa_tetnic_layout.js: ~1 mm, widok od przodu, lewa strona ciała na +x, y w dół; kończyny w układzie [w, s].
   Drzewo żył wg odpływu: wystąpienie dopływu zaczyna się na pniu żyły, do której uchodzi (początek: t na rodzicu), i biegnie na obwód.
   Żyły towarzyszące – obok tętnic po stronie zgodnej z Bochenkiem; podwójne żyły głębokie przedramienia i goleni jako dwie rury.
   Nowe tablice: L (zatoki opony twardej), M (żyła wrotna), N (sploty żylne kręgowe), P (żyły tylnej strony kończyny dolnej). ===== */
MTL.sys('v');
(function(vA){
/* z żył: silnik kładzie żyłę pół kroku pod tętnicą o tym samym z; +0.5 – podane niżej z są względne wobec z tętnic */
var v=function(id,f,o,P,r0,r1,op){op=op||{};op.z=(op.z||0)+.5;return vA(id,f,o,P,r0,r1,op)};
function r1(x){return Math.round(x*10)/10}
/* przesunięcie łamanej o d w bok (+d: w lewo od kierunku rysowania na ekranie, tj. normalna (dy,-dx)) */
function off(P,d){var o=[],n=P.length/2;for(var i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],L=Math.hypot(dx,dy)||1;o.push(r1(P[2*i]+dy/L*d),r1(P[2*i+1]-dx/L*d))}return o}
/* w układzie kończyny: przesunięcie w (bocznie) */
function lw(P,d){var o=[];for(var i=0;i<P.length;i+=2)o.push(P[i]+d,P[i+1]);return o}
/* żyły parzyste przy tętnicy: dwie rury po obu stronach (druga bez podpisu) */
function pair(id,f,o1,o2,P,d,r0,r1_,o){o=o||{};var a={},b={};for(var k in o){a[k]=o[k];b[k]=o[k]}b.nolab=1;delete b.lab;
  v(id,f,o1,off(P,d),r0,r1_,a);v(id,f,o2,off(P,-d),r0,r1_,b)}
function lpair(id,fr,o1,o2,P,d,r0,r1_,o){o=o||{};var a={},b={};for(var k in o){a[k]=o[k];b[k]=o[k]}b.nolab=1;delete b.lab;
  v(id,'body',o1,fr(lw(P,d)),r0,r1_,a);v(id,'body',o2,fr(lw(P,-d)),r0,r1_,b)}
var T={e:'taper'},TT=function(o){o=o||{};o.e='taper';return o};

/* ================= RYCINA CAŁEGO CIAŁA ================= */
/* ---- żyły główne i przedsionek prawy ---- */
v('z-glowna-gorna','body',null,[-40,388,-40,378,-38,366,-35,350,-32,336],10,10,{e0:'round',e:'open',z:1,la:.35});
v('z-glowna-dolna','body',null,[-36,462,-34,490,-31,520,-28,545,-26,570,-25,590,-23,620,-22,650,-21,680,-20,710,-19,736],10.5,10,{e0:'round',e:'round',z:.25,la:.55});
v('z-glowna-dolna','body',null,[-19.5,726,-19,742,-17,756],10,10,{e0:'open',e:'round',z:-1.2,nolab:1});
/* zatoka wieńcowa i żyły serca (tylna powierzchnia – linią przerywaną) */
v('z-zatoka-wiencowa','body',null,[-30,461.1,-12,459.8,8,458.4,32,455.8,58,450.5,80,442.6],4.2,3.6,{back:1,la:.45});
v('z-wielka-serca','body',1,[88,432,92,417.5,86,404.3,72,392.4,56,385.8,42,382.5],2.2,2,{back:1,nolab:1});
v('z-wielka-serca','body',null,[37,382.5,43,400.4,55,425.4,67,449.2,79,467,86,473.6],2.1,1.2,{e0:'round',e:'taper',z:3.2,la:.45});
v('z-brzezna-lewa','body','.3',[94,425.4,96,442.6,94,459.8],1.2,.8,{e:'taper',z:3.1});
v('z-srodkowa-serca','body',.28,[4,462.4,12,469,36,471.6,62,474.3],1.8,1.1,{back:1,e:'taper'});
v('z-mala-serca','body',.02,[-34,457.1,-41,447.9,-46,436,-48,421.5],1.3,.9,{back:1,e:'taper'});
v('z-tylna-komory-lewej','body',.72,[62,453.2,68,463.7,72,475.6],1.3,.9,{back:1,e:'taper'});
v('z-skosna-przedsionka','body',.48,[28,453.2,24,442.6,20,430.7],.9,.6,{back:1,e:'taper'});
v('z-przednie-serca','body',null,[-49,413.6,-38,416.2,-26,420.8,-12,426.8],1.2,.8,{e0:'round',e:'taper',z:3.4,la:.6});
v('z-przednie-serca','body',null,[-47,438.6,-36,441.3,-22,446.6,-8,451.8],1.1,.7,{e0:'round',e:'taper',z:3.4,nolab:1});
v('z-najmniejsze-serca','body',null,[-46,399,-42,401.7],.7,.6,{e0:'round',e:'round',z:3.4});
/* żyły płucne – do przedsionka lewego (za sercem) */
v('z-plucna-gorna-prawa','body',null,[-6,405.6,-30,403,-55,399.7,-80,397.1],4.2,3.6,{back:1,e:'cut',b1:.5});
v('z-plucna-dolna-prawa','body',null,[-6,420.2,-30,423.5,-55,426.1,-78,428.7],3.6,3.2,{back:1,e:'cut',b1:.5});
v('z-plucna-gorna-lewa','body',null,[24,403,46,399,70,395.1],3.8,3.4,{back:1,e:'cut',b1:.5});
v('z-plucna-dolna-lewa','body',null,[24,417.5,46,420.2,68,422.8],3.4,3,{back:1,e:'cut',b1:.5});

/* ---- żyły ramienno-głowowe, szyja ---- */
v('z-ramienno-glowowa-prawa','body',1,[-36,326,-40,318,-42,311],6.6,6.2,{z:1,la:.5});
v('z-szyjna-wewnetrzna-prawa','body',1,[-43,300,-45,282,-47,264,-48,250],5.6,5.4,{z:.3,e:'cut',b1:-.55,la:.4});
v('z-podobojczykowa-prawa','body',1,[-50,317,-66,321,-86,326,-104,334],5.4,5.2,{z:.5,e:'cut',b1:.5,la:.4});
v('z-ramienno-glowowa-lewa','body',1,[-26,335,-10,333,6,330,20,326,32,320,40,315],6.6,6.2,{z:3,la:.42});
v('z-szyjna-wewnetrzna','body',1,[42,304,46,288,50,270,52,256,53,243],5.6,5.4,{z:.3,e:'round',la:.4});
v('z-szyjna-wewnetrzna','body',null,[53,247,53,231,51,213,47,196],5.4,5,{e0:'open',e:'cut',b1:-.6,z:-.6,nolab:1});
v('z-podobojczykowa','body',1,[48,320,64,326,84,330,102,335,113,341],5.6,5.3,{z:.5,la:.5});
v('z-pachowa','body','c',[120,352,130,368,148,387].concat(arm([-33,46,-29,96])),5.3,4.6,{z:.5,la:.45});
/* dopływy szyjne i piersiowe ż. ramienno-głowowej lewej */
v('z-kregowa','body',.95,[33,312,30,296,28,276,28,256,28,236,29,216,31,198],2.4,2,{z:-1.4,la:.4});
v('z-splot-podpotyliczny','body','c',[35,186,30,178,22,173],1.2,1,{z:-1.4,e:'taper'});
v('z-kregowa--gg-miesniowe','body',.6,[30,250,38,248,46,244],.8,.6,{e:'taper',z:-1.4});
v('z-kregowa--gg-rdzeniowe','body',.45,[26,268,20,269,14,268],.7,.6,{e:'cut',b1:.5,z:-1.4});
v('z-kregowa-przednia','body',.12,[32,302,42,292,46,270,46,248,45,232],.8,.6,{e:'taper',z:-.4});
v('z-szyjna-gleboka','body',.9,[44,316,56,306,68,298,76,284,74,262,70,240],2.1,1.4,{z:-1.2,e:'taper'});
v('z-tarczowa-dolna','body',.55,[12,327,12,314,11,302],1.8,1.6,{z:2.2,e:'open'});
v('z-splot-tarczowy','body','c',[9,294,4,288,-2,286,-8,290],1.2,.9,{z:2.2,e:'taper'});
v('z-tarczowe-najnizsze','body',.4,[1,329,1,314,2,302],1.3,1.1,{z:2.4,e:'taper'});
v('z-piersiowe-wewnetrzne','body',.9,[30,320,33,336,30,352,26,372,24,400,23,424,23,460,24,500,26,532],2.2,1.8,{z:5.2,la:.55});
v('z-piersiowe-wewnetrzne','body',null,[36,424,35,460,36,500,38,532],1.6,1.5,{e0:'round',e:'round',z:5.2,nolab:1});
v('z-nabrzuszne-gorne','body',1,[28,546,31,580,35,620,38,660,40,700],1.5,1.1,{z:5.2,e:'taper',la:.5});
v('z-miesniowo-przeponowe','body','1@1',[44,544,74,562,104,584,124,606],1.2,.9,{z:5.2,e:'taper'});
v('z-miedzyzebrowe-przednie','body','.03@1',[40,429,68,420,98,402,118,392],.9,.6,{z:5.2,e:'taper'});
v('z-miedzyzebrowe-przednie','body','.33@1',[41,462,70,456,100,437,122,422],.9,.6,{z:5.2,e:'taper',nolab:1});
v('z-miedzyzebrowe-przednie','body','.68@1',[43,498,72,493,100,474,124,453],.9,.6,{z:5.2,e:'taper',nolab:1});
v('z-piersiowe-wewn--gg-przeszywajace','body','.15@1',[40,440,42,442],1.0,1.0,{z:5.3,e:'cut',b1:-.85,nosh:1});
v('z-piersiowe-wewn--gg-mostkowe','body',.5,[18,440,12,444,8,448],.6,.5,{z:5.2,e:'taper'});
v('z-osierdziowo-przeponowe','body',.94,[44,330,52,356,58,382,70,410,84,440,94,466,98,488],1.1,.8,{z:5.1});
v('z-miedzyzebrowa-gorna-lewa','body',.66,[18,330,26,344,32,360,34,376],1.5,1.3,{z:3.1,e:'cut',b1:.6});
v('z-grasicze','body',.47,[8,336,8,350],.7,.6,{z:3,e:'taper'});
v('z-rg--osierdziowe','body',.4,[-1,337,-2,352],.7,.6,{z:3,e:'taper'});
v('z-rg--srodpiersiowe','body',.29,[-9,338,-12,350],.7,.6,{z:3,e:'taper'});
v('z-tchawicze','body',.5,[4,327,3,318],.6,.5,{z:2.5,e:'taper'});
v('z-rg--oskrzelowe','body',.36,[-4,336,-6,346],.6,.5,{back:1,e:'taper'});
v('z-rg--przelykowe','body',.45,[3,336,4,348],.6,.5,{back:1,e:'taper'});
/* ż. szyjna zewnętrzna i przednia (podskórnie) */
v('z-szyjna-zewnetrzna','body',.44,[80,326,78,310,72,288,66,262,60,236,56,214,54,202],2.6,2.1,{z:4,la:.4});
v('z-nadlopatkowa','body',.05,[86,314,100,304,122,311,138,321,147,335],1.5,1.2,{z:.4,e:'cut',b1:.5,gh:[.72,1]});
v('z-poprzeczne-szyi','body',.24,[84,298,100,292,120,295,136,302],1.4,1.1,{z:.4,e:'taper'});
v('z-szyjna-przednia','body',.03,[72,322,54,316,32,310,18,302,13,290,11,270,11,250,12,232],1.8,1.4,{z:4.2,e:'taper',la:.7});
v('z-luk-zylny-szyi','body',.38,[10,299,0,300,-10,299,-17,301],1.4,1.3,{z:4.2,e:'cut',b1:.5});
/* twarz na rycinie ciała */
v('z-twarzowa','body','.38@1',[47,222,42,214,38,204,33,192,28,176,24,158,20,140,17,124,16,113],2,1.4,{z:-.2,la:.45});
v('z-katowa','body','c',[15,106,14,98],1.2,1.1,{z:-.2});
v('z-nadbloczkowa','body',1,[13,92,11,76,10,58,10,40],.9,.6,{e:'taper'});
v('z-nadoczodolowa','body',1,[17,93,26,88,38,84,50,82],.9,.6,{e:'taper'});
v('z-zazuchwowa','body',.08,[47,216,52,208,56,198,59,188,62,178],1.8,1.6,{z:-.3});
v('z-skroniowe-powierzchowne','body',1,[66,166,70,152,76,136,77,118,75,100,70,82,63,66],1.4,.8,{z:-.3,e:'taper',la:.5});

/* ---- kończyna górna (lewa) ---- */
v('z-ramienne','body','c',arm([-20,120,-20,200,-16,280,-9,330,-4,352]),2.2,2,{z:-.3,la:.3});
v('z-ramienne','body',1,arm([-12,118,-12,200,-8,280,-1,330,4,352]),2.2,2,{z:-.3,nolab:1});
v('z-gleboka-ramienia','body','.12@1',arm([-9,140,3,168,15,204,23,244]),1.4,1.1,{z:-.6,gh:[.15,.7],e:'taper'});
v('z-poboczne-lokciowe','body',.45,arm([-26,218,-35,258,-37,298,-35,324]),.9,.7,{z:-.6,e:'taper'});
v('z-promieniowe','body','1@1',arm([3,364,9.8,404,14.8,462,18.8,520,20.6,556,21.6,575]),1.3,1.2,{z:-.3,la:.5,e:'cut',b1:.3});
v('z-promieniowe','body','1@1',arm([9,364,16.2,404,21.2,462,25.2,520,27.2,556,28.2,575]),1.3,1.2,{z:-.3,nolab:1,e:'cut',b1:.3});
v('z-lokciowe','body',1,arm([-9.4,364,-19.4,404,-25.4,462,-27.4,520,-27.4,556,-27.4,575]),1.3,1.2,{z:-.3,la:.5,e:'cut',b1:.3});
v('z-lokciowe','body',1,arm([-2.6,364,-12.6,404,-18.6,462,-20.6,520,-20.6,556,-20.6,575]),1.3,1.2,{z:-.3,nolab:1,e:'cut',b1:.3});
v('z-miedzykostne','body','.12@1',arm([-1,398,5,422,5,470,6,530]),.9,.7,{z:-1,e:'taper'});
/* powierzchowne */
v('z-odpromieniowa','body',.08,[136,364,146,352,160,350,172,358].concat(arm([24,40,24,80,22,140,20,200,21,260,23,320,25,372,29,420,30,480,28,530,25,566])),2.6,2.1,{z:4,la:.25});
v('z-piersiowo-barkowa','body',.06,[146,344,156,334,168,328],1,.8,{z:4,e:'taper'});
v('z-odpromieniowa-dodatkowa','body',.74,arm([31,392,35,440,36,500,33,544]),1.3,1,{z:4,e:'taper'});
v('z-posrodkowa-odpromieniowa','body',.69,arm([22,376,14,382,8,388]),1.2,1.1,{z:4.4,e:'open'});
v('z-posrodkowa-odlokciowa','body',.47,arm([-30,370,-20,378,-10,390]),1.2,1.1,{z:4.4,e:'open'});
v('z-odpromieniowa-kciuka','body','c',arm([30,590,40,616,46,644]),1.4,1,{z:4,e:'taper'});
v('z-luk-grzbietowy-srodrecza','body',.985,arm([22,598,8,612,-8,614,-22,604]),1.4,1.2,{back:1});
[[12,0],[0,1],[-12,1]].forEach(function(q,i){v('z-grzbietowe-srodrecza','body',[.3,.55,.8][i],arm([q[0],620,q[0]+1,660,q[0]+1,690]),.9,.7,{back:1,e:'taper',nolab:q[1]})});
v('z-miedzyglowowe-reki','body',1,arm([13,698,14,712]),.6,.5,{back:1,e:'taper'});
v('z-odlokciowa','body','.4',arm([-24,200,-28,230,-31,270,-33,320,-34,350,-35,400,-34,460,-32,520,-30,560]),2.8,2.2,{z:4,la:.55});
v('z-odlokciowa-palca-malego','body','c',arm([-28,592,-25,640,-18,700]),1.4,1,{z:4,e:'taper'});
v('z-odlokciowa-tylna-przedramienia','body',.55,arm([-37,394,-40,450,-40,520]),1.3,1,{back:1,e:'taper'});
v('z-posrodkowa-lokcia','body',.385,arm([-30,342,-18,350,-4,358,10,366,22,374]),2.4,2.3,{z:4.6,e:'round',la:.5});
v('z-posrodkowa-przedramienia','body',.6,arm([2,362,3,400,5,460,6,520,6,556]),1.5,1.1,{z:4.3,e:'taper',la:.6});
v('z-posrodkowa-gleboka-lokcia','body',.45,arm([-11,357,-9,352]),1.1,1.1,{z:4.5,e:'cut',b1:-.8,nosh:1});
/* klatka: ż. piersiowa boczna i żż. piersiowo-nabrzuszne */
v('z-piersiowa-boczna','body',.5,[162,398,156,422,152,452,150,484],1.5,1.3,{z:.3});
v('z-piersiowo-nabrzuszne','body',1,[149,494,140,540,128,600,116,660,112,720,108,780,100,830,92,866],1.3,1,{z:4,la:.4});
v('z-zebrowo-pachowe','body',.08,[136,524,118,520,104,516],.8,.6,{z:3.9,e:'taper'});
v('z-zebrowo-pachowe','body',.18,[128,574,112,568,98,564],.8,.6,{z:3.9,e:'taper',nolab:1});
v('z-splot-otoczki','body',.3,[146,420,124,424,104,422,94,416,86,420,88,430,98,432,104,424],.8,.7,{z:4,e:'round'});

/* ---- żyły nieparzyste (tylna ściana, za sercem i aortą) ---- */
v('z-nieparzysta','body',.45,[-34,362,-26,374,-19,392,-16,420,-15,460,-15,500,-15,540,-15,580,-15,602],3.4,2.6,{back:1,la:.75});
v('z-ledzwiowa-wstepujaca-prawa','body','c',[-18,622,-25,650,-28,700,-29,740,-32,772],1.8,1.6,{back:1,la:.4});
v('z-nieparzysta-krotka','body',.5,[-14,494,-2,498,12,503,14,530,14,560,15,600],2.4,2,{back:1,la:.75});
v('z-ledzwiowa-wstepujaca-lewa','body','c',[18,622,25,650,28,700,29,740,31,772],1.7,1.5,{back:1,nolab:1});
v('z-nieparzysta-krotka-dodatkowa','body',.3,[13,490,13,462,13,432,13,402,14,374],1.8,1.4,{back:1,e:'taper'});
v('z-podzebrowa','body',.99,[-17,596,-40,600,-70,610,-100,618],1.1,.9,{back:1,e:'taper'});
v('z-podzebrowa-lewa','body',.99,[17,596,40,600,70,610,100,618],1.1,.9,{back:1,e:'taper'});

/* ---- jama brzuszna: dopływy ż. głównej dolnej ---- */
v('z-watrobowe','body',.1,[-40,492,-60,498,-84,508,-104,522],2.8,2,{z:.3,e:'taper',la:.6});
v('z-watrobowe','body',.09,[-24,490,-4,496,14,502,26,510],2.4,1.8,{z:.3,e:'taper',nolab:1});
v('z-przeponowe-dolne','body',.05,[-42,476,-58,472,-78,474,-96,484],1.3,1,{z:.3,e:'taper'});
v('z-przeponowe-dolne','body',.06,[-22,480,-2,492,26,496,56,490,84,496],1.2,.9,{z:.6,e:'taper',nolab:1});
v('z-nadnerczowa-prawa','body',.452,[-32,580,-42,586,-50,592],1.1,.9,{z:.3,e:'taper'});
v('z-nerkowa-prawa','body',.703,[-30,646,-40,650,-50,655],3.9,3.6,{z:.3,e:'cut',b1:-.45});
v('z-nerkowa-lewa','body',.695,[-12,644,2,646,20,644,36,640,50,640],4.2,3.9,{z:.5,e:'cut',b1:-.45,la:.45});
v('z-nadnerczowa-lewa','body',.85,[44,634,48,618,52,600],1.1,.9,{z:.5,e:'taper'});
v('z-jadrowa-lewa','body',.75,[40,646,42,662,45,700,49,742,57,792,71,840,84,866],1.2,1,{z:.4,e:'taper',la:.5});
v('z-jadrowa-prawa','body',.757,[-30,664,-34,680,-39,704,-45,744,-51,794,-65,842,-79,868],1.2,1,{z:.45,la:.5});
v('z-splot-wiciowaty','body','c',[-83,880,-80,890,-85,898,-81,906],1.1,.9,{z:.45,e:'taper'});
[[0,0],[1,1],[2,1],[3,1]].forEach(function(q){var i=q[0],y=616+i*34,t=[.554,.687,.82,.953][i];
  v('z-ledzwiowe','body',t,[-31,y,-40,y-1,-48,y+1],1.1,1,{z:.3,e:'cut',b1:.6,nolab:q[1]});
  v('z-ledzwiowe','body',t,[-12,y+2,6,y,24,y+2,36,y+6],1.1,1,{z:-1.5,e:'cut',b1:.6,nolab:1})});
/* żż. biodrowe */
v('z-biodrowa-wspolna','body','1@1',[-8,760,8,770,24,782,40,794,54,802],6.4,6,{z:-1,la:.55});
v('z-biodrowa-wspolna-prawa','body','1@1',[-24,762,-31,774,-40,786,-46,798],6.4,6.1,{z:-1,e:'cut',b1:.5,la:.5});
v('z-krzyzowa-posrodkowa','body',.08,[-2,764,-4,800,-5,836,-6,866],1.3,1,{z:-2.5,e:'taper'});
v('z-splot-krzyzowy','body',.7,[-10,832,-18,846,-12,858,-20,870],.8,.7,{z:-2.5,e:'taper'});
v('z-biodrowa-wewnetrzna','body',1,[53,810,49,824,45,838],4.6,4.4,{z:-1.5,e:'cut',b1:.6});
v('z-maciczne','body',1,[40,842,33,854,27,866],1.6,1.3,{z:-1});
v('z-splot-maciczny','body','c',[23,872,28,882,22,892,27,902],1.1,1,{z:-1});
v('z-splot-pochwowy','body','c',[22,910,26,918,20,926],1,.8,{z:-1,e:'taper'});
v('z-biodrowa-zewnetrzna','body','c',[60,814,65,830,71,850,76,870],5.2,5.1,{z:-.4,la:.5});
v('z-nabrzuszna-dolna','body',.82,[71,858,63,846,55,820,49,786,45,750,42,722,40,706],1.5,1.1,{z:4,e:'taper',la:.45});
v('z-dzwigacza-jadra','body',.02,[74,870,77,882,80,894],.8,.7,{z:4,e:'taper'});
v('z-okalajaca-biodro-gleboka','body',.92,[84,860,100,852,120,838,140,812,153,786,159,766],1.3,1,{z:.3,e:'taper'});

/* ---- kończyna dolna (lewa) ---- */
v('z-udowa','body','c',leg([-15,24,-15,70,-15,140,-16,220,-10,290,-6,330]),5.2,4.6,{z:-.5,la:.35});
v('z-podkolanowa','body','c',leg([-5,350,-2,400,-2,450,-9,494]),4.4,4.1,{z:-.5,la:.35});
lpair('z-piszczelowe-przednie',leg,1,1,[5,502,12,522,17,560,16,630,12,710,8,790,6,812],3.3,1.4,1.3,{z:-.3,la:.55});
v('z-grzbietowe-stopy','body','c',leg([9.3,840,8.3,866,5.3,888]),1.2,1.1,{z:-.3,e:'cut',b1:-.4});
v('z-grzbietowe-stopy','body','1@1',leg([2.7,840,1.7,866,-1.3,888]),1.2,1.1,{z:-.3,e:'cut',b1:-.4,nolab:1});
lpair('z-piszczelowe-tylne',leg,1,1,[-10,500,-8,530,-14,590,-20,670,-24,740,-26,790,-24,822,-18,840],3.8,1.8,1.6,{z:-.3,la:.6});
v('z-strzalkowe','body',.08,leg([-6,552,9,600,21,670,24,750,24,800]),1.2,1,{z:-1.2,la:.5,e:'taper'});
v('z-strzalkowe','body','.08@1',leg([-1,552,15,600,27,670,30,750,30,800]),1.2,1,{z:-1.2,nolab:1,e:'taper'});
[[.3,600],[.52,690],[.7,760]].forEach(function(q,i){v('z-przeszywajace-goleni','body',q[0],leg([-26,q[1],-34,q[1]-2,-42,q[1]-4]),.9,.8,{z:-.2,e:'cut',b1:.5,nolab:i>0})});
/* dopływy ż. udowej */
v('z-gleboka-uda','body',.12,leg([7,80,17,112,21,162,19,220,15,258]),3.4,2.4,{z:-1,la:.6});
[.42,.62,.82].forEach(function(t,i){v('z-przeszywajace-uda','body',t,leg([27,152+i*40,35,157+i*40,39,163+i*40]),1.1,1,{z:-1,e:'cut',b1:.6,nolab:i>0})});
v('z-okalajace-udo-boczne','body',.12,leg([32,84,50,90,64,102,70,120]),1.4,1.1,{z:-1,e:'taper'});
v('z-okalajace-udo-przysrodkowe','body',.08,leg([-4,88,-16,94,-22,102]),1.4,1.3,{z:-1,e:'cut',b1:.6});
v('z-nabrzuszna-powierzchowna','body',.04,[80,882,74,870,66,852,58,822,52,790,48,756],1,.7,{z:3.2,e:'taper'});
v('z-okalajaca-biodro-powierzchowna','body',.03,[86,883,104,876,126,862,148,844,160,832],1,.7,{z:3.4,e:'taper'});
v('z-sromowe-zewnetrzne','body',.1,[72,900,56,908,40,916,30,920],1,.8,{z:3,e:'taper'});
v('z-grzbietowe-powierzchowne-pracia','body',1,[24,924,14,930,6,934],.7,.6,{z:3,e:'taper'});
v('z-odpiszczelowa','body',.04,leg([-22,44,-30,52,-36,68,-40,100,-44,150,-48,200,-52,260,-54,320,-54,380,-54,420,-51,470,-47,530,-43,600,-38,680,-32,750,-25,800,-20,814]),2.8,2.2,{z:2,la:.35});
v('z-odpiszczelowa-dodatkowa','body',.07,leg([-42,110,-52,140,-60,180,-63,230]),1.4,1,{z:1.9,e:'taper'});
v('z-brzezna-przysrodkowa','body','c',leg([-20,834,-26,860,-32,884]),1.8,1.5,{z:2});
v('z-luk-grzbietowy-stopy','body',1,leg([-30,894,-12,902,8,904,26,898]),1.4,1.2,{z:1.8});
/* dopływy ż. podkolanowej */
v('z-kolana','body',.4,leg([0,394,12,394,24,404,28,416]),.9,.7,{z:-.6,e:'taper'});
v('z-kolana','body',.42,leg([-4,394,-24,396,-36,404,-42,414]),.9,.7,{z:-.6,e:'taper',nolab:1});
v('z-kolana','body',.85,leg([-8,474,-26,482,-36,494]),.9,.7,{z:-.6,e:'taper',nolab:1});
v('z-lydkowe','body',.68,leg([-14,452,-27,480,-31,516]),1.2,1,{z:-.6,e:'taper'});
v('z-lydkowe','body',.7,leg([8,452,15,484,17,520]),1.2,1,{z:-.6,e:'taper',nolab:1});
v('z-odstrzalkowa','body',.3,leg([-2,430,-4,452,-4,500,1,560,6,620,12,690,20,760,28,800,33,818]),2,1.6,{back:1,la:.45});
v('z-brzezna-boczna','body',1,leg([36,836,40,862,42,884]),1.5,1.2,{z:2});
v('z-udowo-podkolanowa','body',.02,leg([-10,416,-12,360,-8,290,-2,220,2,160]),1.2,.9,{back:1,e:'taper'});
v('z-siec-pietowa','body',.97,leg([30,824,22,834,16,842]),.8,.6,{back:1,e:'taper'});

/* ================= TABLICE ================= */
plate('L',1320,-56,1.7,262,232,'z-zatoki',['body',0,36,26]);
plate('M',1320,470,1.45,300,342,'z-wrotna',['body',-40,594,14]);
plate('N',1320,1080,2.5,150,128,'z-sploty-kregowe-wewnetrzne',['E',130,150,15]);
plate('P',1320,1530,1.25,210,330,'z-odstrzalkowa',['body'].concat(leg([0,600]),[60]));

/* ----- L: zatoki opony twardej – czaszka od strony lewej (twarz w lewo), opona twarda prześwieca ----- */
org('L','bone',[40,94,30,70,36,46,56,24,88,8,126,2,166,6,200,20,228,44,246,76,252,110,248,140,240,166,226,190,212,206,196,212,176,214,160,206,150,196,134,186,118,178,100,170,84,160,66,148,50,132,42,116],{D:22,a:.42,z:-9});
org('L','hole',[50,96,46,72,56,46,80,26,112,14,150,12,186,22,214,42,232,70,240,104,236,136,226,160,210,180,194,192,176,194,162,188,148,178,132,168,116,162,98,158,82,150,66,138,56,118],{D:10,a:.35,z:-8.8});
org('L','ph',[46,94,58,58,84,34,120,22,160,22,196,36,224,64,236,104,238,142,230,146,212,128,196,114,176,98,150,84,118,80,90,86,66,94],{});
org('L','ph',[176,100,196,114,212,128,232,146,236,152,214,160,196,158,180,150,170,128],{});
ot('L','bone',[86,150,104,152,124,156,140,162],2.6,2.2,{z:-8,a:.5,e0:'round',e1:'round'});
org('L','hole',[22,108,30,100,40,102,44,116,38,128,28,128,20,120],{D:6,a:.6,z:-8.5});
v('z-szyjna-wewnetrzna','L',null,[178,238,176,222,174,206,172,198],5,5.6,{e0:'cut',b0:.5,e:'round',lab:1,la:.4});
v('z-zatoka-esowata','L','c',[176,188,186,180,190,170,192,160,197,155],3.6,3.4,{la:.5});
v('z-zatoka-poprzeczna','L','c',[206,154,220,152,234,151],3.6,3.4,{la:.5});
v('z-splyw-zatok','L','c',[240,151,243,151],4,4,{e:'round',la:.5});
v('z-zatoka-strzalkowa-gorna','L',1,[244,141,244,112,236,76,214,44,180,22,140,12,100,14,70,28,52,50,44,74,42,92],3.6,1.6,{la:.45});
v('z-gorne-zyly-mozgu','L',.2,[232,62,224,74,212,82,200,86],1.2,.7,{e:'taper',la:.6});
v('z-gorne-zyly-mozgu','L',.36,[190,28,186,44,180,56,170,64],1.2,.7,{e:'taper',nolab:1});
v('z-gorne-zyly-mozgu','L',.52,[142,14,140,32,134,46,126,56],1.1,.7,{e:'taper',nolab:1});
v('z-gorne-zyly-mozgu','L',.68,[96,16,98,34,98,48,96,60],1,.6,{e:'taper',nolab:1});
v('z-wypustowa-ciemieniowa','L',.4,[176,20,178,12,181,4],.9,.8,{e:'cut',b1:.5});
v('z-czolowa-srodkoscia','L',.9,[46,62,40,56,38,48,42,40],.8,.6,{e:'taper',z:-7});
v('z-zatoka-prosta','L',.4,[236,147,220,134,204,120,190,108,182,102],2.4,2,{la:.5});
v('z-wielka-mozgu','L',1,[178,100,170,103,163,108,158,114],1.8,1.4,{e:'taper',la:.6});
v('z-zatoka-strzalkowa-dolna','L',1,[178,96,164,86,146,80,124,80,104,84,90,90],1.2,.7,{e:'taper',la:.5});
v('z-gorne-mozdzku','L',.45,[212,128,206,138,198,146],.9,.6,{e:'taper'});
v('z-wypustowa-potyliczna','L',.6,[246,155,254,159,260,161],.9,.8,{e:'cut',b1:.5});
v('z-potyliczna-srodkoscia','L',.75,[226,147,232,134,240,124],.8,.6,{e:'taper',z:-7});
v('z-skroniowa-tylna-srodkoscia','L',.12,[208,150,210,134,206,116],.8,.6,{e:'taper',z:-7});
v('z-zatoka-skalista-gorna','L',.92,[190,158,170,156,150,153,130,151],1.4,1.3,{e:'open',la:.5});
v('z-wypustowa-sutkowa','L',.7,[198,170,206,176,212,182],.9,.8,{e:'cut',b1:.5});
v('z-wypustowa-klykciowa','L',.08,[182,190,188,200,192,212],.8,.7,{e:'cut',b1:.5});
v('z-zatoka-potyliczna','L',.97,[180,200,196,206,212,202,224,188,232,168,238,156],1.4,1.2,{e:'open',la:.4});
v('z-zatoka-skalista-dolna','L',.93,[168,200,152,188,136,174,124,164],1.8,1.6,{la:.4});
v('z-zatoka-jamista','L',1,[120,160,110,156,98,153,88,152],3.4,3.2,{la:.5});
v('z-zatoki-miedzyjamiste','L',.4,[106,158,104,164,100,166],.9,.8,{e:'cut',b1:-.6});
v('z-zatoka-klinowo-ciemieniowa','L',1,[84,148,76,138,72,122,74,104],1.3,1,{la:.5});
v('z-srodkowa-powierzchowna-mozgu','L',.55,[72,114,90,108,110,104,132,106],1,.7,{e:'taper'});
v('z-skroniowa-przednia-srodkoscia','L',.95,[72,98,66,88,62,76],.8,.6,{e:'taper',z:-7});
v('z-oczna-gorna','L',.98,[84,150,70,140,54,130,40,122,30,116],1.4,1.1,{la:.5});
v('z-nosowo-czolowa','L',1,[26,112,22,104,20,96],.9,.8,{e:'taper'});
v('z-sitowe','L',.4,[60,134,58,122,56,112],.6,.5,{e:'taper'});
v('z-lzowa','L',.7,[42,120,40,110,44,102],.6,.5,{e:'taper'});
v('z-oczna--gg-miesniowe','L',.55,[54,128,50,136,46,142],.5,.45,{e:'taper'});
v('z-oczna-dolna','L',.97,[86,154,70,155,52,152,36,146],1.1,.9,{e:'taper',la:.5});
v('z-srodkowa-siatkowki','L',.9,[90,150,78,146,66,144],.6,.5,{e:'taper'});
v('z-splot-otworu-owalnego','L',.3,[112,158,114,168,116,180],.9,.8,{e:'cut',b1:.5});
v('z-splot-t-szyjnej','L',.05,[122,162,128,174,134,186],.9,.8,{e:'cut',b1:.5});
v('z-splot-podstawny','L',.75,[132,170,142,182,150,196,154,208],1.2,1,{e:'cut',b1:.5,la:.5});
v('z-blednika','L',.35,[150,186,156,178,162,170],.8,.6,{e:'taper'});
v('z-kanalika-slimaka','L',.97,[170,198,162,194,156,192],.7,.6,{e:'taper'});
v('z-splot-kanalu-podjezykowego','L',.88,[176,204,186,214,192,222],.9,.8,{e:'cut',b1:.5});

/* ----- M: żyła wrotna – schemat korzeni, pnia i zespoleń z żż. głównymi (widok od przodu, wątroba uniesiona) ----- */
org('M','liver',[0,30,30,8,80,0,140,4,186,18,196,40,176,62,150,74,120,82,90,84,60,80,30,70,8,56],{D:18,a:.85,z:-9,grooves:[[[120,30,124,50,122,74],3,2]]});
org('M','organ',[86,72,100,68,106,80,100,96,90,100,82,90],{D:5,fill:'VEN2',z:-8});
ot('M','gut',[206,-4,205,20,202,38],5,5.5,{e0:'open',e1:'open',z:-8});
org('M','gut',[196,34,214,22,240,22,262,38,268,64,262,96,246,122,220,136,190,136,166,128,148,118,142,108,156,104,176,96,192,78,198,56],{D:16,a:.85,z:-8.5});
org('M','spleen',[272,62,290,74,296,100,290,126,278,134,272,116,276,92],{D:8,z:-8.4});
org('M','fat',[110,150,140,146,180,142,220,136,256,124,270,128,262,140,226,150,186,158,146,162,116,164],{D:6,a:.85,z:-8.2});
ot('M','gut',[140,112,124,112,108,118,100,134,102,156,112,170,130,174],6,6,{e0:'cut',b0:.5,e1:'open',z:-8.3});
ot('M','gut',[52,300,46,270,40,240,40,206,46,180,56,170],8,7,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-8.6});
ot('M','gut',[284,150,286,190,284,230,270,262,244,282,212,292,188,304,176,322],7,6,{e0:'cut',b0:.5,e1:'open',z:-8.6});
ot('M','gut',[176,322,174,334],7,7,{e0:'open',e1:'round',z:-8.5});
org('M','hole',[134,240,142,236,148,242,142,250,134,248],{D:3,z:-7});
ot('M','ven',[118,334,118,250,117,170,116,90,116,40,118,10],6,7,{e0:'cut',b0:.5,e1:'open',z:-9.2});
v('z-wrotna','M',null,[120,78,128,98,138,122,148,146],3.8,3.6,{e0:'round',lab:1,la:.4,z:-6});
v('z-wrotna--g-prawa','M',0,[110,72,92,62,66,52,44,46],2.4,1.6,{e:'taper',z:-7,la:.6});
v('z-wrotna--g-lewa','M',0,[126,70,144,58,164,50,178,44],2.2,1.5,{e:'taper',z:-7,la:.6});
v('z-przypepkowe','M',.4,[150,56,154,84,156,120,154,160,150,200,144,232,141,240],1,.8,{z:-4,e:'taper',la:.7});
v('z-nabrzuszne-gorne','M',null,[166,176,160,206,150,238],1,.9,{e0:'cut',b0:.5,z:-4,e:'round',lab:1,la:.4});
v('z-nabrzuszna-powierzchowna','M',null,[150,300,146,274,143,252],1,.8,{e0:'cut',b0:.5,z:-4,e:'taper',lab:1,la:.4});
v('z-pecherzykowa','M',.06,[116,84,104,88,96,92],.8,.6,{z:-6,e:'taper'});
v('z-zoladkowa-prawa','M',.28,[128,104,140,110,156,110,172,104,182,96],1,.8,{z:-6,e:'taper',la:.6});
v('z-przedodzwiernikowa','M',.32,[130,106,136,114,140,124],.7,.6,{z:-5.8,e:'taper'});
v('z-zoladkowa-lewa','M',.86,[146,140,160,120,176,100,188,80,196,60,200,44],1.4,1,{z:-6,la:.55});
v('z-przelykowe','M',null,[210,-6,208,12,204,32],1,.8,{e0:'cut',b0:.5,e:'round',z:-6,lab:1,la:.3});
v('z-tdg-tylna','M',.7,[138,130,126,136,114,144],.8,.6,{z:-6.5,e:'taper'});
v('z-sledzionowa','M',1,[156,147,184,145,212,140,240,130,266,112,276,98],3.2,2.6,{z:-6,la:.45});
v('z-zoladkowe-krotkie','M',.94,[262,100,258,82,252,62],.8,.6,{z:-6,e:'taper'});
v('z-zoladkowo-sieciowa-lewa','M',.9,[264,124,256,138,240,146,220,150],1,.8,{z:-6,e:'taper'});
v('z-sl--trzustkowe','M',.55,[226,140,228,152],.7,.6,{z:-6,e:'taper'});
v('z-krezkowa-dolna','M',.25,[180,150,190,180,204,212,216,240,214,262,200,280,186,296],2,1.7,{z:-6,la:.4});
v('z-okreznicza-lewa','M',.3,[200,198,232,192,262,180,282,172],1.2,.9,{z:-6,e:'taper'});
v('z-esicze','M',.6,[214,248,236,262,250,270],1,.8,{z:-6,e:'taper'});
v('z-esicze','M',.76,[208,266,226,280,238,286],1,.8,{z:-6,e:'taper',nolab:1});
v('z-odbytnicza-gorna','M','c',[180,306,176,318,174,330],1.4,1.2,{z:-6,e:'taper'});
v('z-odbytnicze-srodkowe','M',null,[150,318,160,324,170,330],1,.9,{e0:'cut',b0:.5,z:-6,e:'taper',lab:1,la:.3});
v('z-odbytnicze-dolne','M',null,[198,336,190,334,180,334],1,.9,{e0:'cut',b0:.5,z:-6,e:'taper',lab:1,la:.3});
v('z-krezkowa-gorna','M',1,[146,154,142,180,132,210,116,238,96,262,76,280],3,2.2,{z:-6,la:.5});
v('z-zoladkowo-sieciowa-prawa','M',.04,[150,152,166,138,186,134,206,132],1.2,.9,{z:-5.8,e:'taper'});
v('z-tdg-przednia','M',.2,[164,140,156,156,146,166],.7,.6,{z:-5.8,e:'taper'});
v('z-trzustkowo-dwunastnicza-dolna','M',.16,[142,166,128,174,118,178],.9,.7,{z:-6,e:'taper'});
v('z-km-g--trzustkowe','M',.08,[148,160,160,164],.6,.5,{z:-6,e:'taper'});
v('z-okreznicza-srodkowa','M',.1,[144,166,120,160,96,160,72,166],1.2,.9,{z:-6,e:'taper'});
v('z-okreznicza-prawa','M',.4,[134,208,104,200,74,196,54,196],1.2,.9,{z:-6,e:'taper'});
v('z-kretniczo-okreznicza','M',.82,[90,268,76,268,62,264,52,256],1.4,1.1,{z:-6,la:.4});
v('z-wyrostka-robaczkowego','M',1,[48,258,48,276,44,294],.8,.6,{z:-6,e:'taper'});
[[.35,1],[.5,0],[.66,0]].forEach(function(q,i){var a=along([146,154,142,180,132,210,116,238,96,262,76,280],q[0]);
  v('z-jelita-czczego-i-kretego','M',q[0],[r1(a[0]+14),r1(a[1]+6),r1(a[0]+36),r1(a[1]+16),r1(a[0]+56),r1(a[1]+30)],1.1,.8,{z:-6,e:'taper',nolab:!q[1],lab:q[1]})});
v('z-glowna-dolna','M',null,[118,8,117,40,116,90,117,170,118,250,118,334],7.2,7,{e0:'cut',b0:.5,e:'cut',b1:.5,z:-8.9,lab:1,la:.85});
v('z-watrobowe','M',.02,[110,22,96,30,80,34],2.4,1.6,{z:-8.8,e:'taper'});
v('z-watrobowe','M',.03,[126,20,140,26,154,30],2.2,1.5,{z:-8.8,e:'taper',nolab:1});

/* ----- N: sploty żylne kręgowe – przekrój poziomy przez kręg piersiowy (widok od dołu (jak w TK); przód u góry, strona prawa po lewej) ----- */
org('N','bone',[44,22,56,10,74,8,92,12,102,26,102,44,94,56,80,60,60,60,46,56,38,44,38,30],{D:9,a:.75,z:-9});
org('N','bone',[50,62,62,66,78,66,90,62,100,72,120,74,132,78,128,86,108,86,96,90,88,100,78,118,66,118,58,100,50,90,38,86,18,86,12,78,24,74,40,72],{D:6,a:.7,z:-9});
org('N','hole',[58,70,70,68,82,70,86,80,82,90,70,94,58,90,54,80],{D:4,z:-8.8});
org('N','organ',[64,76,70,74,76,76,78,82,74,86,66,86,62,82],{D:3,fill:'BRN',z:-8.5});
org('N','muscle',[96,92,118,90,140,96,140,118,116,124,90,122],{D:5,a:.55,z:-8.9});org('N','muscle',[44,92,22,90,0,96,0,118,24,124,50,122],{D:5,a:.55,z:-8.9});
v('z-nieparzysta','N',null,[32,24,30,30,32,36],3.6,3.6,{e0:'cut',b0:-.8,e:'cut',b1:-.8,lab:1,nosh:1});
v('z-miedzyzebrowe-tylne','N',.5,[26,32,14,46,4,58],1.6,1.4,{e:'cut',b1:.5,la:.6});
v('z-miedzyzebrowe-tylne--gg-grzbietowe','N',.5,[18,44,22,62,24,84,30,104],1.2,.9,{e:'taper',la:.5});
v('z-gg-rdzeniowe','N',.45,[26,74,38,76],1,.9,{la:.5});
v('z-miedzykregowe','N','c',[46,76,54,78],1,.9,{la:.5});
v('z-sploty-kregowe-wewnetrzne','N',1,[58,72,62,66,70,64,78,66,82,72,88,78,90,86,84,96,70,98,56,96,50,86,54,78],1,1,{e:'round',la:.2});
v('z-trzonow-kregow','N','.3',[64,60,66,50,70,40],.9,.7,{e:'taper'});
v('z-trzonow-kregow','N','.38',[76,60,74,50,70,40],.9,.7,{e:'taper',nolab:1});
v('z-rdzeniowe','N','.72',[64,90,66,84,68,80],.6,.5,{e:'taper'});
v('z-sploty-kregowe-zewnetrzne','N','.5@0',[46,80,40,66,40,40,48,16,70,4,92,8,104,22,106,44,98,62],.9,.8,{e:'taper',la:.7});
v('z-sploty-kregowe-zewnetrzne','N','.7@0',[50,84,58,104,64,124],.8,.7,{e:'taper',nolab:1});

/* ----- P: żyły tylnej strony lewej kończyny dolnej (widok od tyłu: strona boczna po prawej) ----- */
(function(){var Lx=function(P){var o=[];for(var i=0;i<P.length;i+=2)o.push(r1(105+P[i]),r1(P[i+1]*.34+8));return o};
  org('P','skin',[30,0,180,0,182,40,178,100,172,160,170,200,166,250,158,290,150,322,60,322,52,290,46,250,40,200,36,160,30,100,28,40],{D:20,a:.55,z:-9});
  org('P','muscle',[62,170,80,160,98,166,104,200,100,240,92,262,74,262,62,240,56,206],{D:8,a:.6,z:-8.8});
  org('P','muscle',[108,166,124,160,144,170,150,206,142,244,132,262,112,262,104,236,106,200],{D:8,a:.6,z:-8.8});
  org('P','bone',[96,128,116,128,120,140,114,152,96,152,90,140],{D:6,a:.45,z:-9});
  v('z-podkolanowa','P',null,[100,40,101,80,104,120,108,150,106,170],4.8,4.2,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.3});
  v('z-odstrzalkowa','P',.62,[112,134,116,150,110,180,106,220,108,260,116,290,128,310,138,320],2.2,1.6,{z:1,la:.5});
  v('z-udowo-podkolanowa','P',.03,[110,126,108,100,104,70,100,40,94,10,90,0],1.3,1,{z:1,e:'cut',b1:.5,la:.5});
  v('z-siec-pietowa','P',.97,[132,316,120,320,108,322],.9,.7,{z:1,e:'taper'});
  v('z-lydkowe','P',.82,[106,154,90,172,80,196],1.4,1,{e:'taper',z:.5});
  v('z-lydkowe','P',.86,[108,156,124,176,134,200],1.4,1,{e:'taper',z:.5,nolab:1});
  v('z-kolana','P',.6,[102,112,86,116,74,124],1,.7,{e:'taper',z:.5});
  v('z-kolana','P',.64,[103,114,120,118,132,126],1,.7,{e:'taper',z:.5,nolab:1});
  v('z-przeszywajace-uda','P',null,[98,30,88,34,80,42],1.2,1,{e0:'cut',b0:.5,e:'taper',lab:1,la:.5});
  v('z-przeszywajace-uda','P',null,[98,62,86,66,78,74],1.2,1,{e0:'cut',b0:.5,e:'taper',nolab:1});
})();

/* ----- A: żyły głowy i szyi (głowa od strony lewej, twarz w lewo); żyła szyjna wewnętrzna ku tyłowi od tętnic szyjnych ----- */
v('z-szyjna-wewnetrzna','A',null,[142,272,141,250,142,228,146,208,152,188,158,170,164,154],5.6,5,{e0:'cut',b0:.5,e:'open',lab:1,la:.4,z:-1.2});
v('z-twarzowa','A',.24,[134,220,124,214,112,213,104,211,99,200,94,184,86,170,77,159,68,147,61,135,56,122],2.2,1.5,{z:-.4,la:.62});
v('z-katowa','A','c',[50,110,48,100],1.3,1.2,{z:-.4,la:.5});
v('z-nadbloczkowa','A',1,[47,92,44,76,44,60],.8,.6,{e:'taper'});
v('z-nadoczodolowa','A',1,[50,94,60,86,72,80],.8,.6,{e:'taper'});
v('z-powiekowe','A',.98,[52,108,58,106],.6,.5,{e:'taper'});
v('z-nosowe-zewnetrzne','A',.88,[57,124,50,124],.6,.5,{e:'taper'});
v('z-wargowe','A',.68,[74,162,62,166,52,168],.8,.6,{e:'taper'});
v('z-gleboka-twarzy','A',.6,[93,175,98,170,112,160,124,148],1.2,1,{z:-.5,e:'taper'});
v('z-twarzowa--gg-przyusznicze','A',.5,[99,195,106,188],.6,.5,{e:'taper'});
v('z-podbrodkowa','A',.32,[98,212,84,218,70,218,60,214],.9,.7,{e:'taper'});
v('z-podniebienna-zewnetrzna','A',.42,[90,196,94,184,96,174],.6,.5,{e:'taper',z:-.6});
v('z-zazuchwowa','A',.04,[132,218,140,206,152,196,160,180,164,160,166,140,170,124],2,1.7,{z:.3,la:.55});
v('z-skroniowe-powierzchowne','A',1,[171,118,171,100,169,86,166,72],1.3,1,{z:.3,e:'taper',la:.5});
v('z-skroniowa-srodkowa','A',.9,[169,96,160,98,150,100],.8,.6,{z:.3,e:'taper'});
v('z-poprzeczna-twarzy','A',.82,[167,134,150,138,130,140,108,142],.8,.6,{z:.3,e:'taper'});
v('z-stawowe-zuchwy','A',.86,[166,130,172,130],.5,.5,{z:.3,e:'taper'});
v('z-rylcowo-sutkowa','A',.7,[164,150,172,150],.6,.5,{z:.3,e:'taper'});
v('z-przeduszne','A',.9,[167,124,174,122],.55,.5,{z:.3,e:'taper'});
v('z-przyusznicze','A',.55,[164,168,170,170],.6,.5,{z:.3,e:'taper'});
v('z-szczekowe','A',.78,[164,140,156,136,146,134],1.2,1.1,{z:-.7,e:'cut',b1:.6});
v('z-jezykowa','A',.33,[134,226,124,222,112,216,102,210,90,206,80,206,70,207],1.5,1.2,{z:-.6,e:'open',la:.6});
v('z-gleboka-jezyka','A',1,[68,204,64,196,62,186,62,176],.8,.6,{z:-6.9,e:'taper',gh:[.25,1]});
v('z-grzbietowe-jezyka','A',.55,[96,212,98,202],.6,.5,{e:'taper'});
v('z-towarzyszaca-n-podjezykowemu','A',.2,[130,230,118,228,104,226,90,226,76,222],1,.8,{e:'open',la:.6});
v('z-podjezykowa','A',1,[66,208,60,208,52,206],.7,.6,{e:'taper'});
v('z-tarczowe-gorne','A',.42,[140,240,130,244,120,248,112,256,106,266],1.4,1.1,{e:'taper',la:.5});
v('z-krtaniowa-gorna','A',.4,[120,248,110,244,102,242],.7,.6,{e:'taper'});
v('z-mostkowo-obojczykowo-sutkowe','A',.25,[132,242,136,252,138,262],.6,.5,{e:'taper'});
v('z-tarczowa-srodkowa','A',.12,[140,262,126,264,114,268],1.1,.9,{e:'cut',b1:.5});
v('z-gardlowe','A',.55,[147,206,138,200,130,196],1.1,.9,{e:'taper',z:-2});
v('z-kanalu-skrzydlowego','A',1,[128,194,124,186,122,178],.5,.45,{e:'taper',z:-2});
v('z-gardlowe--oponowe','A',.9,[132,196,138,186,140,176],.5,.45,{e:'taper',z:-2});
v('z-splot-kanalu-podjezykowego','A',.97,[162,158,156,152,150,150],.7,.6,{z:-2,e:'cut',b1:.5});
v('z-kanalika-slimaka','A',.99,[164,154,170,150],.5,.45,{z:-2,e:'taper'});
v('z-zatoka-skalista-dolna','A',.93,[160,162,152,160,146,156],1.2,1.1,{z:-2,e:'cut',b1:.5});
/* ż. szyjna zewnętrzna i jej dopływy */
v('z-szyjna-zewnetrzna','A',null,[196,272,190,250,184,228,178,210,174,196],2.4,2,{e0:'cut',b0:.5,e:'round',lab:1,la:.35,z:1});
v('z-uszna-tylna','A',1,[178,194,184,176,192,162,198,150,204,138,208,124],1.2,.9,{z:1,la:.55});
v('z-potyliczna','A',.92,[180,200,194,190,208,180,222,168,234,150,244,128,250,104,252,90],1.4,1,{z:.8,la:.6});
v('z-nadlopatkowa','A',.03,[198,266,210,264,222,262],1.2,1,{z:.8,e:'cut',b1:.5});
v('z-poprzeczne-szyi','A',.12,[194,262,206,254,218,250],1,.8,{z:.8,e:'cut',b1:.5});
v('z-szyjna-przednia','A',.02,[194,270,170,262,140,256,116,246,96,232,82,220,72,214],1.6,1.2,{z:2,e:'taper',la:.55});
/* tylne korzenie i wypustowe od strony ż. potylicznej */
v('z-wypustowa-sutkowa','A',null,[204,154,198,156],.7,.6,{e0:'cut',b0:-.6,e:'round',z:.5});

/* ----- B: splot skrzydłowy i żż. szczękowe (dół podskroniowy) ----- */
v('z-zazuchwowa','B',null,[106,114,107,90,108,60,108,30,108,-6],2,1.8,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.6,z:.4});
v('z-szczekowe','B',.52,[100,68,92,72,84,72,76,70],1.4,1.2,{z:-6.2,la:.5});
v('z-splot-skrzydlowy','B','c',[68,68,62,64,56,68,50,64,44,66,38,62,32,64],1.5,1.2,{z:-6.2,e:'round',la:.5});
v('z-splot-skrzydlowy','B',null,[66,60,60,56,54,58,48,54,42,56,36,52],1.1,.9,{e0:'round',e:'round',z:-6.1,nolab:1});
v('z-oponowe-srodkowe','B',.06,[84,58,81,50,80,42,79,34,78,26],.7,.6,{e:'taper',z:-6.3});
v('z-oponowe-srodkowe','B',.08,[78,58,76,50,75,42,74,34,74,26],.7,.6,{e:'taper',z:-6.3,nolab:1});
v('z-skroniowe-glebokie','B',.3,[60,62,58,44,57,32,55,20],.7,.55,{e:'taper',z:-5.9});
v('z-skroniowe-glebokie','B',.5,[48,62,45,48,43,36,41,26],.7,.55,{e:'taper',z:-5.9,nolab:1});
v('z-zwaczowe','B',.12,[70,70,71,76],.7,.65,{e:'cut',b1:-.7,z:-6});
v('z-zebodolowe-gorne','B',.85,[36,66,34,72,32,80],.6,.5,{e:'taper',z:-5.8});
v('z-zebodolowa-dolna','B',.24,[83,72,80,84,78,96,76,108,67,117,54,121,42,122,30,121],.8,.65,{z:-6.3,e:'taper',gh:[.42,1]});
v('z-klinowo-podniebienna','B',1,[28,64,22,66,16,66],.8,.7,{e:'cut',b1:.5,z:-6.1});

/* ----- C: podstawa mózgu – ż. środkowa powierzchowna i wielka mózgu nie należą do tej tablicy (brak) ----- */
/* ----- D: oczodół lewy od góry – żż. oczne do zatoki jamistej ----- */
v('z-zatoka-jamista','D',null,[94,102,82,100,70,96,60,94,52,92],4.6,4.2,{e0:'cut',b0:.5,e:'round',z:-7.5,lab:1,la:.6});
v('z-zatoki-miedzyjamiste','D',.95,[50,98,40,100,30,100],1.1,1,{z:-7.4,e:'cut',b1:.5});
v('z-oczna-gorna','D',.88,[58,90,64,78,60,66,52,56,42,48,32,40,26,30,22,18,22,8],1.2,.9,{z:-6,la:.4});
v('z-nosowo-czolowa','D',1,[22,2,24,-4],.8,.8,{e:'cut',b1:.5,z:-6});
v('z-sitowe','D',.58,[36,44,26,46,20,48],.5,.45,{e:'cut',b1:.6,z:-6});
v('z-sitowe','D',.76,[26,32,18,34,12,33],.5,.45,{e:'cut',b1:.6,z:-6,nolab:1});
v('z-lzowa','D',.22,[62,72,66,58,70,44,72,32],.6,.5,{e:'taper',z:-6});
v('z-oczna--gg-miesniowe','D',.4,[56,62,60,58,64,56],.45,.4,{e:'taper',z:-6});
v('z-oczna-dolna','D',.96,[56,96,64,86,72,72,78,56,80,40],1,.8,{z:-7.2,e:'taper',la:.6,gh:[.1,1]});
v('z-srodkowa-siatkowki','D',.94,[50,90,46,78,47,64,48,50,48,42],.45,.4,{z:-6.4,e:'taper'});
v('z-splot-t-szyjnej','D',.08,[96,101,98,102,99.5,103.5],.7,.6,{z:-7.6,e:'cut',b1:.5});

/* ----- E: tylna ściana klatki – żż. nieparzyste i międzyżebrowe tylne (żyła najwyżej w bruździe żebra) ----- */
v('z-nieparzysta','E',null,[100,72,110,76,116,86,118,100,117,120,116,200,116,288],3.6,2.8,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.35,z:-1.4});
v('z-nieparzysta-krotka','E',.46,[117,170,128,174,138,180,142,196,142,240,142,288],2.6,2.2,{z:-2.2,e:'cut',b1:.5,la:.6,gh:[.02,1]});
v('z-nieparzysta-krotka-dodatkowa','E',.2,[141,168,141,140,141,110,141,92,141,76],2,1.6,{z:-2.2,e:'taper',la:.6,gh:[.02,1]});
v('z-miedzyzebrowa-gorna-prawa','E',.08,[110,70,108,56,107,42,106,28],1.3,1,{z:-1.4,e:'taper',la:.5});
v('z-miedzyzebrowa-gorna-lewa','E',null,[150,-4,146,10,144,26,144,48,146,60],1.3,1,{e0:'cut',b0:.5,z:-2.2,e:'taper',lab:1,la:.4});
v('z-przelykowe','E',.27,[118,128,126,132],.8,.7,{z:-1.3,e:'taper'});
v('z-przelykowe','E',.52,[118,186,126,188],.8,.7,{z:-1.3,e:'taper',nolab:1});
v('z-oskrzelowe','E',.1,[112,92,106,98,102,104],.7,.6,{z:-1.3,e:'taper'});
v('z-osierdziowe','E',.37,[118,150,124,152],.7,.6,{z:-1.3,e:'taper'});
v('z-srodpiersiowe','E',.15,[117,96,124,98],.6,.5,{z:-1.3,e:'taper'});
v('z-nk--przelykowe','E',.3,[142,212,134,214],.7,.6,{z:-2.1,e:'taper'});
v('z-nk--srodpiersiowe','E',.45,[142,226,136,230],.6,.5,{z:-2.1,e:'taper'});
(function(){var first=1;for(var i=2;i<11;i++){var y=8+i*23+9,yv=y+1.5;
  if(i>=3){v('z-miedzyzebrowe-tylne','E',Math.max(.03,Math.min(.98,(yv-63)/225)),[116,yv,96,yv-4,70,yv+2,44,yv+16,20,yv+36,2,yv+61],1.35,1,{z:-1.6,e:'taper',la:.5,lab:first,nolab:!first});first=0}
  var L=[144,yv-4,164,yv-7,190,yv-1,216,yv+13,240,yv+33,258,yv+58];
  if(i>=7&&i<11)v('z-miedzyzebrowe-tylne-lewe','E',Math.min(.98,(yv-170)/120),L,1.35,1,{z:-2.4,e:'taper',la:.55,lab:i===8,nolab:i!==8});
  else if(i>=3&&i<7)v('z-miedzyzebrowe-tylne-lewe','E',null,L,1.35,1,{e0:'round',z:-2.4,e:'taper',nolab:1})}
  v('z-podzebrowa','E',.95,[116,276,98,280,72,286,46,294],1.4,1.1,{z:-5.4,e:'taper'});
  v('z-podzebrowa-lewa','E',.98,[143,278,164,280,190,286,216,294],1.4,1.1,{z:-5.4,e:'taper'})})();
v('z-miedzyzebrowe-tylne--gg-grzbietowe','E','.06@2',[112,130,108,134],.8,.8,{z:-1.7,e:'cut',b1:-.7,nosh:1});

/* ----- F: pień trzewny – ż. wrotna w więzadle wątrobowo-dwunastniczym (za tętnicą), ż. śledzionowa za trzustką ----- */
v('z-wrotna','F',null,[66,42,70,58,76,76,86,96,96,114,104,126],3.4,3.4,{e0:'round',e:'round',lab:1,la:.3,z:-5,gh:[.82,1]});
v('z-sledzionowa','F',1,[112,124,140,118,170,112,200,104,224,96,234,92],2.6,2.2,{z:-8.6,la:.6,gh:[.03,.96]});
v('z-zoladkowe-krotkie','F',.97,[232,86,226,70,218,56],.7,.55,{z:-4.1,e:'taper'});
v('z-zoladkowo-sieciowa-lewa','F',.99,[238,96,240,112,234,130,218,148,198,158,180,164],1.1,.8,{z:-4.1,e:'taper'});
v('z-sl--trzustkowe','F',.4,[170,112,172,102],.6,.5,{z:-8.6,e:'taper',gh:[0,1]});
v('z-zoladkowa-lewa','F',.8,off([100,112,112,98,124,84,134,68,142,54,150,47,156,51,154,62,148,74,140,88,130,100,118,110],-3),1.3,.9,{z:-4.2,e:'taper',la:.35});
v('z-zoladkowa-prawa','F',.3,[78,80,86,92,94,104,102,112,110,116],.9,.7,{z:-4.2,e:'taper'});
v('z-pecherzykowa','F',.12,[66,50,58,54,52,60],.7,.55,{z:-4.6,e:'taper'});
v('z-tdg-tylna','F',.9,[100,120,92,130,86,142,84,156],.8,.6,{z:-5,e:'taper',gh:[0,1]});
v('z-zoladkowo-sieciowa-prawa','F',null,[94,144,106,154,126,164,152,168,178,166],1.1,.8,{e0:'round',z:-4.1,e:'taper',lab:1});
v('z-przedodzwiernikowa','F',.9,[98,124,96,134,96,146],.6,.5,{z:-4,e:'taper'});

/* ----- G: ż. krezkowa górna po prawej stronie tętnicy, dopływy przy tętnicach ----- */
(function(){var SMV=[121,50,118,64,110,82,100,102,88,124,76,146,64,168,54,188];
  v('z-krezkowa-gorna','G',null,SMV,3.6,3.2,{e0:'cut',b0:.5,e:'round',z:-5.5,lab:1,la:.4});
  v('z-okreznicza-srodkowa','G',.04,[118,58,110,40,98,36,84,36,64,38,48,44],1.2,.9,{z:-4.2,e:'taper'});
  v('z-trzustkowo-dwunastnicza-dolna','G',.02,[118,54,108,56,96,62,86,66],.9,.7,{z:-5,e:'taper'});
  v('z-okreznicza-prawa','G',.28,[110,92,90,93,64,95,40,98],1.3,1,{z:-5,e:'taper',la:.5});
  v('z-kretniczo-okreznicza','G',.86,[60,178,50,190,42,202,36,214],1.4,1.1,{z:-5,e:'taper',la:.4});
  v('z-wyrostka-robaczkowego','G',.7,[40,206,34,222,28,240,22,258],.7,.5,{z:-5,e:'taper'});
  v('z-km-g--trzustkowe','G',.1,[114,72,104,70],.6,.5,{z:-5,e:'taper'});
  v('z-zoladkowo-sieciowa-prawa','G',.01,[122,52,128,40,132,28,134,16],1,.9,{z:-4.6,e:'cut',b1:.5});
  /* żż. jelita czczego i krętego: wzdłuż pni tętniczych (te same punkty co pnie tętnic, przesunięte w stronę dystalną) */
  var SMA=[132.4,24.6,134,34,133,46,128,62,120,80,110,100,98,122,86,144,74,166,64,186];
  var BR=[168,62,196,50,232,52,262,66,282,92,292,124,290,160,278,192,256,218,226,236,190,246,154,250,120,246,92,236,70,222,54,212];
  for(var k=0;k<9;k+=2){var t=.2+k*.09,s=along(SMA,t),u=.035+k*(.93/8),b=along(BR,u),dx=b[0]-s[0],dy=b[1]-s[1],L=Math.hypot(dx,dy),q=.36,
    sx=s[0]-dy/L*4.5,sy=s[1]+dx/L*4.5;
    var a2=along(SMV,Math.min(1,.05+k*.11));
    v('z-jelita-czczego-i-kretego','G',Math.min(1,.05+k*.11),[r1((a2[0]+sx)/2),r1((a2[1]+sy)/2),r1(sx+dx*q*.5),r1(sy+dy*q*.5),r1(sx+dx*q),r1(sy+dy*q)],1.1,.8,{z:-1.2,e:'taper',nolab:k!==2,lab:k===2,la:.6})}})();

/* ----- K: tylna ściana brzucha – ż. główna dolna (po prawej aorty), ż. krezkowa dolna po lewej tętnicy ----- */
v('z-glowna-dolna','K',null,[30,-4,31,60,32,110,33,142],6.8,6.6,{e0:'cut',b0:.5,e:'round',z:-7.6,lab:1,la:.3});
v('z-biodrowa-wspolna','K',1,[44,152,62,166,80,186,94,210,104,240],5.6,5.2,{z:-8.4,e:'cut',b1:.5,la:.6});
v('z-biodrowa-wspolna-prawa','K',1,[28,154,24,190,20,240],5.6,5.2,{z:-8.4,e:'cut',b1:.5});
v('z-krezkowa-dolna','K',null,[106,-4,104,30,100,60,97,84,97,108,100,130,101,150],2.2,2,{e0:'cut',b0:.5,z:-4.8,lab:1,la:.3});
v('z-odbytnicza-gorna','K','c',[98,170,92,190,82,210,70,228,62,244,58,256],1.6,1.3,{z:-4.8,la:.4});
v('z-okreznicza-lewa','K',.26,[118,56,146,54,170,52,178,38,180,16,181,-4],1.2,1,{z:-4.8,e:'cut',b1:.5,la:.5});
v('z-esicze','K',.82,[112,140,130,152,148,164,162,176],1,.8,{z:-4.8,e:'taper',la:.5});
v('z-esicze','K',.95,[104,156,116,168,126,182],.9,.7,{z:-4.8,e:'taper',nolab:1});
v('z-jadrowa-lewa','K',null,[152,-4,150,40,146,90,140,140,130,180],1.1,1,{e0:'cut',b0:.5,z:-7.7,e:'taper',lab:1,la:.4});

/* ----- H: miednica (strona przyśrodkowa) – żż. biodrowe ku tyłowi/przyśrodkowo, sploty żylne ----- */
v('z-biodrowa-wspolna','H',null,[188,-6,180,10,170,24],6.2,6,{e0:'cut',b0:.5,e:'round',lab:1,la:.4,z:-.6});
v('z-biodrowa-zewnetrzna','H','c',[156,40,134,51,112,62,90,72,68,84,48,92,30,98,12,101],4.8,4.6,{e:'cut',b1:.5,lab:1,la:.65,z:1.5});
v('z-biodrowa-wewnetrzna','H',1,[168,32,165,46,162,60,159,74],4.2,4,{z:-.4,la:.4});
v('z-biodrowo-ledzwiowa','H',.05,[176,22,186,16,196,13],1.2,1,{e:'taper',z:-.5});
v('z-krzyzowe-boczne','H',.15,[170,40,176,50,180,62,182,76],.9,.7,{e:'taper',z:-.5});
v('z-posladkowe-gorne','H',.5,[166,52,170,53,174,54],1.9,1.8,{e:'cut',b1:.6,z:-.5});
v('z-posladkowe-dolne','H',.95,[162,74,166,86,167,102],1.6,1.5,{e:'cut',b1:.6,z:-.5});
v('z-zaslonowe','H',.62,[160,64,142,70,122,78,102,88,84,98,66,106],1.1,.9,{e:'cut',b1:.6,z:-.2,la:.5});
v('z-sromowa-wewnetrzna','H',1,[158,80,154,94,146,106,138,118,128,126,116,134,102,144,88,152,74,158,62,162],1.3,1,{z:.8,la:.6});
v('z-odbytnicze-dolne','H',.45,[128,132,130,146,128,158],.7,.55,{e:'taper',z:.8});
v('z-glebokie-pracia','H',.97,[58,164,50,166,42,166],.6,.5,{e:'taper',z:1.1});
v('z-opuszki-pracia','H',.8,[86,156,82,162],.6,.5,{e:'taper',z:1.1});
v('z-mosznowe-tylne','H',.7,[98,152,96,162,92,170],.6,.5,{e:'taper',z:1.1});
v('z-grzbietowa-pracia','H',.95,[64,158,56,150,44,146,30,146,16,150],.9,.7,{e:'taper',z:1.2,la:.6});
v('z-odbytnicze-srodkowe','H',.55,[161,64,152,74,146,84],.9,.8,{z:.6});
v('z-splot-odbytniczy','H','c',[140,94,134,104,138,114,130,124,134,134,126,142,128,152,120,158],1,.8,{z:.6,e:'taper',la:.5});
v('z-pecherzowe','H',.78,[159,70,140,84,122,96,104,108,90,116],1.2,1,{z:.7,la:.4});
v('z-splot-pecherzowy','H','c',[84,120,78,128,72,134,64,138,56,138,48,136,42,132],1.1,.9,{z:.7,e:'taper',la:.5});
v('z-splot-sterczowy','H',.92,[86,124,74,142,66,154,56,158,46,156,40,150],1,.8,{z:.75,e:'taper',la:.6});

/* ----- I: dłoń (strona dłoniowa) – podwójne łuki żylne przy łukach tętniczych ----- */
v('z-promieniowe','I',null,[102,-4,104,24,108,38,116,50,122,58,118,70,110,71],1.1,1,{e0:'cut',b0:.5,lab:1,la:.12});
v('z-promieniowe','I',null,[110,-4,112,22,116,34,124,42,130,54,126,64],1.1,1,{e0:'cut',b0:.5,nolab:1});
v('z-luk-dloniowy-gleboki','I','c',[100,69,86,68,72,68,60,67],.85,.75,{e:'open',la:.5,z:-2});
v('z-luk-dloniowy-gleboki','I','1@1',[114,62,100,59,86,58,72,58,60,57],.85,.75,{e:'open',z:-2,nolab:1});
v('z-dloniowe-srodrecza','I',.22,[92,73,92,90,92,106],.5,.4,{e:'taper',z:-2});
v('z-dloniowe-srodrecza','I',.5,[78,73,78,90,78,106],.5,.4,{e:'taper',z:-2,nolab:1});
v('z-dloniowe-srodrecza','I',.8,[58,72,58,88,57,104],.5,.4,{e:'taper',z:-2,nolab:1});
v('z-przeszywajace-reki','I',.15,[97,73,98,75],.45,.45,{e:'cut',b1:.6,z:-2});
v('z-lokciowe','I',null,[52,-4,53,22,54,36,56,48],1.1,1,{e0:'cut',b0:.5,lab:1,la:.3});
v('z-lokciowe','I',null,[61,-4,62,22,63,34,65,44],1.1,1,{e0:'cut',b0:.5,nolab:1});
v('z-luk-dloniowy-powierzchowny','I','c',[56,58,58,70,64,79,76,84,90,86,102,84,110,80],1,.85,{e:'open',la:.6,z:1.2});
v('z-luk-dloniowy-powierzchowny','I','1@1',[66,52,66,66,70,74,80,78,90,79,100,77,108,73],1,.85,{e:'open',z:1.2,nolab:1});
[[.2,[59,90,58,106,57,124]],[.48,[78,92,78,108,78,124]],[.74,[98,92,99,108,99,124]]].forEach(function(q,i){
  v('z-dloniowe-palcow','I',q[0],q[1],.6,.5,{e:'taper',z:1.2,nolab:i>0})});

/* ----- J: stopa – grzbiet (po lewej): sieć i łuk żylny grzbietowy, żż. brzeżne; podeszwa (po prawej): podwójne żż. podeszwowe ----- */
v('z-odpiszczelowa','J',null,[46,-8,42,2],2.4,2.4,{e0:'cut',b0:.5,e:'open',lab:1,la:.5,z:1});
v('z-brzezna-przysrodkowa','J','c',[36,16,30,36,27,60,26,84,28,104],1.6,1.4,{z:1,la:.5});
v('z-luk-grzbietowy-stopy','J',1,[34,110,50,114,70,116,90,113,104,106],1.4,1.2,{z:1,la:.6});
[[.18,40,1],[.42,58,0],[.65,74,0],[.86,90,0]].forEach(function(q){v('z-grzbietowe-srodstopia','J',q[0],[q[1],120,q[1]+1,134,q[1]+1,146],.9,.7,{z:1,e:'open',nolab:!q[2],lab:q[2]})});
v('z-grzbietowe-palcow-stopy','J',1,[42,150,44,162,45,172],.6,.5,{z:1,e:'taper'});
v('z-grzbietowe-palcow-stopy','J','1@1',[59,150,60,160,61,168],.6,.5,{z:1,e:'taper',nolab:1});
v('z-miedzyglowowe-stopy','J','.85@2',[76,142,82,144],.5,.45,{z:1,e:'taper'});
v('z-odstrzalkowa','J',null,[104,-8,106,4],2,2,{e0:'cut',b0:.5,e:'open',lab:1,la:.5,z:1});
v('z-brzezna-boczna','J',1,[108,12,110,36,110,62,109,84,106,100],1.4,1.2,{z:1,la:.5});
lpairJ('z-grzbietowe-stopy',[60,-6,58,20,54,44,50,66,46,86,44,96],3);
lpairJ('z-piszczelowe-tylne',[242,-6,236,10,230,22],3.4,1);
function lpairJ(id,P,d,big){v(id,'J',null,off(P,d),big?1.6:1,big?1.5:.9,{e0:'cut',b0:.5,e:'round',lab:1,la:.4,z:-.3});v(id,'J',null,off(P,-d),big?1.6:1,big?1.5:.9,{e0:'cut',b0:.5,e:'round',nolab:1,z:-.3})}
v('z-podeszwowe-przysrodkowe','J',1,off([230,24,232,40,234,64,236,90,238,112],2.6),.9,.7,{z:-.3,e:'taper',la:.6});
v('z-podeszwowe-przysrodkowe','J','1@1',off([226,24,232,40,234,64,236,90,238,112],-2.6),.9,.7,{z:-.3,e:'taper',nolab:1});
v('z-podeszwowe-boczne','J',1,off([226,22,222,30,208,44,194,58,184,72,176,86],2.4),1.1,1,{z:-.3,la:.5});
v('z-podeszwowe-boczne','J','1@1',off([224,24,222,30,208,44,194,58,184,72,176,86],-2.4),1.1,1,{z:-.3,nolab:1});
v('z-luk-podeszwowy','J','c',[176,96,190,100,206,100,220,98,229,94],.9,.8,{z:-.3,e:'open',la:.5});
v('z-luk-podeszwowy','J','1@1',[182,88,194,90,206,90,216,88,224,86],.9,.8,{z:-.3,e:'open',nolab:1});
[[.06,181],[.36,197],[.64,213]].forEach(function(q,i){v('z-podeszwowe-srodstopia','J',q[0],[q[1],102,q[1],114,q[1],126],.5,.4,{e:'taper',z:-.3,nolab:i>0})});
v('z-przeszywajace-stopy','J','.5',[203,101,204,105],.45,.45,{e:'cut',b1:.6,z:-.3});
})(v);
MTL.sys('a');
