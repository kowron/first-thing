
/* ===== Układ oddechowy – trzeci układ ryciny (system 'o'). Umowa: work_mapa/odd/ODD_CONTRACT.md.
   Dane: DO (data/mapa_odd.json), rysunek: MTLO.X (tools/app_mapa_odd_layout.js) – oba wstawia asm.sh; bez nich DO=null i ten plik nic nie robi.
   Nowe prymitywy obok rur naczyń: obszary (A – wielokąt z kreskowaniem, zagnieżdżone: płuco › płat › segment), rury (T), linie (L – szczeliny,
   granice, linie rzutu) i znaczniki (M – otwory, ujścia). Wszystkie trafiają do ITEMS (kolejność malowania jak narządy i naczynia), mają cień
   w trybach innych układów, trafienia z przechodzeniem w głąb (kolejne stuknięcie w to samo miejsce: płat → segment), podpisy z poziomem szczegółów,
   własne podświetlenie (ostry kontur + ciepła poświata papieru, reszta cofa się) i panel z położeniem, częściami, czynnością i naczyniami. ===== */
var HASO=false,NODD=0,ROOTO=null,OX={items:[],by:{},last:null,px:{}};
(function(){
if(typeof DO!=='object'||!DO||!DO.drzewo||typeof MTLO!=='object'||!MTLO||!MTLO.X||!MTLO.X.length)return;
var dup=[];(function w(n){if(BY[n.id])dup.push(n.id);(n.c||[]).forEach(w)})(DO.drzewo);
if(dup.length){try{console.warn('mapa: układ oddechowy pominięty – powtórzone id: '+dup.slice(0,5).join(', '))}catch(_){}return}

/* ---------- 1. węzły ---------- */
function fullO(s){return full(s).replace(/(^|[\s(\/])mm\. /g,'$1mięśnie ').replace(/(^|[\s(\/])m\. /g,'$1mięsień ')}
function prepO(n,p,dep){n.p=p||null;n.c=n.c||[];n.g=false;n.w=0;n.r=n.r||(p?p.r:'odd');n.dep=dep;n.full=fullO(n.n);n.sys='o';n.ox=1;n.rp=p||null;n.pg=n.s||(p?p.pg:'')||'';n.art=false;
  BY[n.id]=n;n.ord0=ALL.length;ALL.push(n);NODD++;n.key=norm(n.full)+' | '+norm(n.la);n.key0=fold0(n.n)+' '+fold0(n.la);n.c.forEach(function(c){prepO(c,n,dep+1)})}
ROOTO=DO.drzewo;prepO(ROOTO,null,0);NODD--;
(DO.regiony||[]).forEach(function(r){if(!REGN[r.id])REGN[r.id]=r.n});
HASO=MTLO.X.some(function(a){return BY[a[1]]&&BY[a[1]].ox});if(!HASO)return;
SYSL.push('o');SYSN.o='Oddechowy';
var TYPN={narzad:'narząd',czesc:'część',linia:'linia',otwor:'otwór',chrzastka:'chrząstka',naczynia:'naczynia',sciana:'ściana',malzowina:'małżowina',przewod:'przewód',
  obszar:'obszar',zatoka:'zatoka',staw:'staw',wiezadlo:'więzadło',blona:'błona',jama:'jama',miesien:'mięsień','grupa-m':'mięśnie',oskrzele:'oskrzele','oskrzele-seg':'oskrzele segmentowe',
  plat:'płat',segment:'segment oskrzelowo-płucny',bruzda:'wycisk',powierzchnia:'powierzchnia',tetnica:'tętnica',zyla:'żyła',zachylek:'zachyłek','linia-or':'linia orientacyjna',droga:'drogi oddechowe',
  brzeg:'brzeg',kat:'kąt',kosc:'kość',warstwa:'warstwa',gruczoly:'gruczoły',fald:'fałd',wezly:'węzły chłonne',powiez:'powięź','grupa-t':'tętnice',drzewo:'drzewo'};

/* ---------- 2. barwy i style ---------- */
var OS={},OL={};
XH.colors=XH.colors||[];XH.colors.push(function(el,g,pal){var od=g('--mt-odd','#3f8676'),dd=g('--mt-odd-deep','#24594d'),sf=C.surf;
  C.ODD=mixc(od,sf,.15);C.ODD2=mixc(od,sf,.32);C.pa.o=pal(od,dd,C.ODD,C.ODD2);C.pa.o.eng=cs(mixc(dd,[42,36,32],.55));
  var T={LUNGO:mixc([214,178,168],sf,.34),CART:mixc([150,190,200],sf,.36),MUCO:mixc([214,128,112],sf,.22),OLFO:mixc([226,190,92],sf,.34),MUSO:mixc([196,118,96],sf,.30),
    LIGO:mixc([206,196,166],sf,.42),SKINO:mixc([226,198,170],sf,.42),MUCD:mixc([168,92,82],sf,.30),CAVO:mixc(od,sf,.05),PLEO:mixc([120,170,190],sf,.20),AIRO:mixc([110,160,175],sf,.16),BONEO:mixc([214,196,160],sf,.30),FATO:mixc([217,164,65],sf,.22),NODEO:mixc([128,150,96],sf,.30),GLANDO:mixc([222,176,150],sf,.30),AIRWO:mixc([214,206,186],sf,.30)};
  /* segmenty: ten sam numer – ta sama jasna barwa w obu płucach */
  var SG=[[150,180,120],[214,178,110],[130,170,210],[226,150,120],[178,150,206],[196,202,110],[214,140,160],[110,190,180],[170,170,110],[140,150,190]];
  SG.forEach(function(c,i){T['SEG'+(i+1)]=mixc(c,sf,.52)});for(var k in T){C[k]=T[k];C.s[k]=cs(T[k])}
  C.s.ODD=cs(C.ODD);C.s.OINK=cs(dd);C.s.OENG=C.pa.o.eng;C.s.OGL=cs(dd,.22);C.s.OGF=cs(mixc(od,mixc(sf,C.paper,.5),.05))});
/* style obszarów: fill – klucz barwy; hatch – warstwy kreskowania; sw – grubość konturu (cień/światło); D – głębokość kopuły (ułamek boku);
   flat – bez kopuły; hid – kontur kropkowany (za narządem); sec – przekrój (kreskowanie skośne gęste) */
OS={lung:{fill:'LUNGO',D:.33,base:.02,gain:.9,ao:.3,hatch:[{ang:-38,sp:3.1,ampK:.25,lo:.42,lo2:.34,wmax:.75,op:.5}],sw:[.45,1.05],cop:.9,big:1},
  lobe:{fill:'LUNGO',D:.25,base:.0,gain:.85,ao:.25,hatch:[{ang:-38,sp:3.3,ampK:.2,lo:.46,lo2:.38,wmax:.7,op:.45}],sw:[.45,1.0],cop:.85,big:1},
  seg:{fill:'SEG',D:.18,base:.0,gain:.7,ao:.18,hatch:[{ang:-40,sp:3.6,ampK:.15,lo:.5,lo2:.42,wmax:.6,op:.4}],sw:[.4,.85],cop:.8},
  cart:{fill:'CART',D:.28,base:.02,gain:1.1,ao:.28,hatch:[{ang:-32,sp:2.5,ampK:.35,lo:.22,lo2:.16,wmax:1.15,op:.8}],sw:[.6,1.55],cop:1,sh:.5},
  mus:{fill:'MUSO',D:.22,base:.03,gain:1.05,ao:.22,hatch:[{ang:-60,sp:2.2,ampK:.25,lo:.26,lo2:.2,wmax:1.15,op:.78}],sw:[.6,1.5],cop:1,sh:.4,fib:1},
  muc:{fill:'MUCO',D:.2,base:.02,gain:.95,ao:.3,hatch:[{ang:-36,sp:2.8,ampK:.35,lo:.32,lo2:.25,wmax:1.0,op:.6}],sw:[.45,1.0],cop:.9},
  olf:{fill:'OLFO',D:.15,base:.0,gain:.8,ao:.2,hatch:[{ang:-36,sp:3.0,ampK:.25,lo:.4,lo2:.32,wmax:.8,op:.55}],sw:[.4,.9],cop:.85},
  lig:{fill:'LIGO',D:.12,base:.0,gain:.75,ao:.15,hatch:[{ang:-20,sp:2.4,ampK:.1,lo:.36,lo2:.3,wmax:.7,op:.55}],sw:[.4,.85],cop:.85},
  cav:{fill:'CAVO',D:.1,base:.0,gain:.6,ao:.1,hatch:[],sw:[.35,.7],cop:.7,dash:[1.3,2.4],fa:.6},
  sinus:{fill:'AIRO',D:.12,base:.0,gain:.6,ao:.25,hatch:[{ang:-38,sp:3.4,ampK:.2,lo:.34,lo2:.27,wmax:.7,op:.45}],sw:[.45,.95],cop:.9,fa:.55},
  sec:{fill:'BONEO',D:.06,base:.3,gain:.2,ao:0,hatch:[{ang:45,sp:1.9,ampK:0,lo:.1,lo2:null,wmax:.55,op:.6}],sw:[.5,1.0],cop:.9},
  air:{fill:'AIRO',D:.18,base:.04,gain:.9,ao:.3,hatch:[{ang:-38,sp:2.6,ampK:.3,lo:.3,lo2:.24,wmax:1.0,op:.65}],sw:[.45,1.0],cop:.9},
  pleura:{fill:'PLEO',D:.08,base:.0,gain:.6,ao:.1,hatch:[{ang:30,sp:3.4,ampK:0,lo:.3,lo2:.25,wmax:.55,op:.45}],sw:[.35,.8],cop:.85},
  rec:{fill:'PLEO',D:.06,base:.06,gain:.5,ao:0,hatch:[{ang:45,sp:2.2,ampK:0,lo:.05,lo2:null,wmax:.45,op:.5}],sw:[.35,.75],cop:.8,dash:[2.2,1.6]},
  concha:{fill:'MUCO',D:.3,base:.06,gain:1.25,ao:.35,hatch:[{ang:-34,sp:2.3,ampK:.45,lo:.24,lo2:.18,wmax:1.2,op:.82}],sw:[.6,1.55],cop:1,sh:.6},
  meat:{fill:'MUCD',D:.12,base:.32,gain:.6,ao:.2,hatch:[{ang:-36,sp:2.1,ampK:.2,lo:.28,lo2:.22,wmax:.9,op:.7}],sw:[.4,.9],cop:.8},
  hole:{fill:'HOLE',D:.4,base:.25,gain:1.0,ao:0,inv:1,hatch:[{ang:-32,sp:2.1,ampK:0,lo:.3,wmax:1.0,op:.7}],sw:[.5,1.0],cop:.95},
  hid:{fill:'CAVO',D:.1,base:0,gain:.5,ao:.1,hatch:[],sw:[.35,.7],cop:.75,dash:[1.2,2.2],fa:.18},
  ves:{fill:null,D:.2,base:.03,gain:1.0,ao:.2,hatch:[{ang:-40,sp:2.5,ampK:.3,lo:.3,lo2:.22,wmax:1.0,op:.6}],sw:[.45,1.0],cop:.95},
  airw:{fill:'AIRWO',D:.22,base:.02,gain:.9,ao:.2,hatch:[{ang:-24,sp:2.2,ampK:.2,lo:.3,lo2:.24,wmax:.9,op:.55}],sw:[.6,1.4],cop:1},
  node:{fill:'NODEO',D:.32,base:.04,gain:1.15,ao:.3,hatch:[{ang:-40,sp:1.7,ampK:.3,lo:.24,lo2:.18,wmax:1,op:.75}],sw:[.55,1.25],cop:1,sh:.35},
  gland:{fill:'GLANDO',D:.25,base:.03,gain:1.0,ao:.2,hatch:[{ang:-50,sp:1.6,ampK:.4,lo:.26,lo2:.2,wmax:.9,op:.7}],sw:[.45,1.0],cop:.95},
  fat:{fill:'FATO',D:.2,base:.04,gain:.9,ao:.2,hatch:[{ang:-36,sp:2.6,ampK:.4,lo:.34,lo2:.28,wmax:.8,op:.5}],sw:[.45,1.0],cop:.9},
  mem:{fill:'PLEO',D:.06,base:.06,gain:.5,ao:0,hatch:[],sw:[.4,.9],cop:.95},
  nose:{fill:'SKINO',fa:.55,D:.35,base:-.02,gain:1.05,ao:.3,hatch:[{ang:-38,sp:2.6,ampK:.45,lo:.28,lo2:.22,wmax:1.0,op:.7}],sw:[.5,1.1],cop:.95,sh:.4}};
/* style linii: w – szerokość (px ekranu przy kz=1, rośnie z przybliżeniem do wmax), dash, halo – papierowa obwódka */
OL={fiss:{w:1.05,wmin:1.1,wmax:2.6,halo:1,a:.95},border:{w:.9,wmin:1.0,wmax:2.2,dash:[5,3],a:.95,halo:1},lung:{w:.8,wmin:.9,wmax:2,a:.9},
  hidden:{w:.7,wmin:.8,wmax:1.6,dash:[2.2,2.2],a:.8},proj:{w:.5,wmin:.7,wmax:1.3,dash:[7,3,1.5,3],a:.75,ink:'eng'},groove:{w:.9,wmin:1,wmax:2.4,a:.85,dash:[3,1.8]},
  edge:{w:1.2,wmin:1.2,wmax:3,a:.95,halo:1},lig:{w:1.6,wmin:1.4,wmax:3.4,a:.9,cas:1},
  wall:{w:1.1,wmin:1.0,wmax:2.6,a:.95},segb:{w:.7,wmin:.8,wmax:1.7,dash:[4,2.4],a:.8,halo:1},septum:{w:.45,wmin:.55,wmax:1.1,a:.6},ves:{w:.9,wmin:.9,wmax:2.2,a:.95,halo:1}};

/* ---------- 3. wystąpienia (budowane razem ze światem: hook 'items') ---------- */
function pip(pg,x,y){var c=false,n=pg.length>>1;for(var i=0,j=n-1;i<n;j=i++){var xi=pg[2*i],yi=pg[2*i+1],xj=pg[2*j],yj=pg[2*j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function pathOfPts(P,closed){var Q=new Path2D();Q.moveTo(P[0],P[1]);for(var k=2;k<P.length;k+=2)Q.lineTo(P[k],P[k+1]);if(closed)Q.closePath();return Q}
function segD(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy,t=l2?clamp(((px-ax)*dx+(py-ay)*dy)/l2,0,1):0;return Math.hypot(ax+dx*t-px,ay+dy*t-py)}
function anchorOf(pg,bb){/* punkt wewnątrz wielokąta możliwie daleko od brzegu (siatka 9×9, potem 7×7 wokół najlepszego) */
  function score(x,y){if(!pip(pg,x,y))return -1;var d=1e9;for(var i=0;i<pg.length;i+=2){var j=(i+2)%pg.length,e=segD(x,y,pg[i],pg[i+1],pg[j],pg[j+1]);if(e<d)d=e}return d}
  var best=[(bb[0]+bb[2])/2,(bb[1]+bb[3])/2],bs=score(best[0],best[1]),w=bb[2]-bb[0],h=bb[3]-bb[1],i,j;
  for(i=1;i<10;i++)for(j=1;j<10;j++){var x=bb[0]+w*i/10,y=bb[1]+h*j/10,s=score(x,y);if(s>bs){bs=s;best=[x,y]}}
  for(var r=0;r<2;r++){var sw=w/(10*(r+2)),sh=h/(10*(r+2)),b0=best.slice();for(i=-3;i<=3;i++)for(j=-3;j<=3;j++){var x2=b0[0]+i*sw,y2=b0[1]+j*sh,s2=score(x2,y2);if(s2>bs){bs=s2;best=[x2,y2]}}}
  return best}
/* ostre narożniki obszaru: o.cn = indeksy wierzchołków (zdublowany wierzchołek = zerowa styczna w krzywej Catmulla-Roma → narożnik) */
function cnDup(P,cn){if(!cn||!cn.length)return P;var S={},o=[],i;cn.forEach(function(q){S[q]=1});for(i=0;i<P.length;i+=2){o.push(P[i],P[i+1]);if(S[i>>1])o.push(P[i],P[i+1])}return o}
function mkItem(a,j){var k=a[0],n=BY[a[1]],f=FR[a[2]];if(!n||!n.ox){try{console.warn('mapa: układ oddechowy – nieznane id '+a[1])}catch(_){}return null}
  if(!f)throw new Error('mapa: brak ramki '+a[2]+' dla '+a[1]);
  var o=a[6]||{},P=ptsW(f,a[3]),it={ox:1,n:n,f:f,k:k,o:o,ix:j,z:o.z!=null?o.z:0};
  if(k==='A'){var pg=o.raw?P:resample(cr(cnDup(P,o.cn),true,Math.min(1.2,o.st||1.2)*f.s),Math.max(.12,(o.st||1.2)*f.s),true),S=OS[o.s||'lobe']||OS.lobe,ar=Math.abs(area(pg)),bo={};
    for(var q in S)bo[q]=S[q];bo.D=(o.D!=null?o.D*f.s:Math.max(3,Math.sqrt(ar)*(S.D||.2)));if(o.grooves)bo.grooves=o.grooves.map(function(G){return [ptsW(f,G[0]),G[1]*f.s,G[2]*f.s]});
    it.S=S;it.pg=pg;it.B=new Blob(pg,bo);it.bb=it.B.bb;it.P=it.B.body;it.ar=ar;it.sz=Math.sqrt(ar);
    it.anc=o.la&&o.la.length===2?F2W(f,o.la[0],o.la[1]):anchorOf(pg,it.bb);it.draw=drawA;it.ghost=ghostA}
  else if(k==='T'){var T=new Tube(P,a[4]*f.s,a[5]*f.s,{e0:o.e0||'round',e1:o.e1||'round',b0:o.b0,b1:o.b1});it.TB=T;it.bb=T.bb;it.P=T.body;it.len=T.len;it.sz=T.len;it.draw=drawT;it.ghost=ghostT}
  else if(k==='L'){var pl=o.raw?P:resample(cr(P,!!o.closed,.8*f.s),Math.max(.4,.8*f.s),!!o.closed);it.pl=pl;it.P=pathOfPts(pl,!!o.closed);it.bb=bbOf(pl,2);var L=0;for(var i=2;i<pl.length;i+=2)L+=Math.hypot(pl[i]-pl[i-2],pl[i+1]-pl[i-1]);
    it.len=L;it.sz=L;it.LS=OL[o.s||'fiss']||OL.fiss;it.draw=drawL;it.ghost=ghostL}
  else if(k==='M'){it.x=P[0];it.y=P[1];it.r=(a[4]||1.6)*f.s;it.ry=it.r*(o.ry||1);it.rot=o.rot||0;it.bb=[it.x-it.r-2,it.y-it.ry-2,it.x+it.r+2,it.y+it.ry+2];it.sz=it.r*2;it.draw=drawM;it.ghost=function(){}}
  else return null;
  it.samp=sampO;return it}
/* elementy kontekstu z rysunku tętnic zastąpione przez ten rysunek (lista do usunięcia przy scalaniu: work_mapa/odd/MERGE.md) */
var HIDE=[function(it,a){return it.f.id==='body'&&it.tube&&it.kind==='bone'&&a[2][0]===0&&(a[2][1]===272||a[2][1]===364)},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='lung'},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='ph'&&Math.abs(Math.abs((it.bb[0]+it.bb[2])/2)-43)<6&&Math.abs((it.bb[1]+it.bb[3])/2-406)<10},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='bone'&&a[2].length>=12&&a[2][0]===0&&(a[2][1]===237||a[2][1]===267)}];
/* narządy kontekstu przyciemniane TYLKO w trybie Oddechowy (komórki okna malowane są dla bieżącego trybu – zmiana trybu podnosi MSW w znaczniku wersji
   i przemalowuje widok, 40_view.js): tarczyca przed tchawicą, serce przed wnękami */
var DIMO=[[function(it){var b=it.bb,f=it.f;if(f.id!=='body'||it.kind!=='kidney'||!b)return false;var cx=((b[0]+b[2])/2-f.x)/f.s,cy=((b[1]+b[3])/2-f.y)/f.s;return Math.abs(cx)<6&&Math.abs(cy-275)<16},.22],
  [function(it){return it.f.id==='body'&&it.kind==='heart'},.32],
  [function(it){var b=it.bb;return it.f.id==='body'&&it.tube&&(it.kind==='bone'||it.kind==='ure')&&it.z>=-44.5&&it.z<=-43.5&&b&&b[1]>290&&b[3]<640&&Math.abs((b[0]+b[2])/2)<150},.55],
  [function(it){var b=it.bb;return it.f.id==='body'&&!it.tube&&it.kind==='bone'&&it.z===-43&&b&&b[1]>300&&b[3]<560},.6]];
function dimDraw(m){return function(ctx,kz,dpr,clip,tz){var o=this.o,a=o.a;if(sysNow()==='o')o.a=(a==null?1:a)*m;try{drawOrgan(ctx,this,kz,dpr,clip,this.ix)}finally{o.a=a}}}
/* kółka tablic: w trybie Oddechowy tylko tablice tego układu; w trybach Tętnice/Żyły tablice oddechowe ukryte (ich rycina bez zmian) */
XH.ring=XH.ring||[];XH.ring.push(function(f){var s=sysNow(),n=f.key&&BY[f.key];if(!n)return;if(s==='o'&&!n.ox)return false;if((s==='a'||s==='v')&&n.ox)return false});
XH.items=XH.items||[];XH.items.push(function(IT){var n0=IT.length;OX.hidden=[];OX.dim=[];
  IT.forEach(function(it){if(!it.org||it.draw)return;for(var h=0;h<DIMO.length;h++)if(DIMO[h][0](it)){it.draw=dimDraw(DIMO[h][1]);OX.dim.push(it.ix);break}});
  IT.forEach(function(it){if(!it.org||!MTL.O[it.ix])return;var a=MTL.O[it.ix];for(var h=0;h<HIDE.length;h++)if(HIDE[h](it,a)){it.o.kmin=1e9;it.o.ph=1;OX.hidden.push(it.ix);break}});
  MTLO.X.forEach(function(a,j){var it=mkItem(a,j);if(!it)return;it.ord=IT.length;
    it.zz=it.z+(it.k==='A'?it.n.dep*.0004:it.k==='L'?.03:it.k==='M'?.04:.02)+j*1e-6;IT.push(it);OX.items.push(it);(OX.by[it.n.id]=OX.by[it.n.id]||[]).push(it)});
  OX.n=IT.length-n0;OX.grid=null});

/* ---------- 4. rysowanie ---------- */
function visO(it,kz,tz){var o=it.o;if(o.k0&&kz<o.k0)return false;if(!tz&&o.k1&&kz>o.k1)return false;return true}
/* LOD: element o progu o.k0 wchodzi płynnie w przedziale [k0, 1.41·k0] (≈ jeden poziom kafli, poziomy co √2) */
function lodA(it,kz){var k0=it.o.k0;if(!k0)return 1;var t=(kz-k0)/(.41*k0);return t>=1?1:t<=0?0:t*t*(3-2*t)}
function sysNow(){return RSYS||ST.sys}
function palO(it){return it.o.ink==='a'?C.pa.a:it.o.ink==='v'?C.pa.v:C.pa.o}
function fillO(it){var S=it.S,k=it.o.fill||S.fill;if(k==='SEG')k='SEG'+(it.n.nr||((it.n.dep%10)+1));if(it.o.ink)return palO(it).fill;return C.s[k]||k||palO(it).fill}
function drawA(ctx,kz,dpr,clip,tz){var it=this,o=it.o,S=it.S,B=it.B,K=palO(it);if(!visO(it,kz,tz))return;var a0=ctx.globalAlpha,all=sysNow()==='all'&&S.big?.72:1;
  ctx.globalAlpha=a0*(o.a!=null?o.a:S.a||1)*all*lodA(it,kz);
  if(S.sh&&!o.nosh){var d2=(B.o.D*.12+2/kz)*S.sh;drawShadow(ctx,B.body,SHD[0]*d2,SHD[1]*d2,kz,dpr,.55)}
  ctx.fillStyle=fillO(it);if(S.fa!=null||o.fa!=null){var a1=ctx.globalAlpha;ctx.globalAlpha=a1*(o.fa!=null?o.fa:S.fa);ctx.fill(B.body);ctx.globalAlpha=a1}else ctx.fill(B.body);
  if(S.hatch&&S.hatch.length&&!o.nohatch&&kz*it.sz>14){var cc=[clip[0],clip[1],clip[2],clip[3]];ctx.save();ctx.clip(B.body);
    S.hatch.forEach(function(H,j){var R=new Runs(),H2={};for(var q in H)H2[q]=H[q];H2.amp=(H.ampK||0)*B.o.D;if(o.hang!=null)H2.ang=o.hang+j*60;B.hatchInto(R,H2,kz,cc,it.ix*7+j);strokeRuns(ctx,R,o.ink?K.ink:C.s.OENG,H.op||1,kz)});
    ctx.restore()}
  if(S.fib&&o.fib){ctx.save();ctx.clip(B.body);ctx.strokeStyle=o.ink?K.ink:C.s.OENG;ctx.globalAlpha*=.38;ctx.lineWidth=.55/kz;
    /* włókna: ścieżka niezależna od kz – budowana raz na element (jak it.GP), nie w każdej komórce */
    var P2=it.FP;if(!P2){P2=it.FP=new Path2D();o.fib.forEach(function(L){var w=ptsW(it.f,L),p=cr(w,false,.8);P2.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)P2.lineTo(p[i],p[i+1])})}ctx.stroke(P2);ctx.restore()}
  if(B.o.grooves&&kz*B.o.D>4){ctx.save();ctx.clip(B.body);ctx.strokeStyle=C.s.OENG;ctx.globalAlpha*=.55;ctx.lineCap='round';ctx.lineWidth=.8*EW/kz;
    (it.GP||(it.GP=B.o.grooves.map(function(G){return pathOfPts(cr(G[0],false,.6),false)}))).forEach(function(P){ctx.stroke(P)});ctx.restore()}
  if(o.noc){}
  else if(S.dash||o.hid){ctx.save();ctx.setLineDash((S.dash||[1.2,2.2]).map(function(d){return d/kz}));ctx.lineWidth=.9/kz;ctx.strokeStyle=o.ink?K.ink:C.s.OINK;ctx.globalAlpha*=.8;ctx.stroke(B.body);ctx.restore()}
  else strokeRuns(ctx,B.contour(S.sw[0],S.sw[1]),o.ink?K.ink:C.s.OINK,S.cop||.95,kz);
  if(it.n.nr&&o.nr!==0&&!tz&&kz*it.sz>34){var fs=clamp(it.sz*kz*.2,10,24)/kz,p=it.anc;ctx.save();ctx.font='600 '+fs.toFixed(3)+'px '+SER;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.lineJoin='round';ctx.strokeStyle=cs(C.paper,.85);ctx.lineWidth=3/kz;ctx.strokeText(it.n.nr,p[0],p[1]);ctx.fillStyle=C.s.OINK;ctx.fillText(it.n.nr,p[0],p[1]);ctx.restore()}
  ctx.globalAlpha=a0}
function drawT(ctx,kz,dpr,clip,tz){var it=this,o=it.o,T=it.TB,K=palO(it);if(!visO(it,kz,tz))return;var rpx=T.rmax*kz,cl=tubeClass(T.rm*kz),a0=ctx.globalAlpha;ctx.globalAlpha=a0*(o.a!=null?o.a:1)*lodA(it,kz);
  if(T.rm*kz<.95){ctx.save();ctx.lineCap='round';ctx.strokeStyle=K.ink;ctx.lineWidth=Math.max(1.25,T.rm*kz*2+.5)/kz;ctx.stroke(pathOfPts(axisOf(T),false));ctx.restore();ctx.globalAlpha=a0;return}
  if(o.hid){ctx.save();ctx.globalAlpha*=.5;ctx.fillStyle=K.fill;ctx.fill(T.body);ctx.restore();ctx.save();ctx.setLineDash([3/kz,2.2/kz]);ctx.lineWidth=.85/kz;ctx.strokeStyle=K.ink;ctx.globalAlpha*=.8;ctx.stroke(T.body);ctx.restore();ctx.globalAlpha=a0;return}
  if(rpx>=2&&!o.nosh){var d=(T.rm*.55+1.2/kz*2)*(o.sh!=null?o.sh:1);drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kz,dpr,.85)}
  ctx.fillStyle=o.fill?(C.s[o.fill]||o.fill):K.fill;ctx.fill(T.body);
  if(cl.sp){var R=new Runs(),cc=[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax];T.rings(R,cl.sp*ES/kz,2.1*ES/kz,cc,cl.P);if(cl.lg)T.longs(R,cc,cl.P);ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,K.ink,o.ink?1:.85,kz);ctx.restore()}
  else{var s=T.streak();ctx.save();ctx.clip(T.body);ctx.globalAlpha*=.42;ctx.fillStyle=K.ink;ctx.fill(s.sh);ctx.restore()}
  strokeRuns(ctx,T.contour(cl.w[0],cl.w[1]),K.ink,1,kz);if(T.e1==='cut')drawCut(ctx,T,kz,cl,K);ctx.globalAlpha=a0}
function axisOf(T){if(T._ax)return T._ax;var o=[];for(var i=0;i<T.n;i++)o.push(T.X[i],T.Y[i]);return T._ax=o}
function lineW(it,kz){var L=it.LS;return clamp(L.w*Math.sqrt(kz)*(it.o.w||1),L.wmin*(it.o.w||1),L.wmax*(it.o.w||1))/kz}
function drawL(ctx,kz,dpr,clip,tz){var it=this,o=it.o,L=it.LS;if(!visO(it,kz,tz))return;var w=lineW(it,kz),K=palO(it),ink=L.ink==='eng'?C.s.eng:(o.ink?K.ink:C.s.OINK);ctx.save();ctx.globalAlpha*=lodA(it,kz);ctx.lineCap=o.dash||L.dash?'butt':'round';ctx.lineJoin='round';
  if(L.halo||L.cas){ctx.strokeStyle=cs(C.paper,L.cas?.9:.7);ctx.lineWidth=w+(L.cas?1.6:2.2)/kz;ctx.stroke(it.P)}
  var ds=o.dash||L.dash;if(ds)ctx.setLineDash(ds.map(function(d){return d/kz}));ctx.strokeStyle=L.cas?(o.ink?K.fill:C.s.LIGO):ink;ctx.globalAlpha*=L.a*(o.a||1);ctx.lineWidth=w;ctx.stroke(it.P);
  if(L.cas){ctx.setLineDash([]);ctx.globalAlpha=1;ctx.strokeStyle=ink;ctx.lineWidth=.6/kz;ctx.stroke(it.P)}ctx.restore()}
function drawM(ctx,kz,dpr,clip,tz){var it=this,o=it.o;if(!visO(it,kz,tz))return;var r=Math.max(it.r,(o.dot?1.8:2.6)/kz),ry=r*(it.ry/it.r);ctx.save();ctx.globalAlpha*=lodA(it,kz);ctx.translate(it.x,it.y);ctx.rotate(it.rot*Math.PI/180);
  if(o.dot){ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fillStyle=C.s.OINK;ctx.fill()}
  else{ctx.beginPath();ctx.ellipse(0,0,r+1.1/kz,ry+1.1/kz,0,0,7);ctx.fillStyle=cs(C.paper,.75);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,r,ry,0,0,7);ctx.fillStyle=cs(mixc(C.pa.o.deep,[30,26,22],.4));ctx.fill();
    ctx.beginPath();ctx.ellipse(-r*.18,-ry*.22,r*.55,ry*.5,0,0,7);ctx.fillStyle=cs(mixc(C.pa.o.deep,[20,16,14],.75));ctx.fill();ctx.lineWidth=.9/kz;ctx.strokeStyle=C.s.OINK;ctx.beginPath();ctx.ellipse(0,0,r,ry,0,0,7);ctx.stroke()}
  ctx.restore()}
