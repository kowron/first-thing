/* ===== Mapa tętnic – rysunek (ręcznie ułożone współrzędne). Dołączany do tools/app_mapa_tetnic.js skryptem work_mapa/max/asm.sh.
   Jednostka: ~1 mm. Postać od przodu, lewa strona ciała po prawej stronie rysunku (+x), y w dół, szczyt głowy y=0.
   Naczynia parzyste kończyn – po lewej stronie ciała; parzyste pnia (nerkowe, biodrowe wspólne…) – po obu stronach (kopie bez podpisu).
   Kończyny opisane w układzie kończyny: [w, s] – w: odsunięcie od osi (+ bocznie), s: odległość wzdłuż osi od stawu (bark / biodro).
   Tablice szczegółów (ramki A…) mają własny układ w mm i skalę s. ===== */
var MTL=(function(){
var F={},V={},O=[],R={};
/* MIRF: ramki rysowane w lustrzanym odbiciu (x -> W-x) – współrzędne w pliku pozostają jak w autorskim układzie ramki
   (D: oczodół LEWY od góry – linia pośrodkowa po prawej; H: LEWA połowa miednicy od strony przyśrodkowej – przód po prawej) */
var MIRF={D:100,H:200};
function mfx(f,P){var W=MIRF[f];if(!W||!P)return P;var o=P.slice();for(var i=0;i<o.length;i+=2)o[i]=W-o[i];return o}
function mfo(f,o){if(!MIRF[f]||!o||!o.grooves)return o;var q={};for(var k in o)q[k]=o[k];q.grooves=o.grooves.map(function(G){return [mfx(f,G[0]),G[1],G[2]]});return q}
function v(id,f,org,P,r0,r1,o){(V[id]=V[id]||[]).push([f,org,mfx(f,P),r0,r1,o||{}])}
function org(f,kind,P,o){O.push([f,kind,mfx(f,P),mfo(f,o||{})])}
function ot(f,kind,P,r0,r1,o){O.push([f,'T:'+kind,mfx(f,P),r0,r1,o||{}])}
function mir(P){var o=[];for(var i=0;i<P.length;i+=2)o.push(-P[i],P[i+1]);return o}
function sh(P,dx,dy){var o=[];for(var i=0;i<P.length;i+=2)o.push(P[i]+dx,P[i+1]+dy);return o}
/* układ kończyny: początek (x,y), kąt odwiedzenia (stopnie od pionu, + na zewnątrz), strona (+1 lewa) */
function limb(x,y,deg,side){var a=deg*Math.PI/180,u=[side*Math.sin(a),Math.cos(a)],w=[side*Math.cos(a),-Math.sin(a)];
  return function(P){var o=[];for(var i=0;i<P.length;i+=2){var q=P[i],s=P[i+1];o.push(x+u[0]*s+w[0]*q,y+u[1]*s+w[1]*q)}return o}}
var arm=limb(170,345,30,1),armR=limb(-170,345,8,-1),leg=limb(92,862,2.2,1),legR=limb(-92,862,1.2,-1);
function rev(P){var o=[];for(var i=P.length-2;i>=0;i-=2)o.push(P[i],P[i+1]);return o}

F.body={x:0,y:0,s:1,ord:1};

/* ---------- postać: zarys skóry (z ramieniem lewym odwiedzionym, prawym opuszczonym) ---------- */
var headL=[0,-3,30,1,54,14,69,36,76,66,77,100,75,118,82,116,86,128,85,146,79,160,72,166,66,186,58,202,50,214],
    neckL=[50,236,53,262,60,284,84,298,118,308,150,316,176,322],
    armLat=arm([44,10,50,48,46,100,41,170,38,240,36,300,37,330,40,368,38,420,32,480,26,540,25,566,38,592,50,626,47,654,38,674,36,702,32,740,20,764,0,772]),
    armMed=arm([-21,768,-34,745,-40,700,-42,646,-35,596,-26,565,-27,530,-31,470,-37,410,-38,360,-38,320,-40,260,-42,190,-44,130,-46,100]),
    trunkL=[150,430,140,476,134,540,126,612,121,660,132,720,154,780,172,830],
    legLat=leg([82,30,84,90,77,180,68,280,58,380,52,440,53,490,56,560,52,640,42,720,35,790,40,815,48,846,54,878,48,900]),
    legFoot=leg([30,912,0,918,-28,910,-44,892,-42,860,-38,828]),
    legMed=leg([-38,800,-36,760,-44,680,-50,580,-50,500,-54,440,-58,380,-66,280,-76,180,-84,110,-86,66]);
var legRall=legR([82,30,84,90,77,180,68,280,58,380,52,440,53,490,56,560,52,640,42,720,35,790,40,815,48,846,54,878,48,900,30,912,0,918,-28,910,-44,892,-42,860,-38,828,-38,800,-36,760,-44,680,-50,580,-50,500,-54,440,-58,380,-66,280,-76,180,-84,110,-86,66]),
    armRall=armR([44,10,50,48,46,100,41,170,38,240,36,300,37,330,40,368,38,420,32,480,26,540,25,566,38,592,50,626,47,654,38,674,36,702,32,740,20,764,0,772,-21,768,-34,745,-40,700,-42,646,-35,596,-26,565,-27,530,-31,470,-37,410,-38,360,-38,320,-40,260,-42,190,-44,130,-46,100]);
var skin=[].concat(headL,neckL,armLat,armMed,trunkL,legLat,legFoot,legMed,rev(legRall),[-172,830,-154,780,-132,720,-121,660,-126,612,-134,540,-140,476,-146,432],rev(armRall),rev(mir(neckL)),rev(mir(headL)).slice(0,-2));
org('body','skin',skin,{z:-60,D:70,st:3});

/* ---------- pomocnicze: rysunek otoczenia (blady, bez cienia, rzadkie kreskowanie) i kształty ---------- */
function mg(){var o={},i,k;for(i=0;i<arguments.length;i++)for(k in arguments[i]||{})o[k]=arguments[i][k];return o}
var CXH=[{ang:-34,sp:3.4,ampK:.35,lo:.42,lo2:.34,wmax:.7,op:.5}];
function cx(f,kind,P,o){org(f,kind,P,mg({a:.42,sh:0,z:-30,hatch:CXH,sw:[.35,.7],cop:.7,gl:.3},o))}
function cxt(f,kind,P,r0,r1,o){ot(f,kind,P,r0,r1,mg({a:.4,sh:0,z:-30,e0:'round',e1:'round'},o))}
function R1(v){return Math.round(v*10)/10}
function ell(x,y,rx,ry,rot,n){n=n||12;var o=[],c=Math.cos((rot||0)*Math.PI/180),s=Math.sin((rot||0)*Math.PI/180),i,a,u,w;for(i=0;i<n;i++){a=2*Math.PI*i/n;u=Math.cos(a)*rx;w=Math.sin(a)*ry;o.push(R1(x+u*c-w*s),R1(y+u*s+w*c))}return o}
/* połówka konturu od góry linii pośrodkowej (x=0) po stronie +x do dołu linii pośrodkowej -> pełny kontur symetryczny */
function sym(H){var m=mir(H),o=H.slice(),i;for(i=m.length-4;i>=2;i-=2)o.push(m[i],m[i+1]);return o}
function tr(P,dx,dy,k,rot){var o=[],c=Math.cos((rot||0)*Math.PI/180),s=Math.sin((rot||0)*Math.PI/180),i;k=k||1;for(i=0;i<P.length;i+=2)o.push(R1(dx+k*(P[i]*c-P[i+1]*s)),R1(dy+k*(P[i]*s+P[i+1]*c)));return o}
/* kręg od przodu: trzon (±bw, wysokość h) z wyrostkami poprzecznymi do ±tw */
function vert(y,h,bw,tw,tq){tq=tq||.45;return [-bw,y,bw,y,bw+2,y+h*.22,tw-2,y+h*(tq-.18),tw+1,y+h*tq,tw-3,y+h*(tq+.22),bw+2,y+h*.78,bw,y+h,-bw,y+h,-bw-2,y+h*.78,-tw+3,y+h*(tq+.22),-tw-1,y+h*tq,-tw+2,y+h*(tq-.18),-bw-2,y+h*.22]}

/* ---------- czaszka od przodu ---------- */
var cranH=[0,3,22,5,42,12,58,25,68,44,73,66,74,88,71,104,67,114,69,122,72,130,70,139,62,142,54,145,48,152,42,161,32,166,20,168,8,169,0,169];
org('body','bone',sym(cranH),{z:-50,D:36,a:.6,gl:.5,grooves:[[[50,22,63,44,69,70,67,96],5,4],[[-50,22,-63,44,-69,70,-67,96],5,4],[[-46,86,-26,84,-8,92,8,92,26,84,46,86],5,3.5],
  [[44,148,50,140,60,138,68,136],3,2],[[-44,148,-50,140,-60,138,-68,136],3,2]]});
var orbH=[13,100,20,94,33,92,45,94,52,100,53,112,50,124,42,131,28,132,17,128,12,117];
org('body','hole',orbH,{z:-49,D:9,a:.72});org('body','hole',mir(orbH),{z:-49,D:9,a:.72});
org('body','hole',[2,93,6,95,6,100,2,98],{z:-48.9,D:1.5,a:.5,kmin:1.2});
org('body','hole',sym([0,127,6,129,10,137,13,147,12,155,7,161,0,163]),{z:-49,D:5,a:.72});
org('body','bone',sym([0,102,4,103,7,116,8,127,4,130,0,129]),{z:-48.8,D:3,a:.6});
[1,-1].forEach(function(s){org('body','bone',tr([40,134,52,130,64,128,70,134,64,142,52,146,42,144],0,0,1).map(function(v,i){return i%2?v:v*s}),{z:-49.4,D:6,a:.5});
  org('body','hole',[s*24,139,s*27,138,s*28,141,s*25,142],{z:-48.8,D:1,a:.5,kmin:1.2});
  org('body','bone',[s*56,140,s*64,145,s*62,160,s*56,165,s*52,152],{z:-51,D:4,a:.55})});
/* zęby (zwarte) i żuchwa */
(function(){var g=[[[-31,180,0,181,31,180],1.2,.8]];[5,11,17,23,28].forEach(function(x){[1,-1].forEach(function(s){g.push([[s*x,168,s*x,180],1,.6],[[s*x*.97,181,s*x*.95,191],1,.6])})});
  org('body','bone',sym([0,168,12,167.5,24,166,30,167,31,175,30,183,26,189,16,192,0,193]),{z:-48.5,D:4,a:.6,gl:.55,grooves:g})})();
org('body','bone',sym([0,231,14,230,28,225,40,217,48,209,52,200,54,188,55,170,56,154,59,146,54,143,50,149,46,147,44,139,41,146,41,164,39,180,33,189,24,193,12,194,0,194]),
  {z:-49.2,D:9,a:.6,gl:.45,grooves:[[[22,214,34,206,44,192,46,178],2.5,2],[[-22,214,-34,206,-44,192,-46,178],2.5,2],[[-10,224,0,228,10,224],2,2]]});
[1,-1].forEach(function(s){org('body','hole',[s*20,206,s*23,205,s*24,208,s*21,209],{z:-49,D:1,a:.5,kmin:1.2})});
/* krtań, kość gnykowa, tarczyca */
org('body','bone',sym([0,224,10,229,22,223,25,227,13,236,0,237]),{z:-7.5,D:3,a:.55});
org('body','bone',sym([0,237,6,241,18,238,21,249,14,261,0,266]),{z:-7.4,D:5,a:.5,gl:.4,grooves:[[[0,238,0,262],2,1.4]]});
org('body','bone',sym([0,267,12,266,14,273,0,276]),{z:-7.4,D:3,a:.5});

/* ---------- kręgosłup: szyjny (C1–C7), piersiowy (T1–T12), lędźwiowy (L1–L5), kość krzyżowa ---------- */
var TV=[];(function(){var i,y;
  org('body','bone',[-38,163,-28,158,-14,161,0,159,14,161,28,158,38,163,36,169,24,171,0,168,-24,171,-36,169],{z:-52,D:4,a:.5});
  org('body','bone',[-6,160,-4,152,4,152,6,160,12,171,28,174,30,180,14,184,12,196,-12,196,-14,184,-30,180,-28,174,-12,171],{z:-52,D:5,a:.5});
  for(i=0;i<5;i++){y=197+i*17;org('body','bone',vert(y,15,11.5,28+i*1.2,.4),{z:-48,D:5,a:.5})}
  org('body','bone',vert(282,16,12.5,35,.4),{z:-48,D:5,a:.48});org('body','bone',vert(300,16,13,33,.4),{z:-48,D:5,a:.46});
  TV.push(290,308);y=317;for(i=0;i<10;i++){var h=22+i*12/9;org('body','bone',vert(y,h,13+i*.45,30-i*.75,.35),{z:-48,D:6,a:.4});TV.push(y+h*.4);y+=h+.8}
  for(i=0;i<5;i++){y=608+i*34;org('body','bone',vert(y,27,17.5+i,[33,37,42,40,38][i],.45),{z:-48,D:7,a:.5})}})();
org('body','bone',[-48,782,-30,778,0,780,30,778,48,782,44,800,36,826,26,852,16,874,8,884,0,886,-8,884,-16,874,-26,852,-36,826,-44,800],{z:-45,D:12,a:.5,gl:.4,
  grooves:[[[-30,792,0,796,30,792],2,1.6]]});
[798,820,840,858].forEach(function(y,i){var x=15-i*1.6;org('body','hole',ell(x,y,3.4-i*.4,2.6-i*.3,0,8),{z:-44.5,D:1.5,a:.6});org('body','hole',ell(-x,y,3.4-i*.4,2.6-i*.3,0,8),{z:-44.5,D:1.5,a:.6})});
ot('body','bone',[0,888,0,902],4,2,{z:-45,a:.5,e0:'round',e1:'round'});

/* ---------- żebra: tylne odcinki (za płucami, bladziej), przednie łuki i chrząstki żebrowe; mostek, obojczyki, łopatki ---------- */
/* [x, y] punktu najbardziej bocznego, połączenia żebrowo-chrzęstnego, dalej chrząstka do mostka (lub do chrząstki wyżej) */
var RIB=[[58,300,40,322,[28,328,16,331]],[86,326,50,352,[30,358,15,361]],[104,356,58,384,[36,390,15,393]],[116,388,64,418,[40,424,15,430]],[122,418,72,452,[42,458,15,464]],
  [126,447,80,488,[46,494,15,496]],[127,476,88,522,[56,530,30,526,14,516]],[126,505,98,552,[78,552,62,538]],[124,532,106,576,[94,574,82,562]],[120,556,112,596,[104,594,96,584]],[112,580,110,606,null],[94,600,92,614,null]];
function ribY(n,x){var r=RIB[n],P=[r[0],r[1],r[2],r[3]].concat(r[4]||[]),i;for(i=0;i+3<P.length;i+=2){var a=P[i],b=P[i+2];if((x<=a&&x>=b)||(x>=a&&x<=b))return P[i+1]+(P[i+3]-P[i+1])*(x-a)/((b-a)||1)}return null}
RIB.forEach(function(r,n){var c=TV[n],d=r[1]-c;[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  ot('body','bone',X([14,c,30,c-3,54,c+d*.12,r[0]*.78,c+d*.5,r[0]-2,c+d*.86,r[0],r[1]]),3.2,3,{z:-49,a:.24,e0:'round',e1:'open',sh:0});
  ot('body','bone',X([r[0],r[1],(r[0]+r[2])/2+3,(r[1]+r[3])/2-2,r[2],r[3]]),3.1,2.9,{z:-44,a:.42,e0:'open',e1:r[4]?'open':'round',sh:0});
  if(r[4])ot('body','ure',X([r[2],r[3]].concat(r[4])),2.7,2.6,{z:-44,a:.42,e0:'open',e1:'round',sh:0})})});
org('body','bone',[-8,318,-20,316,-25,324,-20,340,-14,356,-16,362,-15,400,-14,450,-13,498,-10,514,-6,520,-5,538,0,548,5,538,6,520,10,514,13,498,14,450,15,400,16,362,14,356,20,340,25,324,20,316,8,318,0,322],
  {z:-43,D:5,a:.45,gl:.5,grooves:[[[-15,360,15,360],1.6,1.2],[[-8,519,8,519],1.4,1]]});
[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  cx('body','bone',X([74,300,110,306,128,314,142,320,156,334,159,352,148,374,138,410,130,446,122,468,108,462,96,430,84,390,76,350,72,320]),{z:-55,D:10,a:.3});
  org('body','bone',X([150,302,170,296,186,302,182,312,164,312]),{z:-31,D:4,a:.55});
  org('body','bone',X([124,328,136,318,146,320,142,330,130,336]),{z:-31,D:3,a:.5});
  ot('body','bone',X([18,317,44,323,74,321,104,313,134,307,158,305,174,305]),6.2,5.4,{z:-30,a:.62,e0:'round',e1:'round'})});