function ghostA(ctx,kz){var it=this;if(!visO(it,kz))return;ctx.save();ctx.fillStyle=it.o.ink?palO(it).gf:C.s.OGF;ctx.fill(it.B.body);ctx.strokeStyle=it.o.ink?palO(it).gl:C.s.OGL;ctx.lineWidth=.7/kz;ctx.stroke(it.B.body);ctx.restore()}
function ghostT(ctx,kz){var it=this,T=it.TB,K=palO(it);if(!visO(it,kz))return;ctx.save();if(T.rm*kz<.95){ctx.lineCap='round';ctx.strokeStyle=K.gl;ctx.lineWidth=Math.max(.8,T.rm*kz*2)/kz;ctx.stroke(pathOfPts(axisOf(T),false))}
  else{ctx.fillStyle=K.gf;ctx.fill(T.body);ctx.strokeStyle=K.gl;ctx.lineWidth=.75/kz;ctx.stroke(T.body)}ctx.restore()}
function ghostL(ctx,kz){var it=this;if(!visO(it,kz)||it.LS.ink==='eng')return;ctx.save();ctx.strokeStyle=C.s.OGL;ctx.lineWidth=.8/kz;if(it.LS.dash)ctx.setLineDash(it.LS.dash.map(function(d){return d/kz}));ctx.stroke(it.P);ctx.restore()}
/* próbki geometrii do planu cieni (cień wyciszonego układu nigdy nad czynnym) */
function sampO(f){var it=this,S=it._S,i;if(!S){S=it._S=[];
    if(it.k==='A'){var b=it.bb,st=clamp(it.sz/14,2.5,14);for(var x=b[0]+st/2;x<b[2];x+=st)for(var y=b[1]+st/2;y<b[3];y+=st)if(pip(it.pg,x,y))S.push(x,y,st*.75)}
    else if(it.k==='T'){var T=it.TB,step=Math.max(1,Math.round(2/T.st));for(i=0;i<T.n;i+=step)S.push(T.X[i],T.Y[i],T.R[i])}
    else if(it.k==='L'){for(i=0;i<it.pl.length;i+=4)S.push(it.pl[i],it.pl[i+1],1.2)}
    else S.push(it.x,it.y,it.r)}
  for(i=0;i<S.length;i+=3)f(S[i],S[i+1],S[i+2])}

/* ---------- 5. trafienia: siatka, stos obszarów, przechodzenie w głąb ---------- */
var OG=48;
function oGrid(){if(OX.grid)return OX.grid;var G={};OX.items.forEach(function(it){var b=it.bb;for(var x=Math.floor(b[0]/OG);x<=Math.floor(b[2]/OG);x++)for(var y=Math.floor(b[1]/OG);y<=Math.floor(b[3]/OG);y++)(G[x+','+y]=G[x+','+y]||[]).push(it)});return OX.grid=G}
function inFrame(it,wx,wy){var f=it.f;if(!f.plate)return true;var b=f.bb,g=5/V.k;return wx>=b[0]+g&&wx<=b[2]-g&&wy>=b[1]+g&&wy<=b[3]-g}
function oCands(wx,wy,k,kz,tol){var G=oGrid(),L=G[Math.floor(wx/OG)+','+Math.floor(wy/OG)]||[],R=tol/k,out=[];
  /* sąsiednie komórki dla linii i znaczników przy brzegu komórki */
  var seen={};function add(it,d){if(seen[it.ix]&&seen[it.ix]<=d)return;seen[it.ix]=d;out.push({it:it,d:d})}
  var cells=[L];for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;var M=G[(Math.floor((wx+dx*R)/OG))+','+(Math.floor((wy+dy*R)/OG))];if(M&&cells.indexOf(M)<0)cells.push(M)}
  cells.forEach(function(C2){C2.forEach(function(it){if(it.o.nohit||!act(it.n)||!visO(it,kz)||lodA(it,kz)<=0||!inFrame(it,wx,wy))return;var b=it.bb;if(wx<b[0]-R||wx>b[2]+R||wy<b[1]-R||wy>b[3]+R)return;
    if(it.k==='A'){if(pip(it.pg,wx,wy))add(it,0)}
    else if(it.k==='T'){var T=it.TB,d=1e9;for(var i=1;i<T.n;i++){var e=segD(wx,wy,T.X[i-1],T.Y[i-1],T.X[i],T.Y[i])-Math.max(T.R[i],.5/k);if(e<d)d=e}if(d<R)add(it,Math.max(0,d))}
    else if(it.k==='L'){var pl=it.pl,d2=1e9;for(var j=2;j<pl.length;j+=2){var e2=segD(wx,wy,pl[j-2],pl[j-1],pl[j],pl[j+1]);if(e2<d2)d2=e2}if(d2<R*.8)add(it,d2)}
    else{var d3=Math.hypot(wx-it.x,wy-it.y)-Math.max(it.r,2.6/k);if(d3<R)add(it,Math.max(0,d3))}})});
  return out}