/* ---------- miednica: kości miedniczne (talerz, kolec, panewka, gałęzie łonowe i kulszowe, otwór zasłoniony), spojenie ---------- */
var hipL=[46,778,62,752,86,736,112,730,134,736,146,750,148,768,140,786,132,794,128,808,124,820,118,834,116,850,112,868,104,884,94,902,88,926,80,942,66,946,56,936,40,926,20,920,8,914,5,900,7,888,18,881,38,874,58,864,64,850,62,830,54,808,46,792];
var obtL=[38,894,54,886,70,892,76,906,68,922,50,924,38,912];
[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  org('body','bone',X(hipL),{z:-44,D:16,a:.46,gl:.55,grooves:[[X([52,796,60,824,64,848,52,866,32,876,12,882]),5,3],[X([70,756,98,746,126,752]),4,4]]});
  org('body','hole',X(obtL),{z:-43,D:5,a:.6})});

/* ---------- kończyna górna (lewa odwiedziona, prawa opuszczona): kość ramienna, promieniowa, łokciowa, ręka ---------- */
var humP=[-20,-14,-6,-24,10,-24,24,-14,30,0,28,16,18,40,14,80,13,160,13,240,16,290,28,316,30,326,22,338,8,340,-6,338,-20,340,-32,330,-36,318,-26,308,-14,290,-12,240,-13,160,-14,80,-16,40,-24,20,-26,0];
function armBones(A,a0){
  org('body','bone',A(humP),{z:-40,D:12,a:a0});
  ot('body','bone',A([12,346,14,420,18,500,25,556]),5.5,8.5,{z:-40,a:a0,e0:'round',e1:'round'});
  ot('body','bone',A([-10,328,-12,400,-16,480,-20,552]),8,5,{z:-40,a:a0,e0:'round',e1:'round'});
  org('body','bone',A([-24,568,-4,564,14,564,28,568,32,582,26,598,8,602,-10,602,-24,598,-28,584]),{z:-40,D:6,a:a0,gl:.4,grooves:[[A([-22,584,0,582,28,582]),1.5,1]]});
  ot('body','bone',A([24,598,36,626]),3.6,3,{z:-40,a:a0,e0:'round',e1:'round',sh:0});ot('body','bone',A([38,630,44,650]),3,2.6,{z:-40,a:a0,e0:'round',e1:'round',sh:0});ot('body','bone',A([44,653,42,666]),2.6,2,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
  [[18,602,18,662,14,748],[5,604,6,666,3,768],[-9,602,-9,660,-10,758],[-23,600,-24,652,-26,736]].forEach(function(q){
    ot('body','bone',A([q[0],q[1],q[2],q[3]]),3.4,3,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
    var L=q[5]-q[3],x0=q[2],x1=q[4];[[.0,.44],[.48,.76],[.8,1]].forEach(function(f){ot('body','bone',A([x0+(x1-x0)*f[0],q[3]+4+L*f[0],x0+(x1-x0)*f[1],q[3]+L*f[1]]),2.9-f[0],2.4-f[0],{z:-40,a:a0,e0:'round',e1:'round',sh:0})})})}
armBones(arm,.45);armBones(armR,.4);
org('body','bone',ell(170,345,24,24,0,12),{z:-40.5,D:10,a:.45});org('body','bone',ell(-170,345,24,24,0,12),{z:-40.5,D:10,a:.4});

/* ---------- kończyna dolna: kość udowa, rzepka, piszczel, strzałka, stopa (od przodu, skrócona) ---------- */
var femP=[-20,-12,-8,-23,8,-22,20,-12,34,-6,46,-12,58,-4,60,14,54,34,48,60,44,120,36,200,28,300,26,380,34,405,36,425,30,440,14,442,4,436,-10,442,-28,440,-36,426,-36,404,-28,388,-18,330,-10,240,-2,150,6,90,4,62,-6,56,-2,46,4,36,-6,18,-18,12,-24,0];
var tibP=[-38,452,-20,446,0,450,20,446,38,452,40,466,30,480,22,500,18,540,14,620,10,720,12,780,16,800,14,818,-4,820,-24,818,-30,830,-34,812,-24,790,-14,720,-14,620,-16,540,-28,490,-40,470];
function legBones(L,a0){
  org('body','bone',L(femP),{z:-40,D:14,a:a0});
  org('body','bone',L([-16,414,6,408,22,424,22,448,6,462,-12,458,-22,440]),{z:-38,D:7,a:a0+.1});
  org('body','bone',L(tibP),{z:-40,D:12,a:a0,gl:.4,grooves:[[L([4,492,2,520]),2,2]]});
  ot('body','bone',L([34,474,36,560,34,700,32,800]),6,4.5,{z:-41,a:a0,e0:'round',e1:'round'});org('body','bone',L([28,800,38,798,42,818,36,834,28,826]),{z:-41,D:4,a:a0});
  org('body','bone',L([-26,826,-6,822,16,824,28,834,26,852,10,860,-10,860,-26,850,-30,838]),{z:-40,D:6,a:a0,gl:.4,grooves:[[L([-24,844,0,842,24,846]),1.5,1]]});
  [[-6,856,-22,898,5],[8,858,6,904,3.6],[18,858,16,902,3.4],[27,856,30,898,3.2],[35,852,44,890,3.2]].forEach(function(q,i){
    ot('body','bone',L([q[0],q[1],q[2],q[3]]),q[4]*.85,q[4]*.7,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
    ot('body','bone',L([q[2]-(i?0:2),q[3]+4,q[2]-(i?1:3),q[3]+(i?12:15)]),q[4]*.72,q[4]*.55,{z:-40,a:a0,e0:'round',e1:'round',sh:0})})}
legBones(leg,.45);legBones(legR,.4);
org('body','bone',ell(92,862,22,22,0,12),{z:-40.5,D:9,a:.45});org('body','bone',ell(-92,862,22,22,0,12),{z:-40.5,D:9,a:.4});

/* ---------- szyja i klatka: tchawica, oskrzela, przełyk (za tchawicą), płuca (zarys), przepona z odnogami ---------- */
ot('body','bone',[0,272,0,330,0,364],8.5,8.5,{z:-8,a:.75,e0:'round',e1:'open'});ot('body','bone',[0,364,24,384,44,404],6,5.5,{z:-8,a:.75,e0:'open'});ot('body','bone',[0,364,-22,380,-40,394],6.5,6,{z:-8,a:.75,e0:'open'});
org('body','kidney',[10,262,24,248,32,256,34,278,30,296,20,302,12,292,10,286,0,290,-10,286,-12,292,-20,302,-30,296,-34,278,-32,256,-24,248,-10,262,0,278],{z:-4,D:8,a:.85});
cxt('body','gut',[-3,262,0,330,3,400,8,470,14,515,24,546],5.5,6,{z:-36,a:.22});
var lungR=[-16,300,-28,284,-44,281,-60,292,-82,318,-102,352,-116,398,-123,450,-125,490,-125,516,-121,534,-104,512,-80,490,-56,480,-38,484,-32,462,-28,424,-18,394,-12,352,-12,318];
var lungL=[16,300,28,284,44,281,60,292,82,318,102,352,116,398,123,450,125,490,125,516,121,538,104,524,98,514,90,500,84,480,70,452,36,428,22,404,14,376,12,340];
org('body','lung',lungR,{z:-46,a:.5});org('body','lung',lungL,{z:-46,a:.5});
org('body','ph',ell(-42,404,14,22,-10,10),{z:-45});org('body','ph',ell(44,408,13,22,10,10),{z:-45});
org('body','muscle',[-132,604,-126,548,-102,494,-66,470,-34,480,0,496,30,490,66,484,104,506,126,546,134,606,124,612,114,558,90,518,66,498,30,502,0,508,-34,492,-66,482,-96,506,-116,552,-122,610],{z:-14,D:7,a:.6});
ot('body','mus',[-4,510,-6,560,-8,600,-10,630,-12,670,-14,700],5.2,3,{z:-15,a:.6,e0:'round',e1:'taper'});ot('body','mus',[20,508,23,560,25,600,26,625,26,656],4.6,2.8,{z:-15,a:.6,e0:'round',e1:'taper'});
ot('body','mus',[-6,590,8,584,22,590],2,2,{z:-1.5,a:.55,e0:'round',e1:'round',sh:0});
/* ---------- serce ---------- */
var heart=[-30,370,-44,376.6,-52,395.1,-53,417.5,-48,440,-38,458.4,-18,467,12,471,46,474.9,74,478.9,90,476.3,97,465.7,95,448.5,87,429.4,76,412.2,67,399.7,60,389.8,48,382.5,32,378.6,16,377.9,2,375.3,-14,371.3];
org('body','heart',heart,{z:2,D:40,grooves:[[[34,380.6,46,405.6,60,438.6,78,475.6],9,4.5],[[-22,376.6,-34,397.7,-37,429.4,-30,459.8],8,4.2]]});
org('body','heart',[58,388.5,68,392.4,72,400.4,66,404.3,56,397.7],{z:2.1,D:4,a:.9});

/* ---------- jama brzuszna: nerki, nadnercza, moczowody, mięśnie lędźwiowe (zaotrzewnowo) ---------- */
var psoas=[22,606,34,626,48,676,60,728,74,778,90,828,106,868,112,894,98,900,84,872,68,836,54,792,40,742,26,692,18,648];
org('body','muscle',psoas,{z:-28,D:10,a:.7});org('body','muscle',mir(psoas),{z:-28,D:10,a:.7});
var kid=[58,566,82,563,99,580,106,616,101,656,86,682,66,686,54,670,51,648,44,632,50,614,53,590];
org('body','kidney',kid,{z:-26,D:18});org('body','kidney',sh(mir(kid),0,14),{z:-26,D:18});
org('body','fat',[50,594,51,576,58,562,70,555,78,560,72,568,62,576,57,592],{z:-25,D:4});
org('body','fat',[-48,582,-50,566,-58,554,-68,552,-76,562,-72,574,-60,580,-54,590],{z:-25,D:5});
ot('body','ure',[48,642,46,680,42,722,44,768,50,800,42,846,26,878,14,892],2.3,2.1,{z:-10});ot('body','ure',[-48,656,-46,692,-42,730,-44,772,-50,804,-42,848,-26,880,-14,894],2.3,2.1,{z:-10});
org('body','organ',[-34,868,-14,860,14,860,34,868,38,888,26,906,0,912,-26,906,-38,888],{z:-16,D:14,a:.75});

/* ---------- trzewia otrzewnowe (blado, przed naczyniami zaotrzewnowymi): wątroba, pęcherzyk, żołądek, śledziona, trzustka, dwunastnica, okrężnica ---------- */
cx('body','liver',[-128,548,-114,500,-82,478,-44,482,-12,494,20,500,50,504,72,514,66,540,40,560,10,580,-28,596,-66,610,-102,622,-126,622,-134,600],{z:-18,a:.5,D:20,gl:.4,grooves:[[[-10,506,-14,540,-22,590],4,3]]});
cx('body','fat',[-74,604,-64,600,-58,612,-62,624,-72,626],{z:-18.5,a:.4,D:4,fill:'URE'});
cx('body','gut',[24,548,34,522,56,506,80,508,102,524,113,556,114,606,104,636,86,660,60,672,30,668,6,654,-12,640,-22,630,-16,619,2,626,22,630,34,616,38,590,34,566],{z:-19,a:.48,D:12});
cx('body','spleen',[104,542,120,548,130,566,130,592,120,606,108,598,100,578,100,558],{z:-24,a:.55,D:8});
cx('body','fat',[-34,642,-30,628,-14,623,6,622,30,615,60,603,86,593,102,591,104,600,90,608,62,620,34,631,14,640,0,645,-8,657,-18,666,-30,664,-36,654],{z:-22,a:.55,D:6});
cxt('body','gut',[-22,629,-40,625,-50,636,-52,656,-48,670,-34,676,-10,678,12,676,24,670,28,656],5.5,5,{z:-21,a:.5,e1:'open'});
cxt('body','gut',[-90,786,-100,760,-106,720,-108,684,-106,652,-98,630],17,15,{z:-20,a:.36,e1:'open'});
cxt('body','gut',[-98,630,-80,646,-50,670,-12,688,28,680,66,644,98,600],13,12,{z:-17,a:.32,e0:'open',e1:'open'});
cxt('body','gut',[98,600,112,618,116,680,114,740,106,772],12,11,{z:-20,a:.36,e0:'open',e1:'open'});
cxt('body','gut',[106,772,92,800,66,816,44,808,26,820,10,842,2,872],10,9,{z:-20,a:.36,e0:'open',e1:'open'});
cxt('body','gut',[-88,800,-80,816,-72,826],3,2.4,{z:-20,a:.3,e0:'open'});

/* ---------- serce i aorta ---------- */
v('aorta-wstepujaca','body',null,[-2,400,-8,386,-11,372,-10,362],13.5,13.5,{e0:'round',la:.7});
v('luk-aorty','body','c',[-5,354,5,346,16,350,24,362,26,380],13.2,12.4,{la:.35});
v('aorta-piersiowa','body','c',[24,402,20,452,16,502,12,552,9,596],12,10.5,{gh:[.06,.74],la:.9});
v('aorta-brzuszna','body','c',[8,630,7,668,7,708,7,728],10,8.6,{la:.45});
v('t-wiencowa-prawa','body',.16,[-20,388.5,-36,399,-45,417.5,-45,440,-38,458.4,-20,465.7],2.3,1.7,{z:3,e0:'round',fl:1});
v('g-miedzykomorowa-tylna','body',1,[-4,467.7,30,470.3,62,473],1.5,1.0,{back:1});
v('t-wiencowa-lewa','body',.4,[8,381.2,18,379.9],2.5,2.3,{z:3,e0:'round',fl:1,e:'open'});
v('g-miedzykomorowa-przednia','body',1,[28,381.9,38,400.4,50,426.8,62,450.5,76,469.7,84,474.9],2,1.0,{z:3});
v('g-okalajaca','body',1,[34,379.9,52,384.5,68,393.1,80,405.6,88,420.2,90,437.3],1.9,1.3,{z:3,gh:[.72,1]});

/* ---------- łuk aorty i szyja ---------- */
v('pien-ramienno-glowowy','body',.13,[-11,344,-17,330,-21,322],7,6.4,{e:'open'});
v('t-podobojczykowa-prawa','body',1,[-34,315,-56,306,-80,310,-100,322],5,4.6,{e:'cut',b1:.5});
v('t-szyjna-wspolna-prawa','body',1,[-24,304,-28,280,-31,258],4.4,4.3,{e:'cut',b1:-.55});
v('t-szyjna-wspolna','body',.42,[10,330,18,310,25,290,31,272],4.4,4.6,{la:.3});
v('t-szyjna-wewnetrzna','body',1,[37,262,40,248,40,232,39,214,37,204],3.7,3.4,{e:'cut',b1:-.6,la:.5});
v('t-szyjna-zewnetrzna','body',1,[33,258,37,242,43,226,48,210,51,196],3.3,2.7,{e:'open',la:.5});
v('t-podobojczykowa','body',.62,[22,344,30,322,42,310,62,307,82,315,98,330],5.2,4.7,{la:.62});
v('t-kregowa','body',.22,[30,308,26,292,24,270,24,250,24,230,25,210,28,190,32,177,26,167,14,162],2.3,2.0,{e:'cut',b1:.5,la:.35,z:-1});
v('t-kregowa--gg-miesniowe','body','.45',[34,240,42,236,48,232],.8,.6,{e:'taper'});
v('gg-rdzeniowe','body','.3',[20,262,16,262,13,261],.7,.6,{e:'cut',b1:.5});
v('t-piersiowa-wewnetrzna','body',.44,[50,326,42,350,34,382,30,420,29,460,30,500,32,532],1.9,1.4,{z:5,la:.45});
v('t-piersiowa-wewn--gg-srodpiersiowe','body',.16,[26,358,18,362,12,366],.6,.5,{z:5,e:'taper'});
v('gg-grasicze','body',.24,[22,376,14,380,8,380],.6,.5,{z:5,e:'taper'});
v('t-piersiowa-wewn--gg-oskrzelowe','body',.32,[22,398,14,404,8,410],.6,.5,{z:5,e:'taper'});
v('t-osierdziowo-przeponowa','body',.08,[54,352,60,380,74,410,88,440,98,466,102,488],.95,.7,{z:5});
v('gg-mostkowe','body',.52,[22,444,14,448,10,452],.6,.5,{z:5,e:'taper'});
v('t-piersiowa-wewn--gg-przeszywajace','body',.57,[36,436,40,438],1.0,1.0,{z:5,e:'cut',b1:-.85,nosh:1});
v('gg-miedzyzebrowe-przednie','body',.67,[40,465,70,459,100,440,122,425],.85,.55,{z:5,e:'taper'});
v('gg-miedzyzebrowe-przednie','body',.52,[38,432,68,423,98,405,118,395],.85,.55,{z:5,e:'taper'});
v('gg-miedzyzebrowe-przednie','body',.83,[42,501,72,496,100,477,124,456],.85,.55,{z:5,e:'taper'});
v('t-miesniowo-przeponowa','body',1,[48,548,78,566,108,588,128,610],1.1,.8,{z:5,e:'taper'});
v('t-nabrzuszna-gorna','body',1,[34,560,38,600,42,640,44,680,45,704],1.2,.9,{z:5,e:'taper',la:.5});
v('pien-tarczowo-szyjny','body',.48,[57,296,57,288],2.1,1.9,{e:'open'});
v('t-tarczowa-dolna','body',1,[52,280,44,274,36,280,28,290,22,296],1.4,1.1,{z:-1,e:'taper'});
v('t-krtaniowa-dolna','body',.86,[18,290,13,276,10,264],.6,.5,{z:-1,e:'taper'});
v('t-szyjna-wstepujaca','body',.18,[50,262,48,242,47,226],.75,.6,{e:'taper'});
v('t-nadlopatkowa','body',1,[66,292,95,298,122,308,138,318,146,332],1.3,1.0,{e:'cut',b1:.5,gh:[.72,1]});
v('t-poprzeczna-szyi','body',1,[66,285,92,281,118,287,136,298],1.3,1.1,{e:'open'});
v('t-poprzeczna-szyi--g-powierzchowna','body',1,[150,292,164,282,172,276],.8,.6,{e:'taper'});
v('t-poprzeczna-szyi--g-gleboka','body',1,[126,304,106,314,90,332,84,362],.8,.7,{back:1});
v('pien-zebrowo-szyjny','body',.66,[72,304,75,296],1.7,1.6,{e:'open',z:-1});
v('t-szyjna-gleboka','body',1,[78,284,76,262,72,240],.9,.7,{e:'taper',z:-1});
v('t-miedzyzebrowa-najwyzsza','body',1,[80,306,82,326,80,348],.9,.7,{e:'taper',z:-1});

/* ---------- jama brzuszna (zaotrzewnowo) ---------- */
v('t-przeponowa-dolna','body',.034,[16,597,30,582,46,562,60,536,72,514,92,518],1.1,.8,{e:'taper'});
v('t-przeponowa-dolna','body',.034,[-2,597,-18,582,-36,562,-52,536,-66,510,-92,514],1.1,.8,{e:'taper'});
v('t-nadnerczowa-gorna','body','.38',[54,572,60,580,63,586],.6,.5,{e:'taper'});
v('t-nadnerczowa-gorna','body','.36@1',[-48,572,-54,582,-58,592],.6,.5,{e:'taper'});
v('pien-trzewny','body',.076,[9,608,11,614],3.7,3.5,{e:'cut',b1:-.8,z:1,nosh:0});
[621,655,689,723].forEach(function(y,i){var t=Math.round((y-596)/132*1000)/1000;v('tt-ledzwiowe','body',t,[18,y+1,30,y+4,38,y+9],.95,.85,{e:'cut',b1:.6,z:-1});
  v('tt-ledzwiowe','body',t,[-4,y+1,-16,y+4,-24,y+9],.95,.85,{e:'cut',b1:.6,z:-1})});
v('t-nadnerczowa-srodkowa','body',.153,[18,612,32,604,46,596,54,590],.7,.6,{e:'taper'});
v('t-nadnerczowa-srodkowa','body',.153,[-4,612,-18,606,-32,600,-44,596],.7,.6,{e:'taper'});
v('t-krezkowa-gorna','body',.204,[10,630,14,644,16,654],3.3,3.1,{e:'cut',b1:-.7,z:1});
v('t-nerkowa','body',.314,[20,636,32,634,42,632,49,632],3.1,2.8,{e:'cut',b1:-.4});
v('t-nerkowa','body',.356,[-6,641,-22,644,-36,648,-46,650],3.1,2.8,{e:'cut',b1:-.4});
v('t-jadrowa-t-jajnikowa','body',.424,[15,654,24,672,34,702,42,742,52,792,66,840,80,866],.95,.8,{e:'taper',z:.5});
v('t-jadrowa-t-jajnikowa','body',.424,[0,656,-10,674,-24,704,-34,744,-46,794,-62,842,-76,868],.95,.8,{e:'taper',z:.5});
v('t-krezkowa-dolna','body',.636,[14,684,21,692,26,700],1.9,1.8,{e:'cut',b1:-.6,z:1});
v('t-krzyzowa-posrodkowa','body',1,[7,740,6,764,4,804,2,842,0,872],.95,.6,{z:-2,e:'taper'});
v('t-biodrowa-wspolna','body',1,[15,734,30,750,44,766,56,778],6,5.6,{la:.6});
v('t-biodrowa-wspolna','body',1,[-1,734,-15,750,-30,766,-42,778],6,5.6,{e:'cut',b1:-.4});
v('t-biodrowa-wewnetrzna','body',1,[60,792,58,810,54,826],3.9,3.5,{e:'cut',b1:.6});
v('t-biodrowa-zewnetrzna','body',1,[66,792,74,815,82,840,88,866],4.5,4.3,{la:.5});
v('t-nabrzuszna-dolna','body',.93,[80,868,70,856,60,826,54,788,50,750,47,722,45,706],1.3,1.0,{z:4,e:'taper',la:.45});
v('t-nabrzuszna-dolna--g-lonowa','body',.03,[72,868,58,860,38,870,20,877,10,884],.7,.55,{e:'taper',z:4});
v('t-dzwigacza-jadra','body',.05,[80,874,83,886,85,898],.7,.55,{e:'taper',z:4});
v('t-okalajaca-biodro-gleboka','body',.9,[96,860,118,846,140,820,156,792,162,770],1.05,.8,{e:'taper'});

/* ---------- kończyna dolna ---------- */
v('t-udowa','body','c',leg([-4,24,-4,70,-6,140,-12,220,-14,290,-12,320]),4.1,3.7,{la:.4});
v('t-nabrzuszna-powierzchowna','body',.04,[84,888,72,862,60,822,52,782],.75,.6,{z:3,e:'taper'});
v('t-okalajaca-biodro-powierzchowna','body',.05,[100,886,124,868,146,848,158,836],.75,.6,{z:3,e:'taper'});
v('tt-sromowe-zewnetrzne','body',.09,[78,898,58,906,40,914,30,918],.75,.6,{e:'taper'});
v('t-gleboka-uda','body',.13,leg([10,74,20,110,24,160,22,220,18,260]),2.9,2.0,{z:-.5,la:.6});
v('t-okalajaca-udo-boczna','body',.1,leg([34,78,52,84,66,96,72,116]),1.6,1.3,{e:'taper'});
v('t-okalajaca-udo-przysrodkowa','body',.06,leg([-6,78,-18,84,-24,92]),1.5,1.4,{e:'cut',b1:.6});
[.42,.62,.82].forEach(function(t,i){v('tt-przeszywajace','body',t,leg([30,150+i*40,38,154+i*40,42,160+i*40]),.95,.9,{e:'cut',b1:.6})});
v('t-zstepujaca-kolana','body',.92,leg([-24,300,-30,340,-34,380,-32,412]),.9,.7,{e:'taper'});
v('t-podkolanowa','body','c',leg([-10,350,-5,400,-1,450,-4,490]),3.4,3.2,{la:.3});
v('t-gorna-przysrodkowa-kolana','body',.32,leg([-12,398,-28,402,-38,414,-38,426]),.8,.65,{e:'taper'});
v('t-gorna-boczna-kolana','body',.32,leg([4,398,16,402,26,412,24,426]),.8,.65,{e:'taper'});
v('t-srodkowa-kolana','body',.5,leg([-2,422,2,426]),.8,.8,{e:'cut',b1:-.8,nosh:1});
v('t-dolna-przysrodkowa-kolana','body',.8,leg([-12,470,-28,476,-38,488,-38,500]),.8,.65,{e:'taper'});
v('t-dolna-boczna-kolana','body',.72,leg([6,464,20,460,34,464,40,474]),.8,.65,{e:'taper'});
v('tt-lydkowe','body',.6,leg([-12,446,-24,476,-28,516]),1.1,.9,{e:'taper'});
v('tt-lydkowe','body',.62,leg([6,448,12,480,14,520]),1.1,.9,{e:'taper'});
v('t-piszczelowa-tylna','body','c',leg([-8,530,-14,590,-20,670,-24,740,-26,790,-24,822,-18,840]),2.7,2.1,{la:.45});
v('t-piszczelowa-przednia','body',1,leg([6,505,16,522,18,560,16,630,12,710,8,790,6,812]),2.1,1.8,{la:.5});
v('t-wsteczna-piszczelowa-tylna','body',.03,leg([8,510,10,498]),.65,.6,{e:'cut',b1:.6});
v('t-wsteczna-piszczelowa-przednia','body',.1,leg([22,528,28,508,26,490]),.75,.6,{e:'taper'});
v('t-piszczelowa-przednia--gg-miesniowe','body',.45,leg([20,616,32,622,38,630]),.75,.6,{e:'taper'});
v('t-kostkowa-przednia-przysrodkowa','body',.94,leg([0,800,-14,806,-22,814]),.6,.5,{e:'taper'});
v('t-kostkowa-przednia-boczna','body',.9,leg([14,794,26,802,32,812]),.6,.5,{e:'taper'});
v('t-grzbietowa-stopy','body','c',leg([6,840,5,866,2,890]),1.7,1.5,{e:'cut',b1:-.4});
v('t-strzalkowa','body',.17,leg([-4,550,12,600,24,670,27,750,27,800]),1.8,1.3,{z:-1});
v('t-odzywcza-strzalki','body',.34,leg([27,630,32,634]),.55,.55,{e:'cut',b1:.6});
v('g-przeszywajaca','body',.82,leg([27,762,22,772,18,780]),.6,.6,{e:'cut',b1:-.6});
v('g-laczaca','body',.86,leg([24,782,0,788,-18,790]),.6,.6,{e:'open'});
v('g-kostki-bocznej','body',.95,leg([30,808,35,820,37,832]),.6,.5,{e:'taper'});
v('t-strzalkowa--gg-pietowe','body',1,leg([28,826,31,848,32,862]),.6,.5,{e:'taper'});
v('g-okalajaca-strzalke','body',.02,leg([4,500,20,496,34,490,42,484]),.7,.6,{e:'taper'});
v('t-odzywcza-piszczeli','body',.23,leg([-10,572,-4,576]),.6,.6,{e:'cut',b1:.6});
v('g-kostki-przysrodkowej','body',.9,leg([-30,812,-36,820,-38,832]),.6,.5,{e:'taper'});
v('t-piszczelowa-tylna--gg-pietowe','body',.98,leg([-24,846,-28,864,-30,878]),.6,.5,{e:'taper'});
v('t-piszczelowa-tylna--gg-miesniowe','body',.3,leg([-20,610,-32,616,-38,624]),.7,.6,{e:'taper'});

/* ---------- kończyna górna ---------- */
v('t-pachowa','body','c',[112,342,130,356].concat(arm([-22,46,-17,96])),4.2,3.4,{la:.5});
v('t-piersiowa-najwyzsza','body',.1,[118,360,110,374,102,388],.8,.6,{e:'taper'});
v('t-piersiowo-barkowa','body',.3,[136,350,140,342],1.7,1.6,{e:'open'});
v('g-barkowa','body',1,[152,334,168,326,182,322],.75,.6,{e:'taper'});
v('g-podobojczykowa','body',1,[132,334,120,326,112,322],.65,.55,{e:'taper'});
v('g-piersiowa','body',1,[132,356,114,376,100,398],.9,.7,{e:'taper'});
v('g-naramienna','body',1,[156,348,170,356,182,370],.8,.65,{e:'taper'});
v('t-piersiowa-boczna','body',.5,[156,392,150,420,146,452,144,482],1.15,.8,{e:'taper'});
v('t-podlopatkowa','body',.74,[182,420,178,438],2.3,2.1,{e:'open'});
v('t-okalajaca-lopatke','body',.55,[174,444,166,448,158,446],1.3,1.2,{e:'cut',b1:.6});
v('t-piersiowo-grzbietowa','body',1,[174,456,166,490,160,525,156,556],1.45,1.0,{e:'taper'});
v('t-okalajaca-ramie-przednia','body',.9,arm([-6,84,10,80,24,76,34,72]),.9,.7,{e:'taper',z:.5});
v('t-okalajaca-ramie-tylna','body',.86,arm([-12,90,2,97,18,94,32,86]),1.2,1.0,{back:1});
v('t-ramienna','body','c',arm([-16,120,-16,200,-12,280,-5,330,0,350]),2.7,2.3,{la:.45});
v('t-gleboka-ramienia','body',.08,arm([-6,138,6,164,18,200,26,240]),1.5,1.2,{gh:[.15,.7]});
v('t-poboczna-srodkowa','body',.78,arm([12,236,8,280,4,316]),.8,.7,{back:1});
v('t-poboczna-promieniowa','body',1,arm([30,272,32,300,28,326]),.9,.75,{e:'taper'});
v('t-poboczna-lokciowa-gorna','body',.42,arm([-26,218,-32,260,-34,300,-32,326]),.8,.65,{e:'taper'});
v('t-poboczna-lokciowa-dolna','body',.8,arm([-24,292,-30,306,-31,322]),.75,.6,{e:'taper'});
v('t-promieniowa','body',1,arm([6,364,13,404,18,462,22,520,24,556,25,575]),1.9,1.65,{la:.45,e:'cut',b1:.3});
v('t-wsteczna-promieniowa','body',.05,arm([16,356,26,342,30,326]),.9,.7,{e:'taper'});
v('t-lokciowa','body',1,arm([-6,364,-16,404,-22,462,-24,520,-24,556,-24,575]),2.0,1.65,{la:.45,e:'cut',b1:.3});
v('t-wsteczna-lokciowa','body',.04,arm([-16,356,-26,342,-30,328]),.9,.7,{e:'taper'});
v('t-miedzykostna-wspolna','body',.12,arm([-8,384,-2,392]),1.4,1.3,{e:'open'});
v('t-miedzykostna-przednia','body',1,arm([2,404,2,470,2,530,3,556]),.9,.7,{e:'taper'});
v('t-miedzykostna-tylna','body',1,arm([4,398,6,420,6,470,8,520]),.85,.7,{back:1});
v('t-miedzykostna-wsteczna','body',.1,arm([9,401,13,386,13,362,9,340,6,322]),.7,.55,{back:1,e:'taper'});


/* ================= TABLICE SZCZEGÓŁÓW =================
   plate(id, x, y, s, w, h, klucz, kółko): lewy górny róg treści (x,y) w świecie, skala s, treść w×h (mm); nad treścią pasek tytułu.
   kółko: [ramka, x, y, r] – odsyłacz na rycinie, z której się do tablicy przechodzi. Treść tablicy jest przycinana do ramki. */
function plate(id,x,y,s,w,h,key,ring,o){var hd=Math.round(34/s),f={x:x,y:y,s:s,w:w,h:h+hd,y0:-hd,plate:1,key:key,ring:ring,ord:2,kv:.7};for(var k in o||{})f[k]=o[k];F[id]=f}
/* punkt i kierunek w ułamku t długości łamanej P; odgałęzienie (side: +1 w lewo od kierunku, -1 w prawo) */
function along(P,t){var L=[0],i;for(i=2;i<P.length;i+=2)L.push(L[L.length-1]+Math.hypot(P[i]-P[i-2],P[i+1]-P[i-1]));var s=t*L[L.length-1];
  for(i=1;i<L.length-1;i++)if(L[i]>=s)break;var f=(s-L[i-1])/((L[i]-L[i-1])||1),x0=P[2*i-2],y0=P[2*i-1],x1=P[2*i],y1=P[2*i+1],d=Math.hypot(x1-x0,y1-y0)||1;
  return [x0+(x1-x0)*f,y0+(y1-y0)*f,(x1-x0)/d,(y1-y0)/d]}
function sprout(P,t,side,len,rot,curl,n){var a=along(P,t),nx=-a[3]*side,ny=a[2]*side,o=[],x=a[0],y=a[1],k;n=n||3;
  for(k=1;k<=n;k++){var g=(rot||0)+(curl||0)*(k-.5)/n,c=Math.cos(g),s=Math.sin(g);x+=(nx*c-ny*s)*len/n;y+=(nx*s+ny*c)*len/n;o.push(Math.round(x*10)/10,Math.round(y*10)/10)}return o}

plate('A',240,-56,1.6,272,262,'t-szyjna-zewnetrzna',['body',43,226,34]);
plate('B',860,-56,3.6,168,140,'t-szczekowa',['A',124,128,17],{x0:-44});
plate('C',-800,-40,3.4,130,124,'kolo-tetnicze-mozgu',['body',-4,134,19],{kolo:1});
plate('D',-780,430,3.6,100,104,'t-oczna',['body',40,106,15]);
plate('E',-800,870,1.45,260,294,'aorta-piersiowa',['body',16,500,38]);
plate('F',-800,1340,1.75,250,200,'pien-trzewny',['body',10,611,13]);
plate('G',-800,1760,1.45,314,280,'t-krezkowa-gorna',['body',13,648,22]);
plate('K',730,1130,1.5,206,256,'t-krezkowa-dolna',['body',19,697,13]);
plate('H',250,1100,2.1,200,176,'t-biodrowa-wewnetrzna',['body',57,810,22]);
plate('I',720,660,2.0,160,206,'luk-dloniowy-powierzchowny',['body'].concat(arm([0,676]),[92]));
plate('J',250,1520,1.75,264,182,'t-grzbietowa-stopy',['body'].concat(leg([0,880]),[44]));

/* ----- A: tętnica szyjna zewnętrzna – głowa i szyja od strony lewej (twarz w lewo) ----- */
org('A','skin',[150,-4,186,0,220,12,246,36,262,66,266,100,262,130,252,154,238,172,230,196,226,222,224,268,100,268,98,246,94,232,86,218,72,212,58,210,50,202,46,192,48,182,44,174,40,168,42,162,38,156,40,148,34,142,24,138,26,130,36,114,42,100,40,90,42,72,54,46,76,22,108,6],{D:22,a:.8,z:-9});
org('A','bone',[150,6,184,10,214,22,238,44,252,72,256,100,252,124,242,142,226,150,206,152,196,150,192,160,184,158,178,146,172,138,160,136,146,138,128,140,112,146,104,158,96,166,70,170,56,168,52,160,48,150,46,138,44,124,46,112,48,102,46,92,48,74,58,50,78,28,110,12],
  {D:26,a:1,z:-8,grooves:[[[98,112,92,90,100,66,124,50,156,48,180,60,188,80,184,100,176,112],4,2.5],[[176,128,178,120,180,114],2,1.5]]});
org('A','hole',[56,96,66,90,78,92,84,102,82,116,72,122,60,118,54,108],{D:6,z:-7});
org('A','hole',[46,116,51,118,52,132,50,144,46,140],{D:2.5,z:-7});
org('A','bone',[84,112,100,114,120,116,140,118,162,118,168,124,162,130,140,128,120,128,104,132,96,140,84,138,80,126],{D:5,z:-6.5});
org('A','bone',[158,124,166,126,166,134,162,148,158,166,154,184,150,194,140,202,120,204,96,206,74,208,60,208,52,202,50,192,52,182,56,176,78,176,102,174,122,168,132,154,134,138,136,130,140,130,144,138,150,132,154,126],{D:10,z:-6.5});
ot('A','bone',[167,142,162,152,156,164],1.5,.7,{z:-6.6,e0:'round',e1:'round',sh:0});
org('A','skin',[176,98,188,100,196,110,198,124,194,138,186,148,178,150,172,144,174,134,170,126,170,112],{D:6,a:1,z:-6,grooves:[[[181,106,190,114,191,128,185,141],2,1.5]]});
org('A','bone',[96,222,106,220,116,219,126,218,128,222,118,224,106,228,98,230],{D:3,z:-6.5});
org('A','bone',[88,236,104,232,118,234,120,248,114,262,92,262,86,250],{D:7,a:.85,z:-7});
org('A','liver',[96,254,110,251,120,257,118,270,98,270],{D:5,z:-6.8});
org('A','fat',[98,204,112,200,124,204,126,212,116,216,102,215,96,210],{D:5,z:-6});
v('t-szyjna-wspolna','A',null,[132,270,131,250,130,234],4.0,4.4,{e0:'open',lab:1,la:.45});
v('t-szyjna-wewnetrzna','A',1,[131,226,136,210,142,192,148,176,154,162,158,152],3.6,3.3,{e:'cut',b1:.6,lab:1,la:.5,z:-1});
v('t-szyjna-zewnetrzna','A',1,[128,226,127,212,130,198,138,184,148,170,156,156,162,142,165,132],3.0,2.4,{la:.42});
v('t-tarczowa-gorna','A',.07,[122,222,116,224,112,230,108,240,105,252,104,266],1.5,1.2,{e:'taper',la:.7});
v('g-podgnykowa','A',.2,[110,226,102,228,96,230],.6,.5,{e:'taper'});
v('t-krtaniowa-gorna','A',.38,[106,234,100,236,95,236],.8,.8,{e:'cut',b1:.6});
v('g-mostkowo-obojczykowo-sutkowa','A',.55,[116,242,121,246],.6,.55,{e:'taper'});
v('g-pierscienno-tarczowa','A',.88,[98,252,92,254,88,254],.55,.5,{e:'taper'});
v('t-gardlowa-wstepujaca','A',.1,[129,212,131,198,133,184,135,170,137,156],1.0,.8,{z:-2,e:'open',la:.6});
v('gg-gardlowe','A',.7,[126,172,118,170],.6,.5,{e:'taper',z:-2});
v('t-oponowa-tylna','A',1,[138,148],.7,.7,{e:'cut',b1:.6,z:-2});
v('t-bebenkowa-dolna','A',.85,[141,158,146,156],.55,.55,{e:'cut',b1:.6,z:-2});
v('t-jezykowa','A',.18,[121,214,114,213,106,208,98,202,88,198,80,197,72,198],1.5,1.3,{e:'open',la:.55});
v('g-nadgnykowa','A',.32,[106,219,98,222,92,222],.55,.5,{e:'taper'});
v('gg-grzbietowe-jezyka','A',.55,[96,204,98,196],.6,.5,{e:'taper'});
v('t-podjezykowa','A',.85,[68,200,60,201,54,200],.75,.6,{e:'taper'});
v('t-gleboka-jezyka','A',1,[64,192,60,184,59,176],.9,.7,{e:'taper',z:-7,gh:[.25,1]});
v('t-twarzowa','A',.24,[122,204,116,200,112,204,106,208,100,208,95,204,92,194,88,182,80,170,70,160,62,148,56,136,52,124],1.6,1.0,{la:.62});
v('t-podniebienna-wstepujaca','A',.04,[124,196,124,186,122,176],.7,.55,{e:'taper',z:-1});
v('g-migdalkowa','A',.09,[116,192,114,184],.6,.5,{e:'taper',z:-1});
v('gg-gruczolowe','A',.2,[106,212,104,216],.55,.5,{e:'taper',z:1});
v('t-podbrodkowa','A',.3,[90,212,78,214,66,214,58,212],.85,.6,{e:'taper'});
v('t-wargowa-dolna','A',.64,[66,172,56,176,48,176],.75,.55,{e:'taper'});
v('t-wargowa-gorna','A',.72,[60,158,50,156,42,154],.8,.55,{e:'taper'});
v('t-katowa','A',1,[50,114,50,104],.65,.5,{e:'taper'});
v('t-potyliczna','A',.26,[134,204,146,198,160,190,174,182,188,174,202,168,216,160,230,148,240,130,246,110,248,92],1.4,1.0,{la:.62});
v('t-potyliczna--g-mostkowo-obojczykowo-sutkowa','A',.14,[154,206,156,218,156,230],.7,.55,{e:'taper'});
v('t-potyliczna--g-uszna','A',.33,[182,168,188,156,192,146],.55,.5,{e:'taper'});
v('g-sutkowa','A',.42,[196,166,198,160],.55,.55,{e:'cut',b1:.6});
v('g-zstepujaca','A',.55,[214,176,218,192,220,210],.75,.6,{e:'taper'});
v('gg-potyliczne','A',1,[250,76,250,60],.7,.5,{e:'taper'});
v('gg-potyliczne','A',.85,[234,116,228,100,224,86],.65,.5,{e:'taper'});
v('t-uszna-tylna','A',.74,[166,154,178,150,190,146,198,138,202,128,204,118],1.0,.8,{e:'open',la:.5});
v('t-rylcowo-sutkowa','A',.25,[173,146,174,142],.6,.55,{e:'cut',b1:.6});
v('g-strzemiaczkowa','A',1,[176,136,178,130],.45,.45,{back:1});
v('t-bebenkowa-tylna','A',.8,[178,140,182,134],.45,.45,{back:1});
v('t-uszna-tylna--g-uszna','A',.78,[194,130,190,122,186,114],.6,.5,{e:'taper',z:1});
v('g-potyliczna','A',1,[212,112,222,106],.6,.5,{e:'taper'});
v('t-skroniowa-powierzchowna','A',1,[166,124,166,112,164,98,162,86,160,74],1.6,1.3,{e:'open',la:.62});
v('gg-przyusznicze','A',.06,[158,130,152,132],.55,.5,{e:'taper'});
v('t-poprzeczna-twarzy','A',.14,[154,132,136,136,116,138,98,138],.8,.55,{e:'taper'});
v('gg-uszne-przednie','A',.3,[170,112,174,108],.55,.5,{e:'taper',z:1});
v('t-jarzmowo-oczodolowa','A',.42,[150,106,130,104,110,102,92,100],.7,.5,{e:'taper'});
v('t-skroniowa-srodkowa','A',.55,[158,98,154,94],.7,.7,{e:'cut',b1:.6});
v('t-skroniowa-powierzchowna--g-czolowa','A',1,[148,58,128,44,106,36,86,34],1.0,.7,{e:'taper'});
v('t-skroniowa-powierzchowna--g-ciemieniowa','A',1,[168,56,176,38,182,22],1.0,.7,{e:'taper'});
v('t-szczekowa','A',1,[158,134,148,136,138,134,128,130,120,126],1.6,1.4,{e:'cut',b1:.6,lab:1,la:.5,z:-7,gh:[0,1]});

/* ----- B: tętnica szczękowa – dół podskroniowy i skrzydłowo-podniebienny (łuk jarzmowy i gałąź żuchwy usunięte) ----- */
org('B','bone',[0,0,110,0,110,44,96,46,84,44,70,46,56,44,40,44,24,46,10,48,0,48],{D:10,a:.8,z:-9});
org('B','hole',[61,40,67,39,68,44,62,45],{D:1.4,z:-8});org('B','hole',[75,41,79,41,79,45,75,45],{D:1,z:-8});
org('B','bone',[0,48,14,46,24,50,28,62,26,78,18,88,6,90,0,88],{D:6,z:-7});
org('B','hole',[24,50,29,50,29,70,26,62],{D:1.5,z:-6.9});
org('B','bone',[30,48,38,46,42,58,40,80,34,90,28,78],{D:4,a:.9,z:-8});
org('B','muscle',[40,64,52,62,70,76,84,92,76,96,58,86,42,74],{D:4,a:.75,z:-7.5});
org('B','muscle',[40,48,60,47,80,49,92,52,92,58,80,60,62,61,44,60],{D:4,a:.85,z:-6.5});
org('B','bone',[90,40,98,38,104,42,104,50,100,56,92,56,88,48],{D:4,z:-6});
ot('B','nerve',[64,44,67,68,72,94],1.3,1.2,{z:-6.3,e0:'open',e1:'round'});
v('t-szyjna-zewnetrzna','B',null,[100,114,99,96,97,80,96,66],2.4,2.2,{e0:'open',lab:1,la:.5});
v('t-skroniowa-powierzchowna','B',1,[97,58,100,46,103,32,105,16,106,-2],1.4,1.3,{e:'open',lab:1,la:.55});
v('t-szczekowa','B',1,[90,62,82,62,74,60,66,57,58,54,50,52,42,52,36,54,30,56,26,57],1.6,1.25,{la:.45});
v('t-uszna-gleboka','B',.06,[92,57,92,51],.5,.5,{e:'cut',b1:.6});
v('t-bebenkowa-przednia','B',.1,[88,56,87,50],.45,.45,{e:'cut',b1:.6});
v('t-oponowa-srodkowa','B',.17,[81,54,79,47,78,42,77,34,77,26],.95,.85,{e:'open',gh:[.55,1],la:.35});
v('g-oponowa-dodatkowa','B',.25,[74,48,69,44,66,42],.5,.45,{e:'cut',b1:.6});
v('g-skalista','B',.8,[84,28,90,28],.4,.4,{back:1});
v('t-bebenkowa-gorna','B',.7,[83,34,88,35],.4,.4,{back:1});
v('t-oponowa-srodkowa--g-czolowa','B',1,[72,18,64,10,54,4,44,0],.75,.55,{back:1});
v('t-oponowa-srodkowa--g-ciemieniowa','B',1,[82,18,90,10,100,4],.75,.55,{back:1});
v('t-zebodolowa-dolna','B',.22,[79,70,76,82,74,94,72,106,64,114,52,118,40,119,30,118],.85,.65,{la:.3,z:-6.2,gh:[.46,1]});
v('g-zuchwowo-gnykowa','B',.38,[70,104,66,116,62,128],.45,.4,{back:1});
v('t-brodkowa','B',1,[24,117,18,116,12,115],.55,.45,{e:'taper',z:1});
v('gg-zebowe','B',.68,[50,108],.4,.35,{back:1});
v('gg-zebowe','B',.84,[37,109],.4,.35,{back:1});
v('t-zwaczowa','B',.38,[72,64,73,69],.65,.65,{e:'cut',b1:-.7});
v('tt-skroniowe-glebokie','B',.45,[64,48,62,38,60,28,58,18],.6,.5,{e:'taper',z:1});
v('tt-skroniowe-glebokie','B',.6,[52,44,48,34,46,24,44,16],.6,.5,{e:'taper',z:1});
v('gg-skrzydlowe','B',.52,[59,60,57,64],.45,.4,{e:'taper'});
v('t-policzkowa','B',.72,[42,60,36,68,30,76,24,82],.6,.5,{e:'taper',z:1});
v('t-zebodolowa-gorna-tylna','B',.84,[35,60,33,66,31,72,29,78],.6,.5,{e:'taper',z:1});
v('t-kanalu-skrzydlowego','B',.9,[36,50,42,46,48,44],.45,.45,{back:1});
v('t-podniebienna-zstepujaca','B',.97,[27,64,26,72,25,80],.7,.65,{e:'open'});
v('tt-podniebienne-mniejsze','B',1,[28,86,31,92],.45,.4,{e:'taper'});
v('t-podniebienna-wieksza','B',1,[20,84,12,86,4,87],.6,.5,{back:1});
v('t-podoczodolowa','B',1,[20,52,12,48,4,46,-2,45],.75,.6,{e:'open',la:.5});
v('gg-oczodolowe','B',.4,[16,44,18,38],.4,.35,{e:'taper'});
v('tt-zebodolowe-gorne-przednie','B',.85,[6,54,8,62],.45,.4,{back:1});
v('t-klinowo-podniebienna','B',1,[22,60,18,62],.8,.75,{e:'cut',b1:.6});
v('tt-nosowe-tylne-boczne','B',1,[14,64,8,68],.5,.4,{back:1});
v('tt-nosowe-tylne-przegrody','B',1,[14,60,8,58,2,58],.5,.4,{back:1});

/* ----- C: koło tętnicze mózgu – podstawa mózgu od dołu (przód u góry; widok od dołu – strona lewa ciała po prawej) ----- */
(function(){var hemi=[64,2,50,3,34,8,22,18,15,32,15,46,20,54,26,56,22,62,17,74,15,90,19,104,28,114,42,120,58,123,64,123,64,110,56,100,50,90,48,78,50,66,56,60,60,56,62,48,63,40,64,30];
  function mx(P){return P.map(function(v,i){return i%2?v:130-v})}
  var g1=[[[18,55,30,54,42,52],3,2],[[56,8,57,24,58,36],2,1.4],[[30,74,34,90,40,104],2.5,1.5],[[24,30,36,22,48,16],2.5,1.4]];
  org('C','brain',hemi,{D:12,z:-9,grooves:g1});
  org('C','brain',mx(hemi),{D:12,z:-9,grooves:g1.map(function(G){return [mx(G[0]),G[1],G[2]]})});
  org('C','brain',[56,58,62,60,60,68,54,68],{D:3,z:-8.5});org('C','brain',[74,58,68,60,70,68,76,68],{D:3,z:-8.5});
  org('C','brain',[60,56,65,55,70,56,68,61,62,61],{D:2,z:-8.4});
  org('C','organ',[54,68,76,68,80,78,78,90,70,94,60,94,52,90,50,78],{D:7,fill:'BRN',z:-8});
  org('C','organ',[58,94,72,94,71,110,68,120,62,120,59,110],{D:4,fill:'BRN',z:-8.2});
  org('C','brain',[28,104,46,98,56,104,60,118,50,124,30,122,22,114],{D:6,z:-8.6,grooves:[[[30,110,42,108,54,112],2,1.2],[[30,116,44,116,54,118],2,1.2]]});
  org('C','brain',mx([28,104,46,98,56,104,60,118,50,124,30,122,22,114]),{D:6,z:-8.6,grooves:[[mx([30,110,42,108,54,112]),2,1.2],[mx([30,116,44,116,54,118]),2,1.2]]});
  ot('C','nerve',[54,30,60,37,65,41,70,37,76,30],1.5,1.5,{e0:'round',e1:'round',z:-7.5});
  ot('C','nerve',[62,44,56,50,50,58],1.3,1.2,{e0:'open',e1:'round',z:-7.6});ot('C','nerve',[68,44,74,50,80,58],1.3,1.2,{e0:'open',e1:'round',z:-7.6});
  ot('C','nerve',[57,6,58,20,60,30],.9,.9,{e0:'round',e1:'round',z:-7.7});ot('C','nerve',[73,6,72,20,70,30],.9,.9,{e0:'round',e1:'round',z:-7.7});
  org('C','hole',[63,44,67,44,68,48,62,48],{D:1.4,z:-7.4})})();
v('t-szyjna-wewnetrzna','C',null,[50,52,50,49],2.3,2.2,{e0:'cut',b0:.8,e:'open',lab:1,la:.5,nosh:1});
v('t-przednia-mozgu','C',1,[54,44,58,38,61,32,62,22,62,10,61,0],1.4,1.1,{la:.7});
v('t-laczaca-przednia','C',.37,[65,32,69,32],.7,.7,{e:'open'});
v('t-srodkowa-mozgu','C',1,[46,49,38,50,30,52,22,54,14,54],1.9,1.4,{la:.62});
v('t-laczaca-tylna','C',1,[51,56,52,62,53,68],.75,.7,{e:'open',la:.5});
v('t-naczyniowkowa','C',1,[48,54,44,58,41,64,38,70],.55,.45,{e:'taper'});
v('t-kregowa','C',null,[55,126,57,114,60,104,64,98],1.7,1.6,{e0:'open',lab:1,la:.3});
v('t-podstawna','C','c',[65,90,65,80,65,70],2.0,1.9,{la:.45});
v('t-dolna-tylna-mozdzku','C',.75,[58,106,50,110,40,116,32,120],.8,.6,{e:'taper'});
v('t-rdzeniowa-przednia','C',.85,[63,104,64,112,65,126],.45,.4,{e:'taper'});
v('t-rdzeniowa-tylna','C',.3,[55,118,52,122,50,126],.45,.4,{e:'taper'});
v('g-oponowa','C',.15,[52,122,47,124],.4,.4,{e:'taper'});
v('t-dolna-przednia-mozdzku','C',.15,[58,88,50,90,42,94,34,98],.8,.6,{e:'taper'});
v('t-blednika','C',.3,[60,85,54,84,50,83],.45,.45,{e:'cut',b1:.6});
v('gg-do-mostu','C',.5,[61,80,57,79],.4,.4,{e:'taper'});
v('gg-do-mostu','C',.65,[69,77,73,76],.4,.4,{e:'taper'});
v('t-gorna-mozdzku','C',.85,[58,72,50,74,42,79,34,85],.85,.6,{e:'taper'});
v('t-tylna-mozgu','C',1,[58,69,52,68,46,70,40,76,32,84,24,92],1.4,1.0,{la:.62});
v('t-szyjna-wewnetrzna','C',null,[80,52,80,49],2.3,2.2,{e0:'cut',b0:.8,e:'open',nosh:1});
v('t-przednia-mozgu','C','1@1',[76,44,72,38,69,32,68,22,68,10,69,0],1.4,1.1,{});
v('t-srodkowa-mozgu','C','1@1',[84,49,92,50,100,52,108,54,116,54],1.9,1.4,{});
v('t-laczaca-tylna','C','1@1',[79,56,78,62,77,68],.75,.7,{e:'open'});
v('t-naczyniowkowa','C','1@1',[82,54,86,58,89,64,92,70],.55,.45,{e:'taper'});
v('t-kregowa','C',null,[75,126,73,114,70,104,66,98],1.7,1.6,{e0:'open',e:'open'});
v('t-dolna-tylna-mozdzku','C','.75@1',[72,106,80,110,90,116,98,120],.8,.6,{e:'taper'});
v('t-dolna-przednia-mozdzku','C','.15',[72,88,80,90,88,94,96,98],.8,.6,{e:'taper'});
v('t-gorna-mozdzku','C','.85',[72,72,80,74,88,79,96,85],.85,.6,{e:'taper'});
v('t-tylna-mozgu','C','1',[72,69,78,68,84,70,90,76,98,84,106,92],1.4,1.0,{});

/* ----- D: tętnica oczna – oczodół lewy od góry (strop usunięty; przód u góry; współrzędne autorskie: linia pośrodkowa po lewej – ramka rysowana w lustrze (MIRF), na ekranie linia pośrodkowa po prawej) ----- */
org('D','bone',[4,4,24,2,52,2,78,4,92,12,96,30,90,52,76,70,60,82,48,86,38,82,30,70,20,52,10,36,4,20],{D:10,a:.85,z:-9});
org('D','fat',[14,14,40,8,70,10,84,22,84,40,74,58,58,72,46,78,36,70,26,52,16,34],{D:8,a:.55,z:-8.5});
org('D','organ',[34,10,46,8,58,10,64,20,62,32,54,38,42,38,34,32,30,20],{D:8,fill:'BRN',z:-7});
org('D','fat',[62,14,74,12,82,20,80,30,70,30,64,24],{D:4,z:-7});
ot('D','nerve',[46,38,44,52,40,66,36,80],3.0,2.5,{e0:'open',e1:'round',z:-6.5});
ot('D','muscle',[20,80,18,60,16,40,18,22],1.6,1.4,{e0:'round',e1:'round',z:-6.8,a:.7});
org('D','bone',[18,86,48,86,54,96,46,106,26,106,16,96],{D:5,a:.8,z:-8});org('D','organ',[28,92,40,92,42,100,30,102],{D:3,fill:'MUS2',z:-7.8});
org('D','ph',[42,84,58,84,66,98,62,108,44,108],{});
v('t-szyjna-wewnetrzna','D',null,[96,108,82,104,68,100,58,98,51,94,46,86,43,80],2.9,2.7,{e0:'open',e:'cut',b1:-.8,lab:1,la:.25});
v('g-szyjno-bebenkowa','D',.12,[86,100,92,96,96,92],.5,.45,{e:'cut',b1:.6});
v('t-szyjna-wewn--g-kanalu-skrzydlowego','D',.36,[70,96,68,92,66,88],.45,.4,{e:'cut',b1:.6});
v('gg-zatoki-jamistej','D',.66,[50,98,44,100,40,101],.4,.35,{e:'taper'});
v('gg-zatoki-jamistej','D',.74,[53,90,58,89,62,87],.4,.35,{e:'taper'});
v('t-oczna','D',.94,[40,76,42,68,46,60,44,52,38,46,32,38,28,28,26,18,26,12],1.15,.85,{la:.3});
v('t-srodkowa-siatkowki','D',.08,[43,70,45,58,46,46,46,40],.4,.35,{e:'taper',z:-6.4});
v('t-lzowa','D',.14,[50,64,58,54,64,42,68,30],.7,.5,{e:'taper'});
v('tt-rzeskowe-tylne-dlugie-i-krotkie','D',.22,[50,60,53,50,54,40],.45,.4,{e:'taper'});
v('tt-rzeskowe-tylne-dlugie-i-krotkie','D',.25,[44,60,40,50,39,40],.45,.4,{e:'taper'});
v('gg-miesniowe','D',.32,[50,54,56,52,60,50],.5,.4,{e:'taper'});
v('t-nadoczodolowa','D',.42,[46,46,50,36,50,24,48,12,48,2],.6,.45,{e:'taper'});
v('t-sitowa-tylna','D',.5,[33,42,26,44,20,46],.5,.45,{e:'cut',b1:.6});
v('t-sitowa-przednia','D',.66,[22,32,16,32,11,31],.55,.5,{e:'open'});
v('t-oponowa-przednia','D',1,[9,26,10,20],.4,.35,{e:'taper'});
v('tt-powiekowe-przysrodkowe','D',.86,[30,22,36,17,42,15],.45,.4,{e:'taper'});
v('t-nadbloczkowa','D',1,[28,6,30,0],.5,.45,{e:'taper'});
v('t-grzbietowa-nosa','D',1,[22,8,16,4,10,2],.5,.45,{e:'taper'});

/* ----- E: aorta piersiowa – tylna ściana klatki (serce, płuca i przełyk usunięte; zarys przełyku kropkami) ----- */
(function(){var i,y;for(i=0;i<12;i++){y=8+i*23;org('E','bone',[120,y,140,y,142,y+10,140,y+18,120,y+18,118,y+10],{D:5,a:.85,z:-9});
    var yc=y+9,f=[.42,.72,1,1,1,1,1,1,1,1,1,.42][i],q=function(P,x0){return P.map(function(v,j){return j%2?yc+(v-yc)*f:x0+(v-x0)*f})};ot('E','bone',q([143,yc,164,yc-4,190,yc+2,216,yc+16,240,yc+36,258,yc+62],143),3.4,2.8,{a:.6,e0:'round',e1:f<1?'round':'open',sh:0,z:-8.5});
    ot('E','bone',q([117,yc,96,yc-4,70,yc+2,44,yc+16,20,yc+36,2,yc+62],117),3.4,2.8,{a:.6,e0:'round',e1:f<1?'round':'open',sh:0,z:-8.5})}})();
org('E','ph',[125,0,135,0,135,60,133,140,137,210,145,262,137,266,127,212,123,140,125,60],{});
ot('E','ven',[116,286,116,200,117,120,118,100,116,86,110,76,100,72],3.0,3.6,{e0:'open',e1:'cut',b1:.6,z:-1.5});
ot('E','bone',[130,-2,130,90],7,7,{e0:'open',e1:'open',z:2,a:.9});ot('E','bone',[130,90,148,100,162,106],5,4.6,{e0:'open',e1:'cut',b1:.6,z:2,a:.9});ot('E','bone',[130,90,112,100,100,104],5,4.6,{e0:'open',e1:'cut',b1:.6,z:2,a:.9});
org('E','muscle',[0,266,40,250,90,246,130,262,170,246,220,250,260,266,260,290,0,290],{D:8,a:.9,z:-6});
v('aorta-piersiowa','E',null,[152,80,151,100,149,130,146,160,140,210,136,290],11,10,{e0:'open',e:'open',lab:1,la:.5});
v('gg-oskrzelowe','E',.1,[158,104,163,108],.8,.7,{e:'taper',z:1});
v('gg-przelykowe','E',.19,[136,118,131,120],.7,.6,{e:'taper',z:1});
v('gg-przelykowe','E',.47,[133,176,128,178],.7,.6,{e:'taper',z:1});
v('gg-srodpiersiowe','E',.2,[158,124,166,128],.6,.5,{e:'taper'});
v('gg-osierdziowe','E',.3,[145,143,146,147],.8,.8,{e:'cut',b1:-.8,nosh:1,z:1});
v('tt-przeponowe-gorne','E',.91,[154,272,170,270,186,266],.85,.7,{e:'taper'});
v('tt-przeponowe-gorne','E',.91,[128,274,112,272,96,268],.85,.7,{e:'taper'});
(function(){var first=1;for(var i=2;i<11;i++){var y=8+i*23+9,yo=y+5,t=Math.max(.02,Math.min(.97,(yo-84)/210));
  v('tt-miedzyzebrowe-tylne','E',t,[164,yo-1,190,yo+5,216,yo+19,240,yo+39,258,yo+64],1.15,.85,{e:'taper',la:.55,lab:first,nolab:!first});first=0;
  v('tt-miedzyzebrowe-tylne','E',t,[132,yo+2,116,yo+1,96,yo-1,70,yo+5,44,yo+19,20,yo+39,2,yo+64],1.15,.85,{e:'taper',z:-2,nolab:1})}})();
v('g-grzbietowa','E','.2@1',[113,82,112,86],.7,.65,{e:'cut',b1:.7});
v('g-rdzeniowa','E',.6,[110,88,108,91],.45,.45,{back:1});
v('t-podzebrowa','E',.95,[160,280,186,284,214,292],1.1,.85,{e:'taper',z:-5.5});
v('t-podzebrowa','E',.95,[126,282,100,286,70,292],1.1,.85,{e:'taper',z:-5.5});

/* ----- F: pień trzewny – wątroba uniesiona, sieć mniejsza usunięta; t. śledzionowa biegnie za żołądkiem ----- */
org('F','liver',[0,10,30,2,70,0,110,4,136,14,138,30,126,44,100,54,70,58,40,58,14,52,0,40],{D:16,z:-6,grooves:[[[60,30,74,40,86,48],3,2]]});
org('F','organ',[36,46,50,40,56,48,54,60,46,66,38,62],{D:5,fill:'VEN2',z:-5.8});
ot('F','gut',[154,-4,154,20,152,40],5,5.5,{e0:'open',e1:'open',z:-5.5});
org('F','fat',[60,128,80,118,110,104,140,94,170,90,200,86,226,80,236,84,230,96,204,100,174,104,144,110,116,122,92,138,72,150,58,148],{D:6,z:-9});
org('F','fat',[58,132,80,136,96,148,100,166,92,180,74,182,58,170,54,150],{D:7,z:-9});
org('F','gut',[84,118,92,128,86,136,70,132,58,128,50,140,48,156,52,170,62,182,80,188,104,186,104,194,78,196,56,190,42,176,38,156,42,136,52,122,68,116],{D:7,z:-7});
org('F','gut',[150,40,156,28,170,18,192,14,214,22,228,40,232,64,224,98,204,128,176,148,146,154,118,150,100,140,88,124,94,116,108,112,122,102,132,88,140,70,146,52],{D:18,z:-5,grooves:[[[150,60,170,80,190,104,200,124],4,2.5]]});
org('F','spleen',[228,38,244,46,250,70,248,100,240,122,230,128,226,116,232,92,232,64],{D:9,z:-5.2});
v('aorta-brzuszna','F',null,[118,-26,118,20,118,40,118,70,118,104],9,9,{e0:'open',e:'open',lab:1,z:-10,la:.2});
v('pien-trzewny','F',.7,[119,70,120,78],3.4,3.2,{e:'open',z:-4.5,la:.5});
v('t-zoladkowa-lewa','F',1,[124,72,130,60,138,48,147,41,153,44,151,54,146,66,138,82,128,96,118,106,108,112,98,116],1.3,.9,{e:'taper',la:.18,z:-4});
v('t-watrobowa-wspolna','F',1,[112,78,102,79,92,81,84,84],2.0,1.9,{e:'open',la:.5,z:-4.5});
v('t-watrobowa-wlasciwa','F',1,[80,76,76,66,72,56,70,48],1.5,1.3,{e:'open',la:.55,z:-4.4});
v('t-zoladkowa-prawa','F',.02,[90,90,96,100,102,110,108,114],.8,.6,{e:'taper',z:-4});
v('t-watrobowa-wlasciwa--g-prawa','F',1,[64,42,54,36,44,30,34,26],1.1,.8,{e:'taper',z:-4});
v('t-pecherzykowa','F',.5,[50,44,48,52,46,60],.6,.45,{e:'taper',z:-4});
v('t-watrobowa-wlasciwa--g-lewa','F',1,[76,40,86,32,96,26,108,22],1.0,.75,{e:'taper',z:-4});
v('t-zoladkowo-dwunastnicza','F',1,[84,96,84,108,85,118,86,128],1.3,1.2,{e:'open',gh:[.55,1],z:-7.5,la:.3});
v('t-zoladkowo-sieciowa-prawa','F',1,[90,138,104,150,124,160,150,164,176,162],.95,.75,{e:'taper',z:-4});
v('tt-trzustkowo-dwunastnicze-gorne','F',.9,[80,136,72,148,66,160,64,172],.7,.55,{e:'taper',z:-4});
v('tt-trzustkowo-dwunastnicze-gorne','F',.96,[88,138,86,150,82,164,80,176],.7,.55,{e:'taper',z:-4});
v('t-sledzionowa','F',1,[126,79,140,85,156,82,172,88,190,84,206,90,220,84,230,80],1.9,1.6,{gh:[.12,.97],la:.06,z:-8});
v('gg-trzustkowe','F',.35,[160,86,162,98],.55,.5,{back:1,z:-4});
v('gg-trzustkowe','F',.6,[190,87,192,99],.55,.5,{back:1,z:-4});
v('tt-zoladkowe-krotkie','F',.96,[228,72,222,58,214,44],.6,.45,{e:'taper',z:-4});
v('tt-zoladkowe-krotkie','F',.98,[231,70,232,54,230,40],.6,.45,{e:'taper',z:-4});
v('t-zoladkowo-sieciowa-lewa','F',.94,[234,90,236,108,230,126,214,144,196,154,178,160],.95,.75,{e:'taper',z:-4});

/* ----- G: tętnica krezkowa górna – okrężnica poprzeczna uniesiona, krezka jelita cienkiego rozłożona wachlarzem ----- */
(function(){
var SMA=[132.4,24.6,134,34,133,46,128,62,120,80,110,100,98,122,86,144,74,166,64,186];
/* brzeg krezkowy jelita (od zgięcia dwunastniczo-czczego do końcowego odcinka jelita krętego) */
var BR=[168,62,196,50,232,52,262,66,282,92,292,124,290,160,278,192,256,218,226,236,190,246,154,250,120,246,92,236,70,222,54,212];
function R(x){return Math.round(x*10)/10}
function pt(P,u){var a=along(P,u);return [a[0],a[1],a[3],-a[2]]}
/* przecięcie promienia z brzegiem krezki */
function hitB(px,py,dx,dy){var best=1e9;for(var i=2;i<BR.length;i+=2){var ax=BR[i-2],ay=BR[i-1],bx=BR[i],by=BR[i+1],ex=bx-ax,ey=by-ay,den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
  var t=((ax-px)*ey-(ay-py)*ex)/den,s=((ax-px)*dy-(ay-py)*dx)/den;if(t>0&&s>=0&&s<=1&&t<best)best=t}return best}
/* jelito: pętle wzdłuż brzegu krezki */
var gut=[],k;for(k=0;k<=96;k++){var u=k/96,p=pt(BR,u),w=6.6+2.4*Math.sin(u*Math.PI*2*13);gut.push(R(p[0]+p[2]*w),R(p[1]+p[3]*w))}
gut.push(48,219,42,222);
/* krezka: od korzenia (wzdłuż t. krezkowej górnej) do brzegu jelitowego */
var mes=[],a;for(k=0;k<=12;k++){a=along(SMA,.17+k*.8/12);mes.push(R(a[0]-2),R(a[1]))}
for(k=40;k>=0;k--){var q=pt(BR,k/40);mes.push(R(q[0]+q[2]*3),R(q[1]+q[3]*3))}
org('G','fat',mes,{D:12,a:.5,z:-6.7});
ot('G','gut',gut,6.2,6.0,{e0:'cut',b0:.5,e1:'open',z:-6.3});
/* okrężnica: wstępująca, zgięcie wątrobowe, poprzeczna uniesiona ku górze, zgięcie śledzionowe */
ot('G','gut',[26,232,24,200,22,160,22,120,22,84,24,56,32,32,52,16,90,8,140,6,190,7,240,10,276,18,296,34,302,52],11,8.5,{e0:'open',e1:'cut',b1:.5,z:-6});
org('G','gut',[8,214,26,206,42,214,44,232,34,246,16,246,6,232],{D:8,z:-6.1});
ot('G','gut',[32,244,30,256,26,268,22,276],3,2.4,{e0:'open',e1:'round',z:-6.2});
/* krezka okrężnicy poprzecznej (uniesiona) */
org('G','fat',[40,28,80,18,130,16,180,16,230,20,272,30,282,42,262,50,220,54,180,56,140,56,100,54,60,52,40,44],{D:6,a:.85,z:-7});
/* dwunastnica, część dolna i wstępująca */
ot('G','gut',[64,30,66,62,74,90,100,102,128,104,150,98,162,82,166,64],6.5,6,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-7.2});
/* żyła krezkowa górna po prawej stronie tętnicy */
ot('G','ven',[121,50,118,64,110,82,100,102,88,124,76,146,64,168,54,188],3.4,3.0,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-5.6});
v('aorta-brzuszna','G',null,[132,-4,133,60,134,120,135,168],8.5,8,{e0:'open',e:'cut',b1:.5,back:1,z:-9,nolab:1});
v('t-krezkowa-gorna','G',.12,SMA.slice(2),2.9,2.0,{la:.36,z:-5});
v('t-trzustkowo-dwunastnicza-dolna','G',.08,[126,40,114,46,102,52,90,58],.8,.6,{e:'taper',z:-5});
v('t-okreznicza-srodkowa','G',.06,[130,34,124,30,108,30,88,30,66,32,48,38],1.3,.9,{e:'taper',z:-4,la:.55});
v('t-okreznicza-srodkowa','G',null,[124,30,146,30,176,30,206,32,236,36,258,42],1.0,.8,{e0:'round',e:'taper',z:-4,nolab:1});
v('t-okreznicza-prawa','G',.3,[112,86,90,86,64,88,40,92],1.2,.9,{e:'taper',la:.5});
v('t-kretniczo-okreznicza','G',.84,[72,170,62,184,52,198,44,210],1.4,1.1,{e:'taper',la:.35});
v('t-wyrostka-robaczkowego','G',.75,[48,206,42,222,36,240,30,258],.6,.45,{e:'taper'});
/* tętnice jelita czczego i krętego: pnie, łuki (arkady) I i II rzędu, naczynia proste – wszystko w proporcji do odległości od korzenia krezki */
var J='tt-jelita-czczego-i-kretego',NS=9,E=[],T1=[],F2=[];
for(k=0;k<NS;k++){var t=.2+k*.09,s=along(SMA,t),u=.035+k*(.93/(NS-1)),b=pt(BR,u),dx=b[0]-s[0],dy=b[1]-s[1],L=Math.hypot(dx,dy),qq=.36;
  var ex=s[0]+dx*qq,ey=s[1]+dy*qq,bend=(k%2?1:-1)*L*.03,mx=s[0]+dx*.55*qq-dy/L*bend,my=s[1]+dy*.55*qq+dx/L*bend;E.push([ex,ey,b]);
  v(J,'G',t,[R(s[0]+dx/L*3),R(s[1]+dy/L*3),R(mx),R(my),R(ex),R(ey)],1.0-k*.015,.8,{e:'round',lab:k===2?1:0,nolab:k!==2,la:.6,z:-1})}
function arc(p0,p1,ox,oy,h,r0,r1){var cx=(p0[0]+p1[0])/2+ox*h,cy=(p0[1]+p1[1])/2+oy*h,P=[p0[0],p0[1],(p0[0]+cx)/2+ox*h*.3,(p0[1]+cy)/2+oy*h*.3,cx,cy,(p1[0]+cx)/2+ox*h*.3,(p1[1]+cy)/2+oy*h*.3,p1[0],p1[1]].map(R);
  v(J,'G',null,P,r0,r1,{e0:'round',e:'round',nolab:1,z:-1});return [cx,cy,P]}
function recta(P,n,ox,oy,r){for(var j=0;j<n;j++){var a2=along(P,(j+.5)/n),d=hitB(a2[0],a2[1],ox,oy);if(d>120)continue;
  v(J,'G',null,[R(a2[0]),R(a2[1]),R(a2[0]+ox*(d+1.6)),R(a2[1]+oy*(d+1.6))],r||.4,.32,{e0:'round',e:'taper',nolab:1,z:-1})}}
/* łuki I rzędu i odejścia ku łukom II rzędu */
for(k=0;k<NS-1;k++){var e0=E[k],e1=E[k+1],cx=(e0[0]+e1[0])/2,cy=(e0[1]+e1[1])/2,bx=(e0[2][0]+e1[2][0])/2,by=(e0[2][1]+e1[2][1])/2,ox=bx-cx,oy=by-cy,oL=Math.hypot(ox,oy);ox/=oL;oy/=oL;
  var A=arc(e0,e1,ox,oy,oL*.2,.78,.74),dd=hitB(A[0],A[1],ox,oy),fx=A[0]+ox*dd*.42,fy=A[1]+oy*dd*.42;T1.push([A[0],A[1],ox,oy]);F2.push([fx,fy,ox,oy]);
  v(J,'G',null,[R(A[0]),R(A[1]),R(fx),R(fy)],.6,.56,{e0:'round',e:'round',nolab:1,z:-1})}
/* łuki II rzędu i naczynia proste */
for(k=0;k<NS-2;k++){var f0=F2[k],f1=F2[k+1],ox=(f0[2]+f1[2])/2,oy=(f0[3]+f1[3])/2,ol=Math.hypot(ox,oy);ox/=ol;oy/=ol;
  var mx2=(f0[0]+f1[0])/2,my2=(f0[1]+f1[1])/2,d2=hitB(mx2,my2,ox,oy),G=arc(f0,f1,ox,oy,Math.min(d2*.28,12),.52,.5);recta(G[2],k<3?5:4,ox,oy,k<3?.44:.38)}
/* skrajne odcinki: od pierwszego i ostatniego węzła II rzędu */
[[F2[0],-1],[F2[NS-2],1]].forEach(function(q){var f=q[0],ox=f[2],oy=f[3],sx=-oy*q[1],sy=ox*q[1];recta([f[0],f[1],f[0]+sx*10+ox*3,f[1]+sy*10+oy*3],2,ox,oy,.38)});
})();

/* ----- K: tętnica krezkowa dolna – jelito cienkie odsunięte w prawo, tylna ściana brzucha i esica ----- */
[[-4,22],[30,58],[66,94],[102,130],[138,166]].forEach(function(y){org('K','bone',[26,y[0],72,y[0],76,y[0]+4,76,y[1]-4,72,y[1],26,y[1],22,y[1]-4,22,y[0]+4],{D:6,a:.8,z:-10})});
org('K','bone',[18,176,82,176,88,192,84,220,74,248,62,272,50,292,36,292,26,272,16,246,10,216,12,192],{D:10,a:.75,z:-10});
org('K','muscle',[100,-4,122,-4,138,40,150,96,158,150,160,196,148,204,136,164,122,108,106,52,96,12],{D:7,z:-9});
org('K','kidney',[128,-4,170,-4,178,8,174,24,160,32,142,30,130,16],{D:8,z:-8.5});
ot('K','ven',[30,-4,31,60,32,110,33,142],6.6,6.4,{e0:'open',e1:'cut',b1:.5,z:-8});
ot('K','ure',[150,28,146,52,140,82,132,112,122,142,112,170,102,198,94,222,88,246],1.6,1.5,{e0:'open',e1:'cut',b1:.5,z:-7.9});
ot('K','gut',[190,-4,192,40,194,90,192,136,184,166,170,186,150,196,128,192,108,186,90,194,74,206,62,220,56,236,54,256],10,8.6,{e0:'open',e1:'open',z:-7});
org('K','fat',[94,150,110,142,132,148,152,158,170,168,178,178,168,186,148,194,128,190,108,184,92,192,90,174],{D:4,a:.7,z:-7.4});
v('aorta-brzuszna','K',null,[62,-4,63,60,64,110,64,126],8,7.4,{e0:'open',e:'open',z:-6,la:.3});
v('t-biodrowa-wspolna','K',1,[58,132,48,160,38,196,30,236],5.4,5,{e:'cut',b1:.5,z:-8});
v('t-biodrowa-wspolna','K',1,[70,132,82,160,94,196,102,236],5.4,5,{e:'cut',b1:.5,z:-8,gh:[.4,1],nolab:1});
v('t-krezkowa-dolna','K',.56,[72,72,78,88,84,106,88,126,90,146],2.2,1.9,{la:.4,z:-5});
v('t-okreznicza-lewa','K',.16,[78,86,98,80,122,74,148,70,170,66],1.3,1.1,{la:.5,z:-5});
v('t-okreznicza-lewa','K',null,[170,66,174,44,176,20,177,-4],1.05,1.0,{e0:'round',e:'cut',b1:.5,nolab:1,z:-5});
v('t-okreznicza-lewa','K',null,[170,66,175,92,176,118,174,140],1.0,.8,{e0:'round',e:'taper',nolab:1,z:-5});
v('tt-esicze','K',.55,[96,122,114,132,134,146,152,160,166,170],.95,.75,{e:'taper',la:.55,z:-5});
v('tt-esicze','K',.75,[98,140,112,152,124,166,132,178],.9,.7,{e:'taper',nolab:1,z:-5});
v('tt-esicze','K',.9,[96,152,104,166,110,180],.8,.65,{e:'taper',nolab:1,z:-5});
v('t-odbytnicza-gorna','K',1,[92,160,88,182,80,204,68,224,60,240,56,256],1.4,1.1,{e:'cut',b1:.5,la:.3,z:-7.5,gh:[.7,1]});

/* ----- H: tętnica biodrowa wewnętrzna – lewa połowa miednicy męskiej od strony przyśrodkowej (współrzędne autorskie: przód po lewej – ramka rysowana w lustrze (MIRF), na ekranie przód po prawej; odbytnica usunięta – zarys kropkami) ----- */
org('H','bone',[34,30,50,12,80,4,114,4,140,10,158,22,166,36,160,56,150,70,140,80,136,92,128,106,130,116,126,134,118,148,100,150,80,148,60,146,44,140,36,128,36,112,40,100,36,82,34,64,30,48],
  {D:16,a:.9,z:-9,grooves:[[[156,48,130,56,104,66,80,78,58,90,44,100],4,2.5],[[60,40,90,26,124,22,150,30],6,3]]});
org('H','hole',[58,104,76,100,92,106,98,120,90,134,72,138,58,130,52,116],{D:5,z:-8.8});
org('H','bone',[158,22,176,24,186,40,190,64,186,90,176,112,162,128,150,136,142,146,138,150,136,146,144,134,146,130,158,114,168,92,172,66,168,44],{D:6,z:-7.5,grooves:[[[176,40,180,64,176,90,166,112],2,1.5]]});
org('H','muscle',[168,58,172,72,170,92,158,96,146,92,140,84,146,74,156,66],{D:4,a:.85,z:-8.2});
ot('H','bone',[128,106,144,112,160,116],2.0,2.4,{z:-3,a:.8,e0:'round',e1:'round'});
org('H','organ',[38,112,48,104,62,102,74,106,80,116,78,128,68,136,54,138,42,132,36,122],{D:8,fill:'MUS2',z:-6});
org('H','organ',[44,138,58,138,66,146,62,156,48,156,40,148],{D:5,fill:'MUS',z:-6.2});
org('H','fat',[78,124,92,118,102,122,96,130,82,134],{D:3,z:-6.1});
org('H','ph',[142,40,150,60,152,84,148,108,138,128,124,144,112,160,104,172,94,168,104,152,116,136,126,120,134,100,136,80,132,60,128,44],{});
org('H','organ',[62,158,80,156,96,160,92,170,70,172,56,168],{D:4,fill:'MUS',z:-6.3});
org('H','organ',[38,156,54,152,60,160,50,168,36,166],{D:3,fill:'MUS',z:-6.3});
ot('H','mus',[44,162,24,164,-2,166],7,7,{e0:'open',e1:'open',z:-6.4});
ot('H','ure',[164,14,152,28,138,46,124,66,110,86,96,106,86,118],1.6,1.6,{e0:'open',e1:'open',z:.5,a:.85});
ot('H','nerve',[30,80,50,74,72,78,92,90,104,104,100,118,94,124],1.3,1.3,{e0:'open',e1:'round',z:.6});
v('t-biodrowa-wspolna','H',null,[178,-6,170,8,160,20],5.8,5.6,{e0:'open',e:'open',lab:1,la:.3});
v('t-biodrowa-zewnetrzna','H',1,[148,28,128,40,106,52,84,62,62,74,44,82,28,88,10,92],4.3,4.1,{e:'cut',b1:.5,lab:1,la:.55,z:1});
v('t-biodrowa-wewnetrzna','H',1,[154,32,152,44,150,56],3.6,3.3,{e:'open',la:.35});
v('t-biodrowo-ledzwiowa','H',.3,[164,26,174,20,186,16],1.2,.9,{e:'taper',z:-1});
v('tt-krzyzowe-boczne','H',.45,[162,36,170,44,174,56,176,70],.8,.6,{e:'taper',z:1});
v('tt-krzyzowe-boczne','H',.55,[160,42,168,54,172,68,172,84],.8,.6,{e:'taper',z:1});
v('t-posladkowa-gorna','H',.7,[158,50,163,53,167,55],2.0,1.9,{e:'cut',b1:.6});
v('t-pepkowa','H',.75,[140,44,122,50,102,58,84,68,70,80,60,94],1.5,1.0,{e:'taper',la:.45});
v('gg-pecherzowe-gorne','H',.8,[62,98,60,106],.7,.55,{e:'taper'});
v('t-zaslonowa','H',.82,[140,54,122,66,102,78,84,90,68,98,62,101],1.2,1.0,{e:'cut',b1:.6,la:.5});
v('t-nasieniowodu-t-maciczna','H',.9,[140,60,126,74,112,88,102,100],.8,.6,{e:'taper',la:.6});
v('t-pecherzowa-dolna','H',.95,[140,66,126,84,112,100,96,116,84,124],1.0,.75,{e:'taper',la:.55});
v('t-odbytnicza-srodkowa','H',1,[144,64,138,72,134,79],.9,.7,{e:'taper'});
v('t-posladkowa-dolna','H',1,[157,64,161,78,163,100],1.7,1.6,{e:'cut',b1:.6});
v('t-sromowa-wewnetrzna','H',1,[151,70,148,86,142,100,134,112,126,120,116,128,104,138,90,146,76,152,64,156],1.4,1.0,{gh:[.3,.5],la:.62});
v('t-odbytnicza-dolna','H',.6,[122,134,124,146,122,156],.7,.55,{e:'taper'});
v('t-kroczowa','H',.74,[104,148,100,158,94,166],.75,.55,{e:'taper'});
v('t-opuszki-pracia','H',.84,[88,152,84,158],.65,.55,{e:'taper',z:1});
v('t-cewki-moczowej','H',.9,[74,156,70,160],.55,.5,{e:'taper',z:1});
v('t-gleboka-pracia','H',1,[58,158,50,160,42,161],.65,.5,{e:'taper',z:1});
v('t-grzbietowa-pracia','H',.97,[60,150,48,148,36,150,22,154],.7,.55,{e:'taper',z:1});

/* ----- I: dłoń lewa od strony dłoniowej (palce w dół, kciuk po prawej); łuk głęboki pod ścięgnami (głębiej i bliżej nadgarstka) ----- */
org('I','skin',[38,-22,38,0,34,40,32,80,30,110,30,124,31,150,33,170,36,182,41,186,46,183,49,172,50,150,51,132,53,150,54,175,57,190,62,195,67,193,70,180,71,155,72,134,74,132,75,155,76,180,79,195,85,200,91,197,94,182,95,158,96,134,97,132,98,152,99,174,102,188,107,191,112,187,114,172,115,150,116,128,118,116,126,124,134,134,141,140,147,139,150,132,149,120,144,106,138,90,132,74,128,60,124,40,120,20,118,0,118,-22],
  {D:14,a:.95,z:-9,grooves:[[[40,96,60,98,80,102,98,100],2,1.4],[[56,74,76,80,96,76,112,70],2,1.4],[[112,60,116,80,122,96],2,1.4]]});
org('I','muscle',[112,56,134,70,142,92,128,100,112,86],{D:5,a:.55,z:-8});org('I','muscle',[34,60,48,58,50,96,40,104,32,88],{D:5,a:.55,z:-8});
v('t-promieniowa','I',null,[106,-4,108,24,112,36,120,46,126,56,122,64,112,66],1.8,1.5,{e0:'open',e:'open',gh:[.55,.95],lab:1,la:.12});
v('t-promieniowa--g-dloniowa-nadgarstka','I',.22,[100,28,90,30,80,32],.5,.45,{e:'taper'});
v('g-dloniowa-powierzchowna','I',.3,[113,42,112,56,110,70,108,78],.7,.6,{e:'open',z:1});
v('t-promieniowa--g-grzbietowa-nadgarstka','I',.55,[116,48,100,46,86,46],.55,.5,{back:1});
v('tt-grzbietowe-srodrecza','I',.66,[99,56,99,80,99,104,99,118],.5,.4,{back:1,lab:1,la:.5});
v('tt-grzbietowe-srodrecza','I',1,[84,54,80,80,78,104,77,120],.5,.4,{back:1,nolab:1});
v('tt-grzbietowe-srodrecza','I',1,[78,50,70,58,64,80,59,104,57,118],.5,.4,{back:1,nolab:1});
v('tt-grzbietowe-palcow','I',1,[101,126,102,138],.4,.3,{back:1,e:'taper'});
v('tt-grzbietowe-palcow','I',1,[97,126,93,138],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@1',[79,128,81,140],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@1',[75,128,70,140],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@2',[59,126,60,138],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@2',[55,126,49,136],.4,.3,{back:1,e:'taper',nolab:1});
v('t-grzbietowa-i-srodrecza','I',.85,[128,72,131,90,133,106],.55,.5,{back:1});
v('t-glowna-kciuka','I',.95,[118,78,126,92,134,106,140,120],.75,.55,{e:'taper'});
v('t-promieniowa-wskaziciela','I',.2,[116,90,113,108,112,128,112,150,112,178],.55,.4,{e:'taper',la:.5});
v('luk-dloniowy-gleboki','I','c',[100,64,86,63,72,63,60,62],1.2,1.0,{e:'open',la:.5,z:-2});
v('tt-dloniowe-srodrecza','I',.18,[96,76,96,92,96,108],.5,.4,{e:'taper',z:-2});
v('tt-dloniowe-srodrecza','I',.48,[74,76,74,92,74,108],.5,.4,{e:'taper',z:-2});
v('tt-dloniowe-srodrecza','I',.8,[54,76,54,92,53,106],.5,.4,{e:'taper',z:-2});
v('luk-dloniowy-gleboki--gg-przeszywajace','I',.12,[99,70,101,70],.45,.45,{e:'cut',b1:.6,z:-2});
v('t-lokciowa','I',null,[56,-4,57,22,58,36,60,48],1.9,1.8,{e0:'open',e:'open',lab:1,la:.3});
v('t-lokciowa--g-dloniowa-nadgarstka','I',.55,[62,30,72,32,80,33],.5,.45,{e:'taper'});
v('g-dloniowa-gleboka','I',.85,[56,52,56,58,60,62],.7,.65,{e:'open',z:-2});
v('t-lokciowa--g-grzbietowa-nadgarstka','I',.45,[52,30,46,38,42,46],.55,.5,{back:1});
v('luk-dloniowy-powierzchowny','I','c',[60,60,62,72,68,80,78,84,90,85,100,83,108,78],1.3,1.0,{e:'open',la:.5,z:1});
v('tt-dloniowe-wspolne-palcow','I',.17,[57,90,54,106,53,122],.8,.65,{e:'open',z:1});
v('tt-dloniowe-wspolne-palcow','I',.42,[74,98,73,110,73,122],.8,.65,{e:'open',z:1});
v('tt-dloniowe-wspolne-palcow','I',.66,[94,98,95,110,95,122],.8,.65,{e:'open',z:1});
[['1',[50,132,46,152,45,178],1],['1',[56,132,56,152,56,184],0],['1@1',[70,132,68,152,66,186],0],['1@1',[76,132,77,152,78,190],0],['1@2',[92,132,92,152,92,190],0],['1@2',[98,132,100,152,102,186],0]].forEach(function(q){
  v('tt-dloniowe-wlasciwe-palcow','I',q[0],q[1],.55,.4,{e:'taper',z:1,nolab:!q[2],lab:q[2],la:.6})});

/* ----- J: stopa lewa – grzbiet (po lewej, paluch po lewej) i podeszwa (po prawej, paluch po prawej); pięta u góry ----- */
org('J','skin',[34,0,24,14,22,26,24,50,26,80,24,108,22,128,22,150,26,168,34,176,44,176,50,168,52,150,54,140,56,156,58,170,63,176,69,174,71,160,70,142,72,140,74,154,76,166,80,170,85,168,86,154,85,140,87,138,89,150,91,160,95,163,99,160,99,146,98,134,100,132,102,142,104,152,108,155,112,151,111,138,108,124,112,100,110,70,104,40,106,24,100,8,92,0],
  {D:14,a:.95,z:-9});
org('J','skin',[204,0,222,4,234,16,238,34,236,54,232,74,236,96,242,116,246,130,248,150,244,168,236,176,226,176,220,168,218,150,216,140,214,156,212,170,207,176,201,174,199,160,200,142,198,140,196,154,194,166,190,170,185,168,184,154,185,140,183,138,181,150,179,160,175,163,171,160,171,146,172,134,170,132,168,142,166,152,162,155,158,151,159,138,162,124,160,100,162,70,166,40,172,18,186,4],
  {D:14,a:.95,z:-9});
ot('J','fat',[48,-4,46,40,42,80,40,120,38,150],1.6,1.3,{e0:'open',e1:'round',z:-7,a:.9});
org('J','muscle',[238,40,242,70,246,100,248,126,240,124,232,98,230,70,232,44],{D:4,a:.55,z:-8});
org('J','muscle',[162,60,170,58,172,90,170,120,164,124,160,96],{D:4,a:.55,z:-8});
v('t-grzbietowa-stopy','J',null,[60,-6,58,20,54,44,50,66,46,86,44,96],1.6,1.4,{e0:'open',e:'open',lab:1,la:.42});
v('tt-przysrodkowe-stepu','J',.35,[46,38,36,40,28,44],.55,.45,{e:'taper',la:.6});
v('tt-przysrodkowe-stepu','J',.5,[44,52,36,56,28,60],.5,.4,{e:'taper'});
v('t-boczna-stepu','J',.3,[66,30,80,32,94,38,104,46],.75,.55,{e:'taper',la:.6});
v('g-zatoki-stepu','J',.18,[66,20,76,22,84,26],.5,.45,{e:'taper'});
v('t-lukowata','J',.72,[60,74,74,74,88,78,100,84],.8,.6,{e:'open',la:.55});
v('tt-grzbietowe-srodstopia','J',.15,[64,90,64,110,64,130],.5,.4,{e:'open',la:.6});
v('tt-grzbietowe-srodstopia','J',.5,[80,92,80,112,80,130],.5,.4,{e:'open'});
v('tt-grzbietowe-srodstopia','J',.85,[95,96,95,114,95,130],.5,.4,{e:'open'});
v('tt-grzbietowe-palcow-stopy','J',1,[62,138,61,150],.35,.3,{e:'taper',la:.5});
v('tt-grzbietowe-palcow-stopy','J',1,[67,138,70,150],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@1',[78,138,78,148],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@1',[83,138,87,146],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@2',[93,136,94,146],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@2',[98,136,103,142],.35,.3,{e:'taper',nolab:1});
v('t-grzbietowa-i-srodstopia','J',.97,[46,110,46,124,47,136],.55,.45,{e:'taper',la:.6});
v('g-podeszwowa-gleboka','J',1,[44,100,45,104],.75,.75,{e:'cut',b1:.7,nosh:1});
v('t-piszczelowa-tylna','J',null,[242,-6,236,10,230,22],2.1,2.0,{e0:'open',e:'open',lab:1,la:.4});
v('t-podeszwowa-przysrodkowa','J',1,[232,40,234,64,236,90,238,112],1.1,.8,{e:'open',la:.4});
v('t-podeszwowa-przysrodkowa--g-powierzchowna','J',.5,[240,86,244,110,246,134],.55,.45,{e:'taper',la:.6});
v('t-podeszwowa-przysrodkowa--g-gleboka','J',.7,[230,96,226,112,222,128],.55,.45,{e:'taper',la:.6});
v('t-podeszwowa-boczna','J',1,[222,30,208,44,194,58,184,72,176,86],1.4,1.3,{la:.45});
v('luk-podeszwowy','J','c',[180,92,192,95,206,95,218,93,226,90],1.2,1.0,{e:'open',la:.5});
v('tt-podeszwowe-srodstopia','J',.1,[180,104,179,120],.5,.4,{e:'open',la:.6});
v('tt-podeszwowe-srodstopia','J',.38,[194,106,194,124],.5,.4,{e:'open'});
v('tt-podeszwowe-srodstopia','J',.66,[208,106,209,126],.5,.4,{e:'open'});
v('tt-podeszwowe-srodstopia','J',.9,[222,102,224,120],.5,.4,{e:'open'});
v('tt-podeszwowe-palcow','J',1,[175,132,173,146],.4,.3,{e:'taper',la:.5});
v('tt-podeszwowe-palcow','J',1,[182,132,180,146],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@1',[190,136,187,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@1',[197,136,196,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@2',[205,138,203,152],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@2',[213,138,212,152],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@3',[221,134,220,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@3',[230,134,233,152],.4,.3,{e:'taper',nolab:1});
v('luk-podeszwowy--gg-przeszywajace','J','.5',[206,99,207,103],.45,.45,{e:'cut',b1:.6});

/* ================= OTOCZENIE TABLIC: blady rysunek tego, co leży wokół (kości, narządy, zarys) – bez podpisów ================= */
/* gruba łamana jako zamknięty kontur (do zarysów kropkowanych i bladych pasm) */
function band(P,r0,r1){var L=[],Rr=[],n=P.length>>1,i;for(i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],l=Math.hypot(dx,dy)||1,r=r0+(r1-r0)*i/(n-1||1);
  L.push(R1(P[2*i]-dy/l*r),R1(P[2*i+1]+dx/l*r));Rr.unshift(R1(P[2*i]+dy/l*r),R1(P[2*i+1]-dx/l*r))}
  for(i=0;i<Rr.length;i+=2)L.push(Rr[i],Rr[i+1]);return L}

/* ----- A: kręgi szyjne z boku (trzony za tętnicami szyjnymi, wyrostki kolczyste z tyłu), wyrostek sutkowaty i rylcowaty, zęby, ślinianka przyuszna i m. mostkowo-obojczykowo-sutkowy (zarys) ----- */
(function(){
  cx('A','bone',[150,166,160,163,168,166,190,164,206,168,204,174,188,174,166,174,152,172],{z:-8.7,D:4,a:.55});
  cx('A','bone',[156,162,160,152,164,152,166,164,170,176,169,190,151,191,150,178],{z:-8.6,D:5,a:.55});
  cx('A','bone',[169,176,182,175,206,176,214,184,206,188,184,186,170,188],{z:-8.65,D:4,a:.5});
  [[147,194],[145,212],[145,230],[147,248]].forEach(function(q,i){var x=q[0],y=q[1];
    cx('A','bone',[x,y,x+20,y-1,x+21,y+14,x+1,y+15],{z:-8.6,D:4,a:.55});
    cx('A','bone',[x+20,y+1,x+34,y,x+56+i*2,y+6+i,x+54+i*2,y+11+i,x+34,y+13,x+20,y+12],{z:-8.65,D:4,a:.48})});
  cx('A','bone',[190,148,202,151,205,164,198,176,191,164],{z:-7.9,D:4,a:.7});
  cxt('A','bone',[175,150,168,162,160,176],1.3,.5,{z:-7.8,a:.7,e1:'taper'});
  var g=[[[58,168,90,167,122,167],1,.7]];for(var x=66;x<121;x+=8)g.push([[x,160,x,176],1,.5]);
  cx('A','bone',[56,160,90,158,122,159,124,176,90,177,58,176],{z:-6.4,D:3,a:.6,gl:.5,grooves:g});
  org('A','ph',[146,118,170,116,186,148,184,178,170,198,150,200,140,176,142,140],{z:-1});
  org('A','ph',band([200,160,176,196,150,232,128,270],7,10),{z:-1});
})();

/* ----- B: zarys usuniętych: łuku jarzmowego i gałęzi żuchwy; szczęka z zębami, oczodół, trzon żuchwy, przewód słuchowy ----- */
(function(){
  cx('B','bone',[-44,44,-20,40,0,48,6,90,-44,90],{z:-9.5,D:10,a:.55});
  org('B','hole',[-44,-6,-16,-8,-4,4,-2,30,-8,40,-26,42,-44,40],{z:-9,D:6,a:.55});
  org('B','hole',ell(-8,52,2.2,1.8,0,8),{z:-8.9,D:1,a:.6});
  var gu=[[[-42,92,-6,92,32,92],1,.6]],gl=[[[-42,100,20,100,64,100],1,.6]],x;for(x=-36;x<32;x+=9)gu.push([[x,86,x,96],1,.6]);for(x=-36;x<64;x+=9)gl.push([[x,96,x,104],1,.6]);
  cx('B','bone',[-44,86,0,86,30,86,34,90,32,96,-44,96],{z:-6.4,D:3,a:.65,gl:.5,grooves:gu});
  cx('B','bone',[-44,96,30,96,64,96,66,100,64,104,-44,104],{z:-6.35,D:3,a:.65,gl:.5,grooves:gl});
  org('B','bone',[-44,104,0,104,40,104,62,104,68,110,70,128,68,140,-44,140],{z:-6,D:8,a:.85});
  org('B','hole',[69,103,75,103,75,108,69,108],{D:1.2,z:-5.9});org('B','hole',ell(24,117,2.4,2,0,8),{D:1,z:-5.9});
  org('B','ph',[62,104,58,78,54,54,52,38,60,40,70,50,82,48,90,40,98,44,98,70,98,96,94,122,88,140,72,140,68,120],{z:-5});
  org('B','ph',[-40,30,0,30,40,32,96,36,106,42,102,48,40,44,0,42,-40,42],{z:-5});
  org('B','hole',ell(114,40,5,6,0,10),{z:-8.8,D:3,a:.7});
})();

/* ----- C: nerwy czaszkowe (kikuty) przy pniu mózgu, ciało suteczkowate, lejek ----- */
(function(){function m(P){return P.map(function(v,i){return i%2?v:130-v})}
  [[[61,68,56,62,52,58],1.1],[[51,73,46,72,42,70],.6],[[53,82,46,81,40,80],1.6],[[62,94,61,88,60,84],.6],[[53,93,47,95,42,96],1.1],[[55,102,48,105,43,107],.9],[[60,106,56,111,53,114],.7]].forEach(function(q){
    cxt('C','nerve',q[0],q[1],q[1]*.9,{z:-7.2,a:.6,e0:'open',e1:'round'});cxt('C','nerve',m(q[0]),q[1],q[1]*.9,{z:-7.2,a:.6,e0:'open',e1:'round'})});
})();

/* ----- D (układ autorski: przyśrodkowo po lewej, przód u góry; rysowane w lustrze): sitowie z blaszką sitową i opuszką węchową,
   mięśnie oka, nerw wzrokowy do skrzyżowania, płat skroniowy w dole środkowym ----- */
(function(){
  cx('D','bone',[-6,-12,10,-10,16,8,18,40,24,72,16,88,-6,90],{z:-9.5,D:6,a:.45});
  [[6,14],[8,30],[10,46],[12,62]].forEach(function(q){org('D','hole',ell(q[0],q[1],2.2,3,0,8),{z:-9.3,D:1,a:.4})});
  cxt('D','nerve',[4,-10,5,20,7,50,10,74],2.2,1.6,{z:-9.2,a:.45});
  cxt('D','nerve',[37,82,28,94,14,104,-6,110],2.6,2.6,{z:-8.2,a:.5,e0:'open',e1:'open'});
  cxt('D','muscle',[40,80,44,52,46,30,48,14],3.6,4.4,{z:-8.4,a:.3,e0:'round',e1:'round'});
  cxt('D','muscle',[52,80,66,56,78,30,84,18],2.8,3.2,{z:-8.4,a:.3});
  cxt('D','muscle',[34,80,28,56,24,34,26,18],2.8,3.2,{z:-8.4,a:.3});
  cx('D','brain',[66,86,102,80,104,112,72,112,60,100],{z:-9.6,D:8,a:.4});
  cx('D','skin',[0,-14,100,-14,100,-2,60,2,30,2,0,-2],{z:-9.7,D:4,a:.4});
})();

/* ----- E: zarys usuniętych: łuku aorty (przechodzi tu w aortę zstępującą), serca i płuc ----- */
(function(){
  org('E','ph',band([102,128,104,92,116,64,134,54,148,62,152,80],12,11),{z:2});
  org('E','ph',[70,120,110,104,160,108,200,126,214,170,196,228,150,248,100,240,66,212,58,166],{z:2});
  org('E','ph',[110,4,70,10,30,40,8,100,2,180,6,250,60,236,100,200,108,120],{z:2});
  org('E','ph',[160,4,200,10,236,40,254,100,258,180,254,250,200,236,166,200,160,120],{z:2});
})();

/* ----- F: kręgosłup (Th11–L4), odnogi przepony z więzadłem łukowatym pośrodkowym, nerki i nadnercza (zarys – leżą za trzustką i żołądkiem), okrężnica poprzeczna ----- */
(function(){
  [[-28,-2],[2,32],[36,66],[70,97],[104,131],[138,165],[172,199]].forEach(function(q,i){var w=i<3?16:19,t=i<3?24:36;
    cx('F','bone',[118-w,q[0],118+w,q[0],118+w+2,q[0]+6,118+t,q[0]+8,118+t+1,q[0]+14,118+w+2,q[0]+16,118+w,q[1],118-w,q[1],118-w-2,q[0]+16,118-t-1,q[0]+14,118-t,q[0]+8,118-w-2,q[0]+6],{z:-34,D:6,a:.4})});
  cxt('F','mus',[106,-24,104,20,102,70,100,120,98,160],6.5,3,{z:-11,a:.55,e1:'taper'});
  cxt('F','mus',[131,-24,133,20,135,70,136,110],5.5,2.6,{z:-11,a:.55,e1:'taper'});
  cxt('F','mus',[104,62,118,57,132,62],2.2,2.2,{z:-9.5,a:.6});
  var kL=[156,26,184,22,206,40,214,80,208,122,190,148,168,150,158,130,154,100,148,84,154,64,156,44],kR=kL.map(function(v,i){return i%2?v+14:236-v});
  cx('F','kidney',kR,{z:-33,D:12,a:.45});
  org('F','ph',kL,{z:-4.6});org('F','ph',[154,56,156,34,164,20,178,14,184,22,174,30,164,44,160,60],{z:-4.6});
  org('F','ph',kR,{z:-4.6});org('F','ph',[86,40,80,22,70,14,58,18,54,30,64,36,76,44],{z:-4.6});
  cxt('F','gut',[30,196,80,190,130,184,180,180,226,172,262,150],11,10,{z:-31,a:.35,e0:'open',e1:'open'});
})();

/* ----- G: kręgosłup lędźwiowy i kość krzyżowa (zarys), trzustka (zarys za krezką okrężnicy), okrężnica zstępująca, talerze biodrowe ----- */
(function(){
  [[14,46],[54,86],[94,126],[134,166],[174,206]].forEach(function(q){org('G','ph',[112,q[0],154,q[0],158,(q[0]+q[1])/2,154,q[1],112,q[1],108,(q[0]+q[1])/2],{z:-4})});
  org('G','ph',[108,214,158,214,170,240,154,276,134,290,112,276,96,240],{z:-4});
  org('G','ph',[60,30,78,14,100,4,132,6,170,-4,220,-14,262,-22,270,-12,250,0,214,10,178,22,150,30,126,38,98,44,84,58,72,74,60,70,54,52],{z:-4});
  cxt('G','gut',[302,52,306,90,308,140,306,190,300,230,284,262,262,282],10,9,{z:-6.5,a:.45,e0:'open',e1:'open'});
  cx('G','bone',[-4,200,20,190,40,200,46,230,40,262,20,284,-4,284],{z:-9,D:8,a:.35});
  cx('G','bone',[318,186,296,190,280,206,276,240,286,270,318,284],{z:-9,D:8,a:.35});
})();

/* ----- K: talerz biodrowy lewy, krawędź prawego mięśnia lędźwiowego, wyższa część nerki ----- */
(function(){
  cx('K','bone',[96,214,118,186,154,168,206,160,214,256,112,262,100,240],{z:-12,D:10,a:.4});
  cx('K','muscle',[-10,-24,8,-24,14,60,16,140,8,200,-10,200],{z:-10.5,D:5,a:.4});
  cx('K','kidney',[128,-30,168,-34,178,-10,176,10,140,8,128,-10],{z:-9,D:6,a:.5});
})();

/* ----- H (układ autorski: przód po lewej; rysowane w lustrze): L5 i promontorium, m. lędźwiowy wzdłuż t. biodrowej zewnętrznej, więzadło pachwinowe,
   nasieniowód, dźwigacz odbytu (zarys) ----- */
(function(){
  cx('H','bone',[146,-18,196,-24,204,0,198,16,160,20,150,6],{z:-9.5,D:6,a:.45});
  cx('H','muscle',band([170,-14,140,20,104,42,64,66,30,82,-4,92],7,9),{z:-8.9,D:5,a:.38});
  cxt('H','fat',[-4,78,14,92,30,104],2.4,2.4,{z:-6,a:.55});
  cxt('H','ure',[14,90,36,80,62,80,84,92,94,110,92,124],1.3,1.3,{z:.4,a:.6});
  org('H','ph',[44,140,90,128,140,118,164,128,150,148,110,164,64,168],{z:-6});
})();

/* ----- I: kości nadgarstka (8), śródręcza i paliczki; dalsze końce kości przedramienia; troczek zginaczy (zarys) ----- */
(function(){var A={a:.55,e0:'round',e1:'round',sh:0,z:-8.5},B={z:-8.6,D:3,a:.55,hatch:CXH,sh:0};
  ot('I','bone',[110,-22,110,4,112,24],9,11,mg(A,{e0:'open'}));org('I','bone',[100,22,118,20,124,34,120,36,104,32],B);
  ot('I','bone',[54,-22,54,4,54,20],6,6.5,mg(A,{e0:'open'}));org('I','bone',[44,22,58,20,62,28,52,32,46,32],B);
  [[[98,34,112,30,120,38,118,50,108,52,98,44]],[[80,32,96,32,98,44,92,48,80,46]],[[62,36,78,34,80,46,72,50,62,48]],[[48,40,58,38,60,48,52,52,46,48]],
   [[110,52,122,50,126,60,118,66,110,62]],[[98,52,110,52,110,64,100,64]],[[82,48,96,50,98,66,90,70,82,66]],[[62,50,80,48,82,66,70,68,62,62]]].forEach(function(q){org('I','bone',q[0],B)});
  [[118,62,134,96,3.6],[104,64,106,124,3.2],[90,68,86,128,3.3],[72,68,64,126,3],[60,62,44,120,2.8]].forEach(function(q){ot('I','bone',[q[0],q[1],q[2],q[3]],q[4]*.85,q[4],A)});
  [[[136,100,143,122],[144,125,147,137]],[[106,128,107,154],[107,157,107,174],[107,177,107,189]],[[86,132,85,160],[85,163,85,181],[85,184,85,197]],
   [[64,130,63,156],[63,159,62,176],[62,179,62,192]],[[44,124,42,146],[42,149,41,163],[41,166,41,183]]].forEach(function(F){F.forEach(function(q,j){ot('I','bone',q,2.8-j*.45,2.4-j*.45,A)})});
  org('I','ph',[50,36,120,30,124,52,54,58],{z:-1});
})();

/* ----- J: kości stopy od grzbietu (lewo) i od podeszwy (prawo, bladziej): skokowa, piętowa, łódkowata, sześcienna, klinowate, śródstopie, paliczki ----- */
(function(){function S(P){return P.map(function(v,i){return i%2?v:274-v})}
  function bones(X,a){var B={z:-8.6,D:3,a:a,hatch:CXH,sh:0},A={a:a,e0:'round',e1:'round',sh:0,z:-8.5};
    ot('J','bone',X([42,-24,42,-4,40,10]),7,6.5,mg(A,{e0:'open'}));ot('J','bone',X([96,-24,98,0,100,16]),4,4.5,mg(A,{e0:'open'}));
    org('J','bone',X([66,-14,92,-12,106,6,106,30,102,52,88,56,78,40,72,20]),B);
    org('J','bone',X([46,8,74,6,84,16,82,32,70,40,60,44,48,40,42,26]),B);
    org('J','bone',X([36,44,60,42,64,52,58,58,38,58,32,52]),B);
    org('J','bone',X([76,52,98,50,104,60,100,74,80,74,74,62]),B);
    org('J','bone',X([30,60,46,60,46,76,32,78]),B);org('J','bone',X([48,62,58,62,58,76,48,76]),B);org('J','bone',X([60,62,72,62,72,76,60,76]),B);
    [[38,80,38,126,4],[54,80,56,130,2.8],[68,80,72,130,2.6],[82,78,88,128,2.5],[98,76,104,124,2.5]].forEach(function(q){ot('J','bone',X([q[0],q[1],q[2],q[3]]),q[4]*.9,q[4],A)});
    [[[38,130,37,150],[36,154,35,170]],[[57,134,58,149],[58,152,59,161],[59,164,60,170]],[[73,134,75,148],[75,151,76,158],[76,161,77,166]],[[89,132,91,144],[91,147,92,154],[92,157,93,160]],[[105,128,106,138],[106,141,106,147],[106,150,106,152]]].forEach(function(F){
      F.forEach(function(q,j){ot('J','bone',X(q),(j?2:2.6)-(F.length>2?.2:0)+(F===null?0:0)*0,(j?1.7:2.2),A)})})}
  bones(function(P){return P},.5);bones(S,.32);
})();

/* ----- głowa na rycinie całego ciała: naczynia twarzy (wystąpienia dodatkowe; główne na tablicy A) ----- */
v('t-twarzowa','body',.45,[41,224,39,214,33,203,26,192,20,179,16,163,13,147,12,133],1.15,.65,{e:'taper',lab:1,la:.55});
v('t-skroniowa-powierzchowna','body',1,[55,186,62,176,68,164,72,150,74,134,74,118,72,100,67,82,60,66],1.2,.7,{e:'taper',lab:1,la:.45});
R.glowa=[-130,50,150,370];R.glowaW=[-130,-60,680,400];R.kgW=[60,290,1050,1110];R.kg=[90,290,640,1000];R.klatka=[-160,300,170,620];R.brzuch=[-150,540,170,800];R.miednica=[-170,700,180,960];R.kd=[-40,820,240,1790];
return {F:F,V:V,O:O,R:R};
})();