/* wybór: znaczniki > rury > linie (najbliższe), potem obszary: stos od zewnętrznego do najgłębszego; pierwsze stuknięcie – najgłębszy obszar,
   który na ekranie ma co najmniej ~70 px (poziom szczegółów), kolejne stuknięcie w to samo miejsce – poziom głębiej (po najgłębszym – od nowa) */
function oPick(wx,wy,k,kz,tol,mode,sx,sy){var C2=oCands(wx,wy,k,kz,tol);if(!C2.length)return null;
  var pt=C2.filter(function(c){return c.it.k!=='A'});if(pt.length){var pr={M:0,T:1,L:2};pt.sort(function(a,b){return a.d*k+pr[a.it.k]*2-(b.d*k+pr[b.it.k]*2)});var b=pt[0];return {n:b.it.n,it:b.it,kind:b.it.k,d:b.d*k}}
  var st=[];C2.forEach(function(c){var n=c.it.n,e=null;for(var i=0;i<st.length;i++)if(st[i].n===n)e=st[i];if(!e)st.push({n:n,ar:c.it.ar,it:c.it});else if(c.it.ar>e.ar){e.ar=c.it.ar}});
  st.sort(function(a,b){return a.n.dep-b.n.dep||b.ar-a.ar});var nodes=st.map(function(e){return e.n}),now=performance.now(),sel=ST.sel&&BY[ST.sel],i=nodes.indexOf(sel),target=null,L=OX.last;
  if(mode==='tap'&&i>=0&&L&&Math.hypot(sx-L[0],sy-L[1])<30&&now-L[2]<15000&&L[3].indexOf(sel)>=0)target=nodes[(i+1)%nodes.length];
  else{target=nodes[0];for(var j=nodes.length-1;j>=0;j--){if(Math.sqrt(st[j].ar)*k>=70){target=nodes[j];break}}}
  if(mode==='tap')OX.last=[sx,sy,now,nodes];
  var ti=null;st.forEach(function(e){if(e.n===target)ti=e.it});return {n:target,it:ti,kind:'A',stack:nodes,d:0}}
OX.pick=oPick;

/* ---------- 6. wystąpienia węzła; złożone węzły (bez własnych) – części ---------- */
function instOf(n){if(!n)return [];if(OX.by[n.id])return OX.by[n.id];var o=[];n.c.forEach(function(c){o=o.concat(instOf(c))});return o}
function descItems(n){var o=(OX.by[n.id]||[]).slice();n.c.forEach(function(c){o=o.concat(descItems(c))});return o}
OX.inst=instOf;
function drawnO(n){return instOf(n).length>0}
function itemC(it){if(it.k==='A')return it.anc;if(it.k==='M')return [it.x,it.y];var b=it.bb;return [(b[0]+b[2])/2,(b[1]+b[3])/2]}
function nearestItem(L){var s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2),best=L[0],bd=1e18;L.forEach(function(it){var p=itemC(it),d=Math.hypot(p[0]-c[0],p[1]-c[1]);if(d<bd){bd=d;best=it}});return best}
/* do przelotu: wystąpienie pokazane najwięcej (tablica, największy zarys w świecie) */
function bestItem(n){var L=instOf(n),best=L[0],bs=-1;L.forEach(function(it){var b=it.bb,s=(b[2]-b[0])*(b[3]-b[1])*(it.f.plate?1.6:1)*(it.f.key===n.id?3:1);if(s>bs){bs=s;best=it}});return best}

/* ---------- 7. wybór, przelot, panel (opakowania funkcji silnika – bez zmian w ich plikach) ---------- */
var flyToNode0=flyToNode;flyToNode=function(n,I){if(!n||!n.ox)return flyToNode0(n,I);var it=I&&I.ox?I:bestItem(n);if(!it)return;uiRects();
  var b=it.bb.slice();descItems(n).forEach(function(q){if(q.f!==it.f)return;var c=q.bb;b[0]=Math.min(b[0],c[0]);b[1]=Math.min(b[1],c[1]);b[2]=Math.max(b[2],c[2]);b[3]=Math.max(b[3],c[3])});
  var w=b[2]-b[0],h=b[3]-b[1],m=Math.max(w,h)*.35+6;b=[b[0]-m,b[1]-m,b[2]+m,b[3]+m];var c=camFor(b,30,it.f.plate?Math.max(2.4,it.f.s*2.2):5);
  /* r6: przelot kończy się na poziomie, na którym element jest narysowany w pełni (LOD: k0 – wejście płynne do 1,41·k0, k1 – znika);
     na wąskim ekranie (telefon, arkusz) dopasowanie ramki dawało przybliżenie poniżej k0 – wybrany segment nie był widoczny */
  var o=it.o,kq=c.k;if(o.k0)kq=Math.max(kq,Math.pow(2,Math.ceil(2*Math.log(1.41*o.k0)/Math.LN2-1e-9)/2));if(o.k1)kq=Math.min(kq,Math.pow(2,Math.floor(2*Math.log(o.k1)/Math.LN2+1e-9)/2));
  if(kq!==c.k){var s=V.safe,cx=(it.bb[0]+it.bb[2])/2,cy=(it.bb[1]+it.bb[3])/2;c={k:kq,tx:(s[0]+s[2])/2-cx*kq,ty:(s[1]+s[3])/2-cy*kq}}flyTo(c)};
var keepVisible0=keepVisible;keepVisible=function(n){if(!n||!n.ox)return keepVisible0(n);uiRects();var it=nearestItem(instOf(n));if(!it)return;var p=itemC(it),q=w2s(p[0],p[1]),s=V.safe,m=30;
  if(q[0]>s[0]+m&&q[0]<s[2]-m&&q[1]>s[1]+m&&q[1]<s[3]-m)return;var dx=clamp(q[0],s[0]+m*2,s[2]-m*2)-q[0],dy=clamp(q[1],s[1]+m*2,s[3]-m*2)-q[1];flyTo({k:V.k,tx:V.tx+dx,ty:V.ty+dy},380)};
var nearInst0=nearInst;nearInst=function(n){return n&&n.ox?nearestItem(instOf(n)):nearInst0(n)};
var homeInst0=homeInst;homeInst=function(n){return n&&n.ox?instOf(n)[0]:homeInst0(n)};
var selInFrame0=selInFrame;selInFrame=function(f){var n=ST.sel&&BY[ST.sel];if(n&&n.ox)return instOf(n).some(function(it){return it.f===f});return selInFrame0(f)};
var selSet0=selSet;selSet=function(){selSet0();for(var id in SELSET){var n=BY[id];if(n&&n.ox&&OX.px[id])OX.px[id].forEach(function(p){SELSET[p.id]=SELSET[id]})}};
var hitUnder0=hitUnder;hitUnder=function(x,y,typ){var I=hitUnder0(x,y,typ),w=s2w(x,y),R=oPick(w[0],w[1],V.k,kzOf(V.z),typ==='mouse'?9:17,'press');if(R&&(!I||R.kind!=='A'))return {n:R.n};return I};
/* stuknięcie: podpisy i kółka tablic jak dotąd; naczynie wygrywa z obszarem; znacznik/linia/rura blisko palca wygrywa z naczyniem */
var tapAt0=tapAt;tapAt=function(x,y,type){var o=ovPt(x,y);for(var i=HITS.length-1;i>=0;i--){var r=HITS[i].r;if(o[0]>=r[0]&&o[0]<=r[2]&&o[1]>=r[1]&&o[1]<=r[3])return tapAt0(x,y,type)}
  var w=s2w(x,y),tol=type==='mouse'?9:17,I=hitAt(w[0],w[1],V.k,kzOf(V.z),tol),R=oPick(w[0],w[1],V.k,kzOf(V.z),tol,'tap',x,y);
  if(R&&(!I||(R.kind!=='A'&&R.d<6))){var key=labKey(R.it);if(ST.quiz&&!QR[key]&&LB[key]){QR[key]=1;save()}select(R.n.id,'tap');return}
  if(I)OX.last=null;return tapAt0(x,y,type)};
var hoverAt0=hoverAt;hoverAt=function(x,y,type){hoverAt0(x,y,type);if(type!=='mouse')return;var vh=HOV&&!HOV.ox?HOV:null,w=s2w(x,y),R=oPick(w[0],w[1],V.k,kzOf(V.z),8,'hover');
  if(R&&(!vh||R.kind!=='A')){V.in.style.cursor='pointer';if(R.n!==HOV){HOV=R.n;hvDraw()}}else if(HOV&&HOV.ox&&!R){HOV=null;hvDraw()}};

function nbO(n,cls,pre){return '<button class="mt-ch'+(cls?' '+cls:'')+'" data-mt="go" data-v="'+esc(n.id)+'">'+(pre||'')+esc(n.n)+'</button>'}
function oPanel(n){pan.classList.remove('mt-solo','mt-v');pan.classList.add('mt-o');var la=n.la?trI('<i class="la">'+esc(n.la)+'</i>'):'',h='',ch=pathOf(n).slice(1);
  h+='<div class="mt-ph" data-mt="sheet"><span class="mt-grab" aria-hidden="true"></span><div class="mt-pt"><span class="mt-reg">'+esc(REGN[n.r]||'')+(TYPN[n.typ]?' · '+TYPN[n.typ]:'')+'</span><h2>'+(n.nr?'<span class="mt-nr">'+esc(n.nr)+'</span>':'')+esc(cap(n.full))+'</h2>'+(la?'<p class="mt-la">'+la+'</p>':'')+'</div>'
   +'<button class="mt-pc" data-mt="pclose" aria-label="Zamknij opis">'+XI+'</button></div><div class="mt-pb">';
  if(ch.length>1)h+='<nav class="mt-path" aria-label="Położenie w układzie"><span class="mt-k">Położenie</span><div class="mt-pw">'+ch.map(function(q){return q===n?'<b>'+esc(q.n)+'</b>':nbO(q,'pth')}).join('<i aria-hidden="true">›</i>')+'</div></nav>';
  var L=OX.last,si=L?L[3].indexOf(n):-1;if(si>=0&&L[3].length>1){var nx=L[3][(si+1)%L[3].length];h+='<p class="mt-drill">'+(si<L[3].length-1?'Stuknij to samo miejsce ponownie: <b>'+esc(nx.n)+'</b>':'Stuknij ponownie, aby wrócić do: <b>'+esc(nx.n)+'</b>')+'</p>'}
  if(n.i)h+='<p class="mt-i">'+esc(n.i)+'</p>';
  if(n.cz)h+='<div class="mt-cz"><span class="mt-k">Czynność</span><p>'+esc(n.cz)+'</p></div>';
  if(n.c.length)h+='<div class="mt-brs"><span class="mt-k">'+(n.typ==='plat'?'Segmenty':n.typ==='oskrzele'&&n.c[0].nr?'Oskrzela segmentowe':'Części')+' <b>'+n.c.length+'</b></span><div class="mt-bl">'+n.c.map(function(c){return nbO(c,'br',c.nr?'<small>'+esc(c.nr)+'</small> ':'')}).join('')+'</div></div>';
  var xs=(n.x||[]).map(function(id){return BY[id]}).filter(function(q){return q&&(IBY[q.id]||!q.art)});
  if(xs.length)h+='<div class="mt-brs mt-xr"><span class="mt-k">Naczynia na mapie <b>'+xs.length+'</b></span><div class="mt-bl">'+xs.map(function(q){return '<button class="mt-ch br xs" data-mt="go" data-v="'+esc(q.id)+'"><i class="mt-dot '+q.sys+'" aria-hidden="true"></i>'+esc(q.n)+'</button>'}).join('')+'</div></div>';
  h+='<div class="mt-act">';var fs=[];instOf(n).forEach(function(it){if(it.f.plate&&fs.indexOf(it.f)<0)fs.push(it.f)});
  fs.forEach(function(f){var kn=BY[f.key];h+='<button class="mt-b pl" data-mt="plate" data-v="'+esc(f.id)+'">Tablica '+esc(f.id)+(kn?': '+esc(f.t||kn.n):'')+'</button>'});
  h+='<button class="mt-b" data-mt="show">Pokaż na rycinie</button>';if(n.c.length)h+='<button class="mt-b" data-mt="q1">Sprawdź się z części</button>';h+='</div>';
  if(n.pg)h+='<p class="mt-src">'+(I.book||'')+'<span>'+esc(DO.zrodlo||'Bochenek')+', s. '+esc(n.pg)+'</span></p>';h+='</div>';
  var keepFull=pan.classList.contains('full')&&pan.getAttribute('data-id')===n.id;pan.hidden=false;pan.innerHTML=h;pan.setAttribute('data-id',n.id);pan.classList.toggle('full',keepFull);pan.scrollTop=0;layoutPan()}
var panel0=panel;panel=function(){if(!pan)return;var n=ST.sel&&BY[ST.sel];if(n&&n.ox){oPanel(n);return}pan.classList.remove('mt-o');panel0();if(!n){var p=pan.querySelector('.mt-intro p');
  if(p&&p.innerHTML.indexOf('oddechow')<0){p.innerHTML=p.innerHTML.replace(/^(<b>\d+ tętnic<\/b>)( i (<b>[^<]+<\/b>))?/,function(m,a,b,c){return a+(c?', '+c:'')+' i <b>'+NODD+' '+plN(NODD,'struktura','struktury','struktur')+' układu oddechowego</b>'}).replace('Dotknij naczynia,','Dotknij naczynia lub narządu,');
    var ul=pan.querySelector('.mt-leg');if(ul)ul.insertAdjacentHTML('beforeend','<li><i class="k3"></i>płat, segment – stuknij to samo miejsce ponownie, aby przejść do części głębszej</li>')}}};
var search0=search;search=function(q){search0(q);var b=root&&$('.mt-res',root),e=b&&$('.mt-nores',b);if(e)e.textContent='Brak takiej nazwy na mapie'};
var build0=build;build=function(){build0();var inp=$('.mt-search input',root);inp.placeholder='Szukaj na mapie…';inp.setAttribute('aria-label','Szukaj naczynia lub części układu oddechowego');
  var rg=$('.mt-regs',root);if(rg)rg.insertAdjacentHTML('beforeend','<button data-mt="reg" data-v="odd" aria-pressed="false" class="mt-rgo">'+esc(REGN.odd||'Układ oddechowy')+'</button>');
  var sw=$('.mt-sys',root);if(sw){sw.classList.add('mt-s'+(SYSL.length+1));$$('button',sw).forEach(function(b){var v=b.getAttribute('data-v');b.setAttribute('aria-label',SYSN[v]||'Wszystko')})}};

/* ---------- 8. podpisy: kandydaci z obszarów, linii, znaczników i rur; jeden podpis na węzeł i grupę widoku (domyślnie: ramkę) ---------- */
function labKey(it){if(!it)return null;if(it.lk)return it.lk;var n=it.n,g=it.f.id+(it.o.lg||'');OX.g0=OX.g0||{};if(!OX.g0[n.id])OX.g0[n.id]=g;
  if(OX.g0[n.id]===g)return it.lk=n.id;var id=n.id+'@'+g;if(!BY[id]){var p=Object.create(n);p.id=id;BY[id]=n;OX.pn=OX.pn||{};OX.pn[id]=p;(OX.px[n.id]=OX.px[n.id]||[]).push(p)}return it.lk=id}
function labNode(it){var k=labKey(it);return k===it.n.id?it.n:OX.pn[k]}
function spine(it){if(it.LI)return it.LI;var X=[],Y=[],R=[],st=1,i;
  if(it.k==='T'){it.LI={f:it.f,o:{la:typeof it.o.la==='number'?it.o.la:.5},head:{T:it.TB},s0:0,s1:it.TB.len,lab:1};return it.LI}
  if(it.k==='A'){var p=it.anc,h=Math.max(.6,it.sz*.03);st=h;for(i=-2;i<=2;i++){X.push(p[0]+i*h);Y.push(p[1]);R.push(0)}}
  else if(it.k==='M'){for(i=-2;i<=2;i++){X.push(it.x+i*it.r*.2);Y.push(it.y);R.push(it.r)}st=it.r*.2||.2}
  else{var pl=it.pl,L=resample(pl,1*it.f.s,false);st=1*it.f.s;for(i=0;i<L.length;i+=2){X.push(L[i]);Y.push(L[i+1]);R.push(.5)}}
  var n=X.length,TX=new Float32Array(n),TY=new Float32Array(n);for(i=0;i<n;i++){var a=Math.max(0,i-2),b=Math.min(n-1,i+2),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.hypot(dx,dy)||1;TX[i]=dx/l;TY[i]=dy/l}
  it.LI={f:it.f,o:{la:typeof it.o.la==='number'?it.o.la:.5},head:{T:{X:Float32Array.from(X),Y:Float32Array.from(Y),TX:TX,TY:TY,R:Float32Array.from(R),n:n,st:st}},s0:0,s1:(n-1)*st,lab:1};return it.LI}
/* r6: podpis dopiero, gdy element jest już naprawdę narysowany (lodA ≥ .35) – przy kz = k0 krycie wynosi 0, a podpis wskazywał pustkę */
XH.labs=XH.labs||[];XH.labs.push(function(cand,k,kz,selN){var W=V.W,H=V.H;OX.items.forEach(function(it){var n=it.n,o=it.o;if(o.lab===0||o.nohit||!act(n)||!visO(it,kz)||(lodA(it,kz)<.35&&selN!==n)||(o.lk0&&kz<o.lk0&&selN!==n))return;var b=it.bb;
    if(b[2]*k+V.tx<-40||b[0]*k+V.tx>W+40||b[3]*k+V.ty<-40||b[1]*k+V.ty>H+40)return;
    var sz=it.sz*k,imp=(selN===n?1e6:SELSET[n.id]===1?1e5:SELSET[n.id]===2?5e4:HOV===n?2e4:0)+(it.f.plate&&it.f.key===n.id?3e4:0)+(o.imp||0)-n.dep*6;
    if(it.k==='A'){if(sz<(o.lmin||30)&&imp<5e4)return;imp+=Math.min(sz,320)*.7}else if(it.k==='M'){if(k*it.f.s<(o.lmin||1.1)&&imp<5e4)return;imp+=90}else{if(sz<(o.lmin||26)&&imp<5e4)return;imp+=Math.min(sz,300)*.5}
    if(it.f.plate){var wp=(it.f.bb[2]-it.f.bb[0])*k;if(wp<260&&imp<5e4)return}
    var LN=labNode(it);if(!LN)return;var I2=spine(it);I2.n=LN;cand.push({I:I2,n:LN,imp:imp,L:sz})})});
XH.occ=XH.occ||[];XH.occ.push(function(occ,k,kz,OC){var W=V.W,H=V.H;OX.items.forEach(function(it){if(it.k==='M'&&!it.o.nohit&&act(it.n)&&visO(it,kz)){var mx=it.x*k+V.tx,my=it.y*k+V.ty,mr=Math.max(it.r*k,3)+2;
    if(mx>-20&&my>-20&&mx<W+20&&my<H+20)for(var ga=Math.floor((mx-mr)/OC);ga<=Math.floor((mx+mr)/OC);ga++)for(var gb=Math.floor((my-mr)/OC);gb<=Math.floor((my+mr)/OC);gb++)occ[ga+','+gb]=1;return}
  if((it.k!=='T'&&it.k!=='L')||!act(it.n)||!visO(it,kz))return;var b=it.bb;if(b[2]*k+V.tx<0||b[0]*k+V.tx>W||b[3]*k+V.ty<0||b[1]*k+V.ty>H)return;
  var X,Y,R,n,step;if(it.k==='T'){var T=it.TB;X=T.X;Y=T.Y;R=T.R;n=T.n;step=Math.max(1,Math.round(6/(k*T.st)))}else{X=[];Y=[];for(var i=0;i<it.pl.length;i+=2){X.push(it.pl[i]);Y.push(it.pl[i+1])}n=X.length;R=null;step=Math.max(1,Math.round(6/(k*.8*it.f.s)))}
  for(var j=0;j<n;j+=step){var x=X[j]*k+V.tx,y=Y[j]*k+V.ty,r=R?R[j]*k:2;if(x<-20||y<-20||x>W+20||y>H+20)continue;for(var gx=Math.floor((x-r)/OC);gx<=Math.floor((x+r)/OC);gx++)for(var gy=Math.floor((y-r)/OC);gy<=Math.floor((y+r)/OC);gy++)occ[gx+','+gy]=1}})});

/* ---------- 9. podświetlenie wyboru (warstwa .mt-hl) i najechania (.mt-hv) ---------- */
function shapeFill(c,it,kz){if(it.k==='A')c.fill(it.B.body);else if(it.k==='T')c.fill(it.TB.body);else if(it.k==='M'){c.beginPath();c.arc(it.x,it.y,Math.max(it.r,2.6/V.k)+1.5/V.k,0,7);c.fill()}else{c.save();c.lineWidth=lineW(it,kz)+3/V.k;c.stroke(it.P);c.restore()}}
function outlineOf(it){return it.k==='A'?it.B.body:it.k==='T'?it.TB.body:it.P}
function inWr(it,wr){return bbHit(it.bb,wr)}
function plateGroup(c,it,k,fn){if(it.f.plate){c.save();var r=plateRect(it.f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip();fn();c.restore()}else fn()}
XH.hl=XH.hl||[];XH.hl.push(function(c,cam,sel){if(!sel.ox)return;var mx=HL.mx,my=HL.my,k=cam.k,kz=kzOf(V.z),v=hlVar(),P=PAL(sel),d=HL.d,wr=[(-mx-cam.tx)/k,(-my-cam.ty)/k,(V.W+mx-cam.tx)/k,(V.H+my-cam.ty)/k];
  c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));c.lineJoin='round';c.lineCap='round';
  var SI=instOf(sel).filter(function(it){return visO(it,kz)&&inWr(it,wr)}),SS=descItems(sel),inS={};SS.concat(instOf(sel)).forEach(function(it){inS[it.ix]=1});
  /* 1. zmywka: pozostałe czynne elementy (układ oddechowy i naczynia czynnych układów); wybór i jego części wycięte */
  c.save();c.fillStyle=c.strokeStyle=cs(mixc(mixc(C.paper,[198,192,184],1-v.wc),C.paper,.5));var any=false;
  OX.items.forEach(function(it){if(inS[it.ix]||!act(it.n)||!visO(it,kz)||!inWr(it,wr))return;any=true;plateGroup(c,it,k,function(){shapeFill(c,it,kz)})});
  /* r6: najpierw tani test ramki całej rury (jak washMask w 47_hl.js) – bryła wystąpienia (instBody, budowana na poziom) tylko dla naczyń w widoku */
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz)||!bbHit(I.head.T.bb,wr))return;var b=instBody(I,kz);if(!bbHit(b.bb,wr))return;any=true;plateGroup(c,I,k,function(){c.fill(b.P)})});
  if(any){c.globalCompositeOperation='destination-out';SS.concat(SI).forEach(function(it){if(visO(it,kz)&&inWr(it,wr))plateGroup(c,it,k,function(){shapeFill(c,it,kz)})});
    c.globalCompositeOperation='destination-in';c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(0,0,0,'+v.w+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}
  c.restore();c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));
  /* 2. przodkowie (obszary): cienki kontur – widać, w czym leży wybór */
  pathOf(sel).forEach(function(q){if(q===sel)return;(OX.by[q.id]||[]).forEach(function(it){if(it.k!=='A'||!visO(it,kz)||!inWr(it,wr))return;plateGroup(c,it,k,function(){c.strokeStyle=inkOf(P,.3);c.globalAlpha=.55;c.lineWidth=1.05/k;c.stroke(it.B.body);c.globalAlpha=1})})});
  /* 3. naczynia powiązane (pole x): nalot barwy ich układu – także gdy ich układ jest wyciszony */
  (sel.x||[]).forEach(function(id){(IBY[id]||[]).forEach(function(I){var n=I.n;if(!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var b=instBody(I,kz);if(!bbHit(b.bb,wr))return;var PB=PAL(n),o=instOutline(I,kz);
    plateGroup(c,I,k,function(){c.fillStyle=cs(PB.base,.32);c.fill(b.P);c.strokeStyle=cs(PB.deep,.75);c.lineWidth=(o.thin?1.6:1.1)/k;c.stroke(o.thin?o.A:o.P)})})});
  /* 4. wybór: poświata papieru na zewnątrz, ostry ciemny kontur */
  var se=v.se;SI.forEach(function(it){plateGroup(c,it,k,function(){var path=outlineOf(it),gw=clamp(Math.sqrt(it.sz*k)*1.1+se.gw[0],se.gw[0],se.gw[1]);
    if(it.k==='L'){var w=lineW(it,kz);(se.glow||[[2.3,.42],[1.3,.8]]).forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=w+gw*g[0]/k;c.stroke(path)});c.strokeStyle=inkOf(P,se.ink);c.lineWidth=w*1.6+.6/k;c.setLineDash([]);c.stroke(path);return}
    if(it.k==='M'){var r=Math.max(it.r,2.6/k);c.beginPath();c.arc(it.x,it.y,r+gw*.6/k,0,7);c.fillStyle=glowCol(v,P,.75);c.fill();c.beginPath();c.arc(it.x,it.y,r+1.6/k,0,7);c.strokeStyle=inkOf(P,se.ink);c.lineWidth=1.8/k;c.stroke();return}
    (se.glow||[[2.3,.42],[1.3,.8]]).forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=gw*g[0]/k;c.stroke(path)});
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(path);c.globalCompositeOperation='source-over';c.strokeStyle=inkOf(P,se.ink);c.lineWidth=(se.cw||1.9)/k;c.stroke(path)})});
  /* 5. kółka tablic z wyborem */
  FRL.forEach(function(f){if(!f.rw||!f.plate||!selInFrame(f))return;var q=f.rw,r=q[2];if(!bbHit([q[0]-r,q[1]-r,q[0]+r,q[1]+r],wr))return;
    c.strokeStyle=glowCol(HLV[0],P,.6);c.lineWidth=5/k;c.beginPath();c.arc(q[0],q[1],r,0,7);c.stroke();c.strokeStyle=cs(P.deep,.7);c.lineWidth=1.3/k;c.stroke()});
  return true});
var hvDraw0=hvDraw;hvDraw=function(){if(!(HOV&&HOV.ox))return hvDraw0();if(!hvEnsure())return;var c=HV.c._x,n=HOV;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,HV.c.width,HV.c.height);HV.n=n;HV.cam={k:V.k,tx:V.tx,ty:V.ty};
  if(!act(n)||n.id===ST.sel){HV.c.style.opacity='0';return}var kz=kzOf(V.z),k=V.k,v=hlVar(),P=PAL(n),wr=[-V.tx/k,-V.ty/k,(V.W-V.tx)/k,(V.H-V.ty)/k],any=false;
  c.setTransform(DPR*k,0,0,DPR*k,DPR*V.tx,DPR*V.ty);c.lineJoin='round';c.lineCap='round';
  instOf(n).forEach(function(it){if(!visO(it,kz)||!inWr(it,wr))return;any=true;plateGroup(c,it,k,function(){var path=outlineOf(it);
    if(it.k==='L'){c.strokeStyle=glowCol(v,P,.75);c.lineWidth=lineW(it,kz)+7/k;c.stroke(path);c.strokeStyle=inkOf(P,.4);c.lineWidth=lineW(it,kz)*1.4;c.stroke(path);return}
    if(it.k==='M'){c.beginPath();c.arc(it.x,it.y,Math.max(it.r,2.6/k)+4/k,0,7);c.strokeStyle=inkOf(P,.4);c.lineWidth=1.4/k;c.stroke();return}
    c.strokeStyle=glowCol(v,P,v.se.gc==='hue'?.3:.75);c.lineWidth=8/k;c.stroke(path);c.globalCompositeOperation='destination-out';c.fill(path);c.globalCompositeOperation='source-over';
    c.strokeStyle=inkOf(P,.4);c.globalAlpha=.9;c.lineWidth=1.4/k;c.stroke(path);c.globalAlpha=1})});
  var has=false;for(var id in LB)if(LB[id].n===n||(LB[id].n&&Object.getPrototypeOf(LB[id].n)===n))has=true;
  if(any&&!has){var it=nearestItem(instOf(n).filter(function(q){return inWr(q,wr)}));if(it){var p=itemC(it),q=w2s(p[0],p[1]);c.setTransform(DPR,0,0,DPR,0,0);c.font=labFont();c.textBaseline='middle';
    var x=q[0]+10,y=q[1];c.lineJoin='round';c.strokeStyle=cs(C.paper,.95);c.lineWidth=4;c.strokeText(n.n,x,y);c.fillStyle=P.ink;c.fillText(n.n,x,y)}}
  HV.c.style.opacity=any?'1':'0'};
/* ---------- 10. schemat (55_schem.js) w trybie Oddechowy: korzeń – układ oddechowy; ognisko z kamery – tablica oddechowa w widoku, przegląd
   całości albo obszar oddechowy zajmujący najwięcej widoku (z premią za głębokość w drzewie: płat przed płucem, segment przed płatem) ---------- */
var sxRootFor0=sxRootFor;sxRootFor=function(s){return s==='o'?ROOTO:sxRootFor0(s)};
var sxFocus0=sxFocus;sxFocus=function(){var n=sxFocus0();if(!ST.sel&&n&&!act(n)&&(ST.sys==='o'||n.ox))return sxRootFor(ST.sys);return n};
var sxScore0=sxScore;sxScore=function(){if(ST.sys!=='o')return sxScore0();
  var s=V.safe,k=V.k,kz=kzOf(V.z),wr=[(s[0]-V.tx)/k,(s[1]-V.ty)/k,(s[2]-V.tx)/k,(s[3]-V.ty)/k],va=(wr[2]-wr[0])*(wr[3]-wr[1]),best=null,S={};
  function ovl(b){return Math.max(0,Math.min(b[2],wr[2])-Math.max(b[0],wr[0]))*Math.max(0,Math.min(b[3],wr[3])-Math.max(b[1],wr[1]))}
  FRL.forEach(function(f){var kn=f.plate&&f.key&&BY[f.key];if(!kn||!kn.ox)return;var b=f.bb,ia=ovl(b),pa=(b[2]-b[0])*(b[3]-b[1]);
    if(ia/va>.33&&ia/pa>.55&&(!best||ia/va>best.s))best={s:ia/va,id:kn.id,plate:f.id}});
  if(best)return {id:best.id,why:'plate '+best.plate,S:null};
  var B=FR.body.bb;if(ovl(B)>.72*(B[2]-B[0])*(B[3]-B[1]))return {id:ROOTO.id,why:'overview',S:null};
  OX.items.forEach(function(it){var n=it.n;if(it.k!=='A'||it.o.nohit||n===ROOTO||!visO(it,kz))return;var a=ovl(it.bb)/va;if(a<=.02)return;
    var sc=Math.min(a,.6)*(1+.35*n.dep);if(!(S[n.id]>=sc))S[n.id]=sc});
  var win=null;for(var id in S)if(!win||S[id]>S[win])win=id;return {id:win||ROOTO.id,why:'score o',S:S}};
/* „Rozwiń wszystko” w trybie Oddechowy rozwija tylko naczynia (w tle) – układ oddechowy jest zawsze cały, szczegóły odsłania przybliżenie */
var setMode0=setMode;setMode=function(m){setMode0(m);if(ST.sys==='o'&&ST.mode==='all')hint('Układ oddechowy jest pokazany w całości – szczegóły odsłania przybliżenie; rozwinięto naczynia w tle')};

})();
